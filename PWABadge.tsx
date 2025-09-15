import './PWABadge.css'

import { useRegisterSW } from 'virtual:pwa-register/react'
import { IonToast } from '@ionic/react'
import { useEffect, useState } from 'react'

function PWABadge() {
  // check for updates every hour
  const period = 60 * 60 * 1000

  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(swUrl, r) {
      if (period <= 0) return
      if (r?.active?.state === 'activated') {
        registerPeriodicSync(period, swUrl, r)
      }
      else if (r?.installing) {
        r.installing.addEventListener('statechange', (e) => {
          const sw = e.target as ServiceWorker
          if (sw.state === 'activated')
            registerPeriodicSync(period, swUrl, r)
        })
      }
    },
  })

  // Track network offline/online toasts
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== 'undefined' && 'onLine' in navigator ? !navigator.onLine : false,
  )
  const [showBackOnline, setShowBackOnline] = useState(false)

  useEffect(() => {
    function handleOnline() {
      setIsOffline(false)
      setShowBackOnline(true)
    }
    function handleOffline() {
      setIsOffline(true)
    }
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  function close() {
    setOfflineReady(false)
    setNeedRefresh(false)

  }

  const isOpen = offlineReady || needRefresh
  const message = offlineReady
    ? 'App ready to work offline'
    : 'New content available, click on reload button to update.'

  const buttons = [
    ...(needRefresh
      ? [{
          text: 'Reload',
          role: 'reload',
          handler: () => updateServiceWorker(true),
        } as const]
      : []),
    {
      text: 'Close',
      role: 'cancel',
      handler: () => close(),
    } as const,
  ]

  return (
    <>
      <IonToast
        isOpen={isOpen}
        message={message}
        buttons={buttons as any}
        duration={offlineReady && !needRefresh ? 4500 : undefined}
        onDidDismiss={close}
        position="bottom"
        translucent
        color={needRefresh ? 'primary' : 'success'}
        aria-live="polite"
      />
      <IonToast
        isOpen={isOffline && !isOpen}
        message={"You're offline. Some features may be unavailable."}
        buttons={[
          {
            text: 'Close',
            role: 'cancel',
            handler: () => setIsOffline(false),
          },
        ] as any}
        position="bottom"
        translucent
        color="warning"
        aria-live="polite"
      />
      <IonToast
        isOpen={showBackOnline && !isOpen}
        message={"You're back online."}
        buttons={[
          {
            text: 'Close',
            role: 'cancel',
            handler: () => setShowBackOnline(false),
          },
        ] as any}
        duration={3000}
        onDidDismiss={() => setShowBackOnline(false)}
        position="bottom"
        translucent
        color="success"
        aria-live="polite"
      />
    </>
   )
 }

export default PWABadge

/**
 * This function will register a periodic sync check every hour, you can modify the interval as needed.
 */
function registerPeriodicSync(period: number, swUrl: string, r: ServiceWorkerRegistration) {
  if (period <= 0) return

  setInterval(async () => {
    if ('onLine' in navigator && !navigator.onLine)
      return

    const resp = await fetch(swUrl, {
      cache: 'no-store',
      headers: {
        'cache': 'no-store',
        'cache-control': 'no-cache',
      },
    })

    if (resp?.status === 200)
      await r.update()
  }, period)
}

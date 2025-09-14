Feature: Accessibility helper toggles classes
  In order to provide accessible themes
  As a user with accessibility preferences
  I want the system to toggle root classes reliably

  Scenario: Enable high contrast mode toggles class on the document root
    Given a fresh DOM document
    When I toggle the "ion-palette-high-contrast" class to enabled
    Then the document should have the "ion-palette-high-contrast" class

  Scenario: Disable dark mode removes the class from the document root
    Given a fresh DOM document with the "ion-palette-dark" class
    When I toggle the "ion-palette-dark" class to disabled
    Then the document should not have the "ion-palette-dark" class

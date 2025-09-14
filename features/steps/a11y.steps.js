import { Given, When, Then } from '@cucumber/cucumber';
import { JSDOM } from 'jsdom';
import { toggleClassOnRoot } from '../helpers/a11y.js';
import { strict as assert } from 'assert';

let documentRef;
let lastResult;

Given('a fresh DOM document', function () {
  const dom = new JSDOM('<!doctype html><html><head></head><body></body></html>');
  documentRef = dom.window.document;
});

Given('a fresh DOM document with the {string} class', function (cls) {
  const dom = new JSDOM('<!doctype html><html><head></head><body></body></html>');
  documentRef = dom.window.document;
  documentRef.documentElement.classList.add(cls);
});

When('I toggle the {string} class to enabled', function (cls) {
  lastResult = toggleClassOnRoot(documentRef, cls, true);
});

When('I toggle the {string} class to disabled', function (cls) {
  lastResult = toggleClassOnRoot(documentRef, cls, false);
});

Then('the document should have the {string} class', function (cls) {
  assert.equal(documentRef.documentElement.classList.contains(cls), true);
  assert.equal(lastResult, true);
});

Then('the document should not have the {string} class', function (cls) {
  assert.equal(documentRef.documentElement.classList.contains(cls), false);
  assert.equal(lastResult, false);
});

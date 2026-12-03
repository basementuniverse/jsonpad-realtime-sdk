// Imports the package by name, as Node's ESM loader would for an app, and
// checks that the default and named exports are what the types say
import assert from 'node:assert/strict';
import JSONPadRealtime, { ItemEvent } from '@basementuniverse/jsonpad-realtime-sdk';

assert.equal(typeof JSONPadRealtime, 'function', 'default import is the JSONPadRealtime class');
assert.equal(typeof ItemEvent, 'function');

console.log('ESM import: ok');

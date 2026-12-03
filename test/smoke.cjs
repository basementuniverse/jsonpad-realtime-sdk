// Requires the package by name, as a CommonJS app would
const assert = require('node:assert/strict');
const sdk = require('@basementuniverse/jsonpad-realtime-sdk');

assert.equal(typeof sdk.default, 'function', 'require().default is the JSONPadRealtime class');
assert.equal(typeof sdk.ItemEvent, 'function');

console.log('CommonJS require: ok');

const test = require('node:test');
const assert = require('node:assert/strict');
const { add } = require('./math');

test('add function', () => {
    assert.equal(add(1, 2), 3);
});
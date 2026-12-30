// SPDX-License-Identifier: MIT
import test from 'node:test';
import assert from 'node:assert/strict';
import { formatEnergyReduction } from '../src/components/optimization/formatEnergyReduction.ts';

test('UAT-19 preserves the baseline minus candidate sign', () => {
  assert.equal(formatEnergyReduction(128.8334 - 128.6019), '+0.23');
  assert.equal(formatEnergyReduction(-0.2315), '-0.23');
});

test('A retained baseline and changes that round to zero have no sign', () => {
  for (const value of [0, -0, 0.001, -0.001]) {
    assert.equal(formatEnergyReduction(value), '0.00');
  }
});

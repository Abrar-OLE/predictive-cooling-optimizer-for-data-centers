// SPDX-License-Identifier: MIT
// The API already computes baseline minus candidate. Round before showing a sign.
const reduction = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  signDisplay: 'exceptZero',
  useGrouping: false,
});

export function formatEnergyReduction(kWh: number): string {
  return reduction.format(kWh);
}

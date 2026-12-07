export const SCAM_TYPES = [
  { value: 'PHISHING', label: 'Phishing' },
  { value: 'FAKE_JOB', label: 'Fake Job' },
  { value: 'UPI_FRAUD', label: 'UPI Fraud' },
  { value: 'INVESTMENT_SCAM', label: 'Investment Scam' },
  { value: 'DELIVERY_SCAM', label: 'Delivery Scam' },
  { value: 'OTHER', label: 'Other' },
]

export function typeLabel(value) {
  const found = SCAM_TYPES.find((t) => t.value === value)
  return found ? found.label : value
}

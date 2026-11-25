const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export function validateDateRange(startDate, endDate) {
  if (!DATE_PATTERN.test(startDate) || !DATE_PATTERN.test(endDate)) {
    return { valid: false, error: 'Both dates are required in YYYY-MM-DD format.' };
  }
  if (endDate < startDate) {
    return { valid: false, error: 'End Date cannot be before Start Date.' };
  }
  return { valid: true, error: '' };
}

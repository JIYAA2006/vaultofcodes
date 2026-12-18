export function formatDate(value) {
  if (!value) {
    return 'Flexible';
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return 'Flexible';
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function isDeadlineExpired(deadline) {
  if (!deadline) {
    return false;
  }

  const date = new Date(deadline);
  if (Number.isNaN(date.getTime())) {
    return false;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return date < today;
}

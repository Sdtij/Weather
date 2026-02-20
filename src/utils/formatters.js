// src/utils - Pure utility functions (formatting, conversions, helpers).

export function formatTemperature(value, units = 'metric') {
  if (value == null) return '-';
  const rounded = Math.round(value);
  const suffix = units === 'imperial' ? '°F' : '°C';
  return `${rounded}${suffix}`;
}

export function formatSpeed(value, units = 'metric') {
  if (value == null) return '-';
  const suffix = units === 'imperial' ? 'mph' : 'm/s';
  return `${value} ${suffix}`;
}

export function formatPressure(value) {
  if (value == null) return '-';
  return `${value} hPa`;
}

export function formatTimeFromUnix(timestamp, timezoneOffsetSeconds = 0) {
  if (!timestamp) return '-';
  const date = new Date((timestamp + timezoneOffsetSeconds) * 1000);
  return date.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function formatDateInputValue(date) {
  if (!date) return '';
  const d = typeof date === 'string' ? new Date(date) : date;
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}


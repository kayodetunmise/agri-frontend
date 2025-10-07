export function formatTimestamp(unix) {
  const date = new Date(unix * 1000); // convert to ms
  return date.toLocaleString();
}

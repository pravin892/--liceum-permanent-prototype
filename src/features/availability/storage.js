
const AVAILABILITY_KEY = "liceum-worker-availability";

export function getAllWorkerAvailability() {
  try {
    return JSON.parse(
      localStorage.getItem(AVAILABILITY_KEY) || "{}"
    );
  } catch (error) {
    console.error("Unable to read worker availability:", error);
    return {};
  }
}

export function getWorkerAvailability(email) {
  if (!email) return "unavailable";

  const availability = getAllWorkerAvailability();

  return availability[email.toLowerCase()] || "unavailable";
}

export function saveWorkerAvailability(email, status) {
  if (!email) return;

  const availability = getAllWorkerAvailability();

  availability[email.toLowerCase()] = status;

  localStorage.setItem(
    AVAILABILITY_KEY,
    JSON.stringify(availability)
  );
}

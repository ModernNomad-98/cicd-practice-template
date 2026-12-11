// Workshop seats (practice). Synthetic data only.

/** Seats still free. Never below zero. */
export function seatsLeft(capacity, booked) {
  const whole = (n) => Number.isInteger(n) && n >= 0;
  if (!whole(capacity) || !whole(booked)) {
    throw new RangeError("capacity and booked must be whole numbers, zero or more");
  }
  return Math.max(capacity - booked, 0);
}

/** The label shown next to a workshop. */
export function statusLabel(left) {
  if (left === 0) return "Full";
  return `${left} seats left`;
}

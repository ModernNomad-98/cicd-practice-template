import test from "node:test";
import assert from "node:assert/strict";
import { seatsLeft, statusLabel } from "../src/seats.js";

test("seatsLeft subtracts booked seats from capacity", () => {
  assert.equal(seatsLeft(20, 5), 15);
});

test("seatsLeft never goes below zero", () => {
  assert.equal(seatsLeft(8, 10), 0);
});

test("seatsLeft rejects values that are not whole numbers, zero or more", () => {
  assert.throws(() => seatsLeft(-1, 0), RangeError);
  assert.throws(() => seatsLeft(10, 1.5), RangeError);
});

test("statusLabel says Full when no seat is left", () => {
  assert.equal(statusLabel(0), "Full");
});

test("statusLabel shows the number of seats left", () => {
  assert.equal(statusLabel(5), "5 seats left");
});

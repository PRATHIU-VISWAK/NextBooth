// PART -> ADMK Booth mapping from the Echanari division list supplied 2026-12-05.
// Ward IDs are used by the search APIs; booth numbers match MongoDB's Booth field.
export const WARDS = [
  { id: "85B", booths: [191, 192, 193] },
  { id: "97F", booths: [82, 83, 84] },
  { id: "99A", booths: [180, 181, 188] },
  { id: "99B", booths: [182, 183, 184, 185] },
  { id: "99C", booths: [186, 187, 189, 190] },
  { id: "100", booths: [194, 195, 198] },
  { id: "100A", booths: [201, 202, 203, 204] },
  { id: "100B", booths: [79, 80, 197] },
  { id: "100C", booths: [81, 199, 200] },
  { id: "100D", booths: [85, 86, 196] },
];

export const BOOTH_SETS = Object.fromEntries(
  WARDS.map(({ id, booths }) => [id, booths])
);

export const BOOTHS = WARDS.flatMap(({ booths }) => booths).sort((a, b) => a - b);

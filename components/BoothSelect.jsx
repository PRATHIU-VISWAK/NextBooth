import { BOOTHS, WARDS } from "../lib/booths";

export default function BoothSelect({ value, onChange }) {
  return (
    <select
      value={value}
      onChange={onChange}
      className="booth-dropdown"
      aria-label="Filter by ward or booth"
    >
      <option value="all">All Booths</option>
      <optgroup label="── Wards ──">
        {WARDS.map(({ id }) => (
          <option key={id} value={id}>
            Ward {id}
          </option>
        ))}
      </optgroup>
      <optgroup label="── Individual Booth ──">
        {BOOTHS.map((booth) => (
          <option key={booth} value={booth}>
            Booth {booth}
          </option>
        ))}
      </optgroup>
    </select>
  );
}

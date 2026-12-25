/** Stands in for a photo until the store supplies one of its suitcases. */
export function Suitcase() {
  return (
    <svg className="suitcase" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Σχέδιο με βαλιτσάκι">
      <rect width="400" height="400" fill="#ececec" />
      <ellipse cx="205" cy="316" rx="150" ry="14" fill="#cfcfcf" />
      <path d="M155 142v-22a18 18 0 0 1 18-18h54a18 18 0 0 1 18 18v22" fill="none" stroke="#a87b2c" strokeWidth="12" />
      <rect x="62" y="138" width="276" height="176" rx="20" fill="#fff" />
      <path d="M62 262h276v32a20 20 0 0 1-20 20H82a20 20 0 0 1-20-20z" fill="#f6f6f6" />
      <path d="M104 138h26v176h-26zM270 138h26v176h-26z" fill="#333" />
      <path d="M62 218h276" stroke="#ccc" strokeWidth="3" />
      <rect x="106" y="206" width="22" height="26" rx="4" fill="#c99a44" />
      <rect x="272" y="206" width="22" height="26" rx="4" fill="#c99a44" />
      <path d="M200 206c-34-32-58-20-54 4s32 18 54-4c34-32 58-20 54 4s-32 18-54-4z" fill="#777" />
      <path d="M197 208l-20 46 15-5 8 13 8-13 15 5-20-46z" fill="#555" />
      <circle cx="200" cy="208" r="9" fill="#222" />
    </svg>
  )
}

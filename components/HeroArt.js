export default function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 400 320" aria-hidden="true">
      <circle cx="200" cy="160" r="140" fill="#16241c" stroke="#24382c" strokeWidth="2" />
      <ellipse cx="200" cy="135" rx="20" ry="70" fill="#b7f26b" />
      <ellipse cx="158" cy="160" rx="18" ry="52" fill="#5fd0a0" transform="rotate(-35 158 160)" />
      <ellipse cx="242" cy="160" rx="18" ry="52" fill="#5fd0a0" transform="rotate(35 242 160)" />
      <ellipse cx="122" cy="185" rx="14" ry="38" fill="#3fae80" transform="rotate(-65 122 185)" />
      <ellipse cx="278" cy="185" rx="14" ry="38" fill="#3fae80" transform="rotate(65 278 185)" />
      <rect x="150" y="205" width="100" height="16" rx="4" fill="#d99a2b" />
      <polygon points="156,221 244,221 235,285 165,285" fill="#f2c14e" />
    </svg>
  );
}
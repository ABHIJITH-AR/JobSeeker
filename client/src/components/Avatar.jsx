import { assetUrl } from '../services/api';
import { initials } from '../utils/format';

const sizes = {
  sm: 'h-9 w-9 text-xs',
  md: 'h-11 w-11 text-sm',
  lg: 'h-14 w-14 text-lg',
  xl: 'h-20 w-20 text-2xl',
};

// Deterministic colour per company/name so every company gets its own identity
// even before a logo is uploaded.
function avatarGradient(name) {
  const key = String(name || 'JobSeeker').trim().toLowerCase();
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  const hue = hash % 360;
  return `linear-gradient(135deg, hsl(${hue} 72% 45%), hsl(${(hue + 28) % 360} 78% 34%))`;
}

export default function Avatar({ name = '', src = '', size = 'md', rounded = 'full', className = '' }) {
  const sizeClass = sizes[size] || sizes.md;
  const roundedClass = rounded === 'full' ? 'rounded-full' : 'rounded-lg';
  if (src) {
    return (
      <img
        src={assetUrl(src)}
        alt={name ? `${name} logo` : 'Company logo'}
        className={`${sizeClass} ${roundedClass} border border-line object-cover ${className}`}
        loading="lazy"
      />
    );
  }
  return (
    <span
      className={`${sizeClass} ${roundedClass} inline-flex items-center justify-center font-bold text-white shadow-sm ${className}`}
      style={{ backgroundImage: avatarGradient(name) }}
      aria-hidden="true"
    >
      {initials(name) || 'JS'}
    </span>
  );
}

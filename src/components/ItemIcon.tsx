import type { ItemId } from '../game/types';

export function ItemIcon({
  id,
  className = 'w-8 h-8',
}: {
  id: ItemId;
  className?: string;
}) {
  switch (id) {
    case 'flag_seal':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle
            cx="24"
            cy="24"
            r="18"
            fill="#2B2118"
            stroke="#D99B3C"
            strokeWidth="2.5"
          />
          <line
            x1="13"
            y1="35"
            x2="35"
            y2="13"
            stroke="#F3E6D0"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="13"
            y1="13"
            x2="35"
            y2="35"
            stroke="#F3E6D0"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="7"
            ry="13"
            fill="#9E2A22"
            stroke="#F3E6D0"
            strokeWidth="1.5"
          />
          <ellipse cx="24" cy="24" rx="2.6" ry="7" fill="#171412" />
          <circle cx="24" cy="24" r="1.4" fill="#F3E6D0" />
        </svg>
      );

    case 'vault_key':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle
            cx="15"
            cy="24"
            r="8.5"
            fill="none"
            stroke="#E5B15A"
            strokeWidth="3.2"
          />
          <circle cx="15" cy="24" r="3" fill="#D99B3C" />
          <path
            d="M23.5 24H41M34 24V31M39 24V29"
            stroke="#E5B15A"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'phone_battery':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect
            x="11"
            y="10"
            width="26"
            height="30"
            rx="3.5"
            fill="#28323B"
            stroke="#D99B3C"
            strokeWidth="2"
          />
          <rect x="19" y="6" width="10" height="4" rx="1" fill="#D99B3C" />
          <rect x="16" y="16" width="16" height="19" rx="1.5" fill="#1B2228" />
          <path
            d="M25.5 19L19.5 27H24L22.5 33L28.5 25H24L25.5 19Z"
            fill="#E5B15A"
          />
        </svg>
      );

    case 'stage_key':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect
            x="7"
            y="16"
            width="16"
            height="16"
            rx="3"
            fill="#D99B3C"
            stroke="#F6D59B"
            strokeWidth="1.5"
          />
          <circle cx="13" cy="24" r="2.6" fill="#2A2018" />
          <path
            d="M23 24H41M33 24V29.5M38 24V31"
            stroke="#D99B3C"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'nfc_card':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect
            x="6"
            y="12"
            width="36"
            height="24"
            rx="3"
            fill="#1D4B3B"
            stroke="#E5B15A"
            strokeWidth="2"
          />
          <rect x="11" y="18" width="9" height="7" rx="1.2" fill="#E5B15A" />
          <path
            d="M29 19.5C31.5 21.8 31.5 26.2 29 28.5M33 17C37 21 37 27 33 31"
            fill="none"
            stroke="#F5EFE6"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect x="11" y="30" width="16" height="2" rx="1" fill="#F5EFE6" opacity="0.65" />
        </svg>
      );
  }
}

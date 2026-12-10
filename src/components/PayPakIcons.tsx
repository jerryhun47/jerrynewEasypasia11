import React from 'react';
import { InstitutionInfo } from '../types/wallet';

export function PayPakCheckAvatar({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <circle cx="22" cy="22" r="20" fill="#0B0F13" />
      <circle cx="22" cy="22" r="14.5" stroke="#00C46A" strokeWidth="2.4" />
      <path
        d="M15.5 22.3L19.8 26.5L28.8 17.5"
        stroke="#00C46A"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PayPakLogoMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="paypakBadgeGrad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1B242C" />
          <stop offset="100%" stopColor="#0E1419" />
        </linearGradient>
        <linearGradient id="paypakEmeraldGrad" x1="12" y1="10" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2EE588" />
          <stop offset="100%" stopColor="#00A859" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="34" height="34" rx="11" fill="url(#paypakBadgeGrad)" />
      {/* Interlocking P + Wallet fold */}
      <path
        d="M12.5 29V11H21.4C25.4 11 28 13.3 28 16.9C28 20.5 25.4 22.8 21.4 22.8H16.6V29H12.5Z"
        fill="#FFFFFF"
      />
      <path
        d="M16.6 14.4V19.4H21C22.9 19.4 24.1 18.4 24.1 16.9C24.1 15.4 22.9 14.4 21 14.4H16.6Z"
        fill="#141C22"
      />
      <path
        d="M21.5 25.6L28.5 25.6C29.6 25.6 30.5 26.5 30.5 27.6C30.5 28.7 29.6 29.6 28.5 29.6H19.5"
        stroke="url(#paypakEmeraldGrad)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PayPakAssistantAvatar({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="#E6F9EE" />
      <circle cx="20" cy="21" r="13" fill="#00A859" />
      <rect x="12" y="15" width="16" height="10" rx="5" fill="#12181E" />
      <circle cx="16.5" cy="20" r="1.8" fill="#52F29D" />
      <circle cx="23.5" cy="20" r="1.8" fill="#52F29D" />
      <path d="M20 5V8.5" stroke="#00A859" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="20" cy="4.5" r="2" fill="#F2C94C" />
    </svg>
  );
}

export function PayPakWalletCardGraphic({ className = 'w-20 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 76" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="walletBody" x1="12" y1="20" x2="72" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#12BA66" />
          <stop offset="100%" stopColor="#078B49" />
        </linearGradient>
        <linearGradient id="coinGold" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5DDA0" />
          <stop offset="100%" stopColor="#D1AE62" />
        </linearGradient>
      </defs>
      <rect x="14" y="24" width="54" height="38" rx="10" fill="url(#walletBody)" />
      <path d="M14 31C14 26.5817 17.5817 23 22 23H60C64.4183 23 68 26.5817 68 31V33H14V31Z" fill="#0C9E55" />
      <rect x="50" y="38" width="22" height="12" rx="6" fill="#087E42" />
      <circle cx="56" cy="44" r="2.5" fill="#E8F9EE" />
      {/* Floating coins */}
      <circle cx="48" cy="18" r="10.5" fill="url(#coinGold)" stroke="#C69D4B" strokeWidth="1.5" />
      <text x="48" y="22" textAnchor="middle" fill="#0A7A40" fontSize="11" fontWeight="800" fontFamily="sans-serif">P</text>
      <circle cx="31" cy="36" r="10" fill="url(#coinGold)" stroke="#C69D4B" strokeWidth="1.5" />
      <text x="31" y="40" textAnchor="middle" fill="#0A7A40" fontSize="11" fontWeight="800" fontFamily="sans-serif">P</text>
      <circle cx="46" cy="54" r="10" fill="url(#coinGold)" stroke="#C69D4B" strokeWidth="1.5" />
      <text x="46" y="58" textAnchor="middle" fill="#0A7A40" fontSize="11" fontWeight="800" fontFamily="sans-serif">P</text>
    </svg>
  );
}

export function BorrowCardGraphic({ className = 'w-20 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 76" fill="none" className={className} aria-hidden="true">
      <rect x="18" y="26" width="48" height="28" rx="4" transform="rotate(-12 18 26)" fill="#13A55C" />
      <rect x="22" y="20" width="48" height="28" rx="4" transform="rotate(-6 22 20)" fill="#1DC973" />
      <rect x="26" y="15" width="48" height="28" rx="4" fill="#A5EBBF" stroke="#13A55C" strokeWidth="1.5" />
      <circle cx="50" cy="29" r="6" fill="#13A55C" fillOpacity="0.25" />
      <circle cx="64" cy="48" r="12" fill="#EED28C" stroke="#C5A049" strokeWidth="1.5" />
      <path d="M64 53V43M64 43L60 47M64 43L68 47" stroke="#0C8C4B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SuccessMedallion({
  radiate = false,
  animateReveal = false,
  className = 'w-28 h-28',
}: {
  radiate?: boolean;
  animateReveal?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative perspective-800 ${className}`} aria-hidden="true">
      <svg viewBox="0 0 140 140" fill="none" className="w-full h-full">
        <defs>
          <radialGradient id="goldCoinGrad" cx="38%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#F5DF9D" />
            <stop offset="58%" stopColor="#DFBA63" />
            <stop offset="100%" stopColor="#C1963E" />
          </radialGradient>
        </defs>
        {radiate && (
          <g
            stroke="#00B85C"
            strokeWidth="3.5"
            strokeLinecap="round"
            className={animateReveal ? 'animate-ticks-burst' : ''}
          >
            <line x1="56" y1="16" x2="59" y2="25" />
            <line x1="84" y1="16" x2="81" y2="25" />
            <line x1="111" y1="32" x2="103" y2="38" />
            <line x1="122" y1="62" x2="112" y2="63" />
            <line x1="114" y1="95" x2="105" y2="90" />
            <line x1="88" y1="118" x2="84" y2="109" />
            <line x1="52" y1="118" x2="56" y2="109" />
            <line x1="26" y1="95" x2="35" y2="90" />
            <line x1="18" y1="62" x2="28" y2="63" />
            <line x1="29" y1="32" x2="37" y2="38" />
          </g>
        )}
        <g
          style={{ transformOrigin: '70px 68px' }}
          className={animateReveal ? 'animate-coin-reveal' : ''}
        >
          <circle cx="70" cy="68" r="36" fill="url(#goldCoinGrad)" stroke="#BD933A" strokeWidth="1.5" />
          <circle cx="70" cy="68" r="31.5" stroke="#F8E7B6" strokeOpacity="0.45" strokeWidth="1.2" />
          <path
            d="M54 68.5L64.5 79L87 56.5"
            stroke="#00B156"
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}

export function SendMoneyTileIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <line x1="7" y1="15" x2="13" y2="15" stroke="#00B156" strokeWidth="2" strokeLinecap="round" />
      <line x1="5" y1="20" x2="12" y2="20" stroke="#00B156" strokeWidth="2" strokeLinecap="round" />
      <line x1="7" y1="25" x2="13" y2="25" stroke="#00B156" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M15 11.5L33 20L15 28.5L18.5 20L15 11.5Z"
        stroke="#1F262D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="18.5" y1="20" x2="32.5" y2="20" stroke="#1F262D" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function BillPaymentTileIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M13 8H27C28.1 8 29 8.9 29 10V15H25V31L22 29L19 31L16 29L13 31V8Z"
        stroke="#1F262D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M25 10C25 8.9 25.9 8 27 8H29V15H25V10Z" stroke="#1F262D" strokeWidth="2" />
      <path
        d="M20.5 13L17.5 18.5H21L19.5 23L23.5 17H20L20.5 13Z"
        fill="#00B156"
      />
    </svg>
  );
}

export function LoadsPackagesTileIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect x="11" y="7" width="15" height="26" rx="2.5" stroke="#1F262D" strokeWidth="2" />
      <path d="M16 10H21" stroke="#1F262D" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M24 15L30.5 18.5V25.5L24 29L17.5 25.5V18.5L24 15Z"
        fill="#E6F9EE"
        stroke="#00B156"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M17.5 18.5L24 22L30.5 18.5M24 22V29" stroke="#00B156" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function TermDepositTileIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 14C14 12 15.5 10 18 10C20.5 10 22 12 22 14L25 18C26.5 20.5 27 25 25 28C23.5 30 21 31 18 31C15 31 12.5 30 11 28C9 25 9.5 20.5 11 18L14 14Z"
        stroke="#1F262D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text x="18" y="25" textAnchor="middle" fill="#1F262D" fontSize="8" fontWeight="700" fontFamily="sans-serif">RS</text>
      <circle cx="27" cy="21" r="5" fill="#E6F9EE" stroke="#00B156" strokeWidth="2" />
      <rect x="23" y="27" width="8" height="3.5" rx="1.5" stroke="#1F262D" strokeWidth="1.7" />
    </svg>
  );
}

export function QuickCashTileIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect x="19" y="8" width="10" height="13" rx="2" fill="#E6F9EE" stroke="#00B156" strokeWidth="2" />
      <path
        d="M11 20H16L18 12.5C18.5 11.2 20 11.2 20.5 12.5V19H26.5C27.9 19 29 20.1 29 21.5V27.5C29 29.4 27.4 31 25.5 31H15C13 31 11 29.5 11 27V20Z"
        stroke="#1F262D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InsuranceTileIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 21C8 14.4 13.4 9 20 9C26.6 9 32 14.4 32 21H8Z"
        stroke="#1F262D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M20 9V27.5C20 29.4 18.4 31 16.5 31C14.6 31 13.5 29.6 13.5 28.5" stroke="#1F262D" strokeWidth="2" strokeLinecap="round" />
      <path d="M14.5 21C14.5 16 17 11 20 9C23 11 25.5 16 25.5 21" stroke="#00B156" strokeWidth="1.6" />
    </svg>
  );
}

export function RewardsTileIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <circle cx="20" cy="22" r="10.5" fill="#E6F9EE" stroke="#00A859" strokeWidth="2.5" />
      <circle cx="20" cy="22" r="7.5" fill="#00A859" />
      <text x="20" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800" fontFamily="sans-serif">RS</text>
      <rect x="13" y="7" width="14" height="6" rx="2" fill="#F2C94C" />
      <text x="20" y="12" textAnchor="middle" fill="#1F262D" fontSize="5.5" fontWeight="800" fontFamily="sans-serif">WIN</text>
    </svg>
  );
}

export function VouchersTileIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 14C8 12.9 8.9 12 10 12H30C31.1 12 32 12.9 32 14V17.5C30.6 17.5 29.5 18.6 29.5 20C29.5 21.4 30.6 22.5 32 22.5V26C32 27.1 31.1 28 30 28H10C8.9 28 8 27.1 8 26V22.5C9.4 22.5 10.5 21.4 10.5 20C10.5 18.6 9.4 17.5 8 17.5V14Z"
        stroke="#1F262D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="22" y1="13" x2="22" y2="27" stroke="#1F262D" strokeWidth="1.6" strokeDasharray="2.5 2.5" />
      <line x1="13" y1="18" x2="18.5" y2="18" stroke="#00B156" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="13" y1="22" x2="17" y2="22" stroke="#00B156" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function SeeAllTileIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      {[12, 20, 28].map((cy, rowIdx) =>
        [12, 20, 28].map((cx, colIdx) => (
          <circle
            key={`${rowIdx}-${colIdx}`}
            cx={cx}
            cy={cy}
            r="2.4"
            stroke={colIdx === 2 ? '#00B156' : '#1F262D'}
            strokeWidth="1.8"
          />
        ))
      )}
    </svg>
  );
}

export function RaastMethodIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M9 17L20 10L31 17H9Z" fill="#008F4C" />
      <rect x="11" y="17" width="18" height="12" fill="#00A859" />
      <rect x="14" y="20" width="3" height="6" rx="0.5" fill="#FFFFFF" />
      <rect x="18.5" y="20" width="3" height="6" rx="0.5" fill="#FFFFFF" />
      <rect x="23" y="20" width="3" height="6" rx="0.5" fill="#FFFFFF" />
      <path d="M8 31C14 29 26 29 32 31" stroke="#00A859" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export const BANK_LOGO_MAP: Record<string, string> = {
  meezan: '/assets/banks/meezan_bank.png',
  hbl: '/assets/banks/habib_bank_limited.png',
  'habib bank limited': '/assets/banks/habib_bank_limited.png',
  ubl: '/assets/banks/united_bank_limited.png',
  'united bank': '/assets/banks/united_bank_limited.png',
  alfalah: '/assets/banks/bank_alfalah.png',
  'bank alfalah': '/assets/banks/bank_alfalah.png',
  allied: '/assets/banks/allied_bank.png',
  abl: '/assets/banks/allied_bank.png',
  faysal: '/assets/banks/faysal_bank.png',
  fbl: '/assets/banks/faysal_bank.png',
  'standard chartered': '/assets/banks/standard_chartered.png',
  scb: '/assets/banks/standard_chartered.png',
  'mcb islamic': '/assets/banks/mcb_islamic_bank.png',
  'mcb funds': '/assets/banks/mcb_funds.png',
  mcb: '/assets/banks/mcb_bank.png',
  nbp: '/assets/banks/national_bank_pakistan.png',
  'national bank': '/assets/banks/national_bank_pakistan.png',
  'bank al habib': '/assets/banks/bank_al_habib.png',
  'habib metropolitan': '/assets/banks/habib_metropolitan_bank.png',
  'habib bank': '/assets/banks/habib_bank.png',
  askari: '/assets/banks/askari_bank.png',
  islami: '/assets/banks/bank_islami.png',
  'bank islami': '/assets/banks/bank_islami.png',
  'dubai islamic': '/assets/banks/dubai_islamic_bank.png',
  dib: '/assets/banks/dubai_islamic_bank.png',
  soneri: '/assets/banks/soneri_bank.png',
  sindh: '/assets/banks/sindh_bank.png',
  samba: '/assets/banks/samba_bank.png',
  silk: '/assets/banks/silk_bank.png',
  'u microfinance': '/assets/banks/u_microfinance_bank.png',
  'u bank': '/assets/banks/u_microfinance_bank.png',
  'first women': '/assets/banks/first_women_bank.png',
  fwb: '/assets/banks/first_women_bank.png',
  zindigi: '/assets/banks/js_bank.png',
  'js bank': '/assets/banks/js_bank.png',
  khushhali: '/assets/banks/khushhali_bank.png',
  apna: '/assets/banks/apna_microfinance.png',
  abhi: '/assets/banks/abhi_bank.png',
  alfa: '/assets/banks/alfa_pay.png',
  digitt: '/assets/banks/digitt.png',
  firstpay: '/assets/banks/firstpay.png',
  konnect: '/assets/banks/hbl_konnect.png',
  'hbl konnect': '/assets/banks/hbl_konnect.png',
  punjab: '/assets/banks/bank_of_punjab.png',
  bop: '/assets/banks/bank_of_punjab.png',
  khyber: '/assets/banks/bank_of_khyber.png',
  bok: '/assets/banks/bank_of_khyber.png',
  burj: '/assets/banks/burj_bank.png',
  cdns: '/assets/banks/cdns.png',
  citi: '/assets/banks/citi_bank.png',
  halan: '/assets/banks/halan_microfinance.png',
  hubpay: '/assets/banks/hubpay.png',
  hugo: '/assets/banks/hugobank.png',
  hugobank: '/assets/banks/hugobank.png',
  icbc: '/assets/banks/icbc.png',
  kasb: '/assets/banks/kasb_bank.png',
  lolc: '/assets/banks/lolc_microfinance.png',
  lcicrofinance: '/assets/banks/lolc_microfinance.png',
  mashreq: '/assets/banks/mashreq_bank.png',
  mobilink: '/assets/banks/mobilink_bank.png',
  mmbl: '/assets/banks/mobilink_bank.png',
  nib: '/assets/banks/nib_bank.png',
  nrsp: '/assets/banks/nrsp_bank.png',
  'nrsp fori cash': '/assets/banks/nrsp_bank_fori_cash.png',
  onezapp: '/assets/banks/onezapp.png',
  'punjab provincial': '/assets/banks/punjab_provincial_bank.png',
  ppcbl: '/assets/banks/punjab_provincial_bank.png',
  raqami: '/assets/banks/raqami_digital_bank.png',
  yap: '/assets/banks/yap.png',
  ztbl: '/assets/banks/ztbl.png',
  makramah: '/assets/banks/bank_makramah.png',
  aik: '/assets/banks/aik_digital.png',
  baraka: '/assets/banks/al_baraka_bank.png',
  malll: '/assets/banks/malll_bank.png',
  zataian: '/assets/banks/zataian_bank.png',
  easypaisa: '/assets/aistudio/Refined_Charcoal_and_Green_E-Mark_4a68c0fa.webp',
  jazzcash: '/assets/banks/jazzcash.png',
  jazz: '/assets/banks/jazzcash.png',
  nayapay: '/assets/banks/nayapay.png',
  sadapay: '/assets/banks/sadapay.png',
  opay: '/assets/banks/opay.png',
  upaisa: '/assets/banks/upaisa.png',
  paymax: '/assets/banks/paymax.png',
  payvay: '/assets/banks/payvay.png',
  rupin: '/assets/banks/rupin.png',
  simsim: '/assets/banks/simsim.png',
  keenu: '/assets/banks/keenu.png',
  payinay: '/assets/banks/payinay.png',
  simpay: '/assets/banks/simpay.png',
};

export function getInstitutionLogoUrl(name?: string): string | undefined {
  if (!name) return undefined;
  const lower = name.toLowerCase().trim();
  if (BANK_LOGO_MAP[lower]) return BANK_LOGO_MAP[lower];
  for (const [key, url] of Object.entries(BANK_LOGO_MAP)) {
    if (lower.includes(key)) return url;
  }
  return undefined;
}

export const PAKISTAN_BANKS: InstitutionInfo[] = [
  { name: 'Meezan Bank', type: 'bank', imageUrl: '/assets/banks/meezan_bank.png', logoText: 'MB' },
  { name: 'Habib Bank Limited (HBL)', type: 'bank', imageUrl: '/assets/banks/habib_bank_limited.png', logoText: 'HBL' },
  { name: 'United Bank Limited (UBL)', type: 'bank', imageUrl: '/assets/banks/united_bank_limited.png', logoText: 'UBL' },
  { name: 'Bank Alfalah', type: 'bank', imageUrl: '/assets/banks/bank_alfalah.png', logoText: 'BA' },
  { name: 'Allied Bank Limited', type: 'bank', imageUrl: '/assets/banks/allied_bank.png', logoText: 'ABL' },
  { name: 'Faysal Bank Limited', type: 'bank', imageUrl: '/assets/banks/faysal_bank.png', logoText: 'FBL' },
  { name: 'Standard Chartered Bank', type: 'bank', imageUrl: '/assets/banks/standard_chartered.png', logoText: 'SCB' },
  { name: 'MCB Bank Limited', type: 'bank', imageUrl: '/assets/banks/mcb_bank.png', logoText: 'MCB' },
  { name: 'National Bank of Pakistan (NBP)', type: 'bank', imageUrl: '/assets/banks/national_bank_pakistan.png', logoText: 'NBP' },
  { name: 'Bank Al Habib', type: 'bank', imageUrl: '/assets/banks/bank_al_habib.png', logoText: 'BAH' },
  { name: 'Askari Commercial Bank', type: 'bank', imageUrl: '/assets/banks/askari_bank.png', logoText: 'AKBL' },
  { name: 'Bank Islami Pakistan', type: 'bank', imageUrl: '/assets/banks/bank_islami.png', logoText: 'BIP' },
  { name: 'Dubai Islamic Bank', type: 'bank', imageUrl: '/assets/banks/dubai_islamic_bank.png', logoText: 'DIB' },
  { name: 'Soneri Bank Limited', type: 'bank', imageUrl: '/assets/banks/soneri_bank.png', logoText: 'SBL' },
  { name: 'Sindh Bank', type: 'bank', imageUrl: '/assets/banks/sindh_bank.png', logoText: 'SB' },
  { name: 'Samba Bank', type: 'bank', imageUrl: '/assets/banks/samba_bank.png', logoText: 'SAMBA' },
  { name: 'Silk Bank', type: 'bank', imageUrl: '/assets/banks/silk_bank.png', logoText: 'SILK' },
  { name: 'U Microfinance Bank', type: 'bank', imageUrl: '/assets/banks/u_microfinance_bank.png', logoText: 'UB' },
  { name: 'First Women Bank', type: 'bank', imageUrl: '/assets/banks/first_women_bank.png', logoText: 'FWB' },
  { name: 'JS Bank Zindigi', type: 'bank', imageUrl: '/assets/banks/js_bank.png', logoText: 'JS' },
  { name: 'Khushhali Microfinance Bank', type: 'bank', imageUrl: '/assets/banks/khushhali_bank.png', logoText: 'KMB' },
  { name: 'Apna Microfinance Bank', type: 'bank', imageUrl: '/assets/banks/apna_microfinance.png', logoText: 'AMB' },
  { name: 'ABHI Microfinance Bank', type: 'bank', imageUrl: '/assets/banks/abhi_bank.png', logoText: 'ABHI' },
  { name: 'Alfa Pay', type: 'bank', imageUrl: '/assets/banks/alfa_pay.png', logoText: 'Alfa' },
  { name: 'Digitt', type: 'bank', imageUrl: '/assets/banks/digitt.png', logoText: 'Digitt' },
  { name: 'FirstPay', type: 'bank', imageUrl: '/assets/banks/firstpay.png', logoText: '1stPay' },
  { name: 'HBL Konnect', type: 'bank', imageUrl: '/assets/banks/hbl_konnect.png', logoText: 'Konnect' },
  { name: 'Bank of Punjab (BOP)', type: 'bank', imageUrl: '/assets/banks/bank_of_punjab.png', logoText: 'BOP' },
  { name: 'Bank of Khyber', type: 'bank', imageUrl: '/assets/banks/bank_of_khyber.png', logoText: 'BOK' },
  { name: 'Burj Bank Limited', type: 'bank', imageUrl: '/assets/banks/burj_bank.png', logoText: 'BURJ' },
  { name: 'CDNS', type: 'bank', imageUrl: '/assets/banks/cdns.png', logoText: 'CDNS' },
  { name: 'Citi Bank', type: 'bank', imageUrl: '/assets/banks/citi_bank.png', logoText: 'CITI' },
  { name: 'Habib Metropolitan Bank', type: 'bank', imageUrl: '/assets/banks/habib_metropolitan_bank.png', logoText: 'HMB' },
  { name: 'Halan Microfinance Bank', type: 'bank', imageUrl: '/assets/banks/halan_microfinance.png', logoText: 'Halan' },
  { name: 'Hubpay', type: 'bank', imageUrl: '/assets/banks/hubpay.png', logoText: 'Hub' },
  { name: 'HugoBank Limited', type: 'bank', imageUrl: '/assets/banks/hugobank.png', logoText: 'Hugo' },
  { name: 'ICBC', type: 'bank', imageUrl: '/assets/banks/icbc.png', logoText: 'ICBC' },
  { name: 'KASB Bank', type: 'bank', imageUrl: '/assets/banks/kasb_bank.png', logoText: 'KASB' },
  { name: 'LOLC Microfinance Bank', type: 'bank', imageUrl: '/assets/banks/lolc_microfinance.png', logoText: 'LOLC' },
  { name: 'MCB Islamic Bank', type: 'bank', imageUrl: '/assets/banks/mcb_islamic_bank.png', logoText: 'MCBI' },
  { name: 'MCB Funds', type: 'bank', imageUrl: '/assets/banks/mcb_funds.png', logoText: 'Funds' },
  { name: 'Mashreq Bank Pakistan', type: 'bank', imageUrl: '/assets/banks/mashreq_bank.png', logoText: 'Mash' },
  { name: 'Mobilink Microfinance Bank', type: 'bank', imageUrl: '/assets/banks/mobilink_bank.png', logoText: 'MMBL' },
  { name: 'NIB Bank', type: 'bank', imageUrl: '/assets/banks/nib_bank.png', logoText: 'NIB' },
  { name: 'NRSP Bank Fori Cash', type: 'bank', imageUrl: '/assets/banks/nrsp_bank_fori_cash.png', logoText: 'NRSP' },
  { name: 'OneZapp', type: 'bank', imageUrl: '/assets/banks/onezapp.png', logoText: '1Z' },
  { name: 'Punjab Provincial Cooperative Bank', type: 'bank', imageUrl: '/assets/banks/punjab_provincial_bank.png', logoText: 'PPCBL' },
  { name: 'Raqami Islamic Digital Bank', type: 'bank', imageUrl: '/assets/banks/raqami_digital_bank.png', logoText: 'Raq' },
  { name: 'Bank Makramah', type: 'bank', imageUrl: '/assets/banks/bank_makramah.png', logoText: 'BML' },
  { name: 'Aik Digital', type: 'bank', imageUrl: '/assets/banks/aik_digital.png', logoText: 'Aik' },
  { name: 'Al Baraka Islamic Bank', type: 'bank', imageUrl: '/assets/banks/al_baraka_bank.png', logoText: 'ABIB' },
  { name: 'Malll Bank', type: 'bank', imageUrl: '/assets/banks/malll_bank.png', logoText: 'Malll' },
  { name: 'Zataian Bank', type: 'bank', imageUrl: '/assets/banks/zataian_bank.png', logoText: 'ZD' },
  { name: 'YAP', type: 'bank', imageUrl: '/assets/banks/yap.png', logoText: 'YAP' },
  { name: 'ZTBL', type: 'bank', imageUrl: '/assets/banks/ztbl.png', logoText: 'ZTBL' },
];

export const PAKISTAN_WALLETS: InstitutionInfo[] = [
  { name: 'Easypaisa', type: 'easypaisa', imageUrl: '/assets/aistudio/Refined_Charcoal_and_Green_E-Mark_4a68c0fa.webp', logoText: 'EP' },
  { name: 'JazzCash', type: 'wallet', imageUrl: '/assets/banks/jazzcash.png', logoText: 'JC' },
  { name: 'NayaPay', type: 'wallet', imageUrl: '/assets/banks/nayapay.png', logoText: 'NP' },
  { name: 'SadaPay', type: 'wallet', imageUrl: '/assets/banks/sadapay.png', logoText: 'SP' },
  { name: 'OPay', type: 'wallet', imageUrl: '/assets/banks/opay.png', logoText: 'OPay' },
  { name: 'Upaisa', type: 'wallet', imageUrl: '/assets/banks/upaisa.png', logoText: 'Up' },
  { name: 'Paymax', type: 'wallet', imageUrl: '/assets/banks/paymax.png', logoText: 'Max' },
  { name: 'Payvay', type: 'wallet', imageUrl: '/assets/banks/payvay.png', logoText: 'Pwv' },
  { name: 'Rupin', type: 'wallet', imageUrl: '/assets/banks/rupin.png', logoText: 'Rup' },
  { name: 'SimSim', type: 'wallet', imageUrl: '/assets/banks/simsim.png', logoText: 'Sim' },
  { name: 'KEENU', type: 'wallet', imageUrl: '/assets/banks/keenu.png', logoText: 'Keenu' },
  { name: 'OneZapp', type: 'wallet', imageUrl: '/assets/banks/onezapp.png', logoText: '1Z' },
  { name: 'Payinay', type: 'wallet', imageUrl: '/assets/banks/payinay.png', logoText: 'Payin' },
  { name: 'Simpay', type: 'wallet', imageUrl: '/assets/banks/simpay.png', logoText: 'Simpay' },
  { name: 'YAP Wallet', type: 'wallet', imageUrl: '/assets/banks/yap.png', logoText: 'YAP' },
  { name: 'FirstPay Wallet', type: 'wallet', imageUrl: '/assets/banks/firstpay.png', logoText: '1stPay' },
  { name: 'Alfa Pay Wallet', type: 'wallet', imageUrl: '/assets/banks/alfa_pay.png', logoText: 'Alfa' },
  { name: 'HBL Konnect', type: 'wallet', imageUrl: '/assets/banks/hbl_konnect.png', logoText: 'Konnect' },
];

export function InstitutionLogo({
  institution,
  className = 'w-8 h-8',
}: {
  institution?: InstitutionInfo;
  className?: string;
}) {
  if (!institution) {
    return <PayPakLogoMark className={className} />;
  }

  const logoUrl = institution.imageUrl || getInstitutionLogoUrl(institution.name);

  if (logoUrl) {
    return (
      <div
        className={`${className} rounded-full overflow-hidden bg-white shadow-xs border border-slate-200/90 flex items-center justify-center shrink-0 p-0.5`}
      >
        <img
          src={logoUrl}
          alt={institution.name}
          className="w-full h-full object-cover rounded-full"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`${className} rounded-full flex items-center justify-center text-xs font-bold shrink-0 shadow-sm border border-slate-200`}
      style={{
        backgroundColor: institution.logoBg || '#EAEFF8',
        color: institution.logoColor || '#00A859',
      }}
    >
      {institution.logoText || institution.name.slice(0, 2).toUpperCase()}
    </div>
  );
}


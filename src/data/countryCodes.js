export const PHONE_PATTERNS = {
  RW: { pattern: /^\+250[0-9]{9}$/, label: 'Rwanda', dialCode: '+250', example: '+250 7XX XXX XXX', mobile: /^\+2507[0-9]{8}$/ },
  US: { pattern: /^\+1[2-9][0-9]{9}$/, label: 'USA/Canada', dialCode: '+1', example: '+1 XXX XXX XXXX', mobile: /^\+1[2-9][0-9]{9}$/ },
  GB: { pattern: /^\+44[1-9][0-9]{9,10}$/, label: 'UK', dialCode: '+44', example: '+44 XXXX XXXXXX', mobile: /^\+447[0-9]{9}$/ },
  KE: { pattern: /^\+254[0-9]{9}$/, label: 'Kenya', dialCode: '+254', example: '+254 7XX XXX XXX', mobile: /^\+2547[0-9]{8}$/ },
  UG: { pattern: /^\+256[0-9]{9}$/, label: 'Uganda', dialCode: '+256', example: '+256 7XX XXX XXX', mobile: /^\+2567[0-9]{8}$/ },
  TZ: { pattern: /^\+255[0-9]{9}$/, label: 'Tanzania', dialCode: '+255', example: '+255 7XX XXX XXX', mobile: /^\+2557[0-9]{8}$/ },
  ZA: { pattern: /^\+27[0-9]{9}$/, label: 'South Africa', dialCode: '+27', example: '+27 XX XXX XXXX', mobile: /^\+276[0-9]{8}$/ },
  NG: { pattern: /^\+234[0-9]{10}$/, label: 'Nigeria', dialCode: '+234', example: '+234 XXX XXX XXXX', mobile: /^\+2347[0-9]{9}$/ },
  IN: { pattern: /^\+91[6-9][0-9]{9}$/, label: 'India', dialCode: '+91', example: '+91 XXXXX XXXXX', mobile: /^\+91[6-9][0-9]{9}$/ },
  FR: { pattern: /^\+33[1-9][0-9]{8}$/, label: 'France', dialCode: '+33', example: '+33 X XX XX XX XX', mobile: /^\+336[0-9]{8}$/ },
  DE: { pattern: /^\+49[1-9][0-9]{9,11}$/, label: 'Germany', dialCode: '+49', example: '+49 XXX XXXXXXX', mobile: /^\+491[5-7][0-9]{9,10}$/ },
};

export const COUNTRY_CODES = Object.entries(PHONE_PATTERNS).map(([code, meta]) => ({
  code,
  label: `${meta.label} (${meta.dialCode})`,
  dialCode: meta.dialCode,
  example: meta.example,
}));

export const PREFIX_MAP = {
  '+250': 'RW', '+1': 'US', '+44': 'GB', '+254': 'KE',
  '+256': 'UG', '+255': 'TZ', '+27': 'ZA', '+234': 'NG',
  '+91': 'IN', '+33': 'FR', '+49': 'DE',
};

export default COUNTRY_CODES;

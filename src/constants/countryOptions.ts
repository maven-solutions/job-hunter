import countries from "./country.json";

const ALLOWED_COUNTRY_CODES = ["US", "GB"];

export const countryOptions = ALLOWED_COUNTRY_CODES.flatMap((code) => {
  const country = countries.find((item) => item.isoCode === code);
  if (!country) {
    return [];
  }

  return [
    {
      label: country.name,
      value: country.isoCode,
    },
  ];
});

export const defaultCountry = countryOptions[0];

export const formatCurrency = (
  value: number | string | undefined,
  currency: string = "EUR"
) => {
  if (value === undefined || value === null || value === "") return "--";
  const numValue = typeof value === "string" ? parseFloat(value) : value;
  if (isNaN(numValue)) return "--";
  if (currency === undefined || currency === null || currency === "") {
    return value.toLocaleString("pt-PT");
  }
  const supportedCurrencies = [
    "EUR",
    "USD",
    "GBP",
    "CHF",
    "SEK",
    "NOK",
    "DKK",
    "PLN",
    "CZK",
    "HUF",
    "RON",
    "BGN",
    "HRK",
    "RUB",
    "CNY",
    "JPY",
    "BRL",
    "MXN",
    "ARS",
    "CLP",
    "COP",
    "PEN",
    "UYU",
  ];
  if (!supportedCurrencies.includes(currency)) {
    return `${numValue.toLocaleString("pt-BR")} ${currency}`;
  }
  return new Intl.NumberFormat("pt-PT", {
    style: "currency",
    currency: currency,
  }).format(numValue);
};

export const formatPercentage = (value: number | string | undefined | null) => {
  if (value === undefined || value === null) return "--";
  const numValue = typeof value === "string" ? parseFloat(value) : value;
  if (isNaN(numValue)) return "--";
  return `${numValue.toFixed(2)}%`;
};

export const formatNumber = (value: number | undefined) => {
  if (value === undefined || value === null) return "--";
  return value.toLocaleString("pt-PT");
};

export const convertCardinalToOrdinal = (value: number) => {
  const suffixes = ["th", "st", "nd", "rd"];
  const v = value % 100;
  return value + (suffixes[(v - 20) % 10] || suffixes[v] || suffixes[0]);
};

export const clamp = (value: number, min?: number, max?: number): number => {
  if (value === undefined || value === null) return 0;
  if (isNaN(value)) return 0;
  if (min !== undefined && max !== undefined) {
    return Math.min(Math.max(value, min), max);
  }
  if (min !== undefined) {
    return Math.max(value, min);
  }
  if (max !== undefined) {
    return Math.min(value, max);
  }
  return value;
};

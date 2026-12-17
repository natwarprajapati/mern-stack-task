const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

export const formatCurrency = (amount: number | null | undefined): string =>
  inrFormatter.format(amount ?? 0);

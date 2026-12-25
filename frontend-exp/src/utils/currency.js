export const getUserCurrency = () => {
  try {
    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    return user.currency || "INR";
  } catch {
    return "INR";
  }
};

export const formatCurrency = (amount, currency = "INR") => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const currencySymbols = {
  INR: "₹",
  USD: "$",
  EUR: "€",
  GBP: "£",
};
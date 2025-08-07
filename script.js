const apiUrl = "https://open.er-api.com/v6/latest/USD";

const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const amount = document.getElementById("amount");
const result = document.getElementById("result");
const usdToInr = document.getElementById("usdToInr");
const inrToUsd = document.getElementById("inrToUsd");
const darkToggle = document.getElementById("darkModeToggle");
const themeLabel = document.getElementById("themeLabel");

// Currency map with country names
const currencyFullNames = {
  "USD": "United States Dollar",
  "INR": "Indian Rupee",
  "EUR": "Euro",
  "GBP": "British Pound",
  "JPY": "Japanese Yen",
  "AUD": "Australian Dollar",
  "CAD": "Canadian Dollar",
  "CNY": "Chinese Yuan",
  "CHF": "Swiss Franc",
  "NZD": "New Zealand Dollar",
  "AED": "UAE Dirham",
  "SGD": "Singapore Dollar",
  "SEK": "Swedish Krona",
  "ZAR": "South African Rand",
  "HKD": "Hong Kong Dollar",
  "KRW": "South Korean Won",
  "MXN": "Mexican Peso",
  "BRL": "Brazilian Real",
  "RUB": "Russian Ruble"
};

// Populate dropdowns
fetch(apiUrl)
  .then((res) => res.json())
  .then((data) => {
    const currencies = Object.keys(data.rates);
    currencies.forEach((currency) => {
      const fullName = currencyFullNames[currency] ? ` - ${currencyFullNames[currency]}` : "";
      const label = `${currency}${fullName}`;

      const option1 = document.createElement("option");
      option1.value = currency;
      option1.text = label;
      fromCurrency.appendChild(option1);

      const option2 = document.createElement("option");
      option2.value = currency;
      option2.text = label;
      toCurrency.appendChild(option2);
    });

    fromCurrency.value = "USD";
    toCurrency.value = "INR";
  });

// Currency Conversion
function convertCurrency() {
  const from = fromCurrency.value;
  const to = toCurrency.value;
  const amt = parseFloat(amount.value);

  if (isNaN(amt) || amt <= 0) {
    result.innerText = "Please enter a valid amount.";
    return;
  }

  fetch(`https://open.er-api.com/v6/latest/${from}`)
    .then((res) => res.json())
    .then((data) => {
      const rate = data.rates[to];
      const converted = (amt * rate).toFixed(2);
      result.innerText = `${amt} ${from} = ${converted} ${to}`;
    })
    .catch(() => {
      result.innerText = "Error fetching conversion rate.";
    });
}

// Live Prices (Auto-refresh)
function updateLivePrices() {
  fetch("https://open.er-api.com/v6/latest/USD")
    .then((res) => res.json())
    .then((data) => {
      const rateUSDINR = data.rates["INR"];
      const rateINRUSD = 1 / rateUSDINR;
      usdToInr.innerText = `💵 1 USD = ₹${rateUSDINR.toFixed(2)} INR`;
      inrToUsd.innerText = `🇮🇳 1 INR = $${rateINRUSD.toFixed(4)} USD`;
    })
    .catch(() => {
      usdToInr.innerText = "Couldn't load USD to INR rate";
      inrToUsd.innerText = "Couldn't load INR to USD rate";
    });
}

// Refresh every 60 seconds
updateLivePrices();
setInterval(updateLivePrices, 60000);

// 🌙 Dark Mode Setup
function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    darkToggle.checked = true;
    themeLabel.innerText = "🌙 Dark Mode";
  } else {
    document.body.classList.remove("dark");
    darkToggle.checked = false;
    themeLabel.innerText = "☀️ Light Mode";
  }
}

// Load saved theme
const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

// Toggle listener
darkToggle.addEventListener("change", () => {
  const theme = darkToggle.checked ? "dark" : "light";
  localStorage.setItem("theme", theme);
  applyTheme(theme);
});

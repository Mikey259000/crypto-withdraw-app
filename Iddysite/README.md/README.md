# Iddysite

## Setup
1. Extract all files from the ZIP into a folder named `Iddysite`.
2. Open `admin.html` and use password `Idaresit09`.
3. Edit BTC amount, fee, and payment address. Upload a picture if needed.
4. Click Save — USD will be calculated automatically from live BTC price.
5. User pages (`index.html` & `payment.html`) will display the withdrawal info.

## Notes
- All data is stored locally in the browser (localStorage) or in `data.json`.
- BTC→USD conversion is fetched from CoinGecko at save time.
- Admin can see the exchange rate used, user cannot.

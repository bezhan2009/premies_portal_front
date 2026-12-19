import { readColvir } from "../colvirRead.js";

// Exchange rates of Colvir, read through the portal backend.
function parseSoapResponse(xmlText) {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlText, "text/xml");

  const amountLists = xmlDoc.getElementsByTagNameNS(
    "http://bus.colvir.com/service/conversion/v1",
    "amountList",
  );

  const rates = [];

  for (let i = 0; i < amountLists.length; i++) {
    const node = amountLists[i];

    const getText = (tagName) => {
      const el = node.getElementsByTagNameNS(
        "http://bus.colvir.com/service/conversion/v1",
        tagName,
      );
      return el.length > 0 ? el[0].textContent : "";
    };

    rates.push({
      amount: parseFloat(getText("amount")),
      currencyFrom: getText("currencyFrom"),
      amountTo: parseFloat(getText("amountTo")),
      currencyTo: getText("currencyTo"),
      type: getText("type"),
    });
  }

  return rates;
}

/**
 * Today's exchange rates.
 * @returns {Promise<Array<{amount: number, currencyFrom: string, amountTo: number, currencyTo: string, type: string}>>}
 */
export async function fetchConversionRates() {
  return parseSoapResponse(await readColvir("conversion-rates"));
}

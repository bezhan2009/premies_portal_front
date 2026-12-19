import { readColvir } from "../colvirRead.js";

// Loan details of Colvir, read through the portal backend.

function parseLoanDetailsSoapResponse(xmlText) {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlText, "text/xml");

  const getElementValue = (parent, tagName) => {
    if (!parent) return "";
    // Try finding by local name in any namespace
    const elements = parent.getElementsByTagName("*");
    for (let i = 0; i < elements.length; i++) {
      if (elements[i].localName === tagName) return elements[i].textContent;
    }
    return "";
  };

  const findElement = (parent, tagName) => {
    if (!parent) return null;
    const elements = parent.getElementsByTagName("*");
    for (let i = 0; i < elements.length; i++) {
      if (elements[i].localName === tagName) return elements[i];
    }
    return null;
  };

  // Find the root response element
  const responseElem = xmlDoc.getElementsByTagNameNS("*", "loadLoanDetailsResponse")[0];
  if (!responseElem) return null;

  // Find the loan element
  const loanElem = findElement(responseElem, "loan");
  if (!loanElem) return null;

  // Find agreementData
  const agreementDataElem = findElement(loanElem, "agreementData");
  
  // Extract Params from agreementData
  const params = {
    referenceId: getElementValue(agreementDataElem, "colvirReferenceId"),
    contractNumber: getElementValue(agreementDataElem, "code"),
    statusName: getElementValue(findElement(agreementDataElem, "status"), "name"),
    productName: getElementValue(findElement(agreementDataElem, "product"), "name"),
    creditPurpose: getElementValue(findElement(agreementDataElem, "purpose"), "name"),
    creditPurposeCode: getElementValue(findElement(agreementDataElem, "purpose"), "code"),
    amount: getElementValue(agreementDataElem, "amount"),
    currency: getElementValue(agreementDataElem, "currency"),
    documentDate: getElementValue(agreementDataElem, "documentDate"),
    term: getElementValue(agreementDataElem, "termTU"),
    startDate: getElementValue(agreementDataElem, "dateFrom"),
    endDate: getElementValue(agreementDataElem, "dateTo"),
    department: getElementValue(findElement(agreementDataElem, "department"), "code"),
    clientDea: getElementValue(findElement(agreementDataElem, "deaClient"), "code"),
    // Add other fields if needed, but these are most important
  };

  // Helper to extract nested values
  const extractPcnByName = (nameToFind) => {
    const names = xmlDoc.getElementsByTagName("*");
    for (let i = 0; i < names.length; i++) {
      if (names[i].localName === "name" && names[i].textContent === nameToFind) {
        const parent = names[i].parentNode;
        return getElementValue(parent, "pcn");
      }
    }
    return "0";
  };

  const extractValueByCode = (codeToFind) => {
    const codes = xmlDoc.getElementsByTagName("*");
    for (let i = 0; i < codes.length; i++) {
      if (codes[i].localName === "code" && codes[i].textContent === codeToFind) {
        const parent = codes[i].parentNode;
        return getElementValue(parent, "value");
      }
    }
    return "";
  };

  params.interestRate = extractPcnByName("Проценты по кредиту");
  params.penaltyRate = extractPcnByName("Штраф за просрочку основного долга");
  params.expert = extractValueByCode("Z_342_LOAN_EXP");

  // Extract Balances (Balance accounts)
  const balanceAccountsRoot = findElement(loanElem, "balanceAccounts");
  const balanceNodes = balanceAccountsRoot ? balanceAccountsRoot.getElementsByTagName("*") : [];
  const balances = [];
  
  for (let i = 0; i < balanceNodes.length; i++) {
    const node = balanceNodes[i];
    if (node.localName === "balanceAccount") {
      const balance = getElementValue(node, "balance");
      const curr = getElementValue(node, "currCode");
      balances.push({
        code: getElementValue(node, "nps"),
        name: getElementValue(node, "accCode"),
        amount: `${balance} ${curr}`,
        nps: getElementValue(node, "nps"),
        accCode: getElementValue(node, "accCode"),
        balance: balance,
        currCode: curr,
        activeFl: getElementValue(node, "activeFl"),
        colvirReferenceId: getElementValue(node, "colvirReferenceId"),
      });
    }
  }

  // Extract Analytical Accounts (Move them to balances if needed or keep separate)
  // For now, let's keep them in the same list if the UI only has one "Balances" tab
  // Or we can add an 'analyticalAccounts' field to the return object
  const analyticalAccountsRoot = findElement(loanElem, "analyticalAccounts");
  const analyticalNodes = analyticalAccountsRoot ? analyticalAccountsRoot.getElementsByTagName("*") : [];
  const analyticalAccounts = [];
  
  for (let i = 0; i < analyticalNodes.length; i++) {
    const node = analyticalNodes[i];
    if (node.localName === "analyticalAccount") {
      analyticalAccounts.push({
        code: getElementValue(node, "anCode"),
        name: getElementValue(node, "anCode"), // Usually specific codes like CR_AMT
        amount: `${getElementValue(node, "amount")} ${getElementValue(node, "currencyCode")}`,
        sign: getElementValue(node, "sign"),
      });
    }
  }

  // Extract Payment Options
  const paymentOptionsRoot = findElement(loanElem, "paymentOptions");
  const paymentNodes = paymentOptionsRoot ? paymentOptionsRoot.getElementsByTagName("*") : [];
  const paymentOptions = [];
  
  for (let i = 0; i < paymentNodes.length; i++) {
    const node = paymentNodes[i];
    if (node.localName === "paymentOption") {
      paymentOptions.push({
        code: getElementValue(node, "code"),
        name: getElementValue(node, "name"),
        account: getElementValue(node, "account"),
        colvirReferenceId: getElementValue(node, "colvirReferenceId"),
      });
    }
  }

  return { params, balances, analyticalAccounts, paymentOptions };
}

export async function fetchLoanDetails(referenceId) {
  try {
    return parseLoanDetailsSoapResponse(await readColvir(`loan-details?referenceId=${encodeURIComponent(referenceId)}`));
  } catch (error) {
    console.error("Error fetching loan details:", error);
    throw error;
  }
}

// A repayment sent straight from the browser had no journal, limits or role
// check. The journalled repayment (features/loanRepayment) replaces it.
export async function repayLoanSoap() {
  throw new Error("Погашение выполняется через журнал погашений в поиске АБС");
}

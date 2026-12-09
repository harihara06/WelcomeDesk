// Free public lookups used to auto-fill forms. Both fail soft: on any error
// they resolve to null and the candidate just types the values in.
export const lookupPincode = async pin => {
  try {
    const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
    const json = await res.json();
    const office = json?.[0]?.PostOffice?.[0];
    if (!office) return null;
    return { area: office.Name, district: office.District, state: office.State };
  } catch {
    return null;
  }
};

export const lookupIfsc = async ifsc => {
  try {
    const res = await fetch(`https://ifsc.razorpay.com/${ifsc}`);
    if (!res.ok) return null;
    const json = await res.json();
    return { bank: json.BANK, branch: json.BRANCH, city: json.CITY };
  } catch {
    return null;
  }
};

// TODO: replace with the real penny-drop (₹1 test deposit) verification API.
// It must resolve with the account holder's name as registered at the bank,
// or null if the account could not be verified. (Mock until backend is ready.)
export const verifyBankAccount = ({ accountHolderName }) =>
  new Promise(resolve =>
    setTimeout(
      () => resolve({ nameAtBank: (accountHolderName || "").toUpperCase() }),
      1200
    )
  );

// TODO: replace with the real EPFO / UAN employment-history API.
// It must resolve with a list of { companyName, joiningDate, exitDate } (ISO
// dates, exitDate null for the current employer), or null if nothing was found.
// (Mock until the backend is ready.)
export const fetchEpfHistory = uan =>
  new Promise(resolve =>
    setTimeout(
      () =>
        resolve(
          /^\d{12}$/.test(uan)
            ? [
                { companyName: "Freshworks", joiningDate: "2023-04-01", exitDate: null },
                { companyName: "Zoho", joiningDate: "2021-07-01", exitDate: "2023-03-31" },
              ]
            : null
        ),
      1200
    )
  );

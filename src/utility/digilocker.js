// Documents the candidate can tick on the verification step.
// `digilocker: true` means the document can be fetched from DigiLocker.
export const HANDY_DOCUMENTS = [
  { id: "pan", label: "PAN card", digilocker: true, tag: "PAN" },
  { id: "aadhaar", label: "Aadhaar card", digilocker: true, tag: "Aadhaar (masked)" },
  { id: "photo", label: "Passport-size photo" },
  { id: "cheque", label: "Cancelled cheque or passbook" },
  {
    id: "certificates",
    label: "10th, 12th, degree certificates",
    digilocker: true,
    tag: "10th, 12th & degree certificates",
  },
  { id: "relieving", label: "Relieving letters" },
  { id: "payslips", label: "Last 3 payslips" },
  { id: "emergency", label: "Emergency contact & 1 reference" },
];

// Form fields DigiLocker can fill, per document.
const FIELDS_BY_DOC = {
  aadhaar: [
    "fullName",
    "dob",
    "gender",
    "aadhaar",
    "permanent.addressLine1",
    "permanent.addressLine2",
    "permanent.pincode",
    "permanent.state",
    "permanent.city",
  ],
  certificates: ["education"],
  pan: ["pan"],
};

// TODO: replace with the real DigiLocker authorization + fetch call.
// It must resolve with whatever DigiLocker actually returned; any field that
// is missing or empty is left for the candidate to type in manually.
// (Mock data below until the backend is ready.)
export const fetchDigiLockerData = selectedDocIds =>
  new Promise(resolve => {
    setTimeout(() => {
      const mock = {
        fullName: "Kavisree R",
        dob: "1999-08-14",
        gender: "female",
        aadhaar: "XXXXXXXX4821",
        pan: "ABCPR1234K",
        "permanent.addressLine1": "12, 3rd Cross Street",
        "permanent.addressLine2": "Kasturba Nagar",
        "permanent.pincode": "600020",
        "permanent.state": "Tamil Nadu",
        "permanent.city": "chennai",
        education: [
          {
            institute: "Kendriya Vidyalaya, Chennai",
            degree: "Class 10 · CBSE",
            yearOfPassing: "2015",
            grade: "92.4%",
          },
          {
            institute: "Kendriya Vidyalaya, Chennai",
            degree: "Class 12 · CBSE",
            yearOfPassing: "2017",
            grade: "89.2%",
          },
        ],
      };
      const data = {};
      selectedDocIds.forEach(id =>
        (FIELDS_BY_DOC[id] || []).forEach(f => {
          if (mock[f]) data[f] = mock[f];
        })
      );
      resolve(data);
    }, 1200);
  });

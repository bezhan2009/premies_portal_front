// Recovered from the production release. Shared dependencies are bound once.
export default function bindGiftCardCredit({
  CheckBox,
  FileUpload,
  Input,
  Select,
  Spinner,
  __activPhotoCompress,
  back_side_of_the_passport_file,
  file,
  fileIcon,
  formaterDate,
  front_side_of_the_passport_file,
  getCreditById,
  jsxRuntimeExports,
  loanTypes,
  offis,
  personImg,
  reactExports,
  save,
  statusCredit,
  useFormStore,
  useNavigate,
  useParams
}) {
  return function GiftCardCredit({ edit: i = false }) {
    const [u, d] = reactExports.useState(false), { data: f, errors: p, setData: m, validate: h, setDataMore: g } = useFormStore(), v = useNavigate(), { id: A } = useParams(), b = {
      name: {
        required: true
      },
      surname: {
        required: true
      },
      phone: {
        required: true
      },
      inn: {
        required: true
      },
      client_code: {
        required: true
      },
      loan_type: {
        required: true
      },
      address: {
        required: true
      },
      branch_office: {
        required: true
      },
      workplace: {
        required: true
      },
      employment_date: {
        required: true
      },
      salary: {
        required: true
      },
      loan_purpose: {
        required: true
      },
      loan_amount: {
        required: true
      },
      credit_status_id: {
        required: true
      }
    }, E = (S) => {
      if (!S) return "";
      try {
        const C = new Date(S);
        if (isNaN(C.getTime())) {
          const _ = String(S).match(/^(\d{2})\.(\d{2})\.(\d{4})/);
          if (_) {
            const R = /* @__PURE__ */ new Date(`${_[3]}-${_[2]}-${_[1]}`);
            if (!isNaN(R.getTime())) return R.toISOString();
          }
          return S;
        }
        return C.toISOString();
      } catch {
        return S;
      }
    }, j = async () => {
      const S = h(b);
      if (console.log("isValid", S), !!S) try {
        const C = new FormData();
        f.front_side_of_the_passport_file && C.append("front_side_of_the_passport_file", (await __activPhotoCompress(f.front_side_of_the_passport_file,{preserveDetail:true}))), f.back_side_of_the_passport_file && C.append("back_side_of_the_passport_file", (await __activPhotoCompress(f.back_side_of_the_passport_file,{preserveDetail:true}))), f.selfie_with_passport_file && C.append("selfie_with_passport_file", (await __activPhotoCompress(f.selfie_with_passport_file,{preserveDetail:true}))), f.income_proof_document_file && C.append("income_proof_document_file", (await __activPhotoCompress(f.income_proof_document_file,{preserveDetail:true}))), C.append("name", f.name.trim() || ""), C.append("surname", f.surname.trim() || ""), C.append("patronymic", f.middle_name.trim() || ""), C.append("client_code", String(f.client_code) || ""), C.append("employment_date", E(f.employment_date + "T00:00:00Z")), C.append("phone", String(f.phone) || ""), C.append("workplace", f.workplace || ""), C.append("loan_type", f.loan_type || ""), C.append("branch_office", f.branch_office || ""), C.append("additional_income_source", f.additional_income_source || ""), C.append("additional_income_amount", f.additional_income_amount || ""), C.append("credit_status_id", f.credit_status_id), C.append("credit_status", statusCredit.find((R) => +R.value == +f.credit_status_id)), C.append("inn", String(f.inn) || ""), C.append("loan_purpose", f.loan_purpose || ""), C.append("salary", f.salary || ""), C.append("loan_term", f.loan_term || ""), C.append("loan_amount", f.loan_amount || ""), C.append("address", f.address);
        const _ = "http://10.65.10.20:7777";
        if (i) {
          const R = await fetch(`${_}/credits/${f.ID}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("access_token") || ""}` },
            method: "PATCH",
            body: C
          });
          if (!R.ok) throw new Error(`HTTP error! status: ${R.status}`);
          const D = await R.json();
          console.log("\u0423\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E:", D), alert("\u0414\u0430\u043D\u043D\u044B\u0435 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B!");
        } else {
          const R = await fetch(`${_}/credits`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("access_token") || ""}` },
            method: "POST",
            body: C
          });
          if (!R.ok) throw new Error(`HTTP error! status: ${R.status}`);
          const D = await R.json();
          console.log("\u0423\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E:", D), v(0), alert("\u0414\u0430\u043D\u043D\u044B\u0435 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B!");
        }
      } catch (C) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438:", C), alert("\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0438 \u0434\u0430\u043D\u043D\u044B\u0445");
      }
    }, w = async () => {
      if (i) try {
        d(true), console.log("edit id", A);
        const S = await getCreditById(A);
        g({
          ...S,
          employment_date: formaterDate(S == null ? void 0 : S.employment_date, "dateOnly")
        });
      } catch (S) {
        console.error(S);
      } finally {
        d(false);
      }
    };
    return console.log("data", f), console.log("errors", p), reactExports.useEffect(() => {
      w();
    }, []), jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {
      children: jsxRuntimeExports.jsx("div", {
        className: "gift-card-credit content-page",
        children: u ? jsxRuntimeExports.jsx(Spinner, {}) : jsxRuntimeExports.jsxs("main", {
          children: [
            jsxRuntimeExports.jsx("h1", {
              children: "\u0412\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430! \u0421\u043B\u0435\u0434\u0443\u0439\u0442\u0435 \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0430\u043C"
            }),
            jsxRuntimeExports.jsxs("div", {
              className: "header-passport",
              children: [
                jsxRuntimeExports.jsx(FileUpload, {
                  edit: i,
                  errors: p,
                  onChange: (S) => m("front_side_of_the_passport_file", S),
                  placeholderImage: front_side_of_the_passport_file,
                  id: "front_side_of_the_passport_file",
                  value: i ? f == null ? void 0 : f.front_side_of_the_passport : f == null ? void 0 : f.front_side_of_the_passport_file,
                  width: 340
                }),
                jsxRuntimeExports.jsx("img", {
                  src: file,
                  alt: "file",
                  width: 16
                }),
                jsxRuntimeExports.jsx(FileUpload, {
                  edit: i,
                  errors: p,
                  onChange: (S) => m("back_side_of_the_passport_file", S),
                  placeholderImage: back_side_of_the_passport_file,
                  id: "back_side_of_the_passport_file",
                  value: i ? f == null ? void 0 : f.back_side_of_the_passport : f == null ? void 0 : f.back_side_of_the_passport_file,
                  width: 340
                }),
                jsxRuntimeExports.jsx("img", {
                  src: file,
                  alt: "file",
                  width: 16
                }),
                jsxRuntimeExports.jsx(FileUpload, {
                  edit: i,
                  errors: p,
                  onChange: (S) => m("selfie_with_passport_file", S),
                  placeholderImage: personImg,
                  id: "selfie_with_passport_file",
                  value: i ? f == null ? void 0 : f.selfie_with_passport : f == null ? void 0 : f.selfie_with_passport_file,
                  width: 220
                }),
                jsxRuntimeExports.jsx("img", {
                  src: file,
                  alt: "file",
                  width: 16
                }),
                jsxRuntimeExports.jsx(FileUpload, {
                  edit: i,
                  errors: p,
                  onChange: (S) => m("income_proof_document_file", S),
                  placeholderImage: fileIcon,
                  id: "income_proof_document_file",
                  value: i ? f == null ? void 0 : f.income_proof_document : f == null ? void 0 : f.income_proof_document_file,
                  width: 220
                }),
                jsxRuntimeExports.jsxs("div", {
                  children: [
                    jsxRuntimeExports.jsx(CheckBox, {
                      title: "\u041B\u0438\u0447\u043D\u043E\u0441\u0442\u044C \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0430?",
                      value: f.identity_verified,
                      onChange: (S) => m("identity_verified", S)
                    }),
                    jsxRuntimeExports.jsx(CheckBox, {
                      title: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0421\u041C\u0421?",
                      value: f.is_new_client,
                      onChange: (S) => m("is_new_client", S)
                    })
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsxs("div", {
              className: "content-form-credit",
              children: [
                jsxRuntimeExports.jsx(Input, {
                  className: "div1",
                  placeholder: "\u0424\u0430\u043C\u0438\u043B\u0438\u044F",
                  onChange: (S) => m("surname", S),
                  value: f == null ? void 0 : f.surname,
                  error: p,
                  id: "surname"
                }),
                jsxRuntimeExports.jsx(Input, {
                  className: "div2",
                  placeholder: "\u0418\u043C\u044F",
                  onChange: (S) => m("name", S),
                  value: f == null ? void 0 : f.name,
                  error: p,
                  id: "name"
                }),
                jsxRuntimeExports.jsx(Input, {
                  className: "div3",
                  placeholder: "\u041E\u0442\u0447\u0435\u0441\u0442\u0432\u043E",
                  onChange: (S) => m("middle_name", S),
                  value: f == null ? void 0 : f.middle_name,
                  error: p,
                  id: "middle_name"
                }),
                jsxRuntimeExports.jsx(Input, {
                  type: "date",
                  className: "div4",
                  placeholder: "\u0414\u0430\u0442\u0430 \u0442\u0440\u0443\u0434\u043E\u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430",
                  onChange: (S) => m("employment_date", S),
                  value: f == null ? void 0 : f.employment_date,
                  error: p,
                  id: "employment_date"
                }),
                jsxRuntimeExports.jsx(Input, {
                  className: "div5",
                  placeholder: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D",
                  onChange: (S) => m("phone", S),
                  value: f == null ? void 0 : f.phone,
                  error: p,
                  id: "phone"
                }),
                jsxRuntimeExports.jsx(Input, {
                  className: "div7",
                  placeholder: "\u0417\u0430\u0440\u0430\u0431\u043E\u0442\u043D\u0430\u044F \u043F\u043B\u0430\u0442\u0430",
                  onChange: (S) => m("salary", S),
                  value: f == null ? void 0 : f.salary,
                  error: p,
                  id: "salary"
                }),
                jsxRuntimeExports.jsx(Input, {
                  className: "div8",
                  placeholder: "\u041C\u0435\u0441\u0442\u043E \u0440\u0430\u0431\u043E\u0442\u044B",
                  onChange: (S) => m("workplace", S),
                  value: f == null ? void 0 : f.workplace,
                  error: p,
                  id: "workplace"
                }),
                jsxRuntimeExports.jsx(Select, {
                  className: "div11",
                  id: "loan_type",
                  value: f == null ? void 0 : f.loan_type,
                  onChange: (S) => m("loan_type", S),
                  options: loanTypes,
                  error: p
                }),
                jsxRuntimeExports.jsx(Select, {
                  className: "div10",
                  id: "branch_office",
                  value: f == null ? void 0 : f.branch_office,
                  onChange: (S) => m("branch_office", S),
                  options: offis,
                  error: p
                }),
                jsxRuntimeExports.jsx(Input, {
                  className: "div12",
                  placeholder: "\u0414\u043E\u043F. \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u0434\u043E\u0445\u043E\u0434\u0430",
                  onChange: (S) => m("additional_income_source", S),
                  value: f == null ? void 0 : f.additional_income_source,
                  error: p,
                  id: "additional_income_source"
                }),
                jsxRuntimeExports.jsx(Input, {
                  className: "div13",
                  placeholder: "\u0421\u0443\u043C\u043C\u0430 \u0434\u043E\u043F. \u0434\u043E\u0445\u043E\u0434\u0430",
                  onChange: (S) => m("additional_income_amount", S),
                  value: f == null ? void 0 : f.additional_income_amount,
                  error: p,
                  id: "additional_income_amount"
                }),
                jsxRuntimeExports.jsx(Input, {
                  className: "div16",
                  placeholder: "\u0418\u041D\u041D",
                  onChange: (S) => m("inn", S),
                  value: f == null ? void 0 : f.inn,
                  error: p,
                  id: "inn"
                }),
                jsxRuntimeExports.jsx(Input, {
                  className: "div17",
                  placeholder: "\u0426\u0435\u043B\u044C \u043A\u0440\u0435\u0434\u0438\u0442\u0430",
                  onChange: (S) => m("loan_purpose", S),
                  value: f == null ? void 0 : f.loan_purpose,
                  error: p,
                  id: "loan_purpose"
                }),
                jsxRuntimeExports.jsx(Input, {
                  className: "div19",
                  placeholder: "\u0421\u0440\u043E\u043A \u043A\u0440\u0435\u0434\u0438\u0442\u0430 (\u043C\u0435\u0441.)",
                  onChange: (S) => m("loan_term", S),
                  value: f == null ? void 0 : f.loan_term,
                  error: p,
                  id: "loan_term"
                }),
                jsxRuntimeExports.jsx(Input, {
                  className: "div21",
                  placeholder: "\u0421\u0443\u043C\u043C\u0430 \u043A\u0440\u0435\u0434\u0438\u0442\u0430",
                  onChange: (S) => m("loan_amount", S),
                  value: f == null ? void 0 : f.loan_amount,
                  error: p,
                  id: "loan_amount"
                }),
                jsxRuntimeExports.jsx(Input, {
                  className: "div23",
                  placeholder: "\u0410\u0434\u0440\u0435\u0441",
                  onChange: (S) => m("address", S),
                  value: f == null ? void 0 : f.address,
                  error: p,
                  id: "address"
                }),
                jsxRuntimeExports.jsx(Select, {
                  className: "div24",
                  id: "credit_status_id",
                  value: f == null ? void 0 : f.credit_status_id,
                  onChange: (S) => m("credit_status_id", S),
                  options: statusCredit,
                  error: p
                }),
                jsxRuntimeExports.jsx(Input, {
                  className: "div28",
                  placeholder: "\u0418\u043D\u0434\u0435\u043A\u0441",
                  onChange: (S) => m("client_code", S),
                  value: f == null ? void 0 : f.client_code,
                  error: p,
                  id: "client_code"
                })
              ]
            }),
            jsxRuntimeExports.jsx("footer", {
              children: jsxRuntimeExports.jsxs("button", {
                onClick: () => j(),
                children: [
                  jsxRuntimeExports.jsx("img", {
                    src: save,
                    alt: ""
                  }),
                  jsxRuntimeExports.jsx("span", {
                    children: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
                  })
                ]
              })
            })
          ]
        })
      })
    });
  };
}

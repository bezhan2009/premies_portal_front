// Recovered from the test release. Shared dependencies are bound once.
export default function bindGiftCard({
  AlertMessage,
  CheckBox,
  ClientDocumentUploadModal,
  ClientDocumentsTable,
  ClientSelectorModal,
  DocumentPreviewModal,
  Download,
  FileCheck2,
  FileUpload,
  Input,
  RadioSelect,
  Save,
  Search$1,
  Select,
  Send,
  Spinner,
  USTypes,
  back_side_of_the_passport_file,
  complianceOptionFallbacks,
  complianceScores,
  districtTypes,
  docTypes,
  extractSection,
  file,
  findDateNearKeyword,
  formaterDate,
  front_side_of_the_passport_file,
  getApplicationById,
  getClientDocumentsByINN,
  jsxRuntimeExports,
  mastercardImage,
  mcCards,
  nationalImage,
  ncCards,
  personImg,
  reactExports,
  reginTypes,
  streetTypes,
  useFormStore,
  useNavigate,
  useParams,
  visaCards,
  visaImage
}) {
  return function GiftCard({ edit: i = false }) {
    const [u, d] = reactExports.useState(false), [f, p] = reactExports.useState(false), [m, h] = reactExports.useState(false), [g, v] = reactExports.useState(false), [A, b] = reactExports.useState(false), [E, j] = reactExports.useState(null), [w, S] = reactExports.useState({
      fullName: null,
      cardName: null
    }), [C, _] = reactExports.useState({
      fullName: null,
      cardName: null
    }), [R, M] = reactExports.useState({
      fullName: false,
      cardName: false
    }), { data: T, errors: D, setData: O, validate: q, setDataMore: Y } = useFormStore(), te = useNavigate(), { id: ne } = useParams(), le = {
      fullName: reactExports.useRef(null),
      cardName: reactExports.useRef(null)
    }, ce = () => ({
      Authorization: `Bearer ${localStorage.getItem("access_token")}`,
      "Content-Type": "application/json"
    }), fe = reactExports.useCallback(async (ir, vr, er) => {
      if (!ir || ir.trim().length < 2) {
        S((Er) => ({
          ...Er,
          [er]: null
        })), _((Er) => ({
          ...Er,
          [er]: null
        })), M((Er) => ({
          ...Er,
          [er]: false
        }));
        return;
      }
      if (T.application_status_id === 8) {
        S((Er) => ({
          ...Er,
          [er]: false
        })), _((Er) => ({
          ...Er,
          [er]: null
        })), M((Er) => ({
          ...Er,
          [er]: false
        }));
        return;
      }
      try {
        if (M((dn) => ({
          ...dn,
          [er]: true
        })), !localStorage.getItem("access_token")) {
          console.error("\u0422\u043E\u043A\u0435\u043D \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
          return;
        }
        const Gr = await fetch("http://10.65.10.19:7575/terror-list/best-match", {
          method: "POST",
          headers: ce(),
          body: JSON.stringify({
            name: ir.trim(),
            bday: (vr == null ? void 0 : vr.trim()) || ""
          })
        });
        if (Gr.ok) {
          const kn = (await Gr.json()).match || null;
          S((In) => ({
            ...In,
            [er]: !!kn
          })), _((In) => ({
            ...In,
            [er]: kn
          }));
        } else if (Gr.status === 404) S((dn) => ({
          ...dn,
          [er]: false
        })), _((dn) => ({
          ...dn,
          [er]: null
        }));
        else throw new Error(`HTTP error! status: ${Gr.status}`);
      } catch (Er) {
        console.error(`\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0435 \u0441\u043F\u0438\u0441\u043A\u0430 \u0442\u0435\u0440\u0440\u043E\u0440\u0438\u0441\u0442\u043E\u0432 (${er}):`, Er), S((Gr) => ({
          ...Gr,
          [er]: null
        })), _((Gr) => ({
          ...Gr,
          [er]: null
        }));
      } finally {
        M((Er) => ({
          ...Er,
          [er]: false
        }));
      }
    }, [
      T.application_status_id
    ]), ue = reactExports.useCallback((ir, vr) => {
      le.fullName.current && clearTimeout(le.fullName.current), le.fullName.current = setTimeout(async () => {
        await fe(ir, vr, "fullName");
      }, 800);
    }, [
      fe
    ]), ge = reactExports.useCallback((ir) => {
      le.cardName.current && clearTimeout(le.cardName.current), le.cardName.current = setTimeout(async () => {
        await fe(ir, T.birth_date, "cardName");
      }, 800);
    }, [
      fe,
      T.birth_date
    ]), me = (ir) => {
      if (O("birth_date", ir), T.application_status_id === 8) return;
      const vr = `${T.surname || ""} ${T.name || ""} ${T.patronymic || ""}`.trim();
      vr.length >= 2 && ue(vr, ir), T.card_name && T.card_name.trim().length >= 2 && ge(T.card_name.trim());
    }, [se, oe] = reactExports.useState([]), [pe, xe] = reactExports.useState(false), [ie, be] = reactExports.useState(0), [Ae, ye] = reactExports.useState(false), [_e] = reactExports.useState([
      {
        value: "accepted",
        label: "\u0417\u0430\u044F\u0432\u043A\u0430 \u043F\u0440\u0438\u043D\u044F\u0442\u0430"
      },
      {
        value: "rejected",
        label: "\u0417\u0430\u044F\u0432\u043A\u0430 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0430"
      },
      {
        value: "card_opened",
        label: "\u041A\u0430\u0440\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u0430"
      }
    ]), [we, ve] = reactExports.useState(complianceOptionFallbacks), [Se, Re] = reactExports.useState(complianceScores), [$e, Pe] = reactExports.useState(null), [Te, Ie] = reactExports.useState(""), [jt, ut] = reactExports.useState(false), [it, Je] = reactExports.useState([]), [$t, kt] = reactExports.useState([]), [sr, Cr] = reactExports.useState(false), [Ht, wr] = reactExports.useState(null), [cr, _r] = reactExports.useState(false);
    reactExports.useEffect(() => {
      (async () => {
        if (!T.inn || T.inn.trim().length === 0) {
          kt([]);
          return;
        }
        try {
          _r(true);
          const vr = await getClientDocumentsByINN(T.inn);
          kt(vr);
        } catch (vr) {
          console.error("Failed to load documents for INN", vr);
        } finally {
          _r(false);
        }
      })();
    }, [
      T.inn
    ]), reactExports.useEffect(() => {
      (async () => {
        try {
          const vr = localStorage.getItem("access_token"), er = await fetch("http://10.65.10.19:7575/application-offices", {
            headers: {
              Authorization: `Bearer ${vr}`
            }
          });
          if (er.ok) {
            const Er = await er.json();
            Je(Array.isArray(Er) ? Er : []);
          }
        } catch (vr) {
          console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043E\u0444\u0438\u0441\u043E\u0432:", vr);
        }
      })();
    }, []), reactExports.useEffect(() => {
      if (T.passport_issued_at) {
        const ir = new Date(T.passport_issued_at);
        if (!isNaN(ir)) {
          const vr = new Date(ir);
          vr.setFullYear(vr.getFullYear() + 10), vr.setDate(vr.getDate() - 1);
          const er = vr.toISOString().split("T")[0];
          T.passport_deadline !== er && O("passport_deadline", er);
        }
      }
    }, [
      T.passport_issued_at
    ]);
    const lr = {
      surname: {
        required: true
      },
      name: {
        required: true
      },
      phone_number: {
        required: true
      }
    }, dr = (ir, vr = "error", er = 5e3) => {
      j({
        message: ir,
        type: vr,
        duration: er
      });
    }, mn = () => {
      j(null);
    }, Rr = (ir) => {
      O("is_new_client", ir), ye(ir), ir ? O("message_type", "") : (O("message_type", "nosms"), O("rejection_reason", ""));
    }, Nr = (ir) => {
      O("message_type", ir), ir !== "rejected" && O("rejection_reason", "");
    }, Wr = (ir, vr) => {
      if (O(ir, vr), T.application_status_id === 8) return;
      const er = ir === "surname" ? vr : T.surname || "", Er = ir === "name" ? vr : T.name || "", Gr = ir === "patronymic" ? vr : T.patronymic || "", dn = `${er} ${Er} ${Gr}`.trim();
      dn.length >= 2 ? ue(dn, T.birth_date) : S((kn) => ({
        ...kn,
        fullName: null
      }));
    }, Pr = (ir) => {
      O("card_name", ir), T.application_status_id !== 8 && (ir && ir.trim().length >= 2 ? ge(ir.trim()) : S((vr) => ({
        ...vr,
        cardName: null
      })));
    }, Ir = async (ir) => {
      try {
        const er = await fetch(`http://10.65.10.19:5000/addresses?clientIndex=${ir}`, {
          method: "GET",
          headers: ce()
        });
        if (!er.ok) throw new Error(`HTTP error! status: ${er.status}`);
        return await er.json();
      } catch (vr) {
        throw console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u043A\u043B\u0438\u0435\u043D\u0442\u0430:", vr), vr;
      }
    }, zr = async (ir) => {
      O("surname", ir.surname || ""), O("name", ir.name || ""), O("patronymic", ir.patronymic || ""), O("phone_number", ir.phone || "");
      const vr = `${ir.ltn_name || ""} ${ir.ltn_surname || ""}`.trim();
      O("card_name", vr);
      const er = docTypes.find((Er) => Er.label === ir.identdoc_name);
      if (er && O("type_of_certificate", er.value), O("documents_series", ir.identdoc_series || ""), O("document_number", ir.identdoc_num || ""), ir.identdoc_date) {
        const Er = ir.identdoc_date.split(".");
        if (Er.length === 3) {
          const Gr = `${Er[2]}-${Er[1].padStart(2, "0")}-${Er[0].padStart(2, "0")}`;
          O("passport_issued_at", Gr);
        }
      }
      O("issued_by", ir.identdoc_orgname || ""), O("inn", ir.tax_code || ""), O("client_code", ir.client_code || "");
      try {
        b(true);
        const Er = await Ir(ir.client_code);
        if (Er.birth_date) {
          const In = new Date(Er.birth_date).toISOString().split("T")[0];
          O("birth_date", In);
        }
        if (Er.is_resident !== void 0 && O("is_resident", Er.is_resident), Er.country && Er.country.Name && O("country", Er.country.Name), Er.sex === "M" ? O("gender", true) : Er.sex === "F" && O("gender", false), Er.detailed_addresses && Er.detailed_addresses.length > 0) {
          const kn = Er.detailed_addresses[0];
          kn.region && O("region", kn.region), kn.city && O("populated", kn.city), kn.district && O("district", kn.district), kn.street && O("street", kn.street), kn.house_number && O("house_number", kn.house_number), kn.flat && kn.flat !== "0" && O("apartment_number", kn.flat), kn.country && O("country", kn.country);
        }
        Er.tax_identification_number && O("inn", Er.tax_identification_number), Er.name && O("surname", Er.last_name || Er.name || ""), Er.first_name && O("name", Er.first_name || ""), Er.middle_name && O("patronymic", Er.middle_name || ""), Er.swift_name ? O("card_name", Er.swift_name) : Er.latin_first_name && Er.latin_last_name && O("card_name", `${Er.latin_first_name} ${Er.latin_last_name}`);
        const Gr = `${Er.last_name || ""} ${Er.first_name || ""} ${Er.middle_name || ""}`.trim(), dn = Er.birth_date ? new Date(Er.birth_date).toISOString().split("T")[0] : null;
        if (T.application_status_id !== 8) {
          Gr.length >= 2 && ue(Gr, dn);
          const kn = Er.swift_name || `${Er.latin_first_name || ""} ${Er.latin_last_name || ""}`.trim();
          kn.length >= 2 && await fe(kn, dn, "cardName");
        } else S({
          fullName: false,
          cardName: false
        }), _({
          fullName: null,
          cardName: null
        });
        dr("\u0414\u0430\u043D\u043D\u044B\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u044B \u0438\u0437 \u0410\u0411\u0421", "success", 5e3);
      } catch (Er) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u043A\u043B\u0438\u0435\u043D\u0442\u0430:", Er), dr("\u041E\u0441\u043D\u043E\u0432\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u044B, \u043D\u043E \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0434\u0435\u0442\u0430\u043B\u0438 \u043A\u043B\u0438\u0435\u043D\u0442\u0430", "warning", 5e3);
      } finally {
        b(false);
      }
    }, or = (ir) => {
      let vr = "", er = "", Er = "", Gr = "", dn = "", kn = null, In = null, Ma = null;
      const es = ir.match(/([A-Z]{2,})<<+([A-Z]{2,})/);
      es && (vr = es[1], er = es[2]);
      const Ba = ir.match(/\b(\d{7})([MF])(\d{7})(TJK|UZB|KGZ|KAZ|RUS|UKR)\b/);
      if (Ba) {
        const Ms = (Ys) => {
          const Ls = parseInt(Ys.substring(0, 2), 10), Xa = Ys.substring(2, 4), gs = Ys.substring(4, 6);
          return `${Ls > 30 ? 1900 + Ls : 2e3 + Ls}-${Xa}-${gs}`;
        };
        kn = Ms(Ba[1].substring(0, 6)), Ma = Ba[2] === "F", In = Ms(Ba[3].substring(0, 6));
      }
      const Oa = ir.match(/IDTJK([A-Z])(\d{8})\d?(\d{13})/);
      Oa && (Er = Oa[1], Gr = Oa[2], dn = Oa[3]);
      const Za = (Ms) => {
        if (!Ms) return "";
        const Ys = Ms.match(/[А-ЯЁҶӢҲӮҚҒ]{2,}/);
        return Ys ? Ys[0] : "";
      }, js = [
        "\u041D\u043E\u043C /",
        "/ Name",
        `
KARIMOV`,
        `
BEZHAN`
      ];
      vr && js.push(`
` + vr);
      const _s = extractSection(ir, [
        "\u041D\u0430\u0441\u0430\u0431 /",
        "Haca6 /",
        "\u041D\u0430\u0441\u0430\u0431/",
        `Surname
`
      ], js), os = Za(_s), Ds = extractSection(ir, [
        `/ Name

`,
        `Name

`
      ], [
        "\u041D\u043E\u043C\u0438 \u043F\u0430\u0434\u0430\u0440",
        "Father's name",
        "Document No",
        "\u0420\u0430\u043A\u0430\u043C\u0438 \u0448\u0438\u043D\u043E\u0441\u043D\u043E\u043C\u0430"
      ]);
      let On = Za(Ds);
      const Aa = extractSection(ir, [
        "\u041D\u043E\u043C\u0438 \u043F\u0430\u0434\u0430\u0440",
        "Father's name",
        "Father's na\u0442\u0435"
      ], [
        "\u04B6\u0438\u043D\u0441",
        `Sex
`,
        "Nationality",
        "\u0428\u0430\u04B3\u0440\u0432\u0430\u043D\u0434\u04E3"
      ]), Ta = Za(Aa);
      let oa = Er, ca = Gr;
      if (!oa || !ca) {
        const Ms = ir.match(/\b([A-Z]{1})(\d{7,8})\b/);
        Ms && (oa = Ms[1], ca = Ms[2]);
      }
      let pa = dn;
      if (!pa) {
        const Ms = ir.match(/Tax Payer ID number\s+(\d{9,13})/i);
        if (Ms) pa = Ms[1];
        else {
          const Ys = ir.match(/\b(\d{13})\b/);
          Ys && (pa = Ys[1]);
        }
      }
      const Sa = kn || findDateNearKeyword(ir, [
        "date of birth",
        "\u0441\u0430\u043D\u0430\u0438 \u0442\u0430\u0432\u0430\u043B\u043B\u0443\u0434"
      ]), Fa = findDateNearKeyword(ir, [
        "date of issue",
        "\u043E\u0433\u043E\u0437\u0438 \u044D\u044A\u0442\u0438\u0431\u043E\u0440",
        "\u043E\u0493\u043E\u0437\u0438 \u044D\u044A\u0442\u0438\u0431\u043E\u0440"
      ]), za = In || findDateNearKeyword(ir, [
        "date of expiry",
        "\u0430\u043D\u04B7\u043E\u043C\u0438 \u044D\u044A\u0442\u0438\u0431\u043E\u0440"
      ]);
      let ss = true;
      if (Ma !== null) ss = !Ma;
      else {
        const Ms = extractSection(ir, [
          `Sex
`,
          "\u04B6\u0438\u043D\u0441 /"
        ], [
          "Date of issue",
          "\u041E\u0433\u043E\u0437\u0438"
        ]);
        if (Ms) {
          const Ys = Ms.toLowerCase();
          ss = !(Ys.includes("f") || Ys.includes("\u0437") || Ys.includes("\u0436"));
        }
      }
      let qa = "";
      const cs = extractSection(ir, [
        `Place of birth
`,
        `\u04B6\u043E\u0438 \u0442\u0430\u0432\u0430\u043B\u043B\u0443\u0434 /
`,
        `\u04B6\u043E\u0438 \u0442\u0430\u0432\u0430\u043B\u043B\u0443\u0434
`
      ], [
        "\u0420\u0430\u043A\u0430\u043C\u0438 \u044F\u0433\u043E\u043D\u0430\u0438",
        "National ID",
        "\u0418\u041D\u041D"
      ]);
      cs && (qa = cs.replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim(), qa = qa.replace(/[^А-ЯЁҶӢҲӮқғA-Z\s]/gi, "").trim());
      const ks = extractSection(ir, [
        `Address

`,
        `\u041D\u0438\u0448\u043E\u043D\u0438 /

Address

`
      ], [
        "\u0412\u0430\u0437\u044A\u0438 \u043E\u0438\u043B\u0430\u0432\u0439",
        "Marital status"
      ]);
      if (ks) {
        const Ms = ks.match(/ШАҲРИ\s+([А-ЯЁҶӢҲӮҚҒ]+)/i);
        Ms && O("city", Ms[1]);
      }
      const ri = extractSection(ir, [
        `Issuing Authority

`,
        `\u041C\u0430\u049B\u043E\u043C\u0438 \u0448\u0438\u043D\u043E\u0441\u043D\u043E\u043C\u0430\u0434\u0438\u04B3\u0430\u043D\u0434\u0430 /

`
      ], [
        "Tax Payer",
        "\u0428\u0412\u041A\u0414",
        "DMIA"
      ]);
      if (ri) {
        const Ms = ri.replace(/[\r\n]+/g, " ").trim();
        Ms && O("issued_by", Ms);
      }
      let zs = "";
      er && vr ? zs = `${er} ${vr}`.toUpperCase() : On && os && (zs = `${On} ${os}`.toUpperCase()), os && O("surname", os), On && O("name", On), Ta && O("patronymic", Ta), zs && O("card_name", zs), oa && O("documents_series", oa), ca && O("document_number", ca), pa && O("inn", pa), Sa && O("birth_date", Sa), Fa && O("passport_issued_at", Fa), za && O("passport_deadline", za), qa && O("place_of_birth", qa), O("gender", ss), O("type_of_certificate", 58), O("is_resident", true), O("citizenship", "\u0422\u0430\u0434\u0436\u0438\u043A\u0438\u0441\u0442\u0430\u043D"), O("nationality", "\u0422\u0430\u0434\u0436\u0438\u043A"), O("country", "\u0422\u0430\u0434\u0436\u0438\u043A\u0438\u0441\u0442\u0430\u043D");
    }, Ar = async () => {
      if (!T.front_side_of_the_passport_file && !T.back_side_of_the_passport_file) {
        dr("\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0430 (\u043B\u0438\u0446\u0435\u0432\u0443\u044E \u0438\u043B\u0438 \u043E\u0431\u043E\u0440\u043E\u0442\u043D\u0443\u044E)", "warning");
        return;
      }
      d(true);
      try {
        const ir = await fetch("http://10.65.10.22:5220/api/Auth/login", {
          method: "POST",
          headers: {
            accept: "text/plain",
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            username: "admin",
            password: "Asdf112#"
          })
        });
        if (!ir.ok) throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 \u0430\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u0438 \u0432 \u0441\u0435\u0440\u0432\u0438\u0441\u0435 \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0432\u0430\u043D\u0438\u044F: ${ir.status}`);
        const er = (await ir.json()).data;
        if (!er) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0442\u043E\u043A\u0435\u043D \u0430\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u0438");
        let Er = "";
        if (T.front_side_of_the_passport_file) {
          const Gr = new FormData();
          Gr.append("DepartmentId", "2"), Gr.append("CreatedAt", (/* @__PURE__ */ new Date()).toISOString()), Gr.append("File", T.front_side_of_the_passport_file);
          const dn = await fetch("http://10.65.10.22:5220/api/Passport", {
            method: "POST",
            headers: {
              accept: "text/plain",
              Authorization: `Bearer ${er}`
            },
            body: Gr
          });
          if (dn.ok) {
            const kn = await dn.json();
            kn.data && kn.data.data && (Er += `
--- FRONT SIDE ---
` + kn.data.data);
          } else console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0432\u0430\u043D\u0438\u044F \u043B\u0438\u0446\u0435\u0432\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B:", dn.status);
        }
        if (T.back_side_of_the_passport_file) {
          const Gr = new FormData();
          Gr.append("DepartmentId", "2"), Gr.append("CreatedAt", (/* @__PURE__ */ new Date()).toISOString()), Gr.append("File", T.back_side_of_the_passport_file);
          const dn = await fetch("http://10.65.10.22:5220/api/Passport", {
            method: "POST",
            headers: {
              accept: "text/plain",
              Authorization: `Bearer ${er}`
            },
            body: Gr
          });
          if (dn.ok) {
            const kn = await dn.json();
            kn.data && kn.data.data && (Er += `
--- BACK SIDE ---
` + kn.data.data);
          } else console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0432\u0430\u043D\u0438\u044F \u043E\u0431\u0440\u0430\u0442\u043D\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B:", dn.status);
        }
        if (!Er.trim()) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0442\u0435\u043A\u0441\u0442 \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0432\u0430\u043D\u0438\u044F \u043D\u0438 \u0441 \u043E\u0434\u043D\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B");
        or(Er), dr("\u0414\u0430\u043D\u043D\u044B\u0435 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u043D\u044B \u0438 \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u044B", "success");
      } catch (ir) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0432\u0430\u043D\u0438\u0438 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0430:", ir), dr(`\u041E\u0448\u0438\u0431\u043A\u0430 \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0432\u0430\u043D\u0438\u044F: ${ir.message || ir}`, "error");
      } finally {
        d(false);
      }
    }, ar = async (ir) => {
      try {
        const vr = localStorage.getItem("access_token"), er = await fetch(`http://10.65.10.19:7575/agent-client-pin/check?clientCode=${ir}`, {
          headers: {
            Authorization: `Bearer ${vr}`
          }
        });
        if (er.ok) return (await er.json()).requires_pin;
      } catch (vr) {
        console.error("Error checking PIN requirement", vr);
      }
      return false;
    }, br = async () => {
      if (!Te || Te.length !== 5) {
        dr("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 5-\u0437\u043D\u0430\u0447\u043D\u044B\u0439 PIN", "error", 3e3);
        return;
      }
      ut(true);
      try {
        const ir = localStorage.getItem("access_token");
        (await fetch("http://10.65.10.19:7575/agent-client-pin/verify", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${ir}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            client_code: $e.client_code,
            pin: Te
          })
        })).ok ? (await zr($e), Pe(null), Ie(""), dr("\u0414\u0430\u043D\u043D\u044B\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u044B", "success", 5e3)) : dr("\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 PIN-\u043A\u043E\u0434", "error", 5e3);
      } catch {
        dr("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 PIN", "error", 5e3);
      } finally {
        ut(false);
      }
    }, rn = async () => {
      if (!T.phone_number) {
        dr("\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u043F\u043E\u043B\u0435 '\u0422\u0435\u043B\u0435\u0444\u043E\u043D'", "error", 5e3);
        return;
      }
      let ir = T.phone_number.trim();
      ir = ir.replace(/\D/g, "");
      try {
        b(true);
        const er = await fetch(`http://10.65.10.19:5000/client/info?phoneNumber=${ir}`, {
          method: "GET",
          headers: ce()
        });
        if (!er.ok) {
          if (er.status === 404) dr("\u041A\u043B\u0438\u0435\u043D\u0442\u044B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B \u0432 \u0410\u0411\u0421", "error", 5e3);
          else throw new Error(`HTTP error! status: ${er.status}`);
          oe([]);
          return;
        }
        const Er = await er.json();
        if (Er.length === 0) {
          dr("\u041A\u043B\u0438\u0435\u043D\u0442\u044B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B \u0432 \u0410\u0411\u0421", "error", 5e3), oe([]);
          return;
        }
        if (oe(Er), Er.length === 1) {
          const Gr = Er[0];
          await ar(Gr.client_code) ? Pe(Gr) : (await zr(Gr), dr("\u0414\u0430\u043D\u043D\u044B\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u044B \u0438\u0437 \u0410\u0411\u0421", "success", 5e3));
        } else be(0), xe(true), dr(`\u041D\u0430\u0439\u0434\u0435\u043D\u043E ${Er.length} \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043D\u0443\u0436\u043D\u043E\u0433\u043E.`, "info", 5e3);
      } catch (vr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u0438\u0441\u043A\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0432 \u0410\u0411\u0421:", vr), dr("\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u0438\u0441\u043A\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0432 \u0410\u0411\u0421", "error", 5e3), oe([]);
      } finally {
        b(false);
      }
    }, pn = async (ir) => {
      const vr = se[ir];
      vr && (xe(false), await ar(vr.client_code) ? Pe(vr) : (await zr(vr), dr(`\u0414\u0430\u043D\u043D\u044B\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 ${ir + 1} \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u044B`, "success", 5e3)));
    }, Yn = (ir) => {
      if (!ir) return "";
      try {
        const vr = new Date(ir);
        if (isNaN(vr.getTime())) {
          const er = String(ir).match(/^(\d{2})\.(\d{2})\.(\d{4})/);
          if (er) {
            const Er = /* @__PURE__ */ new Date(`${er[3]}-${er[2]}-${er[1]}`);
            if (!isNaN(Er.getTime())) return Er.toISOString();
          }
          return ir;
        }
        return vr.toISOString();
      } catch {
        return ir;
      }
    }, Jn = (ir, vr) => {
      const er = window.URL.createObjectURL(ir), Er = document.createElement("a");
      Er.href = er, Er.download = vr, document.body.appendChild(Er), Er.click(), window.URL.revokeObjectURL(er), document.body.removeChild(Er);
    }, vn = async (ir) => {
      try {
        p(true);
        const er = await fetch("http://10.65.10.19:7575/automation/poll", {
          method: "POST",
          headers: ce(),
          body: JSON.stringify({
            application_ids: [
              ir
            ]
          })
        });
        if (!er.ok) throw new Error(`HTTP error! status: ${er.status}`);
        const Er = await er.blob(), Gr = `poll_${ir}.zip`;
        Jn(Er, Gr), dr("\u0410\u043D\u043A\u0435\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043A\u0430\u0447\u0430\u043D\u0430!", "success", 4e3);
      } catch (vr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u044F \u0430\u043D\u043A\u0435\u0442\u044B:", vr), dr("\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0438 \u0430\u043D\u043A\u0435\u0442\u044B", "error", 5e3);
      } finally {
        p(false);
      }
    }, na = async (ir) => {
      try {
        h(true);
        const er = await fetch("http://10.65.10.19:7575/automation/offer", {
          method: "POST",
          headers: ce(),
          body: JSON.stringify({
            application_ids: [
              ir
            ]
          })
        });
        if (!er.ok) throw new Error(`HTTP error! status: ${er.status}`);
        const Er = await er.blob(), Gr = `offer_${ir}.docx`;
        Jn(Er, Gr), dr("\u041E\u0444\u0435\u0440\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043A\u0430\u0447\u0430\u043D\u0430!", "success", 4e3);
      } catch (vr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u044F \u043E\u0444\u0435\u0440\u0442\u044B:", vr), dr("\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0438 \u043E\u0444\u0435\u0440\u0442\u044B", "error", 5e3);
      } finally {
        h(false);
      }
    }, ea = async (ir) => {
      try {
        v(true);
        const er = await fetch("http://10.65.10.19:7575/automation/compliance", {
          method: "POST",
          headers: ce(),
          body: JSON.stringify({
            application_ids: [
              ir
            ]
          })
        });
        if (!er.ok) throw new Error(`HTTP error! status: ${er.status}`);
        const Er = await er.blob(), Gr = `compliance_${ir}.docx`;
        Jn(Er, Gr), dr("\u0410\u043D\u043A\u0435\u0442\u0430 \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043A\u0430\u0447\u0430\u043D\u0430!", "success", 4e3);
      } catch (vr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u044F \u0430\u043D\u043A\u0435\u0442\u044B \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441:", vr), dr("\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0438 \u0430\u043D\u043A\u0435\u0442\u044B \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441", "error", 5e3);
      } finally {
        v(false);
      }
    }, Jr = async () => {
      await Tn(false, false, null, true, true);
    }, xn = () => {
      const ir = [
        {
          field: "product",
          label: "\u041F\u0440\u043E\u0434\u0443\u043A\u0442"
        },
        {
          field: "account_usd",
          label: "\u0421\u0447\u0435\u0442 USD"
        },
        {
          field: "account_eur",
          label: "\u0421\u0447\u0435\u0442 EUR"
        },
        {
          field: "account_tjs",
          label: "\u0421\u0447\u0435\u0442 TJS"
        },
        {
          field: "contract_number",
          label: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430"
        },
        {
          field: "contract_date",
          label: "\u0414\u0430\u0442\u0430 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430"
        }
      ];
      for (const { field: vr, label: er } of ir) if (!T[vr] || T[vr].toString().trim() === "") return dr(`\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u043F\u043E\u043B\u0435: ${er}`, "error", 5e3), false;
      return !T.visa_card && !T.mc_card && !T.nc_card ? (dr("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F \u043A\u0430\u0440\u0442\u044B", "error", 5e3), false) : true;
    }, ya = async () => {
      await Tn(true, false);
    }, Br = async () => {
      !xn() || await Tn(false, true);
    }, Tn = async (ir = false, vr = false, er = null, Er = false, Gr = false) => {
      if (T.application_status_id === 7 && er !== 7) return dr("\u041D\u0435\u043B\u044C\u0437\u044F \u0438\u0437\u043C\u0435\u043D\u044F\u0442\u044C/\u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443 \u0441\u043E \u0441\u0442\u0430\u0442\u0443\u0441\u043E\u043C '\u041D\u0435 \u043E\u0434\u043E\u0431\u0440\u0435\u043D\u043E'. \u0414\u043E\u0436\u0434\u0438\u0442\u0435\u0441\u044C \u0440\u0435\u0448\u0435\u043D\u0438\u044F \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430.", "error", 5e3), false;
      if (!q(lr)) return dr("\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0432\u0441\u0435 \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044F (\u0418\u043C\u044F, \u0424\u0430\u043C\u0438\u043B\u0438\u044F, \u041D\u043E\u043C\u0435\u0440 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430) \u043F\u0435\u0440\u0435\u0434 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u043E\u0439", "error", 5e3), false;
      if (T.is_new_client) {
        if (!T.message_type) return dr("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F SMS \u0434\u043B\u044F \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438", "error", 5e3), false;
        if (T.message_type === "rejected" && !T.rejection_reason) return dr("\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043F\u0440\u0438\u0447\u0438\u043D\u0443 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u044F \u0437\u0430\u044F\u0432\u043A\u0438", "error", 5e3), false;
      }
      try {
        const kn = new FormData();
        T.front_side_of_the_passport_file && kn.append("front_side_of_the_passport_file", T.front_side_of_the_passport_file), T.back_side_of_the_passport_file && kn.append("back_side_of_the_passport_file", T.back_side_of_the_passport_file), T.selfie_with_passport_file && kn.append("selfie_with_passport_file", T.selfie_with_passport_file);
        const In = (Za) => Za ? Za.toString().trim() : "", Ma = [
          {
            key: "name",
            value: In(T.name)
          },
          {
            key: "surname",
            value: In(T.surname)
          },
          {
            key: "patronymic",
            value: In(T.patronymic)
          },
          {
            key: "gender",
            value: T.gender === true ? "\u041C\u0443\u0436" : "\u0416\u0435\u043D"
          },
          {
            key: "client_index",
            value: In(T.client_index)
          },
          {
            key: "issued_by",
            value: In(T.issued_by)
          },
          {
            key: "issued_at",
            value: Yn(T.passport_issued_at)
          },
          {
            key: "birth_date",
            value: Yn(T.birth_date)
          },
          {
            key: "phone_number",
            value: In(T.phone_number)
          },
          {
            key: "secret_word",
            value: In(T.secret_word)
          },
          {
            key: "card_name",
            value: In(T.card_name)
          },
          {
            key: "card_code",
            value: T.visa_card || T.mc_card || T.nc_card || ""
          },
          {
            key: "type_of_certificate",
            value: T.type_of_certificate ? +T.type_of_certificate : ""
          },
          {
            key: "documents_series",
            value: In(T.documents_series)
          },
          {
            key: "document_number",
            value: In(T.document_number)
          },
          {
            key: "passport_issued_at",
            value: Yn(T.passport_issued_at)
          },
          {
            key: "inn",
            value: In(T.inn)
          },
          {
            key: "country",
            value: In(T.country)
          },
          {
            key: "email",
            value: In(T.email)
          },
          {
            key: "region",
            value: In(T.region)
          },
          {
            key: "population_type",
            value: In(T.population_type)
          },
          {
            key: "populated",
            value: In(T.populated)
          },
          {
            key: "district",
            value: In(T.district)
          },
          {
            key: "street_type",
            value: In(T.street_type)
          },
          {
            key: "street",
            value: In(T.street)
          },
          {
            key: "house_number",
            value: In(T.house_number)
          },
          {
            key: "corpus",
            value: In(T.corpus)
          },
          {
            key: "apartment_number",
            value: In(T.apartment_number)
          },
          {
            key: "client_code",
            value: In(T.client_code)
          },
          {
            key: "is_resident",
            value: String(!!T.is_resident)
          },
          {
            key: "is_new_client",
            value: String(!!T.is_new_client)
          },
          {
            key: "identity_verified",
            value: String(!!T.identity_verified)
          },
          {
            key: "virtual",
            value: String(!!T.virtual)
          },
          {
            key: "receiving_office",
            value: In(T.receiving_office)
          },
          {
            key: "delivery_address",
            value: `${In(T.country)}, ${In(T.region)}, ${In(T.populated)}, ${In(T.street)} ${In(T.house_number)}`
          },
          {
            key: "message_type",
            value: In(T.message_type)
          },
          {
            key: "product",
            value: In(T.product)
          },
          {
            key: "account_usd",
            value: In(T.account_usd)
          },
          {
            key: "account_eur",
            value: In(T.account_eur)
          },
          {
            key: "account_tjs",
            value: In(T.account_tjs)
          },
          {
            key: "contract_number",
            value: In(T.contract_number)
          },
          {
            key: "contract_date",
            value: Yn(T.contract_date)
          },
          {
            key: "citizenship",
            value: In(T.citizenship)
          },
          {
            key: "nationality",
            value: In(T.nationality)
          },
          {
            key: "place_of_birth",
            value: In(T.place_of_birth)
          },
          {
            key: "passport_deadline",
            value: Yn(T.passport_deadline)
          },
          {
            key: "client_occupation",
            value: In(T.client_occupation)
          },
          {
            key: "net_worth",
            value: In(T.net_worth)
          },
          {
            key: "monthly_income",
            value: In(T.monthly_income)
          },
          {
            key: "total_outgoing_transactions_amount",
            value: In(T.total_outgoing_transactions_amount)
          },
          {
            key: "total_outgoing_transactions_count",
            value: In(T.total_outgoing_transactions_count)
          },
          {
            key: "total_cash_transactions_amount",
            value: In(T.total_cash_transactions_amount)
          },
          {
            key: "total_cash_transactions_count",
            value: In(T.total_cash_transactions_count)
          },
          {
            key: "compliance_score",
            value: String(Ln)
          },
          {
            key: "fatca",
            value: String(!!T.fatca)
          },
          {
            key: "apl_pzl",
            value: String(!!T.apl_pzl)
          }
        ];
        T.message_type === "rejected" && T.rejection_reason && !(ir || vr) && Ma.push({
          key: "comment",
          value: In(T.rejection_reason)
        }), T.is_new_client || (T.message_type = "nosms"), (vr === true || ir === true) && (T.message_type = "nosms"), er && Ma.push({
          key: "application_status_id",
          value: String(er)
        }), Ma.forEach(({ key: Za, value: js }) => {
          kn.append(Za, js);
        });
        const es = localStorage.getItem("full_name") || localStorage.getItem("username") || "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440";
        kn.append("operator_fio", es);
        const Ba = "http://10.65.10.19:7676";
        let Oa = T.ID;
        if (i) {
          const Za = await fetch(`${Ba}/applications/${T.ID}`, {
            method: "PATCH",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("access_token")}`
            },
            body: kn
          });
          if (!Za.ok) throw new Error(`HTTP error! status: ${Za.status}`);
          const js = await Za.json();
          return console.log("\u0423\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E:", js), ir && Oa ? vn(Oa) : vr && Oa ? na(Oa) : Gr && Oa ? ea(Oa) : !ir && !vr && !Gr && !Er && dr("\u0414\u0430\u043D\u043D\u044B\u0435 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B!", "success", 4e3), Oa;
        } else {
          const Za = await fetch(`${Ba}/applications`, {
            method: "POST",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("access_token")}`
            },
            body: kn
          });
          if (!Za.ok) throw new Error(`HTTP error! status: ${Za.status}`);
          const js = await Za.json();
          return console.log("\u0423\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u043E:", js), Oa = js.ID || js.id, ir && Oa ? vn(Oa) : vr && Oa ? na(Oa) : Gr && Oa ? ea(Oa) : Er || (te(0), dr("\u0414\u0430\u043D\u043D\u044B\u0435 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B!", "success", 4e3)), Oa;
        }
      } catch (kn) {
        return console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438:", kn), dr("\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0438 \u0434\u0430\u043D\u043D\u044B\u0445", "error", 5e3), false;
      }
    }, yr = (ir) => ir ? ir.startsWith("http") || ir.startsWith("uploads") ? ir : `uploads/${ir}` : null, Bt = () => [
      C.fullName,
      C.cardName
    ].filter(Boolean).sort((ir, vr) => Number(vr.similarity || 0) - Number(ir.similarity || 0))[0] || null, gr = async () => {
      try {
        d(true);
        const ir = await Tn(false, false, 7, true);
        if (!ir) return;
        const vr = "http://10.65.10.19:7575", er = `${T.surname || ""} ${T.name || ""} ${T.patronymic || ""}`.trim(), Er = Bt(), Gr = Number((Er == null ? void 0 : Er.similarity) || 0), dn = await fetch(`${vr}/compliance/requests`, {
          method: "POST",
          headers: ce(),
          body: JSON.stringify({
            application_id: ir,
            client_full_name: er,
            client_phone: T.phone_number || "",
            client_birth_date: T.birth_date || "",
            match_similarity: Er ? Gr * 100 : 0,
            best_match: Er ? JSON.stringify([
              Er
            ]) : "",
            client_occupation: T.client_occupation || "",
            net_worth: T.net_worth || "",
            monthly_income: T.monthly_income || "",
            total_outgoing_transactions_amount: T.total_outgoing_transactions_amount || "",
            total_outgoing_transactions_count: T.total_outgoing_transactions_count || "",
            total_cash_transactions_amount: T.total_cash_transactions_amount || "",
            total_cash_transactions_count: T.total_cash_transactions_count || "",
            compliance_score: Ln,
            is_resident: T.is_resident !== false,
            fatca: !!T.fatca,
            apl_pzl: !!T.apl_pzl
          })
        });
        if (!dn.ok) {
          const In = (await dn.json().catch(() => ({}))).error || `HTTP error! status: ${dn.status}`;
          throw new Error(In);
        }
        dr("\u0417\u0430\u044F\u0432\u043A\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430 \u0432 \u041A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441", "success", 5e3), te(0);
      } catch (ir) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0435 \u0432 \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441:", ir), dr(`\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0435 \u0432 \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441: ${ir.message || ir}`, "error", 5e3);
      } finally {
        d(false);
      }
    }, Hr = async () => {
      if (i) try {
        d(true), console.log("edit id", ne);
        const ir = await getApplicationById(ne);
        Y({
          ...ir,
          gender: ir.gender === "\u041C\u0443\u0436",
          birth_date: formaterDate(ir == null ? void 0 : ir.birth_date, "dateOnly"),
          passport_issued_at: formaterDate(ir == null ? void 0 : ir.passport_issued_at, "dateOnly"),
          contract_date: formaterDate(ir == null ? void 0 : ir.contract_date, "dateOnly"),
          CreatedAt: formaterDate(ir == null ? void 0 : ir.CreatedAt, "dateOnly"),
          UpdatedAt: formaterDate(ir == null ? void 0 : ir.UpdatedAt, "dateOnly")
        });
        const vr = formaterDate(ir == null ? void 0 : ir.birth_date, "dateOnly");
        if (ir.is_new_client && ye(true), ir.application_status_id !== 8) {
          if (ir.name && ir.surname) {
            const er = `${ir.surname} ${ir.name} ${ir.patronymic || ""}`.trim();
            er.length >= 2 && ue(er, vr);
          }
          ir.card_name && ir.card_name.trim().length >= 2 && await fe(ir.card_name.trim(), vr, "cardName");
        } else S({
          fullName: false,
          cardName: false
        }), _({
          fullName: null,
          cardName: null
        });
      } catch (ir) {
        console.error(ir), dr("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0430\u043D\u043D\u044B\u0445", "error", 5e3);
      } finally {
        d(false);
      }
    };
    reactExports.useEffect(() => {
      Hr();
    }, []), reactExports.useEffect(() => {
      (async () => {
        try {
          const vr = await fetch("http://10.65.10.19:7575/compliance/score-options", {
            headers: ce()
          });
          if (!vr.ok) throw new Error(`HTTP error! status: ${vr.status}`);
          const er = await vr.json();
          if (!Array.isArray(er) || er.length === 0) return;
          const Er = Object.keys(complianceOptionFallbacks).reduce((dn, kn) => (dn[kn] = [], dn), {}), Gr = {};
          er.forEach((dn) => {
            const kn = dn.category;
            Er[kn] || (Er[kn] = []), Er[kn].push({
              value: dn.value,
              label: dn.label || `${dn.value} (${dn.score || 0})`,
              sortOrder: dn.sort_order || 0
            }), Gr[dn.value] = Number(dn.score) || 0;
          }), Object.keys(Er).forEach((dn) => {
            Er[dn].sort((kn, In) => kn.sortOrder - In.sortOrder), Er[dn] = Er[dn].map(({ sortOrder: kn, ...In }) => In), Er[dn].length === 0 && (Er[dn] = complianceOptionFallbacks[dn] || []);
          }), ve(Er), Re({
            ...complianceScores,
            ...Gr
          });
        } catch (vr) {
          console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u043E\u0432 \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430:", vr);
        }
      })();
    }, []), reactExports.useEffect(() => () => {
      Object.values(le).forEach((ir) => {
        ir.current && clearTimeout(ir.current);
      });
    }, []);
    const Mr = w.fullName === true || w.cardName === true, Zr = T.is_resident === false, rr = T.fatca === true, Ze = T.apl_pzl === true, Ft = T.compliance_status === "approved" || T.is_compliance_approved === true, tr = T.application_status_id === 8, mr = (Mr || Zr || rr || Ze) && !Ft && !tr, jr = (ir) => Se[ir] || 0, bn = (ir) => ir ? 5 : 0, nn = (ir) => ir === false ? 5 : 0, Cn = jr(T.client_occupation) + jr(T.monthly_income) + jr(T.total_outgoing_transactions_amount) + jr(T.total_outgoing_transactions_count) + jr(T.total_cash_transactions_amount) + jr(T.total_cash_transactions_count) + nn(T.is_resident) + bn(T.fatca) + bn(T.apl_pzl), Ln = Math.max(1, Math.round(Cn / 8));
    return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {
      children: jsxRuntimeExports.jsxs("div", {
        className: "gift-card content-page",
        children: [
          E && jsxRuntimeExports.jsx(AlertMessage, {
            message: E.message,
            type: E.type,
            duration: E.duration,
            onClose: mn
          }),
          pe && se.length > 1 && jsxRuntimeExports.jsx(ClientSelectorModal, {
            clients: se,
            selectedIndex: ie,
            onSelect: pn,
            onClose: () => xe(false),
            title: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
            description: `\u041D\u0430\u0439\u0434\u0435\u043D\u043E ${se.length} \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432 \u0441 \u043D\u043E\u043C\u0435\u0440\u043E\u043C \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430 ${T.phone_number}. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043D\u0443\u0436\u043D\u043E\u0433\u043E:`
          }),
          u ? jsxRuntimeExports.jsx(Spinner, {}) : jsxRuntimeExports.jsxs("main", {
            children: [
              jsxRuntimeExports.jsxs("h1", {
                children: [
                  "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u0430\u0440\u0442\u0443! \u041D\u0430\u0436\u0430\u0432 \u043D\u0430",
                  " ",
                  jsxRuntimeExports.jsx("img", {
                    src: file,
                    alt: "file",
                    width: 16
                  }),
                  " \u0432\u044B \u043C\u043E\u0436\u0435\u0442\u0435 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0438 \u0440\u0430\u0441\u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C \u0442\u0430\u0440\u0438\u0444\u044B."
                ]
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "header-form",
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("img", {
                        src: visaImage,
                        alt: "visa",
                        width: 70
                      }),
                      jsxRuntimeExports.jsx(RadioSelect, {
                        options: visaCards,
                        selectedValue: T == null ? void 0 : T.visa_card,
                        onChange: (ir) => {
                          O("visa_card", ir), O("mc_card", 0), O("nc_card", 0);
                          const vr = visaCards.find((er) => er.value === ir);
                          O("product", (vr == null ? void 0 : vr.label) || "");
                        }
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("img", {
                        src: mastercardImage,
                        alt: "mc",
                        width: 70
                      }),
                      jsxRuntimeExports.jsx(RadioSelect, {
                        options: mcCards,
                        selectedValue: T == null ? void 0 : T.mc_card,
                        onChange: (ir) => {
                          O("mc_card", ir), O("visa_card", 0), O("nc_card", 0);
                          const vr = mcCards.find((er) => er.value === ir);
                          O("product", (vr == null ? void 0 : vr.label) || "");
                        }
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("img", {
                        src: nationalImage,
                        alt: "nc",
                        width: 70
                      }),
                      jsxRuntimeExports.jsx(RadioSelect, {
                        options: ncCards,
                        selectedValue: T == null ? void 0 : T.nc_card,
                        onChange: (ir) => {
                          O("nc_card", ir), O("visa_card", 0), O("mc_card", 0);
                          const vr = ncCards.find((er) => er.value === ir);
                          O("product", (vr == null ? void 0 : vr.label) || "");
                        }
                      })
                    ]
                  })
                ]
              }),
              mr && jsxRuntimeExports.jsxs("div", {
                className: "terror-warning",
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    className: "terror-warning-header",
                    children: [
                      jsxRuntimeExports.jsx("span", {
                        className: "terror-warning-icon",
                        children: "\u26A0"
                      }),
                      jsxRuntimeExports.jsx("strong", {
                        children: "\u041D\u0430\u0439\u0434\u0435\u043D\u043E \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0435 \u0432 \u0431\u0430\u0437\u0435 \u043A\u043E\u043C\u043F\u043B\u0430\u0439\u043D\u0441"
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "terror-warning-details",
                    children: [
                      w.fullName === true && jsxRuntimeExports.jsxs("div", {
                        className: "terror-match-item",
                        children: [
                          jsxRuntimeExports.jsx("span", {
                            className: "terror-match-label",
                            children: "\u041F\u043E \u0424\u0418\u041E:"
                          }),
                          jsxRuntimeExports.jsxs("span", {
                            className: "terror-match-value",
                            children: [
                              T.surname || "",
                              " ",
                              T.name || "",
                              " ",
                              T.patronymic || ""
                            ]
                          })
                        ]
                      }),
                      w.cardName === true && jsxRuntimeExports.jsxs("div", {
                        className: "terror-match-item",
                        children: [
                          jsxRuntimeExports.jsx("span", {
                            className: "terror-match-label",
                            children: "\u041F\u043E \u0438\u043C\u0435\u043D\u0438 \u043D\u0430 \u043A\u0430\u0440\u0442\u0435:"
                          }),
                          jsxRuntimeExports.jsx("span", {
                            className: "terror-match-value",
                            children: T.card_name || ""
                          })
                        ]
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("div", {
                    className: "terror-warning-note",
                    children: "\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u043F\u0435\u0440\u0435\u0434 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0435\u043D\u0438\u0435\u043C \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u044F"
                  })
                ]
              }),
              jsxRuntimeExports.jsx("h1", {
                children: "\u0412\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430! \u0421\u043B\u0435\u0434\u0443\u0439\u0442\u0435 \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0430\u043C"
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "header-passport",
                children: [
                  jsxRuntimeExports.jsx(FileUpload, {
                    edit: i,
                    errors: D,
                    onChange: (ir) => O("front_side_of_the_passport_file", ir),
                    placeholderImage: front_side_of_the_passport_file,
                    id: "front_side_of_the_passport_file",
                    value: i ? yr(T == null ? void 0 : T.front_side_of_the_passport) : T == null ? void 0 : T.front_side_of_the_passport_file,
                    width: 340
                  }),
                  jsxRuntimeExports.jsx("img", {
                    src: file,
                    alt: "file",
                    width: 16
                  }),
                  jsxRuntimeExports.jsx(FileUpload, {
                    edit: i,
                    errors: D,
                    onChange: (ir) => O("back_side_of_the_passport_file", ir),
                    placeholderImage: back_side_of_the_passport_file,
                    id: "back_side_of_the_passport_file",
                    value: i ? yr(T == null ? void 0 : T.back_side_of_the_passport) : T == null ? void 0 : T.back_side_of_the_passport_file,
                    width: 340
                  }),
                  jsxRuntimeExports.jsx("img", {
                    src: file,
                    alt: "file",
                    width: 16
                  }),
                  jsxRuntimeExports.jsx(FileUpload, {
                    edit: i,
                    errors: D,
                    onChange: (ir) => O("selfie_with_passport_file", ir),
                    placeholderImage: personImg,
                    id: "selfie_with_passport_file",
                    value: i ? yr(T == null ? void 0 : T.selfie_with_passport) : T == null ? void 0 : T.selfie_with_passport_file,
                    width: 220
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "verification-section",
                    children: [
                      jsxRuntimeExports.jsx(CheckBox, {
                        title: "\u041B\u0438\u0447\u043D\u043E\u0441\u0442\u044C \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0430?",
                        value: T.identity_verified,
                        onChange: (ir) => O("identity_verified", ir)
                      }),
                      jsxRuntimeExports.jsx(CheckBox, {
                        title: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0421\u041C\u0421?",
                        value: T.is_new_client,
                        onChange: Rr
                      }),
                      jsxRuntimeExports.jsx(CheckBox, {
                        title: "\u0412\u0438\u0440\u0442\u0443\u0430\u043B\u044C\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0430",
                        value: T.virtual,
                        onChange: (ir) => O("virtual", ir)
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("div", {
                    style: {
                      width: "100%",
                      display: "flex",
                      justifyContent: "center",
                      marginTop: "15px",
                      gridColumn: "span 3"
                    },
                    children: jsxRuntimeExports.jsxs("button", {
                      onClick: Ar,
                      disabled: u || !T.front_side_of_the_passport_file && !T.back_side_of_the_passport_file,
                      type: "button",
                      style: {
                        padding: "10px 24px",
                        backgroundColor: T.front_side_of_the_passport_file || T.back_side_of_the_passport_file ? "#10b981" : "#cccccc",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        cursor: T.front_side_of_the_passport_file || T.back_side_of_the_passport_file ? "pointer" : "not-allowed",
                        fontWeight: "600",
                        fontSize: "14px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                        transition: "all 0.2s"
                      },
                      children: [
                        "\u{1F50D} ",
                        jsxRuntimeExports.jsx("span", {
                          children: "\u0420\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0430"
                        })
                      ]
                    })
                  })
                ]
              }),
              Ae && jsxRuntimeExports.jsxs("div", {
                className: "sms-section",
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    className: "sms-section-header",
                    children: [
                      jsxRuntimeExports.jsx("h3", {
                        children: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 SMS"
                      }),
                      jsxRuntimeExports.jsx("div", {
                        className: "sms-status-indicator",
                        children: T.message_type ? jsxRuntimeExports.jsx("span", {
                          className: "sms-status-active",
                          children: "SMS \u0431\u0443\u0434\u0435\u0442 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D"
                        }) : jsxRuntimeExports.jsx("span", {
                          className: "sms-status-inactive",
                          children: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F SMS"
                        })
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "sms-type-selector",
                    children: [
                      jsxRuntimeExports.jsx("label", {
                        className: "sms-type-label",
                        children: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F SMS \u0434\u043B\u044F \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438 \u043A\u043B\u0438\u0435\u043D\u0442\u0443:"
                      }),
                      jsxRuntimeExports.jsx("div", {
                        className: "sms-options",
                        children: _e.map((ir) => jsxRuntimeExports.jsxs("div", {
                          className: `sms-option ${T.message_type === ir.value ? "sms-option-selected" : ""}`,
                          onClick: () => Nr(ir.value),
                          children: [
                            jsxRuntimeExports.jsx("div", {
                              className: "sms-option-radio",
                              children: T.message_type === ir.value && jsxRuntimeExports.jsx("div", {
                                className: "sms-option-radio-selected"
                              })
                            }),
                            jsxRuntimeExports.jsxs("div", {
                              className: "sms-option-content",
                              children: [
                                jsxRuntimeExports.jsx("div", {
                                  className: "sms-option-title",
                                  children: ir.label
                                }),
                                jsxRuntimeExports.jsxs("div", {
                                  className: "sms-option-description",
                                  children: [
                                    ir.value === "accepted" && "\u041A\u043B\u0438\u0435\u043D\u0442 \u043F\u043E\u043B\u0443\u0447\u0438\u0442 SMS \u043E \u043F\u0440\u0438\u043D\u044F\u0442\u0438\u0438 \u0437\u0430\u044F\u0432\u043A\u0438",
                                    ir.value === "rejected" && "\u041A\u043B\u0438\u0435\u043D\u0442 \u043F\u043E\u043B\u0443\u0447\u0438\u0442 SMS \u043E\u0431 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0438 \u0437\u0430\u044F\u0432\u043A\u0438",
                                    ir.value === "card_opened" && "\u041A\u043B\u0438\u0435\u043D\u0442 \u043F\u043E\u043B\u0443\u0447\u0438\u0442 SMS \u043E\u0431 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0438 \u043A\u0430\u0440\u0442\u044B"
                                  ]
                                })
                              ]
                            })
                          ]
                        }, ir.value))
                      })
                    ]
                  }),
                  T.message_type === "rejected" && jsxRuntimeExports.jsxs("div", {
                    className: "rejection-reason-section",
                    children: [
                      jsxRuntimeExports.jsxs("label", {
                        className: "rejection-reason-label",
                        children: [
                          "\u041F\u0440\u0438\u0447\u0438\u043D\u0430 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u044F \u0437\u0430\u044F\u0432\u043A\u0438:",
                          jsxRuntimeExports.jsx("span", {
                            className: "required-asterisk",
                            children: "*"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsx("textarea", {
                        value: T.rejection_reason || "",
                        onChange: (ir) => O("rejection_reason", ir.target.value),
                        placeholder: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u0443\u044E \u043F\u0440\u0438\u0447\u0438\u043D\u0443 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u044F \u0437\u0430\u044F\u0432\u043A\u0438...",
                        rows: 3,
                        className: "rejection-reason-textarea"
                      }),
                      jsxRuntimeExports.jsx("div", {
                        className: "rejection-reason-hint",
                        children: "\u042D\u0442\u0430 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u0431\u0443\u0434\u0435\u0442 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430 \u043A\u043B\u0438\u0435\u043D\u0442\u0443 \u0432 SMS \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0438"
                      })
                    ]
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "compliance-section",
                style: {
                  marginBottom: "24px"
                },
                children: [
                  jsxRuntimeExports.jsx("div", {
                    className: "compliance-header",
                    children: jsxRuntimeExports.jsxs("div", {
                      className: "compliance-title-group",
                      children: [
                        jsxRuntimeExports.jsx("span", {
                          className: "compliance-icon",
                          children: "\u{1F464}"
                        }),
                        jsxRuntimeExports.jsx("h3", {
                          children: "\u041B\u0438\u0447\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435"
                        })
                      ]
                    })
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "content-form",
                    style: {
                      marginTop: 0
                    },
                    children: [
                      jsxRuntimeExports.jsxs("div", {
                        className: "div1 input-with-check",
                        children: [
                          jsxRuntimeExports.jsx(Input, {
                            id: "surname",
                            title: "\u0424\u0430\u043C\u0438\u043B\u0438\u044F",
                            placeholder: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0444\u0430\u043C\u0438\u043B\u0438\u044E",
                            value: T.surname,
                            onChange: (ir) => Wr("surname", ir),
                            error: D,
                            required: true
                          }),
                          R.fullName && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator checking"
                          }),
                          w.fullName === true && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator match"
                          }),
                          w.fullName === false && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator no-match"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "div2 input-with-check",
                        children: [
                          jsxRuntimeExports.jsx(Input, {
                            id: "name",
                            title: "\u0418\u043C\u044F",
                            placeholder: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0438\u043C\u044F",
                            value: T.name,
                            onChange: (ir) => Wr("name", ir),
                            error: D,
                            required: true
                          }),
                          R.fullName && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator checking"
                          }),
                          w.fullName === true && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator match"
                          }),
                          w.fullName === false && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator no-match"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "div3 input-with-check",
                        children: [
                          jsxRuntimeExports.jsx(Input, {
                            id: "patronymic",
                            title: "\u041E\u0442\u0447\u0435\u0441\u0442\u0432\u043E",
                            placeholder: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043E\u0442\u0447\u0435\u0441\u0442\u0432\u043E",
                            value: T.patronymic,
                            onChange: (ir) => Wr("patronymic", ir),
                            error: D
                          }),
                          R.fullName && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator checking"
                          }),
                          w.fullName === true && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator match"
                          }),
                          w.fullName === false && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator no-match"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "birth_date",
                        className: "div4",
                        title: "\u0414\u0430\u0442\u0430 \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
                        type: "date",
                        value: T.birth_date,
                        onChange: me,
                        error: D,
                        required: true
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "phone_number",
                        className: "div5",
                        title: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D",
                        placeholder: "998XXXXXXXXX",
                        value: T.phone_number,
                        onChange: (ir) => O("phone_number", ir),
                        error: D,
                        required: true
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "secret_word",
                        className: "div6",
                        title: "\u041A\u043E\u0434\u043E\u0432\u043E\u0435 \u0441\u043B\u043E\u0432\u043E",
                        placeholder: "\u0421\u043B\u043E\u0432\u043E-\u043F\u0430\u0440\u043E\u043B\u044C",
                        onChange: (ir) => O("secret_word", ir),
                        value: T.secret_word,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "receiving_office",
                        className: "div9",
                        title: "\u041E\u0444\u0438\u0441 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u044F",
                        placeholder: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043E\u0444\u0438\u0441",
                        onChange: (ir) => O("receiving_office", ir),
                        value: T.receiving_office,
                        options: [
                          {
                            value: "",
                            label: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043E\u0444\u0438\u0441"
                          },
                          ...it.map((ir) => ({
                            value: ir.title,
                            label: ir.title
                          }))
                        ],
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "email",
                        className: "div7",
                        title: "Email",
                        placeholder: "example@mail.com",
                        onChange: (ir) => O("email", ir),
                        value: T.email,
                        error: D
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "div8 input-with-check",
                        children: [
                          jsxRuntimeExports.jsx(Input, {
                            id: "card_name",
                            title: "\u0418\u043C\u044F \u043D\u0430 \u043A\u0430\u0440\u0442\u0435",
                            placeholder: "LATIN LETTERS ONLY",
                            value: T.card_name,
                            onChange: Pr,
                            error: D,
                            required: true
                          }),
                          R.cardName && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator checking"
                          }),
                          w.cardName === true && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator match"
                          }),
                          w.cardName === false && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator no-match"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "client_code",
                        className: "div30",
                        title: "\u041A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 (\u0410\u0411\u0421)",
                        placeholder: "000000",
                        onChange: (ir) => O("client_code", ir),
                        value: T.client_code,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(CheckBox, {
                        id: "gender",
                        className: "div61",
                        title: "\u041F\u043E\u043B",
                        value: T.gender,
                        onChange: (ir) => O("gender", ir),
                        yes: "\u041C\u0443\u0436\u0441\u043A\u043E\u0439",
                        no: "\u0416\u0435\u043D\u0441\u043A\u0438\u0439",
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "type_of_certificate",
                        className: "div11",
                        title: "\u0422\u0438\u043F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430",
                        value: T.type_of_certificate,
                        onChange: (ir) => O("type_of_certificate", ir),
                        options: docTypes,
                        error: D,
                        required: true
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "documents_series",
                        className: "div12",
                        title: "\u0421\u0435\u0440\u0438\u044F",
                        placeholder: "\u0421\u0435\u0440\u0438\u044F",
                        onChange: (ir) => O("documents_series", ir),
                        value: T.documents_series,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "document_number",
                        className: "div13",
                        title: "\u041D\u043E\u043C\u0435\u0440",
                        placeholder: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430",
                        onChange: (ir) => O("document_number", ir),
                        value: T.document_number,
                        error: D,
                        required: true
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "passport_issued_at",
                        className: "div14",
                        title: "\u0414\u0430\u0442\u0430 \u0432\u044B\u0434\u0430\u0447\u0438",
                        type: "date",
                        onChange: (ir) => O("passport_issued_at", ir),
                        value: T.passport_issued_at,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "passport_deadline",
                        className: "div15",
                        title: "\u0421\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
                        type: "date",
                        onChange: (ir) => O("passport_deadline", ir),
                        value: T.passport_deadline,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "issued_by",
                        className: "div16",
                        title: "\u041A\u0435\u043C \u0432\u044B\u0434\u0430\u043D",
                        placeholder: "\u041E\u0440\u0433\u0430\u043D \u0432\u044B\u0434\u0430\u0447\u0438",
                        onChange: (ir) => O("issued_by", ir),
                        value: T.issued_by,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "inn",
                        className: "div17",
                        title: "\u0418\u041D\u041D",
                        placeholder: "\u0418\u041D\u041D",
                        onChange: (ir) => O("inn", ir),
                        value: T.inn,
                        error: D
                      })
                    ]
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "compliance-section",
                style: {
                  marginBottom: "24px"
                },
                children: [
                  jsxRuntimeExports.jsx("div", {
                    className: "compliance-header",
                    children: jsxRuntimeExports.jsxs("div", {
                      className: "compliance-title-group",
                      children: [
                        jsxRuntimeExports.jsx("span", {
                          className: "compliance-icon",
                          children: "\u{1F4CD}"
                        }),
                        jsxRuntimeExports.jsx("h3", {
                          children: "\u0410\u0434\u0440\u0435\u0441"
                        })
                      ]
                    })
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "content-form",
                    style: {
                      marginTop: 0
                    },
                    children: [
                      jsxRuntimeExports.jsx(Input, {
                        id: "citizenship",
                        className: "div65",
                        title: "\u0413\u0440\u0430\u0436\u0434\u0430\u043D\u0441\u0442\u0432\u043E",
                        placeholder: "\u0413\u0440\u0430\u0436\u0434\u0430\u043D\u0441\u0442\u0432\u043E",
                        onChange: (ir) => O("citizenship", ir),
                        value: T.citizenship,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "nationality",
                        className: "div66",
                        title: "\u041D\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C",
                        placeholder: "\u041D\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C",
                        onChange: (ir) => O("nationality", ir),
                        value: T.nationality,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "place_of_birth",
                        className: "div67",
                        title: "\u041C\u0435\u0441\u0442\u043E \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
                        placeholder: "\u041C\u0435\u0441\u0442\u043E \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
                        onChange: (ir) => O("place_of_birth", ir),
                        value: T.place_of_birth,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "country",
                        className: "div57",
                        title: "\u0421\u0442\u0440\u0430\u043D\u0430",
                        placeholder: "\u0421\u0442\u0440\u0430\u043D\u0430",
                        onChange: (ir) => O("country", ir),
                        value: T.country,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "regin_type",
                        className: "div18",
                        title: "\u0422\u0438\u043F \u0440\u0435\u0433\u0438\u043E\u043D\u0430",
                        value: T.regin_type,
                        onChange: (ir) => O("regin_type", ir),
                        options: reginTypes,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "region",
                        className: "div19",
                        title: "\u0420\u0435\u0433\u0438\u043E\u043D",
                        placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0440\u0435\u0433\u0438\u043E\u043D\u0430",
                        onChange: (ir) => O("region", ir),
                        value: T.region,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "population_type",
                        className: "div20",
                        title: "\u0422\u0438\u043F \u043D\u0430\u0441. \u043F\u0443\u043D\u043A\u0442\u0430",
                        value: T.population_type,
                        onChange: (ir) => O("population_type", ir),
                        options: USTypes,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "populated",
                        className: "div21",
                        title: "\u041D\u0430\u0441\u0435\u043B\u0435\u043D\u043D\u044B\u0439 \u043F\u0443\u043D\u043A\u0442",
                        placeholder: "\u0413\u043E\u0440\u043E\u0434/\u0421\u0435\u043B\u043E",
                        onChange: (ir) => O("populated", ir),
                        value: T.populated,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "district_type",
                        className: "div22",
                        title: "\u0422\u0438\u043F \u0440\u0430\u0439\u043E\u043D\u0430",
                        value: T.district_type,
                        onChange: (ir) => O("district_type", ir),
                        options: districtTypes,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "district",
                        className: "div23",
                        title: "\u0420\u0430\u0439\u043E\u043D",
                        placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0440\u0430\u0439\u043E\u043D\u0430",
                        onChange: (ir) => O("district", ir),
                        value: T.district,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "street_type",
                        className: "div24",
                        title: "\u0422\u0438\u043F \u0443\u043B\u0438\u0446\u044B",
                        value: T.street_type,
                        onChange: (ir) => O("street_type", ir),
                        options: streetTypes,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "street",
                        className: "div25",
                        title: "\u0423\u043B\u0438\u0446\u0430",
                        placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0443\u043B\u0438\u0446\u044B",
                        onChange: (ir) => O("street", ir),
                        value: T.street,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "house_number",
                        className: "div26",
                        title: "\u0414\u043E\u043C",
                        placeholder: "\u2116",
                        onChange: (ir) => O("house_number", ir),
                        value: T.house_number,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "corpus",
                        className: "div27",
                        title: "\u041A\u043E\u0440\u043F\u0443\u0441",
                        placeholder: "\u041A\u043E\u0440\u043F\u0443\u0441",
                        onChange: (ir) => O("corpus", ir),
                        value: T.corpus,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "apartment_number",
                        className: "div29",
                        title: "\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430",
                        placeholder: "\u2116",
                        onChange: (ir) => O("apartment_number", ir),
                        value: T.apartment_number,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "client_index",
                        className: "div28",
                        title: "\u0418\u043D\u0434\u0435\u043A\u0441",
                        placeholder: "000000",
                        onChange: (ir) => O("client_index", ir),
                        value: T.client_index,
                        error: D
                      })
                    ]
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "compliance-section",
                style: {
                  marginBottom: "24px"
                },
                children: [
                  jsxRuntimeExports.jsx("div", {
                    className: "compliance-header",
                    children: jsxRuntimeExports.jsxs("div", {
                      className: "compliance-title-group",
                      children: [
                        jsxRuntimeExports.jsx("span", {
                          className: "compliance-icon",
                          children: "\u{1F4B3}"
                        }),
                        jsxRuntimeExports.jsx("h3", {
                          children: "\u0414\u0430\u043D\u043D\u044B\u0435 \u0432\u044B\u043F\u0443\u0449\u0435\u043D\u043D\u043E\u0439 \u043A\u0430\u0440\u0442\u044B"
                        })
                      ]
                    })
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "content-form",
                    style: {
                      marginTop: 0
                    },
                    children: [
                      jsxRuntimeExports.jsx(Input, {
                        id: "product",
                        className: "div36",
                        title: "\u041F\u0440\u043E\u0434\u0443\u043A\u0442",
                        placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u0430",
                        onChange: (ir) => O("product", ir),
                        value: T.product,
                        error: D,
                        required: true
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "account_usd",
                        className: "div31",
                        title: "\u0421\u0447\u0435\u0442 USD",
                        placeholder: "\u0421\u0447\u0435\u0442 USD",
                        onChange: (ir) => O("account_usd", ir),
                        value: T.account_usd,
                        error: D,
                        required: true
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "account_eur",
                        className: "div32",
                        title: "\u0421\u0447\u0435\u0442 EUR",
                        placeholder: "\u0421\u0447\u0435\u0442 EUR",
                        onChange: (ir) => O("account_eur", ir),
                        value: T.account_eur,
                        error: D,
                        required: true
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "account_tjs",
                        className: "div33",
                        title: "\u0421\u0447\u0435\u0442 TJS",
                        placeholder: "\u0421\u0447\u0435\u0442 TJS",
                        onChange: (ir) => O("account_tjs", ir),
                        value: T.account_tjs,
                        error: D,
                        required: true
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "contract_number",
                        className: "div34",
                        title: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430",
                        placeholder: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430",
                        onChange: (ir) => O("contract_number", ir),
                        value: T.contract_number,
                        error: D,
                        required: true
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "contract_date",
                        className: "div35",
                        title: "\u0414\u0430\u0442\u0430 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430",
                        type: "date",
                        onChange: (ir) => O("contract_date", ir),
                        value: T.contract_date,
                        error: D,
                        required: true
                      }),
                      i && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                        children: [
                          jsxRuntimeExports.jsx(Input, {
                            id: "CreatedAt",
                            className: "div37",
                            title: "\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F",
                            value: T.CreatedAt,
                            disabled: true
                          }),
                          jsxRuntimeExports.jsx(Input, {
                            id: "UpdatedAt",
                            className: "div51",
                            title: "\u0414\u0430\u0442\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F",
                            value: T.UpdatedAt,
                            disabled: true
                          })
                        ]
                      })
                    ]
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "compliance-section",
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    className: "compliance-header",
                    children: [
                      jsxRuntimeExports.jsxs("div", {
                        className: "compliance-title-group",
                        children: [
                          jsxRuntimeExports.jsx("span", {
                            className: "compliance-icon",
                            children: "\u{1F6E1}\uFE0F"
                          }),
                          jsxRuntimeExports.jsx("h3", {
                            children: "\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: `compliance-score-badge ${Ln > 15 ? "high-risk" : Ln > 5 ? "medium-risk" : "low-risk"}`,
                        children: [
                          "\u0411\u0430\u043B\u043B \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430: ",
                          jsxRuntimeExports.jsx("strong", {
                            children: Ln
                          })
                        ]
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "compliance-grid",
                    children: [
                      jsxRuntimeExports.jsx(Select, {
                        id: "client_occupation",
                        title: "\u0427\u0435\u043C \u0437\u0430\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F \u043A\u043B\u0438\u0435\u043D\u0442",
                        placeholder: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u0444\u0435\u0440\u0443 \u0434\u0435\u044F\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u0438",
                        onChange: (ir) => O("client_occupation", ir),
                        value: T.client_occupation,
                        options: we.client_occupation,
                        searchable: true,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "monthly_income",
                        title: "\u041C\u0435\u0442\u043E\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u044F \u0441\u0447\u0435\u0442\u0430",
                        placeholder: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043C\u0435\u0442\u043E\u0434",
                        onChange: (ir) => O("monthly_income", ir),
                        value: T.monthly_income,
                        options: we.monthly_income,
                        searchable: true,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "total_outgoing_transactions_amount",
                        title: "\u041E\u0431\u0449\u0430\u044F \u043E\u0436\u0438\u0434\u0430\u0435\u043C\u0430\u044F \u0441\u0443\u043C\u043C\u0430 \u0435\u0436\u0435\u043C\u0435\u0441\u044F\u0447\u043D\u044B\u0445 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0439",
                        placeholder: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u0443\u043C\u043C\u0443",
                        onChange: (ir) => O("total_outgoing_transactions_amount", ir),
                        value: T.total_outgoing_transactions_amount,
                        options: we.total_outgoing_transactions_amount,
                        searchable: true,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "total_outgoing_transactions_count",
                        title: "\u041E\u0436\u0438\u0434\u0430\u0435\u043C\u043E\u0435 \u043E\u0431\u0449\u0435\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0435\u0436\u0435\u043C\u0435\u0441\u044F\u0447\u043D\u044B\u0445 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0439",
                        placeholder: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E",
                        onChange: (ir) => O("total_outgoing_transactions_count", ir),
                        value: T.total_outgoing_transactions_count,
                        options: we.total_outgoing_transactions_count,
                        searchable: true,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "total_cash_transactions_amount",
                        title: "\u041E\u0436\u0438\u0434\u0430\u0435\u043C\u0430\u044F \u043E\u0431\u0449\u0430\u044F \u0441\u0443\u043C\u043C\u0430 \u043A\u0430\u0441\u0441\u043E\u0432\u044B\u0445 \u0441\u0434\u0435\u043B\u043E\u043A",
                        placeholder: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u0443\u043C\u043C\u0443",
                        onChange: (ir) => O("total_cash_transactions_amount", ir),
                        value: T.total_cash_transactions_amount,
                        options: we.total_cash_transactions_amount,
                        searchable: true,
                        error: D
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "total_cash_transactions_count",
                        title: "\u041E\u0436\u0438\u0434\u0430\u0435\u043C\u043E\u0435 \u043E\u0431\u0449\u0435\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043A\u0430\u0441\u0441\u043E\u0432\u044B\u0445 \u0441\u0434\u0435\u043B\u043E\u043A",
                        placeholder: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E",
                        onChange: (ir) => O("total_cash_transactions_count", ir),
                        value: T.total_cash_transactions_count,
                        options: we.total_cash_transactions_count,
                        searchable: true,
                        error: D
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "compliance-checkbox-group",
                        children: [
                          jsxRuntimeExports.jsx(CheckBox, {
                            id: "is_resident",
                            title: "\u0420\u0435\u0437\u0438\u0434\u0435\u043D\u0442",
                            value: T.is_resident,
                            onChange: (ir) => O("is_resident", ir),
                            error: D
                          }),
                          jsxRuntimeExports.jsx(CheckBox, {
                            id: "fatca",
                            title: "\u041F\u0440\u0438\u0437\u043D\u0430\u043A FATCA",
                            value: T.fatca,
                            onChange: (ir) => O("fatca", ir),
                            error: D
                          }),
                          jsxRuntimeExports.jsx(CheckBox, {
                            id: "apl_pzl",
                            title: "\u041F\u0440\u0438\u0437\u043D\u0430\u043A \u0410\u041F\u041B/\u041F\u0417\u041B",
                            value: T.apl_pzl,
                            onChange: (ir) => O("apl_pzl", ir),
                            error: D
                          })
                        ]
                      })
                    ]
                  })
                ]
              }),
              T.inn && jsxRuntimeExports.jsxs("div", {
                className: "compliance-section",
                style: {
                  marginTop: "20px"
                },
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    className: "compliance-header",
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    },
                    children: [
                      jsxRuntimeExports.jsxs("div", {
                        className: "compliance-title-group",
                        children: [
                          jsxRuntimeExports.jsx("span", {
                            className: "compliance-icon",
                            children: "\u{1F4C1}"
                          }),
                          jsxRuntimeExports.jsx("h3", {
                            children: "\u0411\u0430\u0437\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432 \u043A\u043B\u0438\u0435\u043D\u0442\u0430"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsx("button", {
                        type: "button",
                        onClick: (ir) => {
                          ir.preventDefault(), Cr(true);
                        },
                        style: {
                          background: "#3b82f6",
                          color: "white",
                          border: "none",
                          padding: "6px 12px",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontSize: "13px"
                        },
                        children: "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442"
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("div", {
                    style: {
                      padding: "15px"
                    },
                    children: cr ? jsxRuntimeExports.jsx("div", {
                      style: {
                        textAlign: "center",
                        padding: "20px"
                      },
                      children: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432..."
                    }) : $t.length > 0 ? jsxRuntimeExports.jsx(ClientDocumentsTable, {
                      documents: $t,
                      onPreview: (ir) => wr(ir)
                    }) : jsxRuntimeExports.jsx("div", {
                      style: {
                        textAlign: "center",
                        padding: "20px",
                        color: "#6b7280"
                      },
                      children: "\u041D\u0435\u0442 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043D\u044B\u0445 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432"
                    })
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("footer", {
                children: [
                  mr ? jsxRuntimeExports.jsxs("button", {
                    onClick: gr,
                    disabled: u,
                    style: {
                      background: "#dc3545",
                      color: "white"
                    },
                    children: [
                      jsxRuntimeExports.jsx(Send, {
                        size: 18
                      }),
                      jsxRuntimeExports.jsx("span", {
                        children: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0432 \u041A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441"
                      })
                    ]
                  }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                    children: [
                      jsxRuntimeExports.jsxs("button", {
                        onClick: () => Tn(false, false),
                        disabled: f || m || g,
                        children: [
                          jsxRuntimeExports.jsx(Save, {
                            size: 18
                          }),
                          jsxRuntimeExports.jsx("span", {
                            children: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("button", {
                        onClick: Br,
                        disabled: f || m || g,
                        children: [
                          jsxRuntimeExports.jsx(Download, {
                            size: 18
                          }),
                          jsxRuntimeExports.jsx("span", {
                            children: m ? "\u0421\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435..." : "\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u043E\u0444\u0435\u0440\u0442\u0443"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("button", {
                        onClick: ya,
                        disabled: f || m || g,
                        children: [
                          jsxRuntimeExports.jsx(FileCheck2, {
                            size: 18
                          }),
                          jsxRuntimeExports.jsx("span", {
                            children: f ? "\u0421\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435..." : "\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0430\u043D\u043A\u0435\u0442\u0443"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("button", {
                        onClick: Jr,
                        disabled: f || m || g,
                        children: [
                          jsxRuntimeExports.jsx(FileCheck2, {
                            size: 18
                          }),
                          jsxRuntimeExports.jsx("span", {
                            children: g ? "\u0421\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435..." : "\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0430\u043D\u043A\u0435\u0442\u0443 \u043A\u043E\u043C\u043F\u043B\u0430\u0439\u043D\u0441"
                          })
                        ]
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("button", {
                    onClick: rn,
                    disabled: A,
                    children: [
                      jsxRuntimeExports.jsx(Search$1, {
                        size: 18
                      }),
                      jsxRuntimeExports.jsx("span", {
                        children: A ? "\u041F\u043E\u0438\u0441\u043A..." : "\u041D\u0430\u0439\u0442\u0438 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0432 \u0410\u0411\u0421"
                      })
                    ]
                  })
                ]
              })
            ]
          }),
          $e && jsxRuntimeExports.jsx("div", {
            className: "modal-overlay",
            children: jsxRuntimeExports.jsxs("div", {
              className: "modal-content",
              style: {
                maxWidth: "400px",
                textAlign: "center"
              },
              children: [
                jsxRuntimeExports.jsx("h3", {
                  children: "\u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F PIN-\u043A\u043E\u0434"
                }),
                jsxRuntimeExports.jsx("p", {
                  children: "\u042D\u0442\u043E\u0442 \u043A\u043B\u0438\u0435\u043D\u0442 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D \u043A \u0430\u0433\u0435\u043D\u0442\u0443 \u043F\u043E \u043A\u043B\u0438\u0435\u043D\u0442\u0430\u043C. \u0412\u0432\u0435\u0434\u0438\u0442\u0435 5-\u0437\u043D\u0430\u0447\u043D\u044B\u0439 PIN-\u043A\u043E\u0434 \u0434\u043B\u044F \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0435\u043D\u0438\u044F."
                }),
                jsxRuntimeExports.jsx("input", {
                  type: "password",
                  maxLength: "5",
                  value: Te,
                  onChange: (ir) => Ie(ir.target.value.replace(/\D/g, "")),
                  placeholder: "*****",
                  style: {
                    fontSize: "24px",
                    letterSpacing: "5px",
                    textAlign: "center",
                    margin: "20px 0",
                    padding: "10px",
                    width: "100%",
                    boxSizing: "border-box"
                  }
                }),
                jsxRuntimeExports.jsxs("div", {
                  style: {
                    display: "flex",
                    justifyContent: "center",
                    gap: "10px"
                  },
                  children: [
                    jsxRuntimeExports.jsx("button", {
                      onClick: () => {
                        Pe(null), Ie("");
                      },
                      disabled: jt,
                      style: {
                        padding: "10px 20px",
                        cursor: "pointer"
                      },
                      children: "\u041E\u0442\u043C\u0435\u043D\u0430"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      onClick: br,
                      disabled: jt,
                      style: {
                        padding: "10px 20px",
                        cursor: "pointer",
                        background: "#0056b3",
                        color: "white"
                      },
                      children: jt ? "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430..." : "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C"
                    })
                  ]
                })
              ]
            })
          }),
          jsxRuntimeExports.jsx(ClientDocumentUploadModal, {
            isOpen: sr,
            onClose: () => Cr(false),
            inn: T.inn,
            onUploadSuccess: async () => {
              Cr(false);
              try {
                _r(true);
                const ir = await getClientDocumentsByINN(T.inn);
                kt(ir);
              } catch (ir) {
                console.error("Failed to load documents for INN", ir);
              } finally {
                _r(false);
              }
            }
          }),
          jsxRuntimeExports.jsx(DocumentPreviewModal, {
            isOpen: !!Ht,
            onClose: () => wr(null),
            document: Ht
          })
        ]
      })
    });
  };
}

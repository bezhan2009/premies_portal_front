// Recovered from the production release. Shared dependencies are bound once.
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
  PassportPreview,
  RadioSelect,
  Save,
  Search$1,
  Select,
  Send,
  Spinner,
  USTypes,
  __activPhotoCompress,
  back_side_of_the_passport_file,
  complianceOptionFallbacks,
  complianceScores,
  districtTypes,
  docTypes,
  file,
  formaterDate,
  front_side_of_the_passport_file,
  getApplicationById,
  getClientDocumentsByINN,
  jsxRuntimeExports,
  mc,
  mcCards,
  nc,
  ncCards,
  personImg,
  reactExports,
  reginTypes,
  streetTypes,
  useAppearanceStore,
  useFormStore,
  useNavigate,
  useParams,
  visa,
  visaCards
}) {
  return function GiftCard({ edit: i = false }) {
    const ocrIssue=reactExports.useRef(null), [ocrLoaded,ocrReady]=reactExports.useState(null);
    const u = useAppearanceStore((sr) => sr.style === "neumorphic"), [d, f] = reactExports.useState(false), [p, m] = reactExports.useState(false), [h, g] = reactExports.useState(false), [v, A] = reactExports.useState(false), [b, E] = reactExports.useState(false), [j, w] = reactExports.useState(null), [S, C] = reactExports.useState({
      fullName: null,
      cardName: null
    }), [_, R] = reactExports.useState({
      fullName: null,
      cardName: null
    }), [D, T] = reactExports.useState({
      fullName: false,
      cardName: false
    }), { data: O, errors: M, setData: H, validate: Y, setDataMore: ee } = useFormStore(), ne = useNavigate(), { id: ie } = useParams(), se = {
      fullName: reactExports.useRef(null),
      cardName: reactExports.useRef(null)
    }, fe = () => ({
      Authorization: `Bearer ${localStorage.getItem("access_token")}`,
      "Content-Type": "application/json"
    }), de = reactExports.useCallback(async (sr, Zr, fn) => {
      if (!sr || sr.trim().length < 2) {
        C((tr) => ({
          ...tr,
          [fn]: null
        })), R((tr) => ({
          ...tr,
          [fn]: null
        })), T((tr) => ({
          ...tr,
          [fn]: false
        }));
        return;
      }
      if (O.application_status_id === 8) {
        C((tr) => ({
          ...tr,
          [fn]: false
        })), R((tr) => ({
          ...tr,
          [fn]: null
        })), T((tr) => ({
          ...tr,
          [fn]: false
        }));
        return;
      }
      try {
        if (T((tn) => ({
          ...tn,
          [fn]: true
        })), !localStorage.getItem("access_token")) {
          console.error("\u0422\u043E\u043A\u0435\u043D \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
          return;
        }
        const fr = await fetch("http://10.65.10.20:7575/terror-list/best-match", {
          method: "POST",
          headers: fe(),
          body: JSON.stringify({
            name: sr.trim(),
            bday: (Zr == null ? void 0 : Zr.trim()) || ""
          })
        });
        if (fr.ok) {
          const pn = (await fr.json()).match || null;
          C((zr) => ({
            ...zr,
            [fn]: !!pn
          })), R((zr) => ({
            ...zr,
            [fn]: pn
          }));
        } else if (fr.status === 404) C((tn) => ({
          ...tn,
          [fn]: false
        })), R((tn) => ({
          ...tn,
          [fn]: null
        }));
        else throw new Error(`HTTP error! status: ${fr.status}`);
      } catch (tr) {
        console.error(`\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0435 \u0441\u043F\u0438\u0441\u043A\u0430 \u0442\u0435\u0440\u0440\u043E\u0440\u0438\u0441\u0442\u043E\u0432 (${fn}):`, tr), C((fr) => ({
          ...fr,
          [fn]: null
        })), R((fr) => ({
          ...fr,
          [fn]: null
        }));
      } finally {
        T((tr) => ({
          ...tr,
          [fn]: false
        }));
      }
    }, [
      O.application_status_id
    ]), he = reactExports.useCallback((sr, Zr) => {
      se.fullName.current && clearTimeout(se.fullName.current), se.fullName.current = setTimeout(async () => {
        await de(sr, Zr, "fullName");
      }, 800);
    }, [
      de
    ]), Ae = reactExports.useCallback((sr) => {
      se.cardName.current && clearTimeout(se.cardName.current), se.cardName.current = setTimeout(async () => {
        await de(sr, O.birth_date, "cardName");
      }, 800);
    }, [
      de,
      O.birth_date
    ]), ce = (sr) => {
      if (H("birth_date", sr), O.application_status_id === 8) return;
      const Zr = `${O.surname || ""} ${O.name || ""} ${O.patronymic || ""}`.trim();
      Zr.length >= 2 && he(Zr, sr), O.card_name && O.card_name.trim().length >= 2 && Ae(O.card_name.trim());
    }, [oe, pe] = reactExports.useState([]), [ue, le] = reactExports.useState(false), [ve, ge] = reactExports.useState(0), [be, Ee] = reactExports.useState(false), [_e] = reactExports.useState([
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
    ]), [xe, Se] = reactExports.useState(complianceOptionFallbacks), [je, Te] = reactExports.useState(complianceScores), [Ie, ke] = reactExports.useState(null), [$e, ct] = reactExports.useState(""), [jt, St] = reactExports.useState(false), [it, Ft] = reactExports.useState([]), [kt, pr] = reactExports.useState([]), [Ir, vr] = reactExports.useState(false), [zt, or] = reactExports.useState(null), [_r, $t] = reactExports.useState(false);
    reactExports.useEffect(() => {
      (async () => {
        if (!O.inn || O.inn.trim().length === 0) {
          pr([]);
          return;
        }
        try {
          $t(true);
          const Zr = await getClientDocumentsByINN(O.inn, O.client_code);
          pr(Zr);
        } catch (Zr) {
          console.error("Failed to load documents for INN", Zr);
        } finally {
          $t(false);
        }
      })();
    }, [
      O.inn,
      O.client_code
    ]), reactExports.useEffect(() => {
      (async () => {
        try {
          const Zr = localStorage.getItem("access_token"), fn = await fetch("http://10.65.10.20:7575/application-offices", {
            headers: {
              Authorization: `Bearer ${Zr}`
            }
          });
          if (fn.ok) {
            const tr = await fn.json();
            Ft(Array.isArray(tr) ? tr : []);
          }
        } catch (Zr) {
          console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043E\u0444\u0438\u0441\u043E\u0432:", Zr);
        }
      })();
    }, []), reactExports.useEffect(() => {
      if(ocrIssue.current && ocrIssue.current===O.passport_issued_at){ocrIssue.current=null;return;}
      if (O.passport_issued_at) {
        const sr = new Date(O.passport_issued_at);
        if (!isNaN(sr)) {
          const Zr = new Date(sr);
          Zr.setFullYear(Zr.getFullYear() + 10), Zr.setDate(Zr.getDate() - 1);
          const fn = Zr.toISOString().split("T")[0];
          O.passport_deadline !== fn && H("passport_deadline", fn);
        }
      }
    }, [
      O.passport_issued_at
    ]);
    const ir = {
      surname: {
        required: true
      },
      name: {
        required: true
      },
      phone_number: {
        required: true
      }
    }, Pr = (sr, Zr = "error", fn = 5e3) => {
      w({
        message: sr,
        type: Zr,
        duration: fn
      });
    }, rr = () => {
      w(null);
    }, wr = (sr) => {
      H("is_new_client", sr), Ee(sr), sr ? H("message_type", "") : (H("message_type", "nosms"), H("rejection_reason", ""));
    }, Tr = (sr) => {
      H("message_type", sr), sr !== "rejected" && H("rejection_reason", "");
    }, cr = (sr, Zr) => {
      if (H(sr, Zr), O.application_status_id === 8) return;
      const fn = sr === "surname" ? Zr : O.surname || "", tr = sr === "name" ? Zr : O.name || "", fr = sr === "patronymic" ? Zr : O.patronymic || "", tn = `${fn} ${tr} ${fr}`.trim();
      tn.length >= 2 ? he(tn, O.birth_date) : C((pn) => ({
        ...pn,
        fullName: null
      }));
    }, xr = (sr) => {
      H("card_name", sr), O.application_status_id !== 8 && (sr && sr.trim().length >= 2 ? Ae(sr.trim()) : C((Zr) => ({
        ...Zr,
        cardName: null
      })));
    }, Ur = async (sr) => {
      try {
        const fn = await fetch(`http://10.65.10.20:5000/addresses?clientIndex=${sr}`, {
          method: "GET",
          headers: fe()
        });
        if (!fn.ok) throw new Error(`HTTP error! status: ${fn.status}`);
        return await fn.json();
      } catch (Zr) {
        throw console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u043A\u043B\u0438\u0435\u043D\u0442\u0430:", Zr), Zr;
      }
    }, er = async (sr) => {
      H("surname", sr.surname || ""), H("name", sr.name || ""), H("patronymic", sr.patronymic || ""), H("phone_number", sr.phone || "");
      const Zr = `${sr.ltn_name || ""} ${sr.ltn_surname || ""}`.trim();
      H("card_name", Zr);
      const fn = docTypes.find((tr) => tr.label === sr.identdoc_name);
      if (fn && H("type_of_certificate", fn.value), H("documents_series", sr.identdoc_series || ""), H("document_number", sr.identdoc_num || ""), sr.identdoc_date) {
        const tr = sr.identdoc_date.split(".");
        if (tr.length === 3) {
          const fr = `${tr[2]}-${tr[1].padStart(2, "0")}-${tr[0].padStart(2, "0")}`;
          H("passport_issued_at", fr);
        }
      }
      H("issued_by", sr.identdoc_orgname || ""), H("inn", sr.tax_code || ""), H("client_code", sr.client_code || "");
      try {
        E(true);
        const tr = await Ur(sr.client_code);
        if (tr.birth_date) {
          const zr = new Date(tr.birth_date).toISOString().split("T")[0];
          H("birth_date", zr);
        }
        if (tr.is_resident !== void 0 && H("is_resident", tr.is_resident), tr.country && tr.country.Name && H("country", tr.country.Name), tr.sex === "M" ? H("gender", true) : tr.sex === "F" && H("gender", false), tr.detailed_addresses && tr.detailed_addresses.length > 0) {
          const pn = tr.detailed_addresses[0];
          pn.region && H("region", pn.region), pn.city && H("populated", pn.city), pn.district && H("district", pn.district), pn.street && H("street", pn.street), pn.house_number && H("house_number", pn.house_number), pn.flat && pn.flat !== "0" && H("apartment_number", pn.flat), pn.country && H("country", pn.country);
        }
        tr.tax_identification_number && H("inn", tr.tax_identification_number), tr.name && H("surname", tr.last_name || tr.name || ""), tr.first_name && H("name", tr.first_name || ""), tr.middle_name && H("patronymic", tr.middle_name || ""), tr.swift_name ? H("card_name", tr.swift_name) : tr.latin_first_name && tr.latin_last_name && H("card_name", `${tr.latin_first_name} ${tr.latin_last_name}`);
        const fr = `${tr.last_name || ""} ${tr.first_name || ""} ${tr.middle_name || ""}`.trim(), tn = tr.birth_date ? new Date(tr.birth_date).toISOString().split("T")[0] : null;
        if (O.application_status_id !== 8) {
          fr.length >= 2 && he(fr, tn);
          const pn = tr.swift_name || `${tr.latin_first_name || ""} ${tr.latin_last_name || ""}`.trim();
          pn.length >= 2 && await de(pn, tn, "cardName");
        } else C({
          fullName: false,
          cardName: false
        }), R({
          fullName: null,
          cardName: null
        });
        Pr("\u0414\u0430\u043D\u043D\u044B\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u044B \u0438\u0437 \u0410\u0411\u0421", "success", 5e3);
      } catch (tr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u043A\u043B\u0438\u0435\u043D\u0442\u0430:", tr), Pr("\u041E\u0441\u043D\u043E\u0432\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u044B, \u043D\u043E \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0434\u0435\u0442\u0430\u043B\u0438 \u043A\u043B\u0438\u0435\u043D\u0442\u0430", "warning", 5e3);
      } finally {
        E(false);
      }
    }, yr = async (sr) => {
      try {
        const Zr = localStorage.getItem("access_token"), fn = await fetch(`http://10.65.10.20:7575/agent-client-pin/check?clientCode=${sr}`, {
          headers: {
            Authorization: `Bearer ${Zr}`
          }
        });
        if (fn.ok) return (await fn.json()).requires_pin;
      } catch (Zr) {
        console.error("Error checking PIN requirement", Zr);
      }
      return false;
    }, rn = async () => {
      if (!$e || $e.length !== 5) {
        Pr("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 5-\u0437\u043D\u0430\u0447\u043D\u044B\u0439 PIN", "error", 3e3);
        return;
      }
      St(true);
      try {
        const sr = localStorage.getItem("access_token");
        (await fetch("http://10.65.10.20:7575/agent-client-pin/verify", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${sr}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            client_code: Ie.client_code,
            pin: $e
          })
        })).ok ? (await er(Ie), ke(null), ct(""), Pr("\u0414\u0430\u043D\u043D\u044B\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u044B", "success", 5e3)) : Pr("\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 PIN-\u043A\u043E\u0434", "error", 5e3);
      } catch {
        Pr("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 PIN", "error", 5e3);
      } finally {
        St(false);
      }
    }, mn = async () => {
      if (!O.phone_number) {
        Pr("\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u043F\u043E\u043B\u0435 '\u0422\u0435\u043B\u0435\u0444\u043E\u043D'", "error", 5e3);
        return;
      }
      let sr = O.phone_number.trim();
      sr = sr.replace(/\D/g, "");
      try {
        E(true);
        const fn = await fetch(`http://10.65.10.20:5000/client/info?phoneNumber=${sr}`, {
          method: "GET",
          headers: fe()
        });
        if (!fn.ok) {
          if (fn.status === 404) Pr("\u041A\u043B\u0438\u0435\u043D\u0442\u044B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B \u0432 \u0410\u0411\u0421", "error", 5e3);
          else throw new Error(`HTTP error! status: ${fn.status}`);
          pe([]);
          return;
        }
        const tr = await fn.json();
        if (tr.length === 0) {
          Pr("\u041A\u043B\u0438\u0435\u043D\u0442\u044B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B \u0432 \u0410\u0411\u0421", "error", 5e3), pe([]);
          return;
        }
        if (pe(tr), tr.length === 1) {
          const fr = tr[0];
          await yr(fr.client_code) ? ke(fr) : (await er(fr), Pr("\u0414\u0430\u043D\u043D\u044B\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u044B \u0438\u0437 \u0410\u0411\u0421", "success", 5e3));
        } else ge(0), le(true), Pr(`\u041D\u0430\u0439\u0434\u0435\u043D\u043E ${tr.length} \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043D\u0443\u0436\u043D\u043E\u0433\u043E.`, "info", 5e3);
      } catch (Zr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u0438\u0441\u043A\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0432 \u0410\u0411\u0421:", Zr), Pr("\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u0438\u0441\u043A\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0432 \u0410\u0411\u0421", "error", 5e3), pe([]);
      } finally {
        E(false);
      }
    }, Gn = async (sr) => {
      const Zr = oe[sr];
      Zr && (le(false), await yr(Zr.client_code) ? ke(Zr) : (await er(Zr), Pr(`\u0414\u0430\u043D\u043D\u044B\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 ${sr + 1} \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u044B`, "success", 5e3)));
    }, Qn = (sr) => {
      if (!sr) return "";
      try {
        const Zr = new Date(sr);
        if (isNaN(Zr.getTime())) {
          const fn = String(sr).match(/^(\d{2})\.(\d{2})\.(\d{4})/);
          if (fn) {
            const tr = /* @__PURE__ */ new Date(`${fn[3]}-${fn[2]}-${fn[1]}`);
            if (!isNaN(tr.getTime())) return tr.toISOString();
          }
          return sr;
        }
        return Zr.toISOString();
      } catch {
        return sr;
      }
    }, bn = (sr, Zr) => {
      const fn = window.URL.createObjectURL(sr), tr = document.createElement("a");
      tr.href = fn, tr.download = Zr, document.body.appendChild(tr), tr.click(), window.URL.revokeObjectURL(fn), document.body.removeChild(tr);
    }, ta = async (sr) => {
      try {
        m(true);
        const fn = await fetch("http://10.65.10.20:7575/automation/poll", {
          method: "POST",
          headers: fe(),
          body: JSON.stringify({
            application_ids: [
              sr
            ]
          })
        });
        if (!fn.ok) throw new Error(`HTTP error! status: ${fn.status}`);
        const tr = await fn.blob(), fr = `poll_${sr}.zip`;
        bn(tr, fr), Pr("\u0410\u043D\u043A\u0435\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043A\u0430\u0447\u0430\u043D\u0430!", "success", 4e3);
      } catch (Zr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u044F \u0430\u043D\u043A\u0435\u0442\u044B:", Zr), Pr("\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0438 \u0430\u043D\u043A\u0435\u0442\u044B", "error", 5e3);
      } finally {
        m(false);
      }
    }, ia = async (sr) => {
      try {
        g(true);
        const fn = await fetch("http://10.65.10.20:7575/automation/offer", {
          method: "POST",
          headers: fe(),
          body: JSON.stringify({
            application_ids: [
              sr
            ]
          })
        });
        if (!fn.ok) throw new Error(`HTTP error! status: ${fn.status}`);
        const tr = await fn.blob(), fr = `offer_${sr}.docx`;
        bn(tr, fr), Pr("\u041E\u0444\u0435\u0440\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043A\u0430\u0447\u0430\u043D\u0430!", "success", 4e3);
      } catch (Zr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u044F \u043E\u0444\u0435\u0440\u0442\u044B:", Zr), Pr("\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0438 \u043E\u0444\u0435\u0440\u0442\u044B", "error", 5e3);
      } finally {
        g(false);
      }
    }, la = async (sr) => {
      try {
        A(true);
        const fn = await fetch("http://10.65.10.20:7575/automation/compliance", {
          method: "POST",
          headers: fe(),
          body: JSON.stringify({
            application_ids: [
              sr
            ]
          })
        });
        if (!fn.ok) throw new Error(`HTTP error! status: ${fn.status}`);
        const tr = await fn.blob(), fr = `compliance_${sr}.docx`;
        bn(tr, fr), Pr("\u0410\u043D\u043A\u0435\u0442\u0430 \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043A\u0430\u0447\u0430\u043D\u0430!", "success", 4e3);
      } catch (Zr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u044F \u0430\u043D\u043A\u0435\u0442\u044B \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441:", Zr), Pr("\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0438 \u0430\u043D\u043A\u0435\u0442\u044B \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441", "error", 5e3);
      } finally {
        A(false);
      }
    }, oa = async () => {
      await wa(false, false, null, true, true);
    }, Ja = () => {
      const sr = [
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
      for (const { field: Zr, label: fn } of sr) if (!O[Zr] || O[Zr].toString().trim() === "") return Pr(`\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u043F\u043E\u043B\u0435: ${fn}`, "error", 5e3), false;
      return !O.visa_card && !O.mc_card && !O.nc_card ? (Pr("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F \u043A\u0430\u0440\u0442\u044B", "error", 5e3), false) : true;
    }, Va = async () => {
      await wa(true, false);
    }, Ca = async () => {
      !Ja() || await wa(false, true);
    }, wa = async (sr = false, Zr = false, fn = null, tr = false, fr = false) => {
      if (O.application_status_id === 7 && fn !== 7) return Pr("\u041D\u0435\u043B\u044C\u0437\u044F \u0438\u0437\u043C\u0435\u043D\u044F\u0442\u044C/\u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443 \u0441\u043E \u0441\u0442\u0430\u0442\u0443\u0441\u043E\u043C '\u041D\u0435 \u043E\u0434\u043E\u0431\u0440\u0435\u043D\u043E'. \u0414\u043E\u0436\u0434\u0438\u0442\u0435\u0441\u044C \u0440\u0435\u0448\u0435\u043D\u0438\u044F \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430.", "error", 5e3), false;
      if (!Y(ir)) return Pr("\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0432\u0441\u0435 \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044F (\u0418\u043C\u044F, \u0424\u0430\u043C\u0438\u043B\u0438\u044F, \u041D\u043E\u043C\u0435\u0440 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430) \u043F\u0435\u0440\u0435\u0434 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u043E\u0439", "error", 5e3), false;
      if (O.is_new_client) {
        if (!O.message_type) return Pr("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F SMS \u0434\u043B\u044F \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438", "error", 5e3), false;
        if (O.message_type === "rejected" && !O.rejection_reason) return Pr("\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043F\u0440\u0438\u0447\u0438\u043D\u0443 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u044F \u0437\u0430\u044F\u0432\u043A\u0438", "error", 5e3), false;
      }
      try {
        const pn = new FormData();
        O.front_side_of_the_passport_file && pn.append("front_side_of_the_passport_file", (await __activPhotoCompress(O.front_side_of_the_passport_file,{preserveDetail:true}))), O.back_side_of_the_passport_file && pn.append("back_side_of_the_passport_file", (await __activPhotoCompress(O.back_side_of_the_passport_file,{preserveDetail:true}))), O.selfie_with_passport_file && pn.append("selfie_with_passport_file", (await __activPhotoCompress(O.selfie_with_passport_file,{preserveDetail:true})));
        const zr = (ns) => ns ? ns.toString().trim() : "", wn = [
          {
            key: "name",
            value: zr(O.name)
          },
          {
            key: "surname",
            value: zr(O.surname)
          },
          {
            key: "patronymic",
            value: zr(O.patronymic)
          },
          {
            key: "gender",
            value: O.gender === true ? "\u041C\u0443\u0436" : "\u0416\u0435\u043D"
          },
          {
            key: "client_index",
            value: zr(O.client_index)
          },
          {
            key: "issued_by",
            value: zr(O.issued_by)
          },
          {
            key: "issued_at",
            value: Qn(O.passport_issued_at)
          },
          {
            key: "birth_date",
            value: Qn(O.birth_date)
          },
          {
            key: "phone_number",
            value: zr(O.phone_number)
          },
          {
            key: "secret_word",
            value: zr(O.secret_word)
          },
          {
            key: "card_name",
            value: zr(O.card_name)
          },
          {
            key: "card_code",
            value: O.visa_card || O.mc_card || O.nc_card || ""
          },
          {
            key: "type_of_certificate",
            value: O.type_of_certificate ? +O.type_of_certificate : ""
          },
          {
            key: "documents_series",
            value: zr(O.documents_series)
          },
          {
            key: "document_number",
            value: zr(O.document_number)
          },
          {
            key: "passport_issued_at",
            value: Qn(O.passport_issued_at)
          },
          {
            key: "inn",
            value: zr(O.inn)
          },
          {
            key: "country",
            value: zr(O.country)
          },
          {
            key: "email",
            value: zr(O.email)
          },
          {
            key: "region",
            value: zr(O.region)
          },
          {
            key: "population_type",
            value: zr(O.population_type)
          },
          {
            key: "populated",
            value: zr(O.populated)
          },
          {
            key: "district",
            value: zr(O.district)
          },
          {
            key: "street_type",
            value: zr(O.street_type)
          },
          {
            key: "street",
            value: zr(O.street)
          },
          {
            key: "house_number",
            value: zr(O.house_number)
          },
          {
            key: "corpus",
            value: zr(O.corpus)
          },
          {
            key: "apartment_number",
            value: zr(O.apartment_number)
          },
          {
            key: "client_code",
            value: zr(O.client_code)
          },
          {
            key: "is_resident",
            value: String(!!O.is_resident)
          },
          {
            key: "is_new_client",
            value: String(!!O.is_new_client)
          },
          {
            key: "identity_verified",
            value: String(!!O.identity_verified)
          },
          {
            key: "virtual",
            value: String(!!O.virtual)
          },
          {
            key: "receiving_office",
            value: zr(O.receiving_office)
          },
          {
            key: "delivery_address",
            value: `${zr(O.country)}, ${zr(O.region)}, ${zr(O.populated)}, ${zr(O.street)} ${zr(O.house_number)}`
          },
          {
            key: "message_type",
            value: zr(O.message_type)
          },
          {
            key: "product",
            value: zr(O.product)
          },
          {
            key: "account_usd",
            value: zr(O.account_usd)
          },
          {
            key: "account_eur",
            value: zr(O.account_eur)
          },
          {
            key: "account_tjs",
            value: zr(O.account_tjs)
          },
          {
            key: "contract_number",
            value: zr(O.contract_number)
          },
          {
            key: "contract_date",
            value: Qn(O.contract_date)
          },
          {
            key: "citizenship",
            value: zr(O.citizenship)
          },
          {
            key: "nationality",
            value: zr(O.nationality)
          },
          {
            key: "place_of_birth",
            value: zr(O.place_of_birth)
          },
          {
            key: "passport_deadline",
            value: Qn(O.passport_deadline)
          },
          {
            key: "client_occupation",
            value: zr(O.client_occupation)
          },
          {
            key: "net_worth",
            value: zr(O.net_worth)
          },
          {
            key: "monthly_income",
            value: zr(O.monthly_income)
          },
          {
            key: "total_outgoing_transactions_amount",
            value: zr(O.total_outgoing_transactions_amount)
          },
          {
            key: "total_outgoing_transactions_count",
            value: zr(O.total_outgoing_transactions_count)
          },
          {
            key: "total_cash_transactions_amount",
            value: zr(O.total_cash_transactions_amount)
          },
          {
            key: "total_cash_transactions_count",
            value: zr(O.total_cash_transactions_count)
          },
          {
            key: "compliance_score",
            value: String(Hr)
          },
          {
            key: "fatca",
            value: String(!!O.fatca)
          },
          {
            key: "apl_pzl",
            value: String(!!O.apl_pzl)
          }
        ];
        O.message_type === "rejected" && O.rejection_reason && !(sr || Zr) && wn.push({
          key: "comment",
          value: zr(O.rejection_reason)
        }), O.is_new_client || (O.message_type = "nosms"), (Zr === true || sr === true) && (O.message_type = "nosms"), fn && wn.push({
          key: "application_status_id",
          value: String(fn)
        }), wn.forEach(({ key: ns, value: ts }) => {
          pn.append(ns, ts);
        });
        const ea = localStorage.getItem("full_name") || localStorage.getItem("username") || "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440";
        pn.append("operator_fio", ea);
        const fa = "http://10.65.10.20:7676";
        let Pa = O.ID;
        if (i) {
          const ns = await fetch(`${fa}/applications/${O.ID}`, {
            method: "PATCH",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("access_token")}`
            },
            body: pn
          });
          if (!ns.ok) throw new Error(`HTTP error! status: ${ns.status}`);
          const ts = await ns.json();
          return console.log("\u0423\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E:", ts), sr && Pa ? ta(Pa) : Zr && Pa ? ia(Pa) : fr && Pa ? la(Pa) : !sr && !Zr && !fr && !tr && Pr("\u0414\u0430\u043D\u043D\u044B\u0435 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B!", "success", 4e3), Pa;
        } else {
          const ns = await fetch(`${fa}/applications`, {
            method: "POST",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("access_token")}`
            },
            body: pn
          });
          if (!ns.ok) throw new Error(`HTTP error! status: ${ns.status}`);
          const ts = await ns.json();
          return console.log("\u0423\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u043E:", ts), Pa = ts.ID || ts.id, sr && Pa ? ta(Pa) : Zr && Pa ? ia(Pa) : fr && Pa ? la(Pa) : tr || (ne(0), Pr("\u0414\u0430\u043D\u043D\u044B\u0435 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B!", "success", 4e3)), Pa;
        }
      } catch (pn) {
        return console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438:", pn), Pr("\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0438 \u0434\u0430\u043D\u043D\u044B\u0445", "error", 5e3), false;
      }
    }, Xe = (sr) => sr ? sr.startsWith("http") || sr.startsWith("uploads") ? sr : `uploads/${sr}` : null, Sr = () => [
      _.fullName,
      _.cardName
    ].filter(Boolean).sort((sr, Zr) => Number(Zr.similarity || 0) - Number(sr.similarity || 0))[0] || null, Yr = async () => {
      try {
        f(true);
        const sr = await wa(false, false, 7, true);
        if (!sr) return;
        const Zr = "http://10.65.10.20:7575", fn = `${O.surname || ""} ${O.name || ""} ${O.patronymic || ""}`.trim(), tr = Sr(), fr = Number((tr == null ? void 0 : tr.similarity) || 0), tn = await fetch(`${Zr}/compliance/requests`, {
          method: "POST",
          headers: fe(),
          body: JSON.stringify({
            application_id: sr,
            client_full_name: fn,
            client_phone: O.phone_number || "",
            client_birth_date: O.birth_date || "",
            match_similarity: tr ? fr * 100 : 0,
            best_match: tr ? JSON.stringify([
              tr
            ]) : "",
            client_occupation: O.client_occupation || "",
            net_worth: O.net_worth || "",
            monthly_income: O.monthly_income || "",
            total_outgoing_transactions_amount: O.total_outgoing_transactions_amount || "",
            total_outgoing_transactions_count: O.total_outgoing_transactions_count || "",
            total_cash_transactions_amount: O.total_cash_transactions_amount || "",
            total_cash_transactions_count: O.total_cash_transactions_count || "",
            compliance_score: Hr,
            is_resident: O.is_resident !== false,
            fatca: !!O.fatca,
            apl_pzl: !!O.apl_pzl
          })
        });
        if (!tn.ok) {
          const zr = (await tn.json().catch(() => ({}))).error || `HTTP error! status: ${tn.status}`;
          throw new Error(zr);
        }
        Pr("\u0417\u0430\u044F\u0432\u043A\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430 \u0432 \u041A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441", "success", 5e3), ne(0);
      } catch (sr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0435 \u0432 \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441:", sr), Pr(`\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0435 \u0432 \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441: ${sr.message || sr}`, "error", 5e3);
      } finally {
        f(false);
      }
    }, Fr = async () => {
      if (i) try {
        f(true), console.log("edit id", ie);
        const sr = await getApplicationById(ie);
        if(sr) ocrReady(ie);
        ee({
          ...sr,
          gender: sr.gender === "\u041C\u0443\u0436",
          birth_date: formaterDate(sr == null ? void 0 : sr.birth_date, "dateOnly"),
          passport_issued_at: formaterDate(sr == null ? void 0 : sr.passport_issued_at, "dateOnly"),
          contract_date: formaterDate(sr == null ? void 0 : sr.contract_date, "dateOnly"),
          CreatedAt: formaterDate(sr == null ? void 0 : sr.CreatedAt, "dateOnly"),
          UpdatedAt: formaterDate(sr == null ? void 0 : sr.UpdatedAt, "dateOnly")
        });
        const Zr = formaterDate(sr == null ? void 0 : sr.birth_date, "dateOnly");
        if (sr.is_new_client && Ee(true), sr.application_status_id !== 8) {
          if (sr.name && sr.surname) {
            const fn = `${sr.surname} ${sr.name} ${sr.patronymic || ""}`.trim();
            fn.length >= 2 && he(fn, Zr);
          }
          sr.card_name && sr.card_name.trim().length >= 2 && await de(sr.card_name.trim(), Zr, "cardName");
        } else C({
          fullName: false,
          cardName: false
        }), R({
          fullName: null,
          cardName: null
        });
      } catch (sr) {
        console.error(sr), Pr("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0430\u043D\u043D\u044B\u0445", "error", 5e3);
      } finally {
        f(false);
      }
    };
    reactExports.useEffect(() => {
      Fr();
    }, []), reactExports.useEffect(() => {
      (async () => {
        try {
          const Zr = await fetch("http://10.65.10.20:7575/compliance/score-options", {
            headers: fe()
          });
          if (!Zr.ok) throw new Error(`HTTP error! status: ${Zr.status}`);
          const fn = await Zr.json();
          if (!Array.isArray(fn) || fn.length === 0) return;
          const tr = Object.keys(complianceOptionFallbacks).reduce((tn, pn) => (tn[pn] = [], tn), {}), fr = {};
          fn.forEach((tn) => {
            const pn = tn.category;
            tr[pn] || (tr[pn] = []), tr[pn].push({
              value: tn.value,
              label: tn.label || `${tn.value} (${tn.score || 0})`,
              sortOrder: tn.sort_order || 0
            }), fr[tn.value] = Number(tn.score) || 0;
          }), Object.keys(tr).forEach((tn) => {
            tr[tn].sort((pn, zr) => pn.sortOrder - zr.sortOrder), tr[tn] = tr[tn].map(({ sortOrder: pn, ...zr }) => zr), tr[tn].length === 0 && (tr[tn] = complianceOptionFallbacks[tn] || []);
          }), Se(tr), Te({
            ...complianceScores,
            ...fr
          });
        } catch (Zr) {
          console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u043E\u0432 \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430:", Zr);
        }
      })();
    }, []), reactExports.useEffect(() => () => {
      Object.values(se).forEach((sr) => {
        sr.current && clearTimeout(sr.current);
      });
    }, []);
    const xn = S.fullName === true || S.cardName === true, lr = O.is_resident === false, Nr = O.fatca === true, Yt = O.apl_pzl === true, ar = O.compliance_status === "approved" || O.is_compliance_approved === true, Rr = O.application_status_id === 8, Mr = (xn || lr || Nr || Yt) && !ar && !Rr, Cn = (sr) => je[sr] || 0, Rn = (sr) => sr ? 5 : 0, jr = (sr) => sr === false ? 5 : 0, dr = Cn(O.client_occupation) + Cn(O.monthly_income) + Cn(O.total_outgoing_transactions_amount) + Cn(O.total_outgoing_transactions_count) + Cn(O.total_cash_transactions_amount) + Cn(O.total_cash_transactions_count) + jr(O.is_resident) + Rn(O.fatca) + Rn(O.apl_pzl), Hr = Math.max(1, Math.round(dr / 8));
    return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {
      children: jsxRuntimeExports.jsxs("div", {
        className: "gift-card content-page",
        children: [
          j && jsxRuntimeExports.jsx(AlertMessage, {
            message: j.message,
            type: j.type,
            duration: j.duration,
            onClose: rr
          }),
          ue && oe.length > 1 && jsxRuntimeExports.jsx(ClientSelectorModal, {
            clients: oe,
            selectedIndex: ve,
            onSelect: Gn,
            onClose: () => le(false),
            title: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
            description: `\u041D\u0430\u0439\u0434\u0435\u043D\u043E ${oe.length} \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432 \u0441 \u043D\u043E\u043C\u0435\u0440\u043E\u043C \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430 ${O.phone_number}. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043D\u0443\u0436\u043D\u043E\u0433\u043E:`
          }),
          d ? jsxRuntimeExports.jsx(Spinner, {}) : jsxRuntimeExports.jsxs("main", {
            children: [
              jsxRuntimeExports.jsx("h1", {
                children: u ? "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u0430\u0440\u0442\u0443" : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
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
                })
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "header-form",
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("img", {
                        src: visa,
                        alt: "visa",
                        width: 70
                      }),
                      jsxRuntimeExports.jsx(RadioSelect, {
                        options: visaCards,
                        selectedValue: O == null ? void 0 : O.visa_card,
                        onChange: (sr) => {
                          H("visa_card", sr), H("mc_card", 0), H("nc_card", 0);
                          const Zr = visaCards.find((fn) => fn.value === sr);
                          H("product", (Zr == null ? void 0 : Zr.label) || "");
                        }
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("img", {
                        src: mc,
                        alt: "mc",
                        width: 70
                      }),
                      jsxRuntimeExports.jsx(RadioSelect, {
                        options: mcCards,
                        selectedValue: O == null ? void 0 : O.mc_card,
                        onChange: (sr) => {
                          H("mc_card", sr), H("visa_card", 0), H("nc_card", 0);
                          const Zr = mcCards.find((fn) => fn.value === sr);
                          H("product", (Zr == null ? void 0 : Zr.label) || "");
                        }
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("img", {
                        src: nc,
                        alt: "nc",
                        width: 70
                      }),
                      jsxRuntimeExports.jsx(RadioSelect, {
                        options: ncCards,
                        selectedValue: O == null ? void 0 : O.nc_card,
                        onChange: (sr) => {
                          H("nc_card", sr), H("visa_card", 0), H("mc_card", 0);
                          const Zr = ncCards.find((fn) => fn.value === sr);
                          H("product", (Zr == null ? void 0 : Zr.label) || "");
                        }
                      })
                    ]
                  })
                ]
              }),
              Mr && jsxRuntimeExports.jsxs("div", {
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
                      S.fullName === true && jsxRuntimeExports.jsxs("div", {
                        className: "terror-match-item",
                        children: [
                          jsxRuntimeExports.jsx("span", {
                            className: "terror-match-label",
                            children: "\u041F\u043E \u0424\u0418\u041E:"
                          }),
                          jsxRuntimeExports.jsxs("span", {
                            className: "terror-match-value",
                            children: [
                              O.surname || "",
                              " ",
                              O.name || "",
                              " ",
                              O.patronymic || ""
                            ]
                          })
                        ]
                      }),
                      S.cardName === true && jsxRuntimeExports.jsxs("div", {
                        className: "terror-match-item",
                        children: [
                          jsxRuntimeExports.jsx("span", {
                            className: "terror-match-label",
                            children: "\u041F\u043E \u0438\u043C\u0435\u043D\u0438 \u043D\u0430 \u043A\u0430\u0440\u0442\u0435:"
                          }),
                          jsxRuntimeExports.jsx("span", {
                            className: "terror-match-value",
                            children: O.card_name || ""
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
                    errors: M,
                    onChange: (sr) => H("front_side_of_the_passport_file", sr),
                    placeholderImage: front_side_of_the_passport_file,
                    id: "front_side_of_the_passport_file",
                    value: i ? Xe(O == null ? void 0 : O.front_side_of_the_passport) : O == null ? void 0 : O.front_side_of_the_passport_file,
                    width: 340
                  }),
                  jsxRuntimeExports.jsx("img", {
                    src: file,
                    alt: "file",
                    width: 16
                  }),
                  jsxRuntimeExports.jsx(FileUpload, {
                    edit: i,
                    errors: M,
                    onChange: (sr) => H("back_side_of_the_passport_file", sr),
                    placeholderImage: back_side_of_the_passport_file,
                    id: "back_side_of_the_passport_file",
                    value: i ? Xe(O == null ? void 0 : O.back_side_of_the_passport) : O == null ? void 0 : O.back_side_of_the_passport_file,
                    width: 340
                  }),
                  jsxRuntimeExports.jsx("img", {
                    src: file,
                    alt: "file",
                    width: 16
                  }),
                  jsxRuntimeExports.jsx(FileUpload, {
                    edit: i,
                    errors: M,
                    onChange: (sr) => H("selfie_with_passport_file", sr),
                    placeholderImage: personImg,
                    id: "selfie_with_passport_file",
                    value: i ? Xe(O == null ? void 0 : O.selfie_with_passport) : O == null ? void 0 : O.selfie_with_passport_file,
                    width: 220
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "verification-section",
                    children: [
                      jsxRuntimeExports.jsx(CheckBox, {
                        title: "\u041B\u0438\u0447\u043D\u043E\u0441\u0442\u044C \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0430?",
                        value: O.identity_verified,
                        onChange: (sr) => H("identity_verified", sr)
                      }),
                      jsxRuntimeExports.jsx(CheckBox, {
                        title: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0421\u041C\u0421?",
                        value: O.is_new_client,
                        onChange: wr
                      }),
                      jsxRuntimeExports.jsx(CheckBox, {
                        title: "\u0412\u0438\u0440\u0442\u0443\u0430\u043B\u044C\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0430",
                        value: O.virtual,
                        onChange: (sr) => H("virtual", sr)
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx(PassportPreview, {
                    data:O, setData:H, edit:i, id:ie, ready:ocrLoaded===ie && String(O.ID??O.id)===String(ie),
                    busy:d, recognizedIssue:ocrIssue
                  })
                ]
              }),
              be && jsxRuntimeExports.jsxs("div", {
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
                        children: O.message_type ? jsxRuntimeExports.jsx("span", {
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
                        children: _e.map((sr) => jsxRuntimeExports.jsxs("div", {
                          className: `sms-option ${O.message_type === sr.value ? "sms-option-selected" : ""}`,
                          onClick: () => Tr(sr.value),
                          children: [
                            jsxRuntimeExports.jsx("div", {
                              className: "sms-option-radio",
                              children: O.message_type === sr.value && jsxRuntimeExports.jsx("div", {
                                className: "sms-option-radio-selected"
                              })
                            }),
                            jsxRuntimeExports.jsxs("div", {
                              className: "sms-option-content",
                              children: [
                                jsxRuntimeExports.jsx("div", {
                                  className: "sms-option-title",
                                  children: sr.label
                                }),
                                jsxRuntimeExports.jsxs("div", {
                                  className: "sms-option-description",
                                  children: [
                                    sr.value === "accepted" && "\u041A\u043B\u0438\u0435\u043D\u0442 \u043F\u043E\u043B\u0443\u0447\u0438\u0442 SMS \u043E \u043F\u0440\u0438\u043D\u044F\u0442\u0438\u0438 \u0437\u0430\u044F\u0432\u043A\u0438",
                                    sr.value === "rejected" && "\u041A\u043B\u0438\u0435\u043D\u0442 \u043F\u043E\u043B\u0443\u0447\u0438\u0442 SMS \u043E\u0431 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0438 \u0437\u0430\u044F\u0432\u043A\u0438",
                                    sr.value === "card_opened" && "\u041A\u043B\u0438\u0435\u043D\u0442 \u043F\u043E\u043B\u0443\u0447\u0438\u0442 SMS \u043E\u0431 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0438 \u043A\u0430\u0440\u0442\u044B"
                                  ]
                                })
                              ]
                            })
                          ]
                        }, sr.value))
                      })
                    ]
                  }),
                  O.message_type === "rejected" && jsxRuntimeExports.jsxs("div", {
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
                        value: O.rejection_reason || "",
                        onChange: (sr) => H("rejection_reason", sr.target.value),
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
                            value: O.surname,
                            onChange: (sr) => cr("surname", sr),
                            error: M,
                            required: true
                          }),
                          D.fullName && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator checking"
                          }),
                          S.fullName === true && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator match"
                          }),
                          S.fullName === false && jsxRuntimeExports.jsx("div", {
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
                            value: O.name,
                            onChange: (sr) => cr("name", sr),
                            error: M,
                            required: true
                          }),
                          D.fullName && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator checking"
                          }),
                          S.fullName === true && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator match"
                          }),
                          S.fullName === false && jsxRuntimeExports.jsx("div", {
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
                            value: O.patronymic,
                            onChange: (sr) => cr("patronymic", sr),
                            error: M
                          }),
                          D.fullName && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator checking"
                          }),
                          S.fullName === true && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator match"
                          }),
                          S.fullName === false && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator no-match"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "birth_date",
                        className: "div4",
                        title: "\u0414\u0430\u0442\u0430 \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
                        type: "date",
                        value: O.birth_date,
                        onChange: ce,
                        error: M,
                        required: true
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "phone_number",
                        className: "div5",
                        title: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D",
                        placeholder: "998XXXXXXXXX",
                        value: O.phone_number,
                        onChange: (sr) => H("phone_number", sr),
                        error: M,
                        required: true
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "secret_word",
                        className: "div6",
                        title: "\u041A\u043E\u0434\u043E\u0432\u043E\u0435 \u0441\u043B\u043E\u0432\u043E",
                        placeholder: "\u0421\u043B\u043E\u0432\u043E-\u043F\u0430\u0440\u043E\u043B\u044C",
                        onChange: (sr) => H("secret_word", sr),
                        value: O.secret_word,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "receiving_office",
                        className: "div9",
                        title: "\u041E\u0444\u0438\u0441 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u044F",
                        placeholder: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043E\u0444\u0438\u0441",
                        onChange: (sr) => H("receiving_office", sr),
                        value: O.receiving_office,
                        options: [
                          {
                            value: "",
                            label: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043E\u0444\u0438\u0441"
                          },
                          ...it.map((sr) => ({
                            value: sr.title,
                            label: sr.title
                          }))
                        ],
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "email",
                        className: "div7",
                        title: "Email",
                        placeholder: "example@mail.com",
                        onChange: (sr) => H("email", sr),
                        value: O.email,
                        error: M
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "div8 input-with-check",
                        children: [
                          jsxRuntimeExports.jsx(Input, {
                            id: "card_name",
                            title: "\u0418\u043C\u044F \u043D\u0430 \u043A\u0430\u0440\u0442\u0435",
                            placeholder: "LATIN LETTERS ONLY",
                            value: O.card_name,
                            onChange: xr,
                            error: M,
                            required: true
                          }),
                          D.cardName && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator checking"
                          }),
                          S.cardName === true && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator match"
                          }),
                          S.cardName === false && jsxRuntimeExports.jsx("div", {
                            className: "terror-check-indicator no-match"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "client_code",
                        className: "div30",
                        title: "\u041A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 (\u0410\u0411\u0421)",
                        placeholder: "000000",
                        onChange: (sr) => H("client_code", sr),
                        value: O.client_code,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(CheckBox, {
                        id: "gender",
                        className: "div61",
                        title: "\u041F\u043E\u043B",
                        value: O.gender,
                        onChange: (sr) => H("gender", sr),
                        yes: "\u041C\u0443\u0436\u0441\u043A\u043E\u0439",
                        no: "\u0416\u0435\u043D\u0441\u043A\u0438\u0439",
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "type_of_certificate",
                        className: "div11",
                        title: "\u0422\u0438\u043F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430",
                        value: O.type_of_certificate,
                        onChange: (sr) => H("type_of_certificate", sr),
                        options: docTypes,
                        error: M,
                        required: true
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "documents_series",
                        className: "div12",
                        title: "\u0421\u0435\u0440\u0438\u044F",
                        placeholder: "\u0421\u0435\u0440\u0438\u044F",
                        onChange: (sr) => H("documents_series", sr),
                        value: O.documents_series,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "document_number",
                        className: "div13",
                        title: "\u041D\u043E\u043C\u0435\u0440",
                        placeholder: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430",
                        onChange: (sr) => H("document_number", sr),
                        value: O.document_number,
                        error: M,
                        required: true
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "passport_issued_at",
                        className: "div14",
                        title: "\u0414\u0430\u0442\u0430 \u0432\u044B\u0434\u0430\u0447\u0438",
                        type: "date",
                        onChange: (sr) => H("passport_issued_at", sr),
                        value: O.passport_issued_at,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "passport_deadline",
                        className: "div15",
                        title: "\u0421\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
                        type: "date",
                        onChange: (sr) => H("passport_deadline", sr),
                        value: O.passport_deadline,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "issued_by",
                        className: "div16",
                        title: "\u041A\u0435\u043C \u0432\u044B\u0434\u0430\u043D",
                        placeholder: "\u041E\u0440\u0433\u0430\u043D \u0432\u044B\u0434\u0430\u0447\u0438",
                        onChange: (sr) => H("issued_by", sr),
                        value: O.issued_by,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "inn",
                        className: "div17",
                        title: "\u0418\u041D\u041D",
                        placeholder: "\u0418\u041D\u041D",
                        onChange: (sr) => H("inn", sr),
                        value: O.inn,
                        error: M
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
                        onChange: (sr) => H("citizenship", sr),
                        value: O.citizenship,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "nationality",
                        className: "div66",
                        title: "\u041D\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C",
                        placeholder: "\u041D\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C",
                        onChange: (sr) => H("nationality", sr),
                        value: O.nationality,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "place_of_birth",
                        className: "div67",
                        title: "\u041C\u0435\u0441\u0442\u043E \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
                        placeholder: "\u041C\u0435\u0441\u0442\u043E \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
                        onChange: (sr) => H("place_of_birth", sr),
                        value: O.place_of_birth,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "country",
                        className: "div57",
                        title: "\u0421\u0442\u0440\u0430\u043D\u0430",
                        placeholder: "\u0421\u0442\u0440\u0430\u043D\u0430",
                        onChange: (sr) => H("country", sr),
                        value: O.country,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "regin_type",
                        className: "div18",
                        title: "\u0422\u0438\u043F \u0440\u0435\u0433\u0438\u043E\u043D\u0430",
                        value: O.regin_type,
                        onChange: (sr) => H("regin_type", sr),
                        options: reginTypes,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "region",
                        className: "div19",
                        title: "\u0420\u0435\u0433\u0438\u043E\u043D",
                        placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0440\u0435\u0433\u0438\u043E\u043D\u0430",
                        onChange: (sr) => H("region", sr),
                        value: O.region,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "population_type",
                        className: "div20",
                        title: "\u0422\u0438\u043F \u043D\u0430\u0441. \u043F\u0443\u043D\u043A\u0442\u0430",
                        value: O.population_type,
                        onChange: (sr) => H("population_type", sr),
                        options: USTypes,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "populated",
                        className: "div21",
                        title: "\u041D\u0430\u0441\u0435\u043B\u0435\u043D\u043D\u044B\u0439 \u043F\u0443\u043D\u043A\u0442",
                        placeholder: "\u0413\u043E\u0440\u043E\u0434/\u0421\u0435\u043B\u043E",
                        onChange: (sr) => H("populated", sr),
                        value: O.populated,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "district_type",
                        className: "div22",
                        title: "\u0422\u0438\u043F \u0440\u0430\u0439\u043E\u043D\u0430",
                        value: O.district_type,
                        onChange: (sr) => H("district_type", sr),
                        options: districtTypes,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "district",
                        className: "div23",
                        title: "\u0420\u0430\u0439\u043E\u043D",
                        placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0440\u0430\u0439\u043E\u043D\u0430",
                        onChange: (sr) => H("district", sr),
                        value: O.district,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "street_type",
                        className: "div24",
                        title: "\u0422\u0438\u043F \u0443\u043B\u0438\u0446\u044B",
                        value: O.street_type,
                        onChange: (sr) => H("street_type", sr),
                        options: streetTypes,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "street",
                        className: "div25",
                        title: "\u0423\u043B\u0438\u0446\u0430",
                        placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0443\u043B\u0438\u0446\u044B",
                        onChange: (sr) => H("street", sr),
                        value: O.street,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "house_number",
                        className: "div26",
                        title: "\u0414\u043E\u043C",
                        placeholder: "\u2116",
                        onChange: (sr) => H("house_number", sr),
                        value: O.house_number,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "corpus",
                        className: "div27",
                        title: "\u041A\u043E\u0440\u043F\u0443\u0441",
                        placeholder: "\u041A\u043E\u0440\u043F\u0443\u0441",
                        onChange: (sr) => H("corpus", sr),
                        value: O.corpus,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "apartment_number",
                        className: "div29",
                        title: "\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430",
                        placeholder: "\u2116",
                        onChange: (sr) => H("apartment_number", sr),
                        value: O.apartment_number,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "client_index",
                        className: "div28",
                        title: "\u0418\u043D\u0434\u0435\u043A\u0441",
                        placeholder: "000000",
                        onChange: (sr) => H("client_index", sr),
                        value: O.client_index,
                        error: M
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
                        onChange: (sr) => H("product", sr),
                        value: O.product,
                        error: M,
                        required: true
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "account_usd",
                        className: "div31",
                        title: "\u0421\u0447\u0435\u0442 USD",
                        placeholder: "\u0421\u0447\u0435\u0442 USD",
                        onChange: (sr) => H("account_usd", sr),
                        value: O.account_usd,
                        error: M,
                        required: true
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "account_eur",
                        className: "div32",
                        title: "\u0421\u0447\u0435\u0442 EUR",
                        placeholder: "\u0421\u0447\u0435\u0442 EUR",
                        onChange: (sr) => H("account_eur", sr),
                        value: O.account_eur,
                        error: M,
                        required: true
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "account_tjs",
                        className: "div33",
                        title: "\u0421\u0447\u0435\u0442 TJS",
                        placeholder: "\u0421\u0447\u0435\u0442 TJS",
                        onChange: (sr) => H("account_tjs", sr),
                        value: O.account_tjs,
                        error: M,
                        required: true
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "contract_number",
                        className: "div34",
                        title: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430",
                        placeholder: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430",
                        onChange: (sr) => H("contract_number", sr),
                        value: O.contract_number,
                        error: M,
                        required: true
                      }),
                      jsxRuntimeExports.jsx(Input, {
                        id: "contract_date",
                        className: "div35",
                        title: "\u0414\u0430\u0442\u0430 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430",
                        type: "date",
                        onChange: (sr) => H("contract_date", sr),
                        value: O.contract_date,
                        error: M,
                        required: true
                      }),
                      i && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                        children: [
                          jsxRuntimeExports.jsx(Input, {
                            id: "CreatedAt",
                            className: "div37",
                            title: "\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F",
                            value: O.CreatedAt,
                            disabled: true
                          }),
                          jsxRuntimeExports.jsx(Input, {
                            id: "UpdatedAt",
                            className: "div51",
                            title: "\u0414\u0430\u0442\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F",
                            value: O.UpdatedAt,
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
                        className: `compliance-score-badge ${Hr > 15 ? "high-risk" : Hr > 5 ? "medium-risk" : "low-risk"}`,
                        children: [
                          "\u0411\u0430\u043B\u043B \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430: ",
                          jsxRuntimeExports.jsx("strong", {
                            children: Hr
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
                        onChange: (sr) => H("client_occupation", sr),
                        value: O.client_occupation,
                        options: xe.client_occupation,
                        searchable: true,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "monthly_income",
                        title: "\u041C\u0435\u0442\u043E\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u044F \u0441\u0447\u0435\u0442\u0430",
                        placeholder: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043C\u0435\u0442\u043E\u0434",
                        onChange: (sr) => H("monthly_income", sr),
                        value: O.monthly_income,
                        options: xe.monthly_income,
                        searchable: true,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "total_outgoing_transactions_amount",
                        title: "\u041E\u0431\u0449\u0430\u044F \u043E\u0436\u0438\u0434\u0430\u0435\u043C\u0430\u044F \u0441\u0443\u043C\u043C\u0430 \u0435\u0436\u0435\u043C\u0435\u0441\u044F\u0447\u043D\u044B\u0445 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0439",
                        placeholder: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u0443\u043C\u043C\u0443",
                        onChange: (sr) => H("total_outgoing_transactions_amount", sr),
                        value: O.total_outgoing_transactions_amount,
                        options: xe.total_outgoing_transactions_amount,
                        searchable: true,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "total_outgoing_transactions_count",
                        title: "\u041E\u0436\u0438\u0434\u0430\u0435\u043C\u043E\u0435 \u043E\u0431\u0449\u0435\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0435\u0436\u0435\u043C\u0435\u0441\u044F\u0447\u043D\u044B\u0445 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0439",
                        placeholder: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E",
                        onChange: (sr) => H("total_outgoing_transactions_count", sr),
                        value: O.total_outgoing_transactions_count,
                        options: xe.total_outgoing_transactions_count,
                        searchable: true,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "total_cash_transactions_amount",
                        title: "\u041E\u0436\u0438\u0434\u0430\u0435\u043C\u0430\u044F \u043E\u0431\u0449\u0430\u044F \u0441\u0443\u043C\u043C\u0430 \u043A\u0430\u0441\u0441\u043E\u0432\u044B\u0445 \u0441\u0434\u0435\u043B\u043E\u043A",
                        placeholder: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u0443\u043C\u043C\u0443",
                        onChange: (sr) => H("total_cash_transactions_amount", sr),
                        value: O.total_cash_transactions_amount,
                        options: xe.total_cash_transactions_amount,
                        searchable: true,
                        error: M
                      }),
                      jsxRuntimeExports.jsx(Select, {
                        id: "total_cash_transactions_count",
                        title: "\u041E\u0436\u0438\u0434\u0430\u0435\u043C\u043E\u0435 \u043E\u0431\u0449\u0435\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043A\u0430\u0441\u0441\u043E\u0432\u044B\u0445 \u0441\u0434\u0435\u043B\u043E\u043A",
                        placeholder: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E",
                        onChange: (sr) => H("total_cash_transactions_count", sr),
                        value: O.total_cash_transactions_count,
                        options: xe.total_cash_transactions_count,
                        searchable: true,
                        error: M
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "compliance-checkbox-group",
                        children: [
                          jsxRuntimeExports.jsx(CheckBox, {
                            id: "is_resident",
                            title: "\u0420\u0435\u0437\u0438\u0434\u0435\u043D\u0442",
                            value: O.is_resident,
                            onChange: (sr) => H("is_resident", sr),
                            error: M
                          }),
                          jsxRuntimeExports.jsx(CheckBox, {
                            id: "fatca",
                            title: "\u041F\u0440\u0438\u0437\u043D\u0430\u043A FATCA",
                            value: O.fatca,
                            onChange: (sr) => H("fatca", sr),
                            error: M
                          }),
                          jsxRuntimeExports.jsx(CheckBox, {
                            id: "apl_pzl",
                            title: "\u041F\u0440\u0438\u0437\u043D\u0430\u043A \u0410\u041F\u041B/\u041F\u0417\u041B",
                            value: O.apl_pzl,
                            onChange: (sr) => H("apl_pzl", sr),
                            error: M
                          })
                        ]
                      })
                    ]
                  })
                ]
              }),
              O.inn && jsxRuntimeExports.jsxs("div", {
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
                        onClick: (sr) => {
                          sr.preventDefault(), vr(true);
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
                    children: _r ? jsxRuntimeExports.jsx("div", {
                      style: {
                        textAlign: "center",
                        padding: "20px"
                      },
                      children: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432..."
                    }) : kt.length > 0 ? jsxRuntimeExports.jsx(ClientDocumentsTable, {
                      documents: kt,
                      onPreview: (sr) => or(sr)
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
                className: "gift-card-actions",
                children: [
                  Mr ? jsxRuntimeExports.jsxs("button", {
                    onClick: Yr,
                    disabled: d,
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
                        onClick: () => wa(false, false),
                        disabled: p || h || v,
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
                        onClick: Ca,
                        disabled: p || h || v,
                        children: [
                          jsxRuntimeExports.jsx(Download, {
                            size: 18
                          }),
                          jsxRuntimeExports.jsx("span", {
                            children: h ? "\u0421\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435..." : "\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u043E\u0444\u0435\u0440\u0442\u0443"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("button", {
                        onClick: Va,
                        disabled: p || h || v,
                        children: [
                          jsxRuntimeExports.jsx(FileCheck2, {
                            size: 18
                          }),
                          jsxRuntimeExports.jsx("span", {
                            children: p ? "\u0421\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435..." : "\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0430\u043D\u043A\u0435\u0442\u0443"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("button", {
                        onClick: oa,
                        disabled: p || h || v,
                        children: [
                          jsxRuntimeExports.jsx(FileCheck2, {
                            size: 18
                          }),
                          jsxRuntimeExports.jsx("span", {
                            children: v ? "\u0421\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435..." : "\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0430\u043D\u043A\u0435\u0442\u0443 \u043A\u043E\u043C\u043F\u043B\u0430\u0439\u043D\u0441"
                          })
                        ]
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("button", {
                    onClick: mn,
                    disabled: b,
                    children: [
                      jsxRuntimeExports.jsx(Search$1, {
                        size: 18
                      }),
                      jsxRuntimeExports.jsx("span", {
                        children: b ? "\u041F\u043E\u0438\u0441\u043A..." : "\u041D\u0430\u0439\u0442\u0438 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0432 \u0410\u0411\u0421"
                      })
                    ]
                  })
                ]
              })
            ]
          }),
          Ie && jsxRuntimeExports.jsx("div", {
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
                  value: $e,
                  onChange: (sr) => ct(sr.target.value.replace(/\D/g, "")),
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
                        ke(null), ct("");
                      },
                      disabled: jt,
                      style: {
                        padding: "10px 20px",
                        cursor: "pointer"
                      },
                      children: "\u041E\u0442\u043C\u0435\u043D\u0430"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      onClick: rn,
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
            isOpen: Ir,
            onClose: () => vr(false),
            inn: O.inn,
            clientIndex: O.client_code,
            onUploadSuccess: async () => {
              vr(false);
              try {
                $t(true);
                const sr = await getClientDocumentsByINN(O.inn, O.client_code);
                pr(sr);
              } catch (sr) {
                console.error("Failed to load documents for INN", sr);
              } finally {
                $t(false);
              }
            }
          }),
          jsxRuntimeExports.jsx(DocumentPreviewModal, {
            isOpen: !!zt,
            onClose: () => or(null),
            document: zt,
            clientIndex: O.client_code
          })
        ]
      })
    });
  };
}

// Recovered from the test release. Shared dependencies are bound once.
export default function bindTransactionsQR({
  loadWorkbook,
  AlertMessage,
  Button$2,
  CreditDetailsModal,
  DEFAULT_QR_BACKEND_URL,
  Drawer,
  FcCancel,
  FcHighPriority,
  FcOk,
  FcProcess,
  GraphModal,
  Input,
  QRStatistics,
  RefIcon$o,
  RefIcon$s,
  RepayModal,
  Select,
  SortIcon,
  Space$1,
  Spinner,
  TYPE_SEARCH_CLIENT,
  Table,
  US_ON_US_ACCOUNT_PREFIXES,
  buildUsOnUsStatementUrl,
  currentDateTimeRange,
  fetchLoanDetails,
  getUserCredits,
  jsxRuntimeExports,
  normalizeBaseUrl,
  normalizeClientData,
  normalizeUsOnUsTransactions,
  reactExports,
  repayLoanSoap,
  usOnUsDateTimestamp,
  usOnUsExcelRows,
  useFormStore,
  useTableSort,
}) {
  return function TransactionsQR() {
    var _a;
    const { data: i, setData: u } = useFormStore(), [d, f] = reactExports.useState(null), [p, m] = reactExports.useState([]), [h, g] = reactExports.useState([]), [v, A] = reactExports.useState([]), [b, E] = reactExports.useState(false), j = 50, [w, S] = reactExports.useState(false), [C, _] = reactExports.useState(false), [R, M] = reactExports.useState(true), [T, D] = reactExports.useState(false), [O, q] = reactExports.useState(false), [Y, te] = reactExports.useState(() => currentDateTimeRange().start), [ne, le] = reactExports.useState(() => currentDateTimeRange().end), [ce, fe] = reactExports.useState(null), ue = reactExports.useRef(0), [ge, me] = reactExports.useState(""), [se, oe] = reactExports.useState(((_a = TYPE_SEARCH_CLIENT == null ? void 0 : TYPE_SEARCH_CLIENT[0]) == null ? void 0 : _a.value) || ""), [pe, xe] = reactExports.useState([]), [ie, be] = reactExports.useState(false), { items: Ae, requestSort: ye, sortConfig: _e } = useTableSort(pe), [we, ve] = reactExports.useState(false), [Se, Re] = reactExports.useState(false), [$e, Pe] = reactExports.useState(false), [Te, Ie] = reactExports.useState(null), [jt, ut] = reactExports.useState([]), [it, Je] = reactExports.useState(""), [$t, kt] = reactExports.useState(null), [sr, Cr] = reactExports.useState(false), [Ht, wr] = reactExports.useState(false), [cr, _r] = reactExports.useState(false), [lr, dr] = reactExports.useState({}), [mn, Rr] = reactExports.useState(null), Nr = "desc", [Wr, Pr] = reactExports.useState([]), [Ir, zr] = reactExports.useState(false), [or, Ar] = reactExports.useState(false), [ar, br] = reactExports.useState(false), [rn, pn] = reactExports.useState(""), Yn = normalizeBaseUrl("http://10.64.20.101:8080/", DEFAULT_QR_BACKEND_URL), Jn = normalizeBaseUrl("http://10.65.10.19:7575"), vn = localStorage.getItem("access_token"), na = reactExports.useCallback(async () => {
      try {
        const vr = await fetch(`${Yn}/limit`);
        if (!vr.ok) throw new Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043B\u0438\u043C\u0438\u0442\u0430");
        const er = await vr.json();
        f((er == null ? void 0 : er.limit) ?? 0);
      } catch (vr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043B\u0438\u043C\u0438\u0442\u0430:", vr), f(null);
      }
    }, [
      Yn
    ]), ea = (vr, er = "success") => {
      Rr({
        message: vr,
        type: er
      }), setTimeout(() => Rr(null), 3500);
    }, Jr = (vr) => {
      if (!vr) return "";
      try {
        const er = new Date(vr);
        return isNaN(er) ? "" : er.toISOString().replace(/\.\d{3}Z$/, "Z");
      } catch (er) {
        return console.error("Error formatting date:", er, vr), "";
      }
    }, xn = (vr) => {
      if (!vr) return "";
      try {
        const er = new Date(vr);
        if (isNaN(er)) return vr;
        const Er = (Ba) => String(Ba).padStart(2, "0"), Gr = er.getFullYear(), dn = Er(er.getMonth() + 1), kn = Er(er.getDate()), In = Er(er.getHours()), Ma = Er(er.getMinutes()), es = Er(er.getSeconds());
        return `${Gr}-${dn}-${kn} ${In}:${Ma}:${es}`;
      } catch {
        return vr;
      }
    }, ya = reactExports.useCallback((vr) => C ? `${vr.id || 0}-${vr.trnId || 0}` : T ? `${vr.id || 0}-${vr.trn_acc_code || 0}` : `${vr.id || 0}-${vr.tx_id || vr.partner_trn_id || ""}`, [
      C,
      T
    ]), Br = reactExports.useCallback(async (vr = "themOnUs", er = 1) => {
      const Er = ++ue.current;
      try {
        E(true);
        const Gr = vr === "usOnUs" ? Y : (i == null ? void 0 : i.start_date) || currentDateTimeRange().start, dn = vr === "usOnUs" ? ne : (i == null ? void 0 : i.end_date) || currentDateTimeRange().end;
        if (vr === "usOnUs") {
          const Ba = await Promise.all(US_ON_US_ACCOUNT_PREFIXES.map(async (Za) => {
            const js = await fetch(buildUsOnUsStatementUrl(Gr, dn, Za), {
              headers: vn ? {
                Authorization: `Bearer ${vn}`
              } : {}
            });
            if (!js.ok) throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u044B\u043F\u0438\u0441\u043A\u0438 ${Za}: HTTP ${js.status}`);
            return js.json();
          }));
          if (Er !== ue.current) return;
          const Oa = normalizeUsOnUsTransactions(Ba);
          A(Oa), fe(null), ea(`\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E ${Oa.length} \u0437\u0430\u043F\u0438\u0441\u0435\u0439 (Us on Us)`, "success");
          return;
        }
        const In = `${Yn}/${vr === "usOnThem" ? "transactions" : "incoming_tx"}?start_date=${Gr}&end_date=${dn}&page=${er}&limit=${j}`, Ma = await fetch(In);
        if (!Ma.ok) throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 HTTP ${Ma.status}`);
        let es = await Ma.json();
        if (Er !== ue.current) return;
        Array.isArray(es) && (A(er === 1 ? es : (Ba) => [
          ...Ba,
          ...es
        ]), ea(`\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E ${es.length} \u0437\u0430\u043F\u0438\u0441\u0435\u0439`, "success"));
      } catch (Gr) {
        if (Er !== ue.current) return;
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445:", Gr), ea("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0435\u0440\u0432\u0435\u0440.", "error"), er === 1 && A([]);
      } finally {
        Er === ue.current && E(false);
      }
    }, [
      Yn,
      i.end_date,
      i.start_date,
      vn,
      ne,
      Y
    ]), Tn = reactExports.useCallback(async () => {
      try {
        const vr = await fetch("http://10.64.20.101:8080/banks", {
          method: "GET"
        });
        if (!vr.ok) throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 HTTP ${vr.status}`);
        const er = await vr.json();
        m(Array.isArray(er) ? er : []);
      } catch (vr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0431\u0430\u043D\u043A\u043E\u0432:", vr), m([]);
      }
    }, []), yr = reactExports.useCallback(async () => {
      try {
        const vr = await fetch("http://10.65.10.19:7575/merchants", {
          method: "GET"
        });
        if (!vr.ok) throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 HTTP ${vr.status}`);
        const er = await vr.json();
        g(Array.isArray(er) ? er : []);
      } catch (vr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043C\u0435\u0440\u0447\u0430\u043D\u0442\u043E\u0432:", vr), g([]);
      }
    }, []), Bt = reactExports.useMemo(() => Array.isArray(v) ? v.filter((vr) => Object.entries(lr).every(([er, Er]) => {
      if (!Er) return true;
      const Gr = vr[er];
      return Gr == null ? false : typeof Gr == "number" ? String(Gr).includes(Er) : typeof Gr == "string" ? Gr.toLowerCase().includes(String(Er).toLowerCase()) : false;
    })) : [], [
      v,
      lr
    ]), gr = reactExports.useMemo(() => {
      const vr = [
        ...Bt
      ];
      return vr.sort((er, Er) => {
        const Gr = T ? usOnUsDateTimestamp(er.doper) : new Date(er.created_at || er.creation_datetime || 0).getTime(), dn = T ? usOnUsDateTimestamp(Er.doper) : new Date(Er.created_at || Er.creation_datetime || 0).getTime();
        if (Gr !== dn) return dn - Gr;
        const kn = Number(er.id ?? er.tx_id ?? er.trnId ?? 0);
        return Number(Er.id ?? Er.tx_id ?? Er.trnId ?? 0) - kn;
      }), vr;
    }, [
      Bt,
      T,
      Nr
    ]), Hr = reactExports.useMemo(() => Wr.reduce((vr, er) => {
      const Er = gr.find((dn) => ya(dn) === er), Gr = (Er == null ? void 0 : Er.status) === "success";
      return vr + (Er && Gr ? Number(Er.amount || 0) : 0);
    }, 0), [
      Wr,
      gr,
      ya
    ]), Mr = reactExports.useMemo(() => gr.reduce((vr, er) => vr + Number(er.amount || 0), 0), [
      gr
    ]);
    reactExports.useEffect(() => {
      Tn(), yr(), na();
    }, [
      Tn,
      yr,
      na
    ]), reactExports.useEffect(() => {
      if (!(i == null ? void 0 : i.start_date) || !(i == null ? void 0 : i.end_date)) {
        const vr = /* @__PURE__ */ new Date(), er = vr.getFullYear(), Er = String(vr.getMonth() + 1).padStart(2, "0"), Gr = String(vr.getDate()).padStart(2, "0"), dn = `${er}-${Er}-${Gr}T00:00`, kn = `${er}-${Er}-${Gr}T23:59`;
        (i == null ? void 0 : i.start_date) || u("start_date", dn), (i == null ? void 0 : i.end_date) || u("end_date", kn);
      }
    }, []), reactExports.useEffect(() => {
      !T && (!(i == null ? void 0 : i.start_date) || !(i == null ? void 0 : i.end_date)) || (C ? Br("usOnThem", 1) : R ? Br("themOnUs", 1) : T && Br("usOnUs", 1));
    }, [
      i == null ? void 0 : i.end_date,
      i == null ? void 0 : i.start_date,
      Br,
      R,
      C,
      T
    ]);
    const Zr = async () => {
      if (!ge) {
        ea("\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0432\u0432\u0435\u0434\u0438\u0442\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0434\u043B\u044F \u043F\u043E\u0438\u0441\u043A\u0430", "error");
        return;
      }
      try {
        be(true);
        const vr = localStorage.getItem("access_token"), er = `http://10.65.10.19:5000/${se}${ge}`, Er = await fetch(er, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${vr}`
          }
        });
        if (!Er.ok) {
          if (Er.status === 404) ea("\u041A\u043B\u0438\u0435\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D", "error");
          else throw new Error(`HTTP error! status: ${Er.status}`);
          xe([]);
          return;
        }
        const Gr = await Er.json();
        let dn = null;
        if (se === TYPE_SEARCH_CLIENT[0].value) dn = Array.isArray(Gr) ? Gr[0] : Gr;
        else {
          const Ma = Array.isArray(Gr) ? Gr[0] : Gr;
          dn = normalizeClientData(Ma, se);
        }
        const kn = dn == null ? void 0 : dn.client_code;
        if (!kn) {
          ea("\u041A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D", "error"), xe([]);
          return;
        }
        const In = await getUserCredits(kn);
        xe(In || []), ea(`\u041D\u0430\u0439\u0434\u0435\u043D\u043E \u043A\u0440\u0435\u0434\u0438\u0442\u043E\u0432: ${(In == null ? void 0 : In.length) || 0}`, "success");
      } catch (vr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u0438\u0441\u043A\u0435 \u043A\u0440\u0435\u0434\u0438\u0442\u043E\u0432:", vr), ea("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u0438\u0441\u043A\u0435 \u043A\u0440\u0435\u0434\u0438\u0442\u043E\u0432", "error"), xe([]);
      } finally {
        be(false);
      }
    }, rr = (vr) => {
      kt(vr), ve(true);
    }, Ze = async (vr) => {
      try {
        Cr(true), await repayLoanSoap(vr), ea("\u0417\u0430\u043F\u0440\u043E\u0441 \u043D\u0430 \u043F\u043E\u0433\u0430\u0448\u0435\u043D\u0438\u0435 \u043A\u0440\u0435\u0434\u0438\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D", "success"), ve(false), ge && Zr();
      } catch (er) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u0433\u0430\u0448\u0435\u043D\u0438\u0438 \u043A\u0440\u0435\u0434\u0438\u0442\u0430:", er), ea("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u0433\u0430\u0448\u0435\u043D\u0438\u0438 \u043A\u0440\u0435\u0434\u0438\u0442\u0430", "error");
      } finally {
        Cr(false);
      }
    }, Ft = async (vr) => {
      Re(true), wr(true);
      try {
        const er = await fetchLoanDetails(vr);
        er ? Ie(er) : ea("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0434\u0435\u0442\u0430\u043B\u0438 \u043A\u0440\u0435\u0434\u0438\u0442\u0430", "error");
      } catch (er) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u043A\u0440\u0435\u0434\u0438\u0442\u0430:", er), ea("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u043A\u0440\u0435\u0434\u0438\u0442\u0430", "error");
      } finally {
        wr(false);
      }
    }, tr = async (vr) => {
      Je(vr), Pe(true), _r(true);
      try {
        const er = localStorage.getItem("access_token"), Er = await fetch(`http://10.65.10.19:5000/credits/graphs?referenceId=${vr}`, {
          headers: {
            Authorization: `Bearer ${er}`
          }
        });
        if (!Er.ok) throw new Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0433\u0440\u0430\u0444\u0438\u043A\u0430");
        const Gr = await Er.json();
        ut(Gr);
      } catch (er) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0433\u0440\u0430\u0444\u0438\u043A\u0430:", er), ea("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0433\u0440\u0430\u0444\u0438\u043A\u0430", "error");
      } finally {
        _r(false);
      }
    };
    reactExports.useEffect(() => {
      if (Ir) {
        const vr = gr.map((er) => ya(er));
        Pr(vr);
      } else Pr([]);
    }, [
      Ir,
      gr,
      ya
    ]);
    const [mr, jr] = reactExports.useState(false), [bn, nn] = reactExports.useState(0), Cn = async () => {
      const workbook = await loadWorkbook();
      if (!workbook) return;
      const {utils$1, writeFileSync} = workbook;
      try {
        const vr = gr.filter((Oa) => Wr.includes(ya(Oa)));
        if (vr.length === 0) {
          ea("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u0437\u0430\u043F\u0438\u0441\u044C \u0434\u043B\u044F \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0438", "error");
          return;
        }
        if (T) {
          const Oa = utils$1.json_to_sheet(usOnUsExcelRows(vr)), Za = utils$1.book_new();
          utils$1.book_append_sheet(Za, Oa, "Us on Us"), writeFileSync(Za, `Us-on-Us_${Y.slice(0, 10)}_to_${ne.slice(0, 10)}.xlsx`), ea(`\u0424\u0430\u0439\u043B \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0432\u044B\u0433\u0440\u0443\u0436\u0435\u043D (${vr.length} \u0437\u0430\u043F\u0438\u0441\u0435\u0439)`, "success"), Pr([]), zr(false);
          return;
        }
        jr(true), nn(vr.length);
        const er = C ? "/automation/qr/us-on-them" : "/automation/qr/them-on-us", Er = vr.map((Oa) => {
          const Za = {
            ...Oa
          };
          return C && Oa.created_at ? Za.created_at = Jr(Oa.created_at) : R && Oa.creation_datetime && (Za.creation_datetime = Jr(Oa.creation_datetime)), Za;
        }), Gr = await fetch(`${Jn}${er}`, {
          method: "POST",
          headers: {
            Authorization: vn ? `Bearer ${vn}` : "",
            "Content-Type": "application/json"
          },
          body: JSON.stringify(Er)
        });
        if (!Gr.ok) {
          const Oa = await Gr.text();
          throw console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430:", Oa), new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0438: ${Gr.status} - ${Oa}`);
        }
        const dn = await Gr.blob(), kn = window.URL.createObjectURL(dn), In = document.createElement("a"), Ma = Wr.length === gr.length && gr.length > 0, es = C ? "Us-on-Them" : "Them-on-Us", Ba = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10).replace(/-/g, "");
        In.download = Ma && (i == null ? void 0 : i.start_date) && (i == null ? void 0 : i.end_date) ? `${es}_${i.start_date}_to_${i.end_date}.xlsx` : `${es}_Report_${Ba}.xlsx`, In.href = kn, document.body.appendChild(In), In.click(), In.remove(), window.URL.revokeObjectURL(kn), ea(`\u0424\u0430\u0439\u043B \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0432\u044B\u0433\u0440\u0443\u0436\u0435\u043D (${vr.length} \u0437\u0430\u043F\u0438\u0441\u0435\u0439)`, "success"), Pr([]), zr(false);
      } catch (vr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0438 QR:", vr), ea(`\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0438 QR: ${vr.message}`, "error");
      } finally {
        jr(false), nn(0);
      }
    }, Ln = (vr, er) => {
      er ? Pr((Er) => [
        ...Er,
        vr
      ]) : (Pr((Er) => Er.filter((Gr) => Gr !== vr)), zr(false));
    }, ir = () => {
      if (Ir) Pr([]);
      else {
        const vr = gr.map((er) => ya(er));
        Pr(vr);
      }
      zr(!Ir);
    };
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsxs("div", {
          className: "transactions-qr-container content-page",
          style: {
            flexDirection: "column",
            gap: "20px",
            height: "auto",
            width: "100%",
            maxWidth: "100%",
            padding: "10px"
          },
          children: [
            jsxRuntimeExports.jsx("main", {
              children: or && !T && jsxRuntimeExports.jsx(QRStatistics, {
                startDate: i == null ? void 0 : i.start_date,
                endDate: i == null ? void 0 : i.end_date
              })
            }),
            jsxRuntimeExports.jsxs("main", {
              className: "transactions-main-content",
              children: [
                jsxRuntimeExports.jsxs("div", {
                  className: "header-with-balance",
                  children: [
                    jsxRuntimeExports.jsx("button", {
                      className: `button ${w ? "active" : ""}`,
                      onClick: () => S(!w),
                      children: "\u0424\u0438\u043B\u044C\u0442\u0440\u044B"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: `button ${C ? "active" : ""}`,
                      onClick: () => {
                        _(true), M(false), D(false), q(false), Pr([]), zr(false), A([]), dr({}), fe(null);
                      },
                      children: "\u041D\u0430\u0448 \u043A\u043B\u0438\u0435\u043D\u0442 \u2014 \u0447\u0443\u0436\u043E\u0439 QR"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: `button ${T ? "active" : ""}`,
                      onClick: () => {
                        D(true), M(false), _(false), q(false), Pr([]), zr(false), A([]), dr({}), fe(null);
                      },
                      children: "\u041D\u0430\u0448 \u043A\u043B\u0438\u0435\u043D\u0442 \u2014 \u041D\u0430\u0448 QR (Us on Us)"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: `button ${R ? "active" : ""}`,
                      onClick: () => {
                        M(true), _(false), D(false), q(false), Pr([]), zr(false), dr({}), fe(null);
                      },
                      children: "\u041D\u0430\u0448 QR \u2014 \u0447\u0443\u0436\u043E\u0439 \u043A\u043B\u0438\u0435\u043D\u0442"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: `button ${O ? "active" : ""}`,
                      onClick: () => {
                        q(true), _(false), M(false), D(false), Pr([]), zr(false), dr({}), fe(null);
                      },
                      children: "\u041A\u0440\u0435\u0434\u0438\u0442\u044B"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: `button ${ar ? "active" : ""}`,
                      onClick: () => br(!ar),
                      children: "\u041F\u043E\u0438\u0441\u043A \u043C\u0435\u0440\u0447\u0430\u043D\u0442\u043E\u0432"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: "button button-success",
                      onClick: Cn,
                      disabled: Wr.length === 0 || mr,
                      children: mr ? `\u0412\u044B\u0433\u0440\u0443\u0437\u043A\u0430... (${bn})` : "\u0412\u044B\u0433\u0440\u0443\u0437\u043A\u0430 QR"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: `button ${Ir ? "active" : ""}`,
                      onClick: ir,
                      children: Ir ? "\u0421\u043D\u044F\u0442\u044C \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0435" : "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435"
                    }),
                    !T && jsxRuntimeExports.jsx("button", {
                      className: "button",
                      onClick: () => Ar(!or),
                      children: or ? "\u0421\u043A\u0440\u044B\u0442\u044C \u0433\u0440\u0430\u0444\u0438\u043A" : "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0433\u0440\u0430\u0444\u0438\u043A"
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "activebank-balance",
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          style: {
                            display: "flex",
                            justifyContent: "space-between",
                            width: "100%",
                            gap: "10px"
                          },
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              className: "label",
                              children: "\u0411\u0430\u043B\u0430\u043D\u0441 \u0410\u043A\u0442\u0438\u0432\u0431\u0430\u043D\u043A:"
                            }),
                            jsxRuntimeExports.jsx("span", {
                              className: "value",
                              children: d !== null ? `${d.toLocaleString("ru-RU")} \u0441.` : "\u2014"
                            })
                          ]
                        }),
                        Wr.length > 0 && jsxRuntimeExports.jsxs("div", {
                          style: {
                            display: "flex",
                            justifyContent: "space-between",
                            width: "100%",
                            color: "var(--primary-color)",
                            marginTop: "4px"
                          },
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              className: "label",
                              children: "\u0412\u044B\u0431\u0440\u0430\u043D\u043E:"
                            }),
                            jsxRuntimeExports.jsxs("span", {
                              className: "value",
                              children: [
                                Hr.toLocaleString("ru-RU"),
                                " \u0441."
                              ]
                            })
                          ]
                        })
                      ]
                    })
                  ]
                }),
                w && jsxRuntimeExports.jsxs("div", {
                  className: "filters animate-slideIn",
                  children: [
                    C && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                      children: [
                        jsxRuntimeExports.jsx("input", {
                          placeholder: "\u0424\u0418\u041E",
                          onChange: (vr) => dr((er) => ({
                            ...er,
                            sender_name: vr.target.value
                          }))
                        }),
                        jsxRuntimeExports.jsx("input", {
                          placeholder: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D",
                          onChange: (vr) => dr((er) => ({
                            ...er,
                            sender_phone: vr.target.value
                          }))
                        })
                      ]
                    }),
                    T && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                      children: [
                        jsxRuntimeExports.jsx("input", {
                          placeholder: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u0435\u043B\u044C",
                          value: lr.txt_pay || "",
                          onChange: (vr) => dr((er) => ({
                            ...er,
                            txt_pay: vr.target.value
                          }))
                        }),
                        jsxRuntimeExports.jsx("input", {
                          placeholder: "\u041F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044C",
                          value: lr.txt_ben || "",
                          onChange: (vr) => dr((er) => ({
                            ...er,
                            txt_ben: vr.target.value
                          }))
                        })
                      ]
                    }),
                    R && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                      children: [
                        jsxRuntimeExports.jsx("input", {
                          placeholder: "\u041A\u043E\u0434 \u043C\u0435\u0440\u0447\u0430\u043D\u0442\u0430",
                          onChange: (vr) => dr((er) => ({
                            ...er,
                            merchant_code: vr.target.value
                          }))
                        }),
                        jsxRuntimeExports.jsx("input", {
                          placeholder: "\u041A\u043E\u0434 \u0442\u0435\u0440\u043C\u0438\u043D\u0430\u043B\u0430",
                          onChange: (vr) => dr((er) => ({
                            ...er,
                            terminal_code: vr.target.value
                          }))
                        })
                      ]
                    }),
                    O && jsxRuntimeExports.jsxs("div", {
                      style: {
                        display: "flex",
                        gap: "10px",
                        width: "100%",
                        alignItems: "center"
                      },
                      children: [
                        jsxRuntimeExports.jsx("div", {
                          style: {
                            width: "250px"
                          },
                          children: jsxRuntimeExports.jsx(Select, {
                            value: se,
                            onChange: (vr) => oe(vr),
                            options: (TYPE_SEARCH_CLIENT || []).filter((vr) => vr.apiType === "ABS").map((vr) => ({
                              value: vr.value,
                              label: vr.label
                            }))
                          })
                        }),
                        jsxRuntimeExports.jsx("input", {
                          placeholder: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0434\u043B\u044F \u043F\u043E\u0438\u0441\u043A\u0430",
                          value: ge,
                          onChange: (vr) => me(vr.target.value),
                          style: {
                            flex: 1
                          },
                          onKeyPress: (vr) => vr.key === "Enter" && Zr()
                        }),
                        jsxRuntimeExports.jsx("button", {
                          className: "button",
                          onClick: Zr,
                          disabled: ie,
                          style: {
                            height: "45px",
                            padding: "0 20px"
                          },
                          children: ie ? "\u041F\u043E\u0438\u0441\u043A..." : "\u041D\u0430\u0439\u0442\u0438"
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsx(Select, {
                      onChange: (vr) => dr((er) => ({
                        ...er,
                        status: vr
                      })),
                      value: lr.status,
                      options: [
                        {
                          value: "",
                          label: "\u0421\u0442\u0430\u0442\u0443\u0441"
                        },
                        {
                          value: "success",
                          label: "\u0423\u0441\u043F\u0435\u0448\u043D\u043E"
                        },
                        {
                          value: "cancel",
                          label: "\u041D\u0435\u0443\u0434\u0430\u0447\u0430"
                        },
                        {
                          value: "process",
                          label: "\u041E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0430"
                        }
                      ]
                    }),
                    jsxRuntimeExports.jsx("input", {
                      placeholder: "\u0421\u0443\u043C\u043C\u0430",
                      onChange: (vr) => dr((er) => ({
                        ...er,
                        amount: vr.target.value
                      }))
                    })
                  ]
                }),
                ar && jsxRuntimeExports.jsxs("div", {
                  className: "filters animate-slideIn",
                  style: {
                    flexDirection: "column",
                    alignItems: "flex-start"
                  },
                  children: [
                    jsxRuntimeExports.jsx("h3", {
                      style: {
                        marginBottom: "10px"
                      },
                      children: "\u041F\u043E\u0438\u0441\u043A \u043C\u0435\u0440\u0447\u0430\u043D\u0442 \u043A\u043E\u0434\u043E\u0432"
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      style: {
                        display: "flex",
                        gap: "10px",
                        width: "100%"
                      },
                      children: [
                        jsxRuntimeExports.jsx("input", {
                          placeholder: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u043E\u0434 \u0438\u043B\u0438 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043C\u0435\u0440\u0447\u0430\u043D\u0442\u0430...",
                          value: rn,
                          onChange: (vr) => pn(vr.target.value),
                          style: {
                            flex: 1
                          }
                        }),
                        jsxRuntimeExports.jsx("button", {
                          className: "button",
                          onClick: () => pn(""),
                          children: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C"
                        })
                      ]
                    }),
                    rn && jsxRuntimeExports.jsx("div", {
                      style: {
                        marginTop: "10px",
                        width: "100%",
                        maxHeight: "200px",
                        overflowY: "auto",
                        background: "white",
                        borderRadius: "8px",
                        border: "1px solid #ddd"
                      },
                      children: jsxRuntimeExports.jsxs("table", {
                        className: "limits-table",
                        style: {
                          margin: 0
                        },
                        children: [
                          jsxRuntimeExports.jsx("thead", {
                            children: jsxRuntimeExports.jsxs("tr", {
                              children: [
                                jsxRuntimeExports.jsx("th", {
                                  children: "\u041A\u043E\u0434"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435"
                                })
                              ]
                            })
                          }),
                          jsxRuntimeExports.jsx("tbody", {
                            children: h.filter((vr) => String(vr.code).includes(rn) || vr.title.toLowerCase().includes(rn.toLowerCase())).map((vr) => jsxRuntimeExports.jsxs("tr", {
                              children: [
                                jsxRuntimeExports.jsx("td", {
                                  children: vr.code
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: vr.title
                                })
                              ]
                            }, vr.ID))
                          })
                        ]
                      })
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "my-applications-sub-header",
                  children: [
                    jsxRuntimeExports.jsxs("div", {
                      children: [
                        "\u043E\u0442",
                        " ",
                        jsxRuntimeExports.jsx(Input, {
                          type: "datetime-local",
                          onChange: (vr) => T ? te(vr) : u("start_date", vr),
                          value: T ? Y : i == null ? void 0 : i.start_date,
                          style: {
                            width: "200px"
                          },
                          id: "start_date"
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      children: [
                        "\u0434\u043E",
                        " ",
                        jsxRuntimeExports.jsx(Input, {
                          type: "datetime-local",
                          onChange: (vr) => T ? le(vr) : u("end_date", vr),
                          value: T ? ne : i == null ? void 0 : i.end_date,
                          style: {
                            width: "200px"
                          },
                          id: "end_date"
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "total-sum-badge",
                      children: [
                        jsxRuntimeExports.jsx("span", {
                          className: "total-sum-label",
                          children: "\u0421\u0443\u043C\u043C\u0430 \u0432\u0441\u0435\u0445 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0439:"
                        }),
                        jsxRuntimeExports.jsxs("span", {
                          className: "total-sum-value",
                          children: [
                            Mr.toLocaleString("ru-RU"),
                            " \u0441."
                          ]
                        })
                      ]
                    })
                  ]
                }),
                jsxRuntimeExports.jsx("div", {
                  className: "my-applications-content",
                  style: {
                    position: "relative"
                  },
                  children: b || ie ? jsxRuntimeExports.jsxs("div", {
                    style: {
                      textAlign: "center",
                      padding: "2rem"
                    },
                    children: [
                      jsxRuntimeExports.jsx(Spinner, {
                        center: true,
                        label: "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044E"
                      }),
                      "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430..."
                    ]
                  }) : O ? Ae.length === 0 ? jsxRuntimeExports.jsx("div", {
                    style: {
                      textAlign: "center",
                      padding: "2rem",
                      color: "gray"
                    },
                    children: "\u041A\u0440\u0435\u0434\u0438\u0442\u044B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B. \u0412\u043E\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435\u0441\u044C \u043F\u043E\u0438\u0441\u043A\u043E\u043C \u0432 \u0444\u0438\u043B\u044C\u0442\u0440\u0430\u0445."
                  }) : jsxRuntimeExports.jsx("div", {
                    className: "limits-table__wrapper",
                    style: {
                      overflowX: "auto"
                    },
                    children: jsxRuntimeExports.jsxs("table", {
                      className: "limits-table",
                      children: [
                        jsxRuntimeExports.jsx("thead", {
                          className: "limits-table__head",
                          children: jsxRuntimeExports.jsxs("tr", {
                            children: [
                              jsxRuntimeExports.jsxs("th", {
                                onClick: () => ye("contractNumber"),
                                className: "sortable-header",
                                children: [
                                  "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430",
                                  " ",
                                  jsxRuntimeExports.jsx(SortIcon, {
                                    sortConfig: _e,
                                    sortKey: "contractNumber"
                                  })
                                ]
                              }),
                              jsxRuntimeExports.jsxs("th", {
                                onClick: () => ye("referenceId"),
                                className: "sortable-header",
                                children: [
                                  "\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0441\u0441\u044B\u043B\u043A\u0438",
                                  " ",
                                  jsxRuntimeExports.jsx(SortIcon, {
                                    sortConfig: _e,
                                    sortKey: "referenceId"
                                  })
                                ]
                              }),
                              jsxRuntimeExports.jsxs("th", {
                                onClick: () => ye("statusName"),
                                className: "sortable-header",
                                children: [
                                  "\u0421\u0442\u0430\u0442\u0443\u0441",
                                  " ",
                                  jsxRuntimeExports.jsx(SortIcon, {
                                    sortConfig: _e,
                                    sortKey: "statusName"
                                  })
                                ]
                              }),
                              jsxRuntimeExports.jsxs("th", {
                                onClick: () => ye("amount"),
                                className: "sortable-header",
                                children: [
                                  "\u0421\u0443\u043C\u043C\u0430",
                                  " ",
                                  jsxRuntimeExports.jsx(SortIcon, {
                                    sortConfig: _e,
                                    sortKey: "amount"
                                  })
                                ]
                              }),
                              jsxRuntimeExports.jsxs("th", {
                                onClick: () => ye("documentDate"),
                                className: "sortable-header",
                                children: [
                                  "\u0414\u0430\u0442\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430",
                                  " ",
                                  jsxRuntimeExports.jsx(SortIcon, {
                                    sortConfig: _e,
                                    sortKey: "documentDate"
                                  })
                                ]
                              }),
                              jsxRuntimeExports.jsxs("th", {
                                onClick: () => ye("clientCode"),
                                className: "sortable-header",
                                children: [
                                  "\u041A\u043B\u0438\u0435\u043D\u0442\u041A\u043E\u0434",
                                  " ",
                                  jsxRuntimeExports.jsx(SortIcon, {
                                    sortConfig: _e,
                                    sortKey: "clientCode"
                                  })
                                ]
                              }),
                              jsxRuntimeExports.jsxs("th", {
                                onClick: () => ye("productCode"),
                                className: "sortable-header",
                                children: [
                                  "\u041A\u043E\u0434 \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u0430",
                                  " ",
                                  jsxRuntimeExports.jsx(SortIcon, {
                                    sortConfig: _e,
                                    sortKey: "productCode"
                                  })
                                ]
                              }),
                              jsxRuntimeExports.jsxs("th", {
                                onClick: () => ye("productName"),
                                className: "sortable-header",
                                children: [
                                  "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u0430",
                                  " ",
                                  jsxRuntimeExports.jsx(SortIcon, {
                                    sortConfig: _e,
                                    sortKey: "productName"
                                  })
                                ]
                              }),
                              jsxRuntimeExports.jsxs("th", {
                                onClick: () => ye("department"),
                                className: "sortable-header",
                                children: [
                                  "\u041E\u0442\u0434\u0435\u043B",
                                  " ",
                                  jsxRuntimeExports.jsx(SortIcon, {
                                    sortConfig: _e,
                                    sortKey: "department"
                                  })
                                ]
                              }),
                              jsxRuntimeExports.jsx("th", {
                                className: "limits-table__th",
                                children: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F"
                              })
                            ]
                          })
                        }),
                        jsxRuntimeExports.jsx("tbody", {
                          className: "limits-table__body",
                          children: Ae.map((vr, er) => jsxRuntimeExports.jsxs("tr", {
                            className: "limits-table__row",
                            children: [
                              jsxRuntimeExports.jsx("td", {
                                className: "limits-table__td",
                                children: vr.contractNumber
                              }),
                              jsxRuntimeExports.jsx("td", {
                                className: "limits-table__td",
                                children: vr.referenceId
                              }),
                              jsxRuntimeExports.jsx("td", {
                                className: "limits-table__td",
                                children: vr.statusName
                              }),
                              jsxRuntimeExports.jsxs("td", {
                                className: "limits-table__td",
                                children: [
                                  vr.amount,
                                  " ",
                                  vr.currency
                                ]
                              }),
                              jsxRuntimeExports.jsx("td", {
                                className: "limits-table__td",
                                children: vr.documentDate
                              }),
                              jsxRuntimeExports.jsx("td", {
                                className: "limits-table__td",
                                children: vr.clientCode
                              }),
                              jsxRuntimeExports.jsx("td", {
                                className: "limits-table__td",
                                children: vr.productCode
                              }),
                              jsxRuntimeExports.jsx("td", {
                                className: "limits-table__td",
                                children: vr.productName
                              }),
                              jsxRuntimeExports.jsx("td", {
                                className: "limits-table__td",
                                children: vr.department || "-"
                              }),
                              jsxRuntimeExports.jsxs("td", {
                                className: "limits-table__td",
                                style: {
                                  display: "flex",
                                  gap: "8px"
                                },
                                children: [
                                  jsxRuntimeExports.jsx("button", {
                                    className: "button",
                                    style: {
                                      padding: "5px 10px",
                                      fontSize: "12px"
                                    },
                                    onClick: () => tr(vr.referenceId),
                                    disabled: !vr.referenceId,
                                    children: "\u0413\u0440\u0430\u0444\u0438\u043A"
                                  }),
                                  jsxRuntimeExports.jsx("button", {
                                    className: "button",
                                    style: {
                                      background: "#2980b9",
                                      color: "white",
                                      padding: "5px 10px",
                                      fontSize: "12px"
                                    },
                                    onClick: () => Ft(vr.referenceId),
                                    disabled: !vr.referenceId,
                                    children: "\u0414\u0435\u0442\u0430\u043B\u0438"
                                  }),
                                  jsxRuntimeExports.jsx("button", {
                                    className: "button",
                                    style: {
                                      background: "#27ae60",
                                      color: "white",
                                      padding: "5px 10px",
                                      fontSize: "12px"
                                    },
                                    onClick: () => rr(vr),
                                    children: "\u041F\u043E\u0433\u0430\u0441\u0438\u0442\u044C"
                                  })
                                ]
                              })
                            ]
                          }, er))
                        })
                      ]
                    })
                  }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                    children: [
                      !O && jsxRuntimeExports.jsxs("div", {
                        className: "table-header-actions",
                        style: {
                          marginBottom: "16px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center"
                        },
                        children: [
                          jsxRuntimeExports.jsx("div", {
                            children: jsxRuntimeExports.jsx(Button$2, {
                              icon: jsxRuntimeExports.jsx(RefIcon$o, {}),
                              onClick: () => Br(C ? "usOnThem" : T ? "usOnUs" : "themOnUs", 1),
                              loading: b,
                              className: "mr-2",
                              children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
                            })
                          }),
                          jsxRuntimeExports.jsxs(Space$1, {
                            children: [
                              jsxRuntimeExports.jsx(Button$2, {
                                className: "export-excel-btn",
                                onClick: Cn,
                                children: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432 Excel"
                              }),
                              jsxRuntimeExports.jsxs("span", {
                                style: {
                                  marginLeft: "10px",
                                  fontSize: "14px",
                                  color: "gray"
                                },
                                children: [
                                  "(\u0412\u0441\u0435\u0433\u043E: ",
                                  gr.length,
                                  ")"
                                ]
                              })
                            ]
                          })
                        ]
                      }),
                      gr.length === 0 ? jsxRuntimeExports.jsx("div", {
                        style: {
                          textAlign: "center",
                          padding: "2rem",
                          color: "gray"
                        },
                        children: "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u0434\u043B\u044F \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F"
                      }) : jsxRuntimeExports.jsxs(Table, {
                        tableId: "qr-transactions-table",
                        dataSource: gr,
                        rowKey: ya,
                        pagination: {
                          pageSize: 20,
                          showSizeChanger: true
                        },
                        loading: b,
                        scroll: {
                          x: "max-content"
                        },
                        children: [
                          jsxRuntimeExports.jsx(Table.Column, {
                            title: jsxRuntimeExports.jsx("input", {
                              type: "checkbox",
                              className: "custom-checkbox",
                              checked: Ir,
                              onChange: ir
                            }),
                            width: 60,
                            render: (vr, er) => {
                              const Er = ya(er);
                              return jsxRuntimeExports.jsx("input", {
                                type: "checkbox",
                                className: "custom-checkbox",
                                checked: Wr.includes(Er),
                                onChange: (Gr) => Ln(Er, Gr.target.checked)
                              });
                            }
                          }, "selection"),
                          !T && jsxRuntimeExports.jsx(Table.Column, {
                            title: "ID",
                            width: 100,
                            render: (vr, er) => er.id || "-"
                          }, "id"),
                          T && jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u0414\u0430\u0442\u0430 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",
                            dataIndex: "doper",
                            render: (vr) => vr || "-",
                            sortValue: (vr) => usOnUsDateTimestamp(vr.doper)
                          }, "doper"),
                          T && jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u0421\u0443\u043C\u043C\u0430",
                            render: (vr, er) => jsxRuntimeExports.jsxs("span", {
                              style: {
                                fontWeight: 600,
                                whiteSpace: "nowrap"
                              },
                              children: [
                                Number(er.sdok || 0).toLocaleString("ru-RU", {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2
                                }),
                                " ",
                                er.val_code || "TJS"
                              ]
                            }),
                            sortValue: (vr) => Number(vr.sdok || 0)
                          }, "amount_us"),
                          T && jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u0435\u043B\u044C",
                            dataIndex: "txt_pay",
                            render: (vr) => vr || "-"
                          }, "txt_pay"),
                          T && jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u041F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044C",
                            dataIndex: "txt_ben",
                            render: (vr) => vr || "-"
                          }, "txt_ben"),
                          T && jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u0421\u0442\u0430\u0442\u0443\u0441",
                            render: () => jsxRuntimeExports.jsxs("div", {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                gap: "10px"
                              },
                              children: [
                                jsxRuntimeExports.jsx(FcOk, {
                                  style: {
                                    fontSize: 22
                                  }
                                }),
                                jsxRuntimeExports.jsx("span", {
                                  style: {
                                    color: "green"
                                  },
                                  children: "\u0423\u0441\u043F\u0435\u0448\u043D\u043E"
                                })
                              ]
                            })
                          }, "status_us"),
                          T && jsxRuntimeExports.jsx(Table.Column, {
                            title: "",
                            width: 130,
                            render: (vr, er) => jsxRuntimeExports.jsx(Button$2, {
                              icon: jsxRuntimeExports.jsx(RefIcon$s, {}),
                              onClick: () => fe(er),
                              children: "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435"
                            })
                          }, "details_us"),
                          C && jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u0424\u0418\u041E",
                            dataIndex: "sender_name",
                            render: (vr) => vr || "-"
                          }, "sender_name"),
                          C && jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D",
                            dataIndex: "sender_phone",
                            render: (vr) => vr || "-"
                          }, "sender_phone"),
                          R && jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u041C\u0435\u0440\u0447\u0430\u043D\u0442",
                            render: (vr, er) => {
                              var _a2;
                              const Er = er.merchant_code || er.merchant_id;
                              return Er ? ((_a2 = h.find((Gr) => String(Gr.code) === String(Er))) == null ? void 0 : _a2.title) ?? Er : "\u2014";
                            }
                          }, "merchant"),
                          R && jsxRuntimeExports.jsx(Table.Column, {
                            title: "TX ID",
                            dataIndex: "tx_id",
                            render: (vr) => vr || "-"
                          }, "tx_id"),
                          R && jsxRuntimeExports.jsx(Table.Column, {
                            title: "Partner TRN ID",
                            dataIndex: "partner_trn_id",
                            render: (vr) => vr || "-"
                          }, "partner_trn_id"),
                          !T && jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435",
                            dataIndex: "description",
                            render: (vr) => vr || "-"
                          }, "description"),
                          !T && R && jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u041A\u043E\u0434 \u0442\u0435\u0440\u043C\u0438\u043D\u0430\u043B\u0430",
                            dataIndex: "terminal_code",
                            render: (vr) => vr || "-"
                          }, "terminal_code"),
                          !R && !T && jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u041D\u043E\u043C\u0435\u0440 \u0432 \u0410\u0420\u041C",
                            dataIndex: "trnId",
                            render: (vr) => vr || "-"
                          }, "trnId"),
                          !R && !T && jsxRuntimeExports.jsx(Table.Column, {
                            title: "qrId",
                            dataIndex: "qrId",
                            render: (vr) => vr || "-"
                          }, "qrId"),
                          !T && jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u0421\u0442\u0430\u0442\u0443\u0441",
                            dataIndex: "status",
                            render: (vr) => vr === "success" ? jsxRuntimeExports.jsxs("div", {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                gap: "10px"
                              },
                              children: [
                                jsxRuntimeExports.jsx(FcOk, {
                                  style: {
                                    fontSize: 22
                                  }
                                }),
                                jsxRuntimeExports.jsx("span", {
                                  style: {
                                    color: "green"
                                  },
                                  children: "\u0423\u0441\u043F\u0435\u0448\u043D\u043E"
                                })
                              ]
                            }) : vr === "process" ? jsxRuntimeExports.jsxs("div", {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                gap: "10px"
                              },
                              children: [
                                jsxRuntimeExports.jsx(FcProcess, {
                                  style: {
                                    fontSize: 22
                                  }
                                }),
                                jsxRuntimeExports.jsx("span", {
                                  style: {
                                    color: "orange"
                                  },
                                  children: "\u0412 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u0435"
                                })
                              ]
                            }) : vr === "cancel" ? jsxRuntimeExports.jsxs("div", {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                gap: "10px"
                              },
                              children: [
                                jsxRuntimeExports.jsx(FcCancel, {
                                  style: {
                                    fontSize: 22
                                  }
                                }),
                                jsxRuntimeExports.jsx("span", {
                                  style: {
                                    color: "red"
                                  },
                                  children: "\u041E\u0442\u043C\u0435\u043D\u0435\u043D\u043E"
                                })
                              ]
                            }) : jsxRuntimeExports.jsxs("div", {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                gap: "10px"
                              },
                              children: [
                                jsxRuntimeExports.jsx(FcHighPriority, {
                                  style: {
                                    fontSize: 22
                                  }
                                }),
                                jsxRuntimeExports.jsx("span", {
                                  style: {
                                    color: "red"
                                  },
                                  children: "\u041E\u0448\u0438\u0431\u043A\u0430"
                                })
                              ]
                            })
                          }, "status"),
                          !T && jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u0411\u0430\u043D\u043A \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u0435\u043B\u044F",
                            render: (vr, er) => {
                              const Er = C ? er.sender_bank : er.sender, Gr = p.find((dn) => dn.bankId === Er || dn.id === Er);
                              return Gr ? `${Gr.bankName} (${Er})` : `ID: ${Er}`;
                            }
                          }, "bank_sender"),
                          !T && jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u0411\u0430\u043D\u043A \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044F",
                            render: (vr, er) => {
                              const Er = er.receiver, Gr = p.find((dn) => dn.bankId === Er || dn.id === Er);
                              return Gr ? `${Gr.bankName} (${Er})` : `ID: ${Er}`;
                            }
                          }, "bank_receiver"),
                          !T && jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u0421\u0443\u043C\u043C\u0430",
                            render: (vr, er) => jsxRuntimeExports.jsxs("span", {
                              style: {
                                fontWeight: "600"
                              },
                              children: [
                                Number(er.amount).toLocaleString("ru-RU"),
                                " \u0441."
                              ]
                            }),
                            sortValue: (vr) => Number(vr.amount)
                          }, "amount"),
                          !T && jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F",
                            render: (vr, er) => {
                              const Er = C ? er.created_at : er.creation_datetime;
                              return xn(Er);
                            },
                            sortValue: (vr) => {
                              const er = C ? vr.created_at : vr.creation_datetime;
                              return new Date(er).getTime();
                            }
                          }, "date")
                        ]
                      })
                    ]
                  })
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsx(Drawer, {
          title: "\u0414\u0435\u0442\u0430\u043B\u0438 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438 Us on Us",
          placement: "right",
          width: 520,
          open: !!ce,
          onClose: () => fe(null),
          children: ce && jsxRuntimeExports.jsxs("div", {
            className: "us-on-us-details",
            children: [
              jsxRuntimeExports.jsxs("div", {
                className: "us-on-us-details__status",
                children: [
                  jsxRuntimeExports.jsx(FcOk, {
                    style: {
                      fontSize: 24
                    }
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("span", {
                        children: "\u0421\u0442\u0430\u0442\u0443\u0441 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438"
                      }),
                      jsxRuntimeExports.jsx("strong", {
                        children: "\u0423\u0441\u043F\u0435\u0448\u043D\u043E"
                      })
                    ]
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("dl", {
                className: "us-on-us-details__grid",
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("dt", {
                        children: "\u0414\u0430\u0442\u0430 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438"
                      }),
                      jsxRuntimeExports.jsx("dd", {
                        children: ce.doper || "\u2014"
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("dt", {
                        children: "\u0421\u0443\u043C\u043C\u0430"
                      }),
                      jsxRuntimeExports.jsxs("dd", {
                        children: [
                          Number(ce.sdok || 0).toLocaleString("ru-RU", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                          }),
                          " ",
                          ce.val_code || "TJS"
                        ]
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "us-on-us-details__wide",
                    children: [
                      jsxRuntimeExports.jsx("dt", {
                        children: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u0435\u043B\u044C"
                      }),
                      jsxRuntimeExports.jsx("dd", {
                        children: ce.txt_pay || "\u2014"
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "us-on-us-details__wide",
                    children: [
                      jsxRuntimeExports.jsx("dt", {
                        children: "\u041F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044C"
                      }),
                      jsxRuntimeExports.jsx("dd", {
                        children: ce.txt_ben || "\u2014"
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "us-on-us-details__wide",
                    children: [
                      jsxRuntimeExports.jsx("dt", {
                        children: "\u041D\u043E\u043C\u0435\u0440 \u0441\u0447\u0435\u0442\u0430 \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044F"
                      }),
                      jsxRuntimeExports.jsx("dd", {
                        className: "us-on-us-details__account",
                        children: ce.trn_acc_code || "\u2014"
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("dt", {
                        children: "ID \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438"
                      }),
                      jsxRuntimeExports.jsx("dd", {
                        children: ce.id || "\u2014"
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("dt", {
                        children: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430"
                      }),
                      jsxRuntimeExports.jsx("dd", {
                        children: ce.ord_code || "\u2014"
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "us-on-us-details__wide",
                    children: [
                      jsxRuntimeExports.jsx("dt", {
                        children: "\u041D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043F\u043B\u0430\u0442\u0435\u0436\u0430"
                      }),
                      jsxRuntimeExports.jsx("dd", {
                        children: ce.dscr || "\u2014"
                      })
                    ]
                  })
                ]
              })
            ]
          })
        }),
        mr && jsxRuntimeExports.jsx("div", {
          className: "loading-overlay",
          children: jsxRuntimeExports.jsxs("div", {
            className: "loading-box",
            children: [
              jsxRuntimeExports.jsx("div", {
                className: "spinner"
              }),
              jsxRuntimeExports.jsxs("p", {
                children: [
                  "\u0412\u044B\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044F ",
                  bn,
                  " \u0437\u0430\u043F\u0438\u0441\u0435\u0439..."
                ]
              })
            ]
          })
        }),
        mn && jsxRuntimeExports.jsx(AlertMessage, {
          message: mn.message,
          type: mn.type,
          onClose: () => Rr(null)
        }),
        jsxRuntimeExports.jsx(RepayModal, {
          isOpen: we,
          onClose: () => ve(false),
          onSubmit: Ze,
          isLoading: sr,
          creditInfo: $t
        }),
        jsxRuntimeExports.jsx(CreditDetailsModal, {
          isOpen: Se,
          onClose: () => Re(false),
          data: Te,
          isLoading: Ht
        }),
        jsxRuntimeExports.jsx(GraphModal, {
          isOpen: $e,
          onClose: () => {
            Pe(false), ut([]), Je("");
          },
          graphData: jt,
          isLoading: cr,
          referenceId: it
        })
      ]
    });
  };
}

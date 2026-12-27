// Recovered from the production release. Shared dependencies are bound once.
export default function bindTransactionsQR({
  loadWorkbook,
  AlertMessage,
  AllQrOperations,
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
  QrModeNavigation,
  RefIcon$s,
  RefIcon$w,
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
  dailyPremiumQRFetch,
  fetchLoanDetails,
  filterQrTransactions,
  getUserCredits,
  jsxRuntimeExports,
  merchantTitle,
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
    const { data: i, setData: u } = useFormStore(), [d, f] = reactExports.useState(null), [p, m] = reactExports.useState([]), [h, g] = reactExports.useState([]), [v, A] = reactExports.useState([]), [b, E] = reactExports.useState(false), j = 50, [w, S] = reactExports.useState(false), [C, _] = reactExports.useState(false), [R, D] = reactExports.useState(false), [T, O] = reactExports.useState(false), [M, H] = reactExports.useState(false), [Y, ee] = reactExports.useState(true), [ne, ie] = reactExports.useState(() => currentDateTimeRange().start), [se, fe] = reactExports.useState(() => currentDateTimeRange().end), [de, he] = reactExports.useState(null), Ae = reactExports.useRef(0), [ce, oe] = reactExports.useState(""), [pe, ue] = reactExports.useState(((_a = TYPE_SEARCH_CLIENT == null ? void 0 : TYPE_SEARCH_CLIENT[0]) == null ? void 0 : _a.value) || ""), [le, ve] = reactExports.useState([]), [ge, be] = reactExports.useState(false), { items: Ee, requestSort: _e, sortConfig: xe } = useTableSort(le), [Se, je] = reactExports.useState(false), [Te, Ie] = reactExports.useState(false), [ke, $e] = reactExports.useState(false), [ct, jt] = reactExports.useState(null), [St, it] = reactExports.useState([]), [Ft, kt] = reactExports.useState(""), [pr, Ir] = reactExports.useState(null), [vr, zt] = reactExports.useState(false), [or, _r] = reactExports.useState(false), [$t, ir] = reactExports.useState(false), [Pr, rr] = reactExports.useState({}), [wr, Tr] = reactExports.useState(null), cr = "desc", [xr, Ur] = reactExports.useState(false), [er, mr] = reactExports.useState(false), [nr, yr] = reactExports.useState(""), rn = normalizeBaseUrl("http://10.64.20.101:8080", DEFAULT_QR_BACKEND_URL), mn = normalizeBaseUrl("http://10.65.10.20:7575"), Gn = localStorage.getItem("access_token"), Qn = reactExports.useCallback(async () => {
      try {
        const dr = await fetch(`${rn}/limit`);
        if (!dr.ok) throw new Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043B\u0438\u043C\u0438\u0442\u0430");
        const Hr = await dr.json();
        f((Hr == null ? void 0 : Hr.limit) ?? 0);
      } catch (dr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043B\u0438\u043C\u0438\u0442\u0430:", dr), f(null);
      }
    }, [
      rn
    ]), bn = (dr, Hr = "success") => {
      Tr({
        message: dr,
        type: Hr
      }), setTimeout(() => Tr(null), 3500);
    }, ta = (dr) => {
      if (!dr) return "";
      try {
        const Hr = new Date(dr);
        return isNaN(Hr) ? "" : Hr.toISOString().replace(/\.\d{3}Z$/, "Z");
      } catch (Hr) {
        return console.error("Error formatting date:", Hr, dr), "";
      }
    }, ia = (dr) => {
      if (!dr) return "";
      try {
        const Hr = new Date(dr);
        if (isNaN(Hr)) return dr;
        const sr = (zr) => String(zr).padStart(2, "0"), Zr = Hr.getFullYear(), fn = sr(Hr.getMonth() + 1), tr = sr(Hr.getDate()), fr = sr(Hr.getHours()), tn = sr(Hr.getMinutes()), pn = sr(Hr.getSeconds());
        return `${Zr}-${fn}-${tr} ${fr}:${tn}:${pn}`;
      } catch {
        return dr;
      }
    }, la = reactExports.useCallback((dr) => C ? `${dr.id || 0}-${dr.trnId || 0}` : T ? `${dr.id || 0}-${dr.trn_acc_code || 0}` : `${dr.id || 0}-${dr.tx_id || dr.partner_trn_id || ""}`, [
      C,
      T
    ]), oa = reactExports.useCallback(async (dr = "themOnUs", Hr = 1) => {
      const sr = ++Ae.current;
      try {
        E(true);
        const Zr = dr === "usOnUs" ? ne : (i == null ? void 0 : i.start_date) || currentDateTimeRange().start, fn = dr === "usOnUs" ? se : (i == null ? void 0 : i.end_date) || currentDateTimeRange().end;
        if (dr === "usOnUs") {
          const zr = await Promise.all(US_ON_US_ACCOUNT_PREFIXES.map(async (ea) => {
            const fa = await dailyPremiumQRFetch(buildUsOnUsStatementUrl(Zr, fn, ea), {
              headers: Gn ? {
                Authorization: `Bearer ${Gn}`
              } : {}
            });
            if (!fa.ok) throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u044B\u043F\u0438\u0441\u043A\u0438 ${ea}: HTTP ${fa.status}`);
            return fa.json();
          }));
          if (sr !== Ae.current) return;
          const wn = normalizeUsOnUsTransactions(zr);
          A(wn), he(null), bn(`\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E ${wn.length} \u0437\u0430\u043F\u0438\u0441\u0435\u0439 (Us on Us)`, "success");
          return;
        }
        const fr = `${rn}/${dr === "usOnThem" ? "transactions" : "incoming_tx"}?start_date=${Zr}&end_date=${fn}&page=${Hr}&limit=${j}`, tn = await dailyPremiumQRFetch(fr);
        if (!tn.ok) throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 HTTP ${tn.status}`);
        let pn = await tn.json();
        if (sr !== Ae.current) return;
        Array.isArray(pn) && (A(Hr === 1 ? pn : (zr) => [
          ...zr,
          ...pn
        ]), bn(`\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E ${pn.length} \u0437\u0430\u043F\u0438\u0441\u0435\u0439`, "success"));
      } catch (Zr) {
        if (sr !== Ae.current) return;
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445:", Zr), bn("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0435\u0440\u0432\u0435\u0440.", "error"), Hr === 1 && A([]);
      } finally {
        sr === Ae.current && E(false);
      }
    }, [
      rn,
      i.end_date,
      i.start_date,
      Gn,
      se,
      ne
    ]), Ja = reactExports.useCallback(async () => {
      try {
        const dr = await fetch("http://10.64.20.101:8080/banks", {
          method: "GET"
        });
        if (!dr.ok) throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 HTTP ${dr.status}`);
        const Hr = await dr.json();
        m(Array.isArray(Hr) ? Hr : []);
      } catch (dr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0431\u0430\u043D\u043A\u043E\u0432:", dr), m([]);
      }
    }, []), Va = reactExports.useCallback(async () => {
      try {
        const dr = await fetch("http://10.65.10.20:7575/merchants", {
          method: "GET"
        });
        if (!dr.ok) throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 HTTP ${dr.status}`);
        const Hr = await dr.json();
        g(Array.isArray(Hr) ? Hr : []);
      } catch (dr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043C\u0435\u0440\u0447\u0430\u043D\u0442\u043E\u0432:", dr), g([]);
      }
    }, []), Ca = reactExports.useMemo(() => new Map(h.map((dr) => [
      String(dr.code),
      dr.title
    ])), [
      h
    ]), wa = reactExports.useMemo(() => filterQrTransactions(v, Pr, Ca), [
      v,
      Pr,
      Ca
    ]), Xe = reactExports.useMemo(() => {
      const dr = [
        ...wa
      ];
      return dr.sort((Hr, sr) => {
        const Zr = T ? usOnUsDateTimestamp(Hr.doper) : new Date(Hr.created_at || Hr.creation_datetime || 0).getTime(), fn = T ? usOnUsDateTimestamp(sr.doper) : new Date(sr.created_at || sr.creation_datetime || 0).getTime();
        if (Zr !== fn) return fn - Zr;
        const tr = Number(Hr.id ?? Hr.tx_id ?? Hr.trnId ?? 0);
        return Number(sr.id ?? sr.tx_id ?? sr.trnId ?? 0) - tr;
      }), dr;
    }, [
      wa,
      T,
      cr
    ]), Sr = reactExports.useMemo(() => Xe.reduce((dr, Hr) => dr + Number(Hr.amount || 0), 0), [
      Xe
    ]);
    reactExports.useEffect(() => {
      Ja(), Va(), Qn();
    }, [
      Ja,
      Va,
      Qn
    ]), reactExports.useEffect(() => {
      if (!(i == null ? void 0 : i.start_date) || !(i == null ? void 0 : i.end_date)) {
        const dr = /* @__PURE__ */ new Date(), Hr = dr.getFullYear(), sr = String(dr.getMonth() + 1).padStart(2, "0"), Zr = String(dr.getDate()).padStart(2, "0"), fn = `${Hr}-${sr}-${Zr}T00:00`, tr = `${Hr}-${sr}-${Zr}T23:59`;
        (i == null ? void 0 : i.start_date) || u("start_date", fn), (i == null ? void 0 : i.end_date) || u("end_date", tr);
      }
    }, []), reactExports.useEffect(() => {
      Y || !T && (!(i == null ? void 0 : i.start_date) || !(i == null ? void 0 : i.end_date)) || (C ? oa("usOnThem", 1) : R ? oa("themOnUs", 1) : T && oa("usOnUs", 1));
    }, [
      i == null ? void 0 : i.end_date,
      i == null ? void 0 : i.start_date,
      oa,
      R,
      C,
      T,
      Y
    ]);
    const Yr = async () => {
      if (!ce) {
        bn("\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0432\u0432\u0435\u0434\u0438\u0442\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0434\u043B\u044F \u043F\u043E\u0438\u0441\u043A\u0430", "error");
        return;
      }
      try {
        be(true);
        const dr = localStorage.getItem("access_token"), Hr = `http://10.65.10.20:5000/${pe}${ce}`, sr = await fetch(Hr, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${dr}`
          }
        });
        if (!sr.ok) {
          if (sr.status === 404) bn("\u041A\u043B\u0438\u0435\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D", "error");
          else throw new Error(`HTTP error! status: ${sr.status}`);
          ve([]);
          return;
        }
        const Zr = await sr.json();
        let fn = null;
        if (pe === TYPE_SEARCH_CLIENT[0].value) fn = Array.isArray(Zr) ? Zr[0] : Zr;
        else {
          const tn = Array.isArray(Zr) ? Zr[0] : Zr;
          fn = normalizeClientData(tn, pe);
        }
        const tr = fn == null ? void 0 : fn.client_code;
        if (!tr) {
          bn("\u041A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D", "error"), ve([]);
          return;
        }
        const fr = await getUserCredits(tr);
        ve(fr || []), bn(`\u041D\u0430\u0439\u0434\u0435\u043D\u043E \u043A\u0440\u0435\u0434\u0438\u0442\u043E\u0432: ${(fr == null ? void 0 : fr.length) || 0}`, "success");
      } catch (dr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u0438\u0441\u043A\u0435 \u043A\u0440\u0435\u0434\u0438\u0442\u043E\u0432:", dr), bn("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u0438\u0441\u043A\u0435 \u043A\u0440\u0435\u0434\u0438\u0442\u043E\u0432", "error"), ve([]);
      } finally {
        be(false);
      }
    }, Fr = (dr) => {
      Ir(dr), je(true);
    }, xn = async (dr) => {
      try {
        zt(true), await repayLoanSoap(dr), bn("\u0417\u0430\u043F\u0440\u043E\u0441 \u043D\u0430 \u043F\u043E\u0433\u0430\u0448\u0435\u043D\u0438\u0435 \u043A\u0440\u0435\u0434\u0438\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D", "success"), je(false), ce && Yr();
      } catch (Hr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u0433\u0430\u0448\u0435\u043D\u0438\u0438 \u043A\u0440\u0435\u0434\u0438\u0442\u0430:", Hr), bn("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u0433\u0430\u0448\u0435\u043D\u0438\u0438 \u043A\u0440\u0435\u0434\u0438\u0442\u0430", "error");
      } finally {
        zt(false);
      }
    }, lr = async (dr) => {
      Ie(true), _r(true);
      try {
        const Hr = await fetchLoanDetails(dr);
        Hr ? jt(Hr) : bn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0434\u0435\u0442\u0430\u043B\u0438 \u043A\u0440\u0435\u0434\u0438\u0442\u0430", "error");
      } catch (Hr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u043A\u0440\u0435\u0434\u0438\u0442\u0430:", Hr), bn("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u043A\u0440\u0435\u0434\u0438\u0442\u0430", "error");
      } finally {
        _r(false);
      }
    }, Nr = async (dr) => {
      kt(dr), $e(true), ir(true);
      try {
        const Hr = localStorage.getItem("access_token"), sr = await fetch(`http://10.65.10.20:5000/credits/graphs?referenceId=${dr}`, {
          headers: {
            Authorization: `Bearer ${Hr}`
          }
        });
        if (!sr.ok) throw new Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0433\u0440\u0430\u0444\u0438\u043A\u0430");
        const Zr = await sr.json();
        it(Zr);
      } catch (Hr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0433\u0440\u0430\u0444\u0438\u043A\u0430:", Hr), bn("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0433\u0440\u0430\u0444\u0438\u043A\u0430", "error");
      } finally {
        ir(false);
      }
    }, [Yt, ar] = reactExports.useState(false), [Rr, Mr] = reactExports.useState(0), Cn = async () => {
      const workbook = await loadWorkbook();
      if (!workbook) return;
      const {utils$1, writeFileSync} = workbook;
      try {
        const dr = Xe;
        if (dr.length === 0) {
          bn("\u041D\u0435\u0442 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u0434\u043B\u044F \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0438", "error");
          return;
        }
        if (T) {
          const wn = utils$1.json_to_sheet(usOnUsExcelRows(dr)), ea = utils$1.book_new();
          utils$1.book_append_sheet(ea, wn, "Us on Us"), writeFileSync(ea, `Us-on-Us_${ne.slice(0, 10)}_to_${se.slice(0, 10)}.xlsx`), bn(`\u0424\u0430\u0439\u043B \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0432\u044B\u0433\u0440\u0443\u0436\u0435\u043D (${dr.length} \u0437\u0430\u043F\u0438\u0441\u0435\u0439)`, "success");
          return;
        }
        ar(true), Mr(dr.length);
        const Hr = C ? "/automation/qr/us-on-them" : "/automation/qr/them-on-us", sr = dr.map((wn) => {
          const ea = {
            ...wn
          };
          return C && wn.created_at ? ea.created_at = ta(wn.created_at) : R && wn.creation_datetime && (ea.creation_datetime = ta(wn.creation_datetime)), ea;
        }), Zr = await fetch(`${mn}${Hr}`, {
          method: "POST",
          headers: {
            Authorization: Gn ? `Bearer ${Gn}` : "",
            "Content-Type": "application/json"
          },
          body: JSON.stringify(sr)
        });
        if (!Zr.ok) {
          const wn = await Zr.text();
          throw console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430:", wn), new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0438: ${Zr.status} - ${wn}`);
        }
        const fn = await Zr.blob(), tr = window.URL.createObjectURL(fn), fr = document.createElement("a"), tn = Xe.length > 0, pn = C ? "Us-on-Them" : "Them-on-Us", zr = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10).replace(/-/g, "");
        fr.download = tn && (i == null ? void 0 : i.start_date) && (i == null ? void 0 : i.end_date) ? `${pn}_${i.start_date}_to_${i.end_date}.xlsx` : `${pn}_Report_${zr}.xlsx`, fr.href = tr, document.body.appendChild(fr), fr.click(), fr.remove(), window.URL.revokeObjectURL(tr), bn(`\u0424\u0430\u0439\u043B \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0432\u044B\u0433\u0440\u0443\u0436\u0435\u043D (${dr.length} \u0437\u0430\u043F\u0438\u0441\u0435\u0439)`, "success");
      } catch (dr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0438 QR:", dr), bn(`\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0438 QR: ${dr.message}`, "error");
      } finally {
        ar(false), Mr(0);
      }
    }, Rn = Y ? "all" : M ? "loans" : C ? "US ON THEM" : T ? "US ON US" : "THEM ON US", jr = (dr) => {
      dr !== Rn && (++Ae.current, ee(dr === "all"), H(dr === "loans"), _(dr === "US ON THEM"), O(dr === "US ON US"), D(dr === "THEM ON US"), A([]), rr({}), he(null), Ur(false));
    };
    return jsxRuntimeExports.jsxs("section", {
      className: "qr-workspace",
      children: [
        jsxRuntimeExports.jsx(QrModeNavigation, {
          mode: Rn,
          onChange: jr
        }),
        Y ? jsxRuntimeExports.jsx(AllQrOperations, {
          backendQR: rn,
          banks: p,
          token: Gn,
          balance: d,
          onBalanceRefresh: Qn
        }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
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
                  children: xr && !T && jsxRuntimeExports.jsx(QRStatistics, {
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
                          className: `button ${er ? "active" : ""}`,
                          onClick: () => mr(!er),
                          children: "\u041F\u043E\u0438\u0441\u043A \u043C\u0435\u0440\u0447\u0430\u043D\u0442\u043E\u0432"
                        }),
                        jsxRuntimeExports.jsx("button", {
                          className: "button button-success",
                          onClick: Cn,
                          disabled: Xe.length === 0 || Yt || b,
                          children: Yt ? `\u0412\u044B\u0433\u0440\u0443\u0437\u043A\u0430... (${Rr})` : "\u0412\u044B\u0433\u0440\u0443\u0437\u043A\u0430 QR"
                        }),
                        !T && jsxRuntimeExports.jsx("button", {
                          className: "button",
                          onClick: () => Ur(!xr),
                          children: xr ? "\u0421\u043A\u0440\u044B\u0442\u044C \u0433\u0440\u0430\u0444\u0438\u043A" : "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0433\u0440\u0430\u0444\u0438\u043A"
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
                            jsxRuntimeExports.jsxs("div", {
                              style: {
                                display: "flex",
                                justifyContent: "space-between",
                                gap: 10,
                                marginTop: 6
                              },
                              children: [
                                jsxRuntimeExports.jsx("span", {
                                  className: "label",
                                  children: "\u0421\u0443\u043C\u043C\u0430 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0439:"
                                }),
                                jsxRuntimeExports.jsxs("span", {
                                  className: "value",
                                  children: [
                                    Sr.toLocaleString("ru-RU"),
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
                              onChange: (dr) => rr((Hr) => ({
                                ...Hr,
                                sender_name: dr.target.value
                              }))
                            }),
                            jsxRuntimeExports.jsx("input", {
                              placeholder: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D",
                              onChange: (dr) => rr((Hr) => ({
                                ...Hr,
                                sender_phone: dr.target.value
                              }))
                            })
                          ]
                        }),
                        T && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                          children: [
                            jsxRuntimeExports.jsx("input", {
                              placeholder: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u0435\u043B\u044C",
                              value: Pr.txt_pay || "",
                              onChange: (dr) => rr((Hr) => ({
                                ...Hr,
                                txt_pay: dr.target.value
                              }))
                            }),
                            jsxRuntimeExports.jsx("input", {
                              placeholder: "\u041F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044C",
                              value: Pr.txt_ben || "",
                              onChange: (dr) => rr((Hr) => ({
                                ...Hr,
                                txt_ben: dr.target.value
                              }))
                            })
                          ]
                        }),
                        R && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                          children: [
                            jsxRuntimeExports.jsx("input", {
                              placeholder: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 \u043C\u0435\u0440\u0447\u0430\u043D\u0442\u0430",
                              "aria-label": "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 \u043C\u0435\u0440\u0447\u0430\u043D\u0442\u0430",
                              value: Pr.merchant_name || "",
                              onChange: (dr) => rr((Hr) => ({
                                ...Hr,
                                merchant_name: dr.target.value
                              }))
                            }),
                            jsxRuntimeExports.jsx("input", {
                              placeholder: "\u041A\u043E\u0434 \u043C\u0435\u0440\u0447\u0430\u043D\u0442\u0430",
                              onChange: (dr) => rr((Hr) => ({
                                ...Hr,
                                merchant_code: dr.target.value
                              }))
                            }),
                            jsxRuntimeExports.jsx("input", {
                              placeholder: "\u041A\u043E\u0434 \u0442\u0435\u0440\u043C\u0438\u043D\u0430\u043B\u0430",
                              onChange: (dr) => rr((Hr) => ({
                                ...Hr,
                                terminal_code: dr.target.value
                              }))
                            })
                          ]
                        }),
                        M && jsxRuntimeExports.jsxs("div", {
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
                                value: pe,
                                onChange: (dr) => ue(dr),
                                options: (TYPE_SEARCH_CLIENT || []).filter((dr) => dr.apiType === "ABS").map((dr) => ({
                                  value: dr.value,
                                  label: dr.label
                                }))
                              })
                            }),
                            jsxRuntimeExports.jsx("input", {
                              placeholder: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0434\u043B\u044F \u043F\u043E\u0438\u0441\u043A\u0430",
                              value: ce,
                              onChange: (dr) => oe(dr.target.value),
                              style: {
                                flex: 1
                              },
                              onKeyPress: (dr) => dr.key === "Enter" && Yr()
                            }),
                            jsxRuntimeExports.jsx("button", {
                              className: "button",
                              onClick: Yr,
                              disabled: ge,
                              style: {
                                height: "45px",
                                padding: "0 20px"
                              },
                              children: ge ? "\u041F\u043E\u0438\u0441\u043A..." : "\u041D\u0430\u0439\u0442\u0438"
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx(Select, {
                          onChange: (dr) => rr((Hr) => ({
                            ...Hr,
                            status: dr
                          })),
                          value: Pr.status,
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
                          onChange: (dr) => rr((Hr) => ({
                            ...Hr,
                            amount: dr.target.value
                          }))
                        })
                      ]
                    }),
                    er && jsxRuntimeExports.jsxs("div", {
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
                              value: nr,
                              onChange: (dr) => yr(dr.target.value),
                              style: {
                                flex: 1
                              }
                            }),
                            jsxRuntimeExports.jsx("button", {
                              className: "button",
                              onClick: () => yr(""),
                              children: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C"
                            })
                          ]
                        }),
                        nr && jsxRuntimeExports.jsx("div", {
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
                                children: h.filter((dr) => String(dr.code).includes(nr) || dr.title.toLowerCase().includes(nr.toLowerCase())).map((dr) => jsxRuntimeExports.jsxs("tr", {
                                  children: [
                                    jsxRuntimeExports.jsx("td", {
                                      children: dr.code
                                    }),
                                    jsxRuntimeExports.jsx("td", {
                                      children: dr.title
                                    })
                                  ]
                                }, dr.ID))
                              })
                            ]
                          })
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "my-applications-sub-header qr-legacy-date-bar",
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          children: [
                            "\u043E\u0442",
                            " ",
                            jsxRuntimeExports.jsx(Input, {
                              type: "datetime-local",
                              onChange: (dr) => T ? ie(dr) : u("start_date", dr),
                              value: T ? ne : i == null ? void 0 : i.start_date,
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
                              onChange: (dr) => T ? fe(dr) : u("end_date", dr),
                              value: T ? se : i == null ? void 0 : i.end_date,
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
                                Sr.toLocaleString("ru-RU"),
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
                      children: b || ge ? jsxRuntimeExports.jsxs("div", {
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
                      }) : M ? Ee.length === 0 ? jsxRuntimeExports.jsx("div", {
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
                                    onClick: () => _e("contractNumber"),
                                    className: "sortable-header",
                                    children: [
                                      "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430",
                                      " ",
                                      jsxRuntimeExports.jsx(SortIcon, {
                                        sortConfig: xe,
                                        sortKey: "contractNumber"
                                      })
                                    ]
                                  }),
                                  jsxRuntimeExports.jsxs("th", {
                                    onClick: () => _e("referenceId"),
                                    className: "sortable-header",
                                    children: [
                                      "\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0441\u0441\u044B\u043B\u043A\u0438",
                                      " ",
                                      jsxRuntimeExports.jsx(SortIcon, {
                                        sortConfig: xe,
                                        sortKey: "referenceId"
                                      })
                                    ]
                                  }),
                                  jsxRuntimeExports.jsxs("th", {
                                    onClick: () => _e("statusName"),
                                    className: "sortable-header",
                                    children: [
                                      "\u0421\u0442\u0430\u0442\u0443\u0441",
                                      " ",
                                      jsxRuntimeExports.jsx(SortIcon, {
                                        sortConfig: xe,
                                        sortKey: "statusName"
                                      })
                                    ]
                                  }),
                                  jsxRuntimeExports.jsxs("th", {
                                    onClick: () => _e("amount"),
                                    className: "sortable-header",
                                    children: [
                                      "\u0421\u0443\u043C\u043C\u0430",
                                      " ",
                                      jsxRuntimeExports.jsx(SortIcon, {
                                        sortConfig: xe,
                                        sortKey: "amount"
                                      })
                                    ]
                                  }),
                                  jsxRuntimeExports.jsxs("th", {
                                    onClick: () => _e("documentDate"),
                                    className: "sortable-header",
                                    children: [
                                      "\u0414\u0430\u0442\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430",
                                      " ",
                                      jsxRuntimeExports.jsx(SortIcon, {
                                        sortConfig: xe,
                                        sortKey: "documentDate"
                                      })
                                    ]
                                  }),
                                  jsxRuntimeExports.jsxs("th", {
                                    onClick: () => _e("clientCode"),
                                    className: "sortable-header",
                                    children: [
                                      "\u041A\u043B\u0438\u0435\u043D\u0442\u041A\u043E\u0434",
                                      " ",
                                      jsxRuntimeExports.jsx(SortIcon, {
                                        sortConfig: xe,
                                        sortKey: "clientCode"
                                      })
                                    ]
                                  }),
                                  jsxRuntimeExports.jsxs("th", {
                                    onClick: () => _e("productCode"),
                                    className: "sortable-header",
                                    children: [
                                      "\u041A\u043E\u0434 \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u0430",
                                      " ",
                                      jsxRuntimeExports.jsx(SortIcon, {
                                        sortConfig: xe,
                                        sortKey: "productCode"
                                      })
                                    ]
                                  }),
                                  jsxRuntimeExports.jsxs("th", {
                                    onClick: () => _e("productName"),
                                    className: "sortable-header",
                                    children: [
                                      "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u0430",
                                      " ",
                                      jsxRuntimeExports.jsx(SortIcon, {
                                        sortConfig: xe,
                                        sortKey: "productName"
                                      })
                                    ]
                                  }),
                                  jsxRuntimeExports.jsxs("th", {
                                    onClick: () => _e("department"),
                                    className: "sortable-header",
                                    children: [
                                      "\u041E\u0442\u0434\u0435\u043B",
                                      " ",
                                      jsxRuntimeExports.jsx(SortIcon, {
                                        sortConfig: xe,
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
                              children: Ee.map((dr, Hr) => jsxRuntimeExports.jsxs("tr", {
                                className: "limits-table__row",
                                children: [
                                  jsxRuntimeExports.jsx("td", {
                                    className: "limits-table__td",
                                    children: dr.contractNumber
                                  }),
                                  jsxRuntimeExports.jsx("td", {
                                    className: "limits-table__td",
                                    children: dr.referenceId
                                  }),
                                  jsxRuntimeExports.jsx("td", {
                                    className: "limits-table__td",
                                    children: dr.statusName
                                  }),
                                  jsxRuntimeExports.jsxs("td", {
                                    className: "limits-table__td",
                                    children: [
                                      dr.amount,
                                      " ",
                                      dr.currency
                                    ]
                                  }),
                                  jsxRuntimeExports.jsx("td", {
                                    className: "limits-table__td",
                                    children: dr.documentDate
                                  }),
                                  jsxRuntimeExports.jsx("td", {
                                    className: "limits-table__td",
                                    children: dr.clientCode
                                  }),
                                  jsxRuntimeExports.jsx("td", {
                                    className: "limits-table__td",
                                    children: dr.productCode
                                  }),
                                  jsxRuntimeExports.jsx("td", {
                                    className: "limits-table__td",
                                    children: dr.productName
                                  }),
                                  jsxRuntimeExports.jsx("td", {
                                    className: "limits-table__td",
                                    children: dr.department || "-"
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
                                        onClick: () => Nr(dr.referenceId),
                                        disabled: !dr.referenceId,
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
                                        onClick: () => lr(dr.referenceId),
                                        disabled: !dr.referenceId,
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
                                        onClick: () => Fr(dr),
                                        children: "\u041F\u043E\u0433\u0430\u0441\u0438\u0442\u044C"
                                      })
                                    ]
                                  })
                                ]
                              }, Hr))
                            })
                          ]
                        })
                      }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                        children: [
                          !M && jsxRuntimeExports.jsxs("div", {
                            className: "table-header-actions qr-legacy-table-actions",
                            style: {
                              marginBottom: "16px",
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center"
                            },
                            children: [
                              jsxRuntimeExports.jsx("div", {
                                children: jsxRuntimeExports.jsx(Button$2, {
                                  icon: jsxRuntimeExports.jsx(RefIcon$s, {}),
                                  onClick: () => oa(C ? "usOnThem" : T ? "usOnUs" : "themOnUs", 1),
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
                                      Xe.length,
                                      ")"
                                    ]
                                  })
                                ]
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs(Table, {
                            tableTools: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                              children: [
                                jsxRuntimeExports.jsx(Button$2, {
                                  icon: jsxRuntimeExports.jsx(RefIcon$s, {}),
                                  loading: b,
                                  onClick: () => oa(C ? "usOnThem" : T ? "usOnUs" : "themOnUs", 1),
                                  children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
                                }),
                                jsxRuntimeExports.jsx(Input, {
                                  type: "datetime-local",
                                  title: "\u041E\u0442",
                                  value: T ? ne : i == null ? void 0 : i.start_date,
                                  onChange: (dr) => T ? ie(dr) : u("start_date", dr),
                                  style: {
                                    width: 200
                                  }
                                }),
                                jsxRuntimeExports.jsx(Input, {
                                  type: "datetime-local",
                                  title: "\u0414\u043E",
                                  value: T ? se : i == null ? void 0 : i.end_date,
                                  onChange: (dr) => T ? fe(dr) : u("end_date", dr),
                                  style: {
                                    width: 200
                                  }
                                }),
                                jsxRuntimeExports.jsx(Button$2, {
                                  className: "export-excel-btn",
                                  onClick: Cn,
                                  children: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432 Excel"
                                })
                              ]
                            }),
                            tableId: "qr-transactions-table",
                            dataSource: Xe,
                            rowKey: la,
                            pagination: {
                              pageSize: 20,
                              showSizeChanger: true
                            },
                            loading: b,
                            scroll: {
                              x: "max-content"
                            },
                            children: [
                              !T && jsxRuntimeExports.jsx(Table.Column, {
                                title: "ID",
                                width: 100,
                                render: (dr, Hr) => Hr.id || "-"
                              }, "id"),
                              T && jsxRuntimeExports.jsx(Table.Column, {
                                title: "\u0414\u0430\u0442\u0430 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",
                                dataIndex: "doper",
                                render: (dr) => dr || "-",
                                sortValue: (dr) => usOnUsDateTimestamp(dr.doper)
                              }, "doper"),
                              T && jsxRuntimeExports.jsx(Table.Column, {
                                title: "\u0421\u0443\u043C\u043C\u0430",
                                render: (dr, Hr) => jsxRuntimeExports.jsxs("span", {
                                  style: {
                                    fontWeight: 600,
                                    whiteSpace: "nowrap"
                                  },
                                  children: [
                                    Number(Hr.sdok || 0).toLocaleString("ru-RU", {
                                      minimumFractionDigits: 2,
                                      maximumFractionDigits: 2
                                    }),
                                    " ",
                                    Hr.val_code || "TJS"
                                  ]
                                }),
                                sortValue: (dr) => Number(dr.sdok || 0)
                              }, "amount_us"),
                              T && jsxRuntimeExports.jsx(Table.Column, {
                                title: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u0435\u043B\u044C",
                                dataIndex: "txt_pay",
                                render: (dr) => dr || "-"
                              }, "txt_pay"),
                              T && jsxRuntimeExports.jsx(Table.Column, {
                                title: "\u041F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044C",
                                dataIndex: "txt_ben",
                                render: (dr) => dr || "-"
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
                                render: (dr, Hr) => jsxRuntimeExports.jsx(Button$2, {
                                  icon: jsxRuntimeExports.jsx(RefIcon$w, {}),
                                  onClick: () => he(Hr),
                                  children: "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435"
                                })
                              }, "details_us"),
                              C && jsxRuntimeExports.jsx(Table.Column, {
                                title: "\u0424\u0418\u041E",
                                dataIndex: "sender_name",
                                render: (dr) => dr || "-"
                              }, "sender_name"),
                              C && jsxRuntimeExports.jsx(Table.Column, {
                                title: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D",
                                dataIndex: "sender_phone",
                                render: (dr) => dr || "-"
                              }, "sender_phone"),
                              R && jsxRuntimeExports.jsx(Table.Column, {
                                title: "\u041C\u0435\u0440\u0447\u0430\u043D\u0442",
                                render: (dr, Hr) => merchantTitle(Hr, Ca)
                              }, "merchant"),
                              R && jsxRuntimeExports.jsx(Table.Column, {
                                title: "TX ID",
                                dataIndex: "tx_id",
                                render: (dr) => dr || "-"
                              }, "tx_id"),
                              R && jsxRuntimeExports.jsx(Table.Column, {
                                title: "Partner TRN ID",
                                dataIndex: "partner_trn_id",
                                render: (dr) => dr || "-"
                              }, "partner_trn_id"),
                              !T && jsxRuntimeExports.jsx(Table.Column, {
                                title: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435",
                                dataIndex: "description",
                                render: (dr) => dr || "-"
                              }, "description"),
                              !T && R && jsxRuntimeExports.jsx(Table.Column, {
                                title: "\u041A\u043E\u0434 \u0442\u0435\u0440\u043C\u0438\u043D\u0430\u043B\u0430",
                                dataIndex: "terminal_code",
                                render: (dr) => dr || "-"
                              }, "terminal_code"),
                              !R && !T && jsxRuntimeExports.jsx(Table.Column, {
                                title: "\u041D\u043E\u043C\u0435\u0440 \u0432 \u0410\u0420\u041C",
                                dataIndex: "trnId",
                                render: (dr) => dr || "-"
                              }, "trnId"),
                              !R && !T && jsxRuntimeExports.jsx(Table.Column, {
                                title: "qrId",
                                dataIndex: "qrId",
                                render: (dr) => dr || "-"
                              }, "qrId"),
                              !T && jsxRuntimeExports.jsx(Table.Column, {
                                title: "\u0421\u0442\u0430\u0442\u0443\u0441",
                                dataIndex: "status",
                                render: (dr) => dr === "success" ? jsxRuntimeExports.jsxs("div", {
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
                                }) : dr === "process" ? jsxRuntimeExports.jsxs("div", {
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
                                }) : dr === "cancel" ? jsxRuntimeExports.jsxs("div", {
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
                                render: (dr, Hr) => {
                                  const sr = C ? Hr.sender_bank : Hr.sender, Zr = p.find((fn) => fn.bankId === sr || fn.id === sr);
                                  return Zr ? `${Zr.bankName} (${sr})` : `ID: ${sr}`;
                                }
                              }, "bank_sender"),
                              !T && jsxRuntimeExports.jsx(Table.Column, {
                                title: "\u0411\u0430\u043D\u043A \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044F",
                                render: (dr, Hr) => {
                                  const sr = Hr.receiver, Zr = p.find((fn) => fn.bankId === sr || fn.id === sr);
                                  return Zr ? `${Zr.bankName} (${sr})` : `ID: ${sr}`;
                                }
                              }, "bank_receiver"),
                              !T && jsxRuntimeExports.jsx(Table.Column, {
                                title: "\u0421\u0443\u043C\u043C\u0430",
                                render: (dr, Hr) => jsxRuntimeExports.jsxs("span", {
                                  style: {
                                    fontWeight: "600"
                                  },
                                  children: [
                                    Number(Hr.amount).toLocaleString("ru-RU"),
                                    " \u0441."
                                  ]
                                }),
                                sortValue: (dr) => Number(dr.amount)
                              }, "amount"),
                              !T && jsxRuntimeExports.jsx(Table.Column, {
                                title: "\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F",
                                render: (dr, Hr) => {
                                  const sr = C ? Hr.created_at : Hr.creation_datetime;
                                  return ia(sr);
                                },
                                sortValue: (dr) => {
                                  const Hr = C ? dr.created_at : dr.creation_datetime;
                                  return new Date(Hr).getTime();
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
              open: !!de,
              onClose: () => he(null),
              children: de && jsxRuntimeExports.jsxs("div", {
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
                            children: de.doper || "\u2014"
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
                              Number(de.sdok || 0).toLocaleString("ru-RU", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                              }),
                              " ",
                              de.val_code || "TJS"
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
                            children: de.txt_pay || "\u2014"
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
                            children: de.txt_ben || "\u2014"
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
                            children: de.trn_acc_code || "\u2014"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        children: [
                          jsxRuntimeExports.jsx("dt", {
                            children: "ID \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438"
                          }),
                          jsxRuntimeExports.jsx("dd", {
                            children: de.id || "\u2014"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        children: [
                          jsxRuntimeExports.jsx("dt", {
                            children: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430"
                          }),
                          jsxRuntimeExports.jsx("dd", {
                            children: de.ord_code || "\u2014"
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
                            children: de.dscr || "\u2014"
                          })
                        ]
                      })
                    ]
                  })
                ]
              })
            }),
            Yt && jsxRuntimeExports.jsx("div", {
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
                      Rr,
                      " \u0437\u0430\u043F\u0438\u0441\u0435\u0439..."
                    ]
                  })
                ]
              })
            }),
            wr && jsxRuntimeExports.jsx(AlertMessage, {
              message: wr.message,
              type: wr.type,
              onClose: () => Tr(null)
            }),
            jsxRuntimeExports.jsx(RepayModal, {
              isOpen: Se,
              onClose: () => je(false),
              onSubmit: xn,
              isLoading: vr,
              creditInfo: pr,
              clientCode: pr == null ? void 0 : pr.clientCode,
              key: String(pr == null ? void 0 : pr.referenceId) + ":" + String(Se)
            }),
            jsxRuntimeExports.jsx(CreditDetailsModal, {
              isOpen: Te,
              onClose: () => Ie(false),
              data: ct,
              isLoading: or
            }),
            jsxRuntimeExports.jsx(GraphModal, {
              isOpen: ke,
              onClose: () => {
                $e(false), it([]), kt("");
              },
              graphData: St,
              isLoading: $t,
              referenceId: Ft
            })
          ]
        })
      ]
    });
  };
}

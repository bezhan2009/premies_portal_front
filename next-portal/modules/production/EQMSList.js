// Recovered from the production release. Shared dependencies are bound once.
export default function bindEQMSList({
  AlertMessage,
  BsArrowDown,
  BsArrowDownUp,
  BsArrowUp,
  EQMSPaymentLogs,
  EqmsPagination,
  FcCancel,
  FcHighPriority,
  FcOk,
  FcProcess,
  Input,
  MdCheckCircle,
  MdPayment,
  Select,
  canPayEQMS,
  createEQMSPaymentsAPI,
  eqmsOperationRow,
  eqmsVisibleHeaders,
  exportEqmsTransactions,
  jsxRuntimeExports,
  matchesEqmsSearch,
  paginateRows,
  reactExports,
  togglePageSelection,
  useFormStore,
  y$1
}) {
  return function EQMSList() {
    const [i, u] = reactExports.useState([]), { data: d, setData: f } = useFormStore(), [p, m] = reactExports.useState("id"), [h, g] = reactExports.useState("desc"), [v, A] = reactExports.useState(false), [b, E] = reactExports.useState(false), [j, w] = reactExports.useState({}), [S, C] = reactExports.useState(""), [_, R] = reactExports.useState(null), [D, T] = reactExports.useState([]), [O, M] = reactExports.useState(1), [H, Y] = reactExports.useState(1), [ee, ne] = reactExports.useState(25), ie = reactExports.useRef(null), se = reactExports.useRef(0), [fe, de] = reactExports.useState(/* @__PURE__ */ new Set()), [he, Ae] = reactExports.useState(null), [ce, oe] = reactExports.useState(/* @__PURE__ */ new Set()), pe = "http://10.65.10.20:7575", ue = "http://10.65.10.20:5000", le = localStorage.getItem("access_token"), ve = reactExports.useMemo(() => createEQMSPaymentsAPI(pe, le), [
      pe,
      le
    ]), [ge, be] = reactExports.useState(false), [Ee, _e] = reactExports.useState([]), [xe, Se] = reactExports.useState(false), [je, Te] = reactExports.useState([]), [Ie, ke] = reactExports.useState(false), [$e, ct] = reactExports.useState((/* @__PURE__ */ new Date()).toISOString().split("T")[0]), [jt, St] = reactExports.useState((/* @__PURE__ */ new Date()).toISOString().split("T")[0]), it = "26202972381810638175", [Ft, kt] = reactExports.useState(false), [pr, Ir] = reactExports.useState(null), [vr, zt] = reactExports.useState(null), [or, _r] = reactExports.useState(false), $t = async () => {
      try {
        _r(true);
        const jr = `${pe}/eqms/balance`, dr = await fetch(jr, {
          method: "GET",
          headers: le ? {
            Authorization: `Bearer ${le}`
          } : void 0
        });
        if (!dr.ok) throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 HTTP ${dr.status}`);
        const Hr = await dr.json();
        zt(Hr.bal);
      } catch (jr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0431\u0430\u043B\u0430\u043D\u0441\u0430:", jr);
      } finally {
        _r(false);
      }
    }, ir = (jr, dr = "success") => {
      R({
        message: jr,
        type: dr
      }), setTimeout(() => R(null), 3500);
    }, Pr = () => {
      const jr = /* @__PURE__ */ new Date(), dr = jr.getHours(), Hr = jr.getMinutes();
      return dr < 17 || dr === 17 && Hr <= 10;
    }, rr = (jr) => {
      if (jr.isPayed !== void 0 && jr.isPayed !== null) return !!jr.isPayed;
      if (!jr.payedAt || jr.payedAt.includes("0001-01-01")) return false;
      try {
        return new Date(jr.payedAt).getFullYear() >= 2e3;
      } catch {
        return false;
      }
    }, wr = (jr) => jr.status === "Paid" || jr.status === "Success" ? "paid" : rr(jr) ? "already_paid" : "pending", Tr = (jr) => {
      if (!jr) return "";
      try {
        const dr = new Date(jr);
        if (isNaN(dr)) return jr;
        if (jr.includes("0001-01-01")) return "\u041D\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043E";
        const Hr = (pn) => String(pn).padStart(2, "0"), sr = dr.getFullYear(), Zr = Hr(dr.getMonth() + 1), fn = Hr(dr.getDate()), tr = Hr(dr.getHours()), fr = Hr(dr.getMinutes()), tn = Hr(dr.getSeconds());
        return `${sr}-${Zr}-${fn} ${tr}:${fr}:${tn}`;
      } catch {
        return jr;
      }
    }, cr = async () => {
      const jr = ++se.current;
      try {
        A(true);
        const dr = (d == null ? void 0 : d.eqms_start_date) || (/* @__PURE__ */ new Date()).toISOString().split("T")[0], Hr = (d == null ? void 0 : d.eqms_end_date) || (/* @__PURE__ */ new Date()).toISOString().split("T")[0], sr = `${pe}/eqms?start_date=${dr}&end_date=${Hr}`, Zr = await fetch(sr, {
          method: "GET",
          headers: le ? {
            Authorization: `Bearer ${le}`
          } : void 0
        });
        if (!Zr.ok) throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 HTTP ${Zr.status}`);
        const fn = await Zr.json();
        if (jr !== se.current) return;
        u(fn || []), ir(`\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E ${fn.length} \u0437\u0430\u043F\u0438\u0441\u0435\u0439`, "success");
      } catch (dr) {
        if (jr !== se.current) return;
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445:", dr), ir("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0435\u0440\u0432\u0435\u0440.", "error"), u([]);
      } finally {
        jr === se.current && A(false);
      }
    }, xr = i.some((jr) => jr.statusCheckPending);
    reactExports.useEffect(() => {
      if (!xr || xe) return;
      let jr = true, dr = false;
      const Hr = setInterval(async () => {
        if (dr) return;
        dr = true;
        const sr = se.current;
        try {
          const Zr = (/* @__PURE__ */ new Date()).toISOString().split("T")[0], fn = await ve.list((d == null ? void 0 : d.eqms_start_date) || Zr, (d == null ? void 0 : d.eqms_end_date) || Zr);
          jr && sr === se.current && Array.isArray(fn) && u(fn);
        } catch (Zr) {
          console.warn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0443\u0441\u044B EQMS:", Zr.message);
        } finally {
          dr = false;
        }
      }, 1e4);
      return () => {
        jr = false, clearInterval(Hr);
      };
    }, [
      xr,
      xe,
      d == null ? void 0 : d.eqms_start_date,
      d == null ? void 0 : d.eqms_end_date,
      ve
    ]);
    const Ur = reactExports.useMemo(() => Array.isArray(i) ? i.filter((jr) => matchesEqmsSearch(jr, S, [
      Tr(jr.payedAt),
      wr(jr) === "pending" ? "\u041D\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043E" : wr(jr) === "already_paid" ? "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0442\u0430\u043C\u043E\u0436\u043D\u0435" : "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E"
    ]) && Object.entries(j).every(([dr, Hr]) => {
      if (!Hr) return true;
      const sr = jr[dr];
      return dr === "payedAt" && Hr === "paid" ? rr(jr) : dr === "payedAt" && Hr === "not_paid" ? !rr(jr) : sr == null ? false : typeof sr == "number" ? String(sr).includes(Hr) : typeof sr == "boolean" ? String(sr).toLowerCase() === Hr.toLowerCase() : typeof sr == "string" ? sr.toLowerCase().includes(String(Hr).toLowerCase()) : false;
    })) : [], [
      i,
      j,
      S
    ]), er = (jr) => {
      p === jr ? g((dr) => dr === "asc" ? "desc" : "asc") : (m(jr), g("asc"));
    }, mr = reactExports.useMemo(() => {
      const jr = [
        ...Ur
      ];
      return jr.sort((dr, Hr) => {
        const sr = dr[p], Zr = Hr[p];
        if (sr == null && Zr == null) return 0;
        if (sr == null) return 1;
        if (Zr == null) return -1;
        const fn = typeof sr == "number" && typeof Zr == "number" ? sr - Zr : String(sr).localeCompare(String(Zr), "ru", {
          numeric: true
        });
        return h === "asc" ? fn : -fn;
      }), jr;
    }, [
      Ur,
      p,
      h
    ]), nr = reactExports.useMemo(() => paginateRows(mr, O, ee), [
      mr,
      O,
      ee
    ]), yr = mr.length > 0 && mr.every((jr) => D.includes(jr.id)), rn = nr.rows.length > 0 && nr.rows.every((jr) => D.includes(jr.id)), mn = !rn && nr.rows.some((jr) => D.includes(jr.id));
    reactExports.useEffect(() => {
      M(1);
    }, [
      j,
      S,
      p,
      h,
      d == null ? void 0 : d.eqms_start_date,
      d == null ? void 0 : d.eqms_end_date
    ]), reactExports.useEffect(() => {
      T((jr) => jr.filter((dr) => Ur.some((Hr) => Hr.id === dr)));
    }, [
      Ur
    ]), reactExports.useEffect(() => {
      M(nr.current), ie.current && (ie.current.scrollTop = 0);
    }, [
      nr.current
    ]);
    const Gn = async (jr) => {
      var _a, _b;
      u((dr) => dr.map((Hr) => Hr.id === jr.id ? {
        ...Hr,
        canPay: false,
        paymentState: "sending",
        statusABS: "\u041E\u0436\u0438\u0434\u0430\u043D\u0438\u0435",
        isPayed: false,
        payedAt: null
      } : Hr));
      try {
        const dr = await ve.send(jr);
        if (!((_a = dr.operation) == null ? void 0 : _a.id) || !((_b = dr.operation) == null ? void 0 : _b.state)) throw new Error("\u041F\u0440\u0438\u0451\u043C \u043F\u043B\u0430\u0442\u0435\u0436\u043A\u0438 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043B\u043E\u0433\u0438 \u0410\u0411\u0421 \u043F\u0435\u0440\u0435\u0434 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0439 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u043E\u0439");
        if (u((Hr) => Hr.map((sr) => sr.id === jr.id ? eqmsOperationRow(sr, dr.operation) : sr)), dr.operation.state === "unknown") throw new Error(dr.operation.technical_error || dr.operation.message || "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D. \u041F\u043E\u0432\u0442\u043E\u0440\u043D\u0430\u044F \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0430 \u0437\u0430\u043F\u0440\u0435\u0449\u0435\u043D\u0430");
        return dr;
      } catch (dr) {
        throw await cr(), dr;
      }
    }, Qn = (jr) => Gn(jr), bn = async (jr) => {
      var _a, _b, _c;
      oe((dr) => /* @__PURE__ */ new Set([
        ...dr,
        jr.id
      ]));
      try {
        const dr = await ve.refresh(jr.id);
        dr.operation && u((Hr) => Hr.map((sr) => sr.id === jr.id ? eqmsOperationRow(sr, dr.operation) : sr)), ir(((_a = dr.operation) == null ? void 0 : _a.technical_error) || ((_b = dr.operation) == null ? void 0 : _b.message) || "\u0421\u0442\u0430\u0442\u0443\u0441 \u043E\u0431\u043D\u043E\u0432\u043B\u0451\u043D", ((_c = dr.operation) == null ? void 0 : _c.technical_error) ? "warning" : "success");
      } catch (dr) {
        ir(dr.message, "error");
      } finally {
        oe((dr) => {
          const Hr = new Set(dr);
          return Hr.delete(jr.id), Hr;
        });
      }
    }, ta = async (jr) => {
      if (!canPayEQMS(jr)) {
        ir("\u041F\u043E\u0432\u0442\u043E\u0440\u043D\u0430\u044F \u043E\u043F\u043B\u0430\u0442\u0430 \u0437\u0430\u043F\u0440\u0435\u0449\u0435\u043D\u0430. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0442\u0430\u0442\u0443\u0441 \u0438 \u043B\u043E\u0433\u0438 \u0410\u0411\u0421", "warning");
        return;
      }
      const dr = wr(jr), Hr = jr.statusABS || "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438";
      if (Hr === "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0410\u0411\u0421") {
        if (dr === "already_paid") {
          ir("\u0422\u0430\u043C\u043E\u0436\u043D\u044F \u0443\u0436\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u0430 \u0440\u0430\u043D\u0435\u0435", "warning");
          return;
        }
        if (dr === "paid") {
          ir("\u041E\u043F\u043B\u0430\u0442\u0430 \u0443\u0436\u0435 \u0431\u044B\u043B\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430 (\u0441\u0442\u0430\u0442\u0443\u0441 Success)", "info");
          return;
        }
      }
      if (Hr === "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438" && dr === "already_paid") {
        ir("\u041E\u043F\u043B\u0430\u0442\u0430 \u0443\u0436\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430 \u0438 \u043E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F \u043E\u0442 \u0410\u0411\u0421. \u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u043F\u043E\u0434\u043E\u0436\u0434\u0438\u0442\u0435.", "warning");
        return;
      }
      Ir(jr), kt(true);
    }, ia = async () => {
      if (!pr) return;
      kt(false);
      const jr = pr;
      Ir(null), de((dr) => /* @__PURE__ */ new Set([
        ...dr,
        jr.id
      ]));
      try {
        Pr() ? (await Qn(jr, 0), ir("\u041F\u043B\u0430\u0442\u0435\u0436\u043A\u0430 \u043F\u0440\u0438\u043D\u044F\u0442\u0430 \u043A \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0435. \u041E\u0436\u0438\u0434\u0430\u0435\u043C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F \u0410\u0411\u0421.", "success")) : (await Gn(jr), ir("\u041F\u043B\u0430\u0442\u0435\u0436\u043A\u0430 \u043F\u0440\u0438\u043D\u044F\u0442\u0430 \u043A \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0435. \u041E\u0436\u0438\u0434\u0430\u0435\u043C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F \u0410\u0411\u0421.", "success")), setTimeout(() => cr(), 1e3);
      } catch (dr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043E\u043F\u043B\u0430\u0442\u044B:", dr);
        const Hr = (dr == null ? void 0 : dr.message) || "";
        Hr.toLowerCase().includes("\u0443\u0436\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u0430") || Hr.toLowerCase().includes("already_paid") || Hr.toLowerCase().includes("already paid") ? (ir("\u041E\u043F\u043B\u0430\u0442\u0430 \u0443\u0436\u0435 \u0431\u044B\u043B\u0430 \u043F\u0440\u043E\u0432\u0435\u0434\u0435\u043D\u0430 \u0438\u043B\u0438 \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0432 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0435. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0441\u0442\u0430\u0442\u0443\u0441\u0430.", "warning"), setTimeout(() => cr(), 1500)) : Pr() ? ir(`\u041F\u043B\u0430\u0442\u0435\u0436 \u0441 ID ${jr.id} \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D: ${Hr}`, "error") : ir(Hr || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043E\u043F\u043B\u0430\u0442\u0443", "error");
      } finally {
        de((dr) => {
          const Hr = new Set(dr);
          return Hr.delete(jr.id), Hr;
        });
      }
    }, la = () => {
      kt(false), Ir(null);
    }, oa = async () => {
      const jr = mr.filter((dr) => D.includes(dr.id) && canPayEQMS(dr));
      if (jr.length === 0) {
        ir("\u041D\u0435\u0442 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0445 \u043D\u0435\u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u044B\u0445 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u0434\u043B\u044F \u043E\u043F\u043B\u0430\u0442\u044B", "warning");
        return;
      }
      _e(jr), be(true);
    }, Ja = async (jr) => {
      de((fn) => /* @__PURE__ */ new Set([
        ...fn,
        ...jr.map((tr) => tr.id)
      ]));
      let dr = 0, Hr = [];
      const sr = 150, Zr = 1e4;
      try {
        for (let tr = 0; tr < jr.length; tr += sr) {
          const tn = jr.slice(tr, tr + sr).map(async (pn) => {
            try {
              Pr() ? await Qn(pn, 0) : await Gn(pn), dr++;
            } catch (zr) {
              Hr.push({
                id: pn.id,
                error: zr.message
              });
            }
          });
          await Promise.all(tn), tr + sr < jr.length && await new Promise((pn) => setTimeout(pn, Zr));
        }
        const fn = `\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E \u043D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443: ${dr}. \u041E\u0448\u0438\u0431\u043E\u043A: ${Hr.length}.`;
        ir(fn, Hr.length === 0 ? "success" : "warning"), Hr.length > 0 && console.error("\u041E\u0448\u0438\u0431\u043A\u0438 \u043E\u043F\u043B\u0430\u0442\u044B:", Hr), setTimeout(() => cr(), 1e3);
      } catch {
        ir("\u041A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u043E\u0448\u0438\u0431\u043A\u0430 \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u043C\u0430\u0441\u0441\u043E\u0432\u043E\u0439 \u043E\u043F\u043B\u0430\u0442\u044B", "error");
      } finally {
        de((fn) => {
          const tr = new Set(fn);
          return jr.forEach((fr) => tr.delete(fr.id)), tr;
        });
      }
    }, Va = () => {
      be(false), Ja(Ee), _e([]);
    }, Ca = () => {
      be(false), _e([]);
    }, wa = () => {
      try {
        const jr = mr.filter((tr) => D.includes(tr.id));
        if (jr.length === 0) {
          ir("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u0437\u0430\u043F\u0438\u0441\u044C \u0434\u043B\u044F \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0438", "error");
          return;
        }
        const dr = D.length === mr.length && mr.length > 0, Hr = (d == null ? void 0 : d.eqms_start_date) || "", sr = (d == null ? void 0 : d.eqms_end_date) || "", Zr = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10).replace(/-/g, ""), fn = dr ? `EQMS_Report_${Hr}_to_${sr}.xlsx` : `EQMS_Report_${Zr}.xlsx`;
        exportEqmsTransactions(jr, fn), ir(`\u0424\u0430\u0439\u043B \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0432\u044B\u0433\u0440\u0443\u0436\u0435\u043D (${jr.length} \u0437\u0430\u043F\u0438\u0441\u0435\u0439)`, "success"), T([]);
      } catch (jr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0438:", jr), ir(`\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0438: ${jr.message}`, "error");
      }
    }, Xe = (jr, dr) => {
      T(dr ? (Hr) => [
        .../* @__PURE__ */ new Set([
          ...Hr,
          jr
        ])
      ] : (Hr) => Hr.filter((sr) => sr !== jr));
    }, Sr = () => {
      if (yr) T([]);
      else {
        const jr = mr.map((dr) => dr.id);
        T(jr);
      }
    }, Yr = () => {
      const jr = mr.filter((dr) => (wr(dr) === "pending" || dr.statusABS !== "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0410\u0411\u0421") && (dr.status || "").toLowerCase() === "success").map((dr) => dr.id);
      T(jr);
    }, Fr = () => {
      const jr = mr.filter((dr) => wr(dr) !== "pending" && dr.statusABS === "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0410\u0411\u0421" && (dr.status || "").toLowerCase() === "success").map((dr) => dr.id);
      T(jr);
    }, xn = {
      id: "ID",
      status: "\u0421\u0442\u0430\u0442\u0443\u0441 \u043F\u043B\u0430\u0442\u0435\u0436\u0430",
      amount: "\u0421\u0443\u043C\u043C\u0430",
      docId: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430",
      transactionId: "\u041D\u043E\u043C\u0435\u0440 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0439",
      date: "\u0414\u0430\u0442\u0430",
      type_id: "\u0422\u0438\u043F",
      emailToBeNotified: "\u041F\u043E\u0447\u0442\u0430",
      meanOfPayment: "\u0422\u0438\u043F \u043F\u043B\u0430\u0442\u0435\u0436\u0430",
      bankCode: "\u0411\u0418\u041A",
      payerINN: "\u0418\u041D\u041D \u043F\u043B\u0430\u0442\u0435\u043B\u044C\u0449\u0438\u043A\u0430",
      payerName: "\u0418\u043C\u044F \u043F\u043B\u0430\u0442\u0435\u043B\u044C\u0449\u0438\u043A\u0430",
      payerBankName: "\u0411\u0430\u043D\u043A \u043F\u043B\u0430\u0442\u0435\u043B\u044C\u0449\u0438\u043A\u0430",
      payerBankCode: "\u0411\u0418\u041A \u0431\u0430\u043D\u043A\u0430 \u043F\u043B\u0430\u0442\u0435\u043B\u044C\u0449\u0438\u043A\u0430",
      payerAcc: "\u041D\u043E\u043C\u0435\u0440 \u0441\u0447\u0435\u0442\u0430",
      recINN: "\u0418\u041D\u041D \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044F",
      recName: "\u0418\u043C\u044F \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044F",
      recBankName: "\u0411\u0430\u043D\u043A \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044F",
      recBankCode: "\u041A\u043E\u0434 \u0431\u0430\u043D\u043A\u0430 \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044F",
      recAcc: "recAcc",
      statusABS: "\u0421\u0442\u0430\u0442\u0443\u0441 \u0432 \u0410\u0411\u0421"
    }, lr = reactExports.useMemo(() => {
      if (mr.length === 0) return [];
      const jr = mr[0], dr = eqmsVisibleHeaders(jr), Hr = [];
      return dr.includes("id") && Hr.push("id"), dr.includes("amount") && Hr.push("amount"), dr.includes("status") && Hr.push("status"), dr.includes("statusABS") && Hr.push("statusABS"), dr.forEach((sr) => {
        sr !== "id" && sr !== "amount" && sr !== "status" && sr !== "statusABS" && Hr.push(sr);
      }), Hr;
    }, [
      mr
    ]), Nr = mr.filter((jr) => D.includes(jr.id)).length, Yt = reactExports.useMemo(() => mr.filter((jr) => wr(jr) !== "pending").length, [
      mr
    ]), ar = reactExports.useMemo(() => mr.filter((jr) => D.includes(jr.id)).reduce((jr, dr) => jr + (dr.amount || 0), 0), [
      mr,
      D
    ]);
    reactExports.useEffect(() => {
      if (!(d == null ? void 0 : d.eqms_start_date) || !(d == null ? void 0 : d.eqms_end_date)) {
        const jr = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
        f("eqms_start_date", jr), f("eqms_end_date", jr);
      }
    }, []), reactExports.useEffect(() => {
      (d == null ? void 0 : d.eqms_start_date) && (d == null ? void 0 : d.eqms_end_date) && (cr(), $t());
    }, [
      d == null ? void 0 : d.eqms_start_date,
      d == null ? void 0 : d.eqms_end_date
    ]);
    const Rr = (jr) => {
      if (!jr) return "";
      const [dr, Hr, sr] = jr.split("-");
      return `${sr}.${Hr}.${dr}`;
    }, Mr = async () => {
      ke(true);
      const jr = Rr($e), dr = Rr(jt), Hr = `${ue}/account/operations?startDate=${jr}&endDate=${dr}&accountNumber=${it}`;
      try {
        const sr = await fetch(Hr, {
          method: "GET",
          headers: le ? {
            Authorization: `Bearer ${le}`
          } : void 0
        });
        if (!sr.ok) throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 HTTP ${sr.status}`);
        const Zr = await sr.json();
        Te(Zr || []), Y(1), Se(true), ir(`\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E ${Zr.length} \u0434\u043D\u0435\u0439 \u0441 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u044F\u043C\u0438`, "success");
      } catch (sr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0432\u044B\u043F\u0438\u0441\u043A\u0438:", sr), ir("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0432\u044B\u043F\u0438\u0441\u043A\u0438. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0435\u0440\u0432\u0435\u0440.", "error"), Te([]);
      } finally {
        ke(false);
      }
    }, Cn = reactExports.useMemo(() => je.flatMap((jr) => jr.Transactions.map((dr) => ({
      ...dr,
      doper: jr.DOPER,
      kurs: jr.Kurs,
      sumBalOut: jr.SumBalOut,
      sumMovD: jr.SumMovD,
      sumMovC: jr.SumMovC,
      sumMovDN: jr.SumMovDN,
      sumMovCN: jr.SumMovCN,
      transactionsCount: jr.TransactionsCount
    }))), [
      je
    ]), Rn = paginateRows(Cn, H, ee);
    return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {
      children: jsxRuntimeExports.jsxs("div", {
        className: "page-content-wrapper content-page eqms-page",
        children: [
          jsxRuntimeExports.jsx("div", {
            className: "applications-list",
            style: {
              flexDirection: "column",
              gap: "20px",
              height: "auto"
            },
            children: jsxRuntimeExports.jsxs("main", {
              children: [
                jsxRuntimeExports.jsxs("div", {
                  className: "eqms-title",
                  children: [
                    jsxRuntimeExports.jsx("h1", {
                      children: "\u041F\u043B\u0430\u0442\u0435\u0436\u0438 EQMS"
                    }),
                    jsxRuntimeExports.jsx("span", {
                      children: "\u0422\u0430\u043C\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u043F\u043B\u0430\u0442\u0435\u0436\u0438 \u0438 \u0441\u0442\u0430\u0442\u0443\u0441\u044B \u0410\u0411\u0421"
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "my-applications-header eqms-toolbar",
                  children: [
                    jsxRuntimeExports.jsxs("div", {
                      className: "eqms-toolbar__actions",
                      children: [
                        !xe && jsxRuntimeExports.jsx("button", {
                          className: b ? "Unloading" : "filter-toggle",
                          onClick: () => E(!b),
                          children: "\u0424\u0438\u043B\u044C\u0442\u0440\u044B"
                        }),
                        !xe && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                          children: [
                            jsxRuntimeExports.jsx("button", {
                              className: "Unloading",
                              onClick: wa,
                              disabled: v || Nr === 0,
                              children: "\u0412\u044B\u0433\u0440\u0443\u0437\u043A\u0430 EQMS"
                            }),
                            jsxRuntimeExports.jsx("button", {
                              className: "save",
                              onClick: oa,
                              disabled: v || Nr === 0 || fe.size > 0,
                              children: "\u041E\u043F\u043B\u0430\u0442\u0438\u0442\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435"
                            }),
                            jsxRuntimeExports.jsx("button", {
                              className: yr ? "selectAll-toggle" : "",
                              onClick: Sr,
                              disabled: v || mr.length === 0,
                              title: "\u0412\u044B\u0431\u043E\u0440 \u0432\u0441\u0435\u0445 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u043F\u043E \u0442\u0435\u043A\u0443\u0449\u0438\u043C \u0444\u0438\u043B\u044C\u0442\u0440\u0430\u043C \u043D\u0430 \u0432\u0441\u0435\u0445 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430\u0445",
                              children: yr ? "\u0421\u043D\u044F\u0442\u044C \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0435" : "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435 \u0437\u0430\u043F\u0438\u0441\u0438"
                            }),
                            jsxRuntimeExports.jsx("button", {
                              className: "edit",
                              onClick: Yr,
                              disabled: v,
                              children: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435 \u043D\u0435\u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u044B\u0435"
                            }),
                            jsxRuntimeExports.jsx("button", {
                              className: "save",
                              onClick: Fr,
                              disabled: v,
                              children: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u044B\u0435"
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx("button", {
                          className: "Unloading",
                          onClick: Mr,
                          disabled: Ie,
                          children: "\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432\u044B\u043F\u0438\u0441\u043A\u0443 \u0441 \u0410\u0411\u0421"
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "eqms-toolbar__summary",
                      children: [
                        !xe && jsxRuntimeExports.jsxs("div", {
                          className: "selection-stats-card",
                          children: [
                            jsxRuntimeExports.jsxs("div", {
                              className: "stat",
                              children: [
                                jsxRuntimeExports.jsx("span", {
                                  className: "label",
                                  children: "\u0412\u044B\u0431\u0440\u0430\u043D\u043E"
                                }),
                                jsxRuntimeExports.jsx("strong", {
                                  className: "value",
                                  children: Nr
                                })
                              ]
                            }),
                            jsxRuntimeExports.jsx("div", {
                              className: "divider"
                            }),
                            jsxRuntimeExports.jsxs("div", {
                              className: "stat",
                              children: [
                                jsxRuntimeExports.jsx("span", {
                                  className: "label",
                                  children: "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432\u0441\u0435\u0433\u043E"
                                }),
                                jsxRuntimeExports.jsx("strong", {
                                  className: "value paid",
                                  children: Yt
                                })
                              ]
                            }),
                            jsxRuntimeExports.jsx("div", {
                              className: "divider"
                            }),
                            jsxRuntimeExports.jsxs("div", {
                              className: "stat highlight",
                              children: [
                                jsxRuntimeExports.jsx("span", {
                                  className: "label",
                                  children: "\u0421\u0443\u043C\u043C\u0430 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0445"
                                }),
                                jsxRuntimeExports.jsxs("strong", {
                                  className: "value amount",
                                  children: [
                                    ar.toLocaleString("ru-RU"),
                                    " \u0421"
                                  ]
                                })
                              ]
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          className: "customs-balance-card",
                          style: {
                            background: "var(--bg-card, #ffffff)",
                            color: "var(--text-color, #111827)",
                            padding: "8px 16px",
                            borderRadius: "8px",
                            border: "1px solid var(--border-color, #e5e7eb)",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-end",
                            minWidth: "200px"
                          },
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              style: {
                                fontSize: "11px",
                                color: "var(--text-muted, #6b7280)",
                                textTransform: "uppercase",
                                letterSpacing: "0.5px"
                              },
                              children: "\u0411\u0430\u043B\u0430\u043D\u0441 \u0441\u0447\u0435\u0442\u0430 \u0442\u0430\u043C\u043E\u0436\u043D\u0438"
                            }),
                            jsxRuntimeExports.jsx("strong", {
                              style: {
                                fontSize: "18px",
                                fontWeight: "600",
                                marginTop: "2px",
                                color: "#10b981"
                              },
                              children: or ? "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430..." : vr !== null ? `${Number(vr).toLocaleString("ru-RU", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                              })} TJS` : "\u2014"
                            })
                          ]
                        })
                      ]
                    })
                  ]
                }),
                b && !xe && jsxRuntimeExports.jsxs("div", {
                  className: "filters animate-slideIn",
                  children: [
                    jsxRuntimeExports.jsx("input", {
                      placeholder: "ID",
                      value: j.id || "",
                      onChange: (jr) => w((dr) => ({
                        ...dr,
                        id: jr.target.value
                      }))
                    }),
                    jsxRuntimeExports.jsx("input", {
                      placeholder: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430",
                      value: j.docId || "",
                      onChange: (jr) => w((dr) => ({
                        ...dr,
                        docId: jr.target.value
                      }))
                    }),
                    jsxRuntimeExports.jsx("input", {
                      placeholder: "\u041D\u043E\u043C\u0435\u0440 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438",
                      value: j.transactionId || "",
                      onChange: (jr) => w((dr) => ({
                        ...dr,
                        transactionId: jr.target.value
                      }))
                    }),
                    jsxRuntimeExports.jsx("input", {
                      placeholder: "\u0418\u043C\u044F \u043F\u043B\u0430\u0442\u0435\u043B\u044C\u0449\u0438\u043A\u0430",
                      value: j.payerName || "",
                      onChange: (jr) => w((dr) => ({
                        ...dr,
                        payerName: jr.target.value
                      }))
                    }),
                    jsxRuntimeExports.jsx("input", {
                      placeholder: "\u0418\u043C\u044F \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044F",
                      value: j.recName || "",
                      onChange: (jr) => w((dr) => ({
                        ...dr,
                        recName: jr.target.value
                      }))
                    }),
                    jsxRuntimeExports.jsx(Select, {
                      onChange: (jr) => w((dr) => ({
                        ...dr,
                        status: jr
                      })),
                      value: j.status,
                      options: [
                        {
                          value: "",
                          label: "\u0421\u0442\u0430\u0442\u0443\u0441"
                        },
                        {
                          value: "Pending",
                          label: "Pending"
                        },
                        {
                          value: "Success",
                          label: "Success"
                        },
                        {
                          value: "Failed",
                          label: "Failed"
                        }
                      ]
                    }),
                    jsxRuntimeExports.jsx(Select, {
                      onChange: (jr) => w((dr) => ({
                        ...dr,
                        payedAt: jr
                      })),
                      value: j.payedAt,
                      options: [
                        {
                          value: "",
                          label: "\u0421\u0442\u0430\u0442\u0443\u0441 \u043E\u043F\u043B\u0430\u0442\u044B"
                        },
                        {
                          value: "paid",
                          label: "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E"
                        },
                        {
                          value: "not_paid",
                          label: "\u041D\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043E"
                        }
                      ]
                    }),
                    jsxRuntimeExports.jsx("input", {
                      placeholder: "\u0421\u0443\u043C\u043C\u0430",
                      value: j.amount || "",
                      type: "number",
                      onChange: (jr) => w((dr) => ({
                        ...dr,
                        amount: jr.target.value
                      }))
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "my-applications-sub-header",
                  children: [
                    !xe && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          children: [
                            "\u0421",
                            " ",
                            jsxRuntimeExports.jsx(Input, {
                              type: "date",
                              onChange: (jr) => f("eqms_start_date", jr),
                              value: (d == null ? void 0 : d.eqms_start_date) || "",
                              style: {
                                width: "150px"
                              },
                              id: "eqms_start_date"
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          children: [
                            "\u041F\u043E",
                            " ",
                            jsxRuntimeExports.jsx(Input, {
                              type: "date",
                              onChange: (jr) => f("eqms_end_date", jr),
                              value: (d == null ? void 0 : d.eqms_end_date) || "",
                              style: {
                                width: "150px"
                              },
                              id: "eqms_end_date"
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("label", {
                          className: "eqms-global-search",
                          children: [
                            "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0432\u0441\u0435\u043C \u043F\u043E\u043B\u044F\u043C",
                            jsxRuntimeExports.jsx("input", {
                              type: "search",
                              value: S,
                              onChange: (jr) => C(jr.target.value),
                              placeholder: "\u0412\u0441\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u0437\u0430 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u0434\u0430\u0442\u044B"
                            })
                          ]
                        })
                      ]
                    }),
                    xe && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          children: [
                            "\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u0430\u044F \u0434\u0430\u0442\u0430 \u0434\u043B\u044F \u0432\u044B\u043F\u0438\u0441\u043A\u0438:",
                            " ",
                            jsxRuntimeExports.jsx(Input, {
                              type: "date",
                              onChange: (jr) => ct(jr),
                              value: $e,
                              style: {
                                width: "150px"
                              }
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          children: [
                            "\u041A\u043E\u043D\u0435\u0447\u043D\u0430\u044F \u0434\u0430\u0442\u0430 \u0434\u043B\u044F \u0432\u044B\u043F\u0438\u0441\u043A\u0438:",
                            " ",
                            jsxRuntimeExports.jsx(Input, {
                              type: "date",
                              onChange: (jr) => St(jr),
                              value: jt,
                              style: {
                                width: "150px"
                              }
                            })
                          ]
                        })
                      ]
                    })
                  ]
                }),
                jsxRuntimeExports.jsx("div", {
                  className: "my-applications-content eqms-table-scroll",
                  ref: ie,
                  tabIndex: 0,
                  role: "region",
                  "aria-label": "\u0422\u0430\u0431\u043B\u0438\u0446\u0430 \u043F\u043B\u0430\u0442\u0435\u0436\u0435\u0439 \u2014 \u043F\u0440\u043E\u043A\u0440\u0443\u0442\u043A\u0430 \u043F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438",
                  style: {
                    position: "relative"
                  },
                  children: xe ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                    children: [
                      jsxRuntimeExports.jsx("button", {
                        style: {
                          backgroundColor: "#2566e8",
                          color: "#fff",
                          border: "none",
                          padding: "8px 16px",
                          borderRadius: "10px",
                          cursor: "pointer",
                          fontSize: "14px"
                        },
                        onClick: () => Se(false),
                        children: "\u041D\u0430\u0437\u0430\u0434 \u043A \u0441\u043F\u0438\u0441\u043A\u0443 EQMS"
                      }),
                      Ie ? jsxRuntimeExports.jsx("div", {
                        style: {
                          textAlign: "center",
                          padding: "2rem"
                        },
                        children: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0432\u044B\u043F\u0438\u0441\u043A\u0438..."
                      }) : Cn.length === 0 ? jsxRuntimeExports.jsx("div", {
                        style: {
                          textAlign: "center",
                          padding: "2rem",
                          color: "gray"
                        },
                        children: "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u0434\u043B\u044F \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F \u0432 \u0432\u044B\u043F\u0438\u0441\u043A\u0435"
                      }) : jsxRuntimeExports.jsxs("table", {
                        "data-flex-ignore": "true",
                        children: [
                          jsxRuntimeExports.jsx("thead", {
                            children: jsxRuntimeExports.jsxs("tr", {
                              children: [
                                jsxRuntimeExports.jsx("th", {
                                  children: "\u0414\u0430\u0442\u0430 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438 (DOPER)"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "\u0414\u0430\u0442\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 (DOCDOPER)"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "\u0412\u0440\u0435\u043C\u044F (EXECDT)"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 (TXTDSCR)"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "\u0414\u0435\u0431\u0435\u0442 (MOVD)"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "\u041A\u0440\u0435\u0434\u0438\u0442 (MOVC)"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "\u0411\u0430\u043B\u0430\u043D\u0441 \u043D\u0430 \u043A\u043E\u043D\u0435\u0446 (SumBalOut)"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "\u0412\u0430\u043B\u044E\u0442\u043D\u0430\u044F \u0434\u0430\u0442\u0430 (DVAL)"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "\u0420\u0435\u0444\u0435\u0440\u0435\u043D\u0441 (REFER)"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 (NUMDOC)"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "\u041A\u043B\u0438\u0435\u043D\u0442 \u043A\u043E\u0440\u0440\u0435\u0441\u043F\u043E\u043D\u0434\u0435\u043D\u0442 (CLIENTCOR)"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "\u0421\u0447\u0435\u0442 \u043A\u043E\u0440\u0440\u0435\u0441\u043F\u043E\u043D\u0434\u0435\u043D\u0442 (ACCCOR)"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "\u0411\u0430\u043D\u043A \u043A\u043E\u0440\u0440\u0435\u0441\u043F\u043E\u043D\u0434\u0435\u043D\u0442 (NAMEBCR)"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "\u041A\u0443\u0440\u0441 (kurs)"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "PDepID"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "PID"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "KSOCODE"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "BNKKOR"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "JCODEBE"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "JRNNCR"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "MOVDN"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "MOVCN"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "CODEBCR"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "KNP"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "CODEBC"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "TXT_HEAD"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "TXT_BUCH"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "CMSFL"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "PARENT_REFER"
                                }),
                                jsxRuntimeExports.jsx("th", {
                                  children: "KURS_ISP"
                                })
                              ]
                            })
                          }),
                          jsxRuntimeExports.jsx("tbody", {
                            children: Rn.rows.map((jr, dr) => jsxRuntimeExports.jsxs("tr", {
                              children: [
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.doper || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.DOCDOPER || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.EXECDT || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.TXTDSCR || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.MOVD || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.MOVC || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.sumBalOut || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.DVAL || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.REFER || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.NUMDOC || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.CLIENTCOR || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.ACCCOR || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.NAMEBCR || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.kurs || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.PDepID || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.PID || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.KSOCODE || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.BNKKOR || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.JCODEBE || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.JRNNCR || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.MOVDN || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.MOVCN || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.CODEBCR || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.KNP || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.CODEBC || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.TXT_HEAD || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.TXT_BUCH || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.CMSFL || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.PARENT_REFER || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jr.KURS_ISP || "N/A"
                                })
                              ]
                            }, dr))
                          })
                        ]
                      })
                    ]
                  }) : v ? jsxRuntimeExports.jsx("div", {
                    style: {
                      textAlign: "center",
                      padding: "2rem"
                    },
                    children: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430..."
                  }) : mr.length === 0 ? jsxRuntimeExports.jsx("div", {
                    style: {
                      textAlign: "center",
                      padding: "2rem",
                      color: "gray"
                    },
                    children: "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u0434\u043B\u044F \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F"
                  }) : jsxRuntimeExports.jsxs("table", {
                    className: "eqms-table",
                    "data-flex-ignore": "true",
                    children: [
                      jsxRuntimeExports.jsx("thead", {
                        children: jsxRuntimeExports.jsxs("tr", {
                          children: [
                            jsxRuntimeExports.jsx("th", {
                              className: "eqms-th eqms-th--checkbox",
                              children: jsxRuntimeExports.jsx("input", {
                                type: "checkbox",
                                className: "custom-checkbox",
                                "aria-label": "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435 \u0437\u0430\u043F\u0438\u0441\u0438 \u043D\u0430 \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435",
                                checked: rn,
                                ref: (jr) => {
                                  jr && (jr.indeterminate = mn);
                                },
                                onChange: () => T((jr) => togglePageSelection(jr, nr.rows))
                              })
                            }),
                            lr.map((jr) => jsxRuntimeExports.jsxs("th", {
                              className: `eqms-th eqms-th--sortable${p === jr ? " eqms-th--active" : ""}`,
                              onClick: () => er(jr),
                              "aria-sort": p === jr ? h === "asc" ? "ascending" : "descending" : "none",
                              tabIndex: 0,
                              onKeyDown: (dr) => {
                                (dr.key === "Enter" || dr.key === " ") && (dr.preventDefault(), er(jr));
                              },
                              children: [
                                jsxRuntimeExports.jsx("span", {
                                  className: "eqms-th__label",
                                  children: xn[jr] || jr
                                }),
                                jsxRuntimeExports.jsx("span", {
                                  className: "eqms-th__icon",
                                  children: p === jr ? h === "asc" ? jsxRuntimeExports.jsx(BsArrowUp, {}) : jsxRuntimeExports.jsx(BsArrowDown, {}) : jsxRuntimeExports.jsx(BsArrowDownUp, {
                                    className: "eqms-th__icon--idle"
                                  })
                                })
                              ]
                            }, jr)),
                            jsxRuntimeExports.jsx("th", {
                              className: "eqms-th",
                              children: "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432"
                            }),
                            jsxRuntimeExports.jsx("th", {
                              className: "eqms-th active-table",
                              children: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F"
                            })
                          ]
                        })
                      }),
                      jsxRuntimeExports.jsx("tbody", {
                        children: nr.rows.map((jr) => {
                          const dr = wr(jr), Hr = dr === "already_paid" || dr === "paid", sr = fe.has(jr.id), Zr = jr.statusABS || "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438", fn = Zr === "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0410\u0411\u0421" ? "rgba(39, 174, 96, 0.15)" : Zr === "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438" && Hr ? "rgba(245, 158, 11, 0.05)" : "transparent";
                          return jsxRuntimeExports.jsxs("tr", {
                            style: {
                              backgroundColor: fn
                            },
                            children: [
                              jsxRuntimeExports.jsx("td", {
                                children: jsxRuntimeExports.jsx("input", {
                                  type: "checkbox",
                                  className: "custom-checkbox",
                                  "aria-label": `\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C ${jr.id}`,
                                  checked: D.includes(jr.id),
                                  onChange: (tr) => Xe(jr.id, tr.target.checked)
                                })
                              }),
                              lr.map((tr) => {
                                let fr = jr[tr];
                                if (tr.includes("date") || tr.includes("Date") || tr === "date" || tr === "docDate" || tr === "dateVal" || tr === "dataOpr") fr = Tr(fr);
                                else if (tr === "resiFlg") fr = fr ? "\u0414\u0430" : "\u041D\u0435\u0442";
                                else if (tr === "statusABS") {
                                  const tn = jr.statusABS || "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438", pn = jr.errorMsg;
                                  let zr = "orange", wn = jsxRuntimeExports.jsx(FcProcess, {
                                    style: {
                                      fontSize: 22
                                    }
                                  });
                                  return tn === "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0410\u0411\u0421" ? (zr = "green", wn = jsxRuntimeExports.jsx(FcOk, {
                                    style: {
                                      fontSize: 22
                                    }
                                  })) : tn === "\u041E\u0448\u0438\u0431\u043A\u0430 \u0410\u0411\u0421" && (zr = "red", wn = jsxRuntimeExports.jsx(FcCancel, {
                                    style: {
                                      fontSize: 22
                                    }
                                  })), jsxRuntimeExports.jsx("td", {
                                    children: jsxRuntimeExports.jsxs("div", {
                                      style: {
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "flex-start",
                                        gap: "4px"
                                      },
                                      children: [
                                        jsxRuntimeExports.jsxs("div", {
                                          style: {
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "10px"
                                          },
                                          children: [
                                            wn,
                                            jsxRuntimeExports.jsx("span", {
                                              style: {
                                                color: zr,
                                                fontWeight: "500"
                                              },
                                              children: tn
                                            })
                                          ]
                                        }),
                                        pn && tn === "\u041E\u0448\u0438\u0431\u043A\u0430 \u0410\u0411\u0421" && jsxRuntimeExports.jsxs("small", {
                                          style: {
                                            color: "red",
                                            display: "block",
                                            marginTop: "2px",
                                            maxWidth: "200px",
                                            wordBreak: "break-word",
                                            fontSize: "11px",
                                            opacity: 0.9
                                          },
                                          children: [
                                            "\u041E\u0448\u0438\u0431\u043A\u0430: ",
                                            pn
                                          ]
                                        })
                                      ]
                                    })
                                  }, tr);
                                } else if (tr === "status") return jsxRuntimeExports.jsx("td", {
                                  children: jr.status === "pending" ? jsxRuntimeExports.jsxs("div", {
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
                                        children: "Pending"
                                      })
                                    ]
                                  }) : jr.status === "success" ? jsxRuntimeExports.jsxs("div", {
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
                                        children: "Success"
                                      })
                                    ]
                                  }) : jr.status === "failed" ? jsxRuntimeExports.jsxs("div", {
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
                                        children: "Failed"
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
                                        children: jr.status
                                      })
                                    ]
                                  })
                                }, tr);
                                return jsxRuntimeExports.jsx("td", {
                                  children: fr
                                }, tr);
                              }),
                              jsxRuntimeExports.jsx("td", {
                                children: jsxRuntimeExports.jsxs("div", {
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "10px",
                                    color: Hr ? "green" : "gray",
                                    fontWeight: Hr ? "500" : "normal"
                                  },
                                  children: [
                                    Hr && jsxRuntimeExports.jsx(FcOk, {
                                      style: {
                                        fontSize: 22
                                      }
                                    }),
                                    jsxRuntimeExports.jsx("br", {}),
                                    jsxRuntimeExports.jsx("small", {
                                      style: {
                                        opacity: 0.7
                                      },
                                      children: Tr(jr.payedAt)
                                    })
                                  ]
                                })
                              }),
                              jsxRuntimeExports.jsxs("td", {
                                className: "active-table",
                                children: [
                                  jsxRuntimeExports.jsx("button", {
                                    className: `pay-button ${Hr && Zr === "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0410\u0411\u0421" ? "paid" : ""}`,
                                    onClick: () => jr.status === "success" ? ta(jr) : y$1.error("\u0422\u0430\u043C\u043E\u0436\u043D\u044F \u043D\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u0430"),
                                    disabled: sr || !canPayEQMS(jr),
                                    title: Hr && Zr === "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438" ? "\u041E\u043F\u043B\u0430\u0442\u0430 \u0443\u0436\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430, \u043E\u0436\u0438\u0434\u0430\u0435\u043C \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F \u0410\u0411\u0421" : void 0,
                                    style: {
                                      padding: "8px 12px",
                                      borderRadius: "6px",
                                      border: "none",
                                      cursor: jr.status !== "success" || Hr && (Zr === "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0410\u0411\u0421" || Zr === "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438") || sr ? "not-allowed" : "pointer",
                                      opacity: sr || Hr && (Zr === "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0410\u0411\u0421" || Zr === "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438") ? 0.6 : 1,
                                      color: "var(--text-color)",
                                      fontWeight: "500",
                                      transition: "all 0.2s",
                                      minWidth: "120px",
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      gap: "8px"
                                    },
                                    children: sr ? jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {
                                      children: "\u041E\u043F\u043B\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F..."
                                    }) : Hr && Zr === "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0410\u0411\u0421" ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                                      children: [
                                        jsxRuntimeExports.jsx(MdCheckCircle, {
                                          size: 24,
                                          color: "green"
                                        }),
                                        "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E"
                                      ]
                                    }) : Hr && Zr === "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438" ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                                      children: [
                                        jsxRuntimeExports.jsx(MdPayment, {
                                          size: 24,
                                          color: "orange"
                                        }),
                                        "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u0410\u0411\u0421..."
                                      ]
                                    }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                                      children: [
                                        jsxRuntimeExports.jsx(MdPayment, {
                                          size: 24
                                        }),
                                        "\u041E\u043F\u043B\u0430\u0442\u0438\u0442\u044C"
                                      ]
                                    })
                                  }),
                                  jsxRuntimeExports.jsx("button", {
                                    type: "button",
                                    onClick: () => Ae(jr),
                                    style: {
                                      display: "block",
                                      marginTop: 6
                                    },
                                    children: "\u041B\u043E\u0433\u0438 \u0410\u0411\u0421"
                                  }),
                                  jr.absReference && jsxRuntimeExports.jsx("button", {
                                    type: "button",
                                    disabled: ce.has(jr.id),
                                    onClick: () => bn(jr),
                                    style: {
                                      display: "block",
                                      marginTop: 6
                                    },
                                    children: ce.has(jr.id) ? "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430..." : "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0443\u0441 \u0432 \u0410\u0411\u0421"
                                  })
                                ]
                              })
                            ]
                          }, jr.id);
                        })
                      })
                    ]
                  })
                }),
                jsxRuntimeExports.jsx(EqmsPagination, {
                  page: xe ? Rn : nr,
                  pageSize: ee,
                  disabled: v || Ie,
                  onPageChange: (jr) => {
                    xe ? Y(jr) : M(jr), ie.current && (ie.current.scrollTop = 0);
                  },
                  onPageSizeChange: (jr) => {
                    ne(jr), M(1), Y(1);
                  }
                }),
                !xe && jsxRuntimeExports.jsxs("p", {
                  className: "eqms-selection-hint",
                  children: [
                    "\u0424\u043B\u0430\u0436\u043E\u043A \u0432 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0435 \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442 \u0442\u0435\u043A\u0443\u0449\u0443\u044E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443. \u041A\u043D\u043E\u043F\u043A\u0438 \u0432\u044B\u0431\u043E\u0440\u0430 \u0438 \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0430 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u043F\u043E \u0432\u0441\u0435\u043C \u043E\u0442\u0444\u0438\u043B\u044C\u0442\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u043C \u0437\u0430\u043F\u0438\u0441\u044F\u043C. \u0412\u044B\u0431\u0440\u0430\u043D\u043E: ",
                    Nr,
                    "."
                  ]
                })
              ]
            })
          }),
          _ && jsxRuntimeExports.jsx(AlertMessage, {
            message: _.message,
            type: _.type,
            onClose: () => R(null)
          }),
          he && jsxRuntimeExports.jsx(EQMSPaymentLogs, {
            row: he,
            api: ve,
            onClose: () => Ae(null)
          }),
          ge && jsxRuntimeExports.jsx("div", {
            className: "logout-confirmation",
            children: jsxRuntimeExports.jsxs("div", {
              className: "confirmation-box",
              children: [
                jsxRuntimeExports.jsxs("div", {
                  children: [
                    jsxRuntimeExports.jsx("h1", {
                      children: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u043E\u043F\u043B\u0430\u0442\u044B"
                    }),
                    jsxRuntimeExports.jsxs("p", {
                      children: [
                        "\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u043E\u043F\u043B\u0430\u0442\u0438\u0442\u044C \u0432\u0441\u0435 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u0442\u0430\u043C\u043E\u0436\u043D\u0438?",
                        jsxRuntimeExports.jsx("br", {}),
                        "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E: ",
                        Ee.length,
                        jsxRuntimeExports.jsx("br", {}),
                        jsxRuntimeExports.jsx("br", {}),
                        "\u041F\u043E\u0441\u043B\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F \u043D\u0430\u0447\u043D\u0435\u0442\u0441\u044F \u043F\u0440\u043E\u0446\u0435\u0441\u0441 \u043E\u043F\u043B\u0430\u0442\u044B. \u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u044E \u0431\u0443\u0434\u0435\u0442 \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E."
                      ]
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "confirmation-buttons",
                  children: [
                    jsxRuntimeExports.jsx("button", {
                      className: "confirm-btn",
                      onClick: Va,
                      children: "\u0414\u0430, \u043E\u043F\u043B\u0430\u0442\u0438\u0442\u044C"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: "cancel-btn",
                      onClick: Ca,
                      children: "\u041E\u0442\u043C\u0435\u043D\u0430"
                    })
                  ]
                })
              ]
            })
          }),
          Ft && jsxRuntimeExports.jsx("div", {
            className: "logout-confirmation",
            children: jsxRuntimeExports.jsxs("div", {
              className: "confirmation-box",
              children: [
                jsxRuntimeExports.jsxs("div", {
                  children: [
                    jsxRuntimeExports.jsx("h1", {
                      children: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u043E\u043F\u043B\u0430\u0442\u044B"
                    }),
                    jsxRuntimeExports.jsxs("p", {
                      children: [
                        "\u0412\u044B \u0442\u043E\u0447\u043D\u043E \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u043E\u043F\u043B\u0430\u0442\u0438\u0442\u044C \u044D\u0442\u0443 \u0442\u0430\u043C\u043E\u0436\u043D\u044E?",
                        jsxRuntimeExports.jsx("br", {}),
                        jsxRuntimeExports.jsx("br", {}),
                        "\u041F\u043E\u0441\u043B\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F \u043D\u0430\u0447\u043D\u0435\u0442\u0441\u044F \u043F\u0440\u043E\u0446\u0435\u0441\u0441 \u043E\u043F\u043B\u0430\u0442\u044B. \u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u044E \u0431\u0443\u0434\u0435\u0442 \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E."
                      ]
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "confirmation-buttons",
                  children: [
                    jsxRuntimeExports.jsx("button", {
                      className: "confirm-btn",
                      onClick: ia,
                      children: "\u0414\u0430, \u043E\u043F\u043B\u0430\u0442\u0438\u0442\u044C"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: "cancel-btn",
                      onClick: la,
                      children: "\u041E\u0442\u043C\u0435\u043D\u0430"
                    })
                  ]
                })
              ]
            })
          })
        ]
      })
    });
  };
}

// Recovered from the test release. Shared dependencies are bound once.
export default function bindEQMSList({
  AlertMessage,
  BsArrowDown,
  BsArrowDownUp,
  BsArrowUp,
  EqmsPagination,
  FcCancel,
  FcHighPriority,
  FcOk,
  FcProcess,
  Input,
  MdCheckCircle,
  MdPayment,
  Select,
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
    const [i, u] = reactExports.useState([]), { data: d, setData: f } = useFormStore(), [p, m] = reactExports.useState("id"), [h, g] = reactExports.useState("desc"), [v, A] = reactExports.useState(false), [b, E] = reactExports.useState(false), [j, w] = reactExports.useState({}), [S, C] = reactExports.useState(""), [_, R] = reactExports.useState(null), [M, T] = reactExports.useState([]), [D, O] = reactExports.useState(1), [q, Y] = reactExports.useState(1), [te, ne] = reactExports.useState(25), le = reactExports.useRef(null), ce = reactExports.useRef(0), [fe, ue] = reactExports.useState(/* @__PURE__ */ new Set()), ge = "http://10.65.10.19:7575", me = "http://10.65.10.19:5000", se = localStorage.getItem("access_token"), [oe, pe] = reactExports.useState(false), [xe, ie] = reactExports.useState([]), [be, Ae] = reactExports.useState(false), [ye, _e] = reactExports.useState([]), [we, ve] = reactExports.useState(false), [Se, Re] = reactExports.useState((/* @__PURE__ */ new Date()).toISOString().split("T")[0]), [$e, Pe] = reactExports.useState((/* @__PURE__ */ new Date()).toISOString().split("T")[0]), Te = "26202972381810638175", [Ie, jt] = reactExports.useState(false), [ut, it] = reactExports.useState(null), [Je, $t] = reactExports.useState(null), [kt, sr] = reactExports.useState(false), Cr = async () => {
      try {
        sr(true);
        const Ze = `${ge}/eqms/balance`, Ft = await fetch(Ze, {
          method: "GET",
          headers: se ? {
            Authorization: `Bearer ${se}`
          } : void 0
        });
        if (!Ft.ok) throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 HTTP ${Ft.status}`);
        const tr = await Ft.json();
        $t(tr.bal);
      } catch (Ze) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0431\u0430\u043B\u0430\u043D\u0441\u0430:", Ze);
      } finally {
        sr(false);
      }
    }, Ht = (Ze, Ft = "success") => {
      R({
        message: Ze,
        type: Ft
      }), setTimeout(() => R(null), 3500);
    }, wr = () => {
      const Ze = /* @__PURE__ */ new Date(), Ft = Ze.getHours(), tr = Ze.getMinutes();
      return Ft < 17 || Ft === 17 && tr <= 10;
    }, cr = (Ze) => {
      if (Ze.isPayed !== void 0 && Ze.isPayed !== null) return !!Ze.isPayed;
      if (!Ze.payedAt || Ze.payedAt.includes("0001-01-01")) return false;
      try {
        return new Date(Ze.payedAt).getFullYear() >= 2e3;
      } catch {
        return false;
      }
    }, _r = (Ze) => Ze.status === "Paid" || Ze.status === "Success" ? "paid" : cr(Ze) ? "already_paid" : "pending", lr = (Ze) => {
      if (!Ze) return "";
      try {
        const Ft = new Date(Ze);
        if (isNaN(Ft)) return Ze;
        if (Ze.includes("0001-01-01")) return "\u041D\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043E";
        const tr = (ir) => String(ir).padStart(2, "0"), mr = Ft.getFullYear(), jr = tr(Ft.getMonth() + 1), bn = tr(Ft.getDate()), nn = tr(Ft.getHours()), Cn = tr(Ft.getMinutes()), Ln = tr(Ft.getSeconds());
        return `${mr}-${jr}-${bn} ${nn}:${Cn}:${Ln}`;
      } catch {
        return Ze;
      }
    }, dr = async () => {
      const Ze = ++ce.current;
      try {
        A(true);
        const Ft = (d == null ? void 0 : d.eqms_start_date) || (/* @__PURE__ */ new Date()).toISOString().split("T")[0], tr = (d == null ? void 0 : d.eqms_end_date) || (/* @__PURE__ */ new Date()).toISOString().split("T")[0], mr = `${ge}/eqms?start_date=${Ft}&end_date=${tr}`, jr = await fetch(mr, {
          method: "GET",
          headers: se ? {
            Authorization: `Bearer ${se}`
          } : void 0
        });
        if (!jr.ok) throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 HTTP ${jr.status}`);
        const bn = await jr.json();
        if (Ze !== ce.current) return;
        u(bn || []), Ht(`\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E ${bn.length} \u0437\u0430\u043F\u0438\u0441\u0435\u0439`, "success");
      } catch (Ft) {
        if (Ze !== ce.current) return;
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445:", Ft), Ht("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0435\u0440\u0432\u0435\u0440.", "error"), u([]);
      } finally {
        Ze === ce.current && A(false);
      }
    }, mn = reactExports.useMemo(() => Array.isArray(i) ? i.filter((Ze) => matchesEqmsSearch(Ze, S, [
      lr(Ze.payedAt),
      _r(Ze) === "pending" ? "\u041D\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043E" : _r(Ze) === "already_paid" ? "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0442\u0430\u043C\u043E\u0436\u043D\u0435" : "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E"
    ]) && Object.entries(j).every(([Ft, tr]) => {
      if (!tr) return true;
      const mr = Ze[Ft];
      return Ft === "payedAt" && tr === "paid" ? cr(Ze) : Ft === "payedAt" && tr === "not_paid" ? !cr(Ze) : mr == null ? false : typeof mr == "number" ? String(mr).includes(tr) : typeof mr == "boolean" ? String(mr).toLowerCase() === tr.toLowerCase() : typeof mr == "string" ? mr.toLowerCase().includes(String(tr).toLowerCase()) : false;
    })) : [], [
      i,
      j,
      S
    ]), Rr = (Ze) => {
      p === Ze ? g((Ft) => Ft === "asc" ? "desc" : "asc") : (m(Ze), g("asc"));
    }, Nr = reactExports.useMemo(() => {
      const Ze = [
        ...mn
      ];
      return Ze.sort((Ft, tr) => {
        const mr = Ft[p], jr = tr[p];
        if (mr == null && jr == null) return 0;
        if (mr == null) return 1;
        if (jr == null) return -1;
        const bn = typeof mr == "number" && typeof jr == "number" ? mr - jr : String(mr).localeCompare(String(jr), "ru", {
          numeric: true
        });
        return h === "asc" ? bn : -bn;
      }), Ze;
    }, [
      mn,
      p,
      h
    ]), Wr = reactExports.useMemo(() => paginateRows(Nr, D, te), [
      Nr,
      D,
      te
    ]), Pr = Nr.length > 0 && Nr.every((Ze) => M.includes(Ze.id)), Ir = Wr.rows.length > 0 && Wr.rows.every((Ze) => M.includes(Ze.id)), zr = !Ir && Wr.rows.some((Ze) => M.includes(Ze.id));
    reactExports.useEffect(() => {
      O(1);
    }, [
      j,
      S,
      p,
      h,
      d == null ? void 0 : d.eqms_start_date,
      d == null ? void 0 : d.eqms_end_date
    ]), reactExports.useEffect(() => {
      T((Ze) => Ze.filter((Ft) => mn.some((tr) => tr.id === Ft)));
    }, [
      mn
    ]), reactExports.useEffect(() => {
      O(Wr.current), le.current && (le.current.scrollTop = 0);
    }, [
      Wr.current
    ]);
    const or = async (Ze) => {
      const Ft = await fetch(`${ge}/eqms/pay`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${se}`
        },
        body: JSON.stringify(Ze)
      }), tr = await Ft.json();
      if (!Ft.ok) throw new Error(tr.error || `\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430: ${Ft.status}`);
      if (tr.error) throw new Error(tr.error);
      return tr;
    }, Ar = async (Ze, Ft = 0) => {
      try {
        return await or(Ze);
      } catch (jr) {
        if (Ft >= 3 || !wr()) throw jr;
        return Ht(`\u041F\u043B\u0430\u0442\u0435\u0436 \u0441 ID ${Ze.id} \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u043B\u0441\u044F \u0441 \u043E\u0448\u0438\u0431\u043A\u043E\u0439: "${jr.message}". \u041F\u043E\u0432\u0442\u043E\u0440\u043D\u0430\u044F \u043F\u043E\u043F\u044B\u0442\u043A\u0430 ${Ft + 1} \u0438\u0437 3...`, "warning"), await new Promise((bn) => setTimeout(bn, 2e3)), await Ar(Ze, Ft + 1);
      }
    }, ar = async (Ze) => {
      const Ft = _r(Ze), tr = Ze.statusABS || "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438";
      if (tr === "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0410\u0411\u0421") {
        if (Ft === "already_paid") {
          Ht("\u0422\u0430\u043C\u043E\u0436\u043D\u044F \u0443\u0436\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u0430 \u0440\u0430\u043D\u0435\u0435", "warning");
          return;
        }
        if (Ft === "paid") {
          Ht("\u041E\u043F\u043B\u0430\u0442\u0430 \u0443\u0436\u0435 \u0431\u044B\u043B\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430 (\u0441\u0442\u0430\u0442\u0443\u0441 Success)", "info");
          return;
        }
      }
      if (tr === "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438" && Ft === "already_paid") {
        Ht("\u041E\u043F\u043B\u0430\u0442\u0430 \u0443\u0436\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430 \u0438 \u043E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F \u043E\u0442 \u0410\u0411\u0421. \u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u043F\u043E\u0434\u043E\u0436\u0434\u0438\u0442\u0435.", "warning");
        return;
      }
      it(Ze), jt(true);
    }, br = async () => {
      if (!ut) return;
      jt(false);
      const Ze = ut;
      it(null), ue((Ft) => /* @__PURE__ */ new Set([
        ...Ft,
        Ze.id
      ]));
      try {
        wr() ? (await Ar(Ze, 0), Ht("\u041E\u043F\u043B\u0430\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430! \u041E\u0436\u0438\u0434\u0430\u0435\u043C \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F...", "success")) : (await or(Ze), Ht("\u041E\u043F\u043B\u0430\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430! \u041E\u0436\u0438\u0434\u0430\u0435\u043C \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F...", "success")), setTimeout(() => dr(), 1e3);
      } catch (Ft) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043E\u043F\u043B\u0430\u0442\u044B:", Ft);
        const tr = (Ft == null ? void 0 : Ft.message) || "";
        tr.toLowerCase().includes("\u0443\u0436\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u0430") || tr.toLowerCase().includes("already_paid") || tr.toLowerCase().includes("already paid") ? (Ht("\u041E\u043F\u043B\u0430\u0442\u0430 \u0443\u0436\u0435 \u0431\u044B\u043B\u0430 \u043F\u0440\u043E\u0432\u0435\u0434\u0435\u043D\u0430 \u0438\u043B\u0438 \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0432 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0435. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0441\u0442\u0430\u0442\u0443\u0441\u0430.", "warning"), setTimeout(() => dr(), 1500)) : wr() ? Ht(`\u041F\u043B\u0430\u0442\u0435\u0436 \u0441 ID ${Ze.id} \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u043B\u0441\u044F \u0441 \u043E\u0448\u0438\u0431\u043A\u043E\u0439 \u043F\u043E\u0441\u043B\u0435 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u0438\u0445 \u043F\u043E\u043F\u044B\u0442\u043E\u043A: ${tr}`, "error") : Ht(tr || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043E\u043F\u043B\u0430\u0442\u0443", "error");
      } finally {
        ue((Ft) => {
          const tr = new Set(Ft);
          return tr.delete(Ze.id), tr;
        });
      }
    }, rn = () => {
      jt(false), it(null);
    }, pn = async () => {
      const Ze = Nr.filter((Ft) => M.includes(Ft.id) && (_r(Ft) === "pending" || Ft.statusABS !== "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0410\u0411\u0421"));
      if (Ze.length === 0) {
        Ht("\u041D\u0435\u0442 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0445 \u043D\u0435\u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u044B\u0445 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u0434\u043B\u044F \u043E\u043F\u043B\u0430\u0442\u044B", "warning");
        return;
      }
      ie(Ze), pe(true);
    }, Yn = async (Ze) => {
      ue((bn) => /* @__PURE__ */ new Set([
        ...bn,
        ...Ze.map((nn) => nn.id)
      ]));
      let Ft = 0, tr = [];
      const mr = 150, jr = 1e4;
      try {
        for (let nn = 0; nn < Ze.length; nn += mr) {
          const Ln = Ze.slice(nn, nn + mr).map(async (ir) => {
            try {
              wr() ? await Ar(ir, 0) : await or(ir), Ft++;
            } catch (vr) {
              tr.push({
                id: ir.id,
                error: vr.message
              });
            }
          });
          await Promise.all(Ln), nn + mr < Ze.length && await new Promise((ir) => setTimeout(ir, jr));
        }
        const bn = `\u0423\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043E: ${Ft}. \u041E\u0448\u0438\u0431\u043E\u043A: ${tr.length}.`;
        Ht(bn, tr.length === 0 ? "success" : "warning"), tr.length > 0 && console.error("\u041E\u0448\u0438\u0431\u043A\u0438 \u043E\u043F\u043B\u0430\u0442\u044B:", tr), setTimeout(() => dr(), 1e3);
      } catch {
        Ht("\u041A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u043E\u0448\u0438\u0431\u043A\u0430 \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u043C\u0430\u0441\u0441\u043E\u0432\u043E\u0439 \u043E\u043F\u043B\u0430\u0442\u044B", "error");
      } finally {
        ue((bn) => {
          const nn = new Set(bn);
          return Ze.forEach((Cn) => nn.delete(Cn.id)), nn;
        });
      }
    }, Jn = () => {
      pe(false), Yn(xe), ie([]);
    }, vn = () => {
      pe(false), ie([]);
    }, na = () => {
      try {
        const Ze = Nr.filter((nn) => M.includes(nn.id));
        if (Ze.length === 0) {
          Ht("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u0437\u0430\u043F\u0438\u0441\u044C \u0434\u043B\u044F \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0438", "error");
          return;
        }
        const Ft = M.length === Nr.length && Nr.length > 0, tr = (d == null ? void 0 : d.eqms_start_date) || "", mr = (d == null ? void 0 : d.eqms_end_date) || "", jr = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10).replace(/-/g, ""), bn = Ft ? `EQMS_Report_${tr}_to_${mr}.xlsx` : `EQMS_Report_${jr}.xlsx`;
        exportEqmsTransactions(Ze, bn), Ht(`\u0424\u0430\u0439\u043B \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0432\u044B\u0433\u0440\u0443\u0436\u0435\u043D (${Ze.length} \u0437\u0430\u043F\u0438\u0441\u0435\u0439)`, "success"), T([]);
      } catch (Ze) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0438:", Ze), Ht(`\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0438: ${Ze.message}`, "error");
      }
    }, ea = (Ze, Ft) => {
      T(Ft ? (tr) => [
        .../* @__PURE__ */ new Set([
          ...tr,
          Ze
        ])
      ] : (tr) => tr.filter((mr) => mr !== Ze));
    }, Jr = () => {
      if (Pr) T([]);
      else {
        const Ze = Nr.map((Ft) => Ft.id);
        T(Ze);
      }
    }, xn = () => {
      const Ze = Nr.filter((Ft) => (_r(Ft) === "pending" || Ft.statusABS !== "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0410\u0411\u0421") && (Ft.status || "").toLowerCase() === "success").map((Ft) => Ft.id);
      T(Ze);
    }, ya = () => {
      const Ze = Nr.filter((Ft) => _r(Ft) !== "pending" && Ft.statusABS === "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0410\u0411\u0421" && (Ft.status || "").toLowerCase() === "success").map((Ft) => Ft.id);
      T(Ze);
    }, Br = {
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
    }, Tn = reactExports.useMemo(() => {
      if (Nr.length === 0) return [];
      const Ze = Nr[0], Ft = [
        "payedAt",
        "isPayed",
        "errorMsg"
      ], tr = Object.keys(Ze).filter((jr) => !Ft.includes(jr)), mr = [];
      return tr.includes("id") && mr.push("id"), tr.includes("amount") && mr.push("amount"), tr.includes("status") && mr.push("status"), tr.includes("statusABS") && mr.push("statusABS"), tr.forEach((jr) => {
        jr !== "id" && jr !== "amount" && jr !== "status" && jr !== "statusABS" && mr.push(jr);
      }), mr;
    }, [
      Nr
    ]), yr = Nr.filter((Ze) => M.includes(Ze.id)).length, Bt = reactExports.useMemo(() => Nr.filter((Ze) => _r(Ze) !== "pending").length, [
      Nr
    ]), gr = reactExports.useMemo(() => Nr.filter((Ze) => M.includes(Ze.id)).reduce((Ze, Ft) => Ze + (Ft.amount || 0), 0), [
      Nr,
      M
    ]);
    reactExports.useEffect(() => {
      if (!(d == null ? void 0 : d.eqms_start_date) || !(d == null ? void 0 : d.eqms_end_date)) {
        const Ze = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
        f("eqms_start_date", Ze), f("eqms_end_date", Ze);
      }
    }, []), reactExports.useEffect(() => {
      (d == null ? void 0 : d.eqms_start_date) && (d == null ? void 0 : d.eqms_end_date) && (dr(), Cr());
    }, [
      d == null ? void 0 : d.eqms_start_date,
      d == null ? void 0 : d.eqms_end_date
    ]);
    const Hr = (Ze) => {
      if (!Ze) return "";
      const [Ft, tr, mr] = Ze.split("-");
      return `${mr}.${tr}.${Ft}`;
    }, Mr = async () => {
      ve(true);
      const Ze = Hr(Se), Ft = Hr($e), tr = `${me}/account/operations?startDate=${Ze}&endDate=${Ft}&accountNumber=${Te}`;
      try {
        const mr = await fetch(tr, {
          method: "GET",
          headers: se ? {
            Authorization: `Bearer ${se}`
          } : void 0
        });
        if (!mr.ok) throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 HTTP ${mr.status}`);
        const jr = await mr.json();
        _e(jr || []), Y(1), Ae(true), Ht(`\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E ${jr.length} \u0434\u043D\u0435\u0439 \u0441 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u044F\u043C\u0438`, "success");
      } catch (mr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0432\u044B\u043F\u0438\u0441\u043A\u0438:", mr), Ht("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0432\u044B\u043F\u0438\u0441\u043A\u0438. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0435\u0440\u0432\u0435\u0440.", "error"), _e([]);
      } finally {
        ve(false);
      }
    }, Zr = reactExports.useMemo(() => ye.flatMap((Ze) => Ze.Transactions.map((Ft) => ({
      ...Ft,
      doper: Ze.DOPER,
      kurs: Ze.Kurs,
      sumBalOut: Ze.SumBalOut,
      sumMovD: Ze.SumMovD,
      sumMovC: Ze.SumMovC,
      sumMovDN: Ze.SumMovDN,
      sumMovCN: Ze.SumMovCN,
      transactionsCount: Ze.TransactionsCount
    }))), [
      ye
    ]), rr = paginateRows(Zr, q, te);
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
                        !be && jsxRuntimeExports.jsx("button", {
                          className: b ? "Unloading" : "filter-toggle",
                          onClick: () => E(!b),
                          children: "\u0424\u0438\u043B\u044C\u0442\u0440\u044B"
                        }),
                        !be && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                          children: [
                            jsxRuntimeExports.jsx("button", {
                              className: "Unloading",
                              onClick: na,
                              disabled: v || yr === 0,
                              children: "\u0412\u044B\u0433\u0440\u0443\u0437\u043A\u0430 EQMS"
                            }),
                            jsxRuntimeExports.jsx("button", {
                              className: "save",
                              onClick: pn,
                              disabled: v || yr === 0 || fe.size > 0,
                              children: "\u041E\u043F\u043B\u0430\u0442\u0438\u0442\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435"
                            }),
                            jsxRuntimeExports.jsx("button", {
                              className: Pr ? "selectAll-toggle" : "",
                              onClick: Jr,
                              disabled: v || Nr.length === 0,
                              title: "\u0412\u044B\u0431\u043E\u0440 \u0432\u0441\u0435\u0445 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u043F\u043E \u0442\u0435\u043A\u0443\u0449\u0438\u043C \u0444\u0438\u043B\u044C\u0442\u0440\u0430\u043C \u043D\u0430 \u0432\u0441\u0435\u0445 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430\u0445",
                              children: Pr ? "\u0421\u043D\u044F\u0442\u044C \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0435" : "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435 \u0437\u0430\u043F\u0438\u0441\u0438"
                            }),
                            jsxRuntimeExports.jsx("button", {
                              className: "edit",
                              onClick: xn,
                              disabled: v,
                              children: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435 \u043D\u0435\u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u044B\u0435"
                            }),
                            jsxRuntimeExports.jsx("button", {
                              className: "save",
                              onClick: ya,
                              disabled: v,
                              children: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u044B\u0435"
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx("button", {
                          className: "Unloading",
                          onClick: Mr,
                          disabled: we,
                          children: "\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432\u044B\u043F\u0438\u0441\u043A\u0443 \u0441 \u0410\u0411\u0421"
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "eqms-toolbar__summary",
                      children: [
                        !be && jsxRuntimeExports.jsxs("div", {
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
                                  children: yr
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
                                  children: Bt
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
                                    gr.toLocaleString("ru-RU"),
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
                              children: kt ? "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430..." : Je !== null ? `${Number(Je).toLocaleString("ru-RU", {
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
                b && !be && jsxRuntimeExports.jsxs("div", {
                  className: "filters animate-slideIn",
                  children: [
                    jsxRuntimeExports.jsx("input", {
                      placeholder: "ID",
                      value: j.id || "",
                      onChange: (Ze) => w((Ft) => ({
                        ...Ft,
                        id: Ze.target.value
                      }))
                    }),
                    jsxRuntimeExports.jsx("input", {
                      placeholder: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430",
                      value: j.docId || "",
                      onChange: (Ze) => w((Ft) => ({
                        ...Ft,
                        docId: Ze.target.value
                      }))
                    }),
                    jsxRuntimeExports.jsx("input", {
                      placeholder: "\u041D\u043E\u043C\u0435\u0440 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438",
                      value: j.transactionId || "",
                      onChange: (Ze) => w((Ft) => ({
                        ...Ft,
                        transactionId: Ze.target.value
                      }))
                    }),
                    jsxRuntimeExports.jsx("input", {
                      placeholder: "\u0418\u043C\u044F \u043F\u043B\u0430\u0442\u0435\u043B\u044C\u0449\u0438\u043A\u0430",
                      value: j.payerName || "",
                      onChange: (Ze) => w((Ft) => ({
                        ...Ft,
                        payerName: Ze.target.value
                      }))
                    }),
                    jsxRuntimeExports.jsx("input", {
                      placeholder: "\u0418\u043C\u044F \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044F",
                      value: j.recName || "",
                      onChange: (Ze) => w((Ft) => ({
                        ...Ft,
                        recName: Ze.target.value
                      }))
                    }),
                    jsxRuntimeExports.jsx(Select, {
                      onChange: (Ze) => w((Ft) => ({
                        ...Ft,
                        status: Ze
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
                      onChange: (Ze) => w((Ft) => ({
                        ...Ft,
                        payedAt: Ze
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
                      onChange: (Ze) => w((Ft) => ({
                        ...Ft,
                        amount: Ze.target.value
                      }))
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "my-applications-sub-header",
                  children: [
                    !be && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          children: [
                            "\u0421",
                            " ",
                            jsxRuntimeExports.jsx(Input, {
                              type: "date",
                              onChange: (Ze) => f("eqms_start_date", Ze),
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
                              onChange: (Ze) => f("eqms_end_date", Ze),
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
                              onChange: (Ze) => C(Ze.target.value),
                              placeholder: "\u0412\u0441\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u0437\u0430 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u0434\u0430\u0442\u044B"
                            })
                          ]
                        })
                      ]
                    }),
                    be && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          children: [
                            "\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u0430\u044F \u0434\u0430\u0442\u0430 \u0434\u043B\u044F \u0432\u044B\u043F\u0438\u0441\u043A\u0438:",
                            " ",
                            jsxRuntimeExports.jsx(Input, {
                              type: "date",
                              onChange: (Ze) => Re(Ze),
                              value: Se,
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
                              onChange: (Ze) => Pe(Ze),
                              value: $e,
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
                  ref: le,
                  tabIndex: 0,
                  role: "region",
                  "aria-label": "\u0422\u0430\u0431\u043B\u0438\u0446\u0430 \u043F\u043B\u0430\u0442\u0435\u0436\u0435\u0439 \u2014 \u043F\u0440\u043E\u043A\u0440\u0443\u0442\u043A\u0430 \u043F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438",
                  style: {
                    position: "relative"
                  },
                  children: be ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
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
                        onClick: () => Ae(false),
                        children: "\u041D\u0430\u0437\u0430\u0434 \u043A \u0441\u043F\u0438\u0441\u043A\u0443 EQMS"
                      }),
                      we ? jsxRuntimeExports.jsx("div", {
                        style: {
                          textAlign: "center",
                          padding: "2rem"
                        },
                        children: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0432\u044B\u043F\u0438\u0441\u043A\u0438..."
                      }) : Zr.length === 0 ? jsxRuntimeExports.jsx("div", {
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
                            children: rr.rows.map((Ze, Ft) => jsxRuntimeExports.jsxs("tr", {
                              children: [
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.doper || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.DOCDOPER || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.EXECDT || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.TXTDSCR || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.MOVD || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.MOVC || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.sumBalOut || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.DVAL || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.REFER || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.NUMDOC || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.CLIENTCOR || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.ACCCOR || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.NAMEBCR || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.kurs || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.PDepID || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.PID || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.KSOCODE || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.BNKKOR || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.JCODEBE || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.JRNNCR || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.MOVDN || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.MOVCN || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.CODEBCR || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.KNP || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.CODEBC || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.TXT_HEAD || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.TXT_BUCH || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.CMSFL || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.PARENT_REFER || "N/A"
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: Ze.KURS_ISP || "N/A"
                                })
                              ]
                            }, Ft))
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
                  }) : Nr.length === 0 ? jsxRuntimeExports.jsx("div", {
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
                                checked: Ir,
                                ref: (Ze) => {
                                  Ze && (Ze.indeterminate = zr);
                                },
                                onChange: () => T((Ze) => togglePageSelection(Ze, Wr.rows))
                              })
                            }),
                            Tn.map((Ze) => jsxRuntimeExports.jsxs("th", {
                              className: `eqms-th eqms-th--sortable${p === Ze ? " eqms-th--active" : ""}`,
                              onClick: () => Rr(Ze),
                              "aria-sort": p === Ze ? h === "asc" ? "ascending" : "descending" : "none",
                              tabIndex: 0,
                              onKeyDown: (Ft) => {
                                (Ft.key === "Enter" || Ft.key === " ") && (Ft.preventDefault(), Rr(Ze));
                              },
                              children: [
                                jsxRuntimeExports.jsx("span", {
                                  className: "eqms-th__label",
                                  children: Br[Ze] || Ze
                                }),
                                jsxRuntimeExports.jsx("span", {
                                  className: "eqms-th__icon",
                                  children: p === Ze ? h === "asc" ? jsxRuntimeExports.jsx(BsArrowUp, {}) : jsxRuntimeExports.jsx(BsArrowDown, {}) : jsxRuntimeExports.jsx(BsArrowDownUp, {
                                    className: "eqms-th__icon--idle"
                                  })
                                })
                              ]
                            }, Ze)),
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
                        children: Wr.rows.map((Ze) => {
                          const Ft = _r(Ze), tr = Ft === "already_paid" || Ft === "paid", mr = fe.has(Ze.id), jr = Ze.statusABS || "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438", bn = jr === "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0410\u0411\u0421" ? "rgba(39, 174, 96, 0.15)" : jr === "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438" && tr ? "rgba(245, 158, 11, 0.05)" : "transparent";
                          return jsxRuntimeExports.jsxs("tr", {
                            style: {
                              backgroundColor: bn
                            },
                            children: [
                              jsxRuntimeExports.jsx("td", {
                                children: jsxRuntimeExports.jsx("input", {
                                  type: "checkbox",
                                  className: "custom-checkbox",
                                  "aria-label": `\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C ${Ze.id}`,
                                  checked: M.includes(Ze.id),
                                  onChange: (nn) => ea(Ze.id, nn.target.checked)
                                })
                              }),
                              Tn.map((nn) => {
                                let Cn = Ze[nn];
                                if (nn.includes("date") || nn.includes("Date") || nn === "date" || nn === "docDate" || nn === "dateVal" || nn === "dataOpr") Cn = lr(Cn);
                                else if (nn === "resiFlg") Cn = Cn ? "\u0414\u0430" : "\u041D\u0435\u0442";
                                else if (nn === "statusABS") {
                                  const Ln = Ze.statusABS || "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438", ir = Ze.errorMsg;
                                  let vr = "orange", er = jsxRuntimeExports.jsx(FcProcess, {
                                    style: {
                                      fontSize: 22
                                    }
                                  });
                                  return Ln === "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0410\u0411\u0421" ? (vr = "green", er = jsxRuntimeExports.jsx(FcOk, {
                                    style: {
                                      fontSize: 22
                                    }
                                  })) : Ln === "\u041E\u0448\u0438\u0431\u043A\u0430 \u0410\u0411\u0421" && (vr = "red", er = jsxRuntimeExports.jsx(FcCancel, {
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
                                            er,
                                            jsxRuntimeExports.jsx("span", {
                                              style: {
                                                color: vr,
                                                fontWeight: "500"
                                              },
                                              children: Ln
                                            })
                                          ]
                                        }),
                                        ir && Ln === "\u041E\u0448\u0438\u0431\u043A\u0430 \u0410\u0411\u0421" && jsxRuntimeExports.jsxs("small", {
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
                                            ir
                                          ]
                                        })
                                      ]
                                    })
                                  }, nn);
                                } else if (nn === "status") return jsxRuntimeExports.jsx("td", {
                                  children: Ze.status === "pending" ? jsxRuntimeExports.jsxs("div", {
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
                                  }) : Ze.status === "success" ? jsxRuntimeExports.jsxs("div", {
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
                                  }) : Ze.status === "failed" ? jsxRuntimeExports.jsxs("div", {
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
                                        children: Ze.status
                                      })
                                    ]
                                  })
                                }, nn);
                                return jsxRuntimeExports.jsx("td", {
                                  children: Cn
                                }, nn);
                              }),
                              jsxRuntimeExports.jsx("td", {
                                children: jsxRuntimeExports.jsxs("div", {
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "10px",
                                    color: tr ? "green" : "gray",
                                    fontWeight: tr ? "500" : "normal"
                                  },
                                  children: [
                                    tr && jsxRuntimeExports.jsx(FcOk, {
                                      style: {
                                        fontSize: 22
                                      }
                                    }),
                                    jsxRuntimeExports.jsx("br", {}),
                                    jsxRuntimeExports.jsx("small", {
                                      style: {
                                        opacity: 0.7
                                      },
                                      children: lr(Ze.payedAt)
                                    })
                                  ]
                                })
                              }),
                              jsxRuntimeExports.jsx("td", {
                                className: "active-table",
                                children: jsxRuntimeExports.jsx("button", {
                                  className: `pay-button ${tr && jr === "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0410\u0411\u0421" ? "paid" : ""}`,
                                  onClick: () => Ze.status === "success" ? ar(Ze) : y$1.error("\u0422\u0430\u043C\u043E\u0436\u043D\u044F \u043D\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u0430"),
                                  disabled: mr || tr && jr === "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0410\u0411\u0421" || tr && jr === "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438",
                                  title: tr && jr === "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438" ? "\u041E\u043F\u043B\u0430\u0442\u0430 \u0443\u0436\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430, \u043E\u0436\u0438\u0434\u0430\u0435\u043C \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F \u0410\u0411\u0421" : void 0,
                                  style: {
                                    padding: "8px 12px",
                                    borderRadius: "6px",
                                    border: "none",
                                    cursor: Ze.status !== "success" || tr && (jr === "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0410\u0411\u0421" || jr === "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438") || mr ? "not-allowed" : "pointer",
                                    opacity: mr || tr && (jr === "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0410\u0411\u0421" || jr === "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438") ? 0.6 : 1,
                                    color: "var(--text-color)",
                                    fontWeight: "500",
                                    transition: "all 0.2s",
                                    minWidth: "120px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: "8px"
                                  },
                                  children: mr ? jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {
                                    children: "\u041E\u043F\u043B\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F..."
                                  }) : tr && jr === "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0432 \u0410\u0411\u0421" ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                                    children: [
                                      jsxRuntimeExports.jsx(MdCheckCircle, {
                                        size: 24,
                                        color: "green"
                                      }),
                                      "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E"
                                    ]
                                  }) : tr && jr === "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438" ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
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
                                })
                              })
                            ]
                          }, Ze.id);
                        })
                      })
                    ]
                  })
                }),
                jsxRuntimeExports.jsx(EqmsPagination, {
                  page: be ? rr : Wr,
                  pageSize: te,
                  disabled: v || we,
                  onPageChange: (Ze) => {
                    be ? Y(Ze) : O(Ze), le.current && (le.current.scrollTop = 0);
                  },
                  onPageSizeChange: (Ze) => {
                    ne(Ze), O(1), Y(1);
                  }
                }),
                !be && jsxRuntimeExports.jsxs("p", {
                  className: "eqms-selection-hint",
                  children: [
                    "\u0424\u043B\u0430\u0436\u043E\u043A \u0432 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0435 \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442 \u0442\u0435\u043A\u0443\u0449\u0443\u044E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443. \u041A\u043D\u043E\u043F\u043A\u0438 \u0432\u044B\u0431\u043E\u0440\u0430 \u0438 \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0430 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u043F\u043E \u0432\u0441\u0435\u043C \u043E\u0442\u0444\u0438\u043B\u044C\u0442\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u043C \u0437\u0430\u043F\u0438\u0441\u044F\u043C. \u0412\u044B\u0431\u0440\u0430\u043D\u043E: ",
                    yr,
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
          oe && jsxRuntimeExports.jsx("div", {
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
                        xe.length,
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
                      onClick: Jn,
                      children: "\u0414\u0430, \u043E\u043F\u043B\u0430\u0442\u0438\u0442\u044C"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: "cancel-btn",
                      onClick: vn,
                      children: "\u041E\u0442\u043C\u0435\u043D\u0430"
                    })
                  ]
                })
              ]
            })
          }),
          Ie && jsxRuntimeExports.jsx("div", {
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
                      onClick: br,
                      children: "\u0414\u0430, \u043E\u043F\u043B\u0430\u0442\u0438\u0442\u044C"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: "cancel-btn",
                      onClick: rn,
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

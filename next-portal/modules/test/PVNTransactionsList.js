// Recovered from the test release. Shared dependencies are bound once.
export default function bindPVNTransactionsList({
  loadWorkbook,
  AlertMessage,
  BsArrowDown,
  BsArrowDownUp,
  BsArrowUp,
  FcOk,
  FcProcess,
  Input,
  PayIcon,
  PayedIcon,
  Spinner,
  jsxRuntimeExports,
  reactExports,
  useFormStore,
}) {
  return function PVNTransactionsList() {
    const { data: i, setData: u } = useFormStore(), [d, f] = reactExports.useState([]), [p, m] = reactExports.useState("id"), [h, g] = reactExports.useState("desc"), [v, A] = reactExports.useState(false), [b, E] = reactExports.useState(false), [j, w] = reactExports.useState({}), [S, C] = reactExports.useState(null), [_, R] = reactExports.useState([]), [M, T] = reactExports.useState(false), [D, O] = reactExports.useState(/* @__PURE__ */ new Set()), q = "http://10.65.10.19:5000", Y = localStorage.getItem("access_token"), [te, ne] = reactExports.useState(false), [le, ce] = reactExports.useState([]), [fe, ue] = reactExports.useState(false), [ge, me] = reactExports.useState(null), se = reactExports.useRef(null), oe = reactExports.useRef(null);
    if (!oe.current) {
      const Rr = /* @__PURE__ */ new Date(), Nr = new Date(Rr.getTime() - 5 * 6e4);
      oe.current = {
        from: Nr.toISOString().slice(0, 16),
        to: Rr.toISOString().slice(0, 16)
      };
    }
    const pe = oe.current.from, xe = oe.current.to, ie = (Rr, Nr = "success") => {
      C({
        message: Rr,
        type: Nr
      }), setTimeout(() => C(null), 3500);
    }, be = (Rr) => {
      const Nr = Rr.transaction_card_payed;
      return Nr ? Nr.is_payed === true || Nr.isPayed === true : false;
    }, Ae = (Rr) => typeof Rr != "number" ? Rr : (Rr / 100).toLocaleString("ru-RU", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }), ye = (Rr) => {
      if (!Rr) return "";
      try {
        const Nr = new Date(Rr);
        if (isNaN(Nr)) return Rr;
        if (Rr.includes("0001-01-01")) return "\u041D\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043E";
        const Wr = (Pr) => String(Pr).padStart(2, "0");
        return `${Nr.getFullYear()}-${Wr(Nr.getMonth() + 1)}-${Wr(Nr.getDate())} ${Wr(Nr.getHours())}:${Wr(Nr.getMinutes())}:${Wr(Nr.getSeconds())}`;
      } catch {
        return Rr;
      }
    }, _e = (Rr) => Rr === 972 ? "TJS" : Rr === 810 ? "RUB" : Rr === 840 ? "USD" : Rr === 978 ? "EUR" : Rr, we = reactExports.useCallback(async () => {
      se.current && (clearTimeout(se.current), se.current = null);
      const Rr = (i == null ? void 0 : i.pvn_from_datetime) || pe, Nr = (i == null ? void 0 : i.pvn_to_datetime) || xe;
      if (new Date(Rr) > new Date(Nr)) {
        ie("\u0414\u0430\u0442\u0430 \u043D\u0430\u0447\u0430\u043B\u0430 \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u043F\u043E\u0437\u0436\u0435 \u0434\u0430\u0442\u044B \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u044F", "error");
        return;
      }
      try {
        A(true);
        const Wr = new Date(Rr).toISOString(), Pr = new Date(Nr).toISOString(), Ir = `${q}/pvn/transactions?from=${encodeURIComponent(Wr)}&to=${encodeURIComponent(Pr)}`, zr = await fetch(Ir, {
          method: "GET",
          headers: Y ? {
            Authorization: `Bearer ${Y}`
          } : {}
        });
        if (!zr.ok) {
          const Ar = await zr.json().catch(() => ({}));
          throw new Error(Ar.error || `\u041E\u0448\u0438\u0431\u043A\u0430 HTTP ${zr.status}`);
        }
        const or = await zr.json();
        f(or || []), ie(`\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E ${or.length} \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0439`, "success");
      } catch (Wr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445:", Wr), ie(Wr.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0435\u0440\u0432\u0435\u0440.", "error"), f([]);
      } finally {
        A(false);
      }
    }, [
      i == null ? void 0 : i.pvn_from_datetime,
      i == null ? void 0 : i.pvn_to_datetime,
      q,
      Y,
      pe,
      xe
    ]);
    reactExports.useEffect(() => ((i == null ? void 0 : i.pvn_from_datetime) && (i == null ? void 0 : i.pvn_to_datetime) && (se.current && clearTimeout(se.current), se.current = setTimeout(() => {
      we();
    }, 500)), () => {
      se.current && clearTimeout(se.current);
    }), [
      i == null ? void 0 : i.pvn_from_datetime,
      i == null ? void 0 : i.pvn_to_datetime,
      we
    ]), reactExports.useEffect(() => {
      (i == null ? void 0 : i.pvn_from_datetime) || u("pvn_from_datetime", pe), (i == null ? void 0 : i.pvn_to_datetime) || u("pvn_to_datetime", xe);
    }, []);
    const ve = reactExports.useMemo(() => Array.isArray(d) ? d.filter((Rr) => Object.entries(j).every(([Nr, Wr]) => {
      if (!Wr) return true;
      const Pr = Rr[Nr];
      return Pr == null ? false : typeof Pr == "number" ? String(Pr).includes(Wr) : typeof Pr == "boolean" ? String(Pr).toLowerCase() === Wr.toLowerCase() : typeof Pr == "string" ? Pr.toLowerCase().includes(String(Wr).toLowerCase()) : false;
    })) : [], [
      d,
      j
    ]), Se = (Rr) => {
      p === Rr ? g((Nr) => Nr === "asc" ? "desc" : "asc") : (m(Rr), g("asc"));
    }, Re = reactExports.useMemo(() => {
      const Rr = [
        ...ve
      ];
      return Rr.sort((Nr, Wr) => {
        const Pr = Nr[p], Ir = Wr[p];
        if (Pr == null && Ir == null) return 0;
        if (Pr == null) return 1;
        if (Ir == null) return -1;
        const zr = typeof Pr == "number" && typeof Ir == "number" ? Pr - Ir : String(Pr).localeCompare(String(Ir), "ru", {
          numeric: true
        });
        return h === "asc" ? zr : -zr;
      }), Rr;
    }, [
      ve,
      p,
      h
    ]), $e = async (Rr) => {
      const Nr = await fetch(`${q}/pvn/transactions/pay`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${Y}`
        },
        body: JSON.stringify(Rr)
      }), Wr = await Nr.json();
      if (!Nr.ok) throw new Error(Wr.error || `\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430: ${Nr.status}`);
      if (Wr.error) throw new Error(Wr.error);
      return Wr;
    }, Pe = (Rr) => {
      if (be(Rr)) {
        ie("\u0422\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u044F \u0443\u0436\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u0430", "warning");
        return;
      }
      me(Rr), ue(true);
    }, Te = async () => {
      if (!ge) return;
      ue(false);
      const Rr = ge;
      me(null), O((Nr) => /* @__PURE__ */ new Set([
        ...Nr,
        Rr.utrnno
      ]));
      try {
        await $e(Rr), ie("\u041E\u043F\u043B\u0430\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430!", "success"), setTimeout(() => we(), 1e3);
      } catch (Nr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043E\u043F\u043B\u0430\u0442\u044B:", Nr), ie(Nr.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043E\u043F\u043B\u0430\u0442\u0443", "error");
      } finally {
        O((Nr) => {
          const Wr = new Set(Nr);
          return Wr.delete(Rr.utrnno), Wr;
        });
      }
    }, Ie = () => {
      ue(false), me(null);
    }, jt = async () => {
      const Rr = Re.filter((Nr) => _.includes(Nr.id) && !be(Nr));
      if (Rr.length === 0) {
        ie("\u041D\u0435\u0442 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0445 \u043D\u0435\u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u044B\u0445 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u0434\u043B\u044F \u043E\u043F\u043B\u0430\u0442\u044B", "warning");
        return;
      }
      ce(Rr), ne(true);
    }, ut = async (Rr) => {
      O((zr) => /* @__PURE__ */ new Set([
        ...zr,
        ...Rr.map((or) => or.utrnno)
      ]));
      let Nr = 0, Wr = [];
      const Pr = 50, Ir = 2e3;
      try {
        for (let or = 0; or < Rr.length; or += Pr) {
          const ar = Rr.slice(or, or + Pr).map(async (br) => {
            try {
              await $e(br), Nr++;
            } catch (rn) {
              Wr.push({
                utrnno: br.utrnno,
                error: rn.message
              });
            }
          });
          await Promise.all(ar), or + Pr < Rr.length && await new Promise((br) => setTimeout(br, Ir));
        }
        const zr = `\u0423\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043E: ${Nr}. \u041E\u0448\u0438\u0431\u043E\u043A: ${Wr.length}.`;
        ie(zr, Wr.length === 0 ? "success" : "warning"), Wr.length > 0 && console.error("\u041E\u0448\u0438\u0431\u043A\u0438 \u043E\u043F\u043B\u0430\u0442\u044B:", Wr), setTimeout(() => we(), 1e3);
      } catch {
        ie("\u041A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u043E\u0448\u0438\u0431\u043A\u0430 \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u043C\u0430\u0441\u0441\u043E\u0432\u043E\u0439 \u043E\u043F\u043B\u0430\u0442\u044B", "error");
      } finally {
        O((zr) => {
          const or = new Set(zr);
          return Rr.forEach((Ar) => or.delete(Ar.utrnno)), or;
        });
      }
    }, it = () => {
      ne(false), ut(le), ce([]);
    }, Je = () => {
      ne(false), ce([]);
    }, $t = async () => {
      const workbook = await loadWorkbook();
      if (!workbook) return;
      const {utils$1, writeFileSync} = workbook;
      if (_.length === 0) {
        ie("\u041D\u0435\u0442 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0445 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u0434\u043B\u044F \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430", "warning");
        return;
      }
      const Rr = Re.filter((br) => _.includes(br.id));
      if (Rr.length === 0) return;
      const Nr = {
        id: "ID",
        cardNumber: "\u041D\u043E\u043C\u0435\u0440 \u043A\u0430\u0440\u0442\u044B",
        amount: "\u0421\u0443\u043C\u043C\u0430",
        currency: "\u0412\u0430\u043B\u044E\u0442\u0430",
        localTransactionDate: "\u0414\u0430\u0442\u0430 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438",
        localTransactionTime: "\u0412\u0440\u0435\u043C\u044F",
        terminalId: "\u0422\u0435\u0440\u043C\u0438\u043D\u0430\u043B",
        atmId: "ATM ID",
        utrnno: "Utrnno",
        payed_utrnno: "\u041E\u043F\u043B\u0430\u0442\u0430 - Utrnno",
        payed_isPayed: "\u041E\u043F\u043B\u0430\u0442\u0430 - \u0421\u0442\u0430\u0442\u0443\u0441",
        payed_createdAt: "\u041E\u043F\u043B\u0430\u0442\u0430 - \u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F",
        payed_updatedAt: "\u041E\u043F\u043B\u0430\u0442\u0430 - \u0414\u0430\u0442\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F",
        payed_deletedAt: "\u041E\u043F\u043B\u0430\u0442\u0430 - \u0414\u0430\u0442\u0430 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u044F"
      }, Wr = [
        "cardId",
        "responseCode",
        "responseDescription",
        "reqamt",
        "conamt",
        "acctbal",
        "netbal",
        "conCurrency",
        "reversal",
        "transactionType",
        "transactionTypeName",
        "transactionTypeNumber",
        "terminalAddress",
        "mcc",
        "account",
        "transaction_card_payed"
      ], Ir = [
        ...Object.keys(Rr[0]).filter((br) => !Wr.includes(br) && !br.startsWith("_")),
        "payed_utrnno",
        "payed_isPayed",
        "payed_createdAt",
        "payed_updatedAt",
        "payed_deletedAt"
      ], zr = Rr.map((br) => {
        var _a;
        const rn = {};
        for (const pn of Ir) {
          const Yn = Nr[pn] || pn;
          if (pn.startsWith("payed_")) {
            const Jn = pn.replace("payed_", ""), vn = (_a = br.transaction_card_payed) == null ? void 0 : _a[Jn];
            rn[Yn] = vn ?? "";
          } else pn === "amount" ? rn[Yn] = typeof br[pn] == "number" ? br[pn] / 100 : br[pn] : pn === "currency" ? rn[Yn] = _e(br[pn]) : pn.includes("Date") || pn === "localTransactionDate" ? rn[Yn] = ye(br[pn]) : rn[Yn] = br[pn] !== null && br[pn] !== void 0 ? br[pn] : "";
        }
        return rn;
      }), or = utils$1.json_to_sheet(zr), Ar = Object.keys(zr[0] || {}).map((br) => ({
        wch: Math.max(br.length, ...zr.map((rn) => String(rn[br] ?? "").length)) + 2
      }));
      or["!cols"] = Ar;
      const ar = utils$1.book_new();
      utils$1.book_append_sheet(ar, or, "\u0422\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438"), writeFileSync(ar, `pvn_transactions_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.xlsx`), ie(`\u042D\u043A\u0441\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u043E ${Rr.length} \u0437\u0430\u043F\u0438\u0441\u0435\u0439`, "success"), R([]), T(false);
    }, kt = (Rr, Nr) => {
      Nr ? R((Wr) => [
        ...Wr,
        Rr
      ]) : (R((Wr) => Wr.filter((Pr) => Pr !== Rr)), T(false));
    }, sr = () => {
      R(M ? [] : Re.map((Rr) => Rr.id)), T(!M);
    }, Cr = () => {
      R(Re.filter((Rr) => !be(Rr)).map((Rr) => Rr.id)), T(false);
    }, Ht = () => {
      R(Re.filter((Rr) => be(Rr)).map((Rr) => Rr.id)), T(false);
    }, wr = {
      id: "ID",
      cardNumber: "\u041D\u043E\u043C\u0435\u0440 \u043A\u0430\u0440\u0442\u044B",
      amount: "\u0421\u0443\u043C\u043C\u0430",
      currency: "\u0412\u0430\u043B\u044E\u0442\u0430",
      localTransactionDate: "\u0414\u0430\u0442\u0430 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438",
      localTransactionTime: "\u0412\u0440\u0435\u043C\u044F",
      terminalId: "\u0422\u0435\u0440\u043C\u0438\u043D\u0430\u043B",
      atmId: "ATM ID",
      utrnno: "Utrnno",
      transaction_card_payed: "\u0421\u0442\u0430\u0442\u0443\u0441 \u043E\u043F\u043B\u0430\u0442\u044B"
    }, cr = reactExports.useMemo(() => {
      if (Re.length === 0) return [];
      const Rr = [
        "cardId",
        "responseCode",
        "responseDescription",
        "reqamt",
        "conamt",
        "acctbal",
        "netbal",
        "conCurrency",
        "reversal",
        "transactionType",
        "transactionTypeName",
        "transactionTypeNumber",
        "terminalAddress",
        "mcc",
        "account",
        "transaction_card_payed"
      ];
      return Object.keys(Re[0]).filter((Nr) => !Rr.includes(Nr) && !Nr.startsWith("_"));
    }, [
      Re
    ]), _r = _.length, lr = reactExports.useMemo(() => Re.filter((Rr) => be(Rr)).length, [
      Re
    ]), dr = reactExports.useMemo(() => Re.filter((Rr) => _.includes(Rr.id)).reduce((Rr, Nr) => Rr + (Nr.amount || 0), 0) / 100, [
      Re,
      _
    ]), mn = reactExports.useMemo(() => {
      var _a;
      return Re.length === 0 ? "" : _e((_a = Re[0]) == null ? void 0 : _a.currency);
    }, [
      Re
    ]);
    return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {
      children: jsxRuntimeExports.jsxs("div", {
        className: "page-content-wrapper content-page",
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
                  className: "my-applications-header",
                  children: [
                    jsxRuntimeExports.jsx("button", {
                      className: b ? "Unloading" : "filter-toggle",
                      onClick: () => E(!b),
                      children: "\u0424\u0438\u043B\u044C\u0442\u0440\u044B"
                    }),
                    jsxRuntimeExports.jsx("pre", {
                      children: " "
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: "Unloading",
                      onClick: $t,
                      disabled: _.length === 0,
                      children: "\u0412\u044B\u0433\u0440\u0443\u0437\u043A\u0430 \u0432 Excel"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: "save",
                      onClick: jt,
                      disabled: _.length === 0 || D.size > 0,
                      children: "\u041E\u043F\u043B\u0430\u0442\u0438\u0442\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: M ? "selectAll-toggle" : "",
                      onClick: sr,
                      children: M ? "\u0421\u043D\u044F\u0442\u044C \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0435" : "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: "edit",
                      onClick: Cr,
                      children: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043D\u0435\u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u044B\u0435"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: "save",
                      onClick: Ht,
                      children: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u044B\u0435"
                    }),
                    jsxRuntimeExports.jsxs("div", {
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
                              children: _r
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
                              children: lr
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
                                dr.toLocaleString("ru-RU", {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2
                                }),
                                " ",
                                mn
                              ]
                            })
                          ]
                        })
                      ]
                    })
                  ]
                }),
                b && jsxRuntimeExports.jsxs("div", {
                  className: "filters animate-slideIn",
                  children: [
                    jsxRuntimeExports.jsx("input", {
                      placeholder: "\u041D\u043E\u043C\u0435\u0440 \u043A\u0430\u0440\u0442\u044B",
                      onChange: (Rr) => w((Nr) => ({
                        ...Nr,
                        cardNumber: Rr.target.value
                      }))
                    }),
                    jsxRuntimeExports.jsx("input", {
                      placeholder: "ATM ID",
                      onChange: (Rr) => w((Nr) => ({
                        ...Nr,
                        atmId: Rr.target.value
                      }))
                    }),
                    jsxRuntimeExports.jsx("input", {
                      placeholder: "Utrnno",
                      onChange: (Rr) => w((Nr) => ({
                        ...Nr,
                        utrnno: Rr.target.value
                      }))
                    }),
                    jsxRuntimeExports.jsx("input", {
                      placeholder: "\u0421\u0443\u043C\u043C\u0430",
                      type: "number",
                      onChange: (Rr) => w((Nr) => ({
                        ...Nr,
                        amount: Rr.target.value
                      }))
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "my-applications-sub-header",
                  children: [
                    jsxRuntimeExports.jsxs("div", {
                      children: [
                        "\u0421",
                        " ",
                        jsxRuntimeExports.jsx(Input, {
                          type: "datetime-local",
                          onChange: (Rr) => u("pvn_from_datetime", Rr),
                          value: (i == null ? void 0 : i.pvn_from_datetime) || pe,
                          style: {
                            width: "200px"
                          },
                          id: "pvn_from_datetime"
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      children: [
                        "\u041F\u043E",
                        " ",
                        jsxRuntimeExports.jsx(Input, {
                          type: "datetime-local",
                          onChange: (Rr) => u("pvn_to_datetime", Rr),
                          value: (i == null ? void 0 : i.pvn_to_datetime) || xe,
                          style: {
                            width: "200px"
                          },
                          id: "pvn_to_datetime"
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
                  children: v ? jsxRuntimeExports.jsx("div", {
                    style: {
                      padding: "2rem"
                    },
                    children: jsxRuntimeExports.jsx(Spinner, {
                      center: true,
                      label: "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438 \u041F\u0412\u041D"
                    })
                  }) : Re.length === 0 ? jsxRuntimeExports.jsx("div", {
                    style: {
                      textAlign: "center",
                      padding: "2rem",
                      color: "gray"
                    },
                    children: "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u0434\u043B\u044F \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F"
                  }) : jsxRuntimeExports.jsxs("table", {
                    className: "eqms-table",
                    children: [
                      jsxRuntimeExports.jsx("thead", {
                        children: jsxRuntimeExports.jsxs("tr", {
                          children: [
                            jsxRuntimeExports.jsx("th", {
                              className: "eqms-th eqms-th--checkbox",
                              children: jsxRuntimeExports.jsx("input", {
                                type: "checkbox",
                                className: "custom-checkbox",
                                checked: M,
                                onChange: sr
                              })
                            }),
                            cr.map((Rr) => jsxRuntimeExports.jsxs("th", {
                              className: `eqms-th eqms-th--sortable${p === Rr ? " eqms-th--active" : ""}`,
                              onClick: () => Se(Rr),
                              children: [
                                jsxRuntimeExports.jsx("span", {
                                  className: "eqms-th__label",
                                  children: wr[Rr] || Rr
                                }),
                                jsxRuntimeExports.jsx("span", {
                                  className: "eqms-th__icon",
                                  children: p === Rr ? h === "asc" ? jsxRuntimeExports.jsx(BsArrowUp, {}) : jsxRuntimeExports.jsx(BsArrowDown, {}) : jsxRuntimeExports.jsx(BsArrowDownUp, {
                                    className: "eqms-th__icon--idle"
                                  })
                                })
                              ]
                            }, Rr)),
                            jsxRuntimeExports.jsx("th", {
                              className: "eqms-th",
                              children: "\u0421\u0442\u0430\u0442\u0443\u0441 \u043E\u043F\u043B\u0430\u0442\u044B"
                            }),
                            jsxRuntimeExports.jsx("th", {
                              className: "eqms-th",
                              children: "\u0414\u0430\u0442\u0430 \u043E\u043F\u043B\u0430\u0442\u044B"
                            }),
                            jsxRuntimeExports.jsx("th", {
                              className: "eqms-th active-table",
                              children: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F"
                            })
                          ]
                        })
                      }),
                      jsxRuntimeExports.jsx("tbody", {
                        children: Re.map((Rr) => {
                          var _a;
                          const Nr = be(Rr), Wr = D.has(Rr.utrnno);
                          return jsxRuntimeExports.jsxs("tr", {
                            style: {
                              backgroundColor: Nr ? "#e6ffe6" : "transparent"
                            },
                            children: [
                              jsxRuntimeExports.jsx("td", {
                                children: jsxRuntimeExports.jsx("input", {
                                  type: "checkbox",
                                  className: "custom-checkbox",
                                  checked: _.includes(Rr.id),
                                  onChange: (Pr) => kt(Rr.id, Pr.target.checked)
                                })
                              }),
                              cr.map((Pr) => {
                                let Ir = Rr[Pr];
                                return (Pr.includes("Date") || Pr === "localTransactionDate") && (Ir = ye(Ir)), Pr === "currency" && typeof Ir == "number" && (Ir = _e(Ir)), Pr === "amount" && typeof Ir == "number" && (Ir = Ae(Ir)), jsxRuntimeExports.jsx("td", {
                                  children: Ir
                                }, Pr);
                              }),
                              jsxRuntimeExports.jsx("td", {
                                children: jsxRuntimeExports.jsxs("div", {
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "10px",
                                    color: Nr ? "green" : "gray",
                                    fontWeight: Nr ? "500" : "normal"
                                  },
                                  children: [
                                    Nr ? jsxRuntimeExports.jsx(FcOk, {
                                      style: {
                                        fontSize: 22
                                      }
                                    }) : jsxRuntimeExports.jsx(FcProcess, {
                                      style: {
                                        fontSize: 22
                                      }
                                    }),
                                    jsxRuntimeExports.jsx("span", {
                                      children: Nr ? "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E" : "\u041D\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043E"
                                    })
                                  ]
                                })
                              }),
                              jsxRuntimeExports.jsx("td", {
                                children: ((_a = Rr.transaction_card_payed) == null ? void 0 : _a.createdAt) ? ye(Rr.transaction_card_payed.createdAt) : ""
                              }),
                              jsxRuntimeExports.jsx("td", {
                                className: "active-table",
                                children: jsxRuntimeExports.jsx("button", {
                                  className: `pay-button ${Nr ? "paid" : ""}`,
                                  onClick: () => Pe(Rr),
                                  disabled: Wr || Nr,
                                  style: {
                                    padding: "8px 12px",
                                    borderRadius: "6px",
                                    border: "none",
                                    cursor: Nr || Wr ? "not-allowed" : "pointer",
                                    opacity: Nr || Wr ? 0.6 : 1,
                                    color: "var(--text-color)",
                                    fontWeight: "500",
                                    transition: "all 0.2s",
                                    minWidth: "120px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: "8px"
                                  },
                                  children: Wr ? jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {
                                    children: "\u041E\u043F\u043B\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F..."
                                  }) : Nr ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                                    children: [
                                      jsxRuntimeExports.jsx("img", {
                                        src: PayedIcon,
                                        width: "24",
                                        height: "24",
                                        alt: "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E"
                                      }),
                                      "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E"
                                    ]
                                  }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                                    children: [
                                      jsxRuntimeExports.jsx("img", {
                                        src: PayIcon,
                                        width: "24",
                                        height: "24",
                                        alt: "\u041E\u043F\u043B\u0430\u0442\u0438\u0442\u044C"
                                      }),
                                      "\u041E\u043F\u043B\u0430\u0442\u0438\u0442\u044C"
                                    ]
                                  })
                                })
                              })
                            ]
                          }, Rr.id);
                        })
                      })
                    ]
                  })
                })
              ]
            })
          }),
          S && jsxRuntimeExports.jsx(AlertMessage, {
            message: S.message,
            type: S.type,
            onClose: () => C(null)
          }),
          te && jsxRuntimeExports.jsx("div", {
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
                        "\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u043E\u043F\u043B\u0430\u0442\u0438\u0442\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438?",
                        jsxRuntimeExports.jsx("br", {}),
                        "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E: ",
                        le.length,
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
                      onClick: it,
                      children: "\u0414\u0430, \u043E\u043F\u043B\u0430\u0442\u0438\u0442\u044C"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: "cancel-btn",
                      onClick: Je,
                      children: "\u041E\u0442\u043C\u0435\u043D\u0430"
                    })
                  ]
                })
              ]
            })
          }),
          fe && jsxRuntimeExports.jsx("div", {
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
                        "\u0412\u044B \u0442\u043E\u0447\u043D\u043E \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u043E\u043F\u043B\u0430\u0442\u0438\u0442\u044C \u044D\u0442\u0443 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u044E?",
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
                      onClick: Te,
                      children: "\u0414\u0430, \u043E\u043F\u043B\u0430\u0442\u0438\u0442\u044C"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: "cancel-btn",
                      onClick: Ie,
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

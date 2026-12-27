// Recovered from the production release. Shared dependencies are bound once.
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
    const { data: i, setData: u } = useFormStore(), [d, f] = reactExports.useState([]), [p, m] = reactExports.useState("id"), [h, g] = reactExports.useState("desc"), [v, A] = reactExports.useState(false), [b, E] = reactExports.useState(false), [j, w] = reactExports.useState({}), [S, C] = reactExports.useState(null), [_, R] = reactExports.useState([]), [D, T] = reactExports.useState(false), [O, M] = reactExports.useState(/* @__PURE__ */ new Set()), H = "http://10.65.10.20:5000", Y = localStorage.getItem("access_token"), [ee, ne] = reactExports.useState(false), [ie, se] = reactExports.useState([]), [fe, de] = reactExports.useState(false), [he, Ae] = reactExports.useState(null), ce = reactExports.useRef(null), oe = reactExports.useRef(null);
    if (!oe.current) {
      const rr = /* @__PURE__ */ new Date(), wr = new Date(rr.getTime() - 5 * 6e4);
      oe.current = {
        from: wr.toISOString().slice(0, 16),
        to: rr.toISOString().slice(0, 16)
      };
    }
    const pe = oe.current.from, ue = oe.current.to, le = (rr, wr = "success") => {
      C({
        message: rr,
        type: wr
      }), setTimeout(() => C(null), 3500);
    }, ve = (rr) => {
      const wr = rr.transaction_card_payed;
      return wr ? wr.is_payed === true || wr.isPayed === true : false;
    }, ge = (rr) => typeof rr != "number" ? rr : (rr / 100).toLocaleString("ru-RU", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }), be = (rr) => {
      if (!rr) return "";
      try {
        const wr = new Date(rr);
        if (isNaN(wr)) return rr;
        if (rr.includes("0001-01-01")) return "\u041D\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043E";
        const Tr = (cr) => String(cr).padStart(2, "0");
        return `${wr.getFullYear()}-${Tr(wr.getMonth() + 1)}-${Tr(wr.getDate())} ${Tr(wr.getHours())}:${Tr(wr.getMinutes())}:${Tr(wr.getSeconds())}`;
      } catch {
        return rr;
      }
    }, Ee = (rr) => rr === 972 ? "TJS" : rr === 810 ? "RUB" : rr === 840 ? "USD" : rr === 978 ? "EUR" : rr, _e = reactExports.useCallback(async () => {
      ce.current && (clearTimeout(ce.current), ce.current = null);
      const rr = (i == null ? void 0 : i.pvn_from_datetime) || pe, wr = (i == null ? void 0 : i.pvn_to_datetime) || ue;
      if (new Date(rr) > new Date(wr)) {
        le("\u0414\u0430\u0442\u0430 \u043D\u0430\u0447\u0430\u043B\u0430 \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u043F\u043E\u0437\u0436\u0435 \u0434\u0430\u0442\u044B \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u044F", "error");
        return;
      }
      try {
        A(true);
        const Tr = new Date(rr).toISOString(), cr = new Date(wr).toISOString(), xr = `${H}/pvn/transactions?from=${encodeURIComponent(Tr)}&to=${encodeURIComponent(cr)}`, Ur = await fetch(xr, {
          method: "GET",
          headers: Y ? {
            Authorization: `Bearer ${Y}`
          } : {}
        });
        if (!Ur.ok) {
          const mr = await Ur.json().catch(() => ({}));
          throw new Error(mr.error || `\u041E\u0448\u0438\u0431\u043A\u0430 HTTP ${Ur.status}`);
        }
        const er = await Ur.json();
        f(er || []), le(`\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E ${er.length} \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0439`, "success");
      } catch (Tr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445:", Tr), le(Tr.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0435\u0440\u0432\u0435\u0440.", "error"), f([]);
      } finally {
        A(false);
      }
    }, [
      i == null ? void 0 : i.pvn_from_datetime,
      i == null ? void 0 : i.pvn_to_datetime,
      H,
      Y,
      pe,
      ue
    ]);
    reactExports.useEffect(() => ((i == null ? void 0 : i.pvn_from_datetime) && (i == null ? void 0 : i.pvn_to_datetime) && (ce.current && clearTimeout(ce.current), ce.current = setTimeout(() => {
      _e();
    }, 500)), () => {
      ce.current && clearTimeout(ce.current);
    }), [
      i == null ? void 0 : i.pvn_from_datetime,
      i == null ? void 0 : i.pvn_to_datetime,
      _e
    ]), reactExports.useEffect(() => {
      (i == null ? void 0 : i.pvn_from_datetime) || u("pvn_from_datetime", pe), (i == null ? void 0 : i.pvn_to_datetime) || u("pvn_to_datetime", ue);
    }, []);
    const xe = reactExports.useMemo(() => Array.isArray(d) ? d.filter((rr) => Object.entries(j).every(([wr, Tr]) => {
      if (!Tr) return true;
      const cr = rr[wr];
      return cr == null ? false : typeof cr == "number" ? String(cr).includes(Tr) : typeof cr == "boolean" ? String(cr).toLowerCase() === Tr.toLowerCase() : typeof cr == "string" ? cr.toLowerCase().includes(String(Tr).toLowerCase()) : false;
    })) : [], [
      d,
      j
    ]), Se = (rr) => {
      p === rr ? g((wr) => wr === "asc" ? "desc" : "asc") : (m(rr), g("asc"));
    }, je = reactExports.useMemo(() => {
      const rr = [
        ...xe
      ];
      return rr.sort((wr, Tr) => {
        const cr = wr[p], xr = Tr[p];
        if (cr == null && xr == null) return 0;
        if (cr == null) return 1;
        if (xr == null) return -1;
        const Ur = typeof cr == "number" && typeof xr == "number" ? cr - xr : String(cr).localeCompare(String(xr), "ru", {
          numeric: true
        });
        return h === "asc" ? Ur : -Ur;
      }), rr;
    }, [
      xe,
      p,
      h
    ]), Te = async (rr) => {
      const wr = await fetch(`${H}/pvn/transactions/pay`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${Y}`
        },
        body: JSON.stringify(rr)
      }), Tr = await wr.json();
      if (!wr.ok) throw new Error(Tr.error || `\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430: ${wr.status}`);
      if (Tr.error) throw new Error(Tr.error);
      return Tr;
    }, Ie = (rr) => {
      if (ve(rr)) {
        le("\u0422\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u044F \u0443\u0436\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u0430", "warning");
        return;
      }
      Ae(rr), de(true);
    }, ke = async () => {
      if (!he) return;
      de(false);
      const rr = he;
      Ae(null), M((wr) => /* @__PURE__ */ new Set([
        ...wr,
        rr.utrnno
      ]));
      try {
        await Te(rr), le("\u041E\u043F\u043B\u0430\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430!", "success"), setTimeout(() => _e(), 1e3);
      } catch (wr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043E\u043F\u043B\u0430\u0442\u044B:", wr), le(wr.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043E\u043F\u043B\u0430\u0442\u0443", "error");
      } finally {
        M((wr) => {
          const Tr = new Set(wr);
          return Tr.delete(rr.utrnno), Tr;
        });
      }
    }, $e = () => {
      de(false), Ae(null);
    }, ct = async () => {
      const rr = je.filter((wr) => _.includes(wr.id) && !ve(wr));
      if (rr.length === 0) {
        le("\u041D\u0435\u0442 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0445 \u043D\u0435\u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u044B\u0445 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u0434\u043B\u044F \u043E\u043F\u043B\u0430\u0442\u044B", "warning");
        return;
      }
      se(rr), ne(true);
    }, jt = async (rr) => {
      M((Ur) => /* @__PURE__ */ new Set([
        ...Ur,
        ...rr.map((er) => er.utrnno)
      ]));
      let wr = 0, Tr = [];
      const cr = 50, xr = 2e3;
      try {
        for (let er = 0; er < rr.length; er += cr) {
          const nr = rr.slice(er, er + cr).map(async (yr) => {
            try {
              await Te(yr), wr++;
            } catch (rn) {
              Tr.push({
                utrnno: yr.utrnno,
                error: rn.message
              });
            }
          });
          await Promise.all(nr), er + cr < rr.length && await new Promise((yr) => setTimeout(yr, xr));
        }
        const Ur = `\u0423\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043E: ${wr}. \u041E\u0448\u0438\u0431\u043E\u043A: ${Tr.length}.`;
        le(Ur, Tr.length === 0 ? "success" : "warning"), Tr.length > 0 && console.error("\u041E\u0448\u0438\u0431\u043A\u0438 \u043E\u043F\u043B\u0430\u0442\u044B:", Tr), setTimeout(() => _e(), 1e3);
      } catch {
        le("\u041A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u043E\u0448\u0438\u0431\u043A\u0430 \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u043C\u0430\u0441\u0441\u043E\u0432\u043E\u0439 \u043E\u043F\u043B\u0430\u0442\u044B", "error");
      } finally {
        M((Ur) => {
          const er = new Set(Ur);
          return rr.forEach((mr) => er.delete(mr.utrnno)), er;
        });
      }
    }, St = () => {
      ne(false), jt(ie), se([]);
    }, it = () => {
      ne(false), se([]);
    }, Ft = async () => {
      const workbook = await loadWorkbook();
      if (!workbook) return;
      const {utils$1, writeFileSync} = workbook;
      if (_.length === 0) {
        le("\u041D\u0435\u0442 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0445 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u0434\u043B\u044F \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430", "warning");
        return;
      }
      const rr = je.filter((yr) => _.includes(yr.id));
      if (rr.length === 0) return;
      const wr = {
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
      }, Tr = [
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
      ], xr = [
        ...Object.keys(rr[0]).filter((yr) => !Tr.includes(yr) && !yr.startsWith("_")),
        "payed_utrnno",
        "payed_isPayed",
        "payed_createdAt",
        "payed_updatedAt",
        "payed_deletedAt"
      ], Ur = rr.map((yr) => {
        var _a;
        const rn = {};
        for (const mn of xr) {
          const Gn = wr[mn] || mn;
          if (mn.startsWith("payed_")) {
            const Qn = mn.replace("payed_", ""), bn = (_a = yr.transaction_card_payed) == null ? void 0 : _a[Qn];
            rn[Gn] = bn ?? "";
          } else mn === "amount" ? rn[Gn] = typeof yr[mn] == "number" ? yr[mn] / 100 : yr[mn] : mn === "currency" ? rn[Gn] = Ee(yr[mn]) : mn.includes("Date") || mn === "localTransactionDate" ? rn[Gn] = be(yr[mn]) : rn[Gn] = yr[mn] !== null && yr[mn] !== void 0 ? yr[mn] : "";
        }
        return rn;
      }), er = utils$1.json_to_sheet(Ur), mr = Object.keys(Ur[0] || {}).map((yr) => ({
        wch: Math.max(yr.length, ...Ur.map((rn) => String(rn[yr] ?? "").length)) + 2
      }));
      er["!cols"] = mr;
      const nr = utils$1.book_new();
      utils$1.book_append_sheet(nr, er, "\u0422\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438"), writeFileSync(nr, `pvn_transactions_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.xlsx`), le(`\u042D\u043A\u0441\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u043E ${rr.length} \u0437\u0430\u043F\u0438\u0441\u0435\u0439`, "success"), R([]), T(false);
    }, kt = (rr, wr) => {
      wr ? R((Tr) => [
        ...Tr,
        rr
      ]) : (R((Tr) => Tr.filter((cr) => cr !== rr)), T(false));
    }, pr = () => {
      R(D ? [] : je.map((rr) => rr.id)), T(!D);
    }, Ir = () => {
      R(je.filter((rr) => !ve(rr)).map((rr) => rr.id)), T(false);
    }, vr = () => {
      R(je.filter((rr) => ve(rr)).map((rr) => rr.id)), T(false);
    }, zt = {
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
    }, or = reactExports.useMemo(() => {
      if (je.length === 0) return [];
      const rr = [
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
      return Object.keys(je[0]).filter((wr) => !rr.includes(wr) && !wr.startsWith("_"));
    }, [
      je
    ]), _r = _.length, $t = reactExports.useMemo(() => je.filter((rr) => ve(rr)).length, [
      je
    ]), ir = reactExports.useMemo(() => je.filter((rr) => _.includes(rr.id)).reduce((rr, wr) => rr + (wr.amount || 0), 0) / 100, [
      je,
      _
    ]), Pr = reactExports.useMemo(() => {
      var _a;
      return je.length === 0 ? "" : Ee((_a = je[0]) == null ? void 0 : _a.currency);
    }, [
      je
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
                      onClick: Ft,
                      disabled: _.length === 0,
                      children: "\u0412\u044B\u0433\u0440\u0443\u0437\u043A\u0430 \u0432 Excel"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: "save",
                      onClick: ct,
                      disabled: _.length === 0 || O.size > 0,
                      children: "\u041E\u043F\u043B\u0430\u0442\u0438\u0442\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: D ? "selectAll-toggle" : "",
                      onClick: pr,
                      children: D ? "\u0421\u043D\u044F\u0442\u044C \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0435" : "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: "edit",
                      onClick: Ir,
                      children: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043D\u0435\u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u044B\u0435"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: "save",
                      onClick: vr,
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
                              children: $t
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
                                ir.toLocaleString("ru-RU", {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2
                                }),
                                " ",
                                Pr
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
                      onChange: (rr) => w((wr) => ({
                        ...wr,
                        cardNumber: rr.target.value
                      }))
                    }),
                    jsxRuntimeExports.jsx("input", {
                      placeholder: "ATM ID",
                      onChange: (rr) => w((wr) => ({
                        ...wr,
                        atmId: rr.target.value
                      }))
                    }),
                    jsxRuntimeExports.jsx("input", {
                      placeholder: "Utrnno",
                      onChange: (rr) => w((wr) => ({
                        ...wr,
                        utrnno: rr.target.value
                      }))
                    }),
                    jsxRuntimeExports.jsx("input", {
                      placeholder: "\u0421\u0443\u043C\u043C\u0430",
                      type: "number",
                      onChange: (rr) => w((wr) => ({
                        ...wr,
                        amount: rr.target.value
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
                          onChange: (rr) => u("pvn_from_datetime", rr),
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
                          onChange: (rr) => u("pvn_to_datetime", rr),
                          value: (i == null ? void 0 : i.pvn_to_datetime) || ue,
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
                  }) : je.length === 0 ? jsxRuntimeExports.jsx("div", {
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
                                checked: D,
                                onChange: pr
                              })
                            }),
                            or.map((rr) => jsxRuntimeExports.jsxs("th", {
                              className: `eqms-th eqms-th--sortable${p === rr ? " eqms-th--active" : ""}`,
                              onClick: () => Se(rr),
                              children: [
                                jsxRuntimeExports.jsx("span", {
                                  className: "eqms-th__label",
                                  children: zt[rr] || rr
                                }),
                                jsxRuntimeExports.jsx("span", {
                                  className: "eqms-th__icon",
                                  children: p === rr ? h === "asc" ? jsxRuntimeExports.jsx(BsArrowUp, {}) : jsxRuntimeExports.jsx(BsArrowDown, {}) : jsxRuntimeExports.jsx(BsArrowDownUp, {
                                    className: "eqms-th__icon--idle"
                                  })
                                })
                              ]
                            }, rr)),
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
                        children: je.map((rr) => {
                          var _a;
                          const wr = ve(rr), Tr = O.has(rr.utrnno);
                          return jsxRuntimeExports.jsxs("tr", {
                            style: {
                              backgroundColor: wr ? "#e6ffe6" : "transparent"
                            },
                            children: [
                              jsxRuntimeExports.jsx("td", {
                                children: jsxRuntimeExports.jsx("input", {
                                  type: "checkbox",
                                  className: "custom-checkbox",
                                  checked: _.includes(rr.id),
                                  onChange: (cr) => kt(rr.id, cr.target.checked)
                                })
                              }),
                              or.map((cr) => {
                                let xr = rr[cr];
                                return (cr.includes("Date") || cr === "localTransactionDate") && (xr = be(xr)), cr === "currency" && typeof xr == "number" && (xr = Ee(xr)), cr === "amount" && typeof xr == "number" && (xr = ge(xr)), jsxRuntimeExports.jsx("td", {
                                  children: xr
                                }, cr);
                              }),
                              jsxRuntimeExports.jsx("td", {
                                children: jsxRuntimeExports.jsxs("div", {
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "10px",
                                    color: wr ? "green" : "gray",
                                    fontWeight: wr ? "500" : "normal"
                                  },
                                  children: [
                                    wr ? jsxRuntimeExports.jsx(FcOk, {
                                      style: {
                                        fontSize: 22
                                      }
                                    }) : jsxRuntimeExports.jsx(FcProcess, {
                                      style: {
                                        fontSize: 22
                                      }
                                    }),
                                    jsxRuntimeExports.jsx("span", {
                                      children: wr ? "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E" : "\u041D\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043E"
                                    })
                                  ]
                                })
                              }),
                              jsxRuntimeExports.jsx("td", {
                                children: ((_a = rr.transaction_card_payed) == null ? void 0 : _a.createdAt) ? be(rr.transaction_card_payed.createdAt) : ""
                              }),
                              jsxRuntimeExports.jsx("td", {
                                className: "active-table",
                                children: jsxRuntimeExports.jsx("button", {
                                  className: `pay-button ${wr ? "paid" : ""}`,
                                  onClick: () => Ie(rr),
                                  disabled: Tr || wr,
                                  style: {
                                    padding: "8px 12px",
                                    borderRadius: "6px",
                                    border: "none",
                                    cursor: wr || Tr ? "not-allowed" : "pointer",
                                    opacity: wr || Tr ? 0.6 : 1,
                                    color: "var(--text-color)",
                                    fontWeight: "500",
                                    transition: "all 0.2s",
                                    minWidth: "120px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: "8px"
                                  },
                                  children: Tr ? jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {
                                    children: "\u041E\u043F\u043B\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F..."
                                  }) : wr ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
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
                          }, rr.id);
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
          ee && jsxRuntimeExports.jsx("div", {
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
                        ie.length,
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
                      onClick: St,
                      children: "\u0414\u0430, \u043E\u043F\u043B\u0430\u0442\u0438\u0442\u044C"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: "cancel-btn",
                      onClick: it,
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
                      onClick: ke,
                      children: "\u0414\u0430, \u043E\u043F\u043B\u0430\u0442\u0438\u0442\u044C"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: "cancel-btn",
                      onClick: $e,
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

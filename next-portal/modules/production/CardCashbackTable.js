// Recovered from the production release. Shared dependencies are bound once.
export default function bindCardCashbackTable({
  Button$2,
  CardCashbackStatistics,
  CashbackLogsModal,
  CashbackStatistics,
  Input$1,
  Modal$2,
  RangePicker$2,
  RefIcon$G,
  RefIcon$s,
  Space$1,
  Spinner,
  Table,
  Tag,
  apiClient,
  cardCashbackState,
  fetchCardFios,
  filterCashbackItemsByDate,
  getCurrencyCode$1,
  jsxRuntimeExports,
  reactExports,
  useExcelExport
}) {
  return () => {
    var _a;
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(true), [p, m] = reactExports.useState(null), [h, g] = reactExports.useState(null), [v, A] = reactExports.useState({}), [b, E] = reactExports.useState({
      columnKey: "created_at",
      order: "descend"
    }), [j, w] = reactExports.useState(false), [S, C] = reactExports.useState(true), [_, R] = reactExports.useState([
      "",
      ""
    ]), [D, T] = reactExports.useState(null), [O, M] = reactExports.useState(null), [H, Y] = reactExports.useState(null), [ee, ne] = reactExports.useState(false), ie = reactExports.useRef(false), se = "http://10.65.10.20:7575", { exportToExcel: fe } = useExcelExport(), de = async (je) => {
      try {
        const Te = [
          ...new Set(je.map((ke) => ke.card_id).filter(Boolean))
        ];
        if (Te.length === 0) return;
        const Ie = await fetchCardFios(Te);
        Ie && Ie.data && A(Ie.data);
      } catch (Te) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u0438 \u0424\u0418\u041E:", Te);
      }
    }, he = reactExports.useCallback(async (je = false) => {
      var _a2, _b;
      try {
        je || (f(true), m(null));
        const Ie = (await apiClient(`${se}/card-cashback`)).data;
        Array.isArray(Ie) ? (u(Ie), je || de(Ie)) : Ie && Array.isArray(Ie.data) ? (u(Ie.data), je || de(Ie.data)) : u([]);
      } catch (Te) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438:", Te), je || m(((_b = (_a2 = Te.response) == null ? void 0 : _a2.data) == null ? void 0 : _b.error) || Te.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445");
      } finally {
        je || f(false);
      }
    }, [
      se
    ]), Ae = i.some((je) => cardCashbackState(je).pending);
    reactExports.useEffect(() => {
      if (!Ae) return;
      const je = window.setInterval(() => {
        document.visibilityState !== "hidden" && he(true);
      }, 15e3);
      return () => window.clearInterval(je);
    }, [
      Ae,
      he
    ]), reactExports.useEffect(() => {
      he(), (async () => {
        try {
          const Ie = await (await fetch("http://10.64.1.10/services/bal.php?acc=26202972190810638243")).text(), ke = JSON.parse(Ie);
          ke && ke.length > 0 && g(ke[0].bal);
        } catch (Te) {
          console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u0438 \u0431\u0430\u043B\u0430\u043D\u0441\u0430:", Te);
        }
      })();
    }, [
      he
    ]);
    const ce = reactExports.useCallback(() => {
      he();
    }, [
      he
    ]), oe = reactExports.useMemo(() => filterCashbackItemsByDate(i, _[0], _[1]), [
      i,
      _
    ]), pe = reactExports.useMemo(() => {
      if (!_[0] || !_[1]) return "\u0417\u0430 \u0432\u0435\u0441\u044C \u043F\u0435\u0440\u0438\u043E\u0434";
      const je = (Te) => Te.split("-").reverse().join(".");
      return `${je(_[0])} \u2014 ${je(_[1])}`;
    }, [
      _
    ]), ue = reactExports.useCallback(async (je) => {
      var _a2, _b;
      try {
        await apiClient.post(`${se}/card-cashback/pay/${je}`), he();
      } catch (Te) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u043F\u043B\u0430\u0442\u0435:", Te), alert(((_b = (_a2 = Te.response) == null ? void 0 : _a2.data) == null ? void 0 : _b.error) || Te.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0435 \u043F\u043B\u0430\u0442\u0435\u0436\u0430");
      }
    }, [
      se,
      he
    ]), le = reactExports.useCallback(async (je) => {
      var _a2, _b;
      if (!ie.current) {
        ie.current = true, Y(je);
        try {
          const Te = await apiClient(`${se}/card-cashback/return/${encodeURIComponent(je)}/preview`);
          M({
            utrno: je,
            data: Te.data
          });
        } catch (Te) {
          alert(((_b = (_a2 = Te.response) == null ? void 0 : _a2.data) == null ? void 0 : _b.error) || Te.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0440\u0435\u043A\u0432\u0438\u0437\u0438\u0442\u044B \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0430");
        } finally {
          Y(null), ie.current = false;
        }
      }
    }, [
      se
    ]), ve = reactExports.useCallback(async () => {
      var _a2, _b, _c;
      if (!(!((_a2 = O == null ? void 0 : O.data) == null ? void 0 : _a2.eligible) || ie.current)) {
        ie.current = true, ne(true);
        try {
          await apiClient.post(`${se}/card-cashback/return/${encodeURIComponent(O.utrno)}`), M(null), await he();
        } catch (je) {
          alert(((_c = (_b = je.response) == null ? void 0 : _b.data) == null ? void 0 : _c.error) || je.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0435 \u043A\u0435\u0448\u0431\u0435\u043A\u0430");
        } finally {
          ne(false), ie.current = false;
        }
      }
    }, [
      se,
      O,
      he
    ]), ge = reactExports.useCallback(async (je) => {
      var _a2, _b;
      try {
        await apiClient.post(`${se}/card-cashback/${encodeURIComponent(je)}/refresh-status`), await he();
      } catch (Te) {
        alert(((_b = (_a2 = Te.response) == null ? void 0 : _a2.data) == null ? void 0 : _b.error) || Te.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0443\u0441");
      }
    }, [
      se,
      he
    ]), be = reactExports.useCallback(async (je) => {
      if (window.confirm("\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0443\u0441 \u0432 '\u0412 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0435'?")) try {
        await apiClient.post(`${se}/card-cashback/reset/${je}`), he();
      } catch (Te) {
        console.error("Reset cashback status error:", Te), alert("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0443\u0441");
      }
    }, [
      se,
      he
    ]), Ee = (je, Te, Ie) => {
      E(Ie);
    }, _e = (je, Te) => ({
      filterDropdown: ({ setSelectedKeys: Ie, selectedKeys: ke, confirm: $e, clearFilters: ct }) => jsxRuntimeExports.jsxs("div", {
        style: {
          padding: 8
        },
        children: [
          jsxRuntimeExports.jsx(Input$1, {
            placeholder: `\u041F\u043E\u0438\u0441\u043A ${Te}`,
            value: ke[0],
            onChange: (jt) => Ie(jt.target.value ? [
              jt.target.value
            ] : []),
            onPressEnter: () => $e(),
            style: {
              marginBottom: 8,
              display: "block"
            }
          }),
          jsxRuntimeExports.jsxs(Space$1, {
            children: [
              jsxRuntimeExports.jsx(Button$2, {
                type: "primary",
                onClick: () => $e(),
                icon: jsxRuntimeExports.jsx(RefIcon$G, {}),
                size: "small",
                style: {
                  width: 90
                },
                children: "\u041F\u043E\u0438\u0441\u043A"
              }),
              jsxRuntimeExports.jsx(Button$2, {
                onClick: () => ct(),
                size: "small",
                style: {
                  width: 90
                },
                children: "\u0421\u0431\u0440\u043E\u0441"
              })
            ]
          })
        ]
      }),
      filterIcon: (Ie) => jsxRuntimeExports.jsx(RefIcon$G, {
        style: {
          color: Ie ? "#1890ff" : void 0
        }
      }),
      onFilter: (Ie, ke) => ke[je] ? ke[je].toString().toLowerCase().includes(Ie.toLowerCase()) : false
    }), xe = reactExports.useMemo(() => [
      {
        title: "ID",
        dataIndex: "id",
        key: "id",
        sorter: (je, Te) => je.id - Te.id,
        width: 80,
        sortOrder: b.columnKey === "id" ? b.order : null
      },
      {
        title: "\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F",
        dataIndex: "created_at",
        key: "created_at",
        sorter: (je, Te) => new Date(je.created_at) - new Date(Te.created_at),
        render: (je) => je ? new Date(je).toLocaleString("ru-RU") : "-",
        sortOrder: b.columnKey === "created_at" ? b.order : null
      },
      {
        title: "\u0414\u0430\u0442\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F",
        dataIndex: "updated_at",
        key: "updated_at",
        sorter: (je, Te) => new Date(je.updated_at) - new Date(Te.updated_at),
        render: (je) => je ? new Date(je).toLocaleString("ru-RU") : "-",
        sortOrder: b.columnKey === "updated_at" ? b.order : null
      },
      {
        title: "\u0421\u0443\u043C\u043C\u0430 \u043A\u044D\u0448\u0431\u044D\u043A\u0430",
        dataIndex: "amount",
        key: "amount",
        sorter: (je, Te) => je.amount - Te.amount,
        render: (je, Te) => `${Number(je || Te.cashback_amount || 0).toFixed(2)} TJS`
      },
      {
        title: "\u0421\u0443\u043C\u043C\u0430 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",
        dataIndex: "transaction_amount",
        key: "transaction_amount",
        sorter: (je, Te) => je.transaction_amount - Te.transaction_amount,
        render: (je, Te) => `${Number((je || Te.amount || 0) / 100).toFixed(2)} ${getCurrencyCode$1(String(Te.currency || "").padStart(3, "0"))}`
      },
      {
        title: "\u0421\u0443\u043C\u043C\u0430 \u0441\u043F\u0438\u0441\u0430\u043D\u0438\u044F",
        dataIndex: "conamt",
        key: "conamt",
        sorter: (je, Te) => je.conamt - Te.conamt,
        render: (je, Te) => `${je || 0} ${getCurrencyCode$1(String(Te.concurrency || ""))}`
      },
      {
        title: "UTRNO",
        dataIndex: "utrno",
        key: "utrno",
        ..._e("utrno", "UTRNO")
      },
      {
        title: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u044D\u0448\u0431\u044D\u043A\u0430",
        dataIndex: "cashback_name",
        key: "cashback_name",
        ..._e("cashback_name", "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u044D\u0448\u0431\u044D\u043A\u0430")
      },
      {
        title: "\u041D\u043E\u043C\u0435\u0440 \u043A\u0430\u0440\u0442\u044B",
        dataIndex: "card_number",
        key: "card_number",
        ..._e("card_number", "\u041D\u043E\u043C\u0435\u0440 \u043A\u0430\u0440\u0442\u044B")
      },
      {
        title: "ID \u043A\u0430\u0440\u0442\u044B",
        dataIndex: "card_id",
        key: "card_id",
        ..._e("card_id", "ID \u043A\u0430\u0440\u0442\u044B")
      },
      {
        title: "\u0424\u0418\u041E",
        dataIndex: "client_full_name",
        key: "client_full_name",
        render: (je, Te) => Te.client_fio || Te.client_full_name || v[Te.card_id] || "-"
      },
      {
        title: "\u041D\u043E\u043C\u0435\u0440 \u0441\u0447\u0435\u0442\u0430",
        dataIndex: "account_number",
        key: "account_number",
        ..._e("account_number", "\u041D\u043E\u043C\u0435\u0440 \u0441\u0447\u0435\u0442\u0430")
      },
      {
        title: "ATM ID",
        dataIndex: "atm_id",
        key: "atm_id",
        ..._e("atm_id", "ATM ID")
      },
      {
        title: "\u0410\u0434\u0440\u0435\u0441 \u0442\u0435\u0440\u043C\u0438\u043D\u0430\u043B\u0430",
        dataIndex: "terminal_address",
        key: "terminal_address",
        ..._e("terminal_address", "\u0410\u0434\u0440\u0435\u0441 \u0442\u0435\u0440\u043C\u0438\u043D\u0430\u043B\u0430"),
        ellipsis: true
      },
      {
        title: "\u0421\u0442\u0430\u0442\u0443\u0441",
        dataIndex: "status",
        key: "status",
        filters: [
          {
            text: "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E",
            value: "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E"
          },
          {
            text: "\u041E\u0448\u0438\u0431\u043A\u0430 \u0410\u0411\u0421",
            value: "\u041E\u0448\u0438\u0431\u043A\u0430 \u0410\u0411\u0421"
          },
          {
            text: "\u041E\u0436\u0438\u0434\u0430\u043D\u0438\u0435",
            value: "\u041E\u0436\u0438\u0434\u0430\u043D\u0438\u0435"
          },
          {
            text: "\u041F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043E",
            value: "\u041F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043E"
          },
          {
            text: "\u0412\u043E\u0437\u0432\u0440\u0430\u0442 \u043E\u0436\u0438\u0434\u0430\u0435\u0442\u0441\u044F",
            value: "\u0412\u043E\u0437\u0432\u0440\u0430\u0442 \u043E\u0436\u0438\u0434\u0430\u0435\u0442\u0441\u044F"
          },
          {
            text: "\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0430",
            value: "\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0430"
          },
          {
            text: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u043E \u0432 \u0410\u0411\u0421",
            value: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u043E \u0432 \u0410\u0411\u0421"
          },
          {
            text: "\u0412 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0435",
            value: ""
          },
          {
            text: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u043E",
            value: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u043E"
          },
          {
            text: "\u0412\u043E\u0437\u0432\u0440\u0430\u0442",
            value: "\u0412\u043E\u0437\u0432\u0440\u0430\u0442"
          }
        ],
        onFilter: (je, Te) => (Te.status || "") === je,
        render: (je, Te) => {
          const Ie = cardCashbackState(Te);
          return jsxRuntimeExports.jsxs("div", {
            children: [
              jsxRuntimeExports.jsx(Tag, {
                color: Ie.color,
                children: Ie.label
              }),
              Ie.detail && jsxRuntimeExports.jsx("div", {
                style: {
                  maxWidth: 360,
                  whiteSpace: "normal",
                  marginTop: 4
                },
                children: Ie.detail
              })
            ]
          });
        }
      },
      {
        title: "\u041E\u043F\u043B\u0430\u0442\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u043E\u043C",
        dataIndex: "payId",
        key: "payId",
        render: (je) => je == "216" ? "GooglePay" : je || ""
      },
      {
        title: "\u0412\u043E\u0437\u0432\u0440\u0430\u0442",
        dataIndex: "reversal",
        key: "reversal",
        filters: [
          {
            text: "\u0414\u0410",
            value: "\u0414\u0410"
          },
          {
            text: "\u041D\u0415\u0422",
            value: "\u041D\u0415\u0422"
          }
        ],
        onFilter: (je, Te) => (Te.reversal || "\u041D\u0415\u0422") === je,
        render: (je) => jsxRuntimeExports.jsx(Tag, {
          color: je === "\u0414\u0410" ? "red" : "blue",
          children: je === "\u0414\u0410" ? "\u0414\u0410" : "\u041D\u0415\u0422"
        })
      },
      {
        title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
        key: "actions",
        render: (je, Te) => {
          const Ie = cardCashbackState(Te);
          return jsxRuntimeExports.jsxs(Space$1, {
            direction: "vertical",
            size: "small",
            children: [
              Ie.canRetry && jsxRuntimeExports.jsx(Button$2, {
                type: "primary",
                size: "small",
                onClick: () => ue(Te.utrno),
                children: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C"
              }),
              Ie.canReset && jsxRuntimeExports.jsx(Button$2, {
                size: "small",
                onClick: () => be(Te.utrno),
                children: "\u041D\u0430 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0443"
              }),
              jsxRuntimeExports.jsx(Button$2, {
                danger: true,
                size: "small",
                disabled: !Ie.canReturn,
                loading: H === Te.utrno,
                title: Ie.canReturn ? "\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043F\u0440\u043E\u0432\u043E\u0434\u043A\u0443 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0430" : Te.reversal !== "\u0414\u0410" ? "\u041D\u0435\u0442 \u043E\u0442\u043C\u0435\u0442\u043A\u0438 \u043E \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0435 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438" : "\u041A\u0435\u0448\u0431\u0435\u043A \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D \u0438\u043B\u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0442 \u0443\u0436\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D",
                onClick: () => le(Te.utrno),
                children: Te.return_state === "ERROR" ? "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0432\u043E\u0437\u0432\u0440\u0430\u0442" : "\u0412\u0435\u0440\u043D\u0443\u0442\u044C"
              }),
              Ie.canRefresh && jsxRuntimeExports.jsx(Button$2, {
                size: "small",
                onClick: () => ge(Te.utrno),
                children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0443\u0441 \u0432 \u0410\u0411\u0421"
              }),
              jsxRuntimeExports.jsx(Button$2, {
                size: "small",
                onClick: () => T(Te.utrno),
                children: "\u041B\u043E\u0433\u0438"
              })
            ]
          });
        }
      }
    ], [
      ue,
      be,
      le,
      ge,
      b,
      v,
      H
    ]), Se = () => {
      const je = xe.filter((Ie) => Ie.key !== "actions").map((Ie) => ({
        key: Ie.dataIndex,
        label: Ie.title
      })), Te = oe.map((Ie) => ({
        ...Ie,
        fio: Ie.client_full_name || v[Ie.card_id] || "-",
        payId: Ie.payId == "216" ? "GooglePay" : Ie.payId || "",
        created_at: Ie.created_at ? new Date(Ie.created_at).toLocaleString("ru-RU") : "-",
        updated_at: Ie.updated_at ? new Date(Ie.updated_at).toLocaleString("ru-RU") : "-"
      }));
      fe(Te, je, "\u041A\u044D\u0448\u0431\u044D\u043A \u043F\u043E \u043A\u0430\u0440\u0442\u0430\u043C");
    };
    return jsxRuntimeExports.jsxs("div", {
      className: "block_info_prems content-page daily-cashback-page",
      children: [
        jsxRuntimeExports.jsx(CashbackLogsModal, {
          utrno: D,
          onClose: () => T(null)
        }),
        jsxRuntimeExports.jsx(Modal$2, {
          title: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0430 \u043A\u0435\u0448\u0431\u0435\u043A\u0430",
          open: !!O,
          onCancel: () => {
            ee || M(null);
          },
          onOk: ve,
          okText: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u0432\u043E\u0437\u0432\u0440\u0430\u0442",
          okButtonProps: {
            danger: true,
            disabled: !((_a = O == null ? void 0 : O.data) == null ? void 0 : _a.eligible)
          },
          confirmLoading: ee,
          cancelButtonProps: {
            disabled: ee
          },
          destroyOnHidden: true,
          children: O && jsxRuntimeExports.jsxs("div", {
            style: {
              display: "grid",
              gap: 8
            },
            children: [
              jsxRuntimeExports.jsxs("div", {
                children: [
                  jsxRuntimeExports.jsx("strong", {
                    children: "\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u044F:"
                  }),
                  " ",
                  O.utrno
                ]
              }),
              O.data.reason && jsxRuntimeExports.jsx("div", {
                style: {
                  color: O.data.eligible ? "#8b6508" : "#b42318"
                },
                children: O.data.reason
              }),
              O.data.eligible && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("strong", {
                        children: "\u0421\u0443\u043C\u043C\u0430:"
                      }),
                      " ",
                      O.data.amount,
                      " ",
                      O.data.currency
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("strong", {
                        children: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430:"
                      }),
                      " ",
                      O.data.document_number
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("strong", {
                        children: "\u041F\u043B\u0430\u0442\u0435\u043B\u044C\u0449\u0438\u043A:"
                      }),
                      " ",
                      O.data.payer.name || "\u041A\u043B\u0438\u0435\u043D\u0442",
                      " \xB7 ",
                      O.data.payer.tax_id,
                      " \xB7 ",
                      O.data.payer.account
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("strong", {
                        children: "\u041F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044C:"
                      }),
                      " ",
                      O.data.beneficiary.name,
                      " \xB7 ",
                      O.data.beneficiary.tax_id,
                      " \xB7 ",
                      O.data.beneficiary.account
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("strong", {
                        children: "\u041D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435:"
                      }),
                      " ",
                      O.data.payment_details
                    ]
                  })
                ]
              })
            ]
          })
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "table-header-actions",
          style: {
            margin: "16px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "16px",
            flexWrap: "wrap"
          },
          children: [
            jsxRuntimeExports.jsxs("div", {
              style: {
                display: "flex",
                alignItems: "center",
                gap: "16px",
                flexWrap: "wrap"
              },
              children: [
                jsxRuntimeExports.jsx("h2", {
                  style: {
                    margin: 0
                  },
                  children: "\u041A\u044D\u0448\u0431\u044D\u043A \u043F\u043E \u043A\u0430\u0440\u0442\u0430\u043C"
                }),
                h !== null && jsxRuntimeExports.jsxs(Tag, {
                  color: "blue",
                  style: {
                    fontSize: "16px",
                    padding: "4px 8px"
                  },
                  children: [
                    "\u041E\u0441\u0442\u0430\u0442\u043E\u043A \u043F\u043E \u0441\u0447\u0435\u0442\u0443: ",
                    h,
                    " TJS"
                  ]
                }),
                jsxRuntimeExports.jsxs(Tag, {
                  color: "geekblue",
                  style: {
                    fontSize: "14px",
                    padding: "4px 8px"
                  },
                  children: [
                    "\u041F\u043E\u043A\u0430\u0437\u0430\u043D\u043E: ",
                    oe.length,
                    " \u0438\u0437 ",
                    i.length
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsx(Button$2, {
              "aria-expanded": S,
              onClick: () => C((je) => !je),
              children: S ? "\u0421\u043A\u0440\u044B\u0442\u044C \u0442\u0430\u0431\u043B\u0438\u0446\u0443 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0439" : "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0442\u0430\u0431\u043B\u0438\u0446\u0443 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0439"
            })
          ]
        }),
        j && jsxRuntimeExports.jsx(CardCashbackStatistics, {
          data: oe,
          periodLabel: pe
        }),
        p ? jsxRuntimeExports.jsx("p", {
          style: {
            color: "red",
            margin: "16px"
          },
          children: p
        }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
          children: [
            jsxRuntimeExports.jsx(CashbackStatistics, {
              items: oe,
              periodLabel: pe
            }),
            jsxRuntimeExports.jsx("div", {
              hidden: !S,
              children: jsxRuntimeExports.jsx(Table, {
                tableTools: jsxRuntimeExports.jsxs(Space$1, {
                  wrap: true,
                  children: [
                    jsxRuntimeExports.jsx(RangePicker$2, {
                      format: "DD.MM.YYYY",
                      placeholder: [
                        "\u0414\u0430\u0442\u0430 \u043E\u0442",
                        "\u0414\u0430\u0442\u0430 \u0434\u043E"
                      ],
                      allowClear: true,
                      onChange: (je) => R(je ? je.map((Te) => Te.format("YYYY-MM-DD")) : [
                        "",
                        ""
                      ])
                    }),
                    jsxRuntimeExports.jsx(Button$2, {
                      onClick: () => w(!j),
                      children: j ? "\u0421\u043A\u0440\u044B\u0442\u044C \u0433\u0440\u0430\u0444\u0438\u043A" : "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0433\u0440\u0430\u0444\u0438\u043A"
                    }),
                    jsxRuntimeExports.jsx(Button$2, {
                      icon: jsxRuntimeExports.jsx(RefIcon$s, {}),
                      onClick: ce,
                      loading: d,
                      children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
                    }),
                    jsxRuntimeExports.jsx(Button$2, {
                      className: "export-excel-btn",
                      onClick: Se,
                      children: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432 Excel"
                    })
                  ]
                }),
                tableId: "cashback-card-list",
                columns: xe,
                dataSource: oe,
                rowKey: (je) => je.id || je.utrno,
                loading: {
                  spinning: d,
                  indicator: jsxRuntimeExports.jsx(Spinner, {
                    size: "small"
                  })
                },
                pagination: {
                  pageSize: 10,
                  showSizeChanger: true,
                  showTotal: (je) => `\u0412\u0441\u0435\u0433\u043E ${je} \u0437\u0430\u043F\u0438\u0441\u0435\u0439`
                },
                bordered: true,
                scroll: {
                  x: "max-content"
                },
                locale: {
                  emptyText: "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445"
                },
                onChange: Ee,
                defaultSortOrder: "descend"
              })
            })
          ]
        })
      ]
    });
  };
}

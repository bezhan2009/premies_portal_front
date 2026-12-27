// Recovered from the production release. Shared dependencies are bound once.
export default function bindDirectorSanctions({
  Alert,
  Button$2,
  Card$1,
  Checkbox,
  Empty,
  ForwardTable,
  Space$1,
  Typography,
  jsxRuntimeExports,
  labels,
  reactExports,
  staticMethods
}) {
  return function DirectorSanctions() {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(true), [p, m] = reactExports.useState(""), [h, g] = reactExports.useState(""), v = async (E = {}) => {
      const j = await fetch("http://10.65.10.20:7575/client-access/policies", {
        ...E,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          "Content-Type": "application/json"
        }
      }), w = await j.json();
      if (!j.ok) throw new Error(w.error || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0430\u043D\u043A\u0446\u0438\u0438");
      return w;
    }, A = () => {
      f(true), v().then(u).catch((E) => g(E.message)).finally(() => f(false));
    };
    reactExports.useEffect(A, []);
    const b = async (E) => {
      m(E.department_code);
      try {
        u(await v({
          method: "PUT",
          body: JSON.stringify(E)
        })), g(""), staticMethods.success("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0441\u0430\u043D\u043A\u0446\u0438\u0439 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B");
      } catch (j) {
        g(j.message);
      } finally {
        m("");
      }
    };
    return jsxRuntimeExports.jsx(Card$1, {
      title: "\u0421\u0430\u043D\u043A\u0446\u0438\u0438",
      extra: jsxRuntimeExports.jsx(Button$2, {
        onClick: A,
        children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
      }),
      children: jsxRuntimeExports.jsxs(Space$1, {
        direction: "vertical",
        size: "large",
        style: {
          width: "100%"
        },
        children: [
          jsxRuntimeExports.jsx(Typography.Paragraph, {
            children: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F, \u0434\u043B\u044F \u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u0442\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0434\u0440\u0443\u0433\u043E\u0433\u043E \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0430. \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u044E\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044B\u0445 \u0432\u0430\u043C \u043F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u0439. \u0421\u0430\u043D\u043A\u0446\u0438\u044F \u043D\u0435 \u0440\u0430\u0441\u0448\u0438\u0440\u044F\u0435\u0442 \u043F\u0440\u0430\u0432\u0430 \u043F\u043E \u043A\u043E\u0434\u0430\u043C \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432."
          }),
          jsxRuntimeExports.jsx(Alert, {
            type: "info",
            showIcon: true,
            message: "\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u2014 \u043D\u0430 \u0441\u0440\u043E\u043A, \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u2014 \u043D\u0430 \u043E\u0434\u043D\u0443 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u044E",
            description: "\u0421\u0440\u043E\u043A \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430 \u0437\u0430\u0434\u0430\u0451\u0442 \u0441\u043E\u0433\u043B\u0430\u0441\u0443\u044E\u0449\u0438\u0439. \u041E\u0434\u043E\u0431\u0440\u0435\u043D\u0438\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u043E\u0442\u043D\u043E\u0441\u0438\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043A \u0434\u0430\u043D\u043D\u044B\u043C \u043A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u043E\u0439 \u0437\u0430\u044F\u0432\u043A\u0438. \u041F\u043E\u0434\u043F\u0438\u0441\u0430\u043D\u043D\u043E\u0435 \u0437\u0430\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C."
          }),
          h && jsxRuntimeExports.jsx(Alert, {
            type: "error",
            showIcon: true,
            message: h
          }),
          jsxRuntimeExports.jsx(ForwardTable, {
            rowKey: "department_code",
            loading: d,
            dataSource: i,
            pagination: false,
            scroll: {
              x: 950
            },
            locale: {
              emptyText: jsxRuntimeExports.jsx(Empty, {
                description: "\u0412\u0430\u043C \u043D\u0435 \u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u044B \u043A\u043E\u0434\u044B \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432. \u041E\u0431\u0440\u0430\u0442\u0438\u0442\u0435\u0441\u044C \u043A \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0443."
              })
            },
            columns: [
              {
                title: "\u041A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432",
                dataIndex: "department_code"
              },
              ...Object.entries(labels).map(([E, j]) => ({
                title: j,
                render: (w, S) => jsxRuntimeExports.jsx(Checkbox, {
                  "aria-label": `${S.department_code}: ${j}`,
                  checked: S.rules[E],
                  disabled: !!p,
                  onChange: (C) => u((_) => _.map((R) => R.department_code === S.department_code ? {
                    ...R,
                    rules: {
                      ...R.rules,
                      [E]: C.target.checked
                    }
                  } : R))
                })
              })),
              {
                title: "",
                render: (E, j) => jsxRuntimeExports.jsx(Button$2, {
                  type: "primary",
                  loading: p === j.department_code,
                  disabled: !!p,
                  onClick: () => b(j),
                  children: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
                })
              }
            ]
          })
        ]
      })
    });
  };
}

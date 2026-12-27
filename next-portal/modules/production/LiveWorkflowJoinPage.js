// Recovered from the production release. Shared dependencies are bound once.
export default function bindLiveWorkflowJoinPage({
  CircleAlert,
  JOIN_TEXT,
  LoaderCircle,
  Radio,
  ShieldCheck,
  jsxRuntimeExports,
  motion,
  reactExports,
  useLiveWorkflow,
  useParams
}) {
  return function LiveWorkflowJoinPage() {
    const { token: i } = useParams(), { joinByToken: u } = useLiveWorkflow(), [d, f] = reactExports.useState({
      loading: true,
      error: ""
    }), p = reactExports.useRef("");
    return reactExports.useEffect(() => {
      if (!i || p.current === i) return;
      p.current = i;
      let m = true;
      return u(i).then(() => {
        m && f({
          loading: false,
          error: ""
        });
      }).catch((h) => {
        var _a, _b;
        m && f({
          loading: false,
          error: ((_b = (_a = h == null ? void 0 : h.response) == null ? void 0 : _a.data) == null ? void 0 : _b.error) || JOIN_TEXT.error
        });
      }), () => {
        m = false;
      };
    }, [
      u,
      i
    ]), jsxRuntimeExports.jsx("div", {
      style: {
        minHeight: "calc(100vh - 160px)",
        display: "grid",
        placeItems: "center",
        padding: 24
      },
      children: jsxRuntimeExports.jsxs(motion.div, {
        initial: {
          opacity: 0,
          y: 12
        },
        animate: {
          opacity: 1,
          y: 0
        },
        style: {
          width: "min(520px, 100%)",
          padding: 24,
          border: "1px solid var(--border-color, #e2e8f0)",
          borderRadius: 18,
          background: "var(--bg-surface, #fff)",
          boxShadow: "0 18px 60px rgba(15,23,42,.12)",
          color: "var(--text-color, #172033)"
        },
        children: [
          jsxRuntimeExports.jsxs("div", {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 12
            },
            children: [
              jsxRuntimeExports.jsx("span", {
                style: {
                  width: 42,
                  height: 42,
                  borderRadius: 14,
                  display: "grid",
                  placeItems: "center",
                  background: "rgba(235,37,37,.1)",
                  color: "#eb2525"
                },
                children: d.loading ? jsxRuntimeExports.jsx(LoaderCircle, {
                  size: 22,
                  className: "spin"
                }) : d.error ? jsxRuntimeExports.jsx(CircleAlert, {
                  size: 22
                }) : jsxRuntimeExports.jsx(Radio, {
                  size: 22
                })
              }),
              jsxRuntimeExports.jsxs("div", {
                children: [
                  jsxRuntimeExports.jsx("h2", {
                    style: {
                      margin: 0,
                      fontSize: 20
                    },
                    children: "Live BPM session"
                  }),
                  jsxRuntimeExports.jsx("p", {
                    style: {
                      margin: "4px 0 0",
                      color: "var(--text-secondary, #64748b)",
                      fontSize: 13
                    },
                    children: d.loading ? JOIN_TEXT.connecting : d.error ? JOIN_TEXT.failed : JOIN_TEXT.connected
                  })
                ]
              })
            ]
          }),
          d.error ? jsxRuntimeExports.jsx("div", {
            style: {
              padding: 12,
              borderRadius: 12,
              background: "rgba(239,68,68,.08)",
              color: "#b91c1c",
              fontSize: 13,
              fontWeight: 700
            },
            children: d.error
          }) : jsxRuntimeExports.jsxs("div", {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 8,
              color: "var(--text-secondary, #64748b)",
              fontSize: 12
            },
            children: [
              jsxRuntimeExports.jsx(ShieldCheck, {
                size: 15
              }),
              " ",
              JOIN_TEXT.security
            ]
          })
        ]
      })
    });
  };
}

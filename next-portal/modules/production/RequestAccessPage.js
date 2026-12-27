// Recovered from the production release. Shared dependencies are bound once.
export default function bindRequestAccessPage({
  FaBriefcase,
  FaHourglassHalf,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaPaperPlane,
  FaPhone,
  FaTimesCircle,
  FaUser,
  HelmetExport,
  LogoImageComponent,
  Select,
  Spinner,
  jsxRuntimeExports,
  reactExports,
  useNavigate
}) {
  return function RequestAccessPage() {
    const [i, u] = reactExports.useState(null), [d, f] = reactExports.useState(true), [p, m] = reactExports.useState(""), [h, g] = reactExports.useState(""), [v, A] = reactExports.useState(""), [b, E] = reactExports.useState(""), [j, w] = reactExports.useState(""), [S, C] = reactExports.useState(""), [_, R] = reactExports.useState(""), [D, T] = reactExports.useState(""), [O, M] = reactExports.useState(""), [H, Y] = reactExports.useState(""), [ee, ne] = reactExports.useState([]), [ie, se] = reactExports.useState([]), [fe, de] = reactExports.useState(true), [he, Ae] = reactExports.useState([]), [ce, oe] = reactExports.useState(""), [pe, ue] = reactExports.useState(""), [le, ve] = reactExports.useState(false), ge = localStorage.getItem("access_token");
    useNavigate();
    const be = async () => {
      try {
        const Se = await fetch("http://10.65.10.20:7575/access-requests/my", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${ge}`
          }
        });
        if (Se.ok) {
          const je = await Se.json();
          je && je.status !== "none" && (u(je), je.status === "rejected" && (m(je.full_name || ""), g(je.phone || ""), A(je.position || ""), E(je.place_work || ""), w(je.salary ? String(je.salary) : ""), C(je.plan ? String(je.plan) : ""), R(je.salary_project ? String(je.salary_project) : ""), T(je.office_title || ""), M(je.office_code || ""), Y(je.office_desc || ""), se(je.requested_role_ids || [])));
        }
      } catch (Se) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0437\u0430\u044F\u0432\u043A\u0438:", Se);
      } finally {
        f(false);
      }
    };
    reactExports.useEffect(() => {
      be();
    }, [
      ge
    ]), reactExports.useEffect(() => {
      (async () => {
        try {
          const je = await fetch("http://10.65.10.20:7575/roles", {
            method: "GET",
            headers: {
              Authorization: `Bearer ${ge}`
            }
          });
          if (!je.ok) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A \u0440\u043E\u043B\u0435\u0439");
          const Ie = (await je.json()).filter((ke) => ke.ID !== 1);
          ne(Ie);
        } catch (je) {
          console.error(je), oe("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0441\u043F\u0438\u0441\u043A\u0430 \u0440\u043E\u043B\u0435\u0439");
        } finally {
          de(false);
        }
      })();
    }, [
      ge
    ]), reactExports.useEffect(() => {
      ie.some((je) => [
        6,
        8
      ].includes(je)) && he.length === 0 && fetch("http://10.65.10.20:7575/office", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${ge}`
        }
      }).then((je) => {
        if (!je.ok) throw new Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043E\u0444\u0438\u0441\u043E\u0432");
        return je.json();
      }).then((je) => {
        Array.isArray(je) && Ae(je.map((Te) => Te.title));
      }).catch((je) => console.error(je));
    }, [
      ie,
      ge,
      he.length
    ]);
    const Ee = (Se, je) => {
      if (Se.target.checked) {
        if (je === 6 && ie.includes(8) || je === 8 && ie.includes(6)) {
          oe("\u041D\u0435\u043B\u044C\u0437\u044F \u043E\u0434\u043D\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0440\u043E\u043B\u0438: \u041A\u0430\u0440\u0442\u043E\u0447\u043D\u0438\u043A \u0438 \u041A\u0440\u0435\u0434\u0438\u0442\u043D\u0438\u043A");
          return;
        }
        se([
          ...ie,
          je
        ]);
      } else se(ie.filter((Te) => Te !== je));
      oe("");
    }, _e = async (Se) => {
      if (Se.preventDefault(), oe(""), ue(""), ie.length === 0) {
        oe("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u0436\u0435\u043B\u0430\u0435\u043C\u0443\u044E \u0440\u043E\u043B\u044C");
        return;
      }
      ve(true);
      const je = {
        full_name: p,
        phone: h,
        requested_role_ids: ie,
        salary: 0,
        plan: 0,
        salary_project: 0
      };
      ie.some((Ie) => [
        6,
        8
      ].includes(Ie)) && (je.salary = Number(j), je.position = v, je.plan = Number(S), je.salary_project = Number(_), je.place_work = b), ie.includes(5) && (je.office_title = D, je.office_code = O, je.office_desc = H);
      try {
        const Ie = await fetch("http://10.65.10.20:7575/access-requests/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${ge}`
          },
          body: JSON.stringify(je)
        }), ke = await Ie.json();
        if (!Ie.ok) throw new Error(ke.error || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443");
        ue("\u0417\u0430\u044F\u0432\u043A\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430!"), be();
      } catch (Ie) {
        oe(Ie.message || "\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0435 \u0437\u0430\u044F\u0432\u043A\u0438");
      } finally {
        ve(false);
      }
    }, xe = () => {
      u(null);
    };
    return d ? jsxRuntimeExports.jsxs("div", {
      className: "req-loading-container",
      children: [
        jsxRuntimeExports.jsx("style", {
          children: `
          .req-loading-container {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 80vh;
            background: radial-gradient(circle at center, #1e1b1b 0%, #0f0e0e 100%);
          }
        `
        }),
        jsxRuntimeExports.jsx(Spinner, {
          size: "large",
          label: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u043F\u0440\u043E\u0444\u0438\u043B\u044F..."
        })
      ]
    }) : i && i.status === "pending" ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u0417\u0430\u044F\u0432\u043A\u0430 \u043D\u0430 \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u0438\u0438"
          })
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "status-screen-container",
          children: [
            jsxRuntimeExports.jsx("style", {
              children: `
            .status-screen-container {
              display: flex;
              justify-content: center;
              align-items: center;
              min-height: 85vh;
              padding: 24px;
              background: radial-gradient(circle at center, #1e1212 0%, #0c0808 100%);
            }
            .status-card {
              background: #140b0b;
              border: 1px solid rgba(239, 68, 68, 0.3);
              border-radius: 28px;
              padding: 48px 40px;
              max-width: 600px;
              width: 100%;
              text-align: center;
              box-shadow: 0 25px 60px rgba(0, 0, 0, 0.7), 0 0 40px rgba(239, 68, 68, 0.1);
              animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .status-icon-wrapper {
              width: 100px;
              height: 100px;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              margin: 0 auto 28px auto;
              background: rgba(239, 68, 68, 0.08);
              border: 2px solid #ef4444;
              box-shadow: 0 0 30px rgba(239, 68, 68, 0.25);
            }
            .status-icon {
              color: #ef4444;
              font-size: 42px;
            }
            .pulse-animation {
              animation: rotatePulse 3s infinite ease-in-out;
            }
            @keyframes rotatePulse {
              0% { transform: scale(1) rotate(0deg); }
              50% { transform: scale(1.1) rotate(180deg); }
              100% { transform: scale(1) rotate(360deg); }
            }
            .status-card h2 {
              font-size: 28px;
              font-weight: 800;
              color: #ffffff;
              letter-spacing: -0.5px;
              margin-bottom: 12px;
            }
            .status-subtitle {
              color: #fca5a5;
              font-size: 16px;
              line-height: 1.6;
              margin-bottom: 32px;
              font-weight: 500;
            }
            .request-summary-box {
              background: rgba(15, 10, 10, 0.7);
              border-radius: 20px;
              padding: 24px;
              margin-bottom: 32px;
              text-align: left;
              border: 1px solid rgba(239, 68, 68, 0.1);
            }
            .summary-item {
              display: flex;
              justify-content: space-between;
              padding: 12px 0;
              border-bottom: 1px solid rgba(255, 255, 255, 0.04);
            }
            .summary-item:last-child {
              border-bottom: none;
            }
            .summary-item .label {
              color: #fca3a3;
              font-weight: 500;
              font-size: 14px;
            }
            .summary-item .value {
              color: #ffffff;
              font-weight: 600;
              max-width: 70%;
              text-align: right;
              font-size: 14px;
            }
            .helper-note {
              font-size: 14px;
              color: #fca5a5;
              line-height: 1.6;
              margin-bottom: 36px;
              opacity: 0.8;
            }
            .refresh-button {
              background: linear-gradient(135deg, #ef4444 0%, #b91c1c 100%);
              color: #ffffff;
              border: none;
              border-radius: 14px;
              padding: 16px 36px;
              font-size: 16px;
              font-weight: 700;
              cursor: pointer;
              transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
              box-shadow: 0 8px 24px rgba(239, 68, 68, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2);
            }
            .refresh-button:hover {
              transform: translateY(-2px);
              box-shadow: 0 12px 32px rgba(239, 68, 68, 0.45);
              filter: brightness(1.1);
            }
            @keyframes slideUpFade {
              from {
                opacity: 0;
                transform: translateY(30px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
          `
            }),
            jsxRuntimeExports.jsxs("div", {
              className: "status-card pending",
              children: [
                jsxRuntimeExports.jsx("div", {
                  className: "status-icon-wrapper",
                  children: jsxRuntimeExports.jsx(FaHourglassHalf, {
                    className: "status-icon pulse-animation"
                  })
                }),
                jsxRuntimeExports.jsx("h2", {
                  children: "\u0417\u0430\u044F\u0432\u043A\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430"
                }),
                jsxRuntimeExports.jsx("p", {
                  className: "status-subtitle",
                  children: "\u0412\u0430\u0448 \u0437\u0430\u043F\u0440\u043E\u0441 \u043D\u0430 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u0435 \u0434\u043E\u0441\u0442\u0443\u043F\u043E\u0432 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D \u0432 Active Directory \u0438 \u043E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u043C."
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "request-summary-box",
                  children: [
                    jsxRuntimeExports.jsxs("div", {
                      className: "summary-item",
                      children: [
                        jsxRuntimeExports.jsx("span", {
                          className: "label",
                          children: "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A:"
                        }),
                        jsxRuntimeExports.jsx("span", {
                          className: "value",
                          children: i.full_name
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "summary-item",
                      children: [
                        jsxRuntimeExports.jsx("span", {
                          className: "label",
                          children: "\u041D\u043E\u043C\u0435\u0440 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430:"
                        }),
                        jsxRuntimeExports.jsx("span", {
                          className: "value",
                          children: i.phone
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "summary-item",
                      children: [
                        jsxRuntimeExports.jsx("span", {
                          className: "label",
                          children: "\u0417\u0430\u043F\u0440\u043E\u0448\u0435\u043D\u043D\u044B\u0435 \u0434\u043E\u0441\u0442\u0443\u043F\u044B:"
                        }),
                        jsxRuntimeExports.jsx("span", {
                          className: "value",
                          children: i.requested_role_ids.map((Se) => {
                            var _a;
                            return ((_a = ee.find((je) => je.ID === Se)) == null ? void 0 : _a.Name) || `\u0420\u043E\u043B\u044C ${Se}`;
                          }).join(", ")
                        })
                      ]
                    })
                  ]
                }),
                jsxRuntimeExports.jsx("div", {
                  className: "helper-note",
                  children: "\u0421\u041C\u0421-\u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0435 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E \u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u043C \u043B\u0438\u0446\u0430\u043C. \u041A\u0430\u043A \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440 \u043E\u0434\u043E\u0431\u0440\u0438\u0442 \u0437\u0430\u044F\u0432\u043A\u0443, \u0432\u0430\u0448 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0438\u0442\u0441\u044F."
                }),
                jsxRuntimeExports.jsx("button", {
                  className: "refresh-button",
                  onClick: be,
                  children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0443\u0441 \u0434\u043E\u0441\u0442\u0443\u043F\u043E\u0432"
                })
              ]
            })
          ]
        })
      ]
    }) : i && i.status === "rejected" ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u0417\u0430\u044F\u0432\u043A\u0430 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0430"
          })
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "status-screen-container",
          children: [
            jsxRuntimeExports.jsx("style", {
              children: `
            .status-screen-container {
              display: flex;
              justify-content: center;
              align-items: center;
              min-height: 85vh;
              padding: 24px;
              background: radial-gradient(circle at center, #1e1212 0%, #0c0808 100%);
            }
            .status-card {
              background: #140b0b;
              border: 1px solid rgba(239, 68, 68, 0.35);
              border-radius: 28px;
              padding: 48px 40px;
              max-width: 600px;
              width: 100%;
              text-align: center;
              box-shadow: 0 25px 60px rgba(0, 0, 0, 0.7);
              animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .status-icon-wrapper.rejected {
              background: rgba(220, 38, 38, 0.1);
              border: 2px solid #dc2626;
              box-shadow: 0 0 30px rgba(220, 38, 38, 0.25);
              width: 100px;
              height: 100px;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              margin: 0 auto 28px auto;
            }
            .status-icon.rejected-icon {
              color: #dc2626;
              font-size: 42px;
            }
            .status-card h2 {
              font-size: 28px;
              font-weight: 800;
              color: #ffffff;
              margin-bottom: 12px;
            }
            .status-subtitle.rejected-sub {
              color: #fca5a5;
              font-size: 16px;
              line-height: 1.6;
              margin-bottom: 32px;
            }
            .retry-button {
              background: linear-gradient(135deg, #ef4444 0%, #b91c1c 100%);
              color: #ffffff;
              border: none;
              border-radius: 14px;
              padding: 16px 36px;
              font-size: 16px;
              font-weight: 700;
              cursor: pointer;
              transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
              box-shadow: 0 8px 24px rgba(239, 68, 68, 0.3);
            }
            .retry-button:hover {
              transform: translateY(-2px);
              box-shadow: 0 12px 32px rgba(239, 68, 68, 0.45);
            }
          `
            }),
            jsxRuntimeExports.jsxs("div", {
              className: "status-card rejected",
              children: [
                jsxRuntimeExports.jsx("div", {
                  className: "status-icon-wrapper rejected",
                  children: jsxRuntimeExports.jsx(FaTimesCircle, {
                    className: "status-icon rejected-icon"
                  })
                }),
                jsxRuntimeExports.jsx("h2", {
                  children: "\u0417\u0430\u044F\u0432\u043A\u0430 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0430"
                }),
                jsxRuntimeExports.jsx("p", {
                  className: "status-subtitle rejected-sub",
                  children: "\u041A \u0441\u043E\u0436\u0430\u043B\u0435\u043D\u0438\u044E, \u0432\u0430\u0448\u0430 \u0437\u0430\u044F\u0432\u043A\u0430 \u043D\u0430 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u0435 \u0434\u043E\u0441\u0442\u0443\u043F\u043E\u0432 \u043A \u0441\u0438\u0441\u0442\u0435\u043C\u0435 \u0431\u044B\u043B\u0430 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0430 \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u043C."
                }),
                jsxRuntimeExports.jsx("div", {
                  className: "helper-note",
                  style: {
                    color: "#fca5a5",
                    opacity: 0.8
                  },
                  children: "\u0412\u044B \u043C\u043E\u0436\u0435\u0442\u0435 \u043E\u0442\u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0432\u043E\u0438 \u0434\u0430\u043D\u043D\u044B\u0435, \u0438\u0441\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043E\u0448\u0438\u0431\u043A\u0438 \u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u043F\u0440\u043E\u0441 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E."
                }),
                jsxRuntimeExports.jsx("button", {
                  className: "retry-button",
                  onClick: xe,
                  children: "\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E"
                })
              ]
            })
          ]
        })
      ]
    }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u0417\u0430\u044F\u0432\u043A\u0430 \u043D\u0430 \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0441\u0438\u0441\u0442\u0435\u043C\u0435"
          })
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "access-form-container",
          children: [
            jsxRuntimeExports.jsx("style", {
              children: `
          .access-form-container {
            max-width: 900px;
            margin: 40px auto;
            padding: 24px;
            animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          }
          .form-header-card {
            text-align: center;
            margin-bottom: 40px;
          }
          .form-header-card h1 {
            font-size: 32px;
            font-weight: 900;
            color: #1a1010;
            letter-spacing: -1px;
            margin-top: 20px;
          }
          .form-header-card p {
            color: #ef4444;
            font-weight: 600;
            margin-top: 8px;
            font-size: 16px;
            opacity: 0.9;
          }
          .form-card {
            background: #140b0b;
            border: 1px solid rgba(239, 68, 68, 0.3);
            border-radius: 28px;
            padding: 48px;
            box-shadow: 0 25px 60px rgba(0, 0, 0, 0.5);
          }
          .section-title {
            font-size: 19px;
            font-weight: 800;
            color: #ef4444;
            margin-bottom: 24px;
            border-left: 4px solid #ef4444;
            padding-left: 14px;
            letter-spacing: -0.3px;
          }
          .form-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 24px;
            margin-bottom: 40px;
          }
          @media (max-width: 768px) {
            .form-grid {
              grid-template-columns: 1fr;
            }
          }
          .form-group {
            display: flex;
            flex-direction: column;
            gap: 8px;
            position: relative;
          }
          .form-group label {
            color: #fca5a5;
            font-size: 14px;
            font-weight: 600;
          }
          .input-with-icon {
            position: relative;
            display: flex;
            align-items: center;
          }
          .input-icon {
            position: absolute;
            left: 16px;
            color: #ef4444;
            font-size: 16px;
            opacity: 0.85;
          }
          .form-group input, .form-group textarea {
            width: 100%;
            background: rgba(15, 10, 10, 0.6);
            border: 1px solid rgba(239, 68, 68, 0.2);
            border-radius: 14px;
            padding: 14px 16px 14px 44px;
            color: #ffffff;
            font-size: 15px;
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          }
          .form-group input:focus, .form-group textarea:focus {
            border-color: #ef4444;
            outline: none;
            box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.25), 0 0 15px rgba(239, 68, 68, 0.1);
          }
          .roles-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 16px;
            margin-bottom: 40px;
          }
          @media (max-width: 600px) {
            .roles-grid {
              grid-template-columns: 1fr;
            }
          }
          .role-checkbox-item {
            background: rgba(15, 10, 10, 0.4);
            border: 1px solid rgba(239, 68, 68, 0.1);
            border-radius: 16px;
            padding: 16px 20px;
            display: flex;
            align-items: center;
            gap: 14px;
            cursor: pointer;
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          }
          .role-checkbox-item:hover {
            background: rgba(239, 68, 68, 0.08);
            border-color: rgba(239, 68, 68, 0.3);
            transform: translateY(-1px);
          }
          .role-checkbox-item input {
            cursor: pointer;
            accent-color: #ef4444;
            width: 20px;
            height: 20px;
          }
          .role-checkbox-item label {
            cursor: pointer;
            color: #ffffff;
            font-size: 15px;
            font-weight: 600;
          }
          .extra-fields-section {
            background: rgba(20, 10, 10, 0.4);
            border-radius: 20px;
            padding: 32px;
            margin-bottom: 40px;
            border: 1px solid rgba(239, 68, 68, 0.15);
            animation: fadeIn 0.4s ease-out;
          }
          .error-box {
            background: #2a1010;
            border: 1px solid #ef4444;
            border-radius: 14px;
            padding: 16px 24px;
            color: #ffcccc;
            font-size: 15px;
            margin-bottom: 32px;
            text-align: center;
            font-weight: 600;
          }
          .submit-button {
            width: 100%;
            background: linear-gradient(135deg, #ef4444 0%, #b91c1c 100%);
            color: #ffffff;
            border: none;
            border-radius: 14px;
            padding: 18px;
            font-size: 16px;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            box-shadow: 0 8px 24px rgba(239, 68, 68, 0.3);
          }
          .submit-button:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 12px 32px rgba(239, 68, 68, 0.45);
            filter: brightness(1.1);
          }
          .submit-button:disabled {
            opacity: 0.7;
            cursor: not-allowed;
          }
          @keyframes slideUpFade {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        `
            }),
            jsxRuntimeExports.jsxs("div", {
              className: "form-header-card",
              children: [
                jsxRuntimeExports.jsx(LogoImageComponent, {
                  width: 120,
                  height: 100
                }),
                jsxRuntimeExports.jsx("h1", {
                  children: "\u0410\u043A\u0442\u0438\u0432\u0430\u0446\u0438\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u043E\u0432 \u043A \u043F\u043E\u0440\u0442\u0430\u043B\u0443"
                }),
                jsxRuntimeExports.jsx("p", {
                  children: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0432\u0430\u0448\u0438 \u0434\u0430\u043D\u043D\u044B\u0435 \u0438 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0440\u043E\u043B\u0438. \u041F\u043E\u0441\u043B\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u043C \u0432\u0430\u043C \u043E\u0442\u043A\u0440\u043E\u044E\u0442\u0441\u044F \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0435 \u043C\u043E\u0434\u0443\u043B\u0438."
                })
              ]
            }),
            jsxRuntimeExports.jsxs("form", {
              className: "form-card",
              onSubmit: _e,
              children: [
                jsxRuntimeExports.jsx("div", {
                  className: "section-title",
                  children: "\u041B\u0438\u0447\u043D\u044B\u0435 \u0441\u0432\u0435\u0434\u0435\u043D\u0438\u044F \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0430"
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "form-grid",
                  children: [
                    jsxRuntimeExports.jsxs("div", {
                      className: "form-group",
                      children: [
                        jsxRuntimeExports.jsx("label", {
                          children: "\u0424\u0418\u041E \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E *"
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          className: "input-with-icon",
                          children: [
                            jsxRuntimeExports.jsx(FaUser, {
                              className: "input-icon"
                            }),
                            jsxRuntimeExports.jsx("input", {
                              type: "text",
                              placeholder: "\u0418\u0432\u0430\u043D\u043E\u0432 \u0418\u0432\u0430\u043D \u0418\u0432\u0430\u043D\u043E\u0432\u0438\u0447",
                              value: p,
                              onChange: (Se) => m(Se.target.value),
                              required: true
                            })
                          ]
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "form-group",
                      children: [
                        jsxRuntimeExports.jsx("label", {
                          children: "\u041D\u043E\u043C\u0435\u0440 \u043C\u043E\u0431\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430 *"
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          className: "input-with-icon",
                          children: [
                            jsxRuntimeExports.jsx(FaPhone, {
                              className: "input-icon"
                            }),
                            jsxRuntimeExports.jsx("input", {
                              type: "tel",
                              placeholder: "992XXXXXXXXX",
                              value: h,
                              onChange: (Se) => g(Se.target.value),
                              required: true
                            })
                          ]
                        })
                      ]
                    })
                  ]
                }),
                jsxRuntimeExports.jsx("div", {
                  className: "section-title",
                  children: "\u0417\u0430\u043F\u0440\u0430\u0448\u0438\u0432\u0430\u0435\u043C\u044B\u0435 \u0440\u043E\u043B\u0438 *"
                }),
                fe ? jsxRuntimeExports.jsxs("div", {
                  style: {
                    display: "flex",
                    gap: 12,
                    alignItems: "center",
                    marginBottom: 40
                  },
                  children: [
                    jsxRuntimeExports.jsx(Spinner, {
                      size: "small"
                    }),
                    jsxRuntimeExports.jsx("span", {
                      style: {
                        color: "#fca5a5"
                      },
                      children: "\u041F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u0435 \u0441\u043F\u0438\u0441\u043A\u0430 \u0440\u043E\u043B\u0435\u0439 \u0438\u0437 \u0411\u0414..."
                    })
                  ]
                }) : jsxRuntimeExports.jsx("div", {
                  className: "roles-grid",
                  children: ee.map((Se) => jsxRuntimeExports.jsxs("div", {
                    className: "role-checkbox-item",
                    children: [
                      jsxRuntimeExports.jsx("input", {
                        type: "checkbox",
                        id: `role-box-${Se.ID}`,
                        checked: ie.includes(Se.ID),
                        onChange: (je) => Ee(je, Se.ID)
                      }),
                      jsxRuntimeExports.jsx("label", {
                        htmlFor: `role-box-${Se.ID}`,
                        children: Se.Name
                      })
                    ]
                  }, Se.ID))
                }),
                ie.some((Se) => [
                  6,
                  8
                ].includes(Se)) && jsxRuntimeExports.jsxs("div", {
                  className: "extra-fields-section",
                  children: [
                    jsxRuntimeExports.jsx("div", {
                      className: "section-title",
                      style: {
                        borderLeftColor: "#ef4444",
                        color: "#ffffff"
                      },
                      children: "\u{1F4BC} \u0414\u0430\u043D\u043D\u044B\u0435 \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0430 (\u041A\u0430\u0440\u0442\u043E\u0447\u043D\u0438\u043A / \u041A\u0440\u0435\u0434\u0438\u0442\u043D\u0438\u043A)"
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "form-grid",
                      style: {
                        marginBottom: 0
                      },
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          className: "form-group",
                          children: [
                            jsxRuntimeExports.jsx("label", {
                              children: "\u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C *"
                            }),
                            jsxRuntimeExports.jsxs("div", {
                              className: "input-with-icon",
                              children: [
                                jsxRuntimeExports.jsx(FaBriefcase, {
                                  className: "input-icon"
                                }),
                                jsxRuntimeExports.jsx("input", {
                                  type: "text",
                                  placeholder: "\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u0441\u043F\u0435\u0446\u0438\u0430\u043B\u0438\u0441\u0442",
                                  value: v,
                                  onChange: (Se) => A(Se.target.value),
                                  required: true
                                })
                              ]
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          className: "form-group",
                          children: [
                            jsxRuntimeExports.jsx("label", {
                              children: "\u0421\u0443\u043C\u043C\u0430 \u043E\u043A\u043B\u0430\u0434\u0430 *"
                            }),
                            jsxRuntimeExports.jsxs("div", {
                              className: "input-with-icon",
                              children: [
                                jsxRuntimeExports.jsx(FaMoneyBillWave, {
                                  className: "input-icon"
                                }),
                                jsxRuntimeExports.jsx("input", {
                                  type: "number",
                                  placeholder: "\u041E\u043A\u043B\u0430\u0434 \u0432 \u0441\u043E\u043C\u043E\u043D\u0438",
                                  value: j,
                                  onChange: (Se) => w(Se.target.value),
                                  required: true
                                })
                              ]
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          className: "form-group",
                          children: [
                            jsxRuntimeExports.jsx("label", {
                              children: "\u041F\u043B\u0430\u043D *"
                            }),
                            jsxRuntimeExports.jsxs("div", {
                              className: "input-with-icon",
                              children: [
                                jsxRuntimeExports.jsx(FaPaperPlane, {
                                  className: "input-icon"
                                }),
                                jsxRuntimeExports.jsx("input", {
                                  type: "number",
                                  placeholder: "\u041C\u0435\u0441\u044F\u0447\u043D\u044B\u0439 \u043F\u043B\u0430\u043D \u043F\u0440\u043E\u0434\u0430\u0436",
                                  value: S,
                                  onChange: (Se) => C(Se.target.value),
                                  required: true
                                })
                              ]
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          className: "form-group",
                          children: [
                            jsxRuntimeExports.jsx("label", {
                              children: "\u0417\u041F \u043F\u0440\u043E\u0435\u043A\u0442 *"
                            }),
                            jsxRuntimeExports.jsxs("div", {
                              className: "input-with-icon",
                              children: [
                                jsxRuntimeExports.jsx(FaMoneyBillWave, {
                                  className: "input-icon"
                                }),
                                jsxRuntimeExports.jsx("input", {
                                  type: "number",
                                  placeholder: "\u0421\u0443\u043C\u043C\u0430 \u0417\u041F \u043F\u0440\u043E\u0435\u043A\u0442\u0430",
                                  value: _,
                                  onChange: (Se) => R(Se.target.value),
                                  required: true
                                })
                              ]
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          className: "form-group",
                          style: {
                            gridColumn: "span 2"
                          },
                          children: [
                            jsxRuntimeExports.jsx("label", {
                              children: "\u041C\u0435\u0441\u0442\u043E \u0440\u0430\u0431\u043E\u0442\u044B *"
                            }),
                            jsxRuntimeExports.jsx(Select, {
                              value: b,
                              onChange: (Se) => E(Se),
                              options: [
                                {
                                  value: "",
                                  label: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u044E\u0449\u0438\u0439 \u043E\u0444\u0438\u0441"
                                },
                                ...he.map((Se) => ({
                                  value: Se,
                                  label: Se
                                }))
                              ]
                            })
                          ]
                        })
                      ]
                    })
                  ]
                }),
                ie.includes(5) && jsxRuntimeExports.jsxs("div", {
                  className: "extra-fields-section",
                  children: [
                    jsxRuntimeExports.jsx("div", {
                      className: "section-title",
                      style: {
                        borderLeftColor: "#ef4444",
                        color: "#ffffff"
                      },
                      children: "\u{1F3E2} \u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u043D\u043E\u0432\u043E\u0433\u043E \u0444\u0438\u043B\u0438\u0430\u043B\u0430 (\u0414\u0438\u0440\u0435\u043A\u0442\u043E\u0440)"
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "form-grid",
                      style: {
                        marginBottom: 0
                      },
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          className: "form-group",
                          children: [
                            jsxRuntimeExports.jsx("label", {
                              children: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0444\u0438\u043B\u0438\u0430\u043B\u0430 *"
                            }),
                            jsxRuntimeExports.jsxs("div", {
                              className: "input-with-icon",
                              children: [
                                jsxRuntimeExports.jsx(FaMapMarkerAlt, {
                                  className: "input-icon"
                                }),
                                jsxRuntimeExports.jsx("input", {
                                  type: "text",
                                  placeholder: "\u0414\u0443\u0448\u0430\u043D\u0431\u0435 - \u0421\u0435\u0442\u044C 1",
                                  value: D,
                                  onChange: (Se) => T(Se.target.value),
                                  required: true
                                })
                              ]
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          className: "form-group",
                          children: [
                            jsxRuntimeExports.jsx("label", {
                              children: "\u041A\u043E\u0434 \u0444\u0438\u043B\u0438\u0430\u043B\u0430 *"
                            }),
                            jsxRuntimeExports.jsxs("div", {
                              className: "input-with-icon",
                              children: [
                                jsxRuntimeExports.jsx(FaMapMarkerAlt, {
                                  className: "input-icon"
                                }),
                                jsxRuntimeExports.jsx("input", {
                                  type: "text",
                                  placeholder: "001",
                                  value: O,
                                  onChange: (Se) => M(Se.target.value),
                                  required: true
                                })
                              ]
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          className: "form-group",
                          style: {
                            gridColumn: "span 2",
                            display: "flex",
                            flexDirection: "column",
                            gap: 8
                          },
                          children: [
                            jsxRuntimeExports.jsx("label", {
                              children: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0438 \u0430\u0434\u0440\u0435\u0441 *"
                            }),
                            jsxRuntimeExports.jsx("textarea", {
                              placeholder: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0442\u043E\u0447\u043D\u044B\u0439 \u0430\u0434\u0440\u0435\u0441 \u0438 \u043A\u0440\u0430\u0442\u043A\u043E\u0435 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0444\u0438\u043B\u0438\u0430\u043B\u0430...",
                              value: H,
                              onChange: (Se) => Y(Se.target.value),
                              rows: 3,
                              style: {
                                paddingLeft: 16
                              },
                              required: true
                            })
                          ]
                        })
                      ]
                    })
                  ]
                }),
                ce && jsxRuntimeExports.jsx("div", {
                  className: "error-box",
                  children: ce
                }),
                pe && jsxRuntimeExports.jsx("div", {
                  className: "error-box",
                  style: {
                    background: "rgba(239, 68, 68, 0.08)",
                    borderColor: "#ef4444",
                    color: "#ffffff"
                  },
                  children: pe
                }),
                jsxRuntimeExports.jsx("button", {
                  type: "submit",
                  className: "submit-button",
                  disabled: le || fe,
                  children: le ? jsxRuntimeExports.jsx(Spinner, {
                    size: "small"
                  }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                    children: [
                      jsxRuntimeExports.jsx(FaPaperPlane, {}),
                      jsxRuntimeExports.jsx("span", {
                        children: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443 \u043D\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u044B"
                      })
                    ]
                  })
                })
              ]
            })
          ]
        })
      ]
    });
  };
}

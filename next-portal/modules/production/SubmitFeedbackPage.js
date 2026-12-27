// Recovered from the production release. Shared dependencies are bound once.
export default function bindSubmitFeedbackPage({
  API_URL$a,
  CircleAlert,
  CircleCheckBig,
  CircleQuestionMark,
  HelmetExport,
  MessageSquare,
  Paperclip,
  Send,
  Spinner,
  __activPhotoCompress,
  axios,
  jsxRuntimeExports,
  reactExports
}) {
  return function SubmitFeedbackPage() {
    const [i, u] = reactExports.useState(""), [d, f] = reactExports.useState(null), [p, m] = reactExports.useState(false), [h, g] = reactExports.useState({
      type: "",
      text: ""
    }), v = localStorage.getItem("access_token"), A = async (b) => {
      if (b.preventDefault(), !i.trim() && !d) return;
      m(true), g({
        type: "",
        text: ""
      });
      let E = "";
      try {
        if (d) {
          const j = new FormData();
          j.append("file", (await __activPhotoCompress(d))), E = (await axios.post(`${API_URL$a}/api/feedback/upload`, j, {
            headers: {
              Authorization: `Bearer ${v}`,
              "Content-Type": "multipart/form-data"
            }
          })).data.url;
        }
        await axios.post(`${API_URL$a}/api/feedback`, {
          message: i.trim(),
          attachment_url: E,
          recipient_id: 0
        }, {
          headers: {
            Authorization: `Bearer ${v}`
          }
        }), u(""), f(null), g({
          type: "success",
          text: "\u0412\u0430\u0448\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E! \u041C\u044B \u043E\u0442\u0432\u0435\u0442\u0438\u043C \u0432\u0430\u043C \u0432 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0435\u0435 \u0432\u0440\u0435\u043C\u044F."
        });
      } catch (j) {
        console.error(j), g({
          type: "error",
          text: "\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0435. \u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0435 \u0440\u0430\u0437."
        });
      } finally {
        m(false);
      }
    };
    return jsxRuntimeExports.jsxs("div", {
      className: "submit-feedback-container",
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u041E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0441\u0432\u044F\u0437\u044C"
          })
        }),
        jsxRuntimeExports.jsx("style", {
          children: `
        .submit-feedback-container {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          min-height: calc(100vh - 64px);
          background: var(--bg-color);
          padding: 40px 20px;
          font-family: "Inter", sans-serif;
          position: relative;
          overflow: hidden;
        }
        
        /* Background decorations */
        .feedback-bg-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          z-index: 0;
          opacity: 0.15;
          animation: float 10s ease-in-out infinite;
        }
        .blob-1 {
          width: 500px;
          height: 500px;
          background: var(--primary-color);
          top: -100px;
          left: -100px;
        }
        .blob-2 {
          width: 400px;
          height: 400px;
          background: #4ade80;
          bottom: -50px;
          right: -50px;
          animation-delay: -5s;
        }
        
        .feedback-card {
          width: 100%;
          max-width: 650px;
          background: rgba(var(--bg-sidebar-rgb, 255, 255, 255), 0.7);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(128, 128, 128, 0.15);
          border-radius: 24px;
          padding: 40px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.05);
          position: relative;
          z-index: 1;
          animation: slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .feedback-header {
          text-align: center;
          margin-bottom: 32px;
        }
        
        .feedback-icon-wrapper {
          width: 64px;
          height: 64px;
          background: linear-gradient(135deg, rgba(var(--primary-rgb), 0.1) 0%, rgba(var(--primary-rgb), 0.2) 100%);
          color: var(--primary-color);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          transform: rotate(-5deg);
          box-shadow: 0 8px 16px rgba(var(--primary-rgb), 0.15);
          transition: transform 0.3s ease;
        }
        .feedback-card:hover .feedback-icon-wrapper {
          transform: rotate(0deg) scale(1.05);
        }

        .feedback-header h1 {
          font-size: 28px;
          font-weight: 800;
          color: var(--text-color);
          margin: 0 0 10px 0;
          letter-spacing: -0.5px;
        }
        .feedback-header p {
          font-size: 15px;
          color: var(--text-secondary);
          line-height: 1.5;
          margin: 0;
        }

        .feedback-form {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .input-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .input-group label {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-color);
          display: flex;
          align-items: center;
          gap: 6px;
        }
        
        .textarea-wrapper {
          position: relative;
          border-radius: 16px;
          background: var(--bg-color);
          border: 1px solid var(--border-color);
          transition: all 0.2s ease;
          overflow: hidden;
        }
        .textarea-wrapper:focus-within {
          border-color: var(--primary-color);
          box-shadow: 0 0 0 4px rgba(var(--primary-rgb), 0.1);
        }
        
        textarea.feedback-input {
          width: 100%;
          min-height: 150px;
          padding: 16px;
          background: transparent;
          border: none;
          color: var(--text-color);
          font-size: 15px;
          line-height: 1.5;
          resize: vertical;
          outline: none;
          font-family: inherit;
        }
        
        .file-upload-area {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          background: var(--bg-secondary);
          border: 1px dashed var(--border-color);
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .file-upload-area:hover {
          border-color: var(--primary-color);
          background: rgba(var(--primary-rgb), 0.03);
        }
        .file-icon {
          color: var(--primary-color);
        }
        .file-info {
          flex: 1;
          font-size: 14px;
          color: var(--text-secondary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .file-remove {
          background: rgba(235,37,37,0.1);
          color: #eb2525;
          border: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 16px;
        }

        .submit-btn {
          background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-hover) 100%);
          color: white;
          border: none;
          padding: 16px 24px;
          border-radius: 14px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: all 0.3s ease;
          box-shadow: 0 6px 16px rgba(var(--primary-rgb), 0.25);
          margin-top: 8px;
        }
        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(var(--primary-rgb), 0.35);
        }
        .submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }

        .status-message {
          padding: 16px;
          border-radius: 12px;
          display: flex;
          align-items: flex-start;
          gap: 12px;
          font-size: 14px;
          line-height: 1.5;
          animation: slideUp 0.3s ease;
        }
        .status-success {
          background: rgba(74, 222, 128, 0.1);
          color: #166534;
          border: 1px solid rgba(74, 222, 128, 0.2);
        }
        [data-theme='dark'] .status-success {
          color: #4ade80;
        }
        .status-error {
          background: rgba(235, 37, 37, 0.1);
          color: #b91c1c;
          border: 1px solid rgba(235, 37, 37, 0.2);
        }
        [data-theme='dark'] .status-error {
          color: #f87171;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @media (max-width: 600px) {
          .feedback-card {
            padding: 24px;
          }
          .feedback-header h1 {
            font-size: 24px;
          }
        }
      `
        }),
        jsxRuntimeExports.jsx("div", {
          className: "feedback-bg-blob blob-1"
        }),
        jsxRuntimeExports.jsx("div", {
          className: "feedback-bg-blob blob-2"
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "feedback-card",
          children: [
            jsxRuntimeExports.jsxs("div", {
              className: "feedback-header",
              children: [
                jsxRuntimeExports.jsx("div", {
                  className: "feedback-icon-wrapper",
                  children: jsxRuntimeExports.jsx(MessageSquare, {
                    size: 32
                  })
                }),
                jsxRuntimeExports.jsx("h1", {
                  children: "\u041E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0441\u0432\u044F\u0437\u044C"
                }),
                jsxRuntimeExports.jsxs("p", {
                  children: [
                    "\u0415\u0441\u0442\u044C \u0438\u0434\u0435\u0438 \u043A\u0430\u043A \u0443\u043B\u0443\u0447\u0448\u0438\u0442\u044C \u0441\u0438\u0441\u0442\u0435\u043C\u0443 \u0438\u043B\u0438 \u043D\u0430\u0448\u043B\u0438 \u043E\u0448\u0438\u0431\u043A\u0443? ",
                    jsxRuntimeExports.jsx("br", {}),
                    "\u041D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u043D\u0430\u043C, \u0438 \u043C\u044B \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0438\u043C \u0432\u0430\u0448\u0435 \u043E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u0435."
                  ]
                })
              ]
            }),
            h.text && jsxRuntimeExports.jsxs("div", {
              className: `status-message status-${h.type}`,
              style: {
                marginBottom: "24px"
              },
              children: [
                h.type === "success" ? jsxRuntimeExports.jsx(CircleCheckBig, {
                  size: 20
                }) : jsxRuntimeExports.jsx(CircleAlert, {
                  size: 20
                }),
                jsxRuntimeExports.jsx("div", {
                  children: h.text
                })
              ]
            }),
            jsxRuntimeExports.jsxs("form", {
              className: "feedback-form",
              onSubmit: A,
              children: [
                jsxRuntimeExports.jsxs("div", {
                  className: "input-group",
                  children: [
                    jsxRuntimeExports.jsxs("label", {
                      htmlFor: "message",
                      children: [
                        jsxRuntimeExports.jsx(CircleQuestionMark, {
                          size: 16,
                          color: "var(--primary-color)"
                        }),
                        " \u041F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0435 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435"
                      ]
                    }),
                    jsxRuntimeExports.jsx("div", {
                      className: "textarea-wrapper",
                      children: jsxRuntimeExports.jsx("textarea", {
                        id: "message",
                        className: "feedback-input",
                        placeholder: "\u0420\u0430\u0441\u0441\u043A\u0430\u0436\u0438\u0442\u0435 \u043D\u0430\u043C \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435...",
                        value: i,
                        onChange: (b) => u(b.target.value),
                        disabled: p
                      })
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "input-group",
                  children: [
                    jsxRuntimeExports.jsx("label", {
                      children: "\u041F\u0440\u0438\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0444\u0430\u0439\u043B (\u0441\u043A\u0440\u0438\u043D\u0448\u043E\u0442)"
                    }),
                    jsxRuntimeExports.jsxs("label", {
                      className: "file-upload-area",
                      children: [
                        jsxRuntimeExports.jsx("input", {
                          type: "file",
                          style: {
                            display: "none"
                          },
                          onChange: (b) => f(b.target.files[0]),
                          disabled: p
                        }),
                        jsxRuntimeExports.jsx(Paperclip, {
                          className: "file-icon",
                          size: 20
                        }),
                        jsxRuntimeExports.jsx("div", {
                          className: "file-info",
                          children: d ? d.name : "\u041D\u0430\u0436\u043C\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0444\u0430\u0439\u043B..."
                        }),
                        d && jsxRuntimeExports.jsx("button", {
                          type: "button",
                          className: "file-remove",
                          onClick: (b) => {
                            b.preventDefault(), f(null);
                          },
                          children: "\xD7"
                        })
                      ]
                    })
                  ]
                }),
                jsxRuntimeExports.jsx("button", {
                  type: "submit",
                  className: "submit-btn",
                  disabled: p || !i.trim() && !d,
                  children: p ? jsxRuntimeExports.jsx(Spinner, {
                    size: "small"
                  }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                    children: [
                      jsxRuntimeExports.jsx(Send, {
                        size: 18
                      }),
                      " \u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435"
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

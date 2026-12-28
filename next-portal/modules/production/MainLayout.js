// Recovered from the production release. Shared dependencies are bound once.
export default function bindMainLayout({
  AnimatePresence,
  CurrencyRatesWidget,
  Header,
  LiveWorkflowProvider,
  MiniChatWindow,
  Outlet,
  Sidebar,
  TabsBar,
  UserProfileModalHost,
  isFrontovikAppearanceRoute,
  jsxRuntimeExports,
  motion,
  reactExports,
  useLocation,
  useNavigationStore,
  useSidebar,
  useTabsStore,
  useThemeStore
}) {
  return () => {
    const { isSidebarOpen: i, toggleSidebar: u } = useSidebar(), d = useLocation();
    reactExports.useEffect(() => (document.documentElement.dataset.uiScope = isFrontovikAppearanceRoute(d.pathname) ? "frontovik" : "portal", () => {
      delete document.documentElement.dataset.uiScope;
    }), [
      d.pathname
    ]);
    const { applySettings: f } = useThemeStore();
    reactExports.useEffect(() => {
      f();
    }, [
      f
    ]);
    const m = ((_) => _ === "/card-product-catalogue" ? "card_product_catalogue" : _ === "/loan-product-catalogue" ? "loan_product_catalogue" : _ === "/deposit-product-catalogue" ? "deposit_product_catalogue" : _.includes("/product/cards") ? "product_cards" : _.includes("/product/credits") ? "product_credits" : _.includes("/product/accounts") ? "product_accounts" : _.includes("/product/deposits") ? "product_deposits" : _.includes("/product/transfers") ? "product_transfers" : _.includes("/operator/premies") ? "premi" : _.includes("/operator/reports") ? "reports_operator" : _.includes("/operator/data") ? "data" : _.includes("/operator/knowledge-base") ? "kb_operator" : _.includes("/operator/tests") ? "tests_operator" : _.includes("/operator/users") ? "users_operator" : _.includes("/operator/access-requests") ? "access_requests_operator" : _.includes("/operator/client-access-requests") ? "client_access_requests_operator" : _.includes("/operator/docx-generator") ? "docx_generator" : _.includes("/operator/student-certificates") ? "student_certificates" : _.includes("/compliance/bulk-abs-search") ? "bulk_abs_search" : _.includes("/operator/proxy-pay") ? "proxy_pay" : _.includes("/customers") ? "customers" : _.includes("/declines") ? "declines_management" : _.includes("/internet-bank") ? "internet_bank" : _.includes("/worker/premies") ? "worker_premies" : _.includes("/worker/tests") ? "tests" : _.includes("/worker/reports") ? "worker_reports" : _.includes("/director/reports") ? "director" : _.includes("/chairman/reports") ? "chairman" : _.includes("/agent/applications-list") ? "applications" : _.includes("/agent/card") ? "gift_card" : _.includes("/agent/my-applications") ? "applications" : _.includes("/agent/dipozit/applications-list") ? "deposits" : _.includes("/agent/dipozit/card") ? "gift_deposit" : _.includes("/agent/dipozit/my-applications") ? "deposits" : _.includes("/credit/applications-list") ? "credits" : _.includes("/credit/card") ? "gift_credit" : _.includes("agent-qr/transactions") ? "list_qr" : _.includes("agent-qr/merchants") ? "qr_merchants" : _.includes("agent-qr/tsp") ? "qr_tsp" : _.includes("accounts-qr/operations") ? "qr_another_bank_transactions" : _.includes("accounts-qr/settings") ? "qr_another_bank_settings" : _.includes("agent-sms/push-history") ? "push_history" : _.includes("agent-sms/auto-push") ? "auto_push" : _.includes("agent-sms/push-sender") ? "push_send" : _.includes("agent-sms/sms-history") ? "sms_history" : _.includes("agent-sms/sms-sender") ? "sms_send" : _.includes("agent-transaction/update-transaction") ? "update_transaction" : _.includes("agent-transaction/terminal-names") ? "terminal_names" : _.includes("agent-custom/eqms") ? "eqms_list" : _.includes('/mass-issuance/clients')?'mass_issuance_clients':_.includes('/mass-issuance/cards')?'mass_issuance_cards':_.includes('/mass-issuance/history')?'mass_issuance_history':_.includes('/mass-issuance/notifications')?'mass_issuance_notifications':_.includes("frontovik/abs-search") ? "abs_search" : _.includes("frontovik/change-approvals") ? "frontovik_change_approvals" : _.includes("frontovik/compliance-requests") ? "frontovik_compliance_requests" : _.includes("/processing/limits") ? "limits" : _.includes("/processing/transactions") ? "transactions" : _.includes("/processing-search/transactions") ? "transactions_search" : _.includes("account-operations") ? "account_operations" : _.includes("/account-reconciliation") ? "account_reconciliation" : _.includes("/atm/table") ? "atm_table" : _.includes("/cashback/settings") ? "cashbacks_settings" : _.includes("/cashback/card-list") ? "card_cashback_list" : _.includes("/cashback/monthly-limits") ? "cashback_monthly_limits" : _.includes("/cashback/qr-list") ? "qr_cashback_list" : _.includes("/rohat") ? "rohat" : _.includes("agent-payments/list") ? "payments_list" : _.includes("/pvn/transactions") ? "pvn_transactions" : _.includes("/pvn/settings") ? "pvn_settings" : _.includes("knowledge-base") ? "knowledge" : _.includes("/compliance/white-list") ? "compliance_white_list" : _.includes("/compliance/black-list") ? "compliance_black_list" : _.includes("/compliance/requests") ? "compliance_requests" : _.includes("/compliance/score-options") ? "compliance_score_options" : _.includes("/compliance/settings") ? "compliance_settings" : _.includes("admin/audit-logs") ? "audit_logs_viewer" : _.includes("/client-documents") ? "client_documents" : _ === "/pc-monitoring" ? "pc_monitoring" : _.includes("/card-balance") ? "card_balance" : _.includes("/admin/logs") ? "logs_viewer" : _.includes("/admin/daily-tasks") ? "dt_management" : _.includes("/mail-agent") ? "mail_agent_send" : _ === "/settings" ? "settings" : _.includes("/agent/client-pins") ? "client_pins_list" : _.includes("/operator/feedback") ? "feedback_operator" : _.includes("/submit-feedback") ? "submit_feedback" : _.includes("/feedback") ? "feedback" : _.includes("/operator/groups") ? "groups_operator" : _.includes("/groups") ? "groups" : "")(d.pathname), { addTab: h, splitTabHref: g, clearSplitTab: v } = useTabsStore(), { flatLinks: A } = useNavigationStore();
    reactExports.useEffect(() => {
      if (d.pathname === "/" || d.pathname === "/login" || d.pathname === "/404") return;
      const _ = (A.find((R) => R.href === d.pathname)||{"/pc-monitoring":{name:"Мониторинг ПЦ"},"/operator/premies":{"name":"Премии"},"/operator/premies/card-prices":{"name":"Стоимость карт"},"/operator/premies/turnover-fees":{"name":"Плата за оборот"},"/operator/premies/active-card-fees":{"name":"Плата за активные карты"},"/operator/premies/settings":{name:"НАСТРОЙКИ ПРЕМИЙ"},"/operator/premies/pos-turnovers":{name:"Обороты по POS"},"/operator/premies/qr-fees":{name:"Плата за QR"},"/operator/premies/qr-turnovers":{name:"Обороты по QR"},"/operator/premies/qr-turnover-fees":{name:"Плата за оборот по QR"},"/operator/premies/employees":{"name":"Премии сотрудников"}}[d.pathname]);
      if (_) h({
        href: d.pathname,
        name: _.name
      });
      else {
        const R = d.pathname.split("/").filter(Boolean), D = d.pathname === "/settings" ? "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438" : R.length > 0 ? R[R.length - 1] : "\u0412\u043A\u043B\u0430\u0434\u043A\u0430", T = D.charAt(0).toUpperCase() + D.slice(1);
        h({
          href: d.pathname,
          name: T
        });
      }
    }, [
      d.pathname,
      A,
      h
    ]);
    const b = d.search.includes("bare=true"), E = d.pathname.includes("/frontovik/abs-search"), j = d.pathname === "/user/knowledge-base", S = [
      "/submit-feedback",
      "/operator/reports",
      "/operator/premies",
      "/operator/data",
      "/operator/knowledge-base",
      "/operator/tests",
      "/operator/access-requests",
      "/operator/client-access-requests",
      "/operator/users",
      "/operator/docx-generator",
      "/operator/student-certificates",
      "/mass-issuance/clients",
      "/mass-issuance/cards",
      "/mass-issuance/history",
      "/mass-issuance/notifications",
      "/compliance/bulk-abs-search",
      "/operator/feedback",
      "/internet-bank",
      "/agent/card",
      "/agent/applications-list",
      "/product/cards",
      "/product/credits",
      "/product/accounts",
      "/product/deposits",
      "/product/transfers",
      "/agent-qr/transactions/list",
      "/accounts-qr/operations",
      "/accounts-qr/settings",
      "/pvn/transactions/list",
      "/pvn/settings/list",
      "/agent-sms/sms-sender",
      "/agent-sms/sms-history",
      "/agent-sms/push-sender","/agent-sms/auto-push",
      "/agent-sms/push-history",
      "/agent-transaction/update-transaction",
      "/agent-transaction/terminal-names",
      "/agent-custom/eqms",
      "/frontovik/compliance-requests",
      "/frontovik/change-approvals",
      "/processing/limits",
      "/processing/transactions",
      "/processing-search/transactions",
      "/client-documents",
      "/card-balance",
      "/atm/table",
      "/accounts/account-operations",
      "/cashback/settings",
      "/cashback/card-list",
      "/cashback/monthly-limits",
      "/cashback/qr-list",
      "/cashback/qr-list/settings",
      "/agent-payments/list",
      "/admin/logs",
      "/admin/daily-tasks",
      "/compliance/white-list",
      "/compliance/black-list",
      "/compliance/settings",
      "/compliance/score-options",
      "/compliance/requests",
      "/mail-agent",
      "/admin/audit-logs",
      "/agent/client-pins",
      "/declines"
    ].some((_) => _ === "/agent/card" ? d.pathname.startsWith("/agent/card") : _ === "/processing/transactions" ? d.pathname.startsWith("/processing/transactions") : d.pathname === _), C = [
      E && "abs-search-layout",
      j && "knowledge-base-layout",
      S && "route-layout-fix"
    ].filter(Boolean).join(" ") || void 0;
    return b ? jsxRuntimeExports.jsx("div", {
      className: "daily-shell daily-shell--bare",
      style: {
        flex: 1,
        padding: "16px",
        height: "100vh",
        overflowY: "auto"
      },
      children: jsxRuntimeExports.jsx(Outlet, {})
    }) : jsxRuntimeExports.jsx(LiveWorkflowProvider, {
      children: jsxRuntimeExports.jsxs("div", {
        className: `daily-shell ${C || ""}`,
        style: {
          display: "flex",
          flexDirection: "column",
          height: "100vh"
        },
        children: [
          jsxRuntimeExports.jsx(Header, {
            toggleSidebar: u
          }),
          jsxRuntimeExports.jsxs("div", {
            className: `dashboard-container ${i ? "sidebar-open" : "sidebar-collapsed"}`,
            style: {
              flex: 1,
              overflow: "hidden",
              padding: 0,
              margin: 0,
              display: "flex",
              gap: 0
            },
            children: [
              jsxRuntimeExports.jsx(Sidebar, {
                activeLink: m,
                isOpen: i,
                toggle: u
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "main-content-wrapper",
                style: {
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                  height: "100%"
                },
                children: [
                  jsxRuntimeExports.jsx(TabsBar, {}),
                  jsxRuntimeExports.jsxs("div", {
                    className: "main-layout-workspace",
                    style: {
                      display: "flex",
                      flex: 1,
                      overflow: "hidden"
                    },
                    children: [
                      jsxRuntimeExports.jsx("div", {
                        className: "page-content",
                        style: {
                          flex: 1,
                          overflowY: "auto",
                          padding: "16px",
                          position: "relative"
                        },
                        children: jsxRuntimeExports.jsx(AnimatePresence, {
                          mode: "wait",
                          initial: false,
                          children: jsxRuntimeExports.jsx(motion.div, {
                            initial: {
                              opacity: 0
                            },
                            animate: {
                              opacity: 1
                            },
                            exit: {
                              opacity: 0
                            },
                            transition: {
                              duration: 0.14,
                              ease: "easeOut"
                            },
                            style: {
                              minHeight: "100%",
                              width: "100%"
                            },
                            children: jsxRuntimeExports.jsx(Outlet, {})
                          }, d.pathname)
                        })
                      }),
                      g && jsxRuntimeExports.jsxs("div", {
                        style: {
                          flex: 1,
                          borderLeft: "1px solid var(--border-color, #eaeaea)",
                          display: "flex",
                          flexDirection: "column"
                        },
                        children: [
                          jsxRuntimeExports.jsx("div", {
                            style: {
                              display: "flex",
                              justifyContent: "flex-end",
                              padding: "4px",
                              background: "var(--bg-secondary, #f9f9f9)",
                              borderBottom: "1px solid var(--border-color, #eaeaea)"
                            },
                            children: jsxRuntimeExports.jsx("button", {
                              onClick: v,
                              style: {
                                background: "transparent",
                                border: "none",
                                cursor: "pointer",
                                padding: "4px 8px",
                                fontSize: "12px",
                                color: "var(--text-secondary, #666)"
                              },
                              children: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0441\u043F\u043B\u0438\u0442-\u044D\u043A\u0440\u0430\u043D \u2715"
                            })
                          }),
                          jsxRuntimeExports.jsx("iframe", {
                            src: `${g}?bare=true`,
                            style: {
                              flex: 1,
                              border: "none",
                              width: "100%"
                            },
                            title: "Parallel View"
                          })
                        ]
                      })
                    ]
                  })
                ]
              })
            ]
          }),
          jsxRuntimeExports.jsx(CurrencyRatesWidget, {}),
          jsxRuntimeExports.jsx(MiniChatWindow, {}),
          jsxRuntimeExports.jsx(UserProfileModalHost, {})
        ]
      })
    });
  };
}

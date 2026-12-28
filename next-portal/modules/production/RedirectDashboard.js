// Recovered from the production release. Shared dependencies are bound once.
export default function bindRedirectDashboard({
  reactExports,
  useNavigate
}) {
  return function RedirectDashboard() {
    const i = useNavigate();
    return reactExports.useEffect(() => {
      const u = localStorage.getItem("access_token"), d = localStorage.getItem("refresh_token"), f = localStorage.getItem("role_ids"), p = localStorage.getItem("role_id");
      if (!u || !d) {
        i("/login", {
          replace: true
        });
        return;
      }
      let m = [];
      try {
        if (f) {
          const h = JSON.parse(f);
          Array.isArray(h) ? m = h.map((g) => Number(g)).filter((g) => !isNaN(g) && g > 0) : !isNaN(h) && h > 0 && (m = [
            Number(h)
          ], localStorage.setItem("role_ids", JSON.stringify(m)));
        } else p && !isNaN(p) && p > 0 && (m = [
          Number(p)
        ], localStorage.setItem("role_ids", JSON.stringify(m)), localStorage.removeItem("role_id"));
      } catch (h) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0430\u0440\u0441\u0438\u043D\u0433\u0430 role_ids", h), f && !isNaN(f) && f > 0 && (m = [
          Number(f)
        ], localStorage.setItem("role_ids", JSON.stringify(m)));
      }
      if (m.length === 0) {
        i("/404", {
          replace: true
        });
        return;
      }
      m.includes(3) ? i("/operator/premies", {
        replace: true
      }) : m.includes(6) || m.includes(8) ? i("/worker/premies", {
        replace: true
      }) : m.includes(9) ? i("/chairman/reports", {
        replace: true
      }) : m.includes(5) ? i("/director/reports", {
        replace: true
      }) : m.includes(10) ? i("/agent/applications-list", {
        replace: true
      }) : m.includes(11) ? i("/credit/applications-list", {
        replace: true
      }) : m.includes(12) ? i("/agent/dipozit/applications-list", {
        replace: true
      }) : m.includes(13) ? i("/agent-qr/transactions/list", {
        replace: true
      }) : m.includes(14) ? i("/agent-sms/sms-sender", {
        replace: true
      }) : m.includes(15) ? i("/agent-transaction/update-transaction", {
        replace: true
      }) : m.includes(16) ? i("/agent-custom/eqms", {
        replace: true
      }) : m.includes(17) ? i("/frontovik/abs-search", {
        replace: true
      }) : m.includes(18) ? i("/processing/limits", {
        replace: true
      }) : m.includes(19) ? i("/atm/table", {
        replace: true
      }) : m.includes(20) ? i("accounts/account-operations", {
        replace: true
      }) : m.includes(21) ? i("/processing-search/transactions", {
        replace: true
      }) : m.includes(27) ? i("/client-documents", {
        replace: true
      }) : m.includes(41) ? i("/rohat", {
        replace: true
      }) : m.includes(54) ? i("/embosser", {
        replace: true
      }) : m.includes(57) ? i("/card-product-catalogue", {
        replace: true
      }) : m.some((g) => g >= 61 && g <= 65) ? i("/pc-monitoring", {
        replace: true
      }) : m.includes(1) ? i("/request-access", {
        replace: true
      }) : i("/404", {
        replace: true
      });
    }, [
      i
    ]), null;
  };
}

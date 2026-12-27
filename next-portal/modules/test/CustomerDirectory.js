// Recovered from the test release. Shared dependencies are bound once.
export default function bindCustomerDirectory({
  ChevronLeft,
  ChevronRight,
  ChoiceFilter,
  ClipboardList,
  DetailModal,
  DocumentsModal,
  ExternalLink,
  Eye,
  FileText,
  Funnel,
  INITIAL_FILTERS,
  ProductSummary,
  RefreshCw,
  Search$1,
  Select,
  Settings2,
  ShieldCheck,
  TriangleAlert,
  Users,
  X$1,
  authHeaders$1,
  customerDirectoryQuery,
  formatDateOnly,
  formatDateTime$3,
  getClientDocumentsByINN,
  jsxRuntimeExports,
  parseJson,
  reactExports,
  readResponseError,
  readRoles,
  useNavigate,
  useSearchParams
}) {
  return function CustomerDirectory() {
    var _a, _b, _c, _d, _e2, _f;
    const i = useNavigate(), [u] = useSearchParams(), d = ((_a = u.get("search")) == null ? void 0 : _a.trim()) || "", [f, p] = reactExports.useState(() => ({
      ...INITIAL_FILTERS,
      search: d
    })), [m, h] = reactExports.useState(() => ({
      ...INITIAL_FILTERS,
      search: d
    })), [g, v] = reactExports.useState(null), [A, b] = reactExports.useState(false), [E, j] = reactExports.useState(""), [w, S] = reactExports.useState(false), [C, _] = reactExports.useState(null), R = reactExports.useRef(null), [M, T] = reactExports.useState(d), [D, O] = reactExports.useState([]), [q, Y] = reactExports.useState(null), [te, ne] = reactExports.useState({
      items: [],
      total: 0,
      page: 1,
      limit: 30
    }), [le, ce] = reactExports.useState(1), [fe, ue] = reactExports.useState(true), [ge, me] = reactExports.useState(true), [se, oe] = reactExports.useState(""), [pe, xe] = reactExports.useState(null), [ie, be] = reactExports.useState(null), [Ae, ye] = reactExports.useState("1"), [_e, we] = reactExports.useState(null), [ve, Se] = reactExports.useState([]), [Re, $e] = reactExports.useState(false), [Pe, Te] = reactExports.useState(null), [Ie, jt] = reactExports.useState(false), [ut, it] = reactExports.useState(false), [Je, $t] = reactExports.useState(""), [kt, sr] = reactExports.useState(""), [Cr, Ht] = reactExports.useState({
      card_types: [],
      phone_lengths: [],
      inn_lengths: []
    }), wr = reactExports.useRef(null), cr = reactExports.useRef(0), _r = reactExports.useMemo(() => readRoles().includes(3), []), lr = reactExports.useCallback(() => {
      cr.current += 1, xe(null), be(null), we(null), Se([]), ne({
        items: [],
        total: 0,
        page: 1,
        limit: 30
      });
    }, []);
    reactExports.useEffect(() => {
      const yr = new AbortController();
      return fetch("http://10.65.10.19:7575/client-access/me", {
        headers: authHeaders$1(),
        signal: yr.signal
      }).then((Bt) => {
        if (!Bt.ok) throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u044F");
        return Bt.json();
      }).then(Y).catch((Bt) => {
        Bt.name !== "AbortError" && Y({
          creator_username: "",
          failed: true
        });
      }), () => yr.abort();
    }, []), reactExports.useEffect(() => {
      var _a2;
      const yr = (_a2 = q == null ? void 0 : q.creator_username) == null ? void 0 : _a2.trim();
      yr && (p((Bt) => Bt.creator === yr ? Bt : {
        ...Bt,
        creator: yr
      }), h((Bt) => Bt.creator === yr ? Bt : {
        ...Bt,
        creator: yr
      }), ce(1));
    }, [
      q == null ? void 0 : q.creator_username
    ]);
    const dr = reactExports.useCallback(async () => {
      const yr = await fetch("http://10.65.10.19:7575/customers/departments", {
        headers: authHeaders$1()
      });
      if (!yr.ok) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u044F");
      const Bt = await yr.json();
      O(Array.isArray(Bt) ? Bt : []);
    }, []), mn = reactExports.useCallback(async () => {
      var _a2;
      const yr = cr.current;
      (_a2 = wr.current) == null ? void 0 : _a2.abort();
      const Bt = new AbortController();
      wr.current = Bt, ue(true), oe("");
      try {
        const gr = customerDirectoryQuery(m, le), Hr = await fetch(`http://10.65.10.19:7575/customers?${gr.toString()}`, {
          headers: authHeaders$1(),
          signal: Bt.signal
        });
        if (!Hr.ok) throw new Error(await readResponseError(Hr, "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432"));
        const Mr = await Hr.json();
        !Bt.signal.aborted && yr === cr.current && ne(Mr);
      } catch (gr) {
        Bt.signal.aborted || oe(gr.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432");
      } finally {
        wr.current === Bt && (wr.current = null, ue(false));
      }
    }, [
      m,
      le
    ]), Rr = reactExports.useCallback(async () => {
      var _a2;
      (_a2 = R.current) == null ? void 0 : _a2.abort();
      const yr = new AbortController();
      R.current = yr, b(true), j("");
      try {
        const Bt = await fetch(`http://10.65.10.19:7575/customers/stats?${customerDirectoryQuery(m)}`, {
          headers: authHeaders$1(),
          signal: yr.signal
        });
        if (!Bt.ok) throw new Error(await readResponseError(Bt, "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0432\u043E\u0434\u043A\u0443"));
        const gr = await Bt.json();
        yr.signal.aborted || v(gr);
      } catch (Bt) {
        yr.signal.aborted || j(Bt.message);
      } finally {
        yr.signal.aborted || b(false);
      }
    }, [
      m
    ]);
    reactExports.useEffect(() => (v(null), Rr(), () => {
      var _a2;
      return (_a2 = R.current) == null ? void 0 : _a2.abort();
    }), [
      Rr
    ]);
    const Nr = async () => {
      S(true), oe("");
      try {
        const yr = customerDirectoryQuery(m).toString(), Bt = await fetch(`http://10.65.10.19:7575/customers/export?${yr}`, {
          headers: authHeaders$1()
        });
        if (!Bt.ok) throw new Error(await readResponseError(Bt, "\u0412\u044B\u0433\u0440\u0443\u0437\u043A\u0430 \u043D\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430"));
        const gr = await Bt.blob(), Hr = URL.createObjectURL(gr), Mr = `customers-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.xlsx`;
        _({
          url: Hr,
          name: Mr,
          selection: yr
        });
        const Zr = document.createElement("a");
        Zr.href = Hr, Zr.download = Mr, document.body.appendChild(Zr), Zr.click(), Zr.remove();
      } catch (yr) {
        oe(yr.message);
      } finally {
        S(false);
      }
    };
    reactExports.useEffect(() => () => {
      C && URL.revokeObjectURL(C.url);
    }, [
      C
    ]), reactExports.useEffect(() => {
      dr().catch((yr) => oe(yr.message));
    }, [
      dr
    ]), reactExports.useEffect(() => (mn(), () => {
      var _a2;
      return (_a2 = wr.current) == null ? void 0 : _a2.abort();
    }), [
      mn
    ]), reactExports.useEffect(() => {
      let yr = true;
      return fetch("http://10.65.10.19:7575/customers/filter-options", {
        headers: authHeaders$1()
      }).then(async (Bt) => {
        if (!Bt.ok) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u044B \u0444\u0438\u043B\u044C\u0442\u0440\u043E\u0432");
        return Bt.json();
      }).then((Bt) => {
        yr && Ht(Bt);
      }).catch((Bt) => {
        yr && oe(Bt.message);
      }), () => {
        yr = false;
      };
    }, []), reactExports.useEffect(() => {
      const yr = setInterval(() => {
        document.visibilityState === "visible" && (mn(), dr().catch(() => {
        }));
      }, 3e5);
      return () => clearInterval(yr);
    }, [
      mn,
      dr
    ]), reactExports.useEffect(() => {
      if (!te.access_expires_at) return;
      const yr = new Date(te.access_expires_at) - new Date(te.server_time) - 1e3, Bt = window.setTimeout(() => {
        lr(), mn();
      }, Math.max(0, yr));
      return () => window.clearTimeout(Bt);
    }, [
      te.access_expires_at,
      te.server_time,
      lr,
      mn
    ]);
    const Wr = [
      ...new Set([
        pe == null ? void 0 : pe.client_index,
        ie == null ? void 0 : ie.client_index,
        _e == null ? void 0 : _e.client_index
      ].filter(Boolean))
    ].join(",");
    reactExports.useEffect(() => {
      if (!Wr) return;
      let yr = true, Bt;
      const gr = () => {
        yr && lr();
      }, Hr = async () => {
        try {
          const Zr = await Promise.all(Wr.split(",").map(async (Ze) => {
            const Ft = await fetch(`http://10.65.10.19:7575/client-access/check?directory=true&client_code=${encodeURIComponent(Ze)}`, {
              headers: authHeaders$1(),
              signal: AbortSignal.timeout(8e3)
            });
            if (!Ft.ok) throw Error("\u0414\u043E\u0441\u0442\u0443\u043F \u043A \u043A\u043B\u0438\u0435\u043D\u0442\u0443 \u0438\u0441\u0442\u0451\u043A");
            return Ft.json();
          }));
          if (!yr) return;
          window.clearTimeout(Bt);
          const rr = Zr.filter((Ze) => Ze.expires_at).map((Ze) => new Date(Ze.expires_at) - new Date(Ze.server_time) - 1e3);
          rr.length && (Bt = window.setTimeout(gr, Math.max(0, Math.min(...rr))));
        } catch {
          gr();
        }
      };
      Hr();
      const Mr = window.setInterval(Hr, 15e3);
      return () => {
        yr = false, window.clearTimeout(Bt), window.clearInterval(Mr);
      };
    }, [
      Wr,
      lr
    ]);
    const Pr = (yr) => {
      yr.preventDefault(), ce(1);
      const Bt = {
        ...f,
        search: M.trim(),
        creator: (q == null ? void 0 : q.creator_username) || f.creator
      };
      p(Bt), h(Bt);
    }, Ir = (yr, Bt) => {
      yr === "creator" && (q == null ? void 0 : q.creator_username) || p((gr) => ({
        ...gr,
        [yr]: Bt
      }));
    }, zr = (yr) => Ir("departments", f.departments.includes(yr) ? f.departments.filter((Bt) => Bt !== yr) : [
      ...f.departments,
      yr
    ]), or = () => {
      const yr = window.prompt("\u041A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0434\u043B\u044F \u0437\u0430\u043F\u0440\u043E\u0441\u0430 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 5000.000001)");
      /^\d{4}\.\d{6}$/.test(yr || "") && window.dispatchEvent(new CustomEvent("client-read-sanction", {
        detail: yr
      }));
    }, Ar = async (yr) => {
      const Bt = cr.current;
      $t(`detail-${yr}`);
      try {
        const gr = await fetch(`http://10.65.10.19:7575/customers/${encodeURIComponent(yr)}`, {
          headers: authHeaders$1()
        });
        if (!gr.ok) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430");
        const Hr = await gr.json();
        Bt === cr.current && xe(Hr);
      } catch (gr) {
        oe(gr.message);
      } finally {
        $t("");
      }
    }, ar = async (yr) => {
      $t(`refresh-${yr.client_index}`);
      try {
        if (!(await fetch(`http://10.65.10.19:7575/customers/${encodeURIComponent(yr.client_index)}/refresh`, {
          method: "POST",
          headers: authHeaders$1()
        })).ok) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u043A\u043B\u0438\u0435\u043D\u0442\u0430");
        await mn(), (pe == null ? void 0 : pe.client_index) === yr.client_index && await Ar(yr.client_index);
      } catch (Bt) {
        oe(Bt.message);
      } finally {
        $t("");
      }
    }, br = (yr) => {
      be(yr), ye(String(yr.compliance_score || 1));
    }, rn = async (yr) => {
      if (yr.preventDefault(), !ie) return;
      const Bt = Number(Ae);
      if (!Number.isInteger(Bt) || Bt < 1 || Bt > 5) {
        oe("\u0411\u0430\u043B\u043B \u043A\u043E\u043C\u043F\u043B\u0430\u0439\u043D\u0441\u0430 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u043E\u0442 1 \u0434\u043E 5");
        return;
      }
      $t(`score-${ie.client_index}`);
      try {
        if (!(await fetch(`http://10.65.10.19:7575/customers/${encodeURIComponent(ie.client_index)}/compliance-score`, {
          method: "PATCH",
          headers: authHeaders$1(),
          body: JSON.stringify({
            compliance_score: Bt
          })
        })).ok) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0431\u0430\u043B\u043B \u043A\u043E\u043C\u043F\u043B\u0430\u0439\u043D\u0441\u0430");
        await mn(), (pe == null ? void 0 : pe.client_index) === ie.client_index && await Ar(ie.client_index), be(null);
      } catch (gr) {
        oe(gr.message);
      } finally {
        $t("");
      }
    }, pn = async (yr) => {
      const Bt = cr.current;
      if (we(yr), Se([]), !!yr.inn) {
        $e(true);
        try {
          const gr = await getClientDocumentsByINN(yr.inn);
          Bt === cr.current && Se(Array.isArray(gr) ? gr : []);
        } catch {
          oe("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B \u043A\u043B\u0438\u0435\u043D\u0442\u0430");
        } finally {
          $e(false);
        }
      }
    }, Yn = async () => {
      try {
        const yr = await fetch("http://10.65.10.19:7575/customers/settings", {
          headers: authHeaders$1()
        });
        if (!yr.ok) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u0438");
        Te(await yr.json()), jt(true);
      } catch (yr) {
        oe(yr.message);
      }
    }, Jn = async (yr) => {
      yr.preventDefault(), it(true);
      try {
        if (!(await fetch("http://10.65.10.19:7575/customers/settings", {
          method: "PUT",
          headers: authHeaders$1(),
          body: JSON.stringify(Pe)
        })).ok) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438");
        jt(false);
      } catch (Bt) {
        oe(Bt.message);
      } finally {
        it(false);
      }
    }, vn = async () => {
      if (window.confirm("\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0439 \u0441\u0431\u0430\u043B\u0430\u043D\u0441\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u043E\u0439 \u043F\u0430\u0447\u043A\u0438 \u043F\u043E \u0432\u0441\u0435\u043C \u043F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u044F\u043C?") && window.confirm("\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435 \u0437\u0430\u043F\u0443\u0441\u043A. \u0420\u0430\u0431\u043E\u0442\u0430 \u0432\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u0441\u044F \u0432 \u0444\u043E\u043D\u0435 \u0438 \u043D\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u044F\u0435\u0442 200 000 \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432 \u043E\u0434\u043D\u0438\u043C HTTP-\u0437\u0430\u043F\u0440\u043E\u0441\u043E\u043C.")) {
        $t("global-refresh"), sr("");
        try {
          const yr = await fetch("http://10.65.10.19:7575/customers/refresh", {
            method: "POST",
            headers: authHeaders$1()
          });
          if (!yr.ok) throw new Error(await readResponseError(yr, "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435"));
          sr("\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0435\u043D\u0430 \u0441 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0439 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u043E\u0439 \u043F\u043E\u0437\u0438\u0446\u0438\u0438. \u041D\u043E\u0432\u044B\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u044B \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438."), window.setTimeout(() => dr().catch(() => {
          }), 1500);
        } catch (yr) {
          oe(yr.message);
        } finally {
          $t("");
        }
      }
    }, na = async () => {
      if (window.confirm("\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043C\u0430\u0441\u0441\u043E\u0432\u0443\u044E \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u0432\u0441\u0435\u0445 \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432 \u043F\u043E \u0431\u0430\u0437\u0430\u043C \u043A\u043E\u043C\u043F\u043B\u0430\u0439\u043D\u0441\u0430?")) {
        $t("bulk-compliance");
        try {
          if (!(await fetch("http://10.65.10.19:7575/customers/check-compliance-all", {
            method: "POST",
            headers: authHeaders$1()
          })).ok) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u043A\u043E\u043C\u043F\u043B\u0430\u0439\u043D\u0441\u0430");
          sr("\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043A\u043E\u043C\u043F\u043B\u0430\u0439\u043D\u0441\u0430 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0430 \u0432 \u043F\u043E\u043B\u043D\u043E\u0435 \u043D\u043E\u0447\u043D\u043E\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432 (18:00\u201307:00, \u0414\u0443\u0448\u0430\u043D\u0431\u0435).");
        } catch (yr) {
          oe(yr.message);
        } finally {
          $t("");
        }
      }
    }, ea = async () => {
      if (window.confirm("\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043C\u0430\u0441\u0441\u043E\u0432\u0443\u044E \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u0441\u0442\u0430\u0442\u0443\u0441\u0430 \u043C\u043E\u0431\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u0431\u0430\u043D\u043A\u0430 \u043F\u043E \u0432\u0441\u0435\u043C \u043A\u043B\u0438\u0435\u043D\u0442\u0430\u043C?")) {
        $t("bulk-mobile");
        try {
          if (!(await fetch("http://10.65.10.19:7575/customers/check-mobile-all", {
            method: "POST",
            headers: authHeaders$1()
          })).ok) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u043C\u043E\u0431\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u0431\u0430\u043D\u043A\u0430");
          sr("\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043C\u043E\u0431\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u0431\u0430\u043D\u043A\u0430 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0430 \u0432 \u043F\u043E\u043B\u043D\u043E\u0435 \u043D\u043E\u0447\u043D\u043E\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432 (18:00\u201307:00, \u0414\u0443\u0448\u0430\u043D\u0431\u0435).");
        } catch (yr) {
          oe(yr.message);
        } finally {
          $t("");
        }
      }
    }, Jr = Math.max(1, Math.ceil((te.total || 0) / (te.limit || 30))), xn = D.filter((yr) => String(yr.last_error || "").trim()), ya = JSON.stringify({
      ...f,
      search: M.trim()
    }) !== JSON.stringify(m), Br = (yr) => g ? Number(g[yr] || 0).toLocaleString("ru-RU") : "\u2014", Tn = reactExports.useMemo(() => {
      var _a2;
      const yr = (Cr.creators || []).map((gr) => ({
        value: gr.value,
        label: `${gr.label} (${gr.value})`
      })), Bt = (_a2 = q == null ? void 0 : q.creator_username) == null ? void 0 : _a2.trim();
      return Bt && !yr.some((gr) => gr.value.toLowerCase() === Bt.toLowerCase()) && yr.unshift({
        value: Bt,
        label: Bt
      }), [
        {
          value: "",
          label: "\u0412\u0441\u0435 \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0438"
        },
        ...yr
      ];
    }, [
      q == null ? void 0 : q.creator_username,
      Cr.creators
    ]);
    return jsxRuntimeExports.jsxs("main", {
      className: "customer-directory content-page",
      children: [
        jsxRuntimeExports.jsxs("header", {
          className: "customer-directory__header",
          children: [
            jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("p", {
                  children: "\u0415\u0434\u0438\u043D\u044B\u0439 \u0440\u0435\u0435\u0441\u0442\u0440"
                }),
                jsxRuntimeExports.jsx("h1", {
                  children: "\u041A\u043B\u0438\u0435\u043D\u0442\u044B"
                }),
                jsxRuntimeExports.jsxs("span", {
                  children: [
                    Number(te.total || 0).toLocaleString("ru-RU"),
                    " \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u043F\u043E \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u043C \u043F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u044F\u043C \xB7 ",
                    jsxRuntimeExports.jsx("small", {
                      style: {
                        color: "#16a34a",
                        fontWeight: "600"
                      },
                      children: "\u0410\u0432\u0442\u043E\u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u043A\u0430\u0436\u0434\u044B\u0435 5 \u043C\u0438\u043D"
                    })
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsxs("div", {
              className: "customer-directory__header-actions",
              children: [
                jsxRuntimeExports.jsxs("button", {
                  type: "button",
                  className: "customer-button customer-button--secondary",
                  onClick: or,
                  children: [
                    jsxRuntimeExports.jsx(Eye, {
                      size: 17
                    }),
                    "\u0417\u0430\u043F\u0440\u043E\u0441\u0438\u0442\u044C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u043A\u043B\u0438\u0435\u043D\u0442\u0430"
                  ]
                }),
                jsxRuntimeExports.jsxs("button", {
                  type: "button",
                  className: "customer-button customer-button--secondary",
                  "aria-expanded": ge,
                  onClick: () => me((yr) => !yr),
                  children: [
                    jsxRuntimeExports.jsx(Funnel, {
                      size: 17
                    }),
                    ge ? "\u0421\u043A\u0440\u044B\u0442\u044C \u0444\u0438\u043B\u044C\u0442\u0440\u044B" : "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0444\u0438\u043B\u044C\u0442\u0440\u044B"
                  ]
                }),
                jsxRuntimeExports.jsxs("button", {
                  type: "button",
                  className: "customer-button",
                  disabled: w || ya,
                  onClick: Nr,
                  children: [
                    jsxRuntimeExports.jsx(FileText, {
                      size: 17
                    }),
                    w ? "\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 Excel\u2026" : "\u0412\u044B\u0433\u0440\u0443\u0437\u0438\u0442\u044C Excel"
                  ]
                }),
                C && !ya && C.selection === customerDirectoryQuery(m).toString() && jsxRuntimeExports.jsx("a", {
                  className: "customer-button",
                  href: C.url,
                  download: C.name,
                  children: "\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043B\u0435\u043D\u043D\u044B\u0439 Excel"
                }),
                _r && jsxRuntimeExports.jsxs("button", {
                  type: "button",
                  className: "customer-button customer-button--secondary",
                  onClick: na,
                  disabled: Je === "bulk-compliance",
                  children: [
                    jsxRuntimeExports.jsx(ShieldCheck, {
                      size: 17,
                      className: Je === "bulk-compliance" ? "customer-spin" : ""
                    }),
                    "\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043A\u043E\u043C\u043F\u043B\u0430\u0439\u043D\u0441 (\u0432\u0441\u0435)"
                  ]
                }),
                _r && jsxRuntimeExports.jsxs("button", {
                  type: "button",
                  className: "customer-button customer-button--secondary",
                  onClick: ea,
                  disabled: Je === "bulk-mobile",
                  children: [
                    jsxRuntimeExports.jsx(RefreshCw, {
                      size: 17,
                      className: Je === "bulk-mobile" ? "customer-spin" : ""
                    }),
                    "\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043C\u043E\u0431\u0438\u043B\u044C\u043D\u044B\u0439 \u0431\u0430\u043D\u043A (\u0432\u0441\u0435)"
                  ]
                }),
                _r && jsxRuntimeExports.jsxs("button", {
                  type: "button",
                  className: "customer-button customer-button--secondary",
                  onClick: Yn,
                  children: [
                    jsxRuntimeExports.jsx(Settings2, {
                      size: 17
                    }),
                    "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438"
                  ]
                }),
                _r && jsxRuntimeExports.jsxs("button", {
                  type: "button",
                  className: "customer-button customer-button--primary",
                  onClick: vn,
                  disabled: Je === "global-refresh",
                  children: [
                    jsxRuntimeExports.jsx(RefreshCw, {
                      size: 17,
                      className: Je === "global-refresh" ? "customer-spin" : ""
                    }),
                    "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435"
                  ]
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsxs("section", {
          className: "customer-directory__toolbar",
          "data-collapsed": !ge,
          children: [
            jsxRuntimeExports.jsxs("form", {
              className: "customer-search",
              onSubmit: Pr,
              children: [
                jsxRuntimeExports.jsx(Search$1, {
                  size: 18
                }),
                jsxRuntimeExports.jsx("input", {
                  "aria-label": "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0432\u0441\u0435\u043C \u043F\u043E\u043B\u044F\u043C",
                  value: M,
                  onChange: (yr) => T(yr.target.value),
                  placeholder: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0432\u0441\u0435\u043C \u043F\u043E\u043B\u044F\u043C \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0438 \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u043E\u0432"
                }),
                jsxRuntimeExports.jsx("button", {
                  type: "submit",
                  title: "\u041D\u0430\u0439\u0442\u0438",
                  children: jsxRuntimeExports.jsx(Search$1, {
                    size: 17
                  })
                })
              ]
            }),
            jsxRuntimeExports.jsx(ChoiceFilter, {
              label: "\u0420\u0435\u0437\u0438\u0434\u0435\u043D\u0442\u0441\u0442\u0432\u043E",
              value: f.resident,
              onChange: (yr) => Ir("resident", yr),
              options: [
                [
                  "true",
                  "\u0420\u0435\u0437\u0438\u0434\u0435\u043D\u0442"
                ],
                [
                  "false",
                  "\u041D\u0435\u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0442"
                ]
              ]
            }),
            jsxRuntimeExports.jsx(ChoiceFilter, {
              label: "\u041F\u0440\u043E\u0441\u0440\u043E\u0447\u043A\u0430 \u043F\u043E \u043A\u0440\u0435\u0434\u0438\u0442\u0443",
              value: f.overdue,
              onChange: (yr) => Ir("overdue", yr)
            }),
            jsxRuntimeExports.jsx(ChoiceFilter, {
              label: "\u0422\u0438\u043F \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
              value: f.client_type,
              onChange: (yr) => Ir("client_type", yr),
              options: [
                [
                  "individual",
                  "\u0424\u0438\u0437\u043B\u0438\u0446\u043E"
                ],
                [
                  "corporate",
                  "\u042E\u0440\u043B\u0438\u0446\u043E"
                ],
                [
                  "entrepreneur",
                  "\u0418\u041F"
                ]
              ]
            }),
            jsxRuntimeExports.jsx(ChoiceFilter, {
              label: "\u0421\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u044F \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430",
              value: f.terror,
              onChange: (yr) => Ir("terror", yr)
            }),
            jsxRuntimeExports.jsx(ChoiceFilter, {
              label: "\u041A\u0440\u0435\u0434\u0438\u0442",
              value: f.has_credit,
              onChange: (yr) => Ir("has_credit", yr)
            }),
            jsxRuntimeExports.jsx(ChoiceFilter, {
              label: "\u0414\u0435\u043F\u043E\u0437\u0438\u0442",
              value: f.has_deposit,
              onChange: (yr) => Ir("has_deposit", yr)
            }),
            jsxRuntimeExports.jsx(ChoiceFilter, {
              label: "\u041C\u043E\u0431\u0438\u043B\u044C\u043D\u044B\u0439 \u0431\u0430\u043D\u043A",
              value: f.mobile_bank,
              onChange: (yr) => Ir("mobile_bank", yr)
            }),
            jsxRuntimeExports.jsxs("div", {
              className: "customer-choice customer-employee-choice",
              "data-active": !!f.creator,
              children: [
                jsxRuntimeExports.jsx("label", {
                  htmlFor: "customer-creator",
                  children: "\u041E\u0444\u043E\u0440\u043C\u0438\u043B"
                }),
                jsxRuntimeExports.jsx(Select, {
                  id: "customer-creator",
                  searchable: true,
                  autoSelectFirst: false,
                  disabled: !q || q.failed || !!q.creator_username,
                  value: (q == null ? void 0 : q.creator_username) || f.creator || "",
                  placeholder: "\u0412\u0441\u0435 \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0438",
                  title: (q == null ? void 0 : q.creator_username) ? "\u0424\u0438\u043B\u044C\u0442\u0440 \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0451\u043D \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u043C" : "\u0424\u0438\u043B\u044C\u0442\u0440 \u043F\u043E \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0443 \u0410\u0411\u0421",
                  onChange: (yr) => Ir("creator", yr || ""),
                  options: Tn,
                  style: {
                    width: "100%"
                  }
                })
              ]
            }),
            [
              [
                "card_status",
                "\u0421\u0442\u0430\u0442\u0443\u0441 \u043A\u0430\u0440\u0442\u044B",
                "card_statuses"
              ],
              [
                "credit_status",
                "\u0421\u0442\u0430\u0442\u0443\u0441 \u043A\u0440\u0435\u0434\u0438\u0442\u0430",
                "credit_statuses"
              ]
            ].map(([yr, Bt, gr]) => jsxRuntimeExports.jsxs("label", {
              className: "customer-choice",
              "data-active": !!f[yr],
              children: [
                Bt,
                jsxRuntimeExports.jsxs("select", {
                  value: f[yr],
                  onChange: (Hr) => Ir(yr, Hr.target.value),
                  children: [
                    jsxRuntimeExports.jsx("option", {
                      value: "",
                      children: "\u0412\u0441\u0435"
                    }),
                    (Cr[gr] || []).filter(Boolean).map((Hr) => jsxRuntimeExports.jsx("option", {
                      children: Hr
                    }, Hr))
                  ]
                })
              ]
            }, yr)),
            jsxRuntimeExports.jsxs("label", {
              className: "customer-choice",
              "data-active": !!f.state_code,
              children: [
                "\u0421\u0442\u0430\u0442\u0443\u0441 \u043A\u0430\u0440\u0442\u043E\u0442\u0435\u043A\u0438",
                jsxRuntimeExports.jsxs("select", {
                  value: f.state_code,
                  onChange: (yr) => Ir("state_code", yr.target.value),
                  children: [
                    jsxRuntimeExports.jsx("option", {
                      value: "",
                      children: "\u0412\u0441\u0435"
                    }),
                    (Cr.states || []).filter((yr) => yr.value).map((yr) => jsxRuntimeExports.jsx("option", {
                      value: yr.value,
                      children: yr.label || yr.value
                    }, yr.value))
                  ]
                })
              ]
            }),
            [
              [
                "card_expiry_from",
                "\u0421\u0440\u043E\u043A \u043A\u0430\u0440\u0442\u044B \u0441"
              ],
              [
                "card_expiry_to",
                "\u0421\u0440\u043E\u043A \u043A\u0430\u0440\u0442\u044B \u043F\u043E"
              ]
            ].map(([yr, Bt]) => jsxRuntimeExports.jsxs("label", {
              className: "customer-choice",
              "data-active": !!f[yr],
              children: [
                Bt,
                jsxRuntimeExports.jsx("input", {
                  type: "date",
                  value: f[yr],
                  onChange: (gr) => Ir(yr, gr.target.value)
                })
              ]
            }, yr)),
            jsxRuntimeExports.jsxs("label", {
              className: "customer-choice",
              "data-active": !!f.card_type,
              children: [
                "\u0422\u0438\u043F \u043A\u0430\u0440\u0442\u044B",
                jsxRuntimeExports.jsxs("select", {
                  value: f.card_type,
                  onChange: (yr) => Ir("card_type", yr.target.value),
                  children: [
                    jsxRuntimeExports.jsx("option", {
                      value: "",
                      children: "\u0412\u0441\u0435"
                    }),
                    (Cr.card_types || []).filter(Boolean).map((yr) => jsxRuntimeExports.jsx("option", {
                      children: yr
                    }, yr))
                  ]
                })
              ]
            }),
            [
              [
                "phone_length",
                "\u0426\u0438\u0444\u0440 \u0432 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435",
                "phone_lengths"
              ],
              [
                "inn_length",
                "\u0426\u0438\u0444\u0440 \u0432 \u0418\u041D\u041D",
                "inn_lengths"
              ]
            ].map(([yr, Bt, gr]) => jsxRuntimeExports.jsxs("label", {
              className: "customer-choice",
              "data-active": f[yr] !== "",
              children: [
                Bt,
                jsxRuntimeExports.jsxs("select", {
                  value: f[yr],
                  onChange: (Hr) => Ir(yr, Hr.target.value),
                  children: [
                    jsxRuntimeExports.jsx("option", {
                      value: "",
                      children: "\u0412\u0441\u0435"
                    }),
                    (Cr[gr] || []).map((Hr) => jsxRuntimeExports.jsx("option", {
                      value: Hr,
                      children: Hr
                    }, Hr))
                  ]
                })
              ]
            }, yr)),
            jsxRuntimeExports.jsxs("label", {
              className: "customer-choice",
              "data-active": !!f.opened_from,
              children: [
                "\u041E\u0442\u043A\u0440\u044B\u0442\u0438\u0435 \u043A\u0430\u0440\u0442\u043E\u0442\u0435\u043A\u0438 \u0441",
                jsxRuntimeExports.jsx("input", {
                  type: "date",
                  value: f.opened_from,
                  onChange: (yr) => Ir("opened_from", yr.target.value)
                })
              ]
            }),
            jsxRuntimeExports.jsxs("label", {
              className: "customer-choice",
              "data-active": !!f.opened_to,
              children: [
                "\u043F\u043E",
                jsxRuntimeExports.jsx("input", {
                  type: "date",
                  value: f.opened_to,
                  min: f.opened_from,
                  onChange: (yr) => Ir("opened_to", yr.target.value)
                })
              ]
            }),
            jsxRuntimeExports.jsxs("div", {
              className: "customer-duplicate-filters",
              children: [
                jsxRuntimeExports.jsx("span", {
                  children: "\u0414\u0443\u0431\u043B\u0438:"
                }),
                [
                  [
                    "duplicate_phone",
                    "\u0422\u0435\u043B\u0435\u0444\u043E\u043D"
                  ],
                  [
                    "duplicate_inn",
                    "\u0418\u041D\u041D"
                  ],
                  [
                    "duplicate_passport",
                    "\u041F\u0430\u0441\u043F\u043E\u0440\u0442"
                  ],
                  [
                    "duplicate_name",
                    "\u041F\u043E\u043B\u043D\u043E\u0435 \u0424\u0418\u041E"
                  ]
                ].map(([yr, Bt]) => jsxRuntimeExports.jsx("button", {
                  type: "button",
                  "aria-pressed": f[yr] === "true",
                  onClick: () => Ir(yr, f[yr] ? "" : "true"),
                  children: Bt
                }, yr))
              ]
            }),
            jsxRuntimeExports.jsxs("label", {
              className: "customer-choice",
              "data-active": !!f.complianceScore,
              children: [
                "\u0411\u0430\u043B\u043B \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430",
                jsxRuntimeExports.jsxs("select", {
                  value: f.complianceScore,
                  onChange: (yr) => Ir("complianceScore", yr.target.value),
                  children: [
                    jsxRuntimeExports.jsx("option", {
                      value: "",
                      children: "\u0412\u0441\u0435 \u0431\u0430\u043B\u043B\u044B"
                    }),
                    [
                      1,
                      2,
                      3,
                      4,
                      5
                    ].map((yr) => jsxRuntimeExports.jsx("option", {
                      value: yr,
                      children: yr
                    }, yr))
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsxs("label", {
              className: "customer-choice",
              "data-active": f.sortBy !== INITIAL_FILTERS.sortBy,
              children: [
                "\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430",
                jsxRuntimeExports.jsxs("select", {
                  value: f.sortBy,
                  onChange: (yr) => Ir("sortBy", yr.target.value),
                  children: [
                    jsxRuntimeExports.jsx("option", {
                      value: "created_at",
                      children: "\u041F\u043E \u0434\u0430\u0442\u0435 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F"
                    }),
                    jsxRuntimeExports.jsx("option", {
                      value: "updated_at",
                      children: "\u041F\u043E \u0434\u0430\u0442\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F"
                    })
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsxs("label", {
              className: "customer-choice",
              "data-active": f.sortOrder !== INITIAL_FILTERS.sortOrder,
              children: [
                "\u041F\u043E\u0440\u044F\u0434\u043E\u043A",
                jsxRuntimeExports.jsxs("select", {
                  value: f.sortOrder,
                  onChange: (yr) => Ir("sortOrder", yr.target.value),
                  children: [
                    jsxRuntimeExports.jsx("option", {
                      value: "desc",
                      children: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043D\u043E\u0432\u044B\u0435"
                    }),
                    jsxRuntimeExports.jsx("option", {
                      value: "asc",
                      children: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0441\u0442\u0430\u0440\u044B\u0435"
                    })
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsxs("div", {
              className: "customer-filter-footer",
              children: [
                jsxRuntimeExports.jsxs("button", {
                  type: "button",
                  className: "customer-reset-button",
                  onClick: () => {
                    const yr = {
                      ...INITIAL_FILTERS,
                      creator: (q == null ? void 0 : q.creator_username) || ""
                    };
                    p(yr), h(yr), T(""), ce(1);
                  },
                  children: [
                    jsxRuntimeExports.jsx(X$1, {
                      size: 17
                    }),
                    "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0444\u0438\u043B\u044C\u0442\u0440\u044B"
                  ]
                }),
                ya && jsxRuntimeExports.jsx("span", {
                  role: "status",
                  children: "\u0424\u0438\u043B\u044C\u0442\u0440\u044B \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u044B \u2014 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u041D\u0430\u0439\u0442\u0438\xBB"
                }),
                jsxRuntimeExports.jsxs("button", {
                  type: "button",
                  className: "customer-button customer-button--primary",
                  onClick: Pr,
                  children: [
                    jsxRuntimeExports.jsx(Search$1, {
                      size: 17
                    }),
                    "\u041D\u0430\u0439\u0442\u0438"
                  ]
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsx("section", {
          className: "customer-departments",
          "aria-label": "\u041F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u044F",
          style: ge ? void 0 : {
            display: "none"
          },
          children: D.map((yr) => jsxRuntimeExports.jsxs("button", {
            type: "button",
            className: f.departments.includes(yr.department_code) ? "active" : "",
            onClick: () => zr(yr.department_code),
            title: yr.last_error || `\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0438\u043D\u0434\u0435\u043A\u0441: ${yr.department_code}.${String(yr.next_sequence || 0).padStart(6, "0")}`,
            children: [
              yr.department_code,
              jsxRuntimeExports.jsx("span", {
                children: yr.department_name
              })
            ]
          }, yr.department_code))
        }),
        jsxRuntimeExports.jsxs("section", {
          className: "customer-overview",
          "aria-label": "\u0421\u0432\u043E\u0434\u043A\u0430 \u043F\u043E \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u043C \u043A\u043B\u0438\u0435\u043D\u0442\u0430\u043C",
          "aria-busy": A,
          children: [
            jsxRuntimeExports.jsxs("header", {
              children: [
                jsxRuntimeExports.jsxs("span", {
                  children: [
                    "\u041F\u043E \u0432\u0441\u0435\u0439 \u043F\u0440\u0438\u043C\u0435\u043D\u0451\u043D\u043D\u043E\u0439 \u0432\u044B\u0431\u043E\u0440\u043A\u0435",
                    A ? " \xB7 \u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435\u2026" : ""
                  ]
                }),
                jsxRuntimeExports.jsx("button", {
                  type: "button",
                  className: "customer-button",
                  onClick: Rr,
                  disabled: A,
                  children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0441\u0432\u043E\u0434\u043A\u0443"
                })
              ]
            }),
            E ? jsxRuntimeExports.jsx("p", {
              role: "alert",
              children: E
            }) : jsxRuntimeExports.jsxs("div", {
              className: "customer-overview-grid",
              children: [
                jsxRuntimeExports.jsxs("article", {
                  children: [
                    jsxRuntimeExports.jsx(Users, {
                      size: 22
                    }),
                    jsxRuntimeExports.jsx("span", {
                      children: "\u0412\u0441\u0435\u0433\u043E \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432"
                    }),
                    jsxRuntimeExports.jsx("strong", {
                      children: Br("customers")
                    }),
                    jsxRuntimeExports.jsxs("small", {
                      children: [
                        "\u0420\u0435\u0437\u0438\u0434\u0435\u043D\u0442\u044B: ",
                        Br("residents"),
                        " \xB7 \u041D\u0435\u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0442\u044B: ",
                        Br("nonresidents")
                      ]
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("article", {
                  children: [
                    jsxRuntimeExports.jsx(FileText, {
                      size: 22
                    }),
                    jsxRuntimeExports.jsx("span", {
                      children: "\u0412\u0441\u0435\u0433\u043E \u043A\u0430\u0440\u0442"
                    }),
                    jsxRuntimeExports.jsx("strong", {
                      children: Br("cards")
                    }),
                    jsxRuntimeExports.jsxs("small", {
                      children: [
                        "\u041A\u043E\u0440\u0442\u0438 \u041C\u0438\u043B\u043B\u0438: ",
                        Br("korti_milli"),
                        " \xB7 VISA: ",
                        Br("visa"),
                        " \xB7 MC: ",
                        Br("mc"),
                        (g == null ? void 0 : g.other_cards) > 0 ? ` \xB7 \u0414\u0440\u0443\u0433\u0438\u0435: ${Br("other_cards")}` : ""
                      ]
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("article", {
                  children: [
                    jsxRuntimeExports.jsx(ShieldCheck, {
                      size: 22
                    }),
                    jsxRuntimeExports.jsx("span", {
                      children: "\u0421\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u044F \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430"
                    }),
                    jsxRuntimeExports.jsx("strong", {
                      children: Br("compliance_matches")
                    }),
                    jsxRuntimeExports.jsx("small", {
                      children: "\u041A\u043B\u0438\u0435\u043D\u0442\u043E\u0432 \u0441 \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0435\u043C / \u0432 \u0447\u0451\u0440\u043D\u043E\u043C \u0441\u043F\u0438\u0441\u043A\u0435"
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("article", {
                  children: [
                    jsxRuntimeExports.jsx(TriangleAlert, {
                      size: 22
                    }),
                    jsxRuntimeExports.jsx("span", {
                      children: "\u041F\u0440\u043E\u0441\u0440\u043E\u0447\u043A\u0430 \u043F\u043E \u043A\u0440\u0435\u0434\u0438\u0442\u0430\u043C"
                    }),
                    jsxRuntimeExports.jsx("strong", {
                      children: Br("overdue_customers")
                    }),
                    jsxRuntimeExports.jsx("small", {
                      children: "\u041A\u043B\u0438\u0435\u043D\u0442\u043E\u0432 \u0441 \u043F\u0440\u043E\u0441\u0440\u043E\u0447\u0435\u043D\u043D\u044B\u043C\u0438 \u0441\u0447\u0435\u0442\u0430\u043C\u0438"
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("article", {
                  children: [
                    jsxRuntimeExports.jsx(ClipboardList, {
                      size: 22
                    }),
                    jsxRuntimeExports.jsx("span", {
                      children: "\u0414\u0435\u043F\u043E\u0437\u0438\u0442\u043E\u0432 / \u043A\u0440\u0435\u0434\u0438\u0442\u043E\u0432"
                    }),
                    jsxRuntimeExports.jsxs("strong", {
                      children: [
                        Br("deposits"),
                        " / ",
                        Br("credits")
                      ]
                    }),
                    jsxRuntimeExports.jsx("small", {
                      children: "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u043E\u0432"
                    })
                  ]
                })
              ]
            })
          ]
        }),
        kt && jsxRuntimeExports.jsxs("div", {
          className: "customer-directory__notice",
          children: [
            kt,
            jsxRuntimeExports.jsx("button", {
              type: "button",
              onClick: () => sr(""),
              title: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
              children: jsxRuntimeExports.jsx(X$1, {
                size: 15
              })
            })
          ]
        }),
        se && jsxRuntimeExports.jsxs("div", {
          className: "customer-directory__error",
          children: [
            se,
            jsxRuntimeExports.jsx("button", {
              type: "button",
              onClick: () => oe(""),
              title: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
              children: jsxRuntimeExports.jsx(X$1, {
                size: 15
              })
            })
          ]
        }),
        f.duplicate_passport === "true" && jsxRuntimeExports.jsx("p", {
          className: "customer-directory__notice",
          children: "\u0414\u0443\u0431\u043B\u0438 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u043E\u0432 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442\u0441\u044F \u043F\u043E \u0443\u0436\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043D\u044B\u043C \u043D\u043E\u043C\u0435\u0440\u0430\u043C. \u041F\u0430\u0441\u043F\u043E\u0440\u0442\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0441\u0442\u0430\u0440\u044B\u0445 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u043F\u043E\u043F\u043E\u043B\u043D\u044F\u044E\u0442\u0441\u044F \u043F\u0440\u0438 \u043D\u043E\u0447\u043D\u043E\u043C \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438; \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432 \u0434\u043E \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u043E\u0431\u0445\u043E\u0434\u0430 \u043D\u0435 \u043E\u0437\u043D\u0430\u0447\u0430\u0435\u0442 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u0434\u0443\u0431\u043B\u0435\u0439 \u0432\u043E \u0432\u0441\u0435\u0439 \u0410\u0411\u0421."
        }),
        xn.length > 0 && jsxRuntimeExports.jsxs("section", {
          className: "customer-sync-errors",
          "aria-live": "polite",
          children: [
            jsxRuntimeExports.jsxs("header", {
              children: [
                jsxRuntimeExports.jsx(TriangleAlert, {
                  size: 17
                }),
                jsxRuntimeExports.jsxs("strong", {
                  children: [
                    "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430 \u0432 ",
                    xn.length,
                    " \u043F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u0438(\u044F\u0445)"
                  ]
                })
              ]
            }),
            xn.map((yr) => jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsxs("strong", {
                  children: [
                    yr.department_code,
                    " \xB7 ",
                    yr.last_client_code || "\u043F\u043E\u0437\u0438\u0446\u0438\u044F \u043D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430"
                  ]
                }),
                jsxRuntimeExports.jsx("span", {
                  children: yr.last_error
                })
              ]
            }, yr.department_code))
          ]
        }),
        jsxRuntimeExports.jsxs("section", {
          className: `customer-table-wrap${fe && ((_b = te.items) == null ? void 0 : _b.length) ? " customer-table-wrap--loading" : ""}`,
          "aria-busy": fe,
          children: [
            fe && ((_c = te.items) == null ? void 0 : _c.length) > 0 && jsxRuntimeExports.jsx("div", {
              className: "customer-table-loading",
              children: "\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u0441\u043F\u0438\u0441\u043A\u0430\u2026"
            }),
            jsxRuntimeExports.jsxs("table", {
              className: "customer-table",
              children: [
                jsxRuntimeExports.jsx("thead", {
                  children: jsxRuntimeExports.jsxs("tr", {
                    children: [
                      jsxRuntimeExports.jsx("th", {
                        children: "\u0424\u0418\u041E, \u0418\u041D\u041D, \u0422\u0435\u043B\u0435\u0444\u043E\u043D, \u0420\u0435\u0437\u0438\u0434\u0435\u043D\u0442"
                      }),
                      jsxRuntimeExports.jsx("th", {
                        children: "\u041E\u0444\u0438\u0441, \u041A\u0442\u043E \u043E\u0442\u043A\u0440\u044B\u043B"
                      }),
                      jsxRuntimeExports.jsx("th", {
                        children: "\u041A\u0430\u0440\u0442\u044B"
                      }),
                      jsxRuntimeExports.jsx("th", {
                        children: "\u041A\u0440\u0435\u0434\u0438\u0442\u044B"
                      }),
                      jsxRuntimeExports.jsx("th", {
                        children: "\u0414\u0435\u043F\u043E\u0437\u0438\u0442\u044B"
                      }),
                      jsxRuntimeExports.jsx("th", {
                        children: "\u0421\u0447\u0435\u0442\u0430"
                      }),
                      jsxRuntimeExports.jsx("th", {
                        children: "\u041C\u043E\u0431\u0438\u043B\u044C\u043D\u044B\u0439 \u0431\u0430\u043D\u043A"
                      }),
                      jsxRuntimeExports.jsx("th", {
                        children: "\u0421\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0435 \u043F\u043E \u0431\u0430\u0437\u0435 \u043A\u043E\u043C\u043F\u043B\u0430\u0439\u043D\u0441"
                      }),
                      jsxRuntimeExports.jsx("th", {
                        children: "\u041F\u0440\u043E\u0441\u0440\u043E\u0447\u043A\u0430"
                      }),
                      jsxRuntimeExports.jsx("th", {
                        children: "\u0421\u043E\u0437\u0434\u0430\u043D / \u0438\u0437\u043C\u0435\u043D\u0451\u043D"
                      }),
                      jsxRuntimeExports.jsx("th", {
                        children: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F"
                      })
                    ]
                  })
                }),
                jsxRuntimeExports.jsx("tbody", {
                  children: fe && !((_d = te.items) == null ? void 0 : _d.length) ? jsxRuntimeExports.jsx("tr", {
                    children: jsxRuntimeExports.jsx("td", {
                      colSpan: "11",
                      className: "customer-table__empty",
                      children: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432..."
                    })
                  }) : ((_e2 = te.items) == null ? void 0 : _e2.length) ? te.items.map((yr) => {
                    var _a2;
                    const Bt = parseJson(yr.cards), gr = parseJson(yr.credits), Hr = parseJson(yr.deposits), Mr = parseJson(yr.accounts), Zr = Number(yr.terror_similarity) > 0 || yr.blacklisted, rr = parseJson(yr.terror_match, null), Ze = ((_a2 = rr == null ? void 0 : rr.target) == null ? void 0 : _a2.source) || (rr == null ? void 0 : rr.source) || (rr == null ? void 0 : rr.list_name) || (rr == null ? void 0 : rr.source_name) || "\u041F\u0435\u0440\u0435\u0447\u0435\u043D\u044C \u0442\u0435\u0440\u0440\u043E\u0440\u0438\u0441\u0442\u043E\u0432/\u044D\u043A\u0441\u0442\u0440\u0435\u043C\u0438\u0441\u0442\u043E\u0432";
                    return jsxRuntimeExports.jsxs("tr", {
                      children: [
                        jsxRuntimeExports.jsxs("td", {
                          children: [
                            jsxRuntimeExports.jsx("strong", {
                              children: yr.full_name || "\u0411\u0435\u0437 \u0424\u0418\u041E"
                            }),
                            jsxRuntimeExports.jsx("span", {
                              className: "customer-badge",
                              children: yr.client_type === "individual" ? "\u0424\u0438\u0437\u043B\u0438\u0446\u043E" : yr.client_type === "corporate" ? "\u042E\u0440\u043B\u0438\u0446\u043E" : yr.client_type === "entrepreneur" ? "\u0418\u041F" : "\u0422\u0438\u043F \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D"
                            }),
                            jsxRuntimeExports.jsx("small", {
                              children: yr.state_name || yr.state_code || "\u0421\u0442\u0430\u0442\u0443\u0441 \u043A\u0430\u0440\u0442\u043E\u0442\u0435\u043A\u0438 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D"
                            }),
                            jsxRuntimeExports.jsx("span", {
                              children: yr.client_index
                            }),
                            jsxRuntimeExports.jsxs("span", {
                              children: [
                                "\u0418\u041D\u041D: ",
                                yr.inn || "\u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D"
                              ]
                            }),
                            jsxRuntimeExports.jsxs("span", {
                              children: [
                                "\u0422\u0435\u043B: ",
                                yr.phone || "\u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D"
                              ]
                            }),
                            yr.passport_number && jsxRuntimeExports.jsxs("small", {
                              children: [
                                "\u041F\u0430\u0441\u043F\u043E\u0440\u0442: ",
                                yr.passport_number
                              ]
                            }),
                            jsxRuntimeExports.jsx("small", {
                              style: {
                                marginTop: "4px",
                                display: "inline-block"
                              },
                              children: jsxRuntimeExports.jsx("span", {
                                className: yr.is_resident ? "customer-status customer-status--ok" : "customer-status customer-status--warn",
                                children: yr.is_resident ? "\u0420\u0435\u0437\u0438\u0434\u0435\u043D\u0442" : "\u041D\u0435\u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0442"
                              })
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("td", {
                          children: [
                            jsxRuntimeExports.jsx("strong", {
                              children: yr.department_code
                            }),
                            jsxRuntimeExports.jsx("span", {
                              children: yr.department_name
                            }),
                            jsxRuntimeExports.jsxs("small", {
                              style: {
                                marginTop: "4px",
                                display: "block"
                              },
                              children: [
                                "\u041E\u0442\u043A\u0440\u044B\u043B: ",
                                yr.creator_full_name || yr.creator_username || "\u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D"
                              ]
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx("td", {
                          children: jsxRuntimeExports.jsx(ProductSummary, {
                            items: Bt,
                            kind: "card"
                          })
                        }),
                        jsxRuntimeExports.jsx("td", {
                          children: jsxRuntimeExports.jsx(ProductSummary, {
                            items: gr,
                            kind: "credit"
                          })
                        }),
                        jsxRuntimeExports.jsx("td", {
                          children: jsxRuntimeExports.jsx(ProductSummary, {
                            items: Hr,
                            kind: "deposit"
                          })
                        }),
                        jsxRuntimeExports.jsx("td", {
                          children: jsxRuntimeExports.jsx(ProductSummary, {
                            items: Mr,
                            kind: "account"
                          })
                        }),
                        jsxRuntimeExports.jsx("td", {
                          children: jsxRuntimeExports.jsx("span", {
                            className: yr.is_mobile_app_registered ? "customer-status customer-status--ok" : "customer-status customer-status--danger",
                            children: yr.is_mobile_app_registered ? "\u0415\u0441\u0442\u044C" : "\u041D\u0435\u0442"
                          })
                        }),
                        jsxRuntimeExports.jsxs("td", {
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              className: Zr ? "customer-status customer-status--danger" : "customer-status customer-status--ok",
                              children: Zr ? "\u0415\u0441\u0442\u044C" : yr.terror_checked_at ? "\u041D\u0435\u0442" : "\u041D\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D"
                            }),
                            Zr && jsxRuntimeExports.jsx("small", {
                              style: {
                                display: "block",
                                marginTop: "4px",
                                color: "#dc2626",
                                fontWeight: "600"
                              },
                              children: yr.blacklisted ? "\u0427\u0451\u0440\u043D\u044B\u0439 \u0441\u043F\u0438\u0441\u043E\u043A \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430" : `${(Number(yr.terror_similarity) * 100).toFixed(0)}% (${Ze})`
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx("td", {
                          children: jsxRuntimeExports.jsx("span", {
                            className: yr.is_overdue ? "customer-status customer-status--danger" : "customer-status customer-status--ok",
                            children: yr.is_overdue ? "\u0415\u0441\u0442\u044C" : "\u041D\u0435\u0442"
                          })
                        }),
                        jsxRuntimeExports.jsxs("td", {
                          className: "customer-date-cell",
                          children: [
                            jsxRuntimeExports.jsxs("span", {
                              children: [
                                jsxRuntimeExports.jsx("b", {
                                  children: "\u041A\u0430\u0440\u0442\u043E\u0442\u0435\u043A\u0430:"
                                }),
                                " ",
                                formatDateOnly(yr.opened_at)
                              ]
                            }),
                            jsxRuntimeExports.jsxs("span", {
                              children: [
                                jsxRuntimeExports.jsx("b", {
                                  children: "\u0421\u043E\u0437\u0434\u0430\u043D:"
                                }),
                                " ",
                                formatDateTime$3(yr.created_at)
                              ]
                            }),
                            jsxRuntimeExports.jsxs("span", {
                              children: [
                                jsxRuntimeExports.jsx("b", {
                                  children: "\u0418\u0437\u043C\u0435\u043D\u0451\u043D:"
                                }),
                                " ",
                                formatDateTime$3(yr.updated_at)
                              ]
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx("td", {
                          children: jsxRuntimeExports.jsxs("div", {
                            className: "customer-actions",
                            children: [
                              jsxRuntimeExports.jsxs("button", {
                                type: "button",
                                onClick: () => i(`/frontovik/abs-search?clientIndex=${encodeURIComponent(yr.client_index)}`),
                                children: [
                                  jsxRuntimeExports.jsx(ExternalLink, {
                                    size: 15
                                  }),
                                  "\u0424\u0440\u043E\u043D\u0442\u043E\u0432\u0438\u043A"
                                ]
                              }),
                              jsxRuntimeExports.jsxs("button", {
                                type: "button",
                                onClick: () => Ar(yr.client_index),
                                disabled: Je === `detail-${yr.client_index}`,
                                children: [
                                  jsxRuntimeExports.jsx(Eye, {
                                    size: 15
                                  }),
                                  "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435"
                                ]
                              }),
                              jsxRuntimeExports.jsxs("button", {
                                type: "button",
                                onClick: () => br(yr),
                                disabled: Je === `score-${yr.client_index}`,
                                children: [
                                  jsxRuntimeExports.jsx(ShieldCheck, {
                                    size: 15
                                  }),
                                  "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0431\u0430\u043B\u043B"
                                ]
                              }),
                              jsxRuntimeExports.jsxs("button", {
                                type: "button",
                                onClick: () => ar(yr),
                                disabled: Je === `refresh-${yr.client_index}`,
                                children: [
                                  jsxRuntimeExports.jsx(RefreshCw, {
                                    size: 15
                                  }),
                                  "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430"
                                ]
                              }),
                              jsxRuntimeExports.jsxs("button", {
                                type: "button",
                                onClick: () => pn(yr),
                                children: [
                                  jsxRuntimeExports.jsx(FileText, {
                                    size: 15
                                  }),
                                  "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B"
                                ]
                              }),
                              jsxRuntimeExports.jsxs("button", {
                                type: "button",
                                onClick: () => i(`/agent/applications-list?search=${encodeURIComponent(yr.inn || yr.client_index)}`),
                                children: [
                                  jsxRuntimeExports.jsx(ClipboardList, {
                                    size: 15
                                  }),
                                  "\u0417\u0430\u044F\u0432\u043A\u0438"
                                ]
                              })
                            ]
                          })
                        })
                      ]
                    }, yr.client_index);
                  }) : jsxRuntimeExports.jsx("tr", {
                    children: jsxRuntimeExports.jsxs("td", {
                      colSpan: "11",
                      className: "customer-table__empty",
                      children: [
                        jsxRuntimeExports.jsx(Users, {
                          size: 24
                        }),
                        "\u041A\u043B\u0438\u0435\u043D\u0442\u044B \u043F\u043E \u0437\u0430\u0434\u0430\u043D\u043D\u044B\u043C \u0444\u0438\u043B\u044C\u0442\u0440\u0430\u043C \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B."
                      ]
                    })
                  })
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsxs("footer", {
          className: "customer-pagination",
          children: [
            jsxRuntimeExports.jsxs("span", {
              children: [
                "\u041F\u043E\u043A\u0430\u0437\u0430\u043D\u043E ",
                ((_f = te.items) == null ? void 0 : _f.length) || 0,
                " \u0438\u0437 ",
                Number(te.total || 0).toLocaleString("ru-RU")
              ]
            }),
            jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("button", {
                  type: "button",
                  onClick: () => ce((yr) => Math.max(1, yr - 1)),
                  disabled: le <= 1,
                  title: "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",
                  children: jsxRuntimeExports.jsx(ChevronLeft, {
                    size: 18
                  })
                }),
                jsxRuntimeExports.jsxs("strong", {
                  children: [
                    le,
                    " / ",
                    Jr
                  ]
                }),
                jsxRuntimeExports.jsx("button", {
                  type: "button",
                  onClick: () => ce((yr) => Math.min(Jr, yr + 1)),
                  disabled: le >= Jr,
                  title: "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",
                  children: jsxRuntimeExports.jsx(ChevronRight, {
                    size: 18
                  })
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsx(DetailModal, {
          customer: pe,
          onClose: () => xe(null),
          onUpdateScore: br,
          onOpenDocuments: pn
        }),
        jsxRuntimeExports.jsx(DocumentsModal, {
          customer: _e,
          documents: ve,
          loading: Re,
          onClose: () => we(null)
        }),
        ie && jsxRuntimeExports.jsx("div", {
          className: "customer-modal-backdrop",
          role: "presentation",
          onMouseDown: () => be(null),
          children: jsxRuntimeExports.jsxs("form", {
            className: "customer-modal customer-modal--narrow",
            onSubmit: rn,
            onMouseDown: (yr) => yr.stopPropagation(),
            children: [
              jsxRuntimeExports.jsxs("header", {
                className: "customer-modal__header",
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("p", {
                        children: ie.client_index
                      }),
                      jsxRuntimeExports.jsx("h2", {
                        children: "\u0411\u0430\u043B\u043B \u043A\u043E\u043C\u043F\u043B\u0430\u0439\u043D\u0441\u0430"
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("button", {
                    className: "customer-icon-button",
                    type: "button",
                    onClick: () => be(null),
                    title: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
                    children: jsxRuntimeExports.jsx(X$1, {
                      size: 18
                    })
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("label", {
                className: "customer-settings-field",
                children: [
                  "\u041D\u043E\u0432\u044B\u0439 \u0431\u0430\u043B\u043B",
                  jsxRuntimeExports.jsx("input", {
                    type: "number",
                    min: "1",
                    max: "5",
                    step: "1",
                    autoFocus: true,
                    value: Ae,
                    onChange: (yr) => ye(yr.target.value)
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "customer-modal__actions",
                children: [
                  jsxRuntimeExports.jsx("button", {
                    type: "button",
                    onClick: () => be(null),
                    children: "\u041E\u0442\u043C\u0435\u043D\u0430"
                  }),
                  jsxRuntimeExports.jsxs("button", {
                    type: "submit",
                    className: "customer-button customer-button--primary",
                    disabled: Je === `score-${ie.client_index}`,
                    children: [
                      jsxRuntimeExports.jsx(ShieldCheck, {
                        size: 16
                      }),
                      "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
                    ]
                  })
                ]
              })
            ]
          })
        }),
        Ie && Pe && jsxRuntimeExports.jsx("div", {
          className: "customer-modal-backdrop",
          role: "presentation",
          onMouseDown: () => jt(false),
          children: jsxRuntimeExports.jsxs("form", {
            className: "customer-modal customer-modal--narrow",
            onSubmit: Jn,
            onMouseDown: (yr) => yr.stopPropagation(),
            children: [
              jsxRuntimeExports.jsxs("header", {
                className: "customer-modal__header",
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("p", {
                        children: "\u0424\u043E\u043D\u043E\u0432\u0430\u044F \u0437\u0430\u0434\u0430\u0447\u0430"
                      }),
                      jsxRuntimeExports.jsx("h2", {
                        children: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u0438"
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("button", {
                    className: "customer-icon-button",
                    type: "button",
                    onClick: () => jt(false),
                    title: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
                    children: jsxRuntimeExports.jsx(X$1, {
                      size: 18
                    })
                  })
                ]
              }),
              jsxRuntimeExports.jsx("p", {
                children: "\u041D\u043E\u0432\u044B\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u044B: \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043D\u043E\u043C\u0435\u0440 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u043E\u0444\u0438\u0441\u0430 \u0440\u0430\u0437 \u0432 \u043C\u0438\u043D\u0443\u0442\u0443, \u043F\u043E\u043D\u0435\u0434\u0435\u043B\u044C\u043D\u0438\u043A\u2013\u043F\u044F\u0442\u043D\u0438\u0446\u0430 \u0441 08:00 \u0434\u043E 17:00 (\u0414\u0443\u0448\u0430\u043D\u0431\u0435). \u0412\u043D\u0435 \u044D\u0442\u043E\u0433\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043D\u043E\u0432\u044B\u0445 \u043D\u043E\u043C\u0435\u0440\u043E\u0432 \u043D\u0435 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0435\u0442\u0441\u044F. \u041F\u0440\u0438 \u043E\u0448\u0438\u0431\u043A\u0430\u0445 \u0441\u0435\u0440\u0432\u0438\u0441\u043E\u0432 \u043F\u043E\u0432\u0442\u043E\u0440 \u043E\u0442\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u0435\u0442\u0441\u044F."
              }),
              jsxRuntimeExports.jsx("p", {
                children: "\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0445: 18:00\u201307:00 (\u0414\u0443\u0448\u0430\u043D\u0431\u0435), \u0441 \u043F\u044F\u0442\u043D\u0438\u0446\u044B 18:00 \u0434\u043E \u043F\u043E\u043D\u0435\u0434\u0435\u043B\u044C\u043D\u0438\u043A\u0430 07:00 \u2014 \u043D\u0435\u043F\u0440\u0435\u0440\u044B\u0432\u043D\u043E. \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u044F\u044E\u0442\u0441\u044F \u0441\u0430\u043C\u044B\u0435 \u0441\u0442\u0430\u0440\u044B\u0435 \u0437\u0430\u043F\u0438\u0441\u0438. \u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0430 \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435 \u0410\u0411\u0421."
              }),
              jsxRuntimeExports.jsxs("label", {
                className: "customer-settings-field",
                children: [
                  "\u0424\u043E\u043D\u043E\u0432\u044B\u0445 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A\u043E\u0432",
                  jsxRuntimeExports.jsx("input", {
                    type: "number",
                    min: "1",
                    max: "4",
                    value: Pe.refresh_workers ?? 2,
                    onChange: (yr) => Te({
                      ...Pe,
                      refresh_workers: Number(yr.target.value)
                    })
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("label", {
                className: "customer-settings-toggle",
                children: [
                  jsxRuntimeExports.jsx("input", {
                    type: "checkbox",
                    checked: !!Pe.refresh_enabled,
                    onChange: (yr) => Te({
                      ...Pe,
                      refresh_enabled: yr.target.checked
                    })
                  }),
                  "\u041D\u043E\u0447\u043D\u043E\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0445 \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432"
                ]
              }),
              jsxRuntimeExports.jsxs("label", {
                className: "customer-settings-toggle",
                children: [
                  jsxRuntimeExports.jsx("input", {
                    type: "checkbox",
                    checked: !!Pe.enabled,
                    onChange: (yr) => Te({
                      ...Pe,
                      enabled: yr.target.checked
                    })
                  }),
                  "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0430"
                ]
              }),
              Pe.last_error && jsxRuntimeExports.jsxs("p", {
                role: "alert",
                children: [
                  "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u043E\u0448\u0438\u0431\u043A\u0430: ",
                  Pe.last_error
                ]
              }),
              jsxRuntimeExports.jsxs("button", {
                className: "customer-button customer-button--primary",
                type: "submit",
                disabled: ut,
                children: [
                  jsxRuntimeExports.jsx(Settings2, {
                    size: 17
                  }),
                  "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
                ]
              })
            ]
          })
        })
      ]
    });
  };
}

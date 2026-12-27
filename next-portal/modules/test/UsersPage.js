// Recovered from the test release. Shared dependencies are bound once.
export default function bindUsersPage({
  FaEdit,
  FaFolderOpen,
  FaPhoneAlt,
  FaPlus,
  FaSpinner,
  FaTrash,
  FaUserCheck,
  FaUsers,
  HelmetExport,
  Select,
  Spinner,
  UserProfileLink,
  jsxRuntimeExports,
  reactExports
}) {
  return function UsersPage() {
    const [i, u] = reactExports.useState("users"), [d, f] = reactExports.useState([]), [p, m] = reactExports.useState(""), [h, g] = reactExports.useState(true), [v, A] = reactExports.useState([]), [b, E] = reactExports.useState([]), [j, w] = reactExports.useState([]), [S, C] = reactExports.useState([]), [_, R] = reactExports.useState(false), [M, T] = reactExports.useState(1), D = 30, [O, q] = reactExports.useState(null), [Y, te] = reactExports.useState(""), [ne, le] = reactExports.useState(""), [ce, fe] = reactExports.useState(""), [ue, ge] = reactExports.useState(""), [me, se] = reactExports.useState(""), [oe, pe] = reactExports.useState(""), [xe, ie] = reactExports.useState(""), [be, Ae] = reactExports.useState(""), [ye, _e] = reactExports.useState(""), [we, ve] = reactExports.useState(""), [Se, Re] = reactExports.useState(""), [$e, Pe] = reactExports.useState(""), [Te, Ie] = reactExports.useState(null), [jt, ut] = reactExports.useState([]), [it, Je] = reactExports.useState([]), [$t, kt] = reactExports.useState([]), [sr, Cr] = reactExports.useState([]), [Ht, wr] = reactExports.useState(""), [cr, _r] = reactExports.useState(""), [lr, dr] = reactExports.useState(""), [mn, Rr] = reactExports.useState(""), [Nr, Wr] = reactExports.useState(""), [Pr, Ir] = reactExports.useState(""), [zr, or] = reactExports.useState(""), [Ar, ar] = reactExports.useState(""), [br, rn] = reactExports.useState(""), [pn, Yn] = reactExports.useState(""), [Jn, vn] = reactExports.useState(null), [na, ea] = reactExports.useState(""), [Jr, xn] = reactExports.useState(false), [ya, Br] = reactExports.useState(""), [Tn, yr] = reactExports.useState(""), Bt = localStorage.getItem("access_token"), gr = p.trim().toLowerCase(), Hr = d.filter((er) => gr ? [
      er.full_name,
      er.first_name,
      er.last_name,
      er.username,
      er.email,
      er.phone,
      er.compliance_code,
      er.abs_name,
      er.position,
      er.internal_phone,
      ...Array.isArray(er.roles) ? er.roles.map((Gr) => Gr == null ? void 0 : Gr.Name) : []
    ].some((Gr) => String(Gr || "").toLowerCase().includes(gr)) : true), Mr = Math.max(1, Math.ceil(Hr.length / D)), Zr = Hr.slice((M - 1) * D, M * D), rr = async () => {
      var _a, _b;
      const er = {
        Authorization: `Bearer ${Bt}`
      }, Er = await fetch("http://10.65.10.19:7575/users?all=true", {
        headers: er
      });
      if (!Er.ok) throw new Error(`\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439: ${Er.status}`);
      const Gr = await Er.json(), dn = Array.isArray(Gr.users) ? Gr.users : [];
      if (typeof Gr.total == "number" && dn.length >= Gr.total) return dn;
      const kn = [
        ...dn
      ];
      let In = Number(((_a = kn.at(-1)) == null ? void 0 : _a.id) || 0);
      for (; kn.length && In > 0; ) {
        const Ma = await fetch(`http://10.65.10.19:7575/users?after=${In}`, {
          headers: er
        });
        if (!Ma.ok) throw new Error(`\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439: ${Ma.status}`);
        const es = await Ma.json(), Ba = Array.isArray(es.users) ? es.users : [];
        if (!Ba.length) break;
        const Oa = Number(((_b = Ba.at(-1)) == null ? void 0 : _b.id) || 0), Za = new Set(kn.map((_s) => _s.id)), js = Ba.filter((_s) => !Za.has(_s.id));
        if (kn.push(...js), typeof Gr.total == "number" && kn.length >= Gr.total || !Oa || Oa <= In) break;
        In = Oa;
      }
      return kn;
    }, Ze = async () => {
      g(true);
      try {
        f(await rr());
        const er = await fetch("http://10.65.10.19:7575/roles", {
          headers: {
            Authorization: `Bearer ${Bt}`
          }
        });
        if (er.ok) {
          const dn = await er.json();
          A(dn.filter((kn) => kn.ID !== 1));
        }
        const Er = await fetch("http://10.65.10.19:7575/office", {
          headers: {
            Authorization: `Bearer ${Bt}`
          }
        });
        if (Er.ok) {
          const dn = await Er.json();
          Array.isArray(dn) && E(dn.map((kn) => kn.title));
        }
        await Ft();
        const Gr = await fetch("http://10.65.10.19:7575/customers/departments", {
          headers: {
            Authorization: `Bearer ${Bt}`
          }
        });
        if (Gr.ok) {
          const dn = await Gr.json();
          C(Array.isArray(dn) ? dn : []);
        }
      } catch (er) {
        console.error(er), Br("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0430\u043D\u043D\u044B\u0445");
      } finally {
        g(false);
      }
    }, Ft = async () => {
      R(true);
      try {
        const er = await fetch("http://10.65.10.19:7575/application-offices", {
          headers: {
            Authorization: `Bearer ${Bt}`
          }
        });
        if (er.ok) {
          const Er = await er.json();
          w(Array.isArray(Er) ? Er : []);
        }
      } catch (er) {
        console.error(er);
      } finally {
        R(false);
      }
    };
    reactExports.useEffect(() => {
      Ze();
    }, [
      Bt
    ]), reactExports.useEffect(() => {
      T(1);
    }, [
      p
    ]), reactExports.useEffect(() => {
      M > Mr && T(Mr);
    }, [
      M,
      Mr
    ]);
    const tr = async (er) => {
      Br(""), yr(""), q(er), te(er.full_name || ""), le(er.first_name || ""), fe(er.last_name || ""), ge(er.username || ""), se(er.email || ""), pe(er.phone || ""), ie(er.compliance_code || ""), Ae(er.abs_name || ""), _e(er.birth_date || ""), ve(er.marital_status || ""), Re(er.internal_phone || ""), Pe(er.photo_url || ""), Ie(null);
      try {
        const Er = await fetch(`http://10.65.10.19:7575/roles/user/${er.id}`, {
          headers: {
            Authorization: `Bearer ${Bt}`
          }
        });
        if (Er.ok) {
          const Gr = await Er.json();
          ut(Gr.map((dn) => dn.ID));
        }
      } catch (Er) {
        console.error(Er);
      }
      try {
        const Er = await fetch(`http://10.65.10.19:7575/customers/access/${er.id}`, {
          headers: {
            Authorization: `Bearer ${Bt}`
          }
        });
        if (Er.ok) {
          const Gr = await Er.json();
          kt(Gr.department_codes || []), Cr(Gr.approver_departments || []), wr(Gr.creator_username || "");
        } else kt([]), Cr([]), wr("");
      } catch (Er) {
        console.error(Er), kt([]), Cr([]), wr("");
      }
      try {
        const Er = await fetch(`http://10.65.10.19:7575/application-offices/user/${er.id}`, {
          headers: {
            Authorization: `Bearer ${Bt}`
          }
        });
        if (Er.ok) {
          const Gr = await Er.json();
          Je(Gr.map((dn) => dn.ID));
        }
      } catch (Er) {
        console.error(Er);
      }
      _r(er.position || ""), dr(""), Rr(""), Wr(""), Ir(""), or(""), ar(""), rn("");
    }, mr = (er, Er) => {
      if (er.target.checked) {
        if (Er === 6 && jt.includes(8) || Er === 8 && jt.includes(6)) {
          Br("\u041D\u0435\u043B\u044C\u0437\u044F \u043E\u0434\u043D\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u043D\u0430\u0437\u043D\u0430\u0447\u0438\u0442\u044C \u0440\u043E\u043B\u0438: \u041A\u0430\u0440\u0442\u043E\u0447\u043D\u0438\u043A \u0438 \u041A\u0440\u0435\u0434\u0438\u0442\u043D\u0438\u043A");
          return;
        }
        ut([
          ...jt,
          Er
        ]);
      } else ut(jt.filter((Gr) => Gr !== Er)), Er === 49 && Cr([]);
      Br("");
    }, jr = (er, Er) => {
      er.target.checked ? Je([
        ...it,
        Er
      ]) : Je(it.filter((Gr) => Gr !== Er));
    }, bn = (er, Er) => {
      er.target.checked ? kt((Gr) => [
        ...Gr,
        Er
      ]) : (kt((Gr) => Gr.filter((dn) => dn !== Er)), Cr((Gr) => Gr.filter((dn) => dn !== Er)));
    }, nn = (er, Er) => {
      er.target.checked ? (ut((Gr) => Gr.includes(49) ? Gr : [
        ...Gr,
        49
      ]), kt((Gr) => Gr.includes(Er) ? Gr : [
        ...Gr,
        Er
      ]), Cr((Gr) => Gr.includes(Er) ? Gr : [
        ...Gr,
        Er
      ])) : Cr((Gr) => Gr.filter((dn) => dn !== Er));
    }, Cn = async (er) => {
      if (er.preventDefault(), !!O) {
        Br(""), yr(""), xn(true);
        try {
          const Er = await fetch(`http://10.65.10.19:7575/users/${O.id}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${Bt}`
            },
            body: JSON.stringify({
              full_name: Y,
              first_name: ne,
              last_name: ce,
              username: ue,
              email: me,
              phone: oe,
              compliance_code: xe,
              abs_name: be,
              birth_date: ye,
              marital_status: we,
              position: cr,
              internal_phone: Se
            })
          });
          if (!Er.ok) {
            const kn = await Er.json();
            throw new Error(kn.error || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C");
          }
          if (Te) {
            const kn = new FormData();
            kn.append("photo", Te);
            const In = await fetch(`http://10.65.10.19:7575/users/${O.id}/photo`, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${Bt}`
              },
              body: kn
            });
            if (!In.ok) {
              const Ma = await In.json();
              throw new Error(Ma.error || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0444\u043E\u0442\u043E \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0430");
            }
          }
          const Gr = await fetch(`http://10.65.10.19:7575/roles/user/${O.id}`, {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${Bt}`
            },
            body: JSON.stringify({
              role_ids: jt,
              application_office_ids: it,
              salary: Number(lr),
              position: cr,
              plan: Number(mn),
              salary_project: Number(Nr),
              place_work: Pr,
              office_title: zr,
              office_code: Ar,
              office_desc: br
            })
          });
          if (!Gr.ok) {
            const kn = await Gr.json();
            throw new Error(kn.error || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0440\u043E\u043B\u0438 \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0430");
          }
          const dn = await fetch(`http://10.65.10.19:7575/customers/access/${O.id}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${Bt}`
            },
            body: JSON.stringify({
              department_codes: $t,
              approver_departments: jt.includes(49) ? sr.filter((kn) => $t.includes(kn)) : [],
              creator_username: Ht.trim()
            })
          });
          if (!dn.ok) {
            const kn = await dn.json();
            throw new Error(kn.error || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u043A\u043B\u0438\u0435\u043D\u0442\u0430\u043C");
          }
          yr("\u0414\u0430\u043D\u043D\u044B\u0435 \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u044B"), q(null), Ze();
        } catch (Er) {
          Br(Er.message || "\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0438");
        } finally {
          xn(false);
        }
      }
    }, Ln = async (er) => {
      if (er.preventDefault(), !!pn.trim()) {
        Br(""), xn(true);
        try {
          const Er = await fetch("http://10.65.10.19:7575/application-offices", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${Bt}`
            },
            body: JSON.stringify({
              title: pn.trim()
            })
          });
          if (!Er.ok) {
            const Gr = await Er.json();
            throw new Error(Gr.error || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u043E\u0444\u0438\u0441");
          }
          Yn(""), Ft();
        } catch (Er) {
          Br(Er.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0438 \u043E\u0444\u0438\u0441\u0430");
        } finally {
          xn(false);
        }
      }
    }, ir = async (er) => {
      if (er.preventDefault(), !(!Jn || !na.trim())) {
        Br(""), xn(true);
        try {
          const Er = await fetch(`http://10.65.10.19:7575/application-offices/${Jn.ID}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${Bt}`
            },
            body: JSON.stringify({
              title: na.trim()
            })
          });
          if (!Er.ok) {
            const Gr = await Er.json();
            throw new Error(Gr.error || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u043E\u0444\u0438\u0441");
          }
          vn(null), ea(""), Ft();
        } catch (Er) {
          Br(Er.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0438 \u043E\u0444\u0438\u0441\u0430");
        } finally {
          xn(false);
        }
      }
    }, vr = async (er) => {
      if (window.confirm("\u0412\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u044D\u0442\u043E\u0442 \u043E\u0444\u0438\u0441 \u0437\u0430\u044F\u0432\u043E\u043A?")) {
        Br(""), xn(true);
        try {
          const Er = await fetch(`http://10.65.10.19:7575/application-offices/${er}`, {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${Bt}`
            }
          });
          if (!Er.ok) {
            const Gr = await Er.json();
            throw new Error(Gr.error || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u043E\u0444\u0438\u0441");
          }
          Ft();
        } catch (Er) {
          Br(Er.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438 \u043E\u0444\u0438\u0441\u0430");
        } finally {
          xn(false);
        }
      }
    };
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F\u043C\u0438"
          })
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "admin-requests-container",
          children: [
            jsxRuntimeExports.jsx("div", {
              className: "admin-header",
              children: jsxRuntimeExports.jsxs("h1", {
                children: [
                  jsxRuntimeExports.jsx(FaUsers, {}),
                  jsxRuntimeExports.jsx("span", {
                    children: "\u041F\u0430\u043D\u0435\u043B\u044C \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430"
                  })
                ]
              })
            }),
            jsxRuntimeExports.jsxs("div", {
              className: "tabs-wrapper",
              children: [
                jsxRuntimeExports.jsx("button", {
                  className: `tab-btn ${i === "users" ? "active" : ""}`,
                  onClick: () => {
                    u("users"), Br("");
                  },
                  children: "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0438 \u0431\u0430\u043D\u043A\u0430"
                }),
                jsxRuntimeExports.jsx("button", {
                  className: `tab-btn ${i === "offices" ? "active" : ""}`,
                  onClick: () => {
                    u("offices"), Br("");
                  },
                  children: "\u041E\u0444\u0438\u0441\u044B \u043F\u0440\u0438\u0435\u043C\u0430 \u0437\u0430\u044F\u0432\u043E\u043A"
                }),
                jsxRuntimeExports.jsx("button", {
                  className: `tab-btn ${i === "monitoring" ? "active" : ""}`,
                  onClick: () => {
                    u("monitoring"), Br("");
                  },
                  children: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0438\u043D\u0433\u0430"
                })
              ]
            }),
            i === "monitoring" && jsxRuntimeExports.jsxs("section", {
              className: "admin-tab-content",
              children: [
                jsxRuntimeExports.jsx("p", {
                  children: "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0434\u043E\u0441\u0442\u0443\u043F\u043E\u043C \u043A \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0438\u043D\u0433\u0443 API. \u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u043F\u043E\u0434 \u0443\u0447\u0451\u0442\u043D\u043E\u0439 \u0437\u0430\u043F\u0438\u0441\u044C\u044E \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0438\u043D\u0433\u0430."
                }),
                jsxRuntimeExports.jsx("iframe", {
                  title: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0438\u043D\u0433\u0430 API",
                  src: `http://${window.location.hostname}:8989/?tab=users&embed=1`,
                  style: {
                    width: "100%",
                    height: "75vh",
                    minHeight: 620,
                    border: "1px solid #e5e7eb",
                    borderRadius: 12
                  }
                })
              ]
            }),
            ya && jsxRuntimeExports.jsx("div", {
              className: "admin-alert admin-alert-danger",
              children: ya
            }),
            Tn && jsxRuntimeExports.jsx("div", {
              className: "admin-alert admin-alert-success",
              children: Tn
            }),
            i === "users" && jsxRuntimeExports.jsx("div", {
              className: "admin-tab-content",
              children: h ? jsxRuntimeExports.jsx("div", {
                className: "admin-loading-spinner",
                children: jsxRuntimeExports.jsx(Spinner, {
                  size: "large",
                  label: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0441\u043F\u0438\u0441\u043A\u0430 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439..."
                })
              }) : d.length === 0 ? jsxRuntimeExports.jsxs("div", {
                className: "empty-state",
                children: [
                  jsxRuntimeExports.jsx(FaFolderOpen, {}),
                  jsxRuntimeExports.jsx("h3", {
                    children: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B"
                  })
                ]
              }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    className: "users-toolbar",
                    children: [
                      jsxRuntimeExports.jsx("input", {
                        type: "search",
                        className: "users-search-input",
                        value: p,
                        onChange: (er) => m(er.target.value),
                        placeholder: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0424\u0418\u041E, username, email, \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0443, \u0440\u043E\u043B\u0438"
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "users-toolbar-summary",
                        children: [
                          "\u041F\u043E\u043A\u0430\u0437\u0430\u043D\u043E: ",
                          Hr.length,
                          " \u0438\u0437 ",
                          d.length
                        ]
                      })
                    ]
                  }),
                  Hr.length === 0 ? jsxRuntimeExports.jsxs("div", {
                    className: "empty-state",
                    children: [
                      jsxRuntimeExports.jsx(FaFolderOpen, {}),
                      jsxRuntimeExports.jsx("h3", {
                        children: "\u041F\u043E \u0432\u0430\u0448\u0435\u043C\u0443 \u0437\u0430\u043F\u0440\u043E\u0441\u0443 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E"
                      })
                    ]
                  }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                    children: [
                      jsxRuntimeExports.jsx("div", {
                        className: "requests-grid users-management-grid",
                        children: Zr.map((er) => {
                          var _a;
                          return jsxRuntimeExports.jsxs("div", {
                            className: "request-list-card",
                            children: [
                              jsxRuntimeExports.jsxs("div", {
                                className: "req-info-block",
                                children: [
                                  jsxRuntimeExports.jsxs("div", {
                                    className: "req-user-row",
                                    children: [
                                      jsxRuntimeExports.jsx(UserProfileLink, {
                                        userId: er.id,
                                        displayName: er.full_name || `${er.last_name || ""} ${er.first_name || ""}`.trim() || "\u0411\u0435\u0437 \u0424\u0418\u041E",
                                        className: "req-name"
                                      }),
                                      jsxRuntimeExports.jsxs("span", {
                                        className: "req-username",
                                        children: [
                                          "@",
                                          er.username
                                        ]
                                      })
                                    ]
                                  }),
                                  jsxRuntimeExports.jsxs("div", {
                                    className: "req-details-row",
                                    children: [
                                      jsxRuntimeExports.jsxs("span", {
                                        children: [
                                          jsxRuntimeExports.jsx(FaPhoneAlt, {}),
                                          " ",
                                          er.phone || "\u0411\u0435\u0437 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430"
                                        ]
                                      }),
                                      er.email && jsxRuntimeExports.jsxs("span", {
                                        children: [
                                          "Email: ",
                                          er.email
                                        ]
                                      }),
                                      er.compliance_code && jsxRuntimeExports.jsxs("span", {
                                        children: [
                                          "\u041A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441 \u043A\u043E\u0434: ",
                                          er.compliance_code
                                        ]
                                      }),
                                      er.internal_phone && jsxRuntimeExports.jsxs("span", {
                                        children: [
                                          "\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439: ",
                                          er.internal_phone
                                        ]
                                      }),
                                      jsxRuntimeExports.jsx("span", {
                                        children: er.work_status || "\u041E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u043D\u0430 \u0440\u0430\u0431\u043E\u0442\u0435"
                                      })
                                    ]
                                  }),
                                  jsxRuntimeExports.jsx("div", {
                                    className: "req-roles-badge-list",
                                    children: (_a = er.roles) == null ? void 0 : _a.map((Er) => jsxRuntimeExports.jsx("span", {
                                      className: "role-badge",
                                      children: Er.Name
                                    }, Er.ID))
                                  })
                                ]
                              }),
                              jsxRuntimeExports.jsx("div", {
                                className: "action-btn-group",
                                children: jsxRuntimeExports.jsxs("button", {
                                  className: "btn-action btn-edit",
                                  onClick: () => tr(er),
                                  children: [
                                    jsxRuntimeExports.jsx(FaEdit, {}),
                                    jsxRuntimeExports.jsx("span", {
                                      children: "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C"
                                    })
                                  ]
                                })
                              })
                            ]
                          }, er.id);
                        })
                      }),
                      Mr > 1 && jsxRuntimeExports.jsxs("div", {
                        className: "admin-pagination",
                        children: [
                          jsxRuntimeExports.jsx("button", {
                            onClick: () => T(1),
                            disabled: M === 1,
                            className: "pagination-btn",
                            children: "\u2190 \u041F\u0435\u0440\u0432\u0430\u044F"
                          }),
                          jsxRuntimeExports.jsx("button", {
                            onClick: () => T(Math.max(1, M - 1)),
                            disabled: M === 1,
                            className: "pagination-btn",
                            children: "\u2190 \u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F"
                          }),
                          jsxRuntimeExports.jsx("div", {
                            className: "pagination-pages",
                            children: Array.from({
                              length: Mr
                            }, (er, Er) => Er + 1).map((er) => jsxRuntimeExports.jsx("button", {
                              onClick: () => T(er),
                              className: `page-num-btn ${M === er ? "active" : ""}`,
                              children: er
                            }, er))
                          }),
                          jsxRuntimeExports.jsx("button", {
                            onClick: () => T(Math.min(Mr, M + 1)),
                            disabled: M === Mr,
                            className: "pagination-btn",
                            children: "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u2192"
                          }),
                          jsxRuntimeExports.jsx("button", {
                            onClick: () => T(Mr),
                            disabled: M === Mr,
                            className: "pagination-btn",
                            children: "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u2192"
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            className: "pagination-info",
                            children: [
                              "\u0421\u0442\u0440. ",
                              M,
                              " \u0438\u0437 ",
                              Mr,
                              " \u2022 \u0412\u0441\u0435\u0433\u043E: ",
                              Hr.length
                            ]
                          })
                        ]
                      })
                    ]
                  })
                ]
              })
            }),
            i === "offices" && jsxRuntimeExports.jsxs("div", {
              className: "admin-tab-content",
              style: {
                gap: 30
              },
              children: [
                jsxRuntimeExports.jsxs("form", {
                  onSubmit: Ln,
                  className: "admin-card-form",
                  children: [
                    jsxRuntimeExports.jsx("div", {
                      className: "form-group",
                      children: jsxRuntimeExports.jsx("input", {
                        type: "text",
                        value: pn,
                        onChange: (er) => Yn(er.target.value),
                        placeholder: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043D\u043E\u0432\u043E\u0433\u043E \u043E\u0444\u0438\u0441\u0430 \u043F\u0440\u0438\u0435\u043C\u0430 \u0437\u0430\u044F\u0432\u043E\u043A",
                        required: true
                      })
                    }),
                    jsxRuntimeExports.jsxs("button", {
                      type: "submit",
                      className: "btn-action btn-approve",
                      disabled: Jr,
                      children: [
                        jsxRuntimeExports.jsx(FaPlus, {}),
                        jsxRuntimeExports.jsx("span", {
                          children: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043E\u0444\u0438\u0441"
                        })
                      ]
                    })
                  ]
                }),
                _ ? jsxRuntimeExports.jsx("div", {
                  className: "admin-loading-spinner",
                  style: {
                    padding: 40
                  },
                  children: jsxRuntimeExports.jsx(Spinner, {
                    size: "medium",
                    label: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0441\u043F\u0438\u0441\u043A\u0430 \u043E\u0444\u0438\u0441\u043E\u0432..."
                  })
                }) : j.length === 0 ? jsxRuntimeExports.jsxs("div", {
                  className: "empty-state",
                  children: [
                    jsxRuntimeExports.jsx(FaFolderOpen, {}),
                    jsxRuntimeExports.jsx("h3", {
                      children: "\u041E\u0444\u0438\u0441\u044B \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u044E\u0442"
                    })
                  ]
                }) : jsxRuntimeExports.jsx("div", {
                  className: "requests-grid",
                  children: j.map((er) => jsxRuntimeExports.jsxs("div", {
                    className: "request-list-card office-card",
                    children: [
                      jsxRuntimeExports.jsx("div", {
                        className: "office-card-content",
                        children: Jn && Jn.ID === er.ID ? jsxRuntimeExports.jsxs("form", {
                          onSubmit: ir,
                          className: "office-edit-inline-form",
                          children: [
                            jsxRuntimeExports.jsx("input", {
                              type: "text",
                              value: na,
                              onChange: (Er) => ea(Er.target.value),
                              required: true,
                              className: "admin-edit-inline-input"
                            }),
                            jsxRuntimeExports.jsx("button", {
                              type: "submit",
                              className: "btn-action btn-approve",
                              children: "\u041E\u041A"
                            }),
                            jsxRuntimeExports.jsx("button", {
                              type: "button",
                              className: "btn-action btn-reject",
                              onClick: () => vn(null),
                              children: "\u041E\u0442\u043C\u0435\u043D\u0430"
                            })
                          ]
                        }) : jsxRuntimeExports.jsx("span", {
                          className: "office-title",
                          children: er.title
                        })
                      }),
                      !Jn && jsxRuntimeExports.jsxs("div", {
                        className: "action-btn-group",
                        children: [
                          jsxRuntimeExports.jsx("button", {
                            className: "btn-action btn-edit btn-small",
                            onClick: () => {
                              vn(er), ea(er.title);
                            },
                            children: jsxRuntimeExports.jsx(FaEdit, {})
                          }),
                          jsxRuntimeExports.jsx("button", {
                            className: "btn-action btn-reject btn-small",
                            onClick: () => vr(er.ID),
                            children: jsxRuntimeExports.jsx(FaTrash, {})
                          })
                        ]
                      })
                    ]
                  }, er.ID))
                })
              ]
            }),
            O && jsxRuntimeExports.jsx("div", {
              className: "edit-overlay",
              children: jsxRuntimeExports.jsxs("form", {
                className: "edit-modal",
                onSubmit: Cn,
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    className: "modal-header",
                    children: [
                      jsxRuntimeExports.jsxs("h2", {
                        children: [
                          "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0430: ",
                          O.username
                        ]
                      }),
                      jsxRuntimeExports.jsx("button", {
                        type: "button",
                        className: "close-btn",
                        onClick: () => q(null),
                        children: "\xD7"
                      })
                    ]
                  }),
                  ya && jsxRuntimeExports.jsx("div", {
                    className: "admin-alert admin-alert-danger",
                    children: ya
                  }),
                  jsxRuntimeExports.jsx("div", {
                    className: "modal-section-title",
                    children: "1. \u0423\u0447\u0435\u0442\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0430"
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "form-grid",
                    children: [
                      jsxRuntimeExports.jsxs("div", {
                        className: "form-group",
                        children: [
                          jsxRuntimeExports.jsx("label", {
                            children: "\u0424\u0430\u043C\u0438\u043B\u0438\u044F"
                          }),
                          jsxRuntimeExports.jsx("input", {
                            type: "text",
                            value: ce,
                            onChange: (er) => fe(er.target.value),
                            required: true
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "form-group",
                        children: [
                          jsxRuntimeExports.jsx("label", {
                            children: "\u0418\u043C\u044F"
                          }),
                          jsxRuntimeExports.jsx("input", {
                            type: "text",
                            value: ne,
                            onChange: (er) => le(er.target.value),
                            required: true
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "form-group span-2",
                        children: [
                          jsxRuntimeExports.jsx("label", {
                            children: "\u0424\u0418\u041E (\u043F\u043E\u043B\u043D\u043E\u0435 \u0438\u043C\u044F)"
                          }),
                          jsxRuntimeExports.jsx("input", {
                            type: "text",
                            value: Y,
                            onChange: (er) => te(er.target.value),
                            placeholder: "\u0410\u0432\u0442\u043E\u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435 \u0438\u0437 \u0424\u0430\u043C\u0438\u043B\u0438\u0438 \u0438 \u0418\u043C\u0435\u043D\u0438"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "form-group",
                        children: [
                          jsxRuntimeExports.jsx("label", {
                            children: "\u0418\u043C\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F (username)"
                          }),
                          jsxRuntimeExports.jsx("input", {
                            type: "text",
                            value: ue,
                            onChange: (er) => ge(er.target.value),
                            required: true
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "form-group",
                        children: [
                          jsxRuntimeExports.jsx("label", {
                            children: "Email"
                          }),
                          jsxRuntimeExports.jsx("input", {
                            type: "email",
                            value: me,
                            onChange: (er) => se(er.target.value),
                            required: true
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "form-group",
                        children: [
                          jsxRuntimeExports.jsx("label", {
                            children: "\u041D\u043E\u043C\u0435\u0440 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430"
                          }),
                          jsxRuntimeExports.jsx("input", {
                            type: "text",
                            value: oe,
                            onChange: (er) => pe(er.target.value),
                            required: true
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "form-group",
                        children: [
                          jsxRuntimeExports.jsx("label", {
                            children: "\u041A\u043E\u0434 \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430"
                          }),
                          jsxRuntimeExports.jsx("input", {
                            type: "text",
                            value: xe,
                            onChange: (er) => ie(er.target.value)
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "form-group",
                        children: [
                          jsxRuntimeExports.jsx("label", {
                            children: "\u0418\u043C\u044F \u0432 \u0410\u0411\u0421"
                          }),
                          jsxRuntimeExports.jsx("input", {
                            type: "text",
                            value: be,
                            onChange: (er) => Ae(er.target.value),
                            placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, SSHAKHROM"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "form-group",
                        children: [
                          jsxRuntimeExports.jsx("label", {
                            children: "\u0414\u0430\u0442\u0430 \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F"
                          }),
                          jsxRuntimeExports.jsx("input", {
                            type: "date",
                            value: ye,
                            onChange: (er) => _e(er.target.value)
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "form-group",
                        children: [
                          jsxRuntimeExports.jsx("label", {
                            children: "\u0421\u0435\u043C\u0435\u0439\u043D\u043E\u0435 \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435"
                          }),
                          jsxRuntimeExports.jsx("input", {
                            type: "text",
                            value: we,
                            onChange: (er) => ve(er.target.value)
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "form-group",
                        children: [
                          jsxRuntimeExports.jsx("label", {
                            children: "\u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C"
                          }),
                          jsxRuntimeExports.jsx("input", {
                            type: "text",
                            value: cr,
                            onChange: (er) => _r(er.target.value)
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "form-group",
                        children: [
                          jsxRuntimeExports.jsx("label", {
                            children: "\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u043D\u043E\u043C\u0435\u0440 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430"
                          }),
                          jsxRuntimeExports.jsx("input", {
                            type: "text",
                            value: Se,
                            onChange: (er) => Re(er.target.value),
                            placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, 1234"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "form-group span-2",
                        children: [
                          jsxRuntimeExports.jsx("label", {
                            children: "\u0424\u043E\u0442\u043E \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0430"
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            style: {
                              display: "flex",
                              alignItems: "center",
                              gap: 12
                            },
                            children: [
                              $e && jsxRuntimeExports.jsx("img", {
                                src: `http://10.65.10.19:7575${$e}`,
                                alt: "\u0424\u043E\u0442\u043E",
                                style: {
                                  width: 56,
                                  height: 56,
                                  borderRadius: "50%",
                                  objectFit: "cover"
                                }
                              }),
                              jsxRuntimeExports.jsx("input", {
                                type: "file",
                                accept: "image/jpeg,image/png,image/webp",
                                onChange: (er) => {
                                  var _a;
                                  return Ie(((_a = er.target.files) == null ? void 0 : _a[0]) || null);
                                }
                              })
                            ]
                          })
                        ]
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("div", {
                    className: "modal-section-title",
                    children: "2. \u0420\u043E\u043B\u0438 \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0430"
                  }),
                  jsxRuntimeExports.jsx("div", {
                    className: "roles-checklist",
                    children: v.map((er) => jsxRuntimeExports.jsxs("div", {
                      className: "checkbox-item",
                      children: [
                        jsxRuntimeExports.jsx("input", {
                          type: "checkbox",
                          id: `edit-role-${er.ID}`,
                          checked: jt.includes(er.ID),
                          onChange: (Er) => mr(Er, er.ID)
                        }),
                        jsxRuntimeExports.jsx("label", {
                          htmlFor: `edit-role-${er.ID}`,
                          children: er.Name
                        })
                      ]
                    }, er.ID))
                  }),
                  jsxRuntimeExports.jsx("div", {
                    className: "modal-section-title",
                    children: "3. \u041E\u0444\u0438\u0441\u044B \u043F\u0440\u0438\u0435\u043C\u0430 \u0437\u0430\u044F\u0432\u043E\u043A (\u0434\u043B\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043D\u043E\u0433\u043E/\u043A\u0440\u0435\u0434\u0438\u0442\u043D\u043E\u0433\u043E \u0444\u0440\u043E\u043D\u0442\u0430)"
                  }),
                  jsxRuntimeExports.jsx("div", {
                    className: "roles-checklist",
                    children: j.map((er) => jsxRuntimeExports.jsxs("div", {
                      className: "checkbox-item",
                      children: [
                        jsxRuntimeExports.jsx("input", {
                          type: "checkbox",
                          id: `edit-appoffice-${er.ID}`,
                          checked: it.includes(er.ID),
                          onChange: (Er) => jr(Er, er.ID)
                        }),
                        jsxRuntimeExports.jsx("label", {
                          htmlFor: `edit-appoffice-${er.ID}`,
                          children: er.title
                        })
                      ]
                    }, er.ID))
                  }),
                  jsxRuntimeExports.jsx("div", {
                    className: "modal-section-title",
                    children: "4. \u0414\u043E\u0441\u0442\u0443\u043F \u043A \u043F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u044F\u043C \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432"
                  }),
                  jsxRuntimeExports.jsx("div", {
                    className: "roles-checklist customer-department-checklist",
                    children: S.map((er) => jsxRuntimeExports.jsxs("div", {
                      className: "checkbox-item",
                      children: [
                        jsxRuntimeExports.jsx("input", {
                          type: "checkbox",
                          id: `edit-customer-department-${er.department_code}`,
                          checked: $t.includes(er.department_code),
                          onChange: (Er) => bn(Er, er.department_code)
                        }),
                        jsxRuntimeExports.jsxs("label", {
                          htmlFor: `edit-customer-department-${er.department_code}`,
                          children: [
                            er.department_code,
                            " - ",
                            er.department_name
                          ]
                        })
                      ]
                    }, er.department_code))
                  }),
                  jsxRuntimeExports.jsx("div", {
                    className: "modal-section-title",
                    children: "5. \u0421\u0430\u043D\u043A\u0446\u0438\u0438"
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "checkbox-item",
                    children: [
                      jsxRuntimeExports.jsx("input", {
                        type: "checkbox",
                        id: "sanction-approver",
                        checked: jt.includes(49),
                        onChange: (er) => mr(er, 49)
                      }),
                      jsxRuntimeExports.jsx("label", {
                        htmlFor: "sanction-approver",
                        children: "\u041C\u043E\u0436\u0435\u0442 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0430\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0438 \u043D\u0430 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0438 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0445"
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("p", {
                    children: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043E\u0434\u044B \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432, \u0437\u0430\u044F\u0432\u043A\u0438 \u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A \u043C\u043E\u0436\u0435\u0442 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u044B\u0432\u0430\u0442\u044C. \u0412\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \u043A\u043E\u0434 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u0434\u043E\u0431\u0430\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0432 \u0434\u043E\u0441\u0442\u0443\u043F \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0430. \u0421\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0435 \u0437\u0430\u044F\u0432\u043A\u0438 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0430\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F."
                  }),
                  jsxRuntimeExports.jsx("div", {
                    className: "roles-checklist customer-department-checklist",
                    children: S.map((er) => {
                      const Er = er.department_code;
                      return jsxRuntimeExports.jsxs("label", {
                        className: "checkbox-item",
                        children: [
                          jsxRuntimeExports.jsx("input", {
                            type: "checkbox",
                            checked: sr.includes(Er),
                            onChange: (Gr) => nn(Gr, Er)
                          }),
                          Er,
                          " - ",
                          er.department_name
                        ]
                      }, Er);
                    })
                  }),
                  jsxRuntimeExports.jsx("div", {
                    className: "modal-section-title",
                    children: "6. \u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \xAB\u041A\u043B\u0438\u0435\u043D\u0442\u044B\xBB"
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "form-group",
                    children: [
                      jsxRuntimeExports.jsx("label", {
                        htmlFor: "creator-restriction",
                        children: "\u041E\u0444\u043E\u0440\u043C\u0438\u043B \u2014 \u043B\u043E\u0433\u0438\u043D \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0430 \u0432 \u0410\u0411\u0421"
                      }),
                      jsxRuntimeExports.jsx("input", {
                        id: "creator-restriction",
                        maxLength: 255,
                        value: Ht,
                        onChange: (er) => wr(er.target.value),
                        placeholder: "\u041F\u0443\u0441\u0442\u043E \u2014 \u0432\u0441\u0435 \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0438 \u0432 \u0440\u0430\u0437\u0440\u0435\u0448\u0451\u043D\u043D\u044B\u0445 \u043F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u044F\u0445"
                      }),
                      jsxRuntimeExports.jsx("small", {
                        children: "\u041F\u0440\u0438 \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0438 \u0432\u0438\u0434\u043D\u044B \u0442\u043E\u043B\u044C\u043A\u043E \u043A\u043B\u0438\u0435\u043D\u0442\u044B \u044D\u0442\u043E\u0433\u043E \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0430. \u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C \u043D\u0435 \u0441\u043C\u043E\u0436\u0435\u0442 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0451\u043D\u043D\u044B\u0439 \u0444\u0438\u043B\u044C\u0442\u0440."
                      })
                    ]
                  }),
                  jt.some((er) => [
                    6,
                    8
                  ].includes(er)) && jsxRuntimeExports.jsxs("div", {
                    className: "conditional-details-block",
                    children: [
                      jsxRuntimeExports.jsx("div", {
                        className: "block-title",
                        children: jsxRuntimeExports.jsx("span", {
                          children: "\u{1F4BC} \u0420\u0430\u0431\u043E\u0447\u0438\u0435 \u0441\u0432\u0435\u0434\u0435\u043D\u0438\u044F \u0434\u043B\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043D\u043E\u0433\u043E/\u043A\u0440\u0435\u0434\u0438\u0442\u043D\u043E\u0433\u043E \u043E\u0442\u0434\u0435\u043B\u0430"
                        })
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "form-grid",
                        children: [
                          jsxRuntimeExports.jsxs("div", {
                            className: "form-group",
                            children: [
                              jsxRuntimeExports.jsx("label", {
                                children: "\u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C *"
                              }),
                              jsxRuntimeExports.jsx("input", {
                                type: "text",
                                value: cr,
                                onChange: (er) => _r(er.target.value),
                                required: true
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            className: "form-group",
                            children: [
                              jsxRuntimeExports.jsx("label", {
                                children: "\u0421\u0443\u043C\u043C\u0430 \u043E\u043A\u043B\u0430\u0434\u0430 *"
                              }),
                              jsxRuntimeExports.jsx("input", {
                                type: "number",
                                value: lr,
                                onChange: (er) => dr(er.target.value),
                                required: true
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            className: "form-group",
                            children: [
                              jsxRuntimeExports.jsx("label", {
                                children: "\u041F\u043B\u0430\u043D *"
                              }),
                              jsxRuntimeExports.jsx("input", {
                                type: "number",
                                value: mn,
                                onChange: (er) => Rr(er.target.value),
                                required: true
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            className: "form-group",
                            children: [
                              jsxRuntimeExports.jsx("label", {
                                children: "\u0417\u041F \u043F\u0440\u043E\u0435\u043A\u0442 *"
                              }),
                              jsxRuntimeExports.jsx("input", {
                                type: "number",
                                value: Nr,
                                onChange: (er) => Wr(er.target.value),
                                required: true
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            className: "form-group span-2",
                            children: [
                              jsxRuntimeExports.jsx("label", {
                                children: "\u041E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u044E\u0449\u0438\u0439 \u043E\u0444\u0438\u0441 *"
                              }),
                              jsxRuntimeExports.jsx(Select, {
                                value: Pr,
                                onChange: (er) => Ir(er),
                                options: [
                                  {
                                    value: "",
                                    label: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043E\u0444\u0438\u0441"
                                  },
                                  ...b.map((er) => ({
                                    value: er,
                                    label: er
                                  }))
                                ]
                              })
                            ]
                          })
                        ]
                      })
                    ]
                  }),
                  jt.includes(5) && jsxRuntimeExports.jsxs("div", {
                    className: "conditional-details-block",
                    children: [
                      jsxRuntimeExports.jsx("div", {
                        className: "block-title",
                        children: jsxRuntimeExports.jsx("span", {
                          children: "\u{1F3E2} \u0421\u0432\u0435\u0434\u0435\u043D\u0438\u044F \u043E \u0444\u0438\u043B\u0438\u0430\u043B\u0435 (\u0434\u0438\u0440\u0435\u043A\u0442\u043E\u0440 \u0444\u0438\u043B\u0438\u0430\u043B\u0430)"
                        })
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "form-grid",
                        children: [
                          jsxRuntimeExports.jsxs("div", {
                            className: "form-group",
                            children: [
                              jsxRuntimeExports.jsx("label", {
                                children: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0444\u0438\u043B\u0438\u0430\u043B\u0430 *"
                              }),
                              jsxRuntimeExports.jsx("input", {
                                type: "text",
                                value: zr,
                                onChange: (er) => or(er.target.value),
                                required: true
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            className: "form-group",
                            children: [
                              jsxRuntimeExports.jsx("label", {
                                children: "\u041A\u043E\u0434 \u0444\u0438\u043B\u0438\u0430\u043B\u0430 *"
                              }),
                              jsxRuntimeExports.jsx("input", {
                                type: "text",
                                value: Ar,
                                onChange: (er) => ar(er.target.value),
                                required: true
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            className: "form-group span-2",
                            children: [
                              jsxRuntimeExports.jsx("label", {
                                children: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0438 \u0430\u0434\u0440\u0435\u0441 \u0444\u0438\u043B\u0438\u0430\u043B\u0430 *"
                              }),
                              jsxRuntimeExports.jsx("textarea", {
                                value: br,
                                onChange: (er) => rn(er.target.value),
                                rows: 3,
                                required: true
                              })
                            ]
                          })
                        ]
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "modal-actions",
                    children: [
                      jsxRuntimeExports.jsx("button", {
                        type: "button",
                        className: "btn-action btn-reject",
                        onClick: () => q(null),
                        disabled: Jr,
                        children: "\u041E\u0442\u043C\u0435\u043D\u0430"
                      }),
                      jsxRuntimeExports.jsx("button", {
                        type: "submit",
                        className: "btn-action btn-approve",
                        disabled: Jr,
                        children: Jr ? jsxRuntimeExports.jsx(FaSpinner, {
                          className: "pulse-animation"
                        }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                          children: [
                            jsxRuntimeExports.jsx(FaUserCheck, {}),
                            jsxRuntimeExports.jsx("span", {
                              children: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F"
                            })
                          ]
                        })
                      })
                    ]
                  })
                ]
              })
            })
          ]
        })
      ]
    });
  };
}

// Recovered from the test release. Shared dependencies are bound once.
export default function bindInternetBankingPage({
  Alert,
  ArrowLeftRight,
  Ban,
  BookOpenText,
  Button$2,
  Card,
  Col,
  Cpu,
  Form$1,
  ForwardTable,
  Input$1,
  InternetBankingConversionSettings,
  InternetBankingDictionary,
  InternetBankingOperations,
  InternetBankingPaymentCategories,
  Landmark,
  ListTree,
  Modal$2,
  PenLine,
  Plus$1,
  RefreshCw,
  Row$1,
  Search$1,
  Select$1,
  ShieldCheck,
  Space$1,
  Switch,
  Tabs,
  Tag,
  Text,
  Title,
  Trash2,
  TypedInputNumber,
  Users,
  buildClientPayload,
  clientToForm,
  emptyInternetBankingPerson,
  getInternetBankingClient,
  jsxRuntimeExports,
  listInternetBankingARMs,
  listInternetBankingClients,
  listInternetBankingRoles,
  reactExports,
  saveInternetBankingARM,
  saveInternetBankingClient,
  saveInternetBankingRole,
  setInternetBankingClientStatus,
  staticMethods
}) {
  return function InternetBankingPage() {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState([]), [p, m] = reactExports.useState([]), [h, g] = reactExports.useState(0), [v, A] = reactExports.useState(1), [b, E] = reactExports.useState(20), [j, w] = reactExports.useState(""), [S, C] = reactExports.useState(""), [_, R] = reactExports.useState(true), [M, T] = reactExports.useState(true), [D, O] = reactExports.useState(""), [q, Y] = reactExports.useState({
      open: false,
      client: null
    }), [te, ne] = reactExports.useState({
      open: false,
      role: null
    }), [le, ce] = reactExports.useState({
      open: false,
      arm: null
    }), [fe] = Form$1.useForm(), [ue] = Form$1.useForm(), [ge] = Form$1.useForm(), me = reactExports.useCallback(async () => {
      R(true), O("");
      try {
        const Te = await listInternetBankingClients({
          page: v,
          pageSize: b,
          query: j
        });
        u((Te == null ? void 0 : Te.items) || []), g((Te == null ? void 0 : Te.total) || 0);
      } catch (Te) {
        O(Te.message);
      } finally {
        R(false);
      }
    }, [
      v,
      b,
      j
    ]), se = reactExports.useCallback(async () => {
      T(true);
      try {
        const [Te, Ie] = await Promise.all([
          listInternetBankingRoles(),
          listInternetBankingARMs()
        ]);
        f((Te == null ? void 0 : Te.items) || []), m((Ie == null ? void 0 : Ie.items) || []);
      } catch (Te) {
        O(Te.message);
      } finally {
        T(false);
      }
    }, []);
    reactExports.useEffect(() => {
      me();
    }, [
      me
    ]), reactExports.useEffect(() => {
      se();
    }, [
      se
    ]);
    const oe = () => {
      const Te = S.trim();
      if (v === 1 && j === Te) {
        me();
        return;
      }
      A(1), w(Te);
    }, pe = reactExports.useMemo(() => d.filter((Te) => Te.is_active !== false).map((Te) => ({
      value: Te.code,
      label: `${Te.name} (${Te.code})`
    })), [
      d
    ]), xe = reactExports.useMemo(() => p.filter((Te) => Te.is_active !== false).map((Te) => ({
      value: Te.code,
      label: `${Te.name} (${Te.code})`
    })), [
      p
    ]), ie = async (Te) => {
      if (O(""), !Te) {
        fe.setFieldsValue({
          absClientCode: "",
          displayName: "",
          isActive: true,
          people: [
            emptyInternetBankingPerson()
          ]
        }), Y({
          open: true,
          client: null
        });
        return;
      }
      try {
        const Ie = await getInternetBankingClient(Te.id);
        fe.setFieldsValue(clientToForm(Ie)), Y({
          open: true,
          client: Ie
        });
      } catch (Ie) {
        staticMethods.error(Ie.message);
      }
    }, be = async () => {
      var _a;
      try {
        const Te = await fe.validateFields(), Ie = buildClientPayload(Te, (_a = q.client) == null ? void 0 : _a.id);
        await saveInternetBankingClient(Ie), staticMethods.success(q.client ? "\u0414\u043E\u0441\u0442\u0443\u043F\u044B \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u044B" : "\u041A\u043B\u0438\u0435\u043D\u0442 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D"), Y({
          open: false,
          client: null
        }), await Promise.all([
          me(),
          se()
        ]);
      } catch (Te) {
        Te.errorFields || staticMethods.error(Te.message);
      }
    }, Ae = (Te) => {
      const Ie = !Te.is_active;
      Modal$2.confirm({
        title: Ie ? "\u0410\u043A\u0442\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F?" : "\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F?",
        content: `${Te.abs_client_code} \u2014 ${Te.display_name || "\u0431\u0435\u0437 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F"}`,
        okText: Ie ? "\u0410\u043A\u0442\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u0442\u044C" : "\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C",
        okButtonProps: {
          danger: !Ie
        },
        cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
        async onOk() {
          await setInternetBankingClientStatus(Te.id, Ie), staticMethods.success("\u0421\u0442\u0430\u0442\u0443\u0441 \u0438\u0437\u043C\u0435\u043D\u0451\u043D"), await me();
        }
      });
    }, ye = (Te) => {
      ue.setFieldsValue(Te ? {
        code: Te.code,
        name: Te.name,
        description: Te.description,
        armCodes: (Te.arms || []).map((Ie) => Ie.code),
        isActive: Te.is_active !== false
      } : {
        code: "",
        name: "",
        description: "",
        armCodes: [],
        isActive: true
      }), ne({
        open: true,
        role: Te || null
      });
    }, _e = async () => {
      var _a;
      try {
        const Te = await ue.validateFields();
        await saveInternetBankingRole({
          code: Te.code.trim(),
          name: Te.name.trim(),
          description: ((_a = Te.description) == null ? void 0 : _a.trim()) || "",
          arm_codes: Te.armCodes || [],
          is_active: Te.isActive,
          persisted: !!te.role
        }), staticMethods.success("\u0420\u043E\u043B\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430"), ne({
          open: false,
          role: null
        }), await se();
      } catch (Te) {
        Te.errorFields || staticMethods.error(Te.message);
      }
    }, we = (Te) => {
      ge.setFieldsValue(Te ? {
        code: Te.code,
        name: Te.name,
        description: Te.description,
        group: Te.group,
        sortOrder: Te.sort_order,
        isActive: Te.is_active !== false
      } : {
        code: "",
        name: "",
        description: "",
        group: "client",
        sortOrder: 0,
        isActive: true
      }), ce({
        open: true,
        arm: Te || null
      });
    }, ve = async () => {
      var _a;
      try {
        const Te = await ge.validateFields();
        await saveInternetBankingARM({
          code: Te.code.trim(),
          name: Te.name.trim(),
          description: ((_a = Te.description) == null ? void 0 : _a.trim()) || "",
          group: Te.group.trim(),
          sort_order: Te.sortOrder || 0,
          is_active: Te.isActive,
          persisted: !!le.arm
        }), staticMethods.success("\u0410\u0420\u041C \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D"), ce({
          open: false,
          arm: null
        }), await se();
      } catch (Te) {
        Te.errorFields || staticMethods.error(Te.message);
      }
    }, Se = [
      {
        title: "\u041A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0432 \u0410\u0411\u0421",
        dataIndex: "abs_client_code",
        width: 190,
        render: (Te) => jsxRuntimeExports.jsx(Text, {
          code: true,
          children: Te
        })
      },
      {
        title: "\u041A\u043B\u0438\u0435\u043D\u0442",
        dataIndex: "display_name",
        render: (Te) => Te || "\u2014"
      },
      {
        title: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438",
        dataIndex: "people",
        render: (Te = []) => jsxRuntimeExports.jsx(Space$1, {
          wrap: true,
          children: Te.map((Ie) => jsxRuntimeExports.jsxs(Tag, {
            color: Ie.is_active === false ? "red" : "default",
            children: [
              Ie.full_name,
              Ie.is_active === false ? " \xB7 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D" : ""
            ]
          }, Ie.access_id || Ie.id))
        })
      },
      {
        title: "\u0420\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u043D\u044B\u0435 IP",
        dataIndex: "people",
        render: (Te = []) => Te.flatMap((Ie) => Ie.allowed_ips || []).join(", ") || "\u041B\u044E\u0431\u043E\u0439 IP"
      },
      {
        title: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D\u044B",
        dataIndex: "people",
        render: (Te = []) => Te.flatMap((Ie) => Ie.phones || []).join(", ") || "\u2014"
      },
      {
        title: "\u0421\u0442\u0430\u0442\u0443\u0441",
        dataIndex: "is_active",
        width: 130,
        render: (Te) => jsxRuntimeExports.jsx(Tag, {
          color: Te ? "green" : "red",
          children: Te ? "\u0410\u043A\u0442\u0438\u0432\u0435\u043D" : "\u041E\u0442\u043A\u043B\u044E\u0447\u0451\u043D"
        })
      },
      {
        title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
        width: 220,
        render: (Te, Ie) => jsxRuntimeExports.jsxs(Space$1, {
          children: [
            jsxRuntimeExports.jsx(Button$2, {
              icon: jsxRuntimeExports.jsx(PenLine, {
                size: 15
              }),
              onClick: () => ie(Ie),
              children: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C"
            }),
            jsxRuntimeExports.jsx(Button$2, {
              danger: Ie.is_active,
              onClick: () => Ae(Ie),
              children: Ie.is_active ? "\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C" : "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C"
            })
          ]
        })
      }
    ], Re = [
      {
        title: "\u041A\u043E\u0434",
        dataIndex: "code",
        width: 220,
        render: (Te) => jsxRuntimeExports.jsx(Text, {
          code: true,
          children: Te
        })
      },
      {
        title: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
        dataIndex: "name"
      },
      {
        title: "\u0410\u0420\u041C",
        dataIndex: "arms",
        render: (Te = []) => jsxRuntimeExports.jsx(Space$1, {
          wrap: true,
          children: Te.map((Ie) => jsxRuntimeExports.jsx(Tag, {
            children: Ie.name || Ie.code
          }, Ie.code))
        })
      },
      {
        title: "\u0421\u0442\u0430\u0442\u0443\u0441",
        dataIndex: "is_active",
        width: 120,
        render: (Te) => jsxRuntimeExports.jsx(Tag, {
          color: Te ? "green" : "default",
          children: Te ? "\u0410\u043A\u0442\u0438\u0432\u043D\u0430" : "\u041E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u0430"
        })
      },
      {
        title: "",
        width: 120,
        render: (Te, Ie) => jsxRuntimeExports.jsx(Button$2, {
          icon: jsxRuntimeExports.jsx(PenLine, {
            size: 15
          }),
          onClick: () => ye(Ie),
          children: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C"
        })
      }
    ], $e = [
      {
        title: "\u041A\u043E\u0434 \u0410\u0420\u041C",
        dataIndex: "code",
        width: 260,
        render: (Te) => jsxRuntimeExports.jsx(Text, {
          code: true,
          children: Te
        })
      },
      {
        title: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
        dataIndex: "name"
      },
      {
        title: "\u0413\u0440\u0443\u043F\u043F\u0430",
        dataIndex: "group",
        width: 150,
        render: (Te) => jsxRuntimeExports.jsx(Tag, {
          children: Te
        })
      },
      {
        title: "\u041F\u043E\u0440\u044F\u0434\u043E\u043A",
        dataIndex: "sort_order",
        width: 100
      },
      {
        title: "\u0421\u0442\u0430\u0442\u0443\u0441",
        dataIndex: "is_active",
        width: 120,
        render: (Te) => jsxRuntimeExports.jsx(Tag, {
          color: Te ? "green" : "default",
          children: Te ? "\u0410\u043A\u0442\u0438\u0432\u0435\u043D" : "\u041E\u0442\u043A\u043B\u044E\u0447\u0451\u043D"
        })
      },
      {
        title: "",
        width: 120,
        render: (Te, Ie) => jsxRuntimeExports.jsx(Button$2, {
          icon: jsxRuntimeExports.jsx(PenLine, {
            size: 15
          }),
          onClick: () => we(Ie),
          children: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C"
        })
      }
    ], Pe = [
      {
        key: "conversion-settings",
        label: jsxRuntimeExports.jsxs("span", {
          className: "ib-tab-label",
          children: [
            jsxRuntimeExports.jsx(ArrowLeftRight, {
              size: 16
            }),
            "\u041A\u043E\u043D\u0432\u0435\u0440\u0442\u0430\u0446\u0438\u044F \u0432\u0430\u043B\u044E\u0442"
          ]
        }),
        children: jsxRuntimeExports.jsx(InternetBankingConversionSettings, {})
      },
      {
        key: "payment-categories",
        label: jsxRuntimeExports.jsxs("span", {
          className: "ib-tab-label",
          children: [
            jsxRuntimeExports.jsx(ArrowLeftRight, {
              size: 16
            }),
            "\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 \u043F\u043B\u0430\u0442\u0435\u0436\u0435\u0439/\u043F\u0435\u0440\u0435\u0432\u043E\u0434\u043E\u0432"
          ]
        }),
        children: jsxRuntimeExports.jsx(InternetBankingPaymentCategories, {})
      },
      {
        key: "operations",
        label: jsxRuntimeExports.jsxs("span", {
          className: "ib-tab-label",
          children: [
            jsxRuntimeExports.jsx(ListTree, {
              size: 16
            }),
            "\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u0438"
          ]
        }),
        children: jsxRuntimeExports.jsx(InternetBankingOperations, {})
      },
      {
        key: "clients",
        label: jsxRuntimeExports.jsxs("span", {
          className: "ib-tab-label",
          children: [
            jsxRuntimeExports.jsx(Users, {
              size: 16
            }),
            "\u041A\u043B\u0438\u0435\u043D\u0442\u044B \u0438 \u0434\u043E\u0441\u0442\u0443\u043F\u044B"
          ]
        }),
        children: jsxRuntimeExports.jsxs(Card, {
          className: "ib-section-card",
          bordered: true,
          children: [
            jsxRuntimeExports.jsxs("div", {
              className: "ib-table-toolbar",
              children: [
                jsxRuntimeExports.jsx(Input$1, {
                  value: S,
                  onChange: (Te) => C(Te.target.value),
                  onPressEnter: oe,
                  prefix: jsxRuntimeExports.jsx(Search$1, {
                    size: 16
                  }),
                  allowClear: true,
                  placeholder: "\u041A\u043E\u0434 \u0410\u0411\u0421, \u0424\u0418\u041E, \u0418\u041D\u041D \u0438\u043B\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D"
                }),
                jsxRuntimeExports.jsx(Button$2, {
                  icon: jsxRuntimeExports.jsx(Search$1, {
                    size: 16
                  }),
                  onClick: oe,
                  children: "\u041D\u0430\u0439\u0442\u0438"
                }),
                jsxRuntimeExports.jsx(Button$2, {
                  icon: jsxRuntimeExports.jsx(RefreshCw, {
                    size: 16
                  }),
                  onClick: () => me(),
                  children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
                }),
                jsxRuntimeExports.jsx(Button$2, {
                  type: "primary",
                  icon: jsxRuntimeExports.jsx(Plus$1, {
                    size: 16
                  }),
                  onClick: () => ie(null),
                  children: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043A\u043B\u0438\u0435\u043D\u0442\u0430"
                })
              ]
            }),
            jsxRuntimeExports.jsx(ForwardTable, {
              rowKey: "id",
              loading: _,
              dataSource: i,
              columns: Se,
              scroll: {
                x: 1100
              },
              pagination: {
                current: v,
                pageSize: b,
                total: h,
                showSizeChanger: true,
                onChange: (Te, Ie) => {
                  A(Te), E(Ie);
                }
              }
            })
          ]
        })
      },
      {
        key: "roles",
        label: jsxRuntimeExports.jsxs("span", {
          className: "ib-tab-label",
          children: [
            jsxRuntimeExports.jsx(ShieldCheck, {
              size: 16
            }),
            "\u0420\u043E\u043B\u0438"
          ]
        }),
        children: jsxRuntimeExports.jsxs(Card, {
          className: "ib-section-card",
          bordered: true,
          children: [
            jsxRuntimeExports.jsx("div", {
              className: "ib-table-toolbar ib-table-toolbar--end",
              children: jsxRuntimeExports.jsx(Button$2, {
                type: "primary",
                icon: jsxRuntimeExports.jsx(Plus$1, {
                  size: 16
                }),
                onClick: () => ye(null),
                children: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0440\u043E\u043B\u044C"
              })
            }),
            jsxRuntimeExports.jsx(ForwardTable, {
              rowKey: "code",
              loading: M,
              dataSource: d,
              columns: Re,
              scroll: {
                x: 900
              },
              pagination: false
            })
          ]
        })
      },
      {
        key: "arms",
        label: jsxRuntimeExports.jsxs("span", {
          className: "ib-tab-label",
          children: [
            jsxRuntimeExports.jsx(Cpu, {
              size: 16
            }),
            "\u0410\u0420\u041C"
          ]
        }),
        children: jsxRuntimeExports.jsxs(Card, {
          className: "ib-section-card",
          bordered: true,
          children: [
            jsxRuntimeExports.jsx("div", {
              className: "ib-table-toolbar ib-table-toolbar--end",
              children: jsxRuntimeExports.jsx(Button$2, {
                type: "primary",
                icon: jsxRuntimeExports.jsx(Plus$1, {
                  size: 16
                }),
                onClick: () => we(null),
                children: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0410\u0420\u041C"
              })
            }),
            jsxRuntimeExports.jsx(ForwardTable, {
              rowKey: "code",
              loading: M,
              dataSource: p,
              columns: $e,
              scroll: {
                x: 900
              },
              pagination: false
            })
          ]
        })
      },
      {
        key: "dictionary",
        label: jsxRuntimeExports.jsxs("span", {
          className: "ib-tab-label",
          children: [
            jsxRuntimeExports.jsx(BookOpenText, {
              size: 16
            }),
            "\u0421\u043B\u043E\u0432\u0430\u0440\u0438"
          ]
        }),
        children: jsxRuntimeExports.jsx(InternetBankingDictionary, {})
      }
    ];
    return jsxRuntimeExports.jsxs("div", {
      className: "internet-banking-admin-page",
      children: [
        jsxRuntimeExports.jsxs("header", {
          className: "ib-page-header",
          children: [
            jsxRuntimeExports.jsx("div", {
              className: "ib-page-icon",
              children: jsxRuntimeExports.jsx(Landmark, {
                size: 26
              })
            }),
            jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx(Title, {
                  level: 2,
                  children: "\u0418\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0431\u0430\u043D\u043A"
                }),
                jsxRuntimeExports.jsx(Text, {
                  type: "secondary",
                  children: "\u041A\u043B\u0438\u0435\u043D\u0442\u044B, \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438 \u0438 \u0442\u043E\u0447\u0435\u0447\u043D\u044B\u0435 \u043F\u0440\u0430\u0432\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u043A \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u0430\u043C \u0410\u0411\u0421"
                })
              ]
            })
          ]
        }),
        D && jsxRuntimeExports.jsx(Alert, {
          className: "ib-error",
          type: "error",
          showIcon: true,
          closable: true,
          message: D,
          onClose: () => O("")
        }),
        jsxRuntimeExports.jsx(Tabs, {
          items: Pe,
          defaultActiveKey: "clients"
        }),
        jsxRuntimeExports.jsx(Modal$2, {
          className: "ib-client-modal",
          width: 1180,
          open: q.open,
          title: q.client ? "\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0438 \u0434\u043E\u0441\u0442\u0443\u043F\u043E\u0432" : "\u041D\u043E\u0432\u044B\u0439 \u043A\u043B\u0438\u0435\u043D\u0442 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442-\u0431\u0430\u043D\u043A\u0430",
          okText: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
          cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
          onOk: be,
          onCancel: () => Y({
            open: false,
            client: null
          }),
          destroyOnHidden: true,
          forceRender: true,
          children: jsxRuntimeExports.jsxs(Form$1, {
            form: fe,
            layout: "vertical",
            requiredMark: "optional",
            children: [
              jsxRuntimeExports.jsx(Card, {
                className: "ib-form-section",
                title: "\u041A\u0430\u0440\u0442\u043E\u0442\u0435\u043A\u0430 \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
                bordered: true,
                children: jsxRuntimeExports.jsxs(Row$1, {
                  gutter: 16,
                  children: [
                    jsxRuntimeExports.jsx(Col, {
                      xs: 24,
                      md: 10,
                      children: jsxRuntimeExports.jsx(Form$1.Item, {
                        name: "absClientCode",
                        label: "\u041A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0432 \u0410\u0411\u0421",
                        rules: [
                          {
                            required: true,
                            message: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430"
                          }
                        ],
                        children: jsxRuntimeExports.jsx(Input$1, {
                          placeholder: "5400.001610",
                          disabled: !!q.client
                        })
                      })
                    }),
                    jsxRuntimeExports.jsx(Col, {
                      xs: 24,
                      md: 10,
                      children: jsxRuntimeExports.jsx(Form$1.Item, {
                        name: "displayName",
                        label: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
                        children: jsxRuntimeExports.jsx(Input$1, {
                          placeholder: "\u041A\u0440\u0430\u0442\u043A\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u0438 \u0438\u043B\u0438 \u043A\u043B\u0438\u0435\u043D\u0442\u0430"
                        })
                      })
                    }),
                    jsxRuntimeExports.jsx(Col, {
                      xs: 24,
                      md: 4,
                      children: jsxRuntimeExports.jsx(Form$1.Item, {
                        name: "isActive",
                        label: "\u0414\u043E\u0441\u0442\u0443\u043F \u0430\u043A\u0442\u0438\u0432\u0435\u043D",
                        valuePropName: "checked",
                        children: jsxRuntimeExports.jsx(Switch, {})
                      })
                    })
                  ]
                })
              }),
              jsxRuntimeExports.jsx(Form$1.List, {
                name: "people",
                children: (Te, { add: Ie, remove: jt }) => jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                  children: [
                    jsxRuntimeExports.jsxs("div", {
                      className: "ib-repeatable-heading",
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          children: [
                            jsxRuntimeExports.jsx(Title, {
                              level: 4,
                              children: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438"
                            }),
                            jsxRuntimeExports.jsx(Text, {
                              type: "secondary",
                              children: "\u0414\u043B\u044F \u043E\u0434\u043D\u043E\u0439 \u043A\u0430\u0440\u0442\u043E\u0442\u0435\u043A\u0438 \u043C\u043E\u0436\u043D\u043E \u043D\u0430\u0437\u043D\u0430\u0447\u0438\u0442\u044C \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u043B\u0438\u0446"
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx(Button$2, {
                          icon: jsxRuntimeExports.jsx(Plus$1, {
                            size: 16
                          }),
                          onClick: () => Ie(emptyInternetBankingPerson()),
                          children: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F"
                        })
                      ]
                    }),
                    Te.map((ut, it) => jsxRuntimeExports.jsxs(Card, {
                      className: "ib-person-card",
                      title: `\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C ${it + 1}`,
                      extra: Te.length > 1 && jsxRuntimeExports.jsx(Button$2, {
                        type: "text",
                        danger: true,
                        icon: jsxRuntimeExports.jsx(Trash2, {
                          size: 16
                        }),
                        onClick: () => jt(ut.name),
                        children: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C"
                      }),
                      bordered: true,
                      children: [
                        jsxRuntimeExports.jsx(Form$1.Item, {
                          name: [
                            ut.name,
                            "personId"
                          ],
                          hidden: true,
                          children: jsxRuntimeExports.jsx(Input$1, {})
                        }),
                        jsxRuntimeExports.jsxs(Row$1, {
                          gutter: 16,
                          children: [
                            jsxRuntimeExports.jsx(Col, {
                              xs: 24,
                              lg: 12,
                              children: jsxRuntimeExports.jsx(Form$1.Item, {
                                name: [
                                  ut.name,
                                  "fullName"
                                ],
                                label: "\u0424\u0418\u041E",
                                rules: [
                                  {
                                    required: true,
                                    message: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0424\u0418\u041E"
                                  }
                                ],
                                children: jsxRuntimeExports.jsx(Input$1, {
                                  placeholder: "\u0424\u0430\u043C\u0438\u043B\u0438\u044F \u0418\u043C\u044F \u041E\u0442\u0447\u0435\u0441\u0442\u0432\u043E"
                                })
                              })
                            }),
                            jsxRuntimeExports.jsx(Col, {
                              xs: 24,
                              lg: 8,
                              children: jsxRuntimeExports.jsx(Form$1.Item, {
                                name: [
                                  ut.name,
                                  "inn"
                                ],
                                label: "\u0418\u041D\u041D",
                                rules: [
                                  {
                                    required: true,
                                    message: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0418\u041D\u041D"
                                  }
                                ],
                                children: jsxRuntimeExports.jsx(Input$1, {
                                  placeholder: "\u0418\u041D\u041D \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F"
                                })
                              })
                            }),
                            jsxRuntimeExports.jsx(Col, {
                              xs: 24,
                              lg: 4,
                              children: jsxRuntimeExports.jsx(Form$1.Item, {
                                name: [
                                  ut.name,
                                  "isActive"
                                ],
                                label: jsxRuntimeExports.jsxs(Space$1, {
                                  size: 4,
                                  children: [
                                    jsxRuntimeExports.jsx(Ban, {
                                      size: 14
                                    }),
                                    "\u041D\u0435 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D"
                                  ]
                                }),
                                valuePropName: "checked",
                                children: jsxRuntimeExports.jsx(Switch, {})
                              })
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs(Row$1, {
                          gutter: 16,
                          children: [
                            jsxRuntimeExports.jsx(Col, {
                              xs: 24,
                              children: jsxRuntimeExports.jsx(Form$1.Item, {
                                name: [
                                  ut.name,
                                  "phones"
                                ],
                                label: "\u041D\u043E\u043C\u0435\u0440\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u043E\u0432",
                                rules: [
                                  {
                                    required: true,
                                    message: "\u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u0438\u043D \u0442\u0435\u043B\u0435\u0444\u043E\u043D"
                                  }
                                ],
                                children: jsxRuntimeExports.jsx(Select$1, {
                                  mode: "tags",
                                  tokenSeparators: [
                                    ",",
                                    " "
                                  ],
                                  placeholder: "+992900001122",
                                  notFoundContent: null
                                })
                              })
                            }),
                            jsxRuntimeExports.jsx(Col, {
                              xs: 24,
                              children: jsxRuntimeExports.jsx(Form$1.Item, {
                                name: [
                                  ut.name,
                                  "allowedIPs"
                                ],
                                label: "\u0420\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u043D\u044B\u0439 IP",
                                extra: "\u0415\u0441\u043B\u0438 \u043F\u043E\u043B\u0435 \u043F\u0443\u0441\u0442\u043E\u0435 \u2014 \u0432\u0445\u043E\u0434 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D \u0441 \u043B\u044E\u0431\u043E\u0433\u043E IP. \u041C\u043E\u0436\u043D\u043E \u0443\u043A\u0430\u0437\u0430\u0442\u044C \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E IP \u0438\u043B\u0438 \u043F\u043E\u0434\u0441\u0435\u0442\u044C CIDR.",
                                children: jsxRuntimeExports.jsx(Select$1, {
                                  mode: "tags",
                                  tokenSeparators: [
                                    ",",
                                    " ",
                                    ";"
                                  ],
                                  placeholder: "10.64.1.9, 10.65.30.22 \u0438\u043B\u0438 10.64.1.0/24",
                                  notFoundContent: null
                                })
                              })
                            }),
                            jsxRuntimeExports.jsx(Col, {
                              xs: 24,
                              lg: 12,
                              children: jsxRuntimeExports.jsx(Form$1.Item, {
                                name: [
                                  ut.name,
                                  "roleCodes"
                                ],
                                label: "\u0420\u043E\u043B\u0438 (\u043C\u0443\u043B\u044C\u0442\u0438\u0432\u044B\u0431\u043E\u0440)",
                                children: jsxRuntimeExports.jsx(Select$1, {
                                  mode: "multiple",
                                  showSearch: true,
                                  optionFilterProp: "label",
                                  options: pe,
                                  placeholder: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043E\u0434\u043D\u0443 \u0438\u043B\u0438 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0440\u043E\u043B\u0435\u0439"
                                })
                              })
                            }),
                            jsxRuntimeExports.jsx(Col, {
                              xs: 24,
                              lg: 12,
                              children: jsxRuntimeExports.jsx(Form$1.Item, {
                                name: [
                                  ut.name,
                                  "directArmCodes"
                                ],
                                label: "\u0414\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0410\u0420\u041C (\u043C\u0443\u043B\u044C\u0442\u0438\u0432\u044B\u0431\u043E\u0440)",
                                children: jsxRuntimeExports.jsx(Select$1, {
                                  mode: "multiple",
                                  showSearch: true,
                                  optionFilterProp: "label",
                                  options: xe,
                                  placeholder: "\u041D\u0430\u0437\u043D\u0430\u0447\u044C\u0442\u0435 \u0442\u043E\u0447\u0435\u0447\u043D\u044B\u0435 \u043F\u0440\u0430\u0432\u0430"
                                })
                              })
                            })
                          ]
                        })
                      ]
                    }, ut.key))
                  ]
                })
              })
            ]
          })
        }),
        jsxRuntimeExports.jsx(Modal$2, {
          open: te.open,
          title: te.role ? "\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0440\u043E\u043B\u0438" : "\u041D\u043E\u0432\u0430\u044F \u0440\u043E\u043B\u044C",
          okText: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
          cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
          onOk: _e,
          onCancel: () => ne({
            open: false,
            role: null
          }),
          destroyOnHidden: true,
          forceRender: true,
          children: jsxRuntimeExports.jsxs(Form$1, {
            form: ue,
            layout: "vertical",
            children: [
              jsxRuntimeExports.jsx(Form$1.Item, {
                name: "code",
                label: "\u041A\u043E\u0434 \u0440\u043E\u043B\u0438",
                rules: [
                  {
                    required: true
                  }
                ],
                children: jsxRuntimeExports.jsx(Input$1, {
                  disabled: !!te.role,
                  placeholder: "custom_role"
                })
              }),
              jsxRuntimeExports.jsx(Form$1.Item, {
                name: "name",
                label: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
                rules: [
                  {
                    required: true
                  }
                ],
                children: jsxRuntimeExports.jsx(Input$1, {})
              }),
              jsxRuntimeExports.jsx(Form$1.Item, {
                name: "description",
                label: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435",
                children: jsxRuntimeExports.jsx(Input$1.TextArea, {
                  rows: 3
                })
              }),
              jsxRuntimeExports.jsx(Form$1.Item, {
                name: "armCodes",
                label: "\u0410\u0420\u041C \u0440\u043E\u043B\u0438",
                rules: [
                  {
                    required: true,
                    message: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u0438\u043D \u0410\u0420\u041C"
                  }
                ],
                children: jsxRuntimeExports.jsx(Select$1, {
                  mode: "multiple",
                  showSearch: true,
                  optionFilterProp: "label",
                  options: xe
                })
              }),
              jsxRuntimeExports.jsx(Form$1.Item, {
                name: "isActive",
                label: "\u0410\u043A\u0442\u0438\u0432\u043D\u0430",
                valuePropName: "checked",
                children: jsxRuntimeExports.jsx(Switch, {})
              })
            ]
          })
        }),
        jsxRuntimeExports.jsx(Modal$2, {
          open: le.open,
          title: le.arm ? "\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0410\u0420\u041C" : "\u041D\u043E\u0432\u044B\u0439 \u0410\u0420\u041C",
          okText: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
          cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
          onOk: ve,
          onCancel: () => ce({
            open: false,
            arm: null
          }),
          destroyOnHidden: true,
          forceRender: true,
          children: jsxRuntimeExports.jsxs(Form$1, {
            form: ge,
            layout: "vertical",
            children: [
              jsxRuntimeExports.jsx(Form$1.Item, {
                name: "code",
                label: "\u041A\u043E\u0434 \u0410\u0420\u041C",
                rules: [
                  {
                    required: true
                  }
                ],
                children: jsxRuntimeExports.jsx(Input$1, {
                  disabled: !!le.arm,
                  placeholder: "cards.custom.action"
                })
              }),
              jsxRuntimeExports.jsx(Form$1.Item, {
                name: "name",
                label: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
                rules: [
                  {
                    required: true
                  }
                ],
                children: jsxRuntimeExports.jsx(Input$1, {})
              }),
              jsxRuntimeExports.jsx(Form$1.Item, {
                name: "description",
                label: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435",
                children: jsxRuntimeExports.jsx(Input$1.TextArea, {
                  rows: 3
                })
              }),
              jsxRuntimeExports.jsxs(Row$1, {
                gutter: 16,
                children: [
                  jsxRuntimeExports.jsx(Col, {
                    span: 14,
                    children: jsxRuntimeExports.jsx(Form$1.Item, {
                      name: "group",
                      label: "\u0413\u0440\u0443\u043F\u043F\u0430",
                      rules: [
                        {
                          required: true
                        }
                      ],
                      children: jsxRuntimeExports.jsx(Input$1, {
                        placeholder: "cards"
                      })
                    })
                  }),
                  jsxRuntimeExports.jsx(Col, {
                    span: 10,
                    children: jsxRuntimeExports.jsx(Form$1.Item, {
                      name: "sortOrder",
                      label: "\u041F\u043E\u0440\u044F\u0434\u043E\u043A",
                      children: jsxRuntimeExports.jsx(TypedInputNumber, {
                        min: 0,
                        style: {
                          width: "100%"
                        }
                      })
                    })
                  })
                ]
              }),
              jsxRuntimeExports.jsx(Form$1.Item, {
                name: "isActive",
                label: "\u0410\u043A\u0442\u0438\u0432\u0435\u043D",
                valuePropName: "checked",
                children: jsxRuntimeExports.jsx(Switch, {})
              })
            ]
          })
        })
      ]
    });
  };
}

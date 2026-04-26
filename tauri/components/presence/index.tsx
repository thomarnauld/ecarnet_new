import {
    ArrowLeftOutlined,
    CheckOutlined,
    IdcardOutlined,
    PrinterOutlined,
    UserOutlined,
} from "@ant-design/icons";
import {
    Alert,
    Button,
    Flex,
    Form,
    Layout,
    MenuProps,
    Space,
    Switch,
    Table,
    TableColumnsType,
    Tag,
    Tooltip,
} from "antd";
import React, { useEffect, useMemo, useState } from "react";
import sty from "../../styles/admin.module.css";
const { Header, Content } = Layout;

import { SwitchFilter, SwitchPeriod, SwitchYear } from "../all";
import usePresence from "./hook";

import moment from "moment";
import "moment/locale/fr";
moment.locale("fr");

let parentRecord: any;

export default function Presence({ user, module, form_data }: any) {
  const [form] = Form.useForm();
  const {
    _,
    dataWeb,
    dateSelected,
    setDateSelected,
    matiereArr,
    columnsEdit,
    setColumnsEdit,
    edtArr,
    editBulletin,
    setEditBulletin,
    updTable,
    classeSelected,
    eleveArr,
    classeArr,
    profArr,
    // setOperation,
  } = usePresence({
    form,
    module,
    user,
    form_data,
  });
  const [notes, setNotes] = useState<any>({});
  const [showBt, setShowBt] = useState<any>({});
  const [calendar, setCalendar] = useState<any>([]);
  const [edt_, setEdt_] = useState<any>([]);

  const switchFct = (e: any, m_: string, e_: string, ctl: "A" | "R") => {
    // Create a deep copy of the notes object
    const updatedNotes = JSON.parse(JSON.stringify(notes));

    const parentId = parentRecord.id;
    // Initialize nested objects if they don't exist
    if (!updatedNotes[parentId]) updatedNotes[parentId] = {};
    if (!updatedNotes[parentId][m_]) updatedNotes[parentId][m_] = {};

    if (e) {
      updatedNotes[parentId][m_][e_] = {
        pres: ctl,
        date: Date.now(),
        id: e_,
        user: {
          id: user.id,
          user_nomcomplet: user.user_nomcomplet,
        },
      };
    } else {
      delete updatedNotes[parentId][m_][e_];
    }

    setNotes(updatedNotes);
    setShowBt((prevShowBt: any) => ({
      // ...prevShowBt,
      [m_]: true,
    }));
  };

  const expandedRowRender = (record: any, i: any) => {
    const columns: TableColumnsType<any> = [
      {
        title: "NOM & PRENOM.S",
        dataIndex: "nom",
        key: "nom",
        onHeaderCell: () => ({
          style: { color: "#1a1a1a", backgroundColor: "#0083cd11" },
        }),
        render: (_: any, eleveRecord: any) => (
          <React.Fragment>
            {eleveRecord.nom} {eleveRecord.pren}
          </React.Fragment>
        ),
      },
      {
        title: "CONTROLE",
        dataIndex: "control",
        key: "control",
        width: 200,
        align: "right",
        onHeaderCell: () => ({
          style: { color: "#1a1a1a", backgroundColor: "#0083cd11" },
        }),
        render: (_: any, eleveRecord: any) => (
          <React.Fragment>
            <Switch
              checkedChildren="R"
              unCheckedChildren="R"
              style={{
                backgroundColor:
                  notes?.[`${parentRecord.id}`]?.[`${record.id}`]?.[
                    `${eleveRecord.id}`
                  ]?.[`pres`] === "R"
                    ? "darkorange"
                    : "#ccc",
                marginLeft: 5,
                marginRight: 5,
              }}
              value={
                notes?.[`${parentRecord.id}`]?.[`${record.id}`]?.[
                  `${eleveRecord.id}`
                ]?.[`pres`] === "R"
              }
              onChange={(e) => {
                switchFct(e, record.id, eleveRecord.id, "R");
              }}
            />
            <Switch
              checkedChildren="A"
              unCheckedChildren="A"
              style={{
                backgroundColor:
                  notes?.[`${parentRecord.id}`]?.[`${record.id}`]?.[
                    `${eleveRecord.id}`
                  ]?.[`pres`] === "A"
                    ? "firebrick"
                    : "#ccc",
              }}
              value={
                notes?.[`${parentRecord.id}`]?.[`${record.id}`]?.[
                  `${eleveRecord.id}`
                ]?.[`pres`] === "A"
              }
              onChange={(e) => {
                switchFct(e, record.id, eleveRecord.id, "A");
              }}
            />
          </React.Fragment>
        ),
      },
      {
        title: "DATE",
        dataIndex: "_date",
        key: "_date",
        align: "right",
        width: 200,
        onHeaderCell: () => ({
          style: { color: "#1a1a1a", backgroundColor: "#0083cd11" },
        }),
        sorter: (a: any, b: any) => a[`date`] - b[`date`],
        render: (_: any, eleveRecord: any) => (
          <span>
            {notes?.[`${parentRecord.id}`]?.[`${record.id}`]?.[
              `${eleveRecord.id}`
            ] && (
              <Tooltip
                title={
                  notes?.[`${parentRecord.id}`]?.[`${record.id}`]?.[
                    `${eleveRecord.id}`
                  ]?.user?.user_nomcomplet
                }
              >
                {moment(
                  notes?.[`${parentRecord.id}`]?.[`${record.id}`]?.[
                    `${eleveRecord.id}`
                  ].date
                ).format("DD MMM YY HH:mm")}
              </Tooltip>
            )}
          </span>
        ),
      },
    ];

    return (
      <Table
        size="small"
        columns={columns}
        dataSource={eleveArr}
        pagination={false}
        summary={(records: any) => (
          <Table.Summary fixed="bottom">
            <Table.Summary.Row>
              <Table.Summary.Cell index={1} colSpan={1}></Table.Summary.Cell>
              <Table.Summary.Cell index={2} colSpan={1} align={"right"}>
                {showBt[`${record.id}`] && (
                  <Button
                    onClick={() => {
                      let get_control =
                        notes[`${parentRecord.id}`][`${record.id}`];
                      updTable({
                        id: `${parentRecord.id}${classeSelected?.id}`,
                        get_control,
                        edt: record.id,
                        classe: classeSelected?.id,
                        jour: parentRecord.id,
                        matiere: record.matiere,
                        prof: profArr.find(
                          (e_: any) =>
                            e_.id ===
                            matiereArr.find(
                              (e_: any) => e_.id === record.matiere
                            )?.prof
                        )?.id,
                        hr_deb: record.hr_deb,
                        hr_fin: record.hr_fin,
                      });
                      let showBt_ = { ...showBt };
                      delete showBt_[`${record.id}`];
                      setShowBt(showBt_);
                    }}
                    size="large"
                    type="primary"
                    htmlType="submit"
                    icon={<CheckOutlined className={sty.icon} />}
                  >
                    Valider
                  </Button>
                )}
              </Table.Summary.Cell>
            </Table.Summary.Row>
            {/* // )} */}
          </Table.Summary>
        )}
      />
    );
  };

  const init = async () => {
    const items: MenuProps["items"] = [
      {
        key: "etat",
        label: "ETAT",
        icon: <PrinterOutlined className={sty.icon} />,
      },
      {
        key: "control",
        label: "CONTROL",
        icon: <CheckOutlined className={sty.icon} />,
      },
    ];

    const onClick: MenuProps["onClick"] = ({ key }) => {
      if (key === "control") {
        setEditBulletin(true);
      }
    };

    let tabItemsEdit = [];
    tabItemsEdit.push({
      title: "PROF.",
      dataIndex: "prof",
      key: "prof",
      render: (_: any, record: any) => {
        return (
          <span>
            {
              profArr.find(
                (e_: any) =>
                  e_.id ===
                  matiereArr.find((e_: any) => e_.id === record.matiere)?.prof
              )?.nom
            }
          </span>
        );
      },
    });
    tabItemsEdit.push({
      title: "MATIERE",
      dataIndex: "matiere",
      key: "matiere",
      render: (_: any, record: any) => {
        return (
          <span>
            {matiereArr.find((e_: any) => e_.id === record.matiere)?.des}
          </span>
        );
      },
    });
    tabItemsEdit.push({
      title: "HORAIRE",
      dataIndex: "horaire",
      key: "horaire",
      width: 200,
      align: "right",
      render: (_: any, record: any) => {
        return (
          <span>
            {record.hr_deb} - {record.hr_fin}
          </span>
        );
      },
    });
    tabItemsEdit.push({
      title: "STATISTIQUE",
      dataIndex: "stat_",
      key: "stat_",
      width: 200,
      align: "right",
      // sorter: (a: any, b: any) => a[`nom`] - b[`nom`],
      render: (_: any, record: any) => {
        const data = record.control;
        return data && !showBt[`${record.id}`] ? (
          <span>
            <Tag style={{ fontSize: 16 }} color="orange">
              {Object.values(data).filter((e: any) => e?.pres === "R").length}{" "}
              Ret.
            </Tag>
            <Tag style={{ fontSize: 16 }} color="red">
              {Object.values(data).filter((e: any) => e?.pres === "A").length}{" "}
              Abs.
            </Tag>
          </span>
        ) : null;
      },
    });
    setColumnsEdit(tabItemsEdit);

    let tabItems = [];
    tabItems.push({
      title: "JOUR",
      dataIndex: "jour",
      key: "jour",
      width: 200,
      render: (_: any, record: any) => {
        return (
          <div
            style={{
              textTransform: "uppercase",
              backgroundColor:
                moment(record.id).format("d") === "0"
                  ? "#FF000011"
                  : "#88888811",
              color:
                moment(record.id).format("d") === "6"
                  ? "darkorange"
                  : moment(record.id).format("d") === "0"
                  ? "firebrick"
                  : "#444",
            }}
          >
            {moment(record.id).format("DD ddd")}
          </div>
        );
      },
    });
    tabItems.push({
      title: "STATISTIQUE",
      dataIndex: "stat",
      key: "stat",
      render: (_: any, record: any) => {
        return (
          record.control && (
            <span>
              {record.control.retardIds.length > 0 && (
                <Tag style={{ fontSize: 16 }} color="orange">
                  {record.control.retardIds.length} Ret.
                </Tag>
              )}
              {record.control.absenceIds.length > 0 && (
                <Tag style={{ fontSize: 16 }} color="red">
                  {record.control.absenceIds.length} Abs.
                </Tag>
              )}
            </span>
          )
        );
      },
    });
    tabItems.push({
      title: "",
      dataIndex: "operation",
      key: "operation",
      width: 60,
      align: "center",
      render: (_: any, record: any) => {
        let edt__ = edtArr.filter(
          (e: any) =>
            e.jour === moment(record.id).format("d") &&
            matiereArr.some(
              (e_: any) =>
                e_.id === e.matiere && e_.classe === classeSelected?.id
            )
        );
        return edt__.length > 0 ? (
          <Button
            size="small"
            type="text"
            icon={<IdcardOutlined className={sty.icon} />}
            onClick={() => {
              parentRecord = record;
              setEditBulletin(true);
            }}
            // style={{ color: "#fff" }}
          >
            Contrôle
          </Button>
        ) : null;
      },
    });
    _.setColumns(tabItems);
  };

  const notes_ = useMemo(() => {
    if (!classeSelected) return;

    const calend_ = _.getDaysInMonth(dateSelected);
    let updatedCalendar = calend_;
    const { firstDay, lastDay } =
      _.getFirstAndLastDayOfMonthFromTimestamp(dateSelected);
    let rSwitch: any = {};
    const _dataWeb = [...dataWeb].filter(
      (e: any) =>
        // firstDay >= e.jour &&
        // e.jour <= lastDay &&
        e.classe === classeSelected.id
    );
    calend_.forEach((ii: any) => {
      const entry: any = _dataWeb.find((e: any) => e.jour === ii.id);
      if (entry) {
        rSwitch[`${entry.jour}`] = entry.control;
        const clonedEntry = { ...entry }; // Shallow clone is sufficient for this use case
        const calendarIndex = calend_.findIndex(
          (day: any) => day.id === clonedEntry.jour
        );
        if (calendarIndex !== -1) {
          const controlData = Object.values(clonedEntry.control) || [];
          let retardIds: string[] = [];
          let absenceIds: string[] = [];
          controlData.forEach((item: any) => {
            const elements = Object.values(item);
            elements.forEach((el: any) => {
              if (el.pres === "R" && !retardIds.includes(el.id))
                retardIds.push(el.id);
              if (el.pres === "A" && !absenceIds.includes(el.id))
                absenceIds.push(el.id);
            });
          });
          updatedCalendar[calendarIndex] = {
            ...updatedCalendar[calendarIndex],
            control: { retardIds, absenceIds },
            controlData,
          };
        }
      }
    });
    return { rSwitch, updatedCalendar };
    // setNotes(rSwitch);
    // setCalendar(updatedCalendar);

    //afficher control de pres. maj
  }, [dataWeb, classeSelected, dateSelected]);

  // useEffect(() => {
  //   return;
  //   if (!classeSelected) return;

  //   const calend_ = _.getDaysInMonth(dateSelected);
  //   let updatedCalendar = calend_;
  //   const { firstDay, lastDay } =
  //     _.getFirstAndLastDayOfMonthFromTimestamp(dateSelected);
  //   let rSwitch: any = {};
  //   const _dataWeb = dataWeb.filter(
  //     (e: any) =>
  //       // firstDay >= e.jour &&
  //       // e.jour <= lastDay &&
  //       e.classe === classeSelected?.id
  //   );
  //   calend_.forEach((ii: any) => {
  //     const entry: any = _dataWeb.find((e: any) => e.jour === ii.id);
  //     if (entry) {
  //       rSwitch[`${entry.jour}`] = entry.control;
  //       const clonedEntry = { ...entry }; // Shallow clone is sufficient for this use case
  //       const calendarIndex = calend_.findIndex(
  //         (day: any) => day.id === clonedEntry.jour
  //       );
  //       if (calendarIndex !== -1) {
  //         const controlData = Object.values(clonedEntry.control) || [];
  //         let retardIds: string[] = [];
  //         let absenceIds: string[] = [];
  //         controlData.forEach((item: any) => {
  //           const elements = Object.values(item);
  //           elements.forEach((el: any) => {
  //             if (el.pres === "R" && !retardIds.includes(el.id))
  //               retardIds.push(el.id);
  //             if (el.pres === "A" && !absenceIds.includes(el.id))
  //               absenceIds.push(el.id);
  //           });
  //         });
  //         updatedCalendar[calendarIndex] = {
  //           ...updatedCalendar[calendarIndex],
  //           control: { retardIds, absenceIds },
  //           controlData,
  //         };
  //       }
  //     }
  //   });

  //   // setNotes(rSwitch);
  //   // setCalendar(updatedCalendar);

  //   //afficher control de pres. maj
  // }, [dataWeb, classeSelected, dateSelected]);

  useEffect(() => {
    if (!notes_) return;
    if (!classeSelected) return;
    setCalendar(notes_.updatedCalendar);
    setNotes(notes_.rSwitch);

    if (parentRecord) {
      let edtRes = [];

      let edt__ = edtArr.filter(
        (e: any) =>
          e.jour === moment(parentRecord.id).format("d") &&
          matiereArr.some(
            (e_: any) => e_.id === e.matiere && e_.classe === classeSelected?.id
          )
      );
      for (let k = 0; k < edt__.length; k++) {
        const e = edt__[k];
        let control_ = notes_.rSwitch?.[`${parentRecord.id}`] || null;
        control_ &&
          (control_ = Object.values(notes_.rSwitch[`${parentRecord.id}`])?.[k]);
        edtRes.push({
          ...e,
          control: control_,
        });
      }

      setEdt_(edtRes);
      // setCalendar(notes_.updatedCalendar);
    }
  }, [notes_]);

  useEffect(() => {
    if (!parentRecord || !classeSelected) return;

    let edtRes = [];

    let edt__ = edtArr.filter(
      (e: any) =>
        e.jour === moment(parentRecord.id).format("d") &&
        matiereArr.some(
          (e_: any) => e_.id === e.matiere && e_.classe === classeSelected.id
        )
    );
    for (let k = 0; k < edt__.length; k++) {
      const e = edt__[k];
      let control_ = parentRecord?.controlData || null;
      control_ && (control_ = control_?.[k]);
      edtRes.push({
        ...e,
        control: control_,
      });
    }
    setEdt_(edtRes);
  }, [parentRecord]);

  useEffect(() => {
    init();
  }, [parentRecord]);

  return (
    <React.Fragment>
      <Layout className="site-layout">
        <Content style={{ backgroundColor: "#fff" }}>
          <Header style={{ paddingRight: 30, paddingLeft: 30, height: 60 }}>
            <Flex
              wrap
              style={{
                width: "100%",
                height: 60,
                margin: 0,
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Space style={{ color: "#fff" }}>
                {!editBulletin && (
                  <span style={{ color: "#fff" }}>
                    <UserOutlined /> {user.user_nomcomplet}
                  </span>
                )}
                {editBulletin && (
                  <Button
                    size="large"
                    type="text"
                    icon={<ArrowLeftOutlined className={sty.icon} />}
                    onClick={() => {
                      setEditBulletin(null);
                    }}
                    style={{ color: "#fff" }}
                  >
                    Fermer
                  </Button>
                )}
              </Space>
              {editBulletin && parentRecord ? (
                <span
                  style={{ color: "#fff" }}
                >{`Control de Présence : ${moment(parentRecord?.id).format(
                  "dddd DD MMM YYYY"
                )}, ${classeSelected?.des}`}</span>
              ) : (
                <Space style={{ color: "#fff" }}>
                  
                  <SwitchPeriod
                    dateSelected={dateSelected}
                    setDateSelected={setDateSelected}
                  />
                  <SwitchFilter classeArr={classeArr} />
                  <SwitchYear />
                </Space>
              )}
            </Flex>
          </Header>

          {classeSelected ? (
            <>
              {edtArr.filter((e: any) =>
                matiereArr.some(
                  (e_: any) =>
                    e_.id === e.matiere && e_.classe === classeSelected?.id
                )
              ).length === 0 ? (
                <Alert
                  showIcon
                  message="Aucun Emploi du temps"
                  description="Pour gérer les présences, il faut mettre à jour l'emploi du temps de la classe"
                  style={{ margin: 30 }}
                  // type="error"
                />
              ) : (
                <>
                  {!editBulletin && (
                    <Table
                      size="small"
                      style={{ marginLeft: 30 }}
                      pagination={false}
                      columns={_.columns}
                      dataSource={calendar}
                    />
                  )}

                  {editBulletin && parentRecord && (
                    <Table
                      style={{ marginLeft: 30 }}
                      scroll={{ y: _.height - 100 }}
                      size="small"
                      pagination={false}
                      columns={columnsEdit}
                      dataSource={edt_ as any[]}
                      expandable={{
                        expandedRowRender,
                        defaultExpandedRowKeys: ["0"],
                      }}
                    />
                  )}
                </>
              )}
            </>
          ) : (
            <Alert
              showIcon
              message="Aucune classe sélectionnée"
              description="Pour gérer les présences, il faut sélectionner une classe"
              style={{ margin: 30 }}
              // type="error"
            />
          )}
        </Content>
      </Layout>
    </React.Fragment>
  );
}

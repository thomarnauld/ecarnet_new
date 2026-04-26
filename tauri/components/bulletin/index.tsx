import {
  ArrowLeftOutlined,
  CheckOutlined,
  CopyOutlined,
  MenuOutlined,
  PrinterOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Font, StyleSheet } from "@react-pdf/renderer";
import {
  Button,
  Dropdown,
  Flex,
  Form,
  InputNumber,
  Layout,
  MenuProps,
  Space,
  Table,
  TableColumnsType,
  Tooltip,
} from "antd";
import sty from "../../styles/admin.module.css";

import moment from "moment";
import "moment/locale/fr"; // without this line it didn't work
moment.locale("fr");

import React, { useEffect, useState } from "react";
const { Header, Content } = Layout;

import { eleveType } from "../../helpers/type";
import { SwitchYear } from "../all";
import { DocPdf } from "./docpdf";
import useBulletin from "./hook";

type UserScores = { [key: string]: number };

// let notes: any = {};
let matiereArrFiltered: any = null;
let datos: any = null;
let classeRecord: any;
let parentRecord: any;
let keySelected: any;
const decoupageDes: any = {
  trimestre1: "1er TRIMESTRE",
  trimestre2: "2e TRIMESTRE",
  trimestre3: "3e TRIMESTRE",
  semestre1: "1er SEMESTRE",
  semestre2: "2er SEMESTRE",
  annee1: "ANNUEL",
};

Font.register({
  family: "Roboto",
  fonts: [
    {
      src: "./Roboto/Roboto-Regular.ttf",
      fontStyle: "normal",
      fontWeight: 400,
    },
    { src: "./Roboto/Roboto-Bold.ttf", fontStyle: "normal", fontWeight: 700 },
  ],
});

export default function Bulletin({ user, module, form_data }: any) {
  const [form] = Form.useForm();
  const {
    _,
    dataWeb,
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
    presenceArr,
    site_code,
  } = useBulletin({
    form,
    module,
    user,
    form_data,
  });

  const [notes, setNotes] = useState<any>({});
  const [showPdf, setShowPdf] = useState<any>(null);
  const [showBt, setShowBt] = useState<any>({});
  const [apprenantData, setApprenantData] = useState<eleveType[]>([]);

  const chgNotes = (e: number, rec_: string, rec__: string, type: string) => {
    let notes_ = JSON.parse(JSON.stringify(notes));
    // Ensure notes_[keySelected] is initialized
    if (!notes_[keySelected]) notes_[keySelected] = {};
    let notes_app = notes_[keySelected][`${rec_}`];
    !notes_app && (notes_app = notes_[keySelected][`${rec_}`] = {});
    let matiere_app = notes_[keySelected][`${rec_}`][`${rec__}`];
    !matiere_app &&
      (notes_[keySelected][`${rec_}`][`${rec__}`] = {
        classe: 0,
        compo: 0,
        date: Date.now(),
      });
    notes_[keySelected][`${rec_}`][`${rec__}`][`${type}`] = e;
    notes_[keySelected][`${rec_}`][`${rec__}`][`user`] = {
      id: user.id,
      user_nomcomplet: user.user_nomcomplet,
    };
    notes_[keySelected][`${rec_}`][`${rec__}`][`date`] = Date.now();
    // notes = notes_;
    setNotes(notes_);
    setShowBt((prevShowBt: any) => ({
      // ...prevShowBt,
      [`${rec_}`]: true,
    }));
  };

  const expandedRowRender = (record: any, i: any) => {
    const parentRecord_ = record;

    const columns: TableColumnsType<any> = [
      {
        title: "Matière; Coef.",
        dataIndex: "matiere",
        key: "matiere",
        onHeaderCell: () => ({
          style: { color: "#1a1a1a", backgroundColor: "#0083cd11" },
        }),
        render: (_: any, record: any) => (
          <React.Fragment>
            {record.des}; {record.coef}
          </React.Fragment>
        ),
      },

      {
        title: "Prof.",
        dataIndex: "prof",
        key: "prof",
        onHeaderCell: () => ({
          style: { color: "#1a1a1a", backgroundColor: "#0083cd11" },
        }),
        render: (_: any, record: any) => (
          <React.Fragment>
            {profArr.find((e: any) => e.id === record.prof)?.nom}
          </React.Fragment>
        ),
      },

      {
        title: "Note Générale /20",
        dataIndex: "rang",
        key: "rang",
        width: 200,
        onHeaderCell: () => ({
          style: { color: "#1a1a1a", backgroundColor: "#0083cd11" },
        }),
        render: (_: any, record: any) => {
          return (
            <React.Fragment>
              <span style={{}}>
                {datos?.result?.[`${parentRecord_?.id}`]?.[`${keySelected}`]?.[
                  `lessons`
                ]?.[`${record.id}`]?.toFixed(2)}{" "}
                <span style={{ color: "#0083cd" }}>
                  {
                    datos?.rank?.[`${keySelected}`]?.[`lessons`]?.[
                      `${record.id}`
                    ]?.[`${parentRecord_?.id}`]
                  }
                  e
                </span>
              </span>
            </React.Fragment>
          );
        },
      },

      {
        title: "Note Classe /20 (Moy.)",
        dataIndex: "prof",
        key: "prof",
        width: 200,
        onHeaderCell: () => ({
          style: { color: "#1a1a1a", backgroundColor: "#0083cd11" },
        }),
        render: (_: any, record: any) => {
          return (
            <React.Fragment>
              <InputNumber
                type="number"
                // min={0}
                max={20}
                style={{ width: "100%", margin: 0 }}
                onChange={(e) =>
                  chgNotes(e, parentRecord_.id, record.id, "classe")
                }
                // disabled={modalData.operation === "supprimer"}
                value={
                  notes?.[keySelected]?.[`${parentRecord_.id}`]?.[
                    `${record.id}`
                  ]
                    ? notes?.[keySelected]?.[`${parentRecord_.id}`]?.[
                        `${record.id}`
                      ][`classe`]
                    : null
                }
                variant="filled"
                size="small"
              />
            </React.Fragment>
          );
        },
      },
      {
        title: "Note Compo. /20",
        dataIndex: "compo",
        key: "compo",
        width: 200,
        onHeaderCell: () => ({
          style: { color: "#1a1a1a", backgroundColor: "#0083cd11" },
        }),
        render: (_: any, record: any) => (
          <React.Fragment>
            <InputNumber
              type="number"
              // min={0}
              max={20}
              style={{ width: "100%", margin: 0 }}
              onChange={(e) =>
                chgNotes(e, parentRecord_.id, record.id, "compo")
              }
              // disabled={modalData.operation === "supprimer"}
              value={
                notes?.[keySelected]?.[`${parentRecord_.id}`]?.[`${record.id}`]
                  ? notes?.[keySelected]?.[`${parentRecord_.id}`]?.[
                      `${record.id}`
                    ][`compo`]
                  : null
              }
              variant="filled"
              size="small"
            />
          </React.Fragment>
        ),
      },
      {
        title: "Date",
        dataIndex: "_date",
        key: "_date",
        align: "right",
        width: 200,
        onHeaderCell: () => ({
          style: { color: "#1a1a1a", backgroundColor: "#0083cd11" },
        }),
        sorter: (a: any, b: any) => a[`date`] - b[`date`],
        render: (_: any, record: any) => (
          <span>
            {notes?.[`${parentRecord_.id}`]?.[`${record.id}`] && (
              <Tooltip title={record?.user?.user_nomcomplet}>
                {moment(
                  notes?.[`${parentRecord_.id}`]?.[`${record.id}`].date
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
        dataSource={matiereArr.filter(
          (e) => e.classe === parentRecord_?.classe
        )}
        pagination={false}
        summary={(record_: any) => (
          <Table.Summary fixed="bottom">
            <Table.Summary.Row>
              <Table.Summary.Cell index={1} colSpan={4}></Table.Summary.Cell>
              <Table.Summary.Cell index={2} colSpan={1} align={"right"}>
                {showBt[`${record.id}`] && (
                  <Button
                    onClick={() => {
                      // return;
                      let get_app_notes =
                        notes[`${keySelected}`][`${record.id}`];
                      updTable(
                        {
                          [`notes.${keySelected}`]: get_app_notes,
                          updated: Date.now(),
                        },
                        record.id
                      );
                      let showBt_ = { ...showBt };
                      delete showBt_[`${record.id}`];
                      setShowBt(showBt_);
                    }}
                    size="large"
                    type="primary"
                    // disabled={sending}
                    htmlType="submit"
                    icon={<CheckOutlined className={sty.icon} />}
                  >
                    {`Valider2`}
                  </Button>
                )}
              </Table.Summary.Cell>
            </Table.Summary.Row>
          </Table.Summary>
        )}
      />
    );
  };

  const retrieveItems = (record: any) => {
    parentRecord = record;

    let decoupageList: MenuProps["items"] = [];
    record.decoupage === "Trimestre" &&
      (decoupageList = [
        {
          key: "trimestre1",
          label: "1er TRIMESTRE",
          icon: <CopyOutlined className={sty.icon} />,
          disabled: user.role < 3 ? true : false,
        },
        {
          key: "trimestre2",
          label: "2e TRIMESTRE",
          icon: <CopyOutlined className={sty.icon} />,
          disabled: user.role < 3 ? true : false,
        },
        {
          key: "trimestre3",
          label: "3e TRIMESTRE",
          icon: <CopyOutlined className={sty.icon} />,
          disabled: user.role < 3 ? true : false,
        },
      ]);
    record.decoupage === "Semestre" &&
      (decoupageList = [
        {
          key: "semestre1",
          label: "1e SEMESTRE",
          icon: <CopyOutlined className={sty.icon} />,
          disabled: user.role < 3 ? true : false,
        },
        {
          key: "semestre2",
          label: "2e SEMESTRE",
          icon: <CopyOutlined className={sty.icon} />,
          disabled: user.role < 3 ? true : false,
        },
      ]);
    record.decoupage === "Annuel" &&
      (decoupageList = [
        {
          key: "annee1",
          label: "ANNUEL",
          icon: <CopyOutlined className={sty.icon} />,
          disabled: user.role < 3 ? true : false,
        },
      ]);
    const items: MenuProps["items"] = [...decoupageList];

    return items;
  };

  const init = async () => {
    const __onClick: MenuProps["onClick"] = ({ key }) => {
      keySelected = key;
      //retrieve notes
      let notes_ = JSON.parse(JSON.stringify(notes));
      for (let i_ = 0; i_ < eleveArr.length; i_++) {
        const el_ = eleveArr[i_];
        const el_notes = el_?.notes;
        if (el_notes) {
          //retrieve notes du decoupage
          !notes_?.[key] && (notes_[key] = {});
          const el_notes_decoupage = el_notes[`${key}`];
          el_notes_decoupage && (notes_[key][`${el_.id}`] = el_notes_decoupage);
        }
      }
      setNotes(notes_);

      if (
        [
          "trimestre1",
          "trimestre2",
          "trimestre3",
          "semestre1",
          "semestre2",
          "annee1",
        ].includes(key)
      ) {
        setEditBulletin({ parentRecord, decoupage: key });
        return;
      }
    };

    let tabItems = [];
    tabItems.push({
      title: "Classe",
      dataIndex: "des",
      key: "des",
      render: (_: any, record: any) => <span>{record.des}</span>,
    });

    tabItems.push({
      title: "Découpage",
      dataIndex: "decoupage",
      key: "decoupage",
      render: (_: any, record: any) => {
        return (
          <span>
            {
              [
                { value: "Trimestre", label: "Trimestre" },
                { value: "Semestre", label: "Semestre" },
                { value: "Annuel", label: "Annuel" },
              ].find((_e) => _e.value === record.decoupage)?.value
            }
          </span>
        );
      },
    });

    tabItems.push({
      title: "Effectif",
      dataIndex: "operation",
      key: "operation",
      width: 200,
      align: "right",
      render: (_: any, record: any) => (
        <span>
          {eleveArr.filter((e: any) => e.classe === record.id).length | 0}
        </span>
      ),
    });

    tabItems.push({
      title: "",
      dataIndex: "operation",
      key: "operation",
      width: 60,
      align: "center",
      render: (_: any, record: any) => {
        return (
          <Dropdown
            menu={{ items: retrieveItems(record), onClick: __onClick }}
            trigger={["click"]}
          >
            <a
              onMouseEnter={() => {
                classeRecord = record;
                parentRecord = record;
              }}
              onClick={(e) => {
                classeRecord = record;
                parentRecord = record;
                e.preventDefault();
              }}
            >
              {matiereArr.some((e) => e.classe === record.id) && (
                <MenuOutlined className={sty.icon} />
              )}
            </a>
          </Dropdown>
        );
      },
    });

    _.setColumns(tabItems);

    let tabItemsEdit = [];

    tabItemsEdit.push({
      title: "Nom & Prénom.s",
      dataIndex: "nom",
      key: "nom",
      showSorterTooltip: false,
      sorter: (a: any, b: any) => a[`nom`] - b[`nom`],
      render: (_: any, record: any) => {
        return (
          <span>
            {record.nom} {record.pren}
          </span>
        );
      },
    });

    tabItemsEdit.push({
      title: "Moy. Générale",
      dataIndex: "moy",
      key: "moy",
      width: 200,
      render: (_: any, record: any) => {
        return (
          <span>
            {datos?.result?.[`${record?.id}`]?.[`${keySelected}`]?.[
              `general`
            ]?.toFixed(2)}
            <span style={{ color: "#0083cd" }}>
              {" "}
              {datos?.rank?.[`${keySelected}`]?.[`general`]?.[`${record?.id}`]}e
            </span>
          </span>
        );
      },
    });

    tabItemsEdit.push({
      title: "Moy. Classe",
      dataIndex: "moy",
      key: "moy",
      width: 200,
      render: (_: any, record: any) => {
        return (
          <span>
            {datos?.result?.[`${record?.id}`]?.[`${keySelected}`]?.[
              `classe`
            ]?.toFixed(2)}
            <span style={{ color: "#0083cd" }}>
              {" "}
              {datos?.rank?.[`${keySelected}`]?.[`classe`]?.[`${record?.id}`]}e
            </span>
          </span>
        );
      },
    });

    tabItemsEdit.push({
      title: "Moy. Compo.",
      dataIndex: "moy",
      key: "moy",
      width: 200,
      // sorter: (a: any, b: any) => a[`nom`] - b[`nom`],
      render: (_: any, record: any) => {
        return (
          <span>
            {datos?.result?.[`${record?.id}`]?.[`${keySelected}`]?.[
              `compo`
            ]?.toFixed(2)}
            <span style={{ color: "#0083cd" }}>
              {" "}
              {datos?.rank?.[`${keySelected}`]?.[`compo`]?.[`${record?.id}`]}e
            </span>
          </span>
        );
      },
    });

    tabItemsEdit.push({
      title: "",
      dataIndex: "operation",
      key: "operation",
      width: 200,
      align: "right",
      render: (_: any, record: any) => (
        <Button
          size="small"
          type="text"
          icon={<PrinterOutlined className={sty.icon} />}
          onClick={() => {
            const presenceArr_ = presenceArr.filter(
              (e) => e.classe === record.classe
            );
            let presenceList_ = [];
            for (let i = 0; i < presenceArr_.length; i++) {
              const e: any = presenceArr_[i];
              presenceList_.push({
                hr_deb: e.hr_deb,
                hr_fin: e.hr_fin,
                control: Object.values(e.control).reduce(
                  (acc: any, cur: any) => {
                    return cur[`${record.id}`]
                      ? (acc = cur[`${record.id}`].pres)
                      : null;
                  },
                  []
                ),
              });
            }
            setShowPdf({
              record,
              parentRecord,
              matiereArrFiltered,
              profArr,
              classeArr,
              eleveArr,
              site_code,
              keySelected,
              datos,
              presenceList: presenceList_.filter((e) => e.control),
            });
          }}
          // style={{ color: "#fff" }}
        >
          Etat
        </Button>
      ),
    });

    setColumnsEdit(tabItemsEdit);
  };

  function getRanks(data: UserScores): { [key: string]: number } {
    // Convert the object into an array of [key, value] pairs
    const entries = Object.entries(data);

    // Sort the array based on the scores in descending order
    const sortedEntries = entries.sort((a, b) => b[1] - a[1]);

    // Create a new object to store the ranks
    const ranks: { [key: string]: number } = {};
    let currentRank = 1;

    // Assign ranks to each user, considering ties
    sortedEntries.forEach(([user, score], index) => {
      if (index > 0 && score < sortedEntries[index - 1][1]) {
        currentRank = index + 1;
      }
      ranks[user] = currentRank;
    });

    return ranks;
  }

  function calculatePeriodData(data: any, coef: any, periodArr: string[]) {
    const result: any = {};
    const rank: any = {};
    const coef_ = Object.values(coef);
    const sumCoef: any = coef_.reduce((acc: any, cur: any) => {
      return (acc = acc + cur);
    }, 0);

    for (const student of Object.keys(data)) {
      result[student] = {};

      for (const period of periodArr) {
        const lessons = data[student][period];
        const classeScores: number[] = [];
        const compoScores: number[] = [];

        result[student][period] = {
          classe: 0,
          compo: 0,
          general: 0,
          lessons: {},
        };

        for (const lesson of Object.keys(coef)) {
          const classeScore = lessons[lesson].classe * coef[lesson];
          const compoScore = lessons[lesson].compo * coef[lesson];

          classeScores.push(classeScore);
          compoScores.push(compoScore);

          result[student][period].lessons[lesson] =
            (lessons[lesson].classe + lessons[lesson].compo) / 2;
        }

        result[student][period].classe = calculateAverage(
          classeScores,
          sumCoef
        );
        result[student][period].compo = calculateAverage(compoScores, sumCoef);
        result[student][period].general =
          (result[student][period].classe + result[student][period].compo) / 2;
      }
    }
    const resultEntries = Object.entries(result);

    for (const period of periodArr) {
      rank[period] = {};
      const compoRank = resultEntries.reduce(
        (acc: any, cur: any) =>
          (acc = { ...acc, [cur[0]]: cur[1][period].compo }),
        {}
      );
      const classeRank = resultEntries.reduce(
        (acc: any, cur: any) =>
          (acc = { ...acc, [cur[0]]: cur[1][period].classe }),
        {}
      );
      const generalRank = resultEntries.reduce(
        (acc: any, cur: any) =>
          (acc = { ...acc, [cur[0]]: cur[1][period].general }),
        {}
      );

      rank[period].lessons = {};
      for (const lesson of Object.keys(coef)) {
        const lr = resultEntries.reduce(
          (acc: any, cur: any) =>
            (acc = { ...acc, [cur[0]]: cur[1][period]?.lessons?.[lesson] }),
          {}
        );
        rank[period].lessons[lesson] = getRanks(lr);
      }
      rank[period].compo = getRanks(compoRank);
      rank[period].classe = getRanks(classeRank);
      rank[period].general = getRanks(generalRank);
    }

    return { result, rank };
  }

  function calculateAverage(scores: number[], sumCoef: any) {
    return scores.reduce((sum, score) => sum + score, 0) / sumCoef;
  }

  useEffect(() => {
    if (!classeRecord) return;
    if (!parentRecord) return;

    let matiere_ = matiereArr.reduce(
      (acc: any, cur: any) =>
        (acc = { ...acc, [`${cur.id}`]: { compo: 0, classe: 0 } }),
      {}
    );

    let decoupage: any;

    switch (classeRecord?.decoupage) {
      case "Trimestre":
        decoupage = ["trimestre1", "trimestre2", "trimestre3"];

        break;
      case "Semestre":
        decoupage = ["semestre1", "semestre2"];

        break;
      case "Annuel":
        decoupage = ["annee1"];

        break;

      default:
        break;
    }

    let eleveArr_ = [...dataWeb].filter(
      (e: any) => e.classe === classeRecord.id
    );
    let resEleve: any = {};
    for (let i = 0; i < eleveArr_.length; i++) {
      const e: any = eleveArr_[i];
      let res_: any = {};
      for (let j = 0; j < decoupage.length; j++) {
        const de_ = decoupage[j];
        const not_ = e.notes?.[de_];
        typeof not_ === "object"
          ? (res_[de_] = { ...matiere_, ...not_ })
          : (res_[de_] = { ...matiere_ });
      }
      resEleve[`${e.id}`] = res_;
    }

    matiereArrFiltered = matiereArr.filter(
      (e) => e.classe === parentRecord?.id
    );

    const coeficient = matiereArrFiltered.reduce(
      (acc: any, cur: any) => (acc = { ...acc, [`${cur.id}`]: cur.coef }),
      {}
    );

    datos = calculatePeriodData(resEleve, coeficient, decoupage);
    setApprenantData(eleveArr.filter((e: any) => e.classe === parentRecord.id));
  }, [dataWeb, parentRecord, keySelected]);

  useEffect(() => {
    init();
  }, []);

  return (
    <React.Fragment>
      <Layout className="site-layout">
        <Content style={{ backgroundColor: "#fff" }}>
          <Header
            style={{
              paddingRight: 30,
              paddingLeft: 30,
              height: 60,
              color: "#fff",
            }}
          >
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
                      setShowPdf(null);
                    }}
                    style={{ color: "#fff" }}
                  >
                    Fermer
                  </Button>
                )}
              </Space>

              {editBulletin ? (
                <span>
                  {
                    classeArr.find(
                      (e: any) => e.id === editBulletin?.parentRecord?.id
                    )?.des
                  }{" "}
                  : {decoupageDes[`${editBulletin?.decoupage}`]}
                </span>
              ) : (
                <Space style={{ color: "#fff" }}>
                  <SwitchYear />
                </Space>
              )}
            </Flex>
          </Header>

          {showPdf && <DocPdf height={_.height} showPdf={showPdf} />}

          {!editBulletin && !showPdf && (
            <Table
              style={{ marginLeft: 30 }}
              scroll={{ y: _.height - 100 }}
              size="small"
              pagination={false}
              columns={_.columns}
              dataSource={classeArr as any[]}
            />
          )}

          {editBulletin && !showPdf && (
            <Table
              style={{ marginLeft: 30 }}
              scroll={{ y: _.height - 100 }}
              size="small"
              pagination={false}
              columns={columnsEdit}
              dataSource={apprenantData}
              expandable={{ expandedRowRender, defaultExpandedRowKeys: ["0"] }}
            />
          )}
        </Content>
      </Layout>
    </React.Fragment>
  );
}

const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#fff",
  },
  section: {
    // marginHorizontal: 40,
    // padding: 10,
    // flexGrow: 1,
  },
  cel0: {
    width: 170,
    minHeight: 14,
    borderBottom: 1,
    borderRight: 1,
    borderColor: "#777",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingHorizontal: 3,
  },
  cel1: {
    width: 62,
    minHeight: 14,
    borderBottom: 1,
    borderRight: 1,
    borderColor: "#777",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-end",
    paddingHorizontal: 3,
  },
  cel1_: {
    width: 62,
    minHeight: 14,
    borderBottom: 1,
    borderColor: "#777",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-end",
    paddingHorizontal: 3,
  },
  cel2: {
    width: 30,
    minHeight: 14,
    borderBottom: 1,
    borderRight: 1,
    borderColor: "#777",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-end",
    paddingHorizontal: 3,
  },
  separation: {
    width: 387,
    height: 14,
    backgroundColor: "#eee",
    borderBottom: 1,
    borderRight: 1,
    borderColor: "#777",
    flexDirection: "row",
  },
});

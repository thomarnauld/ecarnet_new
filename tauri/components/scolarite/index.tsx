import {
  ArrowLeftOutlined,
  CheckOutlined,
  DeleteOutlined,
  MenuOutlined,
  PlusOutlined,
  PrinterOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Font } from "@react-pdf/renderer";
import {
  Badge,
  Button,
  Dropdown,
  Flex,
  Form,
  FormProps,
  Input,
  InputNumber,
  Layout,
  MenuProps,
  Modal,
  Space,
  Table,
  TableColumnsType,
  Tooltip,
} from "antd";

import moment from "moment";
import "moment/locale/fr"; // without this line it didn't work
moment.locale("fr");

import React, { useEffect, useState } from "react";
import sty from "../../styles/admin.module.css";
const { Header, Content } = Layout;

import { classeType, eleveType } from "../../helpers/type";
import { SwitchFilter, SwitchYear } from "../all";
import useScolarite from "./hook";
import { RecuPdf } from "./recupdf";
import { SituationPdf } from "./situationpdf";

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

export default function Scolarite({
  user,
  module,
  form_data,
  mode,
}: {
  user: any;
  module: any;
  form_data: any;
  mode: "scolarite" | "inscription";
}) {
  console.log("sco module", module);
  console.log("sco form_data", form_data);
  const [form] = Form.useForm();
  const {
    _,
    classeSelected,
    updTable,
    showBulletin,
    setShowBulletin,
    openModal,
    setOpenModal,
    modalData,
    setModalData,
    classeArr,
    eleveArr,
    mvtArr,
    info,
  } = useScolarite({
    form,
    module,
    user,
    form_data,
    mode,
  });

  const [showSituation, setShowSituation] = useState(false);
  const [parentRecord, setParentRecord] = useState<any>(null);
  const [scolariteRecord, setScolariteRecord] = useState<any>(null);

  const showModal = (data: any) => {
    setModalData(data);
    setOpenModal(true);
  };

  const expandedRowRender = (record: any, i: any) => {
    console.log("sco record", record);
    const items_: MenuProps["items"] = [
      {
        key: "etat",
        label: "ETAT",
        icon: <PrinterOutlined className={sty.icon} />,
        disabled: user.pv < 2 ? true : false,
      },
      {
        key: "supprimer",
        label: "SUPPRIMER",
        style: {
          color: !scolariteRecord
            ? "red"
            : !scolariteRecord.etat
            ? "gray"
            : "red",
        },
        icon: <DeleteOutlined className={sty.icon} />,
        disabled: user.pv < 3 ? true : false,
      },
    ];

    const onClick_: MenuProps["onClick"] = ({ key }) => {
      setParentRecord(record);
      if (key === "supprimer" && scolariteRecord.etat) {
        const totalPaye = Object.values(record[`${mode}`]).reduce(
          (acc: number, cur: any) => (acc = cur.etat ? cur.montant + acc : acc),
          0
        );
        const classe = classeArr.find((e: any) => e.id === record.classe);
        classe &&
          showModal({
            titre: "Paiement de scolarité : ",
            classe: classe,
            reste: classe[`${mode}`] - totalPaye,
            data: record,
            operation: "supprimer",
          });
      }
      if (key === "etat") {
        setShowBulletin(true);
      }
    };

    const columns: TableColumnsType<any> = [
      {
        title: "Commentaire",
        dataIndex: "commentaire",
        key: "commentaire",
        render: (__: any, record: any) => (
          <React.Fragment>{record?.commentaire}</React.Fragment>
        ),
      },
      {
        title: "Détails Paiement FCFA",
        dataIndex: "montant",
        key: "montant",
        width: 200,
        align: "right",
        render: (__: any, record: any) => (
          <React.Fragment>
            <span
              style={{ textDecoration: !record.etat ? "line-through" : "none" }}
            >
              {record?.montant ? _.thousand_separator(record?.montant) : ""}
            </span>
          </React.Fragment>
        ),
      },
      {
        title: "Date",
        dataIndex: "_date",
        key: "_date",
        align: "right",
        width: 200,
        showSorterTooltip: false,
        sorter: (a: any, b: any) => a[`date`] - b[`date`],
        render: (__: any, record: any) => (
          <Tooltip
            title={` ${
              record.date !== record.updated
                ? `maj ${moment(record.updated).format("DD MMM YY HH:mm")},`
                : ``
            } ${record?.user?.user_nomcomplet}`}
          >
            <Badge
              status={record.date !== record.updated ? "error" : "default"}
              text={moment(record.date).format("DD MMM YY HH:mm")}
            />
          </Tooltip>
        ),
      },
      {
        title: "",
        dataIndex: "menu_",
        key: "menu_",
        align: "center",
        width: 60,
        render: (__: any, record: any) => {
          return (
            <Dropdown
              menu={{ items: items_, onClick: onClick_ }}
              trigger={["click"]}
            >
              <a
                onMouseEnter={() => {
                  setScolariteRecord(record);
                }}
                onClick={(e) => {
                  setScolariteRecord(record);
                  e.preventDefault();
                }}
              >
                <MenuOutlined className={sty.icon} />
              </a>
            </Dropdown>
          );
        },
      },
    ];

    const data: any = [];
    let array: any[] = []; // record.employe.filter((e: any) => e.emp_nom);
    for (let i = 0; i < array.length; ++i) {
      let elt = array[i];
      elt.key = i.toString();
      elt.article = ``;
      data.push(elt);
    }
    const totalPaye = Object.values(record[`${mode}`]).reduce(
      (acc: number, cur: any) => (acc = cur.etat ? cur.montant + acc : acc),
      0
    );
    const classe = classeArr.find((e: any) => e.id === record.classe);

    return (
      <Table
        size="small"
        columns={columns}
        dataSource={Object.values(record[`${mode}`])}
        pagination={false}
        summary={(record_: any) =>
          classe ? (
            <Table.Summary fixed="bottom">
              {classe[`${mode}`] - totalPaye > 0 && (
                <Table.Summary.Row>
                  <Table.Summary.Cell
                    index={1}
                    colSpan={2}
                  ></Table.Summary.Cell>
                  <Table.Summary.Cell index={2} colSpan={1} align={"right"}>
                    <Button
                      onClick={() => {
                        setScolariteRecord(null);
                        showModal({
                          titre: "Paiement de scolarité : ",
                          classe: classe,
                          reste: classe[`${mode}`] - totalPaye,
                          data: record,
                          operation: "ajouter",
                        });
                      }}
                      size="large"
                      type="primary"
                      htmlType="submit"
                      icon={<PlusOutlined className={sty.icon} />}
                    >
                      Paiement
                    </Button>
                  </Table.Summary.Cell>
                </Table.Summary.Row>
              )}
            </Table.Summary>
          ) : null
        }
      />
    );
  };

  const init = async () => {
    let tabItems = [];

    tabItems.push({
      title: "Nom",
      dataIndex: "nom",
      key: "nom",
      sorter: (a: any, b: any) => {
        if (a[`nom`] < b[`nom`]) return -1;
        if (a[`nom`] > b[`nom`]) return 1;
      },
      ..._.getColumnSearchProps_("nom"),
      render: (__: any, record: any) => {
        return <span>{record.nom}</span>;
      },
    });

    tabItems.push({
      title: "Prénom.s",
      dataIndex: "pren",
      key: "pren",
      sorter: (a: any, b: any) => {
        if (a[`pren`] < b[`pren`]) return -1;
        if (a[`pren`] > b[`pren`]) return 1;
      },
      ..._.getColumnSearchProps_("pren"),
      render: (__: any, record: any) => {
        return <span>{record.pren}</span>;
      },
    });

    tabItems.push({
      title: "Classe",
      dataIndex: "classe",
      key: "classe",
      render: (__: any, record: any) => {
        return (
          <span>{classeArr.find((e: any) => e.id === record.classe)?.des}</span>
        );
      },
    });

    tabItems.push({
      title: mode === "scolarite" ? "Scolarité FCFA" : "Inscription FCFA",
      dataIndex: "scolarite",
      key: "scolarite",
      align: "right",
      width: 200,
      render: (__: any, record: eleveType) => {
        return (
          <span>
            {_.thousand_separator(
              classeArr.find((e: classeType) => e.id === record.classe)?.[
                `${mode}`
              ]
            )}
          </span>
        );
      },
    });

    tabItems.push({
      title: "Paiement FCFA",
      dataIndex: "paiement_cumule",
      key: "paiement_cumule",
      align: "right",
      width: 200,
      render: (__: any, record: any) => {
        return <span> {_.thousand_separator(record[`total_${mode}`])} </span>;
      },
    });

    tabItems.push({
      title: "Reste FCFA",
      dataIndex: "reste",
      key: "reste",
      align: "right",
      width: 200,
      showSorterTooltip: false,
      sorter: (b: any, a: any) => {
        if (a[`total_${mode}`] < b[`total_${mode}`]) return -1;
        if (a[`total_${mode}`] > b[`total_${mode}`]) return 1;
      },
      render: (__: any, record: any) => {
        const sco = classeArr.find((e: classeType) => e.id === record.classe);
        const res_ = sco ? sco[`${mode}`] - record[`total_${mode}`] : 0;
        return <span>{_.thousand_separator(res_)}</span>;
      },
    });

    tabItems.push({
      title: "",
      dataIndex: "operation",
      key: "operation",
      width: 60,
      align: "center",
      render: () => null,
    });

    _.setColumns(tabItems);
  };

  const updTable_ = async (data: any, id: string, ope_: string) => {
    _.getFBTask({
      data,
      ope_,
      coll_: `client/${user.client}/data/${_.site_code}/caisse`,
      id_: id,
    });
  };

  const addCaisse = async (values: any) => {
    // if (operation === "ajouter") {
    let caisse_curr = 0;

    //get caisse courante
    const cc_: any = await _.getFBTask({
      data: {},
      ope_: "get",
      coll_: `client/${user.client}/data/${_.site_code}/current/`,
      id_: "caisse",
    });

    cc_.rep && (caisse_curr = cc_.res.montant);

    //date du jour
    let jour = moment().format("DD MMMM YYYY");

    //check si date est deja dans caisse?
    const { rep, res }: any = await _.getFBQuery({
      coll_: `client/${user.client}/data/${_.site_code}/caisse`,
      where_: [{ key: "jour", operator: "==", value: jour }],
    });

    if (rep) {
      //si jour dans caisse
      //autres
      const opeId = crypto.randomUUID();
      values.totale =
        res[0].totale +
        parseInt(values.mvt.mvt === "ENTREE" ? values.montant : 0);
      values.totals =
        res[0].totals -
        parseInt(values.mvt.mvt === "SORTIE" ? values.montant : 0);
      values.cloture =
        values.mvt.mvt === "SORTIE"
          ? caisse_curr - parseInt(values.montant)
          : caisse_curr + parseInt(values.montant);
      await updTable_(
        {
          totale: values.totale,
          totals: values.totals,
          cloture: values.cloture,
          updated: Date.now(),
          [`operation.${opeId}`]: {
            id: opeId,
            montant: parseInt(values.montant),
            commentaire: values.comment ? values.comment : "",
            etat: true,
            mvt: values.mvt,
            user: { id: user.id, user_nomcomplet: user.user_nomcomplet },
            date: Date.now(),
          },
        },
        res[0].id,
        "upd"
      );
      await _.getFBTask({
        data: { montant: values.cloture },
        ope_: "set",
        coll_: `client/${user.client}/data/${_.site_code}/current`,
        id_: "caisse",
      });
    } else {
      //si jour n'est pas dans caisse
      //alors creer jour
      values.jour = jour;
      //autres
      const opeId = crypto.randomUUID();
      values.ouverture = caisse_curr;
      values.totale =
        values.mvt.mvt === "ENTREE" ? parseInt(values.montant) : 0;
      values.totals =
        values.mvt.mvt === "SORTIE" ? -parseInt(values.montant) : 0;
      values.cloture =
        values.mvt.mvt === "SORTIE"
          ? caisse_curr - parseInt(values.montant)
          : caisse_curr + parseInt(values.montant);
      values.operation = {};
      values.operation[`${opeId}`] = {
        id: opeId,
        montant: parseInt(values.montant),
        commentaire: values.comment ? values.comment : "",
        etat: true,
        mvt: values.mvt,
        user: { id: user.id, user_nomcomplet: user.user_nomcomplet },
        date: Date.now(),
      };
      await _.getFBTask({
        data: { montant: values.cloture },
        ope_: "set",
        coll_: `client/${user.client}/data/${_.site_code}/current`,
        id_: "caisse",
      });
      delete values.mvt;
      delete values.montant;
      delete values.commentaire;
      await updTable_(values, values.id, "set");
      // _.operationFct({
      //   module,
      //   value: values,
      //   operation: "ajouter",
      //   form_data,
      // });
    }
    // }
    setOpenModal(false);
  };

  const onFinish__: FormProps<any>["onFinish"] = async (values) => {
    if (modalData.operation === "supprimer") {
      const totalPaye: any = Object.values(modalData.data[`${mode}`]).reduce(
        (acc: number, cur: any) => (acc = cur.etat ? cur.montant + acc : acc),
        0
      );
      updTable(
        {
          [`${mode}.${scolariteRecord.id}`]: {
            id: scolariteRecord.id,
            montant: parseInt(scolariteRecord.montant),
            restant: parseInt(scolariteRecord.restant),
            commentaire: values.comment ? values.comment : "",
            etat: false,
            user: { id: user.id, user_nomcomplet: user.user_nomcomplet },
            date: scolariteRecord.date,
            updated: Date.now(),
          },
          [`total_${mode}`]:
            parseInt(totalPaye) - parseInt(scolariteRecord.montant),
        },
        parentRecord.id
      );
      let date = Date.now();
      const id = crypto.randomUUID();
      values = {
        commentaire: values.comment ? values.comment : "",
        date: Date.now(),
        deleted: false,
        id: id,
        key: id,
        montant: parseInt(scolariteRecord.montant),
        mvt: {
          des: `Suppression ${mode}, ${modalData?.data?.nom} ${modalData?.data?.pren} (${modalData?.classe?.des})`,
          id: mode,
          key: mode,
          mvt: "SORTIE",
        },
        updated: date,
        user: { id: user.id, user_nomcomplet: user.user_nomcomplet },
      };
      addCaisse(values);
      // setOpenModal(false);
      // return;
    } else if (modalData.operation === "ajouter") {
      const totalPaye: any = Object.values(modalData.data[`${mode}`]).reduce(
        (acc: number, cur: any) => (acc = cur.etat ? cur.montant + acc : acc),
        0
      );
      const fraisInscription = modalData.classe[`${mode}`];
      const paiementId = crypto.randomUUID();
      await updTable(
        {
          [`${mode}.${paiementId}`]: {
            id: paiementId,
            montant: parseInt(values.montant),
            restant:
              parseInt(fraisInscription) -
              (parseInt(totalPaye) + parseInt(values.montant)),
            commentaire: values.comment ? values.comment : "",
            etat: true,
            user: { id: user.id, user_nomcomplet: user.user_nomcomplet },
            date: Date.now(),
          },
          updated: Date.now(),
          [`total_${mode}`]: parseInt(totalPaye) + parseInt(values.montant),
        },
        modalData.data.id
      );
      let date = Date.now();
      const id = crypto.randomUUID();
      values = {
        commentaire: values.comment ? values.comment : "",
        date: Date.now(),
        deleted: false,
        id: id,
        key: id,
        montant: parseInt(values.montant),
        mvt: {
          des: `Paiement ${mode}, ${modalData?.data?.nom} ${modalData?.data?.pren} (${modalData?.classe?.des})`,
          id: mode,
          key: mode,
          mvt: "ENTREE",
        },
        updated: date,
        user: { id: user.id, user_nomcomplet: user.user_nomcomplet },
      };
      addCaisse(values);
    }
  };

  useEffect(() => {
    init();
  }, []);

  return (
    <React.Fragment>
      <Layout className="site-layout">
        <Content className={sty.content}>
          <Header className={sty.header}>
            <Flex wrap className={sty.header_flex}>
              <Space style={{ color: "#fff" }}>
                {showBulletin || showSituation ? (
                  <Button
                    size="large"
                    type="text"
                    icon={<ArrowLeftOutlined className={sty.icon} />}
                    onClick={() => {
                      setShowBulletin(null);
                      setShowSituation(false);
                    }}
                    style={{ color: "#fff" }}
                  >
                    Fermer
                  </Button>
                ) : (
                  <span style={{ color: "#fff" }}>
                    <UserOutlined /> {user.user_nomcomplet}
                  </span>
                )}
              </Space>

              <Space style={{ color: "#fff" }}>
                {!showBulletin && !showSituation && (
                  <React.Fragment>
                    <Tooltip title={"Situation des paiements"}>
                      <Button
                        size="large"
                        type="text"
                        icon={<PrinterOutlined className={sty.icon} />}
                        onClick={() => {
                          setShowSituation(true);
                        }}
                        style={{ color: "#fff", backgroundColor: "darkgreen" }}
                      >
                        Etat
                      </Button>
                    </Tooltip>
                    <SwitchFilter classeArr={classeArr} />
                    <SwitchYear />
                  </React.Fragment>
                )}
              </Space>
            </Flex>
          </Header>

          {showSituation && (
            <SituationPdf
              mode={mode}
              info={info}
              parentRecord={parentRecord}
              scolariteRecord={scolariteRecord}
              classe={classeArr}
              eleve={eleveArr}
              height={_.height}
              thousand_separator={_.thousand_separator}
              user={user}
            />
          )}

          {showBulletin && (
            <RecuPdf
              mode={mode}
              info={info}
              parentRecord={parentRecord}
              scolariteRecord={scolariteRecord}
              classe={classeArr.find((e: any) => e.id === parentRecord.classe)}
              height={_.height}
              thousand_separator={_.thousand_separator}
              user={user}
            />
          )}

          {!showBulletin && !showSituation && (
            <Table
              style={{ marginLeft: 30 }}
              scroll={{ y: _.height - 100 }}
              size="small"
              pagination={false}
              columns={_.columns}
              dataSource={
                classeSelected
                  ? eleveArr.filter((e) => e.classe === classeSelected.id)
                  : eleveArr
              }
              expandable={{ expandedRowRender, defaultExpandedRowKeys: ["0"] }}
            />
          )}

          <Modal
            title={`${
              modalData.operation === "supprimer" ? "SUPPRIMER" : "PAIEMENT"
            } FRAIS ${mode === "inscription" ? "D'INSCRIPTION" : "SCOLAIRE"}`}
            open={openModal}
            width={400}
            onOk={async () => {
              setTimeout(() => {
                setOpenModal(false);
              }, 2000);
            }}
            footer={false}
            onCancel={() => setOpenModal(false)}
            destroyOnClose={true}
          >
            <br />
            <p>Classe : {modalData?.classe?.des}</p>
            <p>
              Apprenant :{" "}
              {modalData && `${modalData?.data?.nom} ${modalData?.data?.pren}`}
            </p>
            <p>
              Reste à Payer :{" "}
              {modalData && `${_.thousand_separator(modalData?.reste)} FCFA`}
            </p>
            <br />
            <Form onFinish={onFinish__} name="form" layout="vertical">
              <Form.Item
                label={`Montant FCFA`}
                name="montant"
                rules={[
                  modalData.operation === "ajouter"
                    ? {
                        required: true,
                        validator: (_: any, value: any) => {
                          if (!value)
                            return Promise.reject(new Error("Champ incorrect"));
                          if (value > modalData?.reste)
                            return Promise.reject(
                              new Error("Le montant restant est excédé")
                            );
                          return Promise.resolve();
                        },
                      }
                    : {},
                ]}
              >
                <InputNumber
                  type="number"
                  min={1}
                  style={{ width: "100%" }}
                  disabled={modalData.operation === "supprimer"}
                  defaultValue={
                    modalData.operation === "supprimer" && scolariteRecord
                      ? scolariteRecord?.montant
                      : null
                  }
                  variant="filled"
                  size="large"
                />
              </Form.Item>
              <Form.Item
                label={`Commentaire`}
                name="comment"
                rules={[
                  {
                    required: modalData.operation === "supprimer",
                    message: "Champ incorrect",
                  },
                ]}
              >
                {modalData.operation === "ajouter" && (
                  <Input.TextArea
                    style={{ width: "100%" }}
                    rows={4}
                    variant="filled"
                    size="large"
                  />
                )}
                {modalData.operation === "supprimer" && (
                  <Input.TextArea
                    style={{ width: "100%" }}
                    rows={4}
                    variant="filled"
                    size="large"
                    disabled={!scolariteRecord.etat}
                  />
                )}
              </Form.Item>
              <Form.Item
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "flex-end",
                }}
              >
                <Button
                  icon={<ArrowLeftOutlined />}
                  key="back"
                  style={{ marginRight: 10 }}
                  onClick={() => setOpenModal(false)}
                  size={"large"}
                >
                  Annuler
                </Button>
                {modalData.operation === "supprimer" && (
                  <Button
                    icon={<CheckOutlined />}
                    size={"large"}
                    type={"primary"}
                    disabled={!scolariteRecord.etat}
                    danger
                    htmlType="submit"
                  >
                    Supprimer
                  </Button>
                )}
                {modalData.operation === "ajouter" && (
                  <Button
                    icon={<CheckOutlined />}
                    size={"large"}
                    type={"primary"}
                    htmlType="submit"
                  >
                    Valider
                  </Button>
                )}
              </Form.Item>
            </Form>
          </Modal>
        </Content>
      </Layout>
    </React.Fragment>
  );
}

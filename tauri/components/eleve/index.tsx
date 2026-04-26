import {
  ArrowLeftOutlined,
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  MenuOutlined,
  PlusOutlined,
  PrinterOutlined,
  UserOutlined,
} from "@ant-design/icons";
import {
  Alert,
  Button,
  Dropdown,
  Flex,
  Form,
  Layout,
  MenuProps,
  Space,
  Table,
  Tag,
  Tooltip,
} from "antd";
import React, { useEffect, useState } from "react";
import sty from "../../styles/admin.module.css";
const { Header, Content } = Layout;

import { profil } from "../../helpers/tools";
import { cells, Drawer_, SwitchFilter, SwitchYear } from "../all";
import { CartePdf } from "./cartepdf";
import useEleve from "./hook";

let parentRecord: any;

export default function Eleve({ user, module, form_data }: any) {
  const [showBulletin, setShowBulletin] = useState<any>(null);
  const [form] = Form.useForm();
  const {
    _,
    info,
    dataSelect,
    classeSelected,
    classeArr,
    profArr,
    dataWeb,
    recordSelected,
    setRecordSelected,
    operation,
    setOperation,
    onFinish,
  } = useEleve({
    form,
    module,
    user,
    form_data,
  });

  const init = async () => {
    const items: MenuProps["items"] = [
      {
        key: "etat",
        label: "ETAT",
        icon: <PrinterOutlined style={{ fontSize: 20 }} />,
        disabled: user.role < 3 ? true : false,
      },
      {
        key: "afficher",
        label: "AFFICHER",
        icon: <EyeOutlined style={{ fontSize: 20 }} />,
        disabled: user.role < 3 ? true : false,
      },
      {
        key: "modifier",
        label: "MODIFIER",
        icon: <EditOutlined style={{ fontSize: 20 }} />,
        disabled: user.role < 3 ? true : false,
      },
      {
        key: "supprimer",
        label: "SUPPRIMER",
        style: { color: "red" },
        icon: <DeleteOutlined style={{ fontSize: 20, color: "red" }} />,
        disabled: user.role < 3 ? true : false,
      },
    ];
    const onClick: MenuProps["onClick"] = async ({ key }) => {
      if (key === "etat") {
        const qrcode_ = await _.generate_qrcode_base64(parentRecord.matricule);
        const info_ = info?.logo?.[0]?.url
          ? await _.generate_image_base64(info?.logo?.[0]?.url)
          : null;
        const profil_ = parentRecord?.logo?.[0]?.url
          ? await _.generate_image_base64(parentRecord?.logo?.[0]?.url)
          : null;

        setShowBulletin({
          matricule: _.thousand_separator(parentRecord.matricule, 4, "-"),
          parentRecord,
          qrcode: qrcode_?.rep ? qrcode_?.url : null,
          profil: profil_?.rep ? profil_?.url : profil,
          info: info_?.rep ? info_?.url : null,
          info_: info,
          classe: classeArr.find((e) => e.id === parentRecord.classe),
        });
      } else setOperation(key);
    };
    let tabItems = [];
    const cell_ = cells({
      form_data,
      _result: dataSelect,
      getColumnSearchProps: _.getColumnSearchProps_,
      thousand_separator: _.thousand_separator,
    });

    tabItems = [...cell_];
    tabItems.unshift({
      title: "Statut",
      dataIndex: "statut",
      key: "statut",
      render: (_: any, record: any) => {
        return (
          <div style={{ display: "flex" }}>
            <Tooltip
              title={`Sexe ${record.sexe === "M" ? "Masculin" : "Féminin"}`}
            >
              <Tag style={{ fontSize: 16 }} color="geekblue">
                {record.sexe}
              </Tag>
            </Tooltip>
            {record.nouveau && (
              <Tooltip title={record.sexe === "M" ? "Nouveau" : "Nouvelle"}>
                <Tag style={{ fontSize: 16 }} color="green-inverse">
                  N
                </Tag>
              </Tooltip>
            )}
            {record.doublan && (
              <Tooltip title={record.sexe === "M" ? "Doublan" : "Doublante"}>
                <Tag style={{ fontSize: 16 }} color="geekblue-inverse">
                  D
                </Tag>
              </Tooltip>
            )}
            {record.abandon && (
              <Tooltip title="Abandon">
                <Tag style={{ fontSize: 16 }} color="red-inverse">
                  A
                </Tag>
              </Tooltip>
            )}
          </div>
        );
      },
    });
    tabItems.push({
      title: "",
      dataIndex: "operation",
      key: "operation",
      width: 60,
      align: "center",
      render: (_: any, record: any) => (
        <Dropdown menu={{ items, onClick }} trigger={["click"]}>
          <a
            onMouseEnter={() => {
              setOperation("");
              setRecordSelected(record);
              parentRecord = record;
            }}
            onClick={(e) => {
              e.preventDefault();
              setOperation("");
              setRecordSelected(record);
              parentRecord = record;
            }}
          >
            <MenuOutlined className={sty.icon} />
          </a>
        </Dropdown>
      ),
    });
    _.setColumns(tabItems);
  };

  useEffect(() => {
    if (!dataSelect) return;
    init();
  }, [dataSelect]);

  return (
    <React.Fragment>
      <Layout className="site-layout">
        <Content className={sty.content}>
          <Header className={sty.header}>
            <Flex wrap className={sty.header_flex}>
              <Space style={{ color: "#fff" }}>
                {!showBulletin && (
                  <span style={{ color: "#fff" }}>
                    <UserOutlined /> {user.user_nomcomplet}
                  </span>
                )}
                {showBulletin && (
                  <Button
                    size="large"
                    type="text"
                    icon={<ArrowLeftOutlined className={sty.icon} />}
                    onClick={() => {
                      setShowBulletin(null);
                    }}
                    style={{ color: "#fff" }}
                  >
                    Fermer
                  </Button>
                )}
              </Space>
              {!showBulletin && (
                <Space style={{ color: "#fff" }}>
                  <SwitchFilter classeArr={classeArr} />
                  <SwitchYear />
                  {classeArr.length > 0 && (
                    <Tooltip title={"Ajouter élève"}>
                      <Button
                        size="large"
                        icon={<PlusOutlined className={sty.icon} />}
                        type="text"
                        style={{ color: "white", backgroundColor: "#0083cd" }}
                        onClick={() => {
                          classeSelected &&
                            form.setFieldsValue({ classe: classeSelected.id });
                          setOperation("ajouter");
                          setRecordSelected({});
                          _.setOpen(true);
                        }}
                      />
                    </Tooltip>
                  )}
                </Space>
              )}
            </Flex>
          </Header>

          {classeArr.length === 0 && (
            <Alert
              showIcon
              message="Aucune classe enregistrée"
              description="Pour gérer les matières, il faut ajouter une classe"
              style={{ margin: 30 }}
              // type="error"
            />
          )}

          {showBulletin ? (
            <CartePdf data={showBulletin} height={_.height} />
          ) : (
            <Table
              style={{ marginLeft: 30 }}
              scroll={{ y: _.height - 110 }}
              size="small"
              pagination={false}
              columns={_.columns}
              dataSource={
                classeSelected
                  ? dataWeb.filter((d: any) => d.classe === classeSelected.id)
                  : dataWeb
              }
            />
          )}

          <Drawer_
            form_data={form_data}
            form={form}
            module={module}
            operation={operation}
            onFinish={onFinish}
            recordSelected={recordSelected}
            _={_}
          />
        </Content>
      </Layout>
    </React.Fragment>
  );
}

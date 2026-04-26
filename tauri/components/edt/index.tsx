import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  MenuOutlined,
  PlusOutlined,
  UserOutlined,
} from "@ant-design/icons";
import {
  Alert,
  Button,
  Col,
  Dropdown,
  Flex,
  Form,
  Layout,
  MenuProps,
  Row,
  Space,
  Tooltip,
  Typography
} from "antd";
import React, { useEffect } from "react";
const { Header, Content } = Layout;
const { Paragraph } = Typography;

import sty from "../../styles/admin.module.css";
import { cells, Drawer_, SwitchFilter, SwitchYear } from "../all";
import useEdt from "./hook";

const days_ = [
  { id: "1", jr: "Lundi" },
  { id: "2", jr: "Mardi" },
  { id: "3", jr: "Mercredi" },
  { id: "4", jr: "Jeudi" },
  { id: "5", jr: "Vendredi" },
  { id: "6", jr: "Samedi" },
  { id: "0", jr: "Dimanche" },
];

export default function Edt({ user, module, form_data }: any) {
  const [form] = Form.useForm();
  const {
    _,
    site_code,
    dataSelect,
    classeSelected,
    classeArr,
    profArr,
    matiereArr,
    dataWeb,
    setRecordSelected,
    operation,
    setOperation,
    onFinish,
  } = useEdt({
    form,
    module,
    user,
    form_data,
  });

  const init = async () => {
    const items: MenuProps["items"] = [
      {
        key: "afficher",
        label: "AFFICHER",
        icon: <EyeOutlined className={sty.icon} />,
      },
      {
        key: "modifier",
        label: "MODIFIER",
        icon: <EditOutlined className={sty.icon} />,
        disabled: user.pv < 3,
      },
      {
        key: "supprimer",
        label: "SUPPRIMER",
        style: { color: "red" },
        icon: <DeleteOutlined style={{ fontSize: 20, color: "red" }} />,
        disabled: user.pv < 4,
      },
    ];

    const onClick: MenuProps["onClick"] = ({ key }) => {
      setOperation(key);
    };

    let tabItems = [];
    const cell_ = cells({
      form_data,
      _result: {
        matiere: dataSelect.matiere.filter(
          (e_: any) => e_.classe === classeSelected?.id
        ),
      },
      getColumnSearchProps: _.getColumnSearchProps_,
      thousand_separator: _.thousand_separator,
    });

    tabItems = [...cell_];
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
            }}
            onClick={(e) => {
              e.preventDefault();
              setOperation("");
              setRecordSelected(record);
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
    if (!classeSelected) return;
    init();
  }, [dataSelect, classeSelected]);

  return (
    <React.Fragment>
      <Layout className="site-layout">
        <Content className={sty.content}>
          <Header className={sty.header}>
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
                <span style={{ color: "#fff" }}>
                  <UserOutlined /> {user.user_nomcomplet}
                </span>
              </Space>

              <Space style={{ color: "#fff" }}>
                <SwitchFilter classeArr={classeArr} />
                <SwitchYear />
                {classeArr.length > 0 && profArr.length > 0 && (
                  <Tooltip title={"Ajouter EDT"}>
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
            </Flex>
          </Header>

          {!classeSelected ? (
            <Alert
              showIcon
              message="Aucune classe sélectionnée"
              description="Pour gérer l'emploi du temps, il faut sélectionner une classe"
              style={{ margin: 30 }}
              // type="error"
            />
          ) : (
            <div style={{ display: "flex", flexDirection: "column" }}>
              <Row
                justify="center"
                align={"middle"}
                style={{ width: "100%", textAlign: "center" }}
              >
                {days_.map((_e, _i) => (
                  <Col
                    key={_i.toString()}
                    style={{
                      borderWidth: 1,
                      paddingTop: 10,
                      paddingBottom: 10,
                      marginLeft: 5,
                      marginRight: 5,
                      marginBottom: 10,
                      backgroundColor: "#fccb0033",
                      boxShadow:
                        "rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 5px -2px",
                    }}
                    span={3}
                  >
                    {_e.jr}
                  </Col>
                ))}
              </Row>
              <Row
                justify="center"
                align={"top"}
                style={{ width: "100%", textAlign: "center" }}
              >
                {matiereArr.length > 0 &&
                  profArr.length > 0 &&
                  days_.map((_e, _i) => (
                    <Col
                      key={_i.toString()}
                      span={3}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        marginLeft: 5,
                        marginRight: 5,
                      }}
                    >
                      {[...dataWeb]
                        .filter((e_: any) => e_.jour === _e.id)
                        .map((__e: any, __i: number) => (
                          <div
                            style={{
                              backgroundColor: `${_.stringToColor(
                                matiereArr.find(
                                  (_u: any) => _u.id === __e.matiere
                                )?.des
                              )}33`,
                              borderWidth: 5,
                              borderColor: `${_.stringToColor(
                                matiereArr.find(
                                  (_u: any) => _u.id === __e.matiere
                                )?.des
                              )}55`,
                              borderTopStyle: "solid",
                              padding: 10,
                              // borderRadius: 16,
                              rotate: "-1deg",
                              boxShadow:
                                "rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 5px -2px",
                              marginBottom: 10,
                            }}
                            key={__i.toString()}
                          >
                            <Paragraph
                              ellipsis={{ rows: 1 }}
                              style={{ margin: 0 }}
                            >
                              {__e.hr_deb} - {__e.hr_fin}
                            </Paragraph>
                            <Paragraph
                              ellipsis={{ rows: 1 }}
                              style={{ margin: 0 }}
                            >
                              <Tooltip
                                title={
                                  matiereArr.find(
                                    (_u: any) => _u.id === __e.matiere
                                  )?.des
                                }
                              >
                                <span style={{ fontWeight: "bold" }}>
                                  {
                                    matiereArr.find(
                                      (_u: any) => _u.id === __e.matiere
                                    )?.des
                                  }
                                </span>
                              </Tooltip>
                            </Paragraph>
                            <Paragraph
                              ellipsis={{ rows: 1 }}
                              style={{ margin: 0 }}
                            >
                              <Tooltip
                                title={
                                  profArr.find(
                                    (_u: any) =>
                                      _u.id ===
                                      matiereArr.find(
                                        (_u: any) => _u.id === __e.matiere
                                      )?.prof
                                  )?.nom
                                }
                              >
                                {
                                  profArr.find(
                                    (_u: any) =>
                                      _u.id ===
                                      matiereArr.find(
                                        (_u: any) => _u.id === __e.matiere
                                      )?.prof
                                  )?.nom
                                }
                              </Tooltip>
                            </Paragraph>
                            <div
                              style={{
                                display: "flex",
                                marginTop: 10,
                                flexDirection: "row",
                                justifyContent: "center",
                                alignItems: "center",
                              }}
                            >
                              <div
                                onMouseEnter={() => {
                                  setOperation("");
                                  setRecordSelected(__e);
                                }}
                                onClick={() => {
                                  setRecordSelected(__e);
                                  setOperation("modifier");
                                }}
                                style={{ marginRight: 6, cursor: "pointer" }}
                              >
                                <EditOutlined className={sty.icon} />
                              </div>
                              <div
                                onMouseEnter={() => {
                                  setOperation("");
                                  setRecordSelected(__e);
                                }}
                                onClick={() => {
                                  setRecordSelected(__e);
                                  setOperation("supprimer");
                                }}
                                style={{ marginLeft: 6, cursor: "pointer" }}
                              >
                                <DeleteOutlined
                                  style={{ fontSize: 20, color: "red" }}
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                    </Col>
                  ))}
              </Row>
            </div>
          )}

          {classeSelected && dataSelect && (
            <Drawer_
              form_data={form_data}
              form={form}
              module={module}
              operation={operation}
              onFinish={onFinish}
              dataSelect_={{
                matiere: dataSelect.matiere.filter(
                  (e_: any) => e_.classe === classeSelected.id
                ),
              }}
              _={_}
            />
          )}
        </Content>
      </Layout>
    </React.Fragment>
  );
}

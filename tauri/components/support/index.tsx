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
  Dropdown,
  Flex,
  Form,
  Layout,
  MenuProps,
  Space,
  Table,
  Tooltip
} from "antd";
import React, { useEffect } from "react";
import sty from "../../styles/admin.module.css";
const { Header, Content } = Layout;

import { cells, Drawer_, MenuDefault } from "../all";
import useSupport from "./hook";

export default function Support({ user, module, form_data }: any) {
  const [form] = Form.useForm();
  const {
    _,
    classeArr,
    dataSelect,
    dataWeb,
    recordSelected,
    setRecordSelected,
    operation,
    setOperation,
    onFinish,
  } = useSupport({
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
        disabled: false,
      },
      {
        key: "supprimer",
        label: "SUPPRIMER",
        style: { color: "red" },
        icon: <DeleteOutlined style={{ fontSize: 20, color: "red" }} />,
        disabled: false,
      },
    ];

    const onClick: MenuProps["onClick"] = ({ key }) => {
      setOperation(key);
    };

    let tabItems = [];
    const cell_ = cells({
      form_data,
      _result: _.dataSelect,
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
      render: (__: any, record: any) => (
        <Dropdown
          menu={{ items: MenuDefault(user), onClick }}
          trigger={["click"]}
        >
          <a
            onMouseEnter={() => {
              setOperation("");
              setRecordSelected(record);
            }}
            onClick={(e) => {
              setOperation("");
              setRecordSelected(record);
              e.preventDefault();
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
                <span style={{ color: "#fff" }}>
                  <UserOutlined /> {user.user_nomcomplet}
                </span>
              </Space>
              <Space>
                <Tooltip title={"Ajouter support de cours"}>
                  <Button
                    size="large"
                    icon={<PlusOutlined className={sty.icon} />}
                    type="text"
                    style={{ color: "white", backgroundColor: "#0083cd" }}
                    onClick={() => {
                      setOperation("ajouter");
                      setRecordSelected({});
                      _.setOpen(true);
                    }}
                  />
                </Tooltip>
              </Space>
            </Flex>
          </Header>

          {classeArr.length === 0 ? (
            <Alert
              showIcon
              message="Aucune classe enregistrée"
              description="Pour gérer les supports de cours, il faut ajouter une classe"
              style={{ margin: 30 }}
              // type="error"
            />
          ) : (
            <Table
              scroll={{ y: _.height - 100 }}
              style={{ marginLeft: 30 }}
              size="small"
              pagination={false}
              columns={_.columns}
              dataSource={dataWeb as any[]}
            />
          )}

          {dataSelect && (
            <Drawer_
              form_data={form_data}
              form={form}
              module={module}
              operation={operation}
              onFinish={onFinish}
              recordSelected={recordSelected}
              _={_}
            />
          )}
        </Content>
      </Layout>
    </React.Fragment>
  );
}

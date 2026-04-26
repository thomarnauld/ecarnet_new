import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  MenuOutlined,
  PlusOutlined,
  UserOutlined,
} from "@ant-design/icons";
import {
  Button,
  Dropdown,
  Flex,
  Form,
  Layout,
  MenuProps,
  Space,
  Table,
  Tooltip,
} from "antd";
import React, { useEffect } from "react";
import sty from "../../styles/admin.module.css";
const { Header, Content } = Layout;

import { cells, Drawer_, MenuDefault, SwitchYear } from "../all";
import useAnnee from "./hook";

export default function Annee({ user, module, form_data }: any) {
  const [form] = Form.useForm();
  const {
    _,
    dataSelect,
    siteArr,
    recordSelected,
    setRecordSelected,
    operation,
    setOperation,
    onFinish,
  } = useAnnee({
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
    init();
  }, []);

  return (
    <React.Fragment>
      <Layout className="site-layout">
        <Content style={{ backgroundColor: "#fff" }}>
          <Header className={sty.header}>
            <Flex wrap className={sty.header_flex}>
              <Space style={{ color: "#fff" }}>
                <span style={{ color: "#fff" }}>
                  <UserOutlined /> {user.user_nomcomplet}
                </span>
              </Space>

              <Space style={{ color: "#fff" }}>
                <SwitchYear />
                <Tooltip title={"Ajouter année scolaire"}>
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

          <Table
            scroll={{ y: _.height - 110 }}
            style={{ marginLeft: 30 }}
            size="small"
            pagination={false}
            columns={_.columns}
            dataSource={siteArr as any[]}
          />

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

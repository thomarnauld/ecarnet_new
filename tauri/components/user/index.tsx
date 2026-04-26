import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  MenuOutlined,
  PlusOutlined,
  UserOutlined,
} from "@ant-design/icons";
import {
  Dropdown,
  Flex,
  FloatButton,
  Form,
  Layout,
  MenuProps,
  Space,
  Table,
} from "antd";
import React, { useEffect, useState } from "react";
import sty from "../../styles/admin.module.css";
const { Header, Content } = Layout;

import { cells, Drawer_, MenuDefault } from "../all";
import useUser from "./hook";

export default function User({ user, module, form_data }: any) {
  const [form] = Form.useForm();
  const {
    _,
    privilegeArr,
    site,
    dataWeb,
    recordSelected,
    setRecordSelected,
    operation,
    setOperation,
    onFinish,
  } = useUser({
    form,
    module,
    user,
    form_data,
  });

  const [dataSelect] = useState({ site: site, privilege: privilegeArr });

  // console.log("dataWeb", dataWeb);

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
      _result: dataSelect,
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
            </Flex>
          </Header>

          <FloatButton
            onClick={() => {
              setOperation("ajouter");
              setRecordSelected({});
              _.setOpen(true);
            }}
            icon={<PlusOutlined className={sty.icon} />}
            type="primary"
            tooltip={<div>Ajouter Opération Caisse</div>}
          />

          <Table
            scroll={{ y: _.height - 100 }}
            style={{ marginLeft: 30 }}
            size="small"
            pagination={false}
            columns={_.columns}
            dataSource={dataWeb as any[]}
          />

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

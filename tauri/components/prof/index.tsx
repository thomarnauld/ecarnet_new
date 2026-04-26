import { MenuOutlined, PlusOutlined, UserOutlined } from "@ant-design/icons";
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
import useProf from "./hook";

export default function Prof({ user, module, form_data }: any) {
  const [form] = Form.useForm();
  const { _, dataWeb, setRecordSelected, operation, setOperation, onFinish } =
    useProf({
      form,
      module,
      user,
      form_data,
    });

  const init = async () => {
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
      render: (_: any, record: any) => (
        <Dropdown
          menu={{ items: MenuDefault(user), onClick: onClick }}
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
        <Content className={sty.content}>
          <Header className={sty.header}>
            <Flex wrap className={sty.header_flex}>
              <Space style={{ color: "#fff" }}>
                <span style={{ color: "#fff" }}>
                  <UserOutlined /> {user.user_nomcomplet}
                </span>
              </Space>

              <Space style={{ color: "#fff" }}>
                <SwitchYear />
                <Tooltip title={"Ajouter prof"}>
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
            style={{ marginLeft: 30 }}
            scroll={{ y: _.height - 100 }}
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
            _={_}
          />
        </Content>
      </Layout>
    </React.Fragment>
  );
}

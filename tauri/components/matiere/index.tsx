import { MenuOutlined, PlusOutlined, UserOutlined } from "@ant-design/icons";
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
  Tooltip,
} from "antd";
import React, { useEffect } from "react";
import sty from "../../styles/admin.module.css";
const { Header, Content } = Layout;

import { cells, Drawer_, MenuDefault, SwitchFilter, SwitchYear } from "../all";
import useMatiere from "./hook";

export default function Matiere({ user, module, form_data }: any) {
  const [form] = Form.useForm();
  const {
    _,
    dataSelect,
    classeSelected,
    classeArr,
    profArr,
    dataWeb,
    setRecordSelected,
    operation,
    setOperation,
    onFinish,
  } = useMatiere({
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
      render: (_: any, record: any) => (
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
    init();
  }, [dataSelect]);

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
                <SwitchFilter classeArr={classeArr} />
                <SwitchYear />
                {classeArr.length > 0 && profArr.length > 0 && (
                  <Tooltip title={"Ajouter matière"}>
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

          {classeArr.length === 0 && (
            <Alert
              showIcon
              message="Aucune classe enregistrée"
              description="Pour gérer les matières, il faut ajouter une classe"
              style={{ margin: 30 }}
              // type="error"
            />
          )}

          {profArr.length === 0 && (
            <Alert
              showIcon
              message="Aucun prof. enregistré"
              description="Pour gérer les matières, il faut ajouter un prof."
              style={{ margin: 30 }}
              // type="error"
            />
          )}

          {classeArr.length > 0 && profArr.length > 0 && (
            <Table
              style={{ marginLeft: 30 }}
              scroll={{ y: _.height - 100 }}
              size="small"
              pagination={false}
              columns={_.columns}
              dataSource={dataWeb as any[]}
            />
          )}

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

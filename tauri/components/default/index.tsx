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
import { cells, Drawer_, SwitchYear } from "../all";
import useDefault from "./hook";
const { Header, Content } = Layout;

export default function Default({ data, user, site, module, form_data }: any) {
  const [form] = Form.useForm();
  const {
    _,
    dataSelect,
    dataWeb,
    recordSelected,
    setRecordSelected,
    operation,
    setOperation,
    onFinish,
  } = useDefault({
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
        icon: <EyeOutlined style={{ fontSize: 20 }} />,
        disabled: user.pv < 3,
      },
      {
        key: "modifier",
        label: "MODIFIER",
        icon: <EditOutlined style={{ fontSize: 20 }} />,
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
        <Dropdown menu={{ items, onClick }} trigger={["click"]}>
          <a
            onMouseEnter={() => {
              setOperation("");
              setRecordSelected(record);
            }}
            onClick={(e) => {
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
                <Tooltip title={`Ajouter ${module}`}>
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

          {dataSelect && (
            <Table
              style={{ marginLeft: 30 }}
              scroll={{ y: _.height - 100 }}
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

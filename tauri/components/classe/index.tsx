import { MenuOutlined, PlusOutlined, UserOutlined } from "@ant-design/icons";
import {
  Badge,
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

import moment from "moment";
import "moment/locale/fr"; // without this line it didn't work
import React, { useEffect } from "react";
const { Header, Content } = Layout;
moment.locale("fr");

import sty from "../../styles/admin.module.css";
import { cells, Drawer_, MenuDefault, SwitchYear } from "../all";
import useClasse from "./hook";

export default function Classe({ user, module, form_data }: any) {
  const [form] = Form.useForm();
  const {
    _,
    dataWeb,
    setRecordSelected,
    operation,
    setOperation,
    onFinish,
    dataSelect,
  } = useClasse({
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
      title: "Effectif",
      dataIndex: "operation",
      key: "operation",
      width: 100,
      align: "right",
      render: (_: any, record: any) => (
        <span>
          {_?.eleveArr.filter((e: any) => e.classe === record.id).length | 0}
        </span>
      ),
    });

    tabItems.push({
      title: "Date",
      dataIndex: "date",
      key: "date",
      align: "right",
      width: 200,
      showSorterTooltip: false,
      sorter: (a: any, b: any) => a[`date`] - b[`date`],
      render: (_: any, record: any) => (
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
    });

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
                <Tooltip title={"Ajouter classe"}>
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
            // scroll={{ y: _.height - 100 }}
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

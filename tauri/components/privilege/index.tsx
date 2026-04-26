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
  Tag,
  Tooltip
} from "antd";
import React, { useEffect } from "react";
import sty from "../../styles/admin.module.css";
const { Header, Content } = Layout;

import { cells, Drawer_, MenuDefault } from "../all";
import usePrivilege from "./hook";

export default function Privilege({ user, module, form_data }: any) {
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
  } = usePrivilege({
    form,
    module,
    user,
    form_data,
  });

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
      _result: _.dataSelect,
      getColumnSearchProps: _.getColumnSearchProps_,
      thousand_separator: _.thousand_separator,
    });

    tabItems = [...cell_];
    tabItems.push({
      title: "Permissions",
      dataIndex: "operation",
      key: "operation",
      // width: 60,
      // align: "center",
      render: (_: any, record: any) => (
        <span>
          <Tag style={{ fontSize: 16, margin: 4 }} color="green">
            annee :{" "}
            {record.annee.map((e: any, i: number) => (
              <span
                style={{ color: "#444" }}
                key={i.toString()}
              >{` ${e}, `}</span>
            ))}
          </Tag>
          <br />
          <Tag style={{ fontSize: 16, margin: 4 }} color="green">
            classe :{" "}
            {record.classe.map((e: any, i: number) => (
              <span
                style={{ color: "#444" }}
                key={i.toString()}
              >{` ${e}, `}</span>
            ))}
          </Tag>
          <br />
          <Tag style={{ fontSize: 16, margin: 4 }} color="green">
            prof :{" "}
            {record.prof.map((e: any, i: number) => (
              <span
                style={{ color: "#444" }}
                key={i.toString()}
              >{` ${e}, `}</span>
            ))}
          </Tag>
          <br />
          <Tag style={{ fontSize: 16, margin: 4 }} color="green">
            matiere :{" "}
            {record.matiere.map((e: any, i: number) => (
              <span
                style={{ color: "#444" }}
                key={i.toString()}
              >{` ${e}, `}</span>
            ))}
          </Tag>
          <br />
          <Tag style={{ fontSize: 16, margin: 4 }} color="green">
            eleve :{" "}
            {record.eleve.map((e: any, i: number) => (
              <span
                style={{ color: "#444" }}
                key={i.toString()}
              >{` ${e}, `}</span>
            ))}
          </Tag>
          <br />
          <Tag style={{ fontSize: 16, margin: 4 }} color="green">
            scolarite :{" "}
            {record.scolarite.map((e: any, i: number) => (
              <span
                style={{ color: "#444" }}
                key={i.toString()}
              >{` ${e}, `}</span>
            ))}
          </Tag>
          <br />
          <Tag style={{ fontSize: 16, margin: 4 }} color="green">
            inscription :{" "}
            {record.inscription.map((e: any, i: number) => (
              <span
                style={{ color: "#444" }}
                key={i.toString()}
              >{` ${e}, `}</span>
            ))}
          </Tag>
          <br />
          <Tag style={{ fontSize: 16, margin: 4 }} color="green">
            presence :{" "}
            {record.presence.map((e: any, i: number) => (
              <span
                style={{ color: "#444" }}
                key={i.toString()}
              >{` ${e}, `}</span>
            ))}
          </Tag>
          <br />
          <Tag style={{ fontSize: 16, margin: 4 }} color="green">
            edt :{" "}
            {record.edt.map((e: any, i: number) => (
              <span
                style={{ color: "#444" }}
                key={i.toString()}
              >{` ${e}, `}</span>
            ))}
          </Tag>
          <br />
          <Tag style={{ fontSize: 16, margin: 4 }} color="green">
            fourniture :{" "}
            {record.fourniture.map((e: any, i: number) => (
              <span
                style={{ color: "#444" }}
                key={i.toString()}
              >{` ${e}, `}</span>
            ))}
          </Tag>
          <br />
          <Tag style={{ fontSize: 16, margin: 4 }} color="green">
            programme :{" "}
            {record.programme.map((e: any, i: number) => (
              <span
                style={{ color: "#444" }}
                key={i.toString()}
              >{` ${e}, `}</span>
            ))}
          </Tag>
          <br />
          <Tag style={{ fontSize: 16, margin: 4 }} color="green">
            correspondance :{" "}
            {record.correspondance.map((e: any, i: number) => (
              <span
                style={{ color: "#444" }}
                key={i.toString()}
              >{` ${e}, `}</span>
            ))}
          </Tag>
          <br />
          <Tag style={{ fontSize: 16, margin: 4 }} color="green">
            communique :{" "}
            {record.communique.map((e: any, i: number) => (
              <span
                style={{ color: "#444" }}
                key={i.toString()}
              >{` ${e}, `}</span>
            ))}
          </Tag>
          <br />
          <Tag style={{ fontSize: 16, margin: 4 }} color="green">
            support :{" "}
            {record.support.map((e: any, i: number) => (
              <span
                style={{ color: "#444" }}
                key={i.toString()}
              >{` ${e}, `}</span>
            ))}
          </Tag>
          <br />
          <Tag style={{ fontSize: 16, margin: 4 }} color="green">
            mvt :{" "}
            {record.mvt.map((e: any, i: number) => (
              <span
                style={{ color: "#444" }}
                key={i.toString()}
              >{` ${e}, `}</span>
            ))}
          </Tag>
          <br />
          <Tag style={{ fontSize: 16, margin: 4 }} color="green">
            caisse :{" "}
            {record.caisse.map((e: any, i: number) => (
              <span
                style={{ color: "#444" }}
                key={i.toString()}
              >{` ${e}, `}</span>
            ))}
          </Tag>
          <br />
          <Tag style={{ fontSize: 16, margin: 4 }} color="green">
            copier données :{" "}
            {record.copier.map((e: any, i: number) => (
              <span
                style={{ color: "#444" }}
                key={i.toString()}
              >{` ${e}, `}</span>
            ))}
          </Tag>
          <br />
          <Tag style={{ fontSize: 16, margin: 4 }} color="green">
            privilege :{" "}
            {record.privilege.map((e: any, i: number) => (
              <span
                style={{ color: "#444" }}
                key={i.toString()}
              >{` ${e}, `}</span>
            ))}
          </Tag>
          <br />
          <Tag style={{ fontSize: 16, margin: 4 }} color="green">
            admin :{" "}
            {record.admin.map((e: any, i: number) => (
              <span
                style={{ color: "#444" }}
                key={i.toString()}
              >{` ${e}, `}</span>
            ))}
          </Tag>
        </span>
      ),
    });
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
        <Content className={sty.content}>
          <Header className={sty.header}>
            <Flex wrap className={sty.header_flex}>
              <Space style={{ color: "#fff" }}>
                <span style={{ color: "#fff" }}>
                  <UserOutlined /> {user.user_nomcomplet}
                </span>
              </Space>
              <Space>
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
            scroll={{ y: _.height - 100 }}
            style={{ marginLeft: 30 }}
            size="small"
            pagination={false}
            columns={_.columns}
            dataSource={dataWeb as any[]}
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

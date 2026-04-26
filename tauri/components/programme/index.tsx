import {
  DeleteOutlined,
  EditOutlined,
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
  Progress,
  Space,
  Table,
  TableColumnsType,
  Tooltip,
} from "antd";
import React, { useEffect } from "react";
import sty from "../../styles/admin.module.css";
import { Drawer_, SwitchFilter, SwitchYear } from "../all";
import useProgramme from "./hook";
const { Header, Content } = Layout;

import moment from "moment";
import "moment/locale/fr"; // without this line it didn't work
import { matiereType } from "../../helpers/type";
moment.locale("fr");

let parentRecord: any = null;

export default function Programme({ user, module, form_data }: any) {
  const [form] = Form.useForm();
  const {
    _,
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
  } = useProgramme({
    form,
    module,
    user,
    form_data,
  });

  const expandedRowRender = (record: any, i: any) => {
    const parentRecord_ = record;

    const items_: MenuProps["items"] = [
      {
        key: "modifier",
        label: "MODIFIER",
        icon: <EditOutlined className={sty.icon} />,
        disabled: user.role < 3 ? true : false,
      },
      {
        key: "supprimer",
        label: "SUPPRIMER",
        style: { color: "red" },
        icon: <DeleteOutlined className={sty.icon} />,
        disabled: user.role < 3 ? true : false,
      },
    ];

    const onClick_: MenuProps["onClick"] = ({ key }) => {
      setOperation(key);
    };

    const columns: TableColumnsType<any> = [
      {
        title: "No.",
        dataIndex: "num",
        key: "num",
        width: 50,
        render: (_: any, record: any) => <span>{record.num_chap}</span>,
      },
      {
        title: "Leçon",
        dataIndex: "lecon",
        key: "lecon",
        render: (_: any, record: any) => <span>{record.des_chap}</span>,
      },
      {
        title: "Evolution",
        dataIndex: "evolution",
        key: "evolution",
        width: 200,
        render: (_: any, record: any) => (
          <span>
            {record?.evolution === "E" && "En cours"}
            {record?.evolution === "T" && "Terminée"}
            {!record?.evolution && "-"}
          </span>
        ),
      },
      {
        title: "Date",
        dataIndex: "_date",
        key: "_date",
        align: "right",
        width: 200,
        sorter: (a: any, b: any) => a[`date`] - b[`date`],
        render: (_: any, record: any) => (
          <span>
            <Tooltip title={record?.user?.user_nomcomplet}>
              {moment(record.date).format("DD MMM YY HH:mm")}
            </Tooltip>
          </span>
        ),
      },
      {
        title: "",
        dataIndex: "menu_",
        key: "menu_",
        align: "center",
        width: 60,
        render: (_: any, record: any) => {
          return (
            <Dropdown
              menu={{ items: items_, onClick: onClick_ }}
              trigger={["click"]}
            >
              <a
                onMouseEnter={() => {
                  parentRecord = record;
                  setOperation("");
                  setRecordSelected(record);
                }}
                onClick={(e) => {
                  parentRecord = record;
                  setOperation("");
                  setRecordSelected(record);
                  e.preventDefault();
                }}
              >
                <MenuOutlined className={sty.icon} />
              </a>
            </Dropdown>
          );
        },
      },
    ];

    return (
      <Table
        size="small"
        columns={columns}
        dataSource={[...dataWeb].filter(
          (e: any) => e.matiere === parentRecord_.id
        )}
        pagination={false}
      />
    );
  };

  const init = async () => {
    let tabItems = [];
    // const cell_ = cells({
    //   form_data,
    //   _result: {
    //     matiere: dataSelect.matiere.filter(
    //       (e_: any) => e_.classe === classeSelected?.id
    //     ),
    //   },
    //   getColumnSearchProps: _.getColumnSearchProps_,
    //   thousand_separator: _.thousand_separator,
    // });
    // tabItems = [...cell_];

    tabItems.unshift({
      title: "Matière",
      dataIndex: "mat",
      key: "mat",
      render: (_: any, record: any) => {
        return <span>{record.des}</span>;
      },
    });
    tabItems.push({
      title: "Taux Evolution",
      dataIndex: "taux_evol",
      key: "taux_evol",
      width: 460,
      render: (_: any, record: any) => {
        const tot = [...dataWeb].filter(
          (e: any) => e.matiere === record.id
        ).length;
        const terminee = [...dataWeb].filter(
          (e: any) => e.matiere === record.id && e.evolution === "T"
        ).length;
        return (
          <span>
            <Progress
              percent={
                terminee > 0
                  ? parseInt(`${((terminee * 100) / tot).toFixed(2)}`)
                  : 0
              }
              size={[380, 20]}
              strokeColor="#0083cd"
            />
            {/* {terminee > 0 ? `${((terminee * 100) / tot).toFixed(2)}%` : `-`} */}
          </span>
        );
      },
    });

    _.setColumns(tabItems);
  };

  useEffect(() => {
    // if (!classeSelected) return;
    // if (!dataWeb) return;
    init();
  }, [classeSelected, dataWeb]);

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
                {classeSelected && (
                  <Tooltip title={"Ajouter programme"}>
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
            <Table
              style={{ marginLeft: 30 }}
              scroll={{ y: _.height - 100 }}
              size="small"
              pagination={false}
              columns={_.columns}
              dataSource={matiereArr.filter(
                (e: matiereType) => e.classe === classeSelected.id
              )}
              expandable={{ expandedRowRender, defaultExpandedRowKeys: ["0"] }}
            />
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

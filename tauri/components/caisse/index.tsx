import { PlusOutlined, UserOutlined } from "@ant-design/icons";
import { Font } from "@react-pdf/renderer";
import {
  Alert,
  Button,
  Flex,
  Form,
  Layout,
  Space,
  Table,
  TableColumnsType,
  TableProps,
  Tooltip,
} from "antd";

import moment from "moment";
import "moment/locale/fr"; // without this line it didn't work
moment.locale("fr");

import React, { useEffect, useState } from "react";
import sty from "../../styles/admin.module.css";
const { Header, Content } = Layout;

import { Drawer_, SwitchYear } from "../all";
import useCaisse from "./hook";

// let classeArr = [];
Font.register({
  family: "Roboto",
  fonts: [
    {
      src: "./Roboto/Roboto-Regular.ttf",
      fontStyle: "normal",
      fontWeight: 400,
    },
    { src: "./Roboto/Roboto-Bold.ttf", fontStyle: "normal", fontWeight: 700 },
  ],
});

type OnChange = NonNullable<TableProps<any>["onChange"]>;
type Filters = Parameters<OnChange>[1];

type GetSingle<T> = T extends (infer U)[] ? U : never;
type Sorts = GetSingle<Parameters<OnChange>[2]>;

export default function Caisse({ user, module, form_data }: any) {
  const [form] = Form.useForm();
  const {
    _,
    mvtArr,
    thousand_separator,
    // dataSelect,
    dataWeb,
    recordSelected,
    setRecordSelected,
    operation,
    setOperation,
    onFinish,
  } = useCaisse({
    form,
    module,
    user,
    form_data,
  });

  const [dataSelect] = useState({
    mvt: [...mvtArr].reduce(
      (acc: any, cur) =>
        (acc = [...acc, { ...cur, des: cur?.des + `(${cur?.mvt})` }]),
      []
    ),
  });

  console.log("dataSelect", dataSelect);

  const [sortedInfo, setSortedInfo] = useState({
    order: "descend",
    columnKey: "date",
  });

  const handleChange = (pagination: any, filters: any, sorter: any) => {
    setSortedInfo(sorter);
  };

  const expandedRowRender = (record: any, i: any) => {
    const parentRecord_ = record;

    const columns: TableColumnsType<any> = [
      {
        title: "Désignation",
        dataIndex: "des",
        key: "des",
        onHeaderCell: () => ({
          style: { color: "#1a1a1a", backgroundColor: "#0083cd11" },
        }),
        render: (_: any, record: any) => (
          <React.Fragment>{record.mvt.des}</React.Fragment>
        ),
      },

      {
        title: "Motif",
        dataIndex: "commentaire",
        key: "commentaire",
        onHeaderCell: () => ({
          style: { color: "#1a1a1a", backgroundColor: "#0083cd11" },
        }),
        render: (_: any, record: any) => (
          <React.Fragment>{record.commentaire}</React.Fragment>
        ),
      },
      {
        title: "Montant FCFA",
        dataIndex: "mont",
        key: "mont",
        width: 200,
        align: "right",
        onHeaderCell: () => ({
          style: { color: "#1a1a1a", backgroundColor: "#0083cd11" },
        }),
        render: (__: any, record: any) => (
          <span
            style={{
              color: record.mvt.mvt === "ENTREE" ? "green" : "red",
              fontWeight: "bold",
            }}
          >
            {record.mvt.mvt === "ENTREE" ? "" : "-"}
            {_.thousand_separator(record.montant)}
          </span>
        ),
      },
      {
        title: "Heure",
        dataIndex: "_date",
        key: "_date",
        align: "right",
        width: 200,
        onHeaderCell: () => ({
          style: { color: "#1a1a1a", backgroundColor: "#0083cd11" },
        }),
        sorter: (a: any, b: any) => a[`date`] - b[`date`],
        render: (_: any, record: any) => (
          <Tooltip title={`${record?.user?.user_nomcomplet}`}>
            {moment(record.date).format("HH:mm")}
          </Tooltip>
        ),
      },
      // {
      //   title: "",
      //   dataIndex: "menu_",
      //   key: "menu_",
      //   align: "center",
      //   width: 100,
      //   onHeaderCell: () => ({
      //     style: { color: "#1a1a1a", backgroundColor: "#0083cd11" },
      //   }),
      //   render: (_: any, record: any) => {
      //     return (
      //       <Button
      //         size="small"
      //         type="text"
      //         icon={<PrinterOutlined className={sty.icon} />}
      //         onClick={() => {}}
      //         // style={{ color: "#fff" }}
      //       >
      //         Etat
      //       </Button>
      //     );
      //   },
      // },
    ];

    return (
      <Table
        size="small"
        columns={columns}
        dataSource={Object.values(parentRecord_.operation)}
        pagination={false}
      />
    );
  };

  const init = async (thousand_separator_: any) => {
    let tabItems = [];

    // const cell_ = cells({
    //   form_data,
    //   _result: _.dataSelect,
    //   getColumnSearchProps: _.getColumnSearchProps_,
    //   thousand_separator: _.thousand_separator,
    // });

    // tabItems = cell_;

    tabItems.push({
      title: "Date",
      dataIndex: "date",
      key: "date",
      // align: "right",
      // width: 200,
      sortOrder: sortedInfo.columnKey === "date" && sortedInfo.order,
      showSorterTooltip: false,
      ellipsis: true,
      sorter: (a: any, b: any) => a[`date`] - b[`date`],
      render: (_: any, record: any) => (
        <span>{moment(record.date).format("DD MMM YYYY")}</span>
      ),
    });

    tabItems.push({
      title: "Ouverture",
      dataIndex: "ouverture",
      key: "ouverture",
      align: "right",
      width: 200,
      defaultSortOrder: "descend",
      sortOrder: sortedInfo.columnKey === "ouverture" && sortedInfo.order,
      showSorterTooltip: false,
      ellipsis: true,
      sorter: (a: any, b: any) => a[`ouverture`] - b[`ouverture`],
      render: (_: any, record: any) => <span>{record.ouverture}</span>,
    });

    tabItems.push({
      title: "Total E",
      dataIndex: "totale",
      key: "totale",
      align: "right",
      width: 200,
      defaultSortOrder: "descend",
      sortOrder: sortedInfo.columnKey === "totale" && sortedInfo.order,
      showSorterTooltip: false,
      ellipsis: true,
      sorter: (a: any, b: any) => a[`totale`] - b[`totale`],
      render: (_: any, record: any) => (
        <span>{thousand_separator_(record.totale)}</span>
      ),
    });

    tabItems.push({
      title: "Total S",
      dataIndex: "totals",
      key: "totals",
      align: "right",
      width: 200,
      defaultSortOrder: "descend",
      sortOrder: sortedInfo.columnKey === "totals" && sortedInfo.order,
      showSorterTooltip: false,
      ellipsis: true,
      sorter: (a: any, b: any) => a[`totals`] - b[`totals`],
      render: (_: any, record: any) => (
        <span>{thousand_separator_(record.totals)}</span>
      ),
    });

    tabItems.push({
      title: "Clôture",
      dataIndex: "cloture",
      key: "cloture",
      align: "right",
      width: 200,
      defaultSortOrder: "descend",
      sortOrder: sortedInfo.columnKey === "cloture" && sortedInfo.order,
      showSorterTooltip: false,
      ellipsis: true,
      sorter: (a: any, b: any) => a[`cloture`] - b[`cloture`],
      render: (_: any, record: any) => (
        <span>{thousand_separator_(record.cloture)}</span>
      ),
    });

    tabItems.push({
      title: "",
      dataIndex: "operation",
      key: "operation",
      width: 200,
      align: "center",
      render: () => null,
    });

    _.setColumns(tabItems);
  };

  useEffect(() => {
    if (!dataSelect) return;
    init(thousand_separator);
  }, [dataSelect, sortedInfo]);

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
                <Tooltip title={"Ajouter opération caisse"}>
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

          {mvtArr.length === 0 && (
            <Alert
              showIcon
              message="Aucun mouvement de caisse enregistré"
              description="Pour gérer les opérations de caisse, il faut ajouter un mouvemnt de caisse"
              style={{ margin: 30 }}
              // type="error"
            />
          )}

          {dataSelect && mvtArr.length > 0 && dataSelect && (
            <Table
              scroll={{ y: _.height - 100 }}
              style={{ marginLeft: 30 }}
              size="small"
              pagination={false}
              columns={_.columns}
              dataSource={dataWeb as any[]}
              expandable={{ expandedRowRender, defaultExpandedRowKeys: ["0"] }}
              onChange={handleChange}
              sortDirections={["ascend", "descend"]}
              onRow={(record, rowIndex) => {
                return {
                  onMouseEnter: (event) => {
                    setOperation("");
                    setRecordSelected(record);
                  },
                };
              }}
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

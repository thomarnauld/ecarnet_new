import {
  Badge,
  Button,
  Checkbox,
  DatePicker,
  Drawer,
  Form,
  Image,
  Input,
  InputNumber,
  Modal,
  Radio,
  Select,
  Space,
  Switch,
  Tag,
  Tooltip,
  Typography,
} from "antd";
import { useRouter } from "next/router";
import React, { useState } from "react";
import sty from "../../styles/admin.module.css";
const { TextArea } = Input;
const { Text, Link } = Typography;

import {
  ArrowLeftOutlined,
  CheckOutlined,
  CloseCircleFilled,
  ColumnWidthOutlined,
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  FilePdfFilled,
  FilterOutlined,
  PlusOutlined,
  SearchOutlined,
} from "@ant-design/icons";

import type { MenuProps, RadioChangeEvent } from "antd";
import type { ColumnType } from "antd/es/table";
import Highlighter from "react-highlight-words";

import moment from "moment";
import "moment/locale/fr";
moment.locale("fr");

import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import localeData from "dayjs/plugin/localeData";
import weekday from "dayjs/plugin/weekday";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/configureStore";
import {
  updClasseSelected,
  updSiteSelected,
} from "../../store/Reducers/dataSlice";

dayjs.extend(customParseFormat);
dayjs.extend(weekday);
dayjs.extend(localeData);

export const cells = ({
  form_data,
  _result,
  getColumnSearchProps,
  thousand_separator,
}: any) => {
  let tabItems = [];

  for (let index = 0; index < form_data.length; index++) {
    const e = form_data[index];
    e.preview &&
    e.type === "select" &&
    typeof e.data.collection === "string" &&
    !e.data.multipleSelect
      ? tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
          filters: [..._result[`${e.data.collection}`]].map((x) => {
            return {
              text: x[`${e.data.optionLabel[1]}`],
              value: x[`${e.data.optionLabel[0]}`],
            };
          }),
          width: e.width ? e.width : null,
          onFilter: (value: string, record: any) => {
            return (
              record[`${e.data.collection}`][
                `${e.data.optionLabel[0]}`
              ].indexOf(value) === 0
            );
          },
          render: (_: any, record: any) => {
            return (
              <span>
                {record[`${e.data.collection}`][`${e.data.optionLabel[1]}`]}{" "}
                {e.data.optionLabel[2] &&
                  record[`${e.data.collection}`][`${e.data.optionLabel[2]}`]}
              </span>
            );
          },
        })
      : e.preview &&
        e.type === "select" &&
        typeof e.data.collection === "string" &&
        e.data.multipleSelect
      ? tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
          filters: [..._result[`${e.data.collection}`]].map((x) => {
            return {
              text: x[`${e.data.optionLabel[1]}`],
              value: x[`${e.data.optionLabel[0]}`],
            };
          }),
          width: e.width ? e.width : null,
          onFilter: (value: string, record: any) => {
            return record[`${e.data.collection}`].indexOf(value) === 0;
          },
          render: (_: any, record: any) => {
            return record[`${e.data.collection}`].map((_e: any, _i: number) => (
              <span key={_i.toString()}>
                {e.data.optionLabel[1] &&
                  _result[`${e.db}`].find((e_: any) => e_.id === _e.id)[
                    `${e.data.optionLabel[1]}`
                  ]}{" "}
                {e.data.optionLabel[2] &&
                  _result[`${e.db}`].find((e_: any) => e_.id === _e.id)[
                    `${e.data.optionLabel[2]}`
                  ]}
                {", "}
              </span>
            ));
          },
        })
      : e.preview &&
        e.type === "single_select" &&
        typeof e.data.collection === "object" &&
        !e.data.multipleSelect
      ? tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
          filters: e.data.collection.map((x: any) => {
            return {
              text: x[`${e.data.optionLabel[1]}`],
              value: x[`${e.data.optionLabel[0]}`],
            };
          }),
          width: e.width ? e.width : null,
          onFilter: (value: string, record: any) => {
            // return e.data.collection[`${e.data.optionLabel[0]}`].indexOf(value) === 0;
            return (
              e.data.collection
                .find(
                  (_e: any) =>
                    _e[`${e.data.optionLabel[0]}`] === record[`${e.db}`]
                )
                [`${e.data.optionLabel[0]}`].indexOf(value) === 0
            );
          },
          render: (_: any, record: any) => {
            return (
              <span>
                {
                  e.data.collection.find(
                    (_e: any) =>
                      _e[`${e.data.optionLabel[0]}`] === record[`${e.db}`]
                  )?.[`${e.data.optionLabel[1]}`]
                }{" "}
                {e.data.optionLabel[2] &&
                  e.data.collection.find(
                    (_e: any) =>
                      _e[`${e.data.optionLabel[0]}`] === record[`${e.db}`]
                  )?.[`${e.data.optionLabel[2]}`]}
              </span>
            );
          },
        })
      : e.preview &&
        e.type === "single_select" &&
        typeof e.data.collection === "object" &&
        e.data.multipleSelect
      ? tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
          filters: e.data.collection.map((x: any) => {
            return {
              text: x[`${e.data.optionLabel[1]}`],
              value: x[`${e.data.optionLabel[0]}`],
            };
          }),
          width: e.width ? e.width : null,
          onFilter: (value: string, record: any) => {
            // return e.data.collection[`${e.data.optionLabel[0]}`].indexOf(value) === 0;
            return (
              e.data.collection
                .find(
                  (_e: any) =>
                    _e[`${e.data.optionLabel[0]}`] === record[`${e.db}`]
                )
                [`${e.data.optionLabel[0]}`].indexOf(value) === 0
            );
          },
          render: (_: any, record: any) => {
            return (
              <React.Fragment>
                {record[`${e.db}`].map((k_: any, key: number) => (
                  <span key={key.toString()}>
                    {
                      e.data.collection.find(
                        (_e: any) => _e[`${e.data.optionLabel[0]}`] === k_
                      )[`${e.data.optionLabel[1]}`]
                    }
                    {e.data.optionLabel[2] &&
                      e.data.collection.find(
                        (_e: any) => _e[`${e.data.optionLabel[0]}`] === k_
                      )[`${e.data.optionLabel[2]}`]}
                    {", "}
                  </span>
                ))}
              </React.Fragment>
            );
          },
        })
      : e.preview &&
        e.type === "select" &&
        typeof e.data.collection === "object" &&
        !e.data.multipleSelect
      ? tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
          filters: e.data.collection.map((x: any) => {
            return {
              text: x[`${e.data.optionLabel[1]}`],
              value: x[`${e.data.optionLabel[0]}`],
            };
          }),
          width: e.width ? e.width : null,
          onFilter: (value: string, record: any) => {
            // return e.data.collection[`${e.data.optionLabel[0]}`].indexOf(value) === 0;
            return (
              e.data.collection
                .find(
                  (_e: any) =>
                    _e[`${e.data.optionLabel[0]}`] === record[`${e.db}`]
                )
                [`${e.data.optionLabel[0]}`].indexOf(value) === 0
            );
          },
          render: (_: any, record: any) => {
            return (
              <span>
                {
                  e.data.collection.find(
                    (_e: any) =>
                      _e[`${e.data.optionLabel[0]}`] === record[`${e.db}`]
                  )[`${e.data.optionLabel[1]}`]
                }{" "}
                {e.data.optionLabel[2] &&
                  e.data.collection.find(
                    (_e: any) =>
                      _e[`${e.data.optionLabel[0]}`] === record[`${e.db}`]
                  )[`${e.data.optionLabel[2]}`]}
              </span>
            );
          },
        })
      : e.preview &&
        e.type === "select" &&
        typeof e.data.collection === "object" &&
        e.data.multipleSelect
      ? tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
          filters: e.data.collection.map((x: any) => {
            return {
              text: x[`${e.data.optionLabel[1]}`],
              value: x[`${e.data.optionLabel[0]}`],
            };
          }),
          width: e.width ? e.width : null,
          onFilter: (value: string, record: any) => {
            // return e.data.collection[`${e.data.optionLabel[0]}`].indexOf(value) === 0;
            return (
              e.data.collection
                .find(
                  (_e: any) =>
                    _e[`${e.data.optionLabel[0]}`] === record[`${e.db}`]
                )
                [`${e.data.optionLabel[0]}`].indexOf(value) === 0
            );
          },
          render: (_: any, record: any) => {
            return (
              <span>
                {
                  e.data.collection.find(
                    (_e: any) =>
                      _e[`${e.data.optionLabel[0]}`] === record[`${e.db}`]
                  )[`${e.data.optionLabel[1]}`]
                }{" "}
                {e.data.optionLabel[2] &&
                  e.data.collection.find(
                    (_e: any) =>
                      _e[`${e.data.optionLabel[0]}`] === record[`${e.db}`]
                  )[`${e.data.optionLabel[2]}`]}
                {", "}
              </span>
            );
          },
        })
      : e.preview &&
        e.type === "single_select_filter" &&
        typeof e.data.collection === "string" &&
        !e.data.multipleSelect
      ? tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
          filters: [..._result[`${e.data.collection}`]].map((x) => {
            return {
              text: x[`${e.data.optionLabel[1]}`],
              value: x[`${e.data.optionLabel[0]}`],
            };
          }),
          width: e.width ? e.width : null,
          onFilter: (value: string, record: any) => {
            return record[`${e.data.collection}`].indexOf(value) === 0;
          },
          render: (_: any, record: any) => {
            return (
              <span>
                {
                  _result[`${e.db}`].find(
                    (e_: any) => e_.id === record[`${e.data.collection}`]
                  )?.[`${e.data.optionLabel[1]}`]
                }{" "}
                {e.data.optionLabel[2] &&
                  _result[`${e.db}`].find(
                    (e_: any) => e_.id === record[`${e.data.collection}`]
                  )?.[`${e.data.optionLabel[2]}`]}
              </span>
            );
          },
        })
      : e.preview &&
        e.type === "single_select" &&
        typeof e.data.collection === "string" &&
        !e.data.multipleSelect
      ? tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
          filters: _result[`${e.data.collection}`]
            ? [..._result[`${e.data.collection}`]].map((x) => {
                return {
                  text: x[`${e.data.optionLabel[1]}`],
                  value: x[`${e.data.optionLabel[0]}`],
                };
              })
            : null,
          width: e.width ? e.width : null,
          onFilter: (value: string, record: any) => {
            return record[`${e.data.collection}`].indexOf(value) === 0;
          },
          render: (_: any, record: any) => {
            return e.data.collection === "privilege" &&
              record[`${e.data.collection}`] === "26" ? (
              <span>full_rights</span>
            ) : record[`${e.data.collection}`] ? (
              <span>
                {
                  _result[`${e.data.collection}`].find(
                    (e_: any) => e_.id === record[`${e.data.collection}`]
                  )?.[`${e.data.optionLabel[1]}`]
                }{" "}
                {e.data.optionLabel[2] &&
                  _result[`${e.data.collection}}`].find(
                    (e_: any) => e_.id === record[`${e.data.collection}`]
                  )?.[`${e.data.optionLabel[2]}`]}
              </span>
            ) : null;
          },
        })
      : e.preview &&
        e.type === "single_select" &&
        typeof e.data.collection === "string" &&
        e.data.multipleSelect
      ? tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
          filters: [..._result?.[`${e.data.collection}`]].map((x) => {
            return {
              text: x[`${e.data.optionLabel[1]}`],
              value: x[`${e.data.optionLabel[0]}`],
            };
          }),
          width: e.width ? e.width : null,
          onFilter: (value: string, record: any) => {
            return record[`${e.data.collection}`].indexOf(value) === 0;
          },
          render: (_: any, record: any) => {
            return record[`${e.data.collection}`].map((_e: any, _i: number) => (
              <span key={_i.toString()}>
                {e.data.optionLabel[1] &&
                  _result?.[`${e.db}`]?.find((e_: any) => e_.id === _e)?.[
                    `${e.data.optionLabel[1]}`
                  ]}{" "}
                {e.data.optionLabel[2] &&
                  _result?.[`${e.db}`].find((e_: any) => e_.id === _e)[
                    `${e.data.optionLabel[2]}`
                  ]}
                {", "}
              </span>
            ));
          },
        })
      : e.preview && e.type === "check"
      ? tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
          width: e.width ? e.width : null,
          render: (_: any, record: any) => (
            <span>{record[`${e.db}`].toString()}</span>
          ),
        })
      : e.preview && e.type === "radio"
      ? tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
          width: e.width ? e.width : null,
          render: (_: any, record: any) => <span>{record[`${e.db}`]}</span>,
        })
      : e.preview && e.type === "map"
      ? tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
          width: e.width ? e.width : null,
          render: (_: any, record: any) => (
            <a
              style={{ color: "#00E" }}
              href={`https://www.google.com/maps/dir/?api=1&destination=${
                record[`${e.db}`]
              }&dir_action=navigate`}
              target="_blank"
              rel="noreferrer"
            >
              GEOLOCATION
            </a>
          ),
        })
      : e.preview && e.type === "img"
      ? tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
          width: e.width ? e.width : null,
          render: (_: any, record: any) => (
            <Image.PreviewGroup
              preview={{
                onChange: (current, prev) =>
                  console.log(`current index: ${current}, prev index: ${prev}`),
              }}
            >
              {record?.[`${e.db}`]?.map((e: any, i: number) => (
                <div
                  key={i.toString()}
                  style={{ marginLeft: 5, display: i > 0 ? "none" : "unset" }}
                >
                  <Image
                    height={50}
                    width={50}
                    style={{ objectFit: "cover", borderRadius: 10 }}
                    src={e.url}
                    alt={``}
                  />
                </div>
              ))}
            </Image.PreviewGroup>
          ),
        })
      : e.preview && e.type === "pdf"
      ? tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
          width: e.width ? e.width : null,
          render: (_: any, record: any) => {
            return record[`${e.db}`].map((e: any, i: number) => (
              <a
                rel="noreferrer"
                href={e.url}
                target="_blank"
                key={i.toString()}
                style={{ marginLeft: 5, display: i > 0 ? "none" : "unset" }}
              >
                <span>{e.lib}</span>
              </a>
            ));
          },
        })
      : e.preview && e.type === "number"
      ? tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
          width: e.width ? e.width : null,
          align: "right",
          showSorterTooltip: false,
          sorter: (a: any, b: any) => a[`${e.db}`] - b[`${e.db}`],
          render: (_: any, record: any) => (
            <span>{thousand_separator(record[`${e.db}`])}</span>
          ),
        })
      : e.preview && e.type === "text"
      ? tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
          ...getColumnSearchProps(e.db),
          width: e.width ? e.width : null,
          showSorterTooltip: false,
          sorter: (a: any, b: any) => {
            if (a[`${e.db}`] < b[`${e.db}`]) return -1;
            if (a[`${e.db}`] > b[`${e.db}`]) return 1;
            return 0;
          },
        })
      : e.preview && e.type === "password"
      ? tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
          width: e.width ? e.width : null,
          render: (_: any, record: any) => <span>*****</span>,
        })
      : e.preview && e.type === "url"
      ? tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
          width: e.width ? e.width : null,
          render: (_: any, record: any) => (
            <a
              style={{ color: "#00E" }}
              href={record[`${e.db}`]}
              target="_blank"
              rel="noreferrer"
            >
              Url
            </a>
          ),
        })
      : e.preview && e.type === "switch"
      ? tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
          width: e.width ? e.width : null,
          showSorterTooltip: false,
          sorter: (a: any, b: any) => a[`${e.db}`] - b[`${e.db}`],
          render: (_: any, record: any) => (
            <Tag
              style={{ fontSize: 16 }}
              color={record[`${e.db}`] ? "green" : "red"}
            >
              {record[`${e.db}`] ? "OUI" : "NON"}
            </Tag>
          ),
        })
      : e.preview && e.type === "date" && e.db !== "date"
      ? tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
          width: 200,
          align: "right",
          showSorterTooltip: false,
          sorter: (a: any, b: any) => a[`${e.db}`] - b[`${e.db}`],
          render: (_: any, record: any) => (
            <span>{moment(record[`${e.db}`]).format("DD MMM YYYY")}</span>
          ),
        })
      : e.preview && e.db === "date" && e.db === "date"
      ? tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
          align: "right",
          width: 200,
          showSorterTooltip: false,
          sorter: (a: any, b: any) => a[`${e.db}`] - b[`${e.db}`],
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
        })
      : e.preview &&
        tabItems.push({
          title: e.libelle,
          dataIndex: e.db,
          key: e.db,
        });
  }

  return tabItems;
};

export const getColumnSearchProps = ({
  searchInput,
  handleSearch,
  handleReset,
  searchText,
  setSearchText,
  setSearchedColumn,
  searchedColumn,
}: any) => {
  return (dataIndex: any): ColumnType<any> => ({
    filterDropdown: ({
      setSelectedKeys,
      selectedKeys,
      confirm,
      clearFilters,
      close,
    }) => (
      <div style={{ padding: 8 }} onKeyDown={(e) => e.stopPropagation()}>
        <Input
          ref={searchInput}
          placeholder={`Search ${dataIndex}`}
          value={selectedKeys[0]}
          onChange={(e) =>
            setSelectedKeys(e.target.value ? [e.target.value] : [])
          }
          onPressEnter={() =>
            handleSearch(selectedKeys as string[], confirm, dataIndex)
          }
          style={{ marginBottom: 8, display: "block" }}
        />
        <Space>
          <Button
            type="primary"
            onClick={() =>
              handleSearch(selectedKeys as string[], confirm, dataIndex)
            }
            icon={<SearchOutlined />}
            size="small"
            style={{ width: 90 }}
          >
            Rech.
          </Button>
          <Button
            onClick={() => clearFilters && handleReset(clearFilters)}
            size="small"
            style={{ width: 90 }}
          >
            Réinit.
          </Button>
          <Button
            type="link"
            size="small"
            onClick={() => {
              confirm({ closeDropdown: false });
              setSearchText((selectedKeys as string[])[0]);
              setSearchedColumn(dataIndex);
            }}
          >
            Filter
          </Button>
          <Button
            type="link"
            size="small"
            onClick={() => {
              close();
            }}
          >
            close
          </Button>
        </Space>
      </div>
    ),
    filterIcon: (filtered: boolean) => (
      <SearchOutlined style={{ color: filtered ? "#1890ff" : undefined }} />
    ),
    onFilter: (value, record) =>
      record[dataIndex]
        .toString()
        .toLowerCase()
        .includes((value as string).toLowerCase()),
    onFilterDropdownOpenChange: (visible) => {
      if (visible) {
        setTimeout(() => searchInput.current?.select(), 100);
      }
    },
    render: (text) =>
      searchedColumn === dataIndex ? (
        <Highlighter
          highlightStyle={{ backgroundColor: "#ffc069", padding: 0 }}
          searchWords={[searchText]}
          autoEscape
          textToHighlight={text ? text.toString() : ""}
        />
      ) : (
        text
      ),
  });
};

export const Form_ = ({
  _,
  operation,
  form,
  form_data,
  onFinish,
  dataSelect_,
  recordSelected,
  hideCancel,
}: any) => {
  const widthInp = 500;
  const dataSelect = dataSelect_ ? dataSelect_ : _.dataSelect;
  return (
    <Form
      form={form}
      name="register"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: 0,
        margin: 0,
      }}
      onFinish={onFinish}
      scrollToFirstError
      labelAlign="left"
      labelCol={{
        style: {
          padding: 0,
          margin: 0,
          fontWeight: "normal",
          whiteSpace: "wrap",
        },
      }}
      layout="vertical"
    >
      {form_data.map((item: any, idx: number) => (
        <React.Fragment key={idx.toString()}>
          {item.type === "img" && !item.hidden ? (
            <Form.Item
              style={{ margin: 0, marginBottom: 10 }}
              name={item.db}
              rules={[
                {
                  required: item.require && _.imgUrl.length === 0,
                  message: "Ajouter une image",
                },
              ]}
              label={`${item.libelle}`}
              tooltip={item?.commentaire}
            >
              <input
                style={{ width: 0, height: 0 }}
                ref={_.refImg}
                type="file"
                id={`inputImg`}
                multiple={item.param.multipleSelect}
                onChange={(e) => {
                  if (!e.target.files) return;
                  let imgList = e.target.files;
                  let imgs_ = [..._.imgUrl];
                  for (let i = 0; i < imgList.length; i++) {
                    const file = imgList[i];
                    file.type.startsWith("image/") &&
                      imgs_.push({
                        id: crypto.randomUUID(),
                        db: item.db,
                        url: URL.createObjectURL(file),
                        file,
                      });
                  }
                  _.setImgUrl(imgs_);
                  _.setLoading(false);
                }}
              />
              {operation === "supprimer" || operation === "afficher" ? (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: widthInp,
                    flexWrap: "wrap",
                  }}
                >
                  <Image.PreviewGroup
                    preview={{
                      onChange: (current, prev) =>
                        console.log(
                          `current index: ${current}, prev index: ${prev}`
                        ),
                    }}
                  >
                    {recordSelected?.[`${item.db}`]?.map(
                      (e: any, i: number) => (
                        <div key={i.toString()} style={{ marginLeft: 5 }}>
                          <Image
                            height={100}
                            width={100}
                            style={{ objectFit: "cover", borderRadius: 10 }}
                            src={e.url}
                            alt={``}
                          />
                        </div>
                      )
                    )}
                  </Image.PreviewGroup>
                </div>
              ) : (
                <Image.PreviewGroup
                  preview={{
                    onChange: (current, prev) =>
                      console.log(
                        `current index: ${current}, prev index: ${prev}`
                      ),
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      width: widthInp,
                      flexWrap: "wrap",
                    }}
                  >
                    {(item.param.multipleSelect ||
                      (!item.param.multipleSelect &&
                        operation === "ajouter" &&
                        _.pdfUrl.length === 0) ||
                      (!item.param.multipleSelect &&
                        operation === "modifier" &&
                        _.imgUrl.filter((e_: any) => !e_.deleted).length ===
                          0 &&
                        _.imgUrlOld.filter((e_: any) => !e_.deleted).length ===
                          0)) && (
                      <Button
                        onClick={() => _.refImg.current.click()}
                        style={{
                          border: 1,
                          borderRadius: 10,
                          borderStyle: "dashed",
                          borderColor: "gainsboro",
                          height: 100,
                          width: 100,
                          margin: 2,
                        }}
                        type="default"
                      >
                        <PlusOutlined />
                        <div style={{ marginTop: 8 }}>image</div>
                      </Button>
                    )}
                    {_.imgUrl.map((e: any, i: number) => (
                      <div
                        key={i.toString()}
                        style={{ position: "relative", margin: 2 }}
                      >
                        <Image
                          height={100}
                          width={100}
                          style={{
                            border: 1,
                            borderRadius: 10,
                            borderStyle: "dashed",
                            borderColor: "gainsboro",
                            objectFit: "cover",
                          }}
                          src={e.url}
                          alt={`${item.db}_${i}`}
                        />
                        <div
                          onClick={() => {
                            _.setImgUrl(
                              _.imgUrl.filter((__e: any) => __e.id !== e.id)
                            );
                            _.refImg.value = null;
                          }}
                          style={{
                            cursor: "pointer",
                            width: 26,
                            height: 26,
                            borderRadius: 13,
                            margin: 3,
                            backgroundColor: "white",
                            position: "absolute",
                            top: 0,
                          }}
                        >
                          <CloseCircleFilled style={{ fontSize: 26 }} />
                        </div>
                      </div>
                    ))}

                    {_.imgUrlOld
                      .filter((e_: any) => !e_.deleted)
                      .map((e: any, i: number) => (
                        <div
                          key={i.toString()}
                          style={{
                            margin: 2,
                            position: "relative",
                          }}
                        >
                          <Image
                            height={100}
                            width={100}
                            style={{
                              border: 1,
                              borderRadius: 10,
                              borderStyle: "dashed",
                              borderColor: "gainsboro",
                              objectFit: "cover",
                            }}
                            src={e.url}
                            alt={`${item.db}_${i}`}
                          />
                          {/* <div
                            style={{
                              cursor: "pointer",
                              width: 100,
                              height: 65,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "wrap",
                              margin: 3,
                              position: "absolute",
                              bottom: 0,
                              textAlign: "center",
                            }}
                          >
                            <span>{e.lib}</span>
                          </div> */}
                          <div
                            onClick={() => {
                              let newE = e;
                              newE.deleted = true;
                              let copie = [..._.imgUrlOld];
                              const index_ = copie.findIndex(
                                (__e: any) => __e.name === newE.name
                              );
                              copie[index_] = newE;
                              _.setImgUrlOld(copie);
                              _.refImg.value = null;
                            }}
                            style={{
                              cursor: "pointer",
                              width: 26,
                              height: 26,
                              borderRadius: 13,
                              margin: 3,
                              backgroundColor: "white",
                              position: "absolute",
                              top: 0,
                            }}
                          >
                            <CloseCircleFilled style={{ fontSize: 26 }} />
                          </div>
                        </div>
                      ))}
                  </div>
                </Image.PreviewGroup>
              )}
            </Form.Item>
          ) : item.type === "pdf" && !item.hidden ? (
            <Form.Item
              style={{ margin: 0, marginBottom: 10 }}
              name={item.db}
              rules={[
                {
                  required: item.require && _.pdfUrl.length === 0,
                  message: "Ajouter un pdf",
                },
              ]}
              label={`${item.libelle}`}
              tooltip={item?.commentaire}
            >
              <input
                style={{ width: 0, height: 0 }}
                ref={_.refPdf}
                type="file"
                id={`inputPdf`}
                multiple={item.param.multipleSelect}
                onChange={(e) => {
                  // fileToBase64(file, function (base64String: any) {});
                  if (!e.target.files) return;
                  let pdfList = e.target.files;
                  let pdfs_ = [..._.pdfUrl];
                  for (let i = 0; i < pdfList.length; i++) {
                    const file = pdfList[i];
                    file.type.startsWith("application/pdf") &&
                      pdfs_.push({
                        id: crypto.randomUUID(),
                        db: item.db,
                        url: URL.createObjectURL(file),
                        file,
                      });
                  }
                  _.setPdfUrl(pdfs_);
                  _.setLoading(false);
                }}
              />
              {operation === "supprimer" || operation === "afficher" ? (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    flexWrap: "wrap",
                    width: widthInp,
                  }}
                >
                  {recordSelected?.[`${item.db}`]?.map((e: any, i: number) => (
                    <div key={i.toString()} style={{ marginLeft: 5 }}>
                      {/* <Image
                    height={100}
                    width={100}
                    style={{ objectFit: "cover", borderRadius: 10 }}
                    src={e.url}
                    alt={``}
                  /> */}
                      <div
                        key={i.toString()}
                        style={{
                          margin: 2,
                          position: "relative",
                        }}
                      >
                        <FilePdfFilled
                          style={{ fontSize: 100, color: "lightpink" }}
                        />
                        <div
                          style={{
                            cursor: "pointer",
                            width: 100,
                            height: 65,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "wrap",
                            margin: 3,
                            position: "absolute",
                            bottom: 0,
                            textAlign: "center",
                          }}
                        >
                          <span>{e.lib}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <Image.PreviewGroup
                  preview={{
                    onChange: (current, prev) =>
                      console.log(
                        `current index: ${current}, prev index: ${prev}`
                      ),
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      width: widthInp,
                      flexWrap: "wrap",
                    }}
                  >
                    {(item.param.multipleSelect ||
                      (!item.param.multipleSelect &&
                        operation === "ajouter" &&
                        _.pdfUrl.length === 0) ||
                      (!item.param.multipleSelect &&
                        operation === "modifier" &&
                        _.pdfUrl.filter((e_: any) => !e_.deleted).length ===
                          0 &&
                        _.pdfUrlOld.filter((e_: any) => !e_.deleted).length ===
                          0)) && (
                      <Button
                        onClick={() => _.refPdf.current.click()}
                        style={{
                          border: 1,
                          borderRadius: 10,
                          borderStyle: "dashed",
                          borderColor: "gainsboro",
                          height: 100,
                          width: 100,
                          margin: 2,
                        }}
                        type="default"
                      >
                        <PlusOutlined />
                        <div style={{ marginTop: 8 }}>pdf</div>
                      </Button>
                    )}

                    {_.pdfUrl.map((e: any, i: number) => (
                      <div
                        key={i.toString()}
                        style={{
                          margin: 2,
                          position: "relative",
                        }}
                      >
                        <FilePdfFilled
                          style={{ fontSize: 100, color: "lightpink" }}
                        />
                        <div
                          style={{
                            cursor: "pointer",
                            width: 100,
                            height: 65,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "wrap",
                            margin: 3,
                            position: "absolute",
                            bottom: 0,
                            textAlign: "center",
                          }}
                        >
                          <span>{e.file.name}</span>
                        </div>
                        <div
                          onClick={() => {
                            _.setPdfUrl(
                              _.pdfUrl.filter((__e: any) => __e.id !== e.id)
                            );
                            _.refPdf.value = null;
                          }}
                          style={{
                            cursor: "pointer",
                            width: 26,
                            height: 26,
                            borderRadius: 13,
                            margin: 3,
                            backgroundColor: "white",
                            position: "absolute",
                            top: 0,
                          }}
                        >
                          <CloseCircleFilled style={{ fontSize: 26 }} />
                        </div>
                      </div>
                    ))}

                    {_.pdfUrlOld
                      .filter((e_: any) => !e_.deleted)
                      .map((e: any, i: number) => (
                        <div
                          key={i.toString()}
                          style={{
                            margin: 2,
                            position: "relative",
                          }}
                        >
                          <FilePdfFilled
                            style={{ fontSize: 100, color: "lightpink" }}
                          />
                          <div
                            style={{
                              cursor: "pointer",
                              width: 100,
                              height: 65,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "wrap",
                              margin: 3,
                              position: "absolute",
                              bottom: 0,
                              textAlign: "center",
                            }}
                          >
                            <span>{e.lib}</span>
                          </div>
                          <div
                            onClick={() => {
                              let copie = [..._.pdfUrlOld];
                              let newE = e;
                              newE.deleted = true;
                              const index_ = copie.findIndex(
                                (__e: any) => __e.name === newE.name
                              );
                              copie[index_] = newE;
                              _.setPdfUrlOld(copie);
                              _.refPdf.value = null;
                            }}
                            style={{
                              cursor: "pointer",
                              width: 26,
                              height: 26,
                              borderRadius: 13,
                              margin: 3,
                              backgroundColor: "white",
                              position: "absolute",
                              top: 0,
                            }}
                          >
                            <CloseCircleFilled style={{ fontSize: 26 }} />
                          </div>
                        </div>
                      ))}
                  </div>
                </Image.PreviewGroup>
              )}
            </Form.Item>
          ) : item.type === "text" && !item.hidden ? (
            <Form.Item
              style={{ margin: 0, marginBottom: 10 }}
              name={item.db}
              label={item.libelle}
              tooltip={item?.commentaire}
              rules={[
                {
                  required: item.require,
                  message: "Champ incorrect",
                  whitespace: true,
                },
              ]}
            >
              <Input
                variant={operation === "afficher" ? "borderless" : "filled"}
                style={{ width: widthInp }}
                disabled={
                  (operation === "modifier" && item?.notedtit) ||
                  operation === "supprimer" ||
                  operation === "afficher"
                }
                size="large"
                placeholder=""
              />
            </Form.Item>
          ) : item.type === "date" && !item.hidden ? (
            <Form.Item
              style={{ margin: 0, marginBottom: 10 }}
              name={item.db}
              label={item.libelle}
              tooltip={item?.commentaire}
              rules={[{ required: item.require, message: "Champ incorrect" }]}
            >
              {item?.param?.type ? (
                <DatePicker
                  format={item.param.type === "time" ? "HH:mm" : "DD MMM YYYY"}
                  picker={item.param.type}
                  variant={operation === "afficher" ? "borderless" : "filled"}
                  style={{ width: widthInp }}
                  disabled={
                    operation === "supprimer" || operation === "afficher"
                  }
                  size="large"
                />
              ) : (
                <DatePicker
                  format={"DD MMM YYYY"}
                  variant={operation === "afficher" ? "borderless" : "filled"}
                  style={{ width: widthInp }}
                  disabled={
                    operation === "supprimer" || operation === "afficher"
                  }
                  size="large"
                />
              )}
            </Form.Item>
          ) : item.type === "time" && !item.hidden ? (
            <Form.Item
              style={{ margin: 0, marginBottom: 10 }}
              name={item.db}
              label={item.libelle}
              tooltip={item?.commentaire}
              rules={[
                {
                  required: item.require,
                  message: "Champ incorrect",
                  whitespace: true,
                },
              ]}
            >
              <Input
                variant={operation === "afficher" ? "borderless" : "filled"}
                type="time"
                style={{ width: widthInp }}
                disabled={operation === "supprimer" || operation === "afficher"}
                size="large"
                placeholder=""
              />
            </Form.Item>
          ) : item.type === "map" && !item.hidden ? (
            <Form.Item
              style={{ margin: 0, marginBottom: 10 }}
              name={item.db}
              label={item.libelle}
              tooltip={item?.commentaire}
              rules={[
                {
                  required: item.require,
                  message: "Champ incorrect",
                  whitespace: true,
                },
              ]}
            >
              <Input
                variant={operation === "afficher" ? "borderless" : "filled"}
                style={{ width: widthInp }}
                disabled={operation === "supprimer" || operation === "afficher"}
                size="large"
                placeholder=""
              />
            </Form.Item>
          ) : item.type === "textarea" && !item.hidden ? (
            <Form.Item
              style={{ margin: 0, marginBottom: 10 }}
              name={item.db}
              label={item.libelle}
              tooltip={item?.commentaire}
              rules={[
                {
                  required: item.require,
                  message: "Champ incorrect",
                  whitespace: true,
                },
              ]}
            >
              <Input.TextArea
                variant={operation === "afficher" ? "borderless" : "filled"}
                rows={4}
                style={{ width: widthInp }}
                disabled={operation === "supprimer" || operation === "afficher"}
                size="large"
                placeholder=""
              />
            </Form.Item>
          ) : item.type === "number" && !item.hidden ? (
            <Form.Item
              style={{ margin: 0, marginBottom: 10 }}
              name={item.db}
              label={item.libelle}
              tooltip={item?.commentaire}
              rules={[{ required: item.require, message: "Champ incorrect" }]}
            >
              <InputNumber
                variant={operation === "afficher" ? "borderless" : "filled"}
                style={{ width: widthInp }}
                disabled={operation === "supprimer" || operation === "afficher"}
                type="number"
                size="large"
                placeholder=""
              />
            </Form.Item>
          ) : item.type === "password" && !item.hidden ? (
            <Form.Item
              style={{ margin: 0, marginBottom: 10 }}
              name={item.db}
              label={item.libelle}
              tooltip={item?.commentaire}
              rules={[{ required: item.require, message: "Champ incorrect" }]}
            >
              <Input
                variant={operation === "afficher" ? "borderless" : "filled"}
                style={{ width: widthInp }}
                disabled={operation === "supprimer" || operation === "afficher"}
                size="large"
                placeholder=""
              />
            </Form.Item>
          ) : item.type === "url" && !item.hidden ? (
            <Form.Item
              style={{ margin: 0, marginBottom: 10 }}
              name={item.db}
              label={item.libelle}
              tooltip={item?.commentaire}
              rules={[{ required: item.require, message: "Champ incorrect" }]}
            >
              <Input
                variant={operation === "afficher" ? "borderless" : "filled"}
                style={{ width: widthInp }}
                disabled={operation === "supprimer" || operation === "afficher"}
                type="url"
                size="large"
                placeholder=""
              />
            </Form.Item>
          ) : item.type === "single_select_filter" && !item.hidden ? (
            <Form.Item
              style={{ margin: 0, marginBottom: 10 }}
              name={item.db}
              label={item.libelle}
              tooltip={item?.commentaire}
              rules={[{ required: item.require, message: "Champ incorrect" }]}
            >
              {operation === "ajouter" && form.getFieldValue("classe") ? (
                <Select
                  variant="outlined"
                  style={{ width: widthInp }}
                  disabled={true}
                  allowClear
                  showSearch
                  placeholder=""
                  optionFilterProp="children"
                  size="large"
                  filterOption={(input, option) =>
                    (option?.label ?? "")
                      .toLowerCase()
                      .includes(input.toLowerCase())
                  }
                  options={(typeof item.data.collection === "object"
                    ? [...item.data.collection]
                    : dataSelect
                    ? [...dataSelect[`${item.data.collection}`]]
                    : []
                  ).map((d: any) => ({
                    value: d[`${item.data.optionLabel[0]}`],
                    label: `${d[`${item.data.optionLabel[1]}`]} ${
                      item.data.optionLabel[2]
                        ? d[`${item.data.optionLabel[2]}`]
                        : ""
                    }`,
                  }))}
                />
              ) : operation === "ajouter" && !form.getFieldValue("classe") ? (
                <Select
                  variant={operation === "afficher" ? "borderless" : "filled"}
                  style={{ width: widthInp }}
                  allowClear
                  showSearch
                  placeholder=""
                  optionFilterProp="children"
                  size="large"
                  filterOption={(input, option) =>
                    (option?.label ?? "")
                      .toLowerCase()
                      .includes(input.toLowerCase())
                  }
                  options={(typeof item.data.collection === "object"
                    ? [...item.data.collection]
                    : dataSelect
                    ? [...dataSelect[`${item.data.collection}`]]
                    : []
                  ).map((d: any) => ({
                    value: d[`${item.data.optionLabel[0]}`],
                    label: `${d[`${item.data.optionLabel[1]}`]} ${
                      item.data.optionLabel[2]
                        ? d[`${item.data.optionLabel[2]}`]
                        : ""
                    }`,
                  }))}
                />
              ) : (
                <Select
                  variant={operation === "afficher" ? "borderless" : "filled"}
                  style={{ width: widthInp }}
                  disabled={true} //modifier ou supprimer
                  allowClear
                  showSearch
                  placeholder=""
                  optionFilterProp="children"
                  size="large"
                  filterOption={(input, option) =>
                    (option?.label ?? "")
                      .toLowerCase()
                      .includes(input.toLowerCase())
                  }
                  options={(typeof item.data.collection === "object"
                    ? [...item.data.collection]
                    : dataSelect
                    ? [...dataSelect[`${item.data.collection}`]]
                    : []
                  ).map((d: any) => ({
                    value: d[`${item.data.optionLabel[0]}`],
                    label: `${d[`${item.data.optionLabel[1]}`]} ${
                      item.data.optionLabel[2]
                        ? d[`${item.data.optionLabel[2]}`]
                        : ""
                    }`,
                  }))}
                />
              )}
            </Form.Item>
          ) : item.type === "single_select" && !item.hidden ? (
            <Form.Item
              style={{ margin: 0, marginBottom: 10 }}
              name={item.db}
              label={item.libelle}
              tooltip={item?.commentaire}
              rules={[{ required: item.require, message: "Champ incorrect" }]}
            >
              <Select
                variant={operation === "afficher" ? "borderless" : "filled"}
                mode={item.data.multipleSelect && "multiple"}
                style={{ width: widthInp }}
                disabled={
                  (operation === "modifier" && item?.notedtit) ||
                  operation === "supprimer" ||
                  operation === "afficher"
                }
                allowClear
                showSearch
                placeholder=""
                optionFilterProp="children"
                size="large"
                filterOption={(input, option) =>
                  (option?.label ?? "")
                    .toLowerCase()
                    .includes(input.toLowerCase())
                }
                options={(typeof item.data.collection === "object"
                  ? [...item.data.collection]
                  : dataSelect
                  ? [...dataSelect[`${item.data.collection}`]]
                  : []
                ).map((d: any) => ({
                  value: d[`${item.data.optionLabel[0]}`],
                  label: `${d[`${item.data.optionLabel[1]}`]} ${
                    item.data.optionLabel[2]
                      ? d[`${item.data.optionLabel[2]}`]
                      : ""
                  }`,
                }))}
              />
            </Form.Item>
          ) : item.type === "switch" && !item.hidden ? (
            <Form.Item
              style={{ margin: 0, marginBottom: 10 }}
              name={item.db}
              tooltip={item?.commentaire}
              label={item.libelle}
            >
              <div style={{ width: widthInp }}>
                <Switch
                  disabled={
                    operation === "supprimer" || operation === "afficher"
                  }
                  value={_.dataSwitch.get(item.db)}
                  onChange={(checked: boolean) => {
                    let switchTmp = new Map(_.dataSwitch);
                    switchTmp.set(item.db, checked);
                    _.setDataSwitch(switchTmp);
                  }}
                />
              </div>
            </Form.Item>
          ) : item.type === "select" && !item.hidden ? (
            <Form.Item
              style={{ margin: 0, marginBottom: 10 }}
              name={item.db}
              label={item.libelle}
              rules={[{ required: item.require, message: "Champ incorrect" }]}
            >
              <Select
                variant={operation === "afficher" ? "borderless" : "filled"}
                mode={item.data.multipleSelect && "multiple"}
                style={{ width: widthInp }}
                disabled={operation === "supprimer" || operation === "afficher"}
                allowClear
                showSearch
                placeholder=""
                optionFilterProp="children"
                size="large"
                filterOption={(input, option) =>
                  (option?.label ?? "")
                    .toLowerCase()
                    .includes(input.toLowerCase())
                }
                options={(typeof item.data.collection === "object"
                  ? [...item.data.collection]
                  : dataSelect?.[`${item.data.collection}`]
                  ? [...dataSelect?.[`${item.data.collection}`]]
                  : []
                ).map((d: any) => ({
                  value: d[`${item.data.optionLabel[0]}`],
                  label: `${d[`${item.data.optionLabel[1]}`]} ${
                    item.data.optionLabel[2]
                      ? d[`${item.data.optionLabel[2]}`]
                      : ""
                  }`,
                }))}
              />
            </Form.Item>
          ) : item.type === "check" && !item.hidden ? (
            <Form.Item
              style={{ margin: 0, marginBottom: 10 }}
              name={item.db}
              label={item.libelle}
              rules={[{ required: item.require, message: "Champ incorrect" }]}
            >
              <Checkbox.Group
                disabled={operation === "supprimer" || operation === "afficher"}
                onChange={(e) => _.changeCheckFCT(e, item)}
                options={[...item.data.collection].map((d: any) => ({
                  value: d[`${item.data.optionLabel[0]}`],
                  label: d[`${item.data.optionLabel[1]}`],
                }))}
              />
            </Form.Item>
          ) : item.type === "radio" && !item.hidden ? (
            <Form.Item
              style={{ margin: 0, marginBottom: 10 }}
              name={item.db}
              label={item.libelle}
            >
              <div style={{ width: widthInp }}>
                <Radio.Group
                  onChange={(e) => _.changeRadioFCT(e.target.value, item)}
                >
                  {[...item.data.collection].map((d: any, idx: number) => (
                    <Radio
                      key={idx.toString()}
                      value={d[`${item.data.optionLabel[0]}`]}
                    >
                      {d[`${item.data.optionLabel[1]}`]}
                    </Radio>
                  ))}
                </Radio.Group>
              </div>
            </Form.Item>
          ) : (
            <React.Fragment></React.Fragment>
          )}
        </React.Fragment>
      ))}

      <Form.Item style={{ margin: 0, marginTop: 20, marginBottom: 10 }}>
        <Space style={{ width: widthInp }}>
          {!hideCancel && (
            <Button
              icon={<ArrowLeftOutlined className={sty.icon} />}
              onClick={_.onClose}
              size={"large"}
            >
              Annuler
            </Button>
          )}
          {operation !== "afficher" && (
            <Button
              icon={<CheckOutlined className={sty.icon} />}
              type="primary"
              size={"large"}
              loading={_.sending}
              disabled={_.sending}
              danger={operation === "supprimer"}
              htmlType="submit"
            >
              {operation.charAt(0).toUpperCase() + operation.slice(1)}
            </Button>
          )}
        </Space>
      </Form.Item>
    </Form>
  );
};

export const Drawer_ = ({
  _,
  operation,
  refFile,
  form,
  fileUrl,
  setFileUrl,
  form_data,
  module,
  onFinish,
  dataSelect_,
  recordSelected,
}: any) => {
  return (
    <Drawer
      title={`${`${operation} ${module}`.toUpperCase()}`}
      width={_.width}
      onClose={_.onClose}
      open={_.open}
    >
      <Form_
        _={_}
        operation={operation}
        form={form}
        form_data={form_data}
        onFinish={onFinish}
        dataSelect_={dataSelect_}
        recordSelected={recordSelected}
      />
    </Drawer>
  );
};

export const SwitchPeriod = ({ dateSelected, setDateSelected }: any) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [value, setValue] = useState(dateSelected);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const date_ = moment(dateSelected).format("YYYY-MM-DD");
  const date__ = dayjs(date_);

  return (
    <>
      <Tooltip title={"Filtrer par Période"}>
        <Button
          size="large"
          icon={<ColumnWidthOutlined className={sty.icon} />}
          type="text"
          style={{ color: "white", backgroundColor: "#2D8659" }}
          onClick={showModal}
        >
          {moment(dateSelected).format("MMM YYYY")}
        </Button>
      </Tooltip>
      <Modal
        width={400}
        title="Sélectionner un mois"
        open={isModalOpen}
        footer={false}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <div
          style={{
            maxHeight: 400,
            marginTop: 40,
            marginBottom: 30,
            overflowY: "auto",
          }}
        >
          <DatePicker
            onChange={(e) => {
              const res_ = dayjs(e).valueOf();
              setValue(res_);
            }}
            contentEditable={false}
            defaultValue={date__}
            format={"MMMM YYYY"}
            picker={"month"}
            variant={"filled"}
            style={{ width: 350 }}
            size="large"
          />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "flex-end",
          }}
        >
          <Button
            icon={<ArrowLeftOutlined />}
            key="back"
            style={{ marginRight: 10 }}
            onClick={() => setIsModalOpen(false)}
            size={"large"}
          >
            Annuler
          </Button>
          <Button
            onClick={async () => {
              setDateSelected(value);
              setIsModalOpen(false);
            }}
            icon={<CheckOutlined />}
            size={"large"}
            type={"primary"}
            htmlType="submit"
          >
            Valider
          </Button>
        </div>
      </Modal>
    </>
  );
};

export const SwitchYear = () => {
  const router = useRouter();

  const { siteSelected, siteActivated } = useSelector(
    (state: RootState) => state.data
  );
  const dispatch = useDispatch();
  const [load, setLoad] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [value, setValue] = useState(siteSelected?.site_code || null);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <Tooltip title={"Filtrer par Année Scolaire"}>
        <Button
          size="large"
          icon={<FilterOutlined className={sty.icon} />}
          type="text"
          style={{ color: "white", backgroundColor: "#d88100" }}
          onClick={showModal}
        >
          {siteSelected?.site_code}
        </Button>
      </Tooltip>
      <Modal
        width={400}
        title="Sélectionner l'année scolaire"
        open={isModalOpen}
        footer={false}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <div
          style={{
            maxHeight: 400,
            marginTop: 40,
            marginBottom: 30,
            overflowY: "auto",
          }}
        >
          <Radio.Group
            onChange={(e: RadioChangeEvent) => {
              setValue(e.target.value);
            }}
            value={value}
          >
            <Space direction="vertical">
              {siteActivated.map((e: any, i: number) => (
                <Radio key={isModalOpen.toString()} value={e.site_code}>
                  {e.site_code}
                </Radio>
              ))}
            </Space>
          </Radio.Group>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "flex-end",
          }}
        >
          <Button
            icon={<ArrowLeftOutlined />}
            key="back"
            style={{ marginRight: 10 }}
            onClick={() => setIsModalOpen(false)}
            size={"large"}
          >
            Annuler
          </Button>
          <Button
            loading={load}
            onClick={async () => {
              setLoad(true);
              const newSite = siteActivated.find(
                (e_: any) => e_.site_code === value
              );
              if (newSite) {
                dispatch(updSiteSelected(newSite));
                dispatch(updClasseSelected(null));
                // dispatch(clearData());
              }
              // router.push(`/`);
              // window.location.reload();
              window.location.href = `/`;
            }}
            icon={<CheckOutlined />}
            size={"large"}
            type={"primary"}
            htmlType="submit"
          >
            Valider
          </Button>
        </div>
      </Modal>
    </>
  );
};

export const SwitchFilter = ({ classeArr }: any) => {
  const { classeSelected } = useSelector((state: RootState) => state.data);
  const dispatch = useDispatch();
  const [load, setLoad] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [value, setValue] = useState(classeSelected?.id || null);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <Tooltip title={"Filtrer par Classe"}>
        <Button
          size="large"
          icon={<FilterOutlined className={sty.icon} />}
          type="text"
          style={{ color: "white", backgroundColor: "firebrick" }}
          onClick={showModal}
        >
          {classeSelected ? classeSelected.des : "Toutes les classes"}
        </Button>
      </Tooltip>
      <Modal
        width={400}
        title="Sélectionner la classe"
        open={isModalOpen}
        footer={false}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <div
          style={{
            maxHeight: 400,
            marginTop: 40,
            marginBottom: 30,
            overflowY: "auto",
          }}
        >
          <Radio.Group
            onChange={(e: RadioChangeEvent) => {
              setValue(e.target.value);
            }}
            value={value}
          >
            <Space direction="vertical">
              <Radio value={null}>Toutes les classes</Radio>
              {classeArr.map((e: any, i: number) => (
                <Radio key={isModalOpen.toString()} value={e.id}>
                  {e.des}
                </Radio>
              ))}
            </Space>
          </Radio.Group>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "flex-end",
          }}
        >
          <Button
            icon={<ArrowLeftOutlined />}
            key="back"
            style={{ marginRight: 10 }}
            onClick={() => setIsModalOpen(false)}
            size={"large"}
          >
            Annuler
          </Button>
          <Button
            loading={load}
            onClick={async () => {
              const newClasse = classeArr.find((e_: any) => e_.id === value);
              dispatch(updClasseSelected(newClasse));
              setIsModalOpen(false);
            }}
            icon={<CheckOutlined />}
            size={"large"}
            type={"primary"}
            htmlType="submit"
          >
            Valider
          </Button>
        </div>
      </Modal>
    </>
  );
};

export const MenuDefault = (user: any) => {
  const items: MenuProps["items"] = [
    {
      key: "afficher",
      label: "AFFICHER",
      icon: <EyeOutlined style={{ fontSize: 20 }} />,
      disabled: user.role < 3 ? true : false,
    },
    {
      key: "modifier",
      label: "MODIFIER",
      icon: <EditOutlined style={{ fontSize: 20 }} />,
      disabled: user.role < 3 ? true : false,
    },
    {
      key: "supprimer",
      label: "SUPPRIMER",
      style: { color: "red" },
      icon: <DeleteOutlined style={{ fontSize: 20, color: "red" }} />,
      disabled: user.role < 3 ? true : false,
    },
  ];
  return items;
};

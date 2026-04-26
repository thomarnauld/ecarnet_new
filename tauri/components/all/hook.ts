import { InputRef } from "antd";
import type { FilterConfirmProps } from "antd/es/table/interface";
import moment from "moment";
import { useEffect, useRef, useState } from "react";
import useCookies from "../../hooks/useCookies";

import { useWindowSize } from "@react-hook/window-size";
import { CheckboxValueType } from "antd/es/checkbox/Group";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import localeData from "dayjs/plugin/localeData";
import weekday from "dayjs/plugin/weekday";
import { getDocs } from "firebase/firestore";
import { useSelector } from "react-redux";
import { getColumnSearchProps } from ".";
import { siteKeyType } from "../../helpers/type";
import useCommon from "../../hooks/useCommon";
import { RootState } from "../../store/configureStore";

dayjs.extend(customParseFormat);
dayjs.extend(weekday);
dayjs.extend(localeData);

let files: any = [];
let ctrl: number = 1;

const useAll = ({
  form_data,
  form,
  user,
  module,
  dataSelect,
}: {
  form_data?: any;
  form?: any;
  user?: any;
  module?: siteKeyType;
  dataSelect?: any;
}) => {
  const { removeUserCookie, getUserFromCookie } = useCookies();
  const [width, height] = useWindowSize();

  const refImg = useRef<any>(null);
  const refPdf = useRef<any>(null);
  const refAudio = useRef<any>(null);

  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(false);
  const [columns, setColumns] = useState<any>([]);

  const [imgUrl, setImgUrl] = useState<any[]>([]);
  const [imgUrlOld, setImgUrlOld] = useState<any[]>([]);
  const [pdfUrl, setPdfUrl] = useState<any[]>([]);
  const [pdfUrlOld, setPdfUrlOld] = useState<any[]>([]);
  const [audioUrl, setAudioUrl] = useState<any[]>([]);
  const [dataSwitch, setDataSwitch] = useState<any>(new Map());
  const [changeCheck, setChangeCheck] = useState<any>(new Map());
  const [changeRadio, setChangeRadio] = useState<any>(new Map());

  const site_code = useSelector(
    (state: RootState) => state.data.siteSelected?.site_code
  );

  const {
    info,
    getFirstAndLastDayOfMonthFromTimestamp,
    getDaysInMonth,
    stringToColor,
    sort_arr_num,
    daysBetween,
    getFBTask,
    getFBQuery,
    thousand_separator,
    db,
    query,
    orderBy,
    where,
    onSnapshot,
    collection,
    uploadImg,
    uploadFile,
    deleteFile,
    sort_arr_str,
    imageUrlToBase64,
    generate_image_base64,
    generate_qrcode_base64,
    generate_token,
  } = useCommon();

  const operationFct = ({
    module,
    value,
    operation,
    coll_,
  }: {
    module: any;
    value: any;
    operation: string;
    coll_?: string;
  }) => {
    const theColl_ =
      coll_ || `client/${user.client}/data/${site_code}/${module}`;

    if (operation === "supprimer") {
      getFBTask({
        data: value,
        ope_: "log",
        coll_: theColl_,
        id_: value.id,
      });
      // getFBTask({ data: { ...value, ope: "del" }, ope_: "add", coll_: `client/${user.client}/data/${siteSelected}/groupe_histo`, id_: value.id });
    } else if (operation === "modifier") {
      const data = { ...value };
      delete data.date;
      getFBTask({
        data,
        ope_: "upd",
        coll_: theColl_,
        id_: value.id,
      });
      // getFBTask({ data: { ...data, ope: "upd" }, ope_: "add", coll_: `client/${user.client}/data/${siteSelected}/groupe_histo`, id_: value.id });
    } else if (operation === "ajouter") {
      getFBTask({
        data: value,
        ope_: "set",
        coll_: theColl_,
        id_: value.id,
      });
      // getFBTask({ data: { ...value, ope: "add" }, ope_: "add", coll_: `client/${user.client}/data/${siteSelected}/groupe_histo`, id_: value.id });
    }
  };

  const onFinish_ = async ({
    id,
    values,
    dataSwitch,
    dataSelect,
    deleteFile,
    uploadFile,
    uploadImg,
    operation,
    changeCheck,
    changeRadio,
  }: any) => {
    for (let i = 0; i < form_data.length; i++) {
      const element = form_data[i];
      if (element.type === "check") {
        values[`${element.db}`] = changeCheck.get(`${element.db}`);
      }
      if (element.type === "radio") {
        values[`${element.db}`] = changeRadio.get(`${element.db}`);
      }
      if (
        element.type === "single_select" &&
        typeof element.data.collection === "string"
      ) {
        if (element.data.multipleSelect) {
          // console.log("values", values);
          let data_ = values[`${element.db}`];
          let newVal = [];
          if (!data_) {
            values[`${element.db}`] = [];
          } else {
            for (let i = 0; i < data_.length; i++) {
              const elt = data_[i];
              const newVal_ = dataSelect[`${element.data.collection}`].find(
                (e: any) => e.id === elt
              );
              newVal.push(newVal_.id);
            }
            values[`${element.db}`] = newVal;
          }
        } else {
          const newVal = dataSelect[`${element.data.collection}`].find(
            (e: any) => e.id === values[`${element.db}`]
          );
          values[`${element.db}`] = newVal?.id || "";
        }
      }
      if (
        element.type === "single_select_filter" &&
        typeof element.data.collection === "string"
      ) {
        if (element.data.multipleSelect) {
          let data_ = values[`${element.db}`];
          let newVal = [];
          for (let i = 0; i < data_.length; i++) {
            const elt = data_[i];
            const newVal_ = dataSelect[`${element.data.collection}`].find(
              (e: any) => e.id === elt
            );
            newVal.push(newVal_.id);
          }
          values[`${element.db}`] = newVal;
        } else {
          const newVal = dataSelect[`${element.data.collection}`].find(
            (e: any) => e.id === values[`${element.db}`]
          );
          values[`${element.db}`] = newVal.id;
        }
      }
      if (
        element.type === "select" &&
        typeof element.data.collection === "string"
      ) {
        if (element.data.multipleSelect) {
          let data_ = values[`${element.db}`];
          let newVal = [];
          for (let i = 0; i < data_.length; i++) {
            const elt = data_[i];
            const newVal_ = dataSelect[`${element.data.collection}`].find(
              (e: any) => e.id === elt
            );
            newVal_.user && delete newVal_.user;
            newVal_.date && delete newVal_.date;
            newVal.push(newVal_);
          }
          values[`${element.db}`] = newVal;
        } else {
          const newVal = dataSelect[`${element.data.collection}`].find(
            (e: any) => e.id === values[`${element.db}`]
          );
          newVal?.user && delete newVal.user;
          newVal?.date && delete newVal.date;
          values[`${element.db}`] = newVal;
        }
      }
      if (element.type === "img" && operation !== "supprimer") {
        let files = [];
        let imgUrl_ = imgUrl.filter((_e: any) => (_e.db = element.db));
        for (let i = 0; i < imgUrl_.length; i++) {
          const file = imgUrl_[i];
          const name = `${id}-${i}`;
          let res_: any = await uploadImg(
            file.file,
            module,
            name,
            element.param
          );
          files.push({ ...res_, name });
        }
        const forDelete = imgUrlOld.filter((z) => z?.deleted);
        for (let i = 0; i < forDelete.length; i++) {
          const e = forDelete[i];
          await deleteFile({ folder: module, file_name_: e.name });
        }
        files = [...files, ...imgUrlOld.filter((z) => !z?.deleted)];
        values[`${element.db}`] = files;
      }
      if (element.type === "pdf" && operation !== "supprimer") {
        let files = [];
        let pdfUrl_ = pdfUrl.filter((_e: any) => (_e.db = element.db));
        for (let i = 0; i < pdfUrl_.length; i++) {
          const file = pdfUrl_[i];
          const name = `${id}-${i}`;
          let res_: any = await uploadFile(file.file, module, name);
          files.push({ ...res_, name });
        }
        const forDelete = pdfUrlOld.filter((z) => z?.deleted);
        for (let i = 0; i < forDelete.length; i++) {
          const e = forDelete[i];
          await deleteFile({ folder: module, file_name_: e.name });
        }
        files = [...files, ...pdfUrlOld.filter((z) => !z?.deleted)];
        values[`${element.db}`] = files;
      }
      if (
        (element.type === "img" || element.type === "pdf") &&
        operation === "supprimer"
      ) {
        let data_ = values[`${element.db}`];
        for (let i = 0; i < data_.length; i++) {
          const e = data_[i];
          await deleteFile({ folder: module, file_name_: e.name });
        }
      }
      if (element.type === "map") {
        values[`${element.db}`] = values[`${element.db}`].replace(/ /g, "");
      }
      if (element.type === "date") {
        values[`${element.db}`] = dayjs(values[`${element.db}`]).valueOf();
      }
      if (element.type === "number") {
        values[`${element.db}`] =
          values[`${element.db}`] > 0 ? values[`${element.db}`] : 0;
      }
      if (element.type === "switch") {
        values[`${element.db}`] = dataSwitch.get(element.db);
      }
      !values[`${element.db}`] && (values[`${element.db}`] = null);
    }
    return values;
  };

  const additionalDataDefault = async ({ id, operation, user }: any) => {
    let values: any = {};
    let date = Date.now();
    switch (operation) {
      case "ajouter":
        values.id = id;
        values.key = id;
        values.user = { id: user.id, user_nomcomplet: user.user_nomcomplet };
        values.date = date;
        values.updated = date;
        values.deleted = false;
        break;
      case "modifier":
        values.id = id;
        values.user = { id: user.id, user_nomcomplet: user.user_nomcomplet };
        values.updated = date;
        break;
      case "supprimer":
        values.id = id;
        values.deleted = true;
        values.updated = date;
        break;
      default:
        break;
    }
    return values;
  };

  const onFill = (record_: any) => {
    let record__ = { ...record_ };
    let switchMap = new Map();
    for (let i = 0; i < form_data.length; i++) {
      const element = form_data[i];
      if (
        element.type === "select" &&
        typeof element.data.collection === "string"
      ) {
        if (element.data.multipleSelect) {
          let rec_ = record__[`${element.db}`];
          let res_ = [];
          for (let i = 0; i < rec_.length; i++) {
            const elt = rec_[i];
            res_.push(elt.id);
          }
          record__[`${element.db}`] = res_;
        } else record__[`${element.db}`] = record__[`${element.db}`].id;
      } else if (element.type === "date") {
        const date__ = moment(record__[`${element.db}`]).format("YYYY-MM-DD");
        record__[`${element.db}`] = dayjs(date__);
      } else if (element.type === "pdf") {
        let pdf__ = JSON.parse(JSON.stringify(record__[`${element.db}`]));
        setPdfUrlOld(pdf__);
        // const date__ = moment(record__[`${element.db}`]).format("YYYY-MM-DD");
        // record__[`${element.db}`] = dayjs(date__);
      } else if (element.type === "img") {
        let img__ = JSON.parse(JSON.stringify(record__[`${element.db}`]));
        setImgUrlOld(img__);
        // const date__ = moment(record__[`${element.db}`]).format("YYYY-MM-DD");
        // record__[`${element.db}`] = dayjs(date__);
      } else if (element.type === "switch") {
        switchMap.set(element.db, record__[`${element.db}`]);
      }
    }
    setDataSwitch(new Map(switchMap));
    return record__;
    // form.setFieldsValue(record__);
  };

  const onReset = () => form.resetFields();

  const onClose = () => {
    refImg.current = null;
    refPdf.current = null;
    refAudio.current = null;
    files = [];
    setImgUrl([]);
    setPdfUrl([]);
    setAudioUrl([]);
    setOpen(false);
    onReset();
  };

  const changeCheckFCT = (checkedValues: CheckboxValueType[], item: any) => {
    const maMap = new Map(changeCheck);
    maMap.set(item.db, checkedValues);
    setChangeCheck(new Map(maMap));
  };

  const changeRadioFCT = (radioValues: any, item: any) => {
    const maMap = new Map(changeRadio);
    maMap.set(item.db, radioValues);
    setChangeRadio(new Map(maMap));
  };
  /**
   * SEARCH
   */
  const [searchText, setSearchText] = useState("");
  const [searchedColumn, setSearchedColumn] = useState("");
  const searchInput = useRef<InputRef>(null);

  const handleSearch = (
    selectedKeys: string[],
    confirm: (param?: FilterConfirmProps) => void,
    dataIndex: any
  ) => {
    confirm();
    setSearchText(selectedKeys[0]);
    setSearchedColumn(dataIndex);
  };

  const handleReset = (clearFilters: () => void) => {
    clearFilters();
    setSearchText("");
  };

  const getColumnSearchProps_ = getColumnSearchProps({
    searchInput: searchInput,
    handleSearch: handleSearch,
    handleReset: handleReset,
    searchText: searchText,
    setSearchText: setSearchText,
    setSearchedColumn: setSearchedColumn,
    searchedColumn: searchedColumn,
  });

  /**
   *
   */
  const bigUpd = async () => {
    const user = getUserFromCookie();
    if (ctrl > 1) return;

    let mod_ = `client/monberger/data/2025-2026/eleve`;

    const q = query(collection(db, mod_));
    const querySnapshot = await getDocs(q);
    let go_: any = [];
    let prod: any = null;

    querySnapshot.forEach((doc) => {
      let element = doc.data();
      // let user_ = { ...user };
      // delete user_.user;
      //element.mar_lib === "TEST" && (prod = element.produits);
      element.notes = {};
      element.scolarite = {};
      element.inscription = {};
      element.total_scolarite = 0;
      element.total_inscription = 0;
      element.updated = Date.now();
      // element.Abholservice = element.Abholservice.id;
      // element.user = user_;

      /*const mar_img = {
        id: crypto.randomUUID(),
        thumb: false,
        url: element.mar_img.url,
      };

      element.mar_img = mar_img;
      element.region = element.region.id;
      element.user = { id: user.id, user_nomcomplet: user.user_nomcomplet };

      /*element.prod_img = prod_img;
      element.type_produit = element.type;
      delete element.type;

      delete element.img_name;
      delete element.img_thumb;
      delete element.img_url;

      element.id = doc.id;
      element.date = new Date();
      element.user = user;
      */
      go_.push(element);
    });

    console.log("corr", go_);

    for (let index = 0; index < go_.length; index++) {
      const elt = go_[index];
      // getFBTask({
      //   data: elt,
      //   ope_: "set",
      //   coll_: "client/monberger/data/2025-2026/eleve",
      //   id_: elt.id,
      // });
    }
    ++ctrl;
  };
  useEffect(() => {
    bigUpd();
  }, []);

  return {
    additionalDataDefault,
    audioUrl,
    changeCheckFCT,
    changeRadioFCT,
    collection,
    columns,
    dataSelect,
    dataSwitch,
    daysBetween,
    db,
    deleteFile,
    files,
    form,
    generate_image_base64,
    generate_qrcode_base64,
    generate_token,
    getColumnSearchProps_,
    getDaysInMonth,
    getFBQuery,
    getFBTask,
    getFirstAndLastDayOfMonthFromTimestamp,
    getUserFromCookie,
    handleReset,
    handleSearch,
    height,
    imageUrlToBase64,
    imgUrl,
    imgUrlOld,
    info,
    loading,
    onClose,
    onFill,
    onFinish_,
    onSnapshot,
    open,
    operationFct,
    orderBy,
    pdfUrl,
    pdfUrlOld,
    query,
    refAudio,
    refImg,
    refPdf,
    removeUserCookie,
    searchedColumn,
    searchInput,
    searchText,
    sending,
    setAudioUrl,
    setColumns,
    setDataSwitch,
    setImgUrl,
    setImgUrlOld,
    setLoading,
    setOpen,
    setPdfUrl,
    setPdfUrlOld,
    setSearchedColumn,
    setSearchText,
    setSending,
    site_code,
    sort_arr_num,
    sort_arr_str,
    stringToColor,
    thousand_separator,
    uploadFile,
    uploadImg,
    where,
    width,
  };
};

export default useAll;

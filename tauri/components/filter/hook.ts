import { useEffect, useState } from "react";
import useAll from "../all/hook";

import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import localeData from "dayjs/plugin/localeData";
import weekday from "dayjs/plugin/weekday";
import useRoot from "../root/hook";

dayjs.extend(customParseFormat);
dayjs.extend(weekday);
dayjs.extend(localeData);

const useFilter = ({ module, user, form_data, form }: any) => {
  const [recordSelected, setRecordSelected] = useState<any>({});
  const [operation, setOperation] = useState<any>("");

  const {
    classeSelected,
    classeArr,
    dataSelect,
    dataWeb,
    eleveArr,
    matiereArr,
    profArr,
  } = useRoot({ form_data, user, module });

  const _: any = useAll({ form, form_data, user, module, dataSelect });
  const site_code = _.site_code;

  const onFinish = async (values: any) => {
    if (_.sending) return;
    _.setSending(true);

    const id =
      operation === "ajouter" ? crypto.randomUUID() : recordSelected.id;
    const vala = await _.onFinish_({
      id,
      values,
      form_data,
      operation,
      dataSwitch: _.dataSwitch,
      dataSelect: dataSelect,
      deleteFile: _.deleteFile,
      uploadFile: _.uploadFile,
      uploadImg: _.uploadImg,
      changeCheck: _.changeCheck,
      changeRadio: _.changeRadio,
    });
    const valb = await _.additionalDataDefault({ id, operation, user });
    values = { ...vala, ...valb };

    //duplicate site_code
    if (
      operation === "ajouter" &&
      matiereArr.some(
        (e: any) => e.des === values.des && e.classe === values.classe
      )
    ) {
      _.info(`La matière ${values.des} existe déjà.`, "error");
      return;
    }

    _.onClose();
    _.setSending(false);
    _.operationFct({ module, value: values, operation });
  };

  useEffect(() => {
    if (!operation) return;
    if (!recordSelected?.id) return;

    let record_ = _.onFill({ ...recordSelected });
    form.setFieldsValue(record_);

    _.setOpen(true);
  }, [operation]);

  /**
   * RETRIEVE DATA
   */
  // useEffect(() => {
  //   //bigUpd();
  //   if (!module) return;
  //   const q = classeSelected
  //     ? query(
  //         collection(
  //           db,
  //           `client/${user.client}/data/${siteSelected.site_code}/${module}`
  //         ),
  //         where("classe", "==", classeSelected.id)
  //       )
  //     : query(
  //         collection(
  //           db,
  //           `client/${user.client}/data/${siteSelected.site_code}/${module}`
  //         )
  //       );

  //   const unsubscribe = onSnapshot(q, (querySnapshot) => {
  //     let cpt_: number = 1;
  //     let res_: any = [];
  //     querySnapshot.size === 0
  //       ? setDataWeb([])
  //       : querySnapshot.forEach((doc) => {
  //           res_.push({ id: doc.id, ...doc.data() });
  //           cpt_ === querySnapshot.size &&
  //             setDataWeb(sort_arr_num(res_, "date", "desc"));
  //           cpt_++;
  //         });
  //   });
  //   return () => {
  //     unsubscribe();
  //   };
  // }, [classeSelected]);

  return {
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
  };
};

export default useFilter;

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

const useProgramme = ({ module, siteSelected, user, form_data, form }: any) => {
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
  // const retrieveData = async () => {
  //   if (!module) return;
  //   if (!classeSelected) return;
  //   const matiereArr_ = await getTable("matiere");
  //   const matiereArrInClasse = matiereArr_.filter(
  //     (e: any) => e.classe === classeSelected.id
  //   );
  //   setMatiereArr(matiereArrInClasse);
  //   await getDataSelect([...form_data]);
  //   const q = query(
  //     collection(
  //       db,
  //       `client/${user.client}/data/${siteSelected.site_code}/${module}`
  //     )
  //   );
  //   const unsubscribe = onSnapshot(q, (querySnapshot) => {
  //     let cpt_: number = 1;
  //     let res_: any = [];
  //     querySnapshot.size === 0
  //       ? setDataWeb([])
  //       : querySnapshot.forEach((doc) => {
  //           const data: any = { id: doc.id, ...doc.data() };
  //           matiereArrInClasse.some((e: any) => e.id === data.matiere) &&
  //             res_.push(data);
  //           if (cpt_ === querySnapshot.size) {
  //             setDataWeb(res_);
  //           }
  //           cpt_++;
  //         });
  //   });
  //   return () => {
  //     unsubscribe();
  //   };
  // };

  // useEffect(() => {
  //   if (!classeSelected) return;
  //   //bigUpd();
  //   retrieveData();
  // }, [classeSelected]);

  return {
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
  };
};

export default useProgramme;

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

const useEleve = ({ module, user, form_data, form }: any) => {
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
    info,
  } = useRoot({ form_data, user, module });

  const _: any = useAll({ form, form_data, user, module, dataSelect });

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
    if (operation === "ajouter") {
      const prefix = info?.code + "0";
      const rest =
        12 - (prefix.trim().length + eleveArr.length.toString().trim().length);
      const matricule = _.generate_token(rest, true);
      values.scolarite = {};
      values.inscription = {};
      values.total_scolarite = 0;
      values.total_inscription = 0;
      values.matricule = prefix + eleveArr.length.toString() + matricule;
    }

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

  return {
    _,
    dataSelect,
    classeSelected,
    classeArr,
    profArr,
    dataWeb,
    recordSelected,
    setRecordSelected,
    operation,
    setOperation,
    onFinish,
    info,
  };
};

export default useEleve;

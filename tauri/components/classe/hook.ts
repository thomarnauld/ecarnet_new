import { useEffect, useState } from "react";

import moment from "moment";
import "moment/locale/fr"; // without this line it didn't work
import useAll from "../all/hook";
import useRoot from "../root/hook";
moment.locale("fr");

const useClasse = ({ module, user, form_data, form }: any) => {
  const [recordSelected, setRecordSelected] = useState<any>({});
  const [operation, setOperation] = useState<any>("");

  const { classeArr, dataWeb, eleveArr, matiereArr, profArr, dataSelect } =
    useRoot({
      form_data,
      user,
      module,
    });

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
      classeArr.some((e: any) => e.des === values.des)
    ) {
      _.info(`La classe ${values.des} existe déjà.`, "error");
      _.setSending(false);
      return;
    }
    if (
      operation === "supprimer" &&
      eleveArr.filter((e: any) => e.classe === values.id).length > 0
    ) {
      _.info(
        `Pour supprimer la classe, il est nécessaire de supprimer d'abord les élèves de la classe.`,
        "error"
      );
      _.setSending(false);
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
    dataWeb,
    setRecordSelected,
    operation,
    setOperation,
    onFinish,
  };
};

export default useClasse;

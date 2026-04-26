import { useEffect, useState } from "react";

import useAll from "../all/hook";
import useRoot from "../root/hook";

const useProf = ({ module, user, form_data, form }: any) => {
  const [recordSelected, setRecordSelected] = useState<any>({});
  const [operation, setOperation] = useState<any>("");

  const _: any = useAll({ form, form_data, user, module });
  const site_code = _.site_code;

  const { dataWeb, matiereArr, profArr } = useRoot({
    form_data,
    user,
    module,
  });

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
      dataSelect: _.dataSelect,
      deleteFile: _.deleteFile,
      uploadFile: _.uploadFile,
      uploadImg: _.uploadImg,
      changeCheck: _.changeCheck,
      changeRadio: _.changeRadio,
    });
    const valb = await _.additionalDataDefault({ id, operation, user });
    values = { ...vala, ...valb };

    if (
      operation === "ajouter" &&
      profArr.some((e: any) => e.nom === values.nom)
    ) {
      _.info(`Le prof ${values.nom} existe déjà.`, "error");
      _.setSending(false);
      return;
    }
    if (
      operation === "supprimer" &&
      matiereArr.some((e: any) => e.prof === values.id)
    ) {
      _.info(
        `Pour supprimer le prof., il est nécessaire de supprimer d'abord les matières rattachés au prof.`,
        "error"
      );
      _.setSending(false);
      return;
    }
    _.onClose();
    _.setSending(false);
    _.operationFct({ module, value: values, operation: operation });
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
    dataWeb,
    setRecordSelected,
    operation,
    setOperation,
    onFinish,
  };
};

export default useProf;

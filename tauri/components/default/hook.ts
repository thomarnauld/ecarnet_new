import { useWindowSize } from "@react-hook/window-size";
import { useEffect, useState } from "react";

import useAll from "../all/hook";
import useRoot from "../root/hook";

const useDefault = ({ module, siteSelected, user, form_data, form }: any) => {
  const [width, height] = useWindowSize();

  const [recordSelected, setRecordSelected] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [showBadge, setShowBadge] = useState(false);
  const [operation, setOperation] = useState<any>("");
  const [sending, setSending] = useState(false);
  const [columns, setColumns] = useState<any>([]);

  const { dataSelect, dataWeb } = useRoot({ form_data, user, module });

  const _: any = useAll({ form, form_data, user, module, dataSelect });
  const site_code = _.site_code;

  const updEtat = async (etat: string, id: string) => {
    _.getFBTask({
      data: { etat },
      ope_: "upd",
      coll_: `client/${user.client}/data/${siteSelected.site_code}/employe`,
      id_: id,
    });
  };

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
    onFinish,
    updEtat,
    width,
    height,
    dataWeb,
    dataSelect,
    sending,
    open,
    showBadge,
    setShowBadge,
    columns,
    setColumns,
    operation,
    setOperation,
    loading,
    setLoading,
    recordSelected,
    setRecordSelected,
  };
};

export default useDefault;

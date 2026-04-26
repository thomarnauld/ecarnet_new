import { useEffect, useState } from "react";

import useAll from "../all/hook";
import useRoot from "../root/hook";

const usePrivilege = ({ module, user, form_data, form }: any) => {
  const [recordSelected, setRecordSelected] = useState<any>({});
  const [operation, setOperation] = useState<any>("");

  const { dataWeb, classeArr, profArr, privilegeArr, dataSelect } = useRoot({
    form_data,
    user,
    module,
    coll_: `client/${user.client}/privilege`,
  });

  // const { site } = useSelector((state: RootState) => state.data);
  // const dataSelect = { privilege: privilegeArr };

  const _: any = useAll({ form, form_data, user, module, dataSelect });
  // const site_code = _.site_code;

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
    _.operationFct({
      module,
      value: values,
      operation,
      coll_: `client/${user.client}/privilege`,
    });
    _.setSending(false);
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
    recordSelected,
    setRecordSelected,
    operation,
    setOperation,
    onFinish,
  };
};

export default usePrivilege;

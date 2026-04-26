import { useEffect, useState } from "react";

import { useSelector } from "react-redux";
import { RootState } from "../../store/configureStore";
import useAll from "../all/hook";
import useRoot from "../root/hook";

const useUser = ({ module, user, form_data, form }: any) => {
  const [recordSelected, setRecordSelected] = useState<any>({});
  const [operation, setOperation] = useState<any>("");
  const { dataWeb, classeArr, profArr, privilegeArr } = useRoot({
    form_data,
    user,
    module,
    coll_: `user`,
  });

  const { site } = useSelector((state: RootState) => state.data);
  // const dataSelect = { site: site, privilege: privilegeArr };

  const _: any = useAll({
    form,
    form_data,
    user,
    module,
    dataSelect: { site: site, privilege: privilegeArr },
  });
  const site_code = _.site_code;
  // console.log({ site: site, privilege: privilegeArr });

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
      dataSelect: { site: site, privilege: privilegeArr },
      deleteFile: _.deleteFile,
      uploadFile: _.uploadFile,
      uploadImg: _.uploadImg,
      changeCheck: _.changeCheck,
      changeRadio: _.changeRadio,
    });
    const valb = await _.additionalDataDefault({ id, operation, user });
    values = { ...vala, ...valb };
    values.client = user.client;
    _.setSending(false);

    if (
      operation === "ajouter" &&
      dataWeb.some((e: any) => e.user_nomcomplet === values.user_nomcomplet)
    ) {
      _.info(`L'utilisateur ${values.user_nomcomplet} existe déjà.`, "error");
      _.setSending(false);
      return;
    }

    if (
      operation === "ajouter" &&
      dataWeb.some((e: any) => e.email === values.email)
    ) {
      _.info(`L'email ${values.email} existe déjà.`, "error");
      _.setSending(false);
      return;
    }

    _.onClose();
    _.operationFct({
      module,
      value: values,
      operation,
      coll_: `user`,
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
    site,
    privilegeArr,
    dataWeb,
    recordSelected,
    setRecordSelected,
    operation,
    setOperation,
    onFinish,
  };
};

export default useUser;

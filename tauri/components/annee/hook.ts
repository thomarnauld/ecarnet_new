import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/configureStore";
import useAll from "../all/hook";
import useRoot from "../root/hook";

const useAnnee = ({ module, user, form_data, form }: any) => {
  const dispatch = useDispatch();

  const [recordSelected, setRecordSelected] = useState<any>({});
  const [operation, setOperation] = useState<any>("");

  const { siteArr } = useRoot({
    form_data,
    user,
    module,
    coll_: `client/${user.client}/site`,
  });

  const { site } = useSelector((state: RootState) => state.data);
  const dataSelect = { annee: site };

  const _: any = useAll({ form, form_data, user, module, dataSelect });
  const site_code = _.site_code;

  const reduceData = useSelector((state: RootState) => {
    return state.data;
  });

  const addTable = async (data: any, coll_: string, site_code_: string) => {
    _.getFBTask({
      data,
      ope_: "set",
      coll_: `client/${user.client}/data/${site_code_}/${coll_}`,
      id_: data.id,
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
    values.site_code = values.site_code.replaceAll(/\s/g, "");

    //duplicate site_code
    if (
      operation === "ajouter" &&
      site.some((e: any) => e.site_code === values.site_code)
    ) {
      _.info(`L'année ${values.site_code} existe déjà.`, "error");
      _.setSending(false);
      return;
    }

    const siteSelected = reduceData.siteSelected?.site_code;

    const reduceData_ = reduceData?.data?.[`${siteSelected}`];
    // console.log("111 5 reduceData_", reduceData_);

    //get classe from year selected
    if (reduceData_) {
      if (reduceData_.classe) {
        if (operation === "supprimer" && reduceData_.classe.length > 0) {
          _.info(
            `Pour supprimer l'année, il est nécessaire de supprimer d'abord les classes.`,
            "error"
          );
          _.setSending(false);
          return;
        }
      }
      if (reduceData_.prof) {
        if (operation === "supprimer" && reduceData_.prof.length > 0) {
          _.info(
            `Pour supprimer l'année, il est nécessaire de supprimer d'abord les profs.`,
            "error"
          );
          _.setSending(false);
          return;
        }
      }
    }

    let siteSelected_ = reduceData.siteSelected;
    if (
      operation === "supprimer" &&
      siteSelected_?.site_code === siteSelected
    ) {
      _.info(
        `Pour supprimer l'année, il est nécessaire de la désélectionner.`,
        "error"
      );
      _.setSending(false);
      return;
    }

    if (
      operation === "modifier" &&
      siteSelected_?.site_code === siteSelected &&
      !recordSelected?.etat
    ) {
      _.info(
        `Pour modifier l'année, il est nécessaire de la désélectionner.`,
        "error"
      );
      _.setSending(false);
      return;
    }
    console.log("111 siteSelected_", siteSelected_);
    console.log("111 recordSelected", recordSelected);
    // _.setSending(false);
    // return;

    //copier donnee
    if (siteSelected) {
      const { classe, prof, matiere, eleve, edt, fourniture, programme } =
        reduceData?.data?.[`${siteSelected}`];
      console.log("111 ", {
        classe,
        prof,
        matiere,
        eleve,
        edt,
        fourniture,
        programme,
      });
      if (classe)
        for (let i = 0; i < classe.length; i++)
          addTable(classe[i], "classe", values.site_code);
      if (prof)
        for (let i = 0; i < prof.length; i++)
          addTable(prof[i], "prof", values.site_code);
      if (matiere)
        for (let i = 0; i < matiere.length; i++)
          addTable(matiere[i], "matiere", values.site_code);
      if (eleve)
        for (let i = 0; i < eleve.length; i++) {
          let e = { ...eleve[i] };
          const classeSuperieure = classe?.find(
            (u) => u.id === e.classe
          )?.classe;
          classeSuperieure && (e.classe = classeSuperieure);
          addTable(e, "eleve", values.site_code);
        }
      if (edt)
        for (let i = 0; i < edt.length; i++)
          addTable(edt[i], "edt", values.site_code);
      if (fourniture)
        for (let i = 0; i < fourniture.length; i++)
          addTable(fourniture[i], "fourniture", values.site_code);
      if (programme)
        for (let i = 0; i < programme.length; i++)
          addTable(programme[i], "programme", values.site_code);
    }

    // _.onClose();
    _.operationFct({
      module,
      value: values,
      operation,
      coll_: `client/${user.client}/site`,
    });
    // _.setSending(false);
    setTimeout(() => window.location.reload(), 2000);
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
    siteArr,
    recordSelected,
    setRecordSelected,
    operation,
    setOperation,
    onFinish,
  };
};

export default useAnnee;

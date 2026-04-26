import { useState } from "react";
import useAll from "../all/hook";
import useRoot from "../root/hook";

const usePresence = ({ module, siteSelected, user, form_data, form }: any) => {
  const [editBulletin, setEditBulletin] = useState<any>(null);
  const [dateSelected, setDateSelected] = useState<number>(Date.now());
  const [operation, setOperation] = useState<any>("");
  const [columnsEdit, setColumnsEdit] = useState<any>();

  const {
    classeSelected,
    classeArr,
    dataSelect,
    eleveArr,
    edtArr,
    matiereArr,
    profArr,
    dataWeb,
  } = useRoot({ form_data, user, module });

  const _: any = useAll({ form, form_data, user, module, dataSelect });
  const site_code = _.site_code;

  const updTable = async (data: any) => {
    //get control pour le jour dans une classe
    const { rep, res }: any = await _.getFBTask({
      data: {},
      ope_: "get",
      coll_: `client/${user.client}/data/${site_code}/presence`,
      id_: data.id,
    });

    if (rep) {
      let control_ = res.control;
      control_[`${data.edt}`] = data.get_control;
      _.getFBTask({
        data: {
          // id: data.id,
          // key: data.id,
          control: control_,
          // matiere: data.matiere,
          // prof: data.prof,
          // hr_deb: data.hr_deb,
          // hr_fin: data.hr_fin,
          // jour: data.jour,
          // classe: data.classe,
          updated: Date.now(),
        },
        ope_: "upd",
        coll_: `client/${user.client}/data/${site_code}/presence`,
        id_: data.id,
      });
    } else {
      _.getFBTask({
        data: {
          id: data.id,
          key: data.id,
          // [`control.${data.edt}`]: data.get_control,
          control: { [`${data.edt}`]: data.get_control },
          matiere: data.matiere,
          prof: data.prof,
          hr_deb: data.hr_deb,
          hr_fin: data.hr_fin,
          jour: data.jour,
          classe: data.classe,
          date: Date.now(),
          updated: Date.now(),
          deleted: false,
        },
        ope_: "set",
        coll_: `client/${user.client}/data/${site_code}/presence`,
        id_: data.id,
      });
    }
  };

  return {
    dateSelected,
    setDateSelected,
    updTable,
    editBulletin,
    setEditBulletin,

    _,
    dataWeb,
    columnsEdit,
    setColumnsEdit,
    matiereArr,
    dataSelect,
    classeSelected,
    edtArr,
    eleveArr,
    classeArr,
    profArr,
    operation,
    setOperation,
  };
};

export default usePresence;

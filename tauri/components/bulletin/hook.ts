import moment from "moment";
import "moment/locale/fr"; // without this line it didn't work
import { useState } from "react";
import useAll from "../all/hook";
import useRoot from "../root/hook";
moment.locale("fr");

const useBulletin = ({ module, siteSelected, user, form_data, form }: any) => {
  const [editBulletin, setEditBulletin] = useState<any>(null);

  const [columnsEdit, setColumnsEdit] = useState<any>([]);

  const {
    presenceArr,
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

  const updTable = async (data: any, id: string) => {
    _.getFBTask({
      data,
      ope_: "upd",
      coll_: `client/${user.client}/data/${site_code}/eleve`,
      id_: id,
    });
  };

  return {
    updTable,
    editBulletin,
    setEditBulletin,

    _,
    site_code,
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
    presenceArr,
  };
};

export default useBulletin;

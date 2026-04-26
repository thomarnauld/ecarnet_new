import { useWindowSize } from "@react-hook/window-size";
import { useEffect, useState } from "react";

import moment from "moment";
import "moment/locale/fr"; // without this line it didn't work
moment.locale("fr");

import useAll from "../all/hook";
import useRoot from "../root/hook";

const useCaisse = ({ module, user, form_data, form }: any) => {
  const [width, height] = useWindowSize();

  const [recordSelected, setRecordSelected] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [operation, setOperation] = useState<any>("");
  const [columns, setColumns] = useState<any>([]);

  const { dataWeb, mvtArr, info } = useRoot({ form_data, user, module });

  const _: any = useAll({
    form,
    form_data,
    user,
    module,
    dataSelect: {
      mvt: [...mvtArr].reduce(
        (acc: any, cur) =>
          (acc = [...acc, { ...cur, des: cur?.des + `(${cur?.mvt})` }]),
        []
      ),
    },
  });
  const site_code = _.site_code;

  const updEtat = async (etat: string, id: string) => {
    _.getFBTask({
      data: { etat },
      ope_: "upd",
      coll_: `client/${user.client}/data/${site_code}/employe`,
      id_: id,
    });
  };

  const updTable = async (data: any, id: string, ope_: string) => {
    _.getFBTask({
      data,
      ope_,
      coll_: `client/${user.client}/data/${site_code}/caisse`,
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
      dataSelect: {},
      deleteFile: _.deleteFile,
      uploadFile: _.uploadFile,
      uploadImg: _.uploadImg,
      changeCheck: _.changeCheck,
      changeRadio: _.changeRadio,
    });
    const valb = await _.additionalDataDefault({ id, operation, user });
    values = { ...vala, ...valb };
    if (operation === "ajouter") {
      let caisse_curr = 0;

      //get caisse courante
      const cc_: any = await _.getFBTask({
        data: {},
        ope_: "get",
        coll_: `client/${user.client}/data/${site_code}/current/`,
        id_: "caisse",
      });

      cc_.rep && (caisse_curr = cc_.res.montant);

      //date du jour
      let jour = moment().format("DD MMMM YYYY");

      //check si date est deja dans caisse?
      const { rep, res }: any = await _.getFBQuery({
        coll_: `client/${user.client}/data/${site_code}/caisse`,
        where_: [{ key: "jour", operator: "==", value: jour }],
      });

      if (rep) {
        //si jour dans caisse
        //autres
        const opeId = crypto.randomUUID();
        values.totale =
          res[0].totale +
          parseInt(values.mvt.mvt === "ENTREE" ? values.montant : 0);
        values.totals =
          res[0].totals -
          parseInt(values.mvt.mvt === "SORTIE" ? values.montant : 0);
        values.cloture =
          values.mvt.mvt === "SORTIE"
            ? caisse_curr - parseInt(values.montant)
            : caisse_curr + parseInt(values.montant);

        await updTable(
          {
            totale: values.totale,
            totals: values.totals,
            cloture: values.cloture,
            updated: Date.now(),
            [`operation.${opeId}`]: {
              id: opeId,
              montant: parseInt(values.montant),
              commentaire: values.comment ? values.comment : "",
              etat: true,
              mvt: values.mvt,
              user: { id: user.id, user_nomcomplet: user.user_nomcomplet },
              date: Date.now(),
            },
          },
          res[0].id,
          "upd"
        );
        await _.getFBTask({
          data: { montant: values.cloture },
          ope_: "set",
          coll_: `client/${user.client}/data/${site_code}/current`,
          id_: "caisse",
        });
      } else {
        //si jour n'est pas dans caisse
        //alors creer jour
        values.jour = jour;
        //autres
        const opeId = crypto.randomUUID();
        values.ouverture = caisse_curr;
        values.totale =
          values.mvt.mvt === "ENTREE" ? parseInt(values.montant) : 0;
        values.totals =
          values.mvt.mvt === "SORTIE" ? -parseInt(values.montant) : 0;
        values.cloture =
          values.mvt.mvt === "SORTIE"
            ? caisse_curr - parseInt(values.montant)
            : caisse_curr + parseInt(values.montant);
        values.operation = {};
        values.operation[`${opeId}`] = {
          id: opeId,
          montant: parseInt(values.montant),
          commentaire: values.comment ? values.comment : "",
          etat: true,
          mvt: values.mvt,
          user: { id: user.id, user_nomcomplet: user.user_nomcomplet },
          date: Date.now(),
        };
        await _.getFBTask({
          data: { montant: values.cloture },
          ope_: "set",
          coll_: `client/${user.client}/data/${site_code}/current`,
          id_: "caisse",
        });
        delete values.mvt;
        delete values.montant;
        delete values.commentaire;
        _.operationFct({ module, value: values, operation, form_data });
      }
    }
    _.onClose();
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
    info,
    mvtArr,
    thousand_separator: _.thousand_separator,
    onFinish,
    updEtat,
    width,
    height,
    dataWeb,
    open,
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

export default useCaisse;

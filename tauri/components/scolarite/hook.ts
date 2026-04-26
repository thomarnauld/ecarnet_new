import { useEffect, useState } from "react";

import useAll from "../all/hook";
import useRoot from "../root/hook";

const useScolarite = ({ module, user, form_data, form, mode }: any) => {
  const [recordSelected, setRecordSelected] = useState<any>({});
  const [showBulletin, setShowBulletin] = useState<any>(false);
  const [operation, setOperation] = useState<any>("");
  const [openModal, setOpenModal] = useState(false);
  const [modalData, setModalData] = useState<any>({
    titre: "",
    des: "",
    fct: null,
  });

  const {
    classeSelected,
    classeArr,
    dataSelect,
    dataWeb,
    eleveArr,
    profArr,
    mvtArr,
    info,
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
      // const { rep, res }: any = await getFBQuery({
      //   coll_: `client/${user.client}/data/${siteSelected.site_code}/contracter`,
      //   where_: [{ key: "etat", operator: "==", value: true }],
      //   sort_: [],
      //   lastVisible: null,
      //   row: 0,
      // });
      // if (rep) {
      //   for (let i = 0; i < values.employe.length; i++) {
      //     let item = values.employe[i];
      //     const _contrat = res.find((e_: any) => e_.employe === item.id); // has contract
      //     if (_contrat) {
      //       // _contrat && (item.contrat = _contrat);
      //       item.anciennete = _contrat?.anciennete;
      //       item.communication_internet = _contrat?.communication_internet;
      //       item.type_contrat_id = _contrat?.contrat?.id;
      //       item.type_contrat_titre = _contrat?.contrat?.contrat_titre;
      //       item.contrat_datdeb = _contrat?.datDeb;
      //       item.contrat_datfin = _contrat?.datFin;
      //       item.eau_electricite = _contrat?.eau_electricite;
      //       item.contrat_etat = _contrat?.etat;
      //       item.contrat_id = _contrat?.id;
      //       item.irpp = _contrat?.irpp;
      //       item.logement = _contrat?.logement;
      //       item.nb_anciennete = _contrat?.nb_anciennete;
      //       item.pension = _contrat?.pension;
      //       item.retenue_absence = _contrat?.retenue_absence;
      //       item.salaire = _contrat?.salaire;
      //       item.tcs = _contrat?.tcs;
      //       //salaire brute
      //       const _salaire = _contrat?.salaire ? _contrat?.salaire : 0;
      //       //le calcule de la prime d'anciennete se base sur le contrat actif actuellement
      //       //pour l'employé et la date de la periode sélectionnée
      //       //** */
      //       //calcule du nombre d'année écoulé entre la date de debut de contrat de la date de la periode sélectionnée.
      //       const dat_engagement = item.engagement;
      //       const dat_deb_periode = values?.periodeDeb;
      //       const annee_anciennete = getYearCount(dat_engagement, dat_deb_periode);
      //       const _contrat_anciennete = _contrat?.anciennete ? _contrat?.anciennete : 0;
      //       const _contrat_nb_anciennete = _contrat?.nb_anciennete ? _contrat?.nb_anciennete : 0;
      //       const _contrat_pension = _contrat?.pension ? _contrat?.pension : 0;
      //       const _contrat_retenue_absence = _contrat?.retenue_absence ? _contrat?.retenue_absence : 0;
      //       const _contrat_irpp = _contrat?.irpp ? _contrat?.irpp : 0;
      //       const _contrat_tcs = _contrat?.tcs ? _contrat?.tcs : 0;
      //       const _contrat_assur_ps = _contrat?.assurance_maladie_univ_ps ? _contrat?.assurance_maladie_univ_ps : 0;
      //       const _contrat_assur_pp = _contrat?.assurance_maladie_univ_pp ? _contrat?.assurance_maladie_univ_pp : 0;
      //       const _contrat_charge_patronale = _contrat?.charge_patronal ? _contrat?.charge_patronal : 0;
      //       const _contrat_retenue_solidarite = _contrat?.retenue_solidarite ? _contrat?.retenue_solidarite : 0;
      //       /** avanatges */
      //       const _prime_anciennete = _contrat_nb_anciennete > 0 && annee_anciennete >= _contrat_nb_anciennete ? (_salaire * _contrat_anciennete) / 100 : 0;
      //       const _prime_logement = _contrat?.logement ? _contrat?.logement : 0;
      //       const _prime_eau_electricite = _contrat?.eau_electricite ? _contrat?.eau_electricite : 0;
      //       const _prime_communication_internet = _contrat?.communication_internet ? _contrat?.communication_internet : 0;
      //       /** deduction */
      //       //cnss
      //       const _pension = _contrat_pension > 0 ? (_salaire * _contrat_pension) / 100 : 0;
      //       //calcule des heures d'absence non justifiee pour la periode
      //       const nb_hr_absence = 0; //apres
      //       //retenu sur salaire pour 1 hr. d'absence
      //       const retenu_absence = _contrat_retenue_absence * nb_hr_absence;
      //       //retenu assurance maladie univ pp
      //       const assur_pp = _contrat_assur_pp > 0 ? (_salaire * _contrat_assur_pp) / 100 : 0;
      //       const assur_ps = _contrat_assur_ps > 0 ? (_salaire * _contrat_assur_ps) / 100 : 0;
      //       const charge_patronale = _contrat_charge_patronale > 0 ? (_salaire * _contrat_charge_patronale) / 100 : 0;
      //       const retenue_solidarite = _contrat_pension > 0 ? (_salaire * _contrat_pension) / 100 : 0;
      //       /** impot */
      //       const irpp = _contrat_irpp > 0 ? (_salaire * _contrat_irpp) / 100 : 0;
      //       const tcs = _contrat_tcs > 0 ? (_salaire * _contrat_tcs) / 100 : 0;
      //       /** charge patronale */
      //       const _charge_patronale = assur_pp + charge_patronale;
      //       /** calcul */
      //       const _hr_absence = 0;
      //       const _avantage = _prime_anciennete + _prime_logement + _prime_eau_electricite + _prime_communication_internet;
      //       const _deduction = _pension + retenu_absence + assur_ps + retenue_solidarite;
      //       const _impot = irpp + tcs;
      //       const _salaire_net = _salaire + _avantage - (_deduction + _impot);
      //       salaire += _salaire;
      //       hr_absence += _hr_absence;
      //       avantage += _avantage;
      //       deduction += _deduction;
      //       impot += _impot;
      //       salaire_net += _salaire_net;
      //       item.hr_absence = _hr_absence;
      //       item.avantage = _avantage;
      //       item.deduction = _deduction;
      //       item.impot = _impot;
      //       item.salaire_net = _salaire_net;
      //       item.charge_patronale = _charge_patronale;
      //       employe_.push(item);
      //     }
      //   }
      //   values.employe = employe_;
      //   values.salaire = salaire;
      //   values.hr_absence = hr_absence;
      //   values.avantage = avantage;
      //   values.deduction = deduction;
      //   values.impot = impot;
      //   values.salaire_net = salaire_net;
      // }
      values.scolarite = {};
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
    info,
    classeSelected,
    updTable,
    showBulletin,
    setShowBulletin,
    openModal,
    setOpenModal,
    modalData,
    setModalData,
    classeArr,
    eleveArr:
      mode === "inscription" ? eleveArr.filter((e) => e.nouveau) : eleveArr,
    mvtArr,
    setRecordSelected,
    operation,
    setOperation,
    onFinish,
  };
};

export default useScolarite;

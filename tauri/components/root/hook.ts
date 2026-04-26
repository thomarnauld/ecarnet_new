import { useEffect, useState } from "react";

import { startAfter } from "firebase/firestore";
import { useDispatch, useSelector } from "react-redux";

import { siteKeyType } from "../../helpers/type";
import useCommon from "../../hooks/useCommon";
import { addData, updSite } from "../../store/Reducers/dataSlice";
import { RootState } from "../../store/configureStore";

const useRoot = ({
  form_data,
  user,
  module,
  coll_,
}: {
  form_data?: any;
  user?: any;
  module?: siteKeyType;
  coll_?: string;
}) => {
  const site_code = useSelector(
    (state: RootState) => state.data.siteSelected?.site_code
  );
  const theColl_ = coll_ || `client/${user.client}/data/${site_code}/${module}`;

  const classeSelected = useSelector((state: RootState) => {
    return state.data.classeSelected;
  });
  const classeArr = useSelector((state: RootState) => {
    return site_code ? state.data.data?.[site_code]?.classe || [] : [];
  });
  const matiereArr = useSelector((state: RootState) => {
    return site_code ? state.data.data?.[`${site_code}`]?.matiere || [] : [];
  });
  const eleveArr = useSelector((state: RootState) => {
    return site_code ? state.data.data?.[`${site_code}`]?.eleve || [] : [];
  });
  const profArr = useSelector((state: RootState) => {
    return site_code ? state.data.data?.[`${site_code}`]?.prof || [] : [];
  });
  const edtArr = useSelector((state: RootState) => {
    return site_code ? state.data.data?.[`${site_code}`]?.edt || [] : [];
  });
  const presenceArr = useSelector((state: RootState) => {
    return site_code ? state.data.data?.[`${site_code}`]?.presence || [] : [];
  });
  const mvtArr = useSelector((state: RootState) => {
    return site_code ? state.data.data?.[`${site_code}`]?.mvt || [] : [];
  });
  const privilegeArr = useSelector((state: RootState) => {
    return site_code ? state.data.data?.[`${site_code}`]?.privilege || [] : [];
  });
  const siteArr = useSelector((state: RootState) => {
    return site_code ? state.data.site || [] : [];
  });
  const dataWeb: any = useSelector((state: RootState) => {
    return module && site_code
      ? state.data.data?.[`${site_code}`]?.[`${module}`] || []
      : [];
  });
  const info: any = useSelector((state: RootState) => {
    return state.data.info;
  });

  const dispatch = useDispatch();
  const [dataSelect, setDataSelect] = useState<any>(null);

  const { getFBQuery, db, query, orderBy, onSnapshot, collection } =
    useCommon();

  /**
   *
   */
  const getData = async () => {
    if (!module) return;
    if (!site_code) return;

    let dataFiltered =
      form_data.filter(
        (e: any) =>
          e.type === "select" ||
          e.type === "single_select" ||
          e.type === "single_select_filter"
      ) || [];

    let res_: any = {};

    for (let i = 0; i < dataFiltered.length; i++) {
      const elt = dataFiltered[i];
      const coll = elt.data.collection;
      if (["matiere", "eleve", "prof", "classe"].includes(coll)) {
        coll === "classe" && (res_[coll] = classeArr);
        coll === "eleve" && (res_[coll] = eleveArr);
        coll === "prof" && (res_[coll] = profArr);
        coll === "matiere" && (res_[coll] = matiereArr);
      } else {
        // console.log("elt ==========", elt);
        if (typeof elt.data.collection === "string") {
          const rep: any = await getFBQuery({
            coll_: `client/${user.client}/data/${site_code}/${coll}`,
            sort_: [{ key: `${elt.data.optionLabel[1]}`, value: "asc" }],
          });
          rep.rep && (res_[coll] = rep.res);
        }
      }
    }
    setDataSelect(res_);
    //
    let afterClauses: any = [];

    if (module === "site") {
      afterClauses =
        siteArr.length > 0
          ? [startAfter(siteArr[siteArr.length - 1].updated)]
          : [];
    } else {
      afterClauses =
        dataWeb.length > 0
          ? [startAfter(dataWeb[dataWeb.length - 1].updated)]
          : [];
    }

    const q = query(
      collection(db, theColl_),
      orderBy("updated", "asc"),
      ...afterClauses
    );
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      let cpt_: number = 1;
      let res_: any = [];

      querySnapshot.forEach((doc) => {
        res_.push({ id: doc.id, ...doc.data() });
        if (cpt_ === querySnapshot.size) {
          // console.log("res_", module, res_);
          console.log("111 1");
          module === "site"
            ? dispatch(updSite(res_))
            : dispatch(addData({ key: `${module}`, value: res_ }));
        }
        cpt_++;
      });
    });
    return () => {
      unsubscribe();
    };
  };

  useEffect(() => {
    getData();
  }, []);

  return {
    classeSelected,
    site_code,
    siteArr,
    edtArr,
    classeArr,
    eleveArr,
    matiereArr,
    profArr,
    presenceArr,
    mvtArr,
    privilegeArr,
    dataSelect,
    dataWeb,
    info,
  };
};

export default useRoot;

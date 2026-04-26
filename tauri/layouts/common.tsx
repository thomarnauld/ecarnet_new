import {
  BookFilled,
  CodeFilled,
  ControlFilled,
  EuroCircleFilled,
  FileAddFilled,
} from "@ant-design/icons";
import {
  ConfigProvider,
  Flex,
  Layout,
  Menu,
  MenuProps,
  Progress,
  Spin,
  Typography,
} from "antd";
import frFR from "antd/locale/fr_FR";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { config } from "../helpers/config";
import { GetFBQueryResult, siteKeyType, siteType } from "../helpers/type";
import useCommon from "../hooks/useCommon";
import useCookies from "../hooks/useCookies";
import routes from "../routes";
import { persistor, RootState } from "../store/configureStore";
import {
  addData,
  addInfo,
  addSite,
  addVersion,
  clearAllData,
  updClasseSelected,
  updSiteActivated,
  updSiteSelected,
} from "../store/Reducers/dataSlice";
import sty from "../styles/admin.module.css";
const { Text, Paragraph, Title } = Typography;
const { Footer, Sider } = Layout;

type MenuItem = Required<MenuProps>["items"][number];
let menu_: MenuItem[] = [];

let loadData = true;
let loadCount = 0;
let privilege: any = [];

const AdminLayout = (props: any) => {
  // const { site, siteLV, classeSelected, siteSelected, version } = useSelector(
  //   (state: RootState) => state.data
  // );

  const reduceData: any = useSelector((state: RootState) => state.data);
  const dispatch = useDispatch();

  const { getFBQuery, getFBTask, info, generate_image_base64 } = useCommon();

  const [items, setItems] = useState<MenuItem[]>([]);
  const [collapsed, setCollapsed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  const router = useRouter();
  const modul_: string = router.route.split("/")[1];

  const { removeUserCookie, getUserFromCookie } = useCookies();
  const user = getUserFromCookie();
  const config_: any = loadData ? config[`${modul_}`] : null;

  const retrieveData = async ({
    lastVisible,
    module,
    theColl_,
  }: {
    client_des?: string;
    site_code?: string;
    lastVisible?: number | null;
    module?: siteKeyType;
    theColl_: string;
    lastUpd?: number;
  }) => {
    console.log("first 111 2 retrieveData", { lastVisible, module, theColl_ });
    if (module) {
      let q: GetFBQueryResult = await getFBQuery({
        coll_: theColl_,
        sort_: [{ key: "updated", value: "asc" }],
        lastVisible,
      });
      if (q.res.length > 0) {
        console.log("111 3", { key: `${module}`, value: q.res });
        // console.log(`webVersion ${lastVisible} ${module} -->`, q.res);
        dispatch(addData({ key: `${module}`, value: q.res }));
      }
    }
  };

  const loadData_ = async (client_des: string) => {
    if (loadCount > 0) return;
    ++loadCount;

    let info_: any = await getFBTask({
      data: {},
      ope_: "get",
      coll_: `client/${client_des}/info`,
      id_: `info`,
    });

    if (info_.rep) {
      const logo_: any = info_.res?.logo?.[0]?.url
        ? await generate_image_base64(info_.res?.logo?.[0]?.url)
        : null;
      let info__ = { ...info_.res };
      info__.logo_ = logo_.rep ? logo_.url : null;
      dispatch(addInfo(info__));
    }

    // let wv: any = await getFBTask({
    //   data: {},
    //   ope_: "get",
    //   coll_: `client/${client_des}/version`,
    //   id_: `version`,
    // });

    // console.log("wv.res", JSON.stringify(wv.res));
    console.log("first userFromDB", {
      data: {},
      ope_: "get",
      coll_: "user",
      id_: user.id,
    });
    const userFromDB: any = await getFBTask({
      data: {},
      ope_: "get",
      coll_: "user",
      id_: user.id,
    });

    const siteQ: GetFBQueryResult = await getFBQuery({
      coll_: `client/${client_des}/site`,
      sort_: [{ key: "updated", value: "asc" }],
    });

    const userFromDB_ = userFromDB?.res?.updated;
    if (userFromDB_) {
      if (userFromDB_ !== user.updated) {
        info("Vos données ont été mises à jour.", "error");
        removeUserCookie();
        window.location.href = `/auth`;
        return;
      }
    }

    const siteQData: siteType[] = siteQ.rep
      ? siteQ.res.filter((e) => !e?.deleted)
      : [];
    // console.log("siteQData", siteQData);
    if (siteQData.length > 0) dispatch(addSite(siteQData));

    //get list site active
    let site_activated: siteType[] = [];
    if (user.site.length === 0)
      site_activated = reduceData.site.filter((e: any) => e.etat);
    else
      for (let if_ = 0; if_ < reduceData.site.length; if_++) {
        const el_ = reduceData.site[if_];
        user.site.some((e: any) => e === el_.id && el_.etat) &&
          site_activated.push(el_);
      }

    if (site_activated.length === 0) {
      info(
        "Vous n'avez pas d'accès aux données des années scolaires actives.",
        "error"
      );
      removeUserCookie();
      window.location.href = `/auth`;
      //router.push(`/auth`);
      return;
    }
    dispatch(updSiteActivated(site_activated));

    let site_sel = reduceData.siteSelected
      ? reduceData.siteSelected
      : site_activated[0];
    dispatch(updSiteSelected(site_sel));

    // if (wv.rep) {
    // let webVersion = { ...wv.res };
    // delete webVersion.id;

    const webVersion = {
      mvt: 0,
      edt: 0,
      classe: 0,
      privilege: 0,
      matiere: 0,
      fourniture: 0,
      presence: 0,
      prof: 0,
      programme: 0,
      eleve: 0,
    };
    let prg_ = 0;
    for (const [key, value] of Object.entries(webVersion)) {
      // if (value !== reduceData?.version?.[`${key}`]) {
      ++prg_;
      setProgress((prg_ * 100) / Object.entries(webVersion).length);
      let localData = reduceData?.data?.[`${site_sel?.site_code}`]?.[`${key}`];
      const lastData =
        localData?.length > 0 ? localData[localData.length - 1].updated : null;
      const theColl_ =
        key === "privilege"
          ? `client/${user.client}/privilege`
          : `client/${user.client}/data/${site_sel?.site_code}/${key}`;
      await retrieveData({
        lastVisible: lastData,
        module: key as siteKeyType,
        theColl_,
      });
      // }
    }
    dispatch(addVersion(webVersion));
    // }

    //menu generator
    if (user.privilege === "26") {
      menu_ = routes.routesAdmin;
    } else {
      const privilege_ = await getFBQuery({
        coll_: `client/${client_des}/privilege`,
        where_: [],
        sort_: [],
        lastVisible: null,
        row: 0,
      });
      if (privilege_.rep) {
        privilege = privilege_.res.find((e: any) => e.id === user.privilege);
        // console.log("privilege", privilege);
        if (privilege) {
          privilege.user = privilege.admin;
          menu_.push(routes.routesAdmin[0]);
          for (let if_ = 0; if_ < routes.routesAdmin.length; if_++) {
            const el_: any = routes.routesAdmin[if_];
            privilege[`${el_.key}`]?.length > 0 && menu_.push(el_);
          }
          menu_.push(routes.routesAdmin[routes.routesAdmin.length - 1]);
          //menu generator
        } else menu_ = routes.routesAdmin;
      } else menu_ = routes.routesAdmin;
    }

    console.log("menu_", menu_);
    //order Menu
    let items_: MenuItem[] = [];
    const admin_ = menu_.filter((e: any) =>
      ["site", "info", "privilege", "user"].includes(e?.key)
    );
    const gene_ = menu_.filter((e: any) =>
      ["classe", "prof", "matiere", "eleve"].includes(e?.key)
    );
    const corr_ = menu_.filter((e: any) =>
      [
        "edt",
        "presence",
        "bulletin",
        "fourniture",
        "fourniture",
        "communique",
        "support",
      ].includes(e?.key)
    );
    const fin_ = menu_.filter((e: any) =>
      ["scolarite", "inscription", "mvt", "caisse"].includes(e?.key)
    );
    items_.push(menu_[0]);
    admin_.length > 0 &&
      items_.push({
        key: "sub4",
        label: "Administration",
        icon: <ControlFilled className={sty.icon} />,
        children: admin_,
      });
    gene_.length > 0 &&
      items_.push({
        key: "sub1",
        label: "Générale",
        icon: <CodeFilled className={sty.icon} />,
        children: gene_,
      });
    corr_.length > 0 &&
      items_.push({
        key: "sub2",
        label: "Correspondance",
        icon: <FileAddFilled className={sty.icon} />,
        children: corr_,
      });
    fin_.length > 0 &&
      items_.push({
        key: "sub3",
        label: "Finance",
        icon: <EuroCircleFilled className={sty.icon} />,
        children: fin_,
      });
    items_.push(menu_[menu_.length - 1]);
    setItems(items_);

    // setClasseArrCookie(classe);
    !reduceData.classeSelected && dispatch(updClasseSelected(null));
    // dispatch(updSiteSelected(siteSelected));
    setLoading(false);
  };

  const onClick: MenuProps["onClick"] = async (e) => {
    if (e.key === "deconnexion") {
      console.log("first first first first first first first");
      // await persistor.purge();
      dispatch(clearAllData());
      removeUserCookie();
      window.location.href = `/auth`;
      //router.push(`/auth`);
      return;
    }
    router.push(`/${e.key}`);
  };

  const handleLoadData = React.useCallback(() => {
    console.log("first user user", user);
    if (!user) {
      router.push("/auth");
      return;
    }
    if (!user.client) {
      router.push("/auth");
      return;
    }
    if (!loading) return;
    console.log("first user.client", user.client);
    loadData_(user.client);
  }, [user, router]);

  useEffect(() => {
    handleLoadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ConfigProvider
      theme={{
        token: {
          fontSize: 16,
          colorInfoText: "red",
          colorTextDisabled: "black",
          colorBgContainerDisabled: "white",
          // fontFamily: "BlinkMacSystemFont",
          colorPrimary: "#0083cd",
          colorText: "#555",
          colorTextHeading: "#0083cd",
        },
      }}
    >
      {modul_ === "auth" ? (
        <Layout style={{ minHeight: "100vh" }}>
          <Layout style={{ justifyContent: "center", alignItems: "center" }}>
            {React.cloneElement(props.children, {})}
          </Layout>
          <Footer style={{ textAlign: "center" }}>
            eCARNET 0.0.3 ©{new Date().getFullYear()} by ThomArno
          </Footer>
        </Layout>
      ) : user && reduceData.site && !loading ? (
        <ConfigProvider locale={frFR}>
          <Layout style={{ minHeight: "100vh" }}>
            <Sider
              collapsible
              collapsed={collapsed}
              onCollapse={(value) => setCollapsed(value)}
              width={300}
              style={{ overflow: "auto", height: "100vh" }}
            >
              <div
                style={{
                  margin: 16,
                  fontWeight: "bold",
                  display: "flex",
                  justifyContent: "flex-start",
                  alignItems: "center",
                  backgroundColor: "rgba(255,255,255,0.1)",
                  paddingLeft: 15,
                }}
              >
                <Paragraph ellipsis={{ rows: 1 }} style={{ color: "#FFF" }}>
                  eCARNET 0.0.3
                </Paragraph>
              </div>
              <Menu
                onClick={onClick}
                theme="dark"
                defaultSelectedKeys={[modul_]}
                mode="inline"
                items={items}
              />
              <div
                style={{
                  height: 50,
                  margin: 16,
                }}
              ></div>
            </Sider>

            <Layout className="site-layout">
              <div
                style={{
                  margin: "0",
                  height: "100vh",
                  backgroundColor: "#fff",
                  overflowY: "scroll",
                }}
              >
                {React.cloneElement(props.children, {
                  user: user,
                  module: modul_,
                  config: config_,
                  data: [],
                })}
              </div>
              {/* <Footer style={{ textAlignx: "center", width: "100%", position: "absolute", bottom: 0 }}>eCARNET Admin Panel v1.0.1 ©{new Date().getFullYear()} Created by Thom Arnauld</Footer> */}
            </Layout>
          </Layout>
        </ConfigProvider>
      ) : (
        <Layout
          style={{
            minHeight: "100vh",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "white",
          }}
        >
          <BookFilled style={{ color: "#0083cd", fontSize: 180 }} />
          <Title level={2}>eCARNET</Title>
          <Text style={{ color: "#0083cd", fontSize: 26 }}>
            Le carnet de correspondance électronique
          </Text>
          <Text style={{}}>
            Votre partenaire idéal pour optimiser la gestion quotidienne de
            votre école
          </Text>
          <Flex
            vertical
            gap="small"
            style={{
              width: 180,
              height: 80,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {progress > 0 ? (
              <Progress
                percent={progress}
                showInfo={false}
                size={[180, 5]}
                strokeColor={{
                  from: "#0083cd",
                  to: "#f00",
                }}
              />
            ) : (
              <Spin size="large" />
            )}
          </Flex>
          <Text style={{ textAlign: "center", color: "#777", fontSize: 14 }}>
            eCARNET 0.0.3 ©{new Date().getFullYear()} Designed by ThomArno
          </Text>
        </Layout>
      )}
    </ConfigProvider>
  );
};

export default AdminLayout;

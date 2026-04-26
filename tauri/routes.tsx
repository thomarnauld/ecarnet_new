import {
  AppstoreAddOutlined,
  AuditOutlined,
  BarChartOutlined,
  BellOutlined,
  CalendarOutlined,
  CheckSquareOutlined,
  FileOutlined,
  FilePdfOutlined,
  FileTextOutlined,
  HighlightOutlined,
  HomeOutlined,
  LogoutOutlined,
  MehOutlined,
  MessageOutlined,
  ReadOutlined,
  SlidersOutlined,
  SnippetsOutlined,
  TeamOutlined,
  UnlockOutlined,
  WalletOutlined
} from "@ant-design/icons";
import type { MenuProps } from "antd";
import sty from "./styles/admin.module.css";

type MenuItem = Required<MenuProps>["items"][number];

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[]
): MenuItem {
  return { key, icon, children, label } as MenuItem;
}

const routesAdmin = [
  getItem("Accueil", "", <BarChartOutlined className={sty.icon} />),
  getItem("Année Scolaire", "site", <CalendarOutlined className={sty.icon} />),
  getItem("Classe", "classe", <HomeOutlined className={sty.icon} />),
  getItem("Prof", "prof", <TeamOutlined className={sty.icon} />),
  getItem("Matiere", "matiere", <FileTextOutlined className={sty.icon} />),
  getItem("Elève", "eleve", <MehOutlined className={sty.icon} />),
  getItem("Scolarité", "scolarite", <AuditOutlined className={sty.icon} />),
  getItem("Inscription", "inscription", <AuditOutlined className={sty.icon} />),

  getItem("EDT", "edt", <BellOutlined className={sty.icon} />),
  getItem("Présence", "presence", <CheckSquareOutlined className={sty.icon} />),
  getItem("Bulletin", "bulletin", <SnippetsOutlined className={sty.icon} />),
  getItem(
    "Fourniture",
    "fourniture",
    <HighlightOutlined className={sty.icon} />
  ),
  getItem("Programme", "programme", <ReadOutlined className={sty.icon} />),
  // getItem(
  //   "Correspondance",
  //   "correspondance",
  //   <CommentOutlined className={sty.icon} />
  // ),
  getItem("Communiqué", "communique", <MessageOutlined className={sty.icon} />),
  getItem("Cours PDF", "support", <FilePdfOutlined className={sty.icon} />),

  getItem(
    "Caisse Mouvement",
    "mvt",
    <AppstoreAddOutlined className={sty.icon} />
  ),

  getItem(
    "Caisse Opération",
    "caisse",
    <WalletOutlined className={sty.icon} />
  ),
  getItem("Information", "info", <FileOutlined className={sty.icon} />),
  getItem("Privilège", "privilege", <UnlockOutlined className={sty.icon} />),

  getItem("Utilisateur", "user", <SlidersOutlined className={sty.icon} />),

  getItem(
    "Déconnexion",
    "deconnexion",
    <LogoutOutlined className={sty.icon} />
  ),
];

const routes = { routesAdmin };

export default routes;

import { OrderByDirection, QueryDocumentSnapshot } from "firebase/firestore";

export interface GetFBQueryParams {
  coll_: string;
  where_?: { key: string; operator: any; value: string | boolean | number }[];
  sort_?: { key: string; value: OrderByDirection | undefined }[];
  lastVisible?: QueryDocumentSnapshot | number | null;
  row?: number;
}

export interface GetFBQueryResult {
  lastVisible: QueryDocumentSnapshot | null;
  rep: boolean;
  res: any[];
}

export interface siteType {
  id?: string;
  key?: string;
  etat?: boolean;
  site_code: string;
  site_des: string;
  date: number;
  updated: number;
  deleted?: boolean;
}

export interface classeType {
  id?: string;
  key?: string;
  des?: string;
  decoupage: { value: string; label: string }[];
  scolarite: number;
  inscription: number;
  classe?: string;
  date: number;
  updated: number;
  deleted?: boolean;
}

export interface profType {
  id?: string;
  key?: string;
  nom?: string;
  sexe: { value: string; label: string }[];
  tel: string;
  date: number;
  updated: number;
  deleted?: boolean;
}

export interface matiereType {
  id?: string;
  key?: string;
  classe?: string;
  prof?: string;
  des: string;
  coef: number;
  date: number;
  updated: number;
  deleted?: boolean;
}

export interface eleveType {
  id?: string;
  key?: string;
  nouveau: boolean;
  doublan: boolean;
  abandon: boolean;
  classe: string;
  nom?: string;
  pren?: string;
  sexe: { value: string; label: string }[];
  datenaiss: number;
  nom_tuteur: string;
  tel_tuteur: string;
  date: number;
  total_scolarite?: number;
  total_inscription?: number;
  inscription?: any;
  scolarite?: any;
  updated: number;
  deleted?: boolean;
  notes?: any;
}

export interface edtType {
  id?: string;
  key?: string;
  jour?: string;
  matiere?: string;
  hr_deb: string;
  hr_fin: number;
  date: number;
  updated: number;
  deleted?: boolean;
}

export interface presenceType {
  id?: string;
  key?: string;
  classe: string;
  date: number;
  updated: number;
  deleted?: boolean;
}

export interface fournitureType {
  id?: string;
  key?: string;
  classe: string;
  date: number;
  updated: number;
  deleted?: boolean;
}

export interface programmeType {
  id?: string;
  key?: string;
  classe: string;
  date: number;
  updated: number;
  deleted?: boolean;
}

export interface mvtType {
  id?: string;
  key?: string;
  des: string;
  mvt: string;
  date: number;
  updated: number;
  deleted?: boolean;
}

export interface privilegeType {
  id?: string;
  key?: string;
  classe: string;
  date: number;
  updated: number;
  deleted?: boolean;
}

export interface infoType {
  id?: string;
  key?: string;
  des: string;
  adr: string;
  tel: string;
  email: string;
  devise: string;
  ville: string;
  pays: string;
  date: number;
  updated: number;
  deleted?: boolean;
}

export interface siteDataType {
  classe?: classeType[];
  prof?: profType[];
  matiere?: matiereType[];
  eleve?: eleveType[];
  edt?: edtType[];
  presence?: presenceType[];
  fourniture?: fournitureType[];
  programme?: programmeType[];
  mvt?: mvtType[];
  privilege?: privilegeType[];
  site?: siteType[];
  info?: infoType;
}
export type siteMapType = {
  [key in siteKeyType]: siteDataType[key];
};
export type siteKeyType =
  | "classe"
  | "prof"
  | "matiere"
  | "eleve"
  | "edt"
  | "presence"
  | "fourniture"
  | "programme"
  | "mvt"
  | "privilege"
  | "site"
  | "info";
export type siteArrType =
  | classeType[]
  | profType[]
  | matiereType[]
  | eleveType[]
  | edtType[]
  | presenceType[]
  | fournitureType[]
  | programmeType[]
  | mvtType[]
  | privilegeType[]
  | siteType[]
  | infoType;

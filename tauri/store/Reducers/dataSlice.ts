import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import {
  classeType,
  siteDataType,
  siteKeyType,
  siteMapType,
  siteType,
} from "../../helpers/type";

interface iState {
  info: { [key: string]: number | string };
  version: { [key: string]: number };
  data: { [key: string]: siteMapType };
  site: siteType[];
  siteActivated: siteType[];
  siteSelected: siteType | null;
  classeSelected: classeType | null;
}

const initialState: iState = {
  info: {},
  version: {},
  data: {},
  site: [],
  siteActivated: [],
  siteSelected: null,
  classeSelected: null,
};

export const formSlice = createSlice({
  name: "data",
  initialState,
  reducers: {
    addInfo: (
      state,
      action: PayloadAction<{ [key: string]: number | string }>
    ) => {
      state.info = action.payload;
    },
    addVersion: (state, action: PayloadAction<{ [key: string]: number }>) => {
      state.version = action.payload;
    },
    addData: (
      state,
      action: PayloadAction<{
        key: siteKeyType;
        value: siteDataType[siteKeyType];
      }>
    ) => {
      console.log("111 4 action.payload", action.payload);
      const site_code = state.siteSelected?.site_code;
      if (site_code) {
        const site_tree: any = { ...state.data[site_code] };
        const { key, value }: any = action.payload;
        site_tree[key] = site_tree[key] || [];
        value.forEach((item: any) => {
          const idx = site_tree[key].findIndex((u: any) => u.id === item.id);
          if (item.deleted) idx !== -1 && site_tree[key].splice(idx, 1);
          else {
            idx !== -1
              ? (site_tree[key][idx] = item)
              : site_tree[key].push(item);
          }
        });
        state.data[site_code] = site_tree;
      }
    },
    clearData: (state) => {
      state.data = {};
      state.site = [];
    },
    addSite: (state, action: PayloadAction<siteType[]>) => {
      state.site = action.payload;
    },
    updSiteActivated: (state, action: PayloadAction<siteType[]>) => {
      state.siteActivated = action.payload;
    },
    updSite: (state, action: PayloadAction<siteType[]>) => {
      let site_tree: siteType[] = [...state.site] || [];
      let site_activated: siteType[] = [...state.siteActivated] || [];

      for (let i = 0; i < action.payload.length; i++) {
        const e = action.payload[i];
        const idx = site_tree.findIndex((i: any) => i.id === e.id);
        if (e.deleted) idx !== -1 && site_tree.splice(idx, 1);
        else idx !== -1 ? (site_tree[idx] = e) : site_tree.push(e);
      }
      state.site = site_tree;
    },
    updClasseSelected: (state, action: PayloadAction<classeType | null>) => {
      state.classeSelected = action.payload;
    },
    updSiteSelected: (state, action: PayloadAction<siteType | null>) => {
      state.siteSelected = action.payload;
    },
    clearAllData: (state) => {
      // state.data = {};
      // state.site = [];
      // state.siteActivated = [];
      // state.siteSelected = null;
      // state.classeSelected = null;
    },
  },
});

export const {
  addVersion,
  addData,
  clearData,
  addSite,
  updSiteActivated,
  updSite,
  updClasseSelected,
  updSiteSelected,
  addInfo,
  clearAllData,
} = formSlice.actions;

export default formSlice.reducer;

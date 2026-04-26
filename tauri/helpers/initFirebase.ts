import { initializeApp } from "firebase/app";
import { enableIndexedDbPersistence, getFirestore, initializeFirestore, persistentLocalCache, persistentMultipleTabManager } from "firebase/firestore";
//import "firebase/compat/auth";
//import "firebase/compat/firestore";
//import "firebase/compat/storage";
//import "firebase/compat/messaging";
//import "firebase/compat/analytics";
//import "firebase/compat/performance";

const clientCredentials = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENTID,
};
let db: any;

const initFirebase = () => {
  const app = initializeApp(clientCredentials);
  db = initializeFirestore(app, { localCache: persistentLocalCache(/*settings*/ { tabManager: persistentMultipleTabManager() }) });
  //   db = getFirestore();
  //   enableIndexedDbPersistence(db).catch((err) => {
  //     if (err.code === "failed-precondition") {
  //       console.error("Multiple tabs open, persistence can only be enabled in one tab at a time.");
  //     } else if (err.code === "unimplemented") {
  //       console.error("The current browser does not support all of the features required to enable persistence");
  //     }
  //   });
  // }
  return db;
};

export default initFirebase;

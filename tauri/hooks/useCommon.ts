import { message } from "antd";
import {
  FacebookAuthProvider,
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  startAfter,
  updateDoc,
  where,
} from "firebase/firestore";
import {
  deleteObject,
  getDownloadURL,
  getStorage,
  ref,
  uploadBytesResumable,
} from "firebase/storage";
import QRCode from "qrcode";
import Resizer from "react-image-file-resizer";
import { useDispatch } from "react-redux";
import initFirebase from "../helpers/initFirebase";
import { GetFBQueryParams, GetFBQueryResult } from "../helpers/type";

const db = initFirebase(); // initialize firebase

const provider = new GoogleAuthProvider();
const auth = getAuth();
// Get a non-default Storage bucket
//import toast from "react-hot-toast";

const useCommon = () => {
  const dispatch = useDispatch();

  const info = (msg: string, type: any) => {
    message.open({
      type: type,
      content: msg,
      duration: 10,
      onClick: () => message.destroy(),
      style: { fontSize: 16, color: "firebrick" },
      icon: " ",
    });
  };

  const getBase64 = (file: any) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const checkInternetConnection = async () => {
    try {
      // Try fetching a small file from a reliable source
      const response = await fetch("https://www.google.com", {
        method: "HEAD",
      });
      return response.ok;
    } catch (error) {
      return false;
    }
  };

  const validateEmail = (email: string) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };

  const sort_arr_str = (arr_: any[], item: string) => {
    return arr_.sort((a, b) => {
      if (a[item] < b[item]) return -1;
      if (a[item] > b[item]) return 1;
      return 0;
    });
  };

  const sort_arr_num = (arr_: any[], item: string, order = "asc") => {
    return arr_.sort((a, b) => {
      return order === "asc" ? a[item] - b[item] : b[item] - a[item];
    });
  };

  const thousand_separator = (
    x: any,
    nb_separator: number = 3,
    separator = " "
  ) => {
    if (typeof x === "number" || typeof x === "string")
      switch (nb_separator) {
        case 4:
          return x.toString().replace(/\B(?=(\d{4})+(?!\d))/g, separator);
        default:
          return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, separator);
      }
    else return "";
  };

  const generate_qrcode_base64 = (str_: string) => {
    return new Promise((reponse) => {
      QRCode.toDataURL(str_)
        .then((url: any) => {
          reponse({ rep: true, url: url });
        })
        .catch((err: any) => {
          reponse({ rep: false });
        });
    });
  };

  const imageToBase64_ = (url: string) =>
    fetch(url)
      .then((response) => response.blob())
      .then(
        (blob) =>
          new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
          })
      );

  const generate_image_base64 = (str_: string) => {
    return new Promise((reponse) => {
      imageToBase64_(str_) // Path to the image
        .then((response: any) => {
          reponse({ rep: true, url: response });
        })
        .catch((error: any) => {
          reponse({ rep: false });
        });
    });
  };

  const generate_token = (length: number, number: boolean = false) => {
    //edit the token allowed characters
    var a =
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890".split(
        ""
      );
    number && (a = "1234567890".split(""));
    var b: any = [];
    for (var i = 0; i < length; i++) {
      var j: any = (Math.random() * (a.length - 1)).toFixed(0);
      b[i] = a[j];
    }
    return b.join("");
  };

  const resizeFile = (file: any, dim_: number, type_: string = "base64") =>
    new Promise((resolve) => {
      Resizer.imageFileResizer(
        file,
        dim_,
        dim_,
        "PNG",
        dim_,
        0,
        (uri) => {
          resolve(uri);
        },
        type_
      );
    });

  async function imageUrlToBase64(url: string) {
    return fetch(url)
      .then((response) => response.blob())
      .then(
        (blob) =>
          new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
          })
      );
  }

  const uploadImg = async (
    file_: any,
    folder: string,
    file_name_: string,
    param: { crop: boolean; thumb: boolean; size: number }
  ) => {
    const thumb_ = param.thumb ? await resizeFile(file_, 80, "base64") : false;
    const pic_ = param.crop
      ? await resizeFile(file_, param.size, "file")
      : file_;

    return new Promise((reponse) => {
      const storage = getStorage();
      const storageRef = ref(storage, `${folder}/${file_name_}`);
      const uploadTask = uploadBytesResumable(storageRef, pic_);

      uploadTask.on(
        "state_changed",
        (snapshot) => {
          const progress =
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          console.log(progress);
          switch (snapshot.state) {
            case "paused":
              //console.log("Upload is paused");
              break;
            case "running":
              //console.log("Upload is running");
              break;
          }
        },
        (error) => {
          // Handle unsuccessful uploads
          reponse(false);
        },
        () => {
          // Handle successful uploads on complete
          // For instance, get the download URL: https://firebasestorage.googleapis.com/...
          getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
            //console.log("File available at", downloadURL);
            reponse({ url: downloadURL, thumb: thumb_, lib: file_.name });
          });
        }
      );
    });
  };

  const uploadFile = async (file_: any, folder: string, file_name_: string) => {
    return new Promise((reponse) => {
      const storage = getStorage();
      const storageRef = ref(storage, `${folder}/${file_name_}`);
      const uploadTask = uploadBytesResumable(storageRef, file_);

      uploadTask.on(
        "state_changed",
        (snapshot) => {
          const progress =
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          // console.log(progress);
          switch (snapshot.state) {
            case "paused":
              //console.log("Upload is paused");
              break;
            case "running":
              //console.log("Upload is running");
              break;
          }
        },
        (error) => {
          // Handle unsuccessful uploads
          reponse(false);
        },
        () => {
          // Handle successful uploads on complete
          // For instance, get the download URL: https://firebasestorage.googleapis.com/...
          getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
            //console.log("File available at", downloadURL);
            reponse({ url: downloadURL, lib: file_.name });
          });
        }
      );
    });
  };

  const deleteFile = ({
    folder,
    file_name_,
  }: {
    folder: string;
    file_name_: string;
  }) => {
    return new Promise((reponse) => {
      const storage = getStorage();
      // Create a reference to the file to delete
      const fileRef = ref(storage, `${folder}/${file_name_}`);
      // Delete the file
      deleteObject(fileRef)
        .then(() => {
          // File deleted successfully
          reponse({ rep: true });
        })
        .catch((error) => {
          // Uh-oh, an error occurred!
          reponse({ rep: false });
        });
    });
  };

  const retrieveDoc = async ({
    coll_,
    id_,
  }: {
    coll_: string;
    id_: string;
  }) => {
    let rep = false;
    let res = {};
    console.log("first", { db, coll_, id_ });
    const docRef = doc(db, coll_, id_);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      rep = true;
      res = { id: id_, ...docSnap.data() };
    }
    return { rep: rep, res: res };
  };

  const getFBTask = async ({
    data,
    ope_,
    coll_,
    id_,
  }: {
    data: object;
    ope_: string;
    coll_: string;
    id_: any;
  }) => {
    const docRef = id_ != null ? doc(db, coll_, id_) : id_;
    switch (ope_) {
      case "add":
        const newdata = { state: true, date: serverTimestamp(), ...data };
        const newRef = await addDoc(collection(db, coll_), newdata);
        console.log("first 1", { db, coll_, newdata, newRef });
        const addedDoc = await retrieveDoc({ coll_: coll_, id_: newRef.id });
        // await incrementRow({ coll_: coll_ });
        return addedDoc;

      case "set":
        await setDoc(docRef, data);
        console.log("first 2", { db, coll_, data, docRef });
        const setDoc_ = await retrieveDoc({ coll_: coll_, id_: id_ });
        return setDoc_;

      case "upd":
        await updateDoc(docRef, data);
        console.log("first 3", { db, coll_, data, docRef });
        const updatedDoc_ = await retrieveDoc({ coll_: coll_, id_: id_ });
        return updatedDoc_;

      case "get":
        console.log("first 4", { db, coll_, data, docRef });
        const getDoc_ = await retrieveDoc({ coll_: coll_, id_: id_ });
        return getDoc_;

      case "log": //suppression logique
        await updateDoc(docRef, data);
        console.log("first 5", { db, coll_, data, docRef });
        const logDoc_ = await retrieveDoc({ coll_: coll_, id_: id_ });
        return logDoc_;

      case "del": //suppression physique
        await deleteDoc(docRef);
        //await incrementRow({ coll_: coll_, add: false });
        return { rep: true, res: { id: id_ } };

      default:
        break;
    }
  };

  const getFBQuery = async ({
    coll_,
    where_ = [],
    sort_ = [],
    lastVisible = null,
    row = 0,
  }: GetFBQueryParams): Promise<GetFBQueryResult> => {
    const whereClauses = where_.map((elt) =>
      where(elt.key, elt.operator, elt.value)
    );
    const sortClauses = sort_.map((elt) => orderBy(elt.key, elt.value));
    const afterClauses = lastVisible ? [startAfter(lastVisible)] : [];
    const limitClauses = row > 0 ? [limit(row)] : [];

    const q = query(
      collection(db, coll_),
      ...whereClauses,
      ...sortClauses,
      ...afterClauses,
      ...limitClauses
    );

    try {
      const querySnapshot = await getDocs(q);
      const res = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      const lastVis_ = querySnapshot.docs[querySnapshot.size - 1] || null;
      return {
        res,
        lastVisible: lastVis_,
        rep: querySnapshot.size > 0,
      };
    } catch (error) {
      console.error("Error executing query: ", error);
      return {
        res: [],
        lastVisible: null,
        rep: false,
      };
    }
  };

  const load_data = async ({
    collection,
    order_by_,
    mean_,
    datatable_inc_number,
    lastVisible_,
    where_,
  }: {
    collection: string;
    order_by_: string;
    mean_: "asc" | "desc";
    datatable_inc_number: number;
    lastVisible_: any;
    where_: any;
  }) => {
    return await getFBQuery({
      coll_: collection,
      sort_: [{ key: order_by_, value: mean_ }],
      row: datatable_inc_number,
      lastVisible: lastVisible_,
      where_: where_,
    });
  };

  const incrementRow = async ({ coll_ = "", add = true }) => {
    let ref = doc(db, `rowCount`, `${coll_}`);
    return await updateDoc(ref, { num: increment(add ? 1 : -1) });
  };

  const sendNOTIFICATION = async (msg_: string) => {
    {
      return await getFBTask({
        data: {
          message: msg_,
          state: true,
          date: new Date(),
        },
        ope_: "add",
        coll_: "notification",
        id_: null,
      });
    }
  };

  const showToast = ({
    text = "",
    position = "top-right",
    icon = "❤️",
    duration = 4000,
  }) => {
    return true;
    /* toast(text, {
      duration: duration,
      position: position,
      // Styling
      style: {},
      className: "",
      // Custom Icon
      icon: icon,
      // Change colors of success/error/loading icon
    });*/
  };

  const FCTsearch = async (search_txt_: string, arr_: any[]) => {
    const item_field = Object.keys(arr_[0]);
    const item_for_search = [];

    //console.log("item_field", item_field);

    for (let i = 0; i < item_field.length; i++) {
      item_field[i] !== "id" &&
        item_field[i] !== "desc" &&
        typeof arr_[0][item_field[i]] === "string" &&
        item_for_search.push(item_field[i]);
    }

    //console.log("search_txt_", search_txt_);
    //console.log("arr_", arr_);
    //console.log("item_for_search", item_for_search);

    let dataDestru_ = [...arr_];
    let res: any[] = [];

    for (let i = 0; i < item_for_search.length; i++) {
      const lib_ = item_for_search[i];
      const dataSearch = dataDestru_.filter((o) =>
        o[lib_]?.toLowerCase()?.includes(search_txt_.toLowerCase())
      );
      res = [...dataSearch, ...res];
    }

    return new Promise((resolve) => {
      //remove duplicate value
      const uniqueById = uniqByProp("id");
      const dataTreated = uniqueById(res);
      resolve(dataTreated);
    });
  };

  const uniqByProp = (prop: any) => (arr: any) =>
    Object.values(
      arr.reduce(
        (acc: any, item: any) => (
          item && item[prop] && (acc[item[prop]] = item), acc
        ), // using object mutation (faster)
        {}
      )
    );

  function convertSeconds(milliseconds: number): string {
    const seconds = Math.floor(milliseconds / 1000);
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours}h ${minutes}m`;
  }

  function daysBetween(date1: any, date2: any) {
    const firstDate: any = date1; //new Date(date1);
    const secondDate: any = date2; //new Date(date2);
    // Get the time difference in milliseconds
    const timeDifference = Math.abs(secondDate - firstDate);
    // Convert time difference from milliseconds to days
    const millisecondsPerDay = 1000 * 60 * 60 * 24;
    const daysDifference = timeDifference / millisecondsPerDay;
    return daysDifference;
  }

  const addMonthsToTimestamp = (timestamp: number, months: number) => {
    const date = new Date(timestamp);
    // Get the current month and add the number of months
    const newMonth = date.getMonth() + months;
    // Set the new month and handle overflow
    date.setMonth(newMonth);
    return date.getTime();
  };

  const getDate = (milliseconds: number) => {
    const dateObject = new Date(milliseconds);
    const month_ = dateObject.toLocaleString("en-US", { month: "numeric" }); // December
    const day_ = dateObject.toLocaleString("en-US", { day: "numeric" }); // 9
    const year_ = dateObject.toLocaleString("en-US", { year: "numeric" }); // 2019
    return `${day_.padStart(2, "0")}·${month_.padStart(2, "0")}·${year_}`;
  };

  const getTimestampWithFirstDay = (dateInput: number) => {
    const date = new Date(dateInput);
    date.setDate(1);
    return date.getTime();
  };

  function getYearCount(_date1: Date, _date2: Date) {
    const date1 = new Date(_date1);
    const date2 = new Date(_date2);
    // Calculate the year difference
    let yearDifference = date2.getFullYear() - date1.getFullYear();
    // Adjust if the end date is before the start date within the same year
    (date2.getMonth() < date1.getMonth() ||
      (date2.getMonth() === date1.getMonth() &&
        date2.getDate() < date1.getDate())) &&
      yearDifference--;
    return yearDifference;
  }

  function stringToColor(str: string) {
    // Generate a hash from the string
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }

    // Convert the hash to a hexadecimal color code
    let color = "#";
    for (let i = 0; i < 3; i++) {
      const value = (hash >> (i * 8)) & 0xff;
      color += ("00" + value.toString(16)).slice(-2);
    }

    return color;
  }

  function getDaysInMonth(timestamp: number) {
    // Create a date object from the given timestamp
    const date = new Date(timestamp);

    // Get the year and month from the given date
    const year = date.getFullYear();
    const month = date.getMonth();

    // Get the number of days in the given month
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Create an array to hold the timestamps for each day
    const dayTimestamps = [];

    // Loop through each day of the month
    for (let day = 1; day <= daysInMonth; day++) {
      // Create a date object for the current day
      const currentDate = new Date(year, month, day);

      // Convert the date to a timestamp and add it to the array
      dayTimestamps.push({
        id: currentDate.getTime(),
        key: currentDate.getTime(),
      });
    }

    return dayTimestamps;
  }

  function getFirstAndLastDayOfMonthFromTimestamp(timestamp: number) {
    const date = new Date(timestamp);

    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1).getTime();
    const lastDay = new Date(
      date.getFullYear(),
      date.getMonth() + 1,
      0
    ).getTime();

    return {
      firstDay,
      lastDay,
    };
  }

  return {
    generate_image_base64,
    generate_qrcode_base64,
    getFirstAndLastDayOfMonthFromTimestamp,
    getDaysInMonth,
    stringToColor,
    checkInternetConnection,
    daysBetween,
    imageUrlToBase64,
    getDocs,
    db,
    doc,
    onSnapshot,
    collection,
    query,
    orderBy,
    signOut,
    getAuth,
    provider,
    auth,
    signInWithPopup,
    GoogleAuthProvider,
    FacebookAuthProvider,
    convertSeconds,
    FCTsearch,
    showToast,
    getBase64,
    thousand_separator,
    where,
    info,
    //generate_qrcode_base64,
    generate_token,
    sendNOTIFICATION,
    uploadFile,
    uploadImg,
    deleteFile,
    incrementRow,
    load_data,
    getFBTask,
    getFBQuery,
    sort_arr_str,
    sort_arr_num,
    validateEmail,
    addMonthsToTimestamp,
    getDate,
    getTimestampWithFirstDay,
    getYearCount,
  };
};

export default useCommon;

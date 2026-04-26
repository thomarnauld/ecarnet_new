import { useDispatch } from "react-redux";
import { persistor } from "../store/configureStore";
import useCommon from "./useCommon";
import useCookies from "./useCookies";
import { clearAllData } from "../store/Reducers/dataSlice";

const useAuth = () => {
  const {
    getAuth,
    signOut,
    signInWithPopup,
    GoogleAuthProvider,
    FacebookAuthProvider,
    auth,
    provider,
    getFBQuery,
  } = useCommon();
  const dispatch = useDispatch();
  const { removeUserCookie, setUserCookie } = useCookies();

  const connexion = async () => {
    return await signInAdmin({ provider: "google" });
  };

  const googleSignIn = async () => {
    return new Promise((response) => {
      signInWithPopup(auth, provider)
        .then((result) => {
          // This gives you a Google Access Token. You can use it to access the Google API.
          const credential: any =
            GoogleAuthProvider.credentialFromResult(result);
          const token = credential.accessToken;
          // The signed-in user info.
          const user = result.user;
          // ...
          //console.log("user", user);
          response(user);
        })
        .catch((error) => {
          // Handle Errors here.
          const errorCode = error.code;
          const errorMessage = error.message;
          // The email of the user's account used.
          const email = error.email;
          // The AuthCredential type that was used.
          const credential = GoogleAuthProvider.credentialFromError(error);
          // ...
          response(false);
        });
    });
  };

  const signInAdmin = async ({ provider }: { provider: any }) => {
    let user: any = false;
    provider == "google" && (user = await googleSignIn());
    //provider == "facebook" && (res = await facebookSignIn());
    //console.log("user", user.email);
    const userVerif = await isvalidUser(user.email);

    if (userVerif.rep) {
      connexionSuccess(userVerif.data);
      return true;
    } else {
      connexionFailed();
      return false;
    }
  };

  const isvalidUser = async (email_: string) => {
    let res: any = false;
    const rep: any = await getFBQuery({
      coll_: "user",
      where_: [{ key: "email", operator: "==", value: email_ }],
      sort_: [],
      lastVisible: null,
      row: 0,
    });
    //console.log("rep", rep);
    rep.rep && (res = { rep: true, data: rep.res[0] });
    return res;
  };

  const logout = async () => {
    signOut(auth)
      .then(async () => {
        // Sign-out successful.
        connexionFailed();
        //router.push("/admin/login");
      })
      .catch((error) => {
        // An error happened.
        console.error(error);
      });
  };

  const connexionFailed = () => {
    //console.log("connexionFailed");
    removeUserCookie();
  };

  const connexionSuccess = (data_: any) => {
    //console.log("connexionSuccess", data_);
    setUserCookie(data_);
  };

  return { connexion, logout };
};

export default useAuth;

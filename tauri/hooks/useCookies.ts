import { deleteCookie, getCookie, setCookie } from "cookies-next";

const useCookies = () => {
  const getUserFromCookie = () => {
    const cookie: any = getCookie("auth");
    if (!cookie) return null;
    return JSON.parse(cookie);
  };

  const setUserCookie = (user: any) => {
    setCookie("auth", JSON.stringify(user));
  };

  const removeUserCookie = () => {
    deleteCookie("auth");
  };

  return {
    getUserFromCookie,
    setUserCookie,
    removeUserCookie,
  };
};

export default useCookies;

import { createContext, useContext, useEffect, useState, } from "react";

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { baseUrl } from "utils/baseUrl";
import { toast } from "react-toastify";

// ساخت axios instance


// The Argon Dashboard 2 MUI main context
const UserContext = createContext();

function UserContextProvider({ children }) {
    const axiosJWT = axios.create();
    const navigate = useNavigate();

    // وضعیت‌ها
    const [mode, setMode] = useState(false);
    const [admin, setAdmin] = useState(false);
    const [isLogin, setLogin] = useState(false);
    const [user, setUser] = useState(null);
    const [userId, setUserId] = useState("");
    const [getToken, setToken] = useState("");
    const [data, setData] = useState([]);
    const [data1, setData1] = useState([]);
    const [data2, setData2] = useState([]);
    const [data3, setData3] = useState([]);
    const [data4, setData4] = useState([]);
    const [oneData, setOneData] = useState({});
    const [error, setError] = useState("");

    // تابع دیکود کردن توکن
    const decodeToken = (getToken) => {
        try {
            const decoded = jwtDecode(getToken);
            console.log("decoded:", decoded);
            return decoded;
        } catch (err) {
            console.error("خطا در دیکود کردن توکن:", err);
            return {
                user: {
                    isAdmin: false,
                    isLogin: false,
                    fullname: "",
                    userId: "",
                },
            };
        }
    };

    // بررسی اعتبار کاربر و دیکود توکن
    useEffect(() => {
        const localStorageUser = localStorage.getItem("user");
        const token = localStorage.getItem("token");

        if (localStorageUser && token) {
            try {
                const parsed = JSON.parse(localStorageUser);
                const now = new Date();
                const expireAt = new Date(parsed.expire_at);

                if (now < expireAt) {
                    console.log("اطلاعات معتبر است", { parsed });
                    setUser(parsed);
                    setUserId(parsed.userId || "");
                    setLogin(true);
                    setToken(token)
                    const decoded = decodeToken(token);
                    setAdmin(decoded?.user?.isAdmin || false);
                } else {
                    console.warn("اطلاعات منقضی شده است");
                    navigate("/authentication/sign-in");
                }
            } catch (err) {
                console.error("خطا در خواندن اطلاعات کاربر:", err);
                navigate("/authentication/sign-in");
            }
        } else {
            console.log("اطلاعات کاربر یافت نشد");
            navigate("/authentication/sign-in");
        }
    }, [navigate]);



    // ------ user ------ model ------

    // ------ Admin ------ 
    const upload = async (data) => {
        try {
            const formData = new FormData();

            formData.append("file", data.image);
            formData.append("userId", userId);
            formData.append("category", "img")
            const res = await axiosJWT.post(
                `${baseUrl}/admin/upload/images`,
                formData,
                {
                    onUploadProgress: (progressEvent) => {
                        const percentCompleted = Math.round(
                            (progressEvent.loaded * 100) / progressEvent.total
                        );
                        setProgress(percentCompleted);
                    },
                    headers: {
                        authorization: `Bearer ${getToken}`,
                    },
                });
            toast(res.data.text, {
                position: "bottom-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                theme: "light",
            });
            console.log(`${res.data.text}`);
            setFiles(res.data.fileName)
        } catch (error) {
            console.log(error);
            console.log(error.response.data.message)
        }
    };


    const login = async (data) => {
        try {

            const res = await axiosJWT.post(`${baseUrl}/users/login/`, data);
            console.log(res.data)
            const userData = res.data.user

            const now = new Date();
            const expiresAt = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000); // 7 روز به میلی‌ثانیه

            // افزودن فیلد جدید
            userData.expire_at = expiresAt.toISOString(); // ذخیره به صورت ISO string

            res.status == 200 ? (
                toast.success("افزوده شد", {
                    position: "bottom-right",
                    autoClose: 500,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    theme: "light",
                }),
                localStorage.setItem("token", res.data.tokens.access),
                localStorage.setItem("user", JSON.stringify(userData)),
                navigate("/")

            )
                : (
                    toast("lkjbhb", {
                        position: "bottom-right",
                        autoClose: 3000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        theme: "dark",
                    }))


        } catch (error) { }
    };



    //.........................................................................
    //.........................................................................

    const uploadFile = async (data) => {
        try {
            const formData = new FormData();

            formData.append("file", data.image);
            formData.append("userId", userId);
            formData.append("category", "img")
            const res = await axiosJWT.post(
                `${baseUrl}/admin/upload/images`,
                formData,
                {
                    onUploadProgress: (progressEvent) => {
                        const percentCompleted = Math.round(
                            (progressEvent.loaded * 100) / progressEvent.total
                        );
                        setProgress(percentCompleted);
                    },
                    headers: {
                        authorization: `Bearer ${token}`,
                    },
                });
            toast(res.data.text, {
                position: "bottom-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                theme: "light",
            });
            console.log(`${res.data.text}`);
            setFiles(res.data.fileName)
        } catch (error) {
            console.log(error);
            console.log(error.response.data.message)
        }
    };

    const getAllUploaded = async () => {
        console.log("ok");

        try {

            const res = await axiosJWT.get(`${baseUrl}/admin/upload`, {
                headers: {
                    authorization: `Bearer ${token}`,
                },
            });

            console.log(res.data.image);

        } catch (error) { }
    };
    //.........................................................................
    //.........................................................................
    //.........................................................................
    //.........................................................................
    //.........................................................................
    const getAllData = async (data) => {
        try {

            const res = await axiosJWT.get(`${baseUrl}${data.url}`, {
                headers: {
                    authorization: `Bearer ${getToken}`,
                },
            });
            console.log({
                res: res.data,
                data
            });

            switch (data.key) {
                case 0:

                    setData(res.data)
                    break;
                case 1:

                    setData1(res.data)
                    break;
                case 2:

                    setData2(res.data)
                    break;
                default:
                    setData(res.data)
                    break;
            }



        } catch (error) { }
    };
    const getOneData = async (data) => {
        try {

            const res = await axiosJWT.get(`${baseUrl}${data.url}`, {
                headers: {
                    authorization: `Bearer ${getToken}`,
                },
            });

            switch (data.key) {
                case 0:

                    setOneData(res.data)
                    break;
                default:
                    break;
            }



        } catch (error) { }
    };


    const addData = async (data) => {
        try {

            const res = await axiosJWT.post(`${baseUrl}${data.url}`, data.data, {
                headers: {
                    authorization: `Bearer ${getToken}`,
                },
            });

            console.log(res.data);
            res.status == 201 ? (
                toast.success("افزوده شد", {
                    position: "bottom-right",
                    autoClose: 500,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    theme: "light",
                })
            )
                : (
                    toast("lkjbhb", {
                        position: "bottom-right",
                        autoClose: 3000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        theme: "dark",
                    }))
            navigate(`${data.backUrl}`)


        } catch (error) { }
    };


    const editData = async (data) => {
        try {
            console.log({ data });
            const res = await axiosJWT.put(`${baseUrl}${data.url}`, data.data, {
                headers: {
                    authorization: `Bearer ${getToken}`,
                },
            });

            console.log(res.data);
            res.status == 200 ? (
                toast.success("افزوده شد", {
                    position: "bottom-right",
                    autoClose: 500,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    theme: "light",
                })
            )
                : (
                    toast("lkjbhb", {
                        position: "bottom-right",
                        autoClose: 3000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        theme: "dark",
                    }))
            navigate(`${data.backUrl}`)



        } catch (error) {
            console.log(error);

        }
    };


    const deleteData = async (data) => {
        try {

            const res = await axiosJWT.post(`${baseUrl}${data.url}`, {
                headers: {
                    authorization: `Bearer ${getToken}`,
                },
            });
            console.log(res.data);
            res.status == 200 ? (
                toast.success("افزوده شد", {
                    position: "bottom-right",
                    autoClose: 500,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    theme: "light",
                })
            )
                : (
                    toast("lkjbhb", {
                        position: "bottom-right",
                        autoClose: 3000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        theme: "dark",
                    }))
            getAllData({
                key: data.key,
                url: data.backUrl,

            })


        } catch (error) {
            throw error
        }
    };





    return (
        <UserContext.Provider
            value={{
                login,
                data,
                setData,
                data1,
                setData1,
                data2,
                setData2,
                data3,
                setData3,
                data4,
                setData4,
                oneData,
                user,
                setOneData,

                getOneData,
                getAllData,
                addData,
                editData,
                deleteData





            }}
        >
            {children}
        </UserContext.Provider>
    )
};



// Argon Dashboard 2 MUI custom hook for using context
function useArgonController() {
    const context = useContext(UserContext);

    if (!context) {
        throw new Error("useArgonController should be used inside the ArgonControllerProvider.");
    }

    return context;
}

// Typechecking props for the ArgonControllerProvider
UserContextProvider.propTypes = {
    children: PropTypes.node.isRequired,
};

export {
    UserContextProvider,
    UserContext
};

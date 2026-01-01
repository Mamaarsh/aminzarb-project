import { useContext, useState } from "react";

// react-router-dom components
import { Link } from "react-router-dom";

// @mui material components
import Switch from "@mui/material/Switch";

// کامپوننت‌های Argon Dashboard
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import ArgonInput from "components/ArgonInput";
import ArgonButton from "components/ArgonButton";

// کامپوننت‌های لایه احراز هویت
import IllustrationLayout from "layouts/authentication/components/IllustrationLayout";
import { useFormik } from "formik";
import { UserContext } from "context/userContext";

// تصویر پس‌زمینه
const bgImage =
  "https://raw.githubusercontent.com/creativetimofficial/public-assets/master/argon-dashboard-pro/assets/img/signin-ill.jpg";

function Illustration() {
  const [rememberMe, setRememberMe] = useState(false);

  const { login } = useContext(UserContext)


  const handleSetRememberMe = () => setRememberMe(!rememberMe);


  const formik = useFormik({
    initialValues: {
      email_or_phone: "",
      password: "",
      rememberMe: ""

    },
    onSubmit: (values) => {
      console.log("ارسال شد:", {
        email_or_phone: values.email_or_phone,
        password: values.password,
        rememberMe: rememberMe
      });
      login({
        email_or_phone: values.email_or_phone,
        password: values.password,
        rememberMe: rememberMe
      })
    },
  });



  return (
    <IllustrationLayout
      title="ورود به حساب"
      description="ایمیل و رمز عبور خود را وارد کنید"
      illustration={{
        image: bgImage,
        title: '"توجه، ارز جدید است"',
        description:
          "هرچه نوشتن آسان‌تر به نظر برسد، نویسنده تلاش بیشتری برای آن کرده است.",
      }}
    >
      <ArgonBox >
        <form onSubmit={formik.handleSubmit}>
          <ArgonBox mb={2}>
            <ArgonInput
              type="string"
              placeholder=" شماره تماس یاایمیل"
              size="large"
              value={formik.values.email_or_phone}
              onChange={formik.handleChange("email_or_phone")}
              onBlur={formik.handleBlur("email_or_phone")}
            />
          </ArgonBox>
          <ArgonBox mb={2}>
            <ArgonInput
              type="password"
              placeholder="رمز عبور"
              size="large"
              value={formik.values.password}
              onChange={formik.handleChange("password")}
              onBlur={formik.handleBlur("password")}
            />
          </ArgonBox>
          <ArgonBox display="flex" alignItems="center">
            <Switch checked={rememberMe} onChange={handleSetRememberMe} />
            <ArgonTypography
              variant="button"
              fontWeight="regular"
              onClick={handleSetRememberMe}
              value={formik.values.rememberMe}
              onChange={formik.handleChange("rememberMe")}
              onBlur={formik.handleBlur("rememberMe")}
              sx={{ cursor: "pointer", userSelect: "none" }}
            >
              &nbsp;&nbsp;مرا به خاطر بسپار
            </ArgonTypography>
          </ArgonBox>
          <ArgonBox mt={4} mb={1}>
            <ArgonButton color="info" type="submit" size="large" fullWidth>
              ورود
            </ArgonButton>
          </ArgonBox>
        </form>
        <ArgonBox mt={3} textAlign="center">
          <ArgonTypography variant="button" color="text" fontWeight="regular">
            حساب کاربری ندارید؟{" "}
            <ArgonTypography
              component={Link}
              to="/authentication/sign-up"
              variant="button"
              color="info"
              fontWeight="medium"
            >
              ثبت‌نام کنید
            </ArgonTypography>
          </ArgonTypography>
        </ArgonBox>
      </ArgonBox>
    </IllustrationLayout>
  );
}

export default Illustration;
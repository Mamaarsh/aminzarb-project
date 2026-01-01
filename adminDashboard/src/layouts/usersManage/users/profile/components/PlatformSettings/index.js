import { useState } from "react";
import Card from "@mui/material/Card";
import Switch from "@mui/material/Switch";

import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";

// اگر در آینده بخوای از API بگیری، می‌تونی اینو با useEffect و fetch جایگزین کنی
const initialSettings = {
  followsMe: true,
  answersPost: false,
  mentionsMe: true,
  newLaunches: false,
  productUpdate: true,
  newsletter: true,
};

function PlatformSettings() {
  const [settings, setSettings] = useState(initialSettings);

  const handleToggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <Card>
      <ArgonBox pt={2} px={2}>
        <ArgonTypography variant="h6" fontWeight="medium" textTransform="capitalize">
          تنظیمات پلتفرم
        </ArgonTypography>
      </ArgonBox>

      <ArgonBox pt={1.5} pb={2} px={2} lineHeight={1.25}>
        <ArgonTypography
          variant="caption"
          fontWeight="bold"
          color="text"
          textTransform="uppercase"
        >
          حساب کاربری
        </ArgonTypography>

        <ArgonBox display="flex" py={1} mb={0.25}>
          <ArgonBox mt={0.25}>
            <Switch checked={settings.followsMe} onChange={() => handleToggle("followsMe")} />
          </ArgonBox>
          <ArgonBox width="80%" ml={2}>
            <ArgonTypography variant="button" fontWeight="regular" color="text">
              ارسال ایمیل هنگام دنبال کردن من
            </ArgonTypography>
          </ArgonBox>
        </ArgonBox>

        <ArgonBox display="flex" py={1} mb={0.25}>
          <ArgonBox mt={0.25}>
            <Switch checked={settings.answersPost} onChange={() => handleToggle("answersPost")} />
          </ArgonBox>
          <ArgonBox width="80%" ml={2}>
            <ArgonTypography variant="button" fontWeight="regular" color="text">
              ارسال ایمیل هنگام پاسخ به پست من
            </ArgonTypography>
          </ArgonBox>
        </ArgonBox>

        <ArgonBox display="flex" py={1} mb={0.25}>
          <ArgonBox mt={0.25}>
            <Switch checked={settings.mentionsMe} onChange={() => handleToggle("mentionsMe")} />
          </ArgonBox>
          <ArgonBox width="80%" ml={2}>
            <ArgonTypography variant="button" fontWeight="regular" color="text">
              ارسال ایمیل هنگام منشن شدن من
            </ArgonTypography>
          </ArgonBox>
        </ArgonBox>

        <ArgonBox mt={3}>
          <ArgonTypography
            variant="caption"
            fontWeight="bold"
            color="text"
            textTransform="uppercase"
          >
            اپلیکیشن
          </ArgonTypography>
        </ArgonBox>

        <ArgonBox display="flex" py={1} mb={0.25}>
          <ArgonBox mt={0.25}>
            <Switch checked={settings.newLaunches} onChange={() => handleToggle("newLaunches")} />
          </ArgonBox>
          <ArgonBox width="80%" ml={2}>
            <ArgonTypography variant="button" fontWeight="regular" color="text">
              اطلاع‌رسانی درباره پروژه‌ها و لانچ‌های جدید
            </ArgonTypography>
          </ArgonBox>
        </ArgonBox>

        <ArgonBox display="flex" py={1} mb={0.25}>
          <ArgonBox mt={0.25}>
            <Switch checked={settings.productUpdate} onChange={() => handleToggle("productUpdate")} />
          </ArgonBox>
          <ArgonBox width="80%" ml={2}>
            <ArgonTypography variant="button" fontWeight="regular" color="text">
              بروزرسانی‌های ماهانه محصولات
            </ArgonTypography>
          </ArgonBox>
        </ArgonBox>

        <ArgonBox display="flex" py={1} mb={0.25}>
          <ArgonBox mt={0.25}>
            <Switch checked={settings.newsletter} onChange={() => handleToggle("newsletter")} />
          </ArgonBox>
          <ArgonBox width="80%" ml={2}>
            <ArgonTypography variant="button" fontWeight="regular" color="text">
              اشتراک در خبرنامه
            </ArgonTypography>
          </ArgonBox>
        </ArgonBox>
      </ArgonBox>
    </Card>
  );
}

export default PlatformSettings;
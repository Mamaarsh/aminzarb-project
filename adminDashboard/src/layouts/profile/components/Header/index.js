import { useState, useEffect } from "react";
import PropTypes from "prop-types";

import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import ArgonAvatar from "components/ArgonAvatar";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import breakpoints from "assets/theme/base/breakpoints";
import burceMars from "assets/images/bruce-mars.jpg";

function Header({ user }) {
  const [tabsOrientation, setTabsOrientation] = useState("horizontal");
  const [tabValue, setTabValue] = useState(0);

  // تعیین نقش و رنگ مرتبط
  const roleMap = {
    admin: { label: "ادمین", color: "success" },
    super_admin: { label: "مدیر کل", color: "primary" },
    department_manager: { label: "مدیر بخش", color: "warning" },
    employee: { label: "کارمند", color: "error" },
    project_manager: { label: "مدیر پروژه", color: "secondary" },
    client: { label: "کاربر عادی", color: "secondary" },
  };

  const { label: featured = "نامشخص", color: featuredColor = "text" } =
    roleMap[user.user_type] || {};

  // تنظیم جهت تب‌ها بر اساس سایز صفحه
  useEffect(() => {
    function handleTabsOrientation() {
      setTabsOrientation(
        window.innerWidth < breakpoints.values.sm ? "vertical" : "horizontal"
      );
    }

    window.addEventListener("resize", handleTabsOrientation);
    handleTabsOrientation();
    return () => window.removeEventListener("resize", handleTabsOrientation);
  }, []);

  const handleSetTabValue = (event, newValue) => setTabValue(newValue);

  return (
    <ArgonBox position="relative">
      <DashboardNavbar absolute light />
      <ArgonBox height="220px" />
      <Card sx={{ py: 2, px: 2, boxShadow: ({ boxShadows: { md } }) => md }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item>
            <ArgonAvatar
              src={burceMars}
              alt="تصویر پروفایل"
              variant="rounded"
              size="xl"
              shadow="sm"
            />
          </Grid>
          <Grid item>
            <ArgonBox height="100%" mt={0.5} lineHeight={1}>
              <ArgonTypography variant="h5" fontWeight="medium">
                {user.full_name}
              </ArgonTypography>
              <ArgonTypography variant="button" color={featuredColor} fontWeight="medium">
                {featured}
              </ArgonTypography>
            </ArgonBox>
          </Grid>
          <Grid item xs={12} md={6} lg={4} sx={{ ml: "auto" }}>
            <AppBar position="static">
              <Tabs orientation={tabsOrientation} value={tabValue} onChange={handleSetTabValue}>
                <Tab
                  label="برنامه"
                  icon={<i className="ni ni-app" style={{ marginTop: "6px", marginRight: "8px" }} />}
                />
                <Tab
                  label="پیام‌ها"
                  icon={<i className="ni ni-email-83" style={{ marginTop: "6px", marginRight: "8px" }} />}
                />
                <Tab
                  label="تنظیمات"
                  icon={<i className="ni ni-settings-gear-65" style={{ marginTop: "6px", marginRight: "8px" }} />}
                />
              </Tabs>
            </AppBar>
          </Grid>
        </Grid>
      </Card>
    </ArgonBox>
  );
}

// اعتبارسنجی پراپ‌ها
Header.propTypes = {
  user: PropTypes.shape({
    full_name: PropTypes.string.isRequired,
    user_type: PropTypes.string.isRequired,
    email: PropTypes.string,
    phone_number: PropTypes.string,
    last_visit: PropTypes.string,
    department: PropTypes.number,
    is_active: PropTypes.bool,
    is_staff: PropTypes.bool,
  }).isRequired,
};

export default Header;
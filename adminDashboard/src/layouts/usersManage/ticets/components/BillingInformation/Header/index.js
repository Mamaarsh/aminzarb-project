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

  useEffect(() => {
    function handleTabsOrientation() {
      return window.innerWidth < breakpoints.values.sm
        ? setTabsOrientation("vertical")
        : setTabsOrientation("horizontal");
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
                {user?.user_name || "نام نامشخص"}
              </ArgonTypography>
              <ArgonTypography variant="button" color="text" fontWeight="medium">
               ایمیل : {typeof user?.user_email === "string"
                  ? user.user_email.replace("_", " ").toUpperCase()
                  : "نوع نامشخص"}
              </ArgonTypography>
            </ArgonBox>
          </Grid>

        </Grid>
      </Card>
    </ArgonBox>
  );
}

Header.propTypes = {
  user: PropTypes.shape({
    user_name: PropTypes.string.isRequired,
    user_type: PropTypes.string.isRequired,
    user_email: PropTypes.string,
    phone: PropTypes.string,
    last_visit: PropTypes.string,
    department: PropTypes.number,
    is_active: PropTypes.bool,
    is_staff: PropTypes.bool,
  }).isRequired,
};

export default Header;
import { useParams } from "react-router-dom";
import { useContext, useEffect } from "react";

import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";

import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import Footer from "examples/Footer";
import ProfileInfoCard from "examples/Cards/InfoCards/ProfileInfoCard";
import ProfilesList from "examples/Lists/ProfilesList";
import DefaultProjectCard from "examples/Cards/ProjectCards/DefaultProjectCard";
import PlaceholderCard from "examples/Cards/PlaceholderCard";

import Header from "layouts/profile/components/Header";
import PlatformSettings from "layouts/profile/components/PlatformSettings";

import homeDecor1 from "assets/images/home-decor-1.jpg";
import homeDecor2 from "assets/images/home-decor-2.jpg";
import homeDecor3 from "assets/images/home-decor-3.jpg";
import team1 from "assets/images/team-1.jpg";
import team2 from "assets/images/team-2.jpg";
import team3 from "assets/images/team-3.jpg";
import team4 from "assets/images/team-4.jpg";

import { UserContext } from "context/userContext";

const bgImage =
  "https://raw.githubusercontent.com/creativetimofficial/public-assets/master/argon-dashboard-pro/assets/img/profile-layout-header.jpg";

function OverviewUser() {
  const { id } = useParams();
  const { getOneUsers, oneData, loading } = useContext(UserContext);

  useEffect(() => {
    if (id) getOneUsers(id);
  }, [id]);

  if (loading || !oneData || !oneData.full_name) {
    return <div>در حال بارگذاری اطلاعات کاربر...</div>;
  }

  const profilesListData = [
    {
      image: team3,
      name: oneData.full_name,
      description: `آخرین ورود: ${new Date(oneData.last_visit).toLocaleString("fa-IR")}`,
      action: {
        type: "internal",
        route: "/pages/profile/profile-overview",
        color: "info",
        label: "جزئیات",
      },
    },
  ];

  return (
    <DashboardLayout
      sx={{
        backgroundImage: ({ functions: { rgba, linearGradient }, palette: { gradients } }) =>
          `${linearGradient(
            rgba(gradients.info.main, 0.6),
            rgba(gradients.info.state, 0.6)
          )}, url(${bgImage})`,
        backgroundPositionY: "50%",
      }}
    >
      <Header user={oneData} />

      <ArgonBox mt={5} mb={3}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6} xl={4}>
            <PlatformSettings />
          </Grid>
          <Grid item xs={12} md={6} xl={4}>
            <ProfileInfoCard
              title="اطلاعات پروفایل"
              description="نمای کلی پروفایل مدیر سیستم"
              info={{
                fullName: oneData.full_name,
                mobile: oneData.phone_number,
                email: oneData.email,
                location: "—",
              }}
              social={[
                {
                  link: `mailto:${oneData.email}`,
                  icon: <FacebookIcon />,
                  color: "facebook",
                },
                {
                  link: "https://twitter.com/",
                  icon: <TwitterIcon />,
                  color: "twitter",
                },
                {
                  link: "https://instagram.com/",
                  icon: <InstagramIcon />,
                  color: "instagram",
                },
              ]}
              action={{ route: "", tooltip: "ویرایش پروفایل" }}
            />
          </Grid>
          <Grid item xs={12} xl={4}>
            <ProfilesList title="فعالیت‌های کاربر" profiles={profilesListData} />
          </Grid>
        </Grid>
      </ArgonBox>

      <ArgonBox mb={3}>
        <Card>
          <ArgonBox pt={2} px={2}>
            <ArgonTypography variant="h6" fontWeight="medium">
              پروژه‌ها
            </ArgonTypography>
            <ArgonTypography variant="button" fontWeight="regular" color="text">
              معماران خانه‌ها را طراحی می‌کنند
            </ArgonTypography>
          </ArgonBox>
          <ArgonBox p={2}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6} xl={3}>
                <DefaultProjectCard
                  image={homeDecor1}
                  label="پروژه شماره ۲"
                  title="مدرن"
                  description="اوبر در حال عبور از بحران‌های مدیریتی داخلی است."
                  action={{
                    type: "internal",
                    route: "/pages/profile/profile-overview",
                    color: "info",
                    label: "مشاهده پروژه",
                  }}
                  authors={[
                    { image: team1, name: "النا موریسون" },
                    { image: team2, name: "رایان میلی" },
                    { image: team3, name: "نیک دنیل" },
                    { image: team4, name: "پیترسون" },
                  ]}
                />
              </Grid>
              <Grid item xs={12} md={6} xl={3}>
                <DefaultProjectCard
                  image={homeDecor2}
                  label="پروژه شماره ۱"
                  title="اسکاندیناویایی"
                  description="موسیقی موضوعی است که هر فرد نظر خاص خودش را دارد."
                  action={{
                    type: "internal",
                    route: "/pages/profile/profile-overview",
                    color: "info",
                    label: "مشاهده پروژه",
                  }}
                  authors={[
                    { image: team3, name: "نیک دنیل" },
                    { image: team4, name: "پیترسون" },
                    { image: team1, name: "النا موریسون" },
                    { image: team2, name: "رایان میلی" },
                  ]}
                />
              </Grid>
              <Grid item xs={12} md={6} xl={3}>
                <DefaultProjectCard
                  image={homeDecor3}
                  label="پروژه شماره ۳"
                  title="مینیمالیستی"
                  description="سلیقه‌ها متفاوت‌اند و انواع مختلفی از موسیقی وجود دارد."
                  action={{
                    type: "internal",
                    route: "/pages/profile/profile-overview",
                    color: "info",
                    label: "مشاهده پروژه",
                  }}
                  authors={[
                    { image: team4, name: "پیترسون" },
                    { image: team3, name: "نیک دنیل" },
                    { image: team2, name: "رایان میلی" },
                    { image: team1, name: "النا موریسون" },
                  ]}
                />
              </Grid>
              <Grid item xs={12} md={6} xl={3}>
                <PlaceholderCard title={{ variant: "h5", text: "پروژه جدید" }} outlined />
              </Grid>
            </Grid>
          </ArgonBox>
        </Card>
      </ArgonBox>

      <Footer />
    </DashboardLayout>
  );
}

export default OverviewUser;
/* eslint-disable no-unused-vars */
/**
=========================================================
* Argon Dashboard 2 MUI - v3.0.1
=========================================================

* Product Page: https://www.creative-tim.com/product/argon-dashboard-material-ui
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

// @mui material components
import React, { useContext } from "react";
import Grid from "@mui/material/Grid";
// Argon Dashboard 2 MUI components
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";

// Argon Dashboard 2 MUI example components
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import DetailedStatisticsCard from "examples/Cards/StatisticsCards/DetailedStatisticsCard";

// Argon Dashboard 2 MUI base styles
import typography from "assets/theme/base/typography";
// Data

import { Card, Divider, Icon } from "@mui/material";
import Table from "examples/Tables/Table";
import ArgonButton from "components/ArgonButton";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { UserContext } from "context/userContext";
import DefaultProjectCard from "examples/Cards/ProjectCards/DefaultProjectCard";


import bg1 from "assets/images/img-2.jpg";
import bg2 from "assets/images/img-1.jpg";
import bg3 from "assets/images/img-3.jpg";
import GradientLineChart from "examples/Charts/LineCharts/GradientLineChart";
import { gradientLineChartData } from "./data/gradientLineChartData";
import CategoriesList from "examples/Lists/CategoriesList";
import categoriesListData from "./data/categoriesListData";






const cardData = [
    {
        image: bg1,
        label: "departments",
        title: "دپارتمان ها",
        description: "دپارتمان های سایت ما",
        action: {
            type: "internal",
            route: "departments",
            color: "primary",
            disabled: false,

            label: "مدیریت خدمات",
        }
    },
    {
        image: bg1,
        label: "services",
        title: "خدمات",
        description: "خدماتی که در سایت اراِه میشود.",
        action: {
            type: "internal",
            route: "services",
            color: "primary",
            disabled: false,

            label: "مدیریت خدمات",
        }
    },
    {
        image: bg2,
        label: "Examples of works",
        title: "نمونه کار ها",
        description: "نمونه کارهای داخل سایت",
        action: {
            type: "internal",
            route: "examplesofworks",
            color: "primary",
            disabled: false,

            label: "مدیریت نمونه کار ها",
        }
    },
    {
        image: bg3,
        label: "ADS",
        title: "تبلیغات",
        description: "تبلیغات های داخلی",
        action: {
            type: "internal",
            route: "ads",
            color: "primary",
            label: "مدیریت تبلیغات",
            disabled: false,

        }
    },
    {
        image: bg1,
        label: "about",
        title: "درباره ما",
        description: "بخش معرفی خودمون",
        action: {
            type: "internal",
            route: "aboutus",
            color: "primary",

            label: "مدیریت درباره ما",
            disabled: true,

        }
    },
    {
        image: bg2,
        label: "blogs",
        title: "بلاک ما",
        description: "مقالات ارائه شده ما",
        action: {
            type: "internal",
            route: "blogs",
            color: "primary",
            disabled: false,

            label: "مدیریت بلاگ ها",
        }
    },

]






function SiteSetting() {


    const { size } = typography;



    return (
        <DashboardLayout>
            <DashboardNavbar />
            <ArgonBox py={3}>
                <Grid container spacing={3} mb={10}>
                    <Grid item xs={12} md={6} lg={3}>
                        <DetailedStatisticsCard
                            title="کل کاربران"
                            count="0"
                            icon={{ color: "info", component: <i className="ni ni-money-coins" /> }}
                            percentage={{
                                color: "success",
                                count: "0",
                                text: "than last week"
                            }} />
                    </Grid>
                    <Grid item xs={12} md={6} lg={3}>
                        <DetailedStatisticsCard
                            title="کاربران فعال"
                            count="0"
                            icon={{ color: "success", component: <i className="ni ni-paper-diploma" /> }}
                            percentage={{
                                color: "success",
                                count: "0",
                                text: "than all users"
                            }} />
                    </Grid>
                    <Grid item xs={12} md={6} lg={3}>
                        <DetailedStatisticsCard
                            title="ادمین ها"
                            count="0"
                            icon={{ color: "warning", component: <i className="ni ni-cart" /> }}
                            percentage={{
                                color: "success",
                                count: "0",
                                text: "than all users"
                            }} />
                    </Grid>
                    <Grid item xs={12} md={6} lg={3}>
                        <DetailedStatisticsCard
                            title="کاربران مسدود شده"
                            count="0"
                            icon={{ color: "error", component: <i className="ni ni-world" /> }}
                            percentage={{
                                color: "success",
                                count: "0",
                                text: "than all users"
                            }}
                        />
                    </Grid>
                </Grid>
                <Grid container spacing={3}>
                    <Grid item xs={12} md={8} lg={8}>
                        <Grid container spacing={3}>

                            {cardData.map((data, index) => (
                                <Grid key={index} item xs={12} md={4} lg={4}>
                                    <DefaultProjectCard
                                        image={data.image}
                                        label={data.label}
                                        title={data.title}
                                        description={data.description}
                                        action={data.action} />
                                </Grid>
                            ))}
                        </Grid>
                    </Grid>
                    <Grid item xs={12} md={4} lg={4}>
                        <Grid container spacing={3}>

                            <Grid item xs={12} md={12} lg={12}>


                                <GradientLineChart
                                    title="فعالیت روزانه"
                                    description={
                                        <ArgonBox display="flex" alignItems="center">
                                            <ArgonBox fontSize={size.lg} color="success" mb={0.3} mr={0.5} lineHeight={0}>
                                                <Icon sx={{ fontWeight: "bold" }}>arrow_upward</Icon>
                                            </ArgonBox>
                                            <ArgonTypography variant="button" color="text" fontWeight="medium">
                                                4% more{" "}
                                                <ArgonTypography variant="button" color="text" fontWeight="regular">
                                                    in 2022
                                                </ArgonTypography>
                                            </ArgonTypography>
                                        </ArgonBox>
                                    }
                                    chart={gradientLineChartData}
                                />
                            </Grid>
                            <Grid item xs={12} md={12}>
                                <CategoriesList title="categories" categories={categoriesListData} />
                            </Grid>
                        </Grid>
                    </Grid>
                </Grid>

            </ArgonBox>
            <Footer />
        </DashboardLayout>
    );
}

export default SiteSetting;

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
import Grid from "@mui/material/Grid";
import Icon from "@mui/material/Icon";

// Argon Dashboard 2 MUI components
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";

// Argon Dashboard 2 MUI example components
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import DetailedStatisticsCard from "examples/Cards/StatisticsCards/DetailedStatisticsCard";
import SalesTable from "examples/Tables/SalesTable";
import CategoriesList from "examples/Lists/CategoriesList";
import GradientLineChart from "examples/Charts/LineCharts/GradientLineChart";

// Argon Dashboard 2 MUI base styles
import typography from "assets/theme/base/typography";

// Dashboard layout components
import Slider from "layouts/cartable/components/Slider";

// Data
import { gradientLineChartData } from "layouts/cartable/data/gradientLineChartData";
import salesTableData from "layouts/cartable/data/salesTableData";
import categoriesListData from "layouts/cartable/request/data/categoriesListData";

function Request() {
    const { size } = typography;
    return (
        <DashboardLayout>
            <DashboardNavbar />
            <ArgonBox py={3}>
                <Grid container spacing={3} mb={3}>
                    <Grid item xs={12} md={6} lg={3}>
                        <DetailedStatisticsCard
                            title="شماره درخواست"
                            count="53"
                            icon={{ color: "info", component: <i className="ni ni-money-coins" /> }}
                            percentage={{ color: "success", count: "+55%", text: "than last month" }}
                        />
                    </Grid>
                    <Grid item xs={12} md={6} lg={3}>
                        <DetailedStatisticsCard
                            title="مراحل طی شده"
                            count="+3,462"
                            icon={{ color: "success", component: <i className="ni ni-paper-diploma" /> }}
                            percentage={{ color: "error", count: "-2%", text: "than last month" }}
                        />
                    </Grid>
                    <Grid item xs={12} md={6} lg={3}>
                        <DetailedStatisticsCard
                            title="ددلاین"
                            count="3"
                            icon={{ color: "warning", component: <i className="ni ni-cart" /> }}
                            percentage={{ color: "success", count: "+5%", text: "than last month" }}
                        />
                    </Grid>
                    <Grid item xs={12} md={6} lg={3}>
                        <DetailedStatisticsCard
                            title="تعداد ریجکت"
                            count="5"
                            icon={{ color: "error", component: <i className="ni ni-world" /> }}
                            percentage={{ color: "success", count: "+3%", text: "than last week" }}
                        />
                    </Grid>
                </Grid>

                <Grid container spacing={3}>
                    <Grid item xs={12} md={8}>
                        <Grid container spacing={3} mb={3}>
                            <Grid item xs={12} md={12}>
                                <Grid container spacing={3} mb={3}>
                                    <Grid item xs={12} md={12}>

                                    </Grid>
                                    <Grid item xs={12} md={12}>

                                    </Grid>
                                    <Grid item xs={12} md={12}>

                                    </Grid>
                                </Grid>
                            </Grid>
                            <Grid item xs={12} md={12}>
                                <Grid container spacing={3} mb={3}>
                                    <Grid item xs={12} md={3}>

                                    </Grid>
                                    <Grid item xs={12} md={3}>

                                    </Grid>
                                    <Grid item xs={12} md={3}>

                                    </Grid>
                                    <Grid item xs={12} md={3}>

                                    </Grid>
                                </Grid>
                            </Grid>
                        </Grid>
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <Grid container spacing={3} mb={3}>
                            <Grid item xs={12} md={12}>

                                <CategoriesList title="مراحل طی شده" categories={categoriesListData} />

                            </Grid>

                        </Grid>
                    </Grid>
                </Grid>
            </ArgonBox>
            <Footer />
        </DashboardLayout>
    );
}

export default Request;

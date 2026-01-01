/* eslint-disable no-unused-vars */
import React, { useContext, useEffect } from "react";
import { Grid, Card } from "@mui/material";
import { Link } from "react-router-dom";
import moment from "jalali-moment";

// Argon components
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import ArgonButton from "components/ArgonButton";

// Layout and UI
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import DetailedStatisticsCard from "examples/Cards/StatisticsCards/DetailedStatisticsCard";
import DefaultProjectCard from "examples/Cards/ProjectCards/DefaultProjectCard";
import Table from "examples/Tables/Table";
import CategoriesList from "examples/Lists/CategoriesList";

// Assets
import bg1 from "assets/images/img-2.jpg";
import bg2 from "assets/images/img-1.jpg";
import bg3 from "assets/images/img-3.jpg";

// Theme
import typography from "assets/theme/base/typography";

// Data
import authorsTableData, { tableData } from "./data/authorsTableData";
import categoriesListData from "./data/categoriesListData";

// Context
import { UserContext } from "context/userContext";


function CoreSetting() {
    const { data, data1, getAllData } = useContext(UserContext);

    useEffect(() => {

        console.log("man ingam");
        getAllData({
            url:"/moderation/",
            key:0,
        });
        getAllData({
            url:"/logs/",
            key:1
        });
    }, []);

    const { columns } = authorsTableData;
    const rows = tableData(data);

    const handleEdit = (item) => {
        console.log("Edit item:", item);
    };

    const handleDelete = (item) => {
        console.log("Delete item:", item);
    };

    return (
        <DashboardLayout>
            <DashboardNavbar />
            <ArgonBox py={3}>
                <Grid container spacing={3} mb={10}>
                    <Grid item xs={12} md={6} lg={3}>
                        <DetailedStatisticsCard
                            title="کل لاگ ها"
                            count={`${Array.isArray(data1) ? data1.length : 0}`}
                            icon={{ color: "info", component: <i className="ni ni-money-coins" /> }}
                            percentage={{ color: "success", count: `${Array.isArray(data) ? data.length / data.length * 100 : 0}%`, text: "نسبت به هفته قبل" }}
                        />
                    </Grid>
                    <Grid item xs={12} md={6} lg={3}>
                        <DetailedStatisticsCard
                            title="کل درخواست عملیات ها"
                            count={`${Array.isArray(data) ? data.length : 0}`}
                            icon={{ color: "success", component: <i className="ni ni-paper-diploma" /> }}
                            percentage={{ color: "success", count: "0", text: "نسبت به کل درخواست ها" }}
                        />
                    </Grid>
                    <Grid item xs={12} md={6} lg={3}>
                        <DetailedStatisticsCard
                            title="درخواست برسی نشده"
                            count={`${Array.isArray(data1) ? data1.length : 0}`}
                            icon={{ color: "warning", component: <i className="ni ni-cart" /> }}
                            percentage={{ color: "success", count: "0", text: "نسبت به کل درخواست ها" }}
                        />
                    </Grid>
                    <Grid item xs={12} md={6} lg={3}>
                        <DetailedStatisticsCard
                            title="درخواست رد شده"
                            count="0"
                            icon={{ color: "error", component: <i className="ni ni-world" /> }}
                            percentage={{ color: "success", count: "0", text: "نسبت به کل درخواست ها" }}
                        />
                    </Grid>
                </Grid>

                <Grid container spacing={3}>
                    <Grid item xs={12} md={8}>
                        <Card>
                            <ArgonBox display="flex" justifyContent="space-between" alignItems="center" p={3}>
                                <ArgonTypography variant="h6">لیست درخواست عملیات ها</ArgonTypography>
                            </ArgonBox>
                            <ArgonBox
                                sx={{
                                    "& .MuiTableRow-root:not(:last-child)": {
                                        "& td": {
                                            borderBottom: ({ borders: { borderWidth, borderColor } }) =>
                                                `${borderWidth[1]} solid ${borderColor}`,
                                        },
                                    },
                                }}
                            >
                                <Table
                                    columns={columns}
                                    rows={rows}
                                    onEdit={handleEdit}
                                    onDelete={handleDelete}
                                    rowsPerPage={10}
                                />
                            </ArgonBox>
                        </Card>
                    </Grid>

                    <Grid item xs={12} md={4} lg={4}>
                        <Grid container spacing={3}>
                            <Grid item xs={12}>
                                <CategoriesList title="لاگ فعالیت ها" categories={categoriesListData(data1)} />
                            </Grid>
                        </Grid>
                    </Grid>
                </Grid>
            </ArgonBox>
            <Footer />
        </DashboardLayout>
    );
}

export default CoreSetting;
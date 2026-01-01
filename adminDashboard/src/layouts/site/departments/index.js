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

import { Card } from "@mui/material";
import Table from "examples/Tables/Table";
import authorsTableData, { tableData } from "layouts/site/departments/data/authorsTableData";
import ArgonButton from "components/ArgonButton";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { UserContext } from "context/userContext";

function Departments() {
  const { getAllData, data } = useContext(UserContext)
  useEffect(() => {
    getAllData({
      url:"/departments/",
      key:0
    })
  }, [])


  const handleEdit = (item) => {
    console.log("Edit item:", item);
    // هدایت به صفحه ویرایش
  };

  const handleDelete = (item) => {
    console.log("Delete item:", item);
    // نمایش دیالوگ تایید حذف
  };


  const { columns, rows } = authorsTableData;

  const { size } = typography;
  return (
    <DashboardLayout>
      <DashboardNavbar />
      <ArgonBox py={3}>
        <Grid container spacing={3} mb={10}>
          <Grid item xs={12} md={6} lg={3}>
            <DetailedStatisticsCard
              title="کل کاربران"
              count={Array.isArray(data) ? data.length : null}
              icon={{ color: "info", component: <i className="ni ni-money-coins" /> }}
              percentage={{
                color: "success",
                count: `${Array.isArray(data) ? data.length / data.length *100 : 0}%`,
                text: "than last week"
              }} />
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <DetailedStatisticsCard
              title="کاربران فعال"
              count={`${Array.isArray(data) ? data.filter(item => item.email_verified === true).length : 0}`}
              icon={{ color: "success", component: <i className="ni ni-paper-diploma" /> }}
              percentage={{
                color: "success",
                count: `${Array.isArray(data) ? data.filter(item => item.email_verified === true).length / data.length *100 : 0}%`,
                text: "than all users"
              }} />
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <DetailedStatisticsCard
              title="ادمین ها"
              count={`${Array.isArray(data) ? data.filter(item => item.user_type === "admin").length : 0}`}
              icon={{ color: "warning", component: <i className="ni ni-cart" /> }}
              percentage={{
                color: "success",
                count: `${Array.isArray(data) ? data.filter(item => item.user_type === "admin").length / data.length *100 : 0}%`,
                text: "than all users"
              }} />
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <DetailedStatisticsCard
              title="کاربران مسدود شده"
              count={`${Array.isArray(data) ? data.filter(item => item.is_active === false).length : 0}`}
              icon={{ color: "error", component: <i className="ni ni-world" /> }}
              percentage={{
                color: "success",
                count: `${Array.isArray(data) ? data.filter(item => item.is_active === false).length / data.length * 100: 0}%`,
                text: "than all users"
              }}
            />
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12} md={2}>
            <Link to="add">
              <ArgonButton sx={{
                width: "100%",

              }} variant="contained" color="success" >
                افزودن دپارتمان جدید !
              </ArgonButton>
            </Link>
          </Grid>
          <Grid item xs={12} md={12}>
            <Card>
              <ArgonBox display="flex" justifyContent="space-between" alignItems="center" p={3}>
                <ArgonTypography variant="h6">لیست خدمات</ArgonTypography>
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
                  columns={authorsTableData.columns}
                  rows={tableData(data)}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  rowsPerPage={10}
                />

              </ArgonBox>
            </Card>
          </Grid>
        </Grid>
      </ArgonBox>
      <Footer />
    </DashboardLayout>
  );
}

export default Departments;

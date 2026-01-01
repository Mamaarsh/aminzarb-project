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
import * as React from 'react';
import { useContext, useState, useCallback, useMemo, useRef, } from 'react';
import { styled } from '@mui/material/styles';

import Grid from "@mui/material/Grid";

// Argon Dashboard 2 MUI components
import ArgonBox from "components/ArgonBox";

// Argon Dashboard 2 MUI example components
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import DetailedStatisticsCard from "examples/Cards/StatisticsCards/DetailedStatisticsCard";

// Argon Dashboard 2 MUI base styles
import typography from "assets/theme/base/typography";

// Dashboard layout components


// Data

import { Button, Card, FormControl, FormControlLabel, InputLabel, MenuItem, Select, Switch, TextField } from "@mui/material";
import authorsTableData, { tableData } from "layouts/site/services/data/authorsTableData";
import ArgonButton from "components/ArgonButton";

import { useFormik } from 'formik';

import JoditEditor from 'jodit-react';


function AddServices() {


  const [value, setValue] = useState("");
  const [categorys, setCategorys] = React.useState("");
  const [lang, setLang] = React.useState("fa");

  /*"id": 0,
    "unique_id": "677cf8c4-9b37-4a4b-b000-2ee947357c3a",
    "name": "John Michael",
    "image": "http://example.com",
    "image_url": "team2",
    "short_description": "string",
    "full_description": "string",
    "language": "fa",
    "is_featured": true,
    "is_active": false,
    "created_at": "2019-08-24T14:15:22Z",
    "updated_at": "2019-08-24T14:15:22Z" */

  const { columns, rows } = authorsTableData;
  const formik = useFormik({
    initialValues: {
      userId: "userId",
      name: "",
      lang: "",
      image: "",
      isActive: false,
      categories: "",
      path: "",
      blog: value,
    },
    onSubmit: (values) => {
      const data = {
        userId: userId,
        name: values.name,
        language: lang,
        image_url: values.image,
        isActive: false,
        categories: categorys,
        path: values.path,
        blog: value,
      }
      console.log(data);

    }
  })

  const IOSSwitch = styled((props) => (
    <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
  ))(({ theme }) => ({
    width: 60,
    height: 36,
    padding: 0,
    '& .MuiSwitch-switchBase': {
      padding: 0,
      margin: "0 5px",
      transitionDuration: '400ms',
      '&.Mui-checked': {
        transformx: 'translateX(0)',
        color: '#fff',
        '& + .MuiSwitch-track': {
          backgroundColor: '#65C466',
          opacity: 1,
          border: 0,
          ...theme.applyStyles('dark', {
            backgroundColor: '#2ECA45',
          }),
        },
        '&.Mui-disabled + .MuiSwitch-track': {
          opacity: 0.5,
        },
      },
      '&.Mui-focusVisible .MuiSwitch-thumb': {
        color: '#33cf4d',
        border: '6px solid #fff',
      },
      '&.Mui-disabled .MuiSwitch-thumb': {
        color: theme.palette.grey[100],
        ...theme.applyStyles('dark', {
          color: theme.palette.grey[600],
        }),
      },
      '&.Mui-disabled + .MuiSwitch-track': {
        opacity: 0.7,
        ...theme.applyStyles('dark', {
          opacity: 0.3,
        }),
      },
    },
    '& .MuiSwitch-thumb': {
      boxSizing: 'border-box',
      width: 26,
      height: 26,
    },
    '& .MuiSwitch-track': {
      borderRadius: 28 / 2,
      backgroundColor: '#E9E9EA',
      opacity: 1,
      transition: theme.transitions.create(['background-color'], {
        duration: 500,
      }),
      ...theme.applyStyles('dark', {
        backgroundColor: '#39393D',
      }),
    },
  }));
  const handleChange = (event) => {
    const {
      target: { value },
    } = event;
    console.log(value);
    setCategorys(
      // On autofill we get a stringified value.
      value

    );
  };
  const handleChangeLang = (event) => {
    const {
      target: { value },
    } = event;
    console.log(value);
    setLang(
      // On autofill we get a stringified value.
      value

    );
  };


  const editor = useRef(null);

  const placeholder = ""
  const config = useMemo(
    () => ({
      readonly: false, // all options from https://xdsoft.net/jodit/docs/,
      placeholder: placeholder || 'Start typings...'
    }),
    [placeholder]
  );

  const { size } = typography;
  return (
    <DashboardLayout>
      <DashboardNavbar />
      <ArgonBox py={3}>
        <Grid container spacing={3} mb={10}>
          <Grid item xs={12} md={6} lg={3}>
            <DetailedStatisticsCard
              title="سرویس های فعال"
              count="45"
              icon={{ color: "info", component: <i className="ni ni-money-coins" /> }}
              percentage={{ color: "success", count: "+55%", text: "than last month" }}
            />
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <DetailedStatisticsCard
              title="بازدید ها از خدمات"
              count="+3,462"
              icon={{ color: "success", component: <i className="ni ni-paper-diploma" /> }}
              percentage={{ color: "error", count: "-2%", text: "than last month" }}
            />
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <DetailedStatisticsCard
              title="سفارشات ثبت شده"
              count="3"
              icon={{ color: "warning", component: <i className="ni ni-cart" /> }}
              percentage={{ color: "success", count: "+5%", text: "than last month" }}
            />
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <DetailedStatisticsCard
              title="سرویس های غیرفعال"
              count="5"
              icon={{ color: "error", component: <i className="ni ni-world" /> }}
              percentage={{ color: "success", count: "+3%", text: "than last week" }}
            />
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12} md={2}>
            <ArgonButton sx={{
              width: "100%",

            }} variant="contained" color="success" >
              افزودن خدمات
            </ArgonButton>
          </Grid>
          <Grid item xs={12} md={12}>

            <form onSubmit={formik.handleSubmit} >
              <Grid container spacing={3} columns={{ xs: 2, sm: 8, md: 12 }}>



                <Grid item xs={2} sm={8} md={6}>
                  <TextField
                    sx={{ width: "100%", }}
                    id="outlined-name-input"
                    label="نام خدمات"
                    type="text"
                    multiline
                    rows={2}
                    value={formik.values.name}
                    onChange={formik.handleChange("name")}
                    onBlur={formik.handleBlur("name")}
                  />
                </Grid>
                <Grid item xs={2} sm={8} md={6}>
                  <TextField
                    sx={{ width: "100%" }}
                    id="outlined-name-input"
                    label="آدرس تصویر"
                    type="text"
                    multiline
                    rows={2}
                    value={formik.values.image}
                    onChange={formik.handleChange("image")}
                    onBlur={formik.handleBlur("image")}
                  />
                </Grid>
                <Grid item xs={2} sm={4} md={3}>

                  <FormControlLabel
                    control={<IOSSwitch sx={{ m: 1 }} defaultChecked />}
                    label="نمایش در ویترین"
                  />


                </Grid>
                <Grid item xs={2} sm={4} md={3}>

                  <FormControlLabel
                    control={<IOSSwitch sx={{ m: 1 }} defaultChecked />}
                    label="وضعیت فعالیت"
                  />


                </Grid>
                <Grid item xs={2} sm={4} md={3}>


                  <FormControl fullWidth>
                    <InputLabel id="demo-simple-select-label">زبان</InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      value={lang}
                      label="زبان"
                      onChange={handleChangeLang}
                    >
                      <MenuItem value="fa">فارسی</MenuItem>
                      <MenuItem value="en">انگلیسی</MenuItem>
                      <MenuItem value="ar">عربی</MenuItem>
                    </Select>
                  </FormControl>

                </Grid>
                <Grid item xs={2} sm={8} md={6}>
                  <TextField
                    sx={{ width: "100%" }}
                    id="outlined-name-input"
                    label="سئو"
                    type="text"
                    multiline
                    rows={3}
                    value={formik.values.seo}
                    onChange={formik.handleChange("seo")}
                    onBlur={formik.handleBlur("seo")}
                  />
                </Grid>
                <Grid item xs={2} sm={8} md={6}>
                  <TextField
                    sx={{ width: "100%" }}
                    id="outlined-name-input"
                    label="لینک"
                    type="text"
                    multiline
                    value={formik.values.path}
                    onChange={formik.handleChange("path")}
                    onBlur={formik.handleBlur("path")}
                  />
                </Grid>

                <Grid item xs={2} sm={8} md={12}>
                  <JoditEditor
                    ref={editor}
                    value={value}
                    config={config}
                    tabIndex={1} // tabIndex of textarea
                    onBlur={(newContent) => setValue(newContent)} // preferred to use only this option to update the content for performance reasons

                  />

                </Grid>


                <Grid item xs={2} sm={8} md={6}>
                  <Button type='submit'
                    variant='contained'
                    color='primary'
                  >
                    افزودن بلاگ
                  </Button>
                </Grid>
              </Grid>
            </form>
          </Grid>
        </Grid>
      </ArgonBox>
      <Footer />
    </DashboardLayout>
  );
}

export default AddServices;

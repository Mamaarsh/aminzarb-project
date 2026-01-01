import React, { useContext, useMemo, useRef, useState } from "react";

import imagemain from "assets/images/image/servicesmain.png";
import imagehead from "assets/images/image/uiux.png";
import imageDec from "assets/images/image/imageuiux.png";
import { Button, FormControl, FormControlLabel, Grid, InputLabel, MenuItem, Select, styled, Switch, TextField } from "@mui/material";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import ArgonBox from "components/ArgonBox";
import Footer from "examples/Footer";
import DetailedStatisticsCard from "examples/Cards/StatisticsCards/DetailedStatisticsCard";
import ArgonButton from "components/ArgonButton";
import JoditEditor from "jodit-react";
import { useFormik } from "formik";
import { UserContext } from "context/userContext";


const data = {
  id: 1,
  title: "طراحی UI/UX",
  description: "ما رابط کاربری‌هایی می‌سازیم که نه تنها زیبا هستند، بلکه تجربه‌ای روان، ساده و لذت‌بخش به کاربران شما می‌دهند.",
  ImageMain: imagemain,
  ImageHead: imagehead,
  imageDec: imageDec,

  dec: "طراحی UI/UX به معنای خلق رابط کاربری و تجربه کاربری است که تعامل کاربران با محصول شما را ساده، لذت‌بخش و مؤثر می‌کند. UI یا رابط کاربری بخش ظاهری و بصری یک وب‌سایت یا اپلیکیشن است؛ همان چیزی که کاربر می‌بیند و لمس می‌کند. UX یا تجربه کاربری به احساس و تجربه‌ای اشاره دارد که کاربر در هنگام استفاده از محصول شما بدست می‌آورد. اهمیت طراحی UI/UX در این است که می‌تواند باعث افزایش رضایت کاربر، کاهش نرخ ریزش و جذب مشتریان وفادار شود. یک طراحی اصولی نه تنها برند شما را حرفه‌ای‌تر نشان می‌دهد، بلکه فروش و تعامل را نیز افزایش می‌دهد. به زبان ساده، UI/UX پلی است میان کاربر و اهداف کسب‌وکار شما."
}
function AddDepartments() {

  const { addData } = useContext(UserContext)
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

  const formik = useFormik({
    initialValues: {

      name_en: "",
      name_fa: "",
      department_type: "",
      description: ""

    },
    onSubmit: (values) => {
      const data = {
        name_en: values.name_en,
        name_fa: values.name_fa,
        department_type: values.department_type,
        description: values.description
      }
      addData({
        url: "/departments/",
        data,
        backUrl:"siteSetting/departments"
      })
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
              افزودن دپارتمان
            </ArgonButton>
          </Grid>
          <Grid item xs={12} md={12}>

            <form onSubmit={formik.handleSubmit} >
              <Grid container spacing={3} columns={{ xs: 2, sm: 8, md: 12 }}>


                <Grid item xs={2} sm={8} md={6}>
                  <TextField
                    sx={{ width: "100%", }}
                    id="outlined-name-input"
                    label="نام فارسی"
                    type="text"
                    multiline
                    rows={4}
                    value={formik.values.name_fa}
                    onChange={formik.handleChange("name_fa")}
                    onBlur={formik.handleBlur("name_fa")}
                  />
                </Grid>
                <Grid item xs={2} sm={8} md={6}>
                  <TextField
                    sx={{ width: "100%", }}
                    id="outlined-name-input"
                    label="نام انگلیسی"
                    type="text"
                    multiline
                    rows={4}
                    value={formik.values.name_en}
                    onChange={formik.handleChange("name_en")}
                    onBlur={formik.handleBlur("name_en")}
                  />
                </Grid>
                <Grid item xs={2} sm={8} md={6}>
                  <TextField
                    sx={{ width: "100%", }}
                    id="outlined-name-input"
                    label="تایپ"
                    type="text"
                    multiline
                    rows={4}
                    value={formik.values.department_type}
                    onChange={formik.handleChange("department_type")}
                    onBlur={formik.handleBlur("department_type")}
                  />
                </Grid>
                <Grid item xs={2} sm={8} md={6}>
                  <TextField
                    sx={{ width: "100%" }}
                    id="outlined-name-input"
                    label="توضیحات"
                    type="text"
                    multiline
                    rows={8}
                    value={formik.values.description}
                    onChange={formik.handleChange("description")}
                    onBlur={formik.handleBlur("description")}
                  />
                </Grid>
                <Grid item xs={2} sm={8} md={6}>
                  <Button type='submit'
                    variant='contained'
                    color='primary'
                  >
                    افزودن
                  </Button>
                </Grid>
              </Grid>
            </form>
          </Grid>
        </Grid>
      </ArgonBox>
      <Footer />
    </DashboardLayout>
  )
}

export default AddDepartments;

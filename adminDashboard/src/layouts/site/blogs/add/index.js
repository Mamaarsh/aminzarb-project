import * as React from 'react';
import { useContext, useEffect, useState, useRef, useMemo } from 'react';
import { styled } from '@mui/material/styles';
import {
  Grid, TextField, FormControl, InputLabel, Select, MenuItem,
  Switch, FormControlLabel, Button
} from '@mui/material';

import { UserContext } from "context/userContext";
import { useFormik } from 'formik';
import JoditEditor from 'jodit-react';

import ArgonBox from "components/ArgonBox";
import ArgonButton from "components/ArgonButton";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import DetailedStatisticsCard from "examples/Cards/StatisticsCards/DetailedStatisticsCard";

function AddBlog() {
  const [value, setValue] = useState("");
  const [lang, setLang] = useState("fa");

  const { getAllDepartments, data, addBlog } = useContext(UserContext);

  useEffect(() => {
    getAllDepartments();
  }, []);

  const formik = useFormik({
    initialValues: {
      title: "",
      image: "",
      image_url: "",
      department: 0,
      slug: "",
      is_active: false,
      is_featured: false,
      vip: false,
    },
    onSubmit: (values) => {
      const data = {
        id: 0,
        author: 0,
        title: values.title,
        language: lang,
        image: values.image,
        image_url: values.image_url,
        department: values.department,
        content: value,
        slug: values.slug,
        read_count: 0,
        is_active: values.is_active,
        is_featured: values.is_featured,
        vip: values.vip,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      addBlog(data)
      console.log(data);
    }
  });

  const editor = useRef(null);
  const config = useMemo(() => ({
    readonly: false,
    placeholder: 'متن بلاگ را وارد کنید...'
  }), []);

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <ArgonBox py={3}>
        <Grid container spacing={3} mb={10}>
          {/* کارت‌های آماری */}
          <Grid item xs={12} md={6} lg={3}>
            <DetailedStatisticsCard title="سرویس های فعال" count="45" icon={{ color: "info", component: <i className="ni ni-money-coins" /> }} percentage={{ color: "success", count: "+55%", text: "نسبت به ماه قبل" }} />
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <DetailedStatisticsCard title="بازدید ها از خدمات" count="+3,462" icon={{ color: "success", component: <i className="ni ni-paper-diploma" /> }} percentage={{ color: "error", count: "-2%", text: "نسبت به ماه قبل" }} />
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <DetailedStatisticsCard title="سفارشات ثبت شده" count="3" icon={{ color: "warning", component: <i className="ni ni-cart" /> }} percentage={{ color: "success", count: "+5%", text: "نسبت به ماه قبل" }} />
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <DetailedStatisticsCard title="سرویس های غیرفعال" count="5" icon={{ color: "error", component: <i className="ni ni-world" /> }} percentage={{ color: "success", count: "+3%", text: "نسبت به هفته قبل" }} />
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12} md={2}>
            <ArgonButton fullWidth variant="contained" color="success">
              افزودن خدمات
            </ArgonButton>
          </Grid>

          <Grid item xs={12}>
            <form onSubmit={formik.handleSubmit}>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <TextField fullWidth label="عنوان بلاگ" name="title" value={formik.values.title} onChange={formik.handleChange} />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField fullWidth label="Slug" name="slug" value={formik.values.slug} onChange={formik.handleChange} />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField fullWidth label="Image URL" name="image_url" value={formik.values.image_url} onChange={formik.handleChange} />
                </Grid>
                <Grid item xs={12} md={2}>
                  <FormControlLabel control={<Switch checked={formik.values.is_active} onChange={() => formik.setFieldValue("is_active", !formik.values.is_active)} />} label="فعال باشد؟" />
                </Grid>

                <Grid item xs={12} md={2}>
                  <FormControlLabel control={<Switch checked={formik.values.is_featured} onChange={() => formik.setFieldValue("is_featured", !formik.values.is_featured)} />} label="ویژه باشد؟" />
                </Grid>

                <Grid item xs={12} md={2}>
                  <FormControlLabel control={<Switch checked={formik.values.vip} onChange={() => formik.setFieldValue("vip", !formik.values.vip)} />} label="VIP باشد؟" />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel id="lang-label">زبان</InputLabel>
                    <Select labelId="lang-label" value={lang} onChange={(e) => setLang(e.target.value)}>
                      <MenuItem value="fa">فارسی</MenuItem>
                      <MenuItem value="en">انگلیسی</MenuItem>
                      <MenuItem value="ar">عربی</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel id="department-label">دپارتمان</InputLabel>
                    <Select labelId="department-label" name="department" value={formik.values.department} onChange={formik.handleChange}>
                      {data?.map((dep) => (
                        <MenuItem key={dep.id} value={dep.id}>{dep.name_fa}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12}>
                  <JoditEditor ref={editor} value={value} config={config} tabIndex={1} onBlur={(newContent) => setValue(newContent)} />
                </Grid>



                <Grid item xs={12}>
                  <Button type="submit" variant="contained" color="primary">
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

export default AddBlog;
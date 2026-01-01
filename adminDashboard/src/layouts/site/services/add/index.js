import React, { useState, useRef, useMemo, useContext, useEffect } from "react";
import {
  Grid,
  TextField,
  Button,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Typography,
  FormControlLabel,
  Checkbox,
  Box,
  Card,
  CardMedia,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useFormik } from "formik";
import JoditEditor from "jodit-react";
import DetailedStatisticsCard from "examples/Cards/StatisticsCards/DetailedStatisticsCard";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import ArgonBox from "components/ArgonBox";
import ArgonButton from "components/ArgonButton";
import { UserContext } from "context/userContext";
import PropTypes from "prop-types";

// کامپوننت ImagePreview با PropTypes
const ImagePreview = ({ imageUrl, alt, height }) => {
  if (!imageUrl) return null;

  return (
    <Box sx={{ mt: 1 }}>
      <Typography variant="caption" color="textSecondary" display="block" gutterBottom>
        پیش‌نمایش:
      </Typography>
      <Card sx={{ maxWidth: 200, border: '1px solid #e0e0e0' }}>
        <CardMedia
          component="img"
          height={height}
          image={imageUrl}
          alt={alt}
          sx={{ objectFit: 'contain' }}
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
      </Card>
    </Box>
  );
};

// تعریف PropTypes برای کامپوننت ImagePreview
ImagePreview.propTypes = {
  imageUrl: PropTypes.string,
  alt: PropTypes.string,
  height: PropTypes.number,
};

// مقادیر پیش‌فرض برای props
ImagePreview.defaultProps = {
  imageUrl: "",
  alt: "پیش‌نمایش تصویر",
  height: 120,
};

function AddServiceForm() {
  const { addData, getAllDepartments, data } = useContext(UserContext);
  const editorRef = useRef(null);

  useEffect(() => {
    getAllDepartments();
  }, []);

  const config = useMemo(() => ({
    readonly: false,
    placeholder: "توضیح کامل را وارد کنید...",
  }), []);

  const formik = useFormik({
    initialValues: {
      name: "",
      short_description: "",
      full_description: "",
      image_main: "",
      image_head: "",
      image_dec: "",
      image1: "",
      image2: "",
      image3: "",
      image4: "",
      department: "",
      language: "fa",
      is_featured: false,
      is_active: true,
      features: [{ title: "" }],
      work_steps: [{ title: "", caption: "", logo: "" }],
      mini_caption: { title: "", caption: "", image: "" },
      description_detail: { title: "", dec: "" },
    },
    onSubmit: (values) => {
      addData({
        url: "/services/",
        key: 0,
        backUrl: "/siteSetting/services",
        data: values
      });
      console.log("ارسال شد:", values);
    },
  });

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
            <Link to="/siteSetting/services" >
              <ArgonButton sx={{
                width: "100%",
              }} variant="contained" color="success" >
                لیست سرویس ها
              </ArgonButton>
            </Link>
          </Grid>

          <Grid item xs={12}>
            <Typography variant="h4" gutterBottom>
              افزودن سرویس جدید
            </Typography>
          </Grid>

          <Grid item xs={12} md={12}>
            <form onSubmit={formik.handleSubmit}>
              <Grid container spacing={3}>
                {/* اطلاعات پایه */}
                <Grid item xs={12} md={6}>
                  <TextField fullWidth label="نام خدمت" {...formik.getFieldProps("name")} />
                </Grid>

                {/* وضعیت‌ها */}
                <Grid item xs={12} md={3}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formik.values.is_featured}
                        onChange={(e) => formik.setFieldValue("is_featured", e.target.checked)}
                        color="primary"
                      />
                    }
                    label="ویژه"
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formik.values.is_active}
                        onChange={(e) => formik.setFieldValue("is_active", e.target.checked)}
                        color="primary"
                      />
                    }
                    label="فعال"
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField fullWidth label="توضیح کوتاه" multiline rows={2} {...formik.getFieldProps("short_description")} />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth label="توضیح کامل" multiline rows={4} {...formik.getFieldProps("full_description")} />
                </Grid>

                {/* زبان و دپارتمان */}
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>زبان</InputLabel>
                    <Select {...formik.getFieldProps("language")}>
                      <MenuItem value="fa">فارسی</MenuItem>
                      <MenuItem value="en">English</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>دپارتمان</InputLabel>
                    <Select {...formik.getFieldProps("department")}>
                      {data.map((d, index) => (
                        <MenuItem key={index} value={d.id}>{d.name_fa}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                {/* تصاویر */}
                <Grid item xs={12}>
                  <Typography variant="h6" gutterBottom>تصاویر</Typography>
                </Grid>

                {[
                  { field: "image_main", label: "تصویر اصلی" },
                  { field: "image_head", label: "تصویر هدر" },
                  { field: "image_dec", label: "تصویر دکوراتیو" },
                  { field: "image1", label: "تصویر 1" },
                  { field: "image2", label: "تصویر 2" },
                  { field: "image3", label: "تصویر 3" },
                  { field: "image4", label: "تصویر 4" }
                ].map(({ field, label }) => (
                  <Grid item xs={12} md={6} key={field}>
                    <TextField
                      fullWidth
                      label={label}
                      {...formik.getFieldProps(field)}
                    />
                    <ImagePreview
                      imageUrl={formik.values[field]}
                      alt={label}
                    />
                  </Grid>
                ))}

                {/* ویژگی‌ها */}
                <Grid item xs={12}>
                  <Typography variant="h6">ویژگی‌ها</Typography>

                  {formik.values.features.map((feature, index) => (
                    <Grid container spacing={2} key={index} alignItems="center" sx={{ mb: 2 }}>
                      <Grid item xs={10}>
                        <TextField
                          fullWidth
                          label={`ویژگی ${index + 1}`}
                          value={feature.title}
                          onChange={(e) => {
                            const updated = [...formik.values.features];
                            updated[index].title = e.target.value;
                            formik.setFieldValue("features", updated);
                          }}
                        />
                      </Grid>
                      <Grid item xs={2}>
                        <Button
                          variant="outlined"
                          color="error"
                          onClick={() => {
                            const updated = formik.values.features.filter((_, i) => i !== index);
                            formik.setFieldValue("features", updated);
                          }}
                          disabled={formik.values.features.length === 1}
                        >
                          حذف
                        </Button>
                      </Grid>
                    </Grid>
                  ))}

                  <Button
                    variant="contained"
                    color="secondary"
                    onClick={() =>
                      formik.setFieldValue("features", [
                        ...formik.values.features,
                        { title: "" }
                      ])
                    }
                    sx={{ mt: 2 }}
                  >
                    افزودن ویژگی
                  </Button>
                </Grid>

                {/* مراحل انجام کار */}
                <Grid item xs={12}>
                  <Typography variant="h6">مراحل انجام کار</Typography>
                  {formik.values.work_steps.map((step, index) => (
                    <Grid container spacing={2} key={index} alignItems="center" sx={{ mb: 3, p: 2, border: '1px solid #eee', borderRadius: 1 }}>
                      <Grid item xs={12} md={3}>
                        <TextField
                          fullWidth
                          label="عنوان مرحله"
                          value={step.title}
                          onChange={(e) => {
                            const updated = [...formik.values.work_steps];
                            updated[index].title = e.target.value;
                            formik.setFieldValue("work_steps", updated);
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <TextField
                          fullWidth
                          label="توضیح مرحله"
                          multiline
                          rows={2}
                          value={step.caption}
                          onChange={(e) => {
                            const updated = [...formik.values.work_steps];
                            updated[index].caption = e.target.value;
                            formik.setFieldValue("work_steps", updated);
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <TextField
                          fullWidth
                          label="آدرس لوگو"
                          value={step.logo}
                          onChange={(e) => {
                            const updated = [...formik.values.work_steps];
                            updated[index].logo = e.target.value;
                            formik.setFieldValue("work_steps", updated);
                          }}
                        />
                        <ImagePreview
                          imageUrl={step.logo}
                          alt={`لوگوی مرحله ${index + 1}`}
                          height={80}
                        />
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <Button
                          variant="outlined"
                          color="error"
                          onClick={() => {
                            const updated = formik.values.work_steps.filter((_, i) => i !== index);
                            formik.setFieldValue("work_steps", updated);
                          }}
                          disabled={formik.values.work_steps.length === 1}
                        >
                          حذف
                        </Button>
                      </Grid>
                    </Grid>
                  ))}
                  <Button
                    variant="contained"
                    color="secondary"
                    onClick={() =>
                      formik.setFieldValue("work_steps", [
                        ...formik.values.work_steps,
                        { title: "", caption: "", logo: "" },
                      ])
                    }
                    sx={{ mt: 2 }}
                  >
                    افزودن مرحله
                  </Button>
                </Grid>

                {/* کپشن کوچک */}
                <Grid item xs={12}>
                  <Typography variant="h6">کپشن کوچک</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={4}>
                      <TextField
                        fullWidth
                        label="عنوان"
                        {...formik.getFieldProps("mini_caption.title")}
                      />
                    </Grid>
                    <Grid item xs={12} md={8}>
                      <TextField
                        fullWidth
                        label="توضیح"
                        multiline
                        rows={2}
                        {...formik.getFieldProps("mini_caption.caption")}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="آدرس تصویر"
                        {...formik.getFieldProps("mini_caption.image")}
                      />
                      <ImagePreview
                        imageUrl={formik.values.mini_caption.image}
                        alt="تصویر کپشن کوچک"
                      />
                    </Grid>
                  </Grid>
                </Grid>

                {/* توضیح کامل‌تر */}
                <Grid item xs={12}>
                  <Typography variant="h6">توضیح کامل‌تر</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="عنوان توضیح"
                        {...formik.getFieldProps("description_detail.title")}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant="h6">توضیح کامل‌تر</Typography>
                      <TextField fullWidth label="عنوان توضیح" {...formik.getFieldProps("description_detail.title")} />
                      <JoditEditor
                        ref={editorRef}
                        value={formik.values.description_detail.dec}
                        config={config}
                        onBlur={(newContent) => formik.setFieldValue("description_detail.dec", newContent)}
                      />
                    </Grid>
                  </Grid>
                </Grid>

                {/* دکمه ارسال */}
                <Grid item xs={12} sx={{ mt: 4 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    size="large"
                    sx={{ minWidth: 120 }}
                  >
                    ثبت سرویس
                  </Button>
                </Grid>
              </Grid>
            </form>
          </Grid>
        </Grid>
      </ArgonBox>
    </DashboardLayout>
  );
}

export default AddServiceForm;
/* eslint-disable react/prop-types */
// Argon Dashboard 2 MUI components
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import ArgonAvatar from "components/ArgonAvatar";
import ArgonBadge from "components/ArgonBadge";

// فرض می‌کنیم این کامپوننت‌ها را قبلاً import کرده‌اید
// Images
import team2 from "assets/images/team-2.jpg";
import team3 from "assets/images/team-3.jpg";
import team4 from "assets/images/team-4.jpg";
import moment from "jalali-moment";
import { Link, Navigate } from "react-router-dom";
import ArgonButton from "components/ArgonButton";

function Author({ image, name, language }) {
  return (
    <ArgonBox display="flex" alignItems="center" px={1} py={0.5}>
      <ArgonBox mr={2}>
        <ArgonAvatar src={image} alt={name} size="sm" variant="rounded" />
      </ArgonBox>
      <ArgonBox display="flex" flexDirection="column">
        <ArgonTypography variant="button" fontWeight="medium">
          {name}
        </ArgonTypography>
        <ArgonTypography variant="caption" color="secondary">
          {language}
        </ArgonTypography>
      </ArgonBox>
    </ArgonBox>
  );
}

function Function({ job, org }) {
  return (
    <ArgonBox display="flex" flexDirection="column">
      <ArgonTypography variant="caption" fontWeight="medium" color="text">
        {job}
      </ArgonTypography>
      <ArgonTypography variant="caption" color="secondary">
        {org}
      </ArgonTypography>
    </ArgonBox>
  );
}

const authorsTableData = {
  columns: [
    { name: "index", align: "center", value: "ردیف" },
    { name: "author", align: "left", value: "نام" },
    { name: "phoneNumber", align: "left", value: "شماره تماس" },
    { name: "isAdmin", align: "center", value: "وضعیت کاربر" },
    { name: "status", align: "center", value: "وضعیت اکانت" },
    { name: "createdAt", align: "center", value: "تاریخ ساخت" },
    { name: "updatedAt", align: "center", value: "آخرین بازدید" },
    { name: "action", align: "center", value: "ویرایش" },
    { name: "delete", align: "center", value: "حذف" },

  ],

};


// تابع تبدیل داده‌های JSON به فرمت مورد نظر
export const tableData = (data) => {
  console.log({ data });

  return data.sort((a, b) => new Date(b.date) - new Date(a.date)).map((item, index) => {
    // تعیین وضعیت بر اساس is_active
    const status = item.email_verified ? "فعال" : "غیرفعال";
    const statusColor = item.email_verified ? "success" : "secondary";
    var featured;
    var featuredColor;
    {/*
  "super_admin": "#9900cc",          
  "admin": "#0066cc",                
  "department_manager": "#009999",  
  "project_manager": "#669900",      
  "employee": "#cc9900",             
  "client": "#777",     
  */}
    switch (item.user_type) {
      case "admin":
        featured = "ادمین"
        featuredColor = "success"
        break;

      case "super_admin":
        featured = "مدیر کل"
        featuredColor = "primery"
        break;

      case "department_manager":
        featured = "مدیر بخش"
        featuredColor = "warning"
        break;

      case "employee":
        featured = "کارمند"
        featuredColor = "error"
        break;

      case "project_manager":
        featured = "مدیر پروژه"
        featuredColor = "secondary"
      case "client":
        featured = "کاربر عادی"
        featuredColor = "secondary"
        break;
      default:
        break;
    }



    return {
      index: (
        <ArgonTypography variant="caption" color="secondary" fontWeight="medium">
          {index + 1}
        </ArgonTypography>
      ),
      author: (
        <Link to={`/users-manage/users/${item.unique_id}`}>
          <ArgonButton sx={{
            p: 0,
            m: 0,
            border: "none",
            boxShadow: "none",
            textAlign: "left",
            width: "100%"
          }} >

            <Author
              image={item.image_url}
              name={item.full_name}
              language={item.email}
            />
          </ArgonButton>
        </Link>
      ),
      phoneNumber: (
        <ArgonTypography variant="caption" color="secondary" fontWeight="medium">
          {item.phone_number ? item.phone_number : ""}
        </ArgonTypography>
      ),
      isAdmin: (
        <ArgonButton sx={{
          p: 0,
          m: 0,
          border: "none",
          boxShadow: "none"
        }} >

          <ArgonBadge
            variant="gradient"
            badgeContent={featured}
            color={featuredColor}
            size="xs"
            container
          />
        </ArgonButton>
      ),
      status: (
        <ArgonButton sx={{
          p: 0,
          m: 0,
          border: "none",
          boxShadow: "none"
        }} >

          <ArgonBadge
            variant="gradient"
            badgeContent={status}
            color={statusColor}
            size="xs"
            container
          />
        </ArgonButton>
      ),
      createdAt: (
        <ArgonTypography variant="caption" color="secondary" fontWeight="medium">
          {item.created_at ? moment(item.created_at).locale('fa').format("HH:mm:ss YYYY/MM/DD ") : ""}
        </ArgonTypography>
      ),
      updatedAt: (
        <ArgonTypography variant="caption" color="secondary" fontWeight="medium">
          {item.last_visit == null ? "غیر فعال" : moment(item.last_visit).locale('fa').format("HH:mm:ss YYYY/MM/DD ")}
        </ArgonTypography>
      ),
      action: (

        <ArgonTypography
          component="a"
          href="#"
          variant="caption"
          color="warning"
          fontWeight="medium"
          onClick={(e) => {
            e.preventDefault();
            // اضافه کردن عملیات edit اینجا
            console.log("Edit item:", item.id);
          }}
        >
          Edit
        </ArgonTypography>
      ),
      delete: (

        <ArgonTypography
          component="a"
          href="#"
          variant="caption"
          color="error"
          fontWeight="medium"
          onClick={(e) => {
            e.preventDefault();
            // اضافه کردن عملیات edit اینجا
            console.log("Edit item:", item.id);
          }}
        >
          delete
        </ArgonTypography>
      ),
    };
  });
};

// نحوه استفاده:
const yourJsonData = [
  {
    "id": 0,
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
    "updated_at": "2019-08-24T14:15:22Z"
  },
  {
    "id": 0,
    "unique_id": "677cf8c4-9b37-4a4b-b000-2ee947357c3a",
    "name": "John Michael",
    "image": "http://example.com",
    "image_url": "team2",
    "short_description": "string",
    "full_description": "string",
    "language": "fa",
    "is_featured": true,
    "is_active": true,
    "created_at": "2019-08-24T14:15:22Z",
    "updated_at": "2019-08-24T14:15:22Z"
  },
  {
    "id": 0,
    "unique_id": "677cf8c4-9b37-4a4b-b000-2ee947357c3a",
    "name": "John Michael",
    "image": "http://example.com",
    "image_url": "team2",
    "short_description": "string",
    "full_description": "string",
    "language": "fa",
    "is_featured": true,
    "is_active": true,
    "created_at": "2019-08-24T14:15:22Z",
    "updated_at": "2019-08-24T14:15:22Z"
  },
  {
    "id": 0,
    "unique_id": "677cf8c4-9b37-4a4b-b000-2ee947357c3a",
    "name": "John Michael",
    "image": "http://example.com",
    "image_url": "team2",
    "short_description": "string",
    "full_description": "string",
    "language": "fa",
    "is_featured": true,
    "is_active": true,
    "created_at": "2019-08-24T14:15:22Z",
    "updated_at": "2019-08-24T14:15:22Z"
  },
  {
    "id": 0,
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
    "updated_at": "2019-08-24T14:15:22Z"
  },

  {
    "id": 0,
    "unique_id": "677cf8c4-9b37-4a4b-b000-2ee947357c3a",
    "name": "John Michael",
    "image": "http://example.com",
    "image_url": "team2",
    "short_description": "string",
    "full_description": "string",
    "language": "fa",
    "is_featured": false,
    "is_active": true,
    "created_at": "2019-08-24T14:15:22Z",
    "updated_at": "2019-08-24T14:15:22Z"
  },

  // ... سایر داده‌های JSON
];

// تبدیل داده‌ها


// حالا می‌توانید از tableData در کامپوننت‌های مختلف استفاده کنید
console.log({ tableData });



export default authorsTableData;



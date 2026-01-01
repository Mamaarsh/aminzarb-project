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
import { Navigate } from "react-router-dom";
import ArgonButton from "components/ArgonButton";
/* 
accept
: 
false
address
: 
"سیسیبسبی"
business_areas
: 
"بسبیسبسبسب"
created_at
: 
"2025-09-27T15:21:00.024907+03:30"
email
: 
"arshtaai@gmail.com"
founded_year
: 
1344
founders
: 
"یسبیسبسب"
id
: 
1
industry_category
: 
"llll"
is_active
: 
true
is_email_verified
: 
false
is_featured
: 
false
linkedin
: 
"http://google.com"
logo
: 
"http://127.0.0.1:8000/media/companies/logos/photo_2025-08-16_15-54-25.jpg"
logo_url
: 
"http://127.0.0.1:8000/media/companies/logos/photo_2025-08-16_15-54-25.jpg"
name
: 
"Forooghteb"
ownership_structure
: 
"ddddddd"
phone_number
: 
"3232323"
unique_id
: 
"3ee78883-cb57-4e1c-81da-5fa60235b439"
updated_at
: 
"2025-09-27T15:21:00.024942+03:30"
website
: 
"http://forooghteb.ir"
*/
function Author({ image, name, language }) {
  return (
    <ArgonBox display="flex" alignItems="center" px={1} py={0.5}>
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
    { name: "phoneNumber", align: "center", value: "شماره تماس" },
    { name: "status", align: "center", value: "وضعیت پاسخگویی" },
    { name: "createdAt", align: "center", value: "تاریخ ساخت" },
    { name: "action", align: "center", value: "مشاهده درخواست" },
    { name: "delete", align: "center", value: "حذف" },

  ],

};


// تابع تبدیل داده‌های JSON به فرمت مورد نظر
export const tableData = (data) => {
  console.log({ data });

  return data.sort((a, b) => new Date(b.date) - new Date(a.date)).map((item, index) => {
    // تعیین وضعیت بر اساس is_active
    var status
    var statusColor

    switch (item.is_active) {
      case 0:
        status = "مشاهده نشده"
        statusColor = "dark"
        break;
      case 1:
        status = "تعلیق"
        statusColor = "warning"
        break;
      case 2:
        status = "درحال برسی"
        statusColor = "info"
        break;
      case 3:
        status = "تایید شده"
        statusColor = "success"
        break;
      case 4:
        status = "رد شده"
        statusColor = "error"
        break;
      default:
        status = "غیر قابل قبول"
        statusColor = "secondary"
        break;
    }


    return {
      index: (
        <ArgonTypography variant="caption" color="secondary" fontWeight="medium">
          {index + 1}
        </ArgonTypography>
      ),
      author: (
        <Author
          image={item.image_url}
          name={item.full_name}
          language={item.email}
        />
      ),
      phoneNumber: (
        <ArgonTypography variant="caption" color="secondary" fontWeight="medium">
          {item.phone ? item.phone : ""}
        </ArgonTypography>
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
          color="primary"
          fontWeight="medium"
          onClick={(e) => {
            e.preventDefault();
            // اضافه کردن عملیات edit اینجا
            console.log("Edit item:", item.id);
          }}
        >
          seen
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



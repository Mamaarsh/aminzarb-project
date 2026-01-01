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
import { useContext } from "react";
import { UserContext } from "context/userContext";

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
    { name: "category", align: "left", value: "دسته بندی" },
    { name: "function", align: "center", value: "وضعیت ویترین" },
    { name: "status", align: "center", value: "وضعیت فعالیت" },
    { name: "createdAt", align: "center", value: "تاریخ ساخت" },
    { name: "updatedAt", align: "center", value: "تاریخ آپدیت" },
    { name: "action", align: "center", value: "ویرایش" },
    { name: "delete", align: "center", value: "حذف" },

  ],

};


// تابع تبدیل داده‌های JSON به فرمت مورد نظر
export const tableData = (jsonData) => {
  const {deleteServices} = useContext(UserContext)
  console.log({ jsonData });

  return jsonData.sort((a, b) => new Date(b.date) - new Date(a.date)).map((item, index) => {
    // تعیین وضعیت بر اساس is_active
    const status = item.is_active ? "فعال" : "غیرفعال";
    const statusColor = item.is_active ? "success" : "secondary";
    const featured = item.is_featured ? "ویترین" : "انبار";
    const featuredColor = item.is_featured ? "primery" : "warning";

    // تبدیل تاریخ به فرمت مورد نظر
    const employedDate = new Date(item.created_at).toLocaleDateString('en-GB'); // فرمت DD/MM/YY

    return {
      index: (
        <ArgonTypography variant="caption" color="secondary" fontWeight="medium">
          {index + 1}
        </ArgonTypography>
      ),
      author: (
        <Author
          image={item.image_url}
          name={item.name}
          language={item.language}
        />
      ),
      category: (
        <ArgonTypography variant="caption" color="secondary" fontWeight="medium">
          {item.department_name
}
        </ArgonTypography>
      ),
      function: (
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
          {item.updated_at ? moment(item.updated_at).locale('fa').format("HH:mm:ss YYYY/MM/DD ") : ""}
        </ArgonTypography>
      ),
      action: (
        <Link to={`edit/${item.unique_id}`}>
          <ArgonButton sx={{
            p: 0,
            m: 0,
            border: "none",
            boxShadow: "none"
          }} >

            <ArgonTypography
              component="a"
              variant="caption"
              color="warning"
              fontWeight="medium"
            >
              Edit
            </ArgonTypography>
          </ArgonButton>
        </Link>
      ),
      delete: (
        <ArgonButton sx={{
          p: 0,
          m: 0,
          border: "none",
          boxShadow: "none"
        }} >

          <ArgonTypography
            component="a"
            href="#"
            variant="caption"
            color="error"
            fontWeight="medium"
            onClick={() => {
              deleteServices(item.unique_id)
              // اضافه کردن عملیات edit اینجا
              console.log("Edit item:", item.id);
            }}
          >
            delete
          </ArgonTypography>
        </ArgonButton>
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



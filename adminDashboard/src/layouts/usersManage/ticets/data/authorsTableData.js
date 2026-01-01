/* eslint-disable react/prop-types */
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import ArgonAvatar from "components/ArgonAvatar";
import ArgonBadge from "components/ArgonBadge";
import ArgonButton from "components/ArgonButton";
import moment from "jalali-moment";
import { Link } from "react-router-dom";

// کامپوننت نویسنده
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

// ستون‌های جدول
const authorsTableData = {
  columns: [
    { name: "index", align: "center", value: "ردیف" },
    { name: "author", align: "left", value: "نام کاربر" },
    { name: "phoneNumber", align: "left", value: "عنوان" },
    { name: "isAdmin", align: "center", value: "اولویت بندی" },
    { name: "status", align: "center", value: "وضعیت" },
    { name: "createdAt", align: "center", value: "تاریخ تیکت" },
    { name: "updatedAt", align: "center", value: "آخرین بازدید" },
    { name: "action", align: "center", value: "ویرایش" },
    { name: "delete", align: "center", value: "حذف" },
  ],
};

// تابع تبدیل داده‌ها
export const tableData = (data) => {
  const priorityOrder = { high: 0, medium: 1, low: 2 };

  const sorted = [...data].sort((a, b) => {
    // اولویت با تیکت‌های باز
    if (a.is_closed !== b.is_closed) {
      return a.is_closed ? 1 : -1;
    }

    // سپس اولویت
    const aPriority = priorityOrder[a.priority] ?? 3;
    const bPriority = priorityOrder[b.priority] ?? 3;
    if (aPriority !== bPriority) {
      return aPriority - bPriority;
    }

    // سپس تاریخ
    return new Date(a.created_at) - new Date(b.created_at);
  });

  return sorted.map((item, index) => {
    const status = item.is_closed === false ? "فعال" : "غیرفعال";
    const statusColor = item.is_closed === false ? "success" : "secondary";

    let featured = "نامشخص";
    let featuredColor = "secondary";
    switch (item.priority) {
      case "low":
        featured = "کم";
        featuredColor = "success";
        break;
      case "medium":
        featured = "متوسط";
        featuredColor = "warning";
        break;
      case "high":
        featured = "بالا";
        featuredColor = "error";
        break;
    }

    return {
      index: (
        <ArgonTypography variant="caption" color="secondary" fontWeight="medium">
          {index + 1}
        </ArgonTypography>
      ),
      author: (
        <Link to={`/users-manage/ticets/massage/${item.unique_id}`}>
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
              name={item.user_name || item.name}
              language={item.user_email || item.language}
            />
          </ArgonButton>
        </Link>
      ),
      phoneNumber: (
        <ArgonTypography variant="caption" color="secondary" fontWeight="medium">
          {item.title || ""}
        </ArgonTypography>
      ),
      isAdmin: (
        <ArgonBadge
          variant="gradient"
          badgeContent={featured}
          color={featuredColor}
          size="xs"
          container
        />
      ),
      status: (
        <ArgonBadge
          variant="gradient"
          badgeContent={status}
          color={statusColor}
          size="xs"
          container
        />
      ),
      createdAt: (
        <ArgonTypography variant="caption" color="secondary" fontWeight="medium">
          {item.created_at ? moment(item.created_at).locale("fa").format("HH:mm:ss YYYY/MM/DD") : ""}
        </ArgonTypography>
      ),
      updatedAt: (
        <ArgonTypography variant="caption" color="secondary" fontWeight="medium">
          {item.last_visit ? moment(item.last_visit).locale("fa").format("HH:mm:ss YYYY/MM/DD") : "غیرفعال"}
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
            console.log("Delete item:", item.id);
          }}
        >
          Delete
        </ArgonTypography>
      ),
    };
  });
};

export default authorsTableData;
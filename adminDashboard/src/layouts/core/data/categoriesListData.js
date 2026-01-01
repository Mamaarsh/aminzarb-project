// کامپوننت‌های داشبورد Argon MUI
import ArgonTypography from "components/ArgonTypography";
import moment from "jalali-moment";

// آیکون‌ها بر اساس نوع عملیات
const actionIcons = {
  Login: "ni ni-key-25",
  Create: "ni ni-fat-add",
  Update: "ni ni-settings-gear-65",
  Delete: "ni ni-fat-remove",
};

// رنگ‌ها بر اساس نوع عملیات
const actionColors = {
  Login: "info",
  Create: "success",
  Update: "warning",
  Delete: "error",
};

// تابع تولید توضیحات فارسی
const formatDescription = (item) => (
  <>
    <ArgonTypography variant="caption" color="text" fontWeight="medium">
      مدل: {item.model_name}، شناسه: {item.object_id}
    </ArgonTypography>
    <br />
    <ArgonTypography variant="caption" color="secondary" fontWeight="regular">
      تغییرات: {item.changes}
    </ArgonTypography>
    <br />
    <ArgonTypography variant="caption" color="secondary" fontWeight="regular">
      تاریخ فعالیت:{" "}
      {item.timestamp
        ? moment(item.timestamp).locale("fa").format("HH:mm:ss YYYY/MM/DD")
        : "نامشخص"}
    </ArgonTypography>
  </>
);

// تبدیل دیتا به لیست دسته‌بندی فارسی
const categoriesListData = (activityData) => {
  if (!Array.isArray(activityData)) return [];

  return activityData.map((item) => ({
    color: actionColors[item.action_type] || "dark",
    icon: (
      <i
        className={actionIcons[item.action_type] || "ni ni-bullet-list-67"}
        style={{ fontSize: "12px" }}
      />
    ),
    name: `${translateAction(item.action_type)} توسط ${item.user_display}`,
    description: formatDescription(item),
    route: "/", // مسیر جزئیات قابل تنظیم
  }));
};

// ترجمه نوع عملیات به فارسی
function translateAction(action) {
  switch (action) {
    case "Login":
      return "ورود به سیستم";
    case "Create":
      return "ایجاد";
    case "Update":
      return "ویرایش";
    case "Delete":
      return "حذف";
    default:
      return "عملیات";
  }
}

export default categoriesListData;
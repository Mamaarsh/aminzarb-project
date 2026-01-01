// Argon Dashboard 2 MUI components
import ArgonTypography from "components/ArgonTypography";
import ArgonBadge from "components/ArgonBadge";
import moment from "jalali-moment";
import { Button } from "@mui/material";
import ArgonButton from "components/ArgonButton";

// ستون‌های جدول
const authorsTableData = {
  columns: [
    { name: "index", align: "center", value: "ردیف" },
    { name: "model", align: "left", value: "مدل" },
    { name: "action", align: "center", value: "نوع عملیات" },
    { name: "status", align: "center", value: "وضعیت بررسی" },
    { name: "createdAt", align: "center", value: "تاریخ ثبت" },
    { name: "reviewedAt", align: "center", value: "تاریخ بررسی" },
    { name: "btn", align: "center", value: "نتیجه" },
    { name: "note", align: "left", value: "یادداشت بررسی" },
  ],
};

// تبدیل داده‌ها به ردیف‌های جدول
export const tableData = (data) =>
  data
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .map((item, index) => {
      const statusColor =
        item.status === "pending"
          ? "warning"
          : item.status === "approved"
            ? "success"
            : "error";

      const actionColor =
        item.action_type === "delete"
          ? "error"
          : item.action_type === "update"
            ? "info"
            : "success";

      return {
        index: (
          <ArgonTypography variant="caption" color="secondary" fontWeight="medium">
            {index + 1}
          </ArgonTypography>
        ),
        model: (
          <ArgonTypography variant="caption" color="text" fontWeight="medium">
            {item.model_label}
          </ArgonTypography>
        ),
        action: (
          <ArgonBadge
            variant="gradient"
            badgeContent={translateAction(item.action_type)}
            color={actionColor}
            size="xs"
            container
          />
        ),
        status: (
          <ArgonBadge
            variant="gradient"
            badgeContent={translateStatus(item.status)}
            color={statusColor}
            size="xs"
            container
          />
        ),
        createdAt: (
          <ArgonTypography variant="caption" color="secondary" fontWeight="medium">
            {moment(item.created_at).locale("fa").format("HH:mm:ss YYYY/MM/DD")}
          </ArgonTypography>
        ),
        reviewedAt: (
          <ArgonTypography variant="caption" color="secondary" fontWeight="medium">
            {item.reviewed_at
              ? moment(item.reviewed_at).locale("fa").format("HH:mm:ss YYYY/MM/DD")
              : "بررسی نشده"}
          </ArgonTypography>
        ),
        btn: (<>
          <ArgonButton variant="text" color="success" size="small">
            Approve
          </ArgonButton>

          <ArgonButton variant="text" size="small" color="error"  >
            Reject
          </ArgonButton>

        </>
        ),
        note: (
          <ArgonTypography variant="caption" color="text" fontWeight="regular">
            {item.review_note || "ندارد"}
          </ArgonTypography>
        ),
      };
    });

// ترجمه نوع عملیات
const translateAction = (action) => {
  switch (action) {
    case "delete":
      return "حذف";
    case "update":
      return "ویرایش";
    case "create":
      return "ایجاد";
    default:
      return "نامشخص";
  }
};

// ترجمه وضعیت بررسی
const translateStatus = (status) => {
  switch (status) {
    case "pending":
      return "در انتظار";
    case "approved":
      return "تأیید شده";
    case "rejected":
      return "رد شده";
    default:
      return "نامشخص";
  }
};

export default authorsTableData;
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
import Card from "@mui/material/Card";

// Argon Dashboard 2 MUI components
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import PropTypes from "prop-types";
import Bill from "../Bill";
// Billing page components

function BillingInformation({ data }) {
  return (
    <Card id="delete-account">
      <ArgonBox pt={3} px={2}>
        <ArgonTypography variant="h6" fontWeight="medium">
          اطلاعات پیام
        </ArgonTypography>
      </ArgonBox>
      <ArgonBox pt={1} pb={2} px={2}>
        <ArgonBox component="ul" display="flex" flexDirection="column" p={0} m={0}>
          {data.messages && data.messages.map((d, index) => (
            <Bill
              key={index}
              name={d.sender_name}
              message={d.message}
              created_at={data.created_at}
              userType={"مالک"}
              />
            ))}
          <Bill
            name={data ? data.user_name : ""}
            message={data ? data.message : ""}
            created_at={data ? data.created_at : ""}
            userType={"اپراتور"}
          />

        </ArgonBox>
      </ArgonBox>
    </Card>
  );
}
BillingInformation.propTypes = {
  data: PropTypes.shape({
    user_name: PropTypes.string.isRequired,
    user_email: PropTypes.string.isRequired,
    message: PropTypes.string.isRequired,
    messages: PropTypes.array,
    created_at: PropTypes.string.isRequired,

  }).isRequired,
};


export default BillingInformation;

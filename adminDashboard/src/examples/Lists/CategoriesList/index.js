// react-router-dom components
import { Link } from "react-router-dom";

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";

// @mui material components
import Card from "@mui/material/Card";
import Icon from "@mui/material/Icon";

// Argon Dashboard 2 MUI components
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";
import { Divider } from "@mui/material";

function CategoriesList({ title, categories }) {
  const renderItems = categories.map(({ color, icon, name, description, route, id }, key) => (
    <>
      <ArgonBox
        key={name}
        component="li"
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        borderRadius="lg"
        py={1}
        pr={2}
        mb={categories.length - 1 === key ? 0 : 1}
      >
        <ArgonBox display="flex" alignItems="center">
          <ArgonBox
            display="grid"
            alignItems="center"
            justifyContent="center"
            bgColor={color}
            borderRadius="lg"
            shadow="md"
            color="white"
            width="2rem"
            height="2rem"
            mr={2}
            variant="gradient"
          >
            <Icon
              sx={{
                display: "grid",
                placeItems: "center",
              }}
            >
              {icon}
            </Icon>
          </ArgonBox>
          <Link to={`request/${id}`}>
            <ArgonBox display="flex" flexDirection="column">
              <ArgonTypography variant="button" color={color} fontWeight="medium" gutterBottom>
                {name}
              </ArgonTypography>
              <ArgonTypography variant="caption" color="text">
                {description}
              </ArgonTypography>
            </ArgonBox>
          </Link>
        </ArgonBox>
        <Link to={`request/${id}`}>
          <ArgonBox display="flex">
            <ArgonTypography
              component={Link}
              variant="button"
              color={color}
              to={route}
              sx={{
                lineHeight: 0,
                transition: "all 0.2s cubic-bezier(.34,1.61,.7,1.3)",
                p: 0.5,
                "&:hover, &:focus": {
                  transform: "translateX(5px)",
                },
              }}
            >
              <Icon sx={{ fontWeight: "bold" }}>chevron_right</Icon>
            </ArgonTypography>
          </ArgonBox>
        </Link>
      </ArgonBox>
      <Divider />
    </>
  ));

  return (
    <Card>

      <ArgonBox pt={2} px={2}>
        <ArgonTypography variant="h6" fontWeight="medium" textTransform="capitalize">
          {title}
        </ArgonTypography>
      </ArgonBox>
      <ArgonBox p={2}>
        <ArgonBox
          component="ul"
          display="flex"
          flexDirection="column"
          p={0}
          m={0}
          sx={{
            maxHeight: "25rem", // ارتفاع قابل اسکرول
            overflowY: "auto",
            scrollbarWidth: "thin",
            "&::-webkit-scrollbar": {
              width: "6px",
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "#ccc",
              borderRadius: "4px",
            },
          }}
        >
          {renderItems}
        </ArgonBox>
      </ArgonBox>
    </Card>
  );
}

// Typechecking props for the CategoriesList
CategoriesList.propTypes = {
  title: PropTypes.string.isRequired,
  categories: PropTypes.arrayOf(PropTypes.object).isRequired,
};

export default CategoriesList;

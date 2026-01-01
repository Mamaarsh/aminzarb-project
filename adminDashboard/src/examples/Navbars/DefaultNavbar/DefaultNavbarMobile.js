import { useArgonController } from "context";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import Collapse from "@mui/material/Collapse";
import MuiLink from "@mui/material/Link";
import Icon from "@mui/material/Icon";
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";

function DefaultNavbarMobile({ routes = [], open }) {
  const [controller] = useArgonController();
  const { darkMode } = controller;

  const renderNavbarItems = Array.isArray(routes)
    ? routes.map(({ name, icon, route, href }) => (
        <ArgonBox
          key={name}
          display="flex"
          alignItems="center"
          component={route ? Link : MuiLink}
          to={route || ""}
          href={href || ""}
          target={href ? "_blank" : ""}
          rel="noreferrer"
          sx={({ palette: { white, grey, dark }, borders: { borderRadius }, functions: { rgba } }) => ({
            borderRadius: borderRadius.md,
            cursor: "pointer",
            transition: "all 300ms linear",
            py: 1,
            px: 2,
            "&:hover": {
              backgroundColor: rgba(grey[200], darkMode ? 0.1 : 1),
              color: darkMode ? white.main : dark.main,
            },
          })}
        >
          {icon && (
            <ArgonBox
              display="flex"
              justifyContent="center"
              alignItems="center"
              width="1.5rem"
              height="1.5rem"
              borderRadius="md"
              color="text"
              mr={1}
              fontSize="1rem"
              lineHeight={1}
            >
              {typeof icon === "string" ? <Icon>{icon}</Icon> : icon}
            </ArgonBox>
          )}
          <ArgonTypography
            display="block"
            variant="button"
            fontWeight="regular"
            textTransform="capitalize"
          >
            {name}
          </ArgonTypography>
        </ArgonBox>
      ))
    : null;

  return (
    <Collapse in={Boolean(open)} timeout="auto" unmountOnExit>
      <ArgonBox width="calc(100% + 1.625rem)" my={2} ml={-2}>
        {renderNavbarItems}
      </ArgonBox>
    </Collapse>
  );
}

DefaultNavbarMobile.propTypes = {
  routes: PropTypes.arrayOf(PropTypes.object),
  open: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]).isRequired,
};

DefaultNavbarMobile.defaultProps = {
  routes: [],
};

export default DefaultNavbarMobile;
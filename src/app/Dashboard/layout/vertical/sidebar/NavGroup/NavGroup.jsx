import PropTypes from "prop-types";
import ListSubheader from "@mui/material/ListSubheader";
import { styled } from "@mui/material/styles";
import { IconDots } from "@tabler/icons-react";
import React from "react";

const COLORS = {
  primary: "#122034",
  secondary: "#07ff72",
  dark: "#262627",
  light: "#ffffff",
};

const NavGroup = ({ item, hideMenu }) => {
  const ListSubheaderStyle = styled((props) => (
    <ListSubheader disableSticky {...props} />
  ))(({ theme }) => ({
    fontWeight: "600",
    fontSize: "0.75rem",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    marginTop: theme.spacing(3),
    marginBottom: theme.spacing(1),
    padding: "8px 12px",
    marginLeft: hideMenu ? "0px" : "0px",
    color: COLORS.light,
    opacity: 0.7,
    backgroundColor: "transparent",
    lineHeight: "1.2",
    position: "relative",
    transition: "all 0.3s ease",

    "&::after": {
      content: '""',
      position: "absolute",
      bottom: "0px",
      left: hideMenu ? "50%" : "12px",
      transform: hideMenu ? "translateX(-50%)" : "none",
      width: hideMenu ? "8px" : "32px",
      height: "2px",
      background: `linear-gradient(90deg, 
        ${COLORS.secondary} 0%, 
        rgba(7,255,114,0.5) 100%)`,
      borderRadius: "1px",
      transition: "all 0.3s ease",
    },

    "&:hover": {
      opacity: 0.9,
      "&::after": {
        width: hideMenu ? "12px" : "48px",
        background: `linear-gradient(90deg, 
          ${COLORS.secondary} 0%, 
          ${COLORS.light} 100%)`,
      },
    },

    "& .MuiSvgIcon-root": {
      color: COLORS.secondary,
      fontSize: "14px",
    },

    ...(hideMenu && {
      textAlign: "center",
      padding: "8px 4px",
      minHeight: "32px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }),
  }));

  const GroupContainer = styled("div")(({ theme }) => ({
    position: "relative",
    "&:not(:first-of-type)::before": {
      content: '""',
      display: "block",
      height: "1px",
      background: `linear-gradient(90deg, 
        transparent 0%, 
        rgba(7,255,114,0.26) 50%, 
        transparent 100%)`,
      margin: theme.spacing(2, 1, 0, 1),
    },
  }));

  return (
    <GroupContainer>
      <ListSubheaderStyle>
        {hideMenu ? <IconDots size="14" /> : item?.subheader}
      </ListSubheaderStyle>
    </GroupContainer>
  );
};

NavGroup.propTypes = {
  item: PropTypes.object,
  hideMenu: PropTypes.any,
};

export default NavGroup;

import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { useSelector } from "react-redux";
import { usePathname } from "next/navigation";

// mui imports
import Collapse from "@mui/material/Collapse";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import useMediaQuery from "@mui/material/useMediaQuery";
import { styled, useTheme } from "@mui/material/styles";

// custom imports
import NavItem from "../NavItem";

// plugins
import { IconChevronDown, IconChevronUp } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";
import { isNull } from "lodash";

const COLORS = {
  primary: "#122034",
  secondary: "#07ff72",
  dark: "#262627",
  light: "#ffffff",
};

// FC Component For Dropdown Menu - Veltrix Funding DARK THEME
export default function NavCollapse({
  menu,
  level,
  pathWithoutLastPart,
  pathDirect,
  hideMenu,
  onClick,
}) {
  const lgDown = useMediaQuery((theme) => theme.breakpoints.down("lg"));
  const customizer = useSelector((state) => state.customizer);
  const Icon = menu?.icon;
  const theme = useTheme();
  const pathname = usePathname();
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  const menuIcon =
    level > 1 ? (
      <Icon stroke={1.5} size="1rem" />
    ) : (
      <Icon stroke={1.5} size="1.3rem" />
    );

  const handleClick = () => {
    setOpen(!open);
  };

  // menu collapse for sub-levels
  useEffect(() => {
    setOpen(false);
    menu?.children?.forEach((item) => {
      if (item?.href === pathname) {
        setOpen(true);
      }
    });
  }, [pathname, menu.children]);

  const ListItemStyled = styled(ListItemButton)(() => ({
    marginBottom: "4px",
    padding: "10px 12px",
    borderRadius: "12px",
    minHeight: "44px",
    display: "flex",
    alignItems: "center",
    paddingLeft: hideMenu ? "12px" : level > 2 ? `${level * 15}px` : "12px",
    backgroundColor: "transparent",
    whiteSpace: "nowrap",
    color: open && level < 2 ? COLORS.secondary : COLORS.light,
    opacity: open && level < 2 ? 1 : 0.85,
    position: "relative",
    overflow: "hidden",
    transition: "all 0.25s ease",

    // Fondo sutil
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background:
        open && level < 2
          ? `linear-gradient(135deg, 
            rgba(7, 255, 114, 0.22) 0%, 
            rgba(7, 255, 114, 0.10) 100%)`
          : `linear-gradient(135deg, 
            rgba(7, 255, 114, 0.10) 0%, 
            rgba(7, 255, 114, 0.04) 100%)`,
      opacity: open && level < 2 ? 1 : 0,
      transition: "opacity 0.25s ease",
      zIndex: 0,
    },

    "&::after":
      open && level < 2
        ? {
            content: '""',
            position: "absolute",
            top: "50%",
            right: 0,
            transform: "translateY(-50%)",
            width: "3px",
            height: "60%",
            background: `linear-gradient(180deg, 
              ${COLORS.secondary} 0%, 
              ${COLORS.light} 100%)`,
            borderRadius: "2px 0 0 2px",
          }
        : {},

    "&:hover": {
      backgroundColor: "transparent",
      transform: "translateX(4px)",
      opacity: 1,
      "&::before": {
        opacity: 1,
      },
      color: COLORS.secondary,
      "& .MuiListItemIcon-root": {
        color: COLORS.secondary,
        transform: "scale(1.08)",
      },
      "& .MuiListItemText-primary": {
        color: COLORS.secondary,
        fontWeight: 600,
      },
      "& .chevron-icon": {
        color: COLORS.secondary,
        transform: "scale(1.05)",
      },
    },

    // Estilos para niveles profundos
    ...(level > 1 && {
      marginLeft: "12px",
      paddingLeft: "8px",
      borderLeft: "2px solid rgba(7, 255, 114, 0.35)",
      borderRadius: "0 12px 12px 0",
      "&:hover": {
        borderLeftColor: COLORS.secondary,
      },
      "&::after": {
        display: "none",
      },
    }),
  }));

  const StyledListItemIcon = styled(ListItemIcon)(() => ({
    minWidth: "36px",
    padding: "3px 0",
    color: "inherit",
    position: "relative",
    zIndex: 1,
    transition: "all 0.25s ease",
  }));

  const StyledListItemText = styled(ListItemText)(() => ({
    color: "inherit",
    position: "relative",
    zIndex: 1,
    "& .MuiListItemText-primary": {
      fontWeight: 500,
      fontSize: "0.875rem",
      transition: "all 0.25s ease",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
    },
  }));

  const ChevronIcon = styled("div")(() => ({
    position: "relative",
    zIndex: 1,
    color: "inherit",
    transition: "all 0.25s ease",
    display: "flex",
    alignItems: "center",
  }));

  const StyledCollapse = styled(Collapse)(() => ({
    "& .MuiCollapse-wrapper": {
      "& .MuiCollapse-wrapperInner": {
        paddingLeft: level > 1 ? "8px" : "0px",
      },
    },
  }));

  // If Menu has Children
  const submenus = menu.children?.map((item) => {
    if (item.children) {
      return (
        <NavCollapse
          key={item?.id}
          menu={item}
          level={level + 1}
          pathWithoutLastPart={pathWithoutLastPart}
          pathDirect={pathDirect}
          hideMenu={hideMenu}
          onClick={onClick}
        />
      );
    } else {
      return (
        <NavItem
          key={item.id}
          item={item}
          level={level + 1}
          pathDirect={pathDirect}
          hideMenu={hideMenu}
          onClick={lgDown ? onClick : isNull}
        />
      );
    }
  });

  return (
    <>
      <ListItemStyled
        onClick={handleClick}
        selected={pathWithoutLastPart === menu.href}
        key={menu?.id}
      >
        <StyledListItemIcon>{menuIcon}</StyledListItemIcon>
        <StyledListItemText>
          {hideMenu ? "" : <>{t(`${menu.title}`)}</>}
        </StyledListItemText>
        {!hideMenu && (
          <ChevronIcon className="chevron-icon">
            {!open ? (
              <IconChevronDown size="1rem" />
            ) : (
              <IconChevronUp size="1rem" />
            )}
          </ChevronIcon>
        )}
      </ListItemStyled>
      <StyledCollapse in={open} timeout="auto">
        {submenus}
      </StyledCollapse>
    </>
  );
}

NavCollapse.propTypes = {
  menu: PropTypes.object,
  level: PropTypes.number,
  pathDirect: PropTypes.any,
  pathWithoutLastPart: PropTypes.any,
  hideMenu: PropTypes.any,
  onClick: PropTypes.func,
};

import React from "react";
import Link from "next/link";
import PropTypes from "prop-types";

// mui imports
import Chip from "@mui/material/Chip";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { Theme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { styled, useTheme } from "@mui/material/styles";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { AppState } from "@/store/store";

const COLORS = {
  primary: "#122034",
  secondary: "#07ff72",
  dark: "#262627",
  light: "#ffffff",
};

export default function NavItem({
  item,
  level,
  pathDirect,
  hideMenu,
  onClick,
}) {
  const lgDown = useMediaQuery((theme) => theme.breakpoints.down("lg"));
  const customizer = useSelector((state) => state.customizer);
  const Icon = item?.icon;
  const theme = useTheme();
  const { t } = useTranslation();

  const itemIcon =
    level > 1 ? (
      <Icon stroke={1.5} size="1rem" />
    ) : (
      <Icon stroke={1.5} size="1.3rem" />
    );

  const ListItemStyled = styled(ListItemButton)(() => ({
    whiteSpace: "nowrap",
    marginBottom: "4px",
    padding: "10px 12px",
    borderRadius: "12px",
    minHeight: "44px",
    display: "flex",
    alignItems: "center",
    backgroundColor: "transparent",
    color: level > 1 ? COLORS.secondary : COLORS.light,
    opacity: 0.85,
    paddingLeft: hideMenu ? "12px" : level > 2 ? `${level * 15}px` : "12px",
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
      background: `linear-gradient(135deg, 
        rgba(7, 255, 114, 0.10) 0%, 
        rgba(7, 255, 114, 0.04) 100%)`,
      opacity: 0,
      transition: "opacity 0.25s ease",
      zIndex: 0,
    },

    "&:hover": {
      backgroundColor: "transparent",
      transform: "translateX(4px)",
      opacity: 1,
      "&::before": {
        opacity: 1,
      },
      "& .MuiListItemIcon-root": {
        color: COLORS.secondary,
        transform: "scale(1.08)",
      },
      "& .MuiListItemText-primary": {
        color: COLORS.secondary,
        fontWeight: 600,
      },
    },

    "&.Mui-selected": {
      backgroundColor: "transparent",
      opacity: 1,
      "&::before": {
        opacity: 1,
        background: `linear-gradient(135deg, 
          rgba(7, 255, 114, 0.22) 0%, 
          rgba(7, 255, 114, 0.10) 100%)`,
      },
      "&::after": {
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
      },
      "& .MuiListItemIcon-root": {
        color: COLORS.secondary,
      },
      "& .MuiListItemText-primary": {
        color: COLORS.secondary,
        fontWeight: 700,
      },
      "&:hover": {
        backgroundColor: "transparent",
        "&::before": {
          opacity: 1,
        },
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
      "&.Mui-selected": {
        borderLeftColor: COLORS.secondary,
        "&::after": {
          display: "none",
        },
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
    position: "relative",
    zIndex: 1,
    "& .MuiListItemText-primary": {
      color: "inherit",
      fontWeight: 500,
      fontSize: "0.875rem",
      transition: "all 0.25s ease",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
    },
  }));

  const StyledChip = styled(Chip)(() => ({
    backgroundColor: COLORS.secondary,
    color: COLORS.primary,
    fontWeight: 600,
    fontSize: "0.75rem",
    height: "20px",
    "& .MuiChip-label": {
      padding: "0 6px",
    },
  }));

  const listItemProps = {
    component: item?.external ? "a" : Link,
    to: item?.href,
    href: item?.external ? item?.href : "",
    target: item?.external ? "_blank" : "",
  };

  return (
    <List component="li" disablePadding key={item?.id && item.title}>
      {item?.external ? (
        <a href={item.href} target="_blank" style={{ textDecoration: "none" }}>
          <ListItemStyled
            disabled={item?.disabled}
            selected={pathDirect === item?.href}
            onClick={lgDown ? onClick : undefined}
          >
            <StyledListItemIcon>{itemIcon}</StyledListItemIcon>
            <StyledListItemText>
              {hideMenu ? "" : <>{t(`${item?.title}`)}</>}
              {item?.subtitle && !hideMenu ? (
                <Typography
                  variant="caption"
                  sx={{
                    display: "block",
                    color: "inherit",
                    opacity: 0.7,
                    fontSize: "0.75rem",
                    lineHeight: 1.2,
                  }}
                >
                  {item.subtitle}
                </Typography>
              ) : null}
            </StyledListItemText>

            {!item?.chip || hideMenu ? null : (
              <StyledChip
                color={item?.chipColor}
                variant={item?.variant ? item?.variant : "filled"}
                size="small"
                label={item?.chip}
              />
            )}
          </ListItemStyled>
        </a>
      ) : (
        <Link href={item.href} style={{ textDecoration: "none" }}>
          <ListItemStyled
            disabled={item?.disabled}
            selected={pathDirect === item?.href}
            onClick={lgDown ? onClick : undefined}
          >
            <StyledListItemIcon>{itemIcon}</StyledListItemIcon>
            <StyledListItemText>
              {hideMenu ? "" : <>{t(`${item?.title}`)}</>}
              {item?.subtitle && !hideMenu ? (
                <Typography
                  variant="caption"
                  sx={{
                    display: "block",
                    color: "inherit",
                    opacity: 0.7,
                    fontSize: "0.75rem",
                    lineHeight: 1.2,
                  }}
                >
                  {item.subtitle}
                </Typography>
              ) : null}
            </StyledListItemText>

            {!item?.chip || hideMenu ? null : (
              <StyledChip
                color={item?.chipColor}
                variant={item?.variant ? item?.variant : "filled"}
                size="small"
                label={item?.chip}
              />
            )}
          </ListItemStyled>
        </Link>
      )}
    </List>
  );
}

NavItem.propTypes = {
  item: PropTypes.object,
  level: PropTypes.number,
  pathDirect: PropTypes.any,
  hideMenu: PropTypes.any,
  onClick: PropTypes.func,
};

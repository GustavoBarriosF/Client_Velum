import Menuitems from "./MenuItems";
import { usePathname } from "next/navigation";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useDispatch, useSelector } from "react-redux";
import { styled } from "@mui/material/styles";
import NavItem from "./NavItem";
import NavCollapse from "./NavCollapse";
import NavGroup from "./NavGroup/NavGroup";
import { toggleMobileSidebar } from "@/store/customizer/CustomizerSlice";

const COLORS = {
  primary: "#122034",
  secondary: "#07ff72",
  dark: "#262627",
  light: "#ffffff",
};

const SidebarContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(1, 2),
  position: "relative",
}));

const StyledList = styled(List)(({ theme }) => ({
  paddingTop: theme.spacing(1),
  paddingBottom: theme.spacing(1),
  position: "relative",

  "& .sidebarNav": {},

  "& .MuiListItemButton-root": {
    borderRadius: "12px",
    margin: theme.spacing(0.5, 0),
    padding: theme.spacing(1, 1.5),
    transition: "all 0.25s ease",
    position: "relative",
    overflow: "hidden",
    minHeight: "44px",

    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: `linear-gradient(135deg, 
        rgba(7,255,114,0.12) 0%, 
        rgba(7,255,114,0.05) 100%)`,
      opacity: 0,
      transition: "opacity 0.25s ease",
      zIndex: 0,
    },

    "&:hover": {
      backgroundColor: "transparent",
      transform: "translateX(4px)",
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
      "&::before": {
        opacity: 1,
        background: `linear-gradient(135deg, 
          rgba(7,255,114,0.24) 0%, 
          rgba(7,255,114,0.10) 100%)`,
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
    },
  },

  "& .MuiListItemIcon-root": {
    minWidth: "36px",
    color: COLORS.light,
    opacity: 0.85,
    transition: "all 0.25s ease",
    position: "relative",
    zIndex: 1,
  },

  "& .MuiListItemText-primary": {
    color: COLORS.light,
    fontWeight: 500,
    fontSize: "0.875rem",
    transition: "all 0.25s ease",
    position: "relative",
    zIndex: 1,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
}));

const NavigationDivider = styled(Box)(({ theme }) => ({
  height: "1px",
  background: `linear-gradient(90deg, 
    transparent 0%, 
    rgba(7,255,114,0.30) 50%, 
    transparent 100%)`,
  margin: theme.spacing(2, 1),
}));

const SidebarItems = () => {
  const pathname = usePathname();
  const pathDirect = pathname;
  const pathWithoutLastPart = pathname.slice(0, pathname.lastIndexOf("/"));
  const customizer = useSelector((state) => state.customizer);
  const lgUp = useMediaQuery((theme) => theme.breakpoints.up("lg"));
  const hideMenu = lgUp
    ? customizer.isCollapse && !customizer.isSidebarHover
    : "";
  const dispatch = useDispatch();

  return (
    <SidebarContainer>
      <StyledList className="sidebarNav">
        {Menuitems.map((item, index) => {
          if (item.subheader) {
            return (
              <Box key={item.subheader}>
                {index > 0 && <NavigationDivider />}
                <NavGroup item={item} hideMenu={hideMenu} />
              </Box>
            );
          } else if (item.children) {
            return (
              <NavCollapse
                menu={item}
                pathDirect={pathDirect}
                hideMenu={hideMenu}
                pathWithoutLastPart={pathWithoutLastPart}
                level={1}
                key={item.id}
                onClick={() => dispatch(toggleMobileSidebar())}
              />
            );
          } else {
            return (
              <NavItem
                item={item}
                key={item.id}
                pathDirect={pathDirect}
                hideMenu={hideMenu}
                onClick={() => dispatch(toggleMobileSidebar())}
              />
            );
          }
        })}
      </StyledList>
    </SidebarContainer>
  );
};

export default SidebarItems;

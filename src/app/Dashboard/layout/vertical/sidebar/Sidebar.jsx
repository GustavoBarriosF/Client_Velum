import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme, styled } from "@mui/material/styles";
import SidebarItems from "./SidebarItems";
import Logo from "../../shared/logo/Logo";
import { useSelector, useDispatch } from "react-redux";
import {
  hoverSidebar,
  toggleMobileSidebar,
} from "@/store/customizer/CustomizerSlice";
import Scrollbar from "@/app/components/custom-scroll/Scrollbar";
// import { Profile } from "./SidebarProfile/Profile";

const COLORS = {
  primary: "#122034",
  secondary: "#07ff72",
  dark: "#262627",
  light: "#ffffff",
};

const StyledDrawer = styled(Drawer)(({ theme }) => ({
  "& .MuiDrawer-paper": {
    background: `
      radial-gradient(circle at top left, rgba(7,255,114,0.10), transparent 55%),
      radial-gradient(circle at bottom right, rgba(7,255,114,0.06), transparent 55%),
      ${COLORS.primary}
    `,
    backdropFilter: "blur(20px)",
    border: "none",
    borderRight: "1px solid rgba(7,255,114,0.25)",
    boxShadow: `
      8px 0 32px rgba(0, 0, 0, 0.5),
      4px 0 16px rgba(7, 255, 114, 0.18)
    `,
    position: "relative",
    overflow: "visible",
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      right: 0,
      width: "3px",
      height: "100%",
      background: `linear-gradient(180deg, 
        ${COLORS.secondary} 0%, 
        ${COLORS.light} 50%, 
        ${COLORS.secondary} 100%)`,
      opacity: 0.7,
    },
    "&:hover::before": {
      opacity: 1,
    },
  },
}));

const SidebarContainer = styled(Box)(({ theme }) => ({
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  position: "relative",
  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `radial-gradient(ellipse at top left, 
      rgba(7,255,114,0.18) 0%, 
      transparent 55%)`,
    pointerEvents: "none",
    zIndex: 0,
  },
}));

const LogoContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  position: "relative",
  zIndex: 2,
  borderBottom: "1px solid rgba(255,255,255,0.06)",
  background: `linear-gradient(135deg, 
    rgba(7,255,114,0.12) 0%, 
    rgba(7,255,114,0.04) 100%)`,
  height: "80px",
  display: "flex",
  alignItems: "center",
  flexShrink: 0,
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: 0,
    left: "50%",
    transform: "translateX(-50%)",
    width: "60%",
    height: "2px",
    background: `linear-gradient(90deg, 
      transparent 0%, 
      rgba(7,255,114,0.55) 50%, 
      transparent 100%)`,
  },
}));

const ScrollbarContainer = styled(Scrollbar)(({ theme }) => ({
  height: "calc(100vh - 170px)",
  position: "relative",
  zIndex: 2,
  flexGrow: 1,
  "& .simplebar-content": {
    padding: "8px 0",
  },
  "& .simplebar-scrollbar::before": {
    background: COLORS.secondary,
    opacity: 0.3,
    borderRadius: "3px",
  },
  "&:hover .simplebar-scrollbar::before": {
    opacity: 0.7,
  },
  "& .simplebar-track.simplebar-vertical": {
    width: "6px",
    right: "2px",
  },
}));

const MobileSidebarContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `linear-gradient(135deg, 
      rgba(7,255,114,0.14) 0%, 
      rgba(7,255,114,0.04) 100%)`,
    pointerEvents: "none",
  },
}));

const MobileScrollContainer = styled(Box)(({ theme }) => ({
  flex: 1,
  overflow: "auto",
  position: "relative",
  zIndex: 2,
  "&::-webkit-scrollbar": {
    width: "6px",
  },
  "&::-webkit-scrollbar-track": {
    background: "rgba(255,255,255,0.05)",
    borderRadius: "3px",
  },
  "&::-webkit-scrollbar-thumb": {
    background: COLORS.secondary,
    borderRadius: "3px",
  },
  scrollbarWidth: "thin",
  scrollbarColor: `${COLORS.secondary} rgba(255,255,255,0.08)`,
  WebkitOverflowScrolling: "touch",
  overscrollBehavior: "contain",
}));

const MobileLogoContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  position: "relative",
  zIndex: 2,
  borderBottom: "1px solid rgba(255,255,255,0.06)",
  background: `linear-gradient(135deg, 
    rgba(7,255,114,0.12) 0%, 
    rgba(7,255,114,0.04) 100%)`,
  height: "80px",
  display: "flex",
  alignItems: "center",
  flexShrink: 0,
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: 0,
    left: "50%",
    transform: "translateX(-50%)",
    width: "80%",
    height: "2px",
    background: `linear-gradient(90deg, 
      transparent 0%, 
      rgba(7,255,114,0.55) 50%, 
      transparent 100%)`,
  },
}));

const MobileScrollContent = styled(Box)(({ theme }) => ({
  padding: "8px 0",
  minHeight: "100%",
}));

const SidebarWrapper = styled(Box)(({ theme }) => ({
  zIndex: 100,
  flexShrink: 0,
  transition: theme.transitions.create("width", {
    duration: theme.transitions.duration.shorter,
    easing: theme.transitions.easing.easeInOut,
  }),
}));

const MobileStyledDrawer = styled(Drawer)(({ theme }) => ({
  "& .MuiDrawer-paper": {
    background: `
      radial-gradient(circle at top left, rgba(7,255,114,0.12), transparent 55%),
      ${COLORS.primary}
    `,
    backdropFilter: "blur(20px)",
    border: "none",
    borderRight: "1px solid rgba(7,255,114,0.25)",
    boxShadow: `
      0 20px 40px rgba(0, 0, 0, 0.6),
      0 10px 20px rgba(7,255,114,0.2)
    `,
    position: "relative",
    overflow: "hidden",
    height: "100vh",
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      right: 0,
      width: "3px",
      height: "100%",
      background: `linear-gradient(180deg, 
        ${COLORS.secondary} 0%, 
        ${COLORS.light} 50%, 
        ${COLORS.secondary} 100%)`,
      opacity: 0.7,
    },
  },
}));

const Sidebar = () => {
  const lgUp = useMediaQuery((theme) => theme.breakpoints.down("lg"));
  const customizer = useSelector((state) => state.customizer);
  const dispatch = useDispatch();
  const theme = useTheme();
  const toggleWidth =
    customizer.isCollapse && !customizer.isSidebarHover
      ? customizer.MiniSidebarWidth
      : customizer.SidebarWidth;

  const onHoverEnter = () => {
    if (customizer.isCollapse) {
      dispatch(hoverSidebar(true));
    }
  };

  const onHoverLeave = () => {
    dispatch(hoverSidebar(false));
  };

  return (
    <>
      {!lgUp ? (
        <SidebarWrapper
          sx={{
            width: toggleWidth,
            ...(customizer.isCollapse && {
              position: "absolute",
            }),
          }}
        >
          <StyledDrawer
            anchor="left"
            open
            onMouseEnter={onHoverEnter}
            onMouseLeave={onHoverLeave}
            variant="permanent"
            PaperProps={{
              sx: {
                transition: theme.transitions.create("width", {
                  duration: theme.transitions.duration.shorter,
                  easing: theme.transitions.easing.easeInOut,
                }),
                width: toggleWidth,
                boxSizing: "border-box",
              },
            }}
          >
            <SidebarContainer>
              <LogoContainer>
                <Logo />
              </LogoContainer>

              <ScrollbarContainer>
                <SidebarItems />
              </ScrollbarContainer>

              {/* <ProfileContainer>
                <Profile />
              </ProfileContainer> */}
            </SidebarContainer>
          </StyledDrawer>
        </SidebarWrapper>
      ) : (
        <MobileStyledDrawer
          anchor="left"
          open={customizer.isMobileSidebar}
          onClose={() => dispatch(toggleMobileSidebar())}
          variant="temporary"
          PaperProps={{
            sx: {
              width: customizer.SidebarWidth,
              border: "0 !important",
            },
          }}
        >
          <MobileSidebarContainer>
            <MobileLogoContainer>
              <Logo />
            </MobileLogoContainer>

            <MobileScrollContainer>
              <MobileScrollContent>
                <SidebarItems />
              </MobileScrollContent>
            </MobileScrollContainer>
          </MobileSidebarContainer>
        </MobileStyledDrawer>
      )}
    </>
  );
};

export default Sidebar;

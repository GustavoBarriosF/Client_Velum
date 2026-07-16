import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Toolbar from "@mui/material/Toolbar";
import useMediaQuery from "@mui/material/useMediaQuery";
import { styled } from "@mui/material/styles";
import { useSelector, useDispatch } from "react-redux";
import {
  toggleSidebar,
  toggleMobileSidebar,
} from "@/store/customizer/CustomizerSlice";
import { IconChartBar, IconMenu2 } from "@tabler/icons-react";
import Notifications from "./Notification";
import Profile from "./Profile";
import Search from "./Search";
import Language from "./Language";
import Navigation from "./Navigation";
import MobileRightSidebar from "./MobileRightSidebar";
import { Button } from "@mui/material";

const COLORS = {
  primary: "#122034",
  secondary: "#07ff72",
  dark: "#262627",
  light: "#ffffff",
};

const StyledButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, ${COLORS.secondary} 0%, ${COLORS.light} 100%)`,
  color: COLORS.primary,
  fontWeight: 600,
  fontSize: "1rem",
  textTransform: "none",
  borderRadius: 12,
  padding: "14px 28px",
  boxShadow: "0 4px 20px rgba(7, 255, 114, 0.35)",
  border: "none",
  height: "48px",
  transition: "all 0.3s ease",
  "&:hover": {
    background: `linear-gradient(135deg, ${COLORS.light} 0%, ${COLORS.secondary} 100%)`,
    boxShadow: "0 6px 24px rgba(7, 255, 114, 0.45)",
    transform: "translateY(-2px)",
  },
  "&:disabled": {
    background: "rgba(7, 255, 114, 0.25)",
    color: "rgba(18, 32, 52, 0.7)",
    boxShadow: "none",
  },
}));

const AppBarStyled = styled(AppBar)(({ theme }) => ({
  background: `linear-gradient(135deg,
    rgba(18, 32, 52, 0.98) 0%,
    rgba(38, 38, 39, 0.98) 100%)`,
  backdropFilter: "blur(20px)",
  borderBottom: "1px solid rgba(7, 255, 114, 0.22)",
  boxShadow: `
    0 4px 20px rgba(0, 0, 0, 0.4),
    0 2px 10px rgba(7, 255, 114, 0.12),
    inset 0 1px 0 rgba(255, 255, 255, 0.04)
  `,
  justifyContent: "center",
  position: "relative",
  "&::before": {
    content: '""',
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "2px",
    background: `linear-gradient(90deg,
      transparent 0%,
      rgba(7, 255, 114, 0.6) 20%,
      rgba(7, 255, 114, 0.9) 50%,
      rgba(7, 255, 114, 0.6) 80%,
      transparent 100%)`,
    opacity: 0,
    transition: "opacity 0.3s ease",
  },
  "&:hover::before": {
    opacity: 1,
  },
}));

const ToolbarStyled = styled(Toolbar)(({ theme }) => ({
  width: "100%",
  color: COLORS.light,
  padding: theme.spacing(0, 2),
  minHeight: "70px",
  position: "relative",
  [theme.breakpoints.up("lg")]: {
    padding: theme.spacing(0, 3),
  },
}));

const MenuButton = styled(IconButton)(({ theme }) => ({
  color: COLORS.light,
  borderRadius: "12px",
  padding: "10px",
  transition: "all 0.3s ease",
  background: "rgba(7, 255, 114, 0.1)",
  border: "1px solid rgba(7, 255, 114, 0.4)",
  "&:hover": {
    background: "rgba(7, 255, 114, 0.18)",
    color: COLORS.secondary,
    transform: "translateY(-1px)",
    boxShadow: "0 4px 12px rgba(7, 255, 114, 0.35)",
    borderColor: "rgba(7, 255, 114, 0.7)",
  },
  "&:active": {
    transform: "translateY(0)",
  },
}));

const LogoContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  position: "relative",
  "&::after": {
    content: '""',
    position: "absolute",
    right: "-16px",
    top: "50%",
    transform: "translateY(-50%)",
    width: "1px",
    height: "30px",
    background: "rgba(255, 255, 255, 0.14)",
    opacity: 0,
    transition: "opacity 0.3s ease",
    [theme.breakpoints.down("lg")]: {
      display: "none",
    },
  },
  "&:hover::after": {
    opacity: 1,
  },
}));

const ActionsContainer = styled(Stack)(({ theme }) => ({
  "& > *": {
    transition: "all 0.3s ease",
  },
  "& > *:hover": {
    transform: "translateY(-1px)",
  },
  "& .MuiIconButton-root": {
    color: COLORS.light,
    "&:hover": {
      color: COLORS.secondary,
      background: "rgba(7, 255, 114, 0.08)",
    },
  },
  "& .MuiButton-root": {
    "&:hover": {
      background: "rgba(7, 255, 114, 0.08)",
    },
  },
}));

const HeaderContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `radial-gradient(ellipse at top center,
      rgba(7, 255, 114, 0.12) 0%,
      transparent 70%)`,
    pointerEvents: "none",
    zIndex: 0,
  },
}));

const Header = () => {
  const lgUp = useMediaQuery((theme) => theme.breakpoints.up("lg"));
  const lgDown = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  const customizer = useSelector((state) => state.customizer);
  const dispatch = useDispatch();

  return (
    <HeaderContainer>
      <AppBarStyled position="sticky" color="default" elevation={0}>
        <ToolbarStyled
          sx={{
            maxWidth: customizer.isLayout === "boxed" ? "lg" : "100%!important",
            margin: "0 auto",
            zIndex: 1,
            position: "relative",
          }}
        >
          {/* Logo Section */}
          <LogoContainer
            sx={{ width: lgDown ? "45px" : "auto", overflow: "hidden" }}
          >
            {/* Aquí puedes poner el logo de VeltrixFunding */}
          </LogoContainer>

          {/* Toggle Button Sidebar */}
          <MenuButton
            aria-label="menu"
            onClick={
              lgUp
                ? () => dispatch(toggleSidebar())
                : () => dispatch(toggleMobileSidebar())
            }
            sx={{ ml: lgDown ? 1 : 2 }}
          >
            <IconMenu2 size="20" />
          </MenuButton>

          {/* Search / Navigation (si los usas) */}
          {/* <Search />
          {lgUp && <Navigation />} */}

          <Box flexGrow={1} />

          {/* Actions Section */}
          <ActionsContainer spacing={1} direction="row" alignItems="center">
            {lgDown ? null : (
              <StyledButton
                variant="contained"
                size="large"
                fullWidth
                onClick={() => {
                  window.open(
                    "https://app.veltrixfunding.com/",
                    "_blank",
                    "noopener,noreferrer"
                  );
                }}
              >
                Ir a operar
              </StyledButton>
            )}

            {/* {lgDown ? <MobileRightSidebar /> : null} */}
            {lgDown ? (
              <MenuButton
                aria-label="ir-a-operar"
                onClick={() => {
                  window.open(
                    "https://app.veltrixfunding.com/",
                    "_blank",
                    "noopener,noreferrer"
                  );
                }}
                sx={{ ml: 1 }}
              >
                <IconChartBar size="20" />
              </MenuButton>
            ) : null}

            <Profile />
          </ActionsContainer>
        </ToolbarStyled>
      </AppBarStyled>
    </HeaderContainer>
  );
};

export default Header;

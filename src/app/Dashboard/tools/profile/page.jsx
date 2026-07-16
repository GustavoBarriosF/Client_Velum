"use client";
import Grid from "@mui/material/Grid";
import PageContainer from "@/app/components/container/PageContainer";
import ProfileBanner from "@/app/components/apps/userprofile/profile/ProfileBanner";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { Box, Tab, Tabs, useMediaQuery } from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";
import GeneralData from "@/app/components/tools/profile/GeneralData";
import SocialNetworks from "@/app/components/tools/profile/SocialNetworks";
import KnowYourCostumer from "@/app/components/tools/profile/KnowYourCostumer";
import Cookies from "js-cookie";
import { getClient } from "@/controllers/clients.controller";
import { getAccountInfoController } from "@/controllers/dashboard.controller";
import WalletExternal from "@/app/components/tools/profile/WalletExternal";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faShare,
  faWallet,
  faShieldHalved as faShieldCheck,
} from "@fortawesome/free-solid-svg-icons";

// === PALETA CORPORATIVA ===
const PRIMARY = "#122034"; // Primario
const SECONDARY = "#07ff72"; // Secundario
const DARK = "#262627"; // Dark
const LIGHT = "#ffffff"; // Light

// Styled Components con nueva paleta - COMPLETAMENTE RESPONSIVE
const StyledTabsContainer = styled(Box)(({ theme }) => ({
  width: "100%",
  marginTop: theme.spacing(2),
  borderRadius: "20px",
  overflow: "hidden",
  border: `1px solid rgba(7, 255, 114, 0.3)`,
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.4),
    0 4px 16px rgba(7, 255, 114, 0.1),
    inset 0 1px 0 rgba(7, 255, 114, 0.15),
    0 0 30px rgba(7, 255, 114, 0.05)
  `,
  position: "relative",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: `linear-gradient(90deg, 
      transparent 0%, 
      ${SECONDARY} 50%, 
      transparent 100%)`,
    borderRadius: "20px 20px 0 0",
    boxShadow: `0 0 15px rgba(7, 255, 114, 0.4)`,
  },

  [theme.breakpoints.down("sm")]: {
    borderRadius: "16px",
    marginTop: theme.spacing(1.5),

    "&::before": {
      borderRadius: "16px 16px 0 0",
      height: "2px",
    },
  },
}));

const StyledTabs = styled(Tabs)(({ theme }) => ({
  "& .MuiTabs-root": {
    minHeight: "56px",
  },

  "& .MuiTabs-flexContainer": {
    background: `linear-gradient(135deg, 
      rgba(7, 255, 114, 0.05) 0%, 
      rgba(18, 32, 52, 0.9) 100%)`,
    backdropFilter: "blur(20px)",
    borderBottom: `1px solid rgba(7, 255, 114, 0.2)`,
    paddingTop: theme.spacing(1),
    justifyContent: "center",
    gap: theme.spacing(1),

    [theme.breakpoints.down("md")]: {
      justifyContent: "flex-start",
      gap: 0,
      paddingTop: theme.spacing(0.5),
    },

    [theme.breakpoints.down("sm")]: {
      paddingTop: 0,
      paddingLeft: theme.spacing(1),
      paddingRight: theme.spacing(1),
    },
  },

  "& .MuiTabs-indicator": {
    height: "3px",
    // Mantengo un degradado pero dentro del verde corporativo
    background: `linear-gradient(90deg, ${SECONDARY}, rgba(7, 255, 114, 0.7))`,
    borderRadius: "2px 2px 0 0",
    boxShadow: `
      0 0 15px rgba(7, 255, 114, 0.6), 
      0 0 30px rgba(7, 255, 114, 0.3)
    `,

    [theme.breakpoints.down("sm")]: {
      height: "2px",
    },
  },

  // Scroll personalizado para móvil
  "& .MuiTabs-scroller": {
    [theme.breakpoints.down("sm")]: {
      "&::-webkit-scrollbar": {
        height: "4px",
      },
      "&::-webkit-scrollbar-track": {
        background: "rgba(7, 255, 114, 0.1)",
        borderRadius: "2px",
      },
      "&::-webkit-scrollbar-thumb": {
        background: SECONDARY,
        borderRadius: "2px",
        "&:hover": {
          background: "rgba(7, 255, 114, 0.85)",
        },
      },
    },
  },
}));

const StyledTab = styled(Tab)(({ theme }) => ({
  color: `${LIGHT} !important`,
  fontWeight: 600,
  fontSize: "0.875rem",
  textTransform: "none",
  minHeight: "56px",
  padding: theme.spacing(1.5, 3),
  marginRight: theme.spacing(1),
  borderRadius: "12px 12px 0 0",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  position: "relative",
  overflow: "hidden",
  minWidth: "160px",
  opacity: 0.7,
  whiteSpace: "nowrap",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "transparent",
    transition: "all 0.3s ease",
    zIndex: -1,
  },

  "&::after": {
    content: '""',
    position: "absolute",
    bottom: 0,
    left: "50%",
    transform: "translateX(-50%) scaleX(0)",
    width: "80%",
    height: "2px",
    background: SECONDARY,
    transition: "transform 0.3s ease",
    borderRadius: "2px",
  },

  "&:hover": {
    backgroundColor: "rgba(7, 255, 114, 0.1) !important",
    color: `${SECONDARY} !important`,
    opacity: 0.9,
    transform: "translateY(-2px)",

    "&::before": {
      background: `linear-gradient(135deg, 
        rgba(7, 255, 114, 0.1) 0%, 
        rgba(7, 255, 114, 0.05) 100%)`,
    },

    "&::after": {
      transform: "translateX(-50%) scaleX(1)",
    },

    "& .tab-icon": {
      transform: "scale(1.15) rotate(-5deg)",
      color: SECONDARY,
      filter: "drop-shadow(0 0 8px rgba(7, 255, 114, 0.6))",
    },
  },

  "&.Mui-selected": {
    color: `${SECONDARY} !important`,
    backgroundColor: "rgba(7, 255, 114, 0.15) !important",
    opacity: 1,
    fontWeight: 700,
    textShadow: "0 0 10px rgba(7, 255, 114, 0.3)",

    "&::before": {
      background: `linear-gradient(135deg, 
        rgba(7, 255, 114, 0.2) 0%, 
        rgba(7, 255, 114, 0.1) 100%)`,
    },

    "& .tab-icon": {
      color: SECONDARY,
      transform: "scale(1.2)",
      filter: "drop-shadow(0 0 10px rgba(7, 255, 114, 0.6))",
    },
  },

  "&.Mui-focusVisible": {
    backgroundColor: "rgba(7, 255, 114, 0.1)",
    outline: "2px solid rgba(7, 255, 114, 0.5)",
    outlineOffset: "2px",
  },

  "& .MuiTouchRipple-root": {
    color: SECONDARY,
  },

  // RESPONSIVE BREAKPOINTS
  [theme.breakpoints.down("md")]: {
    minWidth: "140px",
    padding: theme.spacing(1.5, 2),
    fontSize: "0.8rem",
    marginRight: theme.spacing(0.5),
  },

  [theme.breakpoints.down("sm")]: {
    minWidth: "100px",
    padding: theme.spacing(1.2, 1.5),
    fontSize: "0.7rem",
    marginRight: theme.spacing(0.2),
    borderRadius: "8px 8px 0 0",
    minHeight: "48px",

    "&:hover": {
      transform: "translateY(-1px)",
    },
  },

  [theme.breakpoints.down("xs")]: {
    minWidth: "80px",
    padding: theme.spacing(1, 1),
    fontSize: "0.65rem",
    marginRight: 0,
  },
}));

const TabIcon = styled(Box)(({ theme }) => ({
  marginRight: theme.spacing(1),
  fontSize: "16px",
  transition: "all 0.3s ease",
  color: "inherit",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  [theme.breakpoints.down("md")]: {
    marginRight: theme.spacing(0.8),
    fontSize: "14px",
  },

  [theme.breakpoints.down("sm")]: {
    marginRight: theme.spacing(0.5),
    fontSize: "12px",
  },

  [theme.breakpoints.down("xs")]: {
    marginRight: theme.spacing(0.3),
    fontSize: "11px",
  },
}));

const TabLabel = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(1),
  textAlign: "center",
  lineHeight: 1.2,
  width: "100%",

  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(0.5),
  },

  [theme.breakpoints.down("xs")]: {
    gap: theme.spacing(0.3),
    flexDirection: "column",
    fontSize: "0.6rem",
  },
}));

// Contenedor del contenido del tab - RESPONSIVE
const TabContentContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  minHeight: "400px",
  position: "relative",
  background: "transparent",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: "50%",
    transform: "translateX(-50%)",
    width: "100%",
    height: "1px",
    background: `linear-gradient(90deg, 
      transparent 0%, 
      rgba(7, 255, 114, 0.3) 50%, 
      transparent 100%)`,
  },

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(2.5),
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2),
    minHeight: "300px",
  },

  [theme.breakpoints.down("xs")]: {
    padding: theme.spacing(1.5),
  },
}));

// Indicador de tab activo para móvil
const MobileTabIndicator = styled(Box)(({ theme }) => ({
  display: "none",

  [theme.breakpoints.down("sm")]: {
    display: "block",
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "2px",
    background: `linear-gradient(90deg, ${SECONDARY}, rgba(7, 255, 114, 0.7))`,
    borderRadius: "1px",
    boxShadow: "0 0 10px rgba(7, 255, 114, 0.5)",
  },
}));

// Efecto de pulso para tab activo
const TabPulse = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "100%",
  height: "100%",
  borderRadius: "12px 12px 0 0",
  opacity: 0,
  pointerEvents: "none",
  background:
    "radial-gradient(circle, rgba(7, 255, 114, 0.3) 0%, transparent 70%)",
  animation: "pulse 2s infinite",

  "@keyframes pulse": {
    "0%": {
      transform: "translate(-50%, -50%) scale(0.95)",
      opacity: 0.5,
    },
    "50%": {
      transform: "translate(-50%, -50%) scale(1.05)",
      opacity: 0.3,
    },
    "100%": {
      transform: "translate(-50%, -50%) scale(0.95)",
      opacity: 0.5,
    },
  },

  [theme.breakpoints.down("sm")]: {
    borderRadius: "8px 8px 0 0",
  },
}));

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <TabContentContainer>{children}</TabContentContainer>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function UserProfile() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));

  const userId = Cookies.get("user");
  const token = Cookies.get("token");
  const [dataProfile, setDataProfile] = useState(null);
  const [statistics, setStatistics] = useState(null);
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const getDataProfile = async () => {
    const result = await getClient(userId, token);

    if (result.status === "success") {
      setDataProfile(result.data);

      const resInfoDash = await getAccountInfoController(
        result.data._id,
        token
      );

      if (resInfoDash.status === "success") {
        setStatistics(resInfoDash);
      }
    }
  };

  // Configuración de tabs responsive
  const tabs = [
    {
      label: isMobile ? "General" : "Información General",
      icon: faUser,
      shortLabel: "General",
    },
    {
      label: isMobile ? "Redes" : "Redes Sociales",
      icon: faShare,
      shortLabel: "Redes",
    },
    {
      label: isMobile ? "Wallets" : "Wallet Externas",
      icon: faWallet,
      shortLabel: "Wallets",
    },
    {
      label: isMobile ? "KYC" : "KYC",
      icon: faShieldCheck,
      shortLabel: "KYC",
    },
  ];

  useEffect(() => {
    getDataProfile();
  }, [userId, token]);

  return (
    <PageContainer title="Profile" description="this is Profile">
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <ProfileBanner data={statistics} />

          <StyledTabsContainer>
            <StyledTabs
              value={value}
              onChange={handleChange}
              aria-label="profile tabs"
              variant={isMobile ? "scrollable" : "fullWidth"}
              scrollButtons={isMobile ? "auto" : false}
              allowScrollButtonsMobile={isMobile}
            >
              {tabs.map((tab, index) => (
                <StyledTab
                  key={index}
                  label={
                    <TabLabel>
                      <TabIcon className="tab-icon">
                        <FontAwesomeIcon icon={tab.icon} />
                      </TabIcon>
                      <Box
                        component="span"
                        sx={{
                          display: { xs: "none", sm: "block" },
                        }}
                      >
                        {tab.label}
                      </Box>
                      <Box
                        component="span"
                        sx={{
                          display: { xs: "block", sm: "none" },
                          fontSize: "0.65rem",
                        }}
                      >
                        {tab.shortLabel}
                      </Box>
                      {value === index && <TabPulse />}
                    </TabLabel>
                  }
                  {...a11yProps(index)}
                />
              ))}
            </StyledTabs>

            <CustomTabPanel value={value} index={0}>
              <GeneralData data={dataProfile} callBack={getDataProfile} />
            </CustomTabPanel>
            <CustomTabPanel value={value} index={1}>
              <SocialNetworks data={dataProfile} callBack={getDataProfile} />
            </CustomTabPanel>
            <CustomTabPanel value={value} index={2}>
              <WalletExternal />
            </CustomTabPanel>
            <CustomTabPanel value={value} index={3}>
              <KnowYourCostumer />
            </CustomTabPanel>
          </StyledTabsContainer>
        </Grid>
      </Grid>
    </PageContainer>
  );
}

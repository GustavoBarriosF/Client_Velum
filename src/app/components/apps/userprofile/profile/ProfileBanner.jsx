import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import {
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Fade,
  Zoom,
  Slide,
} from "@mui/material";
import React from "react";
import { useClient } from "@/hooks/useClient";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { formatter } from "@/utils/formatDate";
import { faAward, faChartBar, faChartLine, faCoins, faCrown, faDollarSign, faGem, faShield, faUserTie } from "@fortawesome/free-solid-svg-icons";

// === PALETA CORPORATIVA CAPITALFUNDED ===
const PRIMARY = "#122034"; // fondo principal
const SECONDARY = "#07ff72"; // acento / verde neón
const DARK = "#262627"; // dark
const LIGHT = "#ffffff"; // texto claro

// Styled Components con tema dark CapitalFunded
const ProfileContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.98) 0%, 
    rgba(18, 32, 52, 0.96) 50%,
    rgba(38, 38, 39, 0.98) 100%)`,
  borderRadius: "24px",
  overflow: "hidden",
  border: "1px solid rgba(7, 255, 114, 0.25)",
  boxShadow: `
    0 20px 60px rgba(0, 0, 0, 0.5),
    0 10px 30px rgba(7, 255, 114, 0.12),
    inset 0 1px 0 rgba(7, 255, 114, 0.15)
  `,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `radial-gradient(circle at 20% 30%, rgba(7, 255, 114, 0.11) 0%, transparent 50%),
                 radial-gradient(circle at 80% 70%, rgba(7, 255, 114, 0.08) 0%, transparent 50%),
                 radial-gradient(circle at 40% 90%, rgba(7, 255, 114, 0.06) 0%, transparent 50%)`,
    pointerEvents: "none",
    zIndex: 0,
  },

  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: `linear-gradient(90deg, 
      ${SECONDARY} 0%, 
      rgba(7, 255, 114, 0.7) 50%, 
      ${SECONDARY} 100%)`,
    borderRadius: "24px 24px 0 0",
    zIndex: 1,
    boxShadow: `0 0 18px rgba(7, 255, 114, 0.6)`,
  },
}));

const ProfileHeader = styled(Box)(({ theme }) => ({
  position: "relative",
  zIndex: 2,
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.18) 0%, 
    rgba(7, 255, 114, 0.08) 100%)`,
  backdropFilter: "blur(20px)",
  padding: theme.spacing(4, 3),
  borderBottom: "1px solid rgba(7, 255, 114, 0.25)",
}));

const ProfileImageContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  marginBottom: theme.spacing(3),
}));

const ProfileImageWrapper = styled(Box)(({ theme }) => ({
  position: "relative",
  width: "108px",
  height: "108px",
  borderRadius: "24px",
  background: `linear-gradient(135deg, ${SECONDARY}, rgba(7, 255, 114, 0.6))`,
  padding: "4px",
  boxShadow: `
    0 15px 35px rgba(0, 0, 0, 0.4),
    0 8px 20px rgba(7, 255, 114, 0.25),
    inset 0 2px 0 rgba(255, 255, 255, 0.08)
  `,
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",

  "&:hover": {
    transform: "translateY(-4px) scale(1.02)",
    boxShadow: `
      0 25px 50px rgba(0, 0, 0, 0.5),
      0 15px 30px rgba(7, 255, 114, 0.3),
      inset 0 2px 0 rgba(255, 255, 255, 0.18)
    `,
  },

  "&::before": {
    content: '""',
    position: "absolute",
    top: "-8px",
    left: "-8px",
    right: "-8px",
    bottom: "-8px",
    borderRadius: "28px",
    background: `linear-gradient(135deg, rgba(7, 255, 114, 0.4), rgba(7, 255, 114, 0.15))`,
    opacity: 0,
    transition: "opacity 0.3s ease",
    zIndex: -1,
  },

  "&:hover::before": {
    opacity: 1,
  },
}));

const StyledAvatar = styled(Avatar)(({ theme }) => ({
  width: "100px",
  height: "100px",
  borderRadius: "20px",
  border: "none",
  transition: "all 0.3s ease",
}));

const StatusBadge = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: "-8px",
  right: "-8px",
  width: "40px",
  height: "40px",
  borderRadius: "50%",
  background: `linear-gradient(135deg, ${SECONDARY}, rgba(7, 255, 114, 0.7))`,
  border: `3px solid ${PRIMARY}`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 4px 12px rgba(7, 255, 114, 0.5)",
  zIndex: 3,
}));

const ProfileInfo = styled(Box)(({ theme }) => ({
  textAlign: "center",
  position: "relative",
  zIndex: 2,
}));

const ProfileName = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, ${LIGHT}, rgba(7, 255, 114, 0.9))`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 800,
  fontSize: "1.5rem",
  lineHeight: 1,
  marginBottom: theme.spacing(1),
  paddingTop: "8px",
  paddingBottom: "8px",
  textShadow: "0 0 30px rgba(7, 255, 114, 0.4)",
  letterSpacing: "1px",
  textTransform: "uppercase",
  overflow: "visible",

  [theme.breakpoints.down("md")]: {
    fontSize: "2rem",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.5rem",
  },
}));

const ProfileEmail = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontSize: "1rem",
  fontWeight: 400,
  opacity: 0.9,
  marginBottom: theme.spacing(2),
}));

const StatsContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  zIndex: 2,
  padding: theme.spacing(2),
}));

const StatsGrid = styled(Grid)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "stretch",
}));

const StatCard = styled(Card)(({ theme, delay = 0 }) => ({
  background: `linear-gradient(145deg, 
    rgba(7, 255, 114, 0.08) 0%, 
    rgba(18, 32, 52, 0.7) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.25)",
  borderRadius: "20px",
  height: "100%",
  position: "relative",
  overflow: "hidden",
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  cursor: "pointer",
  animation: `slideInUp 0.8s ease-out ${delay}s both`,
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.25),
    0 4px 16px rgba(7, 255, 114, 0.12),
    inset 0 1px 0 rgba(7, 255, 114, 0.14)
  `,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: `linear-gradient(90deg, ${SECONDARY}, rgba(7, 255, 114, 0.7))`,
    borderRadius: "20px 20px 0 0",
  },

  "&:hover": {
    transform: "translateY(-8px) scale(1.02)",
    borderColor: SECONDARY,
    boxShadow: `
      0 20px 60px rgba(0, 0, 0, 0.35),
      0 8px 24px rgba(7, 255, 114, 0.25),
      inset 0 1px 0 rgba(7, 255, 114, 0.22)
    `,

    "& .stat-icon": {
      transform: "scale(1.2) rotate(5deg)",
      color: SECONDARY,
    },

    "& .stat-value": {
      background: `linear-gradient(135deg, ${LIGHT}, ${SECONDARY})`,
      backgroundClip: "text",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
  },

  "@keyframes slideInUp": {
    "0%": {
      opacity: 0,
      transform: "translateY(30px)",
    },
    "100%": {
      opacity: 1,
      transform: "translateY(0)",
    },
  },
}));

const StatContent = styled(CardContent)(({ theme }) => ({
  textAlign: "center",
  padding: theme.spacing(3),
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "100%",
}));

const StatIcon = styled(Box)(({ theme }) => ({
  width: "60px",
  height: "60px",
  borderRadius: "16px",
  background: `linear-gradient(135deg, rgba(7, 255, 114, 0.2), rgba(7, 255, 114, 0.05))`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: theme.spacing(2),
  fontSize: "28px",
  color: SECONDARY,
  transition: "all 0.3s ease",
  border: "1px solid rgba(7, 255, 114, 0.35)",
}));

const StatValue = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontWeight: 800,
  fontSize: "1.8rem",
  lineHeight: 1,
  marginBottom: theme.spacing(1),
  transition: "all 0.3s ease",

  [theme.breakpoints.down("md")]: {
    fontSize: "2rem",
  },
}));

const StatLabel = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontSize: "0.875rem",
  fontWeight: 600,
  opacity: 0.8,
  textTransform: "uppercase",
  letterSpacing: "1px",
}));

const BadgesContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  flexWrap: "wrap",
  gap: theme.spacing(1),
  marginTop: theme.spacing(2),
}));

const ProfileBadge = styled(Chip)(({ theme, badgeType = "default" }) => {
  const badgeStyles = {
    vip: {
      bg: `linear-gradient(135deg, ${SECONDARY}, rgba(7, 255, 114, 0.8))`,
      color: DARK,
      icon: faCrown,
    },
    verified: {
      bg: `linear-gradient(135deg, ${SECONDARY}, rgba(7, 255, 114, 0.7))`,
      color: LIGHT,
      icon: faAward,
    },
    trader: {
      bg: `linear-gradient(135deg, rgba(18, 32, 52, 1), rgba(7, 255, 114, 0.8))`,
      color: LIGHT,
      icon: faChartLine,
    },
    premium: {
      bg: `linear-gradient(135deg, ${SECONDARY}, rgba(7, 255, 114, 0.5))`,
      color: DARK,
      icon: faGem,
    },
  };

  const style = badgeStyles[badgeType] || badgeStyles.premium;

  return {
    background: style.bg,
    color: style.color,
    fontWeight: 700,
    fontSize: "0.75rem",
    height: "32px",
    borderRadius: "16px",
    border: "none",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
    transition: "all 0.3s ease",

    "& .MuiChip-label": {
      padding: "0 12px",
      display: "flex",
      alignItems: "center",
      gap: "6px",
    },

    "&:hover": {
      transform: "translateY(-2px) scale(1.05)",
      boxShadow: "0 6px 20px rgba(0, 0, 0, 0.35)",
    },
  };
});

const FloatingDecoration = styled(Box)(
  ({ theme, position = "top-left", delay = 0 }) => ({
    position: "absolute",
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    background: `radial-gradient(circle, rgba(7, 255, 114, 0.18), transparent)`,
    animation: `float 6s ease-in-out infinite ${delay}s`,
    zIndex: 0,
    opacity: 0.6,

    ...(position === "top-left" && { top: "20px", left: "20px" }),
    ...(position === "top-right" && { top: "20px", right: "20px" }),
    ...(position === "bottom-left" && { bottom: "20px", left: "20px" }),
    ...(position === "bottom-right" && { bottom: "20px", right: "20px" }),

    "@keyframes float": {
      "0%, 100%": {
        transform: "translateY(0px) scale(1)",
      },
      "50%": {
        transform: "translateY(-20px) scale(1.1)",
      },
    },

    [theme.breakpoints.down("md")]: {
      display: "none",
    },
  })
);

const ProfileBanner = ({ data }) => {
  const { client, loading, error } = useClient();

  const stats = [
    {
      icon: faChartBar,
      value: data ? data.cantAccounts : 0,
      label: "Desafíos",
      delay: 0.2,
    },
    {
      icon: faDollarSign,
      value: data ? formatter.format(data.cantChallenge) : formatter.format(0),
      label: "Retiros",
      delay: 0.1,
    },
    {
      icon: faCoins,
      value: data ? data.cantReferidos || 0 : 0,
      label: "Afiliados",
      delay: 0.3,
    },
  ];

  return (
    <Fade in timeout={1000}>
      <ProfileContainer>
        {/* Decoraciones flotantes */}
        <FloatingDecoration position="top-left" delay={0} />
        <FloatingDecoration position="top-right" delay={2} />
        <FloatingDecoration position="bottom-left" delay={4} />
        <FloatingDecoration position="bottom-right" delay={1} />

        {/* Header del perfil */}
        <Slide in direction="down" timeout={800}>
          <ProfileHeader>
            <ProfileImageContainer>
              <Zoom in timeout={1200} style={{ transitionDelay: "400ms" }}>
                <ProfileImageWrapper>
                  <StyledAvatar src="" alt="Profile Image">
                    <FontAwesomeIcon
                      icon={faUserTie}
                      style={{ fontSize: "60px", color: SECONDARY }}
                    />
                  </StyledAvatar>
                  <StatusBadge>
                    <FontAwesomeIcon
                      icon={faShield}
                      style={{ fontSize: "16px", color: LIGHT }}
                    />
                  </StatusBadge>
                </ProfileImageWrapper>
              </Zoom>
            </ProfileImageContainer>

            <ProfileInfo>
              <ProfileName variant="h3">
                {`${client ? client.firstname : "Usuario"} ${
                  client ? client.lastname : "Trader"
                }`}
              </ProfileName>
              <ProfileEmail variant="h6">
                {client ? client.email : "email@example.com"}
              </ProfileEmail>

              {/* Badges del perfil */}
              <BadgesContainer>
                <ProfileBadge
                  badgeType="verified"
                  label={
                    <Box display="flex" alignItems="center" gap={0.5}>
                      <FontAwesomeIcon
                        icon={faAward}
                        style={{ fontSize: "14px" }}
                      />
                      Verificado
                    </Box>
                  }
                />
                <ProfileBadge
                  badgeType="trader"
                  label={
                    <Box display="flex" alignItems="center" gap={0.5}>
                      <FontAwesomeIcon
                        icon={faChartLine}
                        style={{ fontSize: "14px" }}
                      />
                      Trader
                    </Box>
                  }
                />
                <ProfileBadge
                  badgeType="premium"
                  label={
                    <Box display="flex" alignItems="center" gap={0.5}>
                      <FontAwesomeIcon
                        icon={faGem}
                        style={{ fontSize: "14px" }}
                      />
                      Veltrix Member
                    </Box>
                  }
                />
              </BadgesContainer>
            </ProfileInfo>
          </ProfileHeader>
        </Slide>

        {/* Estadísticas */}
        <StatsContainer>
          <StatsGrid container spacing={3} justifyContent="center">
            {stats.map((stat, index) => (
              <Grid item xs={12} sm={4} md={4} key={index}>
                <StatCard delay={stat.delay}>
                  <StatContent>
                    <StatIcon className="stat-icon">
                      <FontAwesomeIcon icon={stat.icon} />
                    </StatIcon>
                    <StatValue className="stat-value" variant="h3">
                      {stat.value}
                    </StatValue>
                    <StatLabel variant="body2">{stat.label}</StatLabel>
                  </StatContent>
                </StatCard>
              </Grid>
            ))}
          </StatsGrid>
        </StatsContainer>
      </ProfileContainer>
    </Fade>
  );
};

export default ProfileBanner;

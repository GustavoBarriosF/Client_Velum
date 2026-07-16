import {
  Button,
  Grid,
  Typography,
  Card,
  CardContent,
  Box,
  Fade,
  Slide,
  Zoom,
  InputAdornment,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { styled } from "@mui/material/styles";
import CustomFormLabel from "../../forms/theme-elements/CustomFormLabel";
import CustomTextField from "../../forms/theme-elements/CustomTextField";
import Cookies from "js-cookie";
import Loading from "../../myComponents/Loading";
import Swal from "sweetalert2";
import { updateClientController } from "@/controllers/clients.controller";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faTiktok,
  faWhatsapp,
  faTelegram,
  faDiscord,
} from "@fortawesome/free-brands-svg-icons";
import {
  faUsers,
  faShare,
  faSave,
  faHashtag,
} from "@fortawesome/free-solid-svg-icons";

// === PALETA CORPORATIVA VELTRIXFUNDING ===
const PRIMARY = "#122034";
const SECONDARY = "#07ff72";
const DARK = "#262627";
const LIGHT = "#ffffff";

// Styled Components con tema dark VeltrixFunding
const SocialContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.97) 0%, 
    rgba(18, 32, 52, 0.95) 100%)`,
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
    background: `radial-gradient(circle at 20% 30%, rgba(7, 255, 114, 0.06) 0%, transparent 50%),
                 radial-gradient(circle at 80% 70%, rgba(7, 255, 114, 0.04) 0%, transparent 50%)`,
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
    boxShadow: "0 0 18px rgba(7, 255, 114, 0.6)",
  },
}));

const SectionHeader = styled(Box)(({ theme }) => ({
  position: "relative",
  zIndex: 2,
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.16) 0%, 
    rgba(7, 255, 114, 0.08) 100%)`,
  backdropFilter: "blur(20px)",
  padding: theme.spacing(3),
  borderBottom: "1px solid rgba(7, 255, 114, 0.25)",
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, ${LIGHT}, rgba(7, 255, 114, 0.9))`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.2rem",
  lineHeight: 1,
  paddingTop: "2px",
  paddingBottom: "2px",
  textTransform: "uppercase",
  letterSpacing: "1px",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
  overflow: "visible",

  [theme.breakpoints.down("md")]: {
    fontSize: "1.2rem",
  },
}));

const SectionIcon = styled(Box)(({ theme }) => ({
  width: "35px",
  height: "35px",
  borderRadius: "10px",
  background: `linear-gradient(135deg, ${SECONDARY}, rgba(7, 255, 114, 0.7))`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: DARK,
  fontSize: "18px",
  boxShadow: "0 8px 24px rgba(7, 255, 114, 0.35)",
}));

const SocialCard = styled(Card)(({ theme, platform }) => {
  const platformColors = {
    facebook: {
      primary: "#1877F2",
      secondary: "#42A5F5",
      bg: "rgba(24, 119, 242, 0.1)",
      border: "rgba(24, 119, 242, 0.3)",
    },
    instagram: {
      primary: "#E4405F",
      secondary: "#F06292",
      bg: "rgba(228, 64, 95, 0.1)",
      border: "rgba(228, 64, 95, 0.3)",
    },
    discord: {
      primary: "#5865F2",
      secondary: "#7289DA",
      bg: "rgba(88, 101, 242, 0.1)",
      border: "rgba(88, 101, 242, 0.3)",
    },
    whatsapp: {
      primary: "#25D366",
      secondary: "#4CAF50",
      bg: "rgba(37, 211, 102, 0.1)",
      border: "rgba(37, 211, 102, 0.3)",
    },
    tiktok: {
      primary: "#000000",
      secondary: "#FE2C55",
      bg: "rgba(254, 44, 85, 0.1)",
      border: "rgba(254, 44, 85, 0.3)",
    },
    telegram: {
      primary: "#0088CC",
      secondary: "#29B6F6",
      bg: "rgba(0, 136, 204, 0.1)",
      border: "rgba(0, 136, 204, 0.3)",
    },
  };

  const colors = platformColors[platform] || platformColors.facebook;

  return {
    background: `linear-gradient(145deg, 
      rgba(7, 255, 114, 0.04) 0%, 
      ${colors.bg} 100%)`,
    backdropFilter: "blur(20px)",
    border: `1px solid ${colors.border}`,
    borderRadius: "20px",
    marginBottom: theme.spacing(3),
    position: "relative",
    zIndex: 2,
    overflow: "hidden",
    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: `
      0 8px 32px rgba(0, 0, 0, 0.25),
      0 4px 16px ${colors.bg},
      inset 0 1px 0 rgba(7, 255, 114, 0.14)
    `,

    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "3px",
      background: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary})`,
      borderRadius: "20px 20px 0 0",
    },

    "&:hover": {
      transform: "translateY(-4px)",
      borderColor: colors.primary,
      boxShadow: `
        0 16px 40px rgba(0, 0, 0, 0.35),
        0 8px 24px ${colors.bg},
        inset 0 1px 0 rgba(7, 255, 114, 0.2)
      `,

      "& .platform-icon": {
        transform: "scale(1.2) rotate(5deg)",
        color: colors.primary,
      },
    },
  };
});

const SocialCardContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(3),
  position: "relative",
  zIndex: 1,
}));

const PlatformHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
  marginBottom: theme.spacing(2),
}));

const PlatformIcon = styled(Box)(({ theme, platform }) => {
  const platformColors = {
    facebook: "#1877F2",
    instagram: "#E4405F",
    discord: "#5865F2",
    whatsapp: "#25D366",
    tiktok: "#FE2C55",
    telegram: "#0088CC",
  };

  const color = platformColors[platform] || SECONDARY;

  return {
    width: "50px",
    height: "50px",
    borderRadius: "12px",
    background: `linear-gradient(135deg, ${color}20, ${color}10)`,
    border: `1px solid ${color}40`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "24px",
    color: color,
    transition: "all 0.3s ease",
  };
});

const PlatformTitle = styled(Typography)(({ theme, platform }) => {
  const platformColors = {
    facebook: "#1877F2",
    instagram: "#E4405F",
    discord: "#5865F2",
    whatsapp: "#25D366",
    tiktok: "#FE2C55",
    telegram: "#0088CC",
  };

  const color = platformColors[platform] || SECONDARY;

  return {
    color: LIGHT,
    fontWeight: 700,
    fontSize: "1.25rem",
    textTransform: "capitalize",

    "&::after": {
      content: '""',
      display: "block",
      width: "40px",
      height: "2px",
      background: color,
      marginTop: theme.spacing(0.5),
      borderRadius: "1px",
    },
  };
});

const StyledFormLabel = styled(CustomFormLabel)(({ theme }) => ({
  color: LIGHT,
  fontWeight: 600,
  fontSize: "0.875rem",
  marginBottom: theme.spacing(1),
  textTransform: "uppercase",
  letterSpacing: "0.5px",
}));

const StyledTextField = styled(CustomTextField)(({ theme, platform }) => {
  const platformColors = {
    facebook: "#1877F2",
    instagram: "#E4405F",
    discord: "#5865F2",
    whatsapp: "#25D366",
    tiktok: "#FE2C55",
    telegram: "#0088CC",
  };

  const color = platformColors[platform] || SECONDARY;

  return {
    "& .MuiOutlinedInput-root": {
      backgroundColor: "rgba(7, 255, 114, 0.03)",
      border: `1px solid ${color}30`,
      borderRadius: "12px",
      transition: "all 0.3s ease",

      "& fieldset": {
        border: "none",
      },

      "& input": {
        color: `${LIGHT} !important`,
        "&::placeholder": {
          color: "rgba(247, 247, 247, 0.6) !important",
          opacity: 1,
        },
      },

      "&:hover": {
        backgroundColor: `${color}08`,
        borderColor: `${color}50`,
        transform: "translateY(-1px)",
        boxShadow: `0 4px 12px ${color}20`,
      },

      "&.Mui-focused": {
        backgroundColor: `${color}10`,
        borderColor: color,
        boxShadow: `0 0 0 3px ${color}30`,
        transform: "translateY(-2px)",
      },
    },

    "& .MuiInputLabel-root": {
      color: LIGHT,
      opacity: 0.8,
      "&.Mui-focused": {
        color: color,
      },
    },

    "& .MuiInputAdornment-root": {
      "& .platform-icon": {
        color: color,
        fontSize: "20px",
      },
    },
  };
});

const ActionButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, ${SECONDARY} 0%, rgba(7, 255, 114, 0.8) 100%)`,
  color: DARK,
  fontWeight: 700,
  fontSize: "1rem",
  textTransform: "none",
  borderRadius: "12px",
  padding: theme.spacing(1.5, 4),
  minWidth: "200px",
  boxShadow: "0 8px 24px rgba(7, 255, 114, 0.4)",
  transition: "all 0.3s ease",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),

  "&:hover": {
    background: `linear-gradient(135deg, rgba(7, 255, 114, 0.85) 0%, ${SECONDARY} 100%)`,
    transform: "translateY(-3px)",
    boxShadow: "0 12px 32px rgba(7, 255, 114, 0.6)",
  },

  "&:active": {
    transform: "translateY(-1px)",
  },
}));

// Configuración personalizada para SweetAlert2 - TEMA DARK
const swalConfig = {
  customClass: {
    popup: "custom-swal-popup-dark",
    title: "custom-swal-title-dark",
    content: "custom-swal-content-dark",
    confirmButton: "custom-swal-confirm-dark",
  },
  buttonsStyling: false,
};

// Inyectar estilos CSS personalizados para SweetAlert2 - TEMA DARK
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    .custom-swal-popup-dark {
      border-radius: 16px !important;
      background: ${PRIMARY} !important;
      border: 1px solid rgba(7, 255, 114, 0.4) !important;
      font-family: inherit !important;
    }
    .custom-swal-title-dark {
      color: ${LIGHT} !important;
      font-weight: 600 !important;
    }
    .custom-swal-content-dark {
      color: ${LIGHT} !important;
    }
    .custom-swal-confirm-dark {
      background: linear-gradient(135deg, ${SECONDARY} 0%, rgba(7, 255, 114, 0.8) 100%) !important;
      color: ${DARK} !important;
      border: none !important;
      border-radius: 8px !important;
      padding: 10px 20px !important;
      font-weight: 600 !important;
    }
  `;
  document.head.appendChild(style);
}

export default function SocialNetworks({ data, callBack }) {
  const token = Cookies.get("token");
  const [processing, setProcessing] = useState(false);
  const [dataProfile, setDataProfile] = useState({
    firstname: "",
    lastname: "",
    dni: "",
    birthdate: "",
    address: "",
    address2: "",
    city: "",
    flag: "",
    zipcode: "",
    country: "",
    facebook: "",
    instagram: "",
    tiktok: "",
    whatsapp: "",
    telegram: "",
    discord: "",
    countrycode: "",
    phone: "",
    userId: "",
    username: "",
    email: "",
    termcondition: false,
    namecorrect: false,
    nouscitizen: false,
    status: "",
    kyc: false,
  });

  const socialPlatforms = [
    {
      key: "facebook",
      name: "Facebook",
      icon: faFacebook,
      placeholder: "https://facebook.com/tu-perfil",
      prefix: "@",
    },
    {
      key: "instagram",
      name: "Instagram",
      icon: faInstagram,
      placeholder: "https://instagram.com/tu-perfil",
      prefix: "@",
    },
    {
      key: "discord",
      name: "Discord",
      icon: faDiscord,
      placeholder: "tu-usuario#1234",
      prefix: "#",
    },
    {
      key: "whatsapp",
      name: "WhatsApp",
      icon: faWhatsapp,
      placeholder: "+1 234 567 8901",
      prefix: "+",
    },
    {
      key: "tiktok",
      name: "TikTok",
      icon: faTiktok,
      placeholder: "https://tiktok.com/@tu-perfil",
      prefix: "@",
    },
    {
      key: "telegram",
      name: "Telegram",
      icon: faTelegram,
      placeholder: "https://t.me/tu-usuario",
      prefix: "@",
    },
  ];

  const updateProfileClient = async () => {
    setProcessing(true);
    const result = await updateClientController(
      data._id,
      {
        facebook: dataProfile.facebook,
        instagram: dataProfile.instagram,
        tiktok: dataProfile.tiktok,
        whatsapp: dataProfile.whatsapp,
        telegram: dataProfile.telegram,
        discord: dataProfile.discord,
      },
      token
    );
    if (result) {
      callBack();
      Swal.fire({
        ...swalConfig,
        text: "Redes sociales actualizadas con éxito",
        icon: "success",
        showConfirmButton: false,
        timer: 2000,
      });
    }

    setProcessing(false);
  };

  useEffect(() => {
    if (data) {
      setDataProfile(data);
    }
  }, [data]);

  return (
    <>
      <Loading show={processing} />
      <Fade in timeout={1000}>
        <SocialContainer>
          {/* Header */}
          <SectionHeader>
            <SectionTitle variant="h4">
              <SectionIcon>
                <FontAwesomeIcon icon={faShare} />
              </SectionIcon>
              Redes Sociales
            </SectionTitle>
          </SectionHeader>

          <Box sx={{ p: 3, position: "relative", zIndex: 2 }}>
            <Grid container spacing={3}>
              {socialPlatforms.map((platform, index) => (
                <Grid item xs={12} sm={6} key={platform.key}>
                  <Slide
                    in
                    direction="up"
                    timeout={800}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <SocialCard platform={platform.key}>
                      <SocialCardContent>
                        <PlatformHeader>
                          <PlatformIcon
                            platform={platform.key}
                            className="platform-icon"
                          >
                            <FontAwesomeIcon icon={platform.icon} />
                          </PlatformIcon>
                          <PlatformTitle variant="h6" platform={platform.key}>
                            {platform.name}
                          </PlatformTitle>
                        </PlatformHeader>

                        <StyledFormLabel htmlFor={`fs-${platform.key}`}>
                          Perfil de {platform.name}
                        </StyledFormLabel>
                        <StyledTextField
                          id={`fs-${platform.key}`}
                          placeholder={platform.placeholder}
                          fullWidth
                          platform={platform.key}
                          value={dataProfile[platform.key]}
                          onChange={(e) => {
                            setDataProfile({
                              ...dataProfile,
                              [platform.key]: e.target.value,
                            });
                          }}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <FontAwesomeIcon
                                  icon={platform.icon}
                                  className="platform-icon"
                                />
                              </InputAdornment>
                            ),
                          }}
                        />
                      </SocialCardContent>
                    </SocialCard>
                  </Slide>
                </Grid>
              ))}
            </Grid>

            {/* Botón de Guardar */}
            <Zoom in timeout={1200} style={{ transitionDelay: "600ms" }}>
              <Box display="flex" justifyContent="center" mt={4}>
                <ActionButton variant="contained" onClick={updateProfileClient}>
                  <FontAwesomeIcon icon={faSave} style={{ fontSize: "16px" }} />
                  Guardar Redes Sociales
                </ActionButton>
              </Box>
            </Zoom>
          </Box>
        </SocialContainer>
      </Fade>
    </>
  );
}

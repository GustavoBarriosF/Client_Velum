import React from "react";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { useSelector, useDispatch } from "react-redux";
import { setLanguage } from "@/store/customizer/CustomizerSlice";
import { Stack, Box } from "@mui/system";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";

const Languages = [
  {
    flagname: "Español (LA)",
    icon: "/images/flag/mundo.png",
    value: "es",
  },
  // {
  //   flagname: "English (USA)",
  //   icon: "/images/flag/estados-unidos.png",
  //   value: "en",
  // },
  // {
  //   flagname: "中国人 (Chinese)",
  //   icon: "/images/flag/icon-flag-cn.svg",
  //   value: "ch",
  // },
  // {
  //   flagname: "français (French)",
  //   icon: "/images/flag/icon-flag-fr.svg",
  //   value: "fr",
  // },
  // {
  //   flagname: "عربي (Arabic)",
  //   icon: "/images/flag/icon-flag-sa.svg",
  //   value: "ar",
  // },
];

// Styled Components con paleta Veltrix Funding - DARK THEME
const LanguageButton = styled(IconButton)(({ theme }) => ({
  padding: "10px",
  borderRadius: "14px",
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  background: `linear-gradient(135deg, 
    rgba(228, 188, 85, 0.08) 0%, 
    rgba(177, 129, 36, 0.04) 100%)`,
  border: "1px solid rgba(228, 188, 85, 0.2)",
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: "-100%",
    width: "100%",
    height: "100%",
    background: `linear-gradient(90deg, 
      transparent 0%, 
      rgba(228, 188, 85, 0.2) 50%, 
      transparent 100%)`,
    transition: "left 0.6s ease",
  },
  "&:hover": {
    background: `linear-gradient(135deg, 
      rgba(228, 188, 85, 0.15) 0%, 
      rgba(177, 129, 36, 0.08) 100%)`,
    transform: "translateY(-2px) scale(1.05)",
    boxShadow: "0 6px 20px rgba(228, 188, 85, 0.3)",
    borderColor: "rgba(228, 188, 85, 0.4)",
    "&::before": {
      left: "100%",
    },
    "& .flag-icon": {
      transform: "scale(1.1) rotate(5deg)",
    },
  },
  "&.active": {
    background: `linear-gradient(135deg, 
      rgba(228, 188, 85, 0.2) 0%, 
      rgba(177, 129, 36, 0.1) 100%)`,
    borderColor: "#e4bc55",
    transform: "scale(1.02)",
    boxShadow: "0 4px 15px rgba(228, 188, 85, 0.25)",
  },
}));

const StyledMenu = styled(Menu)(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: "20px",
    background: `linear-gradient(145deg, 
      rgba(12, 9, 1, 0.98) 0%, 
      rgba(12, 9, 1, 0.95) 100%)`,
    backdropFilter: "blur(30px)",
    border: "1px solid rgba(228, 188, 85, 0.25)",
    boxShadow: `
      0 20px 60px rgba(0, 0, 0, 0.5),
      0 8px 30px rgba(228, 188, 85, 0.08),
      inset 0 1px 0 rgba(228, 188, 85, 0.1)
    `,
    minWidth: "280px",
    maxWidth: "320px",
    position: "relative",
    overflow: "hidden",
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "4px",
      background: `linear-gradient(90deg, 
        transparent 0%,
        #e4bc55 25%, 
        #b18124 50%, 
        #e4bc55 75%,
        transparent 100%)`,
      opacity: 0.9,
    },
    "&::after": {
      content: '""',
      position: "absolute",
      top: 4,
      left: 0,
      right: 0,
      bottom: 0,
      background: `radial-gradient(ellipse at top, 
        rgba(228, 188, 85, 0.03) 0%, 
        transparent 60%)`,
      pointerEvents: "none",
    },
  },
}));

const LanguageMenuItem = styled(MenuItem)(({ theme }) => ({
  padding: theme.spacing(2, 2.5),
  margin: theme.spacing(0.5, 2),
  borderRadius: "14px",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  cursor: "pointer",
  position: "relative",
  overflow: "hidden",
  border: "1px solid transparent",
  "&::before": {
    content: '""',
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: "0px",
    background: `linear-gradient(135deg, #e4bc55, #b18124)`,
    transition: "width 0.3s ease",
    borderRadius: "0 12px 12px 0",
  },
  "&:hover": {
    background: `linear-gradient(135deg, 
      rgba(228, 188, 85, 0.12) 0%, 
      rgba(177, 129, 36, 0.06) 100%)`,
    transform: "translateX(6px) scale(1.02)",
    borderColor: "rgba(228, 188, 85, 0.3)",
    boxShadow: "0 4px 15px rgba(228, 188, 85, 0.2)",
    "&::before": {
      width: "4px",
    },
    "& .flag-avatar": {
      transform: "scale(1.15) rotate(5deg)",
      boxShadow: "0 6px 20px rgba(228, 188, 85, 0.4)",
      borderColor: "#e4bc55",
    },
    "& .language-name": {
      color: "#e4bc55",
      fontWeight: 700,
      transform: "translateX(2px)",
    },
  },
  "&.selected": {
    background: `linear-gradient(135deg, 
      rgba(228, 188, 85, 0.18) 0%, 
      rgba(177, 129, 36, 0.09) 100%)`,
    borderColor: "rgba(228, 188, 85, 0.4)",
    transform: "scale(1.02)",
    "&::before": {
      width: "4px",
    },
    "& .language-name": {
      color: "#e4bc55",
      fontWeight: 800,
    },
    "& .flag-avatar": {
      border: "2px solid #e4bc55",
      boxShadow: "0 4px 15px rgba(228, 188, 85, 0.3)",
    },
    "& .selected-indicator": {
      opacity: 1,
      transform: "scale(1)",
    },
  },
}));

const FlagAvatar = styled(Avatar)(({ theme }) => ({
  width: 28,
  height: 28,
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  border: "2px solid rgba(228, 188, 85, 0.3)",
  position: "relative",
  "&::before": {
    content: '""',
    position: "absolute",
    top: -3,
    left: -3,
    right: -3,
    bottom: -3,
    borderRadius: "50%",
    background: `linear-gradient(45deg, 
      #e4bc55 0%, 
      #b18124 25%,
      #e4bc55 50%,
      #b18124 75%,
      #e4bc55 100%)`,
    zIndex: -1,
    opacity: 0,
    transition: "opacity 0.3s ease",
  },
  "&:hover": {
    transform: "scale(1.15) rotate(5deg)",
    "&::before": {
      opacity: 0.3,
    },
  },
}));

const LanguageName = styled(Typography)(({ theme }) => ({
  color: "#f7f7f7", // Cambiado a texto claro
  fontWeight: 600,
  fontSize: "0.95rem",
  transition: "all 0.3s ease",
  letterSpacing: "0.25px",
}));

const MenuHeader = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3, 3, 2, 3),
  background: `linear-gradient(135deg, 
    rgba(228, 188, 85, 0.08) 0%, 
    rgba(177, 129, 36, 0.04) 100%)`,
  borderBottom: "1px solid rgba(228, 188, 85, 0.15)",
  position: "relative",
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: 0,
    left: "50%",
    transform: "translateX(-50%)",
    width: "60px",
    height: "2px",
    background: `linear-gradient(90deg, 
      transparent 0%, 
      #e4bc55 50%, 
      transparent 100%)`,
  },
}));

const MenuTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #e4bc55 0%, #b18124 70%, #e4bc55 100%)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 800,
  fontSize: "1.1rem",
  textAlign: "center",
  letterSpacing: "0.5px",
  marginBottom: theme.spacing(0.5),
  position: "relative",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(1),
  width: "100%",
}));

const SelectedIndicator = styled(Box)(({ theme }) => ({
  width: 10,
  height: 10,
  borderRadius: "50%",
  background: `linear-gradient(135deg, #e4bc55, #b18124)`,
  boxShadow:
    "0 0 12px rgba(228, 188, 85, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.3)",
  opacity: 0,
  transform: "scale(0.5)",
  transition: "all 0.3s ease",
  position: "relative",
  "&::before": {
    content: '""',
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "4px",
    height: "4px",
    borderRadius: "50%",
    background: "rgba(255, 255, 255, 0.8)",
  },
}));

const Language = () => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const dispatch = useDispatch();
  const open = Boolean(anchorEl);
  const customizer = useSelector((state) => state.customizer);
  const currentLang =
    Languages.find((_lang) => _lang.value === customizer.isLanguage) ||
    Languages[0];
  const { i18n } = useTranslation();

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLanguageChange = (languageValue) => {
    dispatch(setLanguage(languageValue));
    i18n.changeLanguage(languageValue);
    handleClose();
  };

  useEffect(() => {
    i18n.changeLanguage(customizer.isLanguage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <LanguageButton
        aria-label="seleccionar idioma"
        id="language-button"
        aria-controls={open ? "language-menu" : undefined}
        aria-expanded={open ? "true" : undefined}
        aria-haspopup="true"
        onClick={handleClick}
        className={open ? "active" : ""}
      >
        <FlagAvatar
          src={currentLang.icon}
          alt={currentLang.value}
          className="flag-icon"
        />
      </LanguageButton>

      <StyledMenu
        id="language-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
      >
        <MenuHeader>
          <MenuTitle>🌐 Seleccionar Idioma</MenuTitle>
        </MenuHeader>

        {Languages.map((option, index) => (
          <LanguageMenuItem
            key={index}
            onClick={() => handleLanguageChange(option.value)}
            className={option.value === customizer.isLanguage ? "selected" : ""}
          >
            <Stack
              direction="row"
              spacing={2}
              alignItems="center"
              sx={{ width: "100%" }}
            >
              <FlagAvatar
                src={option.icon}
                alt={option.icon}
                className="flag-avatar"
              />
              <LanguageName className="language-name" sx={{ flex: 1 }}>
                {option.flagname}
              </LanguageName>
              <SelectedIndicator
                className="selected-indicator"
                sx={{
                  opacity: option.value === customizer.isLanguage ? 1 : 0,
                  transform:
                    option.value === customizer.isLanguage
                      ? "scale(1)"
                      : "scale(0.5)",
                }}
              />
            </Stack>
          </LanguageMenuItem>
        ))}
      </StyledMenu>
    </>
  );
};

export default Language;

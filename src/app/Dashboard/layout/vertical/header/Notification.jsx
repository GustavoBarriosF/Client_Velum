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
    flagname: "English (UK)",
    icon: "/images/flag/icon-flag-en.svg",
    value: "en",
  },
  {
    flagname: "中国人 (Chinese)",
    icon: "/images/flag/icon-flag-cn.svg",
    value: "ch",
  },
  {
    flagname: "français (French)",
    icon: "/images/flag/icon-flag-fr.svg",
    value: "fr",
  },
  {
    flagname: "عربي (Arabic)",
    icon: "/images/flag/icon-flag-sa.svg",
    value: "ar",
  },
];

// Styled Components con paleta Veltrix Funding
const LanguageButton = styled(IconButton)(({ theme }) => ({
  padding: "8px",
  borderRadius: "12px",
  transition: "all 0.3s ease",
  background: "rgba(228, 188, 85, 0.08)",
  border: "1px solid rgba(228, 188, 85, 0.2)",
  "&:hover": {
    background: "rgba(228, 188, 85, 0.15)",
    transform: "translateY(-1px)",
    boxShadow: "0 4px 12px rgba(228, 188, 85, 0.3)",
    borderColor: "rgba(228, 188, 85, 0.4)",
  },
  "&.active": {
    background: "rgba(228, 188, 85, 0.2)",
    borderColor: "#e4bc55",
  },
}));

const StyledMenu = styled(Menu)(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: "16px",
    background: `linear-gradient(145deg, 
      rgba(255, 255, 255, 0.95) 0%, 
      rgba(247, 247, 247, 0.9) 100%)`,
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(228, 188, 85, 0.2)",
    boxShadow: `
      0 12px 40px rgba(228, 188, 85, 0.15),
      0 6px 20px rgba(0, 0, 0, 0.08),
      inset 0 1px 0 rgba(255, 255, 255, 0.8)
    `,
    minWidth: "220px",
    position: "relative",
    overflow: "hidden",
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "3px",
      background: `linear-gradient(90deg, 
        #e4bc55 0%, 
        #b18124 50%, 
        #e4bc55 100%)`,
      opacity: 0.8,
    },
  },
}));

const LanguageMenuItem = styled(MenuItem)(({ theme }) => ({
  padding: theme.spacing(1.5, 2),
  margin: theme.spacing(0.5, 1),
  borderRadius: "10px",
  transition: "all 0.3s ease",
  cursor: "pointer",
  "&:hover": {
    background: "rgba(228, 188, 85, 0.1)",
    transform: "translateX(4px)",
    "& .flag-avatar": {
      transform: "scale(1.1)",
      boxShadow: "0 4px 12px rgba(228, 188, 85, 0.4)",
    },
    "& .language-name": {
      color: "#b18124",
      fontWeight: 600,
    },
  },
  "&.selected": {
    background: "rgba(228, 188, 85, 0.15)",
    "& .language-name": {
      color: "#b18124",
      fontWeight: 700,
    },
    "& .flag-avatar": {
      border: "2px solid #e4bc55",
    },
  },
}));

const FlagAvatar = styled(Avatar)(({ theme }) => ({
  width: 24,
  height: 24,
  transition: "all 0.3s ease",
  border: "1px solid rgba(228, 188, 85, 0.3)",
  "&:hover": {
    transform: "scale(1.1)",
  },
}));

const LanguageName = styled(Typography)(({ theme }) => ({
  color: "#0c0901",
  fontWeight: 500,
  fontSize: "0.875rem",
  transition: "all 0.3s ease",
}));

const MenuHeader = styled(Box)(({ theme }) => ({
  padding: theme.spacing(1, 2, 0.5, 2),
  borderBottom: "1px solid rgba(228, 188, 85, 0.2)",
  marginBottom: theme.spacing(0.5),
}));

const MenuTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, #e4bc55, #b18124)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "0.875rem",
  textAlign: "center",
  marginBottom: theme.spacing(1),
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
        <FlagAvatar src={currentLang.icon} alt={currentLang.value} />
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
            <Stack direction="row" spacing={1.5} alignItems="center">
              <FlagAvatar
                src={option.icon}
                alt={option.icon}
                className="flag-avatar"
              />
              <LanguageName className="language-name">
                {option.flagname}
              </LanguageName>
              {option.value === customizer.isLanguage && (
                <Box
                  sx={{
                    ml: "auto",
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#e4bc55",
                    boxShadow: "0 0 8px rgba(228, 188, 85, 0.6)",
                  }}
                />
              )}
            </Stack>
          </LanguageMenuItem>
        ))}
      </StyledMenu>
    </>
  );
};

export default Language;

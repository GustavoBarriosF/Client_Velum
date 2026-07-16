import React, { useState } from "react";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { Fade, Slide, Zoom, CircularProgress } from "@mui/material";
import * as dropdownData from "./data";

import { IconMail, IconLogout, IconUser } from "@tabler/icons-react";
import { Stack } from "@mui/system";
import { logout } from "@/controllers/users.controller";
import { useClient } from "@/hooks/useClient";
import { useUser } from "@/hooks/useUser";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

const COLORS = {
  primary: "#122034",
  secondary: "#07ff72",
  dark: "#262627",
  light: "#ffffff",
};

const ProfileIconButton = styled(IconButton)(({ theme }) => ({
  padding: "6px !important",
  borderRadius: "50% !important",
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1) !important",
  border: "2px solid transparent !important",
  backgroundColor: "rgba(7, 255, 114, 0.12) !important",
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: "50%",
    background: `conic-gradient(from 0deg,
      transparent 0deg,
      rgba(7, 255, 114, 0.4) 90deg,
      transparent 180deg,
      rgba(7, 255, 114, 0.4) 270deg,
      transparent 360deg)`,
    opacity: 0,
    transition: "all 0.4s ease",
    animation: "rotate 3s linear infinite paused",
  },
  "&:hover": {
    borderColor: `${COLORS.secondary} !important`,
    transform: "scale(1.08) !important",
    boxShadow: "0 8px 25px rgba(7, 255, 114, 0.45) !important",
    backgroundColor: "rgba(7, 255, 114, 0.22) !important",
    "&::before": {
      opacity: 1,
      animationPlayState: "running",
    },
  },
  "&.active": {
    borderColor: `${COLORS.secondary} !important`,
    backgroundColor: "rgba(7, 255, 114, 0.25) !important",
    transform: "scale(1.05) !important",
    "&::before": {
      opacity: 1,
      animationPlayState: "running",
    },
  },
  "@keyframes rotate": {
    "0%": { transform: "rotate(0deg)" },
    "100%": { transform: "rotate(360deg)" },
  },
}));

const StyledMenu = styled(Menu)(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: "20px !important",
    background: `linear-gradient(145deg,
      ${COLORS.primary} 0%,
      ${COLORS.dark} 100%) !important`,
    backdropFilter: "blur(30px) !important",
    border: `2px solid rgba(7, 255, 114, 0.35) !important`,
    boxShadow: `
      0 20px 60px rgba(0, 0, 0, 0.7),
      0 10px 30px rgba(7, 255, 114, 0.2),
      inset 0 2px 0 rgba(255,255,255,0.05)
    !important`,
    padding: "0 !important",
    minWidth: "320px !important",
    width: "90vw !important",
    maxWidth: "420px !important",
    position: "relative",
    overflow: "hidden",
    color: `${COLORS.light} !important`,
    [theme.breakpoints.down("sm")]: {
      minWidth: "280px !important",
      width: "95vw !important",
      maxWidth: "350px !important",
      borderRadius: "16px !important",
    },
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "4px",
      background: `linear-gradient(90deg,
        transparent 0%,
        ${COLORS.secondary} 20%,
        ${COLORS.light} 50%,
        ${COLORS.secondary} 80%,
        transparent 100%)`,
      animation: "shimmer 3s ease-in-out infinite",
    },
    "&::after": {
      content: '""',
      position: "absolute",
      top: 4,
      left: 0,
      right: 0,
      bottom: 0,
      background: `radial-gradient(ellipse at top,
        rgba(7, 255, 114, 0.15) 0%,
        transparent 70%)`,
      pointerEvents: "none",
    },
    "@keyframes shimmer": {
      "0%, 100%": { backgroundPosition: "0% 50%" },
      "50%": { backgroundPosition: "100% 50%" },
    },
  },
  "& .MuiList-root": {
    padding: "0 !important",
    backgroundColor: "transparent !important",
  },
  "& .MuiMenuItem-root": {
    backgroundColor: "transparent !important",
    color: `${COLORS.light} !important`,
  },
}));

const ProfileHeader = styled(Box)(({ theme }) => ({
  padding: "24px 20px 20px 20px !important",
  background: `linear-gradient(135deg,
    rgba(7, 255, 114, 0.25) 0%,
    rgba(7, 255, 114, 0.05) 100%) !important`,
  borderBottom: `1px solid rgba(7, 255, 114, 0.35) !important`,
  textAlign: "center !important",
  position: "relative",
  "&::before": {
    content: '""',
    position: "absolute",
    bottom: 0,
    left: "50%",
    transform: "translateX(-50%)",
    width: "80px",
    height: "2px",
    background: `linear-gradient(90deg,
      transparent 0%,
      ${COLORS.secondary} 50%,
      transparent 100%)`,
    borderRadius: "1px",
  },
}));

const ProfileTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg,
    ${COLORS.light} 0%,
    ${COLORS.secondary} 50%,
    ${COLORS.light} 100%) !important`,
  backgroundClip: "text !important",
  WebkitBackgroundClip: "text !important",
  WebkitTextFillColor: "transparent !important",
  fontWeight: "800 !important",
  fontSize: "1.4rem !important",
  letterSpacing: "0.6px !important",
  marginBottom: "6px !important",
  display: "inline-flex !important",
  alignItems: "center !important",
  gap: "6px !important",
  animation: "textShine 4s ease-in-out infinite",
  backgroundSize: "200% 200%",
  "@keyframes textShine": {
    "0%, 100%": { backgroundPosition: "0% 50%" },
    "50%": { backgroundPosition: "100% 50%" },
  },
}));

const UserInfoContainer = styled(Box)(({ theme }) => ({
  padding: "20px !important",
  background: `linear-gradient(135deg,
    rgba(7, 255, 114, 0.14) 0%,
    rgba(7, 255, 114, 0.06) 100%) !important`,
  borderRadius: "16px !important",
  margin: "0 16px 16px 16px !important",
  border: `1px solid rgba(7, 255, 114, 0.35) !important`,
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "1.5px",
    background: `linear-gradient(90deg,
      transparent 0%,
      rgba(7, 255, 114, 0.9) 50%,
      transparent 100%)`,
  },
}));

const UserAvatar = styled(Avatar)(({ theme }) => ({
  width: "80px !important",
  height: "80px !important",
  border: `3px solid rgba(7, 255, 114, 0.5) !important`,
  transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1) !important",
  position: "relative",
  margin: "0 auto !important",
  "&::before": {
    content: '""',
    position: "absolute",
    top: -6,
    left: -6,
    right: -6,
    bottom: -6,
    borderRadius: "50%",
    background: `conic-gradient(from 0deg,
      ${COLORS.secondary} 0deg,
      ${COLORS.light} 180deg,
      ${COLORS.secondary} 360deg)`,
    zIndex: -1,
    opacity: 0,
    transition: "all 0.4s ease",
    animation: "avatarRotate 4s linear infinite paused",
  },
  "&:hover": {
    borderColor: `${COLORS.secondary} !important`,
    transform: "scale(1.08) !important",
    boxShadow: "0 10px 30px rgba(7, 255, 114, 0.6) !important",
    "&::before": {
      opacity: 1,
      animationPlayState: "running",
    },
  },
  "@keyframes avatarRotate": {
    "0%": { transform: "rotate(0deg)" },
    "100%": { transform: "rotate(360deg)" },
  },
}));

const UserName = styled(Typography)(({ theme }) => ({
  fontWeight: "800 !important",
  fontSize: "1.25rem !important",
  color: `${COLORS.light} !important`,
  marginBottom: "8px !important",
  textAlign: "center !important",
  letterSpacing: "0.4px !important",
  position: "relative",
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: -4,
    left: "50%",
    transform: "translateX(-50%)",
    width: "40px",
    height: "1.5px",
    background: `linear-gradient(90deg, transparent, ${COLORS.secondary}, transparent)`,
    borderRadius: "1px",
  },
}));

const UserEmail = styled(Typography)(({ theme }) => ({
  color: `${COLORS.light} !important`,
  opacity: "0.9 !important",
  fontSize: "0.9rem !important",
  display: "flex !important",
  alignItems: "center !important",
  justifyContent: "center !important",
  gap: "8px !important",
  fontWeight: "500 !important",
  backgroundColor: "rgba(7, 255, 114, 0.12) !important",
  padding: "8px 16px !important",
  borderRadius: "20px !important",
  border: `1px solid rgba(7, 255, 114, 0.4) !important`,
  position: "relative",
  overflow: "hidden",
}));

const ProfileMenuItem = styled(Box)(({ theme }) => ({
  padding: "16px 20px !important",
  borderRadius: "16px !important",
  margin: "4px 16px !important",
  cursor: "pointer !important",
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: "0px",
    background: `linear-gradient(135deg, ${COLORS.secondary}, ${COLORS.light})`,
    transition: "width 0.4s ease",
    borderRadius: "0 8px 8px 0",
  },
  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(7, 255, 114, 0.08)",
    opacity: 0,
    transition: "opacity 0.4s ease",
    borderRadius: "16px",
  },
  "&:hover": {
    transform: "translateX(8px) translateY(-1px) !important",
    boxShadow: "0 6px 20px rgba(7, 255, 114, 0.3) !important",
    "&::before": {
      width: "4px",
    },
    "&::after": {
      opacity: 1,
    },
    "& .profile-icon": {
      background: `linear-gradient(135deg, ${COLORS.secondary}, ${COLORS.light}) !important`,
      color: COLORS.primary,
      transform: "scale(1.1) rotate(6deg) !important",
      boxShadow: "0 6px 20px rgba(7, 255, 114, 0.5) !important",
    },
    "& .profile-title": {
      color: COLORS.secondary + " !important",
      fontWeight: "700 !important",
      transform: "translateX(3px) !important",
    },
    "& .profile-subtitle": {
      color: COLORS.light + " !important",
      opacity: "1 !important",
      transform: "translateX(3px) !important",
    },
  },
}));

const ProfileIcon = styled(Box)(({ theme }) => ({
  width: "48px !important",
  height: "48px !important",
  borderRadius: "14px !important",
  background: `linear-gradient(135deg,
    rgba(7, 255, 114, 0.2) 0%,
    rgba(7, 255, 114, 0.06) 100%) !important`,
  display: "flex !important",
  alignItems: "center !important",
  justifyContent: "center !important",
  border: `2px solid rgba(7, 255, 114, 0.45) !important`,
  position: "relative",
}));

const LogoutButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, ${COLORS.secondary} 0%, ${COLORS.light} 100%) !important`,
  color: `${COLORS.primary} !important`,
  fontWeight: "700 !important",
  fontSize: "1rem !important",
  borderRadius: "16px !important",
  padding: "12px 24px !important",
  textTransform: "none !important",
  border: "none !important",
  transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1) !important",
  boxShadow: "0 6px 20px rgba(7, 255, 114, 0.45) !important",
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: "-100%",
    width: "100%",
    height: "100%",
    background:
      "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
    transition: "left 0.8s ease",
  },
  "&:hover": {
    transform: "translateY(-3px) scale(1.02) !important",
    boxShadow: "0 8px 25px rgba(7, 255, 114, 0.7) !important",
    "&::before": {
      left: "100%",
    },
  },
}));

const LoadingContainer = styled(Box)(() => ({
  display: "flex !important",
  alignItems: "center !important",
  gap: "12px !important",
  padding: "6px !important",
  color: `${COLORS.light} !important`,
}));

const StyledDivider = styled(Divider)(() => ({
  margin: "0 16px 12px 16px !important",
  background: `linear-gradient(90deg,
    transparent 0%,
    rgba(7, 255, 114, 0.6) 50%,
    transparent 100%) !important`,
  height: "1.5px !important",
  border: "none !important",
}));

const Profile = () => {
  const { client, loading } = useClient();
  const idUser = useUser();
  const router = useRouter();
  const token = Cookies.get("token");
  const [anchorEl2, setAnchorEl2] = useState(null);
  const [showContent, setShowContent] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleClick2 = (event) => {
    setAnchorEl2(event.currentTarget);
    setTimeout(() => setShowContent(true), 100);
  };

  const handleClose2 = () => {
    setShowContent(false);
    setTimeout(() => setAnchorEl2(null), 200);
  };

  const handleProfileNavigation = (href) => {
    handleClose2();
    setTimeout(() => {
      router.push(href);
    }, 200);
  };

  const closeSession = async () => {
    setIsLoggingOut(true);
    try {
      const result = await logout(token, idUser._id);
      if (result.status === "success") {
        await Swal.fire({
          text: "Sesión cerrada exitosamente",
          icon: "success",
          showConfirmButton: false,
          timer: 1500,
          width: 300,
          background: COLORS.primary,
          color: COLORS.light,
        });
        Cookies.remove("token");
        router.push("/");
      } else {
        throw new Error("Error en logout");
      }
    } catch (error) {
      Swal.fire({
        text: "Error al intentar salir de sesión.",
        icon: "error",
        showConfirmButton: false,
        timer: 2000,
        width: 300,
        background: COLORS.primary,
        color: COLORS.light,
      });
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <Box>
      <ProfileIconButton
        size="large"
        aria-label="perfil de usuario"
        color="inherit"
        aria-controls="profile-menu"
        aria-haspopup="true"
        onClick={handleClick2}
        className={Boolean(anchorEl2) ? "active" : ""}
      >
        <Avatar
          src={"/images/profile-default.svg"}
          alt={client?.firstname ? client?.firstname : "ProfilImg"}
          sx={{
            width: "38px !important",
            height: "38px !important",
            transition: "all 0.3s ease !important",
          }}
        />
      </ProfileIconButton>

      <StyledMenu
        id="profile-menu"
        anchorEl={anchorEl2}
        keepMounted
        open={Boolean(anchorEl2)}
        onClose={handleClose2}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        TransitionComponent={Fade}
        transitionDuration={400}
      >
        <Slide direction="down" in={showContent} timeout={600}>
          <Box>
            <ProfileHeader>
              <Zoom
                in={showContent}
                timeout={800}
                style={{ transitionDelay: "200ms" }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <IconUser
                    size={24}
                    color={COLORS.secondary}
                    style={{ marginBottom: "6px" }}
                  />
                  <ProfileTitle variant="h5">
                    Perfil Veltrix Funding
                  </ProfileTitle>
                </Box>
              </Zoom>
            </ProfileHeader>
          </Box>
        </Slide>

        <Fade
          in={showContent}
          timeout={800}
          style={{ transitionDelay: "300ms" }}
        >
          <UserInfoContainer>
            <Stack direction="column" alignItems="center" spacing={2}>
              <Zoom
                in={showContent}
                timeout={1000}
                style={{ transitionDelay: "500ms" }}
              >
                <UserAvatar
                  src={"/images/profile-default.svg"}
                  alt={client?.firstname ? client?.firstname : "ProfilImg"}
                />
              </Zoom>

              <Fade
                in={showContent}
                timeout={800}
                style={{ transitionDelay: "700ms" }}
              >
                <Box textAlign="center" width="100%">
                  {loading ? (
                    <LoadingContainer>
                      <CircularProgress
                        size={20}
                        sx={{ color: `${COLORS.secondary} !important` }}
                      />
                      <Typography
                        sx={{
                          color: `${COLORS.light} !important`,
                          fontSize: { xs: "0.8rem", sm: "0.9rem" },
                        }}
                      >
                        Cargando perfil...
                      </Typography>
                    </LoadingContainer>
                  ) : (
                    <>
                      <UserName variant="h6">
                        {client
                          ? `${client?.firstname} ${client.lastname}`
                          : "Usuario"}
                      </UserName>
                      <UserEmail variant="body2">
                        <IconMail
                          width={18}
                          height={18}
                          color={COLORS.secondary}
                        />
                        <Box
                          component="span"
                          sx={{
                            wordBreak: "break-word",
                            textAlign: "center",
                          }}
                        >
                          {client ? client.email : "email@ejemplo.com"}
                        </Box>
                      </UserEmail>
                    </>
                  )}
                </Box>
              </Fade>
            </Stack>
          </UserInfoContainer>
        </Fade>

        <StyledDivider />

        {dropdownData.profile.map((profileItem, index) => (
          <Fade
            key={profileItem.title}
            in={showContent}
            timeout={600}
            style={{ transitionDelay: `${800 + index * 100}ms` }}
          >
            <ProfileMenuItem
              onClick={() => handleProfileNavigation(profileItem.href)}
            >
              <Stack direction="row" spacing={2} alignItems="center">
                <ProfileIcon className="profile-icon">
                  <Avatar
                    src={profileItem.icon}
                    alt={profileItem.icon}
                    sx={{
                      width: { xs: "20px", sm: "24px" },
                      height: { xs: "20px", sm: "24px" },
                      borderRadius: "0 !important",
                      transition: "all 0.3s ease !important",
                    }}
                  />
                </ProfileIcon>
                <Box flex={1}>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontWeight: "600 !important",
                      color: `${COLORS.light} !important`,
                      marginBottom: "2px !important",
                      transition: "all 0.3s ease !important",
                      fontSize: { xs: "0.9rem", sm: "1rem" },
                    }}
                    className="profile-title"
                  >
                    {profileItem.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: `${COLORS.light} !important`,
                      opacity: "0.7 !important",
                      fontSize: { xs: "0.75rem", sm: "0.85rem" },
                      transition: "all 0.3s ease !important",
                    }}
                    className="profile-subtitle"
                  >
                    {profileItem.subtitle}
                  </Typography>
                </Box>
              </Stack>
            </ProfileMenuItem>
          </Fade>
        ))}

        <Fade
          in={showContent}
          timeout={800}
          style={{ transitionDelay: "1200ms" }}
        >
          <Box
            sx={{
              padding: {
                xs: "16px 8px 16px 8px",
                sm: "20px 16px 20px 16px",
              },
              paddingTop: { xs: "12px", sm: "16px" },
            }}
          >
            <LogoutButton
              variant="contained"
              fullWidth
              onClick={closeSession}
              disabled={isLoggingOut}
              startIcon={
                isLoggingOut ? (
                  <CircularProgress
                    size={18}
                    sx={{ color: "#122034 !important" }}
                  />
                ) : (
                  <IconLogout size={20} />
                )
              }
            >
              {isLoggingOut ? "Cerrando sesión..." : "Cerrar sesión"}
            </LogoutButton>
          </Box>
        </Fade>
      </StyledMenu>
    </Box>
  );
};

export default Profile;

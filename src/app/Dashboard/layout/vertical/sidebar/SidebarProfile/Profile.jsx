import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useSelector } from "react-redux";
import { IconPower } from "@tabler/icons-react";
import { styled } from "@mui/material/styles";
import { useClient } from "@/hooks/useClient";
import { logout } from "@/controllers/users.controller";
import Cookies from "js-cookie";
import { useUser } from "@/hooks/useUser";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

const COLORS = {
  primary: "#122034",
  secondary: "#07ff72",
  dark: "#262627",
  light: "#ffffff",
};

const ProfileContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
  margin: theme.spacing(1.5),
  padding: theme.spacing(1.5),
  borderRadius: "16px",
  background: `linear-gradient(135deg, 
    rgba(7,255,114,0.18) 0%, 
    rgba(7,255,114,0.06) 100%)`,
  border: "1px solid rgba(7,255,114,0.45)",
  position: "relative",
  overflow: "hidden",
  transition: "all 0.3s ease",
  height: "70px",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "2px",
    background: `linear-gradient(90deg, 
      ${COLORS.secondary} 0%, 
      rgba(7,255,114,0.5) 100%)`,
    opacity: 0.8,
  },
  "&:hover": {
    background: `linear-gradient(135deg, 
      rgba(7,255,114,0.24) 0%, 
      rgba(7,255,114,0.10) 100%)`,
    transform: "translateY(-1px)",
    boxShadow: "0 4px 14px rgba(7,255,114,0.35)",
    "& .profile-avatar": {
      transform: "scale(1.05)",
      boxShadow: "0 4px 12px rgba(7,255,114,0.4)",
    },
  },
}));

const ProfileAvatar = styled(Avatar)(({ theme }) => ({
  height: 40,
  width: 40,
  border: "2px solid rgba(7,255,114,0.5)",
  transition: "all 0.3s ease",
  background: `radial-gradient(circle, ${COLORS.secondary}, ${COLORS.primary})`,
}));

const UserInfo = styled(Box)(() => ({
  flex: 1,
  minWidth: 0,
}));

const UserName = styled(Typography)(() => ({
  fontWeight: 600,
  fontSize: "0.875rem",
  color: COLORS.light,
  lineHeight: 1.2,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
}));

const UserRole = styled(Typography)(() => ({
  fontSize: "0.75rem",
  color: COLORS.light,
  opacity: 0.7,
  lineHeight: 1.2,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
}));

const LogoutButton = styled(IconButton)(() => ({
  width: "36px",
  height: "36px",
  backgroundColor: "rgba(7,255,114,0.12)",
  border: "1px solid rgba(7,255,114,0.5)",
  color: COLORS.secondary,
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: COLORS.secondary,
    color: COLORS.primary,
    transform: "scale(1.1)",
    boxShadow: "0 4px 12px rgba(7,255,114,0.5)",
  },
  "&:active": {
    transform: "scale(0.95)",
  },
}));

const CollapsedProfile = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  margin: theme.spacing(1.5),
  padding: theme.spacing(1),
  borderRadius: "12px",
  background: `linear-gradient(135deg, 
    rgba(7,255,114,0.16) 0%, 
    rgba(7,255,114,0.06) 100%)`,
  border: "1px solid rgba(7,255,114,0.45)",
  transition: "all 0.3s ease",
  height: "50px",
  "&:hover": {
    background: `linear-gradient(135deg, 
      rgba(7,255,114,0.22) 0%, 
      rgba(7,255,114,0.10) 100%)`,
  },
}));

// Config SweetAlert Veltrix Funding
const swalConfig = {
  customClass: {
    popup: "custom-swal-popup-cf",
    title: "custom-swal-title-cf",
    content: "custom-swal-content-cf",
    confirmButton: "custom-swal-confirm-cf",
    cancelButton: "custom-swal-cancel-cf",
  },
  buttonsStyling: false,
};

if (typeof document !== "undefined") {
  const styleId = "capitalfunded-swal-theme";
  if (!document.getElementById(styleId)) {
    const style = document.createElement("style");
    style.id = styleId;
    style.textContent = `
      .custom-swal-popup-cf {
        border-radius: 16px !important;
        background: ${COLORS.primary} !important;
        border: 1px solid rgba(7,255,114,0.4) !important;
        font-family: inherit !important;
      }
      .custom-swal-title-cf {
        color: ${COLORS.light} !important;
        font-weight: 600 !important;
      }
      .custom-swal-content-cf {
        color: ${COLORS.light} !important;
      }
      .custom-swal-confirm-cf {
        background: linear-gradient(135deg, ${COLORS.secondary} 0%, ${COLORS.light} 100%) !important;
        color: ${COLORS.primary} !important;
        border: none !important;
        border-radius: 8px !important;
        padding: 10px 20px !important;
        font-weight: 600 !important;
        margin: 0 8px !important;
      }
      .custom-swal-cancel-cf {
        background: transparent !important;
        color: ${COLORS.light} !important;
        border: 2px solid rgba(7,255,114,0.4) !important;
        border-radius: 8px !important;
        padding: 10px 20px !important;
        font-weight: 500 !important;
        margin: 0 8px !important;
      }
    `;
    document.head.appendChild(style);
  }
}

export const Profile = () => {
  const { client } = useClient();
  const idUser = useUser();
  const token = Cookies.get("token");
  const router = useRouter();
  const customizer = useSelector((state) => state.customizer);
  const lgUp = useMediaQuery((theme) => theme.breakpoints.up("lg"));
  const hideMenu = lgUp
    ? customizer.isCollapse && !customizer.isSidebarHover
    : "";

  const closeSession = async () => {
    const result = await Swal.fire({
      ...swalConfig,
      title: "Cerrar Sesión",
      text: "¿Estás seguro que deseas cerrar tu sesión en Vletrix Funding?",
      color: COLORS.light,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Sí, cerrar sesión",
      cancelButtonText: "Cancelar",
      reverseButtons: true,
    });

    if (result.isConfirmed) {
      try {
        const logoutResult = await logout(token, idUser._id);
        if (logoutResult.status === "success") {
          Cookies.remove("token");
          Cookies.remove("user");

          await Swal.fire({
            ...swalConfig,
            title: "Sesión Cerrada",
            text: "Has cerrado sesión exitosamente. ¡Hasta pronto!",
            color: COLORS.light,
            icon: "success",
            confirmButtonText: "Entendido",
            timer: 2000,
            timerProgressBar: true,
          });

          router.push("/auth/auth1/login");
        } else {
          throw new Error(logoutResult.message || "Error al cerrar sesión");
        }
      } catch (error) {
        Swal.fire({
          ...swalConfig,
          title: "Error",
          text: "No se pudo cerrar la sesión. Inténtalo de nuevo.",
          color: COLORS.light,
          icon: "error",
          confirmButtonText: "Entendido",
        });
      }
    }
  };

  if (hideMenu) {
    return (
      <CollapsedProfile>
        <Tooltip
          title={`${client?.firstname || "Usuario"} - Cerrar Sesión`}
          placement="right"
          slotProps={{
            tooltip: {
              sx: {
                bgcolor: "#07ff72",
                color: "#122034",
              },
            },
          }}
        >
          <ProfileAvatar
            alt={client?.firstname || "Usuario"}
            src={"/images/profile-default.svg"}
            className="profile-avatar"
            onClick={closeSession}
            sx={{ cursor: "pointer" }}
          >
            {client?.firstname ? client.firstname.charAt(0).toUpperCase() : "U"}
          </ProfileAvatar>
        </Tooltip>
      </CollapsedProfile>
    );
  }

  return (
    <ProfileContainer>
      <ProfileAvatar
        alt={client?.firstname || "Usuario"}
        src={"/images/profile-default.svg"}
        className="profile-avatar"
      >
        {client?.firstname ? client.firstname.charAt(0).toUpperCase() : "U"}
      </ProfileAvatar>

      <UserInfo>
        <UserName variant="h6">{client?.firstname || "Usuario"}</UserName>
        <UserRole variant="caption">
          {client?.lastname || "Veltrix Funding"}
        </UserRole>
      </UserInfo>

      <Tooltip
        title="Cerrar Sesión"
        placement="top"
        slotProps={{
          tooltip: {
            sx: {
              bgcolor: "#07ff72",
              color: "#122034",
            },
          },
        }}
      >
        <LogoutButton aria-label="logout" size="small" onClick={closeSession}>
          <IconPower size="18" />
        </LogoutButton>
      </Tooltip>
    </ProfileContainer>
  );
};

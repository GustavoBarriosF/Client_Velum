import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import CustomCheckbox from "@/app/components/forms/theme-elements/CustomCheckbox";
import AuthSocialButtons from "./AuthSocialButtons";
import Input from "@/app/components/myComponents/Input";
import { useEffect, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import Swal from "sweetalert2";
import Loading from "@/app/components/myComponents/Loading";
import { login } from "@/controllers/users.controller";
import { useRouter } from "next/navigation";
import { getClient } from "@/controllers/clients.controller";
import Cookies from "js-cookie";
import { styled } from "@mui/material/styles";

// Styled components con tema Veltrix Funding
const StyledButton = styled(Button)(({ theme }) => ({
  background: "linear-gradient(135deg, #07ff72 0%, #04cc5a 100%)",
  color: "#122034",
  fontWeight: 600,
  fontSize: "1rem",
  textTransform: "none",
  borderRadius: 12,
  padding: "14px 28px",
  boxShadow: "0 4px 20px rgba(7, 255, 114, 0.3)",
  border: "none",
  transition: "all 0.3s ease",
  "&:hover": {
    background: "linear-gradient(135deg, #04cc5a 0%, #07ff72 100%)",
    boxShadow: "0 6px 25px rgba(7, 255, 114, 0.4)",
    transform: "translateY(-2px)",
  },
  "&:disabled": {
    background: "rgba(7, 255, 114, 0.3)",
    color: "rgba(18, 32, 52, 0.5)",
    boxShadow: "none",
  },
}));

const StyledDivider = styled(Divider)(({ theme }) => ({
  "&::before, &::after": {
    borderColor: "rgba(7, 255, 114, 0.3)",
  },
}));

const ForgotPasswordLink = styled(Typography)(({ theme }) => ({
  fontWeight: 500,
  fontSize: "0.875rem",
  textDecoration: "none",
  color: "#07ff72",
  transition: "all 0.3s ease",
  cursor: "pointer",
  "&:hover": {
    color: "#04cc5a",
    textDecoration: "underline",
  },
}));

const RememberDeviceLabel = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontSize: "0.875rem",
  opacity: 0.9,
}));

const StyledReCAPTCHA = styled(Box)(({ theme }) => ({
  "& .rc-anchor": {
    borderRadius: "8px !important",
    border: "2px solid rgba(7, 255, 114, 0.3) !important",
    transition: "border-color 0.3s ease",
    background: "rgba(18, 32, 52, 0.8) !important",
  },
  "& .rc-anchor:hover, & .rc-anchor:focus": {
    borderColor: "#07ff72 !important",
  },
}));

// SweetAlert2 con tema Veltrix Funding
const swalConfig = {
  customClass: {
    popup: "custom-swal-popup-capital",
    title: "custom-swal-title-capital",
    content: "custom-swal-content-capital",
    confirmButton: "custom-swal-confirm-capital",
    cancelButton: "custom-swal-cancel-capital",
  },
  buttonsStyling: false,
};

// Estilos CSS para SweetAlert2
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    .custom-swal-popup-capital {
      border-radius: 16px !important;
      background: #122034 !important;
      border: 1px solid rgba(7, 255, 114, 0.3) !important;
    }
    .custom-swal-title-capital {
      color: #ffffff !important;
      font-weight: 600 !important;
    }
    .custom-swal-content-capital {
      color: #ffffff !important;
    }
    .custom-swal-confirm-capital {
      background: linear-gradient(135deg, #07ff72 0%, #04cc5a 100%) !important;
      color: #122034 !important;
      border: none !important;
      border-radius: 8px !important;
      padding: 10px 20px !important;
      font-weight: 600 !important;
      margin: 0 8px !important;
    }
    .custom-swal-cancel-capital {
      background: transparent !important;
      color: #ffffff !important;
      border: 2px solid rgba(7, 255, 114, 0.4) !important;
      border-radius: 8px !important;
      padding: 10px 20px !important;
      font-weight: 500 !important;
      margin: 0 8px !important;
    }
  `;
  document.head.appendChild(style);
}

const AuthLogin = ({ title, subtitle, subtext }) => {
  const router = useRouter();
  const [loadingStatus, setLoadingStatus] = useState(false);
  const [rememberUser, setRememberUser] = useState(false);
  const [loginData, setLoginData] = useState({
    user: "",
    password: "",
    recaptcha: null,
  });

  const showSwalError = (message) => {
    Swal.fire({
      ...swalConfig,
      text: message,
      color: "#ffffff",
      icon: "error",
      showConfirmButton: false,
      timer: 2000,
      width: 350,
      toast: true,
      position: "top-end",
    });
  };

  const showSwalSuccess = (message) => {
    Swal.fire({
      ...swalConfig,
      text: message,
      color: "#ffffff",
      icon: "success",
      showConfirmButton: false,
      timer: 2000,
      width: 350,
      toast: true,
      position: "top-end",
    });
  };

  const handleLogin = async () => {
    if (loginData.user.length <= 0) {
      showSwalError("Campo de usuario requerido");
      return;
    }

    if (loginData.password.length <= 0) {
      showSwalError("Campo de contraseña requerido");
      return;
    }

    if (loginData.recaptcha === null) {
      showSwalError("CAPTCHA requerido");
      return;
    }

    setLoadingStatus(true);
    const result = await login(loginData.user, loginData.password);

    if (result.status === "success") {
      Cookies.set("token", result.token, { expires: 1 });
      Cookies.set("user", result.data._id, { expires: 1 });

      setLoadingStatus(false);

      if (result.data.changePassword) {
        Swal.fire({
          ...swalConfig,
          icon: "warning",
          color: "#ffffff",
          title: "Cambio de contraseña requerido",
          text: "Debe cambiar la contraseña. ¿Desea cambiarla ahora?",
          showCancelButton: true,
          confirmButtonText: "Sí, cambiar",
          cancelButtonText: "Ahora no",
        }).then(async (event) => {
          if (event.isConfirmed) {
            // setRenderOptions(3);
            setShowModal(true);
          } else {
            await logout(result.token, result.data._id);
            Cookies.remove("token");
          }
        });
      } else {
        showSwalSuccess("Bienvenido Trader");
        router.push("/Dashboard");
      }
    } else {
      setLoadingStatus(false);
      showSwalError(result.message || "Error al iniciar sesión");
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      handleLogin();
    }
  };

  const rememberDataUser = () => {
    const username = localStorage.getItem("username");
    const password = localStorage.getItem("password");

    if (username && password) {
      setLoginData({ ...loginData, user: username, password });
    }
  };

  useEffect(() => {
    const result = localStorage.getItem("remember");

    if (result) {
      setRememberUser(result === "true");
    }

    rememberDataUser();
  }, []);

  useEffect(() => {
    if (rememberUser) {
      localStorage.setItem("remember", rememberUser);

      localStorage.setItem("username", loginData.user);
      localStorage.setItem("password", loginData.password);
    } else {
      localStorage.removeItem("remember");

      localStorage.removeItem("username");
      localStorage.removeItem("password");
    }
  }, [rememberUser]);

  useEffect(() => {
    router.refresh();
  }, [router]);

  return (
    <>
      <Loading show={loadingStatus} />

      {title && (
        <Typography fontWeight="700" variant="h3" mb={1} color="#ffffff">
          {title}
        </Typography>
      )}

      {subtext}

      <AuthSocialButtons title="Continúa con" />

      <Box mt={3}>
        <StyledDivider>
          <Typography
            component="span"
            color="#ffffff"
            variant="body2"
            fontWeight="500"
            position="relative"
            px={2}
            sx={{ opacity: 0.8 }}
          >
            O regístrate a Veltrix Funding
          </Typography>
        </StyledDivider>
      </Box>

      <Stack spacing={3} mt={3}>
        <Stack spacing={2}>
          <Input
            label="E-mail"
            placeholder="Ingresa con email"
            required
            value={loginData.user}
            labelColor="#ffffff"
            onChange={(e) => {
              setLoginData({
                ...loginData,
                user: e.target.value.toLowerCase(),
              });
            }}
            onKeyPress={handleKeyPress}
          />

          <Input
            label="Contraseña"
            placeholder="Ingresa tu contraseña"
            type="password"
            required
            value={loginData.password}
            labelColor="#ffffff"
            onChange={(e) => {
              setLoginData({ ...loginData, password: e.target.value });
            }}
            onKeyPress={handleKeyPress}
          />
        </Stack>

        <StyledReCAPTCHA>
          <ReCAPTCHA
            sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
            onChange={(token) => {
              setLoginData({ ...loginData, recaptcha: token });
            }}
            theme="dark"
          />
        </StyledReCAPTCHA>

        <Stack
          justifyContent="space-between"
          direction="row"
          alignItems="center"
          flexWrap="wrap"
          gap={1}
        >
          <FormGroup>
            <FormControlLabel
              control={
                <CustomCheckbox
                  disabled={
                    loginData.user.length > 0 && loginData.password.length > 0
                      ? false
                      : true
                  }
                  sx={{
                    color: "rgba(7, 255, 114, 0.6)",
                    "&.Mui-checked": {
                      color: "#07ff72",
                    },
                  }}
                  checked={rememberUser}
                  onChange={(e) => {
                    setRememberUser(e.target.checked);
                  }}
                />
              }
              label={
                <RememberDeviceLabel>
                  Recuerda este dispositivo
                </RememberDeviceLabel>
              }
            />
          </FormGroup>

          <ForgotPasswordLink
            component={Link}
            href="/auth/auth1/forgot-password"
          >
            ¿Olvidaste tu contraseña?
          </ForgotPasswordLink>
        </Stack>

        <StyledButton
          variant="contained"
          size="large"
          fullWidth
          onClick={handleLogin}
          disabled={loadingStatus}
        >
          {loadingStatus ? "Iniciando sesión..." : "Iniciar Sesión"}
        </StyledButton>
      </Stack>

      {subtitle}
    </>
  );
};

export default AuthLogin;

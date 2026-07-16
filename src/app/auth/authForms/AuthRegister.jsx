import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import CustomTextField from "@/app/components/forms/theme-elements/CustomTextField";
import CustomFormLabel from "@/app/components/forms/theme-elements/CustomFormLabel";
import Stack from "@mui/material/Stack";
import AuthSocialButtons from "./AuthSocialButtons";
import Input from "@/app/components/myComponents/Input";
import {
  FormControlLabel,
  FormGroup,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
  TextField,
  Paper,
  Autocomplete,
} from "@mui/material";
import { useEffect, useState } from "react";
import CustomSelect from "@/app/components/forms/theme-elements/CustomSelect";
import CustomOutlinedInput from "@/app/components/forms/theme-elements/CustomOutlinedInput";
import { IconEye, IconEyeOff } from "@tabler/icons-react";
import CustomCheckbox from "@/app/components/forms/theme-elements/CustomCheckbox";
import { useTheme, styled } from "@mui/material/styles";
import ReCAPTCHA from "react-google-recaptcha";
import {
  getCitesController,
  getCountriesController,
} from "@/controllers/api.externa.controller";
import Swal from "sweetalert2";
import { useRouter, useSearchParams } from "next/navigation";
import Loading from "@/app/components/myComponents/Loading";
import { createUser } from "@/controllers/users.controller";
import { ceateClient } from "@/controllers/clients.controller";
import { createWallet } from "@/controllers/wallet.controller";
import { createRefridosController } from "@/controllers/referidos.controller";
import { validateEmail, validateUsername } from "@/utils/helpFunction";

// Iconos para los campos
import PersonIcon from "@mui/icons-material/Person";
import BadgeIcon from "@mui/icons-material/Badge";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LockIcon from "@mui/icons-material/Lock";
import {
  countriesAllController,
  getCityByCountry,
} from "@/controllers/countries.controller";

const INPUT_HEIGHT = 42;

const transformar = (arr) => {
  return arr.map((item, index) => ({
    id: index + 1,
    label: item,
    value: item,
  }));
};

// Styled components con tema oscuro usando la paleta de Veltrix Funding
const StyledButton = styled(Button)(({ theme }) => ({
  background: "linear-gradient(135deg, #07ff72 0%, #04cc5a 100%)",
  color: "#122034",
  fontWeight: 600,
  fontSize: "1rem",
  textTransform: "none",
  borderRadius: 12,
  padding: "16px 32px",
  boxShadow: "0 6px 24px rgba(7, 255, 114, 0.3)",
  border: "none",
  transition: "all 0.3s ease",
  "&:hover": {
    background: "linear-gradient(135deg, #04cc5a 0%, #07ff72 100%)",
    boxShadow: "0 8px 30px rgba(7, 255, 114, 0.4)",
    transform: "translateY(-2px)",
  },
  "&:active": {
    transform: "translateY(0)",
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

const SectionTitle = styled(Typography)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 600,
  fontSize: "1.1rem",
  marginBottom: theme.spacing(1),
  marginTop: theme.spacing(2),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  "&:first-of-type": {
    marginTop: 0,
  },
}));

const StyledFormSection = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  marginBottom: theme.spacing(2),
  borderRadius: "16px",
  background: "rgba(7, 255, 114, 0.06)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
}));

const StyledTextField = styled(CustomTextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: 12,
    transition: "all 0.3s ease",
    backgroundColor: "rgba(18, 32, 52, 0.5)",
    color: "#ffffff",
    height: INPUT_HEIGHT, // 🔹 alto fijo
    minHeight: INPUT_HEIGHT,
    maxHeight: INPUT_HEIGHT,
    "& fieldset": {
      borderColor: "rgba(7, 255, 114, 0.4)",
    },
    "&:hover fieldset": {
      borderColor: "#07ff72",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#07ff72",
      borderWidth: 2,
    },
    "& input": {
      color: "#ffffff",
    },
    "& input::placeholder": {
      color: "rgba(255, 255, 255, 0.5)",
    },
  },
  "& .MuiInputLabel-root": {
    color: "#ffffff",
    "&.Mui-focused": {
      color: "#07ff72",
    },
  },
}));

const StyledAutocomplete = styled(Autocomplete)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: 12,
    backgroundColor: "rgba(18, 32, 52, 0.5)",
    color: "#ffffff !important",
    "& fieldset": {
      borderColor: "rgba(7, 255, 114, 0.4)",
    },
    "&:hover fieldset": {
      borderColor: "#07ff72",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#07ff72",
      borderWidth: 2,
    },
    "& input": {
      color: "#ffffff !important",
    },
    "& input::placeholder": {
      color: "rgba(255, 255, 255, 0.5) !important",
    },
  },
  "& .MuiInputLabel-root": {
    color: "#ffffff",
    "&.Mui-focused": {
      color: "#07ff72",
    },
  },
  "& .MuiAutocomplete-input": {
    color: "#ffffff !important",
  },
  "& .MuiAutocomplete-popupIndicator": {
    color: "#07ff72",
  },
  "& .MuiAutocomplete-clearIndicator": {
    color: "#07ff72",
  },
  "& .MuiChip-root": {
    backgroundColor: "rgba(7, 255, 114, 0.2)",
    color: "#ffffff",
    "& .MuiChip-deleteIcon": {
      color: "#ffffff",
    },
  },
}));

const StyledSelect = styled(CustomSelect)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: 12,
    backgroundColor: "rgba(18, 32, 52, 0.5)",
    color: "#ffffff !important",
    "& fieldset": {
      borderColor: "rgba(7, 255, 114, 0.4)",
    },
    "&:hover fieldset": {
      borderColor: "#07ff72",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#07ff72",
      borderWidth: 2,
    },
  },
  "& .MuiInputLabel-root": {
    color: "#ffffff",
    "&.Mui-focused": {
      color: "#07ff72",
    },
  },
  "& .MuiSelect-select": {
    color: "#ffffff !important",
  },
  "& .MuiSelect-icon": {
    color: "#07ff72",
  },
  "& .MuiInputBase-input": {
    color: "#ffffff !important",
  },
}));

const StyledOutlinedInput = styled(CustomOutlinedInput)(({ theme }) => ({
  borderRadius: 12,
  backgroundColor: "rgba(18, 32, 52, 0.5)",
  color: "#ffffff !important",
  height: INPUT_HEIGHT, // 🔹 alto fijo
  minHeight: INPUT_HEIGHT,
  maxHeight: INPUT_HEIGHT,
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "rgba(7, 255, 114, 0.4)",
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "#07ff72",
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "#07ff72",
    borderWidth: 2,
  },
  "& input": {
    color: "#ffffff !important",
  },
  "& input::placeholder": {
    color: "rgba(255, 255, 255, 0.5) !important",
  },
  "& .MuiInputBase-input": {
    color: "#ffffff !important",
  },
  "& .MuiOutlinedInput-input": {
    color: "#ffffff !important",
  },
}));

const StyledFormLabel = styled(CustomFormLabel)(({ theme }) => ({
  color: "#ffffff",
  fontWeight: 500,
  marginBottom: theme.spacing(1),
  fontSize: "0.9rem",
}));

const StyledReCAPTCHA = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  marginTop: theme.spacing(2),
  marginBottom: theme.spacing(2),
  "& .rc-anchor": {
    borderRadius: "12px !important",
    border: "2px solid rgba(7, 255, 114, 0.3) !important",
    transition: "border-color 0.3s ease",
    background: "rgba(18, 32, 52, 0.8) !important",
  },
  "& .rc-anchor:hover, & .rc-anchor:focus": {
    borderColor: "#07ff72 !important",
  },
}));

const CheckboxSection = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  background: "rgba(7, 255, 114, 0.08)",
  borderRadius: "12px",
  border: "1px solid rgba(7, 255, 114, 0.25)",
  marginTop: theme.spacing(2),
}));

// Configuración personalizada para SweetAlert2 con tema Veltrix Funding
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

// Inyectar estilos CSS personalizados para SweetAlert2 y dropdowns con tema Veltrix Funding
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    .custom-swal-popup-capital {
      border-radius: 16px !important;
      font-family: inherit !important;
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
      border: 2px solid rgba(7, 255, 114, 0.3) !important;
      border-radius: 8px !important;
      padding: 10px 20px !important;
      font-weight: 500 !important;
      margin: 0 8px !important;
    }
    
    /* Estilos para Material-UI Select dropdown */
    .MuiPaper-root.MuiMenu-paper {
      background: #122034 !important;
      border: 1px solid rgba(7, 255, 114, 0.3) !important;
    }
    
    .MuiMenuItem-root {
      color: #ffffff !important;
      background: #122034 !important;
    }
    
    .MuiMenuItem-root:hover {
      background: rgba(7, 255, 114, 0.1) !important;
    }
    
    .MuiMenuItem-root.Mui-selected {
      background: rgba(7, 255, 114, 0.2) !important;
    }
    
    /* Estilos para Autocomplete dropdown */
    .MuiPaper-root.MuiAutocomplete-paper {
      background: #122034 !important;
      border: 1px solid rgba(7, 255, 114, 0.3) !important;
      color: #ffffff !important;
    }
    
    .MuiAutocomplete-option {
      color: #ffffff !important;
      background: #122034 !important;
    }
    
    .MuiAutocomplete-option:hover {
      background: rgba(7, 255, 114, 0.1) !important;
    }
    
    .MuiAutocomplete-option.Mui-focused {
      background: rgba(7, 255, 114, 0.2) !important;
    }
    
    .MuiAutocomplete-noOptions {
      color: #ffffff !important;
    }
    
    .MuiAutocomplete-loading {
      color: #ffffff !important;
    }
    
    /* Forzar texto blanco en selects */
    .MuiSelect-select {
      color: #ffffff !important;
    }
    
    .MuiInputBase-input {
      color: #ffffff !important;
    }
    
    .MuiOutlinedInput-input {
      color: #ffffff !important;
    }
  `;
  document.head.appendChild(style);
}

const AuthRegister = ({ title, subtitle, subtext }) => {
  const router = useRouter();
  const routerSearch = useSearchParams();
  const ref = routerSearch.get("ref");
  const [country, setCountry] = useState([]);
  const [city, setCity] = useState([]);
  const [flag, setFlag] = useState("");
  const [loadingStatus, setLoadingStatus] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [captchaRegister, setCaptchaRegister] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [userRegister, setUserRegister] = useState({
    nameUser: "",
    email: "",
    password: "",
    confirm_password: "",
    rol: "client",
    changePassword: false,
    twoFactorSecret: "",
    auth2FAisActive: false,
  });
  const [clientRegister, setClientRegister] = useState({
    firstname: "",
    lastname: "",
    dni: "",
    birthdate: "",
    address: "",
    address2: "",
    city: "",
    state: "",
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
    termcondition: false,
    namecorrect: false,
    nouscitizen: false,
    autoInfo: false,
    kyc: false,
  });
  const theme = useTheme();

  const showSwalError = (message) => {
    Swal.fire({
      ...swalConfig,
      text: message,
      color: "#ffffff",
      icon: "error",
      showConfirmButton: false,
      timer: 3000,
      width: 400,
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
      timer: 2500,
      width: 400,
      toast: true,
      position: "top-end",
    });
  };

  const handleSubmitRegister = async () => {
    const { validEmail, errorEmail } = validateEmail(userRegister.email);
    const { validUser, message } = validateUsername(userRegister.nameUser);

    if (captchaRegister === null) {
      showSwalError("CAPTCHA requerido para completar el registro");
      return;
    }

    if (!validEmail) {
      showSwalError(errorEmail);
      return;
    }

    if (!validUser) {
      showSwalError(message);
      return;
    }

    if (
      !clientRegister.termcondition ||
      !clientRegister.namecorrect ||
      !clientRegister.nouscitizen
    ) {
      showSwalError("Debe aceptar todos los términos y condiciones");
      return;
    }

    setLoadingStatus(true);
    const resultUser = await createUser(userRegister);
    if (resultUser.status === "error") {
      setLoadingStatus(false);
      showSwalError(resultUser.messages[0].text);
      return;
    } else if (resultUser.status === "success") {
      const resultClient = await ceateClient({
        firstname: clientRegister.firstname,
        lastname: clientRegister.lastname,
        dni: clientRegister.dni,
        birthdate: clientRegister.birthdate,
        address: clientRegister.address,
        address2: clientRegister.address2,
        city: clientRegister.city,
        flag,
        zipcode: clientRegister.zipcode,
        country: clientRegister.country,
        facebook: clientRegister.facebook,
        instagram: clientRegister.instagram,
        tiktok: clientRegister.tiktok,
        whatsapp: clientRegister.whatsapp,
        telegram: clientRegister.telegram,
        discord: clientRegister.discord,
        countrycode: clientRegister.countrycode,
        phone: clientRegister.phone,
        userId: resultUser.data._id,
        username: userRegister.nameUser,
        email: userRegister.email,
        termcondition: clientRegister.termcondition,
        namecorrect: clientRegister.namecorrect,
        nouscitizen: clientRegister.nouscitizen,
        autoInfo: clientRegister.autoInfo,
        kyc: clientRegister.kyc,
      });

      if (resultClient.status === "success") {
        if (ref) {
          await createRefridosController({
            idClient: resultClient.data._id,
            codReferente: ref,
          });
        }

        const resultWallet = await createWallet({
          idClient: resultClient.data._id,
          balance: 0,
          available: 0,
          pending: 0,
          status: "active",
        });

        if (resultWallet.status) {
          setLoadingStatus(false);
          showSwalSuccess("¡Registro completado exitosamente!");
          setTimeout(() => {
            router.push("/auth/auth1/login");
          }, 2000);
        } else {
          setLoadingStatus(false);
          showSwalError(resultWallet.message);
        }
      }
    }
  };

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseDownPassword = (event) => event.preventDefault();
  const handleClickShowPassword2 = () => setShowPassword2((show) => !show);
  const handleMouseDownPassword2 = (event) => event.preventDefault();

  const handleCountryChange = (event, newValue) => {
    setSelectedCountry(newValue);
    setSelectedCity(null);
    if (newValue) {
      setFlag(newValue.emoji);
      setClientRegister({
        ...clientRegister,
        country: newValue.name,
        countrycode: newValue.phonecode,
        city: "",
      });
    } else {
      setFlag("");
      setClientRegister({
        ...clientRegister,
        country: "",
        countrycode: "",
        city: "",
      });
    }
  };

  const handleCityChange = (event, newValue) => {
    setSelectedCity(newValue);
    setClientRegister({
      ...clientRegister,
      city: newValue.value || "",
    });
  };

  useEffect(() => {
    const getCountries = async () => {
      const result = await countriesAllController();

      const resCountry = result.filter(
        (count) => count.name !== "United States"
      );
      setCountry(resCountry);
    };
    getCountries();
  }, []);

  useEffect(() => {
    const getCity = async (countryResult) => {
      if (clientRegister.country !== "") {
        const result = await getCityByCountry(countryResult);

        const resultCities = transformar(result.cities);

        setCity(resultCities);
      } else {
        setCity([]);
      }
    };
    getCity(clientRegister.country);
  }, [clientRegister.country]);

  return (
    <>
      <Loading show={loadingStatus} />

      {title && (
        <Typography fontWeight="700" variant="h3" mb={2} color="#ffffff">
          {title}
        </Typography>
      )}

      <AuthSocialButtons title="Regístrate con" />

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
            O completa el formulario
          </Typography>
        </StyledDivider>
      </Box>

      <Box mt={3}>
        {/* Sección de Información Personal */}
        <StyledFormSection elevation={0}>
          <SectionTitle>
            <PersonIcon sx={{ color: "#07ff72" }} />
            Información Personal
          </SectionTitle>

          <Stack spacing={3}>
            <Grid container spacing={1}>
              <Grid item xs={12} sm={6}>
                <StyledFormLabel htmlFor="name">Nombres *</StyledFormLabel>
                <StyledTextField
                  id="name"
                  placeholder="Ingresa tus nombres"
                  fullWidth
                  onChange={(e) => {
                    setClientRegister({
                      ...clientRegister,
                      firstname: e.target.value,
                    });
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <StyledFormLabel htmlFor="lastName">
                  Apellidos *
                </StyledFormLabel>
                <StyledTextField
                  id="lastName"
                  placeholder="Ingresa tus apellidos"
                  fullWidth
                  onChange={(e) => {
                    setClientRegister({
                      ...clientRegister,
                      lastname: e.target.value,
                    });
                  }}
                />
              </Grid>
            </Grid>

            <Grid container spacing={1}>
              <Grid item xs={12} sm={6}>
                <StyledFormLabel htmlFor="dni">
                  <BadgeIcon
                    sx={{ color: "#07ff72", mr: 0.5, fontSize: "1rem" }}
                  />
                  Documento de Identidad *
                </StyledFormLabel>
                <StyledTextField
                  id="dni"
                  placeholder="Ingresa tu DNI/Cédula"
                  fullWidth
                  onChange={(e) => {
                    setClientRegister({
                      ...clientRegister,
                      dni: e.target.value,
                    });
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <StyledFormLabel htmlFor="fs-date">
                  <CalendarTodayIcon
                    sx={{ color: "#07ff72", mr: 0.5, fontSize: "1rem" }}
                  />
                  Fecha de Nacimiento *
                </StyledFormLabel>
                <StyledTextField
                  type="date"
                  id="fs-date"
                  fullWidth
                  onChange={(e) => {
                    setClientRegister({
                      ...clientRegister,
                      birthdate: e.target.value,
                    });
                  }}
                />
              </Grid>
            </Grid>
          </Stack>
        </StyledFormSection>

        {/* Sección de Ubicación */}
        <StyledFormSection elevation={0}>
          <SectionTitle>
            <LocationOnIcon sx={{ color: "#07ff72" }} />
            Ubicación
          </SectionTitle>

          <Stack spacing={3}>
            <Grid container spacing={1}>
              <Grid item xs={12} sm={6}>
                <StyledFormLabel htmlFor="fs-country">País *</StyledFormLabel>
                <StyledAutocomplete
                  id="fs-country"
                  options={country}
                  getOptionLabel={(option) => option.name || ""}
                  getOptionKey={(option) => option.id}
                  value={selectedCountry}
                  onChange={handleCountryChange}
                  renderOption={(props, option) => {
                    return (
                      <Box
                        component="li"
                        {...props}
                        sx={{
                          color: "#ffffff !important",
                          backgroundColor: "#0c0901 !important",
                          "&:hover": {
                            backgroundColor:
                              "rgba(228, 188, 85, 0.1) !important",
                          },
                        }}
                      >
                        {option.emoji} {option.name}
                      </Box>
                    );
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder="Buscar país..."
                      variant="outlined"
                      fullWidth
                      InputProps={{
                        ...params.InputProps,
                        style: { color: "#ffffff" },
                      }}
                    />
                  )}
                  noOptionsText="No se encontraron países"
                  loadingText="Cargando..."
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <StyledFormLabel htmlFor="fs-city">Ciudad *</StyledFormLabel>
                <StyledAutocomplete
                  id="fs-city"
                  options={city}
                  getOptionLabel={(option) => option.label || ""}
                  getOptionKey={(option) => option.id}
                  value={selectedCity}
                  onChange={handleCityChange}
                  disabled={!selectedCountry}
                  renderInput={(params) => {
                    return (
                      <TextField
                        {...params}
                        placeholder={
                          selectedCountry
                            ? "Buscar ciudad..."
                            : "Selecciona un país primero"
                        }
                        variant="outlined"
                        fullWidth
                        InputProps={{
                          ...params.InputProps,
                          style: { color: "#ffffff" },
                        }}
                      />
                    );
                  }}
                  noOptionsText="No se encontraron ciudades"
                  loadingText="Cargando ciudades..."
                />
              </Grid>
            </Grid>

            <Grid container spacing={1}>
              <Grid item xs={12} sm={4}>
                <StyledFormLabel htmlFor="countryCode">
                  <PhoneIcon
                    sx={{ color: "#07ff72", mr: 0.5, fontSize: "1rem" }}
                  />
                  Código
                </StyledFormLabel>
                <StyledTextField
                  id="countryCode"
                  fullWidth
                  value={`${flag} ${clientRegister.countrycode}`}
                  disabled
                  sx={{
                    "& .MuiInputBase-input.Mui-disabled": {
                      WebkitTextFillColor: "#ffffff",
                      opacity: 0.7,
                    },
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={8}>
                <StyledFormLabel htmlFor="phone">Teléfono *</StyledFormLabel>
                <StyledTextField
                  id="phone"
                  placeholder="Ingresa tu número telefónico"
                  fullWidth
                  value={clientRegister.phone}
                  onChange={(e) => {
                    setClientRegister({
                      ...clientRegister,
                      phone: e.target.value,
                    });
                  }}
                />
              </Grid>
            </Grid>
          </Stack>
        </StyledFormSection>

        {/* Sección de Cuenta */}
        <StyledFormSection elevation={0}>
          <SectionTitle>
            <AccountCircleIcon sx={{ color: "#07ff72" }} />
            Información de Cuenta
          </SectionTitle>

          <Stack spacing={2}>
            <Grid container spacing={1}>
              <Grid item xs={12} sm={6}>
                <StyledFormLabel htmlFor="email">
                  <EmailIcon
                    sx={{ color: "#07ff72", mr: 0.5, fontSize: "1rem" }}
                  />
                  Correo Electrónico *
                </StyledFormLabel>
                <StyledTextField
                  id="email"
                  placeholder="ejemplo@correo.com"
                  fullWidth
                  type="email"
                  value={userRegister.email}
                  onChange={(e) => {
                    setUserRegister({
                      ...userRegister,
                      email: e.target.value.toLowerCase(),
                    });
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <StyledFormLabel htmlFor="user">
                  Nombre de Usuario *
                </StyledFormLabel>
                <StyledTextField
                  id="user"
                  placeholder="usuario_ejemplo"
                  fullWidth
                  value={userRegister.nameUser}
                  onChange={(e) => {
                    setUserRegister({
                      ...userRegister,
                      nameUser: e.target.value.toLowerCase(),
                    });
                  }}
                />
              </Grid>
            </Grid>

            <Grid container spacing={1}>
              <Grid item xs={12} sm={6}>
                <StyledFormLabel htmlFor="fs-pwd">
                  <LockIcon
                    sx={{ color: "#07ff72", mr: 0.5, fontSize: "1rem" }}
                  />
                  Contraseña *
                </StyledFormLabel>
                <StyledOutlinedInput
                  type={showPassword ? "text" : "password"}
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleClickShowPassword}
                        onMouseDown={handleMouseDownPassword}
                        edge="end"
                        sx={{ color: "#07ff72" }}
                      >
                        {showPassword ? (
                          <IconEyeOff size="20" />
                        ) : (
                          <IconEye size="20" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  }
                  id="fs-pwd"
                  placeholder="Mínimo 8 caracteres"
                  fullWidth
                  onChange={(e) => {
                    setUserRegister({
                      ...userRegister,
                      password: e.target.value,
                    });
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <StyledFormLabel htmlFor="fs-pwd2">
                  Confirmar Contraseña *
                </StyledFormLabel>
                <StyledOutlinedInput
                  type={showPassword2 ? "text" : "password"}
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleClickShowPassword2}
                        onMouseDown={handleMouseDownPassword2}
                        edge="end"
                        sx={{ color: "#07ff72" }}
                      >
                        {showPassword2 ? (
                          <IconEyeOff size="20" />
                        ) : (
                          <IconEye size="20" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  }
                  id="fs-pwd2"
                  placeholder="Repite tu contraseña"
                  fullWidth
                  onChange={(e) => {
                    setUserRegister({
                      ...userRegister,
                      confirm_password: e.target.value,
                    });
                  }}
                />
              </Grid>
            </Grid>
          </Stack>
        </StyledFormSection>

        {/* Sección de Términos y Verificación */}
        <CheckboxSection>
          <Typography
            variant="h6"
            sx={{
              color: "#ffffff",
              fontWeight: 600,
              mb: 2,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            📋 Términos y Verificación
          </Typography>

          <Stack spacing={1}>
            <FormGroup>
              <FormControlLabel
                control={
                  <CustomCheckbox
                    checked={clientRegister.termcondition}
                    onChange={(e) => {
                      setClientRegister({
                        ...clientRegister,
                        termcondition: e.target.checked,
                      });
                    }}
                    sx={{
                      color: "rgba(7, 255, 114, 0.6)",
                      "&.Mui-checked": {
                        color: "#07ff72",
                      },
                    }}
                  />
                }
                label={
                  <Typography variant="body2" sx={{ color: "#ffffff" }}>
                    Acepto los{" "}
                    <Typography
                      component="span"
                      sx={{
                        color: "#07ff72",
                        cursor: "pointer",
                        textDecoration: "underline",
                        "&:hover": { color: "#04cc5a" },
                      }}
                      onClick={() => {
                        // Abrir términos y condiciones
                      }}
                    >
                      términos y condiciones
                    </Typography>
                  </Typography>
                }
              />
            </FormGroup>

            <FormGroup>
              <FormControlLabel
                control={
                  <CustomCheckbox
                    checked={clientRegister.namecorrect}
                    onChange={(e) => {
                      setClientRegister({
                        ...clientRegister,
                        namecorrect: e.target.checked,
                      });
                    }}
                    sx={{
                      color: "rgba(7, 255, 114, 0.6)",
                      "&.Mui-checked": {
                        color: "#07ff72",
                      },
                    }}
                  />
                }
                label={
                  <Typography variant="body2" sx={{ color: "#ffffff" }}>
                    Confirmo que mi nombre es correcto y coincide con la
                    identificación emitida por el gobierno.
                  </Typography>
                }
              />
            </FormGroup>

            <FormGroup>
              <FormControlLabel
                control={
                  <CustomCheckbox
                    checked={clientRegister.nouscitizen}
                    onChange={(e) => {
                      setClientRegister({
                        ...clientRegister,
                        nouscitizen: e.target.checked,
                      });
                    }}
                    sx={{
                      color: "rgba(7, 255, 114, 0.6)",
                      "&.Mui-checked": {
                        color: "#07ff72",
                      },
                    }}
                  />
                }
                label={
                  <Typography variant="body2" sx={{ color: "#ffffff" }}>
                    Confirmo que no soy ciudadano estadounidense.
                  </Typography>
                }
              />
            </FormGroup>

            <FormGroup>
              <FormControlLabel
                control={
                  <CustomCheckbox
                    checked={clientRegister.autoInfo}
                    onChange={(e) => {
                      setClientRegister({
                        ...clientRegister,
                        autoInfo: e.target.checked,
                      });
                    }}
                    sx={{
                      color: "rgba(7, 255, 114, 0.6)",
                      "&.Mui-checked": {
                        color: "#07ff72",
                      },
                    }}
                  />
                }
                label={
                  <Typography variant="body2" sx={{ color: "#ffffff" }}>
                    Autorizo a Veltrix Funding a enviarme información relevante,
                    novedades y comunicaciones sobre su plataforma
                  </Typography>
                }
              />
            </FormGroup>
          </Stack>
        </CheckboxSection>

        <StyledReCAPTCHA>
          <ReCAPTCHA
            sitekey="6LcqoAQqAAAAADHovoS1PFx8j3ChF6MU4PpPVmiY"
            onChange={(e) => {
              setCaptchaRegister(e);
            }}
            theme="dark"
          />
        </StyledReCAPTCHA>

        <StyledButton
          variant="contained"
          size="large"
          fullWidth
          onClick={handleSubmitRegister}
          disabled={loadingStatus}
          sx={{ mt: 3 }}
        >
          {loadingStatus ? "Creando tu cuenta..." : "Crear Cuenta"}
        </StyledButton>
      </Box>

      {subtitle}
    </>
  );
};

export default AuthRegister;

import {
  Grid,
  Button,
  Typography,
  Divider,
  MenuItem,
  Card,
  CardContent,
  Box,
  Fade,
  Slide,
  Zoom,
  Alert,
} from "@mui/material";
import { useEffect, useState } from "react";
import { Stack } from "@mui/system";
import { styled } from "@mui/material/styles";
import CustomFormLabel from "../../forms/theme-elements/CustomFormLabel";
import CustomTextField from "../../forms/theme-elements/CustomTextField";
import CustomOutlinedInput from "../../forms/theme-elements/CustomOutlinedInput";
import CustomSelect from "../../forms/theme-elements/CustomSelect";
import {
  getCitesController,
  getCountriesController,
} from "@/controllers/api.externa.controller";
import { updateClientController } from "@/controllers/clients.controller";
import Cookies from "js-cookie";
import Loading from "../../myComponents/Loading";
import Swal from "sweetalert2";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faIdCard,
  faMapMarkerAlt,
  faGlobe,
  faPhone,
  faCalendarAlt,
  faShieldHalved as faShieldCheck,
  faLock,
  faUserEdit,
  faInfoCircle,
  faSave,
  faFlag,
  faCity,
  faEnvelope,
  faLocationDot,
  faHashtag,
} from "@fortawesome/free-solid-svg-icons";
import ChangePasswordModal from "../../modals/ChangePasswordModal";
import ButtonCustomer from "../../customs/Button";
import { useTheme } from "@mui/material/styles";
import {
  countriesAllController,
  getCityByCountry,
} from "@/controllers/countries.controller";

// === PALETA CORPORATIVA VELTRIXFUNDING ===
const PRIMARY = "#122034";
const SECONDARY = "#07ff72";
const DARK = "#262627";
const LIGHT = "#ffffff";

// Styled Components con tema dark VeltrixFunding
const FormContainer = styled(Box)(({ theme }) => ({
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

const FormSection = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(7, 255, 114, 0.04) 0%, 
    rgba(18, 32, 52, 0.9) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.2)",
  borderRadius: "20px",
  marginBottom: theme.spacing(3),
  position: "relative",
  zIndex: 2,
  overflow: "hidden",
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
    height: "2px",
    background: `linear-gradient(90deg, ${SECONDARY}, rgba(7, 255, 114, 0.8))`,
    borderRadius: "20px 20px 0 0",
  },
}));

const FormSectionContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(4),
  position: "relative",
  zIndex: 1,
}));

const SubsectionTitle = styled(Typography)(({ theme }) => ({
  color: SECONDARY,
  fontWeight: 700,
  fontSize: "1rem",
  marginBottom: theme.spacing(3),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1.5),
  textTransform: "uppercase",
  letterSpacing: "1px",

  "&::after": {
    content: '""',
    flex: 1,
    height: "2px",
    background: `linear-gradient(90deg, ${SECONDARY}, transparent)`,
    marginLeft: theme.spacing(2),
  },
}));

const StyledFormLabel = styled(CustomFormLabel)(({ theme }) => ({
  color: LIGHT,
  fontWeight: 600,
  fontSize: "0.875rem",
  marginBottom: theme.spacing(1),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  textTransform: "uppercase",
  letterSpacing: "0.5px",

  "& .form-icon": {
    fontSize: "14px",
    color: SECONDARY,
    width: "16px",
    height: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
}));

const StyledTextField = styled(CustomTextField)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  height: 45,
  "& .MuiOutlinedInput-root": {
    backgroundColor: "rgba(7, 255, 114, 0.03)",
    border: "1px solid rgba(7, 255, 114, 0.25)",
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
      backgroundColor: "rgba(7, 255, 114, 0.06)",
      borderColor: "rgba(7, 255, 114, 0.35)",
      transform: "translateY(-1px)",
      boxShadow: "0 4px 12px rgba(7, 255, 114, 0.18)",
    },

    "&.Mui-focused": {
      backgroundColor: "rgba(7, 255, 114, 0.08)",
      borderColor: SECONDARY,
      boxShadow: "0 0 0 3px rgba(7, 255, 114, 0.25)",
      transform: "translateY(-2px)",
    },

    "&.Mui-disabled": {
      backgroundColor: "rgba(158, 158, 158, 0.1)",
      borderColor: "rgba(158, 158, 158, 0.2)",

      "& input": {
        color: "rgba(247, 247, 247, 0.5) !important",
        "-webkit-text-fill-color": "rgba(247, 247, 247, 0.5) !important",
      },
    },
  },

  "& .MuiInputLabel-root": {
    color: LIGHT,
    opacity: 0.8,
    "&.Mui-focused": {
      color: SECONDARY,
    },
    "&.Mui-disabled": {
      color: "rgba(247, 247, 247, 0.3)",
    },
  },
}));

const StyledOutlinedInput = styled(CustomOutlinedInput)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  backgroundColor: "rgba(7, 255, 114, 0.03)",
  border: "1px solid rgba(7, 255, 114, 0.25)",
  borderRadius: "12px",
  transition: "all 0.3s ease",
  height: 40,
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
    backgroundColor: "rgba(7, 255, 114, 0.06)",
    borderColor: "rgba(7, 255, 114, 0.35)",
    transform: "translateY(-1px)",
    boxShadow: "0 4px 12px rgba(7, 255, 114, 0.18)",
  },

  "&.Mui-focused": {
    backgroundColor: "rgba(7, 255, 114, 0.08)",
    borderColor: SECONDARY,
    boxShadow: "0 0 0 3px rgba(7, 255, 114, 0.25)",
    transform: "translateY(-2px)",
  },

  "&.Mui-disabled": {
    backgroundColor: "rgba(158, 158, 158, 0.1)",
    borderColor: "rgba(158, 158, 158, 0.2)",

    "& input": {
      color: "rgba(247, 247, 247, 0.5) !important",
      "-webkit-text-fill-color": "rgba(247, 247, 247, 0.5) !important",
    },
  },
}));

const StyledSelect = styled(CustomSelect)(({ theme }) => ({
  marginBottom: theme.spacing(2),

  "& .MuiOutlinedInput-root": {
    backgroundColor: "rgba(7, 255, 114, 0.03)",
    border: "1px solid rgba(7, 255, 114, 0.25)",
    borderRadius: "12px",
    transition: "all 0.3s ease",

    "& fieldset": {
      border: "none",
    },

    "&:hover": {
      backgroundColor: "rgba(7, 255, 114, 0.06)",
      borderColor: "rgba(7, 255, 114, 0.35)",
      transform: "translateY(-1px)",
      boxShadow: "0 4px 12px rgba(7, 255, 114, 0.18)",
    },

    "&.Mui-focused": {
      backgroundColor: "rgba(7, 255, 114, 0.08)",
      borderColor: SECONDARY,
      boxShadow: "0 0 0 3px rgba(7, 255, 114, 0.25)",
      transform: "translateY(-2px)",
    },

    "&.Mui-disabled": {
      backgroundColor: "rgba(158, 158, 158, 0.1)",
      borderColor: "rgba(158, 158, 158, 0.2)",
    },
  },

  "& .MuiSelect-select": {
    color: `${LIGHT} !important`,
    "&.MuiSelect-outlined": {
      color: `${LIGHT} !important`,
    },
    "&.Mui-disabled": {
      color: "rgba(247, 247, 247, 0.5) !important",
      "-webkit-text-fill-color": "rgba(247, 247, 247, 0.5) !important",
    },
  },

  "& .MuiSelect-icon": {
    color: `${SECONDARY} !important`,
    "&.Mui-disabled": {
      color: "rgba(247, 247, 247, 0.3) !important",
    },
  },

  "& .MuiInputLabel-root": {
    color: LIGHT,
    opacity: 0.8,
    "&.Mui-focused": {
      color: SECONDARY,
    },
    "&.Mui-disabled": {
      color: "rgba(247, 247, 247, 0.3)",
    },
  },

  "& .MuiInputBase-input": {
    color: `${LIGHT} !important`,
    "&.Mui-disabled": {
      color: "rgba(247, 247, 247, 0.5) !important",
      "-webkit-text-fill-color": "rgba(247, 247, 247, 0.5) !important",
    },
  },
}));

const ActionButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, ${SECONDARY} 0%, rgba(7, 255, 114, 0.8) 100%)`,
  color: DARK,
  fontWeight: 700,
  fontSize: "1rem",
  textTransform: "none",
  borderRadius: "12px",
  padding: theme.spacing(1.5, 4),
  minWidth: "160px",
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

  "&:disabled": {
    background: "rgba(158, 158, 158, 0.2)",
    color: "rgba(247, 247, 247, 0.5)",
    boxShadow: "none",
    transform: "none",
  },
}));

const StyledDivider = styled(Divider)(({ theme }) => ({
  margin: theme.spacing(3, 0),
  background: `linear-gradient(90deg, 
    transparent 0%, 
    rgba(7, 255, 114, 0.3) 20%, 
    rgba(7, 255, 114, 0.5) 50%, 
    rgba(7, 255, 114, 0.3) 80%, 
    transparent 100%)`,
  height: "2px",
  border: "none",
}));

const AlertStyled = styled(Alert)(({ theme }) => ({
  backgroundColor: "rgba(7, 255, 114, 0.08)",
  border: "1px solid rgba(7, 255, 114, 0.35)",
  color: SECONDARY,
  borderRadius: "12px",
  marginBottom: theme.spacing(3),
  backdropFilter: "blur(10px)",

  "& .MuiAlert-icon": {
    color: SECONDARY,
  },

  "& .MuiAlert-message": {
    fontWeight: 600,
    fontSize: "0.875rem",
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
    
    /* Estilos adicionales para Select */
    .MuiSelect-select {
      color: ${LIGHT} !important;
    }
    .MuiSelect-select.MuiSelect-outlined {
      color: ${LIGHT} !important;
    }
    .MuiInputBase-input.MuiSelect-select {
      color: ${LIGHT} !important;
    }
    .MuiOutlinedInput-input.MuiSelect-select {
      color: ${LIGHT} !important;
    }
    .MuiMenuItem-root {
      color: #333333 !important;
      background-color: #ffffff !important;
    }
    .MuiMenuItem-root:hover {
      background-color: #f5f5f5 !important;
    }
    .MuiMenuItem-root.Mui-selected {
      background-color: rgba(7, 255, 114, 0.15) !important;
      color: #333333 !important;
    }
    
    /* Estilos para el dropdown menu */
    .MuiPaper-root.MuiMenu-paper {
      background-color: #ffffff !important;
      color: #333333 !important;
    }
    
    /* Asegurar que el texto seleccionado sea visible */
    div[role="button"].MuiSelect-select {
      color: ${LIGHT} !important;
    }
  `;
  document.head.appendChild(style);
}

export default function GeneralData({ data, callBack }) {
  const token = Cookies.get("token");
  const theme = useTheme();

  const [country, setCountry] = useState([]);
  const [city, setCity] = useState([]);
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

  const [modalChangePass, setModalChangePass] = useState(false);

  const openModalChange = () => setModalChangePass(true);
  const closeModalChange = () => setModalChangePass(false);

  const handleChange = (e) => {
    const code = country.filter((pais) => pais.name === e.target.value);
    setDataProfile({
      ...dataProfile,
      country: e.target.value,
      countrycode: code[0].phonecode,
      flag: code[0].emoji,
    });
  };

  const getCountries = async () => {
    const result = await countriesAllController();

    const resCountry = result.filter((count) => count.name !== "United States");
    setCountry(resCountry);
  };

  const getCity = async (countryResult) => {
    if (countryResult !== "") {
      const result = await getCityByCountry(countryResult);

      setCity(result.cities);
    }
  };

  const updateProfileClient = async () => {
    setProcessing(true);
    const result = await updateClientController(
      data._id,
      {
        firstname: dataProfile.firstname,
        lastname: dataProfile.lastname,
        dni: dataProfile.dni,
        birthdate: dataProfile.birthdate,
        address: dataProfile.address,
        city: dataProfile.city,
        flag: dataProfile.flag,
        zipcode: dataProfile.zipcode,
        country: dataProfile.country,
        countrycode: dataProfile.countrycode,
        phone: dataProfile.phone,
      },
      token
    );
    if (result) {
      callBack();
      Swal.fire({
        ...swalConfig,
        text: "Perfil actualizado con éxito",
        icon: "success",
        showConfirmButton: false,
        timer: 2000,
      });
    }

    setProcessing(false);
  };

  useEffect(() => {
    getCountries();
  }, []);

  useEffect(() => {
    getCity(dataProfile.country);
  }, [dataProfile.country]);

  useEffect(() => {
    if (data) {
      setDataProfile(data);
    }
  }, [data]);

  return (
    <>
      <Loading show={processing} />
      <ChangePasswordModal
        open={modalChangePass}
        onClose={closeModalChange}
        user={data?.username}
        token={token}
      />
      <Fade in timeout={1000}>
        <FormContainer>
          {/* Header */}
          <SectionHeader>
            <SectionTitle variant="h4">
              <SectionIcon>
                <FontAwesomeIcon icon={faUserEdit} />
              </SectionIcon>
              Información General
            </SectionTitle>
          </SectionHeader>

          <Box sx={{ p: 3, position: "relative", zIndex: 2 }}>
            {/* Sección de Usuario */}
            <Slide in direction="up" timeout={800}>
              <FormSection>
                <FormSectionContent>
                  <SubsectionTitle variant="h6">
                    <FontAwesomeIcon
                      icon={faUser}
                      style={{ fontSize: "18px" }}
                    />
                    Información de Usuario
                  </SubsectionTitle>

                  {data && data.kyc && (
                    <AlertStyled
                      severity="info"
                      icon={<FontAwesomeIcon icon={faInfoCircle} />}
                    >
                      Los datos están bloqueados porque tu cuenta ha sido
                      verificada (KYC completado).
                    </AlertStyled>
                  )}

                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <StyledFormLabel htmlFor="fs-uname">
                        <FontAwesomeIcon icon={faUser} className="form-icon" />
                        Usuario
                      </StyledFormLabel>
                      <StyledTextField
                        id="fs-uname"
                        placeholder="Escriba su nombre de Usuario"
                        fullWidth
                        disabled
                        value={dataProfile.username}
                        onChange={(e) => {
                          setDataProfile({
                            ...dataProfile,
                            username: e.target.value,
                          });
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <StyledFormLabel htmlFor="fs-email">
                        <FontAwesomeIcon
                          icon={faEnvelope}
                          className="form-icon"
                        />
                        Correo Electrónico
                      </StyledFormLabel>
                      <StyledTextField
                        id="fs-email"
                        placeholder="Escriba su correo"
                        fullWidth
                        disabled
                        value={dataProfile.email}
                        onChange={(e) => {
                          setDataProfile({
                            ...dataProfile,
                            email: e.target.value,
                          });
                        }}
                      />
                    </Grid>
                  </Grid>
                </FormSectionContent>
              </FormSection>
            </Slide>

            {/* Sección de Información Personal */}
            <Slide
              in
              direction="up"
              timeout={1000}
              style={{ transitionDelay: "200ms" }}
            >
              <FormSection>
                <FormSectionContent>
                  <SubsectionTitle variant="h6">
                    <FontAwesomeIcon
                      icon={faIdCard}
                      style={{ fontSize: "18px" }}
                    />
                    Información Personal
                  </SubsectionTitle>

                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <StyledFormLabel htmlFor="fs-fname">
                        <FontAwesomeIcon icon={faUser} className="form-icon" />
                        Nombres
                      </StyledFormLabel>
                      <StyledTextField
                        id="fs-fname"
                        placeholder="Escribe tus nombres"
                        fullWidth
                        disabled={data && data.kyc ? true : false}
                        value={dataProfile.firstname}
                        onChange={(e) => {
                          setDataProfile({
                            ...dataProfile,
                            firstname: e.target.value,
                          });
                        }}
                      />

                      <StyledFormLabel htmlFor="fs-fDNI">
                        <FontAwesomeIcon
                          icon={faIdCard}
                          className="form-icon"
                        />
                        Documento de Identidad
                      </StyledFormLabel>
                      <StyledTextField
                        id="fs-fDNI"
                        placeholder="Escribe tu documento"
                        fullWidth
                        disabled={data && data.kyc ? true : false}
                        value={dataProfile.dni}
                        onChange={(e) => {
                          setDataProfile({
                            ...dataProfile,
                            dni: e.target.value,
                          });
                        }}
                      />

                      <StyledFormLabel htmlFor="fs-address">
                        <FontAwesomeIcon
                          icon={faMapMarkerAlt}
                          className="form-icon"
                        />
                        Dirección
                      </StyledFormLabel>
                      <StyledTextField
                        id="fs-address"
                        placeholder="Escribe tu dirección"
                        fullWidth
                        disabled={data && data.kyc ? true : false}
                        value={dataProfile.address}
                        onChange={(e) => {
                          setDataProfile({
                            ...dataProfile,
                            address: e.target.value,
                          });
                        }}
                      />

                      <StyledFormLabel htmlFor="fs-country">
                        <FontAwesomeIcon icon={faGlobe} className="form-icon" />
                        País
                      </StyledFormLabel>
                      <StyledSelect
                        id="standard-select-currency"
                        value={dataProfile.country}
                        onChange={handleChange}
                        fullWidth
                        disabled={data && data.kyc ? true : false}
                        variant="outlined"
                      >
                        {country &&
                          country.map((option, i) => (
                            <MenuItem key={option?.id} value={option?.name}>
                              {option?.name}
                            </MenuItem>
                          ))}
                      </StyledSelect>

                      <StyledFormLabel htmlFor="fs-countrycode">
                        <FontAwesomeIcon icon={faFlag} className="form-icon" />
                        Código de País
                      </StyledFormLabel>
                      <StyledTextField
                        id="fs-countrycode"
                        fullWidth
                        disabled
                        value={`${dataProfile.flag} - Código Telefónico ${dataProfile.countrycode}`}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <StyledFormLabel htmlFor="fs-lname">
                        <FontAwesomeIcon icon={faUser} className="form-icon" />
                        Apellidos
                      </StyledFormLabel>
                      <StyledTextField
                        id="fs-lname"
                        placeholder="Escribe tus Apellidos"
                        fullWidth
                        disabled={data && data.kyc ? true : false}
                        value={dataProfile.lastname}
                        onChange={(e) => {
                          setDataProfile({
                            ...dataProfile,
                            lastname: e.target.value,
                          });
                        }}
                      />

                      <StyledFormLabel htmlFor="fs-date">
                        <FontAwesomeIcon
                          icon={faCalendarAlt}
                          className="form-icon"
                        />
                        Fecha de Nacimiento
                      </StyledFormLabel>
                      <StyledTextField
                        type="date"
                        id="fs-date"
                        fullWidth
                        disabled={data && data.kyc ? true : false}
                        value={dataProfile.birthdate}
                        onChange={(e) => {
                          setDataProfile({
                            ...dataProfile,
                            birthdate: e.target.value,
                          });
                        }}
                      />

                      <StyledFormLabel htmlFor="fs-zipcode">
                        <FontAwesomeIcon
                          icon={faHashtag}
                          className="form-icon"
                        />
                        Código Postal
                      </StyledFormLabel>
                      <StyledTextField
                        id="fs-zipcode"
                        placeholder="Escribe tu código postal"
                        fullWidth
                        disabled={data && data.kyc ? true : false}
                        value={dataProfile.zipcode}
                        onChange={(e) => {
                          setDataProfile({
                            ...dataProfile,
                            zipcode: e.target.value,
                          });
                        }}
                      />

                      <StyledFormLabel htmlFor="fs-city">
                        <FontAwesomeIcon
                          icon={faLocationDot}
                          className="form-icon"
                        />
                        Ciudad
                      </StyledFormLabel>
                      <StyledSelect
                        id="standard-select-city"
                        value={dataProfile.city}
                        onChange={(e) => {
                          setDataProfile({
                            ...dataProfile,
                            city: e.target.value,
                          });
                        }}
                        fullWidth
                        disabled={data && data.kyc ? true : false}
                        variant="outlined"
                      >
                        {city &&
                          city.map((option, i) => (
                            <MenuItem key={i} value={option}>
                              {option}
                            </MenuItem>
                          ))}
                      </StyledSelect>

                      <StyledFormLabel htmlFor="fs-phone">
                        <FontAwesomeIcon icon={faPhone} className="form-icon" />
                        Teléfono
                      </StyledFormLabel>
                      <StyledTextField
                        id="fs-phone"
                        placeholder="123 4567 201"
                        fullWidth
                        disabled={data && data.kyc ? true : false}
                        value={dataProfile.phone}
                        onChange={(e) => {
                          setDataProfile({
                            ...dataProfile,
                            phone: e.target.value,
                          });
                        }}
                      />
                    </Grid>
                  </Grid>
                </FormSectionContent>
              </FormSection>
            </Slide>

            {/* Botón de Guardar */}
            <Zoom in timeout={1200} style={{ transitionDelay: "400ms" }}>
              <Box display="flex" justifyContent="center" mt={4}>
                <ButtonCustomer
                  variant="contained"
                  color="primary"
                  onClick={openModalChange}
                  iconLeft="IconKey"
                  rounded="md"
                  sx={{ mx: 2, color: "#122034" }}
                >
                  Cambiar Password
                </ButtonCustomer>
                <ActionButton
                  variant="contained"
                  disabled={data && data.kyc ? true : false}
                  onClick={updateProfileClient}
                >
                  <FontAwesomeIcon icon={faSave} style={{ fontSize: "16px" }} />
                  Guardar Cambios
                </ActionButton>
              </Box>
            </Zoom>
          </Box>
        </FormContainer>
      </Fade>
    </>
  );
}

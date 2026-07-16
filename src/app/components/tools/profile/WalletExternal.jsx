import {
  Button,
  FormControl,
  FormHelperText,
  Grid,
  MenuItem,
  Typography,
  Card,
  CardContent,
  Box,
  Alert,
  Chip,
  Fade,
  Slide,
  Zoom,
  InputAdornment,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import CustomFormLabel from "../../forms/theme-elements/CustomFormLabel";
import CustomTextField from "../../forms/theme-elements/CustomTextField";
import { useEffect, useState } from "react";
import CustomSelect from "../../forms/theme-elements/CustomSelect";
import {
  coinsAllController,
  netForCoinController,
} from "@/controllers/coin.controller";
import {
  createWalletController,
  getWalletForClientController,
  getWalletOneController,
} from "@/controllers/walletExt.controller";
import Cookies from "js-cookie";
import Loading from "../../myComponents/Loading";
import Swal from "sweetalert2";
import WalletTable from "./WalletExternal/WalletTable";
import { useClient } from "@/hooks/useClient";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faWallet,
  faCoins,
  faNetworkWired,
  faTag,
  faPlus,
  faCopy,
  faExclamationTriangle,
  faInfoCircle,
  faShieldHalved as faShieldCheck,
  faDollarSign,
  faGlobe,
  faLink,
  faUserShield,
} from "@fortawesome/free-solid-svg-icons";

// PALETA CORPORATIVA VELTRIXFUNDING
const PRIMARY = "#122034";
const SECONDARY = "#07ff72";
const DARK = "#262627";
const LIGHT = "#ffffff";

// Styled Components con tema dark Veltrix Funding
const WalletContainer = styled(Box)(({ theme }) => ({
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
      rgba(7, 255, 114, 0.8) 50%, 
      ${SECONDARY} 100%)`,
    borderRadius: "24px 24px 0 0",
    zIndex: 1,
    boxShadow: "0 0 18px rgba(7, 255, 114, 0.7)",
  },
}));

const SectionHeader = styled(Box)(({ theme }) => ({
  position: "relative",
  zIndex: 2,
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.16) 0%, 
    rgba(7, 255, 114, 0.08) 100%)`,
  backdropFilter: "blur(20px)",
  padding: theme.spacing(4),
  borderBottom: "1px solid rgba(7, 255, 114, 0.25)",
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, ${LIGHT}, rgba(7, 255, 114, 0.9))`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.2rem",
  lineHeight: 1.3,
  paddingTop: "4px",
  paddingBottom: "4px",
  textTransform: "uppercase",
  letterSpacing: "1px",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
  overflow: "visible",
  marginBottom: theme.spacing(2),

  [theme.breakpoints.down("md")]: {
    fontSize: "1.5rem",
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

const ImportantNotice = styled(Alert)(({ theme }) => ({
  backgroundColor: "rgba(255, 152, 0, 0.1)",
  border: "1px solid rgba(255, 152, 0, 0.3)",
  color: LIGHT,
  borderRadius: "16px",
  marginBottom: theme.spacing(4),
  backdropFilter: "blur(10px)",
  fontSize: "0.9rem",
  fontWeight: 600,

  "& .MuiAlert-icon": {
    color: LIGHT,
    fontSize: "24px",
  },

  "& .MuiAlert-message": {
    padding: 0,
    lineHeight: 1.6,
  },
}));

const FormCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(7, 255, 114, 0.06) 0%, 
    rgba(18, 32, 52, 0.85) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.25)",
  borderRadius: "20px",
  marginBottom: theme.spacing(4),
  position: "relative",
  zIndex: 2,
  overflow: "hidden",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.25),
    0 4px 16px rgba(7, 255, 114, 0.08),
    inset 0 1px 0 rgba(7, 255, 114, 0.15)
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
}));

const FormContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(4),
  position: "relative",
  zIndex: 1,
}));

const FormTitle = styled(Typography)(({ theme }) => ({
  color: LIGHT,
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
  marginBottom: theme.spacing(3),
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
      borderColor: "rgba(7, 255, 114, 0.4)",
      transform: "translateY(-1px)",
      boxShadow: "0 4px 12px rgba(7, 255, 114, 0.18)",
    },

    "&.Mui-focused": {
      backgroundColor: "rgba(7, 255, 114, 0.08)",
      borderColor: SECONDARY,
      boxShadow: "0 0 0 3px rgba(7, 255, 114, 0.25)",
      transform: "translateY(-2px)",
    },

    "&.Mui-error": {
      borderColor: "#f44336",
      boxShadow: "0 0 0 3px rgba(244, 67, 54, 0.2)",
    },
  },

  "& .MuiInputLabel-root": {
    color: LIGHT,
    opacity: 0.8,
    "&.Mui-focused": {
      color: SECONDARY,
    },
    "&.Mui-error": {
      color: "#f44336",
    },
  },

  "& .MuiFormHelperText-root": {
    color: "#f44336",
    fontWeight: 600,
    fontSize: "0.75rem",
    marginLeft: 0,
    marginTop: theme.spacing(0.5),
  },
}));

const StyledSelect = styled(CustomSelect)(({ theme }) => ({
  marginBottom: theme.spacing(3),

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
      borderColor: "rgba(7, 255, 114, 0.4)",
      transform: "translateY(-1px)",
      boxShadow: "0 4px 12px rgba(7, 255, 114, 0.18)",
    },

    "&.Mui-focused": {
      backgroundColor: "rgba(7, 255, 114, 0.08)",
      borderColor: SECONDARY,
      boxShadow: "0 0 0 3px rgba(7, 255, 114, 0.25)",
      transform: "translateY(-2px)",
    },

    "&.Mui-error": {
      borderColor: "#f44336",
      boxShadow: "0 0 0 3px rgba(244, 67, 54, 0.2)",
    },
  },

  "& .MuiSelect-select": {
    color: `${LIGHT} !important`,
    "&.MuiSelect-outlined": {
      color: `${LIGHT} !important`,
    },
  },

  "& .MuiSelect-icon": {
    color: `${SECONDARY} !important`,
  },

  "& .MuiInputLabel-root": {
    color: LIGHT,
    opacity: 0.8,
    "&.Mui-focused": {
      color: SECONDARY,
    },
    "&.Mui-error": {
      color: "#f44336",
    },
  },

  "& .MuiInputBase-input": {
    color: `${LIGHT} !important`,
  },

  "& .MuiFormHelperText-root": {
    color: "#f44336",
    fontWeight: 600,
    fontSize: "0.75rem",
    marginLeft: 0,
    marginTop: theme.spacing(0.5),
  },
}));

const ActionButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, ${SECONDARY} 0%, rgba(7, 255, 114, 0.85) 100%)`,
  color: DARK,
  fontWeight: 700,
  fontSize: "1rem",
  textTransform: "none",
  borderRadius: "12px",
  padding: theme.spacing(1.5, 4),
  minWidth: "200px",
  boxShadow: "0 8px 24px rgba(7, 255, 114, 0.45)",
  transition: "all 0.3s ease",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),

  "&:hover": {
    background: `linear-gradient(135deg, rgba(7, 255, 114, 0.95) 0%, ${SECONDARY} 100%)`,
    transform: "translateY(-3px)",
    boxShadow: "0 12px 32px rgba(7, 255, 114, 0.6)",
  },

  "&:active": {
    transform: "translateY(-1px)",
  },
}));

const CryptoChips = styled(Box)(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(1),
  marginTop: theme.spacing(2),
  justifyContent: "center",
}));

const CryptoChip = styled(Chip)(({ theme }) => ({
  backgroundColor: "rgba(7, 255, 114, 0.1)",
  color: LIGHT,
  border: "1px solid rgba(7, 255, 114, 0.35)",
  fontWeight: 600,
  fontSize: "0.75rem",
  height: "32px",
  borderRadius: "16px",
  transition: "all 0.3s ease",

  "&:hover": {
    backgroundColor: "rgba(7, 255, 114, 0.18)",
    borderColor: SECONDARY,
    transform: "translateY(-2px)",
    boxShadow: "0 4px 12px rgba(7, 255, 114, 0.35)",
  },
}));

const FloatingDecoration = styled(Box)(
  ({ theme, position = "top-right", delay = 0 }) => ({
    position: "absolute",
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    background: `radial-gradient(circle, rgba(7, 255, 114, 0.12), transparent)`,
    animation: `float 6s ease-in-out infinite ${delay}s`,
    zIndex: 0,
    opacity: 0.6,

    ...(position === "top-right" && { top: "120px", right: "50px" }),
    ...(position === "bottom-left" && { bottom: "120px", left: "50px" }),

    "@keyframes float": {
      "0%, 100%": {
        transform: "translateY(0px) scale(1)",
      },
      "50%": {
        transform: "translateY(-15px) scale(1.1)",
      },
    },

    [theme.breakpoints.down("md")]: {
      display: "none",
    },
  })
);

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
      background: linear-gradient(135deg, ${SECONDARY} 0%, rgba(7, 255, 114, 0.85) 100%) !important;
      color: ${DARK} !important;
      border: none !important;
      border-radius: 8px !important;
      padding: 10px 20px !important;
      font-weight: 600 !important;
    }
    
    /* Estilos adicionales para Select - MUY ESPECÍFICOS */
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
      background-color: rgba(7, 255, 114, 0.18) !important;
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

export default function WalletExternal() {
  const token = Cookies.get("token");
  const { client, loading, error } = useClient();
  const [coin, setCoin] = useState([]);
  const [network, setNetwork] = useState([]);
  const [processing, setProcessing] = useState(false);
  const [wallets, setWallets] = useState([]);
  const [errors, setErrors] = useState({
    wallet: false,
    currency: false,
    net: false,
    alias: false,
  });
  const [dataExtWallet, setDataExtWallet] = useState({
    wallet: "",
    currency: "",
    net: "",
    alias: "",
  });

  const supportedNetworks = ["TRON (TRC20)", "POLYGON", "ETHEREUM (ERC20)"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDataExtWallet({
      ...dataExtWallet,
      [name]: value,
    });

    if (name === "currency") {
      getNetworkForCoin(e.target.value);
    }

    setErrors({
      ...errors,
      [name]: value === "" ? true : false,
    });
  };

  const getAllCoins = async () => {
    const result = await coinsAllController(token);
    if (result.status === "success") {
      setCoin(result.data);
    }
  };

  const getNetworkForCoin = async (coin) => {
    const result = await netForCoinController(token);

    if (result.length > 0) {
      const filteredData = result.filter((item) => item.coinid.name === coin);
      setNetwork(filteredData);
    }
  };

  const saveWalletExternal = async () => {
    const newErrors = {
      wallet: dataExtWallet.wallet === "",
      currency: dataExtWallet.currency === "",
      net: dataExtWallet.net === "",
      alias: dataExtWallet.alias === "",
    };

    setErrors(newErrors);

    const isValid = !Object.values(newErrors).includes(true);

    if (isValid) {
      setProcessing(true);
      const consultaWallet = await getWalletOneController(
        dataExtWallet.wallet,
        client._id,
        token
      );

      if (consultaWallet.status) {
        Swal.fire({
          ...swalConfig,
          text: "La wallet ya existe.",
          icon: "error",
          showConfirmButton: false,
          timer: 2000,
        });
        setProcessing(false);
        return;
      }

      const result = await createWalletController(
        {
          idClient: client._id,
          wallet: dataExtWallet.wallet,
          currency: dataExtWallet.currency,
          net: dataExtWallet.net,
          alias: dataExtWallet.alias,
        },
        token
      );

      if (result.status) {
        setProcessing(false);
        setDataExtWallet({ wallet: "", currency: "", net: "", alias: "" });
        getWalletForClient();
        Swal.fire({
          ...swalConfig,
          text: "Wallet externa guardada exitosamente.",
          icon: "success",
          showConfirmButton: false,
          timer: 2000,
        });
      }
    } else {
      Swal.fire({
        ...swalConfig,
        text: "Hay errores en el formulario.",
        icon: "error",
        showConfirmButton: false,
        timer: 2000,
      });
    }
  };

  const getWalletForClient = async () => {
    const result = await getWalletForClientController(client._id, token);

    if (result.status) {
      setWallets(result.data);
    }
  };

  useEffect(() => {
    getAllCoins();
  }, []);

  useEffect(() => {
    if (client) {
      getWalletForClient();
    }
  }, [client]);

  return (
    <>
      <Loading show={processing} />
      <Fade in timeout={1000}>
        <WalletContainer>
          {/* Decoraciones flotantes */}
          <FloatingDecoration position="top-right" delay={0} />
          <FloatingDecoration position="bottom-left" delay={3} />

          {/* Header */}
          <SectionHeader>
            <SectionTitle variant="h4">
              <SectionIcon>
                <FontAwesomeIcon icon={faWallet} />
              </SectionIcon>
              Wallets Externas
            </SectionTitle>

            {/* Aviso importante */}
            <ImportantNotice
              severity="warning"
              icon={<FontAwesomeIcon icon={faExclamationTriangle} />}
            >
              <Typography component="div" sx={{ fontWeight: "bold", mb: 1 }}>
                IMPORTANTE - Redes de Pago Soportadas
              </Typography>
              <Typography component="div">
                Todos los pagos se realizarán en <strong>USDT</strong> a través
                de las redes <strong>TRON (TRC20)</strong>,{" "}
                <strong>POLYGON</strong>, y <strong>ETHEREUM (ERC20)</strong>.
                Asegúrate de tener una billetera compatible con estas redes.
              </Typography>

              <CryptoChips>
                {supportedNetworks.map((network, index) => (
                  <CryptoChip
                    key={index}
                    label={network}
                    icon={<FontAwesomeIcon icon={faNetworkWired} />}
                  />
                ))}
              </CryptoChips>
            </ImportantNotice>
          </SectionHeader>

          <Box sx={{ p: 3, position: "relative", zIndex: 2 }}>
            {/* Formulario para agregar wallet */}
            <Slide in direction="up" timeout={800}>
              <FormCard>
                <FormContent>
                  <FormTitle variant="h6">
                    <FontAwesomeIcon
                      icon={faPlus}
                      style={{ fontSize: "20px" }}
                    />
                    Agregar Nueva Wallet
                  </FormTitle>

                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <FormControl fullWidth required error={errors.currency}>
                        <StyledFormLabel htmlFor="fs-currency">
                          <FontAwesomeIcon
                            icon={faCoins}
                            className="form-icon"
                          />
                          Criptomoneda
                        </StyledFormLabel>
                        <StyledSelect
                          id="fs-currency"
                          name="currency"
                          value={dataExtWallet.currency}
                          onChange={handleChange}
                          fullWidth
                          variant="outlined"
                          startAdornment={
                            <InputAdornment position="start">
                              <FontAwesomeIcon
                                icon={faDollarSign}
                                style={{
                                  color: SECONDARY,
                                  fontSize: "16px",
                                }}
                              />
                            </InputAdornment>
                          }
                        >
                          {coin &&
                            coin.map((option) => (
                              <MenuItem key={option._id} value={option.name}>
                                {option.name}
                              </MenuItem>
                            ))}
                        </StyledSelect>
                        {errors.currency && (
                          <FormHelperText>
                            La criptomoneda es obligatoria
                          </FormHelperText>
                        )}
                      </FormControl>

                      <StyledFormLabel htmlFor="fs-alias">
                        <FontAwesomeIcon icon={faTag} className="form-icon" />
                        Alias de la Wallet
                      </StyledFormLabel>
                      <StyledTextField
                        id="fs-alias"
                        name="alias"
                        placeholder="Mi Wallet Personal"
                        fullWidth
                        value={dataExtWallet.alias}
                        onChange={handleChange}
                        required
                        error={errors.alias}
                        helperText={
                          errors.alias ? "El alias es obligatorio" : ""
                        }
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <FontAwesomeIcon
                                icon={faTag}
                                style={{
                                  color: SECONDARY,
                                  fontSize: "16px",
                                }}
                              />
                            </InputAdornment>
                          ),
                        }}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <FormControl fullWidth required error={errors.net}>
                        <StyledFormLabel htmlFor="fs-network">
                          <FontAwesomeIcon
                            icon={faNetworkWired}
                            className="form-icon"
                          />
                          Red Blockchain
                        </StyledFormLabel>
                        <StyledSelect
                          id="fs-network"
                          name="net"
                          value={dataExtWallet.net}
                          onChange={handleChange}
                          fullWidth
                          variant="outlined"
                          startAdornment={
                            <InputAdornment position="start">
                              <FontAwesomeIcon
                                icon={faGlobe}
                                style={{
                                  color: SECONDARY,
                                  fontSize: "16px",
                                }}
                              />
                            </InputAdornment>
                          }
                        >
                          {network &&
                            network.map((option, i) => (
                              <MenuItem key={i} value={option.code}>
                                {`${option.name} (${option.code})`}
                              </MenuItem>
                            ))}
                        </StyledSelect>
                        {errors.net && (
                          <FormHelperText>La red es obligatoria</FormHelperText>
                        )}
                      </FormControl>

                      <StyledFormLabel htmlFor="fs-wallet">
                        <FontAwesomeIcon
                          icon={faWallet}
                          className="form-icon"
                        />
                        Dirección de Wallet
                      </StyledFormLabel>
                      <StyledTextField
                        id="fs-wallet"
                        name="wallet"
                        placeholder="0x1234567890abcdef..."
                        fullWidth
                        value={dataExtWallet.wallet}
                        onChange={handleChange}
                        required
                        error={errors.wallet}
                        helperText={
                          errors.wallet
                            ? "La dirección de wallet es obligatoria"
                            : "Ingresa la dirección completa de tu wallet"
                        }
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <FontAwesomeIcon
                                icon={faLink}
                                style={{
                                  color: SECONDARY,
                                  fontSize: "16px",
                                }}
                              />
                            </InputAdornment>
                          ),
                        }}
                      />
                    </Grid>
                  </Grid>

                  {/* Botón de Guardar */}
                  <Zoom in timeout={1000} style={{ transitionDelay: "400ms" }}>
                    <Box display="flex" justifyContent="center" mt={4}>
                      <ActionButton onClick={saveWalletExternal}>
                        <FontAwesomeIcon
                          icon={faPlus}
                          style={{ fontSize: "16px" }}
                        />
                        Agregar Wallet
                      </ActionButton>
                    </Box>
                  </Zoom>
                </FormContent>
              </FormCard>
            </Slide>

            {/* Tabla de wallets existentes */}
            <Slide
              in
              direction="up"
              timeout={1000}
              style={{ transitionDelay: "200ms" }}
            >
              <Box>
                <WalletTable data={wallets} callback={getWalletForClient} />
              </Box>
            </Slide>
          </Box>
        </WalletContainer>
      </Fade>
    </>
  );
}

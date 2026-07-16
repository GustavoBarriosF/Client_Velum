import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Box,
  Typography,
  Chip,
  Card,
  CardContent,
  Fade,
  Zoom,
  Tooltip,
  useMediaQuery,
} from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";
import DeleteIcon from "@mui/icons-material/Delete";
import Swal from "sweetalert2";
import { deleteWalletController } from "@/controllers/walletExt.controller";
import Cookies from "js-cookie";
import Loading from "@/app/components/myComponents/Loading";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faWallet,
  faCoins,
  faNetworkWired,
  faTrash,
  faCopy,
  faTag,
  faTable,
  faExclamationTriangle,
} from "@fortawesome/free-solid-svg-icons";

// PALETA CORPORATIVA VELTRIXFUNDING
const PRIMARY = "#122034";
const SECONDARY = "#07ff72";
const DARK = "#262627";
const LIGHT = "#ffffff";

// Styled Components con tema dark Veltrix Funding - RESPONSIVE
const TableCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.96) 0%, 
    rgba(38, 38, 39, 0.9) 100%)`,
  backdropFilter: "blur(20px)",
  border: `1px solid rgba(7, 255, 114, 0.25)`,
  borderRadius: "20px",
  position: "relative",
  overflow: "hidden",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.4),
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
    boxShadow: "0 0 16px rgba(7, 255, 114, 0.7)",
  },

  [theme.breakpoints.down("sm")]: {
    borderRadius: "16px",
  },
}));

const TableHeader = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.15) 0%, 
    rgba(7, 255, 114, 0.08) 100%)`,
  backdropFilter: "blur(20px)",
  padding: theme.spacing(3),
  borderBottom: "1px solid rgba(7, 255, 114, 0.25)",

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2),
  },
}));

const TableTitle = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontWeight: 700,
  fontSize: "1rem",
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

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.9rem",
    gap: theme.spacing(1),
  },
}));

// TABLA DESKTOP RESPONSIVE
const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  background: "transparent",
  boxShadow: "none",

  "&::-webkit-scrollbar": {
    width: "8px",
    height: "8px",
  },
  "&::-webkit-scrollbar-track": {
    background: "rgba(18, 32, 52, 0.7)",
    borderRadius: "4px",
  },
  "&::-webkit-scrollbar-thumb": {
    background: `linear-gradient(180deg, ${SECONDARY}, rgba(7, 255, 114, 0.7))`,
    borderRadius: "4px",
    "&:hover": {
      background: `linear-gradient(180deg, rgba(7, 255, 114, 0.9), ${SECONDARY})`,
    },
  },

  [theme.breakpoints.down("md")]: {
    display: "none", // Ocultar tabla en mobile
  },
}));

const StyledTable = styled(Table)(({ theme }) => ({
  "& .MuiTableCell-root": {
    borderBottom: "1px solid rgba(7, 255, 114, 0.08)",
    padding: theme.spacing(2),

    [theme.breakpoints.down("lg")]: {
      padding: theme.spacing(1.5),
      fontSize: "0.8rem",
    },
  },
}));

const StyledTableHead = styled(TableHead)(({ theme }) => ({
  "& .MuiTableCell-head": {
    background: `linear-gradient(135deg, 
      rgba(7, 255, 114, 0.1) 0%, 
      rgba(18, 32, 52, 0.9) 100%)`,
    color: SECONDARY,
    fontWeight: 700,
    fontSize: "0.875rem",
    textTransform: "uppercase",
    letterSpacing: "1px",
    borderBottom: "2px solid rgba(7, 255, 114, 0.3)",
    padding: theme.spacing(2),

    [theme.breakpoints.down("lg")]: {
      fontSize: "0.75rem",
      padding: theme.spacing(1.5),
    },
  },
}));

const StyledTableBody = styled(TableBody)(({ theme }) => ({
  "& .MuiTableRow-root": {
    transition: "all 0.3s ease",

    "&:hover": {
      background: "rgba(7, 255, 114, 0.04)",
      transform: "translateY(-1px)",
      boxShadow: "0 4px 12px rgba(7, 255, 114, 0.1)",
    },
  },

  "& .MuiTableCell-body": {
    color: LIGHT,
    fontSize: "0.875rem",
    fontWeight: 500,

    [theme.breakpoints.down("lg")]: {
      fontSize: "0.75rem",
    },
  },
}));

// VERSIÓN MÓVIL - CARDS
const MobileContainer = styled(Box)(({ theme }) => ({
  display: "none",

  [theme.breakpoints.down("md")]: {
    display: "block",
    padding: theme.spacing(2),
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1),
  },
}));

const MobileWalletCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.96) 0%, 
    rgba(7, 255, 114, 0.08) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.25)",
  borderRadius: "16px",
  marginBottom: theme.spacing(2),
  position: "relative",
  overflow: "hidden",
  transition: "all 0.3s ease",
  boxShadow: `
    0 4px 16px rgba(0, 0, 0, 0.3),
    0 2px 8px rgba(7, 255, 114, 0.15)
  `,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: `linear-gradient(90deg, ${SECONDARY}, rgba(7, 255, 114, 0.8))`,
    borderRadius: "16px 16px 0 0",
  },

  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: `
      0 8px 24px rgba(0, 0, 0, 0.4),
      0 4px 12px rgba(7, 255, 114, 0.2)
    `,
  },

  [theme.breakpoints.down("sm")]: {
    borderRadius: "12px",
    marginBottom: theme.spacing(1.5),

    "&::before": {
      borderRadius: "12px 12px 0 0",
    },
  },
}));

const MobileCardContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(3),
  position: "relative",

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2),
  },
}));

const MobileCardHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  marginBottom: theme.spacing(2),
  flexWrap: "wrap",
  gap: theme.spacing(1),
}));

const MobileAliasContainer = styled(Box)(({ theme }) => ({
  flex: 1,
  minWidth: "200px",

  [theme.breakpoints.down("sm")]: {
    minWidth: "150px",
  },
}));

const MobileActionsContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(0.5),
  flexShrink: 0,
}));

const MobileInfoGrid = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: theme.spacing(2),

  [theme.breakpoints.up("sm")]: {
    gridTemplateColumns: "1fr 1fr",
  },
}));

const MobileInfoItem = styled(Box)(({ theme }) => ({
  background: "rgba(7, 255, 114, 0.04)",
  border: "1px solid rgba(7, 255, 114, 0.15)",
  borderRadius: "12px",
  padding: theme.spacing(2),
  transition: "all 0.3s ease",

  "&:hover": {
    background: "rgba(7, 255, 114, 0.08)",
    borderColor: "rgba(7, 255, 114, 0.25)",
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1.5),
    borderRadius: "10px",
  },
}));

const MobileInfoLabel = styled(Typography)(({ theme }) => ({
  color: SECONDARY,
  fontSize: "0.75rem",
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  marginBottom: theme.spacing(0.5),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.7rem",
  },
}));

const MobileInfoValue = styled(Box)(({ theme }) => ({
  color: LIGHT,
  fontSize: "0.875rem",
  fontWeight: 500,
  wordBreak: "break-all",

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.8rem",
  },
}));

const WalletAddressCell = styled(TableCell)(({ theme }) => ({
  maxWidth: "200px",

  "& .wallet-address": {
    fontFamily: "monospace",
    fontSize: "0.8rem",
    color: LIGHT,
    background: "rgba(7, 255, 114, 0.08)",
    padding: theme.spacing(0.5, 1),
    borderRadius: "8px",
    border: "1px solid rgba(7, 255, 114, 0.25)",
    cursor: "pointer",
    transition: "all 0.3s ease",
    display: "inline-block",
    maxWidth: "100%",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",

    "&:hover": {
      background: "rgba(7, 255, 114, 0.16)",
      borderColor: SECONDARY,
      transform: "translateY(-1px)",
    },

    [theme.breakpoints.down("lg")]: {
      fontSize: "0.7rem",
      padding: theme.spacing(0.4, 0.8),
    },
  },
}));

const MobileWalletAddress = styled(Box)(({ theme }) => ({
  fontFamily: "monospace",
  fontSize: "0.8rem",
  color: LIGHT,
  background: "rgba(7, 255, 114, 0.08)",
  padding: theme.spacing(1),
  borderRadius: "8px",
  border: "1px solid rgba(7, 255, 114, 0.25)",
  cursor: "pointer",
  transition: "all 0.3s ease",
  wordBreak: "break-all",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(1),

  "&:hover": {
    background: "rgba(7, 255, 114, 0.16)",
    borderColor: SECONDARY,
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.7rem",
    padding: theme.spacing(0.8),
    flexDirection: "column",
    alignItems: "flex-start",
    gap: theme.spacing(0.5),
  },
}));

const CurrencyChip = styled(Chip)(({ theme }) => ({
  backgroundColor: "rgba(7, 255, 114, 0.16)",
  color: SECONDARY,
  border: "1px solid rgba(7, 255, 114, 0.4)",
  fontWeight: 700,
  fontSize: "0.75rem",
  height: "32px",
  borderRadius: "16px",

  "& .MuiChip-label": {
    padding: "0 12px",
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },

  [theme.breakpoints.down("lg")]: {
    fontSize: "0.7rem",
    height: "28px",

    "& .MuiChip-label": {
      padding: "0 8px",
      gap: "4px",
    },
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.65rem",
    height: "24px",

    "& .MuiChip-label": {
      padding: "0 6px",
      gap: "3px",
    },
  },
}));

const NetworkChip = styled(Chip)(({ theme }) => ({
  backgroundColor: "rgba(7, 255, 114, 0.1)",
  color: SECONDARY,
  border: "1px solid rgba(7, 255, 114, 0.35)",
  fontWeight: 600,
  fontSize: "0.7rem",
  height: "28px",
  borderRadius: "14px",

  "& .MuiChip-label": {
    padding: "0 8px",
    display: "flex",
    alignItems: "center",
    gap: "4px",
  },

  [theme.breakpoints.down("lg")]: {
    fontSize: "0.65rem",
    height: "24px",

    "& .MuiChip-label": {
      padding: "0 6px",
      gap: "3px",
    },
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.6rem",
    height: "22px",

    "& .MuiChip-label": {
      padding: "0 5px",
      gap: "2px",
    },
  },
}));

const AliasChip = styled(Chip)(({ theme }) => ({
  backgroundColor: "rgba(7, 255, 114, 0.08)",
  color: SECONDARY,
  border: "1px solid rgba(7, 255, 114, 0.35)",
  fontWeight: 600,
  fontSize: "0.75rem",
  height: "30px",
  borderRadius: "15px",

  "& .MuiChip-label": {
    padding: "0 10px",
    display: "flex",
    alignItems: "center",
    gap: "4px",
  },

  [theme.breakpoints.down("lg")]: {
    fontSize: "0.7rem",
    height: "26px",

    "& .MuiChip-label": {
      padding: "0 8px",
      gap: "3px",
    },
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.65rem",
    height: "24px",

    "& .MuiChip-label": {
      padding: "0 6px",
      gap: "2px",
    },
  },
}));

const ActionButton = styled(IconButton)(({ theme, variant = "delete" }) => {
  const variants = {
    delete: {
      bg: "rgba(244, 67, 54, 0.1)",
      color: "#f44336",
      border: "rgba(244, 67, 54, 0.3)",
      hoverBg: "rgba(244, 67, 54, 0.2)",
    },
    copy: {
      bg: "rgba(7, 255, 114, 0.12)",
      color: SECONDARY,
      border: "rgba(7, 255, 114, 0.4)",
      hoverBg: "rgba(7, 255, 114, 0.2)",
    },
  };

  const style = variants[variant];

  return {
    width: "40px",
    height: "40px",
    backgroundColor: style.bg,
    border: `1px solid ${style.border}`,
    color: style.color,
    borderRadius: "10px",
    transition: "all 0.3s ease",
    marginLeft: theme.spacing(0.5),

    "&:hover": {
      backgroundColor: style.hoverBg,
      borderColor: style.color,
      transform: "translateY(-2px)",
      boxShadow: `0 4px 12px ${style.border}`,
    },

    [theme.breakpoints.down("lg")]: {
      width: "36px",
      height: "36px",
      marginLeft: theme.spacing(0.3),
    },

    [theme.breakpoints.down("sm")]: {
      width: "32px",
      height: "32px",
      marginLeft: theme.spacing(0.2),
      borderRadius: "8px",
    },
  };
});

const EmptyState = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: theme.spacing(6),
  textAlign: "center",
  color: LIGHT,

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(4),
  },
}));

const EmptyIcon = styled(Box)(({ theme }) => ({
  fontSize: "80px",
  color: SECONDARY,
  opacity: 0.7,
  marginBottom: theme.spacing(2),
  animation: "float 3s ease-in-out infinite",

  "@keyframes float": {
    "0%, 100%": {
      transform: "translateY(0px)",
    },
    "50%": {
      transform: "translateY(-10px)",
    },
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "60px",
  },
}));

const EmptyTitle = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontWeight: 700,
  fontSize: "1.5rem",
  marginBottom: theme.spacing(1),

  [theme.breakpoints.down("sm")]: {
    fontSize: "1.2rem",
  },
}));

const EmptySubtitle = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  opacity: 0.7,
  fontSize: "1rem",
  maxWidth: "400px",

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.9rem",
    maxWidth: "300px",
  },
}));

// Configuración personalizada para SweetAlert2 - TEMA DARK
const swalConfig = {
  customClass: {
    popup: "custom-swal-popup-dark",
    title: "custom-swal-title-dark",
    content: "custom-swal-content-dark",
    confirmButton: "custom-swal-confirm-dark",
    cancelButton: "custom-swal-cancel-dark",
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
      background: linear-gradient(135deg, ${SECONDARY} 0%, rgba(7, 255, 114, 0.9) 100%) !important;
      color: ${DARK} !important;
      border: none !important;
      border-radius: 8px !important;
      padding: 10px 20px !important;
      font-weight: 600 !important;
      margin: 0 8px !important;
    }
    .custom-swal-cancel-dark {
      background: transparent !important;
      color: ${LIGHT} !important;
      border: 2px solid rgba(7, 255, 114, 0.4) !important;
      border-radius: 8px !important;
      padding: 10px 20px !important;
      font-weight: 500 !important;
      margin: 0 8px !important;
    }
  `;
  document.head.appendChild(style);
}

const WalletTable = ({ data, callback }) => {
  const token = Cookies.get("token");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [processing, setProcessing] = useState(false);

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      Swal.fire({
        ...swalConfig,
        icon: "success",
        title: "¡Copiado!",
        text: "Dirección copiada al portapapeles",
        showConfirmButton: false,
        timer: 1500,
      });
    } catch (err) {
      console.error("Error al copiar:", err);
    }
  };

  const formatWalletAddress = (address) => {
    if (!address) return "";
    if (address.length <= 20) return address;
    return `${address.slice(0, 10)}...${address.slice(-10)}`;
  };

  const handleDelete = async (id) => {
    Swal.fire({
      ...swalConfig,
      icon: "warning",
      title: "¿Confirma la acción?",
      text: "Esta apunto de eliminar una de sus wallets externas.",
      cancelButtonColor: theme.palette.error.main,
      cancelButtonText: "Cancelar",
      showCancelButton: true,
      showConfirmButton: true,
      confirmButtonColor: theme.palette.primary.main,
      confirmButtonText: "Confirmar",
    }).then(async (response) => {
      if (response.isConfirmed) {
        setProcessing(true);
        const result = await deleteWalletController(id, token);
        setProcessing(false);
        if (result.status) {
          callback();
          Swal.fire({
            ...swalConfig,
            text: "Wallet externa eliminada exitosamente.",
            icon: "success",
            showConfirmButton: false,
            timer: 2000,
          });
        }
      }
    });
  };

  if (!data || data.length === 0) {
    return (
      <Fade in timeout={800}>
        <TableCard>
          <TableHeader>
            <TableTitle>
              <FontAwesomeIcon icon={faTable} style={{ fontSize: "20px" }} />
              Mis Wallets Registradas
            </TableTitle>
          </TableHeader>
          <EmptyState>
            <EmptyIcon>
              <FontAwesomeIcon icon={faWallet} />
            </EmptyIcon>
            <EmptyTitle>No hay wallets registradas</EmptyTitle>
            <EmptySubtitle>
              Agrega tu primera wallet externa para comenzar a recibir pagos
            </EmptySubtitle>
          </EmptyState>
        </TableCard>
      </Fade>
    );
  }

  return (
    <>
      <Loading show={processing} />
      <Fade in timeout={1000}>
        <TableCard>
          <TableHeader>
            <TableTitle>
              <FontAwesomeIcon icon={faTable} style={{ fontSize: "20px" }} />
              Mis Wallets Registradas ({data.length})
            </TableTitle>
          </TableHeader>

          {/* TABLA DESKTOP */}
          <CardContent sx={{ p: 0 }}>
            <StyledTableContainer component={Paper}>
              <StyledTable aria-label="wallets table">
                <StyledTableHead>
                  <TableRow>
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={1}>
                        <FontAwesomeIcon
                          icon={faTag}
                          style={{ fontSize: "14px" }}
                        />
                        Alias
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={1}>
                        <FontAwesomeIcon
                          icon={faWallet}
                          style={{ fontSize: "14px" }}
                        />
                        Dirección
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={1}>
                        <FontAwesomeIcon
                          icon={faCoins}
                          style={{ fontSize: "14px" }}
                        />
                        Moneda
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={1}>
                        <FontAwesomeIcon
                          icon={faNetworkWired}
                          style={{ fontSize: "14px" }}
                        />
                        Red
                      </Box>
                    </TableCell>
                    <TableCell align="center">
                      <Box
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        gap={1}
                      >
                        <FontAwesomeIcon
                          icon={faExclamationTriangle}
                          style={{ fontSize: "14px" }}
                        />
                        Acciones
                      </Box>
                    </TableCell>
                  </TableRow>
                </StyledTableHead>

                <StyledTableBody>
                  {data.map((row, index) => (
                    <Zoom
                      in
                      timeout={600}
                      style={{ transitionDelay: `${index * 100}ms` }}
                      key={row._id}
                    >
                      <TableRow>
                        <TableCell>
                          <AliasChip
                            label={
                              <Box display="flex" alignItems="center" gap={0.5}>
                                <FontAwesomeIcon
                                  icon={faTag}
                                  style={{ fontSize: "10px" }}
                                />
                                {row.alias}
                              </Box>
                            }
                            size="small"
                          />
                        </TableCell>

                        <WalletAddressCell>
                          <Tooltip
                            title="Click para copiar"
                            placement="top"
                            slotProps={{
                              tooltip: {
                                sx: {
                                  bgcolor: SECONDARY,
                                  color: PRIMARY,
                                },
                              },
                            }}
                          >
                            <div
                              className="wallet-address"
                              onClick={() => copyToClipboard(row.wallet)}
                            >
                              {formatWalletAddress(row.wallet)}
                            </div>
                          </Tooltip>
                        </WalletAddressCell>

                        <TableCell>
                          <CurrencyChip
                            label={
                              <Box display="flex" alignItems="center" gap={0.5}>
                                <FontAwesomeIcon
                                  icon={faCoins}
                                  style={{ fontSize: "10px" }}
                                />
                                {row.currency}
                              </Box>
                            }
                            size="small"
                          />
                        </TableCell>

                        <TableCell>
                          <NetworkChip
                            label={
                              <Box display="flex" alignItems="center" gap={0.5}>
                                <FontAwesomeIcon
                                  icon={faNetworkWired}
                                  style={{ fontSize: "8px" }}
                                />
                                {row.net}
                              </Box>
                            }
                            size="small"
                          />
                        </TableCell>

                        <TableCell align="center">
                          <Box
                            display="flex"
                            justifyContent="center"
                            alignItems="center"
                          >
                            <Tooltip
                              title="Copiar dirección"
                              placement="top"
                              slotProps={{
                                tooltip: {
                                  sx: {
                                    bgcolor: SECONDARY,
                                    color: PRIMARY,
                                  },
                                },
                              }}
                            >
                              <ActionButton
                                variant="copy"
                                onClick={() => copyToClipboard(row.wallet)}
                              >
                                <FontAwesomeIcon
                                  icon={faCopy}
                                  style={{ fontSize: "14px" }}
                                />
                              </ActionButton>
                            </Tooltip>

                            <Tooltip
                              title="Eliminar wallet"
                              placement="top"
                              slotProps={{
                                tooltip: {
                                  sx: {
                                    bgcolor: SECONDARY,
                                    color: PRIMARY,
                                  },
                                },
                              }}
                            >
                              <ActionButton
                                variant="delete"
                                onClick={() => handleDelete(row._id)}
                              >
                                <FontAwesomeIcon
                                  icon={faTrash}
                                  style={{ fontSize: "14px" }}
                                />
                              </ActionButton>
                            </Tooltip>
                          </Box>
                        </TableCell>
                      </TableRow>
                    </Zoom>
                  ))}
                </StyledTableBody>
              </StyledTable>
            </StyledTableContainer>

            {/* VERSIÓN MÓVIL - CARDS */}
            <MobileContainer>
              {data.map((wallet, index) => (
                <Zoom
                  in
                  timeout={600}
                  style={{ transitionDelay: `${index * 100}ms` }}
                  key={wallet._id}
                >
                  <MobileWalletCard>
                    <MobileCardContent>
                      {/* Header con Alias y Acciones */}
                      <MobileCardHeader>
                        <MobileAliasContainer>
                          <AliasChip
                            label={
                              <Box display="flex" alignItems="center" gap={0.5}>
                                <FontAwesomeIcon
                                  icon={faTag}
                                  style={{ fontSize: "10px" }}
                                />
                                {wallet.alias}
                              </Box>
                            }
                            size="small"
                          />
                        </MobileAliasContainer>

                        <MobileActionsContainer>
                          <Tooltip
                            title="Copiar dirección"
                            placement="top"
                            slotProps={{
                              tooltip: {
                                sx: {
                                  bgcolor: SECONDARY,
                                  color: PRIMARY,
                                },
                              },
                            }}
                          >
                            <ActionButton
                              variant="copy"
                              onClick={() => copyToClipboard(wallet.wallet)}
                            >
                              <FontAwesomeIcon
                                icon={faCopy}
                                style={{ fontSize: "14px" }}
                              />
                            </ActionButton>
                          </Tooltip>

                          <Tooltip
                            title="Eliminar wallet"
                            placement="top"
                            slotProps={{
                              tooltip: {
                                sx: {
                                  bgcolor: SECONDARY,
                                  color: PRIMARY,
                                },
                              },
                            }}
                          >
                            <ActionButton
                              variant="delete"
                              onClick={() => handleDelete(wallet._id)}
                            >
                              <FontAwesomeIcon
                                icon={faTrash}
                                style={{ fontSize: "14px" }}
                              />
                            </ActionButton>
                          </Tooltip>
                        </MobileActionsContainer>
                      </MobileCardHeader>

                      {/* Grid de Información */}
                      <MobileInfoGrid>
                        {/* Dirección de Wallet */}
                        <MobileInfoItem>
                          <MobileInfoLabel>
                            <FontAwesomeIcon icon={faWallet} />
                            Dirección
                          </MobileInfoLabel>
                          <MobileWalletAddress
                            onClick={() => copyToClipboard(wallet.wallet)}
                          >
                            <Box sx={{ wordBreak: "break-all" }}>
                              {wallet.wallet}
                            </Box>
                            <FontAwesomeIcon
                              icon={faCopy}
                              style={{
                                fontSize: "12px",
                                color: SECONDARY,
                                flexShrink: 0,
                              }}
                            />
                          </MobileWalletAddress>
                        </MobileInfoItem>

                        {/* Moneda */}
                        <MobileInfoItem>
                          <MobileInfoLabel>
                            <FontAwesomeIcon icon={faCoins} />
                            Moneda
                          </MobileInfoLabel>
                          <MobileInfoValue>
                            <CurrencyChip
                              label={
                                <Box
                                  display="flex"
                                  alignItems="center"
                                  gap={0.5}
                                >
                                  <FontAwesomeIcon
                                    icon={faCoins}
                                    style={{ fontSize: "10px" }}
                                  />
                                  {wallet.currency}
                                </Box>
                              }
                              size="small"
                            />
                          </MobileInfoValue>
                        </MobileInfoItem>

                        {/* Red */}
                        <MobileInfoItem>
                          <MobileInfoLabel>
                            <FontAwesomeIcon icon={faNetworkWired} />
                            Red
                          </MobileInfoLabel>
                          <MobileInfoValue>
                            <NetworkChip
                              label={
                                <Box
                                  display="flex"
                                  alignItems="center"
                                  gap={0.5}
                                >
                                  <FontAwesomeIcon
                                    icon={faNetworkWired}
                                    style={{ fontSize: "8px" }}
                                  />
                                  {wallet.net}
                                </Box>
                              }
                              size="small"
                            />
                          </MobileInfoValue>
                        </MobileInfoItem>
                      </MobileInfoGrid>
                    </MobileCardContent>
                  </MobileWalletCard>
                </Zoom>
              ))}
            </MobileContainer>
          </CardContent>
        </TableCard>
      </Fade>
    </>
  );
};

export default WalletTable;

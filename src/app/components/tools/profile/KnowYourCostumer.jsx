import {
  Button,
  Grid,
  Typography,
  Box,
  Card,
  CardContent,
  Alert,
  Fade,
  Slide,
  Zoom,
  LinearProgress,
  Chip,
} from "@mui/material";
import { useEffect, useState } from "react";
import { styled } from "@mui/material/styles";
import UpLegalDocument from "./know-your-customer/UpLegalDocument";
import {
  createDocumentController,
  getAllDocumentTypesController,
  getDocumentClientController,
  updateDocumentController,
} from "@/controllers/document.controller";
import Cookies from "js-cookie";
import { useClient } from "@/hooks/useClient";
import Swal from "sweetalert2";
import { useTheme } from "@mui/material/styles";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShieldHalved as faShieldCheck,
  faFileUpload,
  faCheckCircle,
  faClock,
  faExclamationTriangle,
  faFileText,
  faCloudUpload,
} from "@fortawesome/free-solid-svg-icons";

// PALETA CORPORATIVA
const PRIMARY = "#122034";
const SECONDARY = "#07ff72";
const DARK = "#262627";
const LIGHT = "#ffffff";

// Styled Components con tema dark Veltrix Funding
const KYCContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.97) 0%, 
    rgba(38, 38, 39, 0.94) 100%)`,
  borderRadius: "24px",
  overflow: "hidden",
  border: "1px solid rgba(7, 255, 114, 0.25)",
  boxShadow: `
    0 20px 60px rgba(0, 0, 0, 0.6),
    0 10px 30px rgba(7, 255, 114, 0.12),
    inset 0 1px 0 rgba(7, 255, 114, 0.18)
  `,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `radial-gradient(circle at 20% 30%, rgba(7, 255, 114, 0.09) 0%, transparent 55%),
                 radial-gradient(circle at 80% 70%, rgba(7, 255, 114, 0.05) 0%, transparent 55%)`,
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
      rgba(7, 255, 114, 0.6) 50%, 
      ${SECONDARY} 100%)`,
    borderRadius: "24px 24px 0 0",
    zIndex: 1,
    boxShadow: "0 0 18px rgba(7, 255, 114, 0.85)",
  },
}));

const SectionHeader = styled(Box)(({ theme }) => ({
  position: "relative",
  zIndex: 2,
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.18) 0%, 
    rgba(7, 255, 114, 0.08) 100%)`,
  backdropFilter: "blur(20px)",
  padding: theme.spacing(4),
  borderBottom: "1px solid rgba(7, 255, 114, 0.25)",
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, ${SECONDARY}, #6dffc0)`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 700,
  fontSize: "1.75rem",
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
  width: "60px",
  height: "60px",
  borderRadius: "16px",
  background: `linear-gradient(135deg, ${SECONDARY}, #6dffc0)`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: PRIMARY,
  fontSize: "28px",
  boxShadow: "0 8px 24px rgba(7, 255, 114, 0.35)",
}));

const SectionDescription = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontSize: "1.05rem",
  opacity: 0.9,
  lineHeight: 1.6,
  maxWidth: "600px",
}));

const ProgressCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(145deg, 
    rgba(18, 32, 52, 0.95) 0%, 
    rgba(38, 38, 39, 0.92) 100%)`,
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(7, 255, 114, 0.25)",
  borderRadius: "20px",
  marginBottom: theme.spacing(4),
  position: "relative",
  zIndex: 2,
  overflow: "hidden",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.5),
    0 4px 16px rgba(7, 255, 114, 0.1),
    inset 0 1px 0 rgba(7, 255, 114, 0.2)
  `,

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: `linear-gradient(90deg, ${SECONDARY}, #6dffc0)`,
    borderRadius: "20px 20px 0 0",
    boxShadow: "0 0 16px rgba(7, 255, 114, 0.8)",
  },
}));

const ProgressContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(3),
}));

const ProgressHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: theme.spacing(2),
}));

const ProgressTitle = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontWeight: 700,
  fontSize: "1.1rem",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
}));

const ProgressValue = styled(Typography)(({ theme }) => ({
  color: SECONDARY,
  fontWeight: 700,
  fontSize: "1.1rem",
}));

const StyledLinearProgress = styled(LinearProgress)(({ theme, progress }) => ({
  height: 12,
  borderRadius: 6,
  backgroundColor: "rgba(7, 255, 114, 0.1)",

  "& .MuiLinearProgress-bar": {
    borderRadius: 6,
    background:
      progress === 100
        ? `linear-gradient(90deg, #4caf50, #2e7d32)`
        : progress >= 75
        ? `linear-gradient(90deg, #ff9800, #f57c00)`
        : `linear-gradient(90deg, #2196f3, #1565c0)`,
    boxShadow:
      progress === 100
        ? "0 0 15px rgba(76, 175, 80, 0.4)"
        : progress >= 75
        ? "0 0 15px rgba(255, 152, 0, 0.4)"
        : "0 0 15px rgba(33, 150, 243, 0.4)",
  },
}));

const DocumentsGrid = styled(Grid)(({ theme }) => ({
  position: "relative",
  zIndex: 2,
  padding: theme.spacing(0, 3, 3, 3),
}));

const AlertStyled = styled(Alert)(({ theme, severity }) => {
  const severityColors = {
    info: {
      bg: "rgba(3, 169, 244, 0.1)",
      border: "rgba(3, 169, 244, 0.3)",
      color: "#03a9f4",
    },
    warning: {
      bg: "rgba(255, 152, 0, 0.1)",
      border: "rgba(255, 152, 0, 0.3)",
      color: "#ff9800",
    },
    success: {
      bg: "rgba(76, 175, 80, 0.1)",
      border: "rgba(76, 175, 80, 0.3)",
      color: "#4caf50",
    },
    error: {
      bg: "rgba(244, 67, 54, 0.1)",
      border: "rgba(244, 67, 54, 0.3)",
      color: "#f44336",
    },
  };

  const colors = severityColors[severity] || severityColors.info;

  return {
    backgroundColor: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.color,
    borderRadius: "12px",
    marginBottom: theme.spacing(3),
    backdropFilter: "blur(10px)",

    "& .MuiAlert-icon": {
      color: colors.color,
    },

    "& .MuiAlert-message": {
      fontWeight: 600,
      fontSize: "0.875rem",
    },
  };
});

const StatusChip = styled(Chip)(({ theme, status }) => {
  const statusStyles = {
    pendiente: {
      bg: "rgba(158, 158, 158, 0.2)",
      color: "#bdbdbd",
      border: "rgba(158, 158, 158, 0.4)",
    },
    revision: {
      bg: "rgba(3, 169, 244, 0.2)",
      color: "#03a9f4",
      border: "rgba(3, 169, 244, 0.4)",
    },
    aprobado: {
      bg: "rgba(76, 175, 80, 0.2)",
      color: "#4caf50",
      border: "rgba(76, 175, 80, 0.4)",
    },
    rechazado: {
      bg: "rgba(244, 67, 54, 0.2)",
      color: "#f44336",
      border: "rgba(244, 67, 54, 0.4)",
    },
  };

  const style = statusStyles[status] || statusStyles.pendiente;

  return {
    backgroundColor: style.bg,
    color: style.color,
    border: `1px solid ${style.border}`,
    fontWeight: 700,
    fontSize: "0.75rem",
    height: "32px",
    borderRadius: "16px",
    backdropFilter: "blur(10px)",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",

    "& .MuiChip-label": {
      padding: "0 12px",
      display: "flex",
      alignItems: "center",
      gap: "6px",
    },
  };
});

const ActionButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, ${SECONDARY} 0%, #6dffc0 100%)`,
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
    background: `linear-gradient(135deg, #6dffc0 0%, ${SECONDARY} 100%)`,
    transform: "translateY(-3px)",
    boxShadow: "0 12px 32px rgba(7, 255, 114, 0.55)",
  },

  "&:active": {
    transform: "translateY(-1px)",
  },
}));

const FloatingDecoration = styled(Box)(
  ({ theme, position = "top-left", delay = 0 }) => ({
    position: "absolute",
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    background: `radial-gradient(circle, rgba(7, 255, 114, 0.12), transparent)`,
    animation: `float 6s ease-in-out infinite ${delay}s`,
    zIndex: 0,
    opacity: 0.6,

    ...(position === "top-right" && { top: "100px", right: "50px" }),
    ...(position === "bottom-left" && { bottom: "100px", left: "50px" }),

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
      background: linear-gradient(135deg, ${SECONDARY} 0%, #6dffc0 100%) !important;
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

export default function KnowYourCostumer() {
  const token = Cookies.get("token");
  const { client, loading, error } = useClient();
  const theme = useTheme();
  const [listTypes, setListTypes] = useState([]);
  const [selectedFile, setSelectedFile] = useState([]);
  const [documentsClient, setDocumentsClient] = useState(null);

  // Calcular progreso de KYC
  const calculateProgress = () => {
    if (!listTypes.length) return 0;
    const uploadedDocs = Object.keys(selectedFile).length;
    return Math.round((uploadedDocs / listTypes.length) * 100);
  };

  const getStatusText = (status) => {
    switch (status) {
      case "pendiente":
        return "Pendiente";
      case "revision":
        return "En Revisión";
      case "aprobado":
        return "Aprobado";
      case "rechazado":
        return "Rechazado";
      default:
        return "Pendiente";
    }
  };

  const getKYCStatusMessage = () => {
    const progress = calculateProgress();

    if (client?.kyc) {
      return {
        severity: "success",
        message: "¡Felicitaciones! Tu cuenta ha sido completamente verificada.",
        icon: faCheckCircle,
      };
    }

    if (progress === 100) {
      return {
        severity: "info",
        message: "Todos los documentos han sido subidos. Esperando revisión...",
        icon: faClock,
      };
    }

    if (progress > 0) {
      return {
        severity: "warning",
        message: `Progreso del KYC: ${progress}%. Completa la subida de todos los documentos.`,
        icon: faFileUpload,
      };
    }

    return {
      severity: "info",
      message:
        "Para completar la verificación, sube todos los documentos requeridos.",
      icon: faFileText,
    };
  };

  const getAllDocumentTypes = async () => {
    const result = await getAllDocumentTypesController(token);

    if (result.status === "success") {
      setListTypes(result.data);
    }
  };

  const handleCheckboxClick = (file, docTypeId) => {
    if (selectedFile[docTypeId] === file) {
      setSelectedFile((prevDatos) => {
        const nuevosDatos = { ...prevDatos };
        delete nuevosDatos[docTypeId];
        return nuevosDatos;
      });
    } else {
      setSelectedFile((prevFile) => ({ ...prevFile, [docTypeId]: file }));
    }
  };

  const saveDocumentFile = async () => {
    Swal.fire({
      ...swalConfig,
      icon: "info",
      title: "¿Confirma la acción?",
      text: "Vas a guardar los archivos que has subido, estas completamente seguro. Luego de confirmar, no podrás modificar los documentos hasta que sean revisados.",
      cancelButtonColor: theme.palette.error.main,
      cancelButtonText: "Cancelar",
      showCancelButton: true,
      showConfirmButton: true,
      confirmButtonColor: theme.palette.primary.main,
      confirmButtonText: "Confirmar",
    }).then(async (response) => {
      if (response.isConfirmed) {
        try {
          const promises = Object.entries(selectedFile).map(
            async ([clave, valor]) => {
              const document =
                documentsClient &&
                documentsClient.find((obj) => obj.idDocumentType._id === clave);

              if (!document) {
                return createDocumentController(
                  {
                    idClient: client._id,
                    idDocumentType: clave,
                    documentBase: valor,
                    contentType: "jpg",
                    status: "revision",
                  },
                  token
                );
              } else if (document.status === "rechazado") {
                return updateDocumentController(
                  document._id,
                  {
                    documentBase: valor,
                    status: "revision",
                  },
                  token
                );
              }
            }
          );

          await Promise.all(promises);
          await getDocumentForClient();

          Swal.fire({
            ...swalConfig,
            text: "Todos los documentos se han guardado correctamente.",
            icon: "success",
            showConfirmButton: false,
            timer: 2500,
          });
        } catch (error) {
          Swal.fire({
            ...swalConfig,
            text: `Ocurrió un error al guardar los documentos: ${error.message}`,
            icon: "error",
            showConfirmButton: false,
            timer: 2500,
          });
        }
      } else {
        Swal.fire({
          ...swalConfig,
          text: `Has cancelado la operación.`,
          icon: "warning",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    });
  };

  const getDocumentForClient = async () => {
    const result = await getDocumentClientController(client._id, token);

    if (result.status === "success") {
      setDocumentsClient(result.data);
    } else {
      setDocumentsClient(null);
    }
  };

  const extractDocumentData = (documentsArray) => {
    return documentsArray.reduce((acc, document) => {
      const key = document.idDocumentType._id;
      const value = document.documentBase;
      acc[key] = value;
      return acc;
    }, {});
  };

  useEffect(() => {
    if (documentsClient && listTypes.length > 0) {
      listTypes.forEach((d) => {
        const document = documentsClient.filter(
          (obj) => obj.idDocumentType._id === d._id
        );

        if (document && document.length > 0) {
          const extractedData = extractDocumentData(document);

          setSelectedFile((prevFile) => ({
            ...prevFile,
            ...extractedData,
          }));
        }
      });
    }
  }, [documentsClient, listTypes]);

  useEffect(() => {
    getAllDocumentTypes();
  }, []);

  useEffect(() => {
    if (client) {
      getDocumentForClient();
    }
  }, [client]);

  const progress = calculateProgress();
  const statusMessage = getKYCStatusMessage();

  return (
    <Fade in timeout={1000}>
      <KYCContainer>
        {/* Decoraciones flotantes */}
        <FloatingDecoration position="top-right" delay={0} />
        <FloatingDecoration position="bottom-left" delay={3} />

        {/* Header */}
        <SectionHeader>
          <SectionTitle variant="h4">
            <SectionIcon>
              <FontAwesomeIcon icon={faShieldCheck} />
            </SectionIcon>
            Verificación de Identidad (KYC)
          </SectionTitle>
          <SectionDescription>
            Completa la verificación de tu identidad subiendo los documentos
            requeridos. Este proceso es necesario para garantizar la seguridad
            de tu cuenta.
          </SectionDescription>
        </SectionHeader>

        {/* Progreso del KYC */}
        <Box sx={{ p: 3, position: "relative", zIndex: 2 }}>
          <Slide in direction="up" timeout={800}>
            <ProgressCard>
              <ProgressContent>
                <ProgressHeader>
                  <ProgressTitle>
                    <FontAwesomeIcon
                      icon={statusMessage.icon}
                      style={{ fontSize: "20px" }}
                    />
                    Progreso de Verificación
                  </ProgressTitle>
                  <ProgressValue>{progress}%</ProgressValue>
                </ProgressHeader>
                <StyledLinearProgress
                  variant="determinate"
                  value={progress}
                  progress={progress}
                />
                <Box mt={2}>
                  <AlertStyled severity={statusMessage.severity}>
                    <Box display="flex" alignItems="center" gap={1}>
                      <FontAwesomeIcon
                        icon={statusMessage.icon}
                        style={{ fontSize: "16px" }}
                      />
                      {statusMessage.message}
                    </Box>
                  </AlertStyled>
                </Box>
              </ProgressContent>
            </ProgressCard>
          </Slide>

          {/* Grid de documentos */}
          <DocumentsGrid container spacing={3}>
            {listTypes.map((docType, index) => {
              const document =
                documentsClient &&
                documentsClient.filter(
                  (obj) => obj.idDocumentType._id === docType._id
                );

              const documentStatus =
                document && document.length > 0
                  ? document[0].status
                  : "pendiente";

              return (
                <Grid item xs={12} sm={6} lg={4} key={docType._id}>
                  <Slide
                    in
                    direction="up"
                    timeout={1000}
                    style={{ transitionDelay: `${index * 150}ms` }}
                  >
                    <Box position="relative">
                      {/* Chip de estado */}
                      <Box position="absolute" top={16} right={16} zIndex={10}>
                        <StatusChip
                          status={documentStatus}
                          label={
                            <Box display="flex" alignItems="center" gap={0.5}>
                              <FontAwesomeIcon
                                icon={
                                  documentStatus === "aprobado"
                                    ? faCheckCircle
                                    : documentStatus === "revision"
                                    ? faClock
                                    : documentStatus === "rechazado"
                                    ? faExclamationTriangle
                                    : faFileUpload
                                }
                                style={{ fontSize: "12px" }}
                              />
                              {getStatusText(documentStatus)}
                            </Box>
                          }
                          size="small"
                        />
                      </Box>

                      <UpLegalDocument
                        data={docType}
                        status={documentStatus}
                        value={selectedFile[docType._id]}
                        onChange={(value) => {
                          handleCheckboxClick(value, docType._id);
                        }}
                      />
                    </Box>
                  </Slide>
                </Grid>
              );
            })}
          </DocumentsGrid>

          {/* Botón de Guardar */}
          {client && !client.kyc && Object.keys(selectedFile).length > 0 && (
            <Zoom in timeout={1200} style={{ transitionDelay: "600ms" }}>
              <Box display="flex" justifyContent="center" mt={4}>
                <ActionButton variant="contained" onClick={saveDocumentFile}>
                  <FontAwesomeIcon
                    icon={faCloudUpload}
                    style={{ fontSize: "16px" }}
                  />
                  Guardar Documentos
                </ActionButton>
              </Box>
            </Zoom>
          )}
        </Box>
      </KYCContainer>
    </Fade>
  );
}

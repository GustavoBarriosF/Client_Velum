import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Fade,
  Zoom,
  IconButton,
  Chip,
  useMediaQuery,
} from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";
import InputFileUpload from "@/app/components/myComponents/InputFileUpload";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFileUpload,
  faCheckCircle,
  faClock,
  faExclamationTriangle,
  faImage,
  faEye,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";

// PALETA CORPORATIVA
const PRIMARY = "#122034";
const SECONDARY = "#07ff72";
const DARK = "#262627";
const LIGHT = "#ffffff";

// Styled Components con tema dark Veltrix Funding - COMPLETAMENTE RESPONSIVE
const DocumentCard = styled(Card)(({ theme, status }) => {
  const statusStyles = {
    pendiente: {
      bg: "rgba(158, 158, 158, 0.05)",
      border: "rgba(158, 158, 158, 0.2)",
      accent: "#9e9e9e",
    },
    revision: {
      bg: "rgba(3, 169, 244, 0.05)",
      border: "rgba(3, 169, 244, 0.2)",
      accent: "#03a9f4",
    },
    aprobado: {
      bg: "rgba(76, 175, 80, 0.05)",
      border: "rgba(76, 175, 80, 0.2)",
      accent: "#4caf50",
    },
    rechazado: {
      bg: "rgba(244, 67, 54, 0.05)",
      border: "rgba(244, 67, 54, 0.2)",
      accent: "#f44336",
    },
  };

  const style = statusStyles[status] || statusStyles.pendiente;

  return {
    background: `linear-gradient(145deg, 
      rgba(18, 32, 52, 0.96) 0%, 
      ${style.bg} 100%)`,
    backdropFilter: "blur(20px)",
    border: `1px solid ${style.border}`,
    borderRadius: "20px",
    height: "100%",
    minHeight: "400px",
    position: "relative",
    overflow: "hidden",
    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    cursor: "pointer",
    boxShadow: `
      0 8px 32px rgba(0, 0, 0, 0.35),
      0 4px 16px ${style.bg},
      inset 0 1px 0 rgba(7, 255, 114, 0.18)
    `,

    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "3px",
      background: `linear-gradient(90deg, ${style.accent}, ${style.accent}80)`,
      borderRadius: "20px 20px 0 0",
    },

    "&:hover": {
      transform: "translateY(-4px)",
      borderColor: style.accent,
      boxShadow: `
        0 16px 40px rgba(0, 0, 0, 0.45),
        0 8px 24px ${style.bg},
        inset 0 1px 0 rgba(7, 255, 114, 0.3)
      `,

      "& .document-preview": {
        transform: "scale(1.05)",
      },

      "& .upload-icon": {
        transform: "scale(1.1) rotate(5deg)",
        color: style.accent,
      },
    },

    // RESPONSIVE BREAKPOINTS
    [theme.breakpoints.down("md")]: {
      minHeight: "350px",
      borderRadius: "16px",

      "&::before": {
        borderRadius: "16px 16px 0 0",
      },

      "&:hover": {
        transform: "translateY(-2px)",
      },
    },

    [theme.breakpoints.down("sm")]: {
      minHeight: "320px",
      borderRadius: "12px",

      "&::before": {
        height: "2px",
        borderRadius: "12px 12px 0 0",
      },

      "&:hover": {
        transform: "translateY(-1px)",

        "& .document-preview": {
          transform: "scale(1.02)",
        },

        "& .upload-icon": {
          transform: "scale(1.05) rotate(3deg)",
        },
      },
    },
  };
});

const DocumentHeader = styled(Box)(({ theme }) => ({
  position: "relative",
  padding: theme.spacing(2),
  borderBottom: "1px solid rgba(7, 255, 114, 0.18)",
  background: `linear-gradient(135deg, 
    rgba(7, 255, 114, 0.12) 0%, 
    rgba(7, 255, 114, 0.06) 100%)`,

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(1.5),
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1.2),
  },
}));

const DocumentTitle = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontWeight: 700,
  fontSize: "1.1rem",
  lineHeight: 1.3,
  marginBottom: theme.spacing(0.5),
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",

  [theme.breakpoints.down("md")]: {
    fontSize: "1rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.9rem",
    lineHeight: 1.2,
    WebkitLineClamp: 1,
  },
}));

const DocumentDescription = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontSize: "0.8rem",
  opacity: 0.7,
  lineHeight: 1.4,
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",

  [theme.breakpoints.down("md")]: {
    fontSize: "0.75rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.7rem",
    lineHeight: 1.3,
    WebkitLineClamp: 1,
  },
}));

const DocumentContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(2),
  height: "calc(100% - 120px)",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  position: "relative",

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(1.5),
    height: "calc(100% - 100px)",
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1.2),
    height: "calc(100% - 80px)",
  },
}));

const PreviewContainer = styled(Box)(({ theme }) => ({
  width: "100%",
  height: "200px",
  borderRadius: "12px",
  overflow: "hidden",
  position: "relative",
  marginBottom: theme.spacing(2),
  background: "rgba(7, 255, 114, 0.04)",
  border: "1px dashed rgba(7, 255, 114, 0.25)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all 0.3s ease",

  [theme.breakpoints.down("md")]: {
    height: "150px",
    borderRadius: "10px",
    marginBottom: theme.spacing(1.5),
  },

  [theme.breakpoints.down("sm")]: {
    height: "120px",
    borderRadius: "8px",
    marginBottom: theme.spacing(1),
  },
}));

const DocumentImage = styled("img")(({ theme }) => ({
  width: "100%",
  height: "100%",
  objectFit: "cover",
  transition: "transform 0.3s ease",
  borderRadius: "8px",

  [theme.breakpoints.down("sm")]: {
    borderRadius: "6px",
  },
}));

const PlaceholderIcon = styled(Box)(({ theme }) => ({
  fontSize: "60px",
  color: "rgba(7, 255, 114, 0.35)",
  transition: "all 0.3s ease",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: theme.spacing(1),

  [theme.breakpoints.down("md")]: {
    fontSize: "50px",
    gap: theme.spacing(0.8),
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "40px",
    gap: theme.spacing(0.5),
  },
}));

const PlaceholderText = styled(Typography)(({ theme }) => ({
  color: "rgba(247, 247, 247, 0.6)",
  fontSize: "0.75rem",
  textAlign: "center",
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.5px",

  [theme.breakpoints.down("md")]: {
    fontSize: "0.7rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.65rem",
    letterSpacing: "0.3px",
  },
}));

const StatusBadge = styled(Chip)(({ theme, status }) => {
  const statusStyles = {
    pendiente: {
      bg: "rgba(158, 158, 158, 0.2)",
      color: "#9e9e9e",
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
    position: "absolute",
    top: 8,
    right: 8,
    zIndex: 2,
    backgroundColor: style.bg,
    color: style.color,
    border: `1px solid ${style.border}`,
    fontWeight: 700,
    fontSize: "0.7rem",
    height: "28px",
    borderRadius: "14px",
    backdropFilter: "blur(10px)",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",

    "& .MuiChip-label": {
      padding: "0 8px",
      display: "flex",
      alignItems: "center",
      gap: "4px",
    },

    [theme.breakpoints.down("md")]: {
      fontSize: "0.65rem",
      height: "24px",
      borderRadius: "12px",
      top: 6,
      right: 6,

      "& .MuiChip-label": {
        padding: "0 6px",
        gap: "3px",
      },
    },

    [theme.breakpoints.down("sm")]: {
      fontSize: "0.6rem",
      height: "22px",
      borderRadius: "11px",
      top: 4,
      right: 4,

      "& .MuiChip-label": {
        padding: "0 5px",
        gap: "2px",
      },
    },
  };
});

const ActionButtons = styled(Box)(({ theme }) => ({
  position: "absolute",
  bottom: 8,
  right: 8,
  display: "flex",
  gap: theme.spacing(0.5),
  opacity: 0,
  transition: "opacity 0.3s ease",

  ".DocumentCard:hover &": {
    opacity: 1,
  },

  [theme.breakpoints.down("md")]: {
    bottom: 6,
    right: 6,
    gap: theme.spacing(0.3),
  },

  [theme.breakpoints.down("sm")]: {
    bottom: 4,
    right: 4,
    gap: theme.spacing(0.2),
    opacity: 1, // Siempre visible en móvil
  },
}));

const ActionButton = styled(IconButton)(({ theme, variant = "default" }) => {
  const variants = {
    view: {
      bg: "rgba(3, 169, 244, 0.2)",
      color: "#03a9f4",
      border: "rgba(3, 169, 244, 0.4)",
    },
    delete: {
      bg: "rgba(244, 67, 54, 0.2)",
      color: "#f44336",
      border: "rgba(244, 67, 54, 0.4)",
    },
  };

  const style = variants[variant] || variants.view;

  return {
    width: "32px",
    height: "32px",
    backgroundColor: style.bg,
    border: `1px solid ${style.border}`,
    color: style.color,
    borderRadius: "8px",
    backdropFilter: "blur(10px)",
    transition: "all 0.3s ease",

    "&:hover": {
      backgroundColor: style.bg.replace("0.2", "0.3"),
      borderColor: style.color,
      transform: "scale(1.1)",
    },

    [theme.breakpoints.down("md")]: {
      width: "28px",
      height: "28px",
      borderRadius: "6px",

      "&:hover": {
        transform: "scale(1.05)",
      },
    },

    [theme.breakpoints.down("sm")]: {
      width: "24px",
      height: "24px",
      borderRadius: "5px",

      "&:hover": {
        transform: "scale(1.02)",
      },
    },
  };
});

const UploadSection = styled(Box)(({ theme }) => ({
  width: "100%",
  textAlign: "center",

  [theme.breakpoints.down("sm")]: {
    "& .MuiButton-root": {
      fontSize: "0.75rem",
      padding: theme.spacing(1, 2),
    },
  },
}));

const FileInfo = styled(Typography)(({ theme }) => ({
  color: LIGHT,
  fontSize: "0.7rem",
  opacity: 0.6,
  marginTop: theme.spacing(1),
  fontStyle: "italic",

  [theme.breakpoints.down("md")]: {
    fontSize: "0.65rem",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "0.6rem",
    marginTop: theme.spacing(0.5),
    lineHeight: 1.2,
  },
}));

// Componente responsive específico para móvil
const MobileDocumentLayout = styled(Box)(({ theme }) => ({
  display: "none",

  [theme.breakpoints.down("sm")]: {
    display: "block",
  },
}));

const DesktopDocumentLayout = styled(Box)(({ theme }) => ({
  display: "block",

  [theme.breakpoints.down("sm")]: {
    display: "none",
  },
}));

const MobileCompactView = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  height: "100%",
  gap: theme.spacing(1),
}));

const MobilePreviewSection = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
}));

const MobileUploadSection = styled(Box)(({ theme }) => ({
  padding: theme.spacing(1),
  borderTop: "1px solid rgba(7, 255, 114, 0.16)",
  background: "rgba(7, 255, 114, 0.04)",
}));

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

const getStatusIcon = (status) => {
  switch (status) {
    case "pendiente":
      return faFileUpload;
    case "revision":
      return faClock;
    case "aprobado":
      return faCheckCircle;
    case "rechazado":
      return faExclamationTriangle;
    default:
      return faFileUpload;
  }
};

export default function UpLegalDocument({ data, onChange, value, status }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [isHovered, setIsHovered] = useState(false);

  const canUpload = status !== "revision" && status !== "aprobado";
  const hasValue = value !== undefined;

  const handleViewDocument = (e) => {
    e.stopPropagation();
    if (hasValue) {
      window.open(value, "_blank");
    }
  };

  const handleDeleteDocument = (e) => {
    e.stopPropagation();
    if (canUpload && hasValue) {
      onChange(undefined);
    }
  };

  return (
    <Fade in timeout={800}>
      <DocumentCard
        className="DocumentCard"
        status={status}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Status Badge */}
        <StatusBadge
          status={status}
          label={
            <Box display="flex" alignItems="center" gap={0.5}>
              <FontAwesomeIcon
                icon={getStatusIcon(status)}
                style={{ fontSize: isMobile ? "8px" : "10px" }}
              />
              {isMobile
                ? getStatusText(status).substring(0, 3)
                : getStatusText(status)}
            </Box>
          }
          size="small"
        />

        {/* Header */}
        <DocumentHeader>
          <DocumentTitle variant="h6">{data.name}</DocumentTitle>
          <DocumentDescription variant="body2">
            {data.description}
          </DocumentDescription>
        </DocumentHeader>

        {/* Content - Version Desktop */}
        <DesktopDocumentLayout>
          <DocumentContent>
            <PreviewContainer className="document-preview">
              {hasValue ? (
                <Zoom in timeout={600}>
                  <DocumentImage src={value} alt={data.name} />
                </Zoom>
              ) : (
                <PlaceholderIcon className="upload-icon">
                  <FontAwesomeIcon icon={faImage} />
                  <PlaceholderText>
                    {canUpload ? "Subir Documento" : "Sin Documento"}
                  </PlaceholderText>
                </PlaceholderIcon>
              )}
            </PreviewContainer>

            {/* Upload Section */}
            {canUpload && (
              <UploadSection>
                <InputFileUpload
                  onChange={(e) => {
                    onChange(e);
                  }}
                />
                <FileInfo>
                  Archivos aceptados: JPG, PNG, JPEG (Máx. 5MB)
                </FileInfo>
              </UploadSection>
            )}

            {/* Action Buttons */}
            {hasValue && (
              <ActionButtons>
                <ActionButton
                  variant="view"
                  onClick={handleViewDocument}
                  title="Ver documento"
                >
                  <FontAwesomeIcon
                    icon={faEye}
                    style={{ fontSize: isMobile ? "10px" : "14px" }}
                  />
                </ActionButton>

                {canUpload && (
                  <ActionButton
                    variant="delete"
                    onClick={handleDeleteDocument}
                    title="Eliminar documento"
                  >
                    <FontAwesomeIcon
                      icon={faTrash}
                      style={{ fontSize: isMobile ? "10px" : "14px" }}
                    />
                  </ActionButton>
                )}
              </ActionButtons>
            )}
          </DocumentContent>
        </DesktopDocumentLayout>

        {/* Content - Version Mobile */}
        <MobileDocumentLayout>
          <DocumentContent>
            <MobileCompactView>
              <MobilePreviewSection>
                <PreviewContainer className="document-preview">
                  {hasValue ? (
                    <Zoom in timeout={600}>
                      <DocumentImage src={value} alt={data.name} />
                    </Zoom>
                  ) : (
                    <PlaceholderIcon className="upload-icon">
                      <FontAwesomeIcon icon={faImage} />
                      <PlaceholderText>
                        {canUpload ? "Subir" : "Sin Doc"}
                      </PlaceholderText>
                    </PlaceholderIcon>
                  )}
                </PreviewContainer>

                {/* Action Buttons para móvil */}
                {hasValue && (
                  <ActionButtons>
                    <ActionButton
                      variant="view"
                      onClick={handleViewDocument}
                      title="Ver documento"
                    >
                      <FontAwesomeIcon
                        icon={faEye}
                        style={{ fontSize: "10px" }}
                      />
                    </ActionButton>

                    {canUpload && (
                      <ActionButton
                        variant="delete"
                        onClick={handleDeleteDocument}
                        title="Eliminar documento"
                      >
                        <FontAwesomeIcon
                          icon={faTrash}
                          style={{ fontSize: "10px" }}
                        />
                      </ActionButton>
                    )}
                  </ActionButtons>
                )}
              </MobilePreviewSection>

              {/* Upload Section para móvil */}
              {canUpload && (
                <MobileUploadSection>
                  <UploadSection>
                    <InputFileUpload
                      onChange={(e) => {
                        onChange(e);
                      }}
                    />
                    <FileInfo>JPG, PNG, JPEG (5MB máx.)</FileInfo>
                  </UploadSection>
                </MobileUploadSection>
              )}
            </MobileCompactView>
          </DocumentContent>
        </MobileDocumentLayout>
      </DocumentCard>
    </Fade>
  );
}

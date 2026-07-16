"use client";
import PageContainer from "@/app/components/container/PageContainer";
import Loading from "@/app/components/myComponents/Loading";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { styled } from "@mui/material/styles";
import { Box, Button, Grid } from "@mui/material";
import ChallengeDetails from "@/app/components/evaluation/get-challenge/ChallengeDetails";
import PDFTermsReader from "@/app/components/myComponents/PDFTermsRender";
import OrderModal from "@/app/components/evaluation/get-challenge/OrderModal";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { getChallengeByMonth } from "@/controllers/challenge.controller";
import Cookies from "js-cookie";
import { useClient } from "@/hooks/useClient";

const ChartGrid = styled(Grid)(({ theme }) => ({
  "& .MuiGrid-item": {
    display: "flex",
    flexDirection: "column",
  },
}));

const ActionButtons = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(2),
  justifyContent: "space-between",
  marginTop: 12,
}));

const ActionButton = styled(Button)(
  ({ theme, variant: buttonVariant = "primary" }) => {
    const variants = {
      primary: {
        bg: "linear-gradient(135deg, #07ff72 0%, #05cc5b 100%)",
        color: "#122034",
        hoverBg: "linear-gradient(135deg, #05cc5b 0%, #07ff72 100%)",
        shadow: "0 6px 20px rgba(7, 255, 114, 0.4)",
      },
      secondary: {
        bg: "transparent",
        color: "#f44336",
        border: "2px solid rgba(244, 67, 54, 0.4)",
        hoverBg: "rgba(244, 67, 54, 0.1)",
        shadow: "0 6px 20px rgba(244, 67, 54, 0.2)",
      },
    };

    const style = variants[buttonVariant];

    return {
      background: style.bg,
      color: style.color,
      border: style.border || "none",
      fontWeight: 700,
      fontSize: "1rem",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      borderRadius: "14px",
      padding: theme.spacing(1.5, 3),
      minWidth: "160px",
      minHeight: "52px",
      boxShadow: style.shadow,
      transition: "all 0.4s ease",
      position: "relative",
      overflow: "hidden",

      "&::before": {
        content: '""',
        position: "absolute",
        top: 0,
        left: "-100%",
        width: "100%",
        height: "100%",
        background: `linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)`,
        transition: "left 0.6s ease",
      },

      "&:hover": {
        background: style.hoverBg,
        transform: "translateY(-3px)",
        boxShadow:
          buttonVariant === "primary"
            ? "0 8px 30px rgba(7, 255, 114, 0.6)"
            : "0 8px 30px rgba(244, 67, 54, 0.4)",

        "&::before": {
          left: "100%",
        },
      },

      "&:active": {
        transform: "translateY(-1px)",
      },

      "&:disabled": {
        background: "rgba(158, 158, 158, 0.2)",
        color: "rgba(255, 255, 255, 0.5)",
        boxShadow: "none",
        transform: "none",
        border: "2px solid rgba(158, 158, 158, 0.3)",

        "&::before": {
          display: "none",
        },
      },
    };
  }
);

export default function InfoChallenge() {
  const router = useRouter();
  const params = useSearchParams();
  const idPlan = params.get("idPlan");
  const cuponCode = params.get("cuponCode");
  const token = Cookies.get("token");
  const { client } = useClient();
  const [process, setProcess] = useState(false);
  const [data, setData] = useState([]);
  const [openOrder, setOpenOrder] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [challengeLength, setChallengeLength] = useState(0);

  const handleClose = () => {
    setOpenOrder(false);
    setTermsAccepted(false);
  };

  // Función que recibe la respuesta del componente PDF
  const handleTermsAcceptance = (accepted) => {
    console.log("Términos aceptados:", accepted);
    if (accepted) {
      setTermsAccepted(accepted);
    } else {
      setTermsAccepted(accepted);
    }
  };

  const infoSaleChallengeMonth = async () => {
    setProcess(true);
    const resChallengeByMonth = await getChallengeByMonth(
      token,
      2025,
      12,
      client?._id
    );

    setProcess(false);

    if (resChallengeByMonth?.status === "success") {
      setChallengeLength(resChallengeByMonth?.data?.challenges?.length);
    } else {
      setChallengeLength(0);
    }
  };

  useEffect(() => {
    infoSaleChallengeMonth();
  }, [token, client]);

  useEffect(() => {
    const resInfoPlan = localStorage.getItem("infoPlan");
    setData(JSON.parse(resInfoPlan));
  }, []);

  useEffect(() => {
    if (termsAccepted) {
      setOpenOrder(true);
    } else {
      setOpenOrder(false);
    }
  }, [termsAccepted]);

  return (
    <>
      <Loading show={process} />
      <OrderModal
        open={openOrder}
        handleClose={handleClose}
        data={data}
        cuponCode={cuponCode}
        isAccepted={termsAccepted}
        lengthChallenge={challengeLength}
      />
      <PageContainer
        title="Obtener Desafío"
        description="Paginas para comprar desafios Veltrix Funding"
      >
        {data?.rules?.length > 0 && (
          <ChartGrid container spacing={3} mt={1}>
            <Grid item xs={12} lg={7}>
              <PDFTermsReader
                pdfUrl="/documents/terminos-y-condiciones.pdf"
                onTermsAccepted={handleTermsAcceptance}
                termsAccepted={termsAccepted}
                setTermsAccepted={setTermsAccepted}
                title="Términos y Condiciones de Servicio"
              />
              <ActionButtons>
                <ActionButton
                  variant="primary"
                  onClick={() => {
                    setOpenOrder(true);
                  }}
                  disabled={!termsAccepted}
                  startIcon={
                    <FontAwesomeIcon
                      icon={faShoppingCart}
                      style={{ fontSize: "16px" }}
                    />
                  }
                >
                  Compra
                </ActionButton>
              </ActionButtons>
            </Grid>
            <Grid item xs={12} lg={5}>
              <ChallengeDetails data={data.rules} capital={data.capitalPlan} />
            </Grid>
          </ChartGrid>
        )}
      </PageContainer>
    </>
  );
}

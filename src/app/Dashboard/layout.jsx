"use client";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import { styled, useTheme } from "@mui/material/styles";
import React from "react";
import Header from "./layout/vertical/header/Header";
import Sidebar from "./layout/vertical/sidebar/Sidebar";
import Customizer from "./layout/shared/customizer/Customizer";
import Navigation from "./layout/horizontal/navbar/Navigation";
import HorizontalHeader from "./layout/horizontal/header/Header";
import { useSelector } from "react-redux";
import { useUser } from "@/hooks/useUser";

// === Paleta VeltrixFunding ===
const COLORS = {
  primary: "#122034",
  secondary: "#07ff72",
  dark: "#262627",
  light: "#ffffff",
};

// Fondo general renovado
const MainWrapper = styled("div")(({ theme }) => ({
  display: "flex",
  width: "100%",
  height: "100vh",
  overflow: "hidden",
  background: `
    radial-gradient(circle at 20% 80%, rgba(7,255,114,0.08), transparent 55%),
    radial-gradient(circle at 80% 20%, rgba(7,255,114,0.06), transparent 55%),
    ${COLORS.primary}
  `,
  position: "relative",
}));

const PageWrapper = styled("div")(({ theme }) => ({
  display: "flex",
  flexGrow: 1,
  flexDirection: "column",
  zIndex: 1,
  width: "100%",
  backgroundColor: "transparent",
}));

const ContentArea = styled(Box)(({ theme }) => ({
  height: "calc(100vh - 120px)",
  padding: theme.spacing(1, 0),
  position: "relative",
  zIndex: 2,
  overflow: "auto",
  "&::-webkit-scrollbar": {
    width: "8px",
  },
  "&::-webkit-scrollbar-track": {
    background: "rgba(255,255,255,0.05)",
    borderRadius: "4px",
  },
  "&::-webkit-scrollbar-thumb": {
    background: COLORS.secondary,
    borderRadius: "4px",
    "&:hover": {
      background: "#0aff88",
    },
  },
}));

export default function RootLayout({ children }) {
  const customizer = useSelector((state) => state.customizer);
  const theme = useTheme();
  const user = useUser();

  return (
    <MainWrapper>
      {/* Sidebar */}
      {!customizer.isHorizontal && <Sidebar />}

      <PageWrapper
        className="page-wrapper"
        sx={{
          ...(customizer.isCollapse && {
            [theme.breakpoints.up("lg")]: {
              ml: `${customizer.MiniSidebarWidth}px`,
            },
          }),
        }}
      >
        {/* Header */}
        {customizer.isHorizontal ? <HorizontalHeader /> : <Header />}

        {/* Navigation (horizontal mode) */}
        {customizer.isHorizontal && <Navigation />}

        <Container
          sx={{
            py: 4,
            maxWidth: {
              sx: "100%",
              md:
                customizer.isLayout === "boxed"
                  ? "78%!important"
                  : "100%!important",
            },
          }}
        >
          <ContentArea>{user && children}</ContentArea>
        </Container>

        {/* <Customizer /> */}
      </PageWrapper>
    </MainWrapper>
  );
}

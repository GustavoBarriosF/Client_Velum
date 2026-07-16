// ForexSymbols.jsx - Con estado vacío y paleta Veltrix Funding
import dynamic from "next/dynamic";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });
import { useTheme } from "@mui/material/styles";
import { useEffect, useState } from "react";
import { Grid, Box, Typography } from "@mui/material";
import Image from "next/image";
import ParentCard from "../../shared/ParentCard";

export default function ForexSymbols({ data }) {
  const [month, setMonth] = useState("1");
  const [dataGraph, setDataGraph] = useState({ labels: [], values: [] });

  const handleChange = (event) => {
    setMonth(event.target.value);
  };

  // Paleta de colores Veltrix Funding (versión variada)
  const capitalFundedPalette = [
    "#04cc5a", // Verde oscuro
    "#07ff72", // Verde neón principal
    "#39ff94", // Verde claro
    "#03b347", // Verde muy oscuro
    "#5fffaa", // Verde muy claro
    "#028a3d", // Verde profundo
    "#0dd674", // Verde brillante
    "#06e868", // Verde medio brillante
  ];

  const separateLabelsAndValues = () => {
    const labels = [];
    const values = [];

    // Lista de símbolos a filtrar (depósitos, retiros, etc.)
    const filteredSymbols = [
      "DEPOSIT",
      "WITHDRAW",
      "RETIRO",
      "DEPOSITO",
      "CASH",
      "MONEY",
      "TRANSFER",
      "BALANCE",
      "CREDIT",
      "DEBIT",
      "PAYOUT",
      "CASHOUT",
      "WITHDRAWAL",
      "DEPOSIT_BONUS",
      "WITHDRAW_BONUS",
    ];

    // Recorrer el array y llenar los arrays labels y values
    data?.forEach((item) => {
      // Verificar si el símbolo debe ser filtrado
      const shouldFilter = filteredSymbols.some((filtered) =>
        item.symbol.toUpperCase().includes(filtered)
      );

      // Solo agregar si no está en la lista de filtrados
      if (!shouldFilter) {
        labels.push(item.symbol); // Añadir el símbolo al array labels
        values.push(item.value); // Añadir el valor de count al array values
      }
    });

    // Retornar ambos arrays
    return { labels, values };
  };

  useEffect(() => {
    if (data) {
      setDataGraph(separateLabelsAndValues());
    }
  }, [data]);

  const optionspiechart = {
    chart: {
      id: "pie-chart",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      foreColor: "#122034", // Color de texto Veltrix Funding
      toolbar: {
        show: false,
      },
      animations: {
        enabled: true,
        easing: "easeinout",
        speed: 600,
      },
    },
    labels: dataGraph.labels,
    dataLabels: {
      enabled: true,
      style: {
        fontSize: "10px",
        fontWeight: 600,
        colors: ["#fff"],
      },
    },
    plotOptions: {
      pie: {
        donut: {
          size: "60px",
        },
        expandOnClick: true,
      },
    },
    legend: {
      show: true,
      position: "bottom",
      width: "50px",
      fontSize: "10px",
      fontWeight: 500,
      labels: {
        colors: "rgba(255, 255, 255, 0.9)",
        useSeriesColors: false,
      },
      markers: {
        width: 10,
        height: 10,
      },
    },
    colors: capitalFundedPalette,
    tooltip: {
      enabled: true,
      theme: "light",
      style: {
        fontSize: "11px",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
      },
      fillSeriesColor: false,
      y: {
        formatter: function (val) {
          return val + " actividad";
        },
      },
    },
    stroke: {
      show: true,
      width: 1,
      colors: ["rgba(255, 255, 255, 0.8)"],
    },
  };

  const seriespiechart = dataGraph.values;

  // Estado vacío cuando no hay datos
  const EmptyState = () => (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "240px",
        color: "#ffffff",
      }}
    >
      <Image
        src="/images/logos/VELTRIXIcono 500x500.png"
        alt="Veltrix Funding Logo"
        width={80}
        height={80}
        style={{ marginBottom: "16px", opacity: 0.7 }}
      />
      <Typography variant="body1" sx={{ color: "#ffffff", opacity: 0.8 }}>
        No hay datos
      </Typography>
    </Box>
  );

  return (
    <>
      <Grid item lg={12} md={12} xs={12}>
        <ParentCard title="Símbolos más rentables">
          {!data || dataGraph.labels.length === 0 ? (
            <EmptyState />
          ) : (
            <Chart
              options={optionspiechart}
              series={seriespiechart}
              type="pie"
              height="240px"
              width={"100%"}
            />
          )}
        </ParentCard>
      </Grid>
    </>
  );
}

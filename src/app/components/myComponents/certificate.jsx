import React from "react";
import { Box, Typography, Container, Stack, Grid } from "@mui/material";
import { fondoCertificado } from "@/utils/certificadoImagen";
import { formatearFechaUTC, formatearNombreyApellido } from "@/utils/helpers";

export default function Certificate({
  firstName,
  lastName,
  fase,
  fecha,
  typeMarket,
  typeChallenge,
  account,
  namePlan,
}) {
  const colorLetra = "#122034";

  function obtenerTextoCertificado() {
    if (typeChallenge === "1 Fase") {
      return (
        <>
          <strong>¡Excelente trabajo!</strong> Has completado con éxito la única
          etapa del desafío de {typeMarket} utilizando la cuenta
          <strong> {account}</strong>. Este resultado refleja tu disciplina,
          enfoque y compromiso en tu desarrollo como trader. ¡Sigue avanzando!
        </>
      );
    }

    if (typeChallenge === "2 Fases") {
      if (fase === 1) {
        return (
          <>
            ¡Gran logro! Has superado la fase inicial del desafío de{" "}
            {typeMarket}, compuesto por dos etapas, operando con la cuenta{" "}
            <strong>{account}</strong>. Este paso demuestra tu esfuerzo
            constante y te impulsa aún más hacia tu objetivo como trader. ¡Vamos
            por la siguiente fase!
          </>
        );
      } else if (fase === 2) {
        return (
          <>
            ¡Impresionante! Has culminado la segunda y última etapa del desafío
            de {typeMarket} con la cuenta <strong>{account}</strong>. Tu
            constancia, disciplina y enfoque quedaron reflejados en todo el
            proceso. ¡Felicidades por este excelente resultado!
          </>
        );
      }
    }

    return (
      <>
        <strong>¡Gran trabajo!</strong> Has alcanzado un nuevo hito dentro de tu
        proceso como trader.
      </>
    );
  }

  return (
    <Box
      sx={{
        width: "1070px",
        height: "770px",
        bgcolor: "white",
        backgroundImage: `url(${fondoCertificado})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        py: 5,
        px: 8,
        position: "relative",
      }}
    >
      <Stack textAlign="end">
        <Typography color={colorLetra} variant="h6">
          VeltrixFunding.com
        </Typography>
      </Stack>
      <Grid container spacing={1} sx={{ py: 8 }}>
        <Grid item xs={12} sx={{ pb: 5 }}>
          <Typography
            variant="h1"
            fontWeight="bold"
            gutterBottom
            color={colorLetra}
          >
            Felicidades
          </Typography>
          <Typography
            variant="h1"
            fontWeight="bold"
            gutterBottom
            color={colorLetra}
            fontSize={52}
          >
            {`${formatearNombreyApellido(firstName)} ${formatearNombreyApellido(
              lastName
            )}`}
          </Typography>
        </Grid>
        <Grid item xs={7}>
          <Typography gutterBottom fontSize={16} color={colorLetra}>
            {obtenerTextoCertificado()}
          </Typography>
        </Grid>
        <Grid item xs={5} />
        <Grid item xs={7} sx={{ pb: 2 }}>
          <Typography gutterBottom fontSize={16} color={colorLetra}>
            Nos alegra muchísimo contar contigo. Confiamos plenamente en que,
            trabajando juntos, podremos alcanzar resultados extraordinarios.
            Estás muy cerca de cumplir tus objetivos y avanzar hacia un nivel
            superior. ¡Continúa con esa misma energía!
          </Typography>
        </Grid>
        <Grid item xs={5} />
        <Grid item xs={7}>
          <Typography gutterBottom fontSize={16} color="#07ff72">
            {`El presente certiﬁcado fue realizado el día ${formatearFechaUTC(
              fecha
            )}.`}
          </Typography>
        </Grid>
        <Grid item xs={5} />
        <Grid
          item
          xs={7}
          position="absolute"
          bottom={50}
          left={135}
          textAlign="center"
        ></Grid>
        <Grid item xs={5} />
      </Grid>
    </Box>
  );
}

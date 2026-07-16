// components/TradingModal.js
import React, { useEffect, useState } from "react";
import {
  Modal,
  Box,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Grid,
} from "@mui/material";
import { OrderModifyController } from "@/controllers/mt5Client.controller";
import Swal from "sweetalert2";
import Loading from "../../myComponents/Loading";

const ModalModificaOrden = ({ open, handleClose, data, token }) => {
  const [tp, setTp] = useState("");
  const [sl, setSl] = useState("");
  const [lots, setLots] = useState("");
  const [process, setProcess] = useState(false);

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 500,
    bgcolor: "background.paper",
    borderRadius: "8px",
    boxShadow: 24,
    p: 4,
  };

  const modificaOrden = async () => {
    handleClose();
    setProcess(true);

    const result = await OrderModifyController(
      token,
      data.ticket,
      sl,
      tp,
      lots
    );

    setProcess(false);

    if (result.status) {
      Swal.fire({
        text: "Orden modificada de forma Satisfactoria",
        icon: "success",
        showConfirmButton: false,
        timer: 2500,
        width: 300,
      });
    } else {
      Swal.fire({
        text: result.data.message,
        icon: "error",
        showConfirmButton: false,
        timer: 2500,
        width: 300,
      });
    }

    setTp("");
    setSl("");
    setLots("");
  };

  useEffect(() => {
    if (data) {
      setTp(data.takeProfit);
      setSl(data.stopLoss);
      setLots(data.lots);
    }
  }, [data]);

  return (
    <>
      <Loading show={process} />
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-title" variant="h6" component="h2" mb={2}>
            Modificar Posición
          </Typography>

          <Grid container spacing={2} mt={2}>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Stop Loss"
                type="number"
                value={sl}
                InputProps={{ inputProps: { min: 0, step: 0.01 } }}
                onChange={(e) => {
                  setSl(e.target.value);
                }}
              />
            </Grid>

            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Take Profit"
                type="number"
                value={tp}
                InputProps={{ inputProps: { min: 0, step: 0.01 } }}
                onChange={(e) => {
                  setTp(e.target.value);
                }}
              />
            </Grid>

            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Lotaje"
                type="number"
                value={lots}
                InputProps={{ inputProps: { min: 0, step: 0.01 } }}
                onChange={(e) => {
                  setLots(e.target.value);
                }}
              />
            </Grid>
          </Grid>

          <Button
            disabled={tp === "" && sl === "" ? true : false}
            variant="contained"
            fullWidth
            color="warning"
            onClick={() => {
              modificaOrden();
            }}
            sx={{ mt: 2 }}
          >
            {`Modify #${data && data.ticket} ${data && data.orderType} ${
              data && data.lots
            } ${data && data.symbol} ${data && data.closePrice}`}
          </Button>

          <Button
            variant="contained"
            fullWidth
            color="primary"
            onClick={() => {
              setTp("");
              setSl("");
              setLots("");
              handleClose();
            }}
            sx={{ mt: 2 }}
          >
            Close
          </Button>
        </Box>
      </Modal>
    </>
  );
};

export default ModalModificaOrden;

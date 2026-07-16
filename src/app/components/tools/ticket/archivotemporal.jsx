<Grid container spacing={2} mb={4}>
  <Grid item xs={3}>
    <Button onClick={() => filterTickets("Total")} fullWidth color="primary">
      <Grid elevation={3} sx={{ padding: 2, textAlign: "center" }}>
        <Typography variant="h3">8</Typography>
        <Typography pt={1} variant="h6">
          Total Tickets
        </Typography>
      </Grid>
    </Button>
  </Grid>
  <Grid item xs={3}>
    <Button onClick={() => filterTickets("Pending")} fullWidth color="warning">
      <Grid elevation={3} sx={{ padding: 2, textAlign: "center" }}>
        <Typography variant="h3" color="warning">
          2
        </Typography>
        <Typography pt={1} variant="h6">
          Pending Tickets
        </Typography>
      </Grid>
    </Button>
  </Grid>
  <Grid item xs={3}>
    <Button onClick={() => filterTickets("Open")} fullWidth color="success">
      <Grid elevation={3} sx={{ padding: 2, textAlign: "center" }}>
        <Typography variant="h3">1</Typography>
        <Typography pt={1} variant="h6">
          Open Tickets
        </Typography>
      </Grid>
    </Button>
  </Grid>
  <Grid item xs={3}>
    <Button onClick={() => filterTickets("Closed")} fullWidth color="error">
      <Grid elevation={3} sx={{ padding: 2, textAlign: "center" }}>
        <Typography variant="h3">2</Typography>
        <Typography pt={1} variant="h6">
          Closed Tickets
        </Typography>
      </Grid>
    </Button>
  </Grid>
</Grid>;

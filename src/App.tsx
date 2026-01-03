import Typography from "@mui/material/Typography";
import "./App.css";
import Search from "./components/Search";
import Grid from "@mui/material/Grid";

function App() {
  return (
    <Grid
      direction="column"
      sx={{
        justifyContent: "center",
        alignItems: "flex-start",
      }}
      spacing={4}
    >
      <Typography variant="h3" mb={5} color="primary">
        Super search app
      </Typography>

      <Search placeholder="Pesquisar...." />
    </Grid>
  );
}

export default App;

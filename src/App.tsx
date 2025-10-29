import { Box, Container, Typography } from "@mui/material";
import "./App.css";
import AddHabitForm from "./components/addHabbitForm";
import HabitList from "./components/habitList";
import HabitStats from "./components/habitStats";

function App() {
  return (
    <>
      <Container maxWidth="md">
        <Box sx={{ my: 4 }}>
          <Typography variant="h2" component="h1" gutterBottom align="center">
            Habit Tracker
          </Typography>
          <AddHabitForm />
          <HabitList />
          <HabitStats />
        </Box>
      </Container>
    </>
  );
}

export default App;

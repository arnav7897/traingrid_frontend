import { AppProvider } from "./app/providers/AppProvider";
import { AuthGate } from "./features/auth/pages/LoginPage";
import "./App.css";

function App() {
  return (
    <AppProvider>
      <AuthGate />
    </AppProvider>
  );
}

export default App;

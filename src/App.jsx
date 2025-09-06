import AppRouter from './router/AppRouter';
import { AlumniProvider } from "./context/AlumniContext";

function App() {
  return  <AlumniProvider> 
      <AppRouter />
    </AlumniProvider>
}

export default App;
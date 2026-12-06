import { AppRouter } from './routes/AppRouter';
import 'react-toastify/dist/ReactToastify.css';

export default function App() {
  return (
    <div className="app-shell">
      <AppRouter />
    </div>
  );
}

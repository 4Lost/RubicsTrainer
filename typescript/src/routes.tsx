import { useRoutes } from "react-router-dom";

import Home from "./pages/home";
import WikiRoutes from "./pages/wiki/routes";

export default function App() {
  return useRoutes([
  {path:"/", element:<Home />,},
  ...WikiRoutes
  ]);
}

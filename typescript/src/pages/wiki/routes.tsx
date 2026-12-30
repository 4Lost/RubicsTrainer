import Wiki from "./index.tsx";
import Layout from "./components/layout";
import Page from "./components/page";

const WikiRoutes = [
  {path:"/wiki", element:<Wiki />,},
  {
    path:"/wiki/:cube",
    element:<Layout />,
    children: [{
      path: ":alg",
      element: <Page />,
    }],
  },
];

export default WikiRoutes;

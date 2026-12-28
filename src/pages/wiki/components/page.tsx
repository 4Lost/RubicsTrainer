import { useParams } from "react-router-dom";

import algorithms from "./../algorithms";

function WikiPage() {
  const { cube, alg } = useParams();

  const group = algorithms.find(entry => entry.id === cube);
  const page = group?.items?.find(item => item.id === alg);

  if (!page) {
    return <h1>Page not found</h1>;
  }

  return page.page;
}

export default WikiPage;

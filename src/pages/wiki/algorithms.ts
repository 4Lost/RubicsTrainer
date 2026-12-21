import c3x3x3 from "/assets/wiki/3x3x3.svg";

export const algorithms = [
  {
    id: "2x2x2-rubics",
    icon: c3x3x3,
    name: "3x3x3 Rubic's cube",
    items: [
      {
        id: "notation",
        name: "Notation",
        path: "/wiki/2x2x2-rubics-notation",
      },
    ],
  },
  {
    id: "3x3x3-rubics",
    icon: c3x3x3,
    name: "3x3x3 Rubic's cube",
    items: [
      {
        id: "notation",
        name: "Notation",
        path: "/wiki/3x3x3-rubics-notation",
      },
      {
        id: "beginner",
        name: "Beginner",
        path: "/wiki/3x3x3-rubics-beginner",
      },
      {
        id: "cfop",
        name: "Fridrich (CFOP)",
        path: "/wiki/3x3x3-rubics-fridrich",
      },
    ],
  },
];

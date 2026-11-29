export const PROJECTS_LIST = [
  {
    header: "Disscuss",
    text: "Reddit wannabe but with some preferences style of mine.",
    detail: {
      stacks: "React, Express, Mongo",
      descriptions:
        "Disscuss is a platform to share and exchange ideas, designed to accomodate more on user interaction, such as threaded comments.",
      features:
        "The UI features including dark mode, dialog based interactions (creating post, submitting form, viewing post), threaded comments style, infinite fetch posts (server-side pagination), tags categories, and also multi-step validation form. In server-side it also has authentication and authorization system (jwt-token).",
      gif: "https://media4.giphy.com/media/j3mZ0w4038EKNMtZuI/giphy.gif",
      linkto: "https://github.com/falahsuta/Projects-1-Unamed",
      giflink: "https://media2.giphy.com/media/iFsJzdqaQ3v66NGXXZ/giphy.gif",
    },
  },
  {
    header: "Info Extractor",
    text:
      "Web based app to extract relevant information given text/articles input.",
    detail: {
      stacks: "Flask (Python)",
      descriptions:
        "Web based app to extract relevant information within news / article such as dates of events, or number of peoples involed.",
      features:
        "Input is very open to any news/articles related, search-engine styles app that gives all information relevant. It uses variance algorithm to extract the information such as boyer moore, KMP, and simple regex",
      gif: "https://media3.giphy.com/media/J4hThbQO89hS5HHp2m/giphy.gif",
      linkto: "https://github.com/falahsuta/Info-Extraction",
      giflink: "https://media2.giphy.com/media/hqg68DMCEhLhvekK3d/giphy.gif",
    },
  },
  {
    header: "Portofolio",
    text: "A Personal website for showcase project i have done in past.",
    detail: {
      stacks: "React (Javascript)",
      descriptions: "Portofolio web written in react to showcase projects.",
      features:
        "Single page application, page transition, some dialog interactions, and simple animations",
      gif: "https://media3.giphy.com/media/RG4AAhncolcEuHNiox/giphy.gif",
      linkto: "https://github.com/falahsuta/Personal-Web-",
      giflink: "https://media3.giphy.com/media/UWzoTLkoxDW8t1EASN/giphy.gif",
    },
  },
  {
    header: "15-Puzzle Solver",
    text: "CLI based visualizer for solving 15-puzzle using branch and bound.",
    detail: {
      stacks: "Python",
      descriptions:
        "Command-line based app that solves 15 puzzle problems and display the steps processes. It uses branch and bound algorithm for solving the puzzle problems.",
      features:
        "Detail information related to particular problems, and shows step-by-step the solving processes.",
      gif: "https://media1.giphy.com/media/LkwIrR6xRrs0jO98Yb/giphy.gif",
      linkto: "https://github.com/falahsuta/15-solver",
      giflink: "https://media3.giphy.com/media/eg9wtzO4w6nhdsjXs4/giphy.gif",
    },
  },
];

export const PROJECTS_DETAIL_BY_HEADER = PROJECTS_LIST.reduce((acc, item) => {
  acc[item.header] = item.detail;
  return acc;
}, {});

// get the rroot element
const root = document.getElementById("root");

// Create elemnt without JSX
const element = React.createElement(
  "h1",
  null,
  "Hello React without Babel & webpack"
);

// Render element
ReactDOM.createRoot(root).render(element);

import { Tab } from "./Tab";

const App = () => {

  const items = [
    {
      id: "HTML",
      label: "HTML",
      content: "The HyperText Markup Language or HTML is the standard markup language for documents designed to be displayed in a web browser."
    },
    { id: "CSS",
      label: "CSS",
      content: "Cascading Style Sheets is a style sheet language used for describing the presentation of a document written in a markup language such as HTML or XML."
    },
    {
      id: "JS",
      label: "JavaScript",
      content: "JavaScript, often abbreviated as JS, is a programming language that : one of the core technologies of the World Wide web, alongside HTML ar CSS"
    },
  ]

  return  <Tab items={items}/>
  
}

export default App;

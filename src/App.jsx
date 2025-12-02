import { useState } from "react";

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

  const [ value, setValue ] = useState("HTML");


  return (
    <>
    <div className="button-container">
      {items.map((item) => (
        <button 
        key={item.id} 
        className={["button", item.id === value && "button-selected"]
          .filter(Boolean)
          .join(" ")
        } 
        onClick={() => setValue(item.id)}
        >{item.label}
        </button>
      )
    )
  }
    </div>
      {items.map((item) => (
      <div key={item.id} hidden={item.id !== value}>
        <p>{item.content}</p>
      </div>
      )
    )}
     </>
  )
  
}

export default App;

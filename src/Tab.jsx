import { useState } from "react";

const Tab = ({items}) => {

    const [value, setValue] = useState("HTML");

    return (
        <div>
            <div className="button-container">
                {items.map(({id, label}) => (
                    <button 
                    key={id}
                    onClick={() => setValue(id)}
                    className={
                        ["button", value === id && "button-selected"]
                        .filter(Boolean)
                        .join(" ")}
                    >
                        {label}
                    </button>

                ))}
            </div>
            <div>
                {items.map(({id, content}) => (
                    <div 
                    key={id}
                    hidden={value !== id}
                    >
                        {content}
                    </div>
                ))}
            </div>
        </div>
    )
}

export {Tab};
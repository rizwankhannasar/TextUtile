import React, { useState } from "react";

export default function TextForm(props) {
    const handleUpClick = ()=>{
        // console.log("Uppercase was clicked." + text)
        let newText = text.toUpperCase();
        setText(newText) // to change the state/ will change the text
        props.showAlert("Converted to Uppercase!", "success");
    }
    const handleDownClick = ()=>{
        // console.log("Uppercase was clicked." + text)
        let newText = text.toLowerCase();
        setText(newText) // to change the state/ will change the text
        props.showAlert("Converted to Lowercase!", "success");
    }

    const handleresetClick = ()=>{
        let newText = "";
        setText(newText) 
        props.showAlert("Reset the text!", "success");

    }
    const handleextraspaces = ()=>{
        let newText = text.split(/[ ] + /);
        setText(newText.join(" ")) 
        props.showAlert("handled the extra spaces!", "success");
    }
    const handleTitleCaseClick = () => {
      const newText = text
      .toLowerCase()
      .split(" ")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
      setText(newText);
      props.showAlert("Converted to Title Case!", "success");
};
const handleReverseClick = () => {
  const newText = text.split("").reverse().join("");
  setText(newText);
  props.showAlert("Text Reversed!", "success");
};

// Then you can show in the UI: “Sentences: {getSentenceCount()}”
const handleDownloadClick = () => {
  const element = document.createElement("a");
  const file = new Blob([text], { type: "text/plain" });
  element.href = URL.createObjectURL(file);
  element.download = "myText.txt";
  document.body.appendChild(element); // Required for Firefox
  element.click();
  document.body.removeChild(element);
};


    const handlecopyClick = () => {
    console.log("I am copy")
    var text = document.getElementById("myBox");
    text.select();
    navigator.clipboard.writeText(text.value);
    props.showAlert("Copied to Clipboard!", "success");
};

const handlePasteClick = async () => {
  try {
    const clipText = await navigator.clipboard.readText();
    setText(clipText);
  } catch(err) {
    console.error('Failed to paste: ', err);
  }
  
};
    const handleOnChange = (event)=>{
        // console.log("On Change.")
        setText(event.target.value)
    }

    const [text, setText] = useState("");
    // text = "New text"; // wrong way to update the text
    //setText("New text") // Correct way to update the text
    return(
        <>
        
        <div className="container" style={{color: props.mode===`dark`? `white`:`black`}} >
            <h1>{props.heading}</h1>
            <div className="mb-3">
            <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode===`dark`?`grey`:`white`, color: props.mode===`dark`? `white`:`black`}} id="myBox" rows="12"></textarea>
            </div>
            <button className="btn btn-primary"      onClick={handleUpClick}>Convert to Uppercase</button>
            <button className="btn btn-primary mx-2" onClick={handleDownClick}>Convert to Lowercase</button>
            <button className="btn btn-primary mx-1" onClick={handleresetClick}>Resset text</button>
            <button className="btn btn-primary mx-1" onClick={handlecopyClick}>Copy text</button>
            <button className="btn btn-primary mx-1" onClick={handlePasteClick}>Paste text</button>
            <button className="btn btn-primary mx-1" onClick={handleextraspaces}>Handle extra sapces</button>
            <button className="btn btn-primary mx-1" onClick={handleTitleCaseClick}>Title Case</button>
            <button className="btn btn-primary mx-2" onClick={handleReverseClick}>Reverse Text</button>
            <button className="btn btn-primary mx-2" onClick={handleDownloadClick}>Download Text</button>
        </div>
        <div className="container my-3" style={{color: props.mode===`dark`? `white`:`black`}}>
            <h2>Your text summary</h2>
        <p>{(text.split(" ").length) - 1} words {text.length} characters</p>
        <p>{0.08 * text.split(" ").length} Minutes read</p>
        <h2>Preview</h2>
        <p>{text.length>0?text:"Enter the text in textbox to preview"}</p>
        </div>
        </>
    )
}

"use client";
import { useEffect, useRef, useState } from "react";
import { toPng } from "html-to-image";
import hljs from "highlight.js";
import javascript from "highlight.js/lib/languages/javascript";
import python from "highlight.js/lib/languages/python";
import cpp from "highlight.js/lib/languages/cpp";
import xml from "highlight.js/lib/languages/xml"; // XML handles HTML

// Register the language once outside the component
hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("python", python);
hljs.registerLanguage("cpp", cpp);
hljs.registerLanguage("html: xml", xml);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const languageMap: { [key: string]: any } = {
  javascript,
  python,
  cpp,
  html: xml,
};

export default function Home() {
  const elementRef = useRef(null);
  
  // State definitions
  const [theme, setTheme] = useState("Crimson");
  const [darkToggle, setDarkToggle] = useState(true);
  const [inputText, setInputText] = useState("");
  const [dynamicPadding, setDynamicPadding] = useState("64");
  const [language, setLanguage] = useState("javascript");
  const [backgroundColor, setBackgroundColor] = useState(
    "linear-gradient(140deg, rgb(255, 99, 99), rgb(115, 52, 52))"
  );


  // Convert HTML element to PNG
  const htmlToImageConvert = () => {
    if (!elementRef.current) return;
    
    toPng(elementRef.current, { cacheBust: false })
      .then((dataUrl) => {
        const link = document.createElement("a");
        link.download = "code-snippet.png";
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.error("Oops, something went wrong!", err);
      });
  };

  // Auto-resize the textarea height based on content
  function autoResize() {
    const textarea = document.getElementById("myTextarea");
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = textarea.scrollHeight + "px";
    }
  }

  useEffect(() => {
    autoResize();
  }, [inputText]);


  // Handle Theme and Background color changes
  const themeChange = (value: string) => {
    if (value === "Crimson") {
      setBackgroundColor("linear-gradient(140deg, rgb(255, 99, 99), rgb(115, 52, 52))");
    } else if (value === "Purple") {
      setBackgroundColor("linear-gradient(140deg, rgb(165, 142, 251), rgb(233, 191, 248))");
    } else {
      setBackgroundColor("linear-gradient(140deg, rgb(142, 199, 251), rgb(28, 85, 145))");
    }
  };

  const handleColor = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = event.target;
    setTheme(value);
    themeChange(value);
  };

  // Logic to render the highlighted code
 const formatTextarea = () => {
  // Dynamically register the language chosen by the user
  hljs.registerLanguage(language, languageMap[language]); 

  const highlightedCode = hljs.highlight(inputText || "// Start typing...", {
    language: language,
  }).value;

  return (
    <pre
      className={`Editor_formatted__x4nkp hljs ${theme.toLowerCase()}Theme`}
      dangerouslySetInnerHTML={{ __html: highlightedCode }}
    ></pre>
  );
};

  return (
    <div className="flex flex-col justify-center items-center mx-auto min-h-screen bg-slate-900 p-4">
      {/* Capture Container: This is what becomes the image */}
      <div
        ref={elementRef}
        className={`transition-all duration-300 w-full max-w-4xl flex justify-center items-center rounded-lg ${
          dynamicPadding === "128" ? "p-10 md:p-32" : 
          dynamicPadding === "64" ? "p-8 md:p-20" : 
          dynamicPadding === "32" ? "p-6 md:p-14" : "p-4 md:p-8"
        }`}
        style={{ backgroundImage: backgroundColor }}
      >
        {/* Editor Window */}
        <div
          className="w-full h-auto min-h-112px rounded-xl shadow-2xl overflow-hidden"
          style={darkToggle ? { backgroundColor: "rgba(0,0,0,.75)" } : { backgroundColor: "white" }}
        >
          {/* Header: Traffic Lights & Filename */}
          <div className="flex items-center h-12 px-4 border-b border-white/5">
            <div className="flex gap-1.5 w-1/4">
              <div className="w-3 h-3 bg-red-500 rounded-full" />
              <div className="w-3 h-3 bg-yellow-500 rounded-full" />
              <div className="w-3 h-3 bg-green-500 rounded-full" />
            </div>
            
            <div
              className={`text-sm flex grow text-center font-medium outline-none truncate ${darkToggle ? 'text-slate-400' : 'text-slate-600'}`}
              contentEditable
              suppressContentEditableWarning={true}
            >
              untitled-1
            </div>
            <div className="w-1/4"></div> {/* Balance spacer */}
          </div>

          {/* Text Area / Highlighted Code Layer */}
          <div id="myTextarea2" className="Editor_editor__Jz9sW relative">
            <textarea
              id="myTextarea"
              className="absolute inset-0 w-full h-full p-4 bg-transparent outline-none resize-none z-10 font-mono text-transparent caret-pink-500"
              onInput={() => autoResize()}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              autoComplete="off"
              autoCorrect="off"
              spellCheck="false"
              autoCapitalize="off"
            />
            {formatTextarea()}
          </div>
        </div>
      </div>

      {/* Dashboard: Controls wrapping for mobile devices */}
      <div className="dashboard mt-10 mb-10 flex flex-wrap justify-center items-center gap-6 p-6 rounded-2xl bg-[#191919] border border-white/10 max-w-[95vw]">
        
        {/* Theme Selection */}
        <div className="dashboard_items">
          <strong className="dashboard_heading">Theme</strong>
          <select
            style={{ backgroundColor: "#191919", color: "#959595", border: "1px solid #333" }}
            onChange={handleColor}
            className="block w-24 p-1 rounded outline-none text-xs"
            value={theme}
          >
            <option value="Purple">Purple</option>
            <option value="Crimson">Crimson</option>
            <option value="Blue">Blue</option>
          </select>
        </div>

        {/* Dark Mode Toggle */}
        <div className="dashboard_items flex flex-col items-center gap-2">
  <strong className="dashboard_heading">Dark mode</strong>
  <label className="relative inline-flex items-center cursor-pointer outline-none">
    <input 
      type="checkbox" 
      checked={darkToggle} 
      onChange={() => setDarkToggle(!darkToggle)} 
      className="sr-only peer outline-none"
    />
    {/* This div creates the sliding track and circle */}
    <div className="w-9 h-5 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-red-500"></div>
  </label>
</div>

        {/* Padding Selection */}
        <div className="dashboard_items">
          <strong className="dashboard_heading">Padding</strong>
          <div className="flex gap-3 text-xs text-gray-400">
            {["16", "32", "64", "128"].map((val) => (
              <button
                key={val}
                className={`${dynamicPadding === val ? "text-red-400 font-bold" : ""}`}
                onClick={() => setDynamicPadding(val)}
              >
                {val}
              </button>
            ))}
          </div>
        </div>

        <div className="dashboard_items">
  <strong className="dashboard_heading">Language</strong>
  <select 
    value={language} // State variable (e.g., 'javascript', 'python')
    onChange={(e) => setLanguage(e.target.value)}
    className="bg-[#191919] text-orange-400 text-xs font-medium outline-none cursor-pointer border border-gray-700 rounded p-1 mt-1"
  >
    <option value="javascript">Javascript</option>
    <option value="python">Python</option>
    <option value="cpp">C++</option>
    <option value="html">HTML</option>
  </select>
</div>

        {/* Save Action */}
        <div className="dashboard_items">
          <button
            onClick={htmlToImageConvert}
            className="bg-red-400 hover:bg-red-500 text-white text-xs font-bold py-2 px-6 rounded-lg shadow-lg transition-all"
          >
            Save PNG
          </button>
        </div>
      </div>
    </div>
  );
}
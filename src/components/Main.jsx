import { useState } from "react";

export default function Main() {
  const [meme, setMeme] = useState({
    topText: "One does not simply",
    imgURL: "http://i.imgflip.com/1bij.jpg",
    bottomText: "Walk into Mordor",
  });

  const handleChange = (e) => {
    const {value, name} = e.currentTarget
    console.log(e)
    setMeme(prev => ({...prev, [name]: value}))
    console.log(meme)
  };

  return (
    <main>
      <div className="form">
        <label>
          Top Text
          <input type="text" placeholder="One does not simply" name="topText" onChange={handleChange} value={meme.topText} />
        </label>

        <label>
          Bottom Text
          <input type="text" placeholder="Walk into Mordor" name="bottomText" onChange={handleChange} value={meme.bottomText}/>
        </label>
        <button>Get a new meme image 🖼</button>
      </div>
      <div className="meme">
        <img src={meme.imgURL} />
        <span className="top">{meme.topText}</span>
        <span className="bottom">{meme.bottomText}</span>
      </div>
    </main>
  );
}

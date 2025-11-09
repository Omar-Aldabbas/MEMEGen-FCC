import { useEffect, useState } from "react";

export default function Main() {
  const [meme, setMeme] = useState({
    topText: "One does not simply",
    imgURL: "http://i.imgflip.com/1bij.jpg",
    bottomText: "Walk into Mordor",
  });
  const [newImg, setNewImg] = useState(false);
  const handleChange = (e) => {
    const { value, name } = e.currentTarget;
    console.log(e);
    setMeme((prev) => ({ ...prev, [name]: value }));
    console.log(meme);
  };

  useEffect(() => {
    async function getMemes(num) {
      const res = await fetch("https://api.imgflip.com/get_memes");
      const data = await res.json();
      console.log(data.data.memes[num].url);
      return data.data.memes[num].url;
    }

    (async () => {
      const randomNum = Math.floor(Math.random() * 100 + 1);
      const url = await getMemes(randomNum); 
      setMeme((prev) => ({ ...prev, imgURL: url }));
    })();
  }, [newImg]);

  return (
    <main>
      <div className="form">
        <label>
          Top Text
          <input
            type="text"
            placeholder="One does not simply"
            name="topText"
            onChange={handleChange}
            value={meme.topText}
          />
        </label>

        <label>
          Bottom Text
          <input
            type="text"
            placeholder="Walk into Mordor"
            name="bottomText"
            onChange={handleChange}
            value={meme.bottomText}
          />
        </label>
        <button onClick={() => setNewImg((prev) => !prev)}>
          Get a new meme image 🖼
        </button>
      </div>
      <div className="meme">
        <img src={meme.imgURL} />
        <span className="top">{meme.topText}</span>
        <span className="bottom">{meme.bottomText}</span>
      </div>
    </main>
  );
}

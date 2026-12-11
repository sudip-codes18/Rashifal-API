
const express = require("express");

const app = express();

app.use(express.json());


const rashifal = [
  {
    id: 1,
    zodiac: "Aries",
    prediction: "Today will be a lucky day for you.",
    luckyNumber: 7
  },
  {
    id: 2,
    zodiac: "Taurus",
    prediction: "Focus on your career today.",
    luckyNumber: 5
  }
];


app.get("/api/rashifal", (req, res) => {
  res.status(200).json(rashifal);
});


app.post("/api/rashifal", (req, res) => {
  const newRashifal = {
    id: rashifal.length + 1,
    zodiac: req.body.zodiac,
    prediction: req.body.prediction,
    luckyNumber: req.body.luckyNumber
  };

  rashifal.push(newRashifal);

  res.status(201).json({
    message: "Rashifal added successfully",
    data: newRashifal
  });
});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});

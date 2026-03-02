import express from "express";
import axios from "axios";

const app = express();
const port = 3000;

const API_URL = "https://www.thecocktaildb.com/api/json/v1/1";

app.set("view engine", "ejs");
app.use(express.static("public"));

// Home route
app.get("/", (req, res) => {
  res.render("index");
});

// Random cocktail route
app.get("/cocktail", async (req, res) => {
  try {
    const response = await axios.get(`${API_URL}/random.php`);
    const drink = response.data.drinks[0];

    const ingredients = [];

    for (let i = 1; i <= 15; i++) {
      const ingredient = drink[`strIngredient${i}`];
      const measure = drink[`strMeasure${i}`];

      if (ingredient) {
        ingredients.push({
          name: ingredient,
          measure: measure || ""
        });
      }
    }

    res.render("result", { drink, ingredients });

  } catch (error) {
    console.error(error.message);
    res.status(500).send("Something went wrong.");
  }
});

app.get("/search", async (req, res) => {
  const name = req.query.name;

  try {
    const response = await axios.get(`${API_URL}/search.php?s=${name}`);
    const drinks = response.data.drinks;

    res.render("result", { drinks });
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Error fetching search results.");
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
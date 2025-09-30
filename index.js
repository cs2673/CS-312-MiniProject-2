import express from "express";
import axios from "axios";
const app = express();
const port = 3000;


app.set('view engine', 'ejs');


app.use(express.urlencoded({ extended: true }));


app.get('/', (req, res) => 
{
  res.render('index');
});


app.get('/random-cocktail', async (req, res) => 
{
  try {
    const response = await axios.get('https://www.thecocktaildb.com/api/json/v1/1/random.php');
    const cocktail = response.data.drinks[0];
    console.log(cocktail);
    res.render('randomcocktail', { cocktail });
  } catch (error) {
    res.render('error', { message: "Error fetching cocktail. Try again!" });
  }
});

app.listen(port, () => {
    console.log(`Server running on port ${port}.`);
});
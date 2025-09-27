import { useState } from "react";
import axios from "axios";
import "./Hero.css";
import { CiSearch } from "react-icons/ci";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";

const Hero = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [likedMeals, setLikedMeals] = useState([]); // ✅ liked meals state

  const handleSearch = async (ingredient) => {
    if (!ingredient) {
      setSearchResults([]);
      return;
    }
    try {
      const res = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
      );
      setSearchResults(res.data.meals || []);
    } catch (err) {
      console.error(err);
      setSearchResults([]);
    }
  };

  const handleSeeRecipe = async (id) => {
    try {
      const res = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
      );
      setSelectedMeal(res.data.meals[0]);
    } catch (err) {
      console.error(err);
      setSelectedMeal(null);
    }
  };

  // ✅ Toggle like
  const toggleLike = (id) => {
    if (likedMeals.includes(id)) {
      setLikedMeals(likedMeals.filter((mealId) => mealId !== id));
    } else {
      setLikedMeals([...likedMeals, id]);
    }
  };

  return (
    <div className="hero-container">
      <div>
        <h1>
          What's Cooking <span id="name">Taylor?</span>
        </h1>
        <h2 id="para">
          Find the perfect recipe based on what you have in your kitchen, your
          available time, <br /> and what you're in the mood for.
        </h2>
      </div>

      {/* Search */}
      <div className="search-box-container">
        <div className="input-wrapper">
          <input
            type="text"
            placeholder="Search by ingredient (e.g., cheese, tomato...)"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              if (e.target.value === "") setSearchResults([]);
            }}
          />
          <CiSearch className="search-icon" size={20} />
        </div>
        <button
          id="find"
          onClick={() => {
            const input = document.querySelector(".input-wrapper input").value;
            if (!input) return;
            const firstIngredient = input.split(",")[0].trim();
            handleSearch(firstIngredient);
          }}
        >
          Search
        </button>
      </div>
      <p className="search-info">
        ⚠️ You can search by only 1 ingredient at a time.
      </p>

      {/* Horizontal Scroll Results */}
      <div className="recipe-container-horizontal">
        {searchResults.map((meal) => (
          <div className="recipe-card" key={meal.idMeal}>
            <div className="img-wrapper">
              <img src={meal.strMealThumb} alt={meal.strMeal} />
              <span
  className={`like-icon ${likedMeals.includes(meal.idMeal) ? "liked" : ""}`}
  onClick={() => toggleLike(meal.idMeal)}
>
  <AiOutlineHeart
    size={25}
    color={likedMeals.includes(meal.idMeal) ? "red" : "white"}
  />
</span>

            </div>
            <h4>{meal.strMeal}</h4>
            <button
              className="see-recipe-btn"
              onClick={() => handleSeeRecipe(meal.idMeal)}
            >
              See Recipe
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedMeal && (
        <div className="recipe-modal">
          <div className="recipe-modal-content">
            <button className="close-btn" onClick={() => setSelectedMeal(null)}>
              X
            </button>
            <div className="recipe-details-modal">
              <div className="recipe-img-container">
                <img
                  src={selectedMeal.strMealThumb}
                  alt={selectedMeal.strMeal}
                />
                <h3>{selectedMeal.strMeal}</h3>
              </div>
              <div className="recipe-info-container">
                <h4>Ingredients:</h4>
                <ul>
                  {Array.from({ length: 20 }, (_, i) => i + 1)
                    .map((i) => {
                      const ing = selectedMeal[`strIngredient${i}`];
                      const measure = selectedMeal[`strMeasure${i}`];
                      return ing && ing.trim() !== ""
                        ? `${ing} - ${measure}`
                        : null;
                    })
                    .filter(Boolean)
                    .map((ing, idx) => (
                      <li key={idx}>{ing}</li>
                    ))}
                </ul>
                <h4>Instructions:</h4>
                <p>{selectedMeal.strInstructions}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Hero;

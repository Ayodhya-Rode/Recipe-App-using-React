import { useState } from "react";
import axios from "axios";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import "./SurpriseSearch.css";

const SurpriseSearch = ({ likedMeals, toggleLike }) => {
  const [result, setResult] = useState([]);
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [loadingRecipe, setLoadingRecipe] = useState(false);

  const fetchData = async (url) => {
    try {
      const res = await axios.get(url);
      // Always set result as array to keep structure same
      setResult(res.data.meals ? res.data.meals : []);
    } catch (err) {
      console.error(err);
      setResult([]);
    }
  };

  const handleCategory = (e) => {
    if (e.target.value) {
      fetchData(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${e.target.value}`);
    }
  };

  const handleCountry = (e) => {
    if (e.target.value) {
      fetchData(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${e.target.value}`);
    }
  };

  const handleLetter = (e) => {
    if (e.target.value) {
      fetchData(`https://www.themealdb.com/api/json/v1/1/search.php?f=${e.target.value}`);
    }
  };

  const handleSurprise = () => {
    fetchData("https://www.themealdb.com/api/json/v1/1/random.php");
  };

  const handleSeeRecipe = async (id) => {
    setLoadingRecipe(true);
    try {
      const res = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
      setSelectedMeal(res.data.meals[0]);
    } catch (err) {
      console.error(err);
      setSelectedMeal(null);
    } finally {
      setLoadingRecipe(false);
    }
  };

  return (
    <div className="surprise-container-box">
      <div className="surprise-section">
        <p className="surprise-text">
          Feeling lazy to decide? <span className="emoji">🤔</span> <br />
          Let destiny cook for you! <span className="emoji">🍳</span> <br />
          Click below and get a <strong>random surprise recipe</strong> <span className="emoji">🎉</span>
        </p>

        <button id="surprise-btn" onClick={handleSurprise}>
          🎲 Surprise Me!
        </button>
      </div>

      <div className="surprise-controls">
        <select onChange={handleCategory}>
          <option value="">Select Category</option>
          <option value="Beef">Beef</option>
          <option value="Chicken">Chicken</option>
          <option value="Dessert">Dessert</option>
          <option value="Seafood">Seafood</option>
          <option value="Vegetarian">Vegetarian</option>
          <option value="Vegan">Vegan</option>
          <option value="Breakfast">Breakfast</option>
          <option value="Side">Side Dish</option>
          <option value="Miscellaneous">Miscellaneous</option>
        </select>

        <select onChange={handleCountry}>
          <option value="">Select Country</option>
          <option value="American">American</option>
          <option value="British">British</option>
          <option value="Canadian">Canadian</option>
          <option value="Chinese">Chinese</option>
          <option value="Indian">Indian</option>
          <option value="Italian">Italian</option>
          <option value="Japanese">Japanese</option>
          <option value="Mexican">Mexican</option>
          <option value="Thai">Thai</option>
        </select>

        <select onChange={handleLetter}>
          <option value="">First Letter</option>
          {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) => (
            <option key={letter} value={letter.toLowerCase()}>{letter}</option>
          ))}
        </select>
      </div>

      <div className="recipe-container">
        {result.map((meal) => {
          const isLiked = likedMeals.some((m) => m.idMeal === meal.idMeal);
          return (
            <div key={meal.idMeal} className="recipe-card">
              <div className="img-containear">
                <img src={meal.strMealThumb} alt={meal.strMeal} />
                <span className={`like-icon ${isLiked ? "liked" : ""}`} onClick={() => toggleLike(meal)}>
                  {isLiked ? <AiFillHeart color="red" size={22} /> : <AiOutlineHeart color="white" size={22} />}
                </span>
              </div>
              <h4>{meal.strMeal}</h4>
              <button className="see-recipe-btn" onClick={() => handleSeeRecipe(meal.idMeal)}>See Recipe</button>
            </div>
          );
        })}
      </div>

      {selectedMeal && (
        <div className="recipe-modal">
          <div className="recipe-modal-content">
            <button className="close-btn" onClick={() => setSelectedMeal(null)}>X</button>

            <div className="recipe-details-modal">
              <div className="recipe-img-container">
                <img src={selectedMeal.strMealThumb} alt={selectedMeal.strMeal} />
                <h3>{selectedMeal.strMeal}</h3>
              </div>

              <div className="recipe-info-container">
                <h4>Ingredients:</h4>
                <ul>
                  {Array.from({ length: 20 }, (_, i) => i + 1)
                    .map((i) => {
                      const ing = selectedMeal[`strIngredient${i}`];
                      const measure = selectedMeal[`strMeasure${i}`];
                      return ing && ing.trim() !== "" ? `${ing} - ${measure}` : null;
                    })
                    .filter(Boolean)
                    .map((ing, idx) => <li key={idx}>{ing}</li>)}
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

export default SurpriseSearch;



































// import { useState } from "react";
// import axios from "axios";
// import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
// import "./SurpriseSearch.css";

// const SurpriseSearch = ({ likedMeals, toggleLike }) => {
//   const [result, setResult] = useState([]);
//   const [selectedMeal, setSelectedMeal] = useState(null);
//   const [loadingRecipe, setLoadingRecipe] = useState(false);

//   const fetchData = async (url) => {
//     try {
//       const res = await axios.get(url);
//       setResult(res.data.meals || []);
//     } catch (err) {
//       console.error(err);
//       setResult([]);
//     }
//   };

//   const handleCategory = (e) => {
//     if (e.target.value) {
//       fetchData(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${e.target.value}`);
//     }
//   };

//   const handleCountry = (e) => {
//     if (e.target.value) {
//       fetchData(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${e.target.value}`);
//     }
//   };

//   const handleLetter = (e) => {
//     if (e.target.value) {
//       fetchData(`https://www.themealdb.com/api/json/v1/1/search.php?f=${e.target.value}`);
//     }
//   };

//  const handleSurprise = async () => {
//   try {
//     const res = await axios.get("https://www.themealdb.com/api/json/v1/1/random.php");
//     setResult(res.data.meals || []); // <-- Random meal tyaach grid madhe add hote
//   } catch (err) {
//     console.error(err);
//     setResult([]);
//   }
// };

//   const handleSeeRecipe = async (id) => {
//     setLoadingRecipe(true);
//     try {
//       const res = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
//       setSelectedMeal(res.data.meals[0]);
//     } catch (err) {
//       console.error(err);
//       setSelectedMeal(null);
//     } finally {
//       setLoadingRecipe(false);
//     }
//   };

//   return (
//     <div className="surprise-container-box">
//       <div className="surprise-section">
//         <p className="surprise-text">
//           Feeling lazy to decide? <span className="emoji">🤔</span> <br />
//           Let destiny cook for you! <span className="emoji">🍳</span> <br />
//           Click below and get a <strong>random surprise recipe</strong> <span className="emoji">🎉</span>
//         </p>

//         <button id="surprise-btn" onClick={handleSurprise}>
//           🎲 Surprise Me!
//         </button>
//       </div>

//       <div className="surprise-controls">
//         <select onChange={handleCategory}>
//           <option value="">Select Category</option>
//           <option value="Beef">Beef</option>
//           <option value="Chicken">Chicken</option>
//           <option value="Dessert">Dessert</option>
//           <option value="Seafood">Seafood</option>
//           <option value="Vegetarian">Vegetarian</option>
//           <option value="Vegan">Vegan</option>
//           <option value="Breakfast">Breakfast</option>
//           <option value="Side">Side Dish</option>
//           <option value="Miscellaneous">Miscellaneous</option>
//         </select>

//         <select onChange={handleCountry}>
//           <option value="">Select Country</option>
//           <option value="American">American</option>
//           <option value="British">British</option>
//           <option value="Canadian">Canadian</option>
//           <option value="Chinese">Chinese</option>
//           <option value="Indian">Indian</option>
//           <option value="Italian">Italian</option>
//           <option value="Japanese">Japanese</option>
//           <option value="Mexican">Mexican</option>
//           <option value="Thai">Thai</option>
//         </select>

//         <select onChange={handleLetter}>
//           <option value="">First Letter</option>
//           {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) => (
//             <option key={letter} value={letter.toLowerCase()}>{letter}</option>
//           ))}
//         </select>
//       </div>

//       <div className="recipe-container">
//         {result.map((meal) => {
//           const isLiked = likedMeals.some((m) => m.idMeal === meal.idMeal);
//           return (
//             <div key={meal.idMeal} className="recipe-card">
//               <div className="img-containear">
//                 <img src={meal.strMealThumb} alt={meal.strMeal} />
//                 <span className={`like-icon ${isLiked ? "liked" : ""}`} onClick={() => toggleLike(meal)}>
//                   {isLiked ? <AiFillHeart color="red" size={22} /> : <AiOutlineHeart color="white" size={22} />}
//                 </span>
//               </div>
//               <h4>{meal.strMeal}</h4>
//               <button className="see-recipe-btn" onClick={() => handleSeeRecipe(meal.idMeal)}>See Recipe</button>
//             </div>
//           );
//         })}
//       </div>

//       {selectedMeal && (
//         <div className="recipe-modal">
//           <div className="recipe-modal-content">
//             <button className="close-btn" onClick={() => setSelectedMeal(null)}>X</button>

//             <div className="recipe-details-modal">
//               <div className="recipe-img-container">
//                 <img src={selectedMeal.strMealThumb} alt={selectedMeal.strMeal} />
//                 <h3>{selectedMeal.strMeal}</h3>
//               </div>

//               <div className="recipe-info-container">
//                 <h4>Ingredients:</h4>
//                 <ul>
//                   {Array.from({ length: 20 }, (_, i) => i + 1)
//                     .map((i) => {
//                       const ing = selectedMeal[`strIngredient${i}`];
//                       const measure = selectedMeal[`strMeasure${i}`];
//                       return ing && ing.trim() !== "" ? `${ing} - ${measure}` : null;
//                     })
//                     .filter(Boolean)
//                     .map((ing, idx) => <li key={idx}>{ing}</li>)}
//                 </ul>

//                 <h4>Instructions:</h4>
//                 <p>{selectedMeal.strInstructions}</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SurpriseSearch;


























// import { useState } from "react";
// import axios from "axios";
// import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
// import "./SurpriseSearch.css";

// const SurpriseSearch = ({ likedMeals, toggleLike }) => {
//   const [result, setResult] = useState([]);
//   const [selectedMeal, setSelectedMeal] = useState(null);

//   const fetchData = async (url) => {
//     try {
//       const res = await axios.get(url);
//       setResult(res.data.meals || []);
//     } catch (err) {
//       console.error(err);
//       setResult([]);
//     }
//   };

//   const handleCategory = (e) => {
//     if (e.target.value) {
//       fetchData(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${e.target.value}`);
//     }
//   };

//   const handleCountry = (e) => {
//     if (e.target.value) {
//       fetchData(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${e.target.value}`);
//     }
//   };

//   const handleLetter = (e) => {
//     if (e.target.value) {
//       fetchData(`https://www.themealdb.com/api/json/v1/1/search.php?f=${e.target.value}`);
//     }
//   };

//   const handleSurprise = () => {
//     fetchData("https://www.themealdb.com/api/json/v1/1/random.php");
//   };

//   const handleSeeRecipe = async (id) => {
//     try {
//       const res = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
//       setSelectedMeal(res.data.meals[0]);
//     } catch (err) {
//       console.error(err);
//       setSelectedMeal(null);
//     }
//   };

//   return (
//     <div className="surprise-container-box">
//       {/* Header */}
//       <div className="surprise-section">
//         <p className="surprise-text">
//           Feeling lazy to decide? <span className="emoji">🤔</span><br/>
//           Let destiny cook for you! <span className="emoji">🍳</span><br/>
//           Click below and get a <strong>random surprise recipe</strong> <span className="emoji">🎉</span>
//         </p>
//         <button id="surprise-btn" onClick={handleSurprise}>🎲 Surprise Me!</button>
//       </div>

//       {/* Filters */}
//       <div className="surprise-controls">
//         <select onChange={handleCategory}>
//           <option value="">Select Category</option>
//           <option value="Beef">Beef</option>
//           <option value="Chicken">Chicken</option>
//           <option value="Dessert">Dessert</option>
//           <option value="Seafood">Seafood</option>
//           <option value="Vegetarian">Vegetarian</option>
//           <option value="Vegan">Vegan</option>
//           <option value="Breakfast">Breakfast</option>
//           <option value="Side">Side Dish</option>
//           <option value="Miscellaneous">Miscellaneous</option>
//         </select>

//         <select onChange={handleCountry}>
//           <option value="">Select Country</option>
//           <option value="American">American</option>
//           <option value="British">British</option>
//           <option value="Canadian">Canadian</option>
//           <option value="Chinese">Chinese</option>
//           <option value="Indian">Indian</option>
//           <option value="Italian">Italian</option>
//           <option value="Japanese">Japanese</option>
//           <option value="Mexican">Mexican</option>
//           <option value="Thai">Thai</option>
//         </select>

//         <select onChange={handleLetter}>
//           <option value="">First Letter</option>
//           {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) => (
//             <option key={letter} value={letter.toLowerCase()}>{letter}</option>
//           ))}
//         </select>
//       </div>

//       {/* Recipes */}
//       <div className="recipe-container">
//         {result.map((meal) => {
//           const isLiked = likedMeals.some((m) => m.idMeal === meal.idMeal);
//           return (
//             <div key={meal.idMeal} className="recipe-card">
//               <div className="img-containear">
//                 <img src={meal.strMealThumb} alt={meal.strMeal} />
//                 <span className={`like-icon ${isLiked ? "liked" : ""}`} onClick={() => toggleLike(meal)}>
//                   {isLiked ? <AiFillHeart color="red" size={22}/> : <AiOutlineHeart color="white" size={22}/>}
//                 </span>
//               </div>
//               <h4>{meal.strMeal}</h4>
//               <button className="see-recipe-btn" onClick={() => handleSeeRecipe(meal.idMeal)}>See Recipe</button>
//             </div>
//           );
//         })}
//       </div>

//       {/* Modal */}
//       {selectedMeal && (
//         <div className="recipe-modal" onClick={() => setSelectedMeal(null)}>
//           <div className="recipe-modal-content" onClick={e => e.stopPropagation()}>
//             <button className="close-btn" onClick={() => setSelectedMeal(null)}>X</button>
//             <div className="recipe-details-modal">
//               <div className="recipe-img-container">
//                 <img src={selectedMeal.strMealThumb} alt={selectedMeal.strMeal}/>
//                 <h3>{selectedMeal.strMeal}</h3>
//               </div>
//               <div className="recipe-info-container">
//                 <h4>Ingredients:</h4>
//                 <ul>
//                   {Array.from({ length: 20 }, (_, i) => i + 1)
//                     .map(i => {
//                       const ing = selectedMeal[`strIngredient${i}`];
//                       const measure = selectedMeal[`strMeasure${i}`];
//                       return ing && ing.trim() !== "" ? `${ing} - ${measure}` : null;
//                     })
//                     .filter(Boolean)
//                     .map((ing, idx) => <li key={idx}>{ing}</li>)}
//                 </ul>
//                 <h4>Instructions:</h4>
//                 <p>{selectedMeal.strInstructions}</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SurpriseSearch;

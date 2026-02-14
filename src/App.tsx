import "./App.css";

function App() {
  return (
    <div className="main">
      <div className="card">
        <div className="header__img"></div>
        <div className="card__intro">
          <h1 className="card__title-title">Simple Omelette Recipe</h1>
          <p className="card__title-description">
            An easy and quick dish, perfect for any meal. This classic omelette
            combines beaten eggs cooked to perfection, optionally filled with
            your choice of cheese, vegetables, or meats.
          </p>
          <div className="card__prep">
            <h2 className="card__prep-title">Preparation time</h2>
            <ul className="card__prep-bullets">
              <li>
                <span>Total:</span> Approximately 10 minutes
              </li>
              <li>
                <span>Preperations:</span> 5 minutes
              </li>
              <li>
                <span>Cooking:</span> 5 minutes
              </li>
            </ul>
          </div>
          <h2 className="card__ingrediants-title">Ingredients</h2>
          <ul className="card__ingrediants">
            <li>2-3 large eggs</li>
            <li>Salt, to taste</li>
            <li>Pepper, to taste</li>
            <li>
              Optional fillings: cheese, diced vegetables, cooked meats, herbs
            </li>
          </ul>
        </div>
        <div className="card__instructions">
          <h2 className="card__instructions-title">Instructions</h2>
          <ol className="card__instructions-list">
            <li>
              <span>Beat the eggs:</span> In a bowl, beat the eggs with a pinch
              of salt and pepper until they are well mixed. You can add a
              tablespoon of water or milk for a fluffier texture.
            </li>
            <li>
              <span>Heat the pan:</span> Place a non-stick frying pan over
              medium heat and add butter or oil.
            </li>
            <li>
              <span>Cook the omelette:</span> Once the butter is melted and
              bubbling, pour in the eggs. Tilt the pan to ensure the eggs evenly
              coat the surface.
            </li>
            <li>
              <span>Add fillings (optional):</span> When the eggs begin to set
              at the edges but are still slightly runny in the middle, sprinkle
              your chosen fillings over one half of the omelette.
            </li>
            <li>
              <span>Fold and serve:</span> As the omelette continues to cook,
              carefully lift one edge and fold it over the fillings.
            </li>
            <li>
              <span>Enjoy:</span> Serve hot, with additional salt and pepper if
              needed.
            </li>
          </ol>
        </div>
        <div className="card__nutrition">
          <h2 className="card__nutrition-title">Nutrition</h2>
          <p>
            The table below shows nutritional values per serving without the
            additional fillings.
          </p>
          <table className="card__nutrition-table">
            <tr>
              <td>Calories</td>
              <td>277kcal</td>
            </tr>
            <tr>
              <td>Carbs</td>
              <td>0g</td>
            </tr>
            <tr>
              <td>Protein</td>
              <td>20g</td>
            </tr>
            <tr>
              <td>Fat</td>
              <td>22g</td>
            </tr>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;

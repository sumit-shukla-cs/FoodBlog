const express = require("express");
const {
  getRecipes,
  getRecipe,
  addRecipe,
  editRecipe,
  deleteRecipe,
  upload,
} = require("../controller/recipe");
const verifyToken = require("../middleware/auth");
const router = express.Router();

router.get("/", getRecipes); //Get all recipes
router.get("/:id", getRecipe); //Get recipe by id
router.post("/", upload.single("file"), verifyToken, addRecipe); //add recipe
router.put("/:id", upload.single("file"), editRecipe); //Edit recipe
router.delete("/:id", deleteRecipe); //Delete recipe

module.exports = router;
// const express = require("express");
// const {
//   getRecipes,
//   getRecipe,
//   addRecipe,
//   editRecipe,
//   deleteRecipe,
//   upload,
// } = require("../controller/recipe");
// const router = express.Router();

// router.get("/", getRecipes);
// router.get("/:id", getRecipe);
// router.post("/", addRecipe);
// router.put("/:id", editRecipe);
// router.delete("/:id", deleteRecipe);

// module.exports = router;

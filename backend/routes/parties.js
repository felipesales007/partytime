const router = require("express").Router();
const partyController = require("../controllers/partyController");

router.get("/", partyController.getAll);
router.get("/:id", partyController.getById);
router.post("/", partyController.create);
router.put("/:id", partyController.update);
router.delete("/:id", partyController.delete);

module.exports = router;

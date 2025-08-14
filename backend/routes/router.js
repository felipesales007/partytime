const router = require("express").Router();
const servicesRouter = require("./services");
const partiesRouter = require("./parties");

router.get("/", (req, res) =>
  res.status(200).json({ message: "Página inicial!" })
);

router.use("/services", servicesRouter);
router.use("/parties", partiesRouter);

module.exports = router;

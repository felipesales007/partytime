const mongoose = require("mongoose");
const { formatResp } = require("../helpers/format");
const { Party: PartyModel } = require("../models/Party");

const checkPartyBudget = (budget, services) => {
  const priceSum = services.reduce((sum, service) => sum + service.price, 0);
  return budget >= priceSum;
};

const partyController = {
  create: async (req, res) => {
    try {
      if (
        req.body.services &&
        !checkPartyBudget(req.body.budget, req.body.services)
      ) {
        return res.status(400).json({ error: "Orçamento insuficiente." });
      }

      const data = new PartyModel(req.body);
      await data.save();
      res.status(201).json(formatResp(data, "Festa criada com sucesso!"));
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  getAll: async (req, res) => {
    try {
      const data = await PartyModel.find().sort({ createdAt: -1 });
      res
        .status(200)
        .json(formatResp(data, "Festas encontradas com sucesso!", true));
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  getById: async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ error: "ID inválido." });
    }
    try {
      const data = await PartyModel.findById(id);
      if (!data) {
        return res.status(404).json({ error: "Festa não encontrada!" });
      }
      res
        .status(200)
        .json(formatResp(data, "Festa encontrada com sucesso!", true));
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  update: async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ error: "ID inválido." });
    }
    try {
      const data = await PartyModel.findByIdAndUpdate(id, req.body, {
        new: true,
      });
      if (!data) {
        return res.status(404).json({ error: "Festa não encontrada!" });
      }
      res
        .status(200)
        .json(formatResp(data, "Festa atualizada com sucesso!", true));
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  delete: async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ error: "ID inválido." });
    }
    try {
      const data = await PartyModel.findByIdAndDelete(id);
      if (!data) {
        return res.status(404).json({ error: "Festa não encontrada!" });
      }
      res
        .status(200)
        .json(formatResp(data, "Festa deletada com sucesso!", true));
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
};

module.exports = partyController;

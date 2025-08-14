const mongoose = require("mongoose");
const { formatResp } = require("../helpers/format");
const { Service: ServiceModel } = require("../models/Service");

const serviceController = {
  create: async (req, res) => {
    try {
      const data = new ServiceModel(req.body);
      await data.save();

      res.status(201).json(formatResp(data, "Serviço criado com sucesso!"));
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  getAll: async (req, res) => {
    try {
      const data = await ServiceModel.find().sort({ createdAt: -1 });
      res
        .status(200)
        .json(formatResp(data, "Serviços encontrados com sucesso!", true));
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
      const data = await ServiceModel.findById(id);
      if (!data) {
        return res.status(404).json({ error: "Serviço não encontrado!" });
      }
      res
        .status(200)
        .json(formatResp(data, "Serviço encontrado com sucesso!", true));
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
      const data = await ServiceModel.findByIdAndUpdate(id, req.body, {
        new: true,
      });

      if (!data) {
        return res.status(404).json({ error: "Serviço não encontrado!" });
      }

      res
        .status(200)
        .json(formatResp(data, "Serviço atualizado com sucesso!", true));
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
      const data = await ServiceModel.findByIdAndDelete(id);
      if (!data) {
        return res.status(404).json({ error: "Serviço não encontrado!" });
      }
      res
        .status(200)
        .json(formatResp(data, "Serviço deletado com sucesso!", true));
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
};

module.exports = serviceController;

const { prisma } = require("../models");

module.exports = {
  // create Resistance
  async createResistance({ body }, res) {
    try {
      const dbResistanceData = await prisma.resistance.create({
        data: {
          type: body.type || "resistance",
          name: body.name,
          weight: parseFloat(body.weight),
          sets: parseInt(body.sets),
          reps: parseInt(body.reps),
          date: new Date(body.date),
          userId: parseInt(body.userId),
        },
      });

      res.json({ message: "Resistance successfully created!", data: dbResistanceData });
    } catch (err) {
      console.error(err);
      res.status(500).json(err);
    }
  },

  // get one Resistance by id
  async getResistanceById({ params }, res) {
    try {
      const dbResistanceData = await prisma.resistance.findUnique({
        where: { id: parseInt(params.id) },
      });

      if (!dbResistanceData) {
        return res.status(404).json({ message: "No resistance data found with this id!" });
      }
      res.json(dbResistanceData);
    } catch (err) {
      console.error(err);
      res.status(500).json(err);
    }
  },

  // delete resistance data
  async deleteResistance({ params }, res) {
    try {
      const dbResistanceData = await prisma.resistance.delete({
        where: { id: parseInt(params.id) },
      });

      if (!dbResistanceData) {
        return res.status(404).json({ message: "No resistance data found with this id!" });
      }

      res.json({ message: "Resistance successfully deleted!" });
    } catch (err) {
      console.error(err);
      res.status(500).json(err);
    }
  },
};

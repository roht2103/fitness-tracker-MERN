const { prisma } = require("../models");

module.exports = {
  // create cardio
  async createCardio({ body }, res) {
    try {
      const dbCardioData = await prisma.cardio.create({
        data: {
          type: body.type || "cardio",
          name: body.name,
          distance: parseFloat(body.distance),
          duration: parseInt(body.duration),
          date: new Date(body.date),
          userId: parseInt(body.userId),
        },
      });

      res.json({ message: "Cardio successfully created!", data: dbCardioData });
    } catch (err) {
      console.error(err);
      res.status(500).json(err);
    }
  },

  // get one Cardio by id
  async getCardioById({ params }, res) {
    try {
      const dbCardioData = await prisma.cardio.findUnique({
        where: { id: parseInt(params.id) },
      });

      if (!dbCardioData) {
        return res.status(404).json({ message: "No cardio data found with this id!" });
      }
      res.json(dbCardioData);
    } catch (err) {
      console.error(err);
      res.status(500).json(err);
    }
  },

  // delete cardio data
  async deleteCardio({ params }, res) {
    try {
      const dbCardioData = await prisma.cardio.delete({
        where: { id: parseInt(params.id) },
      });

      if (!dbCardioData) {
        return res.status(404).json({ message: "No cardio data found with this id!" });
      }

      res.json({ message: "Cardio successfully deleted!" });
    } catch (err) {
      console.error(err);
      res.status(500).json(err);
    }
  },
};

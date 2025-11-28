const { prisma } = require("../models");
const { signToken } = require("../utils/auth");
const bcrypt = require("bcrypt");

module.exports = {
  // get a single user by id or username
  async getSingleUser({ user = null, params }, res) {
    try {
      const foundUser = await prisma.user.findFirst({
        where: {
          OR: [
            { id: user ? user.id : parseInt(params.id) || 0 },
            { username: params.username }
          ],
        },
        include: {
          cardio: true,
          resistance: true,
        },
      });

      if (!foundUser) {
        return res.status(400).json({ message: 'Cannot find a user with this id!' });
      }

      res.json(foundUser);
    } catch (err) {
      console.error(err);
      res.status(500).json(err);
    }
  },

  // create a user, sign a token, and send it back to sign up page
  async createUser({ body }, res) {
    try {
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(body.password, saltRounds);

      const user = await prisma.user.create({
        data: {
          username: body.username,
          password: hashedPassword,
          email: body.email,
        },
      });

      if (!user) {
        return res.status(400).json({ message: "Something is wrong!" });
      }
      const token = signToken(user);
      res.json({ token, user });
    } catch (err) {
      console.error(err);
      res.status(500).json(err);
    }
  },

  // login a user, sign a token, and send it back to login page
  async login({ body }, res) {
    try {
      const user = await prisma.user.findFirst({
        where: {
          OR: [
            { username: body.username },
            { email: body.email }
          ],
        },
      });

      if (!user) {
        return res.status(400).json({ message: "Can't find this user" });
      }

      const correctPw = await bcrypt.compare(body.password, user.password);

      if (!correctPw) {
        return res.status(400).json({ message: "Wrong password!" });
      }
      const token = signToken(user);
      res.json({ token, user });
    } catch (err) {
      console.error(err);
      res.status(500).json(err);
    }
  },
};

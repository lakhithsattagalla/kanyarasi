const planningAgent = require('../agents/planningAgent');
const Chat = require('../models/Chat');

const handleChat = async (req, res, next) => {
  try {
    const { symptoms, location, context } = req.body;
    if (!symptoms) {
      return res.status(400).json({ message: 'Symptoms are required for chat processing.' });
    }

    const planningOutput = await planningAgent({ userId: req.user.id, symptoms, location, context });

    const chat = await Chat.findOneAndUpdate(
      { user: req.user.id },
      {
        user: req.user.id,
        $push: {
          messages: { sender: 'user', message: symptoms },
        },
      },
      { upsert: true, new: true }
    );

    await Chat.findByIdAndUpdate(chat._id, {
      $push: {
        messages: { sender: 'assistant', message: planningOutput.response.summary },
      },
    });

    res.json(planningOutput.response);
  } catch (error) {
    next(error);
  }
};

module.exports = { handleChat };

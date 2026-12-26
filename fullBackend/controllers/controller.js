import Todo from "../models/todo.js";

export const retreive = async (req, res) => {
  try {
    const todos = await Todo.find().populate("createdBy", "username");
    res.status(200).json({ message: "todos", todos });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};

export const create = async (req, res) => {
  try {
    // const id = req.body.id;
    // const name = req.body.name;
    // const address = req.body.address;
    // console.log(id,name,address);

    //another way to receive data by destructuring
    const { title, description } = req.body;

    const todo = await Todo.create({
      title,
      description,
      createdBy: req.user.id,
    });
    // console.log(req.user)
    res.status(201).json({ message: "Todo Stored", todo });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};

export const updation = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;
    const todo = await Todo.findByIdAndUpdate(
      id,
      { title, description },
      { returnDocument: 'after',
                runValidators: true
      },
    );
    if (!todo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }
    res.status(200).json({ message: "Todo Updated", todo });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};

export const deletion = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findByIdAndDelete(id);
    res.status(200).json({ message: "todo Deleted", todo });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};

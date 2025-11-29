const User=require("../module/user")
async function handleGetAllUsers(req,res) {
    const allUser = await User.find({});
  res.setHeader("X-MyName", "Vishakha Jangir");
  res.json(allUser);
}
async function handleGetUserById(req,res) {
    try {
    const data = await User.findById(req.params.id);
    if (!data) return res.status(404).json({ error: "User not found" });
    res.json(data);
  } catch {
    res.status(400).json({ error: "Invalid ID format" });
  }
}
async function handleUpdateUserById(req,res) {
    try {
    const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });

    if (!updatedUser) {
      return res.status(404).json({ error: "User not found" });
    }

    return res.json({ status: "success", user: updatedUser });
  } catch (err) {
    return res.status(400).json({ error: "Invalid ID format" });
  }
}
async function handleDeleteUserById(req,res) {
    try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({ error: "User not found" });
    }

    return res.json({ status: "deleted", id: req.params.id });
  } catch {
    return res.status(400).json({ error: "Invalid ID format" });
  }
}
async function handleAddNewUser(req,res) {
    const body = req.body;

  if (!body.first_name || !body.email) {
    return res.status(400).send("Missing required fields");
  }

  try {
    await User.create(body);
    return res.status(201).json({ msg: "success" });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}


module.exports={
    handleGetAllUsers,
    handleGetUserById,
    handleUpdateUserById,
    handleDeleteUserById,
    handleAddNewUser
}
const express =require("express")
const {handleGetAllUsers,
    handleGetUserById,
    handleUpdateUserById,
    handleDeleteUserById,
    handleAddNewUser}=require("../controllers/user")
const router=express.Router()
// GET ALL
router.route("/").get(handleGetAllUsers ).post( handleAddNewUser);

// GET SINGLE BY ID
router.route("/:id").get(handleGetUserById )
//  PATCH UPDATE
.patch(handleUpdateUserById )
//  DELETE
.delete( handleDeleteUserById);

module.exports=router;
import {Router} from "express"

import {getAllUsers,
        createUser,
        getUserByName,
        UpdateUserById,
        deleteUserById
     }from "../controllers/user-controller.js"

const router=Router()


router.get("/",getAllUsers)
router.post("/",createUser)
router.get("/name/:name",getUserByName)
router.put("/:userId",UpdateUserById)
router.delete("/:userId",deleteUserById)

export {router}
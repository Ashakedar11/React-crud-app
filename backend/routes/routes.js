import express from "express"

import {adddataHandler , getdataHandler , deleteHandler ,updateHandler} from "../controller/UserController.js"

 const router = express.Router();

router.post("/adddata",adddataHandler);
router.get("/getData",getdataHandler);
router.delete("/deletedata",deleteHandler);
router.put("/editdata",updateHandler);

export default router;


// import express from "express"
// import { handlebookController } from "../controller/UserController.js";

// const router = express.Router();

// router.post("/addbook",handlebookController)
// export default router;












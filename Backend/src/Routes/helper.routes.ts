import { Router } from "express";
import { HelperController } from "../Controller/helper.controller";
import { HelperService } from "../services/helper.service";
import { HelperRepository } from "../Repository/helper.repository";
import upload from "../multer/upload";

const helperRepo = new HelperRepository();
const helperService = new HelperService(helperRepo);
const helperController = new HelperController(helperService);

const router = Router();


router.get('/', helperController.getAllUsers);

router.get('/:id', helperController.getUserById);


router.put('/:id', 
     upload.fields([
        {name: 'profilePic', maxCount: 1},
        {name: 'kycDoc', maxCount: 1},
        {name: 'otherDocs', maxCount: 1},
    ]),
    helperController.updateHelper);

router.post('/', 
        upload.fields([
            {name: 'profilePic', maxCount: 1},
            {name: 'kycDoc', maxCount: 1},
            {name: 'otherDocs', maxCount: 1},
        ]),
        helperController.createHelper);
        
router.delete('/:id', helperController.deleteUser);

router.post('/filter', helperController.filterHelpers);

export default router;
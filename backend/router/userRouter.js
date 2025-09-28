import express from 'express';
import { userController ,login, addAdmin } from '../controller/userController.js';
import { isAdminAuthenticated, isUserAuthenticated, isCaptainAuthenticated } from '../middlewares/auth.js';

const router = express.Router();

router.post('/player/register',userController)
router.post('/player/login', login);
router.post('/admin/add',isAdminAuthenticated, addAdmin);

export default router;
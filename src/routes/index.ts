// import { celebrate, Joi, Segments } from 'celebrate';
import { Router } from 'express';

import system from './system';

const router: Router = Router();

router.use('/system', system);

export default router;

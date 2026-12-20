import { Router } from 'express';
import { listServices } from '../controllers/serviceController.ts';

export const serviceRoutes = Router();

serviceRoutes.get('/', listServices);

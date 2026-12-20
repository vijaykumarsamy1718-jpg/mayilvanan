import { Router } from 'express';
import {
  getProjectBySlug,
  listProjects,
} from '../controllers/projectController.ts';

export const projectRoutes = Router();

projectRoutes.get('/', listProjects);
projectRoutes.get('/:slug', getProjectBySlug);

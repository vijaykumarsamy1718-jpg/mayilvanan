import type { NextFunction, Request, Response } from 'express';
import { Project } from '../models/Project.ts';
import { isDatabaseConnected } from '../config/db.ts';
import { SEED_PROJECTS } from '../seeds/seedData.ts';

const ALLOWED_CATEGORIES = new Set(['Business', 'E-Commerce']);
const SLUG_REGEX = /^[a-z0-9-]{1,64}$/;

export async function listProjects(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const rawCategory = req.query.category;
    let categoryFilter: 'Business' | 'E-Commerce' | null = null;

    if (rawCategory !== undefined) {
      if (typeof rawCategory !== 'string') {
        res.status(400).json({ error: 'Invalid category filter.' });
        return;
      }
      if (rawCategory !== 'All') {
        if (!ALLOWED_CATEGORIES.has(rawCategory)) {
          res.status(400).json({ error: 'Unsupported project category.' });
          return;
        }
        categoryFilter = rawCategory as 'Business' | 'E-Commerce';
      }
    }

    if (isDatabaseConnected()) {
      const query = categoryFilter ? { category: categoryFilter } : {};
      const projects = await Project.find(query)
        .select('-_id')
        .sort({ order: 1 })
        .lean();
      res.json({
        source: 'mongodb',
        count: projects.length,
        data: projects,
      });
      return;
    }

    const fallback = categoryFilter
      ? SEED_PROJECTS.filter((p) => p.category === categoryFilter)
      : SEED_PROJECTS;
    res.json({
      source: 'seed-fallback',
      count: fallback.length,
      data: fallback,
    });
  } catch (err) {
    next(err);
  }
}

export async function getProjectBySlug(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const slug = req.params.slug;
    if (typeof slug !== 'string' || !SLUG_REGEX.test(slug)) {
      res.status(400).json({ error: 'Invalid project identifier.' });
      return;
    }

    if (isDatabaseConnected()) {
      const project = await Project.findOne({ id: slug }).select('-_id').lean();
      if (!project) {
        res.status(404).json({ error: 'Project not found.' });
        return;
      }
      res.json({ source: 'mongodb', data: project });
      return;
    }

    const fallback = SEED_PROJECTS.find((p) => p.id === slug);
    if (!fallback) {
      res.status(404).json({ error: 'Project not found.' });
      return;
    }
    res.json({ source: 'seed-fallback', data: fallback });
  } catch (err) {
    next(err);
  }
}

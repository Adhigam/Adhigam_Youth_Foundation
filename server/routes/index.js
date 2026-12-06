import { Router } from 'express';
import healthRoutes from './health.routes.js';
import contactRoutes from './contact.routes.js';
import donateRoutes from './donate.routes.js';

const apiRouter = Router();

apiRouter.use('/health', healthRoutes);
apiRouter.use('/contact', contactRoutes);
apiRouter.use('/donate', donateRoutes);

export default apiRouter;

import { Router, type IRouter } from "express";
import healthRouter from "./health";
import agentsRouter from "./agents";
import conversationsRouter from "./conversations";
import workflowsRouter from "./workflows";
import knowledgeRouter from "./knowledge";
import marketplaceRouter from "./marketplace";
import analyticsRouter from "./analytics";
import modelsRouter from "./models";
import integrationsRouter from "./integrations";

const router: IRouter = Router();

router.use(healthRouter);
router.use(agentsRouter);
router.use(conversationsRouter);
router.use(workflowsRouter);
router.use(knowledgeRouter);
router.use(marketplaceRouter);
router.use(analyticsRouter);
router.use(modelsRouter);
router.use(integrationsRouter);

export default router;

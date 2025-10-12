import { Response, Router, Request } from "express";

export class AppRoutes {
  public static routes(): Router {
    const router = Router();
    router.get("/", (_req: Request, res: Response) => {
      res.status(200).send("Hello from AppRoutes!");
    });
    return router;
  }
}

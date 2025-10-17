import { Response, Router, Request } from "express";
import { handleResult, handleSuccess } from "./utils/http/handleResult";
import { Result } from "./common/entities/result";
import { CustomError } from "./common/entities/custom-error";
import logger from "./config/logger";

import { UserRouter } from "./features/auth/user/router";
import { AuthRouter } from "./features/auth/auth/router";

export class AppRoutes {
  public static routes(): Router {
    const router = Router();

    router.use("/api/user", UserRouter.routes);
    router.use("/api/auth", AuthRouter.routes);

    return router;
  }
}

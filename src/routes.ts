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

    // Ejemplo básico sin Result
    router.get("/", (_req: Request, res: Response) => {
      return handleSuccess(res, "Hello from AppRoutes!");
    });

    // Ejemplo con Result - Success con data
    router.get("/user/:id", (req: Request, res: Response) => {
      const { id } = req.params;

      const result = getUserById(id);
      return handleResult(res, result, "User retrieved successfully");
    });

    // Ejemplo con Result - Error
    router.post("/user", (req: Request, res: Response) => {
      const result = createUser(req.body);
      return handleResult(res, result, "User created successfully", 201);
    });

    // Ejemplo con Result - Success sin data
    router.delete("/user/:id", (req: Request, res: Response) => {
      const { id } = req.params;

      logger.info({ userId: id }, "Deleting user");

      const result = deleteUser(id);

      if (result.isSuccess()) {
        logger.info({ userId: id }, "User deleted successfully");
      } else {
        logger.error(
          { userId: id, error: result.getError()?.message },
          "Failed to delete user"
        );
      }

      return handleResult(res, result, "User deleted successfully");
    });

    // Ruta para demostrar diferentes niveles de logging
    router.get("/demo/logs", (req: Request, res: Response) => {
      logger.info("📝 Esta es una información general");
      logger.warn("⚠️ Esta es una advertencia - algo podría no estar bien");
      logger.error("🚨 Este es un error simulado para mostrar el logging");

      logger.info(
        {
          operation: "demo",
          user: "demo-user",
          timestamp: new Date().toISOString(),
          metadata: { feature: "logging-demo" },
        },
        "Demostración de logging estructurado"
      );

      return handleSuccess(res, "Logs generados correctamente", {
        types: ["info", "warn", "error"],
        structured: true,
      });
    });

    // Ruta que simula un error para probar el middleware de errores
    router.get("/demo/error", (_req: Request, _res: Response) => {
      throw new Error(
        "Este es un error simulado para probar el logging de errores"
      );
    });

    // Ruta que simula un CustomError
    router.get("/demo/custom-error", (_req: Request, _res: Response) => {
      throw CustomError.badRequest("Este es un CustomError simulado");
    });

    return router;
  }
}

// Funciones de ejemplo (simulan tu lógica de negocio)
function getUserById(
  id: string
): Result<{ id: string; name: string; email: string }> {
  if (id === "1") {
    return Result.success({
      id: "1",
      name: "John Doe",
      email: "john@example.com",
    });
  }
  return Result.error(CustomError.notFound(`User with id ${id} not found`));
}

function createUser(data: any): Result<{ id: string; name: string }> {
  if (!data.name || !data.email) {
    return Result.error(CustomError.badRequest("Name and email are required"));
  }

  return Result.success({
    id: "123",
    name: data.name,
  });
}

function deleteUser(id: string): Result<void> {
  if (id === "999") {
    return Result.error(CustomError.notFound(`User with id ${id} not found`));
  }

  // Success sin data
  return Result.success();
}

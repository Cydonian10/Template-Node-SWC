import { Response, Router, Request } from "express";
import { handleResult, handleSuccess } from "./utils/http/handleResult";
import { Result } from "./common/entities/result";
import { CustomError } from "./common/entities/custom-error";

export class AppRoutes {
  public static routes(): Router {
    const router = Router();

    // Ejemplo básico sin Result
    router.get("/", (_req: Request, res: Response) => {
      return handleSuccess(res, "Hello from AppRoutes!");
    });

    // Ejemplo con Result - Success con data
    router.get("/user/:id", (req: Request, res: Response) => {
      const { id } = req.params;

      // Simular lógica de negocio que retorna Result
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
      const result = deleteUser(id);

      return handleResult(res, result, "User deleted successfully");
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

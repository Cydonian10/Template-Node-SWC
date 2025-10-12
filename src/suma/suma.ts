import { CustomError } from "../common/entities/custom-error";
import { Result } from "../common/entities/result";

export function suma(a: number, b: number): Result<number> {
  if (b === 0) {
    return Result.error(CustomError.badRequest("bb no puede ser cero"));
  }

  if (b === 1) {
    return Result.error(CustomError.badRequest("b no puede ser uno"));
  }

  const sumaResult = a + b;
  return Result.success(sumaResult);
}

export enum Role {
  ADMIN = "admin",
  USER = "user",
  DOCENTE = "docente",
  ESTUDIANTE = "estudiante",
  EVALUADOR = "evaluador",
}

export class User {
  constructor(
    public id: number,
    public name: string,
    public email: string,
    public password: string,
    public roles: Role[] = [],
    public dateBirth?: Date
  ) {}

  public static fromEntity(object: Record<string, any>): User {
    const { id, name, email, password, roles, dateBirth } = object;

    // Prefer password_hash if password is not present
    const userPassword = password ?? "";

    // Prefer date_of_birth if dateBirth is not present
    const userDateBirth = dateBirth;
    const parsedDateBirth = userDateBirth ? new Date(userDateBirth) : undefined;

    return new User(
      Number(id),
      String(name),
      String(email),
      String(userPassword),
      roles,
      parsedDateBirth
    );
  }
}

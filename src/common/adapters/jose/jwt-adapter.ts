import { SignJWT, jwtVerify } from "jose";

export class JwtAdapter {
  static async generateToken(payload: { email: string }): Promise<string> {
    const token = await new SignJWT({ ...payload })
      .setProtectedHeader({ alg: "HS256" })
      .sign(
        new TextEncoder().encode(
          "kasdñfkasjdfñklasdjfñaksdjfñaksdjfñaskdfjñakdfjalksdjf"
        )
      );
    return token;
  }

  static async verifyToken(token: string): Promise<object | null> {
    try {
      const { payload } = await jwtVerify(
        token,
        new TextEncoder().encode(
          "kasdñfkasjdfñklasdjfñaksdjfñaksdjfñaskdfjñakdfjalksdjf"
        )
      );
      return payload;
    } catch (error) {
      return null;
    }
  }
}

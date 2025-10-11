import { JwtAdapter } from "@/src/jose/jwt-adapter";

// una funcion autoinvocada
(async () => {
  const email = "depelos@hotmail.com";

  const token = await JwtAdapter.generateToken({ email });
  console.log("Token:", token);
})();

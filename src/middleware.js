import { NextResponse } from "next/server";
import { verifyToken } from "./controllers/users.controller";

export const middleware = async (req) => {
  // Obtener el token directamente del request
  const token = req.cookies.get("token");

  // Si no hay token, redirigir al login
  if (!token || !token.value) {
    const redirectUrl = new URL("/auth/auth1/login", req.url);
    const response = NextResponse.redirect(redirectUrl);

    // Asegurar que se elimine la cookie si existe
    response.cookies.delete("token");

    return response;
  }

  try {
    // Verificar el token
    const verificationResult = await verifyToken(token.value);

    // Si el token es válido, continuar
    if (verificationResult?.status === "success") {
      return NextResponse.next();
    }

    // Si el token es inválido o expirado, redirigir y eliminar cookie
    const redirectUrl = new URL("/auth/auth1/login", req.url);
    const response = NextResponse.redirect(redirectUrl);

    // IMPORTANTE: Eliminar la cookie del token expirado
    response.cookies.delete("token");

    return response;
  } catch (error) {
    console.error("Error verificando el token:", error);

    // En caso de error, redirigir y limpiar la cookie
    const redirectUrl = new URL("/auth/auth1/login", req.url);
    const response = NextResponse.redirect(redirectUrl);

    // Eliminar la cookie
    response.cookies.delete("token");

    return response;
  }
};

export const config = {
  matcher: [
    "/Dashboard",
    "/Dashboard/evaluation/:path*",
    "/Dashboard/referrals/:path*",
    "/Dashboard/referrals",
    "/Dashboard/tools/:path*",
    "/Dashboard/apps/:path*",
    "/Dashboard/coupons",
    "/Dashboard/certificates",
    "/Dashboard/getChallenge",
    "/Dashboard/faAuthenticator",
    "/Dashboard/myChallenges/:path*",
    "/Dashboard/orders",
    "/Dashboard/profile",
    "/Dashboard/wallet/:path*",
    "/Dashboard/competitions/:path*",
    "/Dashboard/emailvalidation/:path*",
  ],
};

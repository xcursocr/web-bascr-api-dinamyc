"use server";
import { loginSchema } from "@/schema/auth";
import { jwtDecode } from "jwt-decode";
import { cookies } from "next/headers";

export async function login(prevState, formData) {
  const result = loginSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors,
    };
  }

  const { email, password } = result.data;

  //   get token
  const { token } = await fetch(
    process.env.NEXT_PUBLIC_URL_API + "/api/auth/login",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    }
  ).then((res) => res.json());

  const cookieStore = await cookies();
  cookieStore.set("session", token);
}

export async function deleteSession() {
  cookies().delete("session");
}

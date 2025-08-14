import type { NextApiRequest, NextApiResponse } from "next";
import { ApiError } from "./../../utils/classes";

const database = [
  { id: 1, username: "alice", password: "1234" },
  { id: 2, username: "bob", password: "abcd" },
];

async function login(authDto: { username: string; password: string }) {
  const attempted_user = database.find(
    (obj) =>
      obj.username.trim().toLowerCase() ===
      authDto.username.trim().toLowerCase()
  );
  if (!attempted_user) {
    throw new ApiError("Login failed: User not found", 401);
  }
  if (attempted_user.password !== authDto.password) {
    throw new ApiError("Login failed: Incorrect password", 401);
  }
  return attempted_user;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const { action, username, password } = req.query;

    if (req.method === "GET") {
      if (action === "login") {
        if (!username || !password) {
          return res.status(400).json({ message: "No credentials in request" });
        } else {
          const data = await login({
            username: username as string,
            password: password as string,
          });
          return res.status(200).json(data);
        }
      }
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err: any) {
    if (err.statusCode) {
      return res
        .status(err.statusCode)
        .json({ error: err.message || "Internal server error" });
    }
    return res
      .status(500)
      .json({ error: err.message || "Internal server error" });
  }
}

import type { NextFunction, Request, Response } from "express";

export function requireApiKey(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const key = req.headers["x-api-key"];
  if (!key || key !== process.env.SECRET_KEY) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  next();
}

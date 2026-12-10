import type { Request, Response } from "express";
import * as svc from "../services/customer.service.js";

const handle =
  (label: string, fn: (req: Request, res: Response) => Promise<void>) =>
  async (req: Request, res: Response) => {
    try { await fn(req, res); }
    catch (e) { console.error(`${label}:`, e); res.status(500).json({ error: "Internal server error" }); }
  };

export const postView = handle("postView", async (req, res) => {
  const ok = await svc.recordView(req.user!.id, String(req.params.productId));
  res.status(ok ? 204 : 404).end();
});
export const getViews = handle("getViews", async (req, res) => {
  res.json({ data: await svc.listViews(req.user!.id) });
});
export const deleteViews = handle("deleteViews", async (req, res) => {
  await svc.clearViews(req.user!.id);
  res.status(204).end();
});
export const getFavorites = handle("getFavorites", async (req, res) => {
  res.json({ data: await svc.listFavorites(req.user!.id) });
});
export const putFavorite = handle("putFavorite", async (req, res) => {
  const ok = await svc.addFavorite(req.user!.id, String(req.params.productId));
  res.status(ok ? 204 : 404).end();
});
export const deleteFavorite = handle("deleteFavorite", async (req, res) => {
  await svc.removeFavorite(req.user!.id, String(req.params.productId));
  res.status(204).end();
});

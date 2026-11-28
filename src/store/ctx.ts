// ctx.ts — the context object lives alone so hot reloads of the store do not replace it.
import { createContext } from "react";
export const BookCtx = createContext<unknown>(null);

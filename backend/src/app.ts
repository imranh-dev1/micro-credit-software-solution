import cookieParser from "cookie-parser";
import cors from "cors";
import express, {
	type Application,
	type Request,
	type Response,
} from "express";
import httpStatus from "http-status";
import config from "./app/config";
import { globalErrorHandler } from "./app/middleware/globalErrorHandler";
import { notFound } from "./app/middleware/notFound";
import { AuthRoutes } from "./app/module/auth/auth.route";
import { UserRoutes } from "./app/module/user/user.route";

const app: Application = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());
app.use(
	cors({
		origin: config.frontendURL,
		credentials: true,
	}),
);

app.use("/api/auth", AuthRoutes);
app.use("/api/users", UserRoutes);

app.get("/", (req: Request, res: Response) => {
	res.status(httpStatus.OK).json({
		success: true,
		status: httpStatus.OK,
		message: "Welcome to Dishari micro credit solution API Server..",
	});
});

app.use(globalErrorHandler);
app.use(notFound);

export default app;

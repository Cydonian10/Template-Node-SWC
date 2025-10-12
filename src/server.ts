import express, { Router } from "express";
import {
  customHandlerError,
  errorHandler,
  logsErrors,
} from "./middlewares/error.middlware";

interface Options {
  port: number;
  publicPath: string;
}

export class ServerApp {
  public readonly app = express();
  private serverListener?: any;
  private port: number;
  private publicPath: string;

  constructor(options: Options) {
    this.port = options.port;
    this.publicPath = options.publicPath;

    this.configure();
  }

  private configure() {
    this.app.use(express.static(this.publicPath));
    this.app.use(express.json());
  }

  public setRoutes(router: Router) {
    this.app.use(router);

    // Agregar middlewares de error al final
    this.app.use(logsErrors);
    this.app.use(customHandlerError);
    this.app.use(errorHandler);
  }

  public start() {
    this.serverListener = this.app.listen(this.port, () => {
      console.log(`Server is running on http://localhost:${this.port}`);
    });
  }

  public close() {
    this.serverListener?.close();
  }
}

import * as coreClient from "@azure/core-client";

export interface Todo {
  id?: number;
  title?: string;
  description?: string;
  isComplete?: boolean;
  createdAt?: Date;
  completedAt?: Date;
}

export interface WeatherForecast {
  date?: Date;
  temperatureC?: number;
  /** NOTE: This property will not be serialized. It can only be populated by the server. */
  readonly temperatureF?: number;
  summary?: string;
}

/** Optional parameters. */
export interface TodoOptionalParams extends coreClient.OperationOptions {
  body?: Todo;
}

/** Optional parameters. */
export interface GetTodoListOptionalParams
  extends coreClient.OperationOptions {}

/** Contains response data for the getTodoList operation. */
export type GetTodoListResponse = Todo[];

/** Optional parameters. */
export interface GetWeatherForecastOptionalParams
  extends coreClient.OperationOptions {}

/** Contains response data for the getWeatherForecast operation. */
export type GetWeatherForecastResponse = WeatherForecast[];

/** Optional parameters. */
export interface ApiOptionalParams extends coreClient.ServiceClientOptions {
  /** Overrides client endpoint. */
  endpoint?: string;
}

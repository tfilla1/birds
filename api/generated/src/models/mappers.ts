import * as coreClient from "@azure/core-client";

export const Todo: coreClient.CompositeMapper = {
  type: {
    name: "Composite",
    className: "Todo",
    modelProperties: {
      id: {
        serializedName: "id",
        type: {
          name: "Number",
        },
      },
      title: {
        serializedName: "title",
        nullable: true,
        type: {
          name: "String",
        },
      },
      description: {
        serializedName: "description",
        nullable: true,
        type: {
          name: "String",
        },
      },
      isComplete: {
        serializedName: "isComplete",
        type: {
          name: "Boolean",
        },
      },
      createdAt: {
        serializedName: "createdAt",
        type: {
          name: "DateTime",
        },
      },
      completedAt: {
        serializedName: "completedAt",
        type: {
          name: "DateTime",
        },
      },
    },
  },
};

export const WeatherForecast: coreClient.CompositeMapper = {
  type: {
    name: "Composite",
    className: "WeatherForecast",
    modelProperties: {
      date: {
        serializedName: "date",
        type: {
          name: "Date",
        },
      },
      temperatureC: {
        serializedName: "temperatureC",
        type: {
          name: "Number",
        },
      },
      temperatureF: {
        serializedName: "temperatureF",
        readOnly: true,
        type: {
          name: "Number",
        },
      },
      summary: {
        serializedName: "summary",
        nullable: true,
        type: {
          name: "String",
        },
      },
    },
  },
};

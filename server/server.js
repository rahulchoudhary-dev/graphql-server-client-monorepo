import express from "express";
import cors from "cors";
import { ApolloServer } from "apollo-server-express";
import { employeeResolvers } from "./resolvers/employeeResolvers.js";
import { authResolvers } from "./resolvers/authResolvers.js";
import { authMiddleware } from "./auth/auth.js";
import { authTypeDefs } from "./schema/authTypeDefs.js";
import { employeeTypeDefs } from "./schema/employeeTypeDefs.js";

async function start() {
  const app = express();
  app.use(
    cors({
      origin: "http://localhost:3000",
      credentials: true,
    })
  );

  const typeDefs = [authTypeDefs, employeeTypeDefs];
  const resolvers = [authResolvers, employeeResolvers];

  const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: ({ req }) => authMiddleware(req),
  });

  await server.start();
  server.applyMiddleware({ app, cors: false });
  app.listen(4000, () => {
    console.log("🚀 Server running at http://localhost:4000/graphql");
  });
}

start();

import { authResolvers } from "./authResolvers.js";
import { employeeResolvers } from "./employeeResolvers.js";

export const resolvers = [authResolvers, employeeResolvers];

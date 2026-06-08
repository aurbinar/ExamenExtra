import { ApolloServer, gql } from "apollo-server";
import { connectToMongoDB } from "./db/mongo";
import { typeDefs } from "./graphql/schemas";
import { resolvers } from "./graphql/resolvers";
import { getTrainerFromToken } from "./auth";
//import dns from 'dns';

//dns.setServers(['8.8.8.8', '8.8.4.4']);


const start = async () => {
    await connectToMongoDB();

      const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: async ({ req }) => {
      const token = req.headers.authorization || "";
      const trainer = token ? await getTrainerFromToken(token as string) : null;
      return { trainer };
    },
  });

    const port = process.env.PORT || 3006;
    server.listen({ port }).then(({ url }) => {
        console.log(`🚀 Servidor GraphQL listo en ${url}`);
    });
};

start().catch(console.error);
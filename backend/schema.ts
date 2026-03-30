const typeDefs = `#graphql

type Goal {
    id: ID!
    title: String!
    completed: Boolean!
    points: Int
    icon: String
    createdAt: String! 
    updatedAt: String
    
}

type Mutation {
 
    createGoal(input: CreateGoalInput!): Goal!

    }

input CreateGoalInput {
    userId: String!
    title: String!
    points: Int
    icon: String
}

`;
export default typeDefs;

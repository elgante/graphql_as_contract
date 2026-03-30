import { gql } from "@apollo/client";
// Mutation to create a new goal
export const CREATE_GOAL = gql`
  mutation CreateGoal($input: CreateGoalInput!) {
    createGoal(input: $input) {
      id
      title
      points
      icon
      createdAt
      updatedAt
    }
  }
`;

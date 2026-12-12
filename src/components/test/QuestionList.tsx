import styled from "@emotion/styled";
import type { QuestionListProps } from "../../utils/types";
import { Question } from "./Question";

const List = styled.div`
  display: grid;
  gap: 28px;
`;

export function QuestionList({ questions }: QuestionListProps) {
  return (
    <List>
      {questions.map((question, index) => (
        <Question key={question.id} question={question} number={index + 1} />
      ))}
    </List>
  );
}

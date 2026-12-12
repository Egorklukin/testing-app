import styled from "@emotion/styled";
import { QuestionList } from "./QuestionList";
import type { TestFormProps } from "../../utils/types";

const Form = styled.div`
  max-width: 930px;
`;

export function TestForm({ questions }: TestFormProps) {
  return (
    <Form>
      <QuestionList questions={questions} />
    </Form>
  );
}

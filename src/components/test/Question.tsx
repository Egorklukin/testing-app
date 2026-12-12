import styled from "@emotion/styled";
import type { QuestionCardProps } from "../../utils/types";

const Card = styled.section`
  min-width: 0;
  padding: 18px;
  border: 1px solid #e6e8eb;
  border-radius: 13px;
  background: #f8f9fb;
  box-shadow: 0 1px 2px #11131806;

  h2 {
    margin: 25px 0 14px;
    font-size: 21px;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }
`;

const Meta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;

  span {
    padding: 10px 14px;
    border-radius: 6px;
    background: white;
    font-size: 14px;
  }

  span:first-of-type {
    margin-right: auto;
  }
`;

const Description = styled.p`
  margin: 0 0 22px;
  line-height: 1.6;
  overflow-wrap: anywhere;
`;

const labels = {
  single: "Один вариант",
  multiple: "Несколько вариантов",
  text: "Свой ответ",
};

export function Question({ question, number }: QuestionCardProps) {
  return (
    <Card>
      <Meta>
        <span>№{number}</span>
        <span>{labels[question.type]}</span>
        <span>Баллы: {question.points}</span>
      </Meta>

      <h2>{question.title}</h2>

      {question.description && (
        <Description>{question.description}</Description>
      )}
    </Card>
  );
}

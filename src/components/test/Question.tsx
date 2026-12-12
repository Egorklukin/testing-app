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
    margin: 25px 0 12px;
    font-weight: 600;
    font-size: 20px;
    line-height: 140%;
    letter-spacing: -0.01em;
    overflow-wrap: anywhere;
  }
  @media (max-width: 600px) {
    padding: 14px;

    h2 {
      font-size: 18px;
    }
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
    line-height: 143%;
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
  function getNumPoints() {
    const mod = question.points % 10;
    if (mod === 1) return "балл";
    else if (question.points >= 11 && question.points <= 20) return "баллов";
    else if (mod > 1 && mod < 5) return "балла";
    else if (mod > 5 || mod === 0) return "баллов";
  }
  return (
    <Card>
      <Meta>
        <span>№{number}</span>
        <span>{labels[question.type]}</span>
        <span>
          {question.points} {getNumPoints()}
        </span>
      </Meta>

      <h2>{question.title}</h2>

      {question.description && (
        <Description>{question.description}</Description>
      )}
    </Card>
  );
}

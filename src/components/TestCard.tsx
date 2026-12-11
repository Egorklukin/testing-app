import styled from "@emotion/styled";
import type { TestItem, TestStatus } from "../utils/types";
import { useNavigate } from "react-router";
import { useTheme } from "../hooks/useTheme";
import type { Theme } from "../context/ThemeContext";

type Palette = {
  cardBg: string; // фон карточки
  titleColor: string; // цвет заголовка
  descriptionColor: string; // цвет описания
  borderColor: string; // цвет границы
};

const palettes: Record<Theme, Palette> = {
  light: {
    cardBg: "#ffffff",
    titleColor: "#000000",
    descriptionColor: "#000000",
    borderColor: "#dde2e4",
  },
  dark: {
    cardBg: "#1c212b",
    titleColor: "#f2f4f7",
    descriptionColor: "#c7cdd6",
    borderColor: "#2e3642",
  },
};

const Card = styled.div<{ $bg: string; $borderColor: string }>`
  display: flex;
  flex-direction: column;
  border: 1px solid ${({ $borderColor }) => $borderColor};
  border-radius: 12px;
  padding: 15px;
  gap: 10px;
  background-color: ${({ $bg }) => $bg};
`;

const Title = styled.h1<{ $color: string }>`
  font-weight: 600;
  font-size: 22px;
  color: ${({ $color }) => $color};
  margin: 0;
`;

const Description = styled.p<{ $color: string }>`
  font-weight: 400;
  font-size: 12px;
  line-height: 200%;
  color: ${({ $color }) => $color};
  margin: 0;
`;

const TagsContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 5px;
`;

const Tag = styled.div`
  border: 2px solid #f4f9ff;
  border-radius: 10px;
  padding: 4px 12px;
  font-weight: 400;
  font-size: 12px;
  letter-spacing: -0.01em;
  text-align: center;
  color: #0e73f6;
  white-space: nowrap;
  width: fit-content;
`;

const Content = styled.div`
  display: flex;
  flex-direction: row;
  gap: 5px;
`;

const Deadline = styled.div`
  display: flex;
  flex-direction: row;
  gap: 5px;
  align-items: center;
  border-radius: 10px;
  padding: 4px 12px;
  background: #ffa528;
  color: white;
  font-weight: 500;
  font-size: 12px;
  line-height: 100%;
  letter-spacing: -0.01em;
`;

const Timer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 5px;
  align-items: center;
  border-radius: 10px;
  padding: 4px 12px;
  background: #f4f9ff;
  font-weight: 500;
  font-size: 12px;
  line-height: 100%;
  letter-spacing: -0.01em;
  color: #0e73f6;
`;

const Button = styled.button``;

export function TestCard({ test }: { test: TestItem }) {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const colors = palettes[theme];

  const handleButton = () => {
    navigate(`/student/tests/${test.id}`);
  };
  function getTextButton(status: TestStatus) {
    const texts = {
      available: "Пройти",
      retry: "Пройти заново",
      completed: "Выполнено",
    };
    return texts[status];
  }

  return (
    <Card $bg={colors.cardBg} $borderColor={colors.borderColor}>
      <Title $color={colors.titleColor}>{test.title}</Title>
      <Description $color={colors.descriptionColor}>
        {test.description}
      </Description>
      <TagsContainer>
        {test.tags.map((tag) => (
          <Tag>{tag}</Tag>
        ))}
      </TagsContainer>
      <Content>
        <Deadline>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.66663 5.33334H13.3333M2.66663 5.33334V11.2001C2.66663 11.9469 2.66663 12.3201 2.81195 12.6053C2.93978 12.8561 3.14361 13.0603 3.39449 13.1882C3.67943 13.3333 4.05262 13.3333 4.7979 13.3333H11.202C11.9473 13.3333 12.32 13.3333 12.6049 13.1882C12.8558 13.0603 13.0603 12.8561 13.1881 12.6053C13.3333 12.3203 13.3333 11.9477 13.3333 11.2024V5.33334M2.66663 5.33334V4.80014C2.66663 4.0534 2.66663 3.67976 2.81195 3.39454C2.93978 3.14366 3.14361 2.93983 3.39449 2.812C3.67971 2.66668 4.05335 2.66668 4.80009 2.66668H5.33329M13.3333 5.33334V4.79795C13.3333 4.05267 13.3333 3.67948 13.1881 3.39454C13.0603 3.14366 12.8558 2.93983 12.6049 2.812C12.3197 2.66668 11.9468 2.66668 11.2001 2.66668H10.6666M5.33329 2.66668H10.6666M5.33329 2.66668V1.33334M10.6666 2.66668V1.33334M9.99996 8.00001L7.33329 10.6667L5.99996 9.33334"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke="white"
            />
          </svg>{" "}
          {test.deadline}
        </Deadline>
        <Timer>
          <svg
            width="13"
            height="14"
            viewBox="0 0 13 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5.83333 7.83333V5.16667M11.8333 3.16667L10.5 1.83333M4.5 0.5H7.16667M5.83333 13.1667C2.88781 13.1667 0.5 10.7789 0.5 7.83333C0.5 4.88781 2.88781 2.5 5.83333 2.5C8.77885 2.5 11.1667 4.88781 11.1667 7.83333C11.1667 10.7789 8.77885 13.1667 5.83333 13.1667Z"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke="#0E73F6"
            />
          </svg>
          {test.durationMinutes}
        </Timer>
      </Content>
      {test.score !== null && (
        <h1>
          {test.score}
          <span>/{test.maxScore}</span>
        </h1>
      )}

      <Button onClick={() => handleButton()}>
        {getTextButton(test.status)}
      </Button>
    </Card>
  );
}

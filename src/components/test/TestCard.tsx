import styled from "@emotion/styled";
import type { TestItem, TestStatus } from "../../utils/types";
import { useTheme } from "../../hooks/useTheme";
import { useNavigate } from "react-router";

const palettes = {
  light: {
    cardBg: "#ffffff",
    titleColor: "#000000",
    descriptionColor: "#000000",
    timerColor: "#0e73f6",
    timerBg: "#f4f9ff",
    deadlineColor: "#ffa528",

    borderColor: "#dde2e4",
    borderTag: "#f4f9ff",
    cardBtn: {
      available: "#0e73f6",
      retry: "#ffffff",
      completed: "#00c63f",
    },
    badgeBg: "#E8F5FF",
    badgeColor: { badgeColorScore: "#0e73f6", badgeColorAll: "#0e73f630" },
  },
  dark: {
    cardBg: "#1c212b",
    titleColor: "#f2f4f7",
    descriptionColor: "#c7cdd6",
    timerColor: "#0d448a",
    timerBg: "#a1a5a9",
    deadlineColor: "#9f691d",
    borderColor: "#2e3642",
    borderTag: "#4d5b77",
    badgeBg: "#3d4a6b",
    cardBtn: {
      available: "#061e3d",
      retry: "#1c212b",
      completed: "#024818",
    },
    badgeColor: { badgeColorScore: "#ffffff", badgeColorAll: "#ffffff61" },
  },
};

const Card = styled.div<{ bg: string; borderColor: string }>`
  display: flex;
  flex-direction: column;
  border: 1px solid ${({ borderColor }) => borderColor};
  border-radius: 12px;
  padding: 15px;
  gap: 10px;
  background-color: ${({ bg }) => bg};
  position: relative;
`;

const Title = styled.h1<{ color: string }>`
  font-weight: 600;
  font-size: 22px;
  color: ${({ color }) => color};
  margin: 0;
`;

const Description = styled.p<{ color: string }>`
  font-weight: 400;
  font-size: 12px;
  line-height: 200%;
  color: ${({ color }) => color};
  margin: 0;
  max-width: 350px;
`;

const TagsContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 5px;
`;

const Tag = styled.div<{ color: string }>`
  border: 2px solid ${({ color }) => color};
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

const BadgeContainer = styled.div<{ bg: string }>`
  position: absolute;
  width: 77px;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 700;
  user-select: none;
  right: 25px;
  top: 0px;
`;

const BadgeSvg = styled.svg<{ bg: string }>`
  position: absolute;
  inset: 0;
  fill: ${({ bg }) => bg};
`;

const BadgeText = styled.span<{
  scoreColor: string;
  allColor: string;
  part: "score" | "all";
}>`
  position: relative;
  color: ${({ part, scoreColor, allColor }) =>
    part === "score" ? scoreColor : allColor};
`;
const Content = styled.div`
  display: flex;
  flex-direction: row;
  gap: 5px;
`;

const Deadline = styled.div<{ color: string }>`
  display: flex;
  flex-direction: row;
  gap: 5px;
  align-items: center;
  border-radius: 10px;
  padding: 4px 12px;
  background: ${({ color }) => color};
  color: white;
  font-weight: 500;
  font-size: 12px;
  line-height: 100%;
  letter-spacing: -0.01em;
`;

const Timer = styled.div<{ bg: string; color: string }>`
  display: flex;
  flex-direction: row;
  gap: 5px;
  align-items: center;
  border-radius: 10px;
  padding: 4px 12px;
  background: ${({ bg }) => bg};
  font-weight: 500;
  font-size: 12px;
  line-height: 100%;
  letter-spacing: -0.01em;
  color: ${({ color }) => color};
`;

const Button = styled.div<{
  colors: {
    available: string;
    retry: string;
    completed: string;
  };
  colorRetry: string;
  status: TestStatus;
}>`
  background: ${({ colors, status }) => colors[status]};
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-weight: ${({ status }) => (status === "retry" ? "400" : "600")};
  font-size: 14px;
  line-height: 171%;
  letter-spacing: -0.01em;
  border-radius: 10px;
  padding: 7px 35px;
  color: ${({ status, colorRetry }) =>
    status === "retry" ? colorRetry : "white"};
  box-shadow: 0 6px 30px 0 rgba(64, 148, 247, 0.15);
  border: none;
  position: absolute;
  right: 15px;
  bottom: 15px;
  cursor: ${({ status }) =>
    status === "completed" ? "not-allowed" : "pointer"};
`;

export function TestCard({ test }: { test: TestItem }) {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const colors = palettes[theme];

  const handleButton = () => {
    navigate(`/student/tests/${test.id}`);
  };

  const date = new Date(test.deadline).toLocaleDateString("ru-Ru");

  function getTextButton(status: TestStatus) {
    const texts = {
      available: "Пройти",
      retry: "Пройти заново",
      completed: "Выполнено",
    };
    return texts[status];
  }
  function getIcon(status: TestStatus) {
    if (status === "completed")
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 8.00002L6.82843 10.8284L12.4847 5.17157"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="white"
          />
        </svg>
      );
    else if (status === "retry")
      return (
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 8H2.5V10.5M7 4H9.5V1.5M2.2915 4.5017C2.57185 3.80783 3.04122 3.20652 3.64628 2.76611C4.25133 2.32571 4.96843 2.06376 5.71488 2.01025C6.46133 1.95675 7.20737 2.1137 7.86905 2.46331C8.53074 2.81291 9.08061 3.34127 9.45706 3.98806M9.70877 7.49854C9.42843 8.19241 8.95906 8.79372 8.354 9.23412C7.74895 9.67453 7.03258 9.93614 6.28613 9.98965C5.53968 10.0432 4.79303 9.88623 4.13135 9.53662C3.46966 9.18702 2.91941 8.65876 2.54297 8.01196"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke={colors.titleColor}
            strokeOpacity="0.5"
          />
        </svg>
      );
  }

  return (
    <Card bg={colors.cardBg} borderColor={colors.borderColor}>
      <Title color={colors.titleColor}>{test.title}</Title>
      <Description color={colors.descriptionColor}>
        {test.description}
      </Description>
      <TagsContainer>
        {test.tags.map((tag) => (
          <Tag key={tag} color={colors.borderTag}>
            {tag}
          </Tag>
        ))}
      </TagsContainer>
      <Content>
        <Deadline color={colors.deadlineColor}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.66663 5.33334H13.3333M2.66663 5.33334V11.2001C2.66663 11.9469 2.66663 12.3201 2.81195 12.6053C2.93978 12.8561 3.14361 13.0603 3.39449 13.1882C3.67943 13.3333 4.05262 13.3333 4.7979 13.3333H11.202C11.9473 13.3333 12.32 13.3333 12.6049 13.1882C12.8558 13.0603 13.0603 12.8561 13.1881 12.6053C13.3333 12.3203 13.3333 11.9477 13.3333 11.2024V5.33334M2.66663 5.33334V4.80014C2.66663 4.0534 2.66663 3.67976 2.81195 3.39454C2.93978 3.14366 3.14361 2.93983 3.39449 2.812C3.67971 2.66668 4.05335 2.66668 4.80009 2.66668H5.33329M13.3333 5.33334V4.79795C13.3333 4.05267 13.3333 3.67948 13.1881 3.39454C13.0603 3.14366 12.8558 2.93983 12.6049 2.812C12.3197 2.66668 11.9468 2.66668 11.2001 2.66668H10.6666M5.33329 2.66668H10.6666M5.33329 2.66668V1.33334M10.6666 2.66668V1.33334M9.99996 8.00001L7.33329 10.6667L5.99996 9.33334"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="white"
            />
          </svg>{" "}
          {date}
        </Deadline>
        <Timer color={colors.timerColor} bg={colors.timerBg}>
          <svg
            width="13"
            height="14"
            viewBox="0 0 13 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5.83333 7.83333V5.16667M11.8333 3.16667L10.5 1.83333M4.5 0.5H7.16667M5.83333 13.1667C2.88781 13.1667 0.5 10.7789 0.5 7.83333C0.5 4.88781 2.88781 2.5 5.83333 2.5C8.77885 2.5 11.1667 4.88781 11.1667 7.83333C11.1667 10.7789 8.77885 13.1667 5.83333 13.1667Z"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke={colors.timerColor}
            />
          </svg>
          {test.durationMinutes} минут
        </Timer>
      </Content>
      {test.score !== null && (
        <BadgeContainer bg={colors.badgeBg}>
          <BadgeSvg bg={colors.badgeBg}>
            <path d="M0 97.3216V2C0 0.89543 0.895431 0 2 0H75C76.1046 0 77 0.89543 77 2V97.3216C77 98.907 75.2434 99.8621 73.9127 99.0002L39.5873 76.766C38.9258 76.3375 38.0742 76.3375 37.4127 76.766L3.08732 99.0002C1.75664 99.8621 0 98.907 0 97.3216Z" />
          </BadgeSvg>
          <BadgeText
            scoreColor={colors.badgeColor.badgeColorScore}
            allColor={colors.badgeColor.badgeColorAll}
            part="score"
          >
            {test.score}
          </BadgeText>
          <BadgeText
            scoreColor={colors.badgeColor.badgeColorScore}
            allColor={colors.badgeColor.badgeColorAll}
            part="all"
          >
            /{test.maxScore}
          </BadgeText>
        </BadgeContainer>
      )}

      <Button
        colors={colors.cardBtn}
        colorRetry={colors.titleColor}
        status={test.status}
        onClick={() => handleButton()}
      >
        {getTextButton(test.status)}
        {test.status !== "available" && getIcon(test.status)}
      </Button>
    </Card>
  );
}

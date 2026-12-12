import styled from "@emotion/styled";
import type { TestHeaderProps } from "../../utils/types";
import { Link } from "react-router";

const Header = styled.header`
  padding: 0 0 26px;
  margin-bottom: 24px;
  border-bottom: 1px solid #e6e8eb;

  h1 {
    font-weight: 700;
    font-size: 36px;
    line-height: 100%;
    letter-spacing: -0.02em;
    margin: 0;
    color: #1672f7;
    font-size: clamp(26px, 3vw, 40px);
    overflow-wrap: anywhere;
  }

  p {
    max-width: 1050px;
    margin: 22px 0 0;
    line-height: 1.7;
  }
`;

const TitleRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding-right: 100px;

  @media (max-width: 600px) {
    padding-right: 0;
  }
`;

const Back = styled(Link)`
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 36px;
  height: 40px;
  border-radius: 8px;
  background: #f3f8ff;
  text-decoration: none;
  font-size: 29px;
`;

export function TestHeader({ title, description }: TestHeaderProps) {
  return (
    <Header>
      <TitleRow>
        <Back to="/student/tests" aria-label="К списку тестирований">
          <svg
            width="9"
            height="16"
            viewBox="0 0 9 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8 15L1 8L8 1"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke="#0E73F6"
            />
          </svg>
        </Back>
        <h1>{title}</h1>
      </TitleRow>
      <p>{description}</p>
    </Header>
  );
}

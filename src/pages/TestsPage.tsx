import styled from "@emotion/styled";
import { TestCard } from "../components/TestCard";
import { tests } from "../data/tests";

export function TestsPage() {
  const PageTitle = styled.h1`
    color: #0e73f6;
    font-weight: 700;
    font-size: 36px;
    margin: 0;
  `;
  const Cards = styled.div`
    display: grid;
    gap: 16px;
    grid-template-columns: 1fr;

    @media (min-width: 768px) {
      grid-template-columns: repeat(2, 1fr);
    }
    overflow-x: clip;
  `;

  return (
    <section>
      <PageTitle>Тестирования</PageTitle>
      <Cards>
        {tests.map((t) => (
          <TestCard test={t} key={t.id} />
        ))}
      </Cards>
    </section>
  );
}

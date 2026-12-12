import { useNavigate, useParams } from "react-router";
import type { TestRun } from "../utils/types";
import { TestHeader } from "../components/test/TestHeader";
import { testRuns } from "../data/question";
import { TestForm } from "../components/test/TestForm";

export function TestPage() {
  const params = useParams();
  console.log(params);
  const navigate = useNavigate();
  function handle() {
    navigate("/student/result", { replace: true });
  }
  const test: TestRun | undefined = testRuns.find(
    (t) => t.id === Number(params.testId),
  );
  if (!test) {
    return <h1>Тест не найден</h1>;
  }
  return (
    <section>
      <TestHeader title={test.title} description={test.description} />
      <TestForm questions={test.questions} />
      <button onClick={handle}>Отправить</button>
    </section>
  );
}

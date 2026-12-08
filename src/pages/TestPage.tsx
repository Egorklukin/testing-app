import { Link, useNavigate, useParams } from "react-router";

export function TestPage() {
  const params = useParams();
  console.log(params.testId);
  const navigate = useNavigate();
  function handle() {
    navigate("/student/result", { replace: true });
  }
  return (
    <section>
      <Link to="/student/tests">Назад</Link>
      <h1>Тест №{params.testId}</h1>
      <button onClick={handle}>Отправить</button>
    </section>
  );
}

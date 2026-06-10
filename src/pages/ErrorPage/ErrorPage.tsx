import { isRouteErrorResponse, useNavigate, useRouteError } from "react-router";
import { Container } from "../../components/Container/Container";
import css from "./ErrorPage.module.css";

export const ErrorPage = () => {
  const error = useRouteError();
  const navigate = useNavigate();

  const { title, message } = getErrorContent(error);

  return (
    <Container>
      <div className={css.errorPage}>
        <h1 className={css.title}>{title}</h1>
        <p className={css.message}>{message}</p>
        <button className={css.btn} onClick={() => navigate('/todos')}>
          ← Back to Todos
        </button>
      </div>
    </Container>
  );
};

function getErrorContent(error: unknown): { title: string; message: string } {
  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      return {
        title: "404 - Not Found",
        message: "This todo doesn't exist or has been removed.",
      };
    }
    return {
      title: `${error.status} - Something went wrong`,
      message: error.statusText,
    };
  }

  if (error instanceof Error) {
    if (error.message === "Network Error") {
      return {
        title: "No connection",
        message: "Check your internet connection and try again.",
      };
    }
    return {
      title: "Something went wrong",
      message: error.message,
    };
  }

  return {
    title: "Unknown error",
    message: "Please try again later.",
  };
}
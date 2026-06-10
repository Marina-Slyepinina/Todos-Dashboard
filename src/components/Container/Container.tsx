import css from "./Container.module.css";

interface ContainerProps {
    children?: React.ReactNode;
}

export const Container = ({ children }: ContainerProps) => {
  return <main className={css.container}>{children}</main>;
}
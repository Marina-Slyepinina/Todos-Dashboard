import clsx from "clsx";
import css from "./StatusBadge.module.css";

type StatusBadgeProps = {
    completed: boolean;
};

export const StatusBadge = ({ completed }: StatusBadgeProps) => {
    return (
        <span className={clsx(css.badge, completed ? css.completed : css.active)}>
            {completed ? "Completed" : "Active"}
        </span>
    );
};
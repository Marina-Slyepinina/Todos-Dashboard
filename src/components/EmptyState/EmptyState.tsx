import css from "./EmptyState.module.css";

export const EmptyState = () => {
    return (
        <div className={css.emptyState}>
            <p>No todos found</p>
            <span>Try adjusting your filters</span>
        </div>
    );
};
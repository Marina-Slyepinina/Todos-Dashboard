import { BallTriangle } from "react-loader-spinner";
import css from "./Loader.module.css";

export const Loader = () => {
    return (
        <div className={css.wrapper}>
            <BallTriangle
            height={100}
            width={100}
            radius={5}
            color='#497ebf'
            ariaLabel="ball-triangle-loading"
            wrapperStyle={{}}
            wrapperClass=""
            visible={true}
            />
        </div>
    );
};
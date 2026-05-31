import styles from "./Map.module.css";
import SvgWorldMap from "./SvgWorldMap";

function Map() {
    return (
        <>
        <div className={styles.map}>
            <SvgWorldMap />
        </div>
        </>
    )
}

export default Map;
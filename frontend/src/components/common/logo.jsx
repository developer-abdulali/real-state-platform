import React from "react";
import { logoStyles as styles } from "../../assets/dummyStyles";
import { Link } from "react-router-dom";
import { HiOutlineLibrary } from "react-icons/hi";

const Logo = ({
  fontSize = "1.5rem",
  iconSize = 24,
  showText = true,
  ...props
}) => {
  return (
    <Link
      to="/"
      {...props}
      className={`${styles.link} ${props.className || ""}`}
      style={{ fontSize, ...props.style }}
    >
      <div className={styles.iconWrapper}>
        <HiOutlineLibrary size={iconSize} />
      </div>
      {showText && <span className={styles.text}>RealEstate</span>}
    </Link>
  );
};

export default Logo;

import React from 'react'
import styles from "./navContainer.module.css";
import Nav from "../Upper Nav/Nav";
import NavLower from '../Lower Nav/NavLower';

const NavContainer = () => {
  return (
    <div className={styles.navcontainer}>
       <Nav/>
       <NavLower/>
    </div>
  )
}

export default NavContainer
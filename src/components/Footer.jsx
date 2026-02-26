import classes from './Footer.module.css';
function Footer(){
    const date = new Date();
    const copyrightyear = date.getFullYear();

    return <footer className={classes.footer}> copyright {copyrightyear}</footer>
}
export default Footer;
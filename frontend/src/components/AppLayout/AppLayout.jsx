
import Header from '../Header/Header.jsx';
import Footer from '../Footer/Footer.jsx';

function AppLayout(props) {
    return (
        <>
            <Header />

            {props.children}

            <Footer />
        </>
    );
}

export default AppLayout;

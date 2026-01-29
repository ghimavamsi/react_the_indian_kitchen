import Header from "../components/Header";
import Footer from "../components/Footer";
import { type ReactNode } from "react";



function AppLayout({ children }: { children: ReactNode }) {

    return (
        <>
            <Header />
            {children}
            <Footer />
        </>
    )
}

export default AppLayout
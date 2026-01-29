import Slider from "../components/Slider";
import About_Us from "../components/About_Us";
import Services from "../components/Services";
import Contact_Us from "../components/Contact_Us";
import SubscribeModal from "../components/SubscribeModal";
import AppLayout from "../layouts/AppLayout";

function Home() {
    
    return (
        <>
            <AppLayout>
                <SubscribeModal />
                <Slider />
                <About_Us />
                <Services />
                <Contact_Us />
            </AppLayout>
        </>
    );
}

export default Home;

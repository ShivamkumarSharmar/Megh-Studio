import Header from "@/app/components/Global/Header/header";
import Footer from "@/app/components/Global/Footer/footer";
import Sidebar from "../components/Sidebar/sidebar";

export default function Layout({ children }) {
    return (
        <>
            <Header />
                <div>
                    <div className="grid grid-cols-3 gap-4">
                        <div className="col-span-1">
                            {/* Sidebar or additional content can go here */}   
                            <Sidebar />
                        </div>
                        <div className="col-span-2">
                            {/* Main content area where children will be rendered */}       
                            {children}
                        </div>
                    </div>
                </div>
            <Footer />
        </>
    );
}
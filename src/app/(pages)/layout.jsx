import Header from "@/app/components/Global/Header/header";
import Footer from "@/app/components/Global/Footer/footer";

 export default function Layout({ children }) {
      return (
       <>
        <Header />
        {children}
        <Footer />
       </>
      );
    }
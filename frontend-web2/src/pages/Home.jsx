import Header from "../layouts/header";
import Footer from "../layouts/footer";
import Banner from "../components/Banner";
import ProductSeller from "../components/ProductSeller";
import CategoryBanner from "../components/CategoryBanner";

function Home() {
  return (
    <div className="bg-light d-flex flex-column min-vh-100">
      <Header />

      <main className="flex-grow-1">
        <Banner />
        <section className="my-5 container-fluid">
          <ProductSeller />
        </section>

        <section className="my-5 container">
          <CategoryBanner />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Home;

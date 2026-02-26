import Header from "./components/Header";
import Footer from "./components/Footer";
import CardItem from "./components/Card/Carditem";
function App() {
  return (
    <div>
      <Header />
      <main>
        <CardItem />
        <CardItem />
        <CardItem />
        <CardItem />
      </main>
      <Footer />
    </div>
  );
}
export default App;

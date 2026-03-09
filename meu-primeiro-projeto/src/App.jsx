import Header from "./components/Header";
import Footer from "./components/Footer";
import BotaoContador from "./components/BotaoContador";
import Prato from "./components/Prato";
import Bebida from "./components/Bebida";

function App() {

  return (
    <>
    <Header />
    <div>
      <h2>Olá, Mundo!</h2>
      <p>Editando o App.jsx</p>
    </div>

    <div>
      <h2>Testando novos elementos</h2>
    </div>
    <BotaoContador />
    <Prato />
    <Bebida />
    <Footer />
    </>
  );
}

export default App;
import './App.css'
import { Container, Row, Col } from 'react-bootstrap';

import Header from './components/fixedComponents/Header';
import Navigation  from './components/fixedComponents/Navigation';
import Hero from './components/Hero';
import Footer from './components/fixedComponents/Footer';
import Catalog from './components/Catalog';

function App() {
  return(
    <div >
      <Header></Header>
      <Hero></Hero>
      <Catalog></Catalog>
      <Footer></Footer>
    </div>
  )
}


export default App

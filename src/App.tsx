import React from 'react';
import './App.css';
import Header from "./components/header/header";
import ImageCards from "./components/content/image-cards";
import {CardsInfo} from "./components/content/cards-info";
import {Footer} from "./components/footer/footer";

function App() {
    return (
        <main className="App">
            <Header/>
            <ImageCards/>
            <CardsInfo/>
            <Footer/>
        </main>
    );
}

export default App;

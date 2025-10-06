import languages from './assets/languages'
import { useState } from 'react';
import * as bootstrap from 'bootstrap'
// importati della TabList
/* import TabCard from './components/TabCard';
import TabButton from './components/TabButton'; */
import TabList from './components/TabList';
/*

Esercizio

Oggi proviamo a usare lo stato di React!

Dato un array di oggetti contenente i linguaggi del web e le loro descrizioni:

Crea una lista di bottoni, uno per  linguaggio.
Inserisci sotto una card che mostri il titolo e la descrizione del primo linguaggio nell’array.
Fare in modo che, cliccando uno dei bottoni, la card in basso visualizzi il linguaggio corrispondente e la relativa descrizione

Bonus

Se nessun linguaggio è selezionato, la card del dettaglio mostra “nessun linguaggio selezionato”
Dare un colore diverso al bottone per cui il linguaggio è attualmente selezionato.
Scomporre la card dei dettagli in un componente a parte che mantenga le sue funzionalità
Scomporre i buttons in componenti a parte che mantengono tutte le funzionaliltà

*/



function App() {

  const [currentTab, setCurrentTab] = useState(null)
  const [activeTab, setActiveTab] = useState(null)
  console.log(languages);

  function handleClick(index) {
    console.log('Clicked on button with id:', index);
    // setCurrentTab(index)
    setActiveTab(index)
  }

  return (
    <>

      <div className="container mt-4">

        <TabList list={languages} currentTab={activeTab} handleClick={handleClick} />

      </div>
      {/* <div className="container">
        <div className="tabs">
          {languages.map((lang, index) =>

            <TabButton key={lang.id} title={lang.title} index={index} currentTab={currentTab} onPress={() => handleClick(index)} />

          )}
          {
            currentTab === null ? <p>Click a tab</p> :

              <TabCard title={languages[currentTab].title} description={languages[currentTab].description} />

          }
        </div>
      </div> */}
    </>
  )
}

export default App

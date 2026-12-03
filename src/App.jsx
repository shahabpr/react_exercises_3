import './App.css'
import Header from "./components/Header.jsx";
import CoreConcepts from "./components/CoreConcepts.jsx";
import {CORE_CONCEPTS} from './Data/data.js'

function App() {
    return (
        <div>
            <Header/>
            <main>
                <section id="core-concepts">
                    <h2>Core Concepts</h2>
                    <ul>
                        {CORE_CONCEPTS.map(item =>
                        <CoreConcepts key={item.title}  {...item}  /> // spreading
                        )}
                    </ul>
                </section>
                <section id="examples">
                    <h2>Examples</h2>

                </section>
            </main>
        </div>
    );
}

export default App;
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import Board from './components/Board';
import './index.css';

function App() {
  return (
    <DndProvider backend={HTML5Backend}>
      <div className="app">
        <Board />
      </div>
    </DndProvider>
  );
}

export default App;

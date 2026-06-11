import { useState, useCallback } from 'react';
import { useDrop } from 'react-dnd';
import Card from './Card';
import Toolbar from './Toolbar';
import { Plus, Image, Type, CheckSquare, Trash2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const CARD_TYPES = {
  NOTE: 'note',
  IMAGE: 'image',
  TODO: 'todo',
  TEXT: 'text',
};

function Board() {
  const [cards, setCards] = useState([
    { id: '1', type: CARD_TYPES.NOTE, content: 'Welcome to your board! 🎉', x: 100, y: 100, color: '#FFD93D' },
    { id: '2', type: CARD_TYPES.TODO, content: 'Try dragging this card', x: 350, y: 150, checked: false, color: '#6BCB77' },
    { id: '3', type: CARD_TYPES.TEXT, content: 'Add notes, images, and tasks to organize your ideas', x: 100, y: 300, color: '#FFFFFF' },
  ]);

  const updateCard = useCallback((id, updates) => {
    setCards(prev => prev.map(card => 
      card.id === id ? { ...card, ...updates } : card
    ));
  }, []);

  const deleteCard = useCallback((id) => {
    setCards(prev => prev.filter(card => card.id !== id));
  }, []);

  const addCard = useCallback((type, content = '') => {
    const newCard = {
      id: uuidv4(),
      type,
      content,
      x: 50 + Math.random() * 200,
      y: 50 + Math.random() * 200,
      color: type === CARD_TYPES.NOTE ? '#FFD93D' : 
             type === CARD_TYPES.TODO ? '#6BCB77' : 
             type === CARD_TYPES.IMAGE ? '#4D96FF' : '#FFFFFF',
      ...(type === CARD_TYPES.TODO && { checked: false }),
    };
    setCards(prev => [...prev, newCard]);
  }, []);

  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'CARD',
    drop: (item, monitor) => {
      const delta = monitor.getDifferenceFromInitialOffset();
      if (delta) {
        const newX = Math.round(item.x + delta.x);
        const newY = Math.round(item.y + delta.y);
        updateCard(item.id, { x: newX, y: newY });
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <div className="board-container">
      <Toolbar onAddCard={addCard} />
      
      <div 
        ref={drop}
        className={`board ${isOver ? 'drag-over' : ''}`}
        style={{
          backgroundImage: 'radial-gradient(#e0e0e0 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      >
        {cards.map(card => (
          <Card
            key={card.id}
            card={card}
            onUpdate={updateCard}
            onDelete={deleteCard}
          />
        ))}
      </div>
    </div>
  );
}

export default Board;

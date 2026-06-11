import { Plus, Image, Type, CheckSquare, StickyNote } from 'lucide-react';

function Toolbar({ onAddCard }) {
  const tools = [
    { type: 'note', icon: StickyNote, label: 'Note', color: '#FFD93D' },
    { type: 'todo', icon: CheckSquare, label: 'To-do', color: '#6BCB77' },
    { type: 'image', icon: Image, label: 'Image', color: '#4D96FF' },
    { type: 'text', icon: Type, label: 'Text', color: '#FFFFFF' },
  ];

  return (
    <div className="toolbar">
      <div className="toolbar-logo">
        <StickyNote size={24} />
        <span>Milanote Clone</span>
      </div>
      
      <div className="toolbar-tools">
        {tools.map(tool => (
          <button
            key={tool.type}
            className="toolbar-btn"
            onClick={() => onAddCard(tool.type)}
            style={{ backgroundColor: tool.color }}
            title={`Add ${tool.label}`}
          >
            <tool.icon size={20} />
          </button>
        ))}
      </div>
      
      <div className="toolbar-info">
        <span>Double-click to edit • Drag to move</span>
      </div>
    </div>
  );
}

export default Toolbar;

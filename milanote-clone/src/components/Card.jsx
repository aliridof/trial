import { useDrag } from 'react-dnd';
import { useState, useRef } from 'react';
import { X, Check, Image as ImageIcon } from 'lucide-react';

function Card({ card, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(card.content);
  const textareaRef = useRef(null);

  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'CARD',
    item: { id: card.id, x: card.x, y: card.y },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  const handleSave = () => {
    onUpdate(card.id, { content: editContent });
    setIsEditing(false);
  };

  const handleToggleCheck = () => {
    if (card.type === 'todo') {
      onUpdate(card.id, { checked: !card.checked });
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdate(card.id, { content: reader.result, type: 'image' });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div
      ref={drag}
      className={`card ${card.type} ${isDragging ? 'dragging' : ''}`}
      style={{
        left: card.x,
        top: card.y,
        backgroundColor: card.color,
      }}
    >
      <div className="card-header">
        <span className="card-type">{card.type}</span>
        <button className="delete-btn" onClick={() => onDelete(card.id)}>
          <X size={14} />
        </button>
      </div>

      <div className="card-content">
        {card.type === 'todo' ? (
          <div className="todo-item">
            <button 
              className={`checkbox ${card.checked ? 'checked' : ''}`}
              onClick={handleToggleCheck}
            >
              {card.checked && <Check size={12} />}
            </button>
            {isEditing ? (
              <textarea
                ref={textareaRef}
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                onBlur={handleSave}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSave()}
                autoFocus
              />
            ) : (
              <p 
                className={card.checked ? 'completed' : ''}
                onDoubleClick={() => {
                  setIsEditing(true);
                  setEditContent(card.content);
                }}
              >
                {card.content}
              </p>
            )}
          </div>
        ) : card.type === 'image' ? (
          <div className="image-card">
            {card.content.startsWith('data:image') ? (
              <img src={card.content} alt="Uploaded" />
            ) : (
              <label className="image-upload">
                <ImageIcon size={32} />
                <span>Click to upload image</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  hidden
                />
              </label>
            )}
          </div>
        ) : (
          isEditing ? (
            <textarea
              ref={textareaRef}
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              onBlur={handleSave}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSave()}
              autoFocus
            />
          ) : (
            <p
              onDoubleClick={() => {
                setIsEditing(true);
                setEditContent(card.content);
              }}
            >
              {card.content}
            </p>
          )
        )}
      </div>

      {card.type !== 'image' && !card.content && (
        <label className="image-upload-hint">
          <ImageIcon size={16} />
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            hidden
          />
        </label>
      )}
    </div>
  );
}

export default Card;

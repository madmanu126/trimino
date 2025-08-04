/*Here are some examples and ideas for implementing drag-and-drop functionality using React DnD:

In React DnD, the DndProvider is a context provider that wraps your application to enable drag-and-drop functionality. It provides the necessary context for the drag-and-drop system to work by connecting your components to the React DnD backend.

Here’s a basic example of how to use DndProvider:

Example: Setting Up DndProvider
Copier le code
import React from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import MyDraggableComponent from "./MyDraggableComponent";

function App() {
  return (
    <DndProvider backend={HTML5Backend}>
      <MyDraggableComponent />
    </DndProvider>
  );
}

/*Key Points:

Backend: The backend prop specifies the drag-and-drop backend to use. Commonly used backends include:

HTML5Backend: For modern browsers.
TouchBackend: For touch devices.
TestBackend: For testing purposes.

Wrapping Components: All components that use drag-and-drop functionality must be wrapped within the DndProvider.

Custom Backends: You can also create custom backends if needed for specific use cases.

This setup ensures that React DnD can manage the drag-and-drop interactions seamlessly across your application.


export default App;

1. Basic Drag-and-Drop
Create draggable components that can be moved within a container.
Example: A card that can be dragged and dropped into different sections of a board (like Trello).
Copier le code*/
import { useDrag, useDrop } from 'react-dnd';


export function Simple(props){
    return <div>
          <DraggableItem id="1" text="Hello"/>
          <DraggableItem id="2" text="Bye-bye!"/>
    </div>
}

const DraggableItem = ({ id, text, moveItem }) => {
  const [, dragRef] = useDrag({
    type: 'ITEM',
    item: { id },
  });

  return (
    <div ref={dragRef} style={{ padding: '8px', border: '1px solid black' }}>
      {text}
    </div>
  );
};

export const DropZone = ({ onDrop }) => {
  const [, dropRef] = useDrop({
    accept: 'ITEM',
    drop: (item) => onDrop(item.id),
  });

  return <div ref={dropRef} style={{ height: '100px', border: '1px dashed gray' }}>Drop Here</div>;
};

/*2. Sortable List
Rearrange items in a list by dragging and dropping.
Example: A to-do list where tasks can be reordered.
Copier le code
import { useDrag, useDrop } from 'react-dnd';*/

const SortableItem = ({ id, text, index, moveItem }) => {
  const [, dragRef] = useDrag({
    type: 'ITEM',
    item: { id, index },
  });

  const [, dropRef] = useDrop({
    accept: 'ITEM',
    hover: (draggedItem) => {
      if (draggedItem.index !== index) {
        moveItem(draggedItem.index, index);
        draggedItem.index = index;
      }
    },
  });

  return (
    <div ref={(node) => dragRef(dropRef(node))} style={{ padding: '8px', border: '1px solid black' }}>
      {text}
    </div>
  );
};

/*3. Drag-and-Drop Between Containers
Move items between two or more containers.
Example: A shopping cart where items can be dragged from a product list into the cart.
Copier le code
import { useDrag, useDrop } from 'react-dnd';*/

const Item = ({ id, text }) => {
  const [, dragRef] = useDrag({
    type: 'ITEM',
    item: { id },
  });

  return <div ref={dragRef} style={{ padding: '8px', border: '1px solid black' }}>{text}</div>;
};

const Container = ({ items, onDrop }) => {
  const [, dropRef] = useDrop({
    accept: 'ITEM',
    drop: (item) => onDrop(item.id),
  });

  return (
    <div ref={dropRef} style={{ minHeight: '100px', border: '1px dashed gray' }}>
      {items.map((item) => (
        <Item key={item.id} id={item.id} text={item.text} />
      ))}
    </div>
  );
};


/*These examples demonstrate the flexibility of React DnD for building interactive UIs. You can customize them further to suit your application's needs!*/
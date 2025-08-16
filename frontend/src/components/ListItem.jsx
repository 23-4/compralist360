function ListItem({ list, onEdit, onDelete, isEditing, editingName, setEditingName, onSave }) {
  return (
    <div className="flex items-center justify-between border-b py-2">
      {isEditing ? (
        <>
          <input
            type="text"
            value={editingName}
            onChange={(e) => setEditingName(e.target.value)}
            className="border p-1"
          />
          <button onClick={onSave} className="text-green-600 ml-2">Guardar</button>
        </>
      ) : (
        <>
          <span>{list.name}</span>
          <div>
            <button onClick={() => onEdit(list.id, list.name)} className="text-yellow-500 mr-2">Editar</button>
            <button onClick={() => onDelete(list.id)} className="text-red-500">Eliminar</button>
          </div>
        </>
      )}
    </div>
  );
}

export default ListItem;

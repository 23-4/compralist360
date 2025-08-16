// src/pages/ShoppingLists.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import ListItem from "../components/ListItem";

function ShoppingLists() {
  const [lists, setLists] = useState([]);
  const [newListName, setNewListName] = useState("");
  const [editingListId, setEditingListId] = useState(null);
  const [editingListName, setEditingListName] = useState("");

  const apiUrl = "http://localhost:8080/api/lists";

  useEffect(() => {
    fetchLists();
  }, []);

  const fetchLists = async () => {
    try {
      const response = await axios.get(apiUrl);
      setLists(response.data);
    } catch (error) {
      console.error("Error al cargar las listas:", error);
    }
  };

  const createList = async () => {
    try {
      await axios.post(apiUrl, { name: newListName });
      setNewListName("");
      fetchLists();
    } catch (error) {
      console.error("Error al crear la lista:", error);
    }
  };

  const deleteList = async (id) => {
    try {
      await axios.delete(`${apiUrl}/${id}`);
      fetchLists();
    } catch (error) {
      console.error("Error al eliminar la lista:", error);
    }
  };

  const startEditing = (id, name) => {
    setEditingListId(id);
    setEditingListName(name);
  };

  const updateList = async () => {
    try {
      await axios.put(`${apiUrl}/${editingListId}`, { name: editingListName });
      setEditingListId(null);
      setEditingListName("");
      fetchLists();
    } catch (error) {
      console.error("Error al actualizar la lista:", error);
    }
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Mis Listas de Compras</h1>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Nueva lista"
          className="border p-2 w-full"
          value={newListName}
          onChange={(e) => setNewListName(e.target.value)}
        />
        <button className="bg-blue-500 text-white px-4 py-2" onClick={createList}>
          Crear
        </button>
      </div>

      {lists.map((list) => (
        <ListItem
          key={list.id}
          list={list}
          isEditing={editingListId === list.id}
          editingName={editingListName}
          setEditingName={setEditingListName}
          onEdit={startEditing}
          onDelete={deleteList}
          onSave={updateList}
        />
      ))}
    </div>
  );
}

export default ShoppingLists;

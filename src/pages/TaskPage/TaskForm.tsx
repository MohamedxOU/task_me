import React, { useState, useEffect } from 'react';

interface Task {
    id: number | string;
    taskName: string;
    description: string;
    dueDate: string;
    remuneration: number;
    vehicle: boolean;
    mode: string;
    status: string;
}

interface TaskFormProps {
    onAddTask: (task: { 
        taskName: string; 
        description: string; 
        dueDate: string;
        remuneration: number;
        vehicle: boolean;
        mode: string;
        status: string;
    }) => void;
    editingTask: Task | null;
    setEditingTask: (task: Task | null) => void;
}

export const TaskForm: React.FC<TaskFormProps> = ({ onAddTask, editingTask, setEditingTask }) => {
    const [taskName, setTaskName] = useState("");
    const [description, setDescription] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [remuneration, setRemuneration] = useState<number | "">("");
    const [vehicle, setVehicle] = useState(false);
    const [mode, setMode] = useState("manuel");
    const [taskStatus, setTaskStatus] = useState("ouverte");

    // Mettre à jour les states du formulaire selon editingTask
    useEffect(() => {
        if (editingTask) {
            setTaskName(editingTask.taskName);
            setDescription(editingTask.description);
            setDueDate(editingTask.dueDate);
            setRemuneration(editingTask.remuneration);
            setVehicle(editingTask.vehicle);
            setMode(editingTask.mode);
            setTaskStatus(editingTask.status);
        } else {
            // Réinitialiser le formulaire
            setTaskName("");
            setDescription("");
            setDueDate("");
            setRemuneration("");
            setVehicle(false);
            setMode("manuel");
            setTaskStatus("ouverte");
        }
    }, [editingTask]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!taskName || !description || !dueDate) {
            alert('Veuillez remplir tous les champs obligatoires');
            return;
        }

        onAddTask({
            taskName,
            description,
            dueDate,
            remuneration: remuneration === "" ? 0 : remuneration,
            vehicle,
            mode,
            status: taskStatus
        });

        // Réinitialiser editingTask et le formulaire
        setEditingTask(null);
    };

    return (
        <aside>
            <h2>{editingTask ? "Editer une tâche" : "Créer une tâche"}</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="taskName">Nom :</label>
                <input
                    type="text"
                    id="taskName"
                    name="taskName"
                    value={taskName}
                    onChange={(e) => setTaskName(e.target.value)}
                    placeholder="Nom de la tâche"
                    aria-required="true"
                    required
                /><br />

                <label htmlFor="description">Description :</label>
                <textarea
                    id="description"
                    name="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Détails de la tâche"
                    aria-required="true"
                    required
                ></textarea><br />

                <label htmlFor="dueDate">Date :</label>
                <input
                    type="date"
                    id="dueDate"
                    name="dueDate"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    aria-required="true"
                    required
                /><br />

                <label htmlFor="remuneration">Rémunération :</label>
                <input
                    type="number"
                    id="remuneration"
                    name="remuneration"
                    value={remuneration}
                    onChange={(e) => setRemuneration(e.target.value === "" ? "" : Number(e.target.value))}
                /><br />

                <label htmlFor="vehicle">Besoin en véhicule :</label>
                <input
                    type="checkbox"
                    id="vehicle"
                    name="vehicle"
                    checked={vehicle}
                    onChange={(e) => setVehicle(e.target.checked)}
                /><br />

                <label htmlFor="mode">Mode d'affectation :</label>
                <select
                    id="mode"
                    name="mode"
                    value={mode}
                    onChange={(e) => setMode(e.target.value)}
                >
                    <option value="manuel">Manuel</option>
                    <option value="semi">Semi-automatisé</option>
                    <option value="auto">Automatisé</option>
                </select><br />

                <label htmlFor="taskStatus">Statut :</label>
                <select
                    id="taskStatus"
                    name="taskStatus"
                    value={taskStatus}
                    onChange={(e) => setTaskStatus(e.target.value)}
                >
                    <option value="ouverte">Ouverte</option>
                    <option value="en-cours">En cours</option>
                    <option value="terminée">Terminée</option>
                </select><br />

                <button type="submit">{editingTask ? "Editer la tâche" : "Ajouter la tâche"}</button>
            </form>
        </aside>
    );
};

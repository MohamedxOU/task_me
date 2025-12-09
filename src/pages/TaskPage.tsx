import React, { useState, useEffect } from 'react';
import { TaskForm } from './TaskPage/TaskForm';
import { TaskTable } from './TaskPage/TaskTable';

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

export const TaskPage: React.FC = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [nextId, setNextId] = useState(1);
    const [editingTask, setEditingTask] = useState<Task | null>(null);

    // Fonction asynchrone pour récupérer les tâches depuis l'API
    const getTasks = async () => {
        try {
            const response = await fetch('http://localhost:5000/tasks');
            const data = await response.json();
            // Mapper taskStatus vers status pour correspondre à notre interface
            const mappedTasks = data.map((task: any) => ({
                ...task,
                status: task.taskStatus || task.status
            }));
            setTasks(mappedTasks);
        } catch (error) {
            console.error('Erreur lors de la récupération des tâches:', error);
            alert('Impossible de charger les tâches. Vérifiez que le serveur JSON est démarré.');
        }
    };

    // Appeler getTasks au chargement initial du composant
    useEffect(() => {
        getTasks();
    }, []);

    const handleAddTask = (taskData: { 
        taskName: string; 
        description: string; 
        dueDate: string;
        remuneration: number;
        vehicle: boolean;
        mode: string;
        status: string;
    }) => {
        const newTask: Task = {
            id: nextId,
            ...taskData
        };
        setTasks([...tasks, newTask]);
        setNextId(nextId + 1);
    };

    // Fonction pour supprimer une tâche du state
    const handleDeleteTask = (task: Task) => {
        setTasks(tasks.filter(t => t.id !== task.id));
    };

    // Fonction asynchrone pour supprimer une tâche de l'API et du state
    const deleteTask = async (task: Task) => {
        // Afficher le message de confirmation
        if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
            return;
        }

        try {
            const response = await fetch(`http://localhost:3000/tasks/${task.id}`, {
                method: "DELETE"
            });

            // Si la réponse est OK, mettre à jour le state
            if (response.ok) {
                handleDeleteTask(task);
            } else {
                alert('Erreur lors de la suppression de la tâche');
            }
        } catch (error) {
            console.error('Erreur lors de la suppression:', error);
            alert('Impossible de supprimer la tâche. Vérifiez que le serveur JSON est démarré.');
        }
    };

    // Fonction pour restaurer une tâche pour édition
    const handleEditClick = (task: Task) => {
        setEditingTask(task);
    };

    return (
        <div style={{ display: 'flex', gap: '20px' }}>
            <div style={{ flex: '0 0 33.333%' }}>
                <TaskForm 
                    onAddTask={handleAddTask} 
                    editingTask={editingTask}
                    setEditingTask={setEditingTask}
                />
            </div>
            <div style={{ flex: '1' }}>
                <TaskTable 
                    tasks={tasks} 
                    onDelete={deleteTask}
                    onEdit={handleEditClick}
                />
            </div>
        </div>
    );
}
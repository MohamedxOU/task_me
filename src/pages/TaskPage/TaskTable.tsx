import React from 'react';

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

interface TaskTableProps {
    tasks: Task[];
    onDelete: (task: Task) => void;
    onEdit: (task: Task) => void;
}

export const TaskTable: React.FC<TaskTableProps> = ({ tasks, onDelete, onEdit }) => {
    return (
        <section aria-labelledby="tasks-list">
            <h2 id="tasks-list">Liste des tâches</h2>
            <table>
                <thead>
                    <tr>
                        <th>Nom</th>
                        <th>Description</th>
                        <th>Date</th>
                        <th>Statut</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody id="taskTableBody">
                    {tasks.length === 0 ? (
                        <tr>
                            <td colSpan={5}>Aucune tâche disponible</td>
                        </tr>
                    ) : (
                        tasks.map((task) => (
                            <tr key={task.id}>
                                <td>{task.taskName}</td>
                                <td>{task.description}</td>
                                <td>{task.dueDate}</td>
                                <td>{task.status}</td>
                                <td>
                                    <button className="edit" onClick={() => onEdit(task)}>
                                        Éditer
                                    </button>
                                    <button className="delete" onClick={() => onDelete(task)}>
                                        Supprimer
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </section>
    );
};

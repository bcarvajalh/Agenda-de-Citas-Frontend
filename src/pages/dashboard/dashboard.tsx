import { useState } from 'react';
import Sidebar from '../../components/SIdebar/Sidebar';
import Board from '../../components/Board/Board';
import './Dashboard.css';

export default function Dashboard() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  return (
    <div className="dashboard-layout">
      <Sidebar 
        onSelectProject={setSelectedProjectId} 
        activeId={selectedProjectId} 
      />
      <main className="dashboard-content">
        <Board projectId={selectedProjectId} />
      </main>
    </div>
  );
}
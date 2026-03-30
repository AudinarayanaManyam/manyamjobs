import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Avatar, Alert } from '../../components/ui';
import type { ApplicationStatus } from '../../types';

export function PipelinePage() {
  const { applications, updateApplicationStatus, setPage, setSelectedId, showToast } = useApp();
  const STAGES: { status: ApplicationStatus; label: string; color: string }[] = [
    { status:'applied', label:'Applied', color:'bg-blue-500' },
    { status:'shortlisted', label:'Shortlisted', color:'bg-brand-500' },
    { status:'interview_scheduled', label:'Interview', color:'bg-purple-500' },
    { status:'offer_extended', label:'Offer', color:'bg-amber-500' },
    { status:'selected', label:'Hired', color:'bg-emerald-500' },
    { status:'rejected', label:'Rejected', color:'bg-red-400' },
  ];

  const [dragging, setDragging] = useState<string|null>(null);

  const getAppsForStage = (status: ApplicationStatus) => applications.filter(a => a.status === status);

  return (
    <div className="space-y-5">
      <div className="page-header">
        <div><h1 className="page-title">Hiring Pipeline</h1><p className="page-subtitle">Visual ATS kanban board</p></div>
        <button onClick={() => setPage('recruiter-applications')} className="btn-secondary flex items-center gap-2">⊞ Table View</button>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-4">
        {STAGES.map(stage => {
          const stageApps = getAppsForStage(stage.status);
          return (
            <div key={stage.status} className="pipeline-col flex-shrink-0"
              onDragOver={e => e.preventDefault()}
              onDrop={() => { if(dragging) { updateApplicationStatus(dragging, stage.status); setDragging(null); showToast(`Moved to ${stage.label}`); } }}>
              <div className="flex items-center gap-2 mb-3 px-1">
                <div className={`w-3 h-3 rounded-full ${stage.color}`}/>
                <span className="font-bold text-sm text-gray-800">{stage.label}</span>
                <span className="ml-auto text-xs font-bold bg-gray-100 text-gray-600 w-6 h-6 rounded-full flex items-center justify-center">{stageApps.length}</span>
              </div>

              <div className="space-y-2 min-h-[200px]">
                {stageApps.map(app => (
                  <div key={app.id} draggable onDragStart={() => setDragging(app.id)}
                    className="pipeline-card"
                    onClick={() => { setSelectedId(app.id); setPage('application-detail'); }}>
                    <div className="flex items-start gap-2 mb-2">
                      <Avatar name={app.candidateName} size="xs"/>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-gray-900 truncate">{app.candidateName}</p>
                        <p className="text-xs text-gray-500 truncate">{app.jobTitle}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        <span className="text-xs font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">ATS:{app.atsScore}</span>
                      </div>
                      <span className="text-xs text-gray-400">{new Date(app.appliedAt).toLocaleDateString('en-IN',{day:'2-digit',month:'short'})}</span>
                    </div>
                    {app.noticePeriod && <p className="text-xs text-gray-400 mt-1">⏰ {app.noticePeriod}</p>}
                  </div>
                ))}

                {stageApps.length === 0 && (
                  <div className="border-2 border-dashed border-gray-200 rounded-xl h-24 flex items-center justify-center text-xs text-gray-400">Drop here</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <Alert type="info" title="💡 Tip" message="Drag and drop candidate cards to move them between pipeline stages. Click any card to view full application details."/>
    </div>
  );
}

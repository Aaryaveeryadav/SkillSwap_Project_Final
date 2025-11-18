
import React from 'react';
import { mockVideoProjects } from "../data/mockData";
import VideoProjectCard from '../components/VideoProjectCard';

export default function VideoProjectsPage(){
  return (
    <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
      {mockVideoProjects.map(p=><VideoProjectCard key={p.id} project={p} />)}
    </div>
  );
}

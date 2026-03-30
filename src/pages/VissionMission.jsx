import React from 'react';
import VisionHero from '../component/vissionMission/VisionHero';
import VisionSidebar from '../component/vissionMission/VisionSidebar';
import VisionContent from '../component/vissionMission/VisionContent';



const VissionMission = () => {
 

  return (
    <div className="min-h-screen bg-gray-100 py-20 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto mt-10">
        <VisionHero />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <VisionSidebar />
          <VisionContent />
        </div>
      </div>
    </div>
  );
};

export default VissionMission;
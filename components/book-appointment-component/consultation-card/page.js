import React from 'react';

const consultations = [
    { icon: '../pragnancy.jpg', title: 'Period doubts or Pregnancy', link: '#' },
    { icon: '../skine.avif', title: 'Acne, pimple or skin issues', link: '#' },
    { icon: '../performance-bad.jpeg', title: 'Performance issues in bed', link: '#' },
    { icon: '../fever.webp', title: 'Cold, cough or fever', link: '#' },
    { icon: '../child.jpg', title: 'Child not feeling well', link: '#' },
    { icon: '../depression.webp', title: 'Depression or anxiety', link: '#' },
];

const ConsultationCard = () => {
    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="text-center">
                <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                    Consult top doctors online for any health concern
                </h2>
                <p className="mt-4 text-lg leading-6 text-gray-500">
                    Private online consultations with verified doctors in all specialties
                </p>
            </div>
            <div className="mt-10">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {consultations.map((consultation, index) => (
                        <div key={index} className="pt-6">
                            <div className="flow-root bg-gray-200 rounded-lg px-6 pb-8 shadow-lg">
                                <div className="-mt-6">
                                    <div>
                                        <img src={consultation.icon} alt={consultation.title} className="h-20 w-20 shadow-xl rounded-full" />
                                    </div>
                                    <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight">{consultation.title}</h3>
                                    <div className="mt-5">
                                        <a href={consultation.link} className="text-indigo-600 hover:text-indigo-500">
                                            CONSULT NOW
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-10 text-center">
                    <a href="#" className="text-indigo-600 hover:text-indigo-500">
                        View All Specialties
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ConsultationCard;

import { useState } from 'react';
import { Check, Truck, Settings, Gift, ChevronRight } from 'lucide-react';

function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  
  const steps = [
    {
      number: 1,
      title: "Select The Perfect Home Appliance Service",
      description: "Browse through OCSA's comprehensive portfolio of appliance services tailored to your needs",
      icon: <Check className="w-6 h-6" />,
    },
    {
      number: 2,
      title: "Schedule Free Doorstep Service",
      description: "Book a convenient time and our professional technicians will come to your home at no extra cost",
      icon: <Truck className="w-6 h-6" />,
    },
    {
      number: 3,
      title: "Track Your Service Real-Time",
      description: "Monitor your service progress with live updates through our app or website",
      icon: <Settings className="w-6 h-6" />,
    },
    {
      number: 4,
      title: "Earn While We Service",
      description: "Refer friends and family to earn Rs.750 credits, while they receive Rs.750 off their first service",
      icon: <Gift className="w-6 h-6" />,
    },
  ];

  return (
    <div className="py-20 bg-gradient-to-br from-red-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-red-600 font-semibold uppercase tracking-wider text-sm">Simple Process</span>
          <h2 className="text-4xl font-bold mt-2 text-gray-900">
            How OCSA Works
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Our streamlined process makes getting quality appliance service effortless
          </p>
        </div>

        {/* Step indicators */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center space-x-2">
            {steps.map((step, index) => (
              <div key={`indicator-${index}`} className="flex items-center">
                <button
                  onClick={() => setActiveStep(index)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                    activeStep === index 
                      ? 'bg-red-600 text-white' 
                      : 'bg-white text-red-600 border-2 border-red-200 hover:border-red-400'
                  }`}
                >
                  {step.number}
                </button>
                {index < steps.length - 1 && (
                  <div className="w-12 h-1 bg-red-200 mx-2"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Active step content */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="p-8">
              <div className="flex items-center mb-6">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white bg-red-600`}>
                  {steps[activeStep].icon}
                </div>
                <h3 className="text-2xl font-bold ml-5 text-gray-800">{steps[activeStep].title}</h3>
              </div>
              <p className="text-gray-600 text-lg">{steps[activeStep].description}</p>
              
              <div className="mt-8 flex justify-between">
                <button 
                  onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
                  className={`px-4 py-2 rounded-md text-red-600 font-medium flex items-center ${
                    activeStep === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-red-50'
                  }`}
                  disabled={activeStep === 0}
                >
                  Previous
                </button>
                <button 
                  onClick={() => setActiveStep(prev => Math.min(steps.length - 1, prev + 1))}
                  className={`px-4 py-2 rounded-md text-red-600 font-medium flex items-center ${
                    activeStep === steps.length - 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-red-50'
                  }`}
                  disabled={activeStep === steps.length - 1}
                >
                  Next <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <button className="bg-red-600 hover:bg-red-700 text-white font-bold px-10 py-4 rounded-lg shadow-md transition-all duration-300 text-lg">
            Book Your Service Today
          </button>
          <p className="mt-4 text-gray-600">No upfront fees or hidden charges</p>
        </div>
      </div>
    </div>
  );
}

export default HowItWorks;
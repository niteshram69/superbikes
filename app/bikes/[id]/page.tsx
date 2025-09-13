import { notFound } from 'next/navigation'
import { bikes } from '@/lib/data'
import BikeSpecs from '@/components/BikeSpecs'

export default function BikeDetailPage({ params }: { params: { id: string } }) {
  const bike = bikes.find(b => b.id === params.id)
  
  if (!bike) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/2">
          <img 
            src={bike.image} 
            alt={bike.name} 
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </div>
        
        <div className="md:w-1/2">
          <h1 className="text-3xl font-bold mb-2">{bike.name}</h1>
          <p className="text-gray-600 mb-4">{bike.brand}</p>
          
          <div className="mb-6">
            <span className="text-3xl font-bold text-red-600">${bike.price.toLocaleString()}</span>
            <span className="text-gray-500 ml-2">MSRP</span>
          </div>
          
          <p className="mb-6">{bike.description}</p>
          
          <BikeSpecs specs={bike.specs} />
          
          <div className="mt-8">
            <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300">
              Schedule Test Ride
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
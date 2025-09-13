import BikeCard from '@/components/BikeCard'
import BikeFilters from '@/components/BikeFilters'
import { bikes } from '@/lib/data'
import { Bike } from '@/lib/types'

export default function BikesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Our Superbike Collection</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/4">
          <BikeFilters />
        </div>
        
        <div className="lg:w-3/4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bikes.map((bike) => (
              <BikeCard key={bike.id} bike={bike} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
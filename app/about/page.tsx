export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">About SuperBikes Pro</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold mb-4">Our Story</h2>
          <p className="mb-4">
            Founded in 2010, SuperBikes Pro has become the premier destination for motorcycle enthusiasts seeking 
            the ultimate riding experience. We specialize in high-performance superbikes from the world's most 
            renowned manufacturers.
          </p>
          <p>
            Our team of passionate riders and expert technicians is dedicated to providing exceptional service, 
            from helping you find the perfect bike to maintaining it at peak performance.
          </p>
        </div>
        
        <div>
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="mb-4">
            To deliver the most thrilling and safe riding experience by offering the finest superbikes, 
            expert service, and a community for motorcycle enthusiasts.
          </p>
          <p>
            We believe that riding a superbike is more than just transportation – it's a lifestyle, a passion, 
            and an art form. Our mission is to support riders at every stage of their journey.
          </p>
        </div>
      </div>
      
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-6">Why Choose Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-2">Expert Staff</h3>
            <p>Our team consists of certified technicians and passionate riders with years of experience.</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-2">Premium Selection</h3>
            <p>We offer the latest models from top manufacturers with exclusive customization options.</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-2">Comprehensive Service</h3>
            <p>From financing and insurance to maintenance and performance upgrades, we've got you covered.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
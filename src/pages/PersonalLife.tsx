const PersonalLife = () => {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-3xl font-bold mb-4 text-gray-800">My Hobbies</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <img
              src="https://via.placeholder.com/600x400"
              alt="Table Tennis"
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">Table Tennis</h3>
              <p className="text-gray-600">
                I'm passionate about table tennis and enjoy both casual games
                and competitive matches. It's a great way to stay active and
                improve hand-eye coordination.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <img
              src="https://via.placeholder.com/600x400"
              alt="Traveling"
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">Traveling</h3>
              <p className="text-gray-600">
                I love exploring different countries and experiencing new
                cultures. Each journey brings unique perspectives and
                unforgettable memories. Some of my favorite destinations include
                [Your favorite places].
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold mb-4 text-gray-800">
          Recent Adventures
        </h2>
        <div className="prose max-w-none">
          <p>
            Share your recent travel experiences and adventures here. You can
            add photos and stories from your journeys to different countries.
          </p>
        </div>
      </section>
    </div>
  );
};

export default PersonalLife;

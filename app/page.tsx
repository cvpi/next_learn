 
import sites from "../data/sites.json";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">导航站</h1>
      <div className="grid gap-8">
        {sites.map((section, i) => (
          <div key={i}>
            <h2 className="text-xl font-semibold mb-4">{section.category}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {section.sites.map((site, j) => (
                <a
                  key={j}
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center p-4 bg-white rounded-2xl shadow hover:shadow-lg transition"
                >
                  <img src={site.logo} alt={site.name} className="w-8 h-8 mb-2" style={{ width: '60px', height: '60px' }}/>
                  <span className="text-sm">{site.name}</span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

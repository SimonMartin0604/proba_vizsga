import "./App.css";
import "bootstrap/dist/css/bootstrap.css";
import { useEffect, useState } from "react";

type Course = {
  id: string;
  name: string;
  length: string;
  type: string;
  instructor: string;
};

function App() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [applyStatus, setApplyStatus] = useState<{ [key: string]: { message: string; isError: boolean } }>({});

  useEffect(() => {
    //Oldal címe
    document.title = "Petrik Táncstúdió";
    //Adatok lekérése
    fetch("http://localhost:3000/api/courses")
      .then((res) => res.json())
      .then((data) => setCourses(data))
      .catch(() => setCourses([]));
  }, []);

  //Jelentkezés kezelése
  const handleApply = async (courseId: string) => {
    try {
      const res = await fetch(
        `http://localhost:3000/api/courses/${courseId}/apply`,
        { method: "POST" },
      );
      if (res.ok) {
        setApplyStatus((prev) => ({
          ...prev,
          [courseId]: { message: "Sikeres jelentkezés!", isError: false },
        }));
      } else {
        const err = await res.json();
        setApplyStatus((prev) => ({
          ...prev,
          [courseId]: { message: err.message || "Hiba történt.", isError: true },
        }));
      }
    } catch {
      setApplyStatus((prev) => ({ 
        ...prev, 
        [courseId]: { message: "Hálózati hiba történt.", isError: true } 
      }));
    }
  };

  return (
    <div className="container">
      {/* SZEMANTIKUS FEJLÉC ÉS NAVIGÁCIÓ */}
      <header className="py-4">
        <nav className="d-flex gap-3">
          <a href="#elerhetoseg">Elérhetőség</a>
          <a href="https://petrik.hu/" target="_blank" rel="noreferrer">Petrik honlap</a>
        </nav>
        <h1>Petrik Könyvklub</h1>
      </header>

      {/* SZEMANTIKUS FŐ TARTALOM */}
      <main>
        {/* RESZPONZÍV RÁCS */}
        <div className="row g-4 row-cols-1 row-cols-md-2 row-cols-lg-3">
          {courses.map((course) => (
            <div className="col" key={course.id}>
              {/* ARTICLE TAG A KÁRTYÁKNAK */}
              <article className="card h-100 p-3 shadow-sm">
                {/* HTML címsor */}
                <h2 className="h4">{course.name}</h2>
                

                {/* Tánckör információk */}
                <div className="card-body p-0">
                  <p><strong>Egy alkalom hossza:</strong> {course.length} perc</p>
                  <p><strong>Tánctanár:</strong> {course.instructor}</p>
                </div>

                {/* Kép */}
                <img
                  src={`./src/assets/${course.type}.svg`}
                  className="card-img-top my-3"
                  style={{ height: "150px", objectFit: "contain" }}
                />
                
              {/* Jelentkezés gomb */}
                <div className="mt-auto">
                  <button 
                    className="btn btn-primary w-100" 
                    onClick={() => handleApply(course.id)}
                  >
                    Jelentkezés
                  </button>

                  {/* HIBAÜZENETEK ELKÜLÖNÍTÉSE */}
                  {applyStatus[course.id] && (
                    <div className={`mt-2 p-2 rounded ${applyStatus[course.id].isError ? 'bg-danger text-white' : 'bg-success text-white'}`}>
                      {applyStatus[course.id].message}
                    </div>
                  )}
                </div>
              </article>
            </div>
          ))}
        </div>
      </main>

      {/* SZEMANTIKUS LÁBLÉC */}
      <footer id="elerhetoseg" className="mt-5 py-4 border-top">
        <p>Cím: 1440 Budapest, Ady Endre utca 2-4.</p>
        <p>Telefon: +36 40 123 4567</p>
        <p><strong>Készítette: Simon Martin</strong></p>
      </footer>
    </div>
  );
}

export default App;
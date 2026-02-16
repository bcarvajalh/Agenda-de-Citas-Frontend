const Navbar = () => {
  const role = localStorage.getItem('userRole');

  return (
    <nav className="flex justify-between p-4 bg-blue-600 text-white">
      <h1>Sistema Médico</h1>
      <div>
        <button className="logout-btn" onClick={() => { localStorage.clear(); window.location.href = '/login'; }}>
        Cerrar sesión
      </button>
      </div>
    </nav>
  );
};

export default Navbar;
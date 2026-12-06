export const DashBoard = ({ title, tagline }: { title: string; tagline: string }) => {
  return (
    <>
    <header className="header">
      <h1>{title}</h1>
      <p>{tagline}</p>
      <nav className="nav">
        <a href="#Home">Home</a>
        <a href="#Academics">Academics</a>
        <a href="#Course&Results">Courses & Results</a>
        <a href="#About">About</a>
      </nav>
    </header>
    </>
  )
}

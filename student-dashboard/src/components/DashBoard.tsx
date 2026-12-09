export const DashBoard = ({ title, tagline, favoriteCount }: { title: string; tagline: string; favoriteCount: number }) => {
  return (
    <>
    <header className="header">
      <h1>{title}</h1>
      <p>{tagline}</p>
      <p className="favorite_count">Favorites: {favoriteCount}</p>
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

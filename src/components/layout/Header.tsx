
interface HeaderProps {
  onMenuClick: () => void;
}

const Header = ({ onMenuClick }: HeaderProps)=> {
  return (   
        <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow"
        onClick={onMenuClick}
      >
        ☰
      </button>
  )
}

Header.propTypes = {}

export default Header
const Card = ({ children, className = '', onClick }) => {
  return (
    <div
      className={`
        bg-white rounded-xl shadow-sm border border-gray-100 p-4
        transition-all duration-300 hover:shadow-md
        ${onClick 
          ? 'cursor-pointer active:scale-[0.98] hover:scale-[1.02] touch-manipulation' 
          : ''
        }
        ${className}
      `}
      onClick={onClick}
      style={{
        animation: 'fadeInUp 0.4s ease-out',
      }}
    >
      {children}
    </div>
  )
}

export default Card


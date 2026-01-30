import { X } from 'lucide-react'

const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  if (!isOpen) return null

  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  }

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-[60] flex items-end justify-center p-4 pb-24 safe-area-bottom"
      onClick={onClose}
      style={{
        animation: 'fadeIn 0.2s ease-out',
      }}
    >
      <div
        className={`bg-white rounded-t-2xl ${sizes[size]} w-full max-h-[85vh] overflow-y-auto shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
        style={{
          animation: 'slideUpModal 0.3s ease-out',
        }}
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between z-10 rounded-t-2xl">
          <h2 className="text-lg font-bold text-gray-900">{title}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full touch-manipulation active:scale-95 transition-transform"
          >
            <X size={20} className="text-gray-600" />
          </button>
        </div>
        <div className="p-4 pb-6">{children}</div>
      </div>
    </div>
  )
}

export default Modal


import { useState } from "react"
import { BarChart3, ShoppingCart, Smartphone, Tag, Users, Menu, X } from "lucide-react"
import "./Sidebar.css"

function Sidebar({ currentPage, setCurrentPage }) {
  const [isOpen, setIsOpen] = useState(true)

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "add-sales", label: "Add Sales", icon: ShoppingCart },
    { id: "add-mobile", label: "Add Mobile", icon: Smartphone },
    { id: "add-brand", label: "Add Brand", icon: Tag },
    { id: "add-investors", label: "Add Investors", icon: Users },
  ]

  const handleMenuClick = (pageId) => {
    setCurrentPage(pageId)
  }

  return (
    <>
      {/* Mobile Toggle Button */}
      <button className="sidebar-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle sidebar">
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? "open" : "closed"}`}>
        <div className="sidebar-header">
          <h1 className="sidebar-title">Mobile Sales</h1>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                className={`sidebar-item ${currentPage === item.id ? "active" : ""}`}
                onClick={() => {
                  handleMenuClick(item.id)
                  setIsOpen(false)
                }}
                aria-current={currentPage === item.id ? "page" : undefined}
              >
                <Icon size={20} className="sidebar-icon" />
                <span className="sidebar-label">{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="sidebar-footer">
          <p className="sidebar-version">Dragon</p>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)} />}
    </>
  )
}

export default Sidebar
import React from 'react'

function PageLayout({header,footer,sidebar,children}) {
  return (
    <div>
        <header> {header} </header>
        <div className="d-flex my-5 w-100">
            <aside>
                {sidebar}
            </aside>
            <main className='ms-5'>
                {children}
            </main>
        </div>
        <footer> {footer} </footer>
    </div>
  )
}

export default PageLayout
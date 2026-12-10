function Modal({ children, title }) {
    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="modal-header">
                    <h2>{title}</h2>
                </div>

                <div className="modal-content">
                    {children}
                </div>
            </div>
        </div>
    )
}

export default Modal
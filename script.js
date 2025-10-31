document.addEventListener('DOMContentLoaded', () => {

    // --- Third Party Authentication Logic ---
    const verifyBtn = document.getElementById('verify-btn');
    if (verifyBtn) {
        verifyBtn.addEventListener('click', () => {
            const certId = document.getElementById('cert-id-input').value.trim();
            const resultDiv = document.getElementById('verify-result');
            
            if (!certId) {
                resultDiv.innerHTML = `<p class="invalid">Please enter a Certificate ID.</p>`;
                return;
            }
            const ledger = JSON.parse(localStorage.getItem('certiWipeLedger')) || [];
            const record = ledger.find(item => item.id === certId);

            if (record) {
                resultDiv.innerHTML = `<p class="valid">✓ Certificate Valid</p>
                                        <div class="record-details">
                                            <strong>Device:</strong> ${record.drive}<br>
                                            <strong>Wiped On:</strong> ${record.timestamp}
                                        </div>`;
            } else {
                resultDiv.innerHTML = `<p class="invalid">✗ Certificate Invalid or Not Found.</p>`;
            }
        });
    }

    // --- Modal Logic ---
    const modalButtons = document.querySelectorAll('[data-modal-target]');
    const closeButtons = document.querySelectorAll('[data-close-button]');
    const overlay = document.getElementById('overlay');

    modalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = document.querySelector(button.dataset.modalTarget);
            openModal(modal);
        });
    });

    if (overlay) {
        overlay.addEventListener('click', () => {
            const modals = document.querySelectorAll('.modal.active');
            modals.forEach(modal => {
                closeModal(modal);
            });
        });
    }

    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal');
            closeModal(modal);
        });
    });

    function openModal(modal) {
        if (modal == null) return;
        modal.classList.add('active');
        overlay.classList.add('active');
    }

    function closeModal(modal) {
        if (modal == null) return;
        modal.classList.remove('active');
        overlay.classList.remove('active');
    }

    // --- NEW: Enterprise Form Submission Logic ---
    const enterpriseForm = document.getElementById('enterprise-form');
    if(enterpriseForm) {
        enterpriseForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent actual form submission
            const successMessage = document.getElementById('enterprise-success-message');
            
            // Hide the form and show the success message
            enterpriseForm.style.display = 'none';
            successMessage.style.display = 'block';
        });
    }
});
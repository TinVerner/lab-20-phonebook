(function () {
  const nameInput = document.getElementById('name');
  const phoneInput = document.getElementById('phone');
  const deleteBtn = document.getElementById('delete-btn');

  if (!nameInput || !phoneInput || !deleteBtn) {
    return;
  }

  const originalName = nameInput.dataset.original || '';
  const originalPhone = phoneInput.dataset.original || '';

  function syncDeleteButton() {
    const changed =
      nameInput.value !== originalName || phoneInput.value !== originalPhone;
    deleteBtn.disabled = changed;
  }

  nameInput.addEventListener('input', syncDeleteButton);
  phoneInput.addEventListener('input', syncDeleteButton);
  syncDeleteButton();
})();

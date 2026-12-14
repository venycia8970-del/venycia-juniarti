
const darkMode = document.getElementById("darkMode");

darkMode.addEventListener("change", function() {
    document.body.classList.toggle(
        "light",
        !this.checked
    );
});

function saveSettings() {
    alert("Pengaturan berhasil disimpan!");
}

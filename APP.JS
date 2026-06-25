function generateTryOn() {

    const userFile = document.getElementById("userImage").files[0];
    const clothImage = document.getElementById("clothImage").value;

    if (!userFile || !clothImage) {
        alert("Please upload both image and cloth link");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {

        document.getElementById("result").innerHTML = `
            <h3>Demo Try-On Result</h3>
            <img src="${e.target.result}" width="200" style="border-radius:10px;">
            <p>Cloth URL: ${clothImage}</p>
            <p style="color:lightgreen;">AI Step Next (backend add hoga)</p>
        `;
    };

    reader.readAsDataURL(userFile);
}

function viewFile(projectNumber) {
    const fileInput = document.getElementById(`fileInput${projectNumber}`);
    const downloadLink = document.getElementById(`downloadLink${projectNumber}`);

    if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        const fileURL = URL.createObjectURL(file);
        window.open(fileURL);

        // Update the download link
        downloadLink.href = fileURL;
        downloadLink.download = file.name;
    } else {
        alert('No file selected.');
    }
}

function submitComment(projectNumber) {
    const comment = document.getElementById(`comment${projectNumber}`).value;
    if (comment) {
        alert(`Comment for Project ${projectNumber}: ${comment}`);
    } else {
        alert('Please enter a comment.');
    }
}

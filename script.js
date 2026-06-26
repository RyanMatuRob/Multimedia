document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("wildlifePlayer");
    const videoWrapper = document.querySelector(".video-wrapper");
    const actionButton = document.getElementById("videoActionButton");

    // Initialize button state based on standard baseline assumptions
    actionButton.textContent = "Hide & Pause Video";

    actionButton.addEventListener("click", () => {
        // If the video container is currently visible, hide it and pause the stream
        if (!videoWrapper.classList.contains("hidden")) {
            video.pause();
            videoWrapper.classList.add("hidden");
            actionButton.textContent = "Show & Play Video";
        } 
        // If it's already hidden, reveal it and initiate playback immediately
        else {
            videoWrapper.classList.remove("hidden");
            video.play().catch(error => {
                console.log("Autoplay context blocked or stream uninitialized: ", error);
            });
            actionButton.textContent = "Hide & Pause Video";
        }
    });
});
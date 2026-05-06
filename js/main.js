window.onload = () => {
    console.log("Initializing flrTaiko Engine...");
    
    // Attach GameController to the window object so classes and HTML onclicks can access it
    window.gc = new GameController();
};
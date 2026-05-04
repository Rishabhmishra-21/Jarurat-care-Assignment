document.getElementById('healthForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const role = document.getElementById('role').value;
    const message = document.getElementById('message').value;

    // Automation Logic: Simulating an AI Response
    const responseBox = document.getElementById('aiResponse');
    const summaryText = document.getElementById('summaryText');

    let aiLogic = `Hello ${name}, thank you for applying as a ${role}. `;
    
    if(message.toLowerCase().includes("help") || message.toLowerCase().includes("elderly")) {
        aiLogic += "Our AI has prioritized your profile for 'Community Outreach' based on your interest in helping others.";
    } else {
        aiLogic += "Your application has been logged into our healthcare database for review.";
    }

    summaryText.innerText = aiLogic;
    responseBox.classList.remove('hidden');
    
    console.log("Form Submitted Successfully!");
});
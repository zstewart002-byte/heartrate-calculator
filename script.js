function calculateMHR() {
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const isFit = document.querySelector('input[name="fitness"]:checked').value === 'fit';
    
    if (!age || age <= 0) {
        alert("Please enter a valid age.");
        return;
    }

    let mhr = 0;
    let formulaUsed = "";

    // LOGIC TREE BASED ON PROVIDED FORMULAS
    if (isFit) {
        // HUNT Formula for active people
        mhr = 211 - (0.64 * age);
        formulaUsed = "HUNT Formula (Active Individuals)";
    } else if (gender === "woman" && age < 40) {
        // Gulati Formula for women
        mhr = 206 - (0.88 * age);
        formulaUsed = "Gulati Formula (Women)";
    } else if (age >= 40) {
        // Tanaka Formula for over 40
        mhr = 208 - (0.7 * age);
        formulaUsed = "Tanaka Formula (Aged 40+)";
    } else {
        // Standard Fox Formula
        mhr = 220 - age;
        formulaUsed = "Fox Formula (Standard)";
    }

    // Secondary Check: Athletic vs Non-Athletic specific logic
    if (gender === "man" && isFit) {
        mhr = 205 - (age / 2);
        formulaUsed = "Male Athletic Formula";
    } else if (gender === "woman" && isFit) {
        mhr = 211 - (age / 2);
        formulaUsed = "Female Athletic Formula";
    }

    // Display Results
    document.getElementById('result-container').classList.remove('hidden');
    document.getElementById('mhr-display').innerText = Math.round(mhr);
    document.getElementById('formula-name').innerText = "Based on: " + formulaUsed;
    
    // Adjust heartbeat speed based on intensity (visual only)
    const heart = document.getElementById('heart');
    heart.style.animationDuration = (60 / (mhr * 0.4)) + "s"; 
}
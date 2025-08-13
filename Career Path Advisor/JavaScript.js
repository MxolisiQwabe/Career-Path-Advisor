function getCareerAdvice(){
    const first_Subject = document.getElementById("firstSubject").value;
    const second_Subject = document.getElementById("secondSubject").value;
    const third_Subject = document.getElementById("thirdSubject").value;

    const selectedSubjects = [first_Subject, second_Subject, third_Subject];

    const adviceResults = document.getElementById("results");
    adviceResults.style.display = "block";
    
    let suggestions = [];

    // Validations
    if (!first_Subject ){
        alert("Please select the first subject!");
        return;
    }

    if (!second_Subject){
        alert("Please select the second subject!");
        return;
    }

    if (!third_Subject){
        alert("Please select the third subject!");
        return;
    }

    // Check combinations
    if (first_Subject === "math"  && second_Subject === "science" && third_Subject === "english"){
        suggestions.push(
            "Engineering (various specialties)",
            "Data Scientist/Analyst",
            "Architect",
            "Physicist",
            "Actuary",
            "Financial Analyst",
            "Teaching",
            "Surveyor"
        );
    }

    if (first_Subject === "math"  && second_Subject === "english" && third_Subject === "science"){
        suggestions.push(
            "Engineering (various specialties)",
            "Data Scientist/Analyst",
            "Architect",
            "Physicist",
            "Actuary",
            "Financial Analyst",
            "Teaching",
            "Surveyor"
        );
    }

    if (first_Subject === "science"  && second_Subject === "english" && third_Subject === "math"){
        suggestions.push(
            "Engineering (various specialties)",
            "Data Scientist/Analyst",
            "Architect",
            "Physicist",
            "Actuary",
            "Financial Analyst",
            "Teaching",
            "Surveyor"
        );
    }

    if (first_Subject === "math" && second_Subject === "science" && third_Subject === "technology"){
        suggestions.push(
            "Engineering (various specialties)",
            "Data Scientist/Analyst",
            "Software Developer",
            "Cybersecurity Specialist",
            "Artificial Intelligence",
            "Game Developer",
            "Physicist",
            "Financial Analyst"
        );
    }

    if (first_Subject === "math" && second_Subject === "science" && third_Subject === "history"){
        suggestions.push(
            "Engineering (various specialties)",
            "Data Scientist/Analyst",
            "Architect",
            "Physicist",
            "Actuary",
            "Museum Curator",
            "Political Scientist",
            "Archaeologist"
        );
    }

    if (first_Subject === "geography" && second_Subject === "business" && third_Subject === "accounting"){
        suggestions.push(
            "Landscape Architect",
            "Accountant",
            "Business Analyst",
            "Cartographer",
            "Bookkeeper",
            "Human resources",
            "Entrepreneur",
            "Chief financial officer"
        );
    }

    if (first_Subject === "math" && second_Subject === "science" && third_Subject === "biology"){
        suggestions.push(
            "Engineering (various specialties)",
            "ChemistData Analysis/Science",
            "Doctor",
            "Pharmacist",
            "Medicine",
            "Statistician",
            "Nurse",
            "Economist"
        );
    }

    if (first_Subject === "agriculture" && second_Subject === "arts" && third_Subject === "history"){
        suggestions.push(
            "Political Scientist",
            "Archaeologist",
            "Museum Curator",
            "Art Director",
            "Photographer",
            "Food Scientist",
            "Farming",
            "Agricultural Scientist/Researcher"
        );
    }

    
    // Add individual subject suggestions
        selectedSubjects.forEach(subject => {
            if (subject === "math") {
                suggestions.push("Data Scientist", "Actuary", "Engineering (various specialties)");
            } else if (subject === "science") {
                suggestions.push("Engineering (various specialties)", "Chemist Data Analysis/Science", "Medicine");
            } else if (subject === "english") {
                suggestions.push("Editor", "Copywriter", "Librarian", "Translator");
            } else if (subject === "history") {
                suggestions.push("Archaeologist", "Museum Curator", "Political Scientist");
            } else if (subject === "arts") {
                suggestions.push("Illustrator", "Art Director", "Photographer");
            } else if (subject === "geography") {
                suggestions.push("Cartographer", "Urban Planner", "Landscape Architect");
            } else if (subject === "technology") {
                suggestions.push("IT Specialist", "Web Developer", "Systems Analyst");
            } else if(subject === "accounting"){
                suggestions.push("Accountant", "Chief financial officer", "Bookkeeper")
            } else if(subject === "business"){
                suggestions.push("Human resources", "Business Analyst", "Entrepreneur")
            } else if(subject === "agriculture"){
                suggestions.push("Agricultural Scientist/Researcher", "Farming", "Food Scientist")
            } else if(subject === "biology"){
                suggestions.push("Doctor", "Pharmacist", "Nurse")
            }
        });
    

    // Remove duplicates
    suggestions = [...new Set(suggestions)];

     if (suggestions.length === 0) {
                adviceResults.innerHTML = '<p>Based on your selected subjects, consider exploring a wide range of careers. Your diverse skills can be valuable in many fields!</p>';
            } else {
                adviceResults.innerHTML = `
                    <p>Based on your strengths in ${selectedSubjects.map(s => capitalizeFirstLetter(s.replace('-', '/'))).join(' and ')}, consider these career paths:</p>
                    <ul>
                        ${suggestions.map(s => `<li>${s}</li>`).join('')}
                    </ul>
                    <p>Remember that these are just suggestions. There are many careers not mentioned here that you can choose from, so don't limit yourself!</p>
                `;
            }
}

function capitalizeFirstLetter(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
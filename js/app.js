document
.getElementById("candidateForm")
.addEventListener("submit", function(event){

    event.preventDefault();

    const candidate = {

        candidateName:
        document.getElementById("candidateName").value,

        candidateId:
        document.getElementById("candidateId").value,

        email:
        document.getElementById("email").value,

        role:
        document.getElementById("role").value,

        experience:
        document.getElementById("experience").value,

        skills:
        document.getElementById("skills").value
    };

    console.log(candidate);

    alert("Candidate Registered Successfully!");

    document.getElementById("candidateForm").reset();

});

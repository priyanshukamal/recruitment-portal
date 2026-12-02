let candidates =
JSON.parse(localStorage.getItem("candidates")) || [];

function generateReferenceId() {
    return "APP-" + Date.now();
}

document.getElementById("candidateForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const candidateId =
    document.getElementById("candidateId").value;

    const exists = candidates.find(
        candidate => candidate.candidateId === candidateId
    );

    if(exists){
        alert("Candidate ID already exists!");
        return;
    }

    const candidate = {

        applicationId: generateReferenceId(),

        candidateName:
        document.getElementById("candidateName").value,

        candidateId:
        candidateId,

        email:
        document.getElementById("email").value,

        role:
        document.getElementById("role").value,

        experience:
        document.getElementById("experience").value,

        skills:
        document.getElementById("skills").value,

        status: "Applied"
    };

    candidates.push(candidate);

    localStorage.setItem(
        "candidates",
        JSON.stringify(candidates)
    );

    renderCandidates();

    document.getElementById("candidateForm").reset();

});

function renderCandidates(){
tableBody.innerHTML += `
<tr>
    <td>${candidate.applicationId}</td>
    <td>${candidate.candidateName}</td>
    <td>${candidate.role}</td>

    <td>${candidate.status}</td>

    <td>

        <select
        onchange="updateStatus('${candidate.applicationId}', this.value)"
        >

            <option value="Applied"
            ${candidate.status==="Applied" ? "selected":""}>
            Applied
            </option>

            <option value="Screening"
            ${candidate.status==="Screening" ? "selected":""}>
            Screening
            </option>

            <option value="Interview Scheduled"
            ${candidate.status==="Interview Scheduled" ? "selected":""}>
            Interview Scheduled
            </option>

            <option value="Selected"
            ${candidate.status==="Selected" ? "selected":""}>
            Selected
            </option>

            <option value="Rejected"
            ${candidate.status==="Rejected" ? "selected":""}>
            Rejected
            </option>

        </select>

    </td>

</tr>
`;
    const tableBody =
    document.getElementById("candidateTableBody");

    tableBody.innerHTML = "";

    candidates.forEach(candidate => {

        tableBody.innerHTML += `
        <tr>
            <td>${candidate.applicationId}</td>
            <td>${candidate.candidateName}</td>
            <td>${candidate.role}</td>
            <td>${candidate.status}</td>
        </tr>
        `;
    });

    document.getElementById("appliedCount").innerText =
    candidates.filter(c=>c.status==="Applied").length;
}

renderCandidates();document
.getElementById("candidateForm")
.addEventListener("submit", function(event){

    event.preventDefault();

    const candidate = {

        candidateName:
        document.getElementById("candidateName").value,

        candidateId:
document.getElementById("appliedCount").innerText =
candidates.filter(c=>c.status==="Applied").length;

document.getElementById("screeningCount").innerText =
candidates.filter(c=>c.status==="Screening").length;

document.getElementById("interviewCount").innerText =
candidates.filter(c=>c.status==="Interview Scheduled").length;

document.getElementById("selectedCount").innerText =
candidates.filter(c=>c.status==="Selected").length;

document.getElementById("rejectedCount").innerText =
candidates.filter(c=>c.status==="Rejected").length;        document.getElementById("candidateId").value,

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
function updateStatus(applicationId, newStatus){

    candidates = candidates.map(candidate => {

        if(candidate.applicationId === applicationId){

            candidate.status = newStatus;

        }

        return candidate;

    });

    localStorage.setItem(
        "candidates",
        JSON.stringify(candidates)
    );

    renderCandidates();

}

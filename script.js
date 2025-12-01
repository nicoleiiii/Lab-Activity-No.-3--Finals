$(document).ready(function () {

    // Function to update numbering after deletion
    function updateNumbers() {
        $("#taskTableBody tr").each(function (index) {
            $(this).find("td:first").text(index + 1);
        });
    }

    // Add Task Button
    $("#addTaskBtn").click(function () {
        let name = $("#taskName").val().trim();
        let desc = $("#taskDescription").val().trim();

        // Validation
        if (name === "" || desc === "") {
            alert("Please fill out both Task Name and Task Description.");
            return;
        }

        // Create table row
        let row = `
            <tr>
                <td></td>
                <td>${name}</td>
                <td>${desc}</td>
                <td><button class="delete-btn">Delete</button></td>
            </tr>
        `;

        $("#taskTableBody").append(row);

        // Reset fields
        $("#taskName").val("");
        $("#taskDescription").val("");

        updateNumbers();
    });

    // Delete Button (using event delegation)
    $("#taskTableBody").on("click", ".delete-btn", function () {
        $(this).closest("tr").remove();
        updateNumbers();
    });

});

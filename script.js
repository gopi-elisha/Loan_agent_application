

$("#login").click(() => {
    login();

});

$("#logout").click(() => {
    logout();
});



$("#emi_page").click(() => {
    $(".EMI").show();
    $(".Application").hide();
    $(".Dashboard").hide();
});

$("#db").click(() => {
    $(".Dashboard").show();
    $(".Application").hide();
    $(".EMI").hide();
    update_dashboard();
});

$("#app").click(() => {
    $(".Application").show();
    $(".Dashboard").hide();
    $(".EMI").hide();
});

$("#calculate").click(() => {
    emi_calc();
});
$("#submit").click(() => {
    submit_app();
});

let loans = [];

function login() {
    user = $("#user").val();
    pass = $("#pass").val();
    if (user === "admin" && pass === "admin") {
        $(".login_page").hide();
        $(".container").show();
        $(".nav").show();
    } else {
        alert("Invalid credentials");
    }
}

function logout() {
    $(".login_page").show();
    $(".container").hide();
    $(".nav").hide();
    $("#user").val("");
    $("#pass").val("");
    $(".Dashboard").hide();
    $(".EMI").hide();
}

function emi_calc() {
    let amt = $("#emi_amount").val();
    let rate = $("#emi_rate").val();
    let time = $("#emi_tenure").val();

    if (amt && rate && time) {
        let r = rate / (12 * 100);
        let n = time;
        let emi = (amt * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

        let totalPayment = emi * n;
        let totalInterest = totalPayment - amt;

        $("#emi_result").text("Monthly EMI: " + emi.toFixed(2));
        $("#totalPayment").text("Total Payment: " + totalPayment.toFixed(2));
        $("#totalInterest").text("Total Interest: " + totalInterest.toFixed(2));

        $(".result").show();
    } else {
        alert("Please fill all fields for EMI calculation");
    }
}

function submit_app() {
    let name = $("#name").val();
    let email = $("#email").val();
    let phone = $("#phone").val();
    let amount = $("#amount").val();
    let tenure = $("#tenure").val();
    let income = $("#income").val();
    let address = $("#address").val();

    if (validate_form(name, email, phone, amount, tenure, income, address)) {
        let data = {
            name: name,
            email: email,
            phone: phone,
            amount: amount,
            tenure: tenure,
            income: income,
            address: address
        };

        loans.push(data);
        console.log(loans);
        update_dashboard();
        alert("Application submitted successfully");
        clear_application_form();

    }
}

function validate_form(name, email, phone, amount, tenure, income, address) {
    let isValid = true;
    $(".error-message").hide();
    $(".input").removeClass("invalid");

    // Name validation
    if (!name || !/^[a-zA-Z\s]+$/.test(name)) {
        $("#name-error").show();
        $("#name").addClass("invalid");
        isValid = false;
    }

    // Email validation
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        $("#email-error").show();
        $("#email").addClass("invalid");
        isValid = false;
    }

    // Phone validation (10 digits)
    if (!phone || !/^\d{10}$/.test(phone)) {
        $("#phone-error").show();
        $("#phone").addClass("invalid");
        isValid = false;
    }

    // Amount validation
    if (!amount || amount <= 0) {
        $("#amount-error").show();
        $("#amount").addClass("invalid");
        isValid = false;
    }

    // Tenure validation
    if (!tenure || tenure <= 0) {
        $("#tenure-error").show();
        $("#tenure").addClass("invalid");
        isValid = false;
    }

    // Income validation
    if (!income || income <= 0) {
        $("#income-error").show();
        $("#income").addClass("invalid");
        isValid = false;
    }

    // Address validation
    if (!address) {
        $("#address-error").show();
        $("#address").addClass("invalid");
        isValid = false;
    }

    if (!isValid) {
        alert("Please correct the invalid data in the form.");
    }

    return isValid;
}

function update_dashboard() {
    let tableBody = $("#loan-table-body");
    tableBody.empty();

    loans.forEach(loan => {
        let row = `<tr>
            <td>${loan.name}</td>
            <td>${loan.email}</td>
            <td>${loan.phone}</td>
            <td>${loan.amount}</td>
            <td>${loan.tenure}</td>
            <td>${loan.income}</td>
            <td>${loan.address}</td>
            <td>Pending</td>
        </tr>`;
        tableBody.append(row);
    });
}

function clear_application_form() {
    $(".Application .input").val("");
}


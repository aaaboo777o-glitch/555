window.addEventListener("DOMContentLoaded", function() {
    const fromCurrency = document.getElementById("fromCurrency");
    const toCurrency = document.getElementById("toCurrency");
    const amountInput = document.getElementById("amount");
    const result = document.getElementById("result");
    const convertBtn = document.getElementById("convertBtn");

    const currencies = ["USD", "SAR", "EUR", "EGP", "GBP", "JPY", "AED"];
    const rates = { "USD":1, "SAR":3.75, "EUR":0.92, "EGP":30.90, "GBP":0.81, "JPY":140.50, "AED":3.67 };

    // ملء القوائم
    currencies.forEach(cur => {
        const optionFrom = document.createElement("option");
        const optionTo = document.createElement("option");
        optionFrom.value = optionTo.value = cur;
        optionFrom.text = optionTo.text = cur;
        fromCurrency.add(optionFrom);
        toCurrency.add(optionTo);
    });

    fromCurrency.value = "USD";
    toCurrency.value = "SAR";

    // حدث الزر
    convertBtn.addEventListener("click", () => {
        const amount = parseFloat(amountInput.value);
        if(!amount) {
            alert("من فضلك أدخل المبلغ.");
            return;
        }
        const fromRate = rates[fromCurrency.value];
        const toRate = rates[toCurrency.value];
        const converted = ((amount / fromRate) * toRate).toFixed(2);
        result.textContent = ${amount} ${fromCurrency.value} = ${converted} ${toCurrency.value};
    });
});
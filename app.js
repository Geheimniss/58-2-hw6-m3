const birthInput = document.getElementById("birthDate");
const calcBtn = document.getElementById("calcBtn");
const result = document.getElementById("result");

calcBtn.onclick = () => {
    const value = birthInput.value;

    if (!value) {
        result.textContent = "Ошибка: выберите дату.";
        return;
    }

    const birthDate = moment(value);
    const today = moment();

    if (birthDate.isAfter(today)) {
        result.textContent = "Ошибка: дата в будущем.";
        return;
    }

    const years = today.diff(birthDate, "years");
    birthDate.add(years, "years");

    const months = today.diff(birthDate, "months");
    birthDate.add(months, "months");

    const days = today.diff(birthDate, "days");

    result.textContent = `Возраст: ${years} лет, ${months} месяцев, ${days} дней.`;
};
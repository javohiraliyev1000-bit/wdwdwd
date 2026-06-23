while (true) {
    let a = Math.floor(Math.random() * 10) + 1;
    let b = Math.floor(Math.random() * 10) + 1;

    let javob = Number(prompt(`${a} * ${b} = ?`));

    if (javob === a * b) {
        alert("✅ To'g'ri!");
    } else {
        alert(`❌ Xato! To'g'ri javob ${a * b}`);
        break;
    }
}
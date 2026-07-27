var numArray = [];

function themSo() {
    var num = Number(document.getElementById("inputNum").value);
    if (document.getElementById("inputNum").value !== "") {
        numArray.push(num);
        document.getElementById("arrDisplay").innerHTML = "Mảng: [" + numArray.join(", ") + "]";
        document.getElementById("inputNum").value = "";
    }
}

// Bài 1: Tổng số dương
function bai1() {
    var sum = 0;
    for (var i = 0; i < numArray.length; i++) {
        if (numArray[i] > 0) {
            sum += numArray[i];
        }
    }
    document.getElementById("res1").innerHTML = "Tổng số dương: " + sum;
}

// Bài 2: Đếm số dương
function bai2() {
    var count = 0;
    for (var i = 0; i < numArray.length; i++) {
        if (numArray[i] > 0) {
            count++;
        }
    }
    document.getElementById("res2").innerHTML = "Số lượng số dương: " + count;
}

// Bài 3: Tìm số nhỏ nhất
function bai3() {
    if (numArray.length === 0) {
        document.getElementById("res3").innerHTML = "Mảng rỗng!";
        return;
    }
    var min = numArray[0];
    for (var i = 1; i < numArray.length; i++) {
        if (numArray[i] < min) {
            min = numArray[i];
        }
    }
    document.getElementById("res3").innerHTML = "Số nhỏ nhất: " + min;
}

// Bài 4: Tìm số dương nhỏ nhất
function bai4() {
    var positiveArray = [];
    for (var i = 0; i < numArray.length; i++) {
        if (numArray[i] > 0) {
            positiveArray.push(numArray[i]);
        }
    }

    if (positiveArray.length === 0) {
        document.getElementById("res4").innerHTML = "Không có số dương trong mảng!";
        return;
    }

    var minPositive = positiveArray[0];
    for (var j = 1; j < positiveArray.length; j++) {
        if (positiveArray[j] < minPositive) {
            minPositive = positiveArray[j];
        }
    }
    document.getElementById("res4").innerHTML = "Số dương nhỏ nhất: " + minPositive;
}

// Bài 5: Tìm số chẵn cuối cùng
function bai5() {
    var lastEven = -1;
    for (var i = 0; i < numArray.length; i++) {
        if (numArray[i] % 2 === 0) {
            lastEven = numArray[i];
        }
    }
    document.getElementById("res5").innerHTML = "Số chẵn cuối cùng: " + lastEven;
}

// Bài 6: Đổi chỗ
function bai6() {
    var pos1 = Number(document.getElementById("pos1").value);
    var pos2 = Number(document.getElementById("pos2").value);

    if (pos1 >= 0 && pos1 < numArray.length && pos2 >= 0 && pos2 < numArray.length) {
        var temp = numArray[pos1];
        numArray[pos1] = numArray[pos2];
        numArray[pos2] = temp;

        document.getElementById("arrDisplay").innerHTML = "Mảng: [" + numArray.join(", ") + "]";
        document.getElementById("res6").innerHTML = "Mảng sau khi đổi chỗ: [" + numArray.join(", ") + "]";
    } else {
        document.getElementById("res6").innerHTML = "Vị trí không hợp lệ!";
    }
}

// Bài 7: Sắp xếp tăng dần
function bai7() {
    for (var i = 0; i < numArray.length - 1; i++) {
        for (var j = i + 1; j < numArray.length; j++) {
            if (numArray[i] > numArray[j]) {
                var temp = numArray[i];
                numArray[i] = numArray[j];
                numArray[j] = temp;
            }
        }
    }
    document.getElementById("arrDisplay").innerHTML = "Mảng: [" + numArray.join(", ") + "]";
    document.getElementById("res7").innerHTML = "Mảng sau khi sắp xếp: [" + numArray.join(", ") + "]";
}

function checkPrime(n) {
    if (n < 2) return false;
    for (var i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

// Bài 8: Tìm số nguyên tố đầu tiên
function bai8() {
    var firstPrime = -1;
    for (var i = 0; i < numArray.length; i++) {
        if (checkPrime(numArray[i])) {
            firstPrime = numArray[i];
            break;
        }
    }
    document.getElementById("res8").innerHTML = "Số nguyên tố đầu tiên: " + firstPrime;
}

var floatArray = [];

function themSoThuc() {
    var num = Number(document.getElementById("inputFloat").value);
    if (document.getElementById("inputFloat").value !== "") {
        floatArray.push(num);
        document.getElementById("floatArrDisplay").innerHTML = "Mảng số thực: [" + floatArray.join(", ") + "]";
        document.getElementById("inputFloat").value = "";
    }
}

// Bài 9: Đếm số nguyên
function bai9() {
    var count = 0;
    for (var i = 0; i < floatArray.length; i++) {
        if (Number.isInteger(floatArray[i])) {
            count++;
        }
    }
    document.getElementById("res9").innerHTML = "Số lượng số nguyên: " + count;
}

// Bài 10: So sánh số lượng số âm và dương
function bai10() {
    var positiveCount = 0;
    var negativeCount = 0;

    for (var i = 0; i < numArray.length; i++) {
        if (numArray[i] > 0) {
            positiveCount++;
        } else if (numArray[i] < 0) {
            negativeCount++;
        }
    }

    if (positiveCount > negativeCount) {
        document.getElementById("res10").innerHTML = "Số dương > Số âm";
    } else if (positiveCount < negativeCount) {
        document.getElementById("res10").innerHTML = "Số âm > Số dương";
    } else {
        document.getElementById("res10").innerHTML = "Số dương = Số âm";
    }
}
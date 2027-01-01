const number = 100;

function check(){
    if (number > 90) {
        console.log("Nilai Sangat Bagus Sekali")
    } else if (number > 85) {
        console.log("Nilai Bagus Sekali")
    } else if (number > 80) {
        console.log("Nilai Bagus")
    } else if (number > 75) {
        console.log("Nilai KKM")
    } else if (number > 30) {
        console.log("Remedial")
    } else if (number > 0) {
        console.log("Ujian Ulang")
    }
}

check(number)
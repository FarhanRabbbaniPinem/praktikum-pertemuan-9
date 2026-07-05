function konversi(){

    let angka = document.getElementById("desimal").value;

    // Validasi input
    if(angka==="" || isNaN(angka)){
        alert("Masukkan Angka yang benar!");
        return;
    }

    angka = parseInt(angka);

    let biner = angka.toString(2);
    let oktal = angka.toString(8);
    let heksa = angka.toString(16).toUpperCase();

    alert(
        "Biner : " + biner +
        "\nOktal : " + oktal +
        "\nHeksadesimal : " + heksa
    );

}
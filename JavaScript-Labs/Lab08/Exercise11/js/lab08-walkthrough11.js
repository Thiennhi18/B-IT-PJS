
// Khai báo hàm khởi tạo đối tượng Country

function Country(name, iso, capital, population) {
    this.name = name;
    this.iso = iso;
    this.capital = capital;
    this.population = population;
}


// Khởi tạo mảng đối tượng quốc gia

var countries = [
    new Country("Bahamas", "BS", "Nassau", 301790),
    new Country("Canada", "CA", "Ottawa", 33679000),
    new Country("Germany", "DE", "Berlin", 81802257)
];


// Bổ sung đối tượng vào mảng

countries.push(
    new Country("Spain", "ES", "Madrid", 46505963)
);

countries.push(
    new Country("United Kingdom", "GB", "London", 62348447)
);


// Duyệt và hiển thị toàn bộ thông tin

for (var i = 0; i < countries.length; i++) {

    var c = countries[i];

    document.write("<div class='box'>");

    document.write(
        "<img src='flags/" + c.iso +
        ".png' class='boxImg'>"
    );

    for (var propertyName in c) {

        document.write("<strong>");

        document.write(propertyName + ": ");

        document.write("</strong>");

        document.write(c[propertyName]);

        document.write("<br>");
    }

    document.write("</div>");
}


function order(product, price, quantity) {

    this.product = product;
    this.price = price;
    this.quantity = quantity;

    this.total = function() {
        return this.price * this.quantity;
    };

    this.output = function() {

        document.write("<div class='product'>");

        document.write("<strong>Product = " +
            this.product + "</strong>");

        document.write("<br>Price = $" + this.price);

        document.write("<br>Quantity = " + this.quantity);

        document.write("<br><span class='total'>Total = $" +
            this.total() + "</span>");

        document.write("</div>");
    };
}

var example1 = new order("Camera Strap", 15, 2);

var example2 = new order("Lens Cleaning Kit", 10, 4);

example1.output();

example2.output();

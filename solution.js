function formatValue(value) {
    if (typeof value === "string") {
        return value.toUpperCase();
    }
    else if (typeof value === "number") {
        return value * 10;
    }
    else {
        return !value;
    }
}
function getLength(value) {
    return value.length;
}
var Person = /** @class */ (function () {
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }
    Person.prototype.getDetails = function () {
        return "Name: ".concat(this.name, ", Age: ").concat(this.age);
    };
    return Person;
}());
function filterByRating(items) {
    return items.filter(function (item) { return item.rating >= 4; });
}
function filterActiveUsers(users) {
    return users.filter(function (user) { return user.isActive; });
}
function printBookDetails(book) {
    var availability = book.isAvailable ? "Yes" : "No";
    console.log("Title: ".concat(book.title, ", Author: ").concat(book.author, ", Published: ").concat(book.publishedYear, ", Available: ").concat(availability));
}
function getUniqueValues(arr1, arr2) {
    var result = [];
    for (var i = 0; i < arr1.length; i++) {
        var found = false;
        for (var j = 0; j < result.length; j++) {
            if (result[j] === arr1[i]) {
                found = true;
                break;
            }
        }
        if (!found) {
            result[result.length] = arr1[i];
        }
    }
    for (var i = 0; i < arr2.length; i++) {
        var found = false;
        for (var j = 0; j < result.length; j++) {
            if (result[j] === arr2[i]) {
                found = true;
                break;
            }
        }
        if (!found) {
            result[result.length] = arr2[i];
        }
    }
    return result;
}
function calculateTotalPrice(products) {
    if (products.length === 0) {
        return 0;
    }
    return products.reduce(function (total, product) {
        var subtotal = product.price * product.quantity;
        if (product.discount !== undefined) {
            return total + subtotal - (subtotal * product.discount) / 100;
        }
        return total + subtotal;
    }, 0);
}

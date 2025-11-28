// Define AngularJS module
var app = angular.module("tableApp", []);

// Define controller
app.controller("tableCtrl", function($scope){

    // List of students
    $scope.students = [
        {name: "Alice", age: 22},
        {name: "Bob", age: 20},
        {name: "Charlie", age: 23},
        {name: "David", age: 21},
        {name: "Eva", age: 22},
        {name: "Frank", age: 24},
        {name: "Grace", age: 21}
    ];

    // Default sort column
    $scope.sortColumn = 'name';
});

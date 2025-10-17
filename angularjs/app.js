var app = angular.module("myApp", []);

app.controller("MainController", function ($scope) {
  $scope.data = {};
  $scope.data.message = "Angular Js running locally!";
  $scope.data.description = "I am learning the angularjs from documentation!";
});

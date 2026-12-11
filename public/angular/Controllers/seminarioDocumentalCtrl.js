/*Controlador del Seminario Documental e Investigación */

angular.module('SeminarioDocumentalCtrl', []).controller('SeminarioDocumentalController', function ($scope) {	
	// Imagenes ilustrativas del seminario
	$scope.fotografias = [
		{img: 'Seminario_Documental_1.jpg', text: 'Sesión híbrida del seminario documental e investigación, Instituto Mora, 2026'},
		{img: 'Seminario_Documental_2.jpg', text: 'Sesión híbrida del seminario documental e investigación, Instituto Mora, 2026'},
		{img: 'Seminario_Documental_3.jpg', text: 'Sesión híbrida del seminario documental e investigación, Instituto Mora, 2025'},
	];
});

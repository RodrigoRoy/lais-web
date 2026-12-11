/*Controlador del Seminario Bitácora Metodológica */

angular.module('SeminarioBitacoraCtrl', []).controller('SeminarioBitacoraController', function ($scope) {	
	// Imagenes ilustrativas del seminario
	$scope.fotografias = [
		{img: 'Seminario_Bitacora_1.jpg', text: 'Equipo multidisciplinario reunido presencialmente para la sesión.'},
		{img: 'Seminario_Bitacora_2.jpg', text: 'Colegas compartiendo conocimientos en línea, se les ve y escucha desde la pantalla.'},
		{img: 'Seminario_Bitacora_3.jpg', text: 'Espacio para la reflexión y el análisis conjunta.'},
	];
});

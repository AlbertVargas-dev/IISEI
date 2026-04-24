document.addEventListener('DOMContentLoaded', () => {
	const itemsMenu = document.querySelectorAll('.item-menu');
	const vistas = document.querySelectorAll('.vista');
	const disparadores = document.querySelectorAll('[data-target]');

	function cambiarVista(idDestino) {
		vistas.forEach(vista => vista.classList.remove('activo'));

		const vistaDestino = document.getElementById(idDestino);
		if (vistaDestino) {
			vistaDestino.classList.add('activo');
		}

		itemsMenu.forEach(item => {
			if (item.getAttribute('data-target') === idDestino) {
				item.classList.add('activo');
			} else {
				item.classList.remove('activo');
			}
		});
	}

	disparadores.forEach(disparador => {
		disparador.addEventListener('click', function (e) {
			e.preventDefault();
			const idDestino = this.getAttribute('data-target');
			cambiarVista(idDestino);
		});
	});
});
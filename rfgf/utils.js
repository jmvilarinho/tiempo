function update_vista(url = '') {
	if (url == '')
		url = window.location.href;

	const myArray = url.split("#");
	if (myArray.length >= 2) {
		const myArrayValues = myArray[1].split("/");
		pagina = myArrayValues[0];
		cod_equipo = myArrayValues[1];
		cod_grupo = myArrayValues[2];
		cod_competicion = myArrayValues[3];
		cod_club = myArrayValues[4];
		cod_campo = myArrayValues[5];
		cod_acta = myArrayValues[6];
	}

	if (typeof (pagina) == "undefined")
		pagina = getCookie('pagina');
	if (typeof (cod_equipo) == "undefined")
		cod_equipo = getCookie('cod_equipo');
	if (typeof (cod_grupo) == "undefined")
		cod_grupo = getCookie('cod_grupo');
	if (typeof (cod_competicion) == "undefined")
		cod_competicion = getCookie('cod_competicion');
	if (typeof (cod_club) == "undefined")
		cod_club = getCookie('cod_club');
	if (typeof (cod_campo) == "undefined")
		cod_campo = getCookie('cod_campo');
	if (typeof (cod_acta) == "undefined")
		cod_acta = getCookie('cod_acta');

	if (pagina) {
		console.log("Loading page; pagina: " + pagina + " - cod_equipo: " + cod_equipo + " - cod_grupo: " + cod_grupo + " - cod_competicion: " + cod_competicion + " - cod_club: " + cod_club + " - cod_campo: " + cod_campo + " - cod_acta: " + cod_acta);
		switch (pagina) {
			case 'favoritos':
				load_favoritos(false);
				break;
			case 'calendario':
				load_calendario(false);
				break;
			case 'portada':
				load_portada(cod_equipo, false);
				break;
			case 'xornadas':
				load_xornadas(cod_equipo, false);
				break;
			case 'clasificacion':
				load_clasificacion(cod_grupo, cod_equipo, cod_competicion, false);
				break;
			case 'resultados':
				load_resultados(cod_grupo, cod_equipo, '', cod_competicion, false);
				break;
			case 'goleadores':
				load_goleadores(cod_competicion, cod_grupo, cod_equipo, false);
				break;
			case 'club':
				load_club(cod_club, false);
				break;
			case 'campo':
				load_campo(cod_campo, false);
				break;
			case 'acta':
				load_acta(cod_acta, false);
				break;
			case 'plantilla':
				load_plantilla(cod_equipo, false);
				break;
			default:
				load_favoritos(false);
		}
	} else {
		load_favoritos(false);
		//load_calendario(false);
	}

}

function crea_botons(pagina, codigo_equipo, cod_grupo, cod_competicion, rfef = false) {
	console.log('crea_botons; pagina: ' + pagina + ', codigo_equipo: ' + codigo_equipo + ', cod_grupo: ' + cod_grupo + ', cod_competicion: ' + cod_competicion + ', rfef: ' + rfef);

	if (pagina == 'back') {
		var boton_back = $('<input/>').attr({
			type: "button",
			class: 'back_button',
			id: "field",
			value: 'Volver',
			onclick: "history.back();"
		});
		$('#results').append(boton_back);
		return;
	}

	var boton_portada = $('<input/>').attr({
		type: "button",
		class: (pagina == 'portada') ? 'none' : "back_button",
		id: "field",
		value: 'Portada',
		onclick: "load_portada('" + codigo_equipo + "',true," + rfef + ",'" + cod_grupo + "','" + cod_competicion + "')"
	});
	$('#results').append(boton_portada);

	var boton_xornadas = $('<input/>').attr({
		type: "button",
		class: (pagina == 'xornadas') ? 'none' : "back_button",
		id: "field",
		value: 'Xornadas',
		onclick: "load_xornadas('" + codigo_equipo + "',true," + rfef + ",'" + cod_grupo + "','" + cod_competicion + "')"
	});
	$('#results').append(boton_xornadas);

	if (!version_reducida) {
		var boton_resultados = $('<input/>').attr({
			type: "button",
			class: (pagina == 'resultados') ? 'none' : "back_button",
			id: "field",
			value: 'Resultados',
			onclick: "load_resultados('" + cod_grupo + "','" + codigo_equipo + "','','" + cod_competicion + "',true," + rfef + ")"
		});
		$('#results').append(boton_resultados);

		var boton_clasificacion = $('<input/>').attr({
			type: "button",
			class: (pagina == 'clasificacion') ? 'none' : "back_button",
			id: "field",
			value: 'Clasificación',
			onclick: "load_clasificacion('" + cod_grupo + "','" + codigo_equipo + "','" + cod_competicion + "',true," + rfef + ")"
		});
		$('#results').append(boton_clasificacion);

		var boton_goleadores = $('<input/>').attr({
			type: "button",
			class: (pagina == 'goleadores') ? 'none' : "back_button",
			id: "field",
			value: 'Goleadores',
			onclick: "load_goleadores('" + cod_competicion + "','" + cod_grupo + "','" + codigo_equipo + "')"
		});
		$('#results').append(boton_goleadores);
	} else {
		if (cod_competicion != '') {
			var boton_resultados = $('<input/>').attr({
				type: "button",
				class: (pagina == 'resultados') ? 'none' : "back_button",
				id: "field",
				value: 'Resultados',
				onclick: "load_resultados('" + cod_grupo + "','" + codigo_equipo + "','','" + cod_competicion + "',true," + rfef + ")"
			});
			$('#results').append(boton_resultados);

			var boton_clasificacion = $('<input/>').attr({
				type: "button",
				class: (pagina == 'clasificacion') ? 'none' : "back_button",
				id: "field",
				value: 'Clasificación',
				onclick: "load_clasificacion('" + cod_grupo + "','" + codigo_equipo + "','" + cod_competicion + "',true," + rfef + ")"
			});
			$('#results').append(boton_clasificacion);

		}

	}
}


function add_back(pagina) {
	if (!pagina)
		pagina = '';
	if (!version_reducida) {
		var boton_club = $('<input/>').attr({
			type: "button",
			class: (pagina == 'clubs') ? 'none' : "back_button",
			id: "field",
			value: 'Clubs',
			onclick: "openNav2()"
		});
		$('#results').append(boton_club);
	}

	var boton_menu = $('<input/>').attr({
		type: "button",
		class: "back_button",
		id: "field",
		value: 'Equipos',
		onclick: "openNav()"
	});
	$('#results').append(boton_menu);

	var boton_favoritos = $('<input/>').attr({
		type: "button",
		class: (pagina == 'favoritos') ? 'none' : "back_button",
		id: "field",
		value: 'Favoritos',
		onclick: "load_favoritos()"
	});
	$('#results').append(boton_favoritos);

	var boton_calendario = $('<input/>').attr({
		type: "button",
		class: (pagina == 'calendario') ? 'none' : "back_button",
		id: "field",
		value: 'Calendario',
		onclick: "load_calendario()"
	});
	$('#results').append(boton_calendario);

	var boton_meteo = $('<input/>').attr({
		type: "button",
		class: "back_button",
		id: "field",
		value: 'Meteo',
		onclick: "openUrl('../')"
	});
	$('#results').append(boton_meteo);
}

function color_goles(background, cod_equipo, codequipo_casa, codequipo_fuera, goles_casa, goles_fuera) {
	//console.log(background, cod_equipo, codequipo_casa, codequipo_fuera, goles_casa, goles_fuera)
	color_resultado = background;
	// os goles poden non vir no payload: trátanse como baleiros
	goles_casa = goles_casa || '';
	goles_fuera = goles_fuera || '';
	if (goles_casa != "" && goles_fuera != "") {
		if (codequipo_casa == cod_equipo) {
			if (Number(goles_casa) > Number(goles_fuera))
				color_resultado = "#04B431";
			else if (Number(goles_casa) < Number(goles_fuera))
				color_resultado = "#F78181";
			else
				color_resultado = "#D7DF01";
		} else if (codequipo_fuera == cod_equipo) {
			if (Number(goles_fuera) > Number(goles_casa))
				color_resultado = "#04B431";
			else if (Number(goles_fuera) < Number(goles_casa))
				color_resultado = "#F78181";
			else
				color_resultado = "#D7DF01";
		}
	}
	return color_resultado;
}

// O marcador aínda é temporal (partido en xogo). Cada endpoint marca isto cun tag distinto:
// getresultados manda ResultadoProvisional, o resto partido_en_juego, e o vello situacion_juego
// usaba '2'. Calquera deles pode non vir no payload, así que se trata como baleiro.
function marcador_provisional(item) {
	return (item.ResultadoProvisional || '') == '1'
		|| (item.partido_en_juego || '') == '1'
		|| (item.situacion_juego || '') == '2';
}

// Data en formato dd/mm/aaaa, tolerando que o tag non veña no payload
function fecha_barras(fecha) {
	return fecha ? String(fecha).replace(/-/g, "/") : '';
}

function updateWidth(...tableIds) {
	let maxWidth = 0;

	tableIds.forEach(id => {
		const $el = $("#" + id);
		if ($el.length) {
			maxWidth = Math.max(maxWidth, $el.width());
			//console.log(`Width of #${id}: ${$el.width()}px`);
		}
	});

	maxWidth += 20; // Adding some padding

	tableIds.forEach(id => {
		const $el = $("#" + id);
		if ($el.length) {
			$el.css("width", maxWidth + "px");
			//document.getElementById(id).style.tableLayout = "fixed";
			//console.log(`Updated width of #${id} to: ${maxWidth}px`);
		}
	});
}

function getBackgroundColor(cont, isMy) {
	if (cont % 2)
		background = '#ffffff';
	else
		background = '#e8e5e4';
	if (isMy)
		background = '#B28E90';
	return background;
}

function getEquipoName(cod_equipo, defaultName) {
	var arrayLength = equipos.length;
	for (var i = 0; i < arrayLength; i++) {
		if (equipos[i].id == cod_equipo)
			return equipos[i].name;
	}
	if (typeof (defaultName) !== "undefined" && defaultName !== null && defaultName != "")
		return defaultName;
	else
		return 'undef';
}
function getEquipoColor(cod_equipo) {
	var arrayLength = equipos.length;
	for (var i = 0; i < arrayLength; i++) {
		if (equipos[i].id == cod_equipo)
			return equipos[i].color;
	}
	return 'Black';
}
function getContrastColor(color) {
	var hex = String(color || '').replace('#', '');
	if (hex.length == 3)
		hex = hex.charAt(0) + hex.charAt(0) + hex.charAt(1) + hex.charAt(1) + hex.charAt(2) + hex.charAt(2);
	if (!/^[0-9a-fA-F]{6}$/.test(hex))
		return '#ffffff';
	var canal = function (par) {
		var v = parseInt(par, 16) / 255;
		return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
	};
	// luminancia relativa WCAG 2.1
	var l = 0.2126 * canal(hex.substr(0, 2)) + 0.7152 * canal(hex.substr(2, 2)) + 0.0722 * canal(hex.substr(4, 2));
	return (1.05 / (l + 0.05)) >= ((l + 0.05) / 0.05) ? '#ffffff' : '#000000';
}
function getEquipoTextColor(cod_equipo) {
	return getContrastColor(getEquipoColor(cod_equipo));
}
function getEquipoDuracion(cod_equipo) {
	var arrayLength = equipos.length;
	for (var i = 0; i < arrayLength; i++) {
		if (equipos[i].id == cod_equipo)
			return equipos[i].duracion_min;
	}
	return 90;
}
function getEquipoGrupo(cod_equipo, codgrupo = '') {
	if (codgrupo != '' && codgrupo != 'undefined')
		return codgrupo;
	var arrayLength = equipos.length;
	for (var i = 0; i < arrayLength; i++) {
		if (equipos[i].id == cod_equipo && typeof (equipos[i].codgrupo) !== "undefined")
			return equipos[i].codgrupo;
	}
	return undefined;
}
function getEquipoCompeticion(cod_equipo, codcompeticion = '') {
	if (codcompeticion != '' && codcompeticion != 'undefined')
		return codcompeticion;
	var arrayLength = equipos.length;
	for (var i = 0; i < arrayLength; i++) {
		if (equipos[i].id == cod_equipo && typeof (equipos[i].codcompeticion) !== "undefined")
			return equipos[i].codcompeticion;
	}
	return undefined;
}
function isRFEF(cod_equipo) {
	var arrayLength = equipos.length;
	for (var i = 0; i < arrayLength; i++) {
		if (equipos[i].id == cod_equipo) {
			if (equipos[i].rfef == '1' || equipos[i].rfef == 1) {
				return true
			} else {
				return false
			}
		}
	}
	return false;
}

// A clasificación da RFEF chega sen nome de competición nin de grupo (só o HTML da táboa),
// así que se garda o nome cada vez que outra páxina (equipo, portada, resultados) si o coñece.
function getNombreCompeticionKey(cod_competicion, cod_grupo) {
	return (cod_competicion || '') + '/' + (cod_grupo || '');
}

function getNombresCompeticion() {
	var cookieValue = getCookie('nombresCompeticion');
	if (!cookieValue)
		return {};
	try {
		return JSON.parse(decodeURIComponent(cookieValue));
	} catch (error) {
		console.error('Cookie nombresCompeticion non válida: ' + error.message);
		return {};
	}
}

function setNombreCompeticion(cod_competicion, cod_grupo, nombre_competicion, nombre_grupo) {
	if (!cod_competicion || !nombre_competicion)
		return;
	var nombres = getNombresCompeticion();
	nombres[getNombreCompeticionKey(cod_competicion, cod_grupo)] = {
		competicion: nombre_competicion,
		grupo: nombre_grupo ? nombre_grupo : ''
	};
	// a cookie ten que seguir sendo pequena: quedan só as últimas competicións vistas
	var keys = Object.keys(nombres);
	while (keys.length > 20) {
		delete nombres[keys.shift()];
	}
	setCookie('nombresCompeticion', encodeURIComponent(JSON.stringify(nombres)), 30);
}

function getNombreCompeticion(cod_competicion, cod_grupo) {
	var nombres = getNombresCompeticion();
	var nombre = nombres[getNombreCompeticionKey(cod_competicion, cod_grupo)];
	if (!nombre) {
		// pode estar gardada cun grupo distinto (ou sen grupo): vale o nome da competición
		var prefijo = (cod_competicion || '') + '/';
		var keys = Object.keys(nombres);
		for (var i = 0; i < keys.length; i++) {
			if (keys[i].indexOf(prefijo) == 0) {
				return { competicion: nombres[keys[i]].competicion, grupo: '' };
			}
		}
		return { competicion: '', grupo: '' };
	}
	return nombre;
}

function getClubName(cod_club, defaultName) {
	var arrayLength = clubs.length;
	for (var i = 0; i < arrayLength; i++) {
		if (clubs[i].id == cod_club)
			return clubs[i].name;
	}
	if (typeof (defaultName) !== "undefined" && defaultName !== null && defaultName != "")
		return defaultName;
	else
		return 'undef';
}

function getEquipoTV(cod_club, defaultName) {
	var arrayLength = equipos.length;
	for (var i = 0; i < arrayLength; i++) {
		if (equipos[i].id == cod_club && equipos[i].tv != undefined)
			return equipos[i].tv;
	}
	if (typeof (defaultName) !== "undefined" && defaultName !== null)
		return defaultName;
	else
		return 'undef';
}

/* Set the width of the side navigation to 250px */
function openNav() {
	document.getElementById("mySidenav").style.width = "270px";
}

function openNav2() {
	document.getElementById("mySidenav2").style.width = "270px";
}

/* Set the width of the side navigation to 0 */
function closeNav(id = '0') {
	if (id != '0')
		load_portada(id);
	document.getElementById("mySidenav").style.width = "0";
}

/* Set the width of the side navigation to 0 */
function closeNav2(id = '0') {
	if (id != '0')
		load_club(id);
	document.getElementById("mySidenav2").style.width = "0";
}

function getWeekNumber(date) {
	const tempDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
	// Set the day to Thursday (the middle of the week) to avoid edge cases near year boundaries
	tempDate.setDate(tempDate.getDate() + 4 - (tempDate.getDay() || 7));

	// Calculate the first day of the year
	const yearStart = new Date(tempDate.getFullYear(), 0, 1);

	// Calculate the week number
	const weekNo = Math.ceil(((tempDate - yearStart) / 86400000 + 1) / 7);
	return weekNo;
}

function isSameWeek_old(date1, date2) {
	const year1 = date1.getFullYear();
	const year2 = date2.getFullYear();

	const week1 = getWeekNumber(date1);
	const week2 = getWeekNumber(date2);

	return year1 === year2 && week1 === week2;
}

function getISOWeekYearAndWeek(date) {
	const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));

	// Thursday determines the ISO week-year
	const dayNum = d.getUTCDay() || 7;
	d.setUTCDate(d.getUTCDate() + 4 - dayNum);

	const weekYear = d.getUTCFullYear();

	const yearStart = new Date(Date.UTC(weekYear, 0, 1));
	const week = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);

	return { weekYear, week };
}

function isSameWeek(date1, date2) {
	const w1 = getISOWeekYearAndWeek(date1);
	const w2 = getISOWeekYearAndWeek(date2);

	return w1.weekYear === w2.weekYear && w1.week === w2.week;
}



// Indicador de carga por equipos (favoritos e calendario), pintado en #equipo_load.
// Leva a conta de feitos/total e os nomes dos que faltan, en vez do vello
// "pendientes N", que só contaba as peticións en voo (ata 6), non as da cola, e
// que descadraba porque as cadeas fetch facían pop dúas veces nos erros.
// Uso: var p = progreso_carga(lista); p.marca(equipo, ok) ao rematar cada un;
// p.remata() ao final (amosa os que fallaron ou non contestaron, ou borra).
function progreso_carga(lista) {
	var p = {
		total: lista.length,
		feitos: 0,
		pendentes: lista.slice(),
		erros: []
	};
	p.pinta = function () {
		var pct = p.total > 0 ? Math.round(100 * p.feitos / p.total) : 0;
		var nomes = p.pendentes.map(e => getEquipoName(e, e)).join(', ');
		$('#equipo_load').html('<div class="carga_progreso">'
			+ '<span class="carga_spin"></span>'
			+ '<span class="carga_texto">Cargando equipos ' + p.feitos + ' de ' + p.total + '</span>'
			+ '<span class="carga_barra"><span style="width: ' + pct + '%"></span></span>'
			+ (nomes != '' ? '<div class="carga_pendentes">Pendentes: ' + nomes + '</div>' : '')
			+ '</div>');
	};
	p.marca = function (equipo, ok) {
		var i = p.pendentes.indexOf(equipo);
		if (i >= 0)
			p.pendentes.splice(i, 1);
		p.feitos += 1;
		if (ok === false)
			p.erros.push(equipo);
		p.pinta();
	};
	p.remata = function () {
		// os que seguen pendentes son os que non contestaron antes do tope
		var sen_datos = p.erros.concat(p.pendentes).map(e => getEquipoName(e, e));
		if (sen_datos.length > 0)
			$('#equipo_load').html('<div class="carga_progreso carga_erro">Sen datos de: ' + sen_datos.join(', ') + '</div>');
		else
			$('#equipo_load').html('');
	};
	p.pinta();
	return p;
}

// showing loading
function displayLoading() {
	loader = document.querySelector("#loading");
	loader.classList.add("display");

	window.scrollTo(0, 0);
	//$("#results").scrollTo(0,0);



	$("#spinner-div").show()
	// to stop loading after some time
	setTimeout(() => {
		hideLoading();
	}, 300000);
}

// hiding loading
async function hideLoading() {
	//const element = await waitForElementToExist('#endPage');
	loader = document.querySelector("#loading");
	loader.classList.remove("display");
	$("#spinner-div").hide();
}


function waitForElementToExist(selector) {
	return new Promise(resolve => {
		if (document.querySelector(selector)) {
			console.log('The element alrready exists');
		}

		const observer = new MutationObserver(() => {
			if (document.querySelector(selector)) {
				resolve(document.querySelector(selector));
				observer.disconnect();
				console.log('The element exists');
			}
		});

		observer.observe(document.body, {
			subtree: true,
			childList: true,
		});
	});
}
// mostrar_fonte = false: non se pinta a orixe dos datos ("cache, data (60 min cache)").
// Favoritos e calendario fan unha petición por equipo, e a liña só reflectiría a do
// último en contestar, así que nesas páxinas déixase baleira
function show_error(data, mostrar_fonte = true) {
	$('#error_msg').html('');
	try {
		if (data['is_ok'] != 'true') {
			console.error("Error : " + data['error']);
			timestr = getTimestamp(data['timestamp']);
			$('#error_msg').html(' <font color="red">(Erro obtendo información, datos do ' + timestr + ')</font>');
		}
	} catch (ex) {
		console.error("outer", ex.message);
	}

	//console.log(data);
	$('#other_msg').html('');
	if (!mostrar_fonte)
		return;
	try {
		var datos = (data['data'] && typeof data['data'] == 'object') ? data['data'] : {};
		// A Lambda só pon `source` cando a resposta sae da caché ('cache'); a primeira
		// petición (dato recén obtido) chega sen el, e entón amósase a orixe (src_origin)
		var fonte = data['source'] || datos['src_origin'] || '';
		var msg = '<small>' + fonte;
		var ts = ('src_date' in datos) ? datos['src_date'] : data['timestamp'];
		if (ts) {
			const humanDate = new Date(ts * 1000).toLocaleString('es-ES');
			msg += (fonte ? ', ' : '') + humanDate;
		}
		if (data['source'] == 'cache' && 'cached_time' in data) {
			msg += ' (' + data['cached_time'] + " min cache)";
		}

		msg += '</small>';
		$('#other_msg').html(msg);
	} catch (ex) {
		console.error("outer", ex.message);
	}


}

function getTimestamp(timestamp) {
	const pad = (n, s = 2) => (`${new Array(s).fill(0)}${n}`).slice(-s);
	const d = new Date(timestamp * 1000);

	return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${pad(d.getFullYear(), 4)} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function openInNewTab(url) {
	window.open(url, '_blank').focus();
}

function openUrl(url) {
	const queryString = window.location.search.substring(1);
	if (queryString) {
		url += '?' + queryString;
	}
	window.open(url, '_self').focus();
}

function end_page() {
	$('#results').append('<div id="endPage" style="display: none;"></div>');
}

function setCookie(name, value, days) {
	var expires = "";
	if (days) {
		var date = new Date();
		date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
		expires = "; expires=" + date.toUTCString();
	}
	document.cookie = name + "=" + (value || "") + expires + "; path=/;SameSite=Lax";
}
function getCookie(name) {
	var nameEQ = name + "=";
	var ca = document.cookie.split(';');
	for (var i = 0; i < ca.length; i++) {
		var c = ca[i];
		while (c.charAt(0) == ' ') c = c.substring(1, c.length);
		if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
	}
	return null;
}

function getCookieArray(cname) {
	var cookieValue = getCookie(cname);
	return cookieValue ? JSON.parse(cookieValue) : [];
}

function getEquiposValidCodes() {
	var validCodes = new Set();

	if (typeof equipos === 'undefined' || equipos === null) {
		return validCodes;
	}

	if (Array.isArray(equipos['i'])) {
		for (var i = 0; i < equipos['i'].length; i++) {
			var item = equipos['i'][i];
			if (item && typeof item.codigo !== 'undefined') {
				validCodes.add(String(item.codigo));
			} else if (item && typeof item.id !== 'undefined') {
				validCodes.add(String(item.id));
			}
		}
	}

	if (Array.isArray(equipos)) {
		for (var j = 0; j < equipos.length; j++) {
			if (typeof equipos[j].id !== 'undefined') {
				validCodes.add(String(equipos[j].id));
			} else if (typeof equipos[j].codigo !== 'undefined') {
				validCodes.add(String(equipos[j].codigo));
			}
		}
	}

	return validCodes;
}

function pruneCookieItemsByEquipos(cookieName) {
	var selectedItems = getCookieArray(cookieName);
	if (!Array.isArray(selectedItems) || selectedItems.length === 0) {
		return;
	}

	var validCodes = getEquiposValidCodes();
	if (validCodes.size === 0) {
		return;
	}

	var filteredItems = selectedItems.filter(function (codigo) {
		return validCodes.has(String(codigo));
	});

	if (filteredItems.length !== selectedItems.length) {
		setCookie(cookieName, JSON.stringify(filteredItems), 365);
	}
}

function sanitizeEquiposCookies() {
	pruneCookieItemsByEquipos('calendarioItems');
	pruneCookieItemsByEquipos('favoritosItems');
}

function eraseCookie(name) {
	document.cookie = name + '=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
}

// Function to update the cookie when checkboxes are clicked
function setArrayCookie(name, checkbox) {
	// Get the current cookie values as an array
	var selectedItems = getCookieArray(name);

	if (checkbox.checked) {
		// Add the checkbox value to the array if checked
		selectedItems.push(checkbox.value);
	} else {
		// Remove the checkbox value from the array if unchecked
		var index = selectedItems.indexOf(checkbox.value);
		if (index > -1) {
			selectedItems.splice(index, 1);
		}
	}

	// Set the updated array as a cookie
	setCookie(name, JSON.stringify(selectedItems), 365);
}

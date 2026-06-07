/* Stewart Farms store locator — vanilla JS + Leaflet. */
(function () {
  'use strict'

  var STORES = window.STEWART_FARMS_STORES || []
  var PRODUCTS = window.STEWART_FARMS_PRODUCTS || []

  // --- Lightweight offline geocoder -----------------------------------------
  // City centroids cover the markets Stewart Farms distributes to. Postal codes
  // fall back to the province centroid keyed off the FSA's first letter, which
  // is enough to recenter the map to the right region without a network call.
  var CITY_COORDS = {
    'st stephen': [45.1939, -67.2776], 'saint john': [45.2733, -66.0633],
    'st john': [45.2733, -66.0633], 'fredericton': [45.9636, -66.6431],
    'moncton': [46.0878, -64.7782], 'toronto': [43.6532, -79.3832],
    'ottawa': [45.4215, -75.6972], 'mississauga': [43.5890, -79.6441],
    'hamilton': [43.2557, -79.8711], 'london': [42.9849, -81.2453],
    'calgary': [51.0447, -114.0719], 'edmonton': [53.5461, -113.4938],
    'red deer': [52.2681, -113.8112], 'vancouver': [49.2827, -123.1207],
    'victoria': [48.4284, -123.3656], 'kelowna': [49.8880, -119.4960],
    'winnipeg': [49.8951, -97.1384], 'brandon': [49.8485, -99.9501],
    'halifax': [44.6488, -63.5752], 'dartmouth': [44.6658, -63.5669],
    'sydney': [46.1351, -60.1831], 'whitehorse': [60.7212, -135.0568],
  }
  var FSA_COORDS = {
    A: [47.5615, -52.7126], B: [44.6488, -63.5752], C: [46.2382, -63.1311],
    E: [45.9636, -66.6431], G: [46.8139, -71.2080], H: [45.5019, -73.5674],
    J: [45.5031, -73.5710], K: [45.4215, -75.6972], L: [43.5890, -79.6441],
    M: [43.6532, -79.3832], N: [43.2557, -79.8711], P: [46.4917, -80.9930],
    R: [49.8951, -97.1384], S: [52.1332, -106.6700], T: [51.0447, -114.0719],
    V: [49.2827, -123.1207], X: [62.4540, -114.3718], Y: [60.7212, -135.0568],
  }

  function geocode(query) {
    var q = query.trim().toLowerCase()
    if (!q) return null
    // Postal code? Canadian format starts with a letter+digit (e.g. "E3L 0C6", "M5V").
    if (/^[a-z]\d/i.test(q.replace(/\s/g, ''))) {
      var c = FSA_COORDS[q[0].toUpperCase()]
      if (c) return { lat: c[0], lng: c[1], label: q.toUpperCase() }
    }
    // Exact city match.
    if (CITY_COORDS[q]) return { lat: CITY_COORDS[q][0], lng: CITY_COORDS[q][1], label: titleCase(q) }
    // Partial city match.
    for (var name in CITY_COORDS) {
      if (name.indexOf(q) === 0 || q.indexOf(name) === 0) {
        return { lat: CITY_COORDS[name][0], lng: CITY_COORDS[name][1], label: titleCase(name) }
      }
    }
    return null
  }

  function titleCase(s) { return s.replace(/\b\w/g, function (m) { return m.toUpperCase() }) }

  // Haversine distance in km.
  function distanceKm(a, b, c, d) {
    var R = 6371, toRad = Math.PI / 180
    var dLat = (c - a) * toRad, dLng = (d - b) * toRad
    var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a * toRad) * Math.cos(c * toRad) * Math.sin(dLng / 2) * Math.sin(dLng / 2)
    return R * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s))
  }
  function fmtDistance(km) { return km < 10 ? km.toFixed(1) + ' km' : Math.round(km) + ' km' }

  // --- State ----------------------------------------------------------------
  var origin = null // { lat, lng, label }
  var filters = { province: '', product: '', online: true }
  var markers = {} // id -> Leaflet marker
  var activeId = null

  // --- Map ------------------------------------------------------------------
  // The map is an enhancement: if Leaflet can't load (e.g. offline), the store
  // list, search and filters all keep working without it.
  var hasMap = typeof L !== 'undefined'
  var map = null
  // On touch devices, one-finger drag scrolls the page instead of panning the
  // map (two-finger pan/zoom still works) so the map doesn't trap scrolling.
  var isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches
  if (hasMap) {
    map = L.map('map', { scrollWheelZoom: false, dragging: !isTouch, tap: true }).setView([54.5, -96], 4)
    if (isTouch) { map.touchZoom.enable() }
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO', maxZoom: 19,
    }).addTo(map)
    map.on('click', function () { setActive(null, false) })
  } else {
    var mapEl = document.getElementById('map')
    if (mapEl) {
      mapEl.classList.add('map-unavailable')
      mapEl.innerHTML = '<p>Map couldn’t load — the store list below still works.</p>'
    }
  }

  function pinIcon(type) {
    var color = type === 'flagship' ? '#c79a3f' : type === 'online' ? '#bc6c44' : '#2f4a3c'
    return L.divIcon({
      className: 'sf-pin',
      html: '<svg width="30" height="40" viewBox="0 0 30 40" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M15 0C6.7 0 0 6.7 0 15c0 10.5 15 25 15 25s15-14.5 15-25C30 6.7 23.3 0 15 0z" fill="' + color + '"/>' +
        '<circle cx="15" cy="15" r="6" fill="#fffdf8"/></svg>',
      iconSize: [30, 40], iconAnchor: [15, 40], popupAnchor: [0, -36],
    })
  }

  if (hasMap) {
    STORES.forEach(function (s) {
      var m = L.marker([s.lat, s.lng], { icon: pinIcon(s.type), title: s.name })
      m.bindPopup(popupHtml(s))
      m.on('click', function () { setActive(s.id, false) })
      m.addTo(map)
      markers[s.id] = m
    })
  }

  function popupHtml(s) {
    var meta = s.type === 'online' ? 'Ships within ' + provinceName(s.province)
      : [s.address, s.city + ', ' + s.province].filter(Boolean).join(', ')
    var link = s.type === 'online'
      ? '<a class="popup-link" href="' + s.website + '" target="_blank" rel="noopener">Shop online ↗</a>'
      : '<a class="popup-link" href="' + directionsUrl(s) + '" target="_blank" rel="noopener">Get directions ↗</a>'
    return '<div class="popup-name">' + s.name + '</div><div class="popup-meta">' + meta + '</div>' + link
  }

  function directionsUrl(s) {
    var dest = s.address ? encodeURIComponent([s.address, s.city, s.province, 'Canada'].join(', '))
      : s.lat + ',' + s.lng
    return 'https://www.google.com/maps/dir/?api=1&destination=' + dest
  }

  // --- Rendering ------------------------------------------------------------
  var listEl = document.getElementById('store-list')
  var countEl = document.getElementById('result-count')
  var tpl = document.getElementById('store-card-tpl')

  function visibleStores() {
    var rows = STORES.filter(function (s) {
      if (filters.province && s.province !== filters.province) return false
      if (filters.product && s.products.indexOf(filters.product) === -1) return false
      if (!filters.online && s.type === 'online') return false
      return true
    }).map(function (s) {
      return Object.assign({}, s, {
        distance: origin ? distanceKm(origin.lat, origin.lng, s.lat, s.lng) : null,
      })
    })
    rows.sort(function (a, b) {
      if (origin) return a.distance - b.distance
      // Default order: flagship first, then online, then retail.
      var rank = { flagship: 0, online: 1, retail: 2 }
      return rank[a.type] - rank[b.type]
    })
    return rows
  }

  function render() {
    var rows = visibleStores()
    listEl.innerHTML = ''
    countEl.textContent = rows.length + ' result' + (rows.length === 1 ? '' : 's') +
      (origin ? ' · nearest first' : '')

    // Sync marker visibility with filters.
    if (hasMap) {
      STORES.forEach(function (s) {
        var shown = rows.some(function (r) { return r.id === s.id })
        if (shown) { if (!map.hasLayer(markers[s.id])) markers[s.id].addTo(map) }
        else if (map.hasLayer(markers[s.id])) map.removeLayer(markers[s.id])
      })
    }

    if (!rows.length) {
      var empty = document.createElement('li')
      empty.className = 'store-empty'
      empty.textContent = 'No stores match these filters. Try widening your search.'
      listEl.appendChild(empty)
      return
    }
    rows.forEach(function (s) { listEl.appendChild(card(s)) })
  }

  function card(s) {
    var node = tpl.content.firstElementChild.cloneNode(true)
    node.dataset.id = s.id
    node.dataset.type = s.type
    node.querySelector('.store-name').textContent = s.name
    node.querySelector('.store-retailer').textContent = s.retailer

    var dist = node.querySelector('.store-distance')
    if (s.distance != null) dist.textContent = fmtDistance(s.distance)
    else dist.remove()

    var addr = node.querySelector('.store-address')
    if (s.type === 'online') addr.textContent = 'Online · ships within ' + provinceName(s.province)
    else addr.textContent = [s.address, s.city + ', ' + s.province, s.postal].filter(Boolean).join(', ')

    var hours = node.querySelector('.store-hours')
    if (s.hours) hours.textContent = '🕑 ' + s.hours
    else hours.remove()

    // Type badge after the name.
    if (s.type === 'flagship' || s.type === 'online') {
      var badge = document.createElement('span')
      badge.className = 'store-badge ' + (s.type === 'flagship' ? 'badge-flagship' : 'badge-online')
      badge.textContent = s.type === 'flagship' ? 'Flagship dispensary' : 'Official online store'
      node.querySelector('.store-title').appendChild(badge)
    }

    var prodList = node.querySelector('.store-products')
    s.products.slice(0, 4).forEach(function (p) {
      var li = document.createElement('li'); li.textContent = p; prodList.appendChild(li)
    })
    if (s.products.length > 4) {
      var more = document.createElement('li'); more.textContent = '+' + (s.products.length - 4) + ' more'
      prodList.appendChild(more)
    }

    var actions = node.querySelector('.store-actions')
    if (s.type === 'online') {
      actions.innerHTML = '<a class="action-directions" href="' + s.website +
        '" target="_blank" rel="noopener">Shop online ↗</a>'
    } else {
      actions.innerHTML = '<a class="action-directions" href="' + directionsUrl(s) +
        '" target="_blank" rel="noopener">Directions</a>'
      // Click-to-call, but only for verified numbers (555 numbers are placeholders).
      if (s.phone && s.phone.indexOf('555') === -1) {
        actions.innerHTML += '<a class="action-website" href="tel:' +
          s.phone.replace(/[^\d+]/g, '') + '">Call</a>'
      }
      if (s.website) {
        actions.innerHTML += '<a class="action-website" href="' + s.website +
          '" target="_blank" rel="noopener">Website</a>'
      }
    }
    // Don't let action clicks also trigger card selection.
    actions.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function (e) { e.stopPropagation() })
    })

    node.addEventListener('click', function () { setActive(s.id, true) })
    node.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(s.id, true) }
    })
    return node
  }

  function setActive(id, fromCard) {
    activeId = id
    Array.prototype.forEach.call(listEl.children, function (c) {
      c.classList.toggle('is-active', c.dataset.id === id)
    })
    if (!id) return
    var store = STORES.find(function (s) { return s.id === id })
    if (!store) return
    if (fromCard) {
      if (hasMap) {
        map.flyTo([store.lat, store.lng], Math.max(map.getZoom(), 11), { duration: 0.6 })
        markers[id].openPopup()
      }
    } else {
      var el = listEl.querySelector('[data-id="' + id + '"]')
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }

  function provinceName(code) {
    return ({ NB: 'New Brunswick', ON: 'Ontario', AB: 'Alberta', BC: 'British Columbia',
      MB: 'Manitoba', NS: 'Nova Scotia', YT: 'Yukon' })[code] || code
  }

  // --- Origin / search ------------------------------------------------------
  var originMarker = null
  var hint = document.getElementById('hero-hint')

  function setOrigin(o, message) {
    origin = o
    if (hasMap) {
      if (originMarker) map.removeLayer(originMarker)
      originMarker = L.circleMarker([o.lat, o.lng], {
        radius: 9, color: '#1f4ed8', weight: 3, fillColor: '#3b82f6', fillOpacity: 0.9,
      }).addTo(map).bindPopup('You are here')
    }
    render()
    // On small screens the results live below the hero — bring them into view.
    if (window.matchMedia && window.matchMedia('(max-width: 900px)').matches) {
      var locator = document.getElementById('locator')
      if (locator) locator.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    var nearest = visibleStores()[0]
    if (nearest) {
      if (hasMap) {
        var bounds = L.latLngBounds([[o.lat, o.lng], [nearest.lat, nearest.lng]]).pad(0.4)
        map.fitBounds(bounds, { maxZoom: 11 })
      }
      hint.textContent = message + ' · Nearest: ' + nearest.name + ' (' + fmtDistance(nearest.distance) + ')'
    } else {
      if (hasMap) map.setView([o.lat, o.lng], 9)
      hint.textContent = message
    }
  }

  document.getElementById('search-form').addEventListener('submit', function (e) {
    e.preventDefault()
    var val = document.getElementById('search-input').value
    var geo = geocode(val)
    if (!geo) { hint.textContent = 'Couldn’t find “' + val.trim() + '”. Try a major city or the first part of a postal code.'; return }
    setOrigin(geo, 'Showing stores near ' + geo.label)
  })

  document.getElementById('locate-btn').addEventListener('click', function () {
    if (!navigator.geolocation) { hint.textContent = 'Location isn’t available in this browser — try searching instead.'; return }
    hint.textContent = 'Locating…'
    navigator.geolocation.getCurrentPosition(function (pos) {
      setOrigin({ lat: pos.coords.latitude, lng: pos.coords.longitude, label: 'your location' }, 'Showing stores near you')
    }, function () {
      hint.textContent = 'Couldn’t get your location. Please allow location access or search by city.'
    }, { enableHighAccuracy: true, timeout: 8000 })
  })

  // --- Filters --------------------------------------------------------------
  PRODUCTS.forEach(function (p) {
    var opt = document.createElement('option'); opt.value = p; opt.textContent = p
    document.getElementById('filter-product').appendChild(opt)
  })
  document.getElementById('filter-province').addEventListener('change', function (e) { filters.province = e.target.value; render() })
  document.getElementById('filter-product').addEventListener('change', function (e) { filters.product = e.target.value; render() })
  document.getElementById('filter-online').addEventListener('change', function (e) { filters.online = e.target.checked; render() })

  // --- Init -----------------------------------------------------------------
  render()
})()

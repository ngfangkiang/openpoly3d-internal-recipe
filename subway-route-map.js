// Asset: subway_route_map | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Illuminated freestanding transit kiosk with recessed 512px octilinear metro map, rear service bay, and day/night lighting.

export const meta = {
  id: 'subway_route_map',
  name: 'Subway Route Map',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'wayfinding_display', 'customizable_colorway'],
  sceneTags: ['subway', 'metro', 'transit', 'map', 'signage', 'kiosk', 'city', 'station'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the header crown for mounting beacons, cameras, or station sign toppers',
    front_entry: 'Floor-level front focal zone for placing transit cones, stanchions, or luggage props',
    slot_1: 'Front lower ledge or brochure shelf slot for small transit guides or handheld scanners'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_steel',
      options: ['metro_steel', 'tokyo_navy', 'heritage_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mapWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.20,
      max: 2.00,
      step: 0.08
    },
    hasCanopyLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBrochureShelf: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Steel Lightbox',
      values: { colorway: 'metro_steel', accentColor: '', mapWidth: 1.56, hasCanopyLight: true, hasBrochureShelf: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Platform Board',
      values: { colorway: 'tokyo_navy', accentColor: '', mapWidth: 1.20, hasCanopyLight: false, hasBrochureShelf: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Concourse Directory',
      values: { colorway: 'heritage_brass', accentColor: '', mapWidth: 2.00, hasCanopyLight: true, hasBrochureShelf: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Concourse Illuminated',
      values: { colorway: 'tokyo_navy', accentColor: '#00E5FF', mapWidth: 1.64, hasCanopyLight: true, hasBrochureShelf: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heritage Wide Information Board',
      values: { colorway: 'heritage_brass', accentColor: '#FF9E2C', mapWidth: 1.84, hasCanopyLight: false, hasBrochureShelf: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'subway_ticket_gate',
    'metro_platform_bench',
    'illuminated_exit_sign',
    'station_departure_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_steel', 'tokyo_navy', 'heritage_brass'], 'metro_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mapWidth = clamp(options.mapWidth, 1.20, 2.00, 1.56);
  const hasCanopyLight = options.hasCanopyLight !== undefined ? Boolean(options.hasCanopyLight) : true;
  const hasBrochureShelf = options.hasBrochureShelf !== undefined ? Boolean(options.hasBrochureShelf) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, mapWidth, hasCanopyLight, hasBrochureShelf, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    metro_steel:    { frame: '#3A4452', steel: '#B8C4D0', trim: '#D4A24C', plinth: '#4A525E', rubber: '#262B33', led: '#00E5FF', headerBg: '#1E293B', brochureA: '#E04852', brochureB: '#2F6FD6', brochureC: '#3B8C5A' },
    tokyo_navy:     { frame: '#24344D', steel: '#C2CDD8', trim: '#E0E7EF', plinth: '#394352', rubber: '#1F242C', led: '#38BDF8', headerBg: '#0F172A', brochureA: '#F59E0B', brochureB: '#10B981', brochureC: '#EC4899' },
    heritage_brass: { frame: '#2E463B', steel: '#8B959E', trim: '#D4A24C', plinth: '#544E46', rubber: '#2B2723', led: '#FF9E2C', headerBg: '#1D2F27', brochureA: '#C93B4B', brochureB: '#D4A24C', brochureC: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_steel;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const S = scaleVal;
  const cabW = mapWidth * S;
  const cabH = 1.18 * S;
  const cabD = 0.16 * S;
  const frameBorder = 0.068 * S;
  const recessDepth = 0.056 * S;
  const innerW = cabW - frameBorder * 2;
  const innerH = cabH - frameBorder * 2;
  const postW = 0.105 * S;
  const postD = 0.155 * S;
  const plinthH = 0.11 * S;
  const plinthW = 0.24 * S;
  const plinthD = 0.44 * S;
  const cabBotY = 0.78 * S;
  const cabCenterY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const headerH = 0.28 * S;
  const headerD = cabD + 0.045 * S;
  const headerCenterY = cabTopY + headerH * 0.5 - 0.012 * S;
  const totalTopY = cabTopY + headerH - 0.012 * S;
  const postX = cabW * 0.5 + postW * 0.5 - 0.018 * S;
  const postH = totalTopY - plinthH + 0.04 * S;
  const shelfY = cabBotY - 0.095 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, frameBorder, recessDepth, innerW, innerH,
    postW, postD, plinthH, plinthW, plinthD,
    cabBotY, cabCenterY, cabTopY, headerH, headerD, headerCenterY, totalTopY,
    postX, postH, shelfY
  });

  const matFrame = makeMat('mat_kiosk_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.38, metalness: 0.42, hdrMetalness: 0.72,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_kiosk_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matTrim = makeMat('mat_kiosk_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPlinth = makeMat('mat_kiosk_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.80, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_kiosk_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_kiosk_led', 'emissive_core', {
    color: ledHex, roughness: 0.18, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matBrochureA = makeMat('mat_brochure_a', 'cloth_accent', { color: pal.brochureA, roughness: 0.72, metalness: 0.02 });
  const matBrochureB = makeMat('mat_brochure_b', 'cloth_accent', { color: pal.brochureB, roughness: 0.72, metalness: 0.02 });
  const matBrochureC = makeMat('mat_brochure_c', 'cloth_accent', { color: pal.brochureC, roughness: 0.72, metalness: 0.02 });

  const matMapDecal = makeCanvasDecal('mat_subway_map_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6F4EC';
    ctx2d.fillRect(0, 0, w, h);

    // Subtle river band across lower-right
    ctx2d.strokeStyle = '#CBE7F5';
    ctx2d.lineWidth = 34;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.08, h * 0.82);
    ctx2d.quadraticCurveTo(w * 0.48, h * 0.66, w * 0.94, h * 0.76);
    ctx2d.stroke();

    // Subtle grid lines
    ctx2d.strokeStyle = '#E4E2D8';
    ctx2d.lineWidth = 1.5;
    for (let gx = 64; gx < w; gx += 64) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 64); ctx2d.lineTo(gx, h - 56); ctx2d.stroke();
    }
    for (let gy = 96; gy < h - 56; gy += 64) {
      ctx2d.beginPath(); ctx2d.moveTo(24, gy); ctx2d.lineTo(w - 24, gy); ctx2d.stroke();
    }

    // Top map title bar
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, 58);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO RAPID TRANSIT MAP', 24, 30, w - 120);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('ZONE 1-3', w - 22, 30, 100);

    // Line 4: Amber Loop (center ellipse)
    ctx2d.strokeStyle = '#F59E0B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.roundRect(w * 0.28, h * 0.28, w * 0.44, h * 0.36, 46);
    ctx2d.stroke();

    // Line 1: Red Central (west-east)
    ctx2d.strokeStyle = '#DC2626';
    ctx2d.lineWidth = 11;
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.08, h * 0.38);
    ctx2d.lineTo(w * 0.28, h * 0.38);
    ctx2d.lineTo(w * 0.40, h * 0.48);
    ctx2d.lineTo(w * 0.72, h * 0.48);
    ctx2d.lineTo(w * 0.84, h * 0.34);
    ctx2d.lineTo(w * 0.93, h * 0.34);
    ctx2d.stroke();

    // Line 2: Blue Harbour (north-south)
    ctx2d.strokeStyle = '#2563EB';
    ctx2d.lineWidth = 11;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.46, h * 0.16);
    ctx2d.lineTo(w * 0.46, h * 0.48);
    ctx2d.lineTo(w * 0.56, h * 0.64);
    ctx2d.lineTo(w * 0.56, h * 0.84);
    ctx2d.stroke();

    // Line 3: Green Park (SW to NE)
    ctx2d.strokeStyle = '#16A34A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.14, h * 0.76);
    ctx2d.lineTo(w * 0.32, h * 0.58);
    ctx2d.lineTo(w * 0.64, h * 0.28);
    ctx2d.lineTo(w * 0.88, h * 0.20);
    ctx2d.stroke();

    // Station nodes
    const stations = [
      [0.08, 0.38, false], [0.18, 0.38, false], [0.28, 0.38, true], [0.46, 0.48, true],
      [0.62, 0.48, false], [0.72, 0.48, true], [0.84, 0.34, false], [0.93, 0.34, false],
      [0.46, 0.16, false], [0.46, 0.28, true], [0.56, 0.64, true], [0.56, 0.84, false],
      [0.14, 0.76, false], [0.32, 0.58, true], [0.64, 0.28, true], [0.88, 0.20, false],
      [0.28, 0.52, false], [0.72, 0.36, false]
    ];
    for (const [sx, sy, isHub] of stations) {
      ctx2d.beginPath();
      ctx2d.arc(w * sx, h * sy, isHub ? 10 : 6, 0, Math.PI * 2);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fill();
      ctx2d.lineWidth = isHub ? 4 : 3;
      ctx2d.strokeStyle = '#1E293B';
      ctx2d.stroke();
    }

    // "YOU ARE HERE" pin on central hub
    ctx2d.beginPath();
    ctx2d.arc(w * 0.46, h * 0.48, 17, 0, Math.PI * 2);
    ctx2d.strokeStyle = '#EF4444';
    ctx2d.lineWidth = 4;
    ctx2d.stroke();
    ctx2d.fillStyle = '#EF4444';
    ctx2d.fillRect(w * 0.46 - 48, h * 0.48 + 22, 96, 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 11px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('YOU ARE HERE', w * 0.46, h * 0.48 + 32, 90);

    // Bottom legend bar
    ctx2d.fillStyle = '#E8E6DC';
    ctx2d.fillRect(0, h - 52, w, 52);
    const legend = [
      ['L1 CENTRAL', '#DC2626', 24],
      ['L2 HARBOUR', '#2563EB', 148],
      ['L3 PARK', '#16A34A', 274],
      ['L4 LOOP', '#F59E0B', 388]
    ];
    ctx2d.textAlign = 'left';
    ctx2d.font = 'bold 13px sans-serif';
    for (const [lbl, col, lx] of legend) {
      ctx2d.fillStyle = col;
      ctx2d.fillRect(lx, h - 34, 18, 12);
      ctx2d.fillStyle = '#1E293B';
      ctx2d.fillText(lbl, lx + 24, h - 27, 94);
    }
  }, {
    width: 512, height: 384, roughness: 0.24, metalness: 0.04, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.92 : 0.20,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.20,
    nightEmissive: '#F2FAFF', nightEmissiveIntensity: 0.92
  });

  const matHeaderDecal = makeCanvasDecal('mat_subway_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.headerBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2563EB';
    ctx2d.beginPath();
    ctx2d.arc(54, h * 0.5, 30, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('M', 54, h * 0.52, 46);
    ctx2d.textAlign = 'left';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('CENTRAL STATION', 102, h * 0.38, w - 124);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SUBWAY LINES 1 - 4  |  TRANSFERS', 102, h * 0.72, w - 124);
  }, {
    width: 512, height: 112, roughness: 0.28, metalness: 0.06, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.78 : 0.14,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14,
    nightEmissive: '#E6F4FF', nightEmissiveIntensity: 0.78
  });

  const matRearDecal = makeCanvasDecal('mat_subway_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#26303D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PLATFORMS 1-4  ->', w * 0.5, h * 0.36, w - 40);
    ctx2d.fillStyle = '#FACC15';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('<-  EXIT / TICKETS', w * 0.5, h * 0.70, w - 40);
  }, {
    width: 384, height: 128, roughness: 0.42, metalness: 0.04, transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_steel;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_kiosk_frame) matByName.mat_kiosk_frame.color.set(p.frame);
    if (matByName.mat_kiosk_steel) matByName.mat_kiosk_steel.color.set(p.steel);
    if (matByName.mat_kiosk_trim) matByName.mat_kiosk_trim.color.set(p.trim);
    if (matByName.mat_kiosk_plinth) matByName.mat_kiosk_plinth.color.set(p.plinth);
    if (matByName.mat_kiosk_rubber) matByName.mat_kiosk_rubber.color.set(p.rubber);
    if (matByName.mat_brochure_a) matByName.mat_brochure_a.color.set(p.brochureA);
    if (matByName.mat_brochure_b) matByName.mat_brochure_b.color.set(p.brochureB);
    if (matByName.mat_brochure_c) matByName.mat_brochure_c.color.set(p.brochureC);
    if (matByName.mat_kiosk_led) {
      matByName.mat_kiosk_led.color.set(lHex);
      setDayEmissive(matByName.mat_kiosk_led, lHex, 0.24);
      setNightEmissive(matByName.mat_kiosk_led, lHex, 1.35);
    }
    if (matByName.mat_subway_map_decal) {
      setDayEmissive(matByName.mat_subway_map_decal, '#FFFFFF', 0.20);
      setNightEmissive(matByName.mat_subway_map_decal, '#F2FAFF', 0.92);
    }
    if (matByName.mat_subway_header_decal) {
      setDayEmissive(matByName.mat_subway_header_decal, '#FFFFFF', 0.14);
      setNightEmissive(matByName.mat_subway_header_decal, '#E6F4FF', 0.78);
    }
  });

  // 1. Floor Plinths, Rubber Bumpers & Cross-Curb
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, { segments: 2, smoothness: smooth, taper: 0.90 }));
  const rubberCollarGeo = makeRoundedBox(L.plinthW + 0.022 * S, 0.028 * S, L.plinthD + 0.022 * S, 0.010 * S, { segments: 2, smoothness: smooth });
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.01 * S, 0], [0.11 * S, 0], [0.025 * S, 0.18 * S], [-0.01 * S, 0.18 * S]],
    0.028 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const rBolt = 0.012 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.014 * S, 6);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const px = sx * L.postX;
    const plinth = markNamedPart(makeMesh(`kiosk_plinth_${sideTag}`, plinthGeo, matPlinth));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const bumper = makeMesh(`kiosk_bumper_${sideTag}`, rubberCollarGeo, matRubber);
    bumper.position.set(px, 0.020 * S, 0);
    animGroup.add(bumper);

    for (const sz of [-1, 1]) {
      const gusset = makeMesh(`kiosk_gusset_${sideTag}_${sz > 0 ? 'f' : 'b'}`, gussetGeo, matFrame);
      gusset.position.set(px, L.plinthH - 0.010 * S, sz * (L.postD * 0.5 - 0.006 * S));
      if (sz < 0) gusset.rotation.y = Math.PI;
      animGroup.add(gusset);

      const bolt = makeMesh(`kiosk_anchor_bolt_${sideTag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(px, L.plinthH + 0.004 * S, sz * (L.plinthD * 0.38));
      animGroup.add(bolt);
    }
  }
  plinthGeo.dispose(); rubberCollarGeo.dispose(); gussetGeo.dispose(); boltGeo.dispose();

  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 - L.plinthW * 0.6, L.plinthH * 0.62, 0.14 * S, 0.014 * S, { segments: 2, smoothness: smooth }));
  const curbMesh = markNamedPart(makeMesh('kiosk_floor_curb', curbGeo, matPlinth));
  curbMesh.position.set(0, L.plinthH * 0.31, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  // 2. Twin Brushed-Steel Stanchions & Collars
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.022 * S, { segments: 2, smoothness: smooth }));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, 0.042 * S, L.postD + 0.024 * S, 0.010 * S, { segments: 2, smoothness: smooth }));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, 0.036 * S, L.postD + 0.018 * S, 0.012 * S, { segments: 2, smoothness: smooth, taper: 0.86 }));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const px = sx * L.postX;
    const post = markNamedPart(makeMesh(`kiosk_stanchion_${sideTag}`, postGeo, matSteel));
    post.position.set(px, L.plinthH - 0.02 * S + L.postH * 0.5, 0);
    animGroup.add(post);

    for (const [cIdx, cy] of [[1, L.cabBotY], [2, L.cabTopY]]) {
      const collar = makeMesh(`kiosk_collar_${sideTag}_${cIdx}`, collarGeo, matTrim);
      collar.position.set(px, cy, 0);
      animGroup.add(collar);
    }

    const postCap = makeMesh(`kiosk_post_cap_${sideTag}`, capGeo, matFrame);
    postCap.position.set(px, L.totalTopY + 0.016 * S, 0);
    animGroup.add(postCap);
  }
  postGeo.dispose(); collarGeo.dispose(); capGeo.dispose();

  // Lower cross-brace tie bar between stanchions
  const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.04 * S, 0.052 * S, 0.056 * S, 0.012 * S, { segments: 2, smoothness: smooth }));
  const braceMesh = markNamedPart(makeMesh('kiosk_lower_brace', braceGeo, matFrame));
  braceMesh.position.set(0, 0.42 * S, 0);
  animGroup.add(braceMesh);
  braceGeo.dispose();

  // 3. Hero Recessed Map Lightbox Cabinet + 512px Route Map + Clear Glass
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.frameBorder, L.recessDepth, 0.014 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('kiosk_map_cabinet', cabGeo, matFrame));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Opaque recessed display backing board + full-bleed 512px map decal
  const mapBackGeo = makeRoundedBox(L.innerW - 0.012 * S, L.innerH - 0.012 * S, 0.012 * S, 0.004 * S, { segments: 1, smoothness: 2.8 });
  const mapBackMesh = markNamedPart(makeMesh('kiosk_map_backing', mapBackGeo, matPlinth, false));
  mapBackMesh.position.set(0, L.cabCenterY, L.cabD * 0.5 - L.recessDepth + 0.008 * S);
  animGroup.add(mapBackMesh);
  mapBackGeo.dispose();

  mountSurfaceDecal('subway_map_graphic', mapBackMesh, matMapDecal, [L.innerW * 0.96, L.innerH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Recessed clear protective glass pane
  const glassGeo = makeRoundedBox(L.innerW - 0.006 * S, L.innerH - 0.006 * S, 0.006 * S, 0.002 * S, { segments: 1, smoothness: 3.0 });
  const glassMesh = markNamedPart(makeMesh('kiosk_front_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.cabCenterY, L.cabD * 0.5 - 0.014 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 4 Corner trim plates + chunky 1.5x rivets on front bezel
  const cornerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.064 * S, 0.016 * S, 0.008 * S, { segments: 1, smoothness: 3.0 }));
  const rRivet = 0.010 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cx = sx * (L.cabW * 0.5 - L.frameBorder * 0.48);
      const cy = L.cabCenterY + sy * (L.cabH * 0.5 - L.frameBorder * 0.48);
      const plate = makeMesh(`kiosk_corner_plate_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerPlateGeo, matTrim);
      plate.position.set(cx, cy, L.cabD * 0.5 + 0.005 * S);
      animGroup.add(plate);

      const rivet = makeMesh(`kiosk_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
      rivet.position.set(cx, cy, L.cabD * 0.5 + 0.014 * S);
      animGroup.add(rivet);
    }
  }
  cornerPlateGeo.dispose(); rivetGeo.dispose();

  // 4. Header Crown, Station Badge & Illuminated Line Accent Strip
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.06 * S, L.headerH, L.headerD, 0.020 * S, { segments: 2, smoothness: smooth }));
  const headerMesh = markNamedPart(makeMesh('kiosk_header_crown', headerGeo, matFrame));
  headerMesh.position.set(0, L.headerCenterY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  mountSurfaceDecal('kiosk_header_sign', headerMesh, matHeaderDecal, [(L.cabW - 0.08 * S), L.headerH * 0.72], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Thin top LED line strip embedded along top edge of header
  const ledStripGeo = makeRoundedBox(L.cabW - 0.04 * S, 0.022 * S, 0.018 * S, 0.006 * S, { segments: 1, smoothness: 2.8 });
  const ledStrip = markNamedPart(makeMesh('kiosk_header_led', ledStripGeo, matLed, false));
  ledStrip.position.set(0, L.totalTopY - 0.022 * S, L.headerD * 0.5 + 0.004 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // Top-down weather cap & twin roof status ribs
  const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.12 * S, 0.042 * S, L.headerD + 0.05 * S, 0.014 * S, { segments: 2, smoothness: smooth, taper: 0.92 }));
  const roofCap = markNamedPart(makeMesh('kiosk_roof_cap', roofCapGeo, matSteel));
  roofCap.position.set(0, L.totalTopY + 0.016 * S, 0);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  // 5. Back-3/4 Polish: Recessed Rear Service Panel, Louvers, Hinges, Lock, Rear Sign & Conduit
  const rearPanelW = L.cabW * 0.62;
  const rearPanelH = L.cabH * 0.56;
  const rearPanelGeo = makeRecessedPanel(rearPanelW, rearPanelH, 0.036 * S, 0.042 * S, 0.018 * S, 0.008 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('kiosk_rear_service_panel', rearPanelGeo, matSteel));
  rearPanel.position.set(0, L.cabCenterY - 0.14 * S, -L.cabD * 0.5 - 0.010 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  // Ventilation louvers inside rear panel
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearPanelW * 0.72, 0.018 * S, 0.018 * S, 0.004 * S, { segments: 1, smoothness: 2.8 }));
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`kiosk_rear_louver_${li + 1}`, louverGeo, matFrame);
    louver.position.set(0, L.cabCenterY - 0.04 * S - li * 0.055 * S, -L.cabD * 0.5 - 0.016 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // Rear service hinges + cam lock
  const hingeGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.068 * S, 8);
  for (const [hIdx, hy] of [[1, L.cabCenterY + 0.04 * S], [2, L.cabCenterY - 0.30 * S]]) {
    const hinge = makeMesh(`kiosk_rear_hinge_${hIdx}`, hingeGeo, matTrim);
    hinge.position.set(rearPanelW * 0.5 + 0.006 * S, hy, -L.cabD * 0.5 - 0.014 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  const rLock = 0.016 * S;
  const lockCyl = makeMesh('kiosk_rear_lock', new THREE.CylinderGeometry(rLock, rLock, 0.022 * S, 10), matTrim);
  lockCyl.rotation.x = Math.PI * 0.5;
  lockCyl.position.set(-rearPanelW * 0.42, L.cabCenterY - 0.14 * S, -L.cabD * 0.5 - 0.022 * S);
  animGroup.add(lockCyl);

  // Rear directional wayfinding placard above service panel
  const rearSignPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.78, 0.24 * S, 0.020 * S, 0.008 * S, { segments: 1, smoothness: 2.8 }));
  const rearSignPlate = markNamedPart(makeMesh('kiosk_rear_sign_plate', rearSignPlateGeo, matFrame));
  rearSignPlate.position.set(0, L.cabTopY - 0.16 * S, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(rearSignPlate);
  rearSignPlateGeo.dispose();

  mountSurfaceDecal('kiosk_rear_wayfinding', rearSignPlate, matRearDecal, [L.cabW * 0.72, 0.20 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Electrical conduit pipe dropping from rear cabinet into floor curb
  const rConduit = 0.018 * S;
  const conduitPts = [
    [-L.cabW * 0.28, L.cabBotY + 0.12 * S, -L.cabD * 0.5 + 0.018 * S],
    [-L.cabW * 0.28, L.cabBotY + 0.08 * S, -L.cabD * 0.5 - 0.048 * S],
    [-L.cabW * 0.28, L.plinthH * 0.65, -L.cabD * 0.5 - 0.048 * S],
    [-L.cabW * 0.28, L.plinthH * 0.35, -0.02 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, rConduit, 14, 8);
  const conduitMesh = markNamedPart(makeMesh('kiosk_rear_conduit', conduitGeo, matSteel));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 6. Optional Structure Knob A: Cantilevered Overhead Canopy Light Hood
  if (hasCanopyLight) {
    const hoodD = 0.34 * S;
    const hoodY = L.totalTopY + 0.008 * S;
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.08 * S, 0.056 * S, hoodD, 0.016 * S, { segments: 2, smoothness: smooth, taper: 0.90 }));
    const hoodMesh = markNamedPart(makeMesh('kiosk_canopy_hood', hoodGeo, matFrame));
    hoodMesh.position.set(0, hoodY, L.headerD * 0.5 + hoodD * 0.5 - 0.03 * S);
    hoodMesh.rotation.x = 0.08;
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const downlightGeo = makeRoundedBox(L.cabW - 0.14 * S, 0.018 * S, 0.052 * S, 0.006 * S, { segments: 1, smoothness: 2.8 });
    const downlight = markNamedPart(makeMesh('kiosk_canopy_led_bar', downlightGeo, matLed, false));
    downlight.position.set(0, hoodY - 0.026 * S, L.headerD * 0.5 + hoodD * 0.55 - 0.02 * S);
    animGroup.add(downlight);
    downlightGeo.dispose();

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const sxPos = sx * (L.cabW * 0.42);
      makeStrutBetween(
        `kiosk_canopy_strut_${sideTag}`,
        [sxPos, L.cabTopY + 0.02 * S, L.headerD * 0.5 - 0.01 * S],
        [sxPos, hoodY - 0.012 * S, L.headerD * 0.5 + hoodD - 0.06 * S],
        0.014 * S,
        matTrim,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // 7. Optional Structure Knob B: Front Transit Brochure Shelf & Tactile Braille Bar
  if (hasBrochureShelf) {
    const shelfW = L.cabW * 0.76;
    const shelfD = 0.22 * S;
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.034 * S, shelfD, 0.010 * S, { segments: 2, smoothness: smooth }));
    const shelfMesh = markNamedPart(makeMesh('kiosk_brochure_shelf', shelfGeo, matSteel));
    shelfMesh.position.set(0, L.shelfY, L.cabD * 0.5 + shelfD * 0.5 - 0.014 * S);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    // Front lip rail to retain pocket maps
    const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW - 0.02 * S, 0.036 * S, 0.016 * S, 0.005 * S, { segments: 1, smoothness: 2.8 }));
    const lipMesh = makeMesh('kiosk_shelf_lip', lipGeo, matTrim);
    lipMesh.position.set(0, L.shelfY + 0.024 * S, L.cabD * 0.5 + shelfD - 0.022 * S);
    animGroup.add(lipMesh);
    lipGeo.dispose();

    // Twin diagonal shelf support brackets
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const bx = sx * (shelfW * 0.36);
      makeStrutBetween(
        `kiosk_shelf_bracket_${sideTag}`,
        [bx, L.shelfY - 0.14 * S, L.cabD * 0.5 - 0.02 * S],
        [bx, L.shelfY - 0.010 * S, L.cabD * 0.5 + shelfD * 0.72],
        0.014 * S,
        matFrame,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // 3 Stacks of colorful pocket subway maps resting on shelf
    const stackGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.14 * S, 0.004 * S, { segments: 1, smoothness: 2.8 });
    const stacks = [
      ['a', -shelfW * 0.28, 0.04, matBrochureA],
      ['b', -shelfW * 0.11, -0.03, matBrochureB],
      ['c', shelfW * 0.06, 0.02, matBrochureC]
    ];
    for (const [tag, xPos, yaw, matStack] of stacks) {
      const stack = makeMesh(`kiosk_brochure_stack_${tag}`, stackGeo, matStack);
      stack.position.set(xPos, L.shelfY + 0.026 * S, L.cabD * 0.5 + shelfD * 0.44);
      stack.rotation.y = yaw;
      animGroup.add(stack);
    }
    stackGeo.dispose();

    // Tactile braille legend plaque on right side of shelf
    const brailleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.016 * S, 0.12 * S, 0.004 * S, { segments: 1, smoothness: 2.8 }));
    const braillePlaque = makeMesh('kiosk_braille_plaque', brailleGeo, matTrim);
    braillePlaque.position.set(shelfW * 0.28, L.shelfY + 0.022 * S, L.cabD * 0.5 + shelfD * 0.48);
    braillePlaque.rotation.x = 0.14;
    animGroup.add(braillePlaque);
    brailleGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.totalTopY + 0.036 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.35 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, hasBrochureShelf ? L.shelfY + 0.02 * S : L.cabBotY, L.cabD * 0.5 + (hasBrochureShelf ? 0.11 * S : 0.04 * S)], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_subway_route_map',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}
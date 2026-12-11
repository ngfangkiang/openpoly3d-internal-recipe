// Asset: railway_ticket_machine | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Stylized floor-standing railway ticket kiosk with hinged service bay, ticket flap & backlit signage.

export const meta = {
  id: 'railway_ticket_machine',
  name: 'Railway Ticket Machine',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_kiosk', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['railway', 'station', 'metro', 'ticket', 'kiosk', 'transit', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of kiosk crown for status beacon, CCTV dome, or station prop',
    interior_socket: 'Inside lower service bay for thermal ticket roll or cash cassette pickup',
    slot_1: 'Recessed ticket dispenser tray for printed rail ticket or smartcard pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_blue',
      options: ['metro_blue', 'heritage_crimson', 'commuter_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.72,
      max: 1.06,
      step: 0.02
    },
    hasRainCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Express Kiosk',
      values: { colorway: 'metro_blue', accentColor: '', kioskWidth: 0.86, hasRainCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Platform Terminal',
      values: { colorway: 'commuter_green', accentColor: '', kioskWidth: 0.72, hasRainCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Heritage Terminal',
      values: { colorway: 'heritage_crimson', accentColor: '', kioskWidth: 1.06, hasRainCanopy: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Concourse Kiosk',
      values: { colorway: 'metro_blue', accentColor: '#00E5FF', kioskWidth: 0.90, hasRainCanopy: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Service Heritage Unit',
      values: { colorway: 'heritage_crimson', accentColor: '#FF9E2C', kioskWidth: 0.82, hasRainCanopy: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'station_departure_board',
    'metro_turnstile_gate',
    'platform_waiting_bench',
    'railway_platform_clock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_blue', 'heritage_crimson', 'commuter_green'], 'metro_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskWidth = clamp(options.kioskWidth, 0.72, 1.06, 0.86);
  const hasRainCanopy = options.hasRainCanopy !== undefined ? Boolean(options.hasRainCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, kioskWidth, hasRainCanopy, openAmount, nightMode, scale: scaleVal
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
    metro_blue:       { body: '#2F6FD6', trim: '#2E3540', steel: '#B8C4D0', plinth: '#525964', brass: '#D4A24C', accent: '#00E5FF', signBg: '#16356B' },
    heritage_crimson: { body: '#B53844', trim: '#322B29', steel: '#C2C7CC', plinth: '#5B5956', brass: '#E0AE52', accent: '#FF9E2C', signBg: '#5C1821' },
    commuter_green:   { body: '#2E7D54', trim: '#2B3633', steel: '#BAC5C2', plinth: '#545C5A', brass: '#D4A24C', accent: '#56E39F', signBg: '#16452E' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_blue;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const W = kioskWidth * S;
  const D = 0.54 * S;
  const plinthH = 0.12 * S;
  const lowerH = 0.66 * S;
  const upperH = 0.90 * S;
  const headerH = 0.24 * S;
  const lowerTopY = plinthH + lowerH;
  const upperTopY = lowerTopY + upperH;
  const totalH = upperTopY + headerH;
  const bayBorder = 0.052 * S;
  const doorW = W - bayBorder * 2 - 0.012 * S;
  const doorH = lowerH - bayBorder * 2 - 0.012 * S;
  const doorThick = 0.032 * S;
  const fasciaW = W - 0.072 * S;
  const fasciaH = upperH - 0.085 * S;
  const fasciaD = 0.056 * S;
  const fasciaZ = D * 0.5 + 0.012 * S;
  const screenW = fasciaW * 0.54;
  const screenH = fasciaH * 0.44;
  const screenCenterX = -fasciaW * 0.14;
  const screenCenterY = lowerTopY + upperH * 0.64;
  const trayW = fasciaW * 0.56;
  const trayH = 0.15 * S;
  const trayCenterX = -fasciaW * 0.12;
  const trayCenterY = lowerTopY + upperH * 0.19;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, W, D, plinthH, lowerH, upperH, headerH,
    lowerTopY, upperTopY, totalH, bayBorder,
    doorW, doorH, doorThick,
    fasciaW, fasciaH, fasciaD, fasciaZ,
    screenW, screenH, screenCenterX, screenCenterY,
    trayW, trayH, trayCenterX, trayCenterY, smooth
  });

  const matBody = makeMat('mat_kiosk_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_kiosk_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.10, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_kiosk_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_kiosk_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPlinth = makeMat('mat_kiosk_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matPaper = makeMat('mat_kiosk_paper', 'cloth_accent', {
    color: '#FFF6E5', roughness: 0.82, metalness: 0.0
  });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matAccent = makeMat('mat_kiosk_accent', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_kiosk_screen_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1E34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E5BB8';
    ctx2d.fillRect(0, 0, w, h * 0.20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('RAIL TICKETS', 22, h * 0.135, w - 140);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('LINE 1-4', w - 20, h * 0.135, 115);

    const tiles = [
      { label: 'SINGLE', price: '$3.50', x: 22, y: h * 0.26, col: '#2D88E6' },
      { label: 'RETURN', price: '$6.20', x: w * 0.52, y: h * 0.26, col: '#2A9D8F' },
      { label: 'DAY PASS', price: '$9.00', x: 22, y: h * 0.56, col: '#E76F51' },
      { label: 'TOP UP', price: 'CARD', x: w * 0.52, y: h * 0.56, col: '#D4A24C' }
    ];
    for (const t of tiles) {
      ctx2d.fillStyle = t.col;
      ctx2d.fillRect(t.x, t.y, w * 0.44, h * 0.24);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(t.label, t.x + 14, t.y + 38, w * 0.38);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText(t.price, t.x + 14, t.y + 76, w * 0.38);
    }
    ctx2d.fillStyle = '#1A2D4A';
    ctx2d.fillRect(22, h * 0.85, w - 44, h * 0.10);
    ctx2d.fillStyle = '#A8E6FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP CARD OR INSERT COINS', w * 0.5, h * 0.915, w - 64);
  }, {
    width: 512, height: 384, roughness: 0.22, metalness: 0.05,
    transparent: false,
    dayEmissive: '#B8E4FF', dayEmissiveIntensity: 0.32,
    nightEmissive: '#D6F2FF', nightEmissiveIntensity: 1.10
  });

  const matHeaderDecal = makeCanvasDecal('mat_kiosk_header_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(34, 34, 62, 60);
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(42, 42, 46, 26);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.beginPath();
    ctx2d.arc(48, 82, 6, 0, Math.PI * 2);
    ctx2d.arc(82, 82, 6, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 50px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('TICKETS', 116, 82, w - 144);
  }, {
    width: 512, height: 128, roughness: 0.24, metalness: 0.06,
    transparent: false,
    dayEmissive: '#E0F2FF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matMapDecal = makeCanvasDecal('mat_kiosk_route_map', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2D40';
    ctx2d.fillRect(0, 0, w, 58);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('METRO MAP', w * 0.5, 38, w - 24);

    const lines = [
      { col: '#2F6FD6', pts: [[36, 95], [118, 175], [118, 340], [208, 430]] },
      { col: '#C93B4B', pts: [[212, 102], [118, 175], [118, 285], [44, 390]] },
      { col: '#3B8C5A', pts: [[32, 245], [224, 245]] }
    ];
    for (const ln of lines) {
      ctx2d.strokeStyle = ln.col;
      ctx2d.lineWidth = 10;
      ctx2d.lineCap = 'round';
      ctx2d.lineJoin = 'round';
      ctx2d.beginPath();
      ln.pts.forEach(([px, py], i) => (i === 0 ? ctx2d.moveTo(px, py) : ctx2d.lineTo(px, py)));
      ctx2d.stroke();
      for (const [px, py] of ln.pts) {
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.arc(px, py, 9, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#1E2D40';
        ctx2d.lineWidth = 3;
        ctx2d.stroke();
      }
    }
    ctx2d.fillStyle = '#3A4554';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ZONE 1-3 EXPRESS', w * 0.5, h - 22, w - 24);
  }, {
    width: 256, height: 512, roughness: 0.30, metalness: 0.04,
    transparent: false,
    dayEmissive: '#EEF6FF', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_kiosk_body) matByName.mat_kiosk_body.color.set(p.body);
    if (matByName.mat_kiosk_trim) matByName.mat_kiosk_trim.color.set(p.trim);
    if (matByName.mat_kiosk_steel) matByName.mat_kiosk_steel.color.set(p.steel);
    if (matByName.mat_kiosk_plinth) matByName.mat_kiosk_plinth.color.set(p.plinth);
    if (matByName.mat_kiosk_brass) matByName.mat_kiosk_brass.color.set(p.brass);
    if (matByName.mat_kiosk_accent) {
      matByName.mat_kiosk_accent.color.set(gHex);
      setDayEmissive(matByName.mat_kiosk_accent, gHex, 0.22);
      setNightEmissive(matByName.mat_kiosk_accent, gHex, 1.45);
    }
    if (matByName.mat_kiosk_screen_ui) {
      setDayEmissive(matByName.mat_kiosk_screen_ui, '#B8E4FF', 0.32);
      setNightEmissive(matByName.mat_kiosk_screen_ui, '#D6F2FF', 1.10);
    }
    if (matByName.mat_kiosk_header_sign) {
      setDayEmissive(matByName.mat_kiosk_header_sign, '#E0F2FF', 0.24);
      setNightEmissive(matByName.mat_kiosk_header_sign, '#FFFFFF', 1.15);
    }
    if (matByName.mat_kiosk_route_map) {
      setDayEmissive(matByName.mat_kiosk_route_map, '#EEF6FF', 0.14);
      setNightEmissive(matByName.mat_kiosk_route_map, '#FFFFFF', 0.85);
    }
  });

  // 1. Ground Plinth & Corner Anchor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.056 * S, L.plinthH, L.D + 0.056 * S, 0.022 * S, 2, 2.4, 0.96));
  const plinthMesh = markNamedPart(makeMesh('kiosk_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const gasketGeo = makeRoundedBox(L.W + 0.016 * S, 0.020 * S, L.D + 0.016 * S, 0.008 * S, 1, 2.5);
  const gasketMesh = makeMesh('kiosk_base_gasket', gasketGeo, matTrim);
  gasketMesh.position.set(0, L.plinthH + 0.004 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const rBolt = 0.012 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.15, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.W * 0.5 + 0.010 * S), L.plinthH + 0.006 * S, sz * (L.D * 0.5 + 0.010 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Lower Service Cabinet (True Hollow Recessed Bay) + Interior Ticket Roll & Vault
  const lowerBayGeo = makeRecessedPanel(L.W, L.lowerH, L.D, L.bayBorder, 0.24 * S, 0.018 * S, { face: '+z' });
  const lowerBayMesh = markNamedPart(makeMesh('kiosk_lower_cabinet', lowerBayGeo, matBody));
  lowerBayMesh.position.set(0, L.plinthH + L.lowerH * 0.5, 0);
  animGroup.add(lowerBayMesh);
  lowerBayGeo.dispose();

  const shelfGeo = makeRoundedBox(L.W - L.bayBorder * 2.1, 0.022 * S, 0.20 * S, 0.005 * S, 1, 2.5);
  const shelfMesh = makeMesh('service_bay_shelf', shelfGeo, matTrim);
  shelfMesh.position.set(0, L.plinthH + L.lowerH * 0.46, L.D * 0.5 - 0.13 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const rRoll = 0.082 * S;
  const rollGeo = makeLatheProfile([
    [0, -0.055 * S], [rRoll, -0.055 * S], [rRoll, 0.055 * S], [0, 0.055 * S]
  ], 16);
  const rollMesh = markNamedPart(makeMesh('service_ticket_roll', rollGeo, matPaper));
  rollMesh.rotation.z = Math.PI * 0.5;
  rollMesh.position.set(-L.W * 0.17, L.plinthH + L.lowerH * 0.65, L.D * 0.5 - 0.12 * S);
  animGroup.add(rollMesh);
  rollGeo.dispose();

  const vaultGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.34, L.lowerH * 0.34, 0.16 * S, 0.014 * S, 1, 2.6));
  const vaultMesh = markNamedPart(makeMesh('service_cash_vault', vaultGeo, matSteel));
  vaultMesh.position.set(L.W * 0.16, L.plinthH + L.lowerH * 0.25, L.D * 0.5 - 0.13 * S);
  animGroup.add(vaultMesh);
  vaultGeo.dispose();

  const vaultHandleGeo = makeRoundedBox(0.08 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.5);
  const vaultHandle = makeMesh('service_vault_handle', vaultHandleGeo, matBrass);
  vaultHandle.position.set(L.W * 0.16, L.plinthH + L.lowerH * 0.25, L.D * 0.5 - 0.044 * S);
  animGroup.add(vaultHandle);
  vaultHandleGeo.dispose();

  // 3. Hinged Service Door (door_l_pivot on -X edge, swings outward toward +Z)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -L.W * 0.5 + L.bayBorder,
    L.plinthH + L.lowerH * 0.5,
    L.D * 0.5 - 0.008 * S
  ], {
    role: 'service_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_offset', { rot: [0, -openAmount * 1.42, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.012 * S, 2, 2.4));
  const doorMesh = markNamedPart(makeMesh('kiosk_service_door', doorGeo, matTrim));
  doorMesh.position.set(L.doorW * 0.5 + 0.006 * S, 0, L.doorThick * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const doorPanelGeo = makeRoundedBox(L.doorW * 0.82, L.doorH * 0.78, 0.014 * S, 0.006 * S, 1, 2.5);
  const doorPanel = makeMesh('service_door_inset_plate', doorPanelGeo, matBody);
  doorPanel.position.set(L.doorW * 0.5 + 0.006 * S, 0, L.doorThick + 0.003 * S);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  const rHinge = 0.012 * S;
  const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.056 * S, 8);
  for (const [hi, hy] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const hinge = makeMesh(`service_door_hinge_${hi}`, hingeGeo, matSteel);
    hinge.position.set(0.004 * S, hy, L.doorThick * 0.5 + 0.006 * S);
    doorOffset.add(hinge);
  }
  hingeGeo.dispose();

  const lockBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.095 * S, 0.022 * S, 0.008 * S, 1, 2.6));
  const lockBezel = makeMesh('service_door_lock_bezel', lockBezelGeo, matSteel);
  lockBezel.position.set(L.doorW - 0.052 * S, 0.02 * S, L.doorThick + 0.012 * S);
  doorOffset.add(lockBezel);
  lockBezelGeo.dispose();

  const lockCylGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 10);
  const lockCyl = makeMesh('service_door_lock_cyl', lockCylGeo, matBrass);
  lockCyl.rotation.x = Math.PI * 0.5;
  lockCyl.position.set(L.doorW - 0.052 * S, 0.02 * S, L.doorThick + 0.022 * S);
  doorOffset.add(lockCyl);
  lockCylGeo.dispose();

  // 4. Upper Interactive Console Housing & Brushed Steel Fascia
  const upperBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.016 * S, L.upperH, L.D + 0.016 * S, 0.036 * S, 2, L.smooth));
  const upperBodyMesh = markNamedPart(makeMesh('kiosk_upper_housing', upperBodyGeo, matBody));
  upperBodyMesh.position.set(0, L.lowerTopY + L.upperH * 0.5, 0);
  animGroup.add(upperBodyMesh);
  upperBodyGeo.dispose();

  const beltTrimGeo = makeRoundedBox(L.W + 0.036 * S, 0.034 * S, L.D + 0.036 * S, 0.012 * S, 1, 2.5);
  const beltTrim = makeMesh('kiosk_waist_trim', beltTrimGeo, matTrim);
  beltTrim.position.set(0, L.lowerTopY, 0);
  animGroup.add(beltTrim);
  beltTrimGeo.dispose();

  const fasciaGeo = makeRecessedPanel(L.fasciaW, L.fasciaH, L.fasciaD, 0.034 * S, 0.026 * S, 0.012 * S, { face: '+z' });
  const fasciaMesh = markNamedPart(makeMesh('kiosk_front_fascia', fasciaGeo, matSteel));
  fasciaMesh.position.set(0, L.lowerTopY + L.upperH * 0.5, L.fasciaZ + L.fasciaD * 0.5 - 0.008 * S);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  // Side Bumper Rails (Left & Right)
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.upperH * 0.86, 0.072 * S, 0.012 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`kiosk_side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matTrim);
    bumper.position.set(sx * (L.W * 0.5 + 0.012 * S), L.lowerTopY + L.upperH * 0.5, L.D * 0.28);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // 5. Touchscreen Display + Glass Cover
  const screenPlateGeo = makeRoundedBox(L.screenW + 0.024 * S, L.screenH + 0.024 * S, 0.024 * S, 0.008 * S, 1, 2.5);
  const screenPlate = markNamedPart(makeMesh('kiosk_screen_frame', screenPlateGeo, matTrim));
  screenPlate.position.set(L.screenCenterX, L.screenCenterY, L.fasciaZ + 0.024 * S);
  animGroup.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('kiosk_screen_display', screenPlate, matScreenDecal, [L.screenW, L.screenH], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(L.screenW + 0.006 * S, L.screenH + 0.006 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  const screenGlass = makeMesh('kiosk_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(L.screenCenterX, L.screenCenterY, L.fasciaZ + 0.044 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // 6. Payment Cluster (NFC Tap Pad, Card Slot, PIN Keypad, Coin/Bill Slots)
  const payX = L.fasciaW * 0.30;
  const nfcPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.028 * S, 0.014 * S, 2, 2.4));
  const nfcPad = markNamedPart(makeMesh('kiosk_nfc_pad', nfcPadGeo, matTrim));
  nfcPad.position.set(payX, L.lowerTopY + L.upperH * 0.74, L.fasciaZ + 0.026 * S);
  animGroup.add(nfcPad);
  nfcPadGeo.dispose();

  const nfcRingGeo = new THREE.TorusGeometry(0.042 * S, 0.007 * S, 8, 18);
  const nfcRing = makeMesh('kiosk_nfc_ring', nfcRingGeo, matAccent, false);
  nfcRing.position.set(payX, L.lowerTopY + L.upperH * 0.74, L.fasciaZ + 0.042 * S);
  animGroup.add(nfcRing);
  nfcRingGeo.dispose();

  const cardMouthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.036 * S], [0.068 * S, 0.036 * S], [0.058 * S, -0.036 * S], [-0.058 * S, -0.036 * S]],
    0.032 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const cardMouth = markNamedPart(makeMesh('kiosk_card_reader', cardMouthGeo, matTrim));
  cardMouth.position.set(payX, L.lowerTopY + L.upperH * 0.54, L.fasciaZ + 0.026 * S);
  animGroup.add(cardMouth);
  cardMouthGeo.dispose();

  const cardSlotLipGeo = makeRoundedBox(0.088 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  const cardSlotLip = makeMesh('kiosk_card_slot_led', cardSlotLipGeo, matAccent, false);
  cardSlotLip.position.set(payX, L.lowerTopY + L.upperH * 0.54 + 0.014 * S, L.fasciaZ + 0.044 * S);
  animGroup.add(cardSlotLip);
  cardSlotLipGeo.dispose();

  const keypadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.032 * S, 0.012 * S, 1, 2.5));
  const keypad = markNamedPart(makeMesh('kiosk_pin_keypad', keypadGeo, matTrim));
  keypad.position.set(payX, L.lowerTopY + L.upperH * 0.34, L.fasciaZ + 0.028 * S);
  keypad.rotation.x = -0.18;
  animGroup.add(keypad);
  keypadGeo.dispose();

  const keyBtnGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const btn = makeMesh(`kiosk_key_${row}_${col}`, keyBtnGeo, matSteel);
      btn.position.set(
        payX + (col - 1) * 0.036 * S,
        L.lowerTopY + L.upperH * 0.34 + (1 - row) * 0.034 * S,
        L.fasciaZ + 0.044 * S
      );
      btn.rotation.x = -0.18;
      animGroup.add(btn);
    }
  }
  keyBtnGeo.dispose();

  const coinBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.11 * S, 0.026 * S, 0.010 * S, 1, 2.5));
  const coinBezel = makeMesh('kiosk_coin_acceptor', coinBezelGeo, matBrass);
  coinBezel.position.set(payX, L.lowerTopY + L.upperH * 0.16, L.fasciaZ + 0.026 * S);
  animGroup.add(coinBezel);
  coinBezelGeo.dispose();

  // 7. Recessed Ticket Pickup Bay + Printed Ticket + Articulated Protective Flap
  const trayBayGeo = makeRecessedPanel(L.trayW, L.trayH, 0.085 * S, 0.024 * S, 0.068 * S, 0.008 * S, { face: '+z' });
  const trayBayMesh = markNamedPart(makeMesh('kiosk_ticket_tray', trayBayGeo, matTrim));
  trayBayMesh.position.set(L.trayCenterX, L.trayCenterY, L.fasciaZ + 0.016 * S);
  animGroup.add(trayBayMesh);
  trayBayGeo.dispose();

  const ticketStubGeo = makeRoundedBox(0.095 * S, 0.006 * S, 0.056 * S, 0.002 * S, 1, 2.5);
  const ticketStub = makeMesh('kiosk_printed_ticket', ticketStubGeo, matPaper);
  ticketStub.position.set(L.trayCenterX, L.trayCenterY - L.trayH * 0.28, L.fasciaZ + 0.028 * S);
  ticketStub.rotation.y = 0.14;
  animGroup.add(ticketStub);
  ticketStubGeo.dispose();

  const trayLedGeo = makeRoundedBox(L.trayW * 0.72, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const trayLed = makeMesh('kiosk_tray_light', trayLedGeo, matAccent, false);
  trayLed.position.set(L.trayCenterX, L.trayCenterY + L.trayH * 0.30, L.fasciaZ + 0.024 * S);
  animGroup.add(trayLed);
  trayLedGeo.dispose();

  const flapPivot = markNamedPart(mountPivotAtLocal('ticket_flap_pivot', animGroup, [
    L.trayCenterX,
    L.trayCenterY + L.trayH * 0.36,
    L.fasciaZ + 0.054 * S
  ], {
    role: 'dispenser_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount
  }));
  const flapOffset = makeOffsetGroup(flapPivot, 'ticket_flap_offset', { rot: [-openAmount * 0.95, 0, 0] });

  const flapGeo = makeRoundedBox(L.trayW - 0.052 * S, L.trayH * 0.68, 0.012 * S, 0.004 * S, 1, 2.5);
  const flapMesh = makeMesh('kiosk_ticket_flap', flapGeo, matGlass, false);
  flapMesh.position.set(0, -L.trayH * 0.34, 0);
  flapOffset.add(flapMesh);
  flapGeo.dispose();

  const flapBarGeo = makeRoundedBox(L.trayW - 0.060 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  const flapBar = makeMesh('kiosk_flap_handle', flapBarGeo, matSteel);
  flapBar.position.set(0, -L.trayH * 0.64, 0.004 * S);
  flapOffset.add(flapBar);
  flapBarGeo.dispose();

  // 8. Illuminated Header Lightbox (Front & Rear Signs + Side Status Pills)
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.030 * S, L.headerH, L.D + 0.030 * S, 0.032 * S, 2, 2.35));
  const headerMesh = markNamedPart(makeMesh('kiosk_header_lightbox', headerGeo, matTrim));
  headerMesh.position.set(0, L.upperTopY + L.headerH * 0.5, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  mountSurfaceDecal('kiosk_header_sign_front', headerMesh, matHeaderDecal, [L.W * 0.88, L.headerH * 0.72], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('kiosk_header_sign_back', headerMesh, matHeaderDecal, [L.W * 0.88, L.headerH * 0.72], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const sideLedGeo = makeRoundedBox(0.016 * S, L.headerH * 0.56, 0.048 * S, 0.006 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const sideLed = makeMesh(`kiosk_header_led_${sx > 0 ? 'l' : 'r'}`, sideLedGeo, matAccent, false);
    sideLed.position.set(sx * (L.W * 0.5 + 0.018 * S), L.upperTopY + L.headerH * 0.5, L.D * 0.20);
    animGroup.add(sideLed);
  }
  sideLedGeo.dispose();

  // 9. Roof Telematics Dome & Drainage Rails (Top-Down Polish)
  const rDome = 0.068 * S;
  const domeGeo = makeLatheProfile([
    [0, 0], [rDome, 0], [rDome * 0.96, 0.028 * S], [rDome * 0.65, 0.056 * S], [0, 0.064 * S]
  ], 16);
  const domeMesh = markNamedPart(makeMesh('kiosk_roof_dome', domeGeo, matSteel));
  domeMesh.position.set(-L.W * 0.24, L.totalH - 0.006 * S, -L.D * 0.14);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const railGeo = makeRoundedBox(0.028 * S, 0.024 * S, L.D * 0.84, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`kiosk_roof_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matTrim);
    rail.position.set(sx * (L.W * 0.42), L.totalH + 0.008 * S, 0);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // 10. Back-3/4 Polish (Rear Inspection Hatch, Cooling Vents & Power Conduit)
  const rearHatchGeo = makeRecessedPanel(L.W * 0.72, L.upperH * 0.56, 0.036 * S, 0.026 * S, 0.016 * S, 0.008 * S, { face: '-z' });
  const rearHatch = markNamedPart(makeMesh('kiosk_rear_hatch', rearHatchGeo, matSteel));
  rearHatch.position.set(0, L.lowerTopY + L.upperH * 0.52, -L.D * 0.5 - 0.014 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const ventGeo = makeRoundedBox(L.W * 0.56, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5);
  for (let vi = 0; vi < 4; vi++) {
    const vent = makeMesh(`kiosk_rear_vent_${vi + 1}`, ventGeo, matTrim);
    vent.position.set(0, L.plinthH + L.lowerH * 0.36 + vi * 0.056 * S, -L.D * 0.5 - 0.012 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const conduitBoxGeo = makeRoundedBox(0.11 * S, 0.12 * S, 0.055 * S, 0.010 * S, 1, 2.5);
  const conduitBox = makeMesh('kiosk_rear_conduit_box', conduitBoxGeo, matTrim);
  conduitBox.position.set(L.W * 0.24, L.plinthH + 0.14 * S, -L.D * 0.5 - 0.022 * S);
  animGroup.add(conduitBox);
  conduitBoxGeo.dispose();

  const cableGeo = makeTaperedTube([
    [L.W * 0.24, L.plinthH + 0.10 * S, -L.D * 0.5 - 0.030 * S],
    [L.W * 0.24, L.plinthH * 0.72, -L.D * 0.5 - 0.060 * S],
    [L.W * 0.24, L.plinthH * 0.35, -L.D * 0.5 - 0.018 * S]
  ], 0.014 * S, 10, 8);
  const cableMesh = makeMesh('kiosk_power_conduit', cableGeo, matSteel);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // 11. Structure Knob: Cantilevered Rain Canopy + Asymmetric Side Route Map Lightbox
  if (hasRainCanopy) {
    const hoodProfile = [
      [-L.D * 0.42, 0.0],
      [L.D * 0.50 + 0.34 * S, -0.055 * S],
      [L.D * 0.50 + 0.36 * S, 0.026 * S],
      [L.D * 0.42, 0.095 * S],
      [-L.D * 0.42, 0.072 * S]
    ];
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      hoodProfile, L.W + 0.10 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }
    ));
    const hoodMesh = markNamedPart(makeMesh('kiosk_rain_canopy', hoodGeo, matBody));
    hoodMesh.position.set(0, L.totalH - 0.012 * S, 0);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const hoodLedGeo = makeRoundedBox(L.W * 0.84, 0.014 * S, 0.026 * S, 0.005 * S, 1, 2.5);
    const hoodLed = makeMesh('kiosk_canopy_downlight', hoodLedGeo, matAccent, false);
    hoodLed.position.set(0, L.totalH - 0.044 * S, L.D * 0.5 + 0.18 * S);
    animGroup.add(hoodLed);
    hoodLedGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `kiosk_canopy_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.W * 0.47), L.upperTopY - 0.06 * S, L.D * 0.46],
        [sx * (L.W * 0.47), L.totalH - 0.02 * S, L.D * 0.5 + 0.26 * S],
        0.015 * S, matSteel, { embed: 0.022 * S, parent: animGroup }
      );
    }

    // Asymmetric Side Route Map Panel (+X side)
    const mapX = L.W * 0.5 + 0.052 * S;
    const mapY = L.lowerTopY + L.upperH * 0.52;
    const mapBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.66 * S, 0.36 * S, 0.012 * S, 1, 2.4));
    const mapBox = markNamedPart(makeMesh('kiosk_side_route_map', mapBoxGeo, matTrim));
    mapBox.position.set(mapX, mapY, -0.02 * S);
    animGroup.add(mapBox);
    mapBoxGeo.dispose();

    for (const [si, sy] of [[1, mapY + 0.22 * S], [2, mapY - 0.22 * S]]) {
      makeStrutBetween(
        `kiosk_map_standoff_${si}`,
        [L.W * 0.5 - 0.01 * S, sy, -0.02 * S],
        [mapX, sy, -0.02 * S],
        0.016 * S, matSteel, { embed: 0.018 * S, parent: animGroup }
      );
    }

    mountSurfaceDecal('kiosk_route_map_decal', mapBox, matMapDecal, [0.30 * S, 0.58 * S], {
      face: '+x',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 12. Sockets & Analytical Collider
  const topStackY = hasRainCanopy ? L.totalH + 0.072 * S : L.totalH + 0.012 * S;
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthH + L.lowerH * 0.52, L.D * 0.5 - 0.12 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.trayCenterX, L.trayCenterY - L.trayH * 0.22, L.fasciaZ + 0.028 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_railway_ticket_machine',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}
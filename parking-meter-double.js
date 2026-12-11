// Asset: parking_meter_double | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Twin-head street parking meter with hinged coin-vault doors, dual-sided dials, and optional solar caps & signage.

export const meta = {
  id: 'parking_meter_double',
  name: 'Double Parking Meter',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'street_fixture', 'customizable_colorway'],
  sceneTags: ['city', 'street', 'parking', 'meter', 'signage', 'urban', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the Y-yoke bridge for small bird perches or status beacons',
    slot_1: 'Inside left coin-collection vault cavity for coin canister or pickup drops',
    slot_2: 'Inside right coin-collection vault cavity for coin canister or pickup drops'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civic_slate',
      options: ['civic_slate', 'vintage_teal', 'brass_metro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.10,
      max: 1.65,
      step: 0.05
    },
    hasSolarCap: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSignPlate: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    vaultOpen: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Civic Slate Smart Meter',
      values: { colorway: 'civic_slate', accentColor: '', postHeight: 1.36, hasSolarCap: true, hasSignPlate: true, vaultOpen: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Vintage Mechanical',
      values: { colorway: 'vintage_teal', accentColor: '', postHeight: 1.12, hasSolarCap: false, hasSignPlate: false, vaultOpen: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Metro Collector Open',
      values: { colorway: 'brass_metro', accentColor: '', postHeight: 1.62, hasSolarCap: true, hasSignPlate: true, vaultOpen: 0.75, nightMode: false }
    },
    night_or_state: {
      label: 'Night Smart Meter Active',
      values: { colorway: 'civic_slate', accentColor: '#00E5FF', postHeight: 1.40, hasSolarCap: true, hasSignPlate: false, vaultOpen: 0.35, nightMode: true }
    },
    alt_silhouette: {
      label: 'Classic Signed Mechanical',
      values: { colorway: 'vintage_teal', accentColor: '#FF9E2C', postHeight: 1.28, hasSolarCap: false, hasSignPlate: true, vaultOpen: 0.50, nightMode: false }
    }
  },
  relatedAssets: [
    'street_parking_signpost',
    'sidewalk_fire_hydrant',
    'cast_iron_bollard',
    'urban_trash_receptacle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civic_slate', 'vintage_teal', 'brass_metro'], 'civic_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 1.10, 1.65, 1.36);
  const hasSolarCap = options.hasSolarCap !== undefined ? Boolean(options.hasSolarCap) : true;
  const hasSignPlate = options.hasSignPlate !== undefined ? Boolean(options.hasSignPlate) : true;
  const vaultOpen = clamp(options.vaultOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasSolarCap, hasSignPlate, vaultOpen, nightMode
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
    civic_slate:  { body: '#525E6E', iron: '#353C46', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#262B32', accent: '#00E5FF', expired: '#E53935', active: '#2ECC71' },
    vintage_teal: { body: '#3B7A75', iron: '#363E42', metal: '#C4CCD4', brass: '#D8A852', rubber: '#2B2F33', accent: '#FF9E2C', expired: '#D9383A', active: '#45C46A' },
    brass_metro:  { body: '#4A515E', iron: '#2E323A', metal: '#C8B898', brass: '#DFAA46', rubber: '#23272E', accent: '#FFB300', expired: '#E03C31', active: '#38C172' }
  };
  const pal = PALETTES[colorway] || PALETTES.civic_slate;
  const ledHex = resolveHex(accentColor, pal.accent);

  const S = 1.0;
  const headUnitH = 0.40 * S;
  const yokeY = Math.max(0.68 * S, postHeight - headUnitH);
  const rBase = 0.145 * S;
  const baseFlangeH = 0.048 * S;
  const rPost = 0.042 * S;
  const headSpreadX = 0.185 * S;
  const headW = 0.185 * S;
  const headD = 0.155 * S;
  const vaultH = 0.165 * S;
  const upperH = 0.215 * S;
  const vaultCenterY = yokeY + 0.095 * S + vaultH * 0.5;
  const upperCenterY = vaultCenterY + vaultH * 0.5 + upperH * 0.5 - 0.010 * S;
  const rDial = 0.056 * S;
  const rBolt = 0.011 * S;
  const rLed = 0.015 * S;
  const signY = yokeY * 0.56;

  const L = strictLayout({
    S, postHeight, yokeY, rBase, baseFlangeH, rPost,
    headSpreadX, headW, headD, vaultH, upperH,
    vaultCenterY, upperCenterY, rDial, rBolt, rLed, signY,
    hasSolarCap, hasSignPlate
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBody = makeMat('mat_meter_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.18,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matIron = makeMat('mat_meter_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.74, metalness: 0.14,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_meter_steel', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_meter_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_meter_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.04,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_meter_glass', 'glass_clear', {
    color: '#A9DCF5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matExpired = makeMat('mat_meter_expired', 'cloth_accent', {
    color: pal.expired, roughness: 0.42, metalness: 0.04
  });
  const matActive = makeMat('mat_meter_active', 'cloth_accent', {
    color: pal.active, roughness: 0.42, metalness: 0.04
  });
  const matLed = makeMat('mat_meter_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedRed = makeMat('mat_meter_led_red', 'emissive_core', {
    color: pal.expired, roughness: 0.14, metalness: 0.15,
    emissive: pal.expired, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: pal.expired, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.expired, nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civic_slate;
    const lHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_meter_body) matByName.mat_meter_body.color.set(p.body);
    if (matByName.mat_meter_iron) matByName.mat_meter_iron.color.set(p.iron);
    if (matByName.mat_meter_steel) matByName.mat_meter_steel.color.set(p.metal);
    if (matByName.mat_meter_brass) matByName.mat_meter_brass.color.set(p.brass);
    if (matByName.mat_meter_rubber) matByName.mat_meter_rubber.color.set(p.rubber);
    if (matByName.mat_meter_expired) matByName.mat_meter_expired.color.set(p.expired);
    if (matByName.mat_meter_active) matByName.mat_meter_active.color.set(p.active);
    if (matByName.mat_meter_led) {
      matByName.mat_meter_led.color.set(lHex);
      setDayEmissive(matByName.mat_meter_led, lHex, 0.22);
      setNightEmissive(matByName.mat_meter_led, lHex, 1.45);
    }
    if (matByName.mat_meter_led_red) {
      matByName.mat_meter_led_red.color.set(p.expired);
      setDayEmissive(matByName.mat_meter_led_red, p.expired, 0.20);
      setNightEmissive(matByName.mat_meter_led_red, p.expired, 1.35);
    }
  });

  // --- Base Flange & Stanchion Post ---
  const baseGeo = makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase, L.baseFlangeH * 0.48],
    [L.rBase * 0.84, L.baseFlangeH * 0.72],
    [L.rBase * 0.62, L.baseFlangeH],
    [L.rPost * 1.42, L.baseFlangeH + 0.032 * S],
    [L.rPost * 1.18, L.baseFlangeH + 0.068 * S],
    [0, L.baseFlangeH + 0.068 * S]
  ], 18, null, 35);
  const baseMesh = markNamedPart(makeMesh('meter_base_flange', baseGeo, matIron));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const bolt = makeMesh(`base_anchor_bolt_${i + 1}`, boltGeo, matSteel);
    bolt.position.set(Math.cos(ang) * L.rBase * 0.78, L.baseFlangeH * 0.52, Math.sin(ang) * L.rBase * 0.78);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const postGeo = makeLatheProfile([
    [0, L.baseFlangeH + 0.040 * S],
    [L.rPost * 1.08, L.baseFlangeH + 0.040 * S],
    [L.rPost, L.baseFlangeH + 0.095 * S],
    [L.rPost * 0.96, L.yokeY * 0.50],
    [L.rPost * 1.16, L.yokeY * 0.50 + 0.012 * S],
    [L.rPost * 1.16, L.yokeY * 0.50 + 0.036 * S],
    [L.rPost * 0.96, L.yokeY * 0.50 + 0.048 * S],
    [L.rPost * 0.94, L.yokeY + 0.025 * S],
    [0, L.yokeY + 0.025 * S]
  ], 16, null, 38);
  const postMesh = markNamedPart(makeMesh('meter_main_post', postGeo, matIron));
  animGroup.add(postMesh);
  postGeo.dispose();

  // --- Optional Mid-Post Parking Regulation Sign ---
  if (L.hasSignPlate) {
    const signW = 0.28 * S;
    const signH = 0.34 * S;
    const signD = 0.014 * S;
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.010 * S, 2, 2.4));
    const signMesh = markNamedPart(makeMesh('parking_sign_plate', signGeo, matSteel));
    signMesh.position.set(0, L.signY, L.rPost + 0.024 * S);
    animGroup.add(signMesh);
    signGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.45, 0.028 * S, L.rPost * 2.35, 0.008 * S, 1, 2.5));
    for (const [ci, dy] of [[1, 0.095 * S], [2, -0.095 * S]]) {
      const clampMesh = makeMesh(`sign_clamp_${ci}`, clampGeo, matIron);
      clampMesh.position.set(0, L.signY + dy, 0.004 * S);
      animGroup.add(clampMesh);
      const bridge = makeStrutBetween(`sign_strut_${ci}`, [0, L.signY + dy, L.rPost * 0.85], [0, L.signY + dy, L.rPost + 0.022 * S], 0.012 * S, matIron, { embed: 0.008 * S, radialSeg: 8, parent: animGroup });
      bridge.receiveShadow = true;
    }
    clampGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_parking_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F8FA';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E7A45';
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#1E7A45';
      ctx2d.fillRect(28, 28, w - 56, 86);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 50px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('2 HR', w * 0.5, 72, w - 72);
      ctx2d.fillStyle = '#1E7A45';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('PARKING', w * 0.5, 162, w - 56);
      ctx2d.fillStyle = '#252B33';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('8 AM - 6 PM', w * 0.5, 218, w - 56);
      ctx2d.fillText('MON - SAT', w * 0.5, 256, w - 56);
      ctx2d.fillStyle = '#1E7A45';
      ctx2d.fillRect(68, 294, w - 136, 10);
      ctx2d.beginPath();
      ctx2d.moveTo(42, 299); ctx2d.lineTo(74, 280); ctx2d.lineTo(74, 318); ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(w - 42, 299); ctx2d.lineTo(w - 74, 280); ctx2d.lineTo(w - 74, 318); ctx2d.closePath();
      ctx2d.fill();
    }, { width: 256, height: 320, roughness: 0.36, metalness: 0.05 });

    mountSurfaceDecal('parking_sign_front_decal', signMesh, matSignDecal, [signW * 0.90, signH * 0.90], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // --- Y-Yoke Twin-Head Mounting Bracket ---
  const yokeHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.095 * S, 0.110 * S, 0.016 * S, 2, 2.35));
  const yokeHub = markNamedPart(makeMesh('meter_yoke_hub', yokeHubGeo, matIron));
  yokeHub.position.set(0, L.yokeY + 0.035 * S, 0);
  animGroup.add(yokeHub);
  yokeHubGeo.dispose();

  const bayPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.052 * S, 0.018 * S, 0.006 * S, 1, 2.5));
  const bayPlaque = makeMesh('yoke_bay_plaque', bayPlaqueGeo, matBrass);
  bayPlaque.position.set(0, L.yokeY + 0.036 * S, 0.054 * S);
  animGroup.add(bayPlaque);
  bayPlaqueGeo.dispose();

  const matBayDecal = makeCanvasDecal('mat_yoke_bay_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('< A   B >', w * 0.5, h * 0.52, w - 24);
  }, { width: 192, height: 96, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('yoke_bay_decal', bayPlaque, matBayDecal, [0.094 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Shared Dial Decals (Circular, clipCircle: true) ---
  const makeDialDecal = (name, isExpired, bayLabel) => makeCanvasDecal(name, (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#FBF7EE';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    // Outer graduated arc
    ctx2d.strokeStyle = '#2B323C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.86, Math.PI * 0.82, Math.PI * 2.18);
    ctx2d.stroke();

    // Tick marks
    for (let t = 0; t <= 12; t++) {
      const a = Math.PI * 0.82 + (t / 12) * Math.PI * 1.36;
      const r0 = t % 3 === 0 ? rad * 0.68 : rad * 0.76;
      const r1 = rad * 0.88;
      ctx2d.strokeStyle = t === 0 ? '#D9383A' : '#2B323C';
      ctx2d.lineWidth = t % 3 === 0 ? 7 : 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    // Status banner
    ctx2d.fillStyle = isExpired ? '#D9383A' : '#1E8E5A';
    ctx2d.fillRect(cx - rad * 0.62, cy + rad * 0.14, rad * 1.24, rad * 0.38);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(isExpired ? 'EXPIRED' : '42 MIN', cx, cy + rad * 0.34, rad * 1.12);

    // Bay label & numbers
    ctx2d.fillStyle = '#2B323C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText(`BAY ${bayLabel}`, cx, cy - rad * 0.36, rad * 0.90);

    // Painted needle
    const needleAng = isExpired ? Math.PI * 0.86 : Math.PI * 1.62;
    ctx2d.strokeStyle = isExpired ? '#C62828' : '#1E2530';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(needleAng) * rad * 0.66, cy + Math.sin(needleAng) * rad * 0.66);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.32,
    metalness: 0.04,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: isExpired ? '#FF6E6E' : '#80FFD4',
    nightEmissiveIntensity: nightMode ? 0.55 : 0.0
  });

  const matDialLeft = makeDialDecal('mat_dial_left', false, 'A');
  const matDialRight = makeDialDecal('mat_dial_right', true, 'B');

  const matSolarDecal = makeCanvasDecal('mat_solar_cell_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#132743';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6FA8DC';
    ctx2d.lineWidth = 4;
    for (let x = 32; x < w; x += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 8); ctx2d.lineTo(x, h - 8); ctx2d.stroke();
    }
    for (let y = 32; y < h; y += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(8, y); ctx2d.lineTo(w - 8, y); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 128, height: 128, roughness: 0.18, metalness: 0.35 });

  // --- Shared Sub-Geometries for Twin Heads ---
  const vaultBodyGeo = makeRecessedPanel(L.headW * 0.90, L.vaultH, L.headD * 0.92, 0.018 * S, L.headD * 0.52, 0.008 * S, { face: '+z' });
  const upperHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.upperH, L.headD, 0.028 * S, 2, smooth, 0.90));
  const collarNeckGeo = makeLatheProfile([
    [0, 0],
    [0.048 * S, 0],
    [0.054 * S, 0.022 * S],
    [0.044 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 14, null, 35);
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDial * 1.24, 0],
    [L.rDial * 1.24, 0.016 * S],
    [L.rDial * 1.05, 0.024 * S],
    [0, 0.024 * S]
  ], 20, null, 32));
  const dialDiskGeo = new THREE.CylinderGeometry(L.rDial * 1.01, L.rDial * 1.01, 0.008 * S, 20);
  const glassDomeGeo = makeLatheProfile([
    [L.rDial * 1.02, 0],
    [L.rDial * 0.96, 0.012 * S],
    [L.rDial * 0.72, 0.024 * S],
    [L.rDial * 0.36, 0.031 * S],
    [0, 0.033 * S]
  ], 18, null, 45);
  const canisterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.62, L.vaultH * 0.68, L.headD * 0.36, 0.008 * S, 1, 2.5));
  const doorW = L.headW * 0.76;
  const doorH = L.vaultH * 0.80;
  const doorThick = 0.014 * S;
  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.006 * S, 1, 2.4));
  const keyholeGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 10);
  const coinSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.046 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const slotSlitGeo = makeRoundedBox(0.008 * S, 0.026 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const crankArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.012 * S, -0.014 * S], [0.012 * S, -0.014 * S], [0.010 * S, 0.056 * S], [-0.010 * S, 0.056 * S]],
    0.012 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const crankKnobGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.026 * S, 10);
  const backBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.044 * S, 0.010 * S, 0.004 * S, 1, 2.4));
  const solarHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.86, 0.042 * S, L.headD * 0.84, 0.012 * S, 2, 2.35, 0.88));
  const domeCapGeo = makeLatheProfile([
    [0, 0],
    [L.headW * 0.36, 0],
    [L.headW * 0.32, 0.028 * S],
    [L.headW * 0.16, 0.048 * S],
    [0, 0.054 * S]
  ], 16, null, 38);
  const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.006 * S, 0.003 * S, 1, 2.2));

  // --- Build Twin Meter Heads (Left = +X Bay A Active, Right = -X Bay B Expired) ---
  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const isExpired = side === 'r';
    const hx = sgn * L.headSpreadX;

    // Angled Y-yoke support arm & collar neck
    makeStrutBetween(
      `yoke_arm_${side}`,
      [sgn * 0.032 * S, L.yokeY + 0.032 * S, 0],
      [hx, L.yokeY + 0.088 * S, 0],
      [0.028 * S, 0.026 * S],
      matIron,
      { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );

    const neck = makeMesh(`head_collar_${side}`, collarNeckGeo, matSteel);
    neck.position.set(hx, L.yokeY + 0.068 * S, 0);
    animGroup.add(neck);

    // Lower Coin Vault Body (hollow recessed cavity facing +Z)
    const vaultMesh = markNamedPart(makeMesh(`meter_vault_${side}`, vaultBodyGeo, matIron));
    vaultMesh.position.set(hx, L.vaultCenterY, 0);
    animGroup.add(vaultMesh);

    // Removable Inner Coin Canister inside hollow vault
    const canister = makeMesh(`coin_canister_${side}`, canisterGeo, matBrass);
    canister.position.set(hx, L.vaultCenterY - 0.006 * S, 0.010 * S);
    animGroup.add(canister);

    // Hinged Coin Vault Door (hinged on outer ±X edge, swings outward toward +Z)
    const hingeX = hx + sgn * (doorW * 0.5);
    const hingeZ = L.headD * 0.46 + 0.008 * S;
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, L.vaultCenterY, hingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: side === 'l' ? [0, 110] : [-110, 0] },
      defaultOpenRatio: vaultOpen
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, {
      rot: [0, sgn * vaultOpen * 1.55, 0]
    });

    const doorMesh = makeMesh(`vault_door_${side}`, doorGeo, matBody);
    doorMesh.position.set(-sgn * doorW * 0.5, 0, doorThick * 0.5);
    doorOffset.add(doorMesh);

    const lockCyl = makeMesh(`vault_lock_${side}`, keyholeGeo, matSteel);
    lockCyl.rotation.x = Math.PI * 0.5;
    lockCyl.position.set(-sgn * doorW * 0.72, 0.018 * S, doorThick + 0.004 * S);
    doorOffset.add(lockCyl);

    // Rear Vault Inspection Plate (-Z detail)
    const backBadge = makeMesh(`vault_back_badge_${side}`, backBadgeGeo, matSteel);
    backBadge.position.set(hx, L.vaultCenterY, -L.headD * 0.46 - 0.005 * S);
    animGroup.add(backBadge);

    // Upper Rounded Meter Head Housing
    const upperMesh = markNamedPart(makeMesh(`meter_head_${side}`, upperHeadGeo, matBody));
    upperMesh.position.set(hx, L.upperCenterY, 0);
    animGroup.add(upperMesh);

    // Front (+Z) & Rear (-Z) Dual-Sided Dial Bezels, Decals, and Protective Glass Domes
    const dialMat = side === 'l' ? matDialLeft : matDialRight;
    for (const faceDir of [1, -1]) {
      const fTag = faceDir > 0 ? 'f' : 'b';
      const faceZ = faceDir * (L.headD * 0.5 - 0.006 * S);

      const bezel = makeMesh(`dial_bezel_${side}_${fTag}`, bezelGeo, matSteel);
      bezel.rotation.x = faceDir > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      bezel.position.set(hx, L.upperCenterY + 0.012 * S, faceZ);
      animGroup.add(bezel);

      const dialDisk = makeMesh(`dial_disk_${side}_${fTag}`, dialDiskGeo, matIron);
      dialDisk.rotation.x = Math.PI * 0.5;
      dialDisk.position.set(hx, L.upperCenterY + 0.012 * S, faceZ + faceDir * 0.016 * S);
      animGroup.add(dialDisk);

      mountSurfaceDecal(`dial_face_${side}_${fTag}`, dialDisk, dialMat, [L.rDial * 1.82, L.rDial * 1.82], {
        face: faceDir > 0 ? '+z' : '-z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });

      // 3D Interior Status Flag behind glass (asymmetric: active green vs expired red)
      const flag = makeMesh(`status_flag_${side}_${fTag}`, flagGeo, isExpired ? matExpired : matActive);
      flag.position.set(hx + sgn * 0.012 * S, L.upperCenterY + (isExpired ? 0.030 : -0.022) * S, faceZ + faceDir * 0.028 * S);
      animGroup.add(flag);

      const glassDome = makeMesh(`dial_glass_${side}_${fTag}`, glassDomeGeo, matGlass, false);
      glassDome.rotation.x = faceDir > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      glassDome.position.set(hx, L.upperCenterY + 0.012 * S, faceZ + faceDir * 0.020 * S);
      animGroup.add(glassDome);
    }

    // Front-Lower Coin Slot Bezel
    const slotBezel = makeMesh(`coin_slot_bezel_${side}`, coinSlotGeo, matBrass);
    slotBezel.position.set(hx + sgn * 0.044 * S, L.upperCenterY - 0.068 * S, L.headD * 0.5 + 0.005 * S);
    animGroup.add(slotBezel);

    const slotSlit = makeMesh(`coin_slot_slit_${side}`, slotSlitGeo, matRubber);
    slotSlit.position.set(hx + sgn * 0.044 * S, L.upperCenterY - 0.068 * S, L.headD * 0.5 + 0.014 * S);
    animGroup.add(slotSlit);

    // Outer Side Coin-Wind Crank Lever Pivot
    const leverPivot = markNamedPart(mountPivotAtLocal(`lever_${side}_pivot`, animGroup, [hx + sgn * (L.headW * 0.5 + 0.006 * S), L.upperCenterY - 0.028 * S, 0], {
      role: 'lever_crank',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-45, 45] }
    }));
    const leverOffset = makeOffsetGroup(leverPivot, `lever_${side}_offset`, { rot: [side === 'l' ? 0.22 : -0.18, 0, 0] });

    const crankArm = makeMesh(`crank_arm_${side}`, crankArmGeo, matSteel);
    crankArm.position.set(sgn * 0.004 * S, 0, 0);
    leverOffset.add(crankArm);

    const crankKnob = makeMesh(`crank_knob_${side}`, crankKnobGeo, matRubber);
    crankKnob.rotation.z = Math.PI * 0.5;
    crankKnob.position.set(sgn * 0.018 * S, 0.046 * S, 0);
    leverOffset.add(crankKnob);

    // Top Cap Structure: Solar Smart Hood vs Classic Cast Dome Cap
    const headTopY = L.upperCenterY + L.upperH * 0.5 - 0.008 * S;
    if (L.hasSolarCap) {
      const solarHood = makeMesh(`solar_hood_${side}`, solarHoodGeo, matIron);
      solarHood.position.set(hx, headTopY + 0.016 * S, 0);
      animGroup.add(solarHood);

      mountSurfaceDecal(`solar_panel_decal_${side}`, solarHood, matSolarDecal, [L.headW * 0.66, L.headD * 0.64], {
        face: '+y',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });

      const led = makeMesh(`status_led_${side}`, ledGeo, isExpired ? matLedRed : matLed, false);
      led.position.set(hx, headTopY + 0.040 * S, L.headD * 0.28);
      animGroup.add(led);
    } else {
      const domeCap = makeMesh(`classic_dome_cap_${side}`, domeCapGeo, matBrass);
      domeCap.position.set(hx, headTopY - 0.004 * S, 0);
      animGroup.add(domeCap);
    }
  }

  vaultBodyGeo.dispose();
  upperHeadGeo.dispose();
  collarNeckGeo.dispose();
  bezelGeo.dispose();
  dialDiskGeo.dispose();
  glassDomeGeo.dispose();
  canisterGeo.dispose();
  doorGeo.dispose();
  keyholeGeo.dispose();
  coinSlotGeo.dispose();
  slotSlitGeo.dispose();
  crankArmGeo.dispose();
  crankKnobGeo.dispose();
  backBadgeGeo.dispose();
  solarHoodGeo.dispose();
  domeCapGeo.dispose();
  ledGeo.dispose();
  flagGeo.dispose();

  // --- Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.yokeY + 0.085 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.headSpreadX, L.vaultCenterY, 0.018 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.headSpreadX, L.vaultCenterY, 0.018 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([baseMesh, postMesh, yokeHub], {
    name: 'col_meter_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_meter_full',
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
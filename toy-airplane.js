// Asset: toy_airplane | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Chunky vinyl-and-wood artisan toy biplane with spinning propeller, brass wind-up key, and rolling wheels.
// Zeroed rest pose hierarchy under fuselage_pivot; 5 presets across biplane & monoplane silhouettes.

export const meta = {
  id: 'toy_airplane',
  name: 'Artisan Toy Biplane',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'tabletop_toy', 'spinning_propeller', 'customizable_colorway'],
  sceneTags: ['toy', 'airplane', 'biplane', 'wood', 'vinyl_chibi', 'product', 'kids', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above upper wing or cockpit for floating product UI callouts or status VFX',
    cockpit_seat: 'Inside open toy cockpit for placing a miniature pilot figurine or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_baron',
      options: ['crimson_baron', 'sky_artisan', 'sunny_bumble']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wingSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.84,
      max: 1.24,
      step: 0.04
    },
    hasUpperWing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWindupKey: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Baron Biplane',
      values: { colorway: 'crimson_baron', accentColor: '', wingSpan: 1.04, hasUpperWing: true, hasWindupKey: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Sky Monoplane',
      values: { colorway: 'sky_artisan', accentColor: '', wingSpan: 0.84, hasUpperWing: false, hasWindupKey: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Bumble Biplane',
      values: { colorway: 'sunny_bumble', accentColor: '', wingSpan: 1.24, hasUpperWing: true, hasWindupKey: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Nightlight Flyer',
      values: { colorway: 'crimson_baron', accentColor: '#00E5FF', wingSpan: 1.08, hasUpperWing: true, hasWindupKey: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wind-Up Speed Racer',
      values: { colorway: 'sky_artisan', accentColor: '#FF9E2C', wingSpan: 0.96, hasUpperWing: false, hasWindupKey: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_toy_train',
    'toy_rocket_ship',
    'vintage_tin_robot',
    'painted_wooden_blocks'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_baron', 'sky_artisan', 'sunny_bumble'], 'crimson_baron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wingSpanVal = clamp(options.wingSpan, 0.84, 1.24, 1.04);
  const hasUpperWing = options.hasUpperWing !== undefined ? Boolean(options.hasUpperWing) : true;
  const hasWindupKey = options.hasWindupKey !== undefined ? Boolean(options.hasWindupKey) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, wingSpan: wingSpanVal, hasUpperWing, hasWindupKey, nightMode, scale: scaleVal
  });

  const PALETTES = {
    crimson_baron: { body: '#C93B4B', wood: '#D4A56A', trim: '#FFF4DC', brass: '#D4A24C', leather: '#5A3A22', glow: '#FF9E2C' },
    sky_artisan:   { body: '#2F6FD6', wood: '#CFA068', trim: '#FFF6E5', brass: '#C8B08A', leather: '#4B3222', glow: '#00E5FF' },
    sunny_bumble:  { body: '#E8A828', wood: '#9C6B3F', trim: '#2E333B', brass: '#D4A24C', leather: '#523420', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_baron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const rWheel = 0.078 * S;
  const rTailWheel = 0.038 * S;
  const fuseY = 0.255 * S;
  const wingSpan = wingSpanVal * S;
  const halfSpan = wingSpan * 0.5;
  const lowWingY = fuseY - 0.040 * S;
  const highWingY = fuseY + 0.205 * S;
  const wingZ = 0.085 * S;
  const cockpitZ = -0.045 * S;
  const noseCowlZ = 0.345 * S;
  const propHubZ = 0.425 * S;
  const propR = 0.175 * S;
  const gearX = 0.165 * S;
  const gearZ = 0.155 * S;
  const tailWheelZ = -0.365 * S;
  const tailSpan = 0.36 * S;
  const rudderHingeZ = -0.432 * S;

  const L = strictLayout({
    S, rWheel, rTailWheel, fuseY, wingSpan, halfSpan, lowWingY, highWingY,
    wingZ, cockpitZ, noseCowlZ, propHubZ, propR, gearX, gearZ, tailWheelZ, tailSpan, rudderHingeZ,
    hasUpperWing: hasUpperWing ? 1 : 0,
    hasWindupKey: hasWindupKey ? 1 : 0
  });

  const matBody = makeMat('mat_toy_body', 'primary_surface', {
    color: pal.body, roughness: 0.28, metalness: 0.06, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.16
  });
  const matWood = makeMat('mat_toy_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matTrim = makeMat('mat_toy_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.05
  });
  const matBrass = makeMat('mat_toy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_toy_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matLeather = makeMat('mat_toy_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
  });
  const matRubber = makeMat('mat_toy_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matWheelRim = makeMat('mat_toy_wheel_rim', 'metal_hardware', {
    color: pal.trim, roughness: 0.30, metalness: 0.22, aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_toy_windscreen', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_toy_nav_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_baron;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_toy_body) matByName.mat_toy_body.color.set(p.body);
    if (matByName.mat_toy_wood) matByName.mat_toy_wood.color.set(p.wood);
    if (matByName.mat_toy_trim) matByName.mat_toy_trim.color.set(p.trim);
    if (matByName.mat_toy_brass) matByName.mat_toy_brass.color.set(p.brass);
    if (matByName.mat_toy_leather) matByName.mat_toy_leather.color.set(p.leather);
    if (matByName.mat_toy_wheel_rim) matByName.mat_toy_wheel_rim.color.set(p.trim);
    if (matByName.mat_toy_nav_glow) {
      matByName.mat_toy_nav_glow.color.set(g);
      setDayEmissive(matByName.mat_toy_nav_glow, g, 0.22);
      setNightEmissive(matByName.mat_toy_nav_glow, g, 1.55);
    }
  });

  const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
    role: 'root_body', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-20, 20], y: [-30, 30], z: [-25, 25] }
  }));

  // Primary sculpted fuselage loft along +Z
  const fusePath = [
    [0, L.fuseY + 0.015 * S, -0.44 * S],
    [0, L.fuseY + 0.010 * S, -0.30 * S],
    [0, L.fuseY, -0.10 * S],
    [0, L.fuseY, 0.14 * S],
    [0, L.fuseY, 0.345 * S]
  ];
  const fuseStations = [
    { t: 0.00, profile: 'circle', scaleX: 0.022 * S, scaleY: 0.032 * S },
    { t: 0.22, profile: 'circle', scaleX: 0.058 * S, scaleY: 0.064 * S },
    { t: 0.50, profile: 'circle', scaleX: 0.104 * S, scaleY: 0.102 * S },
    { t: 0.78, profile: 'circle', scaleX: 0.116 * S, scaleY: 0.114 * S },
    { t: 1.00, profile: 'circle', scaleX: 0.098 * S, scaleY: 0.098 * S }
  ];
  const fuseGeo = makeLoftSurface(fusePath, fuseStations, {
    tubularSeg: 22, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const fuseMesh = markNamedPart(makeMesh('airplane_fuselage', fuseGeo, matBody));
  fuselagePivot.add(fuseMesh);
  fuseGeo.dispose();

  // Fuselage cream racing belly stripe band
  const bandGeo = makeLatheProfile([
    [0, -0.024 * S], [0.113 * S, -0.024 * S], [0.116 * S, 0], [0.113 * S, 0.024 * S], [0, 0.024 * S]
  ], 18);
  const noseBand = makeMesh('airplane_nose_stripe', bandGeo, matTrim);
  noseBand.rotation.x = Math.PI * 0.5;
  noseBand.position.set(0, L.fuseY, 0.255 * S);
  fuselagePivot.add(noseBand);
  bandGeo.dispose();

  // Radial brass engine cowling + 5 miniature cylinder heads
  const cowlGeo = makeLatheProfile([
    [0, 0],
    [0.104 * S, 0],
    [0.108 * S, 0.026 * S],
    [0.096 * S, 0.056 * S],
    [0.068 * S, 0.068 * S],
    [0.052 * S, 0.062 * S],
    [0, 0.056 * S]
  ], 20);
  const cowlMesh = markNamedPart(makeMesh('airplane_nose_cowling', cowlGeo, matBrass));
  cowlMesh.rotation.x = Math.PI * 0.5;
  cowlMesh.position.set(0, L.fuseY, L.noseCowlZ - 0.012 * S);
  fuselagePivot.add(cowlMesh);
  cowlGeo.dispose();

  const cylHeadGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.028 * S, 0.007 * S, 2, roleProfile.smoothness);
  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2 + Math.PI * 0.1;
    const cylHead = makeMesh(`airplane_radial_cyl_${i + 1}`, cylHeadGeo, matDarkMetal);
    cylHead.position.set(Math.cos(ang) * 0.096 * S, L.fuseY + Math.sin(ang) * 0.096 * S, L.noseCowlZ + 0.018 * S);
    cylHead.rotation.z = ang;
    fuselagePivot.add(cylHead);
  }
  cylHeadGeo.dispose();

  // Left-side curved twin exhaust pipe (asymmetric detail)
  const exhaustGeo = makeTaperedTube([
    [0.094 * S, L.fuseY - 0.022 * S, 0.30 * S],
    [0.126 * S, L.fuseY - 0.028 * S, 0.24 * S],
    [0.124 * S, L.fuseY - 0.026 * S, 0.14 * S]
  ], [0.013 * S, 0.012 * S, 0.011 * S], 10, 8);
  fuselagePivot.add(makeMesh('airplane_exhaust_pipe_l', exhaustGeo, matDarkMetal));
  exhaustGeo.dispose();

  // Open cockpit coaming, dark interior tub, wooden seat, stick, and clear windscreen
  const coamingGeo = new THREE.TorusGeometry(0.074 * S, 0.020 * S, 10, 20);
  const coaming = markNamedPart(makeMesh('airplane_cockpit_coaming', coamingGeo, matLeather));
  coaming.rotation.x = Math.PI * 0.5;
  coaming.scale.set(0.96, 1.24, 1.0);
  coaming.position.set(0, L.fuseY + 0.096 * S, L.cockpitZ);
  fuselagePivot.add(coaming);
  coamingGeo.dispose();

  const tubGeo = makeLatheProfile([
    [0, 0], [0.066 * S, 0], [0.068 * S, 0.028 * S], [0, 0.028 * S]
  ], 16);
  const cockpitTub = makeMesh('airplane_cockpit_well', tubGeo, matDarkMetal);
  cockpitTub.scale.set(0.95, 1.0, 1.20);
  cockpitTub.position.set(0, L.fuseY + 0.074 * S, L.cockpitZ);
  fuselagePivot.add(cockpitTub);
  tubGeo.dispose();

  const seatBack = makeMesh('airplane_pilot_seat', makeRoundedBox(0.088 * S, 0.072 * S, 0.024 * S, 0.008 * S, 2, roleProfile.smoothness), matWood);
  seatBack.position.set(0, L.fuseY + 0.122 * S, L.cockpitZ - 0.056 * S);
  seatBack.rotation.x = -0.18;
  fuselagePivot.add(seatBack);

  const stickShaft = makeStrutBetween('airplane_control_stick',
    [0, L.fuseY + 0.092 * S, L.cockpitZ + 0.025 * S],
    [0, L.fuseY + 0.148 * S, L.cockpitZ + 0.014 * S],
    0.007 * S, matDarkMetal, { embed: 0.008 * S, radialSeg: 8, parent: fuselagePivot }
  );
  const stickKnob = makeMesh('airplane_stick_knob', new THREE.SphereGeometry(0.013 * S, 8, 6), matBrass);
  stickKnob.position.set(0, L.fuseY + 0.150 * S, L.cockpitZ + 0.014 * S);
  fuselagePivot.add(stickKnob);

  const dashGlow = makeMesh('airplane_cockpit_gauge_glow', makeRoundedBox(0.062 * S, 0.018 * S, 0.014 * S, 0.005 * S, 2, 2.5), matGlow, false);
  dashGlow.position.set(0, L.fuseY + 0.106 * S, L.cockpitZ + 0.068 * S);
  fuselagePivot.add(dashGlow);

  const wsFrame = makeMesh('airplane_windscreen_frame', makeRoundedBox(0.112 * S, 0.064 * S, 0.016 * S, 0.006 * S, 2, 2.6), matBrass);
  wsFrame.position.set(0, L.fuseY + 0.126 * S, L.cockpitZ + 0.088 * S);
  wsFrame.rotation.x = -0.36;
  const wsGlass = markNamedPart(makeMesh('airplane_windscreen_glass', makeRoundedBox(0.094 * S, 0.050 * S, 0.010 * S, 0.004 * S, 2, 2.5), matGlass, false));
  wsGlass.position.set(0, L.fuseY + 0.128 * S, L.cockpitZ + 0.094 * S);
  wsGlass.rotation.x = -0.36;
  fuselagePivot.add(wsFrame, wsGlass);

  // Spinning nose propeller (centered at local [0,0,0])
  const propPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', fuselagePivot, [0, L.fuseY, L.propHubZ], {
    role: 'propeller_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 140, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const spinnerGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.044 * S, -0.022 * S],
    [0.042 * S, 0.008 * S],
    [0.028 * S, 0.036 * S],
    [0.010 * S, 0.052 * S],
    [0, 0.056 * S]
  ], 16);
  const spinnerMesh = makeMesh('airplane_prop_spinner', spinnerGeo, matBrass);
  spinnerMesh.rotation.x = Math.PI * 0.5;
  propPivot.add(spinnerMesh);
  spinnerGeo.dispose();

  const bladeGeo = makeLoftSurface(
    [[0, 0.015 * S, 0], [0, L.propR * 0.55, 0], [0, L.propR, 0]],
    [
      { t: 0.0, profile: 'airfoil', thickness: 0.014 * S, chord: 0.026 * S, twistDeg: 18 },
      { t: 0.55, profile: 'airfoil', thickness: 0.012 * S, chord: 0.048 * S, twistDeg: 14 },
      { t: 1.0, profile: 'airfoil', thickness: 0.007 * S, chord: 0.024 * S, twistDeg: 10 }
    ],
    { tubularSeg: 10, radialSeg: 12, normalHint: [0, 0, 1], binormalHint: [1, 0, 0], smoothCapNormals: true }
  );
  const blade1 = makeMesh('airplane_prop_blade_1', bladeGeo, matWood);
  const blade2 = makeMesh('airplane_prop_blade_2', bladeGeo, matWood);
  blade2.rotation.z = Math.PI;
  propPivot.add(blade1, blade2);
  bladeGeo.dispose();

  // Lower main wing (continuous symmetric airfoil loft)
  const lowWingPath = [
    [-L.halfSpan, L.lowWingY + 0.016 * S, L.wingZ - 0.015 * S],
    [-L.halfSpan * 0.45, L.lowWingY + 0.004 * S, L.wingZ],
    [0, L.lowWingY, L.wingZ],
    [L.halfSpan * 0.45, L.lowWingY + 0.004 * S, L.wingZ],
    [L.halfSpan, L.lowWingY + 0.016 * S, L.wingZ - 0.015 * S]
  ];
  const lowWingStations = [
    { t: 0.00, profile: 'airfoil', thickness: 0.014 * S, chord: 0.115 * S },
    { t: 0.12, profile: 'airfoil', thickness: 0.032 * S, chord: 0.195 * S },
    { t: 0.50, profile: 'airfoil', thickness: 0.038 * S, chord: 0.215 * S },
    { t: 0.88, profile: 'airfoil', thickness: 0.032 * S, chord: 0.195 * S },
    { t: 1.00, profile: 'airfoil', thickness: 0.014 * S, chord: 0.115 * S }
  ];
  const lowWingGeo = makeLoftSurface(lowWingPath, lowWingStations, {
    tubularSeg: 24, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const lowWingMesh = markNamedPart(makeMesh('airplane_lower_wing', lowWingGeo, matWood));
  fuselagePivot.add(lowWingMesh);
  lowWingGeo.dispose();

  // Wingtip navigation lights (localized emissive accents)
  const navGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const navLight = makeMesh(`airplane_nav_light_${sx > 0 ? 'l' : 'r'}`, navGeo, matGlow, false);
    navLight.position.set(sx * (L.halfSpan - 0.004 * S), L.lowWingY + 0.016 * S, L.wingZ + 0.018 * S);
    fuselagePivot.add(navLight);
  }
  navGeo.dispose();

  // Roundel decal generator (512px crisp star insignia, clipped circle)
  const matRoundel = makeCanvasDecal('mat_toy_roundel_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = pal.body;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.72, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 - Math.PI * 0.5;
      const rad = i % 2 === 0 ? r * 0.58 : r * 0.24;
      const px = cx + Math.cos(a) * rad;
      const py = cy + Math.sin(a) * rad;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.08 });

  // Optional Biplane Upper Wing + Interplane & Cabane Struts
  let decalWingHost = lowWingMesh;
  if (hasUpperWing) {
    const highWingSpan = L.halfSpan * 1.04;
    const highWingPath = [
      [-highWingSpan, L.highWingY, L.wingZ + 0.012 * S],
      [-highWingSpan * 0.45, L.highWingY + 0.005 * S, L.wingZ + 0.022 * S],
      [0, L.highWingY + 0.008 * S, L.wingZ + 0.025 * S],
      [highWingSpan * 0.45, L.highWingY + 0.005 * S, L.wingZ + 0.022 * S],
      [highWingSpan, L.highWingY, L.wingZ + 0.012 * S]
    ];
    const highWingStations = [
      { t: 0.00, profile: 'airfoil', thickness: 0.014 * S, chord: 0.120 * S },
      { t: 0.12, profile: 'airfoil', thickness: 0.032 * S, chord: 0.205 * S },
      { t: 0.50, profile: 'airfoil', thickness: 0.036 * S, chord: 0.215 * S },
      { t: 0.88, profile: 'airfoil', thickness: 0.032 * S, chord: 0.205 * S },
      { t: 1.00, profile: 'airfoil', thickness: 0.014 * S, chord: 0.120 * S }
    ];
    const highWingGeo = makeLoftSurface(highWingPath, highWingStations, {
      tubularSeg: 24, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const highWingMesh = markNamedPart(makeMesh('airplane_upper_wing', highWingGeo, matBody));
    fuselagePivot.add(highWingMesh);
    highWingGeo.dispose();
    decalWingHost = highWingMesh;

    const strutX = L.halfSpan * 0.64;
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      // Twin outboard interplane struts
      makeStrutBetween(`airplane_interplane_f_${sideTag}`,
        [sx * strutX, L.lowWingY + 0.008 * S, L.wingZ + 0.045 * S],
        [sx * strutX, L.highWingY, L.wingZ + 0.065 * S],
        0.010 * S, matBrass, { embed: 0.016 * S, radialSeg: 8, parent: fuselagePivot }
      );
      makeStrutBetween(`airplane_interplane_b_${sideTag}`,
        [sx * strutX, L.lowWingY + 0.008 * S, L.wingZ - 0.045 * S],
        [sx * strutX, L.highWingY, L.wingZ - 0.025 * S],
        0.010 * S, matBrass, { embed: 0.016 * S, radialSeg: 8, parent: fuselagePivot }
      );
      // Twin inboard cabane struts from upper fuselage to upper wing
      makeStrutBetween(`airplane_cabane_f_${sideTag}`,
        [sx * 0.072 * S, L.fuseY + 0.072 * S, L.wingZ + 0.065 * S],
        [sx * 0.115 * S, L.highWingY, L.wingZ + 0.065 * S],
        0.009 * S, matBrass, { embed: 0.016 * S, radialSeg: 8, parent: fuselagePivot }
      );
      makeStrutBetween(`airplane_cabane_b_${sideTag}`,
        [sx * 0.072 * S, L.fuseY + 0.072 * S, L.wingZ - 0.018 * S],
        [sx * 0.115 * S, L.highWingY, L.wingZ - 0.018 * S],
        0.009 * S, matBrass, { embed: 0.016 * S, radialSeg: 8, parent: fuselagePivot }
      );
    }
  }

  for (const sx of [-1, 1]) {
    mountSurfaceDecal(`airplane_wing_roundel_${sx > 0 ? 'l' : 'r'}`, decalWingHost, matRoundel, [0.135 * S, 0.135 * S], {
      face: '+y', shape: 'circle', offsetUV: [sx * L.halfSpan * 0.66, 0],
      surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: fuselagePivot
    });
  }

  // Fuselage side number decal ("07")
  const matSideBadge = makeCanvasDecal('mat_toy_side_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.fillStyle = '#252A34';
    ctx2d.font = 'bold 110px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('07', w * 0.5, h * 0.52, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.08 });

  mountSurfaceDecal('airplane_badge_l', fuseMesh, matSideBadge, [0.092 * S, 0.092 * S], {
    face: '+x', shape: 'circle', offsetUV: [-0.14 * S, 0],
    surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: fuselagePivot
  });

  // Empennage: Horizontal Stabilizer + Vertical Tail Fin + Articulated Rudder
  const hStabPath = [
    [-L.tailSpan * 0.5, L.fuseY + 0.022 * S, -0.375 * S],
    [0, L.fuseY + 0.020 * S, -0.355 * S],
    [L.tailSpan * 0.5, L.fuseY + 0.022 * S, -0.375 * S]
  ];
  const hStabGeo = makeLoftSurface(hStabPath, [
    { t: 0.0, profile: 'airfoil', thickness: 0.012 * S, chord: 0.072 * S },
    { t: 0.5, profile: 'airfoil', thickness: 0.022 * S, chord: 0.118 * S },
    { t: 1.0, profile: 'airfoil', thickness: 0.012 * S, chord: 0.072 * S }
  ], { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
  fuselagePivot.add(markNamedPart(makeMesh('airplane_tail_stabilizer', hStabGeo, matWood)));
  hStabGeo.dispose();

  const vFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.275 * S, 0], [-0.365 * S, 0.178 * S], [-0.432 * S, 0.172 * S], [-0.432 * S, 0]],
    0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  const vFinMesh = markNamedPart(makeMesh('airplane_tail_fin', vFinGeo, matBody));
  vFinMesh.position.set(0, L.fuseY + 0.016 * S, 0);
  fuselagePivot.add(vFinMesh);
  vFinGeo.dispose();

  const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.fuseY + 0.016 * S, L.rudderHingeZ], {
    role: 'rudder_yaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-28, 28] }
  }));
  const rudderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.008 * S], [0, 0.168 * S], [-0.056 * S, 0.156 * S], [-0.072 * S, 0.085 * S], [-0.058 * S, 0.014 * S]],
    0.020 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  rudderPivot.add(makeMesh('airplane_rudder_blade', rudderGeo, matTrim));
  rudderGeo.dispose();

  // Optional Asymmetric Brass Wind-Up Key on right fuselage flank (-X)
  if (hasWindupKey) {
    const keyPivot = markNamedPart(mountPivotAtLocal('windup_key_pivot', fuselagePivot, [-0.095 * S, L.fuseY, -0.175 * S], {
      role: 'windup_key', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
      limitsDeg: { x: [-360, 360] },
      idleMotion: { spinRpm: 18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const keyShaftGeo = makeLatheProfile([
      [0, -0.025 * S], [0.012 * S, -0.025 * S], [0.012 * S, 0.048 * S], [0.018 * S, 0.052 * S], [0, 0.055 * S]
    ], 12);
    const keyShaft = makeMesh('airplane_windup_shaft', keyShaftGeo, matBrass);
    keyShaft.rotation.z = Math.PI * 0.5;
    keyPivot.add(keyShaft);
    keyShaftGeo.dispose();

    const bowLoopGeo = new THREE.TorusGeometry(0.032 * S, 0.0085 * S, 8, 16);
    for (const sy of [-1, 1]) {
      const bowLoop = makeMesh(`airplane_windup_bow_${sy > 0 ? 't' : 'b'}`, bowLoopGeo, matBrass);
      bowLoop.rotation.y = Math.PI * 0.5;
      bowLoop.position.set(-0.058 * S, sy * 0.028 * S, 0);
      keyPivot.add(bowLoop);
    }
    bowLoopGeo.dispose();
  }

  // Main Landing Gear Struts + Cross-Axle + Rolling Rubber Wheels
  makeStrutBetween('airplane_gear_axle',
    [-L.gearX - 0.012 * S, L.rWheel, L.gearZ],
    [L.gearX + 0.012 * S, L.rWheel, L.gearZ],
    0.011 * S, matDarkMetal, { embed: 0.010 * S, radialSeg: 10, parent: fuselagePivot }
  );

  const mainTireGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rWheel * 0.62, -0.024 * S],
    [L.rWheel * 0.96, -0.018 * S],
    [L.rWheel, 0],
    [L.rWheel * 0.96, 0.018 * S],
    [L.rWheel * 0.62, 0.024 * S],
    [0, 0.024 * S]
  ], 20);
  const mainRimGeo = makeLatheProfile([
    [0, -0.026 * S],
    [L.rWheel * 0.56, -0.026 * S],
    [L.rWheel * 0.58, 0],
    [L.rWheel * 0.56, 0.026 * S],
    [0, 0.026 * S]
  ], 16);
  const hubCapGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(`airplane_gear_strut_f_${sideTag}`,
      [sx * 0.068 * S, L.fuseY - 0.072 * S, L.gearZ + 0.045 * S],
      [sx * (L.gearX - 0.028 * S), L.rWheel, L.gearZ],
      0.011 * S, matDarkMetal, { embed: 0.018 * S, radialSeg: 8, parent: fuselagePivot }
    );
    makeStrutBetween(`airplane_gear_strut_b_${sideTag}`,
      [sx * 0.068 * S, L.fuseY - 0.072 * S, L.gearZ - 0.055 * S],
      [sx * (L.gearX - 0.028 * S), L.rWheel, L.gearZ],
      0.011 * S, matDarkMetal, { embed: 0.018 * S, radialSeg: 8, parent: fuselagePivot }
    );

    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${sideTag}_pivot`, fuselagePivot, [sx * L.gearX, L.rWheel, L.gearZ], {
      role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const tireMesh = makeMesh(`airplane_wheel_tire_${sideTag}`, mainTireGeo, matRubber);
    tireMesh.rotation.z = Math.PI * 0.5;
    const rimMesh = makeMesh(`airplane_wheel_rim_${sideTag}`, mainRimGeo, matWheelRim);
    rimMesh.rotation.z = Math.PI * 0.5;
    const hubCap = makeMesh(`airplane_wheel_hub_${sideTag}`, hubCapGeo, matBrass);
    hubCap.position.set(sx * 0.022 * S, 0, 0);
    wPivot.add(tireMesh, rimMesh, hubCap);
  }
  mainTireGeo.dispose(); mainRimGeo.dispose(); hubCapGeo.dispose();

  // Tail Wheel Strut + Rolling Tail Wheel
  makeStrutBetween('airplane_tail_gear_strut',
    [0, L.fuseY - 0.022 * S, -0.325 * S],
    [0, L.rTailWheel, L.tailWheelZ],
    0.009 * S, matDarkMetal, { embed: 0.016 * S, radialSeg: 8, parent: fuselagePivot }
  );
  const tailWheelPivot = markNamedPart(mountPivotAtLocal('tail_wheel_pivot', fuselagePivot, [0, L.rTailWheel, L.tailWheelZ], {
    role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
  }));
  const tailTireGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rTailWheel * 0.88, -0.012 * S],
    [L.rTailWheel, 0],
    [L.rTailWheel * 0.88, 0.012 * S],
    [0, 0.014 * S]
  ], 16);
  const tailTire = makeMesh('airplane_tail_wheel_tire', tailTireGeo, matRubber);
  tailTire.rotation.z = Math.PI * 0.5;
  const tailHub = makeMesh('airplane_tail_wheel_hub', new THREE.CylinderGeometry(L.rTailWheel * 0.48, L.rTailWheel * 0.48, 0.032 * S, 12), matBrass);
  tailHub.rotation.z = Math.PI * 0.5;
  tailWheelPivot.add(tailTire, tailHub);
  tailTireGeo.dispose();

  // Sockets & Analytical Colliders
  const labelY = hasUpperWing ? L.highWingY + 0.14 * S : L.fuseY + 0.28 * S;
  addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
  addSocket('cockpit_seat', fuselagePivot, [0, L.fuseY + 0.095 * S, L.cockpitZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

  addAutoCollider(fuselagePivot, { name: 'col_airplane_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'prop' });
  addCollider({
    name: 'col_airplane_wings',
    type: 'box',
    parentNode: fuselagePivot,
    center: [0, hasUpperWing ? (L.lowWingY + L.highWingY) * 0.5 : L.lowWingY, L.wingZ],
    halfExtents: [L.halfSpan, hasUpperWing ? (L.highWingY - L.lowWingY) * 0.55 : 0.03 * S, 0.12 * S],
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
// Asset: wooden_toy_airplane | Pack: holiday | OpenPoly3D V1.0 Recipe
// Blueprint: Vintage wooden/vinyl toy biplane with spinning propeller, rolling wheels, and brass wind-up key.
// Rig: static_diorama (single fuselage_pivot root with rotor_pivot, wheel_l/r_pivot, and optional windup_key_pivot).

export const meta = {
  id: 'wooden_toy_airplane',
  name: 'Vintage Toy Airplane',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'spin_propeller', 'customizable_colorway'],
  sceneTags: ['toy', 'airplane', 'biplane', 'wooden', 'holiday', 'gift', 'prop', 'kids'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Open cockpit seat for a tiny toy pilot figure or miniature gift charm',
    interior_socket: 'Under-belly tow hook anchor for ribbon or hanging mobile display'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_barnstormer',
      options: ['crimson_barnstormer', 'sky_aviator', 'natural_beechwood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wingspan: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.02
    },
    isBiplane: {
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Barnstormer Biplane',
      values: { colorway: 'crimson_barnstormer', accentColor: '', wingspan: 0.48, isBiplane: true, hasWindupKey: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Natural Wood Monoplane',
      values: { colorway: 'natural_beechwood', accentColor: '', wingspan: 0.38, isBiplane: false, hasWindupKey: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Sky Aviator',
      values: { colorway: 'sky_aviator', accentColor: '', wingspan: 0.62, isBiplane: true, hasWindupKey: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Flyer Display',
      values: { colorway: 'sky_aviator', accentColor: '#00E5FF', wingspan: 0.50, isBiplane: true, hasWindupKey: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Racer Monoplane',
      values: { colorway: 'crimson_barnstormer', accentColor: '#FF9E2C', wingspan: 0.56, isBiplane: false, hasWindupKey: true, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wooden_toy_train',
    'painted_rocking_horse',
    'wrapped_holiday_gift_box',
    'tin_windup_robot'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_barnstormer', 'sky_aviator', 'natural_beechwood'], 'crimson_barnstormer');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wingspan = clamp(options.wingspan, 0.38, 0.62, 0.48);
  const isBiplane = options.isBiplane !== undefined ? Boolean(options.isBiplane) : true;
  const hasWindupKey = options.hasWindupKey !== undefined ? Boolean(options.hasWindupKey) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, wingspan, isBiplane, hasWindupKey, nightMode, scale: scaleVal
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
    crimson_barnstormer: {
      paint: '#C93B4B',
      wood: '#C89B65',
      trim: '#FFF6E5',
      leather: '#6B4226',
      brass: '#D4A24C',
      iron: '#3E4550',
      rubber: '#2B2F36',
      glow: '#FF9E2C'
    },
    sky_aviator: {
      paint: '#2F6FD6',
      wood: '#BA8B57',
      trim: '#FFF6E5',
      leather: '#5A3A22',
      brass: '#E0B254',
      iron: '#3A414A',
      rubber: '#282C33',
      glow: '#00E5FF'
    },
    natural_beechwood: {
      paint: '#B8844E',
      wood: '#DFC193',
      trim: '#8C5B32',
      leather: '#5C3A21',
      brass: '#D4A24C',
      iron: '#454C56',
      rubber: '#30343B',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_barnstormer;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const fuseLen = 0.44 * S;
  const zTail = -fuseLen * 0.50;
  const zNose = fuseLen * 0.50;
  const rFuse = 0.056 * S;
  const rWheel = 0.044 * S;
  const wheelW = 0.022 * S;
  const axleY = rWheel;
  const axleZ = 0.095 * S;
  const wheelTrackX = 0.092 * S;
  const fuseCenterY = 0.114 * S;
  const halfSpan = wingspan * 0.5 * S;
  const wingChord = 0.106 * S;
  const wingThick = 0.017 * S;
  const wingZ = 0.048 * S;
  const lowWingY = fuseCenterY - 0.025 * S;
  const topWingY = fuseCenterY + 0.088 * S;
  const cockpitZ = -0.026 * S;
  const tailZ = -0.174 * S;
  const tailY = fuseCenterY + 0.010 * S;
  const rProp = 0.088 * S;
  const rCowl = rFuse * 0.94;

  const L = strictLayout({
    S, fuseLen, zTail, zNose, rFuse, rWheel, wheelW, axleY, axleZ, wheelTrackX,
    fuseCenterY, halfSpan, wingChord, wingThick, wingZ, lowWingY, topWingY,
    cockpitZ, tailZ, tailY, rProp, rCowl,
    isBiplane: isBiplane ? 1 : 0,
    hasWindupKey: hasWindupKey ? 1 : 0
  });

  const matPaint = makeMat('mat_toy_paint', 'primary_surface', {
    color: pal.paint,
    roughness: 0.42,
    metalness: 0.04,
    clearcoat: 0.35,
    clearcoatRoughness: 0.28,
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_toy_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matTrim = makeMat('mat_toy_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.46,
    metalness: 0.04
  });
  const matLeather = makeMat('mat_toy_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather'
  });
  const matRubber = makeMat('mat_toy_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    aoAxis: 'radial_y',
    microTexture: true,
    microKind: 'rubber'
  });
  const matBrass = makeMat('mat_toy_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_toy_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_toy_glass', 'glass_clear', {
    color: '#AEE4FA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.48,
    depthWrite: false
  });
  const matGlow = makeMat('mat_toy_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_barnstormer;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_toy_paint) matByName.mat_toy_paint.color.set(p.paint);
    if (matByName.mat_toy_wood) matByName.mat_toy_wood.color.set(p.wood);
    if (matByName.mat_toy_trim) matByName.mat_toy_trim.color.set(p.trim);
    if (matByName.mat_toy_leather) matByName.mat_toy_leather.color.set(p.leather);
    if (matByName.mat_toy_brass) matByName.mat_toy_brass.color.set(p.brass);
    if (matByName.mat_toy_iron) matByName.mat_toy_iron.color.set(p.iron);
    if (matByName.mat_toy_rubber) matByName.mat_toy_rubber.color.set(p.rubber);
    if (matByName.mat_toy_glow) {
      matByName.mat_toy_glow.color.set(gHex);
      setDayEmissive(matByName.mat_toy_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_toy_glow, gHex, 1.45);
    }
  });

  const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
    role: 'vehicle_body',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-25, 25], y: [-180, 180], z: [-35, 35] }
  }));

  // Primary: Sculpted rounded wooden fuselage (lathe +Y rotated to +Z nose)
  const fuseProfile = [
    [0, L.zTail],
    [0.014 * S, L.zTail + 0.008 * S],
    [0.022 * S, L.zTail + 0.032 * S],
    [0.036 * S, -0.105 * S],
    [0.050 * S, -0.040 * S],
    [L.rFuse, 0.030 * S],
    [L.rFuse * 0.98, 0.115 * S],
    [L.rFuse * 0.90, 0.168 * S],
    [0, 0.172 * S]
  ];
  const fuseGeo = makeLatheProfile(fuseProfile, 24, [1.0, 1.0, 0.96], 36);
  const fuseMesh = markNamedPart(makeMesh('toy_fuselage', fuseGeo, matPaint));
  fuseMesh.rotation.x = Math.PI * 0.5;
  fuseMesh.position.set(0, L.fuseCenterY, 0);
  fuselagePivot.add(fuseMesh);
  fuseGeo.dispose();

  // Secondary: Cream racing belly band wrapped cleanly around mid-fuselage
  const bandGeo = makeLatheProfile([
    [0, -0.095 * S],
    [0.039 * S, -0.095 * S],
    [0.0525 * S, -0.040 * S],
    [L.rFuse + 0.0025 * S, 0.030 * S],
    [L.rFuse * 0.98 + 0.0025 * S, 0.092 * S],
    [0, 0.092 * S]
  ], 24, [1.0, 1.0, 0.96], 36);
  const bandMesh = makeMesh('toy_fuselage_stripe', bandGeo, matTrim);
  bandMesh.rotation.x = Math.PI * 0.5;
  bandMesh.position.set(0, L.fuseCenterY, 0);
  bandMesh.scale.set(1.01, 0.24, 1.01);
  fuselagePivot.add(bandMesh);
  bandGeo.dispose();

  // Secondary: Brass nose cowling & engine face
  const cowlProfile = [
    [0, 0.160 * S],
    [L.rCowl * 0.98, 0.160 * S],
    [L.rCowl * 1.03, 0.180 * S],
    [L.rCowl * 1.01, 0.204 * S],
    [L.rCowl * 0.84, 0.216 * S],
    [L.rCowl * 0.62, 0.218 * S],
    [L.rCowl * 0.56, 0.206 * S],
    [0, 0.206 * S]
  ];
  const cowlGeo = makeLatheProfile(cowlProfile, 24, null, 32);
  const cowlMesh = markNamedPart(makeMesh('toy_nose_cowl', cowlGeo, matBrass));
  cowlMesh.rotation.x = Math.PI * 0.5;
  cowlMesh.position.set(0, L.fuseCenterY, 0);
  fuselagePivot.add(cowlMesh);
  cowlGeo.dispose();

  const grilleGeo = new THREE.CylinderGeometry(L.rCowl * 0.58, L.rCowl * 0.58, 0.012 * S, 18);
  const grilleMesh = makeMesh('toy_engine_face', grilleGeo, matIron);
  grilleMesh.rotation.x = Math.PI * 0.5;
  grilleMesh.position.set(0, L.fuseCenterY, 0.206 * S);
  fuselagePivot.add(grilleMesh);
  grilleGeo.dispose();

  // Tertiary: Radial cylinder nubs around the nose cowling + twin side exhaust stubs
  const cylNubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.020 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const nub = makeMesh(`toy_engine_cyl_${i + 1}`, cylNubGeo, matIron);
    nub.position.set(
      Math.cos(ang) * (L.rCowl * 0.96),
      L.fuseCenterY + Math.sin(ang) * (L.rCowl * 0.96),
      0.186 * S
    );
    nub.rotation.z = ang - Math.PI * 0.5;
    fuselagePivot.add(nub);
  }
  cylNubGeo.dispose();

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `toy_exhaust_${sideTag}`,
      [sx * (L.rFuse * 0.72), L.fuseCenterY - 0.018 * S, 0.145 * S],
      [sx * (L.rFuse * 1.16), L.fuseCenterY - 0.026 * S, 0.105 * S],
      [0.0075 * S, 0.0065 * S],
      matIron,
      { embed: 0.010 * S, radialSeg: 10, parent: fuselagePivot }
    );
  }

  // Open Cockpit Coaming, Recessed Well, Wooden Seat & Windscreen
  const coamGeo = new THREE.TorusGeometry(0.036 * S, 0.0095 * S, 10, 20);
  const coamMesh = markNamedPart(makeMesh('toy_cockpit_coaming', coamGeo, matLeather));
  coamMesh.rotation.x = Math.PI * 0.5;
  coamMesh.scale.set(0.92, 1.16, 1.0);
  coamMesh.position.set(0, L.fuseCenterY + L.rFuse * 0.86, L.cockpitZ);
  fuselagePivot.add(coamMesh);
  coamGeo.dispose();

  const wellGeo = new THREE.CylinderGeometry(0.032 * S, 0.028 * S, 0.022 * S, 16);
  const wellMesh = makeMesh('toy_cockpit_well', wellGeo, matIron);
  wellMesh.scale.set(0.90, 1.0, 1.12);
  wellMesh.position.set(0, L.fuseCenterY + L.rFuse * 0.74, L.cockpitZ);
  fuselagePivot.add(wellMesh);
  wellGeo.dispose();

  const seatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.038 * S, 0.014 * S, 0.005 * S, 1, 2.4));
  const seatMesh = makeMesh('toy_cockpit_seat', seatGeo, matWood);
  seatMesh.position.set(0, L.fuseCenterY + L.rFuse * 0.90, L.cockpitZ - 0.024 * S);
  seatMesh.rotation.x = -0.18;
  fuselagePivot.add(seatMesh);
  seatGeo.dispose();

  // Miniature Brass-Framed Windscreen
  const wsFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.4));
  const wsFrame = markNamedPart(makeMesh('toy_windscreen_frame', wsFrameGeo, matBrass));
  wsFrame.position.set(0, L.fuseCenterY + L.rFuse * 1.04, L.cockpitZ + 0.044 * S);
  wsFrame.rotation.x = -0.48;
  fuselagePivot.add(wsFrame);
  wsFrameGeo.dispose();

  const wsGlassGeo = makeRoundedBox(0.040 * S, 0.020 * S, 0.004 * S, 0.0015 * S, 1, 2.2);
  const wsGlass = makeMesh('toy_windscreen_glass', wsGlassGeo, matGlass, false);
  wsGlass.position.set(0, L.fuseCenterY + L.rFuse * 1.045, L.cockpitZ + 0.045 * S);
  wsGlass.rotation.x = -0.48;
  fuselagePivot.add(wsGlass);
  wsGlassGeo.dispose();

  // Sculpted Rounded Wooden Wings Helper (inline points)
  const buildWingPoints = (hSpan, chord) => {
    const pts = [];
    const nTip = 7;
    const tipR = chord * 0.46;
    const flatHalfX = Math.max(0.02 * S, hSpan - tipR);
    for (let i = 0; i <= nTip; i++) {
      const a = -Math.PI * 0.5 + (i / nTip) * Math.PI;
      pts.push([flatHalfX + Math.cos(a) * tipR, Math.sin(a) * (chord * 0.5)]);
    }
    for (let i = 0; i <= nTip; i++) {
      const a = Math.PI * 0.5 + (i / nTip) * Math.PI;
      pts.push([-flatHalfX + Math.cos(a) * tipR, Math.sin(a) * (chord * 0.5)]);
    }
    return pts;
  };

  // Lower Main Wing
  const lowWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    buildWingPoints(L.halfSpan, L.wingChord),
    L.wingThick,
    L.wingThick * 0.34,
    { axis: 'y', bevelSegments: 2, smoothBevel: true }
  ));
  const lowWingMesh = markNamedPart(makeMesh('toy_wing_lower', lowWingGeo, matWood));
  lowWingMesh.position.set(0, L.lowWingY, L.wingZ);
  fuselagePivot.add(lowWingMesh);
  lowWingGeo.dispose();

  // Wingtip Navigation Bulbs (localized night accent <= 10%)
  const bulbBezelGeo = new THREE.CylinderGeometry(0.008 * S, 0.009 * S, 0.008 * S, 10);
  const bulbGlassGeo = new THREE.SphereGeometry(0.0068 * S, 10, 8);
  const wingLightY = isBiplane ? L.topWingY : L.lowWingY;
  const wingLightSpan = isBiplane ? L.halfSpan * 1.04 : L.halfSpan;
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const bezel = makeMesh(`toy_nav_bezel_${sideTag}`, bulbBezelGeo, matBrass);
    bezel.rotation.z = Math.PI * 0.5;
    bezel.position.set(sx * (wingLightSpan - 0.002 * S), wingLightY, L.wingZ + 0.008 * S);
    fuselagePivot.add(bezel);

    const bulb = makeMesh(`toy_nav_light_${sideTag}`, bulbGlassGeo, matGlow, false);
    bulb.position.set(sx * (wingLightSpan + 0.004 * S), wingLightY, L.wingZ + 0.008 * S);
    fuselagePivot.add(bulb);
  }
  bulbBezelGeo.dispose();
  bulbGlassGeo.dispose();

  // Wing Roundel Decals (256px crisp painted star roundels)
  const matRoundel = makeCanvasDecal('mat_toy_roundel_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = '#244A8A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.72, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
      const rr = i % 2 === 0 ? rOuter * 0.34 : rOuter * 0.14;
      const px = cx + Math.cos(a) * rr;
      const py = cy + Math.sin(a) * rr;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.44, metalness: 0.04 });

  // Upper Biplane Wing + Interplane & Cabane Struts (structure knob)
  let topWingMesh = null;
  if (isBiplane) {
    const topHalfSpan = L.halfSpan * 1.04;
    const topWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      buildWingPoints(topHalfSpan, L.wingChord * 1.04),
      L.wingThick,
      L.wingThick * 0.34,
      { axis: 'y', bevelSegments: 2, smoothBevel: true }
    ));
    topWingMesh = markNamedPart(makeMesh('toy_wing_upper', topWingGeo, matPaint));
    topWingMesh.position.set(0, L.topWingY, L.wingZ + 0.008 * S);
    fuselagePivot.add(topWingMesh);
    topWingGeo.dispose();

    const rivetCapGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const strutX = sx * (L.halfSpan * 0.68);
      for (const [zIdx, zOff] of [[1, 0.026 * S], [2, -0.026 * S]]) {
        makeStrutBetween(
          `toy_wing_strut_${sideTag}_${zIdx}`,
          [strutX, L.lowWingY, L.wingZ + zOff],
          [strutX, L.topWingY, L.wingZ + 0.008 * S + zOff],
          0.0055 * S,
          matWood,
          { embed: 0.010 * S, radialSeg: 8, parent: fuselagePivot }
        );
        const capTop = makeMesh(`toy_strut_cap_t_${sideTag}_${zIdx}`, rivetCapGeo, matBrass);
        capTop.position.set(strutX, L.topWingY + L.wingThick * 0.54, L.wingZ + 0.008 * S + zOff);
        fuselagePivot.add(capTop);
      }

      // Cabane V-struts from fuselage upper deck to upper wing center
      makeStrutBetween(
        `toy_cabane_f_${sideTag}`,
        [sx * 0.030 * S, L.fuseCenterY + L.rFuse * 0.72, L.wingZ + 0.036 * S],
        [sx * 0.048 * S, L.topWingY, L.wingZ + 0.032 * S],
        0.0048 * S,
        matIron,
        { embed: 0.010 * S, radialSeg: 8, parent: fuselagePivot }
      );
      makeStrutBetween(
        `toy_cabane_b_${sideTag}`,
        [sx * 0.030 * S, L.fuseCenterY + L.rFuse * 0.72, L.wingZ - 0.012 * S],
        [sx * 0.048 * S, L.topWingY, L.wingZ - 0.016 * S],
        0.0048 * S,
        matIron,
        { embed: 0.010 * S, radialSeg: 8, parent: fuselagePivot }
      );
    }
    rivetCapGeo.dispose();
  }

  const decalWingHost = topWingMesh || lowWingMesh;
  const roundelDiam = L.wingChord * 0.74;
  for (const sx of [-1, 1]) {
    mountSurfaceDecal(
      `toy_wing_roundel_${sx > 0 ? 'l' : 'r'}`,
      decalWingHost,
      matRoundel,
      [roundelDiam, roundelDiam],
      {
        face: '+y',
        shape: 'circle',
        offsetUV: [sx * (L.halfSpan * 0.64), 0],
        surfaceOffset: 0.004 * S,
        parent: fuselagePivot
      }
    );
  }

  // Tail Assembly: Horizontal Stabilizer + Vertical Tail Fin + Number Decal
  const hStabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    buildWingPoints(0.098 * S, 0.062 * S),
    0.012 * S,
    0.004 * S,
    { axis: 'y', bevelSegments: 2, smoothBevel: true }
  ));
  const hStabMesh = markNamedPart(makeMesh('toy_tail_plane', hStabGeo, matWood));
  hStabMesh.position.set(0, L.tailY, L.tailZ);
  fuselagePivot.add(hStabMesh);
  hStabGeo.dispose();

  const vFinPts = [
    [-0.046 * S, -0.010 * S],
    [0.044 * S, -0.010 * S],
    [0.016 * S, 0.048 * S],
    [-0.014 * S, 0.082 * S],
    [-0.042 * S, 0.076 * S],
    [-0.050 * S, 0.028 * S]
  ];
  const vFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    vFinPts,
    0.012 * S,
    0.004 * S,
    { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2, smoothBevel: true }
  ));
  const vFinMesh = markNamedPart(makeMesh('toy_tail_fin', vFinGeo, matPaint));
  vFinMesh.position.set(0, L.tailY + 0.004 * S, L.tailZ);
  fuselagePivot.add(vFinMesh);
  vFinGeo.dispose();

  const matTailNum = makeCanvasDecal('mat_toy_tail_num_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.font = 'bold 110px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('07', w * 0.5, h * 0.54, w * 0.64);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.44, metalness: 0.04 });

  for (const faceDir of ['+x', '-x']) {
    mountSurfaceDecal(
      `toy_tail_num_${faceDir === '+x' ? 'l' : 'r'}`,
      vFinMesh,
      matTailNum,
      [0.042 * S, 0.042 * S],
      {
        face: faceDir,
        shape: 'circle',
        offsetUV: [-0.012 * S, 0.004 * S],
        surfaceOffset: 0.004 * S,
        parent: fuselagePivot
      }
    );
  }

  // Spinning Front Propeller (rotor_pivot, spinAxis: 'z')
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', fuselagePivot, [0, L.fuseCenterY, L.zNose + 0.006 * S], {
    role: 'propeller_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 120, spinAxis: 'z' }
  }));

  const propShaftGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.028 * S, 12);
  const propShaft = makeMesh('toy_prop_shaft', propShaftGeo, matIron);
  propShaft.rotation.x = Math.PI * 0.5;
  propShaft.position.set(0, 0, -0.008 * S);
  rotorPivot.add(propShaft);
  propShaftGeo.dispose();

  const spinnerGeo = makeLatheProfile([
    [0, -0.004 * S],
    [0.019 * S, -0.004 * S],
    [0.018 * S, 0.008 * S],
    [0.011 * S, 0.022 * S],
    [0, 0.028 * S]
  ], 18, null, 32);
  const spinnerMesh = markNamedPart(makeMesh('toy_prop_spinner', spinnerGeo, matBrass));
  spinnerMesh.rotation.x = Math.PI * 0.5;
  spinnerMesh.position.set(0, 0, 0.002 * S);
  rotorPivot.add(spinnerMesh);
  spinnerGeo.dispose();

  const bladePts = [
    [-0.009 * S, 0.0],
    [0.009 * S, 0.0],
    [0.017 * S, L.rProp * 0.58],
    [0.013 * S, L.rProp * 0.92],
    [0.0, L.rProp],
    [-0.013 * S, L.rProp * 0.92],
    [-0.016 * S, L.rProp * 0.56]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.008 * S, 0.0026 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2, smoothBevel: true
  }));
  for (let bi = 0; bi < 2; bi++) {
    const blade = makeMesh(`toy_prop_blade_${bi + 1}`, bladeGeo, matWood);
    blade.rotation.z = bi * Math.PI;
    blade.rotation.y = bi === 0 ? 0.18 : -0.18;
    blade.position.set(0, 0, 0.003 * S);
    rotorPivot.add(blade);
  }
  bladeGeo.dispose();

  // Undercarriage V-Struts, Cross-Axle, Rolling Wheels & Rear Tail Skid
  makeStrutBetween(
    'toy_landing_axle',
    [-L.wheelTrackX, L.axleY, L.axleZ],
    [L.wheelTrackX, L.axleY, L.axleZ],
    0.006 * S,
    matIron,
    { embed: 0.010 * S, radialSeg: 10, parent: fuselagePivot }
  );

  const wheelTireGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.72, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.30],
    [L.rWheel, L.wheelW * 0.30],
    [L.rWheel * 0.72, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ], 22, null, 30);
  const wheelHubGeo = new THREE.CylinderGeometry(L.rWheel * 0.54, L.rWheel * 0.54, L.wheelW + 0.004 * S, 16);
  const wheelCapGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const axAnchorX = sx * (L.wheelTrackX - 0.018 * S);
    makeStrutBetween(
      `toy_gear_strut_f_${sideTag}`,
      [sx * 0.032 * S, L.fuseCenterY - 0.030 * S, L.axleZ + 0.028 * S],
      [axAnchorX, L.axleY, L.axleZ],
      0.0055 * S,
      matIron,
      { embed: 0.010 * S, radialSeg: 8, parent: fuselagePivot }
    );
    makeStrutBetween(
      `toy_gear_strut_b_${sideTag}`,
      [sx * 0.032 * S, L.fuseCenterY - 0.030 * S, L.axleZ - 0.032 * S],
      [axAnchorX, L.axleY, L.axleZ],
      0.0055 * S,
      matIron,
      { embed: 0.010 * S, radialSeg: 8, parent: fuselagePivot }
    );

    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${sideTag}_pivot`, fuselagePivot, [sx * L.wheelTrackX, L.axleY, L.axleZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const tire = makeMesh(`toy_wheel_tire_${sideTag}`, wheelTireGeo, matRubber);
    tire.rotation.z = Math.PI * 0.5;
    wPivot.add(tire);

    const hub = makeMesh(`toy_wheel_hub_${sideTag}`, wheelHubGeo, matWood);
    hub.rotation.z = Math.PI * 0.5;
    wPivot.add(hub);

    const cap = makeMesh(`toy_wheel_cap_${sideTag}`, wheelCapGeo, matBrass);
    cap.position.set(sx * (L.wheelW * 0.5 + 0.002 * S), 0, 0);
    wPivot.add(cap);
  }
  wheelTireGeo.dispose();
  wheelHubGeo.dispose();
  wheelCapGeo.dispose();

  // Rear Wooden Tail Skid touching ground plane (3-point ground contact)
  makeStrutBetween(
    'toy_tail_skid_strut',
    [0, L.tailY - 0.006 * S, L.tailZ + 0.008 * S],
    [0, 0.010 * S, L.tailZ - 0.016 * S],
    0.0055 * S,
    matWood,
    { embed: 0.008 * S, radialSeg: 8, parent: fuselagePivot }
  );
  const skidShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.012 * S, 0.034 * S, 0.004 * S, 1, 2.4));
  const skidShoe = makeMesh('toy_tail_skid_shoe', skidShoeGeo, matBrass);
  skidShoe.position.set(0, 0.006 * S, L.tailZ - 0.016 * S);
  fuselagePivot.add(skidShoe);
  skidShoeGeo.dispose();

  // Asymmetric Hero Detail: Brass Wind-Up Key on Left Flank (structure knob)
  if (hasWindupKey) {
    const keyX = L.rFuse * 0.90;
    const keyY = L.fuseCenterY - 0.006 * S;
    const keyZ = -0.056 * S;

    const escGeo = new THREE.CylinderGeometry(0.015 * S, 0.017 * S, 0.010 * S, 14);
    const escMesh = makeMesh('toy_windup_escutcheon', escGeo, matBrass);
    escMesh.rotation.z = Math.PI * 0.5;
    escMesh.position.set(keyX - 0.002 * S, keyY, keyZ);
    fuselagePivot.add(escMesh);
    escGeo.dispose();

    const keyPivot = markNamedPart(mountPivotAtLocal('windup_key_pivot', fuselagePivot, [keyX + 0.006 * S, keyY, keyZ], {
      role: 'windup_key',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] },
      idleMotion: { spinRpm: 18, spinAxis: 'x' }
    }));

    const stemGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.032 * S, 10);
    const stem = makeMesh('toy_windup_stem', stemGeo, matBrass);
    stem.rotation.z = Math.PI * 0.5;
    stem.position.set(0.010 * S, 0, 0);
    keyPivot.add(stem);
    stemGeo.dispose();

    const bowLoopGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 16);
    for (const sz of [-1, 1]) {
      const loop = makeMesh(`toy_windup_bow_${sz > 0 ? 'f' : 'b'}`, bowLoopGeo, matBrass);
      loop.rotation.y = Math.PI * 0.5;
      loop.position.set(0.034 * S, 0, sz * 0.015 * S);
      keyPivot.add(loop);
    }
    bowLoopGeo.dispose();
  }

  // Sockets & Analytical Colliders
  addSocket('top_stack', fuselagePivot, [0, L.fuseCenterY + L.rFuse * 0.88, L.cockpitZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', fuselagePivot, [0, L.lowWingY - 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider([fuseMesh, cowlMesh, hStabMesh, vFinMesh], {
    name: 'col_airplane_fuselage',
    type: 'box',
    parentNode: fuselagePivot,
    layer: 'prop'
  });
  addAutoCollider(topWingMesh ? [lowWingMesh, topWingMesh] : [lowWingMesh], {
    name: 'col_airplane_wings',
    type: 'box',
    parentNode: fuselagePivot,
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
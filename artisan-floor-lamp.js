// Asset: artisan_floor_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculpted mid-century artisan floor lamp with cantilevered swan-neck arch, double-walled linen shade,
// optional walnut gallery tray, secondary reading arm, rear braided cord + foot switch, and day/night Edison glow.

export const meta = {
  id: 'artisan_floor_lamp',
  name: 'Artisan Floor Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'tiltable_shade', 'customizable_colorway'],
  sceneTags: ['lamp', 'floor_lamp', 'lighting', 'interior', 'brass', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside main lamp shade at Edison bulb core for warm light or status VFX',
    top_stack: 'Side tray surface (or top finial when tray is omitted) for placing a mug or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'nordic_cream', 'midnight_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.72,
      min: 1.45,
      max: 2.05,
      step: 0.05
    },
    hasReadingArm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTrayShelf: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut & Brass Hero',
      values: { colorway: 'walnut_brass', accentColor: '', lampHeight: 1.72, hasReadingArm: true, hasTrayShelf: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nordic Lamp',
      values: { colorway: 'nordic_cream', accentColor: '', lampHeight: 1.45, hasReadingArm: false, hasTrayShelf: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Studio Arch',
      values: { colorway: 'midnight_copper', accentColor: '', lampHeight: 2.05, hasReadingArm: true, hasTrayShelf: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Warm Evening Reading',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', lampHeight: 1.78, hasReadingArm: true, hasTrayShelf: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Nordic Tray Lounge',
      values: { colorway: 'nordic_cream', accentColor: '#FFE08A', lampHeight: 1.62, hasReadingArm: false, hasTrayShelf: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_desk_lamp',
    'wall_sconce_lantern',
    'midcentury_armchair',
    'walnut_side_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'nordic_cream', 'midnight_copper'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 1.45, 2.05, 1.72);
  const hasReadingArm = options.hasReadingArm !== undefined ? Boolean(options.hasReadingArm) : true;
  const hasTrayShelf = options.hasTrayShelf !== undefined ? Boolean(options.hasTrayShelf) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, hasReadingArm, hasTrayShelf, nightMode, scale: scaleVal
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
    walnut_brass:    { base: '#E4DED4', wood: '#7D4F2D', metal: '#D4A24C', dark: '#2E333B', shade: '#F5E9D3', ceramic: '#3B6E5C', glow: '#FFAA3B' },
    nordic_cream:    { base: '#EFECE6', wood: '#C9A475', metal: '#C2CBD4', dark: '#464E59', shade: '#FFF8EC', ceramic: '#4B79A1', glow: '#FFE28A' },
    midnight_copper: { base: '#343A44', wood: '#4E3629', metal: '#C87849', dark: '#1F2329', shade: '#E8D9C5', ceramic: '#9E3E4C', glow: '#FF9238' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const padH = 0.008 * S;
  const plinthH = 0.054 * S;
  const rBase = 0.205 * S;
  const rStem = 0.016 * S;
  const stemTopY = totalH * 0.84;
  const archPeakY = totalH * 0.96;
  const knuckleY = totalH * 0.88;
  const knuckleZ = 0.195 * S;
  const shadeH = 0.285 * S;
  const rShadeTop = 0.125 * S;
  const rShadeBot = 0.215 * S;
  const trayY = totalH * 0.42;
  const rTray = 0.148 * S;
  const trayX = 0.155 * S;
  const trayZ = 0.045 * S;
  const readMountY = totalH * 0.66;
  const rSwitch = 0.046 * S;

  const L = strictLayout({
    S, totalH, padH, plinthH, rBase, rStem, stemTopY, archPeakY,
    knuckleY, knuckleZ, shadeH, rShadeTop, rShadeBot,
    trayY, rTray, trayX, trayZ, readMountY, rSwitch,
    hasReadingArm, hasTrayShelf
  });

  const matBase = makeMat('mat_lamp_base', 'stone_mineral', {
    color: pal.base, roughness: 0.36, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matMetal = makeMat('mat_lamp_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_lamp_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.82, metalness: 0.08, microKind: 'rubber'
  });
  const matShade = makeMat('mat_lamp_shade', 'cloth_accent', {
    color: pal.shade, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCeramic = makeMat('mat_lamp_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.42, metalness: 0.04
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#FFFDF6', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_base) matByName.mat_lamp_base.color.set(p.base);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_metal) matByName.mat_lamp_metal.color.set(p.metal);
    if (matByName.mat_lamp_dark) matByName.mat_lamp_dark.color.set(p.dark);
    if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
    if (matByName.mat_lamp_ceramic) matByName.mat_lamp_ceramic.color.set(p.ceramic);
    if (matByName.mat_lamp_bulb) {
      matByName.mat_lamp_bulb.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_bulb, gHex, 0.28);
      setNightEmissive(matByName.mat_lamp_bulb, gHex, 1.75);
    }
  });

  const segLathe = lodSeg(18, 12);
  const segSmall = lodSeg(12, 8);

  // 1. Base Plinth, Anti-Slip Pad, Brass Collar & Maker Plaque
  const padGeo = makeLatheProfile([
    [0, 0], [L.rBase * 0.96, 0], [L.rBase * 0.96, L.padH], [0, L.padH]
  ], segLathe);
  const padMesh = makeMesh('lamp_floor_pad', padGeo, matDark);
  animGroup.add(padMesh);
  padGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, L.padH - 0.002 * S],
    [L.rBase, L.padH - 0.002 * S],
    [L.rBase, L.padH + L.plinthH * 0.42],
    [L.rBase * 0.93, L.padH + L.plinthH * 0.78],
    [L.rBase * 0.80, L.padH + L.plinthH],
    [0, L.padH + L.plinthH]
  ], segLathe);
  const plinthMesh = markNamedPart(makeMesh('lamp_base_plinth', plinthGeo, matBase));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const baseRingGeo = makeLatheProfile([
    [0, L.padH + L.plinthH - 0.004 * S],
    [L.rBase * 0.72, L.padH + L.plinthH - 0.004 * S],
    [L.rBase * 0.68, L.padH + L.plinthH + 0.014 * S],
    [L.rBase * 0.42, L.padH + L.plinthH + 0.022 * S],
    [0, L.padH + L.plinthH + 0.022 * S]
  ], segLathe);
  const baseRingMesh = makeMesh('lamp_base_trim_ring', baseRingGeo, matMetal);
  animGroup.add(baseRingMesh);
  baseRingGeo.dispose();

  const baseCollarY = L.padH + L.plinthH + 0.018 * S;
  const collarGeo = makeLatheProfile([
    [0, baseCollarY - 0.006 * S],
    [0.056 * S, baseCollarY - 0.006 * S],
    [0.048 * S, baseCollarY + 0.036 * S],
    [0.032 * S, baseCollarY + 0.072 * S],
    [0, baseCollarY + 0.072 * S]
  ], segSmall);
  const baseCollarMesh = markNamedPart(makeMesh('lamp_base_collar', collarGeo, matMetal));
  animGroup.add(baseCollarMesh);
  collarGeo.dispose();

  const plaqueHost = makeMesh('lamp_maker_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.028 * S, 0.012 * S, 0.004 * S, 1, 2.6)), matMetal);
  plaqueHost.position.set(0, L.padH + L.plinthH * 0.48, L.rBase * 0.94);
  plaqueHost.rotation.x = -0.32;
  animGroup.add(plaqueHost);

  const matPlaqueDecal = makeCanvasDecal('mat_lamp_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B659';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5D68A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('lamp_plaque_label', plaqueHost, matPlaqueDecal, [0.064 * S, 0.022 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Rear Power Cord & Inline Foot Switch (Back-3/4 Detail)
  const grommetGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.013 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const grommetMesh = makeMesh('lamp_cord_grommet', grommetGeo, matDark);
  grommetMesh.rotation.x = -Math.PI * 0.5;
  grommetMesh.position.set(0, L.padH + 0.016 * S, -L.rBase + 0.008 * S);
  animGroup.add(grommetMesh);
  grommetGeo.dispose();

  const swX = -0.145 * S;
  const swZ = -L.rBase - 0.135 * S;
  const cordPts = [
    [0, L.padH + 0.015 * S, -L.rBase + 0.004 * S],
    [-0.02 * S, 0.012 * S, -L.rBase - 0.045 * S],
    [-0.08 * S, 0.009 * S, -L.rBase - 0.095 * S],
    [swX, 0.010 * S, swZ]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0075 * S, lodSeg(14, 10), 8, { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('lamp_power_cord', cordGeo, matDark));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const swBodyGeo = makeLatheProfile([
    [0, 0], [L.rSwitch, 0], [L.rSwitch, 0.018 * S], [L.rSwitch * 0.84, 0.026 * S], [0, 0.026 * S]
  ], segSmall);
  const swBody = markNamedPart(makeMesh('lamp_foot_switch', swBodyGeo, matDark));
  swBody.position.set(swX, 0, swZ);
  animGroup.add(swBody);
  swBodyGeo.dispose();

  const swBtnGeo = makeLatheProfile([
    [0, 0.022 * S], [L.rSwitch * 0.52, 0.022 * S], [L.rSwitch * 0.46, 0.036 * S], [0, 0.038 * S]
  ], segSmall);
  const swBtn = makeMesh('lamp_foot_switch_btn', swBtnGeo, matMetal);
  swBtn.position.set(swX, 0, swZ);
  animGroup.add(swBtn);
  swBtnGeo.dispose();

  const swLed = makeMesh('lamp_switch_led', new THREE.SphereGeometry(0.0065 * S, 8, 6), matBulb, false);
  swLed.position.set(swX + L.rSwitch * 0.62, 0.024 * S, swZ + L.rSwitch * 0.25);
  animGroup.add(swLed);

  // 3. Vertical Pole, Turned Wood Sleeves & Cantilevered Swan-Neck Arch
  const poleGeo = makeLatheProfile([
    [0, baseCollarY + 0.04 * S],
    [L.rStem, baseCollarY + 0.04 * S],
    [L.rStem, L.stemTopY + 0.015 * S],
    [0, L.stemTopY + 0.015 * S]
  ], segSmall);
  const poleMesh = markNamedPart(makeMesh('lamp_main_stem', poleGeo, matMetal));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const sleeveLowY = L.totalH * 0.14;
  const sleeveLowH = L.totalH * 0.18;
  const sleeveLowGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.032 * S, sleeveLowH * 0.35],
    [0.030 * S, sleeveLowH * 0.72], [0.022 * S, sleeveLowH], [0, sleeveLowH]
  ], segLathe);
  const sleeveLow = markNamedPart(makeMesh('lamp_wood_sleeve_low', sleeveLowGeo, matWood));
  sleeveLow.position.set(0, sleeveLowY, 0);
  animGroup.add(sleeveLow);
  sleeveLowGeo.dispose();

  const sleeveMidY = L.totalH * 0.52;
  const sleeveMidH = L.totalH * 0.11;
  const sleeveMidGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.028 * S, sleeveMidH * 0.5], [0.022 * S, sleeveMidH], [0, sleeveMidH]
  ], segLathe);
  const sleeveMid = makeMesh('lamp_wood_sleeve_mid', sleeveMidGeo, matWood);
  sleeveMid.position.set(0, sleeveMidY, 0);
  animGroup.add(sleeveMid);
  sleeveMidGeo.dispose();

  const ringCollarGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.029 * S, 0.014 * S], [0.026 * S, 0.028 * S], [0, 0.028 * S]
  ], segSmall);
  for (const [idx, cy] of [
    [1, sleeveLowY - 0.016 * S],
    [2, sleeveLowY + sleeveLowH - 0.008 * S],
    [3, sleeveMidY - 0.014 * S],
    [4, sleeveMidY + sleeveMidH - 0.008 * S]
  ]) {
    const ring = makeMesh(`lamp_stem_collar_${idx}`, ringCollarGeo, matMetal);
    ring.position.set(0, cy, 0);
    animGroup.add(ring);
  }
  ringCollarGeo.dispose();

  const archPts = [
    [0, L.stemTopY - 0.015 * S, 0],
    [0, L.stemTopY + 0.085 * S, 0.018 * S],
    [0, L.archPeakY, 0.095 * S],
    [0, L.archPeakY - 0.018 * S, 0.168 * S],
    [0, L.knuckleY + 0.018 * S, L.knuckleZ]
  ];
  const archGeo = makeTaperedTube(archPts, [L.rStem * 1.05, L.rStem, L.rStem * 0.94, L.rStem * 0.88, L.rStem * 0.84], lodSeg(16, 10), 10, { capEnds: true });
  const archMesh = markNamedPart(makeMesh('lamp_swan_arch', archGeo, matMetal));
  animGroup.add(archMesh);
  archGeo.dispose();

  const knuckleMesh = markNamedPart(makeMesh('lamp_arch_knuckle', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.052 * S, 0.012 * S, 2, 2.5)), matMetal));
  knuckleMesh.position.set(0, L.knuckleY, L.knuckleZ);
  animGroup.add(knuckleMesh);

  const knobGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.017 * S, 0.014 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const knob = makeMesh(`lamp_knuckle_knob_${sgn > 0 ? 'l' : 'r'}`, knobGeo, matWood);
    knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sgn * 0.024 * S, L.knuckleY, L.knuckleZ);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  // 4. Main Shade Pivot, Double-Walled Linen Shade, Spider Struts & Edison Bulb Core
  const shadePivot = markNamedPart(mountPivotAtLocal('shade_pivot', animGroup, [0, L.knuckleY, L.knuckleZ], {
    role: 'shade_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 35] }
  }));
  const shadeOff = makeOffsetGroup(shadePivot, 'shade_tilt_offset', { rot: [0.10, 0, 0] });

  const finialGeo = makeLatheProfile([
    [0, 0.018 * S], [0.022 * S, 0.018 * S], [0.018 * S, 0.042 * S],
    [0.026 * S, 0.064 * S], [0.012 * S, 0.088 * S], [0, 0.095 * S]
  ], segSmall);
  const finialMesh = makeMesh('lamp_top_finial', finialGeo, matMetal);
  shadeOff.add(finialMesh);
  finialGeo.dispose();

  const shadeTopY = -0.022 * S;
  const shadeBotY = shadeTopY - L.shadeH;
  const wallT = 0.012 * S;
  const shadeGeo = makeLatheProfile([
    [L.rShadeTop - wallT, shadeTopY],
    [L.rShadeTop, shadeTopY],
    [L.rShadeTop + (L.rShadeBot - L.rShadeTop) * 0.45, shadeTopY - L.shadeH * 0.45],
    [L.rShadeBot, shadeBotY],
    [L.rShadeBot - wallT, shadeBotY],
    [L.rShadeTop - wallT + (L.rShadeBot - L.rShadeTop) * 0.45, shadeTopY - L.shadeH * 0.45],
    [L.rShadeTop - wallT, shadeTopY]
  ], lodSeg(22, 14));
  const shadeMesh = markNamedPart(makeMesh('lamp_linen_shade', shadeGeo, matShade));
  shadeOff.add(shadeMesh);
  shadeGeo.dispose();

  const topTrim = makeMesh('lamp_shade_rim_top', new THREE.TorusGeometry(L.rShadeTop - wallT * 0.4, 0.007 * S, 8, segLathe), matMetal);
  topTrim.rotation.x = Math.PI * 0.5;
  topTrim.position.set(0, shadeTopY, 0);
  const botTrim = makeMesh('lamp_shade_rim_bot', new THREE.TorusGeometry(L.rShadeBot - wallT * 0.4, 0.008 * S, 8, segLathe), matMetal);
  botTrim.rotation.x = Math.PI * 0.5;
  botTrim.position.set(0, shadeBotY, 0);
  shadeOff.add(topTrim, botTrim);

  const socketCupGeo = makeLatheProfile([
    [0, 0.012 * S], [0.026 * S, 0.012 * S], [0.032 * S, -0.025 * S],
    [0.036 * S, -0.075 * S], [0.028 * S, -0.088 * S], [0, -0.088 * S]
  ], segSmall);
  const socketCup = markNamedPart(makeMesh('lamp_bulb_socket', socketCupGeo, matMetal));
  shadeOff.add(socketCup);
  socketCupGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const rx = Math.cos(ang) * (L.rShadeTop - wallT * 0.6);
    const rz = Math.sin(ang) * (L.rShadeTop - wallT * 0.6);
    makeStrutBetween(
      `lamp_shade_spider_${i + 1}`,
      [0, shadeTopY - 0.018 * S, 0],
      [rx, shadeTopY - 0.006 * S, rz],
      0.0055 * S,
      matMetal,
      { parent: shadeOff, embed: 0.008 * S }
    );
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', shadeOff, [0, -0.145 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const filGeo = makeLatheProfile([
    [0, 0.048 * S], [0.014 * S, 0.042 * S], [0.022 * S, 0.005 * S],
    [0.016 * S, -0.028 * S], [0, -0.034 * S]
  ], 10);
  const filMesh = markNamedPart(makeMesh('lamp_edison_filament', filGeo, matBulb, false));
  corePivot.add(filMesh);
  filGeo.dispose();

  const globeGeo = makeLatheProfile([
    [0, 0.060 * S], [0.024 * S, 0.056 * S], [0.046 * S, 0.008 * S],
    [0.042 * S, -0.036 * S], [0.022 * S, -0.058 * S], [0, -0.064 * S]
  ], segSmall);
  const globeMesh = markNamedPart(makeMesh('lamp_edison_globe', globeGeo, matGlass, false));
  corePivot.add(globeMesh);
  globeGeo.dispose();

  const chainX = 0.036 * S;
  const chainZ = 0.022 * S;
  makeStrutBetween('lamp_pull_chain', [chainX * 0.6, -0.065 * S, chainZ * 0.6], [chainX, shadeBotY - 0.085 * S, chainZ], 0.0032 * S, matMetal, { parent: shadeOff, embed: 0.006 * S });
  const fobGeo = makeLatheProfile([
    [0, 0.016 * S], [0.008 * S, 0.010 * S], [0.013 * S, -0.006 * S], [0.007 * S, -0.018 * S], [0, -0.022 * S]
  ], 10);
  const fobMesh = markNamedPart(makeMesh('lamp_pull_fob', fobGeo, matWood));
  fobMesh.position.set(chainX, shadeBotY - 0.095 * S, chainZ);
  shadeOff.add(fobMesh);
  fobGeo.dispose();

  // 5. Optional Structure Knob: Mid-Stem Walnut Side Tray + Ceramic Coaster & Mug
  if (L.hasTrayShelf) {
    const trayCollar = makeMesh('lamp_tray_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.058 * S, 0.052 * S, 0.010 * S, 1, 2.6)), matMetal);
    trayCollar.position.set(0, L.trayY - 0.035 * S, 0);
    animGroup.add(trayCollar);

    makeStrutBetween('lamp_tray_arm', [0, L.trayY - 0.035 * S, 0], [L.trayX, L.trayY - 0.012 * S, L.trayZ], 0.012 * S, matMetal, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('lamp_tray_brace', [0, L.trayY - 0.115 * S, 0], [L.trayX * 0.72, L.trayY - 0.020 * S, L.trayZ * 0.72], 0.008 * S, matMetal, { parent: animGroup, embed: 0.012 * S });

    const trayGeo = makeLatheProfile([
      [0, -0.022 * S], [L.rTray * 0.88, -0.022 * S], [L.rTray, -0.006 * S],
      [L.rTray, 0.012 * S], [L.rTray - 0.014 * S, 0.012 * S],
      [L.rTray - 0.018 * S, 0.0], [0, 0.0]
    ], segLathe);
    const trayMesh = markNamedPart(makeMesh('lamp_side_tray', trayGeo, matWood));
    trayMesh.position.set(L.trayX, L.trayY, L.trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const railRing = makeMesh('lamp_tray_rail', new THREE.TorusGeometry(L.rTray - 0.008 * S, 0.0045 * S, 8, segLathe), matMetal);
    railRing.rotation.x = Math.PI * 0.5;
    railRing.position.set(L.trayX, L.trayY + 0.034 * S, L.trayZ);
    animGroup.add(railRing);

    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const px = L.trayX + Math.cos(a) * (L.rTray - 0.008 * S);
      const pz = L.trayZ + Math.sin(a) * (L.rTray - 0.008 * S);
      makeStrutBetween(`lamp_tray_post_${i + 1}`, [px, L.trayY + 0.006 * S, pz], [px, L.trayY + 0.036 * S, pz], 0.004 * S, matMetal, { parent: animGroup, embed: 0.006 * S });
    }

    const coasterGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.042 * S, 0.007 * S], [0, 0.007 * S]], segSmall);
    const coasterMesh = makeMesh('lamp_tray_coaster', coasterGeo, matBase);
    coasterMesh.position.set(L.trayX + 0.024 * S, L.trayY, L.trayZ + 0.018 * S);
    animGroup.add(coasterMesh);
    coasterGeo.dispose();

    const mugGeo = makeLatheProfile([
      [0, 0], [0.030 * S, 0], [0.034 * S, 0.056 * S], [0.028 * S, 0.056 * S],
      [0.025 * S, 0.008 * S], [0, 0.008 * S]
    ], segSmall);
    const mugGroup = makeGroup('lamp_tray_mug_group');
    mugGroup.position.set(L.trayX + 0.024 * S, L.trayY + 0.006 * S, L.trayZ + 0.018 * S);
    mugGroup.rotation.y = (rand() - 0.5) * 0.8 + 0.4;
    const mugMesh = markNamedPart(makeMesh('lamp_tray_mug', mugGeo, matCeramic));
    const mugHandle = makeMesh('lamp_tray_mug_handle', new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 6, 10, Math.PI), matCeramic);
    mugHandle.rotation.z = -Math.PI * 0.5;
    mugHandle.position.set(0.031 * S, 0.030 * S, 0);
    mugGroup.add(mugMesh, mugHandle);
    animGroup.add(mugGroup);
    mugGeo.dispose();
  }

  // 6. Optional Structure Knob: Secondary Gooseneck Reading Arm
  if (L.hasReadingArm) {
    const readClamp = markNamedPart(makeMesh('lamp_read_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.056 * S, 0.048 * S, 0.010 * S, 1, 2.6)), matMetal));
    readClamp.position.set(0, L.readMountY, 0);
    animGroup.add(readClamp);

    const readPts = [
      [-0.016 * S, L.readMountY, 0],
      [-0.125 * S, L.readMountY + 0.045 * S, 0.035 * S],
      [-0.225 * S, L.readMountY + 0.015 * S, 0.095 * S],
      [-0.255 * S, L.readMountY - 0.045 * S, 0.135 * S]
    ];
    const readArmGeo = makeTaperedTube(readPts, [0.010 * S, 0.009 * S, 0.0085 * S, 0.008 * S], lodSeg(14, 10), 8, { capEnds: true });
    const readArmMesh = markNamedPart(makeMesh('lamp_read_arm', readArmGeo, matMetal));
    animGroup.add(readArmMesh);
    readArmGeo.dispose();

    const rReadShade = 0.078 * S;
    const readShadeGeo = makeLatheProfile([
      [0, 0.042 * S], [0.024 * S, 0.040 * S], [0.054 * S, 0.012 * S],
      [rReadShade, -0.055 * S], [rReadShade - 0.008 * S, -0.055 * S],
      [0.046 * S, 0.004 * S], [0, 0.026 * S]
    ], segSmall);
    const readHead = makeGroup('lamp_read_head_group');
    readHead.position.set(-0.255 * S, L.readMountY - 0.052 * S, 0.135 * S);
    readHead.rotation.set(0.32, 0.25, 0.24);
    const readShadeMesh = markNamedPart(makeMesh('lamp_read_shade', readShadeGeo, matCeramic));
    const readTrim = makeMesh('lamp_read_rim', new THREE.TorusGeometry(rReadShade - 0.004 * S, 0.0045 * S, 6, segSmall), matMetal);
    readTrim.rotation.x = Math.PI * 0.5;
    readTrim.position.set(0, -0.055 * S, 0);
    const readBulb = makeMesh('lamp_read_bulb', new THREE.SphereGeometry(0.024 * S, 8, 6), matBulb, false);
    readBulb.position.set(0, -0.012 * S, 0);
    readHead.add(readShadeMesh, readTrim, readBulb);
    animGroup.add(readHead);
    readShadeGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  if (L.hasTrayShelf) {
    addSocket('top_stack', animGroup, [L.trayX - 0.032 * S, L.trayY + 0.002 * S, L.trayZ - 0.015 * S], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  } else {
    addSocket('top_stack', shadeOff, [0, 0.095 * S, 0], [0, 0, 0], {
      accepts: ['prop_small', 'vfx_status']
    });
  }

  addAutoCollider([plinthMesh, poleMesh, archMesh], {
    name: 'col_lamp_stand',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(shadeMesh, {
    name: 'col_lamp_shade',
    type: 'box',
    parentNode: shadeOff,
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
// Asset: wall_sconce_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Wall-mounted artisan lantern sconce with gooseneck arm, removable protective cage, pull-chain switch, and day/night emissive core.
export const meta = {
  id: 'wall_sconce_lamp',
  name: 'Wall Sconce Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['lamp', 'sconce', 'wall', 'lantern', 'lighting', 'interior', 'exterior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Flush rear wall anchor center facing outward along +Z',
    vfx_emitter: 'Lantern filament core center for attaching warm glow, flame, or ambient moth VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_brass',
      options: ['aged_brass', 'wrought_iron', 'copper_verdigris']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armReach: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.48,
      step: 0.02
    },
    cageRibCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 2
    },
    hasPullChain: {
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
      label: 'Aged Brass Lantern Sconce',
      values: { colorway: 'aged_brass', accentColor: '', armReach: 0.34, cageRibCount: 4, hasPullChain: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Iron Globe Sconce',
      values: { colorway: 'wrought_iron', accentColor: '', armReach: 0.24, cageRibCount: 0, hasPullChain: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Verdigris Corridor Lamp',
      values: { colorway: 'copper_verdigris', accentColor: '', armReach: 0.48, cageRibCount: 6, hasPullChain: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Warm Amber Night Sconce',
      values: { colorway: 'aged_brass', accentColor: '#FF9E2C', armReach: 0.36, cageRibCount: 4, hasPullChain: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Arcane Iron Cage Sconce',
      values: { colorway: 'wrought_iron', accentColor: '#00E5FF', armReach: 0.42, cageRibCount: 6, hasPullChain: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'hanging_brass_chandelier',
    'wooden_tavern_table_lamp',
    'street_iron_lamppost',
    'vintage_wall_light_switch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_brass', 'wrought_iron', 'copper_verdigris'], 'aged_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armReach = clamp(options.armReach, 0.24, 0.48, 0.34);
  const rawRibs = clampInt(options.cageRibCount, 0, 6, 4);
  const cageRibCount = rawRibs <= 1 ? 0 : (rawRibs <= 4 ? 4 : 6);
  const hasPullChain = options.hasPullChain !== undefined ? Boolean(options.hasPullChain) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, armReach, cageRibCount, hasPullChain, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    aged_brass:       { plinth: '#6E4726', frame: '#B5893D', trim: '#DFB664', ceramic: '#FFF6E5', glass: '#FFE9C2', glow: '#FF9E2C' },
    wrought_iron:     { plinth: '#525964', frame: '#3A414A', trim: '#98A6B5', ceramic: '#F2ECE1', glass: '#D8EEFF', glow: '#FFB14A' },
    copper_verdigris: { plinth: '#5A3A22', frame: '#4C7A6F', trim: '#C97B53', ceramic: '#FFF4E0', glass: '#DDF7EE', glow: '#FF9638' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 0.21 * S;
  const plinthH = 0.40 * S;
  const plinthD = 0.026 * S;
  const plateW = 0.165 * S;
  const plateH = 0.34 * S;
  const plateD = 0.024 * S;
  const plateFrontZ = plinthD + plateD;
  const upperBossY = 0.068 * S;
  const lowerBossY = -0.048 * S;
  const rBoss = 0.042 * S;
  const lampZ = plateFrontZ + armReach * S;
  const hoodTopY = 0.125 * S;
  const rHood = 0.128 * S;
  const rGlobeMax = 0.092 * S;
  const globeTopY = hoodTopY - 0.056 * S;
  const globeBotY = globeTopY - 0.205 * S;
  const bulbY = (globeTopY + globeBotY) * 0.5 + 0.012 * S;
  const rBulb = 0.036 * S;
  const L = strictLayout({
    S, plinthW, plinthH, plinthD, plateW, plateH, plateD, plateFrontZ,
    upperBossY, lowerBossY, rBoss, lampZ, hoodTopY, rHood, rGlobeMax,
    globeTopY, globeBotY, bulbY, rBulb, cageRibCount, hasPullChain
  });

  const matPlinth = makeMat('mat_sconce_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.78, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_sconce_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_sconce_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCeramic = makeMat('mat_sconce_reflector', 'primary_surface', {
    color: pal.ceramic, roughness: 0.46, metalness: 0.04,
    emissive: nightMode ? glowHex : '#000000', emissiveIntensity: nightMode ? 0.20 : 0.0,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.20,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_sconce_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matBulb = makeMat('mat_sconce_bulb', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sconce_plinth) matByName.mat_sconce_plinth.color.set(p.plinth);
    if (matByName.mat_sconce_frame) matByName.mat_sconce_frame.color.set(p.frame);
    if (matByName.mat_sconce_trim) matByName.mat_sconce_trim.color.set(p.trim);
    if (matByName.mat_sconce_glass) matByName.mat_sconce_glass.color.set(p.glass);
    if (matByName.mat_sconce_reflector) {
      matByName.mat_sconce_reflector.color.set(p.ceramic);
      setDayEmissive(matByName.mat_sconce_reflector, '#000000', 0.0);
      setNightEmissive(matByName.mat_sconce_reflector, gHex, 0.20);
    }
    if (matByName.mat_sconce_bulb) {
      matByName.mat_sconce_bulb.color.set(gHex);
      setDayEmissive(matByName.mat_sconce_bulb, gHex, 0.26);
      setNightEmissive(matByName.mat_sconce_bulb, gHex, 1.65);
    }
  });

  const segLathe = lodSeg(20, 12);

  const plinthPts = [
    [-L.plinthW * 0.44, L.plinthH * 0.42],
    [0, L.plinthH * 0.50],
    [L.plinthW * 0.44, L.plinthH * 0.42],
    [L.plinthW * 0.50, L.plinthH * 0.14],
    [L.plinthW * 0.50, -L.plinthH * 0.28],
    [L.plinthW * 0.36, -L.plinthH * 0.44],
    [0, -L.plinthH * 0.50],
    [-L.plinthW * 0.36, -L.plinthH * 0.44],
    [-L.plinthW * 0.50, -L.plinthH * 0.28],
    [-L.plinthW * 0.50, L.plinthH * 0.14]
  ];
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthPts, L.plinthD, 0.008 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('sconce_wall_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, 0, L.plinthD * 0.5);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const platePts = [
    [-L.plateW * 0.42, L.plateH * 0.42],
    [0, L.plateH * 0.50],
    [L.plateW * 0.42, L.plateH * 0.42],
    [L.plateW * 0.50, L.plateH * 0.12],
    [L.plateW * 0.50, -L.plateH * 0.28],
    [L.plateW * 0.34, -L.plateH * 0.44],
    [0, -L.plateH * 0.50],
    [-L.plateW * 0.34, -L.plateH * 0.44],
    [-L.plateW * 0.50, -L.plateH * 0.28],
    [-L.plateW * 0.50, L.plateH * 0.12]
  ];
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateD, 0.006 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const plateMesh = markNamedPart(makeMesh('sconce_backplate', plateGeo, matFrame));
  plateMesh.position.set(0, 0, L.plinthD + L.plateD * 0.5);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const conduitGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.032 * S, 0.007 * S, 2, 2.4));
  const conduitMesh = makeMesh('sconce_top_conduit', conduitGeo, matTrim);
  conduitMesh.position.set(0, L.plinthH * 0.47, L.plinthD * 0.55);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const washerGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.008 * S, 6);
  const boltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const boltCoords = [
    [-L.plateW * 0.33, L.plateH * 0.30],
    [L.plateW * 0.33, L.plateH * 0.30],
    [-L.plateW * 0.31, -L.plateH * 0.30],
    [L.plateW * 0.31, -L.plateH * 0.30]
  ];
  for (const [idx, [bx, by]] of boltCoords.entries()) {
    const washer = makeMesh(`sconce_washer_${idx + 1}`, washerGeo, matTrim);
    washer.rotation.x = Math.PI * 0.5;
    washer.position.set(bx, by, L.plateFrontZ + 0.003 * S);
    animGroup.add(washer);
    const bolt = makeMesh(`sconce_bolt_${idx + 1}`, boltGeo, matFrame);
    bolt.position.set(bx, by, L.plateFrontZ + 0.008 * S);
    animGroup.add(bolt);
  }
  washerGeo.dispose();
  boltGeo.dispose();

  const bossProfile = [
    [0, 0],
    [L.rBoss, 0],
    [L.rBoss * 0.96, 0.012 * S],
    [L.rBoss * 0.72, 0.022 * S],
    [L.rBoss * 0.58, 0.036 * S],
    [L.rBoss * 0.46, 0.042 * S],
    [0, 0.042 * S]
  ];
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile(bossProfile, segLathe));
  const upperBoss = markNamedPart(makeMesh('sconce_upper_boss', bossGeo, matTrim));
  upperBoss.rotation.x = Math.PI * 0.5;
  upperBoss.position.set(0, L.upperBossY, L.plateFrontZ - 0.006 * S);
  animGroup.add(upperBoss);

  const lowerBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBoss * 0.78, 0],
    [L.rBoss * 0.72, 0.010 * S],
    [L.rBoss * 0.48, 0.024 * S],
    [0, 0.024 * S]
  ], segLathe));
  const lowerBoss = makeMesh('sconce_lower_boss', lowerBossGeo, matTrim);
  lowerBoss.rotation.x = Math.PI * 0.5;
  lowerBoss.position.set(0, L.lowerBossY, L.plateFrontZ - 0.006 * S);
  animGroup.add(lowerBoss);
  bossGeo.dispose();
  lowerBossGeo.dispose();

  const matCrest = makeCanvasDecal('mat_sconce_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB664';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2B2219';
    ctx2d.fillRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, 16, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DFB664';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 04', w * 0.5, h * 0.78, w - 36);
  }, { width: 128, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('sconce_backplate_crest', plateMesh, matCrest, [0.072 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, -0.118 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const armZ0 = L.plateFrontZ + 0.012 * S;
  const armApexY = L.hoodTopY + 0.115 * S;
  const armPts = [
    [0, L.upperBossY, armZ0],
    [0, L.upperBossY + 0.045 * S, armZ0 + (L.lampZ - armZ0) * 0.24],
    [0, armApexY, armZ0 + (L.lampZ - armZ0) * 0.56],
    [0, armApexY - 0.012 * S, L.lampZ - 0.045 * S],
    [0, L.hoodTopY + 0.032 * S, L.lampZ],
    [0, L.hoodTopY - 0.012 * S, L.lampZ]
  ];
  const armGeo = makeTaperedTube(armPts, [0.020 * S, 0.018 * S, 0.016 * S, 0.015 * S, 0.016 * S, 0.019 * S], lodSeg(20, 12), lodSeg(12, 8), {
    profile: 'round', capEnds: true
  });
  const armMesh = markNamedPart(makeMesh('sconce_gooseneck_arm', armGeo, matFrame));
  animGroup.add(armMesh);
  armGeo.dispose();

  const bracePts = [
    [0, L.lowerBossY, L.plateFrontZ + 0.004 * S],
    [0, L.lowerBossY + 0.015 * S, armZ0 + (L.lampZ - armZ0) * 0.26],
    [0, L.upperBossY + 0.042 * S, armZ0 + (L.lampZ - armZ0) * 0.44],
    [0, armApexY - 0.018 * S, armZ0 + (L.lampZ - armZ0) * 0.54]
  ];
  const braceGeo = makeTaperedTube(bracePts, [0.012 * S, 0.010 * S, 0.010 * S, 0.011 * S], lodSeg(14, 10), 8, {
    profile: 'strap', aspect: 0.65, capEnds: true
  });
  const braceMesh = markNamedPart(makeMesh('sconce_scroll_brace', braceGeo, matTrim));
  animGroup.add(braceMesh);
  braceGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S],
    [0.024 * S, -0.016 * S],
    [0.028 * S, 0],
    [0.024 * S, 0.016 * S],
    [0, 0.018 * S]
  ], 14));
  const knuckleMesh = makeMesh('sconce_arm_knuckle', knuckleGeo, matTrim);
  knuckleMesh.rotation.x = Math.PI * 0.5;
  knuckleMesh.position.set(0, armApexY - 0.004 * S, armZ0 + (L.lampZ - armZ0) * 0.55);
  animGroup.add(knuckleMesh);
  knuckleGeo.dispose();

  const lanternGroup = [];
  const hoodProfile = [
    [0, -0.056 * S],
    [L.rHood * 0.94, -0.056 * S],
    [L.rHood, -0.044 * S],
    [L.rHood * 0.88, -0.020 * S],
    [L.rHood * 0.56, 0.012 * S],
    [L.rHood * 0.40, 0.028 * S],
    [L.rHood * 0.36, 0.052 * S],
    [L.rHood * 0.24, 0.064 * S],
    [0, 0.064 * S]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoodProfile, segLathe));
  const hoodMesh = markNamedPart(makeMesh('sconce_hood_cap', hoodGeo, matFrame));
  hoodMesh.position.set(0, L.hoodTopY, L.lampZ);
  animGroup.add(hoodMesh);
  lanternGroup.push(hoodMesh);
  hoodGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.030 * S, 0.016 * S],
    [0.018 * S, 0.036 * S],
    [0.022 * S, 0.052 * S],
    [0.008 * S, 0.072 * S],
    [0, 0.080 * S]
  ], 14));
  const finialMesh = markNamedPart(makeMesh('sconce_hood_finial', finialGeo, matTrim));
  finialMesh.position.set(0, L.hoodTopY + 0.056 * S, L.lampZ);
  animGroup.add(finialMesh);
  lanternGroup.push(finialMesh);
  finialGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, 2.4));
  for (let vi = 0; vi < 4; vi++) {
    const ang = (vi * Math.PI) * 0.5 + Math.PI * 0.25;
    const lv = makeMesh(`sconce_vent_louver_${vi + 1}`, louverGeo, matTrim);
    lv.position.set(Math.sin(ang) * L.rHood * 0.39, L.hoodTopY + 0.038 * S, L.lampZ + Math.cos(ang) * L.rHood * 0.39);
    lv.rotation.y = ang;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const reflectorGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rHood * 0.80, -0.018 * S],
    [L.rHood * 0.68, 0.006 * S],
    [0, 0.010 * S]
  ], segLathe);
  const reflectorMesh = makeMesh('sconce_reflector_dish', reflectorGeo, matCeramic);
  reflectorMesh.position.set(0, L.globeTopY + 0.004 * S, L.lampZ);
  animGroup.add(reflectorMesh);
  reflectorGeo.dispose();

  const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.030 * S, 0],
    [0.034 * S, 0.014 * S],
    [0.028 * S, 0.042 * S],
    [0.032 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 14));
  const socketMesh = makeMesh('sconce_socket_cup', socketGeo, matTrim);
  socketMesh.position.set(0, L.bulbY + L.rBulb * 0.72, L.lampZ);
  animGroup.add(socketMesh);
  socketGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bulbY, L.lampZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const bulbGeo = makeLatheProfile([
    [0, -L.rBulb * 1.32],
    [L.rBulb * 0.64, -L.rBulb * 1.15],
    [L.rBulb, -L.rBulb * 0.45],
    [L.rBulb * 0.92, L.rBulb * 0.25],
    [L.rBulb * 0.54, L.rBulb * 0.85],
    [0, L.rBulb * 0.96]
  ], 16);
  const bulbMesh = markNamedPart(makeMesh('sconce_bulb_core', bulbGeo, matBulb, false));
  corePivot.add(bulbMesh);
  bulbGeo.dispose();

  const filamentGeo = new THREE.TorusGeometry(L.rBulb * 0.42, 0.0045 * S, 6, 14);
  const filamentMesh = makeMesh('sconce_filament_ring', filamentGeo, matTrim, false);
  filamentMesh.position.set(0, -L.rBulb * 0.18, 0);
  corePivot.add(filamentMesh);
  filamentGeo.dispose();

  const globeH = L.globeTopY - L.globeBotY;
  const globeGeo = makeLatheProfile([
    [0, 0],
    [L.rGlobeMax * 0.56, 0.008 * S],
    [L.rGlobeMax * 0.88, globeH * 0.22],
    [L.rGlobeMax, globeH * 0.52],
    [L.rGlobeMax * 0.92, globeH * 0.82],
    [L.rGlobeMax * 0.76, globeH],
    [0, globeH]
  ], segLathe);
  const globeMesh = markNamedPart(makeMesh('sconce_glass_globe', globeGeo, matGlass, false));
  globeMesh.position.set(0, L.globeBotY, L.lampZ);
  animGroup.add(globeMesh);
  lanternGroup.push(globeMesh);
  globeGeo.dispose();

  if (L.cageRibCount > 0) {
    const rCage = L.rGlobeMax + 0.013 * S;
    const upperRingGeo = new THREE.TorusGeometry(rCage * 0.86, 0.008 * S, 8, segLathe);
    const upperRing = makeMesh('sconce_cage_ring_top', upperRingGeo, matTrim);
    upperRing.rotation.x = Math.PI * 0.5;
    upperRing.position.set(0, L.globeTopY - 0.012 * S, L.lampZ);
    animGroup.add(upperRing);
    upperRingGeo.dispose();

    const lowerRingGeo = new THREE.TorusGeometry(rCage * 0.88, 0.0085 * S, 8, segLathe);
    const lowerRing = makeMesh('sconce_cage_ring_bot', lowerRingGeo, matTrim);
    lowerRing.rotation.x = Math.PI * 0.5;
    lowerRing.position.set(0, L.globeBotY + 0.022 * S, L.lampZ);
    animGroup.add(lowerRing);
    lowerRingGeo.dispose();

    for (let ri = 0; ri < L.cageRibCount; ri++) {
      const ang = (ri / L.cageRibCount) * Math.PI * 2 + Math.PI / L.cageRibCount;
      const sx = Math.sin(ang);
      const cz = Math.cos(ang);
      const ribPts = [
        [sx * rCage * 0.86, L.globeTopY + 0.008 * S, L.lampZ + cz * rCage * 0.86],
        [sx * (rCage + 0.008 * S), (L.globeTopY + L.globeBotY) * 0.5, L.lampZ + cz * (rCage + 0.008 * S)],
        [sx * rCage * 0.84, L.globeBotY + 0.018 * S, L.lampZ + cz * rCage * 0.84],
        [sx * 0.022 * S, L.globeBotY - 0.024 * S, L.lampZ + cz * 0.022 * S]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.0065 * S, 0.006 * S, 0.006 * S, 0.0065 * S], 10, 6, { capEnds: true });
      const ribMesh = makeMesh(`sconce_cage_rib_${ri + 1}`, ribGeo, matFrame);
      animGroup.add(ribMesh);
      lanternGroup.push(ribMesh);
      ribGeo.dispose();
    }

    const botCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.056 * S],
      [0.012 * S, -0.040 * S],
      [0.022 * S, -0.024 * S],
      [0.016 * S, -0.012 * S],
      [0.036 * S, 0],
      [0, 0]
    ], 14));
    const botCap = markNamedPart(makeMesh('sconce_bottom_finial', botCapGeo, matTrim));
    botCap.position.set(0, L.globeBotY - 0.016 * S, L.lampZ);
    animGroup.add(botCap);
    lanternGroup.push(botCap);
    botCapGeo.dispose();
  }

  if (L.hasPullChain) {
    const chainX = 0.052 * S;
    const chainTopY = L.lowerBossY - 0.032 * S;
    const chainZ = L.plateFrontZ + 0.020 * S;
    const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.028 * S, 0.032 * S, 0.006 * S, 1, 2.5));
    const switchBox = markNamedPart(makeMesh('sconce_switch_housing', switchGeo, matTrim));
    switchBox.position.set(chainX, chainTopY, chainZ - 0.010 * S);
    animGroup.add(switchBox);
    switchGeo.dispose();

    const chainEndY = chainTopY - 0.145 * S;
    const stem = makeStrutBetween('sconce_pull_stem', [chainX, chainTopY - 0.008 * S, chainZ], [chainX, chainEndY, chainZ], 0.003 * S, matTrim, {
      embed: 0.006 * S, radialSeg: 6, parent: animGroup
    });
    void stem;

    const beadGeo = new THREE.SphereGeometry(0.0072 * S, 6, 5);
    for (let bi = 0; bi < 5; bi++) {
      const by = chainTopY - (0.024 + bi * 0.024) * S;
      const bead = makeMesh(`sconce_chain_bead_${bi + 1}`, beadGeo, matTrim);
      bead.position.set(chainX, by, chainZ);
      animGroup.add(bead);
    }
    beadGeo.dispose();

    const acornGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.034 * S],
      [0.011 * S, -0.022 * S],
      [0.016 * S, -0.006 * S],
      [0.014 * S, 0.008 * S],
      [0.008 * S, 0.014 * S],
      [0, 0.014 * S]
    ], 12));
    const acornMesh = markNamedPart(makeMesh('sconce_pull_acorn', acornGeo, matPlinth));
    acornMesh.position.set(chainX, chainEndY - 0.006 * S, chainZ);
    animGroup.add(acornMesh);
    acornGeo.dispose();
  }

  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small'
  });
  addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider([plinthMesh, plateMesh], {
    name: 'col_sconce_backplate',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lanternGroup, {
    name: 'col_sconce_lantern',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}
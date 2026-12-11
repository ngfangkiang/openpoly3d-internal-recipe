// Asset: burning_pitch_barrel | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow iron-banded oak pitch barrel on forged feet, bubbling tar pool, asymmetric tar drips, optional brazier cage, and layered flame plume.
// Rig: static_diorama with zeroed core_pivot for flame plume + vfx_emitter/top_stack sockets + capsule collider.

export const meta = {
  id: 'burning_pitch_barrel',
  name: 'Burning Pitch Barrel',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.46,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'hazard_igniter', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'siege', 'barrel', 'fire', 'pitch', 'brazier', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Center of the burning pitch pool for additional fire, smoke, or ember particle emitters',
    top_stack: 'Upper rim or brazier crown anchor for status icons or overhead heat distortion VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'charred_oak',
      options: ['charred_oak', 'siege_iron', 'alchemical_tar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.76,
      max: 1.16,
      step: 0.04
    },
    hoopCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasIronCage: {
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
      label: 'Charred Oak Siege Barrel',
      values: { colorway: 'charred_oak', accentColor: '', barrelHeight: 0.94, hoopCount: 3, hasIronCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Tar Keg',
      values: { colorway: 'siege_iron', accentColor: '', barrelHeight: 0.76, hoopCount: 2, hasIronCage: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Rampart Fire Cask',
      values: { colorway: 'charred_oak', accentColor: '', barrelHeight: 1.16, hoopCount: 4, hasIronCage: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Alchemical Wildfire Barrel',
      values: { colorway: 'alchemical_tar', accentColor: '#00E5FF', barrelHeight: 0.98, hoopCount: 3, hasIronCage: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Heavy Ironbound Cask',
      values: { colorway: 'siege_iron', accentColor: '#FF9E2C', barrelHeight: 0.88, hoopCount: 4, hasIronCage: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_iron_brazier',
    'wooden_siege_barricade',
    'wall_mounted_torch',
    'black_powder_keg'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['charred_oak', 'siege_iron', 'alchemical_tar'], 'charred_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.76, 1.16, 0.94);
  const hoopCount = clampInt(options.hoopCount, 2, 4, 3);
  const hasIronCage = options.hasIronCage !== undefined ? Boolean(options.hasIronCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hoopCount, hasIronCage, nightMode, scale: scaleVal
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
    charred_oak:    { wood: '#6E4726', woodChar: '#3C2819', iron: '#3A414A', brass: '#C8923E', pitch: '#181A1F', flameOuter: '#FF5A1F', flameInner: '#FFB830', ember: '#FF7A1A' },
    siege_iron:     { wood: '#5A4A3C', woodChar: '#302A26', iron: '#2F3640', brass: '#A9B4C2', pitch: '#16181D', flameOuter: '#FF4E1A', flameInner: '#FFD147', ember: '#FF6B1A' },
    alchemical_tar: { wood: '#4D3B47', woodChar: '#2A2029', iron: '#343C4A', brass: '#D4A24C', pitch: '#141922', flameOuter: '#00C8FF', flameInner: '#B8F7FF', ember: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.charred_oak;
  const flameOuterHex = resolveHex(accentColor, pal.flameOuter);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const footLift = 0.036 * S;
  const barrelH = barrelHeight * S;
  const rBase = 0.285 * S;
  const rBelly = 0.348 * S;
  const rRim = 0.276 * S;
  const wallThick = 0.036 * S;
  const rInner = rRim - wallThick;
  const yInnerFloor = footLift + barrelH * 0.78;
  const yPitch = footLift + barrelH * 0.875;
  const yRimTop = footLift + barrelH;
  const cageH = 0.22 * S;
  const rCrown = rRim * 1.04;
  const topStackY = hasIronCage ? yRimTop + cageH + 0.025 * S : yRimTop + 0.03 * S;
  const L = strictLayout({
    S, footLift, barrelH, rBase, rBelly, rRim, wallThick, rInner,
    yInnerFloor, yPitch, yRimTop, cageH, rCrown, topStackY, hoopCount, hasIronCage
  });

  const evalBarrelR = (u) => {
    const t = Math.max(0, Math.min(1, u));
    const lin = L.rBase * (1 - t) + L.rRim * t;
    const bulge = (L.rBelly - (L.rBase + L.rRim) * 0.5) * Math.sin(t * Math.PI);
    return lin + bulge;
  };

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodChar = makeMat('mat_barrel_char', 'wood_natural', {
    color: pal.woodChar,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matPitch = makeMat('mat_pitch_tar', 'primary_surface', {
    color: pal.pitch,
    roughness: 0.14,
    metalness: 0.18
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex,
    roughness: 0.28,
    metalness: 0.08,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.65,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlameOuter = makeMat('mat_flame_outer', 'emissive_core', {
    color: flameOuterHex,
    roughness: 0.22,
    metalness: 0.02,
    emissive: flameOuterHex,
    emissiveIntensity: nightMode ? 1.35 : 0.55,
    dayEmissive: flameOuterHex,
    dayEmissiveIntensity: 0.55,
    nightEmissive: flameOuterHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matFlameInner = makeMat('mat_flame_inner', 'emissive_core', {
    color: pal.flameInner,
    roughness: 0.16,
    metalness: 0.02,
    emissive: pal.flameInner,
    emissiveIntensity: nightMode ? 1.65 : 0.78,
    dayEmissive: pal.flameInner,
    dayEmissiveIntensity: 0.78,
    nightEmissive: pal.flameInner,
    nightEmissiveIntensity: 1.65
  });

  registerMaterialEffect(matFlameInner, { pulseHz: 2.2, pulseAmpRange: [0.85, 1.25] });
  registerMaterialEffect(matEmber, { pulseHz: 1.4, pulseAmpRange: [0.80, 1.20] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.charred_oak;
    const fHex = rHex(applied.accentColor, p.flameOuter);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_char) matByName.mat_barrel_char.color.set(p.woodChar);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_pitch_tar) matByName.mat_pitch_tar.color.set(p.pitch);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.65);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.55);
    }
    if (matByName.mat_flame_outer) {
      matByName.mat_flame_outer.color.set(fHex);
      setDayEmissive(matByName.mat_flame_outer, fHex, 0.55);
      setNightEmissive(matByName.mat_flame_outer, fHex, 1.35);
    }
    if (matByName.mat_flame_inner) {
      matByName.mat_flame_inner.color.set(p.flameInner);
      setDayEmissive(matByName.mat_flame_inner, p.flameInner, 0.78);
      setNightEmissive(matByName.mat_flame_inner, p.flameInner, 1.65);
    }
  });

  // 1. Hollow Double-Walled Oak Barrel Body
  const lathePts = [[0, L.footLift]];
  const profileSteps = 12;
  for (let i = 0; i <= profileSteps; i++) {
    const u = i / profileSteps;
    lathePts.push([evalBarrelR(u), L.footLift + u * L.barrelH]);
  }
  lathePts.push([L.rRim - L.wallThick * 0.35, L.yRimTop + 0.008 * S]);
  lathePts.push([L.rInner, L.yRimTop]);
  lathePts.push([L.rInner - 0.006 * S, L.yInnerFloor + 0.012 * S]);
  lathePts.push([0, L.yInnerFloor]);

  const barrelGeo = makeLatheProfile(lathePts, lodSeg(24, 16), null, 38);
  const barrelMesh = markNamedPart(makeMesh('barrel_body', barrelGeo, matWood));
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // Charred upper inner lip ring for subtle scorched transition
  const charRingGeo = makeLatheProfile([
    [L.rInner - 0.002 * S, L.yPitch - 0.01 * S],
    [L.rInner + 0.002 * S, L.yPitch - 0.01 * S],
    [L.rInner + 0.002 * S, L.yRimTop + 0.009 * S],
    [L.rRim - 0.006 * S, L.yRimTop + 0.011 * S],
    [L.rRim - 0.006 * S, L.yRimTop + 0.002 * S],
    [L.rInner - 0.002 * S, L.yRimTop - 0.004 * S]
  ], lodSeg(20, 14), null, 32);
  const charRing = makeMesh('barrel_char_lip', charRingGeo, matWoodChar);
  animGroup.add(charRing);
  charRingGeo.dispose();

  // 2. Forged Iron Floor Ring & 4 Chunky Claw Feet
  const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBase * 0.86, 0.006 * S],
    [L.rBase * 1.04, 0.006 * S],
    [L.rBase * 1.04, L.footLift + 0.014 * S],
    [L.rBase * 0.88, L.footLift + 0.014 * S],
    [L.rBase * 0.86, 0.006 * S]
  ], lodSeg(20, 12), null, 35));
  const baseRing = markNamedPart(makeMesh('barrel_iron_stand_ring', baseRingGeo, matIron));
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.footLift + 0.026 * S, 0.105 * S, 0.012 * S, 1, 2.8));
  for (let fi = 0; fi < 4; fi++) {
    const ang = (fi * Math.PI) * 0.5 + Math.PI * 0.25;
    const foot = makeMesh(`barrel_foot_${fi + 1}`, footGeo, matIron);
    foot.position.set(Math.cos(ang) * (L.rBase * 0.96), (L.footLift + 0.026 * S) * 0.5, Math.sin(ang) * (L.rBase * 0.96));
    foot.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 3. Sculpted Vertical Iron Stave Straps (4 Diagonal Ribs)
  for (let si = 0; si < 4; si++) {
    const ang = (si * Math.PI) * 0.5 + Math.PI * 0.25;
    const strapPts = [];
    for (let k = 0; k <= 7; k++) {
      const u = 0.06 + (k / 7) * 0.88;
      const r = evalBarrelR(u) + 0.005 * S;
      strapPts.push([Math.cos(ang) * r, L.footLift + u * L.barrelH, Math.sin(ang) * r]);
    }
    const strapGeo = bakeConvexEdgeHighlight(makeTaperedTube(strapPts, 0.014 * S, 10, 6, {
      profile: 'strap',
      aspect: 0.35,
      normalHint: [Math.cos(ang), 0, Math.sin(ang)]
    }));
    const strapMesh = makeMesh(`barrel_stave_strap_${si + 1}`, strapGeo, matIron);
    animGroup.add(strapMesh);
    strapGeo.dispose();
  }

  // 4. Forged Iron Hoops, Rivets & Lap-Joint Plates (hoopCount: 2..4)
  const HOOP_LEVELS = {
    2: [0.16, 0.86],
    3: [0.15, 0.70, 0.90],
    4: [0.14, 0.28, 0.72, 0.90]
  };
  const hoopUs = HOOP_LEVELS[L.hoopCount] || HOOP_LEVELS[3];
  const rRivet = 0.0115 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const lapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.018 * S, 0.006 * S, 1, 2.8));

  for (const [hIdx, hu] of hoopUs.entries()) {
    const yMid = L.footLift + hu * L.barrelH;
    const bandHalfH = 0.024 * S;
    const rBot = evalBarrelR(hu - 0.025) + 0.009 * S;
    const rTop = evalBarrelR(hu + 0.025) + 0.009 * S;
    const rMid = evalBarrelR(hu) + 0.011 * S;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rBot - 0.012 * S, yMid - bandHalfH],
      [rBot, yMid - bandHalfH],
      [rMid, yMid],
      [rTop, yMid + bandHalfH],
      [rTop - 0.012 * S, yMid + bandHalfH],
      [rBot - 0.012 * S, yMid - bandHalfH]
    ], lodSeg(24, 16), null, 30));
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${hIdx + 1}`, hoopGeo, matIron));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rivetCount = 6;
    for (let ri = 0; ri < rivetCount; ri++) {
      const ang = (ri / rivetCount) * Math.PI * 2 + (hIdx % 2) * (Math.PI / rivetCount);
      const rPos = rMid + 0.002 * S;
      const rivet = makeMesh(`hoop_${hIdx + 1}_rivet_${ri + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.cos(ang) * rPos, yMid, Math.sin(ang) * rPos);
      animGroup.add(rivet);
    }

    // Back-side riveted lap-joint plate for back_34 richness
    const lapAng = Math.PI + (hIdx % 2 === 0 ? 0.22 : -0.22);
    const lap = makeMesh(`hoop_${hIdx + 1}_lap_joint`, lapGeo, matIron);
    lap.position.set(Math.cos(lapAng) * (rMid + 0.003 * S), yMid, Math.sin(lapAng) * (rMid + 0.003 * S));
    lap.rotation.y = -lapAng + Math.PI * 0.5;
    animGroup.add(lap);
  }
  rivetGeo.dispose();
  lapGeo.dispose();

  // 5. Side Forged Carry Handles (+X / -X)
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.095 * S, 0.072 * S, 0.008 * S, 1, 2.8));
  const rHandle = 0.048 * S;
  const handleRingGeo = new THREE.TorusGeometry(rHandle, 0.011 * S, 8, 14);
  const yHandle = L.footLift + L.barrelH * 0.54;
  const rAtHandle = evalBarrelR(0.54);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const plate = markNamedPart(makeMesh(`handle_plate_${sideTag}`, plateGeo, matIron));
    plate.position.set(sx * (rAtHandle + 0.004 * S), yHandle, 0);
    animGroup.add(plate);

    const ring = markNamedPart(makeMesh(`handle_ring_${sideTag}`, handleRingGeo, matBrass));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.22;
    ring.position.set(sx * (rAtHandle + 0.024 * S), yHandle - 0.018 * S, 0);
    animGroup.add(ring);
  }
  plateGeo.dispose();
  handleRingGeo.dispose();

  // 6. Rear Drainage Bung Plug & Collar (-Z back_34 Hero Detail)
  const yBung = L.footLift + L.barrelH * 0.42;
  const rAtBung = evalBarrelR(0.42);
  const bungCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.024 * S, 0], [0.044 * S, 0], [0.042 * S, 0.018 * S], [0.024 * S, 0.018 * S], [0.024 * S, 0]
  ], 12, null, 30));
  const bungCollar = makeMesh('rear_bung_collar', bungCollarGeo, matIron);
  bungCollar.rotation.x = -Math.PI * 0.5;
  bungCollar.position.set(0, yBung, -(rAtBung - 0.004 * S));
  animGroup.add(bungCollar);
  bungCollarGeo.dispose();

  const bungPlugGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.021 * S, 0.036 * S], [0, 0.038 * S]
  ], 10, null, 32);
  const bungPlug = markNamedPart(makeMesh('rear_bung_plug', bungPlugGeo, matWoodChar));
  bungPlug.rotation.x = -Math.PI * 0.5;
  bungPlug.position.set(0, yBung, -(rAtBung + 0.004 * S));
  animGroup.add(bungPlug);
  bungPlugGeo.dispose();

  // 7. Front Branded Fire-Hazard Stencil Decal (+Z unobstructed belly)
  const matHazardDecal = makeCanvasDecal('mat_pitch_hazard_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B454';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = '#FF7A1A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.bezierCurveTo(w * 0.68, 86, w * 0.72, 134, w * 0.5, 162);
    ctx2d.bezierCurveTo(w * 0.28, 134, w * 0.32, 86, w * 0.5, 42);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFD147';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 82);
    ctx2d.bezierCurveTo(w * 0.60, 108, w * 0.60, 138, w * 0.5, 152);
    ctx2d.bezierCurveTo(w * 0.40, 138, w * 0.40, 108, w * 0.5, 82);
    ctx2d.fill();

    ctx2d.fillStyle = '#F5E6C8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PITCH', w * 0.5, h - 54, w - 56);
  }, { width: 256, height: 256, roughness: 0.68, metalness: 0.04 });

  mountSurfaceDecal('barrel_front_stencil', barrelMesh, matHazardDecal, [0.22 * S, 0.21 * S], {
    face: '+z',
    offsetUV: [0, -0.01 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 8. Bubbling Glossy Pitch Pool & Glowing Ember Chunks (Top-Down Hero Detail)
  const pitchPoolGeo = makeLatheProfile([
    [0, L.yPitch - 0.03 * S],
    [L.rInner + 0.004 * S, L.yPitch - 0.03 * S],
    [L.rInner + 0.004 * S, L.yPitch],
    [L.rInner * 0.55, L.yPitch + 0.012 * S],
    [0, L.yPitch + 0.018 * S]
  ], lodSeg(20, 14), null, 45);
  const pitchPool = markNamedPart(makeMesh('pitch_pool_surface', pitchPoolGeo, matPitch));
  animGroup.add(pitchPool);
  pitchPoolGeo.dispose();

  const bubbleSpecs = [
    [0.08, 0.05, 0.042, 11],
    [-0.10, -0.04, 0.036, 17],
    [0.03, -0.11, 0.032, 23],
    [-0.07, 0.09, 0.028, 31],
    [0.13, -0.06, 0.025, 41]
  ];
  for (const [bIdx, [bx, bz, br, bSeed]] of bubbleSpecs.entries()) {
    const bGeo = makeSmoothBlob(br * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.6, scaleX: 1.1, scaleY: 0.62, scaleZ: 1.05, seed: bSeed });
    const bubble = makeMesh(`pitch_bubble_${bIdx + 1}`, bGeo, matPitch);
    bubble.position.set(bx * S, L.yPitch + 0.004 * S, bz * S);
    animGroup.add(bubble);
    bGeo.dispose();
  }

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.038 * S, 0)));
  const emberSpecs = [
    [-0.05, 0.02, 1.05],
    [0.07, -0.03, 0.92],
    [-0.01, -0.08, 0.85],
    [0.02, 0.08, 0.88]
  ];
  for (const [eIdx, [ex, ez, eSc]] of emberSpecs.entries()) {
    const ember = makeMesh(`pitch_ember_coal_${eIdx + 1}`, emberGeo, matEmber, false);
    ember.position.set(ex * S, L.yPitch + 0.016 * S, ez * S);
    ember.scale.set(eSc, eSc * 0.65, eSc * 0.95);
    ember.rotation.set(rand() * 0.8, rand() * 3.14, rand() * 0.6);
    animGroup.add(ember);
  }
  emberGeo.dispose();

  // 9. Asymmetric Overflowing Pitch Drips (Front-Right & Rear-Left Rim)
  const dripConfigs = [
    { ang: 0.58, dropU: 0.44, rad: 0.022 * S },
    { ang: 0.72, dropU: 0.24, rad: 0.015 * S },
    { ang: -2.42, dropU: 0.36, rad: 0.019 * S }
  ];
  for (const [dIdx, cfg] of dripConfigs.entries()) {
    const cx = Math.cos(cfg.ang);
    const cz = Math.sin(cfg.ang);
    const dripPts = [
      [cx * (L.rInner - 0.015 * S), L.yPitch + 0.005 * S, cz * (L.rInner - 0.015 * S)],
      [cx * (L.rRim - 0.005 * S), L.yRimTop + 0.014 * S, cz * (L.rRim - 0.005 * S)],
      [cx * (evalBarrelR(0.92) + 0.012 * S), L.footLift + L.barrelH * 0.92, cz * (evalBarrelR(0.92) + 0.012 * S)],
      [cx * (evalBarrelR(1 - cfg.dropU * 0.55) + 0.014 * S), L.footLift + L.barrelH * (1 - cfg.dropU * 0.55), cz * (evalBarrelR(1 - cfg.dropU * 0.55) + 0.014 * S)],
      [cx * (evalBarrelR(1 - cfg.dropU) + 0.011 * S), L.footLift + L.barrelH * (1 - cfg.dropU), cz * (evalBarrelR(1 - cfg.dropU) + 0.011 * S)]
    ];
    const dripRads = [cfg.rad * 0.85, cfg.rad * 1.15, cfg.rad * 0.78, cfg.rad * 0.68, cfg.rad * 1.05];
    const dripGeo = makeTaperedTube(dripPts, dripRads, 12, 8);
    const dripMesh = markNamedPart(makeMesh(`pitch_drip_${dIdx + 1}`, dripGeo, matPitch));
    animGroup.add(dripMesh);
    dripGeo.dispose();
  }

  // 10. Optional Forged Iron Brazier Rim Cage (hasIronCage: structure knob)
  if (L.hasIronCage) {
    const crownGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rCrown, 0.014 * S, 8, lodSeg(24, 16)));
    const crownMesh = markNamedPart(makeMesh('brazier_cage_crown', crownGeo, matIron));
    crownMesh.rotation.x = Math.PI * 0.5;
    crownMesh.position.set(0, L.yRimTop + L.cageH, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.018 * S, 0.048 * S, 6)));
    const barCount = 4;
    for (let bi = 0; bi < barCount; bi++) {
      const ang = (bi / barCount) * Math.PI * 2 + Math.PI * 0.25;
      const cx = Math.cos(ang);
      const cz = Math.sin(ang);
      const rAnchor = evalBarrelR(0.88) + 0.008 * S;
      const barPts = [
        [cx * rAnchor, L.footLift + L.barrelH * 0.86, cz * rAnchor],
        [cx * (L.rRim + 0.022 * S), L.yRimTop + L.cageH * 0.35, cz * (L.rRim + 0.022 * S)],
        [cx * (L.rCrown + 0.014 * S), L.yRimTop + L.cageH * 0.75, cz * (L.rCrown + 0.014 * S)],
        [cx * L.rCrown, L.yRimTop + L.cageH, cz * L.rCrown]
      ];
      const barGeo = bakeConvexEdgeHighlight(makeTaperedTube(barPts, [0.013 * S, 0.012 * S, 0.011 * S, 0.011 * S], 10, 6));
      const barMesh = makeMesh(`brazier_cage_bar_${bi + 1}`, barGeo, matIron);
      animGroup.add(barMesh);
      barGeo.dispose();

      const finial = makeMesh(`brazier_cage_finial_${bi + 1}`, finialGeo, matBrass);
      finial.position.set(cx * L.rCrown, L.yRimTop + L.cageH + 0.022 * S, cz * L.rCrown);
      animGroup.add(finial);
    }
    finialGeo.dispose();
  }

  // 11. Stylized Layered Flame Plume & Floating Embers under Zeroed core_pivot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.yPitch, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 1.8 }
  }));

  const flameBaseH = (hasIronCage ? 0.44 : 0.38) * S;
  const centerCorePts = [
    [0, -0.01 * S, 0],
    [0.018 * S, flameBaseH * 0.34, 0.012 * S],
    [-0.014 * S, flameBaseH * 0.70, -0.010 * S],
    [0.008 * S, flameBaseH, 0.006 * S]
  ];
  const centerCoreGeo = makeTaperedTube(centerCorePts, [0.11 * S, 0.095 * S, 0.048 * S, 0.005 * S], 12, 10);
  const centerCore = markNamedPart(makeMesh('flame_core_plume', centerCoreGeo, matFlameInner, false));
  corePivot.add(centerCore);
  centerCoreGeo.dispose();

  const outerLicks = [
    { ang: 0.3, r0: 0.085, h: 0.88, sway: 0.055, rRad: 0.072 },
    { ang: 1.85, r0: 0.092, h: 0.76, sway: -0.048, rRad: 0.066 },
    { ang: 3.45, r0: 0.088, h: 0.82, sway: 0.050, rRad: 0.068 },
    { ang: 5.0, r0: 0.080, h: 0.68, sway: -0.042, rRad: 0.060 }
  ];
  for (const [fIdx, lick] of outerLicks.entries()) {
    const cx = Math.cos(lick.ang);
    const cz = Math.sin(lick.ang);
    const tx = -cz;
    const tz = cx;
    const hVal = flameBaseH * lick.h;
    const pts = [
      [cx * lick.r0 * S, -0.008 * S, cz * lick.r0 * S],
      [cx * (lick.r0 + 0.025) * S + tx * lick.sway * 0.5 * S, hVal * 0.36, cz * (lick.r0 + 0.025) * S + tz * lick.sway * 0.5 * S],
      [cx * (lick.r0 * 0.65) * S + tx * lick.sway * S, hVal * 0.72, cz * (lick.r0 * 0.65) * S + tz * lick.sway * S],
      [cx * (lick.r0 * 0.28) * S + tx * lick.sway * 0.6 * S, hVal, cz * (lick.r0 * 0.28) * S + tz * lick.sway * 0.6 * S]
    ];
    const lickGeo = makeTaperedTube(pts, [lick.rRad * S, lick.rRad * 0.82 * S, lick.rRad * 0.38 * S, 0.004 * S], 10, 8);
    const lickMesh = makeMesh(`flame_outer_lick_${fIdx + 1}`, lickGeo, matFlameOuter, false);
    corePivot.add(lickMesh);
    lickGeo.dispose();
  }

  const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
  const sparkPos = [
    [0.09, 0.36, 0.05],
    [-0.08, 0.44, -0.04],
    [0.03, 0.52, -0.07],
    [-0.05, 0.32, 0.10]
  ];
  for (const [spIdx, [sx, sy, sz]] of sparkPos.entries()) {
    const spark = makeMesh(`flame_ember_spark_${spIdx + 1}`, sparkGeo, spIdx % 2 === 0 ? matFlameInner : matFlameOuter, false);
    spark.position.set(sx * S, sy * S, sz * S);
    spark.rotation.set(0.4 * spIdx, 0.9 * spIdx, 0.3 * spIdx);
    spark.userData.allowFloat = true;
    corePivot.add(spark);
  }
  sparkGeo.dispose();

  // 12. Sockets & Analytical Physics Collider
  addSocket('vfx_emitter', corePivot, [0, 0.06 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addAutoCollider(barrelMesh, {
    name: 'col_barrel_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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
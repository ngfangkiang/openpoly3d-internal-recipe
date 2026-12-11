// Asset: arena_camp_brazier | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Octagonal stepped stone plinth -> forged iron 3/4-leg cradle + stretcher ring -> watertight flared fire bowl + brass rivet band -> glowing ember bed, crossed logs, stylized flame core, optional domed spark cage & side fuel stack.

export const meta = {
  id: 'arena_camp_brazier',
  name: 'Arena Camp Brazier',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'camp_landmark', 'customizable_colorway'],
  sceneTags: ['arena', 'camp', 'brazier', 'fire', 'torch', 'medieval', 'outdoor', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the fire bowl for ambient smoke, embers, or ritual flame VFX',
    top_stack: 'Crown apex above the brazier or spark cage for rising heat or beacon signifiers',
    slot_1: 'Rear forged hook on the bowl collar for hanging a camp poker or iron tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gladiator_iron',
      options: ['gladiator_iron', 'bronze_legion', 'obsidian_warband']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brazierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.90,
      max: 1.65,
      step: 0.05
    },
    legCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 4,
      step: 1
    },
    hasSparkCage: {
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
      label: 'Gladiator Iron Brazier',
      values: { colorway: 'gladiator_iron', accentColor: '', brazierHeight: 1.25, legCount: 4, hasSparkCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Tripod Camp Pit',
      values: { colorway: 'gladiator_iron', accentColor: '', brazierHeight: 0.90, legCount: 3, hasSparkCage: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Legion Beacon',
      values: { colorway: 'bronze_legion', accentColor: '', brazierHeight: 1.60, legCount: 4, hasSparkCage: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch War Brazier',
      values: { colorway: 'obsidian_warband', accentColor: '#FF6A1A', brazierHeight: 1.30, legCount: 4, hasSparkCage: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Arcane Tripod Censer',
      values: { colorway: 'bronze_legion', accentColor: '#00E5FF', brazierHeight: 1.10, legCount: 3, hasSparkCage: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'camp_banner_standard',
    'forged_iron_cauldron',
    'gladiator_camp_tent'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gladiator_iron', 'bronze_legion', 'obsidian_warband'], 'gladiator_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brazierHeight = clamp(options.brazierHeight, 0.90, 1.65, 1.25);
  const legCount = clampInt(options.legCount, 3, 4, 4);
  const hasSparkCage = options.hasSparkCage !== undefined ? Boolean(options.hasSparkCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, brazierHeight, legCount, hasSparkCage, nightMode, scale: scaleVal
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
    gladiator_iron:   { stone: '#767D88', iron: '#3A414A', brass: '#D4A24C', wood: '#7D502C', leather: '#5A3A22', ember: '#E85D22', flame: '#FF9E2C', core: '#FFE680' },
    bronze_legion:    { stone: '#8E8476', iron: '#4B3D34', brass: '#DFAA4E', wood: '#8B5A32', leather: '#6C3B28', ember: '#E04F1D', flame: '#FFA630', core: '#FFF0A0' },
    obsidian_warband: { stone: '#4B505A', iron: '#2A2F37', brass: '#B68A48', wood: '#573924', leather: '#422B1E', ember: '#D93B1C', flame: '#FF7B24', core: '#FFD266' }
  };
  const pal = PALETTES[colorway] || PALETTES.gladiator_iron;
  const flameHex = resolveHex(accentColor, pal.flame);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const totalH = brazierHeight * S;
  const plinthLowerH = 0.12 * S;
  const plinthUpperH = 0.085 * S;
  const rPlinth = 0.44 * S;
  const rBowl = 0.36 * S;
  const bowlH = 0.28 * S;
  const bowlY = totalH - bowlH;
  const ringY = plinthLowerH + plinthUpperH + (bowlY - (plinthLowerH + plinthUpperH)) * 0.48;
  const rRing = rPlinth * 0.66;
  const cageH = 0.30 * S;
  const topSocketY = hasSparkCage ? (totalH + cageH + 0.06 * S) : (totalH + 0.28 * S);

  const L = strictLayout({
    S, totalH, plinthLowerH, plinthUpperH, rPlinth, rBowl, bowlH, bowlY,
    ringY, rRing, cageH, topSocketY, legCount, hasSparkCage
  });

  const boxSmooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matStone = makeMat('mat_brazier_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_brazier_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brazier_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_brazier_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'bark'
  });
  const matLeather = makeMat('mat_brazier_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: emberHex, roughness: 0.82, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.30 : 0.35,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });
  const matFlameOuter = makeMat('mat_brazier_flame', 'emissive_core', {
    color: flameHex, roughness: 0.22, metalness: 0.02,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.65,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.65,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_brazier_flame_core', 'emissive_core', {
    color: pal.core, roughness: 0.14, metalness: 0.0,
    emissive: pal.core, emissiveIntensity: nightMode ? 1.75 : 0.85,
    dayEmissive: pal.core, dayEmissiveIntensity: 0.85,
    nightEmissive: pal.core, nightEmissiveIntensity: 1.75
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gladiator_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_brass) matByName.mat_brazier_brass.color.set(p.brass);
    if (matByName.mat_brazier_wood) matByName.mat_brazier_wood.color.set(p.wood);
    if (matByName.mat_brazier_leather) matByName.mat_brazier_leather.color.set(p.leather);
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(eHex);
      setDayEmissive(matByName.mat_brazier_ember, eHex, 0.35);
      setNightEmissive(matByName.mat_brazier_ember, eHex, 1.30);
    }
    if (matByName.mat_brazier_flame) {
      matByName.mat_brazier_flame.color.set(fHex);
      setDayEmissive(matByName.mat_brazier_flame, fHex, 0.65);
      setNightEmissive(matByName.mat_brazier_flame, fHex, 1.55);
    }
    if (matByName.mat_brazier_flame_core) {
      matByName.mat_brazier_flame_core.color.set(p.core);
      setDayEmissive(matByName.mat_brazier_flame_core, p.core, 0.85);
      setNightEmissive(matByName.mat_brazier_flame_core, p.core, 1.75);
    }
  });

  const makeOctagonPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  // 1. Stepped Octagonal Stone Hearth Plinth
  const plinthLowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinth), L.plinthLowerH, 0.016 * S, {
    axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  const plinthLow = markNamedPart(makeMesh('brazier_plinth_lower', plinthLowGeo, matStone));
  plinthLow.position.set(0, L.plinthLowerH * 0.5, 0);
  animGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthUpGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinth * 0.78), L.plinthUpperH + 0.018 * S, 0.014 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const plinthUp = markNamedPart(makeMesh('brazier_plinth_upper', plinthUpGeo, matStone));
  plinthUp.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5 - 0.009 * S, 0);
  animGroup.add(plinthUp);
  plinthUpGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, 0],
    [0.11 * S, 0],
    [0.105 * S, 0.055 * S],
    [0.075 * S, 0.095 * S],
    [0.088 * S, 0.125 * S],
    [0, 0.135 * S]
  ], 16);
  const centerHub = markNamedPart(makeMesh('brazier_center_hub', hubGeo, matIron));
  centerHub.position.set(0, L.plinthLowerH + L.plinthUpperH - 0.015 * S, 0);
  animGroup.add(centerHub);
  hubGeo.dispose();

  // 2. Forged Iron Stretcher Ring & Sculpted Cradle Legs
  const stretcherGeo = new THREE.TorusGeometry(L.rRing, 0.024 * S, 8, 28);
  const stretcherRing = markNamedPart(makeMesh('brazier_stretcher_ring', stretcherGeo, matIron));
  stretcherRing.rotation.x = Math.PI / 2;
  stretcherRing.position.set(0, L.ringY, 0);
  animGroup.add(stretcherRing);
  stretcherGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.075 * S, 0.13 * S, 0.014 * S, 2, boxSmooth));
  const collarClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.068 * S, 0.012 * S, 2, boxSmooth));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  const angleOffset = L.legCount === 4 ? (Math.PI / 4) : (Math.PI / 6);
  for (let i = 0; i < L.legCount; i++) {
    const ang = angleOffset + (i * Math.PI * 2) / L.legCount;
    const cx = Math.cos(ang);
    const sz = Math.sin(ang);
    const rFoot = L.rPlinth * 0.76;
    const rKnee = L.rRing;
    const rBelly = L.rBowl * 0.90;
    const rRim = L.rBowl * 1.06;

    const legPts = [
      [cx * rFoot, L.plinthLowerH * 0.55, sz * rFoot],
      [cx * (rFoot * 0.92), L.plinthLowerH + L.plinthUpperH * 0.75, sz * (rFoot * 0.92)],
      [cx * rKnee, L.ringY, sz * rKnee],
      [cx * (rKnee * 0.96), L.bowlY + L.bowlH * 0.18, sz * (rKnee * 0.96)],
      [cx * rBelly, L.bowlY + L.bowlH * 0.56, sz * rBelly],
      [cx * rRim, L.bowlY + L.bowlH * 0.96, sz * rRim],
      [cx * (rRim * 1.07), L.totalH + 0.075 * S, sz * (rRim * 1.07)]
    ];
    const legRadii = [0.036 * S, 0.032 * S, 0.028 * S, 0.027 * S, 0.026 * S, 0.024 * S, 0.017 * S];
    const legGeo = bakeConvexEdgeHighlight(makeTaperedTube(legPts, legRadii, 16, 8, { profile: 'rect', aspect: 1.25 }));
    const legMesh = markNamedPart(makeMesh(`brazier_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const shoe = makeMesh(`brazier_foot_shoe_${i + 1}`, shoeGeo, matIron);
    shoe.position.set(cx * rFoot, L.plinthLowerH + 0.024 * S, sz * rFoot);
    shoe.rotation.y = -ang + Math.PI / 2;
    animGroup.add(shoe);

    const clampMesh = makeMesh(`brazier_ring_clamp_${i + 1}`, collarClampGeo, matBrass);
    clampMesh.position.set(cx * rKnee, L.ringY, sz * rKnee);
    clampMesh.rotation.y = -ang;
    animGroup.add(clampMesh);

    const finialCap = makeMesh(`brazier_leg_finial_${i + 1}`, bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))), matBrass);
    finialCap.position.set(cx * (rRim * 1.07), L.totalH + 0.092 * S, sz * (rRim * 1.07));
    finialCap.rotation.y = -ang;
    animGroup.add(finialCap);

    makeStrutBetween(
      `brazier_brace_${i + 1}`,
      [0, L.plinthLowerH + L.plinthUpperH + 0.06 * S, 0],
      [cx * rKnee, L.ringY, sz * rKnee],
      [0.018 * S, 0.016 * S],
      matIron,
      { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
    );
  }
  shoeGeo.dispose();
  collarClampGeo.dispose();

  // 3. Watertight Sculpted Fire Bowl & Brass Belly Band
  const bowlProfile = [
    [0, 0],
    [L.rBowl * 0.36, 0.008 * S],
    [L.rBowl * 0.54, L.bowlH * 0.14],
    [L.rBowl * 0.84, L.bowlH * 0.44],
    [L.rBowl * 0.99, L.bowlH * 0.82],
    [L.rBowl * 1.06, L.bowlH * 0.94],
    [L.rBowl * 1.01, L.bowlH],
    [L.rBowl * 0.90, L.bowlH * 0.94],
    [L.rBowl * 0.79, L.bowlH * 0.48],
    [L.rBowl * 0.46, L.bowlH * 0.24],
    [0, L.bowlH * 0.22]
  ];
  const bowlGeo = makeLatheProfile(bowlProfile, 24);
  const bowlMesh = markNamedPart(makeMesh('brazier_fire_bowl', bowlGeo, matIron));
  bowlMesh.position.set(0, L.bowlY, 0);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const bandProfile = [
    [L.rBowl * 0.86, L.bowlH * 0.48],
    [L.rBowl * 0.92, L.bowlH * 0.48],
    [L.rBowl * 0.97, L.bowlH * 0.66],
    [L.rBowl * 0.91, L.bowlH * 0.66],
    [L.rBowl * 0.86, L.bowlH * 0.48]
  ];
  const bandGeo = makeLatheProfile(bandProfile, 24);
  const bellyBand = markNamedPart(makeMesh('brazier_brass_band', bandGeo, matBrass));
  bellyBand.position.set(0, L.bowlY, 0);
  animGroup.add(bellyBand);
  bandGeo.dispose();

  const rivetCount = 8;
  for (let rIdx = 0; rIdx < rivetCount; rIdx++) {
    const a = (rIdx * Math.PI * 2) / rivetCount;
    const rv = makeMesh(`brazier_band_rivet_${rIdx + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(a) * (L.rBowl * 0.955), L.bowlY + L.bowlH * 0.57, Math.sin(a) * (L.rBowl * 0.955));
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 4. Front Arena Medallion Crest (+Z) & Rear Iron Tool Hook + Hanging Poker (-Z)
  const frontPlaqueGeo = new THREE.CylinderGeometry(0.082 * S, 0.088 * S, 0.024 * S, 18);
  frontPlaqueGeo.rotateX(Math.PI / 2);
  const frontPlaque = markNamedPart(makeMesh('brazier_arena_medallion', frontPlaqueGeo, matBrass));
  frontPlaque.position.set(0, L.bowlY + L.bowlH * 0.56, L.rBowl * 0.955);
  animGroup.add(frontPlaque);
  frontPlaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B241E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E5B454';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 12;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 56, cy + 56);
    ctx2d.lineTo(cx + 56, cy - 56);
    ctx2d.moveTo(cx + 56, cy + 56);
    ctx2d.lineTo(cx - 56, cy - 56);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF2C2';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.28 });

  mountSurfaceDecal('brazier_crest_decal', frontPlaque, matCrestDecal, [0.138 * S, 0.138 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearHookRingGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14);
  const rearHookRing = markNamedPart(makeMesh('brazier_rear_hook_ring', rearHookRingGeo, matIron));
  rearHookRing.position.set(0, L.bowlY + L.bowlH * 0.52, -L.rBowl * 0.99);
  animGroup.add(rearHookRing);
  rearHookRingGeo.dispose();

  const pokerLen = Math.min(0.56 * S, L.bowlY * 0.72);
  const pokerGeo = makeTaperedTube([
    [0, 0, 0],
    [0, -pokerLen * 0.82, 0],
    [0.035 * S, -pokerLen, 0]
  ], [0.011 * S, 0.010 * S, 0.008 * S], 10, 6);
  const pokerMesh = markNamedPart(makeMesh('brazier_iron_poker', pokerGeo, matIron));
  pokerMesh.position.set(0, L.bowlY + L.bowlH * 0.49, -L.rBowl * 1.015);
  animGroup.add(pokerMesh);
  pokerGeo.dispose();

  // 5. Glowing Ember Bed, Crossed Firewood Logs & Stylized Flame Core
  const emberGeo = makeSmoothBlob(L.rBowl * 0.66, {
    wSeg: 14, hSeg: 9, amp: 0.11, freq: 3.6, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 19
  });
  const emberMound = markNamedPart(makeMesh('brazier_ember_bed', emberGeo, matEmber, false));
  emberMound.position.set(0, L.bowlY + L.bowlH * 0.54, 0);
  animGroup.add(emberMound);
  emberGeo.dispose();

  const bowlLogSpecs = [
    { a: 0.25, tilt: 0.30, yOff: 0.68, len: 0.48 },
    { a: 1.78, tilt: 0.26, yOff: 0.71, len: 0.46 },
    { a: 3.35, tilt: 0.32, yOff: 0.69, len: 0.47 },
    { a: 4.92, tilt: 0.28, yOff: 0.72, len: 0.45 }
  ];
  for (const [idx, ls] of bowlLogSpecs.entries()) {
    const jitter = (rand() - 0.5) * 0.06;
    const halfLog = ls.len * 0.5 * S;
    const logGeo = makeTaperedTube([
      [-halfLog, -0.02 * S, 0],
      [0, 0.008 * S, 0],
      [halfLog, 0.04 * S, 0]
    ], [0.036 * S, 0.033 * S, 0.030 * S], 8, 7);
    const logMesh = makeMesh(`brazier_bowl_log_${idx + 1}`, logGeo, matWood);
    logMesh.position.set(Math.cos(ls.a) * 0.06 * S, L.bowlY + L.bowlH * ls.yOff, Math.sin(ls.a) * 0.06 * S);
    logMesh.rotation.set(ls.tilt + jitter, ls.a, jitter);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bowlY + L.bowlH * 0.72, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 1.6 }
  }));

  const flameMainGeo = makeLatheProfile([
    [0, 0],
    [0.11 * S, 0.025 * S],
    [0.135 * S, 0.095 * S],
    [0.088 * S, 0.20 * S],
    [0.034 * S, 0.30 * S],
    [0, 0.37 * S]
  ], 12);
  const flameMain = markNamedPart(makeMesh('brazier_flame_main', flameMainGeo, matFlameOuter, false));
  flameMain.position.set(0, -0.02 * S, 0);
  corePivot.add(flameMain);
  flameMainGeo.dispose();

  const flameInnerGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0.02 * S],
    [0.075 * S, 0.075 * S],
    [0.038 * S, 0.16 * S],
    [0, 0.22 * S]
  ], 10);
  const flameInner = makeMesh('brazier_flame_core', flameInnerGeo, matFlameCore, false);
  flameInner.position.set(0, -0.01 * S, 0);
  corePivot.add(flameInner);
  flameInnerGeo.dispose();

  const lickGeo = makeLatheProfile([
    [0, 0],
    [0.052 * S, 0.018 * S],
    [0.058 * S, 0.065 * S],
    [0.026 * S, 0.15 * S],
    [0, 0.21 * S]
  ], 10);
  for (let fIdx = 0; fIdx < 4; fIdx++) {
    const fa = (fIdx * Math.PI * 2) / 4 + 0.4;
    const lick = makeMesh(`brazier_flame_tongue_${fIdx + 1}`, lickGeo, matFlameOuter, false);
    lick.position.set(Math.cos(fa) * 0.095 * S, -0.01 * S, Math.sin(fa) * 0.095 * S);
    lick.rotation.set(Math.sin(fa) * 0.22, -fa, -Math.cos(fa) * 0.22);
    corePivot.add(lick);
  }
  lickGeo.dispose();

  // 6. Optional Domed Iron Spark-Guard Cage (Structure Knob)
  if (L.hasSparkCage) {
    const rCageTop = 0.09 * S;
    for (let cIdx = 0; cIdx < L.legCount; cIdx++) {
      const ca = angleOffset + (cIdx * Math.PI * 2) / L.legCount;
      const cx = Math.cos(ca);
      const sz = Math.sin(ca);
      const rStart = L.rBowl * 0.99;
      const ribPts = [
        [cx * rStart, L.totalH - 0.02 * S, sz * rStart],
        [cx * (rStart * 0.94), L.totalH + L.cageH * 0.42, sz * (rStart * 0.94)],
        [cx * (rStart * 0.62), L.totalH + L.cageH * 0.84, sz * (rStart * 0.62)],
        [cx * rCageTop, L.totalH + L.cageH, sz * rCageTop]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.016 * S, 0.014 * S, 0.013 * S, 0.012 * S], 12, 6, { profile: 'rect' });
      const ribMesh = markNamedPart(makeMesh(`brazier_cage_rib_${cIdx + 1}`, ribGeo, matIron));
      animGroup.add(ribMesh);
      ribGeo.dispose();
    }

    const crownRingGeo = new THREE.TorusGeometry(rCageTop, 0.018 * S, 8, 18);
    const crownRing = markNamedPart(makeMesh('brazier_cage_crown_ring', crownRingGeo, matBrass));
    crownRing.rotation.x = Math.PI / 2;
    crownRing.position.set(0, L.totalH + L.cageH, 0);
    animGroup.add(crownRing);
    crownRingGeo.dispose();

    const midCageRingGeo = new THREE.TorusGeometry(L.rBowl * 0.86, 0.012 * S, 8, 24);
    const midCageRing = makeMesh('brazier_cage_mid_ring', midCageRingGeo, matIron);
    midCageRing.rotation.x = Math.PI / 2;
    midCageRing.position.set(0, L.totalH + L.cageH * 0.56, 0);
    animGroup.add(midCageRing);
    midCageRingGeo.dispose();
  }

  // 7. Grounded Side Spare Firewood Bundle (Sum-of-Radii Spaced beside Plinth)
  const rBundleLog = 0.042 * S;
  const bundleLen = 0.34 * S;
  const bundleX = L.rPlinth + 0.145 * S;
  const bundleZ = -0.05 * S;
  const stackOffsets = [
    [-rBundleLog * 1.04, rBundleLog],
    [rBundleLog * 1.04, rBundleLog],
    [0, rBundleLog + rBundleLog * Math.sqrt(3)]
  ];
  const spareLogGeo = makeTaperedTube([
    [0, 0, -bundleLen * 0.5],
    [0, 0, 0],
    [0, 0, bundleLen * 0.5]
  ], [rBundleLog, rBundleLog * 0.96, rBundleLog * 0.98], 6, 8);
  for (const [sIdx, [ox, oy]] of stackOffsets.entries()) {
    const sLog = makeMesh(`brazier_spare_log_${sIdx + 1}`, spareLogGeo, matWood);
    sLog.position.set(bundleX + ox, oy, bundleZ);
    sLog.rotation.y = (rand() - 0.5) * 0.05;
    animGroup.add(sLog);
  }
  spareLogGeo.dispose();

  const strapPts = [];
  const strapCenterY = rBundleLog * 1.58;
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    strapPts.push([
      bundleX + Math.cos(a) * (rBundleLog * 2.15),
      strapCenterY + Math.sin(a) * (rBundleLog * 1.48),
      bundleZ
    ]);
  }
  const strapGeo = makeTaperedTube(strapPts, 0.012 * S, 16, 6, { closed: true, profile: 'strap', aspect: 1.8 });
  const bundleStrap = markNamedPart(makeMesh('brazier_fuel_strap', strapGeo, matLeather));
  animGroup.add(bundleStrap);
  strapGeo.dispose();

  // 8. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.bowlY + L.bowlH * 0.58, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.bowlY + L.bowlH * 0.50, -L.rBowl * 1.03], [0, Math.PI, 0], {
    accepts: ['tool', 'weapon_melee']
  });

  addAutoCollider(animGroup, {
    name: 'col_brazier_body',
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
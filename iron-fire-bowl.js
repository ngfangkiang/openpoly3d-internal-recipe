// Asset: iron_fire_bowl | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculpted cast-iron brazier fire bowl with forged tripod/quadrupod stand,
// glowing ember bed, charred firewood crib, and optional wrought-iron spark grate.

export const meta = {
  id: 'iron_fire_bowl',
  name: 'Iron Fire Bowl',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'light_source', 'warmth_emitter', 'customizable_colorway'],
  sceneTags: ['fire_bowl', 'brazier', 'iron', 'campfire', 'lighting', 'dungeon', 'hearth'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the fire bowl above the ember bed for fire/smoke VFX or cooking pots',
    top_stack: 'Upper rim or spark-grate finial anchor for hanging kettles or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'bronze_temple', 'obsidian_rune']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.62,
      max: 1.16,
      step: 0.06
    },
    legCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 3,
      max: 4,
      step: 1
    },
    hasSparkGrate: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Forged Iron Brazier',
      values: { colorway: 'forged_iron', accentColor: '', bowlDiameter: 0.86, legCount: 3, hasSparkGrate: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hearth Bowl',
      values: { colorway: 'forged_iron', accentColor: '', bowlDiameter: 0.62, legCount: 3, hasSparkGrate: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Temple Brazier',
      values: { colorway: 'bronze_temple', accentColor: '', bowlDiameter: 1.16, legCount: 4, hasSparkGrate: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Obsidian Night Flame',
      values: { colorway: 'obsidian_rune', accentColor: '#00E5FF', bowlDiameter: 0.92, legCount: 4, hasSparkGrate: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Caged Bronze Fire Pit',
      values: { colorway: 'bronze_temple', accentColor: '#FF9E2C', bowlDiameter: 0.80, legCount: 3, hasSparkGrate: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'forged_fire_poker_stand',
    'stacked_firewood_rack',
    'wall_mounted_iron_sconce',
    'hanging_cast_iron_cauldron'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'bronze_temple', 'obsidian_rune'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlDiameter = clamp(options.bowlDiameter, 0.62, 1.16, 0.86);
  const legCount = clampInt(options.legCount, 3, 4, 3);
  const hasSparkGrate = Boolean(options.hasSparkGrate);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlDiameter, legCount, hasSparkGrate, nightMode, scale: scaleVal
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
    forged_iron:   { iron: '#3A414A', trim: '#C89B4B', stone: '#686F7A', wood: '#4A3425', ember: '#FF6A1A', flame: '#FFAE2B' },
    bronze_temple: { iron: '#5B4230', trim: '#E0B253', stone: '#7C7468', wood: '#523826', ember: '#FF7B1C', flame: '#FFC845' },
    obsidian_rune: { iron: '#2A2F3A', trim: '#8B97A8', stone: '#525866', wood: '#3A2C24', ember: '#FF4B2B', flame: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const rBowlOuter = bowlDiameter * 0.5 * S;
  const rimThick = 0.044 * S;
  const rBowlInner = rBowlOuter - rimThick;
  const footH = 0.042 * S;
  const bowlBotY = 0.28 * S;
  const bowlH = 0.27 * S;
  const bowlRimY = bowlBotY + bowlH;
  const rimRollH = 0.024 * S;
  const bowlInnerFloorY = bowlBotY + 0.048 * S;
  const bellyY = bowlBotY + bowlH * 0.62;
  const rBellyOuter = rBowlOuter * 0.96;
  const rFootSpread = rBowlOuter * 0.92;
  const braceRingY = footH + 0.125 * S;
  const rBraceRing = rFootSpread * 0.52;
  const rHub = 0.068 * S;
  const crestDia = 0.115 * S;
  const grateH = 0.28 * S;
  const rHandle = 0.056 * S;
  const rLog = 0.036 * S;

  const L = strictLayout({
    S, legCount, rBowlOuter, rimThick, rBowlInner, footH,
    bowlBotY, bowlH, bowlRimY, rimRollH, bowlInnerFloorY,
    bellyY, rBellyOuter, rFootSpread, braceRingY, rBraceRing,
    rHub, crestDia, grateH, rHandle, rLog
  });

  const matIron = makeMat('mat_bowl_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.42,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_bowl_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matStone = makeMat('mat_ash_bed', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matWood = makeMat('mat_charred_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark'
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex,
    roughness: 0.18,
    metalness: 0.05,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_flame_tip', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.02,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.40 : 0.32,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_bowl_iron) matByName.mat_bowl_iron.color.set(p.iron);
    if (matByName.mat_bowl_trim) matByName.mat_bowl_trim.color.set(p.trim);
    if (matByName.mat_ash_bed) matByName.mat_ash_bed.color.set(p.stone);
    if (matByName.mat_charred_wood) matByName.mat_charred_wood.color.set(p.wood);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.42);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.55);
    }
    if (matByName.mat_flame_tip) {
      matByName.mat_flame_tip.color.set(fHex);
      setDayEmissive(matByName.mat_flame_tip, fHex, 0.32);
      setNightEmissive(matByName.mat_flame_tip, fHex, 1.40);
    }
  });

  // 1. Primary Sculpted Double-Walled Iron Fire Bowl (Watertight Lathe)
  const bowlProfile = [
    [0, L.bowlBotY - 0.014 * S],
    [L.rBowlOuter * 0.28, L.bowlBotY - 0.008 * S],
    [L.rBowlOuter * 0.56, L.bowlBotY + L.bowlH * 0.12],
    [L.rBowlOuter * 0.80, L.bowlBotY + L.bowlH * 0.34],
    [L.rBellyOuter, L.bellyY],
    [L.rBowlOuter * 0.985, L.bowlRimY - 0.025 * S],
    [L.rBowlOuter + 0.016 * S, L.bowlRimY],
    [L.rBowlOuter + 0.008 * S, L.bowlRimY + L.rimRollH],
    [L.rBowlInner + 0.006 * S, L.bowlRimY + L.rimRollH],
    [L.rBowlInner, L.bowlRimY - 0.012 * S],
    [L.rBowlInner * 0.90, L.bellyY - 0.015 * S],
    [L.rBowlInner * 0.68, L.bowlBotY + L.bowlH * 0.28],
    [L.rBowlInner * 0.36, L.bowlInnerFloorY + 0.008 * S],
    [0, L.bowlInnerFloorY]
  ];
  const bowlGeo = makeLatheProfile(bowlProfile, lodSeg(28, 18), null, 38);
  const bowlMesh = markNamedPart(makeMesh('iron_fire_bowl_body', bowlGeo, matIron));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Bottom decorative iron finial boss under the bowl
  const underBossGeo = makeLatheProfile([
    [0, L.bowlBotY - 0.068 * S],
    [0.036 * S, L.bowlBotY - 0.056 * S],
    [0.056 * S, L.bowlBotY - 0.032 * S],
    [0.082 * S, L.bowlBotY - 0.010 * S],
    [0.088 * S, L.bowlBotY + 0.012 * S],
    [0, L.bowlBotY + 0.012 * S]
  ], lodSeg(16, 10), null, 35);
  const underBoss = makeMesh('bowl_under_boss', underBossGeo, matTrim);
  animGroup.add(underBoss);
  underBossGeo.dispose();

  // Forged Brass/Trim Belly Band & Perimeter Rivets
  const bandGeo = new THREE.TorusGeometry(L.rBellyOuter + 0.010 * S, 0.018 * S, lodSeg(10, 6), lodSeg(28, 18));
  bandGeo.rotateX(Math.PI / 2);
  const bellyBand = markNamedPart(makeMesh('bowl_belly_band', bandGeo, matTrim));
  bellyBand.position.set(0, L.bellyY, 0);
  animGroup.add(bellyBand);
  bandGeo.dispose();

  const rivetCount = L.legCount * 4;
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < rivetCount; i++) {
    const ang = (i / rivetCount) * Math.PI * 2 + Math.PI / rivetCount;
    const rx = Math.cos(ang) * (L.rBellyOuter + 0.024 * S);
    const rz = Math.sin(ang) * (L.rBellyOuter + 0.024 * S);
    const rivet = makeMesh(`bowl_band_rivet_${i + 1}`, rivetGeo, matTrim);
    rivet.position.set(rx, L.bellyY, rz);
    animGroup.add(rivet);
  }

  // 2. Forged Tripod / Quadrupod Stand, Feet, Hub & Cross-Braces
  const hubGeo = makeLatheProfile([
    [0, L.braceRingY - 0.036 * S],
    [L.rHub * 0.72, L.braceRingY - 0.028 * S],
    [L.rHub, L.braceRingY],
    [L.rHub * 0.76, L.braceRingY + 0.028 * S],
    [0, L.braceRingY + 0.038 * S]
  ], lodSeg(14, 10), null, 35);
  const standHub = markNamedPart(makeMesh('stand_center_hub', hubGeo, matTrim));
  animGroup.add(standHub);
  hubGeo.dispose();

  const braceRingGeo = new THREE.TorusGeometry(L.rBraceRing, 0.017 * S, lodSeg(8, 6), lodSeg(24, 14));
  braceRingGeo.rotateX(Math.PI / 2);
  const braceRing = markNamedPart(makeMesh('stand_brace_ring', braceRingGeo, matIron));
  braceRing.position.set(0, L.braceRingY, 0);
  animGroup.add(braceRing);
  braceRingGeo.dispose();

  // Central vertical support stem from hub into under-boss
  makeStrutBetween(
    'stand_center_stem',
    [0, L.braceRingY + 0.018 * S, 0],
    [0, L.bowlBotY - 0.032 * S, 0],
    [0.024 * S, 0.028 * S],
    matIron,
    { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
  );

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH, 0.115 * S, 0.012 * S, 2, 2.4, 0.88));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.082 * S, 0.044 * S, 0.010 * S, 2, 2.4));

  for (let i = 0; i < L.legCount; i++) {
    const ang = (i / L.legCount) * Math.PI * 2 + Math.PI / L.legCount + Math.PI * 0.5;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const legPts = [
      [ca * L.rFootSpread, L.footH * 0.5, sa * L.rFootSpread],
      [ca * (L.rFootSpread * 0.90), L.braceRingY, sa * (L.rFootSpread * 0.90)],
      [ca * (L.rBowlOuter * 0.82), L.bowlBotY + L.bowlH * 0.25, sa * (L.rBowlOuter * 0.82)],
      [ca * (L.rBellyOuter + 0.010 * S), L.bellyY, sa * (L.rBellyOuter + 0.010 * S)],
      [ca * (L.rBowlOuter * 0.94), L.bowlRimY - 0.032 * S, sa * (L.rBowlOuter * 0.94)]
    ];
    const legGeo = makeTaperedTube(
      legPts,
      [0.030 * S, 0.027 * S, 0.025 * S, 0.026 * S, 0.020 * S],
      lodSeg(14, 10),
      8,
      { profile: 'rect', aspect: 0.72, squareness: 0.65, capEnds: true }
    );
    const legMesh = markNamedPart(makeMesh(`stand_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const footMesh = makeMesh(`stand_foot_${i + 1}`, footGeo, matTrim);
    footMesh.position.set(ca * L.rFootSpread, L.footH * 0.5, sa * L.rFootSpread);
    footMesh.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(footMesh);

    const brkMesh = makeMesh(`stand_leg_bracket_${i + 1}`, bracketGeo, matTrim);
    brkMesh.position.set(ca * (L.rBellyOuter + 0.014 * S), L.bellyY, sa * (L.rBellyOuter + 0.014 * S));
    brkMesh.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(brkMesh);

    const brkRivet = makeMesh(`stand_leg_rivet_${i + 1}`, rivetGeo, matIron);
    brkRivet.position.set(ca * (L.rBellyOuter + 0.034 * S), L.bellyY, sa * (L.rBellyOuter + 0.034 * S));
    animGroup.add(brkRivet);

    // Radial forged cross-brace from center hub to leg knee
    makeStrutBetween(
      `stand_spoke_${i + 1}`,
      [ca * (L.rHub * 0.6), L.braceRingY, sa * (L.rHub * 0.6)],
      [ca * (L.rFootSpread * 0.90), L.braceRingY, sa * (L.rFootSpread * 0.90)],
      [0.015 * S, 0.015 * S],
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }
  footGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  // 3. Twin Side Forged Carrying Ring Handles (along ±X, clear of legs)
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.072 * S, 0.010 * S, 2, 2.4));
  const handleRingGeo = new THREE.TorusGeometry(L.rHandle, 0.012 * S, 8, 16);
  handleRingGeo.rotateY(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const mount = makeMesh(`bowl_handle_mount_${tag}`, handleMountGeo, matTrim);
    mount.position.set(sx * (L.rBellyOuter + 0.016 * S), L.bellyY, 0);
    animGroup.add(mount);

    const ring = markNamedPart(makeMesh(`bowl_handle_ring_${tag}`, handleRingGeo, matIron));
    ring.position.set(sx * (L.rBellyOuter + 0.038 * S), L.bellyY - L.rHandle * 0.55, 0);
    ring.rotation.z = sx * 0.24;
    animGroup.add(ring);
  }
  handleMountGeo.dispose();
  handleRingGeo.dispose();

  // 4. Front Heraldic Medallion Plaque & Canvas Decal (+Z)
  const crestPts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    crestPts.push([Math.cos(a) * L.crestDia * 0.5, Math.sin(a) * L.crestDia * 0.5]);
  }
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.024 * S, 0.006 * S, {
    axis: 'z', bevelSegments: 2
  }));
  const crestPlate = markNamedPart(makeMesh('bowl_front_crest_plate', crestGeo, matTrim));
  crestPlate.position.set(0, L.bellyY, L.rBellyOuter + 0.020 * S);
  animGroup.add(crestPlate);
  crestGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_fire_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B253';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.28);
    ctx2d.quadraticCurveTo(cx + w * 0.20, cy + w * 0.02, cx, cy + w * 0.24);
    ctx2d.quadraticCurveTo(cx - w * 0.20, cy + w * 0.02, cx, cy - w * 0.28);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF0B8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + w * 0.06, w * 0.075, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });

  mountSurfaceDecal('bowl_front_crest_decal', crestPlate, matCrestDecal, [L.crestDia * 0.84, L.crestDia * 0.84], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Interior Ash Bed, Glowing Ember Core, Charred Logs & Stylized Flame Cluster
  const ashGeo = makeSmoothBlob(L.rBowlInner * 0.78, {
    wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.8, scaleX: 1.0, scaleY: 0.26, scaleZ: 1.0, seed: 11
  });
  const ashBed = markNamedPart(makeMesh('bowl_ash_bed', ashGeo, matStone));
  ashBed.position.set(0, L.bowlInnerFloorY + 0.032 * S, 0);
  animGroup.add(ashBed);
  ashGeo.dispose();

  const emberCoreGeo = makeSmoothBlob(L.rBowlInner * 0.46, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 23
  });
  const emberCore = markNamedPart(makeMesh('bowl_ember_bed', emberCoreGeo, matEmber, false));
  emberCore.position.set(0, L.bowlInnerFloorY + 0.066 * S, 0);
  animGroup.add(emberCore);
  emberCoreGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.034 * S, 0)));
  for (let c = 0; c < 5; c++) {
    const a = (c / 5) * Math.PI * 2 + 0.35;
    const rad = L.rBowlInner * (0.26 + (c % 2) * 0.16);
    const coal = makeMesh(`bowl_ember_chunk_${c + 1}`, coalGeo, matEmber, false);
    coal.position.set(Math.cos(a) * rad, L.bowlInnerFloorY + 0.078 * S, Math.sin(a) * rad);
    coal.rotation.set(0.4 * c, 0.9 * c, 0.3 * c);
    coal.scale.set(1.1, 0.72, 0.95);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  // 4 Charred Firewood Logs nestled inside the bowl
  const logHalfLen = L.rBowlInner * 0.56;
  const logConfigs = [
    { ang: 0.25, yOff: 0.095 * S, tilt: 0.22 },
    { ang: 1.82, yOff: 0.105 * S, tilt: -0.20 },
    { ang: 3.35, yOff: 0.115 * S, tilt: 0.24 },
    { ang: 4.92, yOff: 0.100 * S, tilt: -0.18 }
  ];
  for (let li = 0; li < logConfigs.length; li++) {
    const cfg = logConfigs[li];
    const ca = Math.cos(cfg.ang);
    const sa = Math.sin(cfg.ang);
    const px = -sa * L.rBowlInner * 0.22;
    const pz = ca * L.rBowlInner * 0.22;
    const logGeo = makeTaperedTube(
      [
        [px - ca * logHalfLen, L.bowlInnerFloorY + cfg.yOff - 0.018 * S, pz - sa * logHalfLen],
        [px, L.bowlInnerFloorY + cfg.yOff + 0.022 * S, pz],
        [px + ca * logHalfLen, L.bowlInnerFloorY + cfg.yOff + 0.048 * S, pz + sa * logHalfLen]
      ],
      [L.rLog * 0.95, L.rLog * 1.04, L.rLog * 0.82],
      8, 8, { profile: 'round', capEnds: true }
    );
    const logMesh = markNamedPart(makeMesh(`firewood_log_${li + 1}`, logGeo, matWood));
    logMesh.rotation.z = (rand() - 0.5) * 0.06;
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  // Stylized Multi-Tongue Flame Cluster (compact <= 10% accent ratio)
  const flameSpecs = [
    { name: 'flame_tongue_center', x: 0, z: 0, h: 0.19 * S, r: 0.062 * S, tiltX: 0.04, tiltZ: -0.05, mat: matFlame },
    { name: 'flame_tongue_l', x: 0.048 * S, z: 0.024 * S, h: 0.135 * S, r: 0.044 * S, tiltX: 0.12, tiltZ: -0.18, mat: matEmber },
    { name: 'flame_tongue_r', x: -0.046 * S, z: -0.022 * S, h: 0.125 * S, r: 0.040 * S, tiltX: -0.14, tiltZ: 0.16, mat: matEmber }
  ];
  for (const fs of flameSpecs) {
    const fGeo = makeLatheProfile([
      [0, 0],
      [fs.r * 0.88, fs.h * 0.18],
      [fs.r, fs.h * 0.40],
      [fs.r * 0.62, fs.h * 0.72],
      [fs.r * 0.20, fs.h * 0.92],
      [0, fs.h]
    ], lodSeg(12, 8), null, 45);
    const fMesh = markNamedPart(makeMesh(fs.name, fGeo, fs.mat, false));
    fMesh.position.set(fs.x, L.bowlInnerFloorY + 0.095 * S, fs.z);
    fMesh.rotation.set(fs.tiltX, 0, fs.tiltZ);
    animGroup.add(fMesh);
    fGeo.dispose();
  }

  // 6. Optional Wrought-Iron Dome Spark Grate (structure knob)
  if (hasSparkGrate) {
    const rGrateBase = L.rBowlInner + L.rimThick * 0.42;
    const grateBaseY = L.bowlRimY + L.rimRollH + 0.008 * S;
    const grateTopY = grateBaseY + L.grateH;

    const grateBaseGeo = new THREE.TorusGeometry(rGrateBase, 0.013 * S, 8, lodSeg(26, 16));
    grateBaseGeo.rotateX(Math.PI / 2);
    const grateBase = markNamedPart(makeMesh('spark_grate_base_ring', grateBaseGeo, matIron));
    grateBase.position.set(0, grateBaseY, 0);
    animGroup.add(grateBase);
    grateBaseGeo.dispose();

    const grateMidGeo = new THREE.TorusGeometry(rGrateBase * 0.66, 0.010 * S, 8, lodSeg(22, 14));
    grateMidGeo.rotateX(Math.PI / 2);
    const grateMid = makeMesh('spark_grate_mid_ring', grateMidGeo, matTrim);
    grateMid.position.set(0, grateBaseY + L.grateH * 0.56, 0);
    animGroup.add(grateMid);
    grateMidGeo.dispose();

    const ribCount = 6;
    for (let ri = 0; ri < ribCount; ri++) {
      const a = (ri / ribCount) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const ribGeo = makeTaperedTube([
        [ca * rGrateBase, grateBaseY, sa * rGrateBase],
        [ca * (rGrateBase * 0.88), grateBaseY + L.grateH * 0.34, sa * (rGrateBase * 0.88)],
        [ca * (rGrateBase * 0.58), grateBaseY + L.grateH * 0.72, sa * (rGrateBase * 0.58)],
        [ca * (0.042 * S), grateTopY, sa * (0.042 * S)]
      ], [0.011 * S, 0.010 * S, 0.009 * S, 0.009 * S], 10, 6, { profile: 'round', capEnds: true });
      const rib = makeMesh(`spark_grate_rib_${ri + 1}`, ribGeo, matIron);
      animGroup.add(rib);
      ribGeo.dispose();
    }

    const capGeo = makeLatheProfile([
      [0, grateTopY - 0.014 * S],
      [0.056 * S, grateTopY - 0.010 * S],
      [0.052 * S, grateTopY + 0.014 * S],
      [0.024 * S, grateTopY + 0.028 * S],
      [0, grateTopY + 0.032 * S]
    ], 14, null, 35);
    const capMesh = markNamedPart(makeMesh('spark_grate_cap', capGeo, matTrim));
    animGroup.add(capMesh);
    capGeo.dispose();

    const topRingGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14);
    const topRing = makeMesh('spark_grate_lift_ring', topRingGeo, matTrim);
    topRing.position.set(0, grateTopY + 0.054 * S, 0);
    animGroup.add(topRing);
    topRingGeo.dispose();
  }

  // 7. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.bowlInnerFloorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket(
    'top_stack',
    animGroup,
    [0, hasSparkGrate ? L.bowlRimY + L.rimRollH + L.grateH + 0.095 * S : L.bowlRimY + L.rimRollH, 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'vfx_status'] }
  );
  addAutoCollider(animGroup, {
    name: 'col_iron_fire_bowl',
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
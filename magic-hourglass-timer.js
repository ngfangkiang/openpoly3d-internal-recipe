// Asset: magic_hourglass_timer | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Gimbal-mounted arcane hourglass timer with luminous sand core, rune dial & release lever

export const meta = {
  id: 'magic_hourglass_timer',
  name: 'Magic Hourglass Timer',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_timer', 'arcane_relic', 'customizable_colorway'],
  sceneTags: ['dungeon', 'magic', 'hourglass', 'timer', 'arcane', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the hourglass core for arcane sand or status VFX emitters',
    top_stack: 'Top finial apex of the hourglass frame for floating runes or small props',
    slot_1: 'Front plinth deck ledge for placing small charms, keys, or scrolls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_brass',
      options: ['arcane_brass', 'obsidian_eclipse', 'elven_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    timerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.54,
      max: 0.86,
      step: 0.04
    },
    pillarCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 4,
      step: 1
    },
    hasOrbitRings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    flipAngle: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arcane Brass Hourglass',
      values: { colorway: 'arcane_brass', accentColor: '', timerHeight: 0.68, pillarCount: 4, hasOrbitRings: true, flipAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Timer',
      values: { colorway: 'obsidian_eclipse', accentColor: '', timerHeight: 0.54, pillarCount: 3, hasOrbitRings: false, flipAngle: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Elven Chronometer',
      values: { colorway: 'elven_silver', accentColor: '', timerHeight: 0.86, pillarCount: 4, hasOrbitRings: true, flipAngle: 0.2, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Midnight Astral Timer',
      values: { colorway: 'obsidian_eclipse', accentColor: '#00E5FF', timerHeight: 0.72, pillarCount: 4, hasOrbitRings: true, flipAngle: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mid-Flip Tripod Relic',
      values: { colorway: 'elven_silver', accentColor: '#FF9E2C', timerHeight: 0.64, pillarCount: 3, hasOrbitRings: true, flipAngle: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_spell_pedestal',
    'floating_grimoire_lectern',
    'alchemist_potion_rack',
    'runic_teleport_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeCogPoints, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_brass', 'obsidian_eclipse', 'elven_silver'], 'arcane_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const timerHeight = clamp(options.timerHeight, 0.54, 0.86, 0.68);
  const pillarCount = clampInt(options.pillarCount, 3, 4, 4);
  const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
  const flipAngle = clamp(options.flipAngle, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, timerHeight, pillarCount, hasOrbitRings, flipAngle, nightMode, scale: scaleVal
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
    arcane_brass: {
      stone: '#5B6270', wood: '#7C4F2B', metal: '#D4A24C', trim: '#5E4628',
      glass: '#A8E4F9', sand: '#00E5FF', gem: '#FF3B6B'
    },
    obsidian_eclipse: {
      stone: '#363B46', wood: '#48342A', metal: '#8A96A8', trim: '#2E3440',
      glass: '#9CCCE8', sand: '#FF9E2C', gem: '#FF3B6B'
    },
    elven_silver: {
      stone: '#7E8794', wood: '#8F6B48', metal: '#C5D2DE', trim: '#D4A24C',
      glass: '#B8ECFA', sand: '#3CE8B5', gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_brass;
  const sandHex = resolveHex(accentColor, pal.sand);
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const totalH = timerHeight * S;
  const footH = 0.022 * S;
  const plinthH = 0.064 * S;
  const deckH = 0.024 * S;
  const plinthTopY = footH + plinthH + deckH;
  const swingGap = 0.030 * S;
  const finialH = 0.044 * S;
  const frameH = Math.max(0.28 * S, totalH - plinthTopY - swingGap - finialH * 2);
  const frameHalfH = frameH * 0.5;
  const halfSwingR = frameHalfH + finialH;
  const trunnionY = plinthTopY + halfSwingR + swingGap;
  const rBase = 0.175 * S;
  const rDeck = rBase * 0.84;
  const rCap = 0.118 * S;
  const rPillarRing = rCap * 0.80;
  const rBulb = rCap * 0.62;
  const rWaist = 0.015 * S;
  const rCradle = rCap + (hasOrbitRings ? 0.056 * S : 0.036 * S);
  const rOrbit = rCap + 0.032 * S;
  const capThick = 0.026 * S;
  const bulbHalfH = frameHalfH - capThick * 0.5;

  const L = strictLayout({
    S, totalH, footH, plinthH, deckH, plinthTopY, swingGap, finialH,
    frameH, frameHalfH, halfSwingR, trunnionY,
    rBase, rDeck, rCap, rPillarRing, rBulb, rWaist, rCradle, rOrbit,
    capThick, bulbHalfH, pillarCount, hasOrbitRings
  });

  const matStone = makeMat('mat_hourglass_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_hourglass_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_hourglass_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matTrim = makeMat('mat_hourglass_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82
  });
  const matGlass = makeMat('mat_hourglass_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false,
    side: THREE.FrontSide, transparentLayer: 'outer', renderOrder: 12
  });
  const matSand = makeMat('mat_hourglass_sand', 'emissive_core', {
    color: sandHex, roughness: 0.22, metalness: 0.10,
    emissive: sandHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: sandHex, dayEmissiveIntensity: 0.26,
    nightEmissive: sandHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGem = makeMat('mat_hourglass_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matRuneDial = makeCanvasDecal('mat_hourglass_rune_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#2B2118';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rOuter * 0.72, cy + Math.sin(a) * rOuter * 0.72);
      ctx2d.lineTo(cx + Math.cos(a) * (rOuter - 12), cy + Math.sin(a) * (rOuter - 12));
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
      const px = cx + Math.cos(a) * rOuter * 0.52;
      const py = cy + Math.sin(a) * rOuter * 0.52;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    size: 256, clipCircle: true, roughness: 0.36, metalness: 0.24,
    dayEmissive: sandHex, dayEmissiveIntensity: 0.08,
    nightEmissive: sandHex, nightEmissiveIntensity: 0.75,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_hourglass_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2016';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F4D484';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TEMPUS', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.28 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_brass;
    const sHex = rHex(applied.accentColor, p.sand);
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_hourglass_stone) matByName.mat_hourglass_stone.color.set(p.stone);
    if (matByName.mat_hourglass_wood) matByName.mat_hourglass_wood.color.set(p.wood);
    if (matByName.mat_hourglass_metal) matByName.mat_hourglass_metal.color.set(p.metal);
    if (matByName.mat_hourglass_trim) matByName.mat_hourglass_trim.color.set(p.trim);
    if (matByName.mat_hourglass_glass) matByName.mat_hourglass_glass.color.set(p.glass);
    if (matByName.mat_hourglass_sand) {
      matByName.mat_hourglass_sand.color.set(sHex);
      setDayEmissive(matByName.mat_hourglass_sand, sHex, 0.26);
      setNightEmissive(matByName.mat_hourglass_sand, sHex, 1.45);
    }
    if (matByName.mat_hourglass_gem) {
      matByName.mat_hourglass_gem.color.set(gHex);
      setDayEmissive(matByName.mat_hourglass_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_hourglass_gem, gHex, 1.35);
    }
    if (matByName.mat_hourglass_rune_dial) {
      setDayEmissive(matByName.mat_hourglass_rune_dial, sHex, 0.08);
      setNightEmissive(matByName.mat_hourglass_rune_dial, sHex, 0.75);
    }
  });

  // 1. Static Plinth, Claw Feet & Rune Dial
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, L.plinthH * 0.24],
    [L.rBase * 0.94, L.plinthH * 0.78],
    [L.rBase * 0.88, L.plinthH],
    [0, L.plinthH]
  ], 8, null, 38));
  const plinthStone = markNamedPart(makeMesh('plinth_stone_base', plinthGeo, matStone));
  plinthStone.position.set(0, L.footH, 0);
  plinthStone.rotation.y = Math.PI / 8;
  animGroup.add(plinthStone);
  plinthGeo.dispose();

  const deckGeo = makeLatheProfile([
    [0, 0],
    [L.rDeck, 0],
    [L.rDeck, L.deckH * 0.75],
    [L.rDeck * 0.95, L.deckH],
    [0, L.deckH]
  ], lodSeg(20, 14), null, 32);
  const plinthDeck = markNamedPart(makeMesh('plinth_wood_deck', deckGeo, matWood));
  plinthDeck.position.set(0, L.footH + L.plinthH - 0.006 * S, 0);
  animGroup.add(plinthDeck);
  deckGeo.dispose();

  const deckRimGeo = makeLatheProfile([
    [L.rDeck * 0.96, 0],
    [L.rDeck + 0.010 * S, 0.004 * S],
    [L.rDeck + 0.010 * S, L.deckH * 0.62],
    [L.rDeck * 0.96, L.deckH * 0.76],
    [L.rDeck * 0.96, 0]
  ], lodSeg(20, 14), null, 32);
  const deckRim = makeMesh('plinth_brass_collar', deckRimGeo, matMetal);
  deckRim.position.set(0, L.footH + L.plinthH - 0.004 * S, 0);
  animGroup.add(deckRim);
  deckRimGeo.dispose();

  mountSurfaceDecal('plinth_rune_dial', plinthDeck, matRuneDial, [L.rDeck * 1.66, L.rDeck * 1.66], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH + 0.018 * S, 0.072 * S, 0.010 * S, 2, 2.4));
  const toeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.footH * 0.92, 0.026 * S, 0.007 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rFoot = L.rBase * 0.80;
    const fx = Math.cos(ang) * rFoot;
    const fz = Math.sin(ang) * rFoot;
    const foot = makeMesh(`plinth_foot_${i + 1}`, footGeo, matTrim);
    foot.position.set(fx, (L.footH + 0.018 * S) * 0.5, fz);
    foot.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(foot);

    const toe = makeMesh(`plinth_toe_${i + 1}`, toeGeo, matMetal);
    toe.position.set(Math.cos(ang) * (rFoot + 0.028 * S), L.footH * 0.46, Math.sin(ang) * (rFoot + 0.028 * S));
    toe.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(toe);
  }
  footGeo.dispose();
  toeGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.116 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  const frontPlaque = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matMetal));
  frontPlaque.position.set(0, L.footH + L.plinthH * 0.52, L.rBase * 0.93);
  animGroup.add(frontPlaque);

  mountSurfaceDecal('plinth_plaque_text', frontPlaque, matPlaqueDecal, [0.102 * S, 0.036 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const rearCrest = makeMesh('plinth_rear_crest', plaqueGeo, matTrim);
  rearCrest.position.set(0, L.footH + L.plinthH * 0.52, -L.rBase * 0.93);
  animGroup.add(rearCrest);
  plaqueGeo.dispose();

  const rearGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const rearGem = makeMesh('plinth_rear_gem', rearGemGeo, matGem, false);
  rearGem.position.set(0, L.footH + L.plinthH * 0.52, -L.rBase * 0.93 - 0.012 * S);
  animGroup.add(rearGem);
  rearGemGeo.dispose();

  // 2. Twin Gimbal Stanchion Arms & Trunnion Bearings
  const bearingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S],
    [0.026 * S, -0.018 * S],
    [0.030 * S, -0.008 * S],
    [0.030 * S, 0.008 * S],
    [0.024 * S, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(14, 10), null, 34));
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);

  for (const [sideIdx, sx] of [[0, 1], [1, -1]]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armPts = [
      [sx * (L.rDeck * 0.88), L.plinthTopY - 0.014 * S, 0],
      [sx * (L.rCradle + 0.022 * S), L.plinthTopY + (L.trunnionY - L.plinthTopY) * 0.34, 0],
      [sx * (L.rCradle + 0.016 * S), L.plinthTopY + (L.trunnionY - L.plinthTopY) * 0.72, 0],
      [sx * L.rCradle, L.trunnionY, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.020 * S, 0.016 * S, 0.014 * S, 0.015 * S], lodSeg(16, 12), 8, {
      profile: 'rect', aspect: 0.78, normalHint: [0, 0, 1], capEnds: true
    });
    const armMesh = markNamedPart(makeMesh(`cradle_stanchion_${tag}`, armGeo, matMetal));
    animGroup.add(armMesh);
    armGeo.dispose();

    const baseCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.048 * S, 0.007 * S, 1, 2.4));
    const baseCollar = makeMesh(`cradle_foot_collar_${tag}`, baseCollarGeo, matTrim);
    baseCollar.position.set(sx * (L.rDeck * 0.88), L.plinthTopY + 0.004 * S, 0);
    animGroup.add(baseCollar);
    baseCollarGeo.dispose();

    const bearing = markNamedPart(makeMesh(`trunnion_bearing_${tag}`, bearingGeo, matTrim));
    bearing.position.set(sx * L.rCradle, L.trunnionY, 0);
    bearing.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(bearing);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`cradle_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      rv.position.set(sx * (L.rDeck * 0.88), L.plinthTopY + 0.006 * S, sz * 0.024 * S);
      animGroup.add(rv);
    }

    if (sideIdx === 1) {
      const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, 0.036 * S, 0.027 * S, 0.45),
        0.012 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }
      ));
      const ratchetGear = markNamedPart(makeMesh('trunnion_ratchet_gear', gearGeo, matMetal));
      ratchetGear.position.set(-L.rCradle - 0.016 * S, L.trunnionY, 0);
      animGroup.add(ratchetGear);
      gearGeo.dispose();
    }
  }
  bearingGeo.dispose();

  // 3. Mandatory Hinge Mechanism Release Lever (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.rCradle - 0.026 * S, L.trunnionY, 0], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] },
    defaultOpenRatio: flipAngle
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-flipAngle * 0.85, 0, 0] });

  const leverArmGeo = makeTaperedTube([
    [0, 0, 0],
    [-0.014 * S, 0.038 * S, 0.020 * S],
    [-0.022 * S, 0.088 * S, 0.038 * S]
  ], [0.009 * S, 0.0075 * S, 0.0085 * S], 10, 8, { capEnds: true });
  const leverArm = markNamedPart(makeMesh('release_lever_arm', leverArmGeo, matMetal));
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
  const leverKnob = markNamedPart(makeMesh('release_lever_gem', leverKnobGeo, matGem, false));
  leverKnob.position.set(-0.022 * S, 0.098 * S, 0.042 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 4. Gimbal-Mounted Hourglass Frame (hourglass_flip_pivot)
  const flipPivot = markNamedPart(mountPivotAtLocal('hourglass_flip_pivot', animGroup, [0, L.trunnionY, 0], {
    role: 'gimbal_flip',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-180, 180] },
    defaultOpenRatio: flipAngle
  }));
  const flipOffset = makeOffsetGroup(flipPivot, 'hourglass_flip_offset', { rot: [flipAngle * Math.PI, 0, 0] });

  // Equatorial Waist Ring & Mechanical Axle Bridges
  const waistGeo = makeLatheProfile([
    [L.rPillarRing - 0.010 * S, -0.014 * S],
    [L.rPillarRing + 0.014 * S, -0.014 * S],
    [L.rPillarRing + 0.018 * S, 0],
    [L.rPillarRing + 0.014 * S, 0.014 * S],
    [L.rPillarRing - 0.010 * S, 0.014 * S],
    [L.rPillarRing - 0.010 * S, -0.014 * S]
  ], lodSeg(22, 14), null, 34);
  const waistRing = markNamedPart(makeMesh('hourglass_waist_ring', waistGeo, matMetal));
  flipOffset.add(waistRing);
  waistGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `trunnion_axle_${tag}`,
      [sx * (L.rPillarRing + 0.008 * S), 0, 0],
      [sx * L.rCradle, 0, 0],
      [0.011 * S, 0.011 * S],
      matTrim,
      { embed: 0.016 * S, radialSeg: 10, parent: flipOffset }
    );
  }

  // Top & Bottom End Caps, Wood Inlays & Crystal Finials
  const capMetalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.capThick * 0.5],
    [L.rCap * 0.94, -L.capThick * 0.5],
    [L.rCap, -L.capThick * 0.16],
    [L.rCap, L.capThick * 0.16],
    [L.rCap * 0.92, L.capThick * 0.5],
    [0, L.capThick * 0.5]
  ], lodSeg(22, 14), null, 34));
  const capInlayGeo = makeLatheProfile([
    [0, 0],
    [L.rCap * 0.72, 0],
    [L.rCap * 0.68, 0.010 * S],
    [0, 0.010 * S]
  ], lodSeg(18, 12), null, 32);
  const finialSpireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.018 * S, L.finialH * 0.36],
    [0.022 * S, L.finialH * 0.52],
    [0.010 * S, L.finialH * 0.74],
    [0, L.finialH * 0.78]
  ], lodSeg(14, 10), null, 34));
  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));

  for (const sy of [1, -1]) {
    const tag = sy > 0 ? 'top' : 'bot';
    const cap = markNamedPart(makeMesh(`hourglass_cap_${tag}`, capMetalGeo, matMetal));
    cap.position.set(0, sy * (L.frameHalfH - L.capThick * 0.5), 0);
    flipOffset.add(cap);

    const inlay = makeMesh(`hourglass_inlay_${tag}`, capInlayGeo, matWood);
    inlay.position.set(0, sy * (L.frameHalfH - 0.002 * S), 0);
    if (sy < 0) inlay.rotation.z = Math.PI;
    flipOffset.add(inlay);

    const finial = markNamedPart(makeMesh(`hourglass_finial_${tag}`, finialSpireGeo, matTrim));
    finial.position.set(0, sy * (L.frameHalfH + 0.004 * S), 0);
    if (sy < 0) finial.rotation.z = Math.PI;
    flipOffset.add(finial);

    const fGem = makeMesh(`hourglass_finial_gem_${tag}`, finialGemGeo, matGem, false);
    fGem.position.set(0, sy * (L.frameHalfH + L.finialH * 0.78), 0);
    flipOffset.add(fGem);
  }
  capMetalGeo.dispose();
  capInlayGeo.dispose();
  finialSpireGeo.dispose();
  finialGemGeo.dispose();

  // Sculpted Baluster Pillars (3 or 4 via pillarCount)
  const pSpan = L.frameHalfH - L.capThick * 0.5;
  const pillarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -pSpan],
    [0.016 * S, -pSpan],
    [0.014 * S, -pSpan * 0.80],
    [0.010 * S, -pSpan * 0.45],
    [0.017 * S, 0],
    [0.010 * S, pSpan * 0.45],
    [0.014 * S, pSpan * 0.80],
    [0.016 * S, pSpan],
    [0, pSpan]
  ], lodSeg(12, 8), null, 34));

  const startAngle = L.pillarCount === 4 ? Math.PI * 0.25 : Math.PI * 0.5;
  for (let i = 0; i < L.pillarCount; i++) {
    const ang = startAngle + (i / L.pillarCount) * Math.PI * 2;
    const px = Math.cos(ang) * L.rPillarRing;
    const pz = Math.sin(ang) * L.rPillarRing;
    const pillar = markNamedPart(makeMesh(`hourglass_pillar_${i + 1}`, pillarGeo, matMetal));
    pillar.position.set(px, 0, pz);
    flipOffset.add(pillar);

    for (const sy of [1, -1]) {
      const capRivet = makeMesh(`pillar_rivet_${i + 1}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matTrim);
      capRivet.position.set(px, sy * (L.frameHalfH + 0.002 * S), pz);
      flipOffset.add(capRivet);
    }
  }
  pillarGeo.dispose();
  rivetGeo.dispose();

  // Optional Concentric Arcane Orbit Ring & Cardinal Rune Studs (structure knob)
  if (L.hasOrbitRings) {
    const orbitPts = [];
    const segs = 28;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      orbitPts.push([
        Math.cos(a) * L.rOrbit,
        Math.sin(a) * (L.frameHalfH + 0.016 * S),
        0
      ]);
    }
    const orbitGeo = makeTaperedTube(orbitPts, 0.0085 * S, lodSeg(28, 18), 8, {
      closed: true, profile: 'rect', aspect: 1.5, normalHint: [0, 0, 1]
    });
    const orbitRing = markNamedPart(makeMesh('arcane_meridian_ring', orbitGeo, matTrim));
    flipOffset.add(orbitRing);
    orbitGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    for (const [idx, sx, sy] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
      const a = Math.atan2(sy * 0.72, sx * 0.70);
      const stud = makeMesh(`orbit_rune_stud_${idx}`, studGeo, matGem, false);
      stud.position.set(
        Math.cos(a) * L.rOrbit,
        Math.sin(a) * (L.frameHalfH + 0.016 * S),
        0
      );
      stud.rotation.z = a;
      flipOffset.add(stud);
    }
    studGeo.dispose();

    const crescentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.024 * S, 0],
      [-0.012 * S, 0.020 * S],
      [0.012 * S, 0.020 * S],
      [0.024 * S, 0],
      [0.012 * S, -0.020 * S],
      [-0.012 * S, -0.020 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
    for (const sz of [1, -1]) {
      const crest = makeMesh(`waist_rune_crest_${sz > 0 ? 'f' : 'b'}`, crescentGeo, matMetal);
      crest.position.set(0, 0, sz * (L.rPillarRing + 0.018 * S));
      flipOffset.add(crest);
    }
    crescentGeo.dispose();
  }

  // 5. Standard Energy Core Node (core_pivot) — Luminous Magic Sand & Falling Stream
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', flipOffset, [0, 0, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 10, spinAxis: 'y' }
  }));

  const rSandMax = L.rBulb * 0.80;
  const upperSandGeo = makeLatheProfile([
    [0, 0.012 * S],
    [L.rWaist * 0.65, 0.016 * S],
    [rSandMax * 0.56, L.bulbHalfH * 0.24],
    [rSandMax * 0.94, L.bulbHalfH * 0.48],
    [rSandMax * 0.86, L.bulbHalfH * 0.60],
    [rSandMax * 0.34, L.bulbHalfH * 0.54],
    [0, L.bulbHalfH * 0.44]
  ], lodSeg(18, 12), null, 45);
  const upperSand = markNamedPart(makeMesh('magic_sand_upper', upperSandGeo, matSand, false));
  corePivot.add(upperSand);
  upperSandGeo.dispose();

  const lowerSandGeo = makeLatheProfile([
    [0, -L.bulbHalfH * 0.92],
    [rSandMax * 0.92, -L.bulbHalfH * 0.92],
    [rSandMax * 0.98, -L.bulbHalfH * 0.72],
    [rSandMax * 0.58, -L.bulbHalfH * 0.46],
    [0.010 * S, -L.bulbHalfH * 0.26],
    [0, -L.bulbHalfH * 0.22]
  ], lodSeg(18, 12), null, 45);
  const lowerSand = markNamedPart(makeMesh('magic_sand_lower', lowerSandGeo, matSand, false));
  corePivot.add(lowerSand);
  lowerSandGeo.dispose();

  const streamGeo = makeLatheProfile([
    [0, -L.bulbHalfH * 0.30],
    [0.0055 * S, -L.bulbHalfH * 0.28],
    [0.0040 * S, -L.bulbHalfH * 0.08],
    [0.0065 * S, 0],
    [0.0045 * S, 0.022 * S],
    [0, 0.026 * S]
  ], 10, null, 40);
  const sandStream = markNamedPart(makeMesh('magic_sand_stream', streamGeo, matSand, false));
  corePivot.add(sandStream);
  streamGeo.dispose();

  // 6. Double-Bulb Hourglass Glass Vessel (Rendered Outer Layer)
  const bH = L.bulbHalfH;
  const glassGeo = makeLatheProfile([
    [0, -bH],
    [L.rBulb * 0.86, -bH],
    [L.rBulb * 0.98, -bH * 0.76],
    [L.rBulb, -bH * 0.52],
    [L.rBulb * 0.74, -bH * 0.26],
    [L.rBulb * 0.30, -bH * 0.10],
    [L.rWaist, 0],
    [L.rBulb * 0.30, bH * 0.10],
    [L.rBulb * 0.74, bH * 0.26],
    [L.rBulb, bH * 0.52],
    [L.rBulb * 0.98, bH * 0.76],
    [L.rBulb * 0.86, bH],
    [0, bH]
  ], lodSeg(24, 16), null, 55);
  const glassVessel = markNamedPart(makeMesh('hourglass_glass_vessel', glassGeo, matGlass, false));
  flipOffset.add(glassVessel);
  glassGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', flipOffset, [0, L.frameHalfH + L.finialH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY + 0.004 * S, L.rDeck * 0.62], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(plinthStone, {
    name: 'col_hourglass_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(flipOffset, {
    name: 'col_hourglass_frame',
    type: 'capsule',
    parentNode: flipOffset,
    axis: 'y',
    layer: 'mechanism'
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
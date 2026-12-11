// Asset: spinning_blade_pillar | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Rotary dungeon trap pillar with stepped stone plinth, drive gear collar, and multi-tier sweeping steel blades.

export const meta = {
  id: 'spinning_blade_pillar',
  name: 'Spinning Blade Pillar',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_hazard', 'dungeon_trap', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'blade', 'pillar', 'hazard', 'spinning', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial cap for placing arcane crystals, braziers, or status VFX',
    vfx_origin: 'Center of primary blade rotor for slash-trail or spark VFX emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_iron',
      options: ['crypt_iron', 'obsidian_rune', 'gilded_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pillarHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.75,
      max: 3.05,
      step: 0.1
    },
    bladeCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasUpperTier: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crypt Iron Twin-Tier',
      values: { colorway: 'crypt_iron', accentColor: '', pillarHeight: 2.35, bladeCount: 4, hasUpperTier: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Blade Trap',
      values: { colorway: 'crypt_iron', accentColor: '', pillarHeight: 1.80, bladeCount: 3, hasUpperTier: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sanctum 6-Blade',
      values: { colorway: 'gilded_sanctum', accentColor: '', pillarHeight: 2.95, bladeCount: 6, hasUpperTier: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Obsidian Active',
      values: { colorway: 'obsidian_rune', accentColor: '#00E5FF', pillarHeight: 2.45, bladeCount: 4, hasUpperTier: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sanctum 5-Blade Single',
      values: { colorway: 'gilded_sanctum', accentColor: '#FF9E2C', pillarHeight: 2.15, bladeCount: 5, hasUpperTier: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'floor_spike_trap',
    'dungeon_pressure_plate',
    'swinging_pendulum_axe',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_iron', 'obsidian_rune', 'gilded_sanctum'], 'crypt_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pillarHeight = clamp(options.pillarHeight, 1.75, 3.05, 2.35);
  const bladeCount = clampInt(options.bladeCount, 3, 6, 4);
  const hasUpperTier = options.hasUpperTier !== undefined ? Boolean(options.hasUpperTier) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, pillarHeight, bladeCount, hasUpperTier, nightMode, scale: scaleVal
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
    crypt_iron:     { stone: '#6B7380', darkStone: '#434A54', iron: '#3A414A', blade: '#C2CDD8', brass: '#D4A24C', glow: '#FF3B6B' },
    obsidian_rune:  { stone: '#3B3E4A', darkStone: '#242730', iron: '#2C323D', blade: '#A9B8C8', brass: '#8E99A8', glow: '#00E5FF' },
    gilded_sanctum: { stone: '#8A8478', darkStone: '#5D584F', iron: '#4A3E35', blade: '#DCE4EC', brass: '#E6B84C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = pillarHeight * S;
  const plinthH = 0.16 * S;
  const stepH = 0.14 * S;
  const capH = 0.24 * S;
  const shaftBotY = plinthH + stepH - 0.02 * S;
  const shaftTopY = H - capH;
  const shaftSpan = Math.max(0.8 * S, shaftTopY - shaftBotY);
  const gearY = plinthH + stepH + 0.08 * S;
  const rotorLowY = shaftBotY + shaftSpan * (hasUpperTier ? 0.36 : 0.52);
  const rotorHighY = shaftBotY + shaftSpan * 0.72;
  const rPlinth = 0.50 * S;
  const rStep = 0.37 * S;
  const rShaft = 0.22 * S;
  const rGearCollar = 0.31 * S;
  const rRotorHub = 0.29 * S;
  const rCap = 0.35 * S;
  const rCrystal = 0.095 * S;
  const bladeLen = 0.58 * S;

  const L = strictLayout({
    S, H, plinthH, stepH, capH, shaftBotY, shaftTopY, shaftSpan,
    gearY, rotorLowY, rotorHighY,
    rPlinth, rStep, rShaft, rGearCollar, rRotorHub, rCap, rCrystal, bladeLen,
    bladeCount, hasUpperTier: hasUpperTier ? 1 : 0
  });

  const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matDarkStone = makeMat('mat_pillar_dark_stone', 'stone_mineral', {
    color: pal.darkStone, roughness: 0.86, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_pillar_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'panel_lines'
  });
  const matRotorIron = makeMat('mat_rotor_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88, aoAxis: 'radial_y'
  });
  const matBlade = makeMat('mat_rotor_blade', 'metal_hardware', {
    color: pal.blade, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matBrass = makeMat('mat_pillar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRotorBrass = makeMat('mat_rotor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matGlow = makeMat('mat_pillar_rune_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_pillar_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 26);
    ctx2d.lineTo(w * 0.72, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 26);
    ctx2d.lineTo(w * 0.28, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IX', w * 0.5, h * 0.5, w * 0.34);
  }, {
    width: 256, height: 128, roughness: 0.42, metalness: 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
    if (matByName.mat_pillar_dark_stone) matByName.mat_pillar_dark_stone.color.set(p.darkStone);
    if (matByName.mat_pillar_iron) matByName.mat_pillar_iron.color.set(p.iron);
    if (matByName.mat_rotor_iron) matByName.mat_rotor_iron.color.set(p.iron);
    if (matByName.mat_rotor_blade) matByName.mat_rotor_blade.color.set(p.blade);
    if (matByName.mat_pillar_brass) matByName.mat_pillar_brass.color.set(p.brass);
    if (matByName.mat_rotor_brass) matByName.mat_rotor_brass.color.set(p.brass);
    if (matByName.mat_pillar_rune_glow) {
      matByName.mat_pillar_rune_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pillar_rune_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_pillar_rune_glow, gHex, 1.55);
    }
    if (matByName.mat_pillar_rune_decal) {
      setDayEmissive(matByName.mat_pillar_rune_decal, gHex, 0.18);
      setNightEmissive(matByName.mat_pillar_rune_decal, gHex, 1.15);
    }
  });

  // 1. Stepped Octagonal Stone Plinth & Buttresses
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 0.96, L.plinthH * 0.78],
    [L.rPlinth * 0.88, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('pillar_plinth_base', plinthGeo, matDarkStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rStep, 0],
    [L.rStep * 0.95, L.stepH * 0.80],
    [L.rStep * 0.86, L.stepH],
    [0, L.stepH]
  ], 8)));
  const stepMesh = markNamedPart(makeMesh('pillar_plinth_step', stepGeo, matStone));
  stepMesh.position.set(0, L.plinthH - 0.012 * S, 0);
  stepMesh.rotation.y = Math.PI / 8;
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const buttressPts = [
    [-0.08 * S, 0],
    [0.14 * S, 0],
    [0.11 * S, 0.11 * S],
    [0.01 * S, 0.25 * S],
    [-0.08 * S, 0.25 * S]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.11 * S, 0.012 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.010 * S, 1, 2.6));
  for (let b = 0; b < 4; b++) {
    const ang = (b * Math.PI * 0.5) + Math.PI * 0.25;
    const dist = L.rStep * 0.86;
    const buttress = makeMesh(`pillar_buttress_${b + 1}`, buttressGeo, matIron);
    buttress.position.set(Math.sin(ang) * dist, 0.02 * S, Math.cos(ang) * dist);
    buttress.rotation.y = ang;
    animGroup.add(buttress);

    const bolt = makeMesh(`pillar_anchor_bolt_${b + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.sin(ang) * (L.rPlinth * 0.80), L.plinthH + 0.010 * S, Math.cos(ang) * (L.rPlinth * 0.80));
    bolt.rotation.y = ang;
    animGroup.add(bolt);
  }
  buttressGeo.dispose();
  boltGeo.dispose();

  // Front & Back Rune Plaques (4-view polish)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.13 * S, 0.036 * S, 0.010 * S, 1, 2.6));
  const frontPlaque = markNamedPart(makeMesh('pillar_front_tablet', plaqueGeo, matIron));
  frontPlaque.position.set(0, L.plinthH + L.stepH * 0.44, L.rStep * 0.90);
  animGroup.add(frontPlaque);

  const backPlaque = makeMesh('pillar_back_tablet', plaqueGeo, matIron);
  backPlaque.position.set(0, L.plinthH + L.stepH * 0.44, -L.rStep * 0.90);
  animGroup.add(backPlaque);
  plaqueGeo.dispose();

  mountSurfaceDecal('pillar_front_rune_decal', frontPlaque, matRuneDecal, [0.23 * S, 0.095 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('pillar_back_rune_decal', backPlaque, matRuneDecal, [0.23 * S, 0.095 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Asymmetric Side Rune Conduit Box (strictly below lower rotor sweep)
  const runeBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.18 * S, 0.14 * S, 0.016 * S, 2, 2.5));
  const runeBox = markNamedPart(makeMesh('pillar_rune_box', runeBoxGeo, matIron));
  runeBox.position.set(L.rPlinth * 0.68, L.plinthH + 0.07 * S, 0.12 * S);
  runeBox.rotation.y = -0.22;
  animGroup.add(runeBox);
  runeBoxGeo.dispose();

  const runeLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const runeLens = makeMesh('pillar_rune_lens', runeLensGeo, matGlow, false);
  runeLens.position.set(L.rPlinth * 0.78, L.plinthH + 0.10 * S, 0.18 * S);
  animGroup.add(runeLens);
  runeLensGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [L.rPlinth * 0.62, L.plinthH + 0.08 * S, 0.08 * S],
    [L.rPlinth * 0.56, L.plinthH + 0.22 * S, 0.04 * S],
    [L.rShaft * 0.85, L.plinthH + 0.28 * S, 0.0]
  ], 0.024 * S, 10, 8);
  const conduit = makeMesh('pillar_conduit_pipe', conduitGeo, matBrass);
  animGroup.add(conduit);
  conduitGeo.dispose();

  // 2. Main Sculpted Stone Column with Machined Rotor Channels
  const lowGrooveBot = L.rotorLowY - 0.11 * S;
  const lowGrooveTop = L.rotorLowY + 0.11 * S;
  const shaftPts = [
    [0, L.shaftBotY],
    [L.rShaft * 1.12, L.shaftBotY],
    [L.rShaft * 1.04, L.shaftBotY + 0.14 * S],
    [L.rShaft * 1.02, lowGrooveBot - 0.03 * S],
    [L.rShaft * 0.84, lowGrooveBot],
    [L.rShaft * 0.84, lowGrooveTop],
    [L.rShaft * 1.00, lowGrooveTop + 0.03 * S]
  ];
  if (hasUpperTier) {
    const highGrooveBot = L.rotorHighY - 0.10 * S;
    const highGrooveTop = L.rotorHighY + 0.10 * S;
    shaftPts.push(
      [L.rShaft * 0.98, highGrooveBot - 0.03 * S],
      [L.rShaft * 0.82, highGrooveBot],
      [L.rShaft * 0.82, highGrooveTop],
      [L.rShaft * 0.96, highGrooveTop + 0.03 * S]
    );
  }
  shaftPts.push(
    [L.rShaft * 0.96, L.shaftTopY - 0.08 * S],
    [L.rShaft * 1.08, L.shaftTopY + 0.02 * S],
    [0, L.shaftTopY + 0.02 * S]
  );

  const shaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(shaftPts, 12)));
  const shaftMesh = markNamedPart(makeMesh('pillar_main_shaft', shaftGeo, matStone));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // Vertical Iron Straps on Static Column Sections
  const lowRibH = Math.max(0.16 * S, (lowGrooveBot - 0.05 * S) - (L.gearY + 0.09 * S));
  const lowRibY = (L.gearY + 0.09 * S) + lowRibH * 0.5;
  const lowRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, lowRibH, 0.034 * S, 0.008 * S, 1, 2.6));
  const topRibBot = hasUpperTier ? (L.rotorHighY + 0.14 * S) : (lowGrooveTop + 0.06 * S);
  const topRibH = Math.max(0.18 * S, (L.shaftTopY - 0.06 * S) - topRibBot);
  const topRibY = topRibBot + topRibH * 0.5;
  const topRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, topRibH, 0.032 * S, 0.008 * S, 1, 2.6));

  for (let r = 0; r < 4; r++) {
    const ang = r * Math.PI * 0.5;
    const rad = L.rShaft * 0.99;
    const ribLow = makeMesh(`pillar_rib_low_${r + 1}`, lowRibGeo, matIron);
    ribLow.position.set(Math.sin(ang) * rad, lowRibY, Math.cos(ang) * rad);
    ribLow.rotation.y = ang;
    animGroup.add(ribLow);

    const ribTop = makeMesh(`pillar_rib_top_${r + 1}`, topRibGeo, matIron);
    ribTop.position.set(Math.sin(ang) * (L.rShaft * 0.96), topRibY, Math.cos(ang) * (L.rShaft * 0.96));
    ribTop.rotation.y = ang;
    animGroup.add(ribTop);
  }
  lowRibGeo.dispose();
  topRibGeo.dispose();

  // 3. Capital Cornice, Iron Crown & Arcane Warning Crystal
  const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rShaft * 1.06, 0],
    [L.rCap * 0.96, L.capH * 0.48],
    [L.rCap, L.capH * 0.80],
    [L.rCap * 0.84, L.capH],
    [0, L.capH]
  ], 8)));
  const capMesh = markNamedPart(makeMesh('pillar_capital_cornice', capGeo, matDarkStone));
  capMesh.position.set(0, L.shaftTopY, 0);
  capMesh.rotation.y = Math.PI / 8;
  animGroup.add(capMesh);
  capGeo.dispose();

  const crownRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCap * 0.62, 0],
    [L.rCap * 0.66, 0.045 * S],
    [L.rCap * 0.54, 0.065 * S],
    [0, 0.065 * S]
  ], 12));
  const crownRing = markNamedPart(makeMesh('pillar_crown_ring', crownRingGeo, matBrass));
  crownRing.position.set(0, L.shaftTopY + L.capH - 0.012 * S, 0);
  animGroup.add(crownRing);
  crownRingGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)));
  crystalGeo.scale(0.85, 1.45, 0.85);
  const crystal = markNamedPart(makeMesh('pillar_top_crystal', crystalGeo, matGlow, false));
  crystal.position.set(0, L.shaftTopY + L.capH + 0.14 * S, 0);
  animGroup.add(crystal);
  crystalGeo.dispose();

  const prongPts = [
    [L.rCap * 0.50, 0, 0],
    [L.rCap * 0.56, 0.12 * S, 0],
    [L.rCap * 0.34, 0.24 * S, 0]
  ];
  const prongGeo = makeTaperedTube(prongPts, [0.022 * S, 0.018 * S, 0.010 * S], 8, 6);
  for (let p = 0; p < 4; p++) {
    const prong = makeMesh(`pillar_crown_prong_${p + 1}`, prongGeo, matIron);
    prong.position.set(0, L.shaftTopY + L.capH - 0.01 * S, 0);
    prong.rotation.y = p * Math.PI * 0.5 + Math.PI * 0.25;
    animGroup.add(prong);
  }
  prongGeo.dispose();

  // 4. Base Drive Gear Collar (gear_pivot)
  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.gearY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const driveGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(14, L.rGearCollar, L.rGearCollar * 0.84, 0.46),
    0.095 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }
  ));
  gearPivot.add(markNamedPart(makeMesh('pillar_drive_gear', driveGearGeo, matRotorIron)));
  driveGearGeo.dispose();

  const gearTrimGeo = makeLatheProfile([
    [0, -0.062 * S],
    [L.rGearCollar * 0.78, -0.062 * S],
    [L.rGearCollar * 0.80, 0.062 * S],
    [0, 0.062 * S]
  ], 14);
  gearPivot.add(makeMesh('pillar_gear_trim_ring', gearTrimGeo, matRotorBrass));
  gearTrimGeo.dispose();

  // Shared Sweeping Scythe-Blade Geometry Builder (local +X outward, extruded along Y)
  const makeBladeGeo = (len, widthScale) => {
    const pts = [
      [L.rRotorHub * 0.72, -0.048 * S * widthScale],
      [L.rRotorHub * 0.92 + len * 0.35, -0.095 * S * widthScale],
      [L.rRotorHub * 0.92 + len * 0.78, -0.115 * S * widthScale],
      [L.rRotorHub * 0.92 + len, -0.015 * S * widthScale],
      [L.rRotorHub * 0.92 + len * 0.82, 0.085 * S * widthScale],
      [L.rRotorHub * 0.92 + len * 0.42, 0.062 * S * widthScale],
      [L.rRotorHub * 0.92 + len * 0.28, 0.032 * S * widthScale],
      [L.rRotorHub * 0.72, 0.048 * S * widthScale]
    ];
    return bakeConvexEdgeHighlight(makeBeveledExtrude(pts, 0.026 * S, 0.009 * S, {
      axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2
    }));
  };

  // 5. Primary Spinning Blade Rotor (rotor_pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorLowY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const hubLowGeo = makeLatheProfile([
    [0, -0.095 * S],
    [L.rRotorHub * 0.90, -0.095 * S],
    [L.rRotorHub, -0.065 * S],
    [L.rRotorHub, 0.065 * S],
    [L.rRotorHub * 0.90, 0.095 * S],
    [0, 0.095 * S]
  ], 16);
  rotorPivot.add(markNamedPart(makeMesh('rotor_low_hub', hubLowGeo, matRotorIron)));
  hubLowGeo.dispose();

  const hubLowBrassGeo = makeLatheProfile([
    [0, -0.042 * S],
    [L.rRotorHub * 1.05, -0.042 * S],
    [L.rRotorHub * 1.05, 0.042 * S],
    [0, 0.042 * S]
  ], 16);
  rotorPivot.add(makeMesh('rotor_low_brass_ring', hubLowBrassGeo, matRotorBrass));
  hubLowBrassGeo.dispose();

  const lowBladeGeo = makeBladeGeo(L.bladeLen, 1.0);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.088 * S, 0.11 * S, 0.014 * S, 1, 2.6));
  const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (let i = 0; i < bladeCount; i++) {
    const ang = (i / bladeCount) * Math.PI * 2;
    const blade = makeMesh(`rotor_low_blade_${i + 1}`, lowBladeGeo, matBlade);
    blade.rotation.y = ang;
    rotorPivot.add(blade);

    const clampMesh = makeMesh(`rotor_low_clamp_${i + 1}`, clampGeo, matRotorIron);
    clampMesh.position.set(Math.cos(ang) * (L.rRotorHub * 0.96), 0, -Math.sin(ang) * (L.rRotorHub * 0.96));
    clampMesh.rotation.y = ang;
    rotorPivot.add(clampMesh);

    const stud = makeMesh(`rotor_low_rune_${i + 1}`, studGeo, matGlow, false);
    stud.position.set(Math.cos(ang) * (L.rRotorHub * 1.02), 0.050 * S, -Math.sin(ang) * (L.rRotorHub * 1.02));
    rotorPivot.add(stud);

    const rivet = makeMesh(`rotor_low_rivet_${i + 1}`, rivetGeo, matRotorBrass);
    rivet.position.set(Math.cos(ang) * (L.rRotorHub * 1.18), 0.046 * S, -Math.sin(ang) * (L.rRotorHub * 1.18));
    rotorPivot.add(rivet);
  }
  lowBladeGeo.dispose();

  // 6. Optional Counter-Rotating Upper Blade Tier (ring_outer_pivot)
  if (hasUpperTier) {
    const upperPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.rotorHighY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubHighGeo = makeLatheProfile([
      [0, -0.085 * S],
      [L.rRotorHub * 0.84, -0.085 * S],
      [L.rRotorHub * 0.94, -0.055 * S],
      [L.rRotorHub * 0.94, 0.055 * S],
      [L.rRotorHub * 0.84, 0.085 * S],
      [0, 0.085 * S]
    ], 16);
    upperPivot.add(markNamedPart(makeMesh('rotor_high_hub', hubHighGeo, matRotorIron)));
    hubHighGeo.dispose();

    const hubHighBrassGeo = makeLatheProfile([
      [0, -0.036 * S],
      [L.rRotorHub * 0.99, -0.036 * S],
      [L.rRotorHub * 0.99, 0.036 * S],
      [0, 0.036 * S]
    ], 16);
    upperPivot.add(makeMesh('rotor_high_brass_ring', hubHighBrassGeo, matRotorBrass));
    hubHighBrassGeo.dispose();

    const highBladeGeo = makeBladeGeo(L.bladeLen * 0.84, 0.88);
    const phaseOffset = Math.PI / bladeCount;
    for (let i = 0; i < bladeCount; i++) {
      const ang = (i / bladeCount) * Math.PI * 2 + phaseOffset;
      const blade = makeMesh(`rotor_high_blade_${i + 1}`, highBladeGeo, matBlade);
      blade.rotation.y = ang;
      upperPivot.add(blade);

      const clampMesh = makeMesh(`rotor_high_clamp_${i + 1}`, clampGeo, matRotorIron);
      clampMesh.position.set(Math.cos(ang) * (L.rRotorHub * 0.90), 0, -Math.sin(ang) * (L.rRotorHub * 0.90));
      clampMesh.rotation.y = ang;
      upperPivot.add(clampMesh);
    }
    highBladeGeo.dispose();
  }
  clampGeo.dispose();
  studGeo.dispose();
  rivetGeo.dispose();

  // 7. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.shaftTopY + L.capH + 0.28 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('vfx_origin', rotorPivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_impact', 'vfx_status']
  });

  addCollider({
    name: 'col_pillar_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.plinthH + L.stepH) * 0.5, 0],
    halfExtents: [L.rPlinth * 0.92, (L.plinthH + L.stepH) * 0.5, L.rPlinth * 0.92],
    layer: 'prop'
  });
  addCollider({
    name: 'col_pillar_shaft',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.H * 0.5, 0],
    radius: L.rShaft * 1.15,
    height: L.H,
    axis: 'y',
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_rotor_low_sweep',
    type: 'box',
    parentNode: rotorPivot,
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
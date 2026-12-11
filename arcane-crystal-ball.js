// Asset: arcane_crystal_ball | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'arcane_crystal_ball',
  name: 'Arcane Crystal Ball',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'placeable_tabletop', 'arcane_focus', 'customizable_colorway'],
  sceneTags: ['dungeon', 'magic', 'crystal_ball', 'arcane', 'fortune', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the crystal orb for arcane core VFX or spirit projections',
    top_stack: 'Crown apex above the orb for floating status glyphs or candle charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'astral_amethyst',
      options: ['astral_amethyst', 'emerald_oracle', 'crimson_bloodmoon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    orbRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    hasAstrolabeRing: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Astral Amethyst Oracle',
      values: { colorway: 'astral_amethyst', accentColor: '', orbRadius: 0.24, hasAstrolabeRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Seer',
      values: { colorway: 'emerald_oracle', accentColor: '', orbRadius: 0.18, hasAstrolabeRing: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Bloodmoon Sphere',
      values: { colorway: 'crimson_bloodmoon', accentColor: '', orbRadius: 0.32, hasAstrolabeRing: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Astral Vision',
      values: { colorway: 'astral_amethyst', accentColor: '#00E5FF', orbRadius: 0.26, hasAstrolabeRing: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unringed Emerald Pedestal',
      values: { colorway: 'emerald_oracle', accentColor: '#FF9E2C', orbRadius: 0.28, hasAstrolabeRing: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_spellbook_lectern',
    'brass_ritual_candelabra',
    'alchemist_potion_rack',
    'mystic_tarot_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['astral_amethyst', 'emerald_oracle', 'crimson_bloodmoon'], 'astral_amethyst');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const orbRadius = clamp(options.orbRadius, 0.18, 0.32, 0.24);
  const hasAstrolabeRing = options.hasAstrolabeRing !== undefined ? Boolean(options.hasAstrolabeRing) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, orbRadius, hasAstrolabeRing, nightMode, scale: scaleVal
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
    astral_amethyst:   { stone: '#464C5E', wood: '#5A3A28', velvet: '#4A245E', brass: '#D4A24C', iron: '#353C48', glass: '#B7D8FF', core: '#B666FF', swirl: '#00E5FF' },
    emerald_oracle:    { stone: '#3F4B4A', wood: '#6E4726', velvet: '#1F5243', brass: '#D9AE54', iron: '#2F3838', glass: '#A8F0DF', core: '#2EE6A6', swirl: '#FFCA3A' },
    crimson_bloodmoon: { stone: '#42383D', wood: '#4D2B22', velvet: '#6B1D2E', brass: '#CC9447', iron: '#332C30', glass: '#F5C4D0', core: '#FF3B6B', swirl: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.astral_amethyst;
  const coreHex = resolveHex(accentColor, pal.core);
  const swirlHex = resolveHex(accentColor, pal.swirl);

  const S = scaleVal;
  const rOrb = orbRadius * S;
  const footH = 0.032 * S;
  const rPlinth = Math.max(0.20 * S, rOrb * 0.92);
  const plinthH = 0.092 * S;
  const plinthTopY = footH * 0.55 + plinthH;
  const cushionH = 0.034 * S;
  const stemH = 0.145 * S;
  const cupBaseY = plinthTopY + cushionH + stemH - 0.012 * S;
  const cupH = 0.088 * S;
  const orbCenterY = cupBaseY + cupH * 0.42 + rOrb * 0.72;
  const rRing = rOrb + 0.052 * S;

  const L = strictLayout({
    S, rOrb, footH, rPlinth, plinthH, plinthTopY, cushionH, stemH, cupBaseY, cupH, orbCenterY, rRing
  });

  const rl = roleProfile.roughnessLadder;
  const matStone = makeMat('mat_ball_stone', 'stone_mineral', {
    color: pal.stone, roughness: clamp(rl.primary, 0.82, 0.90, 0.85), metalness: 0.03, microKind: 'stone'
  });
  const matWood = makeMat('mat_ball_wood', 'wood_natural', {
    color: pal.wood, roughness: clamp(rl.fabricOrWood, 0.68, 0.78, 0.72), metalness: 0.03
  });
  const matVelvet = makeMat('mat_ball_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_ball_brass', 'metal_hardware', {
    color: pal.brass, roughness: clamp(rl.metal, 0.24, 0.30, 0.26), metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_ball_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_ball_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.09,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    transparentLayer: 'outer',
    renderOrder: 6
  });
  const matCore = makeMat('mat_ball_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matSwirl = makeMat('mat_ball_swirl', 'emissive_core', {
    color: swirlHex,
    roughness: 0.18,
    metalness: 0.10,
    emissive: swirlHex,
    emissiveIntensity: nightMode ? 1.15 : 0.24,
    dayEmissive: swirlHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: swirlHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matMedallionDecal = makeCanvasDecal('mat_ball_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#241B35';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    ctx2d.arc(cx - r * 0.08, cy, r * 0.36, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#241B35';
    ctx2d.beginPath();
    ctx2d.arc(cx + r * 0.10, cy - r * 0.04, r * 0.30, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(cx + r * 0.20, cy, r * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.28,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: swirlHex,
    nightEmissiveIntensity: 0.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.astral_amethyst;
    const cHex = rHex(applied.accentColor, p.core);
    const sHex = rHex(applied.accentColor, p.swirl);
    if (matByName.mat_ball_stone) matByName.mat_ball_stone.color.set(p.stone);
    if (matByName.mat_ball_wood) matByName.mat_ball_wood.color.set(p.wood);
    if (matByName.mat_ball_velvet) matByName.mat_ball_velvet.color.set(p.velvet);
    if (matByName.mat_ball_brass) matByName.mat_ball_brass.color.set(p.brass);
    if (matByName.mat_ball_iron) matByName.mat_ball_iron.color.set(p.iron);
    if (matByName.mat_ball_glass) matByName.mat_ball_glass.color.set(p.glass);
    if (matByName.mat_ball_core) {
      matByName.mat_ball_core.color.set(cHex);
      setDayEmissive(matByName.mat_ball_core, cHex, 0.32);
      setNightEmissive(matByName.mat_ball_core, cHex, 1.45);
    }
    if (matByName.mat_ball_swirl) {
      matByName.mat_ball_swirl.color.set(sHex);
      setDayEmissive(matByName.mat_ball_swirl, sHex, 0.24);
      setNightEmissive(matByName.mat_ball_swirl, sHex, 1.15);
    }
    if (matByName.mat_ball_medallion_decal) {
      setDayEmissive(matByName.mat_ball_medallion_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_ball_medallion_decal, sHex, 0.35);
    }
  });

  // 1. Sculpted Bun-Claw Feet & Stepped Stone Plinth
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.036 * S, L.footH * 0.38],
    [0.032 * S, L.footH * 0.78],
    [0.024 * S, L.footH],
    [0, L.footH]
  ], lodSeg(12, 8)));

  const baseColliderTargets = [];
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const fx = Math.cos(ang) * (L.rPlinth * 0.76);
    const fz = Math.sin(ang) * (L.rPlinth * 0.76);
    const foot = makeMesh(`plinth_foot_${i + 1}`, footGeo, matBrass);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
    baseColliderTargets.push(foot);
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.96, 0],
    [L.rPlinth, L.plinthH * 0.16],
    [L.rPlinth, L.plinthH * 0.42],
    [L.rPlinth * 0.88, L.plinthH * 0.56],
    [L.rPlinth * 0.86, L.plinthH * 0.84],
    [L.rPlinth * 0.78, L.plinthH],
    [0, L.plinthH]
  ], lodSeg(16, 12)));
  const plinthMesh = markNamedPart(makeMesh('pedestal_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.footH * 0.55, 0);
  animGroup.add(plinthMesh);
  baseColliderTargets.push(plinthMesh);
  plinthGeo.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth * 1.03, 0],
    [L.rPlinth * 1.045, 0.012 * S],
    [L.rPlinth * 1.025, 0.024 * S],
    [0, 0.024 * S]
  ], lodSeg(16, 12)));
  const skirtMesh = makeMesh('plinth_brass_skirt', skirtGeo, matBrass);
  skirtMesh.position.set(0, L.footH * 0.55 + L.plinthH * 0.18, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = i * (Math.PI * 0.25);
    const stud = makeMesh(`plinth_zodiac_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(
      Math.cos(ang) * (L.rPlinth * 0.81),
      L.plinthTopY - 0.004 * S,
      Math.sin(ang) * (L.rPlinth * 0.81)
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 2. Plush Velvet Cushion, Turned Stem & Brass Cradle Cup
  const cushionGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.68, 0],
    [L.rPlinth * 0.72, L.cushionH * 0.48],
    [L.rPlinth * 0.64, L.cushionH * 0.88],
    [L.rPlinth * 0.48, L.cushionH],
    [0, L.cushionH]
  ], lodSeg(20, 12));
  const cushionMesh = markNamedPart(makeMesh('pedestal_velvet_cushion', cushionGeo, matVelvet));
  cushionMesh.position.set(0, L.plinthTopY - 0.008 * S, 0);
  animGroup.add(cushionMesh);
  cushionGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.48, 0],
    [L.rPlinth * 0.42, L.stemH * 0.22],
    [L.rPlinth * 0.26, L.stemH * 0.48],
    [L.rPlinth * 0.28, L.stemH * 0.66],
    [L.rPlinth * 0.44, L.stemH * 0.88],
    [L.rPlinth * 0.50, L.stemH],
    [0, L.stemH]
  ], lodSeg(20, 12));
  const stemMesh = markNamedPart(makeMesh('pedestal_stem', stemGeo, matWood));
  stemMesh.position.set(0, L.plinthTopY + L.cushionH - 0.014 * S, 0);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const waistRingGeo = new THREE.TorusGeometry(L.rPlinth * 0.30, 0.016 * S, 8, lodSeg(20, 12));
  const waistRing = makeMesh('pedestal_waist_ring', waistRingGeo, matBrass);
  waistRing.rotation.x = Math.PI * 0.5;
  waistRing.position.set(0, L.plinthTopY + L.cushionH + L.stemH * 0.48 - 0.012 * S, 0);
  animGroup.add(waistRing);
  waistRingGeo.dispose();

  const rCupTop = L.rOrb * 0.84;
  const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.52, 0],
    [L.rPlinth * 0.60, L.cupH * 0.24],
    [rCupTop * 0.96, L.cupH * 0.68],
    [rCupTop * 1.04, L.cupH * 0.92],
    [rCupTop * 0.94, L.cupH],
    [rCupTop * 0.78, L.cupH * 0.82],
    [L.rPlinth * 0.36, L.cupH * 0.36],
    [0, L.cupH * 0.30]
  ], lodSeg(24, 14)));
  const cupMesh = markNamedPart(makeMesh('orb_cradle_cup', cupGeo, matBrass));
  cupMesh.position.set(0, L.cupBaseY, 0);
  animGroup.add(cupMesh);
  baseColliderTargets.push(cupMesh);
  cupGeo.dispose();

  const linerGeo = new THREE.TorusGeometry(rCupTop * 0.86, 0.016 * S, 8, lodSeg(20, 12));
  const linerMesh = makeMesh('orb_velvet_liner', linerGeo, matVelvet);
  linerMesh.rotation.x = Math.PI * 0.5;
  linerMesh.position.set(0, L.cupBaseY + L.cupH * 0.90, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // 3. Four Ornate Brass Talon Claws Hugging the Lower Hemisphere
  const knuckleGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const rClawBase = rCupTop * 0.92;
    const rClawMid = L.rOrb + 0.016 * S;
    const rClawTip = L.rOrb + 0.008 * S;
    const clawPts = [
      [ca * rClawBase * 0.88, L.cupBaseY + L.cupH * 0.42, sa * rClawBase * 0.88],
      [ca * (rClawBase + 0.018 * S), L.cupBaseY + L.cupH * 0.96, sa * (rClawBase + 0.018 * S)],
      [ca * rClawMid, L.orbCenterY - L.rOrb * 0.26, sa * rClawMid],
      [ca * (rClawTip + 0.006 * S), L.orbCenterY + L.rOrb * 0.04, sa * (rClawTip + 0.006 * S)],
      [ca * (rClawTip - 0.002 * S), L.orbCenterY + L.rOrb * 0.16, sa * (rClawTip - 0.002 * S)]
    ];
    const clawGeo = makeTaperedTube(clawPts, [0.020 * S, 0.018 * S, 0.015 * S, 0.011 * S, 0.005 * S], 14, 8, {
      profile: 'round', capEnds: true
    });
    const clawMesh = markNamedPart(makeMesh(`cradle_claw_${i + 1}`, clawGeo, matBrass));
    animGroup.add(clawMesh);
    clawGeo.dispose();

    const knuckle = makeMesh(`cradle_claw_knuckle_${i + 1}`, knuckleGeo, matIron);
    knuckle.position.set(ca * (rClawBase + 0.010 * S), L.cupBaseY + L.cupH * 0.82, sa * (rClawBase + 0.010 * S));
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 4. Front Arcane Medallion (+Z) & Rear Rune Clasp (-Z) for 4-View Polish
  const rMed = 0.044 * S;
  const medPts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    medPts.push([Math.cos(a) * rMed, Math.sin(a) * rMed]);
  }
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.020 * S, 0.005 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const medMesh = markNamedPart(makeMesh('plinth_front_medallion', medGeo, matBrass));
  medMesh.position.set(0, L.footH * 0.55 + L.plinthH * 0.56, L.rPlinth * 0.88);
  animGroup.add(medMesh);
  medGeo.dispose();

  mountSurfaceDecal('plinth_medallion_sigil', medMesh, matMedallionDecal, [rMed * 1.56, rMed * 1.56], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearClaspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.032 * S], [0.042 * S, 0.032 * S], [0.032 * S, -0.032 * S], [-0.032 * S, -0.032 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const rearClasp = markNamedPart(makeMesh('plinth_rear_clasp', rearClaspGeo, matIron));
  rearClasp.position.set(0, L.footH * 0.55 + L.plinthH * 0.56, -L.rPlinth * 0.88);
  animGroup.add(rearClasp);
  rearClaspGeo.dispose();

  const rearGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const rearGem = makeMesh('plinth_rear_gem', rearGemGeo, matSwirl, false);
  rearGem.position.set(0, L.footH * 0.55 + L.plinthH * 0.56, -L.rPlinth * 0.88 - 0.016 * S);
  animGroup.add(rearGem);
  rearGemGeo.dispose();

  // 5. Crystal Orb Shell & Articulated Arcane Core Pivot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.65 }
  }));

  const heartGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb * 0.24, 1)));
  const heartMesh = markNamedPart(makeMesh('core_crystal_heart', heartGeo, matCore, false));
  heartMesh.userData.allowFloat = true;
  corePivot.add(heartMesh);
  heartGeo.dispose();

  for (let sIdx = 0; sIdx < 2; sIdx++) {
    const phase = sIdx * Math.PI;
    const swirlPts = [];
    const swirlRadii = [];
    const steps = 16;
    for (let k = 0; k <= steps; k++) {
      const u = k / steps;
      const theta = phase + u * Math.PI * 2.4;
      const elev = (u - 0.5) * L.rOrb * 0.92;
      const rLoop = L.rOrb * (0.44 + 0.16 * Math.sin(u * Math.PI));
      swirlPts.push([Math.cos(theta) * rLoop, elev, Math.sin(theta) * rLoop]);
      swirlRadii.push(L.rOrb * (0.014 + 0.022 * Math.sin(u * Math.PI)));
    }
    const swirlGeo = makeTaperedTube(swirlPts, swirlRadii, 24, 6, {
      profile: 'ribbon', aspect: 2.2, capEnds: true
    });
    const swirlMesh = markNamedPart(makeMesh(`core_nebula_swirl_${sIdx + 1}`, swirlGeo, matSwirl, false));
    swirlMesh.userData.allowFloat = true;
    corePivot.add(swirlMesh);
    swirlGeo.dispose();
  }

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb * 0.052, 0)));
  const shardCoords = [
    [0.48, 0.34, 0.22],
    [-0.44, 0.28, -0.32],
    [0.24, -0.36, -0.44],
    [-0.36, -0.26, 0.42]
  ];
  for (let i = 0; i < shardCoords.length; i++) {
    const [sx, sy, sz] = shardCoords[i];
    const shard = makeMesh(`core_star_shard_${i + 1}`, shardGeo, matCore, false);
    shard.position.set(sx * L.rOrb, sy * L.rOrb, sz * L.rOrb);
    shard.rotation.set(0.4 * i, 0.9 * i, 0.3 * i);
    shard.userData.allowFloat = true;
    corePivot.add(shard);
  }
  shardGeo.dispose();

  const orbGeo = new THREE.SphereGeometry(L.rOrb, lodSeg(28, 16), lodSeg(20, 12));
  const orbMesh = markNamedPart(makeMesh('crystal_orb_shell', orbGeo, matGlass, false));
  orbMesh.position.set(0, L.orbCenterY, 0);
  animGroup.add(orbMesh);
  orbGeo.dispose();

  // 6. Optional Articulated Brass Astrolabe Armillary Ring
  if (hasAstrolabeRing) {
    const trunnionBossGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const pCup = [sx * (rCupTop * 0.92), L.cupBaseY + L.cupH * 0.72, 0];
      const pMid = [sx * (L.rRing + 0.012 * S), L.orbCenterY - L.rOrb * 0.46, 0];
      const pTop = [sx * L.rRing, L.orbCenterY, 0];
      const armGeo = makeTaperedTube([pCup, pMid, pTop], [0.016 * S, 0.014 * S, 0.013 * S], 12, 8, {
        profile: 'round', capEnds: true
      });
      const armMesh = markNamedPart(makeMesh(`astrolabe_arm_${sideTag}`, armGeo, matIron));
      animGroup.add(armMesh);
      armGeo.dispose();

      makeStrutBetween(`astrolabe_brace_${sideTag}`, [sx * (rCupTop * 0.76), L.cupBaseY + L.cupH * 0.46, 0], pMid, 0.009 * S, matBrass, {
        embed: 0.012 * S, radialSeg: 8, parent: animGroup
      });

      const boss = makeMesh(`astrolabe_boss_${sideTag}`, trunnionBossGeo, matBrass);
      boss.position.set(pTop[0], pTop[1], pTop[2]);
      animGroup.add(boss);
    }
    trunnionBossGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_pivot', animGroup, [0, L.orbCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-45, 45] },
      idleMotion: { spinRpm: 8, spinAxis: 'x' }
    }));
    const ringOffset = makeOffsetGroup(ringPivot, 'ring_tilt_offset', { rot: [0.22, 0, 0] });

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.012 * S, 10, lodSeg(36, 20));
    const ringMesh = markNamedPart(makeMesh('astrolabe_outer_ring', ringGeo, matBrass));
    ringOffset.add(ringMesh);
    ringGeo.dispose();

    const cresPts = [
      [-0.036 * S, 0.034 * S],
      [-0.022 * S, 0.012 * S],
      [0, 0.004 * S],
      [0.022 * S, 0.012 * S],
      [0.036 * S, 0.034 * S],
      [0.030 * S, -0.006 * S],
      [0, -0.022 * S],
      [-0.030 * S, -0.006 * S]
    ];
    const cresGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cresPts, 0.014 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const cresMesh = markNamedPart(makeMesh('astrolabe_crescent_finial', cresGeo, matBrass));
    cresMesh.position.set(0, L.rRing + 0.018 * S, 0);
    ringOffset.add(cresMesh);
    cresGeo.dispose();

    const nodeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    const ringAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let i = 0; i < ringAngles.length; i++) {
      const a = ringAngles[i];
      const ng = makeMesh(`astrolabe_cardinal_gem_${i + 1}`, nodeGemGeo, matSwirl, false);
      ng.position.set(Math.cos(a) * L.rRing, Math.sin(a) * L.rRing, 0);
      ng.rotation.set(0.3, 0.4 * i, a);
      ringOffset.add(ng);
    }
    nodeGemGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.orbCenterY + L.rOrb + (hasAstrolabeRing ? 0.095 * S : 0.014 * S), 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(baseColliderTargets, {
    name: 'col_crystal_ball_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(orbMesh, {
    name: 'col_crystal_ball_orb',
    type: 'sphere',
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
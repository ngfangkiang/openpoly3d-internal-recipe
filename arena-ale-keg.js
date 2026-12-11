// Asset: arena_ale_keg | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized horizontal arena ale keg on a timber cradle with articulated brass tap lever, crest plaque, and optional foaming tankard set.

export const meta = {
  id: 'arena_ale_keg',
  name: 'Arena Ale Keg',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_tap', 'buff_station', 'customizable_colorway'],
  sceneTags: ['arena', 'tavern', 'keg', 'barrel', 'ale', 'dungeon', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of keg near bung collar for stacking lanterns, mugs, or small props',
    slot_1: 'Front drip tray pad directly beneath the brass spigot nozzle for tankards or pitchers',
    interior_socket: 'Center of keg cavity for buff aura or status VFX emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gladiator_oak',
      options: ['gladiator_oak', 'ironbound_tavern', 'gilded_champion']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kegLength: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.72,
      max: 1.14,
      step: 0.06
    },
    hasTankardSet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      label: 'Gladiator Oak Keg',
      values: { colorway: 'gladiator_oak', accentColor: '', kegLength: 0.90, hasTankardSet: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tavern Cask',
      values: { colorway: 'ironbound_tavern', accentColor: '', kegLength: 0.72, hasTankardSet: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Champion Tun',
      values: { colorway: 'gilded_champion', accentColor: '', kegLength: 1.14, hasTankardSet: true, openAmount: 0.7, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Pouring Night Brew',
      values: { colorway: 'ironbound_tavern', accentColor: '#FF9E2C', kegLength: 0.96, hasTankardSet: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Gilded Reserve',
      values: { colorway: 'gilded_champion', accentColor: '#00E5FF', kegLength: 1.08, hasTankardSet: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'tavern_oak_tankard',
    'ironbound_brazier_stand',
    'wooden_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gladiator_oak', 'ironbound_tavern', 'gilded_champion'], 'gladiator_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kegLength = clamp(options.kegLength, 0.72, 1.14, 0.90);
  const hasTankardSet = options.hasTankardSet !== undefined ? Boolean(options.hasTankardSet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, kegLength, hasTankardSet, openAmount, nightMode, scale: scaleVal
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
    gladiator_oak:    { wood: '#9C6B3F', darkWood: '#6E4726', iron: '#3A414A', brass: '#D4A24C', cork: '#C8A372', ale: '#E88A1E', foam: '#FFF6E5', gem: '#FF9E2C' },
    ironbound_tavern: { wood: '#745238', darkWood: '#4E3524', iron: '#2F3540', brass: '#B6955C', cork: '#B39066', ale: '#D46E18', foam: '#F6EEDF', gem: '#00E5FF' },
    gilded_champion:  { wood: '#874D28', darkWood: '#5A3219', iron: '#433A36', brass: '#E8B94A', cork: '#D2AE78', ale: '#F59F24', foam: '#FFF8EB', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.gladiator_oak;
  const gemHex = resolveHex(accentColor, pal.gem);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const S = scaleVal;
  const kegLen = kegLength * S;
  const halfLen = kegLen * 0.5;
  const rHead = 0.265 * S;
  const rBelly = 0.345 * S;
  const chimeLen = 0.032 * S;
  const headFaceZ = halfLen - chimeLen;
  const kegCenterY = 0.51 * S;
  const cradleHalfW = rBelly * 0.84;
  const runnerH = 0.048 * S;
  const runnerW = 0.078 * S;
  const saddleZ = halfLen * 0.54;
  const spigotY = kegCenterY - 0.125 * S;
  const spigotTipZ = halfLen + 0.135 * S;
  const leverPivotY = spigotY + 0.042 * S;
  const leverPivotZ = halfLen + 0.075 * S;
  const trayY = 0.040 * S;
  const trayZ = spigotTipZ - 0.012 * S;
  const rPlaque = 0.115 * S;
  const rMug = 0.068 * S;
  const mugH = 0.148 * S;

  const L = strictLayout({
    S, kegLen, halfLen, rHead, rBelly, chimeLen, headFaceZ, kegCenterY,
    cradleHalfW, runnerH, runnerW, saddleZ, spigotY, spigotTipZ,
    leverPivotY, leverPivotZ, trayY, trayZ, rPlaque, rMug, mugH
  });

  const evalBarrelRadius = (zVal) => {
    const u = clamp(Math.abs(zVal) / L.halfLen, 0, 1, 0);
    return L.rBelly - (L.rBelly - L.rHead) * (u * u);
  };

  const matWood = makeMat('mat_keg_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_keg_cradle_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_keg_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_keg_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_keg_cork', 'secondary_trim', {
    color: pal.cork, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matFoam = makeMat('mat_keg_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.58, metalness: 0.0
  });
  const matAle = makeMat('mat_keg_ale', 'glass_clear', {
    color: pal.ale, roughness: 0.14, metalness: 0.10,
    emissive: pal.ale, emissiveIntensity: nightMode ? 0.45 : 0.08,
    dayEmissive: pal.ale, dayEmissiveIntensity: 0.08,
    nightEmissive: pal.ale, nightEmissiveIntensity: 0.45
  });
  const matGem = makeMat('mat_keg_rune_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gladiator_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_keg_wood) matByName.mat_keg_wood.color.set(p.wood);
    if (matByName.mat_keg_cradle_wood) matByName.mat_keg_cradle_wood.color.set(p.darkWood);
    if (matByName.mat_keg_iron) matByName.mat_keg_iron.color.set(p.iron);
    if (matByName.mat_keg_brass) matByName.mat_keg_brass.color.set(p.brass);
    if (matByName.mat_keg_cork) matByName.mat_keg_cork.color.set(p.cork);
    if (matByName.mat_keg_foam) matByName.mat_keg_foam.color.set(p.foam);
    if (matByName.mat_keg_ale) {
      matByName.mat_keg_ale.color.set(p.ale);
      setDayEmissive(matByName.mat_keg_ale, p.ale, 0.08);
      setNightEmissive(matByName.mat_keg_ale, p.ale, 0.45);
    }
    if (matByName.mat_keg_rune_gem) {
      matByName.mat_keg_rune_gem.color.set(gHex);
      setDayEmissive(matByName.mat_keg_rune_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_keg_rune_gem, gHex, 1.45);
    }
  });

  // 1. Primary Horizontal Barrel Body (Watertight Recessed-Chime Lathe)
  const barrelProfile = [
    [0, -L.headFaceZ],
    [L.rHead - 0.022 * S, -L.headFaceZ],
    [L.rHead - 0.018 * S, -L.halfLen],
    [L.rHead, -L.halfLen]
  ];
  const barrelSteps = 12;
  for (let i = 1; i < barrelSteps; i++) {
    const t = i / barrelSteps;
    const zPos = -L.halfLen + t * L.kegLen;
    barrelProfile.push([evalBarrelRadius(zPos), zPos]);
  }
  barrelProfile.push(
    [L.rHead, L.halfLen],
    [L.rHead - 0.018 * S, L.halfLen],
    [L.rHead - 0.022 * S, L.headFaceZ],
    [0, L.headFaceZ]
  );

  const barrelGeo = makeLatheProfile(barrelProfile, 24, null, 28);
  const barrelMesh = markNamedPart(makeMesh('keg_barrel_body', barrelGeo, matWood));
  barrelMesh.rotation.x = Math.PI * 0.5;
  barrelMesh.position.set(0, L.kegCenterY, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // 2. Sculpted Iron & Brass Barrel Hoops + Chunky Domed Rivets
  const hoopFracs = [-0.82, -0.34, 0.34, 0.82];
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const [hIdx, frac] of hoopFracs.entries()) {
    const zHoop = frac * L.halfLen;
    const isOuter = Math.abs(frac) > 0.5;
    const hoopHalfW = (isOuter ? 0.032 : 0.026) * S;
    const hoopThick = 0.014 * S;
    const rLeft = evalBarrelRadius(zHoop - hoopHalfW);
    const rRight = evalBarrelRadius(zHoop + hoopHalfW);
    const rInner = Math.min(rLeft, rRight) - 0.008 * S;
    const hoopProfile = [
      [rInner, -hoopHalfW],
      [rLeft + hoopThick, -hoopHalfW + 0.004 * S],
      [rRight + hoopThick, hoopHalfW - 0.004 * S],
      [rInner, hoopHalfW],
      [rInner, -hoopHalfW]
    ];
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoopProfile, 24, null, 35));
    const hoopMat = isOuter ? matIron : matBrass;
    const hoopMesh = markNamedPart(makeMesh(`keg_hoop_${hIdx + 1}`, hoopGeo, hoopMat));
    hoopMesh.rotation.x = Math.PI * 0.5;
    hoopMesh.position.set(0, L.kegCenterY, zHoop);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rRiv = evalBarrelRadius(zHoop) + hoopThick + 0.002 * S;
    const rivetCount = 6;
    for (let ri = 0; ri < rivetCount; ri++) {
      const ang = (ri / rivetCount) * Math.PI * 2 + (isOuter ? 0 : Math.PI / 6);
      const rivet = makeMesh(`keg_hoop_${hIdx + 1}_rivet_${ri + 1}`, rivetGeo, isOuter ? matBrass : matIron);
      rivet.position.set(Math.cos(ang) * rRiv, L.kegCenterY + Math.sin(ang) * rRiv, zHoop);
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  // 3. Heavy Timber Cradle Stand (Runners, Curved U-Saddles, Cross-Tie, Iron Shoes)
  const runnerLen = L.kegLen * 0.88;
  const runnerGeo = makeRoundedBox(L.runnerW, L.runnerH, runnerLen, 0.011 * S, 2, smooth);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerW + 0.014 * S, L.runnerH * 0.72, 0.072 * S, 0.008 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const runner = markNamedPart(makeMesh(`cradle_runner_${tag}`, runnerGeo, matDarkWood));
    runner.position.set(sx * L.cradleHalfW, L.runnerH * 0.5, 0);
    animGroup.add(runner);

    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`cradle_shoe_${tag}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matIron);
      shoe.position.set(sx * L.cradleHalfW, L.runnerH * 0.36, sz * (runnerLen * 0.5 - 0.032 * S));
      animGroup.add(shoe);
    }
  }
  runnerGeo.dispose();
  shoeGeo.dispose();

  const rAtSaddle = evalBarrelRadius(L.saddleZ) - 0.012 * S;
  const saddleHalfX = L.cradleHalfW + L.runnerW * 0.46;
  const saddleBotY = L.runnerH - 0.010 * S;
  const saddleTopY = L.kegCenterY - 0.045 * S;
  const saddlePts = [
    [-saddleHalfX, saddleBotY],
    [saddleHalfX, saddleBotY],
    [saddleHalfX * 0.94, saddleTopY]
  ];
  const arcSteps = 10;
  for (let i = 0; i <= arcSteps; i++) {
    const a = -0.18 + (i / arcSteps) * (-Math.PI + 0.36);
    const px = Math.cos(a) * rAtSaddle;
    const py = L.kegCenterY + Math.sin(a) * rAtSaddle;
    saddlePts.push([px, Math.max(saddleBotY + 0.04 * S, py)]);
  }
  saddlePts.push([-saddleHalfX * 0.94, saddleTopY]);

  const saddleGeo = makeBeveledExtrude(saddlePts, 0.088 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  });
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.14 * S, 0.102 * S, 0.006 * S, 1, 3.0));
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'front' : 'rear';
    const saddle = markNamedPart(makeMesh(`cradle_saddle_${tag}`, saddleGeo, matDarkWood));
    saddle.position.set(0, 0, sz * L.saddleZ);
    animGroup.add(saddle);

    for (const sx of [-1, 1]) {
      const brk = makeMesh(`cradle_bracket_${tag}_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matIron);
      brk.position.set(sx * (saddleHalfX - 0.028 * S), saddleBotY + 0.085 * S, sz * L.saddleZ);
      animGroup.add(brk);
    }
  }
  saddleGeo.dispose();
  bracketGeo.dispose();

  const tieBeamGeo = makeRoundedBox(L.cradleHalfW * 2.04, 0.056 * S, 0.068 * S, 0.009 * S, 1, smooth);
  const tieBeam = markNamedPart(makeMesh('cradle_center_beam', tieBeamGeo, matDarkWood));
  tieBeam.position.set(0, L.runnerH + 0.045 * S, 0);
  animGroup.add(tieBeam);
  tieBeamGeo.dispose();

  // 4. Front Arena Crest Plaque & Circular Decal (+Z) + Rear Iron Boss (-Z)
  const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlaque, 0],
    [L.rPlaque * 0.96, 0.018 * S],
    [0, 0.018 * S]
  ], 20, null, 35));
  const frontPlaque = markNamedPart(makeMesh('keg_front_crest_plaque', plaqueGeo, matBrass));
  frontPlaque.rotation.x = Math.PI * 0.5;
  frontPlaque.position.set(0, L.kegCenterY + 0.072 * S, L.headFaceZ - 0.004 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_keg_arena_crest', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3B2314';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#E8B94A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.37, 0, Math.PI * 2);
    ctx2d.stroke();

    // Crossed arena blades motif
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 46, cy - 52);
    ctx2d.lineTo(cx + 46, cy + 28);
    ctx2d.moveTo(cx + 46, cy - 52);
    ctx2d.lineTo(cx - 46, cy + 28);
    ctx2d.stroke();

    // Central golden foaming mug silhouette
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(cx - 24, cy - 26, 48, 50);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx - 12, cy - 28, 16, 0, Math.PI * 2);
    ctx2d.arc(cx + 12, cy - 28, 16, 0, Math.PI * 2);
    ctx2d.arc(cx, cy - 36, 18, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA ALE', cx, h * 0.77, w * 0.62);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22, clipCircle: true });

  mountSurfaceDecal('keg_front_crest_decal', frontPlaque, matCrestDecal, [L.rPlaque * 1.80, L.rPlaque * 1.80], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 Polish: Rear Iron Cross-Straps & Central Medallion Boss
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rHead * 1.72, 0.046 * S, 0.018 * S, 0.006 * S, 1, 3.0));
  const rearStrapH = makeMesh('keg_rear_strap_h', rearStrapGeo, matIron);
  rearStrapH.position.set(0, L.kegCenterY, -L.headFaceZ - 0.005 * S);
  animGroup.add(rearStrapH);

  const rearStrapV = makeMesh('keg_rear_strap_v', rearStrapGeo, matIron);
  rearStrapV.rotation.z = Math.PI * 0.5;
  rearStrapV.position.set(0, L.kegCenterY, -L.headFaceZ - 0.011 * S);
  animGroup.add(rearStrapV);
  rearStrapGeo.dispose();

  const rearBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.062 * S, 0.022 * S], [0.028 * S, 0.032 * S], [0, 0.032 * S]
  ], 16, null, 30));
  const rearBoss = markNamedPart(makeMesh('keg_rear_iron_boss', rearBossGeo, matBrass));
  rearBoss.rotation.x = -Math.PI * 0.5;
  rearBoss.position.set(0, L.kegCenterY, -L.headFaceZ - 0.014 * S);
  animGroup.add(rearBoss);
  rearBossGeo.dispose();

  // 5. Top Bung Collar, Cork Stopper, Rune Gem & Twin Flank Lift Rings
  const bungCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.076 * S, 0], [0.070 * S, 0.028 * S], [0.048 * S, 0.032 * S], [0, 0.032 * S]
  ], 8, null, 35));
  const bungCollar = markNamedPart(makeMesh('keg_bung_collar', bungCollarGeo, matBrass));
  bungCollar.position.set(0, L.kegCenterY + L.rBelly - 0.012 * S, 0);
  animGroup.add(bungCollar);
  bungCollarGeo.dispose();

  const corkGeo = makeLatheProfile([
    [0, 0], [0.040 * S, 0], [0.046 * S, 0.044 * S], [0.036 * S, 0.052 * S], [0, 0.052 * S]
  ], 14, null, 28);
  const corkPlug = markNamedPart(makeMesh('keg_bung_cork', corkGeo, matCork));
  corkPlug.position.set(0, L.kegCenterY + L.rBelly + 0.014 * S, 0);
  animGroup.add(corkPlug);
  corkGeo.dispose();

  // Top-front brass pressure/brew gauge (asymmetric mechanical detail on -X shoulder)
  const gaugeBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.054 * S, 0], [0.054 * S, 0.026 * S], [0.044 * S, 0.030 * S], [0, 0.030 * S]
  ], 18, null, 35));
  const gaugeGroup = makeOffsetGroup(animGroup, 'keg_brew_gauge_mount', {
    rot: [0, 0, 0.52],
    pos: [-Math.sin(0.52) * (L.rBelly - 0.008 * S), L.kegCenterY + Math.cos(0.52) * (L.rBelly - 0.008 * S), L.halfLen * 0.14]
  });
  const gaugeBezel = markNamedPart(makeMesh('keg_brew_gauge', gaugeBezelGeo, matBrass));
  gaugeGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_keg_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF4DF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D46E18';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, Math.PI * 0.85, Math.PI * 1.95);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + 28, cy - 26);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2F3540';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.24, metalness: 0.08, clipCircle: true });

  mountSurfaceDecal('keg_gauge_dial_decal', gaugeBezel, matGaugeDial, [0.082 * S, 0.082 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: gaugeGroup
  });

  // Side Flank Forged Lift Rings
  const ringLoopGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 14);
  const ringMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rSide = L.rBelly;
    const mount = makeMesh(`keg_ring_mount_${tag}`, ringMountGeo, matIron);
    mount.position.set(sx * (rSide - 0.006 * S), L.kegCenterY + 0.02 * S, 0);
    animGroup.add(mount);

    const ring = makeMesh(`keg_lift_ring_${tag}`, ringLoopGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (rSide + 0.016 * S), L.kegCenterY - 0.012 * S, 0);
    animGroup.add(ring);
  }
  ringLoopGeo.dispose();
  ringMountGeo.dispose();

  // 6. Front Brass Spigot Housing, Glow Rune Indicator & Articulated Tap Lever (lever_pivot)
  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.062 * S, 0.042 * S], [0.062 * S, 0.042 * S], [0.048 * S, -0.052 * S], [0, -0.072 * S], [-0.048 * S, -0.052 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const escutcheon = markNamedPart(makeMesh('keg_spigot_plate', escutcheonGeo, matBrass));
  escutcheon.position.set(0, L.spigotY, L.headFaceZ + 0.006 * S);
  animGroup.add(escutcheon);
  escutcheonGeo.dispose();

  const spigotPipeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.026 * S, 0.045 * S], [0.022 * S, 0.135 * S],
    [0.028 * S, 0.145 * S], [0.024 * S, 0.160 * S], [0, 0.160 * S]
  ], 14, null, 30));
  const spigotPipe = markNamedPart(makeMesh('keg_spigot_body', spigotPipeGeo, matBrass));
  spigotPipe.rotation.x = Math.PI * 0.5;
  spigotPipe.position.set(0, L.spigotY, L.headFaceZ + 0.004 * S);
  animGroup.add(spigotPipe);
  spigotPipeGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.015 * S, 0.048 * S], [0.019 * S, 0.056 * S], [0, 0.056 * S]
  ], 12, null, 30);
  const nozzle = makeMesh('keg_spigot_nozzle', nozzleGeo, matBrass);
  nozzle.rotation.x = Math.PI;
  nozzle.position.set(0, L.spigotY - 0.004 * S, L.spigotTipZ - 0.012 * S);
  animGroup.add(nozzle);
  nozzleGeo.dispose();

  // Localized emissive rune indicator on spigot collar + bung crown (<= 10% accent rule)
  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const spigotGem = markNamedPart(makeMesh('keg_spigot_rune_gem', runeGemGeo, matGem, false));
  spigotGem.position.set(0, L.spigotY - 0.042 * S, L.headFaceZ + 0.022 * S);
  animGroup.add(spigotGem);

  const bungGem = makeMesh('keg_bung_rune_gem', runeGemGeo, matGem, false);
  bungGem.scale.set(0.85, 0.72, 0.85);
  bungGem.position.set(0, L.kegCenterY + L.rBelly + 0.068 * S, 0);
  animGroup.add(bungGem);
  runeGemGeo.dispose();

  // Zeroed Rest Pose Articulated Tap Lever (hinge_mechanism)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverPivotY, L.leverPivotZ], {
    role: 'tap_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const leverStemGeo = makeLatheProfile([
    [0, -0.026 * S], [0.016 * S, -0.026 * S], [0.013 * S, 0.022 * S],
    [0.018 * S, 0.055 * S], [0.024 * S, 0.108 * S], [0.014 * S, 0.128 * S], [0, 0.132 * S]
  ], 12, null, 28);
  const leverHandle = markNamedPart(makeMesh('keg_tap_lever_handle', leverStemGeo, matDarkWood));
  leverOffset.add(leverHandle);
  leverStemGeo.dispose();

  const leverCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [0.022 * S, -0.022 * S], [0.022 * S, 0.018 * S], [0, 0.018 * S]
  ], 12, null, 35));
  const leverCollar = makeMesh('keg_tap_lever_collar', leverCollarGeo, matBrass);
  leverOffset.add(leverCollar);
  leverCollarGeo.dispose();

  const leverPommel = makeMesh('keg_tap_lever_pommel', new THREE.SphereGeometry(0.022 * S, 10, 8), matBrass);
  leverPommel.position.set(0, 0.134 * S, 0);
  leverOffset.add(leverPommel);

  // Active Pouring Ale Stream when Tap is Open
  if (openAmount > 0.12) {
    const streamTopY = L.spigotY - 0.054 * S;
    const streamBotY = hasTankardSet ? (L.trayY + L.mugH - 0.012 * S) : (0.012 * S);
    const streamR = (0.008 + 0.006 * openAmount) * S;
    const streamGeo = makeTaperedTube(
      [
        [0, streamTopY, L.spigotTipZ - 0.012 * S],
        [0, (streamTopY + streamBotY) * 0.5, L.spigotTipZ - 0.008 * S],
        [0, streamBotY, L.spigotTipZ - 0.012 * S]
      ],
      [streamR, streamR * 0.92, streamR * 1.15],
      10, 10, { capEnds: true }
    );
    const pourStream = markNamedPart(makeMesh('keg_ale_pour_stream', streamGeo, matAle, false));
    animGroup.add(pourStream);
    streamGeo.dispose();
  }

  // 7. Structure Knob Toggle: Front Drip Basin, Foaming Arena Tankard & Side Bung Mallet
  if (hasTankardSet) {
    const trayW = 0.28 * S;
    const trayD = 0.22 * S;
    const trayGeo = makeRoundedBox(trayW, L.trayY, trayD, 0.010 * S, 2, smooth);
    const dripTray = markNamedPart(makeMesh('keg_drip_tray', trayGeo, matDarkWood));
    dripTray.position.set(0, L.trayY * 0.5, L.trayZ);
    animGroup.add(dripTray);
    trayGeo.dispose();

    const trayRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW + 0.012 * S, 0.016 * S, trayD + 0.012 * S, 0.006 * S, 1, 3.0));
    const trayRim = makeMesh('keg_drip_tray_rim', trayRimGeo, matIron);
    trayRim.position.set(0, L.trayY - 0.006 * S, L.trayZ);
    animGroup.add(trayRim);
    trayRimGeo.dispose();

    // Bridge struts tying drip tray cleanly to front timber runners
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `drip_tray_brace_${sx > 0 ? 'l' : 'r'}`,
        [sx * (trayW * 0.36), L.trayY * 0.5, L.trayZ - trayD * 0.42],
        [sx * (L.cradleHalfW - 0.02 * S), L.runnerH * 0.5, runnerLen * 0.44],
        0.014 * S, matIron, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Stylized Wooden & Brass-Banded Arena Tankard sitting directly under nozzle
    const mugProfile = [
      [0, 0],
      [L.rMug * 1.06, 0],
      [L.rMug * 1.04, L.mugH * 0.42],
      [L.rMug * 0.92, L.mugH],
      [L.rMug * 0.78, L.mugH],
      [L.rMug * 0.78, L.mugH * 0.86],
      [0, L.mugH * 0.86]
    ];
    const mugGeo = makeLatheProfile(mugProfile, 16, null, 28);
    const mugMesh = markNamedPart(makeMesh('arena_tankard_body', mugGeo, matWood));
    mugMesh.position.set(0, L.trayY - 0.004 * S, L.trayZ);
    animGroup.add(mugMesh);
    mugGeo.dispose();

    const mugBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rMug * 0.94, 0], [L.rMug * 1.09, 0], [L.rMug * 1.08, 0.020 * S], [L.rMug * 0.94, 0.020 * S], [L.rMug * 0.94, 0]
    ], 16, null, 35));
    for (const [bi, by] of [[1, 0.024 * S], [2, L.mugH * 0.66]]) {
      const mBand = makeMesh(`arena_tankard_band_${bi}`, mugBandGeo, matBrass);
      mBand.position.set(0, L.trayY + by, L.trayZ);
      animGroup.add(mBand);
    }
    mugBandGeo.dispose();

    const handleGeo = makeTaperedTube([
      [L.rMug * 0.86, L.trayY + L.mugH * 0.78, L.trayZ],
      [L.rMug * 1.48, L.trayY + L.mugH * 0.72, L.trayZ],
      [L.rMug * 1.50, L.trayY + L.mugH * 0.30, L.trayZ],
      [L.rMug * 0.96, L.trayY + L.mugH * 0.22, L.trayZ]
    ], 0.013 * S, 12, 8, { profile: 'strap', aspect: 0.7, capEnds: true });
    const mugHandle = makeMesh('arena_tankard_handle', handleGeo, matDarkWood);
    animGroup.add(mugHandle);
    handleGeo.dispose();

    const foamGeo = makeSmoothBlob(L.rMug * 0.82, {
      wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.05, scaleY: 0.62, scaleZ: 1.05, seed: 19
    });
    const foamCrown = markNamedPart(makeMesh('arena_tankard_foam', foamGeo, matFoam));
    foamCrown.position.set(0, L.trayY + L.mugH - 0.004 * S, L.trayZ);
    animGroup.add(foamCrown);
    foamGeo.dispose();

    // Asymmetric Left-Flank (+X) Wooden Bung Mallet resting in iron cradle hooks
    const malletX = L.cradleHalfW + L.runnerW * 0.52 + 0.036 * S;
    const malletY = L.runnerH + 0.088 * S;
    const malletHandleGeo = makeLatheProfile([
      [0, -0.16 * S], [0.014 * S, -0.16 * S], [0.017 * S, 0.14 * S], [0, 0.14 * S]
    ], 10, null, 28);
    const malletHandle = markNamedPart(makeMesh('keg_bung_mallet_handle', malletHandleGeo, matDarkWood));
    malletHandle.rotation.x = Math.PI * 0.5;
    malletHandle.position.set(malletX, malletY, -0.02 * S);
    animGroup.add(malletHandle);
    malletHandleGeo.dispose();

    const malletHeadGeo = makeLatheProfile([
      [0, -0.058 * S], [0.036 * S, -0.058 * S], [0.042 * S, 0], [0.036 * S, 0.058 * S], [0, 0.058 * S]
    ], 12, null, 28);
    const malletHead = markNamedPart(makeMesh('keg_bung_mallet_head', malletHeadGeo, matWood));
    malletHead.rotation.z = Math.PI * 0.5;
    malletHead.position.set(malletX, malletY, 0.13 * S);
    animGroup.add(malletHead);
    malletHeadGeo.dispose();

    for (const [hi, hz] of [[1, -0.11 * S], [2, 0.06 * S]]) {
      makeStrutBetween(
        `mallet_hook_${hi}`,
        [L.cradleHalfW + L.runnerW * 0.25, malletY - 0.012 * S, hz],
        [malletX + 0.012 * S, malletY - 0.012 * S, hz],
        0.010 * S, matIron, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.kegCenterY + L.rBelly + 0.068 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.trayY, L.trayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.kegCenterY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_keg_body',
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
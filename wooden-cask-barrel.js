// Asset: wooden_cask_barrel | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_cask_barrel',
  name: 'Wooden Cask Barrel',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_valve', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'tavern', 'barrel', 'cask', 'wood', 'cellar', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Recessed top head center for stacking mugs, candles, or small crates',
    interior_socket: 'Interior cask volume for liquid status effects or hidden loot',
    spigot_fx: 'Spigot pour nozzle tip for liquid stream or alchemical drip VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'ironbound_cellar', 'royal_vintage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.18,
      step: 0.04
    },
    hoopCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 2
    },
    hasDripTray: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Aged Oak Tavern Cask',
      values: { colorway: 'aged_oak', accentColor: '', barrelHeight: 0.96, hoopCount: 4, hasDripTray: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Small Cellar Keg',
      values: { colorway: 'ironbound_cellar', accentColor: '', barrelHeight: 0.78, hoopCount: 2, hasDripTray: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Vintage Tun',
      values: { colorway: 'royal_vintage', accentColor: '', barrelHeight: 1.18, hoopCount: 6, hasDripTray: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Alchemist Cask',
      values: { colorway: 'ironbound_cellar', accentColor: '#00E5FF', barrelHeight: 1.00, hoopCount: 4, hasDripTray: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Banded Storage Barrel',
      values: { colorway: 'royal_vintage', accentColor: '#FF9E2C', barrelHeight: 1.10, hoopCount: 6, hasDripTray: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_tankard_mug',
    'ironbound_dungeon_crate',
    'tavern_oak_stool',
    'cellar_wine_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'ironbound_cellar', 'royal_vintage'], 'aged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.78, 1.18, 0.96);
  const rawHoops = clampInt(options.hoopCount, 2, 6, 4);
  const hoopCount = rawHoops <= 2 ? 2 : (rawHoops >= 6 ? 6 : 4);
  const hasDripTray = options.hasDripTray !== undefined ? Boolean(options.hasDripTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hoopCount, hasDripTray, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    aged_oak:         { wood: '#9C6B3F', darkWood: '#6E4726', cork: '#C8A16B', iron: '#3A414A', brass: '#D4A24C', liquid: '#C96B1B', seal: '#FF9E2C' },
    ironbound_cellar: { wood: '#6B4C35', darkWood: '#493323', cork: '#B38D5B', iron: '#2E343D', brass: '#9EA8B4', liquid: '#3B9C8F', seal: '#00E5FF' },
    royal_vintage:    { wood: '#7E452B', darkWood: '#542B1A', cork: '#D2AA72', iron: '#44362C', brass: '#E4B84E', liquid: '#8B1E3F', seal: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak;
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = barrelHeight / 0.96;
  const barrelH = barrelHeight;
  const rEnd = 0.255 * S;
  const rBelly = 0.328 * S;
  const chimeWall = 0.026 * S;
  const topRecess = 0.042 * S;
  const botRecess = 0.016 * S;
  const hoopThick = 0.014 * S;
  const hoopBandH = 0.044 * S;
  const spigotY = barrelH * 0.24;
  const evalBellyR = (t) => rEnd + (rBelly - rEnd) * Math.pow(Math.sin(Math.PI * Math.max(0, Math.min(1, t))), 0.85);
  const rSpigotWall = evalBellyR(0.24);
  const spigotValveZ = rSpigotWall + 0.082 * S;
  const spoutZ = rSpigotWall + 0.122 * S;
  const rTray = 0.092 * S;
  const trayH = 0.088 * S;
  const trayCenterZ = spoutZ + 0.012 * S;

  const L = strictLayout({
    S, barrelH, rEnd, rBelly, chimeWall, topRecess, botRecess,
    hoopThick, hoopBandH, spigotY, rSpigotWall, spigotValveZ, spoutZ,
    rTray, trayH, trayCenterZ, hoopCount
  });

  const matWood = makeMat('mat_cask_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_cask_wood_dark', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matCork = makeMat('mat_cask_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matIron = makeMat('mat_cask_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_cask_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLiquid = makeMat('mat_cask_liquid', 'primary_surface', {
    color: pal.liquid, roughness: 0.10, metalness: 0.12, surfaceFinish: 'glossy'
  });
  const matSeal = makeMat('mat_cask_seal', 'emissive_core', {
    color: sealHex, roughness: 0.18, metalness: 0.12,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.16,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_cask_wood) matByName.mat_cask_wood.color.set(p.wood);
    if (matByName.mat_cask_wood_dark) matByName.mat_cask_wood_dark.color.set(p.darkWood);
    if (matByName.mat_cask_cork) matByName.mat_cask_cork.color.set(p.cork);
    if (matByName.mat_cask_iron) matByName.mat_cask_iron.color.set(p.iron);
    if (matByName.mat_cask_brass) matByName.mat_cask_brass.color.set(p.brass);
    if (matByName.mat_cask_liquid) matByName.mat_cask_liquid.color.set(p.liquid);
    if (matByName.mat_cask_seal) {
      matByName.mat_cask_seal.color.set(sHex);
      setDayEmissive(matByName.mat_cask_seal, sHex, 0.16);
      setNightEmissive(matByName.mat_cask_seal, sHex, 1.35);
    }
  });

  const bodyPairs = [
    [0, L.botRecess],
    [L.rEnd - L.chimeWall, L.botRecess],
    [L.rEnd - L.chimeWall, 0],
    [L.rEnd, 0]
  ];
  const bodyRings = 12;
  for (let i = 1; i < bodyRings; i++) {
    const t = i / bodyRings;
    bodyPairs.push([evalBellyR(t), t * L.barrelH]);
  }
  bodyPairs.push(
    [L.rEnd, L.barrelH],
    [L.rEnd - L.chimeWall, L.barrelH],
    [L.rEnd - L.chimeWall, L.barrelH - L.topRecess],
    [0, L.barrelH - L.topRecess]
  );

  const bodyGeo = makeLatheProfile(bodyPairs, lodSeg(28, 16), null, 38);
  const caskBody = markNamedPart(makeMesh('cask_body', bodyGeo, matWood));
  animGroup.add(caskBody);
  bodyGeo.dispose();

  const staveCount = 12;
  const staveSeg = lodSeg(10, 6);
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2 + Math.PI / staveCount;
    const pts = [];
    for (let s = 0; s <= 6; s++) {
      const t = 0.02 + (s / 6) * 0.96;
      const r = evalBellyR(t) - 0.002 * L.S;
      pts.push([Math.sin(ang) * r, t * L.barrelH, Math.cos(ang) * r]);
    }
    const seamGeo = makeTaperedTube(pts, 0.0065 * L.S, staveSeg, 4, {
      profile: 'd_trim',
      aspect: 0.72,
      normalHint: [Math.sin(ang), 0, Math.cos(ang)]
    });
    const seamMesh = makeMesh(`cask_stave_seam_${i + 1}`, seamGeo, matDarkWood, false);
    animGroup.add(seamMesh);
    seamGeo.dispose();
  }

  const headPlankOffsets = [-0.115 * L.S, 0, 0.115 * L.S];
  const headPlankW = 0.102 * L.S;
  for (const [idx, px] of headPlankOffsets.entries()) {
    const chord = Math.sqrt(Math.max(0.01, (L.rEnd - L.chimeWall - 0.01 * L.S) ** 2 - px * px)) * 1.92;
    const plankGeo = makeRoundedBox(headPlankW, 0.014 * L.S, chord, 0.004 * L.S, 1, 2.4);
    const plank = makeMesh(`cask_top_plank_${idx + 1}`, plankGeo, idx === 1 ? matWood : matDarkWood);
    plank.position.set(px, L.barrelH - L.topRecess + 0.006 * L.S, 0);
    plank.rotation.y = (rand() - 0.5) * 0.025;
    animGroup.add(plank);
    plankGeo.dispose();
  }

  const rBung = 0.036 * L.S;
  const bungGeo = makeLatheProfile([
    [0, 0],
    [rBung * 0.84, 0],
    [rBung, 0.034 * L.S],
    [rBung * 0.92, 0.040 * L.S],
    [0, 0.040 * L.S]
  ], lodSeg(14, 10), null, 35);
  const bungMesh = markNamedPart(makeMesh('cask_top_bung', bungGeo, matCork));
  bungMesh.position.set(0.068 * L.S, L.barrelH - L.topRecess + 0.004 * L.S, -0.048 * L.S);
  bungMesh.rotation.set(0.04, 0.3, -0.05);
  animGroup.add(bungMesh);
  bungGeo.dispose();

  const sealCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.022 * L.S, 0.025 * L.S, 0.010 * L.S, 8)));
  const sealCap = markNamedPart(makeMesh('cask_wax_seal', sealCapGeo, matSeal, false));
  sealCap.position.set(0.068 * L.S, L.barrelH - L.topRecess + 0.046 * L.S, -0.048 * L.S);
  animGroup.add(sealCap);
  sealCapGeo.dispose();

  const ventPegGeo = makeLatheProfile([
    [0, 0], [0.011 * L.S, 0], [0.016 * L.S, 0.028 * L.S], [0, 0.032 * L.S]
  ], 10);
  const ventPeg = makeMesh('cask_vent_peg', ventPegGeo, matBrass);
  ventPeg.position.set(-0.078 * L.S, L.barrelH - L.topRecess + 0.006 * L.S, -0.082 * L.S);
  ventPeg.rotation.z = 0.08;
  animGroup.add(ventPeg);
  ventPegGeo.dispose();

  const hoopTs = L.hoopCount === 2
    ? [0.16, 0.84]
    : (L.hoopCount === 6 ? [0.08, 0.22, 0.37, 0.65, 0.80, 0.92] : [0.11, 0.32, 0.68, 0.89]);
  const rivetGeo = new THREE.SphereGeometry(0.0105 * L.S, 8, 6);
  const lapPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * L.S, L.hoopBandH + 0.008 * L.S, 0.018 * L.S, 0.004 * L.S, 1, 2.6));

  for (const [hIdx, ht] of hoopTs.entries()) {
    const yMid = ht * L.barrelH;
    const halfH = L.hoopBandH * 0.5;
    const rLow = evalBellyR(Math.max(0.01, ht - halfH / L.barrelH));
    const rHigh = evalBellyR(Math.min(0.99, ht + halfH / L.barrelH));
    const rInLow = rLow - 0.006 * L.S;
    const rInHigh = rHigh - 0.006 * L.S;
    const rOutLow = rLow + L.hoopThick;
    const rOutHigh = rHigh + L.hoopThick;
    const bev = 0.006 * L.S;

    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rInLow, -halfH],
      [rOutLow - bev * 0.5, -halfH],
      [rOutLow, -halfH + bev],
      [rOutHigh, halfH - bev],
      [rOutHigh - bev * 0.5, halfH],
      [rInHigh, halfH],
      [rInLow, -halfH]
    ], lodSeg(28, 16), null, 34));
    const hoopMat = (hIdx === 0 || hIdx === hoopTs.length - 1) ? matIron : (colorway === 'royal_vintage' ? matBrass : matIron);
    const hoopMesh = markNamedPart(makeMesh(`cask_hoop_${hIdx + 1}`, hoopGeo, hoopMat));
    hoopMesh.position.set(0, yMid, 0);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rMidOut = (rOutLow + rOutHigh) * 0.5;
    const rivetCount = 6;
    for (let rIdx = 0; rIdx < rivetCount; rIdx++) {
      const a = (rIdx / rivetCount) * Math.PI * 2 + (hIdx % 2) * 0.25;
      const riv = makeMesh(`cask_hoop_${hIdx + 1}_rivet_${rIdx + 1}`, rivetGeo, matBrass, false);
      riv.position.set(Math.sin(a) * (rMidOut + 0.002 * L.S), yMid, Math.cos(a) * (rMidOut + 0.002 * L.S));
      animGroup.add(riv);
    }

    const lap = makeMesh(`cask_hoop_${hIdx + 1}_lap`, lapPlateGeo, hoopMat);
    lap.position.set(0, yMid, -(rMidOut - 0.002 * L.S));
    animGroup.add(lap);
  }
  rivetGeo.dispose();
  lapPlateGeo.dispose();

  const sideBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * L.S, 0.095 * L.S, 0.056 * L.S, 0.006 * L.S, 1, 2.4));
  const handleRingGeo = new THREE.TorusGeometry(0.048 * L.S, 0.011 * L.S, 8, 16);
  const rHandleWall = evalBellyR(0.54);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bracket = makeMesh(`cask_handle_bracket_${tag}`, sideBracketGeo, matIron);
    bracket.position.set(sx * (rHandleWall + 0.004 * L.S), L.barrelH * 0.54, 0);
    animGroup.add(bracket);

    const ring = markNamedPart(makeMesh(`cask_side_ring_${tag}`, handleRingGeo, matBrass));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.14;
    ring.position.set(sx * (rHandleWall + 0.022 * L.S), L.barrelH * 0.50, 0);
    animGroup.add(ring);
  }
  sideBracketGeo.dispose();
  handleRingGeo.dispose();

  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.048 * L.S, 0.046 * L.S], [0.048 * L.S, 0.046 * L.S],
      [0.058 * L.S, 0], [0.042 * L.S, -0.052 * L.S],
      [0, -0.064 * L.S], [-0.042 * L.S, -0.052 * L.S],
      [-0.058 * L.S, 0]
    ],
    0.020 * L.S, 0.005 * L.S, { axis: 'z', cornerRadius: 0.008 * L.S, bevelSegments: 1 }
  ));
  const escutcheon = markNamedPart(makeMesh('cask_spigot_flange', escutcheonGeo, matBrass));
  escutcheon.position.set(0, L.spigotY, L.rSpigotWall - 0.004 * L.S);
  animGroup.add(escutcheon);
  escutcheonGeo.dispose();

  const spigotPipeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.028 * L.S, 0],
    [0.028 * L.S, 0.024 * L.S],
    [0.021 * L.S, 0.032 * L.S],
    [0.019 * L.S, 0.088 * L.S],
    [0.026 * L.S, 0.098 * L.S],
    [0.026 * L.S, 0.118 * L.S],
    [0.018 * L.S, 0.132 * L.S],
    [0, 0.132 * L.S]
  ], lodSeg(14, 10), null, 34));
  const spigotPipe = markNamedPart(makeMesh('cask_spigot_body', spigotPipeGeo, matBrass));
  spigotPipe.rotation.x = Math.PI * 0.5;
  spigotPipe.position.set(0, L.spigotY, L.rSpigotWall - 0.012 * L.S);
  animGroup.add(spigotPipe);
  spigotPipeGeo.dispose();

  const spoutGeo = makeTaperedTube(
    [
      [0, L.spigotY, L.spoutZ - 0.020 * L.S],
      [0, L.spigotY - 0.006 * L.S, L.spoutZ],
      [0, L.spigotY - 0.026 * L.S, L.spoutZ + 0.004 * L.S],
      [0, L.spigotY - 0.046 * L.S, L.spoutZ + 0.002 * L.S]
    ],
    [0.016 * L.S, 0.014 * L.S, 0.012 * L.S, 0.010 * L.S],
    10, 10, { capEnds: true }
  );
  const spoutMesh = makeMesh('cask_spigot_nozzle', spoutGeo, matBrass);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.spigotY + 0.026 * L.S, L.spigotValveZ], {
    role: 'tap_valve',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 90] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, openAmount * (Math.PI * 0.5), 0] });

  const valveStemGeo = makeLatheProfile([
    [0, -0.012 * L.S], [0.011 * L.S, -0.012 * L.S],
    [0.010 * L.S, 0.036 * L.S], [0.016 * L.S, 0.044 * L.S],
    [0.016 * L.S, 0.056 * L.S], [0, 0.056 * L.S]
  ], 12);
  const valveStem = makeMesh('cask_valve_stem', valveStemGeo, matBrass);
  leverOffset.add(valveStem);
  valveStemGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * L.S, 0.018 * L.S, 0.020 * L.S, 0.006 * L.S, 1, 2.4));
  const handleBar = markNamedPart(makeMesh('cask_tap_handle', handleBarGeo, matIron));
  handleBar.position.set(0, 0.050 * L.S, 0);
  leverOffset.add(handleBar);
  handleBarGeo.dispose();

  const handleGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * L.S, 0)));
  const handleGem = markNamedPart(makeMesh('cask_tap_gem', handleGemGeo, matSeal, false));
  handleGem.position.set(0, 0.066 * L.S, 0);
  leverOffset.add(handleGem);
  handleGemGeo.dispose();

  const matMedallion = makeCanvasDecal('mat_cask_medallion', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#3B2314';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#E8C478';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 22, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F2D399';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RESERVE', cx, cy - 22, w * 0.62);

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillText('OAK CASK', cx, cy + 20, w * 0.60);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.58, metalness: 0.14 });

  mountSurfaceDecal('cask_front_medallion', caskBody, matMedallion, [0.155 * L.S, 0.155 * L.S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.015 * L.S],
    surfaceOffset: 0.005 * L.S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasDripTray) {
    const trayGeo = makeLatheProfile([
      [0, 0],
      [L.rTray * 0.86, 0],
      [L.rTray, L.trayH],
      [L.rTray - 0.014 * L.S, L.trayH],
      [L.rTray * 0.84 - 0.012 * L.S, 0.016 * L.S],
      [0, 0.016 * L.S]
    ], lodSeg(18, 12), null, 34);
    const trayMesh = markNamedPart(makeMesh('cask_drip_bucket', trayGeo, matDarkWood));
    trayMesh.position.set(0, 0, L.trayCenterZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rTray * 0.90, 0.022 * L.S],
      [L.rTray * 0.96, 0.022 * L.S],
      [L.rTray * 0.98, 0.044 * L.S],
      [L.rTray * 0.92, 0.044 * L.S],
      [L.rTray * 0.90, 0.022 * L.S]
    ], lodSeg(18, 12), null, 34));
    const trayBand = makeMesh('cask_drip_bucket_band', trayBandGeo, matIron);
    trayBand.position.set(0, 0, L.trayCenterZ);
    animGroup.add(trayBand);
    trayBandGeo.dispose();

    const liqGeo = makeLatheProfile([
      [0, 0.048 * L.S],
      [L.rTray * 0.82, 0.048 * L.S],
      [L.rTray * 0.82, 0.056 * L.S],
      [0, 0.056 * L.S]
    ], lodSeg(16, 10));
    const liqMesh = makeMesh('cask_drip_liquid', liqGeo, matLiquid, false);
    liqMesh.position.set(0, 0, L.trayCenterZ);
    animGroup.add(liqMesh);
    liqGeo.dispose();

    addAutoCollider(trayMesh, {
      name: 'col_drip_bucket',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  addSocket('top_stack', animGroup, [0, L.barrelH - L.topRecess, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.barrelH * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('spigot_fx', animGroup, [0, L.spigotY - 0.046 * L.S, L.spoutZ + 0.002 * L.S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(caskBody, {
    name: 'col_cask_body',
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
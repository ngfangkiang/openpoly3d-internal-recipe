// Asset: iron_hooped_black_powder_keg | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Coopered oak black-powder keg with forged iron hoops, riveted lap joints, hazard stencil, and lit fuse core.
// Supports 2/4/6 hoop tiers, optional floor chock & primer-flask cluster, and day/night fuse ember state.

export const meta = {
  id: 'iron_hooped_black_powder_keg',
  name: 'Iron Hooped Black Powder Keg',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_hazard', 'explosive_prop', 'customizable_colorway'],
  sceneTags: ['powder_keg', 'barrel', 'explosive', 'destructible', 'pirate', 'industrial', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the keg chime rim for stacking lanterns, crates, or small props',
    slot_1: 'Fuse tip anchor for mounting burning spark, smoke, or ignition status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_oak',
      options: ['weathered_oak', 'charred_gunpowder', 'crimson_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kegHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.72,
      max: 1.08,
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
    hasAccessoryCluster: {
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
      label: 'Weathered Oak Powder Keg',
      values: { colorway: 'weathered_oak', accentColor: '', kegHeight: 0.88, hoopCount: 4, hasAccessoryCluster: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deck Keg',
      values: { colorway: 'charred_gunpowder', accentColor: '', kegHeight: 0.72, hoopCount: 2, hasAccessoryCluster: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Siege Magazine Keg',
      values: { colorway: 'crimson_hazard', accentColor: '', kegHeight: 1.08, hoopCount: 6, hasAccessoryCluster: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lit Fuse Night Hazard',
      values: { colorway: 'charred_gunpowder', accentColor: '#FF6A1A', kegHeight: 0.92, hoopCount: 4, hasAccessoryCluster: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Ironbound Powder Cask',
      values: { colorway: 'crimson_hazard', accentColor: '#FF9E2C', kegHeight: 1.00, hoopCount: 6, hasAccessoryCluster: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_munitions_crate',
    'cast_iron_cannonball_stack',
    'brass_detonator_plunger',
    'shattered_barrel_debris'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_oak', 'charred_gunpowder', 'crimson_hazard'], 'weathered_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kegHeight = clamp(options.kegHeight, 0.72, 1.08, 0.88);
  const rawHoops = clampInt(options.hoopCount, 2, 6, 4);
  const hoopCount = rawHoops <= 3 ? 2 : rawHoops <= 5 ? 4 : 6;
  const hasAccessoryCluster = options.hasAccessoryCluster !== undefined ? Boolean(options.hasAccessoryCluster) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, kegHeight, hoopCount, hasAccessoryCluster, nightMode, scale: scaleVal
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
    weathered_oak:     { wood: '#8C5B34', woodDark: '#5E3B20', iron: '#3A414A', brass: '#D4A24C', rope: '#C9AD7E', cork: '#B3885A', spark: '#FF9E2C', stencilInk: '#FFF4DC', stencilAccent: '#D94336' },
    charred_gunpowder: { wood: '#4D3C31', woodDark: '#332720', iron: '#2D333B', brass: '#C49442', rope: '#B89E72', cork: '#9E784F', spark: '#FF6A1A', stencilInk: '#F5E8C7', stencilAccent: '#FF7B29' },
    crimson_hazard:    { wood: '#8F3232', woodDark: '#5E2020', iron: '#353C46', brass: '#E0B052', rope: '#D4BA8A', cork: '#B88D5E', spark: '#FFB02E', stencilInk: '#FFF6E5', stencilAccent: '#F2C14E' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_oak;
  const sparkHex = resolveHex(accentColor, pal.spark);

  const S = scaleVal;
  const kegH = kegHeight * S;
  const rEnd = 0.255 * S;
  const rBelly = 0.332 * S;
  const chimeRecess = 0.036 * S;
  const chimeWall = 0.024 * S;
  const hoopThick = 0.013 * S;
  const hoopH = 0.056 * S;
  const topHeadY = kegH - chimeRecess;
  const bungX = 0.052 * S;
  const bungZ = 0.044 * S;
  const rRivet = 0.0115 * S;
  const rCoil = 0.095 * S;
  const rFlask = 0.072 * S;

  const L = strictLayout({
    S, kegH, rEnd, rBelly, chimeRecess, chimeWall, hoopThick, hoopH,
    topHeadY, bungX, bungZ, rRivet, rCoil, rFlask, hoopCount, hasAccessoryCluster
  });

  const evalKegR = (y) => {
    const t = clamp(y / L.kegH, 0, 1, 0.5);
    const bulge = 1 - Math.pow(2 * t - 1, 2);
    return L.rEnd + (L.rBelly - L.rEnd) * bulge;
  };

  const matWood = makeMat('mat_keg_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_keg_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.82, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_keg_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_keg_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_keg_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matCork = makeMat('mat_keg_cork', 'secondary_trim', {
    color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork'
  });
  const matEmber = makeMat('mat_keg_ember', 'emissive_core', {
    color: sparkHex, roughness: 0.16, metalness: 0.08,
    emissive: sparkHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
    dayEmissive: sparkHex, dayEmissiveIntensity: 0.35,
    nightEmissive: sparkHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
    const sHex = rHex(applied.accentColor, p.spark);
    if (matByName.mat_keg_wood) matByName.mat_keg_wood.color.set(p.wood);
    if (matByName.mat_keg_wood_dark) matByName.mat_keg_wood_dark.color.set(p.woodDark);
    if (matByName.mat_keg_iron) matByName.mat_keg_iron.color.set(p.iron);
    if (matByName.mat_keg_brass) matByName.mat_keg_brass.color.set(p.brass);
    if (matByName.mat_keg_rope) matByName.mat_keg_rope.color.set(p.rope);
    if (matByName.mat_keg_cork) matByName.mat_keg_cork.color.set(p.cork);
    if (matByName.mat_keg_ember) {
      matByName.mat_keg_ember.color.set(sHex);
      setDayEmissive(matByName.mat_keg_ember, sHex, 0.35);
      setNightEmissive(matByName.mat_keg_ember, sHex, 1.85);
    }
  });

  const bodyPairs = [
    [0, L.chimeRecess],
    [L.rEnd - L.chimeWall, L.chimeRecess],
    [L.rEnd - L.chimeWall * 0.85, 0],
    [L.rEnd - 0.005 * S, 0],
    [L.rEnd, 0.008 * S]
  ];
  for (let i = 1; i <= 11; i++) {
    const ySample = (i / 12) * L.kegH;
    bodyPairs.push([evalKegR(ySample), ySample]);
  }
  bodyPairs.push(
    [L.rEnd, L.kegH - 0.008 * S],
    [L.rEnd - 0.005 * S, L.kegH],
    [L.rEnd - L.chimeWall * 0.85, L.kegH],
    [L.rEnd - L.chimeWall, L.topHeadY],
    [0, L.topHeadY]
  );

  const bodyGeo = makeLatheProfile(bodyPairs, 18, null, 30);
  const bodyMesh = markNamedPart(makeMesh('keg_body', bodyGeo, matWood));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const rInnerTop = L.rEnd - L.chimeWall - 0.006 * S;
  const plankCount = 5;
  const plankDepth = (rInnerTop * 1.92) / plankCount;
  for (let pi = 0; pi < plankCount; pi++) {
    const pz = -rInnerTop * 0.96 + (pi + 0.5) * plankDepth;
    const chord = Math.sqrt(Math.max(0.002, rInnerTop * rInnerTop - pz * pz)) * 1.92;
    const plankH = 0.015 * S + (rand() - 0.5) * 0.002 * S;
    const plankGeo = makeRoundedBox(chord, plankH, plankDepth - 0.004 * S, 0.003 * S, 1, 2.4);
    const plank = makeMesh(`keg_head_plank_${pi + 1}`, plankGeo, pi % 2 === 0 ? matWoodDark : matWood);
    plank.position.set(0, L.topHeadY + plankH * 0.5 - 0.002 * S, pz);
    animGroup.add(plank);
    plankGeo.dispose();
  }

  const hoopFracMap = {
    2: [0.16, 0.84],
    4: [0.10, 0.28, 0.72, 0.90],
    6: [0.08, 0.21, 0.34, 0.66, 0.79, 0.92]
  };
  const hoopFracs = hoopFracMap[L.hoopCount] || hoopFracMap[4];
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const [hIdx, frac] of hoopFracs.entries()) {
    const yMid = frac * L.kegH;
    const yBot = yMid - L.hoopH * 0.5;
    const yTop = yMid + L.hoopH * 0.5;
    const rBot = evalKegR(yBot);
    const rTop = evalKegR(yTop);
    const rMid = evalKegR(yMid);
    const bevelY = 0.005 * S;

    const hoopPairs = [
      [rBot - 0.008 * S, yBot],
      [rBot + L.hoopThick - 0.003 * S, yBot],
      [rBot + L.hoopThick, yBot + bevelY],
      [rMid + L.hoopThick + 0.0015 * S, yMid],
      [rTop + L.hoopThick, yTop - bevelY],
      [rTop + L.hoopThick - 0.003 * S, yTop],
      [rTop - 0.008 * S, yTop],
      [rBot - 0.008 * S, yBot]
    ];
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoopPairs, 24, null, 34));
    const hoopMesh = markNamedPart(makeMesh(`keg_iron_hoop_${hIdx + 1}`, hoopGeo, matIron));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const slopeTilt = Math.atan2(rTop - rBot, L.hoopH);
    const rivetCount = 8;
    for (let ri = 0; ri < rivetCount; ri++) {
      const ang = (ri / rivetCount) * Math.PI * 2 + (hIdx % 2) * (Math.PI / rivetCount);
      const rPos = rMid + L.hoopThick - 0.001 * S;
      const riv = makeMesh(`keg_hoop_${hIdx + 1}_rivet_${ri + 1}`, rivetGeo, matIron);
      riv.position.set(Math.sin(ang) * rPos, yMid, Math.cos(ang) * rPos);
      animGroup.add(riv);
    }

    const lapAng = Math.PI * (0.76 + 0.16 * (hIdx % 2));
    const lapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.hoopH + 0.008 * S, 0.016 * S, 0.0035 * S, 1, 2.5));
    const lapPlate = makeMesh(`keg_hoop_lap_${hIdx + 1}`, lapGeo, matIron);
    const lapR = rMid + L.hoopThick + 0.003 * S;
    lapPlate.position.set(Math.sin(lapAng) * lapR, yMid, Math.cos(lapAng) * lapR);
    lapPlate.rotation.order = 'YXZ';
    lapPlate.rotation.set(-slopeTilt, lapAng, 0);
    animGroup.add(lapPlate);
    lapGeo.dispose();

    for (const dy of [-0.014 * S, 0.014 * S]) {
      const lapRiv = makeMesh(`keg_lap_${hIdx + 1}_rivet_${dy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      const lr = lapR + 0.006 * S;
      lapRiv.position.set(Math.sin(lapAng) * lr, yMid + dy, Math.cos(lapAng) * lr);
      animGroup.add(lapRiv);
    }
  }

  const handleY = L.kegH * 0.52;
  const rHandleWall = evalKegR(handleY);
  const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.105 * S, 0.072 * S, 0.005 * S, 1, 2.5));
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.030 * S, 0.028 * S, 0.005 * S, 1, 2.4));
  const bailGeo = new THREE.TorusGeometry(0.054 * S, 0.0115 * S, 8, 16);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = markNamedPart(makeMesh(`keg_handle_plate_${tag}`, backplateGeo, matIron));
    plate.position.set(sx * (rHandleWall + 0.002 * S), handleY, 0);
    animGroup.add(plate);

    const lug = makeMesh(`keg_handle_lug_${tag}`, lugGeo, matIron);
    lug.position.set(sx * (rHandleWall + 0.018 * S), handleY + 0.014 * S, 0);
    animGroup.add(lug);

    const bail = markNamedPart(makeMesh(`keg_handle_ring_${tag}`, bailGeo, matIron));
    bail.rotation.set(0, Math.PI * 0.5, sx * 0.24);
    bail.position.set(sx * (rHandleWall + 0.032 * S), handleY - 0.034 * S, 0);
    animGroup.add(bail);

    for (const dy of [-0.034 * S, 0.034 * S]) {
      const pRiv = makeMesh(`keg_handle_rivet_${tag}_${dy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      pRiv.position.set(sx * (rHandleWall + 0.013 * S), handleY + dy, 0);
      animGroup.add(pRiv);
    }
  }
  backplateGeo.dispose();
  lugGeo.dispose();
  bailGeo.dispose();

  const bungBaseY = L.topHeadY + 0.012 * S;
  const collarPairs = [
    [0.032 * S, 0],
    [0.064 * S, 0],
    [0.064 * S, 0.012 * S],
    [0.052 * S, 0.018 * S],
    [0.032 * S, 0.018 * S],
    [0.032 * S, 0]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarPairs, 16, null, 30));
  const bungCollar = markNamedPart(makeMesh('keg_bung_collar', collarGeo, matIron));
  bungCollar.position.set(L.bungX, bungBaseY - 0.003 * S, L.bungZ);
  animGroup.add(bungCollar);
  collarGeo.dispose();

  const bungPairs = [
    [0, 0],
    [0.032 * S, 0],
    [0.039 * S, 0.044 * S],
    [0.034 * S, 0.050 * S],
    [0, 0.050 * S]
  ];
  const bungGeo = makeLatheProfile(bungPairs, 14, null, 28);
  const bungMesh = markNamedPart(makeMesh('keg_bung_plug', bungGeo, matCork));
  bungMesh.position.set(L.bungX, bungBaseY - 0.004 * S, L.bungZ);
  animGroup.add(bungMesh);
  bungGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0.011 * S, 0], [0.023 * S, 0], [0.023 * S, 0.012 * S], [0.018 * S, 0.016 * S], [0.011 * S, 0.016 * S], [0.011 * S, 0]
  ], 12, null, 30);
  const grommet = makeMesh('keg_fuse_grommet', grommetGeo, matBrass);
  grommet.position.set(L.bungX, bungBaseY + 0.042 * S, L.bungZ);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const fuseStart = [L.bungX, bungBaseY + 0.046 * S, L.bungZ];
  const fuseTip = [L.bungX + 0.115 * S, L.kegH + 0.148 * S, L.bungZ + 0.095 * S];
  const fusePoints = [
    fuseStart,
    [L.bungX + 0.014 * S, L.kegH + 0.055 * S, L.bungZ + 0.018 * S],
    [L.bungX + 0.052 * S, L.kegH + 0.125 * S, L.bungZ + 0.045 * S],
    [L.bungX + 0.092 * S, L.kegH + 0.160 * S, L.bungZ + 0.072 * S],
    fuseTip
  ];
  const fuseGeo = makeTaperedTube(fusePoints, [0.013 * S, 0.012 * S, 0.011 * S, 0.010 * S, 0.0085 * S], 16, 8, {
    capEnds: true
  });
  const fuseMesh = markNamedPart(makeMesh('keg_powder_fuse', fuseGeo, matRope));
  animGroup.add(fuseMesh);
  fuseGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, fuseTip, {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.004, bobHz: 2.5 }
  }));

  const emberCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const emberCore = markNamedPart(makeMesh('keg_fuse_ember', emberCoreGeo, matEmber, false));
  corePivot.add(emberCore);
  emberCoreGeo.dispose();

  const sparkShardGeo = makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0));
  for (const [si, sx, sy, sz] of [
    [1, 0.024, 0.016, 0.010],
    [2, -0.018, 0.022, 0.014],
    [3, 0.008, -0.014, -0.020]
  ]) {
    const shard = makeMesh(`keg_fuse_spark_${si}`, sparkShardGeo, matEmber, false);
    shard.position.set(sx * S, sy * S, sz * S);
    shard.rotation.set(0.5 * si, 0.9 * si, 0.4 * si);
    corePivot.add(shard);
  }
  sparkShardGeo.dispose();

  const matStencil = makeCanvasDecal('mat_keg_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.stencilInk;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = pal.stencilAccent;
    ctx2d.fillRect(28, 28, w - 56, 62);
    ctx2d.fillRect(28, h - 90, w - 56, 62);

    ctx2d.fillStyle = '#1E1A17';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BLACK POWDER', w * 0.5, 60, w - 80);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('DANGER · EXPLOSIVE', w * 0.5, h - 58, w - 80);

    const cx = w * 0.5;
    const cy = h * 0.52;
    ctx2d.fillStyle = pal.stencilInk;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 16, 56, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#1E1A17';
    ctx2d.beginPath();
    ctx2d.arc(cx - 16, cy + 4, 10, 0, Math.PI * 2);
    ctx2d.arc(cx + 16, cy + 4, 10, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.stencilInk;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(cx + 14, cy - 34);
    ctx2d.quadraticCurveTo(cx + 36, cy - 72, cx + 68, cy - 64);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.stencilAccent;
    ctx2d.beginPath();
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      const rad = k % 2 === 0 ? 28 : 11;
      const px = cx + 74 + Math.cos(a) * rad;
      const py = cy - 64 + Math.sin(a) * rad;
      if (k === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 512, height: 384, roughness: 0.72, metalness: 0.04 });

  mountSurfaceDecal('keg_hazard_stencil', bodyMesh, matStencil, [0.33 * S, 0.25 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  let clusterGroup = null;
  if (L.hasAccessoryCluster) {
    clusterGroup = makeGroup('keg_accessory_cluster');
    animGroup.add(clusterGroup);

    const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.052 * S, 0.062 * S, 0.008 * S, 1, 2.6, 0.72));
    for (const [ci, ang] of [[1, Math.PI * 0.24], [2, -Math.PI * 0.74]]) {
      const chock = markNamedPart(makeMesh(`keg_floor_chock_${ci}`, chockGeo, matWoodDark));
      const rChock = L.rEnd + 0.018 * S;
      chock.position.set(Math.sin(ang) * rChock, 0.026 * S, Math.cos(ang) * rChock);
      chock.rotation.y = ang;
      clusterGroup.add(chock);
    }
    chockGeo.dispose();

    const coilDist = L.rBelly + L.rCoil + 0.024 * S;
    const coilX = -coilDist * 0.86;
    const coilZ = coilDist * 0.52;
    const coilGroup = makeGroup('keg_spare_fuse_coil');
    coilGroup.position.set(coilX, 0, coilZ);
    clusterGroup.add(coilGroup);

    for (let ti = 0; ti < 3; ti++) {
      const rRing = L.rCoil * (0.95 - ti * 0.14);
      const tubeR = 0.0145 * S;
      const coilGeo = new THREE.TorusGeometry(rRing, tubeR, 8, 18);
      const coilRing = makeMesh(`keg_coil_ring_${ti + 1}`, coilGeo, matRope);
      coilRing.rotation.x = Math.PI * 0.5;
      coilRing.position.set(0, tubeR + ti * (tubeR * 1.65), 0);
      coilGroup.add(coilRing);
      coilGeo.dispose();
    }
    const strapGeo = makeRoundedBox(0.036 * S, 0.068 * S, 0.022 * S, 0.004 * S, 1, 2.4);
    const coilStrap = makeMesh('keg_coil_tie_strap', strapGeo, matWoodDark);
    coilStrap.position.set(L.rCoil * 0.78, 0.034 * S, 0);
    coilGroup.add(coilStrap);
    strapGeo.dispose();

    const flaskDist = L.rBelly + L.rFlask + 0.028 * S;
    const flaskX = flaskDist * 0.84;
    const flaskZ = flaskDist * 0.56;
    const flaskPairs = [
      [0, 0],
      [L.rFlask * 0.72, 0],
      [L.rFlask, 0.055 * S],
      [L.rFlask * 0.92, 0.125 * S],
      [L.rFlask * 0.42, 0.185 * S],
      [L.rFlask * 0.28, 0.210 * S],
      [L.rFlask * 0.34, 0.228 * S],
      [L.rFlask * 0.20, 0.232 * S],
      [0, 0.232 * S]
    ];
    const flaskGeo = bakeConvexEdgeHighlight(makeLatheProfile(flaskPairs, 16, [1.0, 1.0, 0.74], 32));
    const flaskMesh = markNamedPart(makeMesh('keg_primer_flask', flaskGeo, matBrass));
    flaskMesh.position.set(flaskX, 0, flaskZ);
    flaskMesh.rotation.y = -0.52;
    clusterGroup.add(flaskMesh);
    flaskGeo.dispose();

    const stopperGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0], [0.019 * S, 0.034 * S], [0.014 * S, 0.038 * S], [0, 0.038 * S]
    ], 10, null, 28);
    const flaskStopper = makeMesh('keg_flask_stopper', stopperGeo, matCork);
    flaskStopper.position.set(flaskX, 0.226 * S, flaskZ);
    clusterGroup.add(flaskStopper);
    stopperGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.kegH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_keg_body',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (clusterGroup) {
    addAutoCollider(clusterGroup, {
      name: 'col_keg_cluster',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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
// Asset: iron_hooped_barrel | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Coopered oak barrel with forged iron hoops, brass tap spigot, hollow top cavity, and hinged lid.

export const meta = {
  id: 'iron_hooped_barrel',
  name: 'Iron Hooped Barrel',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['dungeon', 'barrel', 'keg', 'tavern', 'prop', 'fantasy', 'wood', 'iron'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside barrel top cavity for loot drops, supplies, or arcane brew VFX',
    top_stack: 'Top center of hinged lid for stacking tankards, candles, lanterns, or crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'tavern_mahogany', 'ironbound_charred']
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
      min: 0.72,
      max: 1.22,
      step: 0.05
    },
    hoopCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasSpigot: {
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
      label: 'Aged Oak Tavern Keg',
      values: { colorway: 'aged_oak', accentColor: '', barrelHeight: 0.94, hoopCount: 4, hasSpigot: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Small Supply Cask',
      values: { colorway: 'tavern_mahogany', accentColor: '', barrelHeight: 0.72, hoopCount: 2, hasSpigot: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Ironbound Tun',
      values: { colorway: 'aged_oak', accentColor: '', barrelHeight: 1.22, hoopCount: 6, hasSpigot: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Sealed Cask',
      values: { colorway: 'ironbound_charred', accentColor: '#00E5FF', barrelHeight: 0.98, hoopCount: 4, hasSpigot: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Cellar Barrel',
      values: { colorway: 'tavern_mahogany', accentColor: '#FF9E2C', barrelHeight: 1.08, hoopCount: 5, hasSpigot: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_dungeon_crate',
    'tavern_oak_tankard',
    'wall_mounted_torch',
    'stylized_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'tavern_mahogany', 'ironbound_charred'], 'aged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.72, 1.22, 0.94);
  const hoopCount = clampInt(options.hoopCount, 2, 6, 4);
  const hasSpigot = options.hasSpigot !== undefined ? Boolean(options.hasSpigot) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hoopCount, hasSpigot, openAmount, nightMode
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
    aged_oak:          { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', liquid: '#B86B1F', glow: '#FF9E2C' },
    tavern_mahogany:   { wood: '#7C432B', woodDark: '#52291A', iron: '#434B56', brass: '#E2B354', liquid: '#8C2D38', glow: '#FF9E2C' },
    ironbound_charred: { wood: '#57463A', woodDark: '#3A2E26', iron: '#2B313B', brass: '#B8C4D0', liquid: '#1F7A8C', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = barrelHeight / 0.94;
  const H = barrelHeight;
  const rBottom = 0.255 * S;
  const rBelly = 0.345 * S;
  const rTop = 0.268 * S;
  const chimeH = 0.046 * S;
  const wallThick = 0.042 * S;
  const cavityDepth = 0.19 * S;
  const cavityFloorY = H - chimeH - cavityDepth;
  const lidThick = 0.032 * S;
  const lidDeckY = H - chimeH;
  const rLid = rTop - wallThick + 0.004 * S;
  const lidHingeY = lidDeckY + lidThick * 0.5;
  const lidHingeZ = -(rLid - 0.012 * S);
  const hoopThick = 0.014 * S;
  const hoopH = 0.052 * S;
  const spigotY = H * 0.23;

  const L = strictLayout({
    S, H, rBottom, rBelly, rTop, chimeH, wallThick, cavityDepth, cavityFloorY,
    lidThick, lidDeckY, rLid, lidHingeY, lidHingeZ, hoopThick, hoopH, spigotY,
    hoopCount, hasSpigot
  });

  const evalBarrelRadius = (yVal) => {
    const t = clamp(yVal / L.H, 0, 1, 0);
    const linearR = L.rBottom + (L.rTop - L.rBottom) * t;
    const midR = (L.rBottom + L.rTop) * 0.5;
    return linearR + Math.sin(t * Math.PI) * (L.rBelly - midR);
  };

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLiquid = makeMat('mat_barrel_liquid', 'secondary_trim', {
    color: pal.liquid,
    roughness: 0.12,
    metalness: 0.14,
    clearcoat: 0.75,
    clearcoatRoughness: 0.12
  });
  const matGlow = makeMat('mat_barrel_seal_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_liquid) matByName.mat_barrel_liquid.color.set(p.liquid);
    if (matByName.mat_barrel_seal_glow) {
      matByName.mat_barrel_seal_glow.color.set(gHex);
      setDayEmissive(matByName.mat_barrel_seal_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_barrel_seal_glow, gHex, 1.35);
    }
  });

  // 1. Primary Hollow-Topped Coopered Barrel Body
  const bodySegs = lodSeg(24, 16);
  const bodyProfile = [[0, 0], [L.rBottom - 0.012 * S, 0], [L.rBottom, 0.012 * S]];
  const profileSteps = 12;
  for (let i = 1; i < profileSteps; i++) {
    const y = (i / profileSteps) * L.H;
    bodyProfile.push([evalBarrelRadius(y), y]);
  }
  const rInnerTop = L.rTop - L.wallThick;
  const rInnerFloor = Math.max(0.08 * S, rInnerTop - 0.012 * S);
  bodyProfile.push(
    [L.rTop, L.H - 0.008 * S],
    [L.rTop - 0.008 * S, L.H],
    [rInnerTop + 0.008 * S, L.H],
    [rInnerTop, L.H - 0.010 * S],
    [rInnerTop, L.lidDeckY],
    [rInnerFloor, L.cavityFloorY + 0.008 * S],
    [rInnerFloor - 0.010 * S, L.cavityFloorY],
    [0, L.cavityFloorY]
  );
  const bodyGeo = makeLatheProfile(bodyProfile, bodySegs, null, 34);
  const bodyMesh = markNamedPart(makeMesh('barrel_body', bodyGeo, matWood));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 1b. Sculpted Coopered Wood Stave Battens (Vertical Plank Relief)
  const staveCount = 12;
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2 + 0.13;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const pts = [];
    const radii = [];
    const jitter = (rand() - 0.5) * 0.003 * S;
    for (let k = 0; k <= 8; k++) {
      const t = k / 8;
      const y = 0.018 * S + t * (L.H - 0.036 * S);
      const rSurf = evalBarrelRadius(y) - 0.003 * S + jitter;
      pts.push([cosA * rSurf, y, sinA * rSurf]);
      radii.push(0.014 * S + Math.sin(t * Math.PI) * 0.004 * S);
    }
    const staveGeo = makeTaperedTube(pts, radii, 8, 5, {
      profile: 'd_trim',
      aspect: 0.65,
      normalHint: [cosA, 0, sinA]
    });
    const staveMesh = makeMesh(`barrel_stave_${i + 1}`, staveGeo, i % 3 === 0 ? matWoodDark : matWood);
    animGroup.add(staveMesh);
    staveGeo.dispose();
  }

  // 2. Forged Iron Hoops, Overlap Seam Clasps & Chunky Domed Rivets
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.hoopH + 0.008 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const hoopFracMin = 0.11;
  const hoopFracMax = 0.87;
  for (let i = 0; i < L.hoopCount; i++) {
    const frac = L.hoopCount === 1 ? 0.5 : hoopFracMin + (i / (L.hoopCount - 1)) * (hoopFracMax - hoopFracMin);
    const yC = frac * L.H;
    const yBot = yC - L.hoopH * 0.5;
    const yTop = yC + L.hoopH * 0.5;
    const rBotWood = evalBarrelRadius(yBot);
    const rTopWood = evalBarrelRadius(yTop);
    const rBotIn = rBotWood - 0.008 * S;
    const rTopIn = rTopWood - 0.008 * S;
    const rBotOut = rBotWood + L.hoopThick;
    const rTopOut = rTopWood + L.hoopThick;
    const b = 0.005 * S;

    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rBotIn, yBot],
      [rBotOut - b, yBot],
      [rBotOut, yBot + b],
      [rTopOut, yTop - b],
      [rTopOut - b, yTop],
      [rTopIn, yTop],
      [rBotIn, yBot]
    ], bodySegs, null, 28));
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${i + 1}`, hoopGeo, matIron));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rMidOut = (rBotOut + rTopOut) * 0.5;
    const claspAng = i % 2 === 0 ? Math.PI * 0.72 : -Math.PI * 0.72;
    const clasp = makeMesh(`barrel_hoop_clasp_${i + 1}`, claspGeo, matIron);
    clasp.position.set(Math.sin(claspAng) * (rMidOut - 0.002 * S), yC, Math.cos(claspAng) * (rMidOut - 0.002 * S));
    clasp.rotation.y = claspAng;
    animGroup.add(clasp);

    for (let rIdx = 0; rIdx < 4; rIdx++) {
      const rAng = claspAng + rIdx * (Math.PI * 0.5);
      const rivet = makeMesh(`barrel_hoop_${i + 1}_rivet_${rIdx + 1}`, rivetGeo, matBrass);
      rivet.position.set(
        Math.sin(rAng) * (rMidOut + 0.004 * S),
        yC,
        Math.cos(rAng) * (rMidOut + 0.004 * S)
      );
      animGroup.add(rivet);
    }
  }
  claspGeo.dispose();

  // 3. Side Forged Carry Handles
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.095 * S, 0.088 * S, 0.007 * S, 1, 2.8));
  const handleRingGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 16);
  const handleY = L.H * 0.54;
  const rHandleSide = evalBarrelRadius(handleY);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = markNamedPart(makeMesh(`barrel_handle_plate_${tag}`, handlePlateGeo, matIron));
    plate.position.set(sx * (rHandleSide + 0.004 * S), handleY, 0);
    animGroup.add(plate);

    const ring = makeMesh(`barrel_handle_ring_${tag}`, handleRingGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.x = sx * 0.14;
    ring.position.set(sx * (rHandleSide + 0.024 * S), handleY - 0.032 * S, 0);
    animGroup.add(ring);

    for (const sz of [-1, 1]) {
      const hRivet = makeMesh(`barrel_handle_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      hRivet.position.set(sx * (rHandleSide + 0.016 * S), handleY + 0.024 * S, sz * 0.024 * S);
      animGroup.add(hRivet);
    }
  }
  handlePlateGeo.dispose();
  handleRingGeo.dispose();

  // 4. Front Bung Collar & Glowing Wax/Rune Seal + Stamped Cooperage Crest Decal
  const bungY = L.H * 0.68;
  const rBungZ = evalBarrelRadius(bungY);
  const bungCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S], [0.044 * S, -0.018 * S], [0.048 * S, 0.006 * S],
    [0.036 * S, 0.022 * S], [0.024 * S, 0.022 * S], [0, 0.016 * S]
  ], 12, null, 30));
  const bungCollar = markNamedPart(makeMesh('barrel_front_bung', bungCollarGeo, matBrass));
  bungCollar.rotation.x = Math.PI * 0.5;
  bungCollar.position.set(0, bungY, rBungZ - 0.004 * S);
  animGroup.add(bungCollar);
  bungCollarGeo.dispose();

  const bungGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const bungSeal = markNamedPart(makeMesh('barrel_front_seal_gem', bungGemGeo, matGlow, false));
  bungSeal.position.set(0, bungY, rBungZ + 0.024 * S);
  bungSeal.scale.set(1.0, 1.0, 0.58);
  animGroup.add(bungSeal);
  bungGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_barrel_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#3B2514';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALE', cx, cy - 12, rad * 1.35);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('EST. 1420', cx, cy + 34, rad * 1.3);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.58, metalness: 0.08 });
  mountSurfaceDecal('barrel_front_crest', bodyMesh, matCrestDecal, [0.22 * S, 0.22 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5. Optional Front Cast-Brass Tap Spigot + Interactive Tap Lever Pivot
  if (L.hasSpigot) {
    const rSpigotZ = evalBarrelRadius(L.spigotY);
    const flangePts = [];
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
      flangePts.push([Math.cos(a) * 0.052 * S, Math.sin(a) * 0.052 * S]);
    }
    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts, 0.024 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
    }));
    const flangeMesh = markNamedPart(makeMesh('spigot_flange', flangeGeo, matIron));
    flangeMesh.position.set(0, L.spigotY, rSpigotZ + 0.002 * S);
    animGroup.add(flangeMesh);
    flangeGeo.dispose();

    const spigotBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.015 * S], [0.028 * S, -0.015 * S], [0.026 * S, 0.028 * S],
      [0.032 * S, 0.044 * S], [0.032 * S, 0.068 * S], [0.022 * S, 0.088 * S],
      [0.018 * S, 0.118 * S], [0, 0.122 * S]
    ], 14, null, 30));
    const spigotBody = markNamedPart(makeMesh('spigot_body', spigotBodyGeo, matBrass));
    spigotBody.rotation.x = Math.PI * 0.5;
    spigotBody.position.set(0, L.spigotY, rSpigotZ + 0.006 * S);
    animGroup.add(spigotBody);
    spigotBodyGeo.dispose();

    const spoutGeo = makeTaperedTube(
      [[0, 0.006 * S, 0.095 * S], [0, -0.016 * S, 0.104 * S], [0, -0.052 * S, 0.106 * S]],
      [0.018 * S, 0.015 * S, 0.012 * S],
      8, 10, { capEnds: true }
    );
    const spoutMesh = makeMesh('spigot_spout', spoutGeo, matBrass);
    spoutMesh.position.set(0, L.spigotY, rSpigotZ + 0.006 * S);
    animGroup.add(spoutMesh);
    spoutGeo.dispose();

    const tapPivot = markNamedPart(mountPivotAtLocal('tap_lever_pivot', animGroup, [0, L.spigotY + 0.034 * S, rSpigotZ + 0.062 * S], {
      role: 'valve_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-90, 0] }
    }));
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.012 * S], [0.012 * S, -0.012 * S], [0.010 * S, 0.032 * S], [0.015 * S, 0.040 * S], [0, 0.042 * S]
    ], 10, null, 28));
    const stemMesh = makeMesh('spigot_tap_stem', stemGeo, matBrass);
    tapPivot.add(stemMesh);
    stemGeo.dispose();

    const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.016 * S, 0.018 * S, 0.006 * S, 1, 2.6));
    const handleBar = makeMesh('spigot_tap_handle', handleBarGeo, matBrass);
    handleBar.position.set(0, 0.036 * S, 0);
    tapPivot.add(handleBar);
    handleBarGeo.dispose();
  }

  // 6. Recessed Interior Brew Surface & Foam Accents (Visible When Lid Opens)
  const rLiquid = rInnerFloor - 0.004 * S;
  const liquidGeo = makeLatheProfile([
    [0, -0.012 * S], [rLiquid, -0.012 * S], [rLiquid, 0.004 * S],
    [rLiquid - 0.018 * S, 0.008 * S], [0, 0.005 * S]
  ], bodySegs, null, 34);
  const liquidMesh = markNamedPart(makeMesh('barrel_interior_liquid', liquidGeo, matLiquid));
  liquidMesh.position.set(0, L.cavityFloorY + 0.095 * S, 0);
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  const foamGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 2.8, scaleX: 1.3, scaleY: 0.45, scaleZ: 1.1, seed: 11 });
  for (const [fIdx, fx, fz, fScale] of [[1, -0.055, 0.045, 1.0], [2, 0.068, -0.032, 0.82]]) {
    const foam = makeMesh(`barrel_interior_foam_${fIdx}`, foamGeo, matBrass, false);
    foam.position.set(fx * S, L.cavityFloorY + 0.102 * S, fz * S);
    foam.scale.setScalar(fScale);
    animGroup.add(foam);
  }
  foamGeo.dispose();

  // 7. Rear Forged Iron Strap Hinges & Knuckles (Back-3/4 Polish)
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.115 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const knuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.048 * S, 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * 0.095 * S;
    const strap = makeMesh(`barrel_rear_hinge_${tag}`, rearStrapGeo, matIron);
    strap.position.set(hx, L.H - 0.065 * S, -(L.rTop + 0.006 * S));
    animGroup.add(strap);

    const knuckle = makeMesh(`barrel_hinge_knuckle_${tag}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  rearStrapGeo.dispose();
  knuckleGeo.dispose();

  // 8. Hinged Coopered Top Lid (Zeroed Rest Pose on lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-98, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidDiskGeo = makeLatheProfile([
    [0, -L.lidThick * 0.5],
    [L.rLid - 0.008 * S, -L.lidThick * 0.5],
    [L.rLid, -L.lidThick * 0.5 + 0.008 * S],
    [L.rLid, L.lidThick * 0.5 - 0.008 * S],
    [L.rLid - 0.010 * S, L.lidThick * 0.5],
    [0, L.lidThick * 0.5 + 0.004 * S]
  ], bodySegs, null, 30);
  const lidDisk = markNamedPart(makeMesh('barrel_lid', lidDiskGeo, matWood));
  lidDisk.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDisk);
  lidDiskGeo.dispose();

  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rLid * 1.46, 0.018 * S, 0.044 * S, 0.005 * S, 1, 2.8));
  for (const [bIdx, bz] of [[1, -0.092 * S], [2, 0.092 * S]]) {
    const batten = makeMesh(`barrel_lid_batten_${bIdx}`, battenGeo, matWoodDark);
    batten.position.set(0, L.lidThick * 0.5 + 0.006 * S, lidCenterZ + bz);
    lidOffset.add(batten);
  }
  battenGeo.dispose();

  const lidPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.014 * S, 0.066 * S, 0.006 * S, 1, 2.8));
  const lidPlate = makeMesh('barrel_lid_lift_plate', lidPlateGeo, matIron);
  lidPlate.position.set(0, L.lidThick * 0.5 + 0.006 * S, lidCenterZ);
  lidOffset.add(lidPlate);
  lidPlateGeo.dispose();

  const lidRingGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14);
  const lidRing = markNamedPart(makeMesh('barrel_lid_ring', lidRingGeo, matBrass));
  lidRing.rotation.x = Math.PI * 0.5 - 0.25;
  lidRing.position.set(0, L.lidThick * 0.5 + 0.020 * S, lidCenterZ + 0.022 * S);
  lidOffset.add(lidRing);
  lidRingGeo.dispose();

  const lidLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.020 * S, 0.056 * S, 0.005 * S, 1, 2.8));
  const lidLatch = makeMesh('barrel_lid_front_latch', lidLatchGeo, matIron);
  lidLatch.position.set(0, L.lidThick * 0.5 + 0.004 * S, lidCenterZ + L.rLid - 0.014 * S);
  lidOffset.add(lidLatch);
  lidLatchGeo.dispose();

  const lidSealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const lidSeal = makeMesh('barrel_lid_seal_gem', lidSealGeo, matGlow, false);
  lidSeal.position.set(0, L.lidThick * 0.5 + 0.018 * S, lidCenterZ + L.rLid - 0.014 * S);
  lidSeal.scale.set(1.0, 0.55, 1.0);
  lidOffset.add(lidSeal);
  lidSealGeo.dispose();

  rivetGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.11 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick * 0.5 + 0.024 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_barrel_body',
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
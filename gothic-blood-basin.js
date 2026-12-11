// Asset: gothic_blood_basin | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted octagonal gothic stone font with flying buttresses, iron claws, crimson basin, optional rear arch crest & ritual candles
// Rig: static_diorama (optional core_pivot for spinning ritual blood crystal) | 4-View Stylized Vinyl-Gothic Polish

export const meta = {
  id: 'gothic_blood_basin',
  name: 'Gothic Blood Basin',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ritual_altar', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'gothic', 'basin', 'ritual', 'altar', 'blood', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the crimson basin surface for floating relics or ritual VFX',
    top_stack: 'Upper focal point above the basin rim or gothic crest',
    slot_1: 'Left basin rim ledge for small ritual offerings or vials',
    slot_2: 'Right basin rim ledge for small ritual offerings or vials'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_crimson',
      options: ['obsidian_crimson', 'cathedral_ash', 'gilded_sanguine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.68,
      step: 0.02
    },
    hasGothicCrest: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    candleCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 0,
      max: 4,
      step: 2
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
      label: 'Obsidian Ritual Basin',
      values: { colorway: 'obsidian_crimson', accentColor: '', basinRadius: 0.54, hasGothicCrest: true, candleCount: 4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Font',
      values: { colorway: 'cathedral_ash', accentColor: '', basinRadius: 0.42, hasGothicCrest: false, candleCount: 0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Sanguine Altar',
      values: { colorway: 'gilded_sanguine', accentColor: '', basinRadius: 0.66, hasGothicCrest: true, candleCount: 4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Blood Rite',
      values: { colorway: 'obsidian_crimson', accentColor: '#FF2A55', basinRadius: 0.56, hasGothicCrest: true, candleCount: 4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Candlelit Font',
      values: { colorway: 'cathedral_ash', accentColor: '#00E5FF', basinRadius: 0.60, hasGothicCrest: false, candleCount: 2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_iron_brazier',
    'sacrificial_ritual_dagger',
    'stone_crypt_sarcophagus',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_crimson', 'cathedral_ash', 'gilded_sanguine'], 'obsidian_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinRadius = clamp(options.basinRadius, 0.42, 0.68, 0.54);
  const hasGothicCrest = options.hasGothicCrest !== undefined ? Boolean(options.hasGothicCrest) : true;
  const candleCount = clampInt(options.candleCount, 0, 4, 4);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinRadius, hasGothicCrest, candleCount, nightMode, scale: scaleVal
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
    obsidian_crimson: { stone: '#3D424E', trim: '#5B6272', iron: '#2A2F38', brass: '#B88940', blood: '#7A0A1B', wax: '#EDE2CE', glow: '#FF2A55', flame: '#FF9E2C' },
    cathedral_ash:    { stone: '#6D7480', trim: '#8F96A3', iron: '#353C47', brass: '#C79B50', blood: '#8A0F24', wax: '#F2E9D8', glow: '#FF3B6B', flame: '#FFAE42' },
    gilded_sanguine:  { stone: '#4B444E', trim: '#736878', iron: '#322B35', brass: '#DCA84A', blood: '#8E081C', wax: '#F5EBD6', glow: '#FF3355', flame: '#FFA630' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBasin = basinRadius * S;
  const plinthBotH = 0.095 * S;
  const plinthTopH = 0.085 * S;
  const plinthY = plinthBotH + plinthTopH;
  const rPlinthBot = rBasin * 0.92;
  const rPlinthTop = rBasin * 0.74;
  const pedestalH = 0.56 * S;
  const rPedestalBase = rBasin * 0.44;
  const rPedestalWaist = rBasin * 0.30;
  const rPedestalCap = rBasin * 0.48;
  const bowlBotY = plinthY + pedestalH - 0.025 * S;
  const bowlH = 0.34 * S;
  const bowlTopY = bowlBotY + bowlH;
  const rRimInner = rBasin * 0.80;
  const rRimMid = rBasin * 0.90;
  const poolSurfaceY = bowlTopY - 0.055 * S;
  const rPool = rRimInner * 0.97;
  const crestH = 0.52 * S;
  const crestTopY = bowlTopY + crestH;
  const smoothN = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, rBasin, plinthBotH, plinthTopH, plinthY, rPlinthBot, rPlinthTop,
    pedestalH, rPedestalBase, rPedestalWaist, rPedestalCap,
    bowlBotY, bowlH, bowlTopY, rRimInner, rRimMid, poolSurfaceY, rPool,
    crestH, crestTopY, smoothN,
    hasGothicCrest: hasGothicCrest ? 1 : 0,
    candleCount
  });

  const matStone = makeMat('mat_basin_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneTrim = makeMat('mat_basin_stone_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_basin_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_basin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWax = makeMat('mat_basin_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.46, metalness: 0.02
  });
  const matBlood = makeMat('mat_basin_blood', 'primary_surface', {
    color: pal.blood, roughness: 0.09, metalness: 0.14,
    clearcoat: 0.75, clearcoatRoughness: 0.08,
    emissive: pal.blood, emissiveIntensity: nightMode ? 0.22 : 0.04,
    dayEmissive: pal.blood, dayEmissiveIntensity: 0.04,
    nightEmissive: pal.blood, nightEmissiveIntensity: 0.22
  });
  const matCrystal = makeMat('mat_basin_crystal', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_basin_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.14, metalness: 0.04,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.35,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.55
  });

  const matFrontSigil = makeCanvasDecal('mat_basin_front_sigil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262A34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B88940';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#FF2A55';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w * 0.76, h * 0.52);
    ctx2d.lineTo(w * 0.5, h - 28);
    ctx2d.lineTo(w * 0.24, h * 0.52);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF2A55';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.52, 18, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.42, metalness: 0.22,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matPoolRune = makeCanvasDecal('mat_basin_pool_rune', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * w * 0.42);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    for (let i = 0; i <= 4; i++) {
      const a = (i / 4) * Math.PI * 2 - Math.PI / 2;
      const px = cx + Math.cos(a) * w * 0.24;
      const py = cy + Math.sin(a) * w * 0.24;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_basin_stone) matByName.mat_basin_stone.color.set(p.stone);
    if (matByName.mat_basin_stone_trim) matByName.mat_basin_stone_trim.color.set(p.trim);
    if (matByName.mat_basin_iron) matByName.mat_basin_iron.color.set(p.iron);
    if (matByName.mat_basin_brass) matByName.mat_basin_brass.color.set(p.brass);
    if (matByName.mat_basin_wax) matByName.mat_basin_wax.color.set(p.wax);
    if (matByName.mat_basin_blood) {
      matByName.mat_basin_blood.color.set(p.blood);
      setDayEmissive(matByName.mat_basin_blood, p.blood, 0.04);
      setNightEmissive(matByName.mat_basin_blood, p.blood, 0.22);
    }
    if (matByName.mat_basin_crystal) {
      matByName.mat_basin_crystal.color.set(gHex);
      setDayEmissive(matByName.mat_basin_crystal, gHex, 0.24);
      setNightEmissive(matByName.mat_basin_crystal, gHex, 1.45);
    }
    if (matByName.mat_basin_flame) {
      matByName.mat_basin_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_basin_flame, p.flame, 0.35);
      setNightEmissive(matByName.mat_basin_flame, p.flame, 1.55);
    }
    if (matByName.mat_basin_front_sigil) {
      setDayEmissive(matByName.mat_basin_front_sigil, gHex, 0.12);
      setNightEmissive(matByName.mat_basin_front_sigil, gHex, 0.85);
    }
    if (matByName.mat_basin_pool_rune) {
      setDayEmissive(matByName.mat_basin_pool_rune, gHex, 0.18);
      setNightEmissive(matByName.mat_basin_pool_rune, gHex, 1.25);
    }
  });

  // ---- Primary Massing: Stepped Octagonal Plinth, Pedestal & Hollow Chalice Bowl ----
  const plinthBotGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthBotH * 0.72],
    [L.rPlinthBot * 0.94, L.plinthBotH],
    [0, L.plinthBotH]
  ], 8)));
  const plinthBotMesh = markNamedPart(makeMesh('basin_plinth_lower', plinthBotGeo, matStone));
  plinthBotMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthBotMesh);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthBotH - 0.012 * S],
    [L.rPlinthTop, L.plinthBotH - 0.012 * S],
    [L.rPlinthTop, L.plinthY - 0.018 * S],
    [L.rPlinthTop * 0.90, L.plinthY],
    [0, L.plinthY]
  ], 8)));
  const plinthTopMesh = markNamedPart(makeMesh('basin_plinth_upper', plinthTopGeo, matStoneTrim));
  plinthTopMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthTopMesh);
  plinthTopGeo.dispose();

  const pedSeg = lodSeg(12, 8);
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthY - 0.015 * S],
    [L.rPedestalBase, L.plinthY - 0.015 * S],
    [L.rPedestalBase * 1.04, L.plinthY + 0.055 * S],
    [L.rPedestalWaist * 1.08, L.plinthY + L.pedestalH * 0.24],
    [L.rPedestalWaist, L.plinthY + L.pedestalH * 0.50],
    [L.rPedestalWaist * 1.12, L.plinthY + L.pedestalH * 0.76],
    [L.rPedestalCap * 0.94, L.plinthY + L.pedestalH * 0.90],
    [L.rPedestalCap, L.plinthY + L.pedestalH],
    [0, L.plinthY + L.pedestalH]
  ], pedSeg));
  const pedMesh = markNamedPart(makeMesh('basin_pedestal', pedGeo, matStone));
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const bowlSeg = lodSeg(16, 12);
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bowlBotY],
    [L.rPedestalCap * 0.88, L.bowlBotY],
    [L.rBasin * 0.62, L.bowlBotY + L.bowlH * 0.16],
    [L.rBasin * 0.84, L.bowlBotY + L.bowlH * 0.42],
    [L.rBasin * 0.96, L.bowlBotY + L.bowlH * 0.70],
    [L.rBasin * 1.02, L.bowlBotY + L.bowlH * 0.88],
    [L.rBasin, L.bowlTopY],
    [L.rRimInner, L.bowlTopY],
    [L.rRimInner * 0.96, L.bowlTopY - 0.065 * S],
    [L.rRimInner * 0.78, L.bowlBotY + L.bowlH * 0.36],
    [L.rRimInner * 0.42, L.bowlBotY + L.bowlH * 0.22],
    [0, L.bowlBotY + L.bowlH * 0.20]
  ], bowlSeg));
  const bowlMesh = markNamedPart(makeMesh('basin_bowl', bowlGeo, matStone));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const poolGeo = makeLatheProfile([
    [0, L.poolSurfaceY - 0.035 * S],
    [L.rPool * 0.95, L.poolSurfaceY - 0.035 * S],
    [L.rPool, L.poolSurfaceY - 0.006 * S],
    [L.rPool * 0.94, L.poolSurfaceY],
    [0, L.poolSurfaceY + 0.003 * S]
  ], bowlSeg);
  const poolMesh = markNamedPart(makeMesh('basin_blood_pool', poolGeo, matBlood, false));
  animGroup.add(poolMesh);
  poolGeo.dispose();

  const rippleMesh = makeMesh(
    'basin_pool_ripple',
    new THREE.TorusGeometry(L.rPool * 0.56, 0.0055 * S, 6, lodSeg(18, 12)),
    matBlood,
    false
  );
  rippleMesh.rotation.x = Math.PI / 2;
  rippleMesh.position.set(0, L.poolSurfaceY + 0.002 * S, 0);
  animGroup.add(rippleMesh);

  mountSurfaceDecal('basin_pool_rune', poolMesh, matPoolRune, [L.rPool * 1.56, L.rPool * 1.56], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- Secondary Massing: 4 Diagonal Flying Buttresses, 4 Cardinal Relief Tablets & Iron Rim ----
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [L.rPlinthTop * 0.62, 0],
    [L.rPlinthTop * 0.58, L.pedestalH * 0.16],
    [L.rPlinthTop * 0.36, L.pedestalH * 0.46],
    [L.rBasin * 0.46, L.pedestalH * 0.88],
    [L.rBasin * 0.40, L.pedestalH + 0.045 * S],
    [0, L.pedestalH + 0.045 * S]
  ], 0.085 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }));

  const buttressCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.048 * S, 0.14 * S, 0.010 * S, 2, L.smoothN));

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const buttress = makeMesh(`basin_buttress_${i}`, buttressGeo, matStoneTrim);
    buttress.position.set(Math.sin(ang) * (L.rPedestalWaist * 0.52), L.plinthY - 0.012 * S, Math.cos(ang) * (L.rPedestalWaist * 0.52));
    buttress.rotation.y = ang;
    animGroup.add(buttress);

    const capDist = L.rPlinthTop * 0.72;
    const cap = makeMesh(`basin_buttress_cap_${i}`, buttressCapGeo, matIron);
    cap.position.set(Math.sin(ang) * capDist, L.plinthY + L.pedestalH * 0.16, Math.cos(ang) * capDist);
    cap.rotation.y = ang;
    animGroup.add(cap);
  }
  buttressGeo.dispose();
  buttressCapGeo.dispose();

  const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.24 * S, 0.042 * S, 0.010 * S, 2, L.smoothN));
  const ringGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 14);
  let frontTabletMesh = null;

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const rTab = L.rPedestalWaist + 0.028 * S;
    const tab = makeMesh(`basin_tablet_${i}`, tabletGeo, matStoneTrim);
    tab.position.set(Math.sin(ang) * rTab, L.plinthY + L.pedestalH * 0.50, Math.cos(ang) * rTab);
    tab.rotation.y = ang;
    animGroup.add(tab);
    if (i === 0) frontTabletMesh = tab;

    const ring = makeMesh(`basin_handle_ring_${i}`, ringGeo, matIron);
    ring.position.set(Math.sin(ang) * (rTab + 0.026 * S), L.plinthY + L.pedestalH * 0.24, Math.cos(ang) * (rTab + 0.026 * S));
    ring.rotation.y = ang;
    animGroup.add(ring);
  }
  tabletGeo.dispose();
  ringGeo.dispose();

  if (frontTabletMesh) {
    mountSurfaceDecal('basin_front_sigil', frontTabletMesh, matFrontSigil, [0.145 * S, 0.185 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // Wrought-iron rim collar, 8 gothic claws, 8 chunky rivets, and 4 cardinal spouts
  const rimCollarMesh = markNamedPart(makeMesh(
    'basin_iron_rim',
    new THREE.TorusGeometry(L.rBasin * 1.005, 0.026 * S, 8, lodSeg(24, 16)),
    matIron
  ));
  rimCollarMesh.rotation.x = Math.PI / 2;
  rimCollarMesh.position.set(0, L.bowlTopY - 0.036 * S, 0);
  animGroup.add(rimCollarMesh);

  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.022 * S, -0.075 * S],
    [0.022 * S, -0.075 * S],
    [0.026 * S, 0.025 * S],
    [0, 0.075 * S],
    [-0.026 * S, 0.025 * S]
  ], 0.034 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const claw = makeMesh(`basin_rim_claw_${i}`, clawGeo, matIron);
    claw.position.set(Math.sin(ang) * (L.rBasin * 1.01), L.bowlTopY - 0.010 * S, Math.cos(ang) * (L.rBasin * 1.01));
    claw.rotation.y = ang;
    animGroup.add(claw);

    const rivet = makeMesh(`basin_rivet_${i}`, rivetGeo, matBrass);
    rivet.position.set(Math.sin(ang) * (L.rBasin * 1.028), L.bowlTopY - 0.036 * S, Math.cos(ang) * (L.rBasin * 1.028));
    animGroup.add(rivet);
  }
  clawGeo.dispose();
  rivetGeo.dispose();

  const spoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.078 * S, 0.125 * S, 0.014 * S, 2, L.smoothN, 0.86));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const spout = makeMesh(`basin_spout_${i}`, spoutGeo, matBrass);
    spout.position.set(Math.sin(ang) * (L.rBasin * 0.99), L.bowlTopY - 0.055 * S, Math.cos(ang) * (L.rBasin * 0.99));
    spout.rotation.y = ang;
    animGroup.add(spout);
  }
  spoutGeo.dispose();

  // ---- Optional Structure 1: Rear Wrought-Iron Gothic Arch Crest & Spinning Ritual Core ----
  if (hasGothicCrest) {
    const crestZ = -L.rRimMid;
    const archPts = [
      [-L.rBasin * 0.56, L.bowlTopY - 0.025 * S, crestZ],
      [-L.rBasin * 0.50, L.bowlTopY + L.crestH * 0.42, crestZ - 0.03 * S],
      [-L.rBasin * 0.28, L.bowlTopY + L.crestH * 0.80, crestZ - 0.05 * S],
      [0, L.crestTopY, crestZ - 0.06 * S],
      [L.rBasin * 0.28, L.bowlTopY + L.crestH * 0.80, crestZ - 0.05 * S],
      [L.rBasin * 0.50, L.bowlTopY + L.crestH * 0.42, crestZ - 0.03 * S],
      [L.rBasin * 0.56, L.bowlTopY - 0.025 * S, crestZ]
    ];
    const archGeo = makeTaperedTube(archPts, [0.026 * S, 0.024 * S, 0.022 * S, 0.028 * S, 0.022 * S, 0.024 * S, 0.026 * S], lodSeg(20, 14), 8);
    const archMesh = markNamedPart(makeMesh('basin_gothic_arch', archGeo, matIron));
    animGroup.add(archMesh);
    archGeo.dispose();

    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [0.032 * S, 0.025 * S],
      [0.018 * S, 0.08 * S],
      [0, 0.16 * S]
    ], 6)));
    const spire = makeMesh('basin_arch_finial', spireGeo, matBrass);
    spire.position.set(0, L.crestTopY - 0.015 * S, crestZ - 0.06 * S);
    animGroup.add(spire);
    spireGeo.dispose();

    const coreY = L.bowlTopY + L.crestH * 0.50;
    const coreZ = crestZ - 0.035 * S;
    makeStrutBetween('basin_crest_strut_l', [-L.rBasin * 0.44, L.bowlTopY + L.crestH * 0.48, crestZ - 0.032 * S], [-0.07 * S, coreY, coreZ], 0.013 * S, matBrass, { embed: 0.015 * S, parent: animGroup });
    makeStrutBetween('basin_crest_strut_r', [L.rBasin * 0.44, L.bowlTopY + L.crestH * 0.48, crestZ - 0.032 * S], [0.07 * S, coreY, coreZ], 0.013 * S, matBrass, { embed: 0.015 * S, parent: animGroup });
    makeStrutBetween('basin_crest_strut_top', [0, L.crestTopY - 0.02 * S, crestZ - 0.055 * S], [0, coreY + 0.095 * S, coreZ], 0.012 * S, matBrass, { embed: 0.015 * S, parent: animGroup });

    const haloRing = makeMesh('basin_core_halo', new THREE.TorusGeometry(0.105 * S, 0.014 * S, 8, 18), matBrass);
    haloRing.position.set(0, coreY, coreZ);
    animGroup.add(haloRing);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, coreZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 14, spinAxis: 'y' }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.078 * S],
      [0.048 * S, 0],
      [0, 0.088 * S]
    ], 6)));
    const crystalMesh = markNamedPart(makeMesh('basin_ritual_crystal', crystalGeo, matCrystal, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();
  }

  // ---- Optional Structure 2: Rim Ritual Candles (0, 2, or 4) ----
  if (candleCount > 0) {
    const candleAngles = candleCount >= 4
      ? [Math.PI * 0.22, -Math.PI * 0.22, Math.PI * 0.72, -Math.PI * 0.72]
      : [Math.PI * 0.25, -Math.PI * 0.25];
    const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.012 * S],
      [0.048 * S, -0.012 * S],
      [0.058 * S, 0.016 * S],
      [0.046 * S, 0.018 * S],
      [0, 0.008 * S]
    ], 10));
    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.015 * S, 0.018 * S],
      [0.011 * S, 0.042 * S],
      [0, 0.064 * S]
    ], 8);

    candleAngles.forEach((ang, idx) => {
      const cx = Math.sin(ang) * L.rRimMid;
      const cz = Math.cos(ang) * L.rRimMid;
      const tiltX = (rand() - 0.5) * 0.05;
      const tiltZ = (rand() - 0.5) * 0.05;
      const cH = (0.095 + (idx % 2) * 0.032) * S;

      const saucer = makeMesh(`basin_candle_saucer_${idx}`, saucerGeo, matIron);
      saucer.position.set(cx, L.bowlTopY, cz);
      animGroup.add(saucer);

      const candleGeo = makeLatheProfile([
        [0, 0],
        [0.028 * S, 0],
        [0.027 * S, cH * 0.85],
        [0.022 * S, cH],
        [0, cH]
      ], 10);
      const candle = makeMesh(`basin_candle_${idx}`, candleGeo, matWax);
      candle.position.set(cx, L.bowlTopY + 0.004 * S, cz);
      candle.rotation.set(tiltX, ang, tiltZ);
      animGroup.add(candle);
      candleGeo.dispose();

      const flame = makeMesh(`basin_candle_flame_${idx}`, flameGeo, matFlame, false);
      flame.position.set(cx, L.bowlTopY + cH + 0.002 * S, cz);
      animGroup.add(flame);
    });
    saucerGeo.dispose();
    flameGeo.dispose();
  }

  // ---- Sockets & Analytical Collider ----
  addSocket('interior_socket', animGroup, [0, L.poolSurfaceY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, hasGothicCrest ? L.crestTopY + 0.14 * S : L.bowlTopY, hasGothicCrest ? -L.rRimMid - 0.06 * S : 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rRimMid, L.bowlTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.rRimMid, L.bowlTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_basin_body',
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
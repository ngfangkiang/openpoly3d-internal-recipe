// Asset: heavy_forge_anvil | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized London-pattern heavy blacksmith forge anvil on banded oak stump with forged tools & heated billet.

export const meta = {
  id: 'heavy_forge_anvil',
  name: 'Heavy Forge Anvil',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'crafting_station', 'customizable_colorway', 'heat_glow_state'],
  sceneTags: ['anvil', 'forge', 'blacksmith', 'crafting', 'medieval', 'workshop', 'iron', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of burnished anvil working face for weapons, ingots, or heated blanks',
    slot_1: 'Square hardy hole on anvil heel for swages, hot-cut chisels, or hardy tools',
    slot_2: 'Tapered horn tip anchor for impact sparks or horseshoe bending'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron',
      options: ['cast_iron', 'dwarven_bronze', 'runic_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    anvilLength: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.18,
      step: 0.02
    },
    hasSideTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasEmberBillet: {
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
      label: 'Master Blacksmith Anvil',
      values: { colorway: 'cast_iron', accentColor: '', anvilLength: 0.96, hasSideTools: true, hasEmberBillet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Field Anvil',
      values: { colorway: 'cast_iron', accentColor: '', anvilLength: 0.78, hasSideTools: false, hasEmberBillet: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Dwarven Guild Anvil',
      values: { colorway: 'dwarven_bronze', accentColor: '', anvilLength: 1.18, hasSideTools: true, hasEmberBillet: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Runic Forge Night',
      values: { colorway: 'runic_obsidian', accentColor: '#FF6B1A', anvilLength: 1.02, hasSideTools: true, hasEmberBillet: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Workshop Tool Anvil',
      values: { colorway: 'dwarven_bronze', accentColor: '#FF9E2C', anvilLength: 1.08, hasSideTools: true, hasEmberBillet: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'blacksmith_forging_hammer',
    'quench_water_barrel',
    'glowing_coal_forge',
    'iron_ingot_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron', 'dwarven_bronze', 'runic_obsidian'], 'cast_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const anvilLength = clamp(options.anvilLength, 0.78, 1.18, 0.96);
  const hasSideTools = options.hasSideTools !== undefined ? Boolean(options.hasSideTools) : true;
  const hasEmberBillet = options.hasEmberBillet !== undefined ? Boolean(options.hasEmberBillet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, anvilLength, hasSideTools, hasEmberBillet, nightMode, scale: scaleVal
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
    cast_iron:      { wood: '#7C5434', woodTop: '#9F744C', body: '#3C434D', face: '#B6C2CE', band: '#2B313A', brass: '#D4A24C', leather: '#5A3820', ember: '#FF7A1A', plaqueBg: '#272C34' },
    dwarven_bronze: { wood: '#6A4428', woodTop: '#8E623C', body: '#4D433C', face: '#C8B89A', band: '#3B302A', brass: '#E2B24E', leather: '#4D2C1B', ember: '#FF9E2C', plaqueBg: '#362B22' },
    runic_obsidian: { wood: '#4A3A32', woodTop: '#685549', body: '#2B2E38', face: '#9EAAC0', band: '#1E222B', brass: '#C29A52', leather: '#3B2820', ember: '#FF5E1A', plaqueBg: '#1D202A' }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const stumpH = 0.52 * S;
  const rStumpBot = 0.30 * S;
  const rStumpMid = 0.265 * S;
  const rStumpTop = 0.275 * S;
  const stumpTopY = stumpH;

  const totalLen = anvilLength * S;
  const footLen = totalLen * 0.54;
  const footW = 0.25 * S;
  const footH = 0.085 * S;
  const waistLen = totalLen * 0.36;
  const waistW = 0.145 * S;
  const waistH = 0.145 * S;
  const faceLen = totalLen * 0.52;
  const faceW = 0.205 * S;
  const faceH = 0.095 * S;
  const stepLen = totalLen * 0.12;
  const hornLen = totalLen * 0.32;
  const heelLen = totalLen * 0.20;

  const anvilBaseY = stumpTopY - 0.010 * S;
  const waistBotY = anvilBaseY + footH - 0.010 * S;
  const faceBotY = waistBotY + waistH - 0.012 * S;
  const faceTopY = faceBotY + faceH;
  const faceCenterX = -totalLen * 0.04;
  const hornBaseX = faceCenterX + faceLen * 0.5 + stepLen * 0.72;
  const hornTipX = hornBaseX + hornLen;
  const hornTipY = faceTopY - 0.018 * S;
  const heelStartX = faceCenterX - faceLen * 0.5 + 0.012 * S;
  const hardyX = heelStartX - heelLen * 0.36;
  const pritchelX = heelStartX - heelLen * 0.68;

  const rHornBase = 0.064 * S;
  const rRivet = 0.011 * S;
  const rRing = 0.044 * S;
  const smoothness = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, stumpH, rStumpBot, rStumpMid, rStumpTop, stumpTopY,
    totalLen, footLen, footW, footH, waistLen, waistW, waistH,
    faceLen, faceW, faceH, stepLen, hornLen, heelLen,
    anvilBaseY, waistBotY, faceBotY, faceTopY, faceCenterX,
    hornBaseX, hornTipX, hornTipY, heelStartX, hardyX, pritchelX,
    rHornBase, rRivet, rRing, smoothness
  });

  const matStumpWood = makeMat('mat_anvil_stump_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'bark', aoMode: 'warm'
  });
  const matStumpTop = makeMat('mat_anvil_stump_top', 'wood_natural', {
    color: pal.woodTop, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood', aoMode: 'warm'
  });
  const matAnvilBody = makeMat('mat_anvil_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matAnvilFace = makeMat('mat_anvil_face', 'metal_hardware', {
    color: pal.face, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microTexture: true, microKind: 'metal'
  });
  const matIronBand = makeMat('mat_anvil_iron_band', 'secondary_trim', {
    color: pal.band, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_anvil_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_anvil_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matEmber = makeMat('mat_anvil_ember', 'emissive_core', {
    color: emberHex, roughness: 0.28, metalness: 0.16,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.48,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_anvil_stump_wood) matByName.mat_anvil_stump_wood.color.set(p.wood);
    if (matByName.mat_anvil_stump_top) matByName.mat_anvil_stump_top.color.set(p.woodTop);
    if (matByName.mat_anvil_body) matByName.mat_anvil_body.color.set(p.body);
    if (matByName.mat_anvil_face) matByName.mat_anvil_face.color.set(p.face);
    if (matByName.mat_anvil_iron_band) matByName.mat_anvil_iron_band.color.set(p.band);
    if (matByName.mat_anvil_brass) matByName.mat_anvil_brass.color.set(p.brass);
    if (matByName.mat_anvil_leather) matByName.mat_anvil_leather.color.set(p.leather);
    if (matByName.mat_anvil_ember) {
      matByName.mat_anvil_ember.color.set(eHex);
      setDayEmissive(matByName.mat_anvil_ember, eHex, 0.48);
      setNightEmissive(matByName.mat_anvil_ember, eHex, 1.65);
    }
  });

  // ---- 1. HEAVY BANDED OAK STUMP PEDESTAL ----
  const stumpGroup = makeGroup('anvil_stump_group');
  animGroup.add(stumpGroup);

  const stumpGeo = makeLatheProfile([
    [0, 0],
    [L.rStumpBot, 0],
    [L.rStumpBot * 1.015, 0.045 * S],
    [L.rStumpMid * 1.02, L.stumpH * 0.25],
    [L.rStumpMid, L.stumpH * 0.56],
    [L.rStumpTop, L.stumpH * 0.94],
    [L.rStumpTop * 0.95, L.stumpH],
    [0, L.stumpH]
  ], 18, [1.14, 1.0, 0.94], 38);
  const stumpMesh = markNamedPart(makeMesh('oak_stump_body', stumpGeo, matStumpWood));
  stumpGroup.add(stumpMesh);
  stumpGeo.dispose();

  const stumpCapGeo = makeLatheProfile([
    [0, 0],
    [L.rStumpTop * 0.92, 0],
    [L.rStumpTop * 0.90, 0.012 * S],
    [0, 0.012 * S]
  ], 18, [1.14, 1.0, 0.94], 30);
  const stumpCap = makeMesh('oak_stump_top_cap', stumpCapGeo, matStumpTop);
  stumpCap.position.set(0, L.stumpH - 0.004 * S, 0);
  stumpGroup.add(stumpCap);
  stumpCapGeo.dispose();

  const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.068 * S, 0.115 * S, 0.012 * S, 1, L.smoothness, 0.86));
  const wedgeAngles = [Math.PI * 0.22, Math.PI * 0.78, -Math.PI * 0.22, -Math.PI * 0.78];
  for (const [wi, ang] of wedgeAngles.entries()) {
    const wx = Math.cos(ang) * (L.rStumpBot * 1.06);
    const wz = Math.sin(ang) * (L.rStumpBot * 0.89);
    const wedge = makeMesh(`stump_anchor_foot_${wi + 1}`, wedgeGeo, matIronBand);
    wedge.position.set(wx, 0.034 * S, wz);
    wedge.rotation.y = -ang + Math.PI * 0.5;
    stumpGroup.add(wedge);
  }
  wedgeGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const hoopSpecs = [
    { name: 'stump_hoop_lower', y: L.stumpH * 0.22, r: L.rStumpMid * 1.038, h: 0.056 * S },
    { name: 'stump_hoop_upper', y: L.stumpH * 0.80, r: L.rStumpTop * 1.018, h: 0.062 * S }
  ];
  for (const [hi, hs] of hoopSpecs.entries()) {
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [hs.r - 0.012 * S, -hs.h * 0.5],
      [hs.r + 0.010 * S, -hs.h * 0.44],
      [hs.r + 0.013 * S, 0],
      [hs.r + 0.010 * S, hs.h * 0.44],
      [hs.r - 0.012 * S, hs.h * 0.5],
      [hs.r - 0.012 * S, -hs.h * 0.5]
    ], 20, [1.14, 1.0, 0.94], 32));
    const hoopMesh = markNamedPart(makeMesh(hs.name, hoopGeo, matIronBand));
    hoopMesh.position.set(0, hs.y, 0);
    stumpGroup.add(hoopMesh);
    hoopGeo.dispose();

    for (let ri = 0; ri < 6; ri++) {
      const ang = (ri / 6) * Math.PI * 2 + Math.PI / 6;
      const riv = makeMesh(`stump_rivet_${hi + 1}_${ri + 1}`, rivetGeo, matBrass);
      riv.position.set(
        Math.cos(ang) * (hs.r + 0.012 * S) * 1.14,
        hs.y,
        Math.sin(ang) * (hs.r + 0.012 * S) * 0.94
      );
      stumpGroup.add(riv);
    }
  }

  // Front forged guild crest plaque + crisp canvas decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.13 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('forge_guild_plaque', plaqueGeo, matIronBand));
  plaqueMesh.position.set(0, L.stumpH * 0.51, L.rStumpMid * 0.94 + 0.008 * S);
  stumpGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const pRiv = makeMesh(`plaque_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      pRiv.position.set(sx * 0.092 * S, L.stumpH * 0.51 + sy * 0.046 * S, L.rStumpMid * 0.94 + 0.022 * S);
      stumpGroup.add(pRiv);
    }
  }

  const matForgeDecal = makeCanvasDecal('mat_forge_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.34, h * 0.24);
    ctx2d.lineTo(w * 0.66, h * 0.56);
    ctx2d.moveTo(w * 0.66, h * 0.24);
    ctx2d.lineTo(w * 0.34, h * 0.56);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.brass;
    ctx2d.fillRect(w * 0.29, h * 0.19, 26, 14);
    ctx2d.fillRect(w * 0.61, h * 0.19, 26, 14);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#F5E6C8';
    ctx2d.fillText('IRONWORKS', w * 0.5, h * 0.78, w - 34);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });
  mountSurfaceDecal('forge_guild_crest_decal', plaqueMesh, matForgeDecal, [0.185 * S, 0.098 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: stumpGroup
  });

  // Back & side heavy lifting rings (back-3/4 craftsmanship)
  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const liftRingGeo = new THREE.TorusGeometry(L.rRing, 0.011 * S, 8, 16);
  const ringMounts = [
    { name: 'back', x: 0, z: -(L.rStumpMid * 0.94 + 0.006 * S), rotY: 0, ringZ: -0.016 * S, ringX: 0 },
    { name: 'right', x: L.rStumpMid * 1.14 + 0.006 * S, z: 0, rotY: Math.PI * 0.5, ringZ: 0, ringX: 0.016 * S }
  ];
  for (const rm of ringMounts) {
    const stp = makeMesh(`stump_ring_staple_${rm.name}`, stapleGeo, matIronBand);
    stp.position.set(rm.x, L.stumpH * 0.52, rm.z);
    stp.rotation.y = rm.rotY;
    stumpGroup.add(stp);

    const ring = makeMesh(`stump_lift_ring_${rm.name}`, liftRingGeo, matIronBand);
    ring.position.set(rm.x + rm.ringX, L.stumpH * 0.475, rm.z + rm.ringZ);
    ring.rotation.y = rm.rotY;
    ring.rotation.x = rm.rotY === 0 ? -0.18 : 0;
    ring.rotation.z = rm.rotY !== 0 ? 0.18 : 0;
    stumpGroup.add(ring);
  }
  stapleGeo.dispose();
  liftRingGeo.dispose();

  // ---- 2. HEAVY LONDON-PATTERN FORGED ANVIL ----
  const anvilGroup = makeGroup('anvil_head_group');
  animGroup.add(anvilGroup);

  // Stepped arched plinth foot
  const footPts = [
    [-L.footLen * 0.50, 0],
    [-L.footLen * 0.16, 0],
    [-L.footLen * 0.11, L.footH * 0.28],
    [L.footLen * 0.11, L.footH * 0.28],
    [L.footLen * 0.16, 0],
    [L.footLen * 0.50, 0],
    [L.footLen * 0.46, L.footH * 0.56],
    [L.footLen * 0.34, L.footH],
    [-L.footLen * 0.34, L.footH],
    [-L.footLen * 0.46, L.footH * 0.56]
  ];
  const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footPts, L.footW, 0.014 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const footMesh = markNamedPart(makeMesh('anvil_base_foot', footGeo, matAnvilBody));
  footMesh.position.set(L.faceCenterX, L.anvilBaseY, 0);
  anvilGroup.add(footMesh);
  footGeo.dispose();

  // 4 forged iron hold-down staples straddling anvil foot into stump
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = L.faceCenterX + sx * (L.footLen * 0.39);
      const fz = sz * (L.footW * 0.44);
      const strapGeo = makeTaperedTube([
        [fx, L.stumpTopY - 0.032 * S, fz + sz * 0.032 * S],
        [fx, L.anvilBaseY + L.footH * 0.62, fz + sz * 0.022 * S],
        [fx, L.anvilBaseY + L.footH * 0.66, fz - sz * 0.026 * S],
        [fx, L.anvilBaseY + L.footH * 0.22, fz - sz * 0.032 * S]
      ], 0.012 * S, 10, 6, { profile: 'strap', aspect: 1.4, capEnds: true });
      const strapMesh = makeMesh(`anvil_hold_staple_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, strapGeo, matIronBand);
      anvilGroup.add(strapMesh);
      strapGeo.dispose();
    }
  }

  // Sculpted concave hourglass waist
  const waistPts = [
    [-L.waistLen * 0.56, 0],
    [L.waistLen * 0.58, 0],
    [L.waistLen * 0.46, L.waistH * 0.46],
    [L.waistLen * 0.68, L.waistH],
    [-L.waistLen * 0.62, L.waistH],
    [-L.waistLen * 0.44, L.waistH * 0.46]
  ];
  const waistGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(waistPts, L.waistW, 0.016 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const waistMesh = markNamedPart(makeMesh('anvil_waist', waistGeo, matAnvilBody));
  waistMesh.position.set(L.faceCenterX, L.waistBotY, 0);
  anvilGroup.add(waistMesh);
  waistGeo.dispose();

  // Raised side forged rib bosses (+Z and -Z) + recessed glowing forge rune slot
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.waistLen * 0.52, L.waistH * 0.46, 0.024 * S, 0.007 * S, 1, 2.8));
  const runeBarGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.waistLen * 0.28, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.5)));
  for (const sz of [-1, 1]) {
    const boss = makeMesh(`anvil_waist_boss_${sz > 0 ? 'f' : 'b'}`, bossGeo, matIronBand);
    boss.position.set(L.faceCenterX, L.waistBotY + L.waistH * 0.50, sz * (L.waistW * 0.5 + 0.006 * S));
    anvilGroup.add(boss);

    const rune = makeMesh(`anvil_waist_rune_${sz > 0 ? 'f' : 'b'}`, runeBarGeo, matEmber, false);
    rune.position.set(L.faceCenterX, L.waistBotY + L.waistH * 0.50, sz * (L.waistW * 0.5 + 0.016 * S));
    anvilGroup.add(rune);
  }
  bossGeo.dispose();
  runeBarGeo.dispose();

  // Main upper body & hardened burnished steel working face
  const upperBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.faceLen, L.faceH * 0.72, L.faceW * 0.94, 0.016 * S, 2, L.smoothness));
  const upperBody = markNamedPart(makeMesh('anvil_upper_body', upperBodyGeo, matAnvilBody));
  upperBody.position.set(L.faceCenterX, L.faceBotY + L.faceH * 0.36, 0);
  anvilGroup.add(upperBody);
  upperBodyGeo.dispose();

  const facePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.faceLen + 0.016 * S, L.faceH * 0.38, L.faceW, 0.011 * S, 2, 2.2));
  const facePlate = markNamedPart(makeMesh('anvil_work_face', facePlateGeo, matAnvilFace));
  facePlate.position.set(L.faceCenterX, L.faceTopY - L.faceH * 0.19, 0);
  anvilGroup.add(facePlate);
  facePlateGeo.dispose();

  // Cutting table / step shelf between face and horn
  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stepLen + 0.024 * S, L.faceH * 0.72, L.faceW * 0.80, 0.012 * S, 1, 2.5));
  const stepMesh = markNamedPart(makeMesh('anvil_cutting_step', stepGeo, matAnvilBody));
  stepMesh.position.set(L.faceCenterX + L.faceLen * 0.5 + L.stepLen * 0.36, L.faceBotY + L.faceH * 0.38, 0);
  anvilGroup.add(stepMesh);
  stepGeo.dispose();

  // Tapered conical forged horn (bick) pointing +X with subtle upward sweep
  const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube([
    [L.hornBaseX - 0.055 * S, L.faceBotY + L.faceH * 0.44, 0],
    [L.hornBaseX + L.hornLen * 0.18, L.faceBotY + L.faceH * 0.52, 0],
    [L.hornBaseX + L.hornLen * 0.52, L.faceBotY + L.faceH * 0.64, 0],
    [L.hornBaseX + L.hornLen * 0.84, L.faceBotY + L.faceH * 0.74, 0],
    [L.hornTipX, L.hornTipY, 0]
  ], [L.rHornBase * 1.08, L.rHornBase * 0.90, L.rHornBase * 0.62, L.rHornBase * 0.34, 0.014 * S], 18, 14, {
    profile: 'round', capEnds: true
  }));
  const hornMesh = markNamedPart(makeMesh('anvil_horn', hornGeo, matAnvilFace));
  anvilGroup.add(hornMesh);
  hornGeo.dispose();

  // Overhanging tapered heel (-X)
  const heelPts = [
    [-L.heelLen, L.faceH * 0.48],
    [0.024 * S, 0],
    [0.024 * S, L.faceH],
    [-L.heelLen, L.faceH]
  ];
  const heelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(heelPts, L.faceW * 0.92, 0.012 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const heelMesh = markNamedPart(makeMesh('anvil_heel', heelGeo, matAnvilFace));
  heelMesh.position.set(L.heelStartX, L.faceBotY, 0);
  anvilGroup.add(heelMesh);
  heelGeo.dispose();

  // Hardy hole (square) and Pritchel hole (round) on heel top (+Y)
  const hardyRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.010 * S, 0.052 * S, 0.003 * S, 1, 2.4));
  const hardyRim = makeMesh('anvil_hardy_rim', hardyRimGeo, matAnvilBody);
  hardyRim.position.set(L.hardyX, L.faceTopY + 0.002 * S, 0);
  anvilGroup.add(hardyRim);
  hardyRimGeo.dispose();

  const hardyCoreGeo = makeRoundedBox(0.034 * S, 0.012 * S, 0.034 * S, 0.002 * S, 1, 2.2);
  const hardyCore = makeMesh('anvil_hardy_hole', hardyCoreGeo, matIronBand);
  hardyCore.position.set(L.hardyX, L.faceTopY + 0.004 * S, 0);
  anvilGroup.add(hardyCore);
  hardyCoreGeo.dispose();

  const pritchelRimGeo = new THREE.CylinderGeometry(0.020 * S, 0.022 * S, 0.009 * S, 10);
  const pritchelRim = makeMesh('anvil_pritchel_rim', pritchelRimGeo, matAnvilBody);
  pritchelRim.position.set(L.pritchelX, L.faceTopY + 0.002 * S, 0);
  anvilGroup.add(pritchelRim);
  pritchelRimGeo.dispose();

  const pritchelCoreGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.012 * S, 10);
  const pritchelCore = makeMesh('anvil_pritchel_hole', pritchelCoreGeo, matIronBand);
  pritchelCore.position.set(L.pritchelX, L.faceTopY + 0.004 * S, 0);
  anvilGroup.add(pritchelCore);
  pritchelCoreGeo.dispose();

  // ---- 3. OPTIONAL SIDE TOOL RACK, HAMMER & TONGS (hasSideTools) ----
  if (hasSideTools) {
    const toolsGroup = makeGroup('anvil_side_tools_group');
    animGroup.add(toolsGroup);

    // Forged iron tool rack bar mounted on -X side of stump
    const rackX = -(L.rStumpMid * 1.14 + 0.036 * S);
    const rackY = L.stumpH * 0.62;
    const rackBarGeo = makeTaperedTube([
      [rackX + 0.048 * S, rackY, -0.11 * S],
      [rackX, rackY, -0.095 * S],
      [rackX - 0.012 * S, rackY, 0],
      [rackX, rackY, 0.095 * S],
      [rackX + 0.048 * S, rackY, 0.11 * S]
    ], 0.011 * S, 12, 6, { profile: 'strap', aspect: 1.5, capEnds: true });
    const rackBar = markNamedPart(makeMesh('side_tool_rack_bar', rackBarGeo, matIronBand));
    toolsGroup.add(rackBar);
    rackBarGeo.dispose();

    // Hanging cross-peen forging hammer (in -X front rack slot)
    const hamX = rackX - 0.002 * S;
    const hamZ = 0.048 * S;
    const hamGroup = makeGroup('hanging_forge_hammer');
    hamGroup.position.set(hamX, rackY, hamZ);
    hamGroup.rotation.set(0.04, 0.12, -0.05);
    toolsGroup.add(hamGroup);

    const hamHeadPts = [
      [-0.068 * S, -0.024 * S],
      [0.056 * S, -0.026 * S],
      [0.068 * S, -0.018 * S],
      [0.068 * S, 0.018 * S],
      [0.056 * S, 0.026 * S],
      [-0.068 * S, 0.008 * S]
    ];
    const hamHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hamHeadPts, 0.046 * S, 0.006 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
    }));
    const hamHead = markNamedPart(makeMesh('forge_hammer_head', hamHeadGeo, matAnvilFace));
    hamHead.position.set(0, 0.032 * S, 0);
    hamHead.rotation.y = Math.PI * 0.5;
    hamGroup.add(hamHead);
    hamHeadGeo.dispose();

    const hamHandleGeo = makeTaperedTube([
      [0, 0.044 * S, 0],
      [0, -0.06 * S, 0],
      [0, -0.22 * S, 0],
      [0, -0.285 * S, 0]
    ], [0.015 * S, 0.014 * S, 0.017 * S, 0.019 * S], 10, 8, { profile: 'round', capEnds: true });
    const hamHandle = makeMesh('forge_hammer_handle', hamHandleGeo, matStumpTop);
    hamGroup.add(hamHandle);
    hamHandleGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(0.0175 * S, -0.255 * S, -0.155 * S, {
      turns: 4.5, samples: 32, thickness: 0.004 * S, width: 0.015 * S, embed: 0.001 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('forge_hammer_grip_wrap', gripWrapGeo, matLeather);
    hamGroup.add(gripWrap);
    gripWrapGeo.dispose();

    // Hanging blacksmith tongs (in -X rear rack slot)
    const tongsGroup = makeGroup('hanging_forge_tongs');
    tongsGroup.position.set(hamX, rackY, -0.048 * S);
    tongsGroup.rotation.set(-0.04, -0.10, -0.06);
    toolsGroup.add(tongsGroup);

    for (const sSide of [-1, 1]) {
      const tongArmGeo = makeTaperedTube([
        [0, 0.062 * S, sSide * 0.010 * S],
        [0, 0.022 * S, sSide * 0.016 * S],
        [0, -0.010 * S, 0],
        [0, -0.14 * S, -sSide * 0.020 * S],
        [0, -0.27 * S, -sSide * 0.026 * S]
      ], [0.008 * S, 0.009 * S, 0.010 * S, 0.008 * S, 0.007 * S], 12, 6, { profile: 'round', capEnds: true });
      const tongArm = makeMesh(`forge_tongs_arm_${sSide > 0 ? 'l' : 'r'}`, tongArmGeo, matAnvilBody);
      tongsGroup.add(tongArm);
      tongArmGeo.dispose();
    }
    const tongsPin = makeMesh('forge_tongs_pivot_pin', rivetGeo, matBrass);
    tongsPin.position.set(0, -0.010 * S, 0);
    tongsGroup.add(tongsPin);

    // Forged horseshoe hanging on a rear-right brass peg (+X / -Z)
    const pegAng = -Math.PI * 0.34;
    const pegX = Math.cos(pegAng) * (L.rStumpMid * 1.14 + 0.012 * S);
    const pegZ = Math.sin(pegAng) * (L.rStumpMid * 0.94 + 0.012 * S);
    const pegGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.044 * S, 8);
    const pegMesh = makeMesh('horseshoe_peg', pegGeo, matBrass);
    pegMesh.position.set(pegX, L.stumpH * 0.58, pegZ);
    pegMesh.rotation.z = Math.PI * 0.5;
    pegMesh.rotation.y = -pegAng;
    toolsGroup.add(pegMesh);
    pegGeo.dispose();

    const shoePts = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const a = -Math.PI * 0.22 + t * Math.PI * 1.44;
      shoePts.push([Math.cos(a) * 0.056 * S, Math.sin(a) * 0.062 * S, 0]);
    }
    const shoeGeo = makeTaperedTube(shoePts, 0.010 * S, 16, 6, { profile: 'strap', aspect: 1.45, capEnds: true });
    const shoeMesh = makeMesh('forged_horseshoe', shoeGeo, matAnvilFace);
    shoeMesh.position.set(pegX + Math.cos(pegAng) * 0.016 * S, L.stumpH * 0.525, pegZ + Math.sin(pegAng) * 0.016 * S);
    shoeMesh.rotation.y = -pegAng + Math.PI * 0.5;
    toolsGroup.add(shoeMesh);
    shoeGeo.dispose();
  }

  // ---- 4. OPTIONAL RED-HOT FORGED BILLET & EMBER SLAG (hasEmberBillet) ----
  if (hasEmberBillet) {
    const billetGroup = makeGroup('heated_billet_group');
    billetGroup.position.set(L.faceCenterX + 0.02 * S, L.faceTopY + 0.011 * S, 0.008 * S);
    billetGroup.rotation.y = 0.24 + (rand() - 0.5) * 0.06;
    animGroup.add(billetGroup);

    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.036 * S, 0.005 * S, 1, 2.4));
    const tangMesh = markNamedPart(makeMesh('billet_cool_tang', tangGeo, matAnvilBody));
    tangMesh.position.set(-0.085 * S, 0, 0);
    billetGroup.add(tangMesh);
    tangGeo.dispose();

    const hotPts = [
      [-0.022 * S, -0.026 * S],
      [0.125 * S, -0.022 * S],
      [0.168 * S, 0],
      [0.125 * S, 0.022 * S],
      [-0.022 * S, 0.026 * S]
    ];
    const hotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hotPts, 0.022 * S, 0.005 * S, {
      axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const hotMesh = markNamedPart(makeMesh('billet_glowing_blade', hotGeo, matEmber, false));
    hotMesh.position.set(0.01 * S, -0.010 * S, 0);
    billetGroup.add(hotMesh);
    hotGeo.dispose();

    // Small scattered glowing forge slag crumbs resting on the cutting step
    const slagGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    const slagOffsets = [
      [L.faceCenterX + L.faceLen * 0.5 + L.stepLen * 0.30, L.faceBotY + L.faceH * 0.74, 0.036 * S, 1.0],
      [L.faceCenterX + L.faceLen * 0.5 + L.stepLen * 0.48, L.faceBotY + L.faceH * 0.74, -0.028 * S, 0.85],
      [L.faceCenterX + 0.14 * S, L.faceTopY + 0.006 * S, -0.062 * S, 0.72]
    ];
    for (const [si, [sx, sy, sz, sc]] of slagOffsets.entries()) {
      const slag = makeMesh(`forge_ember_slag_${si + 1}`, slagGeo, matEmber, false);
      slag.position.set(sx, sy, sz);
      slag.scale.set(sc, sc * 0.65, sc);
      slag.rotation.set(0.4 * si, 0.9 * si, 0.3 * si);
      animGroup.add(slag);
    }
    slagGeo.dispose();
  }

  rivetGeo.dispose();

  // ---- 5. SOCKETS & ANALYTICAL COLLIDERS ----
  addSocket('top_stack', animGroup, [L.faceCenterX, L.faceTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'weapon_melee']
  });
  addSocket('slot_1', animGroup, [L.hardyX, L.faceTopY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.hornTipX, L.hornTipY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_impact']
  });

  addAutoCollider(stumpGroup, {
    name: 'col_anvil_stump',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(anvilGroup, {
    name: 'col_anvil_head',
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
// Asset: iron_chandelier_hoop | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Forged iron hoop chandelier with radial spokes, 4-chain ceiling canopy,
// sculpted scroll candle sconces, optional lower pendant tier, and night-reactive flames.

export const meta = {
  id: 'iron_chandelier_hoop',
  name: 'Iron Chandelier Hoop',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_ceiling', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['chandelier', 'iron', 'hoop', 'medieval', 'dungeon', 'lamp', 'lighting', 'candle', 'gothic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Ceiling canopy mount anchor at the top of the suspension hook',
    interior_socket: 'Center hub cavity inside the iron hoop for hanging crystals, runes, or light VFX',
    slot_1: 'Front-right primary candle sconce tip for flame or aura VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_abbey', 'verdigris_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoopRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.55,
      max: 1.05,
      step: 0.05
    },
    candleCount: {
      type: 'integer',
      group: 'structure',
      default: 8,
      min: 4,
      max: 12,
      step: 2
    },
    hasLowerTier: {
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
      label: 'Forged Great Hall Hoop',
      values: { colorway: 'forged_iron', accentColor: '', hoopRadius: 0.78, candleCount: 8, hasLowerTier: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Ring',
      values: { colorway: 'verdigris_crypt', accentColor: '', hoopRadius: 0.55, candleCount: 4, hasLowerTier: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Abbey Chandelier',
      values: { colorway: 'gilded_abbey', accentColor: '', hoopRadius: 1.05, candleCount: 12, hasLowerTier: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Lit Hearth Night Mode',
      values: { colorway: 'forged_iron', accentColor: '#FF9E2C', hoopRadius: 0.85, candleCount: 8, hasLowerTier: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Single-Tier Arcane Ring',
      values: { colorway: 'gilded_abbey', accentColor: '#00E5FF', hoopRadius: 0.90, candleCount: 6, hasLowerTier: false, nightMode: true, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wall_iron_sconce',
    'standing_candelabra',
    'hanging_dungeon_brazier',
    'gothic_lantern_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_abbey', 'verdigris_crypt'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopRadius = clamp(options.hoopRadius, 0.55, 1.05, 0.78);
  const rawCandles = clampInt(options.candleCount, 4, 12, 8);
  const candleCount = rawCandles % 2 === 0 ? rawCandles : rawCandles + 1;
  const hasLowerTier = options.hasLowerTier !== undefined ? Boolean(options.hasLowerTier) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoopRadius, candleCount, hasLowerTier, nightMode, scale: scaleVal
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
    forged_iron:     { iron: '#3A414A', chain: '#2B3038', brass: '#D4A24C', wax: '#F3E8D0', wick: '#26201C', flame: '#FF9E2C' },
    gilded_abbey:    { iron: '#4B433B', chain: '#38322C', brass: '#E4B854', wax: '#FFF6E5', wick: '#2A221A', flame: '#FFB347' },
    verdigris_crypt: { iron: '#3D524E', chain: '#2B3A38', brass: '#9E8D5C', wax: '#DFD8C4', wick: '#232624', flame: '#66E8C8' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const rHoop = hoopRadius * S;
  const hoopBandH = 0.115 * S;
  const hoopBandT = 0.042 * S;
  const rLower = rHoop * 0.46;
  const lowerBandH = 0.072 * S;
  const lowerBandT = 0.028 * S;
  const lowerDrop = hasLowerTier ? 0.36 * S : 0.18 * S;
  const hoopY = lowerDrop + 0.14 * S;
  const lowerY = hoopY - 0.28 * S;
  const chainTopY = hoopY + clamp(rHoop * 1.12, 0.72 * S, 1.28 * S);
  const canopyY = chainTopY + 0.24 * S;
  const rHub = 0.088 * S;
  const rCrown = 0.072 * S;
  const rCanopy = 0.135 * S;
  const rCup = 0.056 * S;
  const rCandle = 0.026 * S;
  const rWick = 0.0045 * S;
  const rFlame = 0.017 * S;
  const rLink = 0.024 * S;
  const rLinkTube = 0.0068 * S;
  const rRivet = 0.014 * S;

  const L = strictLayout({
    S, rHoop, hoopBandH, hoopBandT, rLower, lowerBandH, lowerBandT,
    lowerDrop, hoopY, lowerY, chainTopY, canopyY,
    rHub, rCrown, rCanopy, rCup, rCandle, rWick, rFlame, rLink, rLinkTube, rRivet,
    candleCount, hasLowerTier
  });

  const matIron = makeMat('mat_chandelier_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matChain = makeMat('mat_chandelier_chain', 'secondary_trim', {
    color: pal.chain, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_chandelier_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matWax = makeMat('mat_chandelier_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cork'
  });
  const matWick = makeMat('mat_chandelier_wick', 'wood_natural', {
    color: pal.wick, roughness: 0.90, metalness: 0.0
  });
  const matFlame = makeMat('mat_chandelier_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.36,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.36,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_chandelier_iron) matByName.mat_chandelier_iron.color.set(p.iron);
    if (matByName.mat_chandelier_chain) matByName.mat_chandelier_chain.color.set(p.chain);
    if (matByName.mat_chandelier_brass) matByName.mat_chandelier_brass.color.set(p.brass);
    if (matByName.mat_chandelier_wax) matByName.mat_chandelier_wax.color.set(p.wax);
    if (matByName.mat_chandelier_wick) matByName.mat_chandelier_wick.color.set(p.wick);
    if (matByName.mat_chandelier_flame) {
      matByName.mat_chandelier_flame.color.set(fHex);
      setDayEmissive(matByName.mat_chandelier_flame, fHex, 0.36);
      setNightEmissive(matByName.mat_chandelier_flame, fHex, 1.65);
    }
  });

  const buildRingPoints = (rad, yVal, segs) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([Math.sin(a) * rad, yVal, Math.cos(a) * rad]);
    }
    return pts;
  };

  const hoopSegs = lodSeg(36, 20);
  const mainHoopPts = buildRingPoints(L.rHoop, L.hoopY, hoopSegs);
  const mainHoopGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    mainHoopPts, L.hoopBandT * 0.5, hoopSegs, 8,
    { closed: true, profile: 'rect', aspect: L.hoopBandH / L.hoopBandT, normalHint: [0, 1, 0] }
  ));
  const mainHoopMesh = markNamedPart(makeMesh('chandelier_main_hoop', mainHoopGeo, matIron));
  animGroup.add(mainHoopMesh);
  mainHoopGeo.dispose();

  const trimRad = L.rHoop + L.hoopBandT * 0.42;
  for (const [tag, dy] of [['top', L.hoopBandH * 0.48], ['bot', -L.hoopBandH * 0.48]]) {
    const rimPts = buildRingPoints(trimRad, L.hoopY + dy, hoopSegs);
    const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      rimPts, 0.014 * S, hoopSegs, 6,
      { closed: true, profile: 'round', normalHint: [0, 1, 0] }
    ));
    animGroup.add(makeMesh(`chandelier_hoop_rim_${tag}`, rimGeo, matBrass));
    rimGeo.dispose();
  }

  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.14 * S],
    [0.022 * S, -0.12 * S],
    [0.048 * S, -0.07 * S],
    [L.rHub, -0.03 * S],
    [L.rHub * 1.06, 0],
    [L.rHub, 0.035 * S],
    [0.054 * S, 0.075 * S],
    [0.032 * S, 0.115 * S],
    [0, 0.135 * S]
  ], lodSeg(14, 10)));
  const hubMesh = markNamedPart(makeMesh('chandelier_center_hub', hubGeo, matIron));
  hubMesh.position.set(0, L.hoopY, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const hubCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.026 * S],
    [L.rHub * 1.16, -0.022 * S],
    [L.rHub * 1.22, 0],
    [L.rHub * 1.16, 0.022 * S],
    [0, 0.026 * S]
  ], lodSeg(14, 10)));
  const hubCollar = makeMesh('chandelier_hub_collar', hubCollarGeo, matBrass);
  hubCollar.position.set(0, L.hoopY, 0);
  animGroup.add(hubCollar);
  hubCollarGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.hoopBandH + 0.024 * S, L.hoopBandT + 0.018 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const shackleGeo = new THREE.TorusGeometry(0.032 * S, 0.0085 * S, 6, 12);
  const linkGeo = new THREE.TorusGeometry(L.rLink, L.rLinkTube, 6, 10);

  const spokeAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  for (let i = 0; i < spokeAngles.length; i++) {
    const ang = spokeAngles[i];
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);

    makeStrutBetween(
      `chandelier_spoke_${i + 1}`,
      [sx * (L.rHub * 0.75), L.hoopY, sz * (L.rHub * 0.75)],
      [sx * (L.rHoop - L.hoopBandT * 0.35), L.hoopY, sz * (L.rHoop - L.hoopBandT * 0.35)],
      [0.017 * S, 0.014 * S],
      matIron,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );

    const strap = makeMesh(`chandelier_hoop_strap_${i + 1}`, strapGeo, matBrass);
    strap.position.set(sx * L.rHoop, L.hoopY, sz * L.rHoop);
    strap.rotation.y = ang;
    animGroup.add(strap);

    for (const dy of [-0.032 * S, 0.032 * S]) {
      const rv = makeMesh(`chandelier_rivet_${i + 1}_${dy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.rHoop + L.hoopBandT * 0.58), L.hoopY + dy, sz * (L.rHoop + L.hoopBandT * 0.58));
      animGroup.add(rv);
    }

    const shackle = makeMesh(`chandelier_shackle_${i + 1}`, shackleGeo, matBrass);
    shackle.position.set(sx * L.rHoop, L.hoopY + L.hoopBandH * 0.58, sz * L.rHoop);
    shackle.rotation.y = ang + Math.PI * 0.5;
    animGroup.add(shackle);

    const pStart = [sx * L.rHoop, L.hoopY + L.hoopBandH * 0.62, sz * L.rHoop];
    const pEnd = [sx * (L.rCrown * 0.78), L.chainTopY - 0.02 * S, sz * (L.rCrown * 0.78)];
    makeStrutBetween(`chandelier_chain_core_${i + 1}`, pStart, pEnd, 0.0065 * S, matChain, {
      embed: 0.018 * S, radialSeg: 6, parent: animGroup
    });

    const vStart = new THREE.Vector3(pStart[0], pStart[1], pStart[2]);
    const vEnd = new THREE.Vector3(pEnd[0], pEnd[1], pEnd[2]);
    const dir = new THREE.Vector3().subVectors(vEnd, vStart);
    const chainLen = dir.length();
    const linkCount = Math.max(4, Math.min(8, Math.round(chainLen / (0.145 * S))));
    const upVec = new THREE.Vector3(0, 1, 0);
    const alignQuat = new THREE.Quaternion().setFromUnitVectors(upVec, dir.clone().normalize());

    for (let li = 0; li < linkCount; li++) {
      const t = (li + 0.5) / linkCount;
      const lp = new THREE.Vector3().lerpVectors(vStart, vEnd, t);
      const linkMesh = makeMesh(`chandelier_chain_${i + 1}_link_${li + 1}`, linkGeo, matChain);
      linkMesh.position.copy(lp);
      linkMesh.quaternion.copy(alignQuat);
      if (li % 2 === 1) linkMesh.rotateY(Math.PI * 0.5);
      animGroup.add(linkMesh);
    }
  }
  strapGeo.dispose();
  rivetGeo.dispose();
  shackleGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.055 * S],
    [0.042 * S, -0.045 * S],
    [L.rCrown, -0.015 * S],
    [L.rCrown * 1.08, 0.012 * S],
    [0.048 * S, 0.048 * S],
    [0.026 * S, 0.085 * S],
    [0, 0.095 * S]
  ], lodSeg(14, 10)));
  const crownMesh = markNamedPart(makeMesh('chandelier_crown_collar', crownGeo, matBrass));
  crownMesh.position.set(0, L.chainTopY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  makeStrutBetween(
    'chandelier_center_stem',
    [0, L.hoopY + 0.10 * S, 0],
    [0, L.chainTopY - 0.03 * S, 0],
    [0.014 * S, 0.012 * S],
    matChain,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  makeStrutBetween(
    'chandelier_canopy_stem',
    [0, L.chainTopY + 0.06 * S, 0],
    [0, L.canopyY - 0.02 * S, 0],
    0.013 * S,
    matChain,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  for (let ci = 0; ci < 3; ci++) {
    const t = (ci + 0.5) / 3;
    const cLink = makeMesh(`chandelier_top_link_${ci + 1}`, linkGeo, matChain);
    cLink.position.set(0, L.chainTopY + 0.07 * S + t * (L.canopyY - L.chainTopY - 0.11 * S), 0);
    if (ci % 2 === 1) cLink.rotation.y = Math.PI * 0.5;
    animGroup.add(cLink);
  }
  linkGeo.dispose();

  const canopyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.045 * S],
    [0.032 * S, -0.038 * S],
    [0.058 * S, -0.012 * S],
    [L.rCanopy * 0.86, 0.018 * S],
    [L.rCanopy, 0.042 * S],
    [L.rCanopy * 0.96, 0.068 * S],
    [0, 0.072 * S]
  ], lodSeg(16, 12)));
  const canopyMesh = markNamedPart(makeMesh('chandelier_ceiling_canopy', canopyGeo, matIron));
  canopyMesh.position.set(0, L.canopyY, 0);
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const canopyHookGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 6, 12);
  const canopyHook = makeMesh('chandelier_canopy_hook', canopyHookGeo, matBrass);
  canopyHook.position.set(0, L.canopyY - 0.048 * S, 0);
  animGroup.add(canopyHook);
  canopyHookGeo.dispose();

  const shieldPts = [
    [-0.072 * S, 0.066 * S],
    [0.072 * S, 0.066 * S],
    [0.066 * S, -0.028 * S],
    [0, -0.088 * S],
    [-0.066 * S, -0.028 * S]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.026 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  const matGuildCrest = makeCanvasDecal('mat_chandelier_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E4B854';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.62, h * 0.54);
    ctx2d.lineTo(w * 0.5, h * 0.78);
    ctx2d.lineTo(w * 0.38, h * 0.54);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.42, clipCircle: true });

  for (const [sTag, szSign] of [['front', 1], ['back', -1]]) {
    const shield = markNamedPart(makeMesh(`chandelier_crest_${sTag}`, shieldGeo, matBrass));
    shield.position.set(0, L.hoopY, szSign * (L.rHoop + L.hoopBandT * 0.48));
    if (szSign < 0) shield.rotation.y = Math.PI;
    animGroup.add(shield);

    mountSurfaceDecal(`chandelier_crest_decal_${sTag}`, shield, matGuildCrest, [0.095 * S, 0.095 * S], {
      face: szSign > 0 ? '+z' : '-z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  shieldGeo.dispose();

  const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.022 * S, 0.004 * S],
    [L.rCup * 0.82, 0.016 * S],
    [L.rCup, 0.032 * S],
    [L.rCup * 0.90, 0.038 * S],
    [L.rCup * 0.62, 0.020 * S],
    [0, 0.016 * S]
  ], lodSeg(12, 8)));

  const candleGeo = makeLatheProfile([
    [0, 0],
    [L.rCandle * 1.06, 0.004 * S],
    [L.rCandle, 0.045 * S],
    [L.rCandle * 0.96, 0.115 * S],
    [L.rCandle * 1.04, 0.132 * S],
    [L.rCandle * 0.74, 0.126 * S],
    [0, 0.122 * S]
  ], lodSeg(10, 8));

  const wickGeo = new THREE.CylinderGeometry(L.rWick, L.rWick * 1.15, 0.024 * S, 6);
  const flameGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.78, 0.010 * S],
    [L.rFlame, 0.024 * S],
    [L.rFlame * 0.56, 0.046 * S],
    [0, 0.068 * S]
  ], lodSeg(10, 8));

  let primaryCandleTip = [0, L.hoopY + 0.25 * S, L.rHoop + 0.10 * S];

  for (let i = 0; i < L.candleCount; i++) {
    const ang = ((i + 0.5) / L.candleCount) * Math.PI * 2;
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);
    const outRad = L.rHoop + 0.115 * S;
    const cupY = L.hoopY + L.hoopBandH * 0.52;

    const armPts = [
      [sx * (L.rHoop + L.hoopBandT * 0.18), L.hoopY - 0.022 * S, sz * (L.rHoop + L.hoopBandT * 0.18)],
      [sx * (L.rHoop + 0.072 * S), L.hoopY - 0.032 * S, sz * (L.rHoop + 0.072 * S)],
      [sx * (outRad + 0.012 * S), L.hoopY + 0.018 * S, sz * (outRad + 0.012 * S)],
      [sx * outRad, cupY + 0.008 * S, sz * outRad]
    ];
    const armGeo = makeTaperedTube(armPts, [0.013 * S, 0.011 * S, 0.009 * S, 0.010 * S], 8, 6, {
      profile: 'round', capEnds: true
    });
    animGroup.add(makeMesh(`chandelier_sconce_arm_${i + 1}`, armGeo, matIron));
    armGeo.dispose();

    const cup = makeMesh(`chandelier_drip_cup_${i + 1}`, cupGeo, matBrass);
    cup.position.set(sx * outRad, cupY, sz * outRad);
    animGroup.add(cup);

    const hVar = 0.86 + rand() * 0.28;
    const tiltX = (rand() - 0.5) * 0.06;
    const tiltZ = (rand() - 0.5) * 0.06;

    const candle = makeMesh(`chandelier_candle_${i + 1}`, candleGeo, matWax);
    candle.position.set(sx * outRad, cupY + 0.014 * S, sz * outRad);
    candle.scale.set(1, hVar, 1);
    candle.rotation.set(tiltX, ang, tiltZ);
    animGroup.add(candle);

    const wickY = cupY + 0.014 * S + 0.126 * S * hVar;
    const wick = makeMesh(`chandelier_wick_${i + 1}`, wickGeo, matWick, false);
    wick.position.set(sx * outRad, wickY, sz * outRad);
    animGroup.add(wick);

    const flame = makeMesh(`chandelier_flame_${i + 1}`, flameGeo, matFlame, false);
    flame.position.set(sx * outRad, wickY + 0.008 * S, sz * outRad);
    animGroup.add(flame);

    if (i === 0) {
      primaryCandleTip = [sx * outRad, wickY + 0.042 * S, sz * outRad];
    }
  }

  if (L.hasLowerTier) {
    const lowerSegs = lodSeg(26, 16);
    const lowerPts = buildRingPoints(L.rLower, L.lowerY, lowerSegs);
    const lowerHoopGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      lowerPts, L.lowerBandT * 0.5, lowerSegs, 8,
      { closed: true, profile: 'rect', aspect: L.lowerBandH / L.lowerBandT, normalHint: [0, 1, 0] }
    ));
    const lowerHoopMesh = markNamedPart(makeMesh('chandelier_lower_hoop', lowerHoopGeo, matIron));
    animGroup.add(lowerHoopMesh);
    lowerHoopGeo.dispose();

    const pendantFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.15 * S],
      [0.018 * S, -0.11 * S],
      [0.044 * S, -0.055 * S],
      [0.054 * S, -0.015 * S],
      [0.036 * S, 0.035 * S],
      [0.020 * S, 0.065 * S],
      [0, 0.075 * S]
    ], lodSeg(12, 8)));
    const pendantFinial = markNamedPart(makeMesh('chandelier_lower_finial', pendantFinialGeo, matBrass));
    pendantFinial.position.set(0, L.lowerY - 0.045 * S, 0);
    animGroup.add(pendantFinial);
    pendantFinialGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = spokeAngles[i];
      const sx = Math.sin(ang);
      const sz = Math.cos(ang);

      makeStrutBetween(
        `chandelier_lower_hanger_${i + 1}`,
        [sx * L.rLower, L.hoopY - 0.01 * S, sz * L.rLower],
        [sx * L.rLower, L.lowerY + L.lowerBandH * 0.35, sz * L.rLower],
        0.009 * S,
        matChain,
        { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
      );

      makeStrutBetween(
        `chandelier_lower_rib_${i + 1}`,
        [sx * (L.rLower - L.lowerBandT * 0.35), L.lowerY, sz * (L.rLower - L.lowerBandT * 0.35)],
        [0, L.lowerY - 0.04 * S, 0],
        0.010 * S,
        matIron,
        { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
      );

      const cAng = i * Math.PI * 0.5;
      const cx = Math.sin(cAng) * (L.rLower + 0.042 * S);
      const cz = Math.cos(cAng) * (L.rLower + 0.042 * S);
      const lCupY = L.lowerY + L.lowerBandH * 0.45;

      makeStrutBetween(
        `chandelier_lower_sconce_${i + 1}`,
        [Math.sin(cAng) * L.rLower, L.lowerY, Math.cos(cAng) * L.rLower],
        [cx, lCupY + 0.004 * S, cz],
        0.0085 * S,
        matIron,
        { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );

      const lCup = makeMesh(`chandelier_lower_cup_${i + 1}`, cupGeo, matBrass);
      lCup.position.set(cx, lCupY, cz);
      lCup.scale.setScalar(0.82);
      animGroup.add(lCup);

      const lCandle = makeMesh(`chandelier_lower_candle_${i + 1}`, candleGeo, matWax);
      lCandle.position.set(cx, lCupY + 0.010 * S, cz);
      lCandle.scale.set(0.82, 0.72, 0.82);
      animGroup.add(lCandle);

      const lWick = makeMesh(`chandelier_lower_wick_${i + 1}`, wickGeo, matWick, false);
      lWick.position.set(cx, lCupY + 0.100 * S, cz);
      animGroup.add(lWick);

      const lFlame = makeMesh(`chandelier_lower_flame_${i + 1}`, flameGeo, matFlame, false);
      lFlame.position.set(cx, lCupY + 0.106 * S, cz);
      lFlame.scale.setScalar(0.86);
      animGroup.add(lFlame);
    }
  } else {
    const compactFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.14 * S],
      [0.022 * S, -0.095 * S],
      [0.048 * S, -0.04 * S],
      [0.034 * S, 0.015 * S],
      [0, 0.028 * S]
    ], lodSeg(12, 8)));
    const compactFinial = markNamedPart(makeMesh('chandelier_compact_finial', compactFinialGeo, matBrass));
    compactFinial.position.set(0, L.hoopY - 0.125 * S, 0);
    animGroup.add(compactFinial);
    compactFinialGeo.dispose();
  }

  cupGeo.dispose();
  candleGeo.dispose();
  wickGeo.dispose();
  flameGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.canopyY + 0.072 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.hoopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, primaryCandleTip, [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([mainHoopMesh, hubMesh], {
    name: 'col_chandelier_hoop',
    type: 'box',
    parentNode: animGroup,
    pad: 0.06 * S,
    layer: 'prop'
  });
  addAutoCollider([crownMesh, canopyMesh], {
    name: 'col_chandelier_suspension',
    type: 'capsule',
    axis: 'y',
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
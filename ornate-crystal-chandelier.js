// Asset: ornate_crystal_chandelier | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: static_diorama | Palette: Gilded Brass / Wrought Iron / Antique Bronze
// Hierarchy: anim_root -> ceiling_canopy + chandelier_sway_pivot -> chain + baluster + arms + garlands + core_pivot

export const meta = {
  id: 'ornate_crystal_chandelier',
  name: 'Ornate Crystal Chandelier',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['ceiling_mounted', 'emissive_light_source', 'pendulum_sway', 'customizable_colorway'],
  sceneTags: ['lighting', 'chandelier', 'lamp', 'crystal', 'brass', 'interior', 'ballroom', 'victorian'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Ceiling canopy flush anchor for ceiling beams or architectural medallions',
    interior_socket: 'Central chandelier hearth for ambient warm glow or dust-mote VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gilded_brass',
      options: ['gilded_brass', 'wrought_iron', 'antique_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasUpperTier: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    chainLength: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.24,
      max: 0.84,
      step: 0.12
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
      label: 'Royal Gilded Chandelier',
      values: { colorway: 'gilded_brass', accentColor: '', armCount: 6, hasUpperTier: true, chainLength: 0.48, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Iron 4-Arm',
      values: { colorway: 'wrought_iron', accentColor: '', armCount: 4, hasUpperTier: false, chainLength: 0.24, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Ballroom 8-Arm',
      values: { colorway: 'gilded_brass', accentColor: '', armCount: 8, hasUpperTier: true, chainLength: 0.72, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Candlelit Gothic Glow',
      values: { colorway: 'wrought_iron', accentColor: '#FF9E2C', armCount: 6, hasUpperTier: true, chainLength: 0.60, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Bronze Single-Tier',
      values: { colorway: 'antique_bronze', accentColor: '#00E5FF', armCount: 8, hasUpperTier: false, chainLength: 0.36, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ornate_wall_sconce',
    'brass_floor_candelabra',
    'stained_glass_pendant_lamp',
    'wrought_iron_lantern_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gilded_brass', 'wrought_iron', 'antique_bronze'], 'gilded_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armCount = Math.round(clampInt(options.armCount, 4, 8, 6) / 2) * 2;
  const hasUpperTier = options.hasUpperTier !== undefined ? Boolean(options.hasUpperTier) : true;
  const chainLength = clamp(options.chainLength, 0.24, 0.84, 0.48);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armCount, hasUpperTier, chainLength, nightMode, scale: scaleVal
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
    gilded_brass:   { frame: '#D4A24C', trim: '#8F6526', velvet: '#8C2D3B', wax: '#FFF6E5', crystal: '#D8F1FF', flame: '#FF9E2C' },
    wrought_iron:   { frame: '#3A414A', trim: '#5B6470', velvet: '#2D3A52', wax: '#F7EFE0', crystal: '#CFE6F5', flame: '#FF9E2C' },
    antique_bronze: { frame: '#8A633E', trim: '#4F3722', velvet: '#2E5E48', wax: '#FBF2E1', crystal: '#D6EEF2', flame: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.gilded_brass;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const chainLen = chainLength * S;
  const canopyH = 0.13 * S;
  const rCanopy = 0.135 * S;
  const stemH = 0.78 * S;
  const rHub = 0.115 * S;
  const rOuter = (0.48 + (armCount - 4) * 0.032) * S;
  const rUpper = rOuter * 0.56;
  const rBobeche = 0.068 * S;
  const rCandle = 0.023 * S;
  const candleH = 0.155 * S;
  const finialH = 0.16 * S;
  const totalH = finialH + stemH + chainLen + canopyH;
  const canopyBotY = totalH - canopyH;
  const stemTopLocalY = -chainLen;
  const hubLocalY = stemTopLocalY - stemH * 0.64;
  const upperTierLocalY = stemTopLocalY - stemH * 0.28;
  const stemBotLocalY = stemTopLocalY - stemH;
  const finialLocalY = stemBotLocalY - finialH * 0.52;
  const linkCount = Math.max(3, Math.round(chainLen / (0.072 * S)));

  const L = strictLayout({
    S, armCount, hasUpperTier, chainLen, canopyH, rCanopy, stemH,
    rHub, rOuter, rUpper, rBobeche, rCandle, candleH, finialH,
    totalH, canopyBotY, stemTopLocalY, hubLocalY, upperTierLocalY,
    stemBotLocalY, finialLocalY, linkCount
  });

  const matFrame = makeMat('mat_chandelier_frame', 'metal_hardware', {
    color: pal.frame,
    roughness: Math.min(0.32, Math.max(0.24, roleProfile.roughnessLadder.metal || 0.27)),
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_chandelier_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.36,
    metalness: 0.50,
    hdrMetalness: 0.84
  });
  const matVelvet = makeMat('mat_chandelier_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_chandelier_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.76,
    metalness: 0.02
  });
  const matCrystal = makeMat('mat_chandelier_crystal', 'glass_clear', {
    color: pal.crystal,
    roughness: 0.10,
    metalness: 0.18,
    transparent: true,
    opacity: 0.80,
    side: THREE.FrontSide,
    depthWrite: false,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 0.28 : 0.0,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.0,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.28,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_chandelier_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.16,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.35,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matWick = makeMat('mat_chandelier_wick', 'secondary_trim', {
    color: '#2B2623',
    roughness: 0.90,
    metalness: 0.0
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gilded_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_chandelier_frame) matByName.mat_chandelier_frame.color.set(p.frame);
    if (matByName.mat_chandelier_trim) matByName.mat_chandelier_trim.color.set(p.trim);
    if (matByName.mat_chandelier_velvet) matByName.mat_chandelier_velvet.color.set(p.velvet);
    if (matByName.mat_chandelier_wax) matByName.mat_chandelier_wax.color.set(p.wax);
    if (matByName.mat_chandelier_crystal) {
      matByName.mat_chandelier_crystal.color.set(p.crystal);
      setDayEmissive(matByName.mat_chandelier_crystal, fHex, 0.0);
      setNightEmissive(matByName.mat_chandelier_crystal, fHex, 0.28);
    }
    if (matByName.mat_chandelier_flame) {
      matByName.mat_chandelier_flame.color.set(fHex);
      setDayEmissive(matByName.mat_chandelier_flame, fHex, 0.35);
      setNightEmissive(matByName.mat_chandelier_flame, fHex, 1.85);
    }
  });

  // 1. Ceiling Canopy Rose (stationary on animGroup)
  const canopyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCanopy * 0.24, 0],
    [L.rCanopy * 0.28, L.canopyH * 0.22],
    [L.rCanopy * 0.52, L.canopyH * 0.44],
    [L.rCanopy * 0.86, L.canopyH * 0.68],
    [L.rCanopy, L.canopyH * 0.84],
    [L.rCanopy * 0.96, L.canopyH],
    [0, L.canopyH]
  ], 16));
  const canopyMesh = markNamedPart(makeMesh('ceiling_canopy', canopyGeo, matFrame));
  canopyMesh.position.set(0, L.canopyBotY, 0);
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const canopyRingGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 12);
  const canopyRing = makeMesh('canopy_hook_ring', canopyRingGeo, matTrim);
  canopyRing.position.set(0, L.canopyBotY - 0.012 * S, 0);
  animGroup.add(canopyRing);
  canopyRingGeo.dispose();

  // 2. Sway Pivot (zeroed rest pose at ceiling collar)
  const swayPivot = markNamedPart(mountPivotAtLocal('chandelier_sway_pivot', animGroup, [0, L.canopyBotY - 0.012 * S, 0], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-14, 14], z: [-14, 14] },
    idleMotion: { swayAmpDeg: 1.8, swayHz: 0.42 }
  }));

  // 3. Forged Interlocking Suspension Chain
  const linkStep = L.chainLen / L.linkCount;
  const linkH = linkStep * 0.66;
  const linkW = 0.022 * S;
  const linkPts = [];
  for (let s = 0; s < 10; s++) {
    const a = (s / 10) * Math.PI * 2;
    linkPts.push([Math.cos(a) * linkW, Math.sin(a) * linkH, 0]);
  }
  const linkGeo = makeTaperedTube(linkPts, 0.0068 * S, 10, 6, { closed: true });
  for (let i = 0; i < L.linkCount; i++) {
    const linkMesh = makeMesh(`chain_link_${i + 1}`, linkGeo, i % 2 === 0 ? matFrame : matTrim);
    linkMesh.position.set(0, -(i + 0.5) * linkStep, 0);
    linkMesh.rotation.y = (i % 2) * (Math.PI * 0.5);
    swayPivot.add(linkMesh);
  }
  linkGeo.dispose();

  const sleeveGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.036 * S, 0.045 * S],
    [0.030 * S, 0.095 * S],
    [0.038 * S, 0.145 * S],
    [0.026 * S, 0.175 * S],
    [0, 0.175 * S]
  ], 12);
  const chainSleeve = makeMesh('chain_velvet_sleeve', sleeveGeo, matVelvet);
  chainSleeve.position.set(0, -Math.min(L.chainLen * 0.72, 0.19 * S), 0);
  swayPivot.add(chainSleeve);
  sleeveGeo.dispose();

  // 4. Central Turned Baluster Column
  const balusterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.034 * S, 0.015 * S],
    [0.056 * S, 0.055 * S],
    [0.105 * S, 0.095 * S],
    [0.148 * S, 0.135 * S],
    [0.125 * S, 0.185 * S],
    [L.rHub, 0.245 * S],
    [L.rHub * 1.06, 0.295 * S],
    [L.rHub * 0.92, 0.345 * S],
    [0.058 * S, 0.415 * S],
    [0.088 * S, 0.495 * S],
    [0.096 * S, 0.555 * S],
    [0.062 * S, 0.615 * S],
    [0.044 * S, 0.685 * S],
    [0.066 * S, 0.735 * S],
    [0.032 * S, L.stemH],
    [0, L.stemH]
  ], 18));
  const balusterMesh = markNamedPart(makeMesh('chandelier_baluster', balusterGeo, matFrame));
  balusterMesh.position.set(0, L.stemBotLocalY, 0);
  swayPivot.add(balusterMesh);
  balusterGeo.dispose();

  const hubBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.036 * S],
    [L.rHub * 1.14, -0.036 * S],
    [L.rHub * 1.20, -0.014 * S],
    [L.rHub * 1.20, 0.014 * S],
    [L.rHub * 1.14, 0.036 * S],
    [0, 0.036 * S]
  ], 18));
  const hubBand = markNamedPart(makeMesh('chandelier_hub_band', hubBandGeo, matTrim));
  hubBand.position.set(0, L.hubLocalY, 0);
  swayPivot.add(hubBand);
  hubBandGeo.dispose();

  const velvetCollarGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.098 * S, -0.022 * S],
    [0.106 * S, 0],
    [0.098 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 14);
  const velvetCollar = makeMesh('baluster_velvet_collar', velvetCollarGeo, matVelvet);
  velvetCollar.position.set(0, L.stemBotLocalY + 0.525 * S, 0);
  swayPivot.add(velvetCollar);
  velvetCollarGeo.dispose();

  // Front +Z Ornamental Brass Cartouche Medallion + Filigree Crest Decal
  const rCartouche = 0.046 * S;
  const cartoucheGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [rCartouche, -0.014 * S],
    [rCartouche * 1.06, 0],
    [rCartouche * 0.94, 0.014 * S],
    [0, 0.014 * S]
  ], 16));
  const cartoucheMesh = makeMesh('hub_front_cartouche', cartoucheGeo, matFrame);
  cartoucheMesh.rotation.x = Math.PI * 0.5;
  cartoucheMesh.position.set(0, L.hubLocalY, L.rHub * 1.16);
  swayPivot.add(cartoucheMesh);
  cartoucheGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_chandelier_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3B2814';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFF0B8';
    ctx2d.lineWidth = 5;
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.14, cy + Math.sin(a) * h * 0.14);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.34, cy + Math.sin(a) * h * 0.34);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFD166';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.40 });

  mountSurfaceDecal('hub_cartouche_crest', cartoucheMesh, matCrestDecal, [rCartouche * 1.65, rCartouche * 1.65], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: swayPivot
  });

  // 5. Core Pivot & Bottom Faceted Crystal Finial
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', swayPivot, [0, L.finialLocalY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y' }
  }));

  const finialPin = makeStrutBetween('finial_stem_pin', [0, L.stemBotLocalY + 0.025 * S, 0], [0, L.finialLocalY + L.finialH * 0.35, 0], 0.011 * S, matTrim, {
    embed: 0.012 * S,
    radialSeg: 6,
    parent: swayPivot
  });
  void finialPin;

  const finialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.finialH * 0.50],
    [0.036 * S, -L.finialH * 0.22],
    [0.056 * S, 0.02 * S],
    [0.038 * S, L.finialH * 0.28],
    [0.016 * S, L.finialH * 0.48],
    [0, L.finialH * 0.50]
  ], 8)));
  const finialCrystal = markNamedPart(makeMesh('bottom_crystal_finial', finialGeo, matCrystal));
  corePivot.add(finialCrystal);
  finialGeo.dispose();

  // Shared Lower-Tier Geometries
  const bobecheGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S],
    [0.022 * S, -0.016 * S],
    [0.038 * S, -0.004 * S],
    [L.rBobeche, 0.016 * S],
    [L.rBobeche * 0.94, 0.026 * S],
    [L.rCandle * 1.38, 0.012 * S],
    [L.rCandle * 1.32, 0.034 * S],
    [L.rCandle * 1.05, 0.034 * S],
    [0, 0.018 * S]
  ], 12));

  const candleGeo = makeLatheProfile([
    [0, 0],
    [L.rCandle * 1.02, 0],
    [L.rCandle, L.candleH * 0.55],
    [L.rCandle * 1.08, L.candleH * 0.92],
    [L.rCandle * 0.88, L.candleH],
    [0, L.candleH * 0.96]
  ], 10);

  const flameGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0.012 * S],
    [0.014 * S, 0.028 * S],
    [0.009 * S, 0.052 * S],
    [0, 0.074 * S]
  ], 8);

  const wickGeo = new THREE.CylinderGeometry(0.0022 * S, 0.0026 * S, 0.014 * S, 6);
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const dropGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -0.048 * S],
    [0.016 * S, -0.014 * S],
    [0.018 * S, 0.010 * S],
    [0.008 * S, 0.034 * S],
    [0, 0.042 * S]
  ], 6)));
  const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));

  // 6. Primary Lower Tier: Sweeping S-Scroll Arms, Candles, Flames & Crystal Drops
  const armTips = [];
  const lowerArmTipY = L.hubLocalY + 0.045 * S;

  for (let i = 0; i < L.armCount; i++) {
    const ang = (i / L.armCount) * Math.PI * 2 + Math.PI / L.armCount;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);

    const p0 = [cx * (L.rHub * 0.65), L.hubLocalY - 0.01 * S, cz * (L.rHub * 0.65)];
    const p1 = [cx * (L.rOuter * 0.38), L.hubLocalY - 0.14 * S, cz * (L.rOuter * 0.38)];
    const p2 = [cx * (L.rOuter * 0.78), L.hubLocalY - 0.12 * S, cz * (L.rOuter * 0.78)];
    const p3 = [cx * (L.rOuter * 0.98), L.hubLocalY - 0.03 * S, cz * (L.rOuter * 0.98)];
    const p4 = [cx * L.rOuter, lowerArmTipY, cz * L.rOuter];
    armTips.push(p4);

    const armGeo = makeTaperedTube(
      [p0, p1, p2, p3, p4],
      [0.020 * S, 0.017 * S, 0.014 * S, 0.012 * S, 0.013 * S],
      12, 7, { capEnds: true }
    );
    const armMesh = makeMesh(`lower_arm_${i + 1}`, armGeo, matFrame);
    swayPivot.add(armMesh);
    armGeo.dispose();

    // Reinforcing under-scroll brace strut
    makeStrutBetween(
      `lower_arm_brace_${i + 1}`,
      [cx * (L.rHub * 0.92), L.hubLocalY - 0.115 * S, cz * (L.rHub * 0.92)],
      [cx * (L.rOuter * 0.56), L.hubLocalY - 0.135 * S, cz * (L.rOuter * 0.56)],
      [0.010 * S, 0.008 * S],
      matTrim,
      { embed: 0.014 * S, radialSeg: 6, parent: swayPivot }
    );

    // Hub rivet boss aligned with arm
    const rivet = makeMesh(`hub_rivet_${i + 1}`, rivetGeo, matFrame);
    rivet.position.set(cx * (L.rHub * 1.18), L.hubLocalY, cz * (L.rHub * 1.18));
    swayPivot.add(rivet);

    // Bobeche drip pan
    const bobeche = makeMesh(`lower_bobeche_${i + 1}`, bobecheGeo, matTrim);
    bobeche.position.set(p4[0], p4[1], p4[2]);
    swayPivot.add(bobeche);

    // Wax candle with subtle organic micro-tilt
    const tiltX = (rand() - 0.5) * 0.045;
    const tiltZ = (rand() - 0.5) * 0.045;
    const candle = makeMesh(`lower_candle_${i + 1}`, candleGeo, matWax);
    candle.position.set(p4[0], p4[1] + 0.016 * S, p4[2]);
    candle.rotation.set(tiltX, ang, tiltZ);
    swayPivot.add(candle);

    const wick = makeMesh(`lower_wick_${i + 1}`, wickGeo, matWick, false);
    wick.position.set(p4[0], p4[1] + 0.016 * S + L.candleH, p4[2]);
    swayPivot.add(wick);

    const flame = makeMesh(`lower_flame_${i + 1}`, flameGeo, matFlame, false);
    flame.position.set(p4[0], p4[1] + 0.016 * S + L.candleH + 0.006 * S, p4[2]);
    swayPivot.add(flame);

    // Hanging faceted crystal drop beneath each bobeche
    makeStrutBetween(
      `lower_drop_pin_${i + 1}`,
      [p4[0], p4[1] - 0.008 * S, p4[2]],
      [p4[0], p4[1] - 0.044 * S, p4[2]],
      0.0045 * S,
      matFrame,
      { embed: 0.008 * S, radialSeg: 5, parent: swayPivot }
    );
    const drop = makeMesh(`lower_crystal_drop_${i + 1}`, dropGeo, matCrystal);
    drop.position.set(p4[0], p4[1] - 0.076 * S, p4[2]);
    swayPivot.add(drop);
  }

  // 7. Crystal Festoon Swag Garlands Bridging Adjacent Lower Arms
  for (let i = 0; i < L.armCount; i++) {
    const a = armTips[i];
    const b = armTips[(i + 1) % L.armCount];
    const swagPts = [];
    const sag = 0.115 * S;
    for (let s = 0; s <= 4; s++) {
      const t = s / 4;
      const sagY = Math.sin(t * Math.PI) * sag;
      const sx = a[0] + (b[0] - a[0]) * t;
      const sy = a[1] - 0.004 * S - sagY;
      const sz = a[2] + (b[2] - a[2]) * t;
      swagPts.push([sx, sy, sz]);
    }
    const swagGeo = makeTaperedTube(swagPts, 0.0045 * S, 8, 5, { capEnds: true });
    const swagWire = makeMesh(`lower_swag_wire_${i + 1}`, swagGeo, matFrame, false);
    swayPivot.add(swagWire);
    swagGeo.dispose();

    for (let bIdx = 1; bIdx <= 3; bIdx++) {
      const pt = swagPts[bIdx];
      const bead = makeMesh(`lower_swag_bead_${i + 1}_${bIdx}`, beadGeo, matCrystal, false);
      bead.position.set(pt[0], pt[1] - 0.008 * S, pt[2]);
      bead.scale.set(0.85, bIdx === 2 ? 1.35 : 1.0, 0.85);
      swayPivot.add(bead);
    }
  }

  // 8. Optional Upper Crown Tier (Structure Knob: hasUpperTier)
  if (L.hasUpperTier) {
    const crownRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.022 * S],
      [0.088 * S, -0.022 * S],
      [0.106 * S, 0],
      [0.092 * S, 0.026 * S],
      [0, 0.026 * S]
    ], 16));
    const upperCrown = markNamedPart(makeMesh('upper_tier_crown', crownRingGeo, matTrim));
    upperCrown.position.set(0, L.upperTierLocalY, 0);
    swayPivot.add(upperCrown);
    crownRingGeo.dispose();

    const upperTipY = L.upperTierLocalY + 0.055 * S;
    const upperCount = 4;
    for (let u = 0; u < upperCount; u++) {
      const uAng = (u / upperCount) * Math.PI * 2 + Math.PI * 0.25;
      const ux = Math.cos(uAng);
      const uz = Math.sin(uAng);

      const up0 = [ux * (0.068 * S), L.upperTierLocalY - 0.005 * S, uz * (0.068 * S)];
      const up1 = [ux * (L.rUpper * 0.56), L.upperTierLocalY - 0.065 * S, uz * (L.rUpper * 0.56)];
      const up2 = [ux * (L.rUpper * 0.94), L.upperTierLocalY - 0.010 * S, uz * (L.rUpper * 0.94)];
      const up3 = [ux * L.rUpper, upperTipY, uz * L.rUpper];

      const uArmGeo = makeTaperedTube([up0, up1, up2, up3], [0.014 * S, 0.011 * S, 0.010 * S, 0.010 * S], 10, 6, { capEnds: true });
      const uArm = makeMesh(`upper_arm_${u + 1}`, uArmGeo, matFrame);
      swayPivot.add(uArm);
      uArmGeo.dispose();

      const uBobeche = makeMesh(`upper_bobeche_${u + 1}`, bobecheGeo, matTrim);
      uBobeche.position.set(up3[0], up3[1], up3[2]);
      uBobeche.scale.set(0.80, 0.80, 0.80);
      swayPivot.add(uBobeche);

      const uCandle = makeMesh(`upper_candle_${u + 1}`, candleGeo, matWax);
      uCandle.position.set(up3[0], up3[1] + 0.012 * S, up3[2]);
      uCandle.scale.set(0.84, 0.78, 0.84);
      swayPivot.add(uCandle);

      const uFlame = makeMesh(`upper_flame_${u + 1}`, flameGeo, matFlame, false);
      uFlame.position.set(up3[0], up3[1] + 0.012 * S + L.candleH * 0.78 + 0.004 * S, up3[2]);
      uFlame.scale.set(0.85, 0.85, 0.85);
      swayPivot.add(uFlame);

      const uDrop = makeMesh(`upper_crystal_drop_${u + 1}`, dropGeo, matCrystal);
      uDrop.position.set(up3[0], up3[1] - 0.056 * S, up3[2]);
      uDrop.scale.set(0.80, 0.80, 0.80);
      swayPivot.add(uDrop);

      // Sweeping diagonal crystal cascade from upper crown down to lower rim
      const targetTip = armTips[Math.floor((u / upperCount) * L.armCount) % L.armCount];
      const cascMid = [
        (up3[0] + targetTip[0]) * 0.5,
        (up3[1] + targetTip[1]) * 0.5 - 0.055 * S,
        (up3[2] + targetTip[2]) * 0.5
      ];
      const cascGeo = makeTaperedTube([up3, cascMid, targetTip], 0.0038 * S, 8, 5, { capEnds: true });
      const cascWire = makeMesh(`upper_cascade_wire_${u + 1}`, cascGeo, matFrame, false);
      swayPivot.add(cascWire);
      cascGeo.dispose();

      const cascBead = makeMesh(`upper_cascade_bead_${u + 1}`, beadGeo, matCrystal, false);
      cascBead.position.set(cascMid[0], cascMid[1] - 0.006 * S, cascMid[2]);
      cascBead.scale.set(0.95, 1.30, 0.95);
      swayPivot.add(cascBead);
    }
  }

  bobecheGeo.dispose();
  candleGeo.dispose();
  flameGeo.dispose();
  wickGeo.dispose();
  rivetGeo.dispose();
  dropGeo.dispose();
  beadGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small'],
    provides: 'prop_small'
  });
  addSocket('interior_socket', swayPivot, [0, L.hubLocalY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(canopyMesh, {
    name: 'col_chandelier_canopy',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(swayPivot, {
    name: 'col_chandelier_body',
    type: 'box',
    parentNode: swayPivot,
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
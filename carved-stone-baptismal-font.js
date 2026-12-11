// Asset: carved_stone_baptismal_font | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted Gothic octagonal carved stone baptismal font with hinged oak-and-brass dome cover and optional wrought-iron candle sconces.

export const meta = {
  id: 'carved_stone_baptismal_font',
  name: 'Carved Stone Baptismal Font',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['chapel', 'cathedral', 'stone', 'font', 'basin', 'medieval', 'gothic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the stone basin water surface for ritual props or water VFX',
    top_stack: 'Apex of the hinged dome cover for small props or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'limestone_oak',
      options: ['limestone_oak', 'abbey_granite', 'marble_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fontHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.86,
      max: 1.22,
      step: 0.04
    },
    hasSideSconces: {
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
      step: 0.05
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
      label: 'Limestone & Oak Font',
      values: { colorway: 'limestone_oak', accentColor: '', fontHeight: 1.04, hasSideSconces: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Font',
      values: { colorway: 'abbey_granite', accentColor: '', fontHeight: 0.86, hasSideSconces: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cathedral Font',
      values: { colorway: 'marble_gilded', accentColor: '', fontHeight: 1.22, hasSideSconces: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Candlelit Vigil Font',
      values: { colorway: 'abbey_granite', accentColor: '#FF9E2C', fontHeight: 1.08, hasSideSconces: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Gilded Open Basin',
      values: { colorway: 'marble_gilded', accentColor: '#00E5FF', fontHeight: 0.96, hasSideSconces: false, openAmount: 0.40, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'gothic_stone_lectern',
    'wrought_iron_candelabra',
    'carved_oak_chapel_pew',
    'brass_ritual_chalice'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['limestone_oak', 'abbey_granite', 'marble_gilded'], 'limestone_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fontHeight = clamp(options.fontHeight, 0.86, 1.22, 1.04);
  const hasSideSconces = options.hasSideSconces !== undefined ? Boolean(options.hasSideSconces) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, fontHeight, hasSideSconces, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    limestone_oak: {
      stone: '#ABA497', stoneDark: '#7C766B', oak: '#7E502C', brass: '#D4A24C',
      iron: '#3A4049', water: '#3B9BB8', wax: '#F5EBD6', flame: '#FF9E2C'
    },
    abbey_granite: {
      stone: '#7E8691', stoneDark: '#555D68', oak: '#5C3C24', brass: '#B69A64',
      iron: '#2E343D', water: '#2F88A8', wax: '#EFE7D6', flame: '#FF9E2C'
    },
    marble_gilded: {
      stone: '#D8D3C8', stoneDark: '#A59E91', oak: '#6E3B22', brass: '#E8BC54',
      iron: '#453B34', water: '#4AB6D6', wax: '#FFF6E5', flame: '#FFAE38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.limestone_oak;
  const flameHex = resolveHex(accentColor, pal.flame);
  const waterGlowHex = resolveHex(accentColor, pal.water);

  const S = scaleVal;
  const basinTopY = fontHeight * S;
  const plinth1H = 0.075 * S;
  const plinthTopY = 0.155 * S;
  const bowlH = 0.34 * S;
  const bowlBotY = basinTopY - bowlH;
  const rPlinthBot = 0.44 * S;
  const rPlinthMid = 0.35 * S;
  const rShaftMid = 0.145 * S;
  const rShaftBand = 0.175 * S;
  const rShaftTop = 0.22 * S;
  const rColRing = 0.215 * S;
  const rBowlOuter = 0.36 * S;
  const rBowlInner = 0.265 * S;
  const rApothem = rBowlOuter * 0.96 * Math.cos(Math.PI / 8);
  const reliefY = bowlBotY + bowlH * 0.56;
  const waterY = basinTopY - 0.058 * S;
  const rCoverOuter = rBowlOuter * 0.93;
  const coverH = 0.24 * S;
  const lidHingeY = basinTopY + 0.004 * S;
  const lidHingeZ = -rCoverOuter * Math.cos(Math.PI / 8);

  const L = strictLayout({
    S, basinTopY, plinth1H, plinthTopY, bowlH, bowlBotY,
    rPlinthBot, rPlinthMid, rShaftMid, rShaftBand, rShaftTop, rColRing,
    rBowlOuter, rBowlInner, rApothem, reliefY, waterY,
    rCoverOuter, coverH, lidHingeY, lidHingeZ, hasSideSconces
  });

  const matStone = makeMat('mat_font_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneDark = makeMat('mat_font_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matOak = makeMat('mat_font_oak', 'wood_natural', {
    color: pal.oak, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_font_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_font_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
  });
  const matWax = makeMat('mat_font_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.48, metalness: 0.02
  });
  const matWater = makeMat('mat_font_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.14, clearcoat: 0.85,
    emissive: waterGlowHex, emissiveIntensity: nightMode ? 0.42 : 0.08,
    dayEmissive: pal.water, dayEmissiveIntensity: 0.08,
    nightEmissive: waterGlowHex, nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_font_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.limestone_oak;
    const fHex = rHex(applied.accentColor, p.flame);
    const wHex = rHex(applied.accentColor, p.water);
    if (matByName.mat_font_stone) matByName.mat_font_stone.color.set(p.stone);
    if (matByName.mat_font_stone_dark) matByName.mat_font_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_font_oak) matByName.mat_font_oak.color.set(p.oak);
    if (matByName.mat_font_brass) matByName.mat_font_brass.color.set(p.brass);
    if (matByName.mat_font_iron) matByName.mat_font_iron.color.set(p.iron);
    if (matByName.mat_font_wax) matByName.mat_font_wax.color.set(p.wax);
    if (matByName.mat_font_water) {
      matByName.mat_font_water.color.set(p.water);
      setDayEmissive(matByName.mat_font_water, p.water, 0.08);
      setNightEmissive(matByName.mat_font_water, wHex, 0.42);
    }
    if (matByName.mat_font_flame) {
      matByName.mat_font_flame.color.set(fHex);
      setDayEmissive(matByName.mat_font_flame, fHex, 0.35);
      setNightEmissive(matByName.mat_font_flame, fHex, 1.65);
    }
  });

  const plinthLowerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinth1H * 0.72],
    [L.rPlinthBot - 0.025 * S, L.plinth1H],
    [0, L.plinth1H]
  ], 8, null, 28));
  const plinthLower = markNamedPart(makeMesh('font_plinth_lower', plinthLowerGeo, matStoneDark));
  plinthLower.rotation.y = Math.PI / 8;
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinth1H - 0.010 * S],
    [L.rPlinthMid, L.plinth1H - 0.010 * S],
    [L.rPlinthMid, L.plinthTopY - 0.024 * S],
    [L.rPlinthMid - 0.028 * S, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8, null, 28));
  const plinthUpper = markNamedPart(makeMesh('font_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.rotation.y = Math.PI / 8;
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.068 * S, 0.082 * S, 0.014 * S, 2, 2.35, 0.82));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const boss = makeMesh(`plinth_corner_boss_${i + 1}`, bossGeo, matStoneDark);
    boss.position.set(Math.sin(ang) * (L.rPlinthMid + 0.018 * S), L.plinth1H + 0.026 * S, Math.cos(ang) * (L.rPlinthMid + 0.018 * S));
    boss.rotation.y = ang;
    animGroup.add(boss);
  }
  bossGeo.dispose();

  const shaftMidY = (L.plinthTopY + L.bowlBotY) * 0.5;
  const pedestalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthTopY - 0.014 * S],
    [L.rShaftTop * 1.18, L.plinthTopY - 0.014 * S],
    [L.rShaftTop * 1.12, L.plinthTopY + 0.036 * S],
    [L.rShaftMid * 1.08, L.plinthTopY + 0.075 * S],
    [L.rShaftMid, shaftMidY - 0.05 * S],
    [L.rShaftBand, shaftMidY],
    [L.rShaftMid, shaftMidY + 0.05 * S],
    [L.rShaftMid * 1.06, L.bowlBotY - 0.055 * S],
    [L.rShaftTop, L.bowlBotY - 0.010 * S],
    [L.rShaftTop * 1.12, L.bowlBotY + 0.025 * S],
    [0, L.bowlBotY + 0.025 * S]
  ], 8, null, 30));
  const pedestalMesh = markNamedPart(makeMesh('font_pedestal_core', pedestalGeo, matStone));
  pedestalMesh.rotation.y = Math.PI / 8;
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  const shaftBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rShaftBand - 0.012 * S, shaftMidY - 0.022 * S],
    [L.rShaftBand + 0.012 * S, shaftMidY - 0.018 * S],
    [L.rShaftBand + 0.012 * S, shaftMidY + 0.018 * S],
    [L.rShaftBand - 0.012 * S, shaftMidY + 0.022 * S]
  ], 8, null, 28));
  const shaftBand = makeMesh('font_pedestal_band', shaftBandGeo, matBrass);
  shaftBand.rotation.y = Math.PI / 8;
  animGroup.add(shaftBand);
  shaftBandGeo.dispose();

  const colH = L.bowlBotY - L.plinthTopY + 0.045 * S;
  const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.052 * S, 0.034 * S],
    [0.038 * S, 0.054 * S],
    [0.034 * S, colH * 0.50],
    [0.036 * S, colH - 0.058 * S],
    [0.054 * S, colH - 0.026 * S],
    [0.056 * S, colH],
    [0, colH]
  ], 10, null, 30));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const col = makeMesh(`font_colonnette_${i + 1}`, colGeo, matStoneDark);
    col.position.set(Math.sin(ang) * L.rColRing, L.plinthTopY - 0.012 * S, Math.cos(ang) * L.rColRing);
    col.rotation.set((rand() - 0.5) * 0.02, ang, (rand() - 0.5) * 0.02);
    animGroup.add(col);
  }
  colGeo.dispose();

  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bowlBotY],
    [L.rShaftTop * 1.05, L.bowlBotY],
    [L.rBowlOuter * 0.78, L.bowlBotY + 0.042 * S],
    [L.rBowlOuter * 0.94, L.bowlBotY + 0.095 * S],
    [L.rBowlOuter, L.basinTopY - 0.052 * S],
    [L.rBowlOuter + 0.024 * S, L.basinTopY - 0.026 * S],
    [L.rBowlOuter + 0.020 * S, L.basinTopY],
    [L.rBowlInner, L.basinTopY],
    [L.rBowlInner - 0.008 * S, L.basinTopY - 0.020 * S],
    [L.rBowlInner - 0.028 * S, L.bowlBotY + 0.095 * S],
    [0, L.bowlBotY + 0.088 * S]
  ], 8, null, 28));
  const basinMesh = markNamedPart(makeMesh('font_stone_basin', basinGeo, matStone));
  basinMesh.rotation.y = Math.PI / 8;
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const reliefW = 0.215 * S;
  const reliefH = 0.155 * S;
  const reliefD = 0.036 * S;
  const reliefGeoFront = bakeConvexEdgeHighlight(makeRecessedPanel(reliefW, reliefH, reliefD, 0.026 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }));
  const reliefGeoBack = bakeConvexEdgeHighlight(makeRecessedPanel(reliefW, reliefH, reliefD, 0.026 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }));
  let frontReliefMesh = null;
  let backReliefMesh = null;

  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    const isBack = i === 4;
    const frame = makeMesh(`basin_relief_${i + 1}`, isBack ? reliefGeoBack : reliefGeoFront, matStoneDark);
    frame.position.set(Math.sin(ang) * (L.rApothem - 0.006 * S), L.reliefY, Math.cos(ang) * (L.rApothem - 0.006 * S));
    if (!isBack) frame.rotation.y = ang;
    animGroup.add(frame);
    if (i === 0) frontReliefMesh = frame;
    if (i === 4) backReliefMesh = frame;
  }
  reliefGeoFront.dispose();
  reliefGeoBack.dispose();

  const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.092 * S, 0.056 * S, 0.012 * S, 2, 2.35, 1.15));
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4 + Math.PI / 8;
    const corbel = makeMesh(`basin_corbel_${i + 1}`, corbelGeo, matStoneDark);
    corbel.position.set(Math.sin(ang) * (L.rBowlOuter * 0.87), L.bowlBotY + 0.068 * S, Math.cos(ang) * (L.rBowlOuter * 0.87));
    corbel.rotation.y = ang;
    animGroup.add(corbel);
  }
  corbelGeo.dispose();

  const matReliefDecal = makeCanvasDecal('mat_font_quatrefoil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#544E46';
    ctx2d.lineWidth = 10;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.22;
    for (const [ox, oy] of [[0, -rad * 0.72], [0, rad * 0.72], [-rad * 0.72, 0], [rad * 0.72, 0]]) {
      ctx2d.beginPath();
      ctx2d.arc(cx + ox, cy + oy, rad * 0.78, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#C8A15A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.42, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6D8BE';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.22, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.14 });

  if (frontReliefMesh) {
    mountSurfaceDecal('font_front_quatrefoil', frontReliefMesh, matReliefDecal, [0.135 * S, 0.105 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }
  if (backReliefMesh) {
    mountSurfaceDecal('font_back_quatrefoil', backReliefMesh, matReliefDecal, [0.135 * S, 0.105 * S], {
      face: '-z', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  const waterGeo = makeLatheProfile([
    [0, 0],
    [L.rBowlInner * 0.96, 0],
    [L.rBowlInner * 0.97, 0.014 * S],
    [L.rBowlInner * 0.60, 0.017 * S],
    [L.rBowlInner * 0.25, 0.015 * S],
    [0, 0.018 * S]
  ], 18, null, 45);
  const waterMesh = markNamedPart(makeMesh('font_water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, L.waterY, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const rippleGeo = new THREE.TorusGeometry(L.rBowlInner * 0.42, 0.006 * S, 6, 18);
  const rippleMesh = makeMesh('water_ripple_ring', rippleGeo, matBrass, false);
  rippleMesh.rotation.x = Math.PI / 2;
  rippleMesh.position.set(0, L.waterY + 0.016 * S, 0);
  animGroup.add(rippleMesh);
  rippleGeo.dispose();

  const shellBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.052 * S, 0.008 * S],
    [0.064 * S, 0.026 * S],
    [0.056 * S, 0.028 * S],
    [0.044 * S, 0.014 * S],
    [0, 0.008 * S]
  ], 12, [1.15, 1.0, 0.88], 35));
  const shellMesh = makeMesh('plinth_baptismal_shell', shellBowlGeo, matBrass);
  shellMesh.position.set(L.rPlinthMid * 0.88, L.plinth1H - 0.002 * S, L.rPlinthMid * 0.72);
  shellMesh.rotation.y = 0.55;
  animGroup.add(shellMesh);
  shellBowlGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });
  const coverCenterZ = -L.lidHingeZ;

  const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCoverOuter, 0],
    [L.rCoverOuter, 0.024 * S],
    [L.rCoverOuter * 0.92, 0.055 * S],
    [L.rCoverOuter * 0.74, L.coverH * 0.52],
    [L.rCoverOuter * 0.44, L.coverH * 0.82],
    [0.058 * S, L.coverH],
    [0, L.coverH]
  ], 8, null, 28));
  const domeMesh = markNamedPart(makeMesh('cover_wood_dome', domeGeo, matOak));
  domeMesh.position.set(0, 0, coverCenterZ);
  domeMesh.rotation.y = Math.PI / 8;
  lidOffset.add(domeMesh);
  domeGeo.dispose();

  const coverRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCoverOuter - 0.012 * S, -0.004 * S],
    [L.rCoverOuter + 0.014 * S, -0.004 * S],
    [L.rCoverOuter + 0.014 * S, 0.028 * S],
    [L.rCoverOuter - 0.012 * S, 0.028 * S]
  ], 8, null, 28));
  const coverRim = makeMesh('cover_brass_rim', coverRimGeo, matBrass);
  coverRim.position.set(0, 0, coverCenterZ);
  coverRim.rotation.y = Math.PI / 8;
  lidOffset.add(coverRim);
  coverRimGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    const rRivet = (L.rCoverOuter + 0.012 * S) * Math.cos(Math.PI / 8);
    const rivet = makeMesh(`cover_rim_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.sin(ang) * rRivet, 0.013 * S, coverCenterZ + Math.cos(ang) * rRivet);
    lidOffset.add(rivet);
  }
  rivetGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const rFactor = Math.cos(Math.PI / 8);
    const ribPts = [
      [Math.sin(ang) * L.rCoverOuter * rFactor, 0.020 * S, coverCenterZ + Math.cos(ang) * L.rCoverOuter * rFactor],
      [Math.sin(ang) * L.rCoverOuter * 0.90 * rFactor, 0.062 * S, coverCenterZ + Math.cos(ang) * L.rCoverOuter * 0.90 * rFactor],
      [Math.sin(ang) * L.rCoverOuter * 0.72 * rFactor, L.coverH * 0.54, coverCenterZ + Math.cos(ang) * L.rCoverOuter * 0.72 * rFactor],
      [Math.sin(ang) * L.rCoverOuter * 0.43 * rFactor, L.coverH * 0.84, coverCenterZ + Math.cos(ang) * L.rCoverOuter * 0.43 * rFactor],
      [Math.sin(ang) * 0.042 * S, L.coverH + 0.002 * S, coverCenterZ + Math.cos(ang) * 0.042 * S]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.016 * S, 0.015 * S, 0.014 * S, 0.012 * S, 0.010 * S], 10, 6, {
      profile: 'strap', capEnds: true
    });
    const rib = makeMesh(`cover_brass_rib_${i + 1}`, ribGeo, matBrass);
    lidOffset.add(rib);
    ribGeo.dispose();
  }

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.062 * S, 0],
    [0.056 * S, 0.022 * S],
    [0.028 * S, 0.036 * S],
    [0.044 * S, 0.064 * S],
    [0.036 * S, 0.090 * S],
    [0.016 * S, 0.112 * S],
    [0.022 * S, 0.132 * S],
    [0, 0.165 * S]
  ], 12, null, 34));
  const finialMesh = markNamedPart(makeMesh('cover_apex_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.coverH - 0.008 * S, coverCenterZ);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.032 * S, 0.042 * S, 0.008 * S, 1, 2.8));
  const hingeKnuckle = makeMesh('cover_hinge_knuckle', hingeKnuckleGeo, matIron);
  hingeKnuckle.position.set(0, -0.002 * S, -0.004 * S);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const claspRingGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 14);
  const claspRing = makeMesh('cover_front_clasp', claspRingGeo, matBrass);
  claspRing.position.set(0, 0.026 * S, coverCenterZ * 2 + 0.014 * S);
  claspRing.rotation.x = 0.25;
  lidOffset.add(claspRing);
  claspRingGeo.dispose();

  if (L.hasSideSconces) {
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.072 * S, 0.064 * S, 0.008 * S, 1, 2.8));
    const panGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.056 * S, 0.016 * S],
      [0.062 * S, 0.028 * S],
      [0.048 * S, 0.028 * S],
      [0.036 * S, 0.016 * S],
      [0, 0.014 * S]
    ], 12, null, 32));
    const candleGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.023 * S, 0.065 * S],
      [0.025 * S, 0.115 * S],
      [0.019 * S, 0.128 * S],
      [0, 0.122 * S]
    ], 10, null, 36);
    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.012 * S, 0.014 * S],
      [0.014 * S, 0.030 * S],
      [0.007 * S, 0.052 * S],
      [0, 0.068 * S]
    ], 8, null, 45);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const mountX = sx * (L.rBowlOuter * 0.84);
      const mountY = L.bowlBotY + 0.068 * S;
      const panX = sx * (L.rBowlOuter + 0.095 * S);
      const panY = L.basinTopY - 0.115 * S;

      const plate = makeMesh(`sconce_plate_${sideTag}`, plateGeo, matIron);
      plate.position.set(mountX, mountY, 0);
      animGroup.add(plate);

      const armGeo = makeTaperedTube([
        [mountX - sx * 0.012 * S, mountY, 0],
        [mountX + sx * 0.075 * S, mountY - 0.018 * S, 0],
        [panX, mountY + 0.045 * S, 0],
        [panX, panY + 0.008 * S, 0]
      ], [0.012 * S, 0.011 * S, 0.010 * S, 0.012 * S], 12, 6, { profile: 'rect', capEnds: true });
      const arm = makeMesh(`sconce_arm_${sideTag}`, armGeo, matIron);
      animGroup.add(arm);
      armGeo.dispose();

      const pan = makeMesh(`sconce_pan_${sideTag}`, panGeo, matBrass);
      pan.position.set(panX, panY, 0);
      animGroup.add(pan);

      const candle = makeMesh(`sconce_candle_${sideTag}`, candleGeo, matWax);
      candle.position.set(panX, panY + 0.014 * S, 0);
      candle.rotation.set((rand() - 0.5) * 0.04, 0, (rand() - 0.5) * 0.04);
      animGroup.add(candle);

      const flame = makeMesh(`sconce_flame_${sideTag}`, flameGeo, matFlame, false);
      flame.position.set(panX, panY + 0.136 * S, 0);
      animGroup.add(flame);
    }

    plateGeo.dispose();
    panGeo.dispose();
    candleGeo.dispose();
    flameGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.waterY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.coverH + 0.165 * S, coverCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_font_body',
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
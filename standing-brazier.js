// Asset: standing_brazier | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Standing forged-iron fire brazier on a stepped stone plinth with hollow coal basin, embers, and stylized flame.

export const meta = {
  id: 'standing_brazier',
  name: 'Standing Fire Brazier',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'interactive_state', 'customizable_colorway'],
  sceneTags: ['brazier', 'fire', 'lighting', 'dungeon', 'medieval', 'lamp', 'flame'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    flame_fx: 'Center of the ember bed for attaching dynamic fire, smoke, or arcane flame VFX',
    top_stack: 'Above the fire bowl rim for overhead smoke plumes or hanging censer chains'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'temple_bronze', 'obsidian_arcane']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.85,
      max: 1.85,
      step: 0.1
    },
    legCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 3,
      max: 4,
      step: 1
    },
    hasFlameAndChains: {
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
      label: 'Dungeon Iron Brazier',
      values: { colorway: 'forged_iron', accentColor: '', standHeight: 1.25, legCount: 3, hasFlameAndChains: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Unlit Floor Brazier',
      values: { colorway: 'forged_iron', accentColor: '', standHeight: 0.85, legCount: 3, hasFlameAndChains: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Temple Bronze Brazier',
      values: { colorway: 'temple_bronze', accentColor: '', standHeight: 1.85, legCount: 4, hasFlameAndChains: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Arcane Night Beacon',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', standHeight: 1.35, legCount: 4, hasFlameAndChains: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Quad-Leg Ember Censer',
      values: { colorway: 'temple_bronze', accentColor: '#FF3B6B', standHeight: 1.45, legCount: 4, hasFlameAndChains: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'hanging_iron_candelabra',
    'stone_fire_pit',
    'ritual_incense_censer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'temple_bronze', 'obsidian_arcane'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.85, 1.85, 1.25);
  const legCount = clampInt(options.legCount, 3, 4, 3);
  const hasFlameAndChains = options.hasFlameAndChains !== undefined ? Boolean(options.hasFlameAndChains) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, legCount, hasFlameAndChains, nightMode, scale: scaleVal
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
    forged_iron:     { stone: '#6E7580', iron: '#3A414A', brass: '#D4A24C', log: '#4F3523', ash: '#2B2D33', ember: '#FF9E2C', flameOuter: '#FF6B1A', flameCore: '#FFF1B8' },
    temple_bronze:   { stone: '#9B8E7A', iron: '#5C4430', brass: '#E3B454', log: '#5A3A24', ash: '#36302B', ember: '#FF9426', flameOuter: '#FF5E1A', flameCore: '#FFF4C2' },
    obsidian_arcane: { stone: '#464B59', iron: '#2B303B', brass: '#8FA0B8', log: '#38303E', ash: '#22242E', ember: '#00E5FF', flameOuter: '#00B8FF', flameCore: '#D9FCFF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameOuterHex = resolveHex(accentColor, pal.flameOuter);
  const flameCoreHex = accentColor ? '#FFF6E5' : pal.flameCore;

  const S = scaleVal;
  const totalH = standHeight * S;
  const plinthBotH = 0.11 * S;
  const plinthTopH = 0.075 * S;
  const plinthTopY = plinthBotH + plinthTopH;
  const rPlinthBot = 0.41 * S;
  const rPlinthTop = 0.33 * S;
  const bowlH = 0.25 * S;
  const bowlRimY = totalH;
  const bowlBotY = Math.max(plinthTopY + 0.30 * S, bowlRimY - bowlH);
  const rBowlBot = 0.165 * S;
  const rBowlRim = 0.34 * S;
  const rColBase = 0.088 * S;
  const rColMid = 0.056 * S;
  const colMidY = plinthTopY + (bowlBotY - plinthTopY) * 0.52;
  const rBraceRing = 0.215 * S;
  const rLegFoot = 0.265 * S;
  const rLegTube = 0.026 * S;
  const rRivet = 0.014 * S;
  const coalBedY = bowlBotY + 0.075 * S;

  const L = strictLayout({
    S, totalH, plinthBotH, plinthTopH, plinthTopY, rPlinthBot, rPlinthTop,
    bowlH, bowlRimY, bowlBotY, rBowlBot, rBowlRim, rColBase, rColMid,
    colMidY, rBraceRing, rLegFoot, rLegTube, rRivet, coalBedY,
    legCount, hasFlameAndChains
  });

  const matStone = makeMat('mat_brazier_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_brazier_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBrass = makeMat('mat_brazier_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matAsh = makeMat('mat_brazier_ash', 'stone_mineral', {
    color: pal.ash,
    roughness: 0.92,
    metalness: 0.0
  });
  const matLog = makeMat('mat_brazier_log', 'wood_natural', {
    color: pal.log,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'bark'
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.22,
    metalness: 0.08,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.65 : 0.45,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFlameOuter = makeMat('mat_brazier_flame_outer', 'emissive_core', {
    color: flameOuterHex,
    roughness: 0.16,
    metalness: 0.05,
    emissive: flameOuterHex,
    emissiveIntensity: nightMode ? 1.45 : 0.65,
    dayEmissive: flameOuterHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: flameOuterHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_brazier_flame_core', 'emissive_core', {
    color: flameCoreHex,
    roughness: 0.12,
    metalness: 0.04,
    emissive: flameCoreHex,
    emissiveIntensity: nightMode ? 1.85 : 0.85,
    dayEmissive: flameCoreHex,
    dayEmissiveIntensity: 0.85,
    nightEmissive: flameCoreHex,
    nightEmissiveIntensity: 1.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    const fOuter = rHex(applied.accentColor, p.flameOuter);
    const fCore = applied.accentColor ? '#FFF6E5' : p.flameCore;
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_brass) matByName.mat_brazier_brass.color.set(p.brass);
    if (matByName.mat_brazier_ash) matByName.mat_brazier_ash.color.set(p.ash);
    if (matByName.mat_brazier_log) matByName.mat_brazier_log.color.set(p.log);
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(eHex);
      setDayEmissive(matByName.mat_brazier_ember, eHex, 0.45);
      setNightEmissive(matByName.mat_brazier_ember, eHex, 1.65);
    }
    if (matByName.mat_brazier_flame_outer) {
      matByName.mat_brazier_flame_outer.color.set(fOuter);
      setDayEmissive(matByName.mat_brazier_flame_outer, fOuter, 0.65);
      setNightEmissive(matByName.mat_brazier_flame_outer, fOuter, 1.45);
    }
    if (matByName.mat_brazier_flame_core) {
      matByName.mat_brazier_flame_core.color.set(fCore);
      setDayEmissive(matByName.mat_brazier_flame_core, fCore, 0.85);
      setNightEmissive(matByName.mat_brazier_flame_core, fCore, 1.85);
    }
  });

  // 1. Stepped Octagonal Stone Plinth
  const plinthBotGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot * 0.96, L.plinthBotH * 0.84],
    [L.rPlinthBot * 0.90, L.plinthBotH],
    [0, L.plinthBotH]
  ], 8)));
  const plinthBot = markNamedPart(makeMesh('brazier_plinth_lower', plinthBotGeo, matStone));
  plinthBot.rotation.y = Math.PI / 8;
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthBotH - 0.012 * S],
    [L.rPlinthTop, L.plinthBotH - 0.012 * S],
    [L.rPlinthTop * 0.95, L.plinthTopY - 0.012 * S],
    [L.rPlinthTop * 0.88, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8)));
  const plinthTop = markNamedPart(makeMesh('brazier_plinth_upper', plinthTopGeo, matStone));
  plinthTop.rotation.y = Math.PI / 8;
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  // Front Brass Medallion Plaque + Circular Heraldic Flame Decal
  const plaqueW = 0.135 * S;
  const plaqueH = 0.115 * S;
  const plaqueD = 0.024 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.010 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('brazier_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.plinthBotH * 0.56, L.rPlinthBot * Math.cos(Math.PI / 8) - 0.008 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_brazier_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2B2218',
      primaryColor: '#D4A24C',
      accentColor: '#FF9E2C',
      transparentBg: false
    });
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.quadraticCurveTo(w * 0.66, h * 0.48, w * 0.58, h * 0.70);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.78, w * 0.42, h * 0.70);
    ctx2d.quadraticCurveTo(w * 0.34, h * 0.48, w * 0.5, h * 0.22);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('brazier_plaque_crest', plaqueMesh, matCrestDecal, [plaqueH * 0.84, plaqueH * 0.84], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Central Turned Iron Column & Brass Collars
  const colSpan = L.bowlBotY - L.plinthTopY;
  const colGeo = makeLatheProfile([
    [0, L.plinthTopY - 0.015 * S],
    [L.rColBase * 1.38, L.plinthTopY - 0.015 * S],
    [L.rColBase * 1.25, L.plinthTopY + 0.032 * S],
    [L.rColBase * 0.88, L.plinthTopY + 0.075 * S],
    [L.rColMid * 0.92, L.plinthTopY + colSpan * 0.34],
    [L.rColMid * 1.52, L.colMidY],
    [L.rColMid * 0.92, L.plinthTopY + colSpan * 0.70],
    [L.rColBase * 1.15, L.bowlBotY - 0.035 * S],
    [L.rBowlBot * 0.88, L.bowlBotY + 0.020 * S],
    [0, L.bowlBotY + 0.020 * S]
  ], 14);
  const columnMesh = markNamedPart(makeMesh('brazier_center_column', colGeo, matIron));
  animGroup.add(columnMesh);
  colGeo.dispose();

  const colBandGeo = new THREE.TorusGeometry(L.rColMid * 1.50, 0.014 * S, 8, 16);
  const colBand = makeMesh('brazier_column_collar', colBandGeo, matBrass);
  colBand.rotation.x = Math.PI / 2;
  colBand.position.set(0, L.colMidY, 0);
  animGroup.add(colBand);
  colBandGeo.dispose();

  const braceRingGeo = new THREE.TorusGeometry(L.rBraceRing, 0.016 * S, 8, 20);
  const braceRing = markNamedPart(makeMesh('brazier_brace_ring', braceRingGeo, matIron));
  braceRing.rotation.x = Math.PI / 2;
  braceRing.position.set(0, L.colMidY, 0);
  animGroup.add(braceRing);
  braceRingGeo.dispose();

  // 3. Sculpted Tripod / Quad-Leg Scroll Stand, Feet, Struts & Finials
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.042 * S, 0.115 * S, 0.012 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.030 * S, 0.025 * S],
    [0.018 * S, 0.068 * S],
    [0.024 * S, 0.088 * S],
    [0.006 * S, 0.125 * S],
    [0, 0.132 * S]
  ], 10);

  const legAnchors = [];
  for (let i = 0; i < L.legCount; i++) {
    const ang = (i / L.legCount) * Math.PI * 2 + (L.legCount === 4 ? Math.PI / 4 : Math.PI / 6);
    const cx = Math.sin(ang);
    const cz = Math.cos(ang);

    const pFoot = [cx * L.rLegFoot, L.plinthTopY + 0.010 * S, cz * L.rLegFoot];
    const pLow = [cx * (L.rLegFoot * 0.94), L.plinthTopY + colSpan * 0.24, cz * (L.rLegFoot * 0.94)];
    const pMid = [cx * L.rBraceRing, L.colMidY, cz * L.rBraceRing];
    const pHigh = [cx * (L.rBowlRim * 0.86), L.bowlBotY + L.bowlH * 0.35, cz * (L.rBowlRim * 0.86)];
    const pRim = [cx * (L.rBowlRim + 0.026 * S), L.bowlRimY - 0.018 * S, cz * (L.rBowlRim + 0.026 * S)];

    const legGeo = makeTaperedTube(
      [pFoot, pLow, pMid, pHigh, pRim],
      [L.rLegTube * 1.15, L.rLegTube * 0.95, L.rLegTube * 0.92, L.rLegTube * 1.0, L.rLegTube * 1.1],
      16, 8,
      { profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true }
    );
    const legMesh = markNamedPart(makeMesh(`brazier_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const footPad = makeMesh(`brazier_foot_${i + 1}`, footPadGeo, matIron);
    footPad.position.set(cx * L.rLegFoot, L.plinthTopY + 0.008 * S, cz * L.rLegFoot);
    footPad.rotation.y = ang;
    animGroup.add(footPad);

    makeStrutBetween(
      `brazier_strut_${i + 1}`,
      [0, L.colMidY, 0],
      pMid,
      [0.015 * S, 0.014 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    const midRivet = makeMesh(`brazier_mid_rivet_${i + 1}`, rivetGeo, matBrass);
    midRivet.position.set(cx * (L.rBraceRing + 0.018 * S), L.colMidY, cz * (L.rBraceRing + 0.018 * S));
    animGroup.add(midRivet);

    const finial = markNamedPart(makeMesh(`brazier_finial_${i + 1}`, finialGeo, matBrass));
    finial.position.set(cx * (L.rBowlRim + 0.024 * S), L.bowlRimY - 0.012 * S, cz * (L.rBowlRim + 0.024 * S));
    animGroup.add(finial);

    legAnchors.push({ ang, cx, cz, rimX: cx * (L.rBowlRim + 0.028 * S), rimZ: cz * (L.rBowlRim + 0.028 * S) });
  }
  footPadGeo.dispose();
  finialGeo.dispose();

  // 4. Deep Hollow Turned Fire Bowl, Rim Band & Exterior Ribs
  const bowlGeo = makeLatheProfile([
    [0, L.bowlBotY],
    [L.rBowlBot * 0.78, L.bowlBotY + 0.006 * S],
    [L.rBowlBot * 1.24, L.bowlBotY + L.bowlH * 0.20],
    [L.rBowlRim * 0.84, L.bowlBotY + L.bowlH * 0.54],
    [L.rBowlRim, L.bowlRimY - 0.032 * S],
    [L.rBowlRim + 0.030 * S, L.bowlRimY - 0.010 * S],
    [L.rBowlRim + 0.022 * S, L.bowlRimY + 0.014 * S],
    [L.rBowlRim - 0.028 * S, L.bowlRimY + 0.010 * S],
    [L.rBowlRim * 0.80, L.bowlBotY + L.bowlH * 0.56],
    [L.rBowlBot * 0.82, L.bowlBotY + 0.055 * S],
    [0, L.bowlBotY + 0.048 * S]
  ], 18);
  const bowlMesh = markNamedPart(makeMesh('brazier_fire_bowl', bowlGeo, matIron));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry(L.rBowlRim + 0.018 * S, 0.016 * S, 8, 24);
  const rimBand = markNamedPart(makeMesh('brazier_rim_band', rimBandGeo, matBrass));
  rimBand.rotation.x = Math.PI / 2;
  rimBand.position.set(0, L.bowlRimY - 0.026 * S, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const ribCount = L.legCount * 2;
  for (let rIdx = 0; rIdx < ribCount; rIdx++) {
    const rAng = (rIdx / ribCount) * Math.PI * 2 + (L.legCount === 4 ? Math.PI / 4 : Math.PI / 6);
    const rcx = Math.sin(rAng);
    const rcz = Math.cos(rAng);
    const rimRivet = makeMesh(`brazier_rim_rivet_${rIdx + 1}`, rivetGeo, matBrass);
    rimRivet.position.set(rcx * (L.rBowlRim + 0.032 * S), L.bowlRimY - 0.026 * S, rcz * (L.rBowlRim + 0.032 * S));
    animGroup.add(rimRivet);

    if (rIdx % 2 === 1) {
      const ribGeo = makeTaperedTube(
        [
          [rcx * (L.rBowlBot * 1.15), L.bowlBotY + L.bowlH * 0.16, rcz * (L.rBowlBot * 1.15)],
          [rcx * (L.rBowlRim * 0.86), L.bowlBotY + L.bowlH * 0.54, rcz * (L.rBowlRim * 0.86)],
          [rcx * (L.rBowlRim + 0.014 * S), L.bowlRimY - 0.028 * S, rcz * (L.rBowlRim + 0.014 * S)]
        ],
        [0.014 * S, 0.016 * S, 0.018 * S],
        8, 6,
        { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true }
      );
      animGroup.add(makeMesh(`brazier_bowl_rib_${rIdx + 1}`, ribGeo, matIron));
      ribGeo.dispose();
    }
  }
  rivetGeo.dispose();

  // 5. Interior Ash Bed, Charred Logs & Glowing Coals (Top-Down Hero Detail)
  const ashGeo = makeSmoothBlob(L.rBowlRim * 0.72, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.2, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 11
  });
  const ashMound = markNamedPart(makeMesh('brazier_ash_bed', ashGeo, matAsh));
  ashMound.position.set(0, L.coalBedY, 0);
  animGroup.add(ashMound);
  ashGeo.dispose();

  for (let lIdx = 0; lIdx < 3; lIdx++) {
    const lAng = (lIdx / 3) * Math.PI * 2 + 0.35;
    const halfLen = 0.145 * S;
    const tiltY = (rand() - 0.5) * 0.025 * S;
    const lx = Math.cos(lAng) * halfLen;
    const lz = Math.sin(lAng) * halfLen;
    const logGeo = makeTaperedTube(
      [[-lx * 0.85, L.coalBedY + 0.028 * S + tiltY, -lz * 0.85], [0, L.coalBedY + 0.056 * S, 0], [lx, L.coalBedY + 0.072 * S - tiltY, lz]],
      [0.026 * S, 0.030 * S, 0.022 * S],
      8, 7,
      { capEnds: true }
    );
    const logMesh = makeMesh(`brazier_charred_log_${lIdx + 1}`, logGeo, matLog);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.036 * S, 0)));
  const emberCoords = [
    [0.0, 0.048, 0.0, 1.15],
    [0.105, 0.034, 0.065, 0.92],
    [-0.11, 0.036, 0.055, 0.88],
    [0.05, 0.032, -0.11, 0.95],
    [-0.085, 0.030, -0.085, 0.84],
    [0.125, 0.025, -0.04, 0.78],
    [-0.03, 0.040, 0.12, 0.82]
  ];
  for (let eIdx = 0; eIdx < emberCoords.length; eIdx++) {
    const [ex, ey, ez, es] = emberCoords[eIdx];
    const ember = makeMesh(`brazier_ember_${eIdx + 1}`, emberGeo, matEmber, false);
    ember.position.set(ex * S, L.coalBedY + ey * S, ez * S);
    ember.scale.setScalar(es);
    ember.rotation.set(rand() * 2.4, rand() * 3.1, rand() * 1.8);
    animGroup.add(ember);
  }
  emberGeo.dispose();

  // 6. Standard Energy Core Pivot + Optional Stylized Flame & Draped Side Chains
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coalBedY + 0.04 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 1.5 }
  }));

  if (L.hasFlameAndChains) {
    const flameCoreGeo = makeLatheProfile([
      [0, 0],
      [0.068 * S, 0.035 * S],
      [0.078 * S, 0.095 * S],
      [0.052 * S, 0.175 * S],
      [0.020 * S, 0.245 * S],
      [0, 0.285 * S]
    ], 10);
    const flameCore = markNamedPart(makeMesh('brazier_flame_core', flameCoreGeo, matFlameCore, false));
    corePivot.add(flameCore);
    flameCoreGeo.dispose();

    for (let fIdx = 0; fIdx < 3; fIdx++) {
      const fAng = (fIdx / 3) * Math.PI * 2 + 0.4;
      const fx = Math.cos(fAng);
      const fz = Math.sin(fAng);
      const tongueGeo = makeTaperedTube(
        [
          [fx * 0.068 * S, 0.015 * S, fz * 0.068 * S],
          [fx * 0.092 * S, 0.115 * S, fz * 0.092 * S],
          [fx * 0.045 * S - fz * 0.025 * S, 0.235 * S, fz * 0.045 * S + fx * 0.025 * S],
          [fx * 0.012 * S, 0.345 * S + fIdx * 0.025 * S, fz * 0.012 * S]
        ],
        [0.042 * S, 0.046 * S, 0.026 * S, 0.004 * S],
        12, 7,
        { capEnds: true }
      );
      corePivot.add(makeMesh(`brazier_flame_tongue_${fIdx + 1}`, tongueGeo, matFlameOuter, false));
      tongueGeo.dispose();
    }

    const ringGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 6, 12);
    for (let cIdx = 0; cIdx < legAnchors.length; cIdx++) {
      const a0 = legAnchors[cIdx];
      const a1 = legAnchors[(cIdx + 1) % legAnchors.length];

      const hangRing = makeMesh(`brazier_side_ring_${cIdx + 1}`, ringGeo, matBrass);
      hangRing.position.set(a0.rimX * 1.03, L.bowlRimY - 0.068 * S, a0.rimZ * 1.03);
      hangRing.rotation.y = a0.ang;
      animGroup.add(hangRing);

      const midAng = a0.ang + Math.PI / L.legCount;
      const midR = L.rBowlRim * 0.98;
      const chainGeo = makeTaperedTube(
        [
          [a0.rimX * 1.01, L.bowlRimY - 0.068 * S, a0.rimZ * 1.01],
          [Math.sin(midAng) * midR, L.bowlRimY - 0.185 * S, Math.cos(midAng) * midR],
          [a1.rimX * 1.01, L.bowlRimY - 0.068 * S, a1.rimZ * 1.01]
        ],
        [0.009 * S, 0.010 * S, 0.009 * S],
        10, 6,
        { capEnds: true }
      );
      animGroup.add(makeMesh(`brazier_swag_chain_${cIdx + 1}`, chainGeo, matIron));
      chainGeo.dispose();
    }
    ringGeo.dispose();
  }

  // 7. Sockets & Analytical Colliders
  addSocket('flame_fx', corePivot, [0, 0.05 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.bowlRimY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_brazier_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthTopY * 0.5, 0],
    halfExtents: [L.rPlinthBot, L.plinthTopY * 0.5, L.rPlinthBot],
    layer: 'prop'
  });
  addCollider({
    name: 'col_brazier_stand',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, (L.plinthTopY + L.bowlRimY) * 0.5, 0],
    radius: L.rBowlRim + 0.03 * S,
    height: Math.max(0.2 * S, L.bowlRimY - L.plinthTopY),
    axis: 'y',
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
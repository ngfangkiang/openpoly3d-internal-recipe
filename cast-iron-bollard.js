// Asset: cast_iron_bollard | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Heritage cast iron street bollard with fluted shaft, anchor flange bolts, optional lantern cap & chain lugs.

export const meta = {
  id: 'cast_iron_bollard',
  name: 'Cast Iron Bollard',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'boundary_marker', 'customizable_colorway'],
  sceneTags: ['street', 'bollard', 'cast_iron', 'lamp', 'victorian', 'city', 'prop', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown finial anchor for small decorative toppers or status indicators',
    snap_left: 'Left chain lug anchor (+X) for connecting barrier chains between bollards',
    snap_right: 'Right chain lug anchor (-X) for connecting barrier chains between bollards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'victorian_black',
      options: ['victorian_black', 'heritage_green', 'harbor_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bollardHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.75,
      max: 1.25,
      step: 0.05
    },
    hasLanternCap: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasChainLugs: {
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
      label: 'Victorian Lantern Bollard',
      values: {
        colorway: 'victorian_black',
        accentColor: '',
        bollardHeight: 0.96,
        hasLanternCap: true,
        hasChainLugs: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Harbor Post',
      values: {
        colorway: 'harbor_navy',
        accentColor: '',
        bollardHeight: 0.75,
        hasLanternCap: false,
        hasChainLugs: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Park Promenade Bollard',
      values: {
        colorway: 'heritage_green',
        accentColor: '',
        bollardHeight: 1.25,
        hasLanternCap: true,
        hasChainLugs: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Nighttime Gaslight Bollard',
      values: {
        colorway: 'victorian_black',
        accentColor: '#FF9E2C',
        bollardHeight: 1.05,
        hasLanternCap: true,
        hasChainLugs: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Heritage Cannon-Top Bollard',
      values: {
        colorway: 'heritage_green',
        accentColor: '#00E5FF',
        bollardHeight: 0.90,
        hasLanternCap: false,
        hasChainLugs: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'victorian_street_lamp',
    'heavy_iron_chain_link',
    'cast_iron_park_bench',
    'street_corner_hydrant'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeStrutBetween,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['victorian_black', 'heritage_green', 'harbor_navy'], 'victorian_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bollardHeight = clamp(options.bollardHeight, 0.75, 1.25, 0.96);
  const hasLanternCap = options.hasLanternCap !== undefined ? Boolean(options.hasLanternCap) : true;
  const hasChainLugs = options.hasChainLugs !== undefined ? Boolean(options.hasChainLugs) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bollardHeight, hasLanternCap, hasChainLugs, nightMode, scale: scaleVal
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
    victorian_black: { iron: '#2E343D', ironDark: '#20252C', trim: '#D4A24C', plinth: '#6B727D', glow: '#FF9E2C' },
    heritage_green:  { iron: '#274C3B', ironDark: '#1C362A', trim: '#D8B052', plinth: '#837C70', glow: '#FFB347' },
    harbor_navy:     { iron: '#2B3E54', ironDark: '#1E2C3C', trim: '#B8C4D0', plinth: '#565E69', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.victorian_black;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = bollardHeight * S;
  const plinthH = 0.052 * S;
  const flangeH = 0.042 * S;
  const rPlinth = 0.175 * S;
  const rFlange = 0.155 * S;
  const rShaftBot = 0.106 * S;
  const rShaftMid = 0.088 * S;
  const rShaftTop = 0.078 * S;
  const yBaseTop = plinthH + flangeH;
  const capH = hasLanternCap ? 0.215 * S : 0.145 * S;
  const yShoulder = totalH - capH;
  const yWaist = yBaseTop + (yShoulder - yBaseTop) * 0.44;
  const yMedallion = yBaseTop + (yShoulder - yBaseTop) * 0.68;
  const yLug = yShoulder - 0.036 * S;
  const rMedallion = 0.044 * S;
  const rBolt = 0.013 * S;
  const rFlute = 0.013 * S;
  const rLugX = rShaftTop + 0.048 * S;

  const L = strictLayout({
    S, totalH, plinthH, flangeH, rPlinth, rFlange,
    rShaftBot, rShaftMid, rShaftTop, yBaseTop, capH,
    yShoulder, yWaist, yMedallion, yLug, rMedallion,
    rBolt, rFlute, rLugX, hasLanternCap, hasChainLugs
  });

  const matPlinth = makeMat('mat_bollard_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_bollard_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.48,
    metalness: 0.48,
    hdrMetalness: 0.82,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matIronDark = makeMat('mat_bollard_iron_dark', 'secondary_trim', {
    color: pal.ironDark,
    roughness: 0.54,
    metalness: 0.46,
    hdrMetalness: 0.78,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_bollard_brass', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_bollard_glass', 'glass_clear', {
    color: '#DDF2FA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_bollard_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.victorian_black;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bollard_plinth) matByName.mat_bollard_plinth.color.set(p.plinth);
    if (matByName.mat_bollard_iron) matByName.mat_bollard_iron.color.set(p.iron);
    if (matByName.mat_bollard_iron_dark) matByName.mat_bollard_iron_dark.color.set(p.ironDark);
    if (matByName.mat_bollard_brass) matByName.mat_bollard_brass.color.set(p.trim);
    if (matByName.mat_bollard_glow) {
      matByName.mat_bollard_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bollard_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_bollard_glow, gHex, 1.65);
    }
  });

  const radSeg = lodSeg(24, 16);

  // 1. Stone curb plinth pad (octagonal beveled anchor)
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.009 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('bollard_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Primary cast-iron lathe shaft (flange -> ogee skirt -> tapered body -> shoulder collar)
  const shaftPairs = [
    [0, L.plinthH - 0.008 * S],
    [L.rFlange, L.plinthH - 0.008 * S],
    [L.rFlange, L.plinthH + L.flangeH * 0.72],
    [L.rFlange * 0.90, L.yBaseTop],
    [L.rShaftBot * 1.18, L.yBaseTop + 0.024 * S],
    [L.rShaftBot * 1.08, L.yBaseTop + 0.068 * S],
    [L.rShaftBot, L.yBaseTop + 0.105 * S],
    [L.rShaftMid * 1.02, L.yWaist - 0.022 * S],
    [L.rShaftMid * 1.10, L.yWaist],
    [L.rShaftMid * 0.98, L.yWaist + 0.024 * S],
    [L.rShaftTop * 1.03, L.yShoulder - 0.048 * S],
    [L.rShaftTop * 1.16, L.yShoulder - 0.022 * S],
    [L.rShaftTop * 1.14, L.yShoulder],
    [L.rShaftTop * 0.96, L.yShoulder + 0.012 * S],
    [0, L.yShoulder + 0.012 * S]
  ];
  const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile(shaftPairs, radSeg, null, 38));
  const shaftMesh = markNamedPart(makeMesh('bollard_shaft', shaftGeo, matIron));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // 3. Six chunky hex anchor bolts seated on base flange
  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.08, 0.022 * S, 6));
  const rBoltRing = L.rFlange * 0.80;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bolt = makeMesh(`bollard_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(a) * rBoltRing, L.plinthH + L.flangeH * 0.82, Math.sin(a) * rBoltRing);
    bolt.rotation.y = -a;
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 4. Eight sculpted cast-iron vertical flutes around lower shaft
  const fluteBotY = L.yBaseTop + 0.085 * S;
  const fluteTopY = L.yWaist - 0.032 * S;
  const fluteH = Math.max(0.08 * S, fluteTopY - fluteBotY);
  const fluteMidY = (fluteBotY + fluteTopY) * 0.5;
  const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rFlute * 1.65, fluteH, L.rFlute * 1.45, 0.006 * S, 2, 2.35, 0.88));
  const rFluteOrbit = (L.rShaftBot + L.rShaftMid) * 0.5 - 0.002 * S;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const flute = makeMesh(`bollard_flute_${i + 1}`, fluteGeo, matIronDark);
    flute.position.set(Math.cos(a) * rFluteOrbit, fluteMidY, Math.sin(a) * rFluteOrbit);
    flute.rotation.y = -a + Math.PI / 2;
    animGroup.add(flute);
  }
  fluteGeo.dispose();

  // 5. Decorative brass astragal waist ring & upper shoulder bead ring
  const waistRingGeo = new THREE.TorusGeometry(L.rShaftMid * 1.10, 0.011 * S, 10, radSeg);
  const waistRing = markNamedPart(makeMesh('bollard_waist_ring', waistRingGeo, matBrass));
  waistRing.rotation.x = Math.PI / 2;
  waistRing.position.set(0, L.yWaist, 0);
  animGroup.add(waistRing);
  waistRingGeo.dispose();

  const neckRingGeo = new THREE.TorusGeometry(L.rShaftTop * 1.15, 0.011 * S, 10, radSeg);
  const neckRing = markNamedPart(makeMesh('bollard_neck_ring', neckRingGeo, matBrass));
  neckRing.rotation.x = Math.PI / 2;
  neckRing.position.set(0, L.yShoulder - 0.012 * S, 0);
  animGroup.add(neckRing);
  neckRingGeo.dispose();

  // 6. Front (+Z) cast municipal crest medallion + circular canvas decal
  const rShaftAtMed = L.rShaftMid * 0.45 + L.rShaftTop * 0.55;
  const bossGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rMedallion, L.rMedallion * 1.06, 0.022 * S, 18));
  bossGeo.rotateX(Math.PI / 2);
  const medallionBoss = markNamedPart(makeMesh('bollard_medallion_boss', bossGeo, matBrass));
  medallionBoss.position.set(0, L.yMedallion, rShaftAtMed - 0.002 * S);
  animGroup.add(medallionBoss);
  bossGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_bollard_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#262D36';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E5B95C';
    ctx2d.lineWidth = w * 0.045;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E5B95C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.52);
    ctx2d.lineTo(cx + r * 0.34, cy - r * 0.28);
    ctx2d.lineTo(cx + r * 0.24, cy + r * 0.26);
    ctx2d.lineTo(cx, cy + r * 0.44);
    ctx2d.lineTo(cx - r * 0.24, cy + r * 0.26);
    ctx2d.lineTo(cx - r * 0.34, cy - r * 0.28);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#262D36';
    ctx2d.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('1898', cx, cy + r * 0.02, w * 0.52);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });

  mountSurfaceDecal('bollard_crest_decal', medallionBoss, matCrestDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 7. Rear (-Z) inspection hatch plate + rivets (back_34 detail)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.018 * S, 0.005 * S, 2, 2.4));
  const rearPlate = markNamedPart(makeMesh('bollard_rear_plate', rearPlateGeo, matIronDark));
  rearPlate.position.set(0, L.yMedallion - 0.025 * S, -(rShaftAtMed - 0.002 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rearRivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const [idx, ry] of [[1, 0.032 * S], [2, -0.032 * S]]) {
    const rv = makeMesh(`bollard_rear_rivet_${idx}`, rearRivetGeo, matBrass);
    rv.position.set(0, L.yMedallion - 0.025 * S + ry, -(rShaftAtMed + 0.008 * S));
    animGroup.add(rv);
  }
  rearRivetGeo.dispose();

  // 8. Top Cap Assembly (Lantern Cap vs Classic Cannon-Top Dome)
  let topSocketY = L.totalH;
  if (L.hasLanternCap) {
    const lanternBaseY = L.yShoulder;
    const lensH = 0.098 * S;
    const lensTopY = lanternBaseY + 0.018 * S + lensH;
    const rLens = L.rShaftTop * 0.84;
    const rCore = rLens * 0.56;

    const lBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, lanternBaseY - 0.006 * S],
      [L.rShaftTop * 1.06, lanternBaseY - 0.006 * S],
      [L.rShaftTop * 1.02, lanternBaseY + 0.018 * S],
      [rLens * 0.96, lanternBaseY + 0.024 * S],
      [0, lanternBaseY + 0.024 * S]
    ], radSeg, null, 35));
    const lBase = markNamedPart(makeMesh('bollard_lantern_base', lBaseGeo, matIronDark));
    animGroup.add(lBase);
    lBaseGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, lanternBaseY + 0.020 * S],
      [rCore, lanternBaseY + 0.020 * S],
      [rCore * 1.04, lanternBaseY + 0.020 * S + lensH * 0.5],
      [rCore * 0.85, lensTopY - 0.008 * S],
      [0, lensTopY - 0.004 * S]
    ], lodSeg(16, 12), null, 45);
    const glowCore = markNamedPart(makeMesh('bollard_lantern_core', coreGeo, matGlow, false));
    animGroup.add(glowCore);
    coreGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, lanternBaseY + 0.016 * S],
      [rLens, lanternBaseY + 0.016 * S],
      [rLens * 1.03, lanternBaseY + 0.016 * S + lensH * 0.5],
      [rLens, lensTopY + 0.004 * S],
      [0, lensTopY + 0.004 * S]
    ], radSeg, null, 50);
    const glassLens = markNamedPart(makeMesh('bollard_lantern_glass', glassGeo, matGlass, false));
    animGroup.add(glassLens);
    glassGeo.dispose();

    // Four vertical cast-iron cage guard struts around the lantern lens
    const rCage = rLens + 0.012 * S;
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const cx = Math.cos(a) * rCage;
      const cz = Math.sin(a) * rCage;
      makeStrutBetween(
        `bollard_cage_bar_${i + 1}`,
        [cx, lanternBaseY + 0.010 * S, cz],
        [cx, lensTopY + 0.008 * S, cz],
        0.0085 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Domed crown roof + acorn finial
    const hoodTopY = lensTopY + 0.068 * S;
    const finialTopY = hoodTopY + 0.036 * S;
    topSocketY = finialTopY;
    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, lensTopY - 0.006 * S],
      [L.rShaftTop * 1.24, lensTopY - 0.006 * S],
      [L.rShaftTop * 1.22, lensTopY + 0.014 * S],
      [L.rShaftTop * 0.94, lensTopY + 0.038 * S],
      [L.rShaftTop * 0.52, hoodTopY - 0.008 * S],
      [L.rShaftTop * 0.28, hoodTopY],
      [0, hoodTopY]
    ], radSeg, null, 40));
    const hoodMesh = markNamedPart(makeMesh('bollard_lantern_hood', hoodGeo, matIron));
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, hoodTopY - 0.006 * S],
      [0.016 * S, hoodTopY - 0.006 * S],
      [0.024 * S, hoodTopY + 0.012 * S],
      [0.018 * S, hoodTopY + 0.026 * S],
      [0.006 * S, finialTopY - 0.003 * S],
      [0, finialTopY]
    ], lodSeg(16, 12), null, 45));
    const finialMesh = markNamedPart(makeMesh('bollard_finial', finialGeo, matBrass));
    animGroup.add(finialMesh);
    finialGeo.dispose();
  } else {
    // Classic cannon-top dome cap + reflective safety collar band
    const bandBotY = L.yShoulder + 0.004 * S;
    const bandTopY = bandBotY + 0.032 * S;
    const bandGeo = makeLatheProfile([
      [0, bandBotY],
      [L.rShaftTop * 1.03, bandBotY],
      [L.rShaftTop * 1.03, bandTopY],
      [0, bandTopY]
    ], radSeg, null, 40);
    const reflectorBand = markNamedPart(makeMesh('bollard_reflector_band', bandGeo, matGlow, false));
    animGroup.add(reflectorBand);
    bandGeo.dispose();

    const domeBaseY = bandTopY - 0.004 * S;
    const domeTopY = domeBaseY + 0.095 * S;
    topSocketY = domeTopY + 0.022 * S;
    const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, domeBaseY],
      [L.rShaftTop * 1.14, domeBaseY],
      [L.rShaftTop * 1.12, domeBaseY + 0.016 * S],
      [L.rShaftTop * 0.98, domeBaseY + 0.044 * S],
      [L.rShaftTop * 0.72, domeBaseY + 0.072 * S],
      [L.rShaftTop * 0.36, domeTopY - 0.006 * S],
      [0, domeTopY]
    ], radSeg, null, 45));
    const domeMesh = markNamedPart(makeMesh('bollard_dome_cap', domeGeo, matIron));
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const knobGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(0.022 * S, 14, 10));
    const knobMesh = markNamedPart(makeMesh('bollard_finial_knob', knobGeo, matBrass));
    knobMesh.position.set(0, domeTopY + 0.006 * S, 0);
    animGroup.add(knobMesh);
    knobGeo.dispose();
  }

  // 9. Optional Side Chain Lugs & Forged Iron Shackle Rings (+X and -X)
  if (L.hasChainLugs) {
    const lugPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, 0.048 * S, 0.006 * S, 2, 2.4));
    const lugEyeGeo = new THREE.TorusGeometry(0.022 * S, 0.0085 * S, 8, 16);
    const shackleGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 16);

    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const plate = makeMesh(`bollard_lug_plate_${tag}`, lugPlateGeo, matIronDark);
      plate.position.set(sx * (L.rShaftTop + 0.004 * S), L.yLug, 0);
      animGroup.add(plate);

      const eye = makeMesh(`bollard_lug_eye_${tag}`, lugEyeGeo, matIron);
      eye.position.set(sx * (L.rShaftTop + 0.026 * S), L.yLug, 0);
      animGroup.add(eye);

      const shackle = markNamedPart(makeMesh(`bollard_chain_ring_${tag}`, shackleGeo, matBrass));
      shackle.rotation.y = Math.PI / 2;
      shackle.rotation.z = sx * 0.14;
      shackle.position.set(sx * L.rLugX, L.yLug - 0.028 * S, 0);
      animGroup.add(shackle);
    }
    lugPlateGeo.dispose();
    lugEyeGeo.dispose();
    shackleGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('snap_left', animGroup, [L.rLugX + 0.022 * S, L.yLug - 0.028 * S, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [-(L.rLugX + 0.022 * S), L.yLug - 0.028 * S, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_bollard_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}
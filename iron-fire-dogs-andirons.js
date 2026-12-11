// Asset: iron_fire_dogs_andirons | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Matched pair of forged wrought-iron fireplace andirons (fire dogs) with sculpted finials,
// rear spit-hooks, optional ember grate, stacked split oak logs, and day/night glowing coals.

export const meta = {
  id: 'iron_fire_dogs_andirons',
  name: 'Iron Fire Dogs Andirons',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hearth_fixture', 'heat_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'fireplace', 'andirons', 'fire_dogs', 'hearth', 'wrought_iron', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of stacked firewood or hearth cradle for kettle, grate pot, or flame VFX',
    slot_1: 'Lower ember bed center for fire, smoke, or warm hearth VFX emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'brass_manor', 'tarnished_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pairSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.80,
      step: 0.02
    },
    finialStyle: {
      type: 'select',
      group: 'structure',
      default: 'brass_orb',
      options: ['brass_orb', 'forged_scroll', 'castle_crest']
    },
    hasFirewoodAndEmbers: {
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
      label: 'Forged Iron Hearth Pair',
      values: { colorway: 'forged_iron', accentColor: '', pairSpan: 0.56, finialStyle: 'brass_orb', hasFirewoodAndEmbers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Scroll Dogs',
      values: { colorway: 'forged_iron', accentColor: '', pairSpan: 0.44, finialStyle: 'forged_scroll', hasFirewoodAndEmbers: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Manor Crest Hearth',
      values: { colorway: 'brass_manor', accentColor: '', pairSpan: 0.78, finialStyle: 'castle_crest', hasFirewoodAndEmbers: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Glowing Night Embers',
      values: { colorway: 'tarnished_bronze', accentColor: '#FF6B1A', pairSpan: 0.60, finialStyle: 'brass_orb', hasFirewoodAndEmbers: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Brass Scroll Pair',
      values: { colorway: 'brass_manor', accentColor: '#FF9E2C', pairSpan: 0.68, finialStyle: 'forged_scroll', hasFirewoodAndEmbers: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wrought_iron_fireplace_tools',
    'hearth_firewood_log_rack',
    'cast_iron_hearth_cauldron',
    'medieval_stone_fireplace_mantel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'brass_manor', 'tarnished_bronze'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pairSpan = clamp(options.pairSpan, 0.42, 0.80, 0.56);
  const finialStyle = pick(options.finialStyle, ['brass_orb', 'forged_scroll', 'castle_crest'], 'brass_orb');
  const hasFirewoodAndEmbers = options.hasFirewoodAndEmbers !== undefined ? Boolean(options.hasFirewoodAndEmbers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pairSpan, finialStyle, hasFirewoodAndEmbers, nightMode, scale: scaleVal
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
    forged_iron:      { iron: '#363C45', soot: '#262A30', brass: '#D4A24C', bark: '#5C402B', woodCut: '#B88754', charcoal: '#2B292B', ember: '#FF6E1A' },
    brass_manor:      { iron: '#3E3936', soot: '#2A2624', brass: '#E2B653', bark: '#69462C', woodCut: '#C6955E', charcoal: '#302C2B', ember: '#FF8C24' },
    tarnished_bronze: { iron: '#4B443B', soot: '#312C26', brass: '#B68A4C', bark: '#523A28', woodCut: '#A97B4C', charcoal: '#292728', ember: '#FF5A1F' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const halfSpan = pairSpan * 0.5 * S;
  const footPadH = 0.024 * S;
  const legSpreadX = 0.115 * S;
  const archApexY = 0.145 * S;
  const frontZ = 0.24 * S;
  const rearZ = -0.26 * S;
  const billetW = 0.044 * S;
  const billetH = 0.040 * S;
  const billetY = archApexY + 0.008 * S;
  const billetTopY = billetY + billetH * 0.5;
  const billetMidZ = (frontZ - 0.09 * S + rearZ + 0.04 * S) * 0.5;
  const postH = 0.34 * S;
  const postTopY = archApexY + postH;
  const rColumn = 0.030 * S;
  const rFinial = 0.056 * S;
  const rRing = 0.040 * S;
  const rRivet = 0.0095 * S;
  const grateBarH = 0.018 * S;
  const rLog = 0.064 * S;
  const logRow1Y = billetTopY + grateBarH + rLog - 0.006 * S;
  const logRow2Y = logRow1Y + rLog * Math.sqrt(3) * 0.90;
  const logTopY = logRow2Y + rLog;
  const L = strictLayout({
    S, halfSpan, footPadH, legSpreadX, archApexY, frontZ, rearZ,
    billetW, billetH, billetY, billetTopY, billetMidZ,
    postH, postTopY, rColumn, rFinial, rRing, rRivet,
    grateBarH, rLog, logRow1Y, logRow2Y, logTopY
  });

  const matIron = makeMat('mat_andiron_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.42,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matSoot = makeMat('mat_andiron_soot', 'stone_mineral', {
    color: pal.soot,
    roughness: 0.62,
    metalness: 0.32,
    hdrMetalness: 0.55,
    microKind: 'stone'
  });
  const matBrass = makeMat('mat_andiron_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matBark = makeMat('mat_firewood_bark', 'wood_natural', {
    color: pal.bark,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'bark'
  });
  const matWoodCut = makeMat('mat_firewood_cut', 'wood_natural', {
    color: pal.woodCut,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matCharcoal = makeMat('mat_hearth_charcoal', 'stone_mineral', {
    color: pal.charcoal,
    roughness: 0.90,
    metalness: 0.03,
    microKind: 'stone'
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.30,
    metalness: 0.06,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_andiron_iron) matByName.mat_andiron_iron.color.set(p.iron);
    if (matByName.mat_andiron_soot) matByName.mat_andiron_soot.color.set(p.soot);
    if (matByName.mat_andiron_brass) matByName.mat_andiron_brass.color.set(p.brass);
    if (matByName.mat_firewood_bark) matByName.mat_firewood_bark.color.set(p.bark);
    if (matByName.mat_firewood_cut) matByName.mat_firewood_cut.color.set(p.woodCut);
    if (matByName.mat_hearth_charcoal) matByName.mat_hearth_charcoal.color.set(p.charcoal);
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hearth_ember, eHex, 0.28);
      setNightEmissive(matByName.mat_hearth_ember, eHex, 1.65);
    }
  });

  const matCrestDecal = makeCanvasDecal('mat_andiron_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.35, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.25);
    ctx2d.quadraticCurveTo(cx + w * 0.16, cy - w * 0.04, cx + w * 0.09, cy + w * 0.18);
    ctx2d.lineTo(cx, cy + w * 0.10);
    ctx2d.lineTo(cx - w * 0.09, cy + w * 0.18);
    ctx2d.quadraticCurveTo(cx - w * 0.16, cy - w * 0.04, cx, cy - w * 0.25);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.42 });

  // Shared reusable geometries for left & right andirons
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.footPadH, 0.072 * S, 0.008 * S, 1, 2.4, 0.88));
  const rearFootPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footPadH, 0.068 * S, 0.008 * S, 1, 2.4, 0.88));

  const archPts = [
    [-L.legSpreadX, L.footPadH * 0.65, 0],
    [-L.legSpreadX * 0.86, L.archApexY * 0.58, 0],
    [-L.legSpreadX * 0.42, L.archApexY * 0.96, 0],
    [0, L.archApexY, 0],
    [L.legSpreadX * 0.42, L.archApexY * 0.96, 0],
    [L.legSpreadX * 0.86, L.archApexY * 0.58, 0],
    [L.legSpreadX, L.footPadH * 0.65, 0]
  ];
  const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    archPts,
    [0.017 * S, 0.019 * S, 0.022 * S, 0.024 * S, 0.022 * S, 0.019 * S, 0.017 * S],
    lodSeg(18, 12), lodSeg(8, 6),
    { profile: 'rect', aspect: 1.25, squareness: 0.68, normalHint: [0, 0, 1] }
  ));

  const billetLen = (L.frontZ - L.rearZ) + 0.02 * S;
  const billetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.billetW, L.billetH, billetLen, 0.008 * S, 1, 2.4));

  const rearLegPts = [
    [0, L.billetY, 0.018 * S],
    [0, L.billetY * 0.55, 0.006 * S],
    [0, L.footPadH * 0.65, 0]
  ];
  const rearLegGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    rearLegPts, [0.021 * S, 0.019 * S, 0.017 * S],
    lodSeg(8, 6), lodSeg(8, 6),
    { profile: 'rect', aspect: 1.0, squareness: 0.65, normalHint: [1, 0, 0] }
  ));

  const colPairs = [
    [0, 0],
    [L.rColumn * 1.38, 0],
    [L.rColumn * 1.42, 0.032 * S],
    [L.rColumn * 1.02, 0.062 * S],
    [L.rColumn * 0.86, 0.115 * S],
    [L.rColumn * 1.24, 0.175 * S],
    [L.rColumn * 0.82, 0.235 * S],
    [L.rColumn * 0.94, 0.295 * S],
    [L.rColumn * 1.28, L.postH - 0.018 * S],
    [L.rColumn * 1.06, L.postH],
    [0, L.postH]
  ];
  const columnGeo = makeLatheProfile(colPairs, lodSeg(14, 10), null, 38);

  const collarGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rColumn * 1.48, -0.014 * S],
    [L.rColumn * 1.58, 0],
    [L.rColumn * 1.48, 0.014 * S],
    [0, 0.014 * S]
  ], lodSeg(14, 10), null, 35);

  const medallionR = 0.044 * S;
  const medallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(medallionR * 2.0, medallionR * 2.0, 0.022 * S, 0.018 * S, 1, 2.2));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0085 * S, 8, lodSeg(16, 12));
  const stapleGeo = new THREE.TorusGeometry(0.015 * S, 0.0055 * S, 6, 10);

  const stopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0], [0.018 * S, 0], [0.010 * S, 0.048 * S], [0, 0.058 * S], [-0.010 * S, 0.048 * S]],
    0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));

  const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [[0, 0, 0], [0, -0.008 * S, -0.036 * S], [0, 0.024 * S, -0.056 * S], [0, 0.046 * S, -0.048 * S]],
    [0.010 * S, 0.009 * S, 0.0075 * S, 0.0055 * S],
    lodSeg(10, 8), 6,
    { profile: 'round' }
  ));

  // Finial geometries by finialStyle
  let orbGeo = null;
  let orbSpireGeo = null;
  let scrollGeoL = null;
  let scrollGeoR = null;
  let crestShieldGeo = null;
  let crestCrownGeo = null;

  if (finialStyle === 'brass_orb') {
    orbGeo = makeLatheProfile([
      [0, 0],
      [L.rColumn * 0.92, 0],
      [L.rColumn * 0.72, 0.022 * S],
      [L.rFinial * 0.96, 0.060 * S],
      [L.rFinial * 1.02, 0.092 * S],
      [L.rFinial * 0.76, 0.132 * S],
      [L.rColumn * 0.50, 0.156 * S],
      [0, 0.162 * S]
    ], lodSeg(16, 12), null, 45);
    orbSpireGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.012 * S, 0.024 * S],
      [0.016 * S, 0.038 * S],
      [0, 0.068 * S]
    ], lodSeg(12, 8), null, 40);
  } else if (finialStyle === 'forged_scroll') {
    const mkScroll = (sgn) => makeTaperedTube([
      [0, 0, 0],
      [sgn * 0.016 * S, 0.048 * S, 0],
      [sgn * 0.062 * S, 0.105 * S, 0],
      [sgn * 0.082 * S, 0.148 * S, 0],
      [sgn * 0.052 * S, 0.168 * S, 0],
      [sgn * 0.028 * S, 0.145 * S, 0],
      [sgn * 0.044 * S, 0.126 * S, 0]
    ], [0.013 * S, 0.012 * S, 0.010 * S, 0.009 * S, 0.008 * S, 0.007 * S, 0.006 * S],
    lodSeg(14, 10), 6, { profile: 'rect', aspect: 1.3, squareness: 0.65, normalHint: [0, 0, 1] });
    scrollGeoL = bakeConvexEdgeHighlight(mkScroll(1));
    scrollGeoR = bakeConvexEdgeHighlight(mkScroll(-1));
    orbSpireGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.016 * S, 0], [0.016 * S, 0], [0.022 * S, 0.065 * S], [0, 0.125 * S], [-0.022 * S, 0.065 * S]],
      0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
  } else {
    crestShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.046 * S, 0], [0.046 * S, 0], [0.058 * S, 0.072 * S], [0.040 * S, 0.142 * S], [0, 0.172 * S], [-0.040 * S, 0.142 * S], [-0.058 * S, 0.072 * S]],
      0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    crestCrownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.036 * S, 0], [0.036 * S, 0], [0.044 * S, 0.052 * S], [0.018 * S, 0.028 * S], [0, 0.064 * S], [-0.018 * S, 0.028 * S], [-0.044 * S, 0.052 * S]],
      0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
    ));
  }

  for (const [side, tag] of [[1, 'l'], [-1, 'r']]) {
    const cx = side * L.halfSpan;

    // Front arch + foot pads
    const arch = markNamedPart(makeMesh(`andiron_arch_${tag}`, archGeo, matIron));
    arch.position.set(cx, 0, L.frontZ);
    animGroup.add(arch);

    for (const [fSign, fTag] of [[1, 'o'], [-1, 'i']]) {
      const fPad = makeMesh(`andiron_foot_${tag}_${fTag}`, footPadGeo, matSoot);
      fPad.position.set(cx + fSign * L.legSpreadX, L.footPadH * 0.5, L.frontZ);
      animGroup.add(fPad);
    }

    // Horizontal billet bar + rear leg + rear foot pad
    const billet = markNamedPart(makeMesh(`andiron_billet_${tag}`, billetGeo, matIron));
    billet.position.set(cx, L.billetY, (L.frontZ + L.rearZ) * 0.5);
    animGroup.add(billet);

    const rearLeg = makeMesh(`andiron_rear_leg_${tag}`, rearLegGeo, matIron);
    rearLeg.position.set(cx, 0, L.rearZ);
    animGroup.add(rearLeg);

    const rearPad = makeMesh(`andiron_rear_foot_${tag}`, rearFootPadGeo, matSoot);
    rearPad.position.set(cx, L.footPadH * 0.5, L.rearZ);
    animGroup.add(rearPad);

    // Log-stop spikes along billet bar
    for (const [sIdx, sz] of [[1, L.frontZ - 0.075 * S], [2, L.rearZ + 0.045 * S]]) {
      const stop = makeMesh(`andiron_log_stop_${tag}_${sIdx}`, stopGeo, matSoot);
      stop.position.set(cx, L.billetTopY - 0.006 * S, sz);
      animGroup.add(stop);
    }

    // Front upright column + brass collars
    const col = markNamedPart(makeMesh(`andiron_post_${tag}`, columnGeo, matIron));
    col.position.set(cx, L.archApexY - 0.015 * S, L.frontZ);
    animGroup.add(col);

    for (const [cIdx, cy] of [[1, L.archApexY + 0.022 * S], [2, L.postTopY - 0.028 * S]]) {
      const collar = makeMesh(`andiron_collar_${tag}_${cIdx}`, collarGeo, matBrass);
      collar.position.set(cx, cy, L.frontZ);
      animGroup.add(collar);
    }

    // Front heraldic medallion + decal + hanging drop-ring
    const med = markNamedPart(makeMesh(`andiron_medallion_${tag}`, medallionGeo, matBrass));
    med.position.set(cx, L.archApexY + L.postH * 0.50, L.frontZ + L.rColumn * 1.05);
    animGroup.add(med);

    mountSurfaceDecal(`andiron_crest_${tag}`, med, matCrestDecal, [medallionR * 1.72, medallionR * 1.72], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const staple = makeMesh(`andiron_ring_staple_${tag}`, stapleGeo, matBrass);
    staple.rotation.y = Math.PI * 0.5;
    staple.position.set(cx, L.archApexY + L.postH * 0.26, L.frontZ + L.rColumn * 1.08);
    animGroup.add(staple);

    const dropRing = makeMesh(`andiron_drop_ring_${tag}`, ringGeo, matBrass);
    dropRing.position.set(cx, L.archApexY + L.postH * 0.26 - L.rRing * 0.86, L.frontZ + L.rColumn * 1.22);
    dropRing.rotation.x = 0.14;
    animGroup.add(dropRing);

    // Chunky 1.5x arch rivets
    for (const [rSign, rTag] of [[1, 'o'], [-1, 'i']]) {
      const rivet = makeMesh(`andiron_rivet_${tag}_${rTag}`, rivetGeo, matBrass);
      rivet.position.set(cx + rSign * L.legSpreadX * 0.42, L.archApexY * 0.94, L.frontZ + 0.022 * S);
      animGroup.add(rivet);
    }

    // Rear spit-hooks (back-3/4 silhouette detail)
    for (const [hIdx, hy] of [[1, L.archApexY + L.postH * 0.42], [2, L.archApexY + L.postH * 0.72]]) {
      const hook = makeMesh(`andiron_spit_hook_${tag}_${hIdx}`, hookGeo, matSoot);
      hook.position.set(cx, hy, L.frontZ - L.rColumn * 0.85);
      animGroup.add(hook);
    }

    // Finial assembly
    const finialBaseY = L.postTopY - 0.012 * S;
    if (finialStyle === 'brass_orb') {
      const orb = markNamedPart(makeMesh(`andiron_finial_orb_${tag}`, orbGeo, matBrass));
      orb.position.set(cx, finialBaseY, L.frontZ);
      animGroup.add(orb);

      const spire = makeMesh(`andiron_finial_spire_${tag}`, orbSpireGeo, matBrass);
      spire.position.set(cx, finialBaseY + 0.154 * S, L.frontZ);
      animGroup.add(spire);
    } else if (finialStyle === 'forged_scroll') {
      const sL = markNamedPart(makeMesh(`andiron_finial_scroll_a_${tag}`, scrollGeoL, matIron));
      sL.position.set(cx, finialBaseY, L.frontZ);
      animGroup.add(sL);

      const sR = makeMesh(`andiron_finial_scroll_b_${tag}`, scrollGeoR, matIron);
      sR.position.set(cx, finialBaseY, L.frontZ);
      animGroup.add(sR);

      const flame = makeMesh(`andiron_finial_center_${tag}`, orbSpireGeo, matBrass);
      flame.position.set(cx, finialBaseY - 0.004 * S, L.frontZ);
      animGroup.add(flame);
    } else {
      const shield = markNamedPart(makeMesh(`andiron_finial_crest_${tag}`, crestShieldGeo, matIron));
      shield.position.set(cx, finialBaseY, L.frontZ);
      animGroup.add(shield);

      const crown = makeMesh(`andiron_finial_crown_${tag}`, crestCrownGeo, matBrass);
      crown.position.set(cx, finialBaseY + 0.152 * S, L.frontZ);
      animGroup.add(crown);
    }
  }

  // Dispose shared andiron templates
  footPadGeo.dispose(); rearFootPadGeo.dispose(); archGeo.dispose();
  billetGeo.dispose(); rearLegGeo.dispose(); columnGeo.dispose();
  collarGeo.dispose(); medallionGeo.dispose(); rivetGeo.dispose();
  ringGeo.dispose(); stapleGeo.dispose(); stopGeo.dispose(); hookGeo.dispose();
  if (orbGeo) orbGeo.dispose();
  if (orbSpireGeo) orbSpireGeo.dispose();
  if (scrollGeoL) scrollGeoL.dispose();
  if (scrollGeoR) scrollGeoR.dispose();
  if (crestShieldGeo) crestShieldGeo.dispose();
  if (crestCrownGeo) crestCrownGeo.dispose();

  // Optional forged cross-grate, stacked oak firewood logs, and glowing ember bed
  if (hasFirewoodAndEmbers) {
    const grateSpanX = (L.halfSpan * 2.0) + L.billetW + 0.036 * S;
    const grateBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(grateSpanX, L.grateBarH, 0.024 * S, 0.004 * S, 1, 2.4));
    const grateZList = [
      L.rearZ + 0.08 * S,
      L.billetMidZ - 0.055 * S,
      L.billetMidZ + 0.055 * S,
      L.frontZ - 0.115 * S
    ];
    for (const [gIdx, gz] of grateZList.entries()) {
      const bar = makeMesh(`hearth_grate_bar_${gIdx + 1}`, grateBarGeo, matSoot);
      bar.position.set(0, L.billetTopY + L.grateBarH * 0.5 - 0.004 * S, gz);
      animGroup.add(bar);
    }
    grateBarGeo.dispose();

    // Charcoal & ash mound nestled on the grate between the billet bars
    const coalBedW = Math.max(0.18 * S, (L.halfSpan * 2.0) - L.billetW * 1.4);
    const coalBedGeo = makeSmoothBlob(coalBedW * 0.42, {
      wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.6, scaleX: 1.18, scaleY: 0.26, scaleZ: 0.86, seed: 19
    });
    const coalBed = markNamedPart(makeMesh('hearth_charcoal_bed', coalBedGeo, matCharcoal));
    coalBed.position.set(0, L.billetTopY + L.grateBarH * 0.85, L.billetMidZ);
    animGroup.add(coalBed);
    coalBedGeo.dispose();

    // Faceted glowing ember coals embedded in charcoal bed
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.026 * S, 0)));
    const emberOffsets = [
      [-0.28, 0.022, 0.04], [-0.10, 0.028, -0.05], [0.04, 0.030, 0.06],
      [0.18, 0.026, -0.03], [0.30, 0.020, 0.03], [-0.18, 0.024, 0.08]
    ];
    for (const [eIdx, [exFrac, ey, ez]] of emberOffsets.entries()) {
      const coal = makeMesh(`hearth_ember_coal_${eIdx + 1}`, emberGeo, matEmber, false);
      coal.position.set(exFrac * coalBedW, L.billetTopY + L.grateBarH + ey * S, L.billetMidZ + ez * S);
      coal.rotation.set(0.4 * (eIdx + 1), 0.9 * (eIdx + 1), 0.3 * (eIdx + 1));
      coal.scale.set(1.15, 0.72, 0.95);
      animGroup.add(coal);
    }
    emberGeo.dispose();

    // 3 stacked split oak firewood logs with asymmetric overhang and end-grain caps
    const logLen = (L.halfSpan * 2.0) + 0.18 * S;
    const logGeo = makeLatheProfile([
      [0, -logLen * 0.5],
      [L.rLog * 0.94, -logLen * 0.5],
      [L.rLog * 1.02, -logLen * 0.25],
      [L.rLog * 0.96, 0],
      [L.rLog * 1.03, logLen * 0.25],
      [L.rLog * 0.92, logLen * 0.5],
      [0, logLen * 0.5]
    ], lodSeg(12, 8), null, 36);
    const logCapGeo = makeLatheProfile([
      [0, 0],
      [L.rLog * 0.84, 0],
      [L.rLog * 0.82, 0.008 * S],
      [0, 0.008 * S]
    ], lodSeg(12, 8), null, 30);

    const logSpecs = [
      { id: 'front', x: -0.018 * S, y: L.logRow1Y, z: L.billetMidZ + L.rLog * 1.12, yaw: 0.035, pitch: 0 },
      { id: 'rear',  x: 0.022 * S,  y: L.logRow1Y, z: L.billetMidZ - L.rLog * 1.12, yaw: -0.028, pitch: 0 },
      { id: 'top',   x: 0.010 * S,  y: L.logRow2Y, z: L.billetMidZ + 0.006 * S,     yaw: 0.075, pitch: (rand() - 0.5) * 0.03 }
    ];
    for (const spec of logSpecs) {
      const log = markNamedPart(makeMesh(`hearth_firewood_log_${spec.id}`, logGeo, matBark));
      log.position.set(spec.x, spec.y, spec.z);
      log.rotation.set(spec.pitch, spec.yaw, Math.PI * 0.5);
      animGroup.add(log);

      for (const [endSign, endTag] of [[1, 'l'], [-1, 'r']]) {
        const cap = makeMesh(`hearth_log_cut_${spec.id}_${endTag}`, logCapGeo, matWoodCut);
        cap.position.set(
          spec.x + endSign * Math.cos(spec.yaw) * (logLen * 0.5 - 0.002 * S),
          spec.y,
          spec.z - endSign * Math.sin(spec.yaw) * (logLen * 0.5 - 0.002 * S)
        );
        cap.rotation.set(spec.pitch, spec.yaw, endSign > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        animGroup.add(cap);
      }
    }
    logGeo.dispose();
    logCapGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, hasFirewoodAndEmbers ? L.logTopY : L.billetTopY, L.billetMidZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.billetTopY + 0.04 * S, L.billetMidZ], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_andirons_pair',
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
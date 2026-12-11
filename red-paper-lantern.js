// Asset: red_paper_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'red_paper_lantern',
  name: 'Red Paper Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'festive_decor', 'customizable_colorway'],
  sceneTags: ['lantern', 'lamp', 'holiday', 'festival', 'paper', 'lighting', 'east_asian', 'prop'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top brass suspension ring or stand finial mount for chains, hooks, or status effects',
    interior_socket: 'Center of the lantern core for warm candle flame or glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_crimson',
      options: ['imperial_crimson', 'festive_gold', 'sakura_vermilion']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.34,
      step: 0.02
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 12,
      min: 8,
      max: 16,
      step: 4
    },
    hasStand: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Imperial Crimson Lantern',
      values: { colorway: 'imperial_crimson', accentColor: '', lanternRadius: 0.24, ribCount: 12, hasStand: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sakura Lantern',
      values: { colorway: 'sakura_vermilion', accentColor: '', lanternRadius: 0.18, ribCount: 8, hasStand: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Ceremonial Lantern',
      values: { colorway: 'festive_gold', accentColor: '', lanternRadius: 0.32, ribCount: 16, hasStand: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Glowing Night Lantern',
      values: { colorway: 'imperial_crimson', accentColor: '#FF9E2C', lanternRadius: 0.26, ribCount: 12, hasStand: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tabletop Stand Lantern',
      values: { colorway: 'festive_gold', accentColor: '#3FB950', lanternRadius: 0.22, ribCount: 16, hasStand: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'festive_lantern_string',
    'wooden_courtyard_arch',
    'brass_incense_burner',
    'paper_folding_fan'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_crimson', 'festive_gold', 'sakura_vermilion'], 'imperial_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternRadius = clamp(options.lanternRadius, 0.18, 0.34, 0.24);
  const ribCount = clampInt(options.ribCount, 8, 16, 12);
  const hasStand = Boolean(options.hasStand);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternRadius, ribCount, hasStand, nightMode, scale: scaleVal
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
    imperial_crimson: {
      paper: '#C92A2A',
      paperDark: '#7C1618',
      paperNight: '#FF5A1F',
      wood: '#3E2218',
      brass: '#D4A24C',
      gold: '#F0C451',
      tassel: '#B82328',
      jade: '#2E8B63',
      core: '#FF9E2C'
    },
    festive_gold: {
      paper: '#D94B26',
      paperDark: '#8A2812',
      paperNight: '#FF7B29',
      wood: '#4E2A1A',
      brass: '#E2B44F',
      gold: '#FFD466',
      tassel: '#C93B2B',
      jade: '#3FB950',
      core: '#FFB340'
    },
    sakura_vermilion: {
      paper: '#D64550',
      paperDark: '#8A2230',
      paperNight: '#FF6B6B',
      wood: '#5A3426',
      brass: '#D8AE62',
      gold: '#F5D07A',
      tassel: '#C4384B',
      jade: '#4CA688',
      core: '#FFA94D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_crimson;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const rBelly = lanternRadius * S;
  const bodyH = Math.max(0.36 * S, rBelly * 1.62);
  const rCollar = rBelly * 0.44;
  const collarH = 0.048 * S;
  const tasselLen = 0.25 * S;
  const cordH = 0.088 * S;
  const rRing = 0.026 * S;
  const plinthH = 0.062 * S;
  const tasselBotY = hasStand ? plinthH + 0.075 * S : 0.0;
  const tasselTopY = tasselBotY + tasselLen;
  const botCollarBotY = tasselTopY;
  const bodyBotY = botCollarBotY + collarH * 0.62;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const bodyTopY = bodyBotY + bodyH;
  const topCollarTopY = bodyTopY + collarH * 0.62;
  const ringCenterY = topCollarTopY + cordH;
  const plaqueDia = Math.min(rBelly * 0.56, bodyH * 0.34);
  const standPostZ = -(rBelly + 0.115 * S);
  const standTopY = ringCenterY + 0.072 * S;

  const L = strictLayout({
    S, rBelly, bodyH, rCollar, collarH, tasselLen, cordH, rRing,
    plinthH, tasselBotY, tasselTopY, botCollarBotY, bodyBotY,
    bodyCenterY, bodyTopY, topCollarTopY, ringCenterY, plaqueDia,
    standPostZ, standTopY, ribCount, hasStand
  });

  const evalLanternR = (u) => {
    const theta = (u - 0.5) * Math.PI;
    const c = Math.cos(theta);
    const bulge = Math.pow(Math.max(0, c), 0.72);
    return L.rCollar * 0.88 + (L.rBelly - L.rCollar * 0.88) * bulge;
  };

  const matPaper = makeMat('mat_lantern_paper', 'cloth_accent', {
    color: pal.paper,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.42,
    aoMode: 'warm',
    emissive: pal.paperNight,
    emissiveIntensity: nightMode ? 0.36 : 0.04,
    dayEmissive: pal.paperDark,
    dayEmissiveIntensity: 0.04,
    nightEmissive: pal.paperNight,
    nightEmissiveIntensity: 0.36
  });

  const matWood = makeMat('mat_lantern_wood', 'wood_natural', {
    color: pal.wood,
    roughness: roleProfile.roughnessLadder ? roleProfile.roughnessLadder.fabricOrWood : 0.68,
    metalness: 0.04,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });

  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });

  const matTassel = makeMat('mat_lantern_tassel', 'cloth_accent', {
    color: pal.tassel,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });

  const matJade = makeMat('mat_lantern_jade', 'glass_clear', {
    color: pal.jade,
    roughness: 0.14,
    metalness: 0.12
  });

  const matCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.16,
    metalness: 0.05,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_crimson;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_lantern_paper) {
      matByName.mat_lantern_paper.color.set(p.paper);
      setDayEmissive(matByName.mat_lantern_paper, p.paperDark, 0.04);
      setNightEmissive(matByName.mat_lantern_paper, p.paperNight, 0.36);
    }
    if (matByName.mat_lantern_wood) matByName.mat_lantern_wood.color.set(p.wood);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_lantern_tassel) matByName.mat_lantern_tassel.color.set(p.tassel);
    if (matByName.mat_lantern_jade) matByName.mat_lantern_jade.color.set(p.jade);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(cHex);
      setDayEmissive(matByName.mat_lantern_core, cHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, cHex, 1.55);
    }
  });

  const swayPivot = markNamedPart(mountPivotAtLocal('lantern_sway_pivot', animGroup, [0, L.ringCenterY, 0], {
    role: 'lantern_pendulum',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 3.5, swayHz: 0.45 }
  }));

  const toSwayY = (worldY) => worldY - L.ringCenterY;

  const hullPairs = [[0, toSwayY(L.bodyBotY)]];
  const hullSteps = 14;
  for (let i = 0; i <= hullSteps; i++) {
    const u = i / hullSteps;
    const y = toSwayY(L.bodyBotY + u * L.bodyH);
    const r = evalLanternR(u);
    hullPairs.push([r, y]);
  }
  hullPairs.push([0, toSwayY(L.bodyTopY)]);

  const hullGeo = makeLatheProfile(hullPairs, lodSeg(28, 16), null, 45);
  const hullMesh = markNamedPart(makeMesh('lantern_paper_hull', hullGeo, matPaper));
  swayPivot.add(hullMesh);
  hullGeo.dispose();

  const rRib = 0.0068 * S;
  for (let i = 0; i < L.ribCount; i++) {
    const ang = (i / L.ribCount) * Math.PI * 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const pts = [];
    const rSamples = 11;
    for (let j = 0; j <= rSamples; j++) {
      const u = j / rSamples;
      const y = toSwayY(L.bodyBotY - 0.012 * S + u * (L.bodyH + 0.024 * S));
      const r = evalLanternR(u) + 0.0032 * S;
      pts.push([sa * r, y, ca * r]);
    }
    const ribGeo = makeTaperedTube(pts, rRib, { tubularSeg: lodSeg(14, 8), radialSeg: 6, capEnds: true });
    const ribMesh = makeMesh(`lantern_rib_${i + 1}`, ribGeo, matWood);
    swayPivot.add(ribMesh);
    ribGeo.dispose();
  }

  for (const [bIdx, uBand] of [[1, 0.24], [2, 0.76]]) {
    const yBand = toSwayY(L.bodyBotY + uBand * L.bodyH);
    const rBand = evalLanternR(uBand) + 0.0055 * S;
    const bandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rBand, 0.0055 * S, 6, lodSeg(28, 16)));
    const bandMesh = makeMesh(`lantern_gold_band_${bIdx}`, bandGeo, matBrass);
    bandMesh.rotation.x = Math.PI / 2;
    bandMesh.position.set(0, yBand, 0);
    swayPivot.add(bandMesh);
    bandGeo.dispose();
  }

  const buildCollar = (namePrefix, yOuter, yInner, isTop) => {
    const dir = isTop ? 1 : -1;
    const yLip = yOuter + dir * 0.008 * S;
    const yMid = (yOuter + yInner) * 0.5;
    const pairs = isTop
      ? [
          [0, yInner],
          [L.rCollar * 1.06, yInner],
          [L.rCollar * 1.12, yMid],
          [L.rCollar * 1.02, yOuter],
          [L.rCollar * 0.86, yLip],
          [0, yLip]
        ]
      : [
          [0, yLip],
          [L.rCollar * 0.86, yLip],
          [L.rCollar * 1.02, yOuter],
          [L.rCollar * 1.12, yMid],
          [L.rCollar * 1.06, yInner],
          [0, yInner]
        ];
    const cGeo = bakeConvexEdgeHighlight(makeLatheProfile(pairs, lodSeg(24, 14), null, 38));
    const cMesh = markNamedPart(makeMesh(`${namePrefix}_wood`, cGeo, matWood));
    swayPivot.add(cMesh);
    cGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rCollar * 1.11, 0.0085 * S, 8, lodSeg(24, 14)));
    const rimMesh = makeMesh(`${namePrefix}_brass_rim`, rimGeo, matBrass);
    rimMesh.rotation.x = Math.PI / 2;
    rimMesh.position.set(0, yMid, 0);
    swayPivot.add(rimMesh);
    rimGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0082 * S, 8, 6);
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
      const rv = makeMesh(`${namePrefix}_rivet_${k + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.sin(a) * L.rCollar * 1.12, yMid, Math.cos(a) * L.rCollar * 1.12);
      swayPivot.add(rv);
    }
    rivetGeo.dispose();
  };

  buildCollar('lantern_collar_top', toSwayY(L.topCollarTopY), toSwayY(L.bodyTopY - 0.016 * S), true);
  buildCollar('lantern_collar_bot', toSwayY(L.botCollarBotY), toSwayY(L.bodyBotY + 0.016 * S), false);

  const topCapPairs = [
    [0, toSwayY(L.topCollarTopY + 0.004 * S)],
    [L.rCollar * 0.56, toSwayY(L.topCollarTopY + 0.004 * S)],
    [L.rCollar * 0.44, toSwayY(L.topCollarTopY + 0.022 * S)],
    [L.rCollar * 0.22, toSwayY(L.topCollarTopY + 0.036 * S)],
    [0, toSwayY(L.topCollarTopY + 0.042 * S)]
  ];
  const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(topCapPairs, lodSeg(18, 12), null, 35));
  const topCap = markNamedPart(makeMesh('lantern_top_crown', topCapGeo, matBrass));
  swayPivot.add(topCap);
  topCapGeo.dispose();

  for (let s = 0; s < 4; s++) {
    const a = (s / 4) * Math.PI * 2 + Math.PI / 4;
    const pA = [Math.sin(a) * L.rCollar * 0.82, toSwayY(L.topCollarTopY + 0.005 * S), Math.cos(a) * L.rCollar * 0.82];
    const pB = [Math.sin(a) * L.rCollar * 0.26, toSwayY(L.topCollarTopY + 0.032 * S), Math.cos(a) * L.rCollar * 0.26];
    makeStrutBetween(`lantern_crown_strut_${s + 1}`, pA, pB, 0.0055 * S, matBrass, {
      embed: 0.008 * S, radialSeg: 6, parent: swayPivot
    });
  }

  makeStrutBetween(
    'lantern_hanging_cord',
    [0, toSwayY(L.topCollarTopY + 0.034 * S), 0],
    [0, -L.rRing * 0.72, 0],
    0.0062 * S,
    matTassel,
    { embed: 0.008 * S, radialSeg: 8, parent: swayPivot }
  );

  const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing, 0.0068 * S, 8, 18));
  const topRing = markNamedPart(makeMesh('lantern_top_ring', ringGeo, matBrass));
  topRing.position.set(0, 0, 0);
  swayPivot.add(topRing);
  ringGeo.dispose();

  const matMedallionDecal = makeCanvasDecal('mat_lantern_medallion_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.paperDark,
      primaryColor: pal.brass,
      accentColor: pal.gold
    });
    ctx2d.strokeStyle = pal.gold;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.28 });

  const octPts = [];
  const rPlaque = L.plaqueDia * 0.5;
  for (let p = 0; p < 8; p++) {
    const a = (p / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * rPlaque, Math.sin(a) * rPlaque]);
  }
  const plaqueThick = 0.014 * S;
  const plaqueGeoZ = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, plaqueThick, 0.0035 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const plaqueGeoX = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, plaqueThick, 0.0035 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));

  const medallionSpecs = [
    { idx: 1, face: '+z', pos: [0, toSwayY(L.bodyCenterY), L.rBelly + 0.004 * S], geo: plaqueGeoZ },
    { idx: 2, face: '-z', pos: [0, toSwayY(L.bodyCenterY), -(L.rBelly + 0.004 * S)], geo: plaqueGeoZ },
    { idx: 3, face: '+x', pos: [L.rBelly + 0.004 * S, toSwayY(L.bodyCenterY), 0], geo: plaqueGeoX },
    { idx: 4, face: '-x', pos: [-(L.rBelly + 0.004 * S), toSwayY(L.bodyCenterY), 0], geo: plaqueGeoX }
  ];
  for (const spec of medallionSpecs) {
    const frame = makeMesh(`lantern_medallion_frame_${spec.idx}`, spec.geo, matBrass);
    frame.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
    swayPivot.add(frame);
    mountSurfaceDecal(`lantern_medallion_decal_${spec.idx}`, frame, matMedallionDecal, [L.plaqueDia * 0.84, L.plaqueDia * 0.84], {
      face: spec.face,
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: swayPivot
    });
  }
  plaqueGeoZ.dispose();
  plaqueGeoX.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', swayPivot, [0, toSwayY(L.bodyCenterY), 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 10, spinAxis: 'y' }
  }));

  const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matCore, false));
  flameMesh.scale.set(0.85, 1.45, 0.85);
  corePivot.add(flameMesh);
  flameGeo.dispose();

  const candleCupGeo = makeLatheProfile([
    [0, -0.055 * S],
    [0.032 * S, -0.055 * S],
    [0.038 * S, -0.025 * S],
    [0.028 * S, -0.022 * S],
    [0, -0.022 * S]
  ], 14, null, 35);
  const candleCup = makeMesh('lantern_candle_cup', candleCupGeo, matBrass);
  corePivot.add(candleCup);
  candleCupGeo.dispose();

  const tasselPivot = markNamedPart(mountPivotAtLocal('tassel_pivot', swayPivot, [0, toSwayY(L.tasselTopY), 0], {
    role: 'tassel_sway',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-28, 28], z: [-28, 28] },
    idleMotion: { swayAmpDeg: 5.5, swayHz: 0.62 }
  }));

  makeStrutBetween('tassel_stem_cord', [0, 0.012 * S, 0], [0, -0.048 * S, 0], 0.006 * S, matTassel, {
    embed: 0.006 * S, radialSeg: 8, parent: tasselPivot
  });

  const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.018 * S, 0.006 * S, 1, 2.5));
  const knotMesh = markNamedPart(makeMesh('tassel_knot', knotGeo, matTassel));
  knotMesh.position.set(0, -0.038 * S, 0);
  knotMesh.rotation.z = Math.PI / 4;
  tasselPivot.add(knotMesh);
  knotGeo.dispose();

  const beadGeo = makeLatheProfile([
    [0, -0.016 * S],
    [0.015 * S, -0.010 * S],
    [0.019 * S, 0],
    [0.015 * S, 0.010 * S],
    [0, 0.016 * S]
  ], 16, null, 45);
  const jadeBead = markNamedPart(makeMesh('tassel_jade_bead', beadGeo, matJade));
  jadeBead.position.set(0, -0.078 * S, 0);
  tasselPivot.add(jadeBead);
  beadGeo.dispose();

  const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.118 * S],
    [0.024 * S, -0.118 * S],
    [0.018 * S, -0.098 * S],
    [0.012 * S, -0.090 * S],
    [0, -0.090 * S]
  ], 16, null, 35));
  const bellCap = makeMesh('tassel_bell_cap', bellGeo, matBrass);
  tasselPivot.add(bellCap);
  bellGeo.dispose();

  const skirtGeo = makeLatheProfile([
    [0, -L.tasselLen],
    [0.036 * S, -L.tasselLen],
    [0.030 * S, -0.165 * S],
    [0.020 * S, -0.112 * S],
    [0, -0.112 * S]
  ], 16, null, 45);
  const tasselSkirt = markNamedPart(makeMesh('tassel_skirt', skirtGeo, matTassel));
  tasselPivot.add(tasselSkirt);
  skirtGeo.dispose();

  const strandGeo = makeTaperedTube(
    [[0, -0.115 * S, 0], [0, -0.185 * S, 0.004 * S], [0, -L.tasselLen + 0.004 * S, 0.006 * S]],
    [0.0055 * S, 0.0062 * S, 0.0045 * S],
    { tubularSeg: 6, radialSeg: 5, capEnds: true }
  );
  for (let t = 0; t < 6; t++) {
    const a = (t / 6) * Math.PI * 2;
    const tilt = (rand() - 0.5) * 0.06;
    const strand = makeMesh(`tassel_strand_${t + 1}`, strandGeo, matTassel);
    strand.position.set(Math.sin(a) * 0.022 * S, 0, Math.cos(a) * 0.022 * S);
    strand.rotation.set(tilt, a, tilt * 0.6);
    tasselPivot.add(strand);
  }
  strandGeo.dispose();

  let standGroup = null;
  if (L.hasStand) {
    standGroup = makeGroup('lantern_stand_group');
    animGroup.add(standGroup);

    const plinthW = Math.max(0.32 * S, L.rBelly * 1.45);
    const plinthD = Math.abs(L.standPostZ) + L.rBelly * 0.95;
    const plinthCenterZ = (L.standPostZ + L.rBelly * 0.42) * 0.5;

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(plinthW, L.plinthH * 0.68, plinthD, 0.012 * S, 2, 2.5, 0.94));
    const plinthMesh = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matWood));
    plinthMesh.position.set(0, L.plinthH * 0.54, plinthCenterZ);
    standGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.plinthH * 0.34, 0.055 * S, 0.008 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
        foot.position.set(
          sx * (plinthW * 0.5 - 0.036 * S),
          L.plinthH * 0.17,
          plinthCenterZ + sz * (plinthD * 0.5 - 0.036 * S)
        );
        standGroup.add(foot);
      }
    }
    footGeo.dispose();

    const postGeo = makeRoundedBox(0.044 * S, L.standTopY - L.plinthH * 0.45, 0.044 * S, 0.008 * S, 2, 2.5, 0.88);
    const postMesh = markNamedPart(makeMesh('stand_rear_post', postGeo, matWood));
    postMesh.position.set(0, L.plinthH * 0.45 + (L.standTopY - L.plinthH * 0.45) * 0.5, L.standPostZ);
    standGroup.add(postMesh);
    postGeo.dispose();

    const armPts = [
      [0, L.standTopY - 0.012 * S, L.standPostZ - 0.035 * S],
      [0, L.standTopY, L.standPostZ * 0.45],
      [0, L.standTopY - 0.004 * S, 0.025 * S],
      [0, L.standTopY + 0.026 * S, 0.075 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.020 * S, 0.022 * S, 0.018 * S, 0.011 * S], {
      tubularSeg: 14, radialSeg: 8, capEnds: true
    });
    const armMesh = markNamedPart(makeMesh('stand_cantilever_arm', armGeo, matWood));
    standGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      'stand_brace_strut',
      [0, L.standTopY - 0.15 * S, L.standPostZ],
      [0, L.standTopY - 0.006 * S, L.standPostZ * 0.42],
      0.012 * S,
      matWood,
      { embed: 0.016 * S, radialSeg: 8, parent: standGroup }
    );

    const jointCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.006 * S, 1, 2.8));
    const jointCollar = makeMesh('stand_joint_collar', jointCollarGeo, matBrass);
    jointCollar.position.set(0, L.standTopY - 0.012 * S, L.standPostZ);
    standGroup.add(jointCollar);
    jointCollarGeo.dispose();

    makeStrutBetween(
      'stand_brass_hook',
      [0, L.standTopY - 0.006 * S, 0],
      [0, L.ringCenterY + L.rRing * 0.78, 0],
      0.0065 * S,
      matBrass,
      { embed: 0.012 * S, radialSeg: 8, parent: standGroup }
    );
  }

  addSocket('top_stack', animGroup, [0, L.hasStand ? L.standTopY + 0.012 * S : L.ringCenterY + L.rRing, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(swayPivot, {
    name: 'col_lantern_body',
    type: 'capsule',
    parentNode: swayPivot,
    axis: 'y',
    layer: 'prop'
  });
  if (standGroup) {
    addAutoCollider(standGroup, {
      name: 'col_lantern_stand',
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
// Asset: pewter_tankard | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'pewter_tankard',
  name: 'Pewter Tankard',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.16,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'openable_container', 'beverage_vessel', 'customizable_colorway'],
  sceneTags: ['tavern', 'dungeon', 'pewter', 'tankard', 'mug', 'medieval', 'prop', 'drink'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside tankard rim for ale foam, steam VFX, or drinkable status effects',
    top_stack: 'Center of closed tankard lid finial for stacking small tokens or charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_pewter',
      options: ['aged_pewter', 'guild_brass', 'dwarven_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankardHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.20,
      max: 0.34,
      step: 0.02
    },
    hasAleFoam: {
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.50,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aged Pewter Tankard',
      values: { colorway: 'aged_pewter', accentColor: '', tankardHeight: 0.26, hasAleFoam: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Dwarven Half-Pint',
      values: { colorway: 'dwarven_iron', accentColor: '', tankardHeight: 0.20, hasAleFoam: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Guildmaster Flagon',
      values: { colorway: 'guild_brass', accentColor: '', tankardHeight: 0.34, hasAleFoam: true, openAmount: 0.6, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Hearthglow Tavern Tankard',
      values: { colorway: 'dwarven_iron', accentColor: '#FF9E2C', tankardHeight: 0.28, hasAleFoam: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Ceremonial Tankard',
      values: { colorway: 'guild_brass', accentColor: '#00E5FF', tankardHeight: 0.30, hasAleFoam: false, openAmount: 0.3, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'wooden_tavern_table',
    'oak_ale_barrel',
    'iron_wall_sconce',
    'ceramic_wine_flagon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeRoundedBox, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_pewter', 'guild_brass', 'dwarven_iron'], 'aged_pewter');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankardHeight = clamp(options.tankardHeight, 0.20, 0.34, 0.26);
  const hasAleFoam = options.hasAleFoam !== undefined ? Boolean(options.hasAleFoam) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.50, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankardHeight, hasAleFoam, openAmount, nightMode, scale: scaleVal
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
    aged_pewter:  { pewter: '#8B949F', brass: '#C99A49', iron: '#3B424C', leather: '#5E3A22', ale: '#B8621B', foam: '#F6EBD8', gem: '#FF9E2C' },
    guild_brass:  { pewter: '#9CA4AD', brass: '#DEB14E', iron: '#443C34', leather: '#6B3D24', ale: '#C9721E', foam: '#FFF3DC', gem: '#3FB950' },
    dwarven_iron: { pewter: '#67707B', brass: '#B88346', iron: '#2B3038', leather: '#472C1B', ale: '#9C4B16', foam: '#EFE2CB', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_pewter;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const bodyH = tankardHeight * S;
  const rFoot = 0.074 * S;
  const rBellyBot = 0.065 * S;
  const rRim = 0.055 * S;
  const wallThick = 0.008 * S;
  const rInnerRim = rRim - wallThick;
  const innerFloorY = 0.022 * S;
  const yBandLow = bodyH * 0.25;
  const yBandHigh = bodyH * 0.77;
  const yMed = bodyH * 0.51;
  const wallSlopeRad = Math.atan2(rBellyBot - rRim, bodyH * 0.80);
  const evalWallR = (y) => {
    const t = Math.max(0, Math.min(1, (y - bodyH * 0.14) / (bodyH * 0.80)));
    return rBellyBot + (rRim - rBellyBot) * t;
  };
  const rBandLow = evalWallR(yBandLow);
  const rBandHigh = evalWallR(yBandHigh);
  const rMedWall = evalWallR(yMed);
  const rMed = Math.min(0.042 * S, bodyH * 0.175);
  const lidDomeH = 0.032 * S;
  const lidFinialH = 0.026 * S;
  const lidHingeY = bodyH;
  const lidHingeZ = -(rRim + 0.007 * S);
  const aleY = bodyH - 0.040 * S;
  const rRivet = 0.0048 * S;

  const L = strictLayout({
    S, bodyH, rFoot, rBellyBot, rRim, wallThick, rInnerRim, innerFloorY,
    yBandLow, yBandHigh, yMed, wallSlopeRad, rBandLow, rBandHigh, rMedWall,
    rMed, lidDomeH, lidFinialH, lidHingeY, lidHingeZ, aleY, rRivet
  });

  const matPewter = makeMat('mat_tankard_pewter', 'primary_surface', {
    color: pal.pewter,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.28,
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_tankard_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_tankard_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.44,
    metalness: 0.50,
    hdrMetalness: 0.82
  });
  const matLeather = makeMat('mat_handle_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.45
  });
  const matAle = makeMat('mat_tankard_ale', 'glass_clear', {
    color: pal.ale,
    roughness: 0.12,
    metalness: 0.08,
    emissive: pal.ale,
    emissiveIntensity: nightMode ? 0.32 : 0.02,
    dayEmissive: pal.ale,
    dayEmissiveIntensity: 0.02,
    nightEmissive: pal.ale,
    nightEmissiveIntensity: 0.32
  });
  const matFoam = makeMat('mat_tankard_foam', 'organic_skin', {
    color: pal.foam,
    roughness: 0.86,
    metalness: 0.0
  });
  const matGem = makeMat('mat_crest_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.10,
    metalness: 0.15,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_pewter;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_tankard_pewter) matByName.mat_tankard_pewter.color.set(p.pewter);
    if (matByName.mat_tankard_brass) matByName.mat_tankard_brass.color.set(p.brass);
    if (matByName.mat_tankard_iron) matByName.mat_tankard_iron.color.set(p.iron);
    if (matByName.mat_handle_leather) matByName.mat_handle_leather.color.set(p.leather);
    if (matByName.mat_tankard_foam) matByName.mat_tankard_foam.color.set(p.foam);
    if (matByName.mat_tankard_ale) {
      matByName.mat_tankard_ale.color.set(p.ale);
      setDayEmissive(matByName.mat_tankard_ale, p.ale, 0.02);
      setNightEmissive(matByName.mat_tankard_ale, p.ale, 0.32);
    }
    if (matByName.mat_crest_gem) {
      matByName.mat_crest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_crest_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_crest_gem, gHex, 1.45);
    }
  });

  const latheSeg = lodSeg(26, 16);

  const bodyProfile = [
    [0, 0.004 * S],
    [L.rFoot * 0.96, 0.004 * S],
    [L.rFoot, 0.014 * S],
    [L.rFoot * 0.95, 0.024 * S],
    [L.rBellyBot * 1.04, L.bodyH * 0.11],
    [L.rBellyBot, L.bodyH * 0.16],
    [L.rBellyBot * 0.96 + L.rRim * 0.04, L.bodyH * 0.36],
    [L.rMedWall, L.yMed],
    [L.rRim * 1.02, L.bodyH * 0.88],
    [L.rRim + 0.004 * S, L.bodyH - 0.010 * S],
    [L.rRim + 0.005 * S, L.bodyH - 0.004 * S],
    [L.rRim, L.bodyH],
    [L.rInnerRim + 0.002 * S, L.bodyH],
    [L.rInnerRim, L.bodyH - 0.008 * S],
    [L.rBellyBot - L.wallThick - 0.002 * S, L.bodyH * 0.18],
    [L.rBellyBot - L.wallThick - 0.006 * S, L.innerFloorY + 0.006 * S],
    [0, L.innerFloorY]
  ];
  const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile(bodyProfile, latheSeg));
  const bodyMesh = markNamedPart(makeMesh('tankard_body', bodyGeo, matPewter));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFoot + 0.003 * S, 0],
    [L.rFoot + 0.004 * S, 0.008 * S],
    [L.rFoot - 0.001 * S, 0.012 * S],
    [0, 0.012 * S]
  ], latheSeg));
  const footRing = markNamedPart(makeMesh('tankard_foot_ring', footRingGeo, matIron));
  animGroup.add(footRing);
  footRingGeo.dispose();

  const makeBandGeo = (rWall, bandH) => bakeConvexEdgeHighlight(makeLatheProfile([
    [rWall - 0.003 * S, -bandH * 0.5],
    [rWall + 0.0045 * S, -bandH * 0.42],
    [rWall + 0.0062 * S, -bandH * 0.22],
    [rWall + 0.0062 * S, bandH * 0.22],
    [rWall + 0.0045 * S, bandH * 0.42],
    [rWall - 0.003 * S, bandH * 0.5]
  ], latheSeg));

  const lowBandGeo = makeBandGeo(L.rBandLow, 0.022 * S);
  const lowBand = markNamedPart(makeMesh('tankard_band_lower', lowBandGeo, matBrass));
  lowBand.position.y = L.yBandLow;
  animGroup.add(lowBand);
  lowBandGeo.dispose();

  const highBandGeo = makeBandGeo(L.rBandHigh, 0.020 * S);
  const highBand = markNamedPart(makeMesh('tankard_band_upper', highBandGeo, matBrass));
  highBand.position.y = L.yBandHigh;
  animGroup.add(highBand);
  highBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rivetAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
  for (const [rIdx, ang] of rivetAngles.entries()) {
    const rLow = makeMesh(`band_rivet_low_${rIdx + 1}`, rivetGeo, matIron);
    rLow.position.set(Math.sin(ang) * (L.rBandLow + 0.006 * S), L.yBandLow, Math.cos(ang) * (L.rBandLow + 0.006 * S));
    animGroup.add(rLow);

    const rHigh = makeMesh(`band_rivet_high_${rIdx + 1}`, rivetGeo, matIron);
    rHigh.position.set(Math.sin(ang) * (L.rBandHigh + 0.006 * S), L.yBandHigh, Math.cos(ang) * (L.rBandHigh + 0.006 * S));
    animGroup.add(rHigh);
  }

  const handleTopY = L.bodyH - 0.036 * S;
  const handleBotY = L.bodyH * 0.24;
  const handlePts = [
    [0, handleTopY, -(L.rRim - 0.004 * S)],
    [0, handleTopY + 0.004 * S, -(L.rRim + 0.032 * S)],
    [0, L.bodyH * 0.74, -(L.rRim + 0.056 * S)],
    [0, L.bodyH * 0.50, -(L.rBellyBot + 0.052 * S)],
    [0, L.bodyH * 0.30, -(L.rBellyBot + 0.034 * S)],
    [0, handleBotY, -(L.rBellyBot - 0.004 * S)],
    [0, handleBotY - 0.018 * S, -(L.rBellyBot + 0.014 * S)],
    [0, handleBotY - 0.024 * S, -(L.rBellyBot + 0.026 * S)]
  ];
  const handleRadii = [0.010 * S, 0.012 * S, 0.013 * S, 0.012 * S, 0.011 * S, 0.010 * S, 0.0085 * S, 0.0065 * S];
  const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, handleRadii, lodSeg(22, 12), 10, {
    profile: 'strap',
    aspect: 0.58,
    normalHint: [0, 0, -1],
    capEnds: true
  }));
  const handleMesh = markNamedPart(makeMesh('tankard_handle', handleGeo, matPewter));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const wrapPts = [
    [0, L.bodyH * 0.68, -(L.rRim + 0.054 * S)],
    [0, L.bodyH * 0.52, -(L.rBellyBot + 0.053 * S)],
    [0, L.bodyH * 0.37, -(L.rBellyBot + 0.043 * S)]
  ];
  const wrapGeo = makeTaperedTube(wrapPts, [0.0145 * S, 0.0155 * S, 0.0140 * S], 10, 10, {
    profile: 'strap',
    aspect: 0.64,
    normalHint: [0, 0, -1],
    capEnds: true
  });
  const wrapMesh = markNamedPart(makeMesh('handle_leather_wrap', wrapGeo, matLeather));
  animGroup.add(wrapMesh);
  wrapGeo.dispose();

  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0.016 * S], [0.018 * S, 0.016 * S], [0.014 * S, -0.016 * S], [0, -0.024 * S], [-0.014 * S, -0.016 * S]],
    0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const escTop = markNamedPart(makeMesh('handle_escutcheon_top', escGeo, matBrass));
  escTop.position.set(0, handleTopY - 0.004 * S, -(evalWallR(handleTopY) + 0.001 * S));
  animGroup.add(escTop);

  const escBot = markNamedPart(makeMesh('handle_escutcheon_bot', escGeo, matBrass));
  escBot.position.set(0, handleBotY, -(evalWallR(handleBotY) + 0.001 * S));
  animGroup.add(escBot);
  escGeo.dispose();

  const escRivetTop = makeMesh('handle_rivet_top', rivetGeo, matIron);
  escRivetTop.position.set(0, handleTopY - 0.014 * S, -(evalWallR(handleTopY) + 0.009 * S));
  animGroup.add(escRivetTop);

  const escRivetBot = makeMesh('handle_rivet_bot', rivetGeo, matIron);
  escRivetBot.position.set(0, handleBotY - 0.012 * S, -(evalWallR(handleBotY) + 0.009 * S));
  animGroup.add(escRivetBot);

  const hingeBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.5));
  const hingeBody = markNamedPart(makeMesh('hinge_knuckle_body', hingeBodyGeo, matBrass));
  hingeBody.position.set(0, L.lidHingeY - 0.004 * S, L.lidHingeZ);
  animGroup.add(hingeBody);
  hingeBodyGeo.dispose();

  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [L.rMed * 0.92, -0.008 * S],
    [L.rMed, 0.002 * S],
    [L.rMed * 0.92, 0.008 * S],
    [L.rMed * 0.80, 0.008 * S],
    [L.rMed * 0.78, 0.005 * S],
    [0, 0.005 * S]
  ], lodSeg(20, 12)));
  const medMesh = markNamedPart(makeMesh('crest_medallion_frame', medGeo, matBrass));
  medMesh.position.set(0, L.yMed, L.rMedWall + 0.002 * S);
  medMesh.rotation.x = Math.PI * 0.5 - L.wallSlopeRad;
  animGroup.add(medMesh);
  medGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_tankard_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    const grad = ctx2d.createRadialGradient(cx, cy * 0.85, rad * 0.1, cx, cy, rad);
    grad.addColorStop(0, '#5B3A1E');
    grad.addColorStop(1, '#2D1B0E');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E0B454';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 10, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C99A49';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 22, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 42);
    ctx2d.lineTo(cx + 32, cy - 16);
    ctx2d.lineTo(cx + 24, cy + 28);
    ctx2d.lineTo(cx, cy + 46);
    ctx2d.lineTo(cx - 24, cy + 28);
    ctx2d.lineTo(cx - 32, cy - 16);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#3B2312';
    ctx2d.font = 'bold 40px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALE', cx, cy + 2, 54);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.25 });

  const decalDiam = L.rMed * 1.48;
  mountSurfaceDecal('tankard_crest_decal', medMesh, matCrestDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    alignToNormal: 'auto',
    parent: animGroup
  });

  const gemBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.004 * S],
    [0.011 * S, -0.004 * S],
    [0.012 * S, 0.004 * S],
    [0.008 * S, 0.006 * S],
    [0, 0.006 * S]
  ], 10));
  const gemBezel = makeMesh('crest_gem_bezel', gemBezelGeo, matBrass);
  gemBezel.position.set(0, L.yMed + L.rMed * 0.92, L.rMedWall + 0.005 * S);
  gemBezel.rotation.x = Math.PI * 0.5 - L.wallSlopeRad;
  animGroup.add(gemBezel);
  gemBezelGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)));
  const gemMesh = markNamedPart(makeMesh('crest_gem', gemGeo, matGem, false));
  gemMesh.position.set(0, L.yMed + L.rMed * 0.92, L.rMedWall + 0.011 * S);
  gemMesh.rotation.set(0.3, Math.PI * 0.25, 0);
  animGroup.add(gemMesh);
  gemGeo.dispose();

  if (hasAleFoam) {
    const aleGeo = makeLatheProfile([
      [0, L.aleY - 0.010 * S],
      [L.rInnerRim - 0.001 * S, L.aleY - 0.010 * S],
      [L.rInnerRim - 0.001 * S, L.aleY],
      [0, L.aleY]
    ], lodSeg(18, 12));
    const aleMesh = markNamedPart(makeMesh('ale_liquid_surface', aleGeo, matAle, false));
    animGroup.add(aleMesh);
    aleGeo.dispose();

    const foamCrownGeo = makeSmoothBlob(L.rInnerRim * 0.86, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 11
    });
    const foamCrown = markNamedPart(makeMesh('ale_foam_crown', foamCrownGeo, matFoam));
    foamCrown.position.set(0, L.aleY + 0.008 * S, 0);
    animGroup.add(foamCrown);
    foamCrownGeo.dispose();

    const puffGeo = makeSmoothBlob(0.015 * S, { wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.8, scaleY: 0.72, seed: 19 });
    const puffOffsets = [
      [-0.016, 0.015, 0.010],
      [0.015, 0.014, -0.011],
      [0.003, 0.017, 0.014],
      [-0.010, 0.013, -0.015]
    ];
    for (const [pIdx, [px, py, pz]] of puffOffsets.entries()) {
      const puff = makeMesh(`ale_foam_puff_${pIdx + 1}`, puffGeo, matFoam);
      puff.position.set(px * S, L.aleY + py * S, pz * S);
      animGroup.add(puff);
    }
    puffGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidProfile = [
    [0, -0.004 * S],
    [L.rInnerRim - 0.002 * S, -0.004 * S],
    [L.rInnerRim - 0.001 * S, 0.002 * S],
    [L.rRim + 0.006 * S, 0.002 * S],
    [L.rRim + 0.007 * S, 0.009 * S],
    [L.rRim * 0.94, 0.013 * S],
    [L.rRim * 0.82, 0.022 * S],
    [L.rRim * 0.56, L.lidDomeH * 0.92],
    [L.rRim * 0.24, L.lidDomeH],
    [0, L.lidDomeH]
  ];
  const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile(lidProfile, latheSeg));
  const lidMesh = markNamedPart(makeMesh('tankard_lid', lidGeo, matPewter));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rRim + 0.002 * S, 0.003 * S],
    [L.rRim + 0.0085 * S, 0.004 * S],
    [L.rRim + 0.0085 * S, 0.009 * S],
    [L.rRim + 0.002 * S, 0.010 * S]
  ], latheSeg));
  const lidBezel = makeMesh('lid_rim_bezel', lidBezelGeo, matBrass);
  lidBezel.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidBezel);
  lidBezelGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.011 * S, 0.006 * S],
    [0.006 * S, 0.010 * S],
    [0.011 * S, 0.017 * S],
    [0.008 * S, 0.023 * S],
    [0, L.lidFinialH]
  ], lodSeg(16, 10)));
  const finialMesh = markNamedPart(makeMesh('lid_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.lidDomeH - 0.002 * S, lidCenterZ);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.007 * S, 0.044 * S, 0.0025 * S, 2, 2.4));
  const hingeStrap = makeMesh('hinge_strap_lid', strapGeo, matBrass);
  hingeStrap.position.set(0, 0.012 * S, 0.020 * S);
  hingeStrap.rotation.x = -0.24;
  lidOffset.add(hingeStrap);
  strapGeo.dispose();

  const thumbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014 * S, 0], [0.014 * S, 0], [0.018 * S, 0.018 * S], [0.008 * S, 0.028 * S], [0, 0.024 * S], [-0.008 * S, 0.028 * S], [-0.018 * S, 0.018 * S]],
    0.010 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const thumbMesh = markNamedPart(makeMesh('lid_thumbpiece', thumbGeo, matPewter));
  thumbMesh.position.set(0, 0.004 * S, 0.002 * S);
  thumbMesh.rotation.x = -0.32;
  lidOffset.add(thumbMesh);
  thumbGeo.dispose();

  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.bodyH - 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + L.lidFinialH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_tankard_body',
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
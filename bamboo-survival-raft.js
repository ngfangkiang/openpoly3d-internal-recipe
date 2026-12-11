// Asset: bamboo_survival_raft | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'bamboo_survival_raft',
  name: 'Bamboo Survival Raft',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'watercraft_prop', 'customizable_colorway'],
  sceneTags: ['survival', 'raft', 'bamboo', 'camping', 'island', 'watercraft', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the onboard survival supply crate for rations, tools, or loot drops',
    top_stack: 'Top center of the closed supply crate lid for small props or gear',
    seat_point: 'Woven bamboo deck mat aft of the mast for a seated survivor or cargo',
    slot_1: 'Forward bow deck spot for additional lanterns, baskets, or survival gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunbaked_bamboo',
      options: ['sunbaked_bamboo', 'jade_stalk', 'weathered_driftwood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    raftLength: {
      type: 'number',
      group: 'proportion',
      default: 2.50,
      min: 2.00,
      max: 3.10,
      step: 0.10
    },
    hasOutrigger: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sunbaked Outrigger Raft',
      values: { colorway: 'sunbaked_bamboo', accentColor: '', raftLength: 2.50, hasOutrigger: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact River Raft',
      values: { colorway: 'jade_stalk', accentColor: '', raftLength: 2.00, hasOutrigger: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition Voyager Raft',
      values: { colorway: 'sunbaked_bamboo', accentColor: '#C93B4B', raftLength: 3.10, hasOutrigger: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Watch Lantern Raft',
      values: { colorway: 'weathered_driftwood', accentColor: '#FF9E2C', raftLength: 2.60, hasOutrigger: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Driftwood Skiff',
      values: { colorway: 'weathered_driftwood', accentColor: '#2F6FD6', raftLength: 2.80, hasOutrigger: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tropical_campfire_pit',
    'bamboo_fishing_spear',
    'castaway_supply_crate',
    'woven_coconut_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunbaked_bamboo', 'jade_stalk', 'weathered_driftwood'], 'sunbaked_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const raftLength = clamp(options.raftLength, 2.00, 3.10, 2.50);
  const hasOutrigger = options.hasOutrigger !== undefined ? Boolean(options.hasOutrigger) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, raftLength, hasOutrigger, openAmount, nightMode, scale: scaleVal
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
    sunbaked_bamboo: {
      bamboo: '#C9A25B',
      bambooDark: '#9A743B',
      crateWood: '#8C5B34',
      rope: '#B89B6A',
      sail: '#F3E7CE',
      pennant: '#C93B4B',
      brass: '#D4A24C',
      iron: '#454C56',
      matWoven: '#B58D4E',
      flame: '#FF9E2C'
    },
    jade_stalk: {
      bamboo: '#7E9F58',
      bambooDark: '#5A783C',
      crateWood: '#7D5430',
      rope: '#C4AA78',
      sail: '#EFE7D4',
      pennant: '#E07A38',
      brass: '#D4A24C',
      iron: '#3E4652',
      matWoven: '#9F864E',
      flame: '#FFB042'
    },
    weathered_driftwood: {
      bamboo: '#8D8070',
      bambooDark: '#695E52',
      crateWood: '#5E4B3B',
      rope: '#9B8D76',
      sail: '#DDD5C5',
      pennant: '#2F6FD6',
      brass: '#B8924C',
      iron: '#3A414A',
      matWoven: '#7F7363',
      flame: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunbaked_bamboo;
  const accentHex = resolveHex(accentColor, pal.pennant);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const logCount = 9;
  const rLog = 0.088 * S;
  const logSpacing = rLog * 1.94;
  const raftW = (logCount - 1) * logSpacing + rLog * 2.0;
  const raftL = raftLength * S;
  const rBeam = 0.056 * S;
  const beamY = rLog * 2.0 + rBeam * 0.62;
  const deckTopY = beamY + rBeam;

  const mastZ = raftL * 0.16;
  const mastH = 2.05 * S;
  const rMastBot = 0.052 * S;
  const rMastTop = 0.032 * S;
  const boomY = deckTopY + 0.56 * S;
  const yardY = deckTopY + mastH - 0.24 * S;
  const sailW = raftW * 0.92;
  const sailH = yardY - boomY - 0.06 * S;

  const crateW = 0.54 * S;
  const crateH = 0.28 * S;
  const crateD = 0.36 * S;
  const crateLidH = 0.075 * S;
  const crateArchH = 0.055 * S;
  const crateX = raftW * 0.24;
  const crateZ = -raftL * 0.22;
  const crateBaseY = deckTopY - 0.010 * S;
  const crateTopY = crateBaseY + crateH;
  const crateHingeZ = crateZ - crateD * 0.5;

  const rudderX = -raftW * 0.16;
  const rudderZ = -raftL * 0.44;
  const rudderPivotY = deckTopY + 0.14 * S;

  const rFloat = 0.078 * S;
  const outriggerX = -(raftW * 0.5 + 0.54 * S);
  const outriggerL = raftL * 0.78;

  const lanternPostX = raftW * 0.34;
  const lanternPostZ = raftL * 0.34;

  const L = strictLayout({
    S, logCount, rLog, logSpacing, raftW, raftL, rBeam, beamY, deckTopY,
    mastZ, mastH, rMastBot, rMastTop, boomY, yardY, sailW, sailH,
    crateW, crateH, crateD, crateLidH, crateArchH, crateX, crateZ, crateBaseY, crateTopY, crateHingeZ,
    rudderX, rudderZ, rudderPivotY,
    rFloat, outriggerX, outriggerL,
    lanternPostX, lanternPostZ,
    hasOutrigger
  });

  const matBamboo = makeMat('mat_raft_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.66, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matBambooDark = makeMat('mat_raft_bamboo_dark', 'wood_natural', {
    color: pal.bambooDark, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matCrateWood = makeMat('mat_raft_crate_wood', 'wood_natural', {
    color: pal.crateWood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matRope = makeMat('mat_raft_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matSail = makeMat('mat_raft_sail', 'cloth_accent', {
    color: pal.sail, roughness: 0.82, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matPennant = makeMat('mat_raft_pennant', 'cloth_accent', {
    color: accentHex, roughness: 0.78, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matWoven = makeMat('mat_raft_woven', 'secondary_trim', {
    color: pal.matWoven, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_raft_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_raft_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_raft_lantern_glass', 'glass_clear', {
    color: '#D8F1FA', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.40, depthWrite: false
  });
  const matFlame = makeMat('mat_raft_flame', 'emissive_core', {
    color: flameHex, roughness: 0.16, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunbaked_bamboo;
    const aHex = rHex(applied.accentColor, p.pennant);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_raft_bamboo) matByName.mat_raft_bamboo.color.set(p.bamboo);
    if (matByName.mat_raft_bamboo_dark) matByName.mat_raft_bamboo_dark.color.set(p.bambooDark);
    if (matByName.mat_raft_crate_wood) matByName.mat_raft_crate_wood.color.set(p.crateWood);
    if (matByName.mat_raft_rope) matByName.mat_raft_rope.color.set(p.rope);
    if (matByName.mat_raft_sail) matByName.mat_raft_sail.color.set(p.sail);
    if (matByName.mat_raft_pennant) matByName.mat_raft_pennant.color.set(aHex);
    if (matByName.mat_raft_woven) matByName.mat_raft_woven.color.set(p.matWoven);
    if (matByName.mat_raft_brass) matByName.mat_raft_brass.color.set(p.brass);
    if (matByName.mat_raft_iron) matByName.mat_raft_iron.color.set(p.iron);
    if (matByName.mat_raft_flame) {
      matByName.mat_raft_flame.color.set(fHex);
      setDayEmissive(matByName.mat_raft_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_raft_flame, fHex, 1.65);
    }
  });

  // Helper to build segmented bamboo pole geometry along Y with watertight caps & node rings
  const buildBambooPoleGeo = (len, rBot, rTop, nodes, segs) => {
    const half = len * 0.5;
    const pts = [[0, -half], [rBot * 0.72, -half], [rBot * 0.96, -half + 0.025 * S]];
    for (let i = 1; i <= nodes; i++) {
      const t = i / (nodes + 1);
      const y = -half + t * len;
      const r = rBot + (rTop - rBot) * t;
      pts.push([r * 0.97, y - 0.018 * S]);
      pts.push([r * 1.11, y]);
      pts.push([r * 0.97, y + 0.018 * S]);
    }
    pts.push([rTop * 0.96, half - 0.025 * S], [rTop * 0.72, half], [0, half]);
    return makeLatheProfile(pts, lodSeg(segs, 8));
  };

  // 1. Primary Hull: 9 bamboo logs running along Z
  const halfIdx = (L.logCount - 1) * 0.5;
  for (let i = 0; i < L.logCount; i++) {
    const distFromCenter = Math.abs(i - halfIdx);
    const logLen = L.raftL - distFromCenter * 0.085 * S;
    const xPos = (i - halfIdx) * L.logSpacing;
    const logGeo = buildBambooPoleGeo(logLen, L.rLog, L.rLog * 0.96, 4, 10);
    const matPick = i % 2 === 0 ? matBamboo : matBambooDark;
    const logMesh = markNamedPart(makeMesh(`raft_hull_log_${i + 1}`, logGeo, matPick));
    logMesh.rotation.x = Math.PI * 0.5;
    logMesh.rotation.z = (rand() - 0.5) * 0.04;
    logMesh.position.set(xPos, L.rLog, (rand() - 0.5) * 0.018 * S);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  // Transverse bamboo deck stringers (3 cross-beams) + bow/stern bumpers
  const beamZList = [L.raftL * 0.34, 0.0, -L.raftL * 0.34];
  const crossBeamGeo = buildBambooPoleGeo(L.raftW + 0.06 * S, L.rBeam, L.rBeam, 3, 10);
  const lashRingGeo = new THREE.TorusGeometry(L.rBeam * 1.18, 0.018 * S, 6, lodSeg(12, 8));

  for (const [bi, bz] of beamZList.entries()) {
    const beam = markNamedPart(makeMesh(`raft_crossbeam_${bi + 1}`, crossBeamGeo, matBambooDark));
    beam.rotation.z = -Math.PI * 0.5;
    beam.position.set(0, L.beamY, bz);
    animGroup.add(beam);

    for (const [li, lx] of [-L.raftW * 0.42, 0, L.raftW * 0.42].entries()) {
      const lash = makeMesh(`raft_beam_lashing_${bi + 1}_${li + 1}`, lashRingGeo, matRope);
      lash.position.set(lx, L.beamY - 0.018 * S, bz);
      lash.rotation.y = Math.PI * 0.5;
      lash.rotation.x = 0.25 * (li % 2 === 0 ? 1 : -1);
      animGroup.add(lash);
    }
  }
  crossBeamGeo.dispose();

  // Upturned bow fender arch
  const bowArcPts = [
    [-L.raftW * 0.42, L.beamY, L.raftL * 0.44],
    [-L.raftW * 0.20, L.beamY + 0.06 * S, L.raftL * 0.50],
    [0, L.beamY + 0.08 * S, L.raftL * 0.52],
    [L.raftW * 0.20, L.beamY + 0.06 * S, L.raftL * 0.50],
    [L.raftW * 0.42, L.beamY, L.raftL * 0.44]
  ];
  const bowFenderGeo = makeTaperedTube(bowArcPts, 0.044 * S, lodSeg(14, 8), 8);
  const bowFender = markNamedPart(makeMesh('raft_bow_fender', bowFenderGeo, matBamboo));
  animGroup.add(bowFender);
  bowFenderGeo.dispose();

  // Woven bamboo deck mat (pilot seating pad)
  const matPadGeo = makeRoundedBox(L.raftW * 0.48, 0.028 * S, L.raftL * 0.28, 0.010 * S, 2, 2.3);
  const deckMat = markNamedPart(makeMesh('raft_woven_mat', matPadGeo, matWoven));
  deckMat.position.set(-L.raftW * 0.14, L.deckTopY + 0.004 * S, -L.raftL * 0.05);
  animGroup.add(deckMat);
  matPadGeo.dispose();

  // 2. Bamboo Mast, Pivoting Yardarm/Boom & Billowing Patched Sail
  const mastBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.022 * S, 2, 2.4));
  const mastBase = markNamedPart(makeMesh('raft_mast_step', mastBaseGeo, matCrateWood));
  mastBase.position.set(0, L.deckTopY + 0.052 * S, L.mastZ);
  animGroup.add(mastBase);
  mastBaseGeo.dispose();

  const mastCollar = makeMesh('raft_mast_lashing', new THREE.TorusGeometry(L.rMastBot * 1.45, 0.022 * S, 6, lodSeg(12, 8)), matRope);
  mastCollar.rotation.x = Math.PI * 0.5;
  mastCollar.position.set(0, L.deckTopY + 0.135 * S, L.mastZ);
  animGroup.add(mastCollar);

  const mastGeo = buildBambooPoleGeo(L.mastH, L.rMastBot, L.rMastTop, 5, 10);
  const mastMesh = markNamedPart(makeMesh('raft_mast', mastGeo, matBamboo));
  mastMesh.position.set(0, L.deckTopY + L.mastH * 0.5 - 0.04 * S, L.mastZ);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  // Rigging stay lines from upper mast down to port/starboard hull cleats
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.036 * S, 0.13 * S, 0.008 * S, 1, 2.6));
  for (const [si, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const cleatX = sx * (L.raftW * 0.44);
    const cleatZ = L.mastZ - 0.08 * S;
    const cleat = makeMesh(`raft_cleat_${tag}`, cleatGeo, matCrateWood);
    cleat.position.set(cleatX, L.deckTopY + 0.010 * S, cleatZ);
    animGroup.add(cleat);

    makeStrutBetween(
      `raft_stay_rope_${tag}`,
      [sx * 0.03 * S, L.deckTopY + L.mastH * 0.86, L.mastZ],
      [cleatX, L.deckTopY + 0.020 * S, cleatZ],
      0.010 * S,
      matRope,
      { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
    );
  }
  cleatGeo.dispose();

  // Masthead wind pennant
  const pennantGeo = makeSubdividedSheet(0.46 * S, 0.14 * S, 0.008 * S, {
    segX: 8, segY: 2, topWidthRatio: 1.0, bottomWidthRatio: 0.25,
    curveZ: 0.05 * S, pleatAmp: 0.012 * S, pleatCount: 2, centered: false
  });
  const pennant = markNamedPart(makeMesh('raft_masthead_pennant', pennantGeo, matPennant));
  pennant.rotation.y = Math.PI * 0.5;
  pennant.rotation.z = -Math.PI * 0.5;
  pennant.position.set(0, L.deckTopY + L.mastH - 0.06 * S, L.mastZ - 0.02 * S);
  animGroup.add(pennant);
  pennantGeo.dispose();

  // Articulated sail boom pivot
  const sailBoomPivot = markNamedPart(mountPivotAtLocal('sail_boom_pivot', animGroup, [0, L.boomY, L.mastZ], {
    role: 'sail_trim',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-32, 32] }
  }));
  const sailBoomOffset = makeOffsetGroup(sailBoomPivot, 'sail_boom_offset', { rot: [0, openAmount * 0.22, 0] });

  const sparGeo = buildBambooPoleGeo(L.sailW + 0.16 * S, 0.032 * S, 0.028 * S, 3, 8);
  const lowerBoom = markNamedPart(makeMesh('raft_sail_boom', sparGeo, matBambooDark));
  lowerBoom.rotation.z = -Math.PI * 0.5;
  lowerBoom.position.set(0, 0, 0.055 * S);
  sailBoomOffset.add(lowerBoom);

  const upperYard = markNamedPart(makeMesh('raft_sail_yardarm', sparGeo, matBambooDark));
  upperYard.rotation.z = -Math.PI * 0.5;
  upperYard.position.set(0, L.yardY - L.boomY, 0.055 * S);
  sailBoomOffset.add(upperYard);
  sparGeo.dispose();

  // Rope lashings binding boom and yardarm to mast
  for (const [yi, ly] of [[1, 0], [2, L.yardY - L.boomY]]) {
    const sparLash = makeMesh(`raft_spar_lashing_${yi}`, lashRingGeo, matRope);
    sparLash.position.set(0, ly, 0.032 * S);
    sparLash.rotation.x = Math.PI * 0.25;
    sailBoomOffset.add(sparLash);
  }

  // Billowing patched canvas sail
  const sailGeo = makeSubdividedSheet(L.sailW, L.sailH, 0.014 * S, {
    segX: 10, segY: 8, topWidthRatio: 0.90, bottomWidthRatio: 1.0,
    curveZ: 0.16 * S, pleatAmp: 0.015 * S, pleatCount: 4, centered: true
  });
  const sailMesh = markNamedPart(makeMesh('raft_canvas_sail', sailGeo, matSail));
  sailMesh.position.set(0, (L.yardY - L.boomY) * 0.5, 0.068 * S);
  sailBoomOffset.add(sailMesh);
  sailGeo.dispose();

  // 512px hand-painted compass sunburst emblem on sail
  const matSailDecal = makeCanvasDecal('mat_raft_sail_emblem', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    // Patch stitch square in corner
    ctx2d.fillStyle = 'rgba(182, 146, 98, 0.35)';
    ctx2d.fillRect(w * 0.68, h * 0.66, w * 0.22, h * 0.22);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 4;
    ctx2d.setLineDash([10, 8]);
    ctx2d.strokeRect(w * 0.68, h * 0.66, w * 0.22, h * 0.22);
    ctx2d.setLineDash([]);

    // Stylized sunburst compass rose
    ctx2d.strokeStyle = '#8C3B2B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.26, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#B84232';
    for (let k = 0; k < 8; k++) {
      const ang = (k * Math.PI) / 4;
      const rTip = k % 2 === 0 ? w * 0.36 : w * 0.20;
      const rSide = w * 0.06;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rTip, cy + Math.sin(ang) * rTip);
      ctx2d.lineTo(cx + Math.cos(ang + 0.55) * rSide, cy + Math.sin(ang + 0.55) * rSide);
      ctx2d.lineTo(cx + Math.cos(ang - 0.55) * rSide, cy + Math.sin(ang - 0.55) * rSide);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F3E7CE';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.055, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 512, roughness: 0.80, metalness: 0.0 });

  mountSurfaceDecal('raft_sail_emblem_decal', sailMesh, matSailDecal, [L.sailW * 0.62, L.sailH * 0.62], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: sailBoomOffset
  });

  // 3. Onboard Survival Supply Crate (Hollow Cavity + Hinged Vaulted Lid)
  const crateBaseGeo = makeRecessedPanel(L.crateW, L.crateH, L.crateD, 0.034 * S, L.crateH * 0.72, 0.010 * S, { upAxis: '+y' });
  const crateBase = markNamedPart(makeMesh('raft_supply_crate_base', crateBaseGeo, matCrateWood));
  crateBase.position.set(L.crateX, L.crateBaseY + L.crateH * 0.5, L.crateZ);
  animGroup.add(crateBase);
  crateBaseGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.crateH + 0.008 * S, 0.036 * S, 0.007 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`raft_crate_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matIron);
      corner.position.set(
        L.crateX + sx * (L.crateW * 0.5 - 0.012 * S),
        L.crateBaseY + L.crateH * 0.5,
        L.crateZ + sz * (L.crateD * 0.5 - 0.012 * S)
      );
      animGroup.add(corner);
    }
  }
  cornerGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const crateClasp = makeMesh('raft_crate_clasp', claspGeo, matBrass);
  crateClasp.position.set(L.crateX, L.crateTopY - 0.038 * S, L.crateZ + L.crateD * 0.5 + 0.008 * S);
  animGroup.add(crateClasp);
  claspGeo.dispose();

  // Crate stencil decal
  const matCrateDecal = makeCanvasDecal('mat_raft_crate_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8D5A8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F3E7CE';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUPPLIES', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.76, metalness: 0.0 });
  mountSurfaceDecal('raft_crate_stencil_decal', crateBase, matCrateDecal, [L.crateW * 0.62, L.crateH * 0.42], {
    face: '+z',
    offsetUV: [0, -0.045 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior survival gear inside hollow crate
  const canteenGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.056 * S, 0.025 * S], [0.056 * S, 0.11 * S],
    [0.022 * S, 0.135 * S], [0.024 * S, 0.16 * S], [0, 0.16 * S]
  ], 10);
  const canteen = markNamedPart(makeMesh('raft_crate_canteen', canteenGeo, matBrass));
  canteen.position.set(L.crateX - 0.11 * S, L.crateBaseY + 0.08 * S, L.crateZ + 0.02 * S);
  animGroup.add(canteen);
  canteenGeo.dispose();

  const innerRopeCoil = makeMesh('raft_crate_rope_coil', new THREE.TorusGeometry(0.068 * S, 0.024 * S, 6, 12), matRope);
  innerRopeCoil.rotation.x = Math.PI * 0.5;
  innerRopeCoil.position.set(L.crateX + 0.09 * S, L.crateBaseY + 0.105 * S, L.crateZ - 0.01 * S);
  animGroup.add(innerRopeCoil);

  const signalFlare = makeMesh('raft_crate_flare', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))), matFlame, false);
  signalFlare.position.set(L.crateX + 0.09 * S, L.crateBaseY + 0.145 * S, L.crateZ - 0.01 * S);
  animGroup.add(signalFlare);

  // Hinged vaulted lid (Zeroed Rest Pose + makeOffsetGroup preview)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.crateX, L.crateTopY, L.crateHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.crateW, L.crateW * 1.02, L.crateLidH, L.crateD, L.crateD * 1.02, L.crateArchH, {
    hollow: true, wallThickness: 0.024 * S
  });
  const lidMesh = markNamedPart(makeMesh('raft_supply_crate_lid', lidGeo, matCrateWood));
  lidMesh.position.set(0, L.crateLidH * 0.5, L.crateD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044 * S, 0.046 * S, L.crateLidH + 0.012 * S, L.crateD + 0.018 * S, L.crateD + 0.020 * S, L.crateArchH + 0.010 * S,
    { hollow: true, wallThickness: 0.018 * S }
  ));
  for (const [bi, bx] of [[1, -L.crateW * 0.30], [2, L.crateW * 0.30]]) {
    const band = makeMesh(`raft_crate_lid_band_${bi}`, lidBandGeo, matIron);
    band.position.set(bx, L.crateLidH * 0.5, L.crateD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // 4. Articulated Steering Oar / Rudder
  makeStrutBetween(
    'raft_oarlock_post',
    [L.rudderX, L.deckTopY - 0.02 * S, L.rudderZ],
    [L.rudderX, L.rudderPivotY, L.rudderZ],
    0.028 * S,
    matBambooDark,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  for (const [fi, fx] of [[1, -0.045 * S], [2, 0.045 * S]]) {
    makeStrutBetween(
      `raft_oarlock_prong_${fi}`,
      [L.rudderX, L.rudderPivotY - 0.02 * S, L.rudderZ],
      [L.rudderX + fx, L.rudderPivotY + 0.065 * S, L.rudderZ],
      0.016 * S,
      matBambooDark,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
  }

  const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', animGroup, [L.rudderX, L.rudderPivotY, L.rudderZ], {
    role: 'steering_rudder',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-38, 38] }
  }));
  const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [0, openAmount * 0.28, 0] });

  const oarShaftPts = [
    [0, 0.14 * S, 0.42 * S],
    [0, 0.02 * S, 0.0],
    [0, -0.24 * S, -0.58 * S]
  ];
  const oarShaftGeo = makeTaperedTube(oarShaftPts, [0.022 * S, 0.024 * S, 0.018 * S], 10, 8);
  const oarShaft = markNamedPart(makeMesh('raft_rudder_shaft', oarShaftGeo, matBamboo));
  rudderOffset.add(oarShaft);
  oarShaftGeo.dispose();

  const bladePts = [
    [-0.03 * S, 0.0], [0.03 * S, 0.0], [0.095 * S, -0.18 * S],
    [0.080 * S, -0.44 * S], [0.0, -0.50 * S], [-0.080 * S, -0.44 * S], [-0.095 * S, -0.18 * S]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.022 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const rudderBlade = markNamedPart(makeMesh('raft_rudder_blade', bladeGeo, matCrateWood));
  rudderBlade.position.set(0, -0.22 * S, -0.52 * S);
  rudderBlade.rotation.x = 1.15;
  rudderBlade.rotation.y = Math.PI * 0.5;
  rudderOffset.add(rudderBlade);
  bladeGeo.dispose();

  // 5. Optional Starboard Outrigger Pontoon & Curved Cross-Booms
  if (L.hasOutrigger) {
    const floatGeo = buildBambooPoleGeo(L.outriggerL, L.rFloat * 0.65, L.rFloat * 0.65, 4, 10);
    // Re-sculpt pointed ends for buoyant pontoon
    floatGeo.dispose();
    const halfF = L.outriggerL * 0.5;
    const pontoonGeo = makeLatheProfile([
      [0, -halfF], [L.rFloat * 0.55, -halfF + 0.16 * S], [L.rFloat, -halfF + 0.34 * S],
      [L.rFloat * 1.10, -halfF * 0.35], [L.rFloat * 0.98, 0],
      [L.rFloat * 1.10, halfF * 0.35], [L.rFloat, halfF - 0.34 * S],
      [L.rFloat * 0.55, halfF - 0.16 * S], [0, halfF]
    ], lodSeg(12, 8));
    const pontoon = markNamedPart(makeMesh('raft_outrigger_float', pontoonGeo, matBamboo));
    pontoon.rotation.x = Math.PI * 0.5;
    pontoon.position.set(L.outriggerX, L.rFloat, 0);
    animGroup.add(pontoon);
    pontoonGeo.dispose();

    for (const [oi, oz] of [[1, L.raftL * 0.24], [2, -L.raftL * 0.24]]) {
      const boomPts = [
        [-L.raftW * 0.30, L.beamY + 0.02 * S, oz],
        [-L.raftW * 0.56, L.beamY + 0.08 * S, oz],
        [L.outriggerX + 0.12 * S, L.beamY + 0.02 * S, oz],
        [L.outriggerX, L.rFloat * 1.55, oz]
      ];
      const outBoomGeo = makeTaperedTube(boomPts, 0.036 * S, 12, 8);
      const outBoom = markNamedPart(makeMesh(`raft_outrigger_boom_${oi}`, outBoomGeo, matBambooDark));
      animGroup.add(outBoom);
      outBoomGeo.dispose();

      const innerLash = makeMesh(`raft_outrigger_lash_in_${oi}`, lashRingGeo, matRope);
      innerLash.position.set(-L.raftW * 0.42, L.beamY + 0.02 * S, oz);
      innerLash.rotation.y = Math.PI * 0.5;
      animGroup.add(innerLash);

      const outerLash = makeMesh(`raft_outrigger_lash_out_${oi}`, lashRingGeo, matRope);
      outerLash.position.set(L.outriggerX, L.rFloat * 1.48, oz);
      outerLash.rotation.y = Math.PI * 0.5;
      animGroup.add(outerLash);
    }
  }
  lashRingGeo.dispose();

  // 6. Bow Lantern Post & Night-Mode Brass Lantern + Bow Rope Coil
  const lanternPolePts = [
    [L.lanternPostX, L.deckTopY - 0.02 * S, L.lanternPostZ],
    [L.lanternPostX + 0.04 * S, L.deckTopY + 0.55 * S, L.lanternPostZ + 0.04 * S],
    [L.lanternPostX + 0.02 * S, L.deckTopY + 0.96 * S, L.lanternPostZ + 0.14 * S],
    [L.lanternPostX, L.deckTopY + 0.90 * S, L.lanternPostZ + 0.28 * S]
  ];
  const lanternPoleGeo = makeTaperedTube(lanternPolePts, [0.026 * S, 0.022 * S, 0.018 * S, 0.015 * S], 12, 8);
  const lanternPole = markNamedPart(makeMesh('raft_lantern_pole', lanternPoleGeo, matBambooDark));
  animGroup.add(lanternPole);
  lanternPoleGeo.dispose();

  const lanX = L.lanternPostX;
  const lanY = L.deckTopY + 0.72 * S;
  const lanZ = L.lanternPostZ + 0.28 * S;

  makeStrutBetween('raft_lantern_chain', [lanX, L.deckTopY + 0.90 * S, lanZ], [lanX, lanY + 0.11 * S, lanZ], 0.008 * S, matIron, {
    embed: 0.012 * S, radialSeg: 6, parent: animGroup
  });

  const lanCapGeo = makeLatheProfile([
    [0, 0.11 * S], [0.032 * S, 0.095 * S], [0.088 * S, 0.065 * S], [0.092 * S, 0.055 * S], [0, 0.055 * S]
  ], 10);
  const lanCap = markNamedPart(makeMesh('raft_lantern_cap', lanCapGeo, matBrass));
  lanCap.position.set(lanX, lanY, lanZ);
  animGroup.add(lanCap);
  lanCapGeo.dispose();

  const lanBaseGeo = makeLatheProfile([
    [0, -0.095 * S], [0.072 * S, -0.095 * S], [0.082 * S, -0.072 * S], [0.062 * S, -0.058 * S], [0, -0.058 * S]
  ], 10);
  const lanBase = makeMesh('raft_lantern_base', lanBaseGeo, matBrass);
  lanBase.position.set(lanX, lanY, lanZ);
  animGroup.add(lanBase);
  lanBaseGeo.dispose();

  const lanGlassGeo = makeLatheProfile([
    [0, -0.060 * S], [0.058 * S, -0.058 * S], [0.066 * S, 0], [0.058 * S, 0.058 * S], [0, 0.060 * S]
  ], 12);
  const lanGlass = makeMesh('raft_lantern_glass', lanGlassGeo, matGlass, false);
  lanGlass.position.set(lanX, lanY, lanZ);
  animGroup.add(lanGlass);
  lanGlassGeo.dispose();

  const lanFlameGeo = makeLatheProfile([
    [0, -0.032 * S], [0.024 * S, -0.016 * S], [0.020 * S, 0.012 * S], [0, 0.042 * S]
  ], 8);
  const lanFlame = markNamedPart(makeMesh('raft_lantern_flame', lanFlameGeo, matFlame, false));
  lanFlame.position.set(lanX, lanY, lanZ);
  animGroup.add(lanFlame);
  lanFlameGeo.dispose();

  for (let ci = 0; ci < 4; ci++) {
    const a = (ci * Math.PI) * 0.5 + Math.PI * 0.25;
    const rx = Math.cos(a) * 0.072 * S;
    const rz = Math.sin(a) * 0.072 * S;
    makeStrutBetween(
      `raft_lantern_cage_${ci + 1}`,
      [lanX + rx, lanY - 0.072 * S, lanZ + rz],
      [lanX + rx, lanY + 0.060 * S, lanZ + rz],
      0.006 * S,
      matBrass,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Bow coiled mooring rope
  const bowCoilGeo = new THREE.TorusGeometry(0.11 * S, 0.028 * S, 6, 14);
  for (let ri = 0; ri < 2; ri++) {
    const coil = makeMesh(`raft_bow_rope_coil_${ri + 1}`, bowCoilGeo, matRope);
    coil.rotation.x = Math.PI * 0.5;
    coil.position.set(-L.raftW * 0.26, L.deckTopY + 0.018 * S + ri * 0.042 * S, L.raftL * 0.34);
    coil.scale.set(1 - ri * 0.14, 1 - ri * 0.14, 1);
    animGroup.add(coil);
  }
  bowCoilGeo.dispose();

  // Sockets
  addSocket('interior_socket', animGroup, [L.crateX, L.crateBaseY + L.crateH * 0.55, L.crateZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.crateLidH + L.crateArchH, L.crateD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('seat_point', animGroup, [-L.raftW * 0.14, L.deckTopY + 0.018 * S, -L.raftL * 0.05], [0, 0, 0], {
    accepts: ['character_driver', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.deckTopY + 0.010 * S, L.raftL * 0.38], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // Analytical Colliders
  addCollider({
    name: 'col_raft_hull',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.deckTopY * 0.55, 0],
    halfExtents: [L.raftW * 0.52, L.deckTopY * 0.55, L.raftL * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_raft_mast',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.deckTopY + L.mastH * 0.5, L.mastZ + 0.05 * S],
    halfExtents: [L.sailW * 0.48, L.mastH * 0.5, 0.16 * S],
    layer: 'prop'
  });
  if (L.hasOutrigger) {
    addCollider({
      name: 'col_raft_outrigger',
      type: 'box',
      parentNode: animGroup,
      center: [L.outriggerX, L.rFloat, 0],
      halfExtents: [L.rFloat * 1.25, L.rFloat * 1.1, L.outriggerL * 0.5],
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
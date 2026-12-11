// Asset: harbor_rope_coil | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy maritime dock rope coil with optional cast-iron bollard, forged shackle, and brass deck lantern.
export const meta = {
  id: 'harbor_rope_coil',
  name: 'Harbor Rope Coil',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'maritime_mooring', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['harbor', 'dock', 'rope', 'coil', 'bollard', 'fishing', 'maritime', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of bollard cap or rope coil stack for seabirds, lanterns, or small dock props',
    slot_1: 'Front forged iron mooring shackle loop for attaching dock lines or tools',
    slot_2: 'Rear timber cleat and iron mooring ring anchor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_hemp',
      options: ['natural_hemp', 'tarred_mariner', 'coastal_navy']
    },
    coilRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    coilTiers: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasBollard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDockLantern: {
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
      label: 'Natural Hemp Mooring Coil',
      values: { colorway: 'natural_hemp', coilRadius: 0.44, coilTiers: 4, hasBollard: true, hasDockLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deck Rope Stack',
      values: { colorway: 'coastal_navy', coilRadius: 0.34, coilTiers: 3, hasBollard: false, hasDockLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Pier Hawser Bollard',
      values: { colorway: 'tarred_mariner', coilRadius: 0.56, coilTiers: 5, hasBollard: true, hasDockLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Harbor Berth',
      values: { colorway: 'tarred_mariner', coilRadius: 0.46, coilTiers: 4, hasBollard: true, hasDockLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Open Coil With Lantern',
      values: { colorway: 'coastal_navy', coilRadius: 0.48, coilTiers: 5, hasBollard: false, hasDockLantern: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_dock_buoy',
    'weathered_fishing_crate',
    'cast_iron_anchor_prop',
    'harbor_tackle_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_hemp', 'tarred_mariner', 'coastal_navy'], 'natural_hemp');
  const coilRadius = clamp(options.coilRadius, 0.34, 0.56, 0.44);
  const coilTiers = clampInt(options.coilTiers, 3, 5, 4);
  const hasBollard = options.hasBollard !== undefined ? Boolean(options.hasBollard) : true;
  const hasDockLantern = options.hasDockLantern !== undefined ? Boolean(options.hasDockLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, coilRadius, coilTiers, hasBollard, hasDockLantern, nightMode, scale: scaleVal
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
    natural_hemp: {
      wood: '#9A6D43',
      woodDark: '#6C4A2B',
      rope: '#D4B07A',
      whip: '#7A3E2A',
      iron: '#3C434D',
      brass: '#D4A24C',
      glow: '#FF9E2C',
      tagBg: '#273A4A'
    },
    tarred_mariner: {
      wood: '#735338',
      woodDark: '#4D3623',
      rope: '#8D7355',
      whip: '#A8482A',
      iron: '#313740',
      brass: '#C99542',
      glow: '#FFAE42',
      tagBg: '#3D2B1F'
    },
    coastal_navy: {
      wood: '#8E6846',
      woodDark: '#5E442D',
      rope: '#DEC8A2',
      whip: '#2B5382',
      iron: '#3F4B59',
      brass: '#DEB259',
      glow: '#FFD166',
      tagBg: '#1F3B5C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_hemp;

  const S = scaleVal;
  const rRope = 0.036 * S;
  const rCoilOuter = coilRadius * S;
  const rCoilInner = hasBollard ? Math.max(0.145 * S, rCoilOuter * 0.36) : Math.max(0.105 * S, rCoilOuter * 0.27);
  const stringerH = 0.036 * S;
  const plankH = 0.044 * S;
  const deckTopY = stringerH + plankH;
  const tierStepY = rRope * 1.62;
  const coilTopY = deckTopY + rRope * 0.86 + (coilTiers - 1) * tierStepY + rRope;
  const rLantern = 0.094 * S;
  const coilCenterX = hasDockLantern ? -0.08 * S : 0;
  const coilCenterZ = -0.02 * S;
  const lanternDist = rCoilOuter + rRope + rLantern + 0.035 * S;
  const lanternX = coilCenterX + lanternDist * 0.80;
  const lanternZ = coilCenterZ + lanternDist * 0.60;
  const rightReachX = Math.abs(coilCenterX - (rCoilOuter + rRope + 0.11 * S));
  const leftReachX = hasDockLantern
    ? Math.max(lanternX + rLantern + 0.07 * S, coilCenterX + rCoilOuter + rRope + 0.11 * S)
    : coilCenterX + rCoilOuter + rRope + 0.11 * S;
  const plinthW = Math.max(leftReachX, rightReachX) * 2;
  const plinthD = Math.max((rCoilOuter + rRope) * 2 + 0.26 * S, (lanternZ + rLantern + 0.08 * S) * 2);
  const bollardH = (coilTopY - deckTopY) + 0.15 * S;
  const rBollardBase = Math.min(rCoilInner * 0.88, 0.14 * S);
  const rBollardShaft = rBollardBase * 0.58;
  const rBollardCap = rBollardShaft * 1.38;

  const L = strictLayout({
    S, rRope, rCoilOuter, rCoilInner, stringerH, plankH, deckTopY, tierStepY, coilTopY,
    rLantern, coilCenterX, coilCenterZ, lanternX, lanternZ, plinthW, plinthD,
    bollardH, rBollardBase, rBollardShaft, rBollardCap,
    coilTiers, hasBollard, hasDockLantern
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_dock_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWoodDark = makeMat('mat_dock_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matRope = makeMat('mat_rope_hemp', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.85,
    aoMode: 'warm', aoBottom: 0.76, aoTop: 1.04
  });
  const matWhip = makeMat('mat_rope_whipping', 'secondary_trim', {
    color: pal.whip, roughness: 0.68, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.55
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.08,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.85
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_hemp;
    if (matByName.mat_dock_wood) matByName.mat_dock_wood.color.set(p.wood);
    if (matByName.mat_dock_wood_dark) matByName.mat_dock_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rope_hemp) matByName.mat_rope_hemp.color.set(p.rope);
    if (matByName.mat_rope_whipping) matByName.mat_rope_whipping.color.set(p.whip);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(p.glow);
      setDayEmissive(matByName.mat_lantern_core, p.glow, 0.22);
      setNightEmissive(matByName.mat_lantern_core, p.glow, 1.85);
    }
  });

  // --- 1. Weathered Harbor Timber Plinth ---
  const plinthGroup = makeGroup('dock_plinth_group');
  animGroup.add(plinthGroup);

  const stringerGeo = makeRoundedBox(0.082 * S, L.stringerH, L.plinthD * 0.88, 0.010 * S, 2, smooth);
  for (const [si, sx] of [-L.plinthW * 0.34, L.plinthW * 0.34].entries()) {
    const strMesh = makeMesh(`dock_stringer_${si + 1}`, stringerGeo, matWoodDark);
    strMesh.position.set(sx, L.stringerH * 0.5, 0);
    plinthGroup.add(strMesh);
  }
  stringerGeo.dispose();

  const plankCount = 5;
  const plankGap = 0.010 * S;
  const plankD = (L.plinthD - (plankCount - 1) * plankGap) / plankCount;
  let frontPlankMesh = null;
  let rearPlankMesh = null;
  const boltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (let pi = 0; pi < plankCount; pi++) {
    const wJitter = (rand() - 0.5) * 0.022 * S;
    const pGeo = makeRoundedBox(L.plinthW + wJitter, L.plankH, plankD, 0.010 * S, 2, smooth);
    const pMesh = makeMesh(`dock_plank_${pi + 1}`, pGeo, pi % 2 === 0 ? matWood : matWoodDark);
    const pz = -L.plinthD * 0.5 + plankD * 0.5 + pi * (plankD + plankGap);
    pMesh.position.set(0, L.stringerH + L.plankH * 0.5 - 0.004 * S, pz);
    pMesh.rotation.y = (rand() - 0.5) * 0.014;
    plinthGroup.add(pMesh);
    pGeo.dispose();

    if (pi === plankCount - 1) frontPlankMesh = pMesh;
    if (pi === 0) rearPlankMesh = pMesh;

    for (const bx of [-L.plinthW * 0.34, L.plinthW * 0.34]) {
      const bolt = makeMesh(`plank_bolt_${pi + 1}_${bx > 0 ? 'l' : 'r'}`, boltGeo, matIron);
      bolt.position.set(bx, L.deckTopY - 0.002 * S, pz);
      bolt.scale.set(1, 0.52, 1);
      plinthGroup.add(bolt);
    }
  }
  boltGeo.dispose();
  if (frontPlankMesh) markNamedPart(frontPlankMesh);

  // Front berth brass tag with canvas decal
  const tagW = 0.21 * S;
  const tagH = 0.042 * S;
  const tagPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(tagW, tagH, 0.014 * S, 0.004 * S, 1, 2.8));
  const tagPlate = markNamedPart(makeMesh('berth_tag_plate', tagPlateGeo, matBrass));
  tagPlate.position.set(L.coilCenterX, L.stringerH + L.plankH * 0.5 - 0.004 * S, L.plinthD * 0.5 + 0.005 * S);
  plinthGroup.add(tagPlate);
  tagPlateGeo.dispose();

  const matBerthDecal = makeCanvasDecal('mat_berth_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.tagBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BERTH 04', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('berth_tag_decal', tagPlate, matBerthDecal, [tagW * 0.88, tagH * 0.78], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: plinthGroup
  });

  // Rear timber mooring cleat + forged iron ring (Back-3/4 detail)
  const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.024 * S, 0.056 * S, 0.006 * S, 1, 2.8));
  const cleatBase = markNamedPart(makeMesh('rear_mooring_cleat', cleatBaseGeo, matIron));
  const cleatX = L.hasDockLantern ? L.lanternX * 0.68 : 0.16 * S;
  const cleatZ = -L.plinthD * 0.5 + plankD * 0.52;
  cleatBase.position.set(cleatX, L.deckTopY + 0.006 * S, cleatZ);
  plinthGroup.add(cleatBase);
  cleatBaseGeo.dispose();

  const cleatHornPts = [
    [-0.125 * S, 0.044 * S, 0],
    [-0.055 * S, 0.036 * S, 0],
    [0, 0.032 * S, 0],
    [0.055 * S, 0.036 * S, 0],
    [0.125 * S, 0.044 * S, 0]
  ];
  const cleatHornGeo = makeTaperedTube(cleatHornPts, [0.009 * S, 0.017 * S, 0.019 * S, 0.017 * S, 0.009 * S], lodSeg(14, 8), lodSeg(8, 6));
  const cleatHorn = makeMesh('rear_cleat_horns', cleatHornGeo, matIron);
  cleatHorn.position.set(cleatX, L.deckTopY + 0.012 * S, cleatZ);
  plinthGroup.add(cleatHorn);
  cleatHornGeo.dispose();

  for (const sx of [-0.036 * S, 0.036 * S]) {
    makeStrutBetween(
      `rear_cleat_post_${sx > 0 ? 'l' : 'r'}`,
      [cleatX + sx, L.deckTopY + 0.008 * S, cleatZ],
      [cleatX + sx, L.deckTopY + 0.046 * S, cleatZ],
      0.013 * S, matIron, { embed: 0.008 * S, parent: plinthGroup }
    );
  }

  const ringPlateX = -L.plinthW * 0.28;
  const ringPlateZ = -L.plinthD * 0.5 - 0.005 * S;
  const ringPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.038 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const ringPlate = makeMesh('rear_ring_plate', ringPlateGeo, matIron);
  ringPlate.position.set(ringPlateX, L.stringerH + L.plankH * 0.5 - 0.004 * S, ringPlateZ);
  plinthGroup.add(ringPlate);
  ringPlateGeo.dispose();

  const rearRingGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 14);
  const rearRing = markNamedPart(makeMesh('rear_mooring_ring', rearRingGeo, matIron));
  rearRing.position.set(ringPlateX, L.stringerH + L.plankH * 0.42, ringPlateZ - 0.014 * S);
  rearRing.rotation.x = 0.25;
  plinthGroup.add(rearRing);
  rearRingGeo.dispose();

  // --- 2. Stacked Spiral Hemp Rope Coil Tiers ---
  const coilGroup = makeGroup('rope_coil_group');
  animGroup.add(coilGroup);

  let topOuterEndPt = [L.coilCenterX - L.rCoilOuter * 0.72, L.coilTopY - L.rRope, L.coilCenterZ + L.rCoilOuter * 0.65];

  for (let ti = 0; ti < L.coilTiers; ti++) {
    const rOuterTier = L.rCoilOuter - ti * 0.015 * S;
    const rInnerTier = L.rCoilInner + (ti % 2) * (L.rRope * 0.36);
    const yTier = L.deckTopY + L.rRope * 0.84 + ti * L.tierStepY;
    const turns = Math.max(2.1, (rOuterTier - rInnerTier) / (L.rRope * 1.92));
    const sampleCount = lodSeg(46, 22);
    const startAng = ti * 1.25 + 0.4;
    const pts = [];

    for (let si = 0; si <= sampleCount; si++) {
      const u = si / sampleCount;
      const ang = startAng + u * turns * Math.PI * 2;
      const rad = rInnerTier + u * (rOuterTier - rInnerTier);
      const yWave = Math.sin(ang * 3 + ti * 1.7) * 0.004 * S;
      const px = L.coilCenterX + Math.cos(ang) * rad;
      const pz = L.coilCenterZ + Math.sin(ang) * rad;
      pts.push([px, yTier + yWave, pz]);
    }

    const tierGeo = makeTaperedTube(pts, L.rRope, lodSeg(44, 22), lodSeg(9, 6), { profile: 'round' });
    const tierMesh = makeMesh(`rope_coil_tier_${ti + 1}`, tierGeo, matRope);
    if (ti === 0) markNamedPart(tierMesh);
    coilGroup.add(tierMesh);
    tierGeo.dispose();

    if (ti === L.coilTiers - 1) {
      topOuterEndPt = pts[pts.length - 1];
    }
  }

  // --- 3. Loose Trailing Hawser Tail, Whipped Eye-Splice & Forged Iron Shackle ---
  const tailDirX = topOuterEndPt[0] - L.coilCenterX;
  const tailDirZ = topOuterEndPt[2] - L.coilCenterZ;
  const tailNorm = Math.hypot(tailDirX, tailDirZ) || 1;
  const tnx = tailDirX / tailNorm;
  const tnz = tailDirZ / tailNorm;

  const shackleX = L.coilCenterX - L.rCoilOuter * 0.56;
  const shackleZ = L.coilCenterZ + L.rCoilOuter + L.rRope * 1.55;
  const shackleY = L.deckTopY + L.rRope * 0.82;

  const tailPts = [
    [topOuterEndPt[0] - tnx * 0.02 * S, topOuterEndPt[1], topOuterEndPt[2] - tnz * 0.02 * S],
    [L.coilCenterX - L.rCoilOuter * 0.88, L.coilTopY - L.rRope * 1.5, L.coilCenterZ + L.rCoilOuter * 0.52],
    [L.coilCenterX - L.rCoilOuter * 0.94, L.deckTopY + L.rRope * 1.9, L.coilCenterZ + L.rCoilOuter * 0.82],
    [L.coilCenterX - L.rCoilOuter * 0.78, L.deckTopY + L.rRope * 0.86, L.coilCenterZ + L.rCoilOuter * 1.02],
    [shackleX + 0.08 * S, shackleY, shackleZ - 0.04 * S]
  ];
  const tailGeo = makeTaperedTube(tailPts, L.rRope * 0.96, lodSeg(22, 12), lodSeg(9, 6), { profile: 'round' });
  const tailMesh = markNamedPart(makeMesh('rope_hawser_tail', tailGeo, matRope));
  coilGroup.add(tailMesh);
  tailGeo.dispose();

  // Whipped leather/twine collar cinching the eye-splice neck
  const whipCollarPts = [
    [shackleX + 0.11 * S, shackleY, shackleZ - 0.055 * S],
    [shackleX + 0.05 * S, shackleY, shackleZ - 0.028 * S]
  ];
  const whipGeo = makeTaperedTube(whipCollarPts, [L.rRope * 1.18, L.rRope * 1.22], lodSeg(8, 6), lodSeg(10, 6));
  const whipMesh = makeMesh('rope_splice_whipping', whipGeo, matWhip);
  coilGroup.add(whipMesh);
  whipGeo.dispose();

  // Braided eye-splice loop resting on deck
  const eyePts = [];
  const eyeSegs = 16;
  for (let ei = 0; ei < eyeSegs; ei++) {
    const a = (ei / eyeSegs) * Math.PI * 2;
    eyePts.push([
      shackleX + Math.cos(a) * 0.068 * S,
      shackleY,
      shackleZ + Math.sin(a) * 0.052 * S
    ]);
  }
  const eyeGeo = makeTaperedTube(eyePts, L.rRope * 0.78, lodSeg(20, 12), lodSeg(8, 6), { closed: true });
  const eyeMesh = markNamedPart(makeMesh('rope_eye_splice', eyeGeo, matRope));
  coilGroup.add(eyeMesh);
  eyeGeo.dispose();

  // Forged iron mooring shackle hooked into the eye-splice
  const shackleBowPts = [
    [shackleX - 0.04 * S, shackleY + 0.008 * S, shackleZ + 0.036 * S],
    [shackleX - 0.09 * S, shackleY + 0.016 * S, shackleZ + 0.045 * S],
    [shackleX - 0.125 * S, shackleY + 0.012 * S, shackleZ + 0.008 * S],
    [shackleX - 0.09 * S, shackleY + 0.014 * S, shackleZ - 0.034 * S],
    [shackleX - 0.04 * S, shackleY + 0.008 * S, shackleZ - 0.028 * S]
  ];
  const shackleBowGeo = makeTaperedTube(shackleBowPts, 0.012 * S, lodSeg(14, 8), lodSeg(8, 6));
  const shackleBow = markNamedPart(makeMesh('mooring_shackle_bow', shackleBowGeo, matIron));
  coilGroup.add(shackleBow);
  shackleBowGeo.dispose();

  makeStrutBetween(
    'mooring_shackle_pin',
    [shackleX - 0.042 * S, shackleY + 0.008 * S, shackleZ - 0.044 * S],
    [shackleX - 0.042 * S, shackleY + 0.008 * S, shackleZ + 0.052 * S],
    0.011 * S, matBrass, { embed: 0.004 * S, parent: coilGroup }
  );

  // Decorative twine seizing bands on the opposite side of the coil
  const seizeAng = 0.55;
  const seizeX = L.coilCenterX + Math.cos(seizeAng) * (L.rCoilOuter - 0.02 * S);
  const seizeZ = L.coilCenterZ + Math.sin(seizeAng) * (L.rCoilOuter - 0.02 * S);
  const seizeGeo = makeRoundedBox(0.055 * S, L.tierStepY * 1.45, 0.032 * S, 0.008 * S, 1, 2.4);
  const seizeMesh = makeMesh('coil_seizing_strap', seizeGeo, matWhip);
  seizeMesh.position.set(seizeX, L.deckTopY + L.tierStepY * 1.2, seizeZ);
  seizeMesh.rotation.y = -seizeAng + Math.PI * 0.5;
  coilGroup.add(seizeMesh);
  seizeGeo.dispose();

  // --- 4. Optional Cast-Iron Mooring Bollard (hasBollard) ---
  if (L.hasBollard) {
    const bollardGroup = makeGroup('mooring_bollard_group');
    animGroup.add(bollardGroup);

    const h = L.bollardH;
    const bollardPts = [
      [0, 0],
      [L.rBollardBase, 0],
      [L.rBollardBase, 0.024 * S],
      [L.rBollardBase * 0.82, 0.042 * S],
      [L.rBollardShaft * 1.12, 0.068 * S],
      [L.rBollardShaft, h * 0.45],
      [L.rBollardShaft * 0.94, h * 0.74],
      [L.rBollardCap, h * 0.84],
      [L.rBollardCap * 1.02, h * 0.93],
      [L.rBollardCap * 0.88, h * 0.985],
      [0, h]
    ];
    const bollardGeo = bakeConvexEdgeHighlight(makeLatheProfile(bollardPts, lodSeg(18, 12)));
    const bollardMesh = markNamedPart(makeMesh('cast_iron_bollard', bollardGeo, matIron));
    bollardMesh.position.set(L.coilCenterX, L.deckTopY - 0.006 * S, L.coilCenterZ);
    bollardGroup.add(bollardMesh);
    bollardGeo.dispose();

    // Twin cast-iron belaying horns
    const hornY = L.deckTopY + h * 0.72;
    const hornGeo = makeTaperedTube(
      [[-L.rBollardCap * 1.38, 0, 0], [-L.rBollardShaft, 0, 0], [L.rBollardShaft, 0, 0], [L.rBollardCap * 1.38, 0, 0]],
      [0.018 * S, 0.026 * S, 0.026 * S, 0.018 * S],
      lodSeg(14, 8), lodSeg(10, 6)
    );
    const hornMesh = makeMesh('bollard_cross_horns', hornGeo, matIron);
    hornMesh.position.set(L.coilCenterX, hornY, L.coilCenterZ);
    bollardGroup.add(hornMesh);
    hornGeo.dispose();

    // Rope anchor wrap around the bollard neck
    const wrapPts = [];
    const wrapSegs = 28;
    const wrapBaseY = L.coilTopY - L.rRope * 0.25;
    for (let wi = 0; wi <= wrapSegs; wi++) {
      const u = wi / wrapSegs;
      const a = u * Math.PI * 3.6;
      const rW = L.rBollardShaft + L.rRope * 0.92;
      wrapPts.push([
        L.coilCenterX + Math.cos(a) * rW,
        wrapBaseY + u * L.rRope * 2.1,
        L.coilCenterZ + Math.sin(a) * rW
      ]);
    }
    const wrapGeo = makeTaperedTube(wrapPts, L.rRope * 0.88, lodSeg(26, 14), lodSeg(8, 6));
    const wrapMesh = makeMesh('bollard_neck_rope_wrap', wrapGeo, matRope);
    bollardGroup.add(wrapMesh);
    wrapGeo.dispose();

    // Top-down maritime anchor medallion decal on bollard flat cap
    const capDiam = L.rBollardCap * 1.56;
    const matCapMedallion = makeCanvasDecal('mat_bollard_cap_medallion', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
        bgColor: pal.iron,
        primaryColor: pal.brass,
        accentColor: '#FFF6E5',
        transparentBg: false
      });
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.45 });
    mountSurfaceDecal('bollard_cap_medallion', bollardMesh, matCapMedallion, [capDiam, capDiam], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: bollardGroup
    });
  } else {
    // Open-core inner coiled rope mat when bollard is omitted
    const innerKnotPts = [];
    for (let ki = 0; ki < 18; ki++) {
      const a = (ki / 18) * Math.PI * 2;
      innerKnotPts.push([
        L.coilCenterX + Math.cos(a) * (L.rCoilInner * 0.56),
        L.deckTopY + L.rRope * 0.82,
        L.coilCenterZ + Math.sin(a) * (L.rCoilInner * 0.56)
      ]);
    }
    const innerKnotGeo = makeTaperedTube(innerKnotPts, L.rRope * 0.84, lodSeg(18, 10), lodSeg(8, 6), { closed: true });
    const innerKnotMesh = markNamedPart(makeMesh('coil_inner_center_loop', innerKnotGeo, matRope));
    coilGroup.add(innerKnotMesh);
    innerKnotGeo.dispose();
  }

  // --- 5. Optional Cozy Brass Harbor Deck Lantern (hasDockLantern) ---
  if (L.hasDockLantern) {
    const lanternGroup = makeGroup('harbor_lantern_group');
    animGroup.add(lanternGroup);

    const lBaseH = 0.056 * S;
    const lGlassH = 0.135 * S;
    const lCapH = 0.072 * S;
    const lBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern, 0],
      [L.rLantern * 0.96, lBaseH * 0.45],
      [L.rLantern * 0.78, lBaseH * 0.85],
      [L.rLantern * 0.74, lBaseH],
      [0, lBaseH]
    ], lodSeg(14, 10)));
    const lBase = markNamedPart(makeMesh('lantern_brass_base', lBaseGeo, matBrass));
    lBase.position.set(L.lanternX, L.deckTopY - 0.005 * S, L.lanternZ);
    lanternGroup.add(lBase);
    lBaseGeo.dispose();

    const lGlassGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.62, 0],
      [L.rLantern * 0.68, lGlassH * 0.5],
      [L.rLantern * 0.58, lGlassH],
      [0, lGlassH]
    ], lodSeg(14, 10));
    const lGlass = makeMesh('lantern_glass_globe', lGlassGeo, matGlass, false);
    lGlass.position.set(L.lanternX, L.deckTopY + lBaseH - 0.008 * S, L.lanternZ);
    lanternGroup.add(lGlass);
    lGlassGeo.dispose();

    const wickGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.24, lGlassH * 0.18],
      [L.rLantern * 0.28, lGlassH * 0.45],
      [L.rLantern * 0.16, lGlassH * 0.72],
      [0, lGlassH * 0.82]
    ], lodSeg(10, 8));
    const wickMesh = markNamedPart(makeMesh('lantern_glow_wick', wickGeo, matGlow, false));
    wickMesh.position.set(L.lanternX, L.deckTopY + lBaseH, L.lanternZ);
    lanternGroup.add(wickMesh);
    wickGeo.dispose();

    const capY = L.deckTopY + lBaseH + lGlassH - 0.012 * S;
    const lCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.88, 0],
      [L.rLantern * 0.82, lCapH * 0.28],
      [L.rLantern * 0.46, lCapH * 0.65],
      [L.rLantern * 0.34, lCapH * 0.92],
      [0, lCapH]
    ], lodSeg(14, 10)));
    const lCap = markNamedPart(makeMesh('lantern_brass_cap', lCapGeo, matBrass));
    lCap.position.set(L.lanternX, capY, L.lanternZ);
    lanternGroup.add(lCap);
    lCapGeo.dispose();

    // 4 Brass cage guard struts bridging base and cap
    const rCage = L.rLantern * 0.78;
    for (let ci = 0; ci < 4; ci++) {
      const a = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = L.lanternX + Math.cos(a) * rCage;
      const cz = L.lanternZ + Math.sin(a) * rCage;
      makeStrutBetween(
        `lantern_guard_strut_${ci + 1}`,
        [cx, L.deckTopY + lBaseH * 0.55, cz],
        [cx, capY + 0.012 * S, cz],
        0.0075 * S, matBrass, { embed: 0.006 * S, parent: lanternGroup }
      );
    }

    // Arched carry bail handle
    const bailPts = [];
    for (let bi = 0; bi <= 10; bi++) {
      const a = (bi / 10) * Math.PI;
      bailPts.push([
        L.lanternX + Math.cos(a) * L.rLantern * 0.62,
        capY + lCapH * 0.48 + Math.sin(a) * 0.075 * S,
        L.lanternZ
      ]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.007 * S, lodSeg(12, 8), lodSeg(6, 5));
    const bailMesh = makeMesh('lantern_carry_bail', bailGeo, matIron);
    lanternGroup.add(bailMesh);
    bailGeo.dispose();
  }

  // --- 6. Sockets & Analytical Colliders ---
  const topStackY = L.hasBollard ? L.deckTopY + L.bollardH : L.coilTopY;
  addSocket('top_stack', animGroup, [L.coilCenterX, topStackY, L.coilCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [shackleX - 0.08 * S, shackleY + 0.012 * S, shackleZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });
  addSocket('slot_2', animGroup, [ringPlateX, L.stringerH + L.plankH * 0.42, ringPlateZ - 0.03 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_dock_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(coilGroup, {
    name: 'col_rope_coil',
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
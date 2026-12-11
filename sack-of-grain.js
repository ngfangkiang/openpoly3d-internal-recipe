// Asset: sack_of_grain | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Vinyl-chibi burlap harvest grain sack with open/tied top states, carved scoop, wax seal & optional timber pallet.
export const meta = {
  id: 'sack_of_grain',
  name: 'Sack of Grain',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'resource_node', 'customizable_colorway', 'stackable_prop'],
  sceneTags: ['farm', 'grain', 'sack', 'burlap', 'harvest', 'mill', 'market', 'crafting', 'resource', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of grain sack for stacking small props, signs, or harvest items',
    slot_1: 'Front base clearance slot for resting scoops, measures, or nearby resource pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_wheat',
      options: ['golden_wheat', 'rustic_barley', 'mill_oats']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sackFullness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    isOpenTop: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWoodenPallet: {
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
      label: 'Open Harvest Grain Sack',
      values: { colorway: 'golden_wheat', accentColor: '', sackFullness: 1.0, isOpenTop: true, hasWoodenPallet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Tied Pantry Sack',
      values: { colorway: 'mill_oats', accentColor: '', sackFullness: 0.85, isOpenTop: false, hasWoodenPallet: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Bountiful Mill Pallet',
      values: { colorway: 'rustic_barley', accentColor: '', sackFullness: 1.20, isOpenTop: true, hasWoodenPallet: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Granary Sack',
      values: { colorway: 'rustic_barley', accentColor: '#FF9E2C', sackFullness: 1.05, isOpenTop: true, hasWoodenPallet: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sealed Export Sack',
      values: { colorway: 'golden_wheat', accentColor: '#C93B4B', sackFullness: 1.10, isOpenTop: false, hasWoodenPallet: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_harvest_crate',
    'flour_mill_barrel',
    'stacked_hay_bale',
    'brass_market_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_wheat', 'rustic_barley', 'mill_oats'], 'golden_wheat');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sackFullness = clamp(options.sackFullness, 0.85, 1.20, 1.0);
  const isOpenTop = options.isOpenTop !== undefined ? Boolean(options.isOpenTop) : true;
  const hasWoodenPallet = options.hasWoodenPallet !== undefined ? Boolean(options.hasWoodenPallet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, sackFullness, isOpenTop, hasWoodenPallet, nightMode, scale: scaleVal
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
    golden_wheat: {
      burlap: '#C69F6B',
      patch: '#A87D4E',
      rope: '#8D653C',
      grain: '#E8B84B',
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      brass: '#D4A24C',
      iron: '#3E4652',
      seal: '#C93B4B',
      stencil: '#4A311C'
    },
    rustic_barley: {
      burlap: '#B38B5D',
      patch: '#8F6A43',
      rope: '#755331',
      grain: '#D99E3A',
      wood: '#825632',
      woodDark: '#5A3A22',
      brass: '#D4A24C',
      iron: '#363D47',
      seal: '#FF9E2C',
      stencil: '#3D2716'
    },
    mill_oats: {
      burlap: '#D4BC96',
      patch: '#B5986E',
      rope: '#9B7B50',
      grain: '#EED28C',
      wood: '#A6784B',
      woodDark: '#754F2D',
      brass: '#D4A24C',
      iron: '#48505C',
      seal: '#3B8C5A',
      stencil: '#4D3924'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_wheat;
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const palletRunnerH = 0.044 * S;
  const palletPlankH = 0.024 * S;
  const palletH = hasWoodenPallet ? (palletRunnerH + palletPlankH) : 0;
  const palletW = (0.76 + (sackFullness - 1.0) * 0.24) * S;
  const palletD = (0.68 + (sackFullness - 1.0) * 0.22) * S;
  const baseY = hasWoodenPallet ? (palletH - 0.004 * S) : 0;
  const sackH = (isOpenTop ? 0.62 : 0.70) * S;
  const rBase = 0.225 * sackFullness * S;
  const rBelly = 0.295 * sackFullness * S;
  const rNeck = (isOpenTop ? 0.195 : 0.112) * sackFullness * S;
  const zSquash = 0.88;
  const neckY = baseY + (isOpenTop ? 0.80 : 0.94) * sackH;
  const rRopeLoop = isOpenTop ? (rBelly * 0.77) : (rNeck * 1.05);
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, palletRunnerH, palletPlankH, palletH, palletW, palletD,
    baseY, sackH, rBase, rBelly, rNeck, zSquash, neckY, rRopeLoop, smoothK
  });

  const matBurlap = makeMat('mat_sack_burlap', 'primary_surface', {
    color: pal.burlap, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.85,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matPatch = makeMat('mat_sack_patch', 'cloth_accent', {
    color: pal.patch, roughness: 0.84, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.7,
    aoMode: 'warm'
  });
  const matRope = makeMat('mat_sack_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.95,
    aoMode: 'warm'
  });
  const matGrain = makeMat('mat_sack_grain', 'organic_skin', {
    color: pal.grain, roughness: 0.68, metalness: 0.02,
    microTexture: true, microKind: 'cork', normalScale: 1.05,
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_sack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.75,
    aoMode: 'warm'
  });
  const matWoodDark = makeMat('mat_sack_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.8,
    aoMode: 'warm'
  });
  const matBrass = makeMat('mat_sack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_sack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSeal = makeMat('mat_sack_seal', 'emissive_core', {
    color: sealHex, roughness: 0.14, metalness: 0.12,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.25 : 0.10,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.10,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_wheat;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_sack_burlap) matByName.mat_sack_burlap.color.set(p.burlap);
    if (matByName.mat_sack_patch) matByName.mat_sack_patch.color.set(p.patch);
    if (matByName.mat_sack_rope) matByName.mat_sack_rope.color.set(p.rope);
    if (matByName.mat_sack_grain) matByName.mat_sack_grain.color.set(p.grain);
    if (matByName.mat_sack_wood) matByName.mat_sack_wood.color.set(p.wood);
    if (matByName.mat_sack_wood_dark) matByName.mat_sack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_sack_brass) matByName.mat_sack_brass.color.set(p.brass);
    if (matByName.mat_sack_iron) matByName.mat_sack_iron.color.set(p.iron);
    if (matByName.mat_sack_seal) {
      matByName.mat_sack_seal.color.set(sHex);
      setDayEmissive(matByName.mat_sack_seal, sHex, 0.10);
      setNightEmissive(matByName.mat_sack_seal, sHex, 1.25);
    }
  });

  if (hasWoodenPallet) {
    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.palletRunnerH, L.palletD * 0.96, 0.008 * S, 2, L.smoothK));
    const runnerXs = [-L.palletW * 0.42, 0, L.palletW * 0.42];
    for (const [rIdx, rx] of runnerXs.entries()) {
      const runner = markNamedPart(makeMesh(`pallet_runner_${rIdx + 1}`, runnerGeo, matWoodDark));
      runner.position.set(rx, L.palletRunnerH * 0.5, 0);
      animGroup.add(runner);
    }
    runnerGeo.dispose();

    const plankCount = 4;
    const plankD = (L.palletD / plankCount) * 0.84;
    const plankSpan = L.palletD - plankD;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palletW, L.palletPlankH, plankD, 0.006 * S, 2, L.smoothK));
    const nailGeo = new THREE.SphereGeometry(0.0075 * S, 6, 5);

    for (let i = 0; i < plankCount; i++) {
      const tz = -0.5 + i / (plankCount - 1);
      const pz = tz * plankSpan;
      const plank = markNamedPart(makeMesh(`pallet_plank_${i + 1}`, plankGeo, matWood));
      plank.position.set(0, L.palletRunnerH + L.palletPlankH * 0.5, pz);
      plank.rotation.y = (rand() - 0.5) * 0.025;
      animGroup.add(plank);

      for (const [nSide, sx] of [['l', 1], ['r', -1]]) {
        const nail = makeMesh(`pallet_nail_${i + 1}_${nSide}`, nailGeo, matIron);
        nail.position.set(sx * L.palletW * 0.42, L.palletRunnerH + L.palletPlankH - 0.001 * S, pz);
        nail.scale.set(1.0, 0.55, 1.0);
        animGroup.add(nail);
      }
    }
    plankGeo.dispose();
    nailGeo.dispose();
  }

  const sackProfile = [
    [0, 0],
    [L.rBase * 0.92, 0],
    [L.rBase, 0.03 * L.sackH],
    [L.rBelly * 0.96, 0.14 * L.sackH],
    [L.rBelly, 0.28 * L.sackH],
    [L.rBelly * 0.97, 0.44 * L.sackH],
    [L.rBelly * 0.89, 0.62 * L.sackH],
    [L.rBelly * 0.76, 0.78 * L.sackH],
    [L.rNeck * 1.12, 0.90 * L.sackH],
    [L.rNeck, L.sackH],
    [0, L.sackH]
  ];
  const sackGeo = makeLatheProfile(sackProfile, lodSeg(24, 16), [1.0, 1.0, L.zSquash], 55);
  const sackMesh = markNamedPart(makeMesh('sack_body', sackGeo, matBurlap));
  sackMesh.position.set(0, L.baseY, 0);
  animGroup.add(sackMesh);
  sackGeo.dispose();

  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const seamPts = [
      [sx * (L.rBase * 0.98), L.baseY + 0.04 * L.sackH, 0],
      [sx * (L.rBelly * 0.99), L.baseY + 0.28 * L.sackH, 0],
      [sx * (L.rBelly * 0.95), L.baseY + 0.48 * L.sackH, 0],
      [sx * (L.rBelly * 0.82), L.baseY + 0.70 * L.sackH, 0],
      [sx * (L.rNeck * 1.04), L.baseY + 0.92 * L.sackH, 0]
    ];
    const seamGeo = makeTaperedTube(seamPts, [0.009 * S, 0.011 * S, 0.011 * S, 0.010 * S, 0.008 * S], lodSeg(14, 8), lodSeg(7, 5), {
      profile: 'round'
    });
    const seamMesh = makeMesh(`sack_seam_${tag}`, seamGeo, matPatch);
    animGroup.add(seamMesh);
    seamGeo.dispose();

    const earGeo = makeSmoothBlob(0.056 * S, {
      wSeg: 10, hSeg: 7, amp: 0.08, freq: 2.5, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.75, seed: sx > 0 ? 11 : 23
    });
    const earMesh = markNamedPart(makeMesh(`sack_ear_${tag}`, earGeo, matBurlap));
    earMesh.position.set(sx * (L.rBase * 0.90), L.baseY + 0.068 * S, 0.015 * S);
    earMesh.rotation.set(0.08, sx * 0.22, -sx * 0.48);
    animGroup.add(earMesh);
    earGeo.dispose();
  }

  const matStencilDecal = makeCanvasDecal('mat_sack_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.fillStyle = pal.stencil;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(22, 34);
    ctx2d.lineTo(w - 22, 34);
    ctx2d.moveTo(22, h - 34);
    ctx2d.lineTo(w - 22, h - 34);
    ctx2d.stroke();

    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 62);
    ctx2d.lineTo(w * 0.5, 148);
    ctx2d.stroke();

    for (let k = 0; k < 4; k++) {
      const ky = 72 + k * 18;
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5 - 16, ky, 12, 6, -0.55, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5 + 16, ky, 12, 6, 0.55, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GRAIN', w * 0.5, 188, w - 48);
  }, { width: 256, height: 256, roughness: 0.84, metalness: 0.01, transparent: true });

  mountSurfaceDecal('sack_front_stencil', sackMesh, matStencilDecal, [0.24 * S, 0.24 * S], {
    face: '+z',
    offsetUV: [0, -0.04 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const patchW = 0.14 * S;
  const patchH = 0.11 * S;
  const patchGeo = makeCurvedPatch(patchW, patchH, 0.010 * S, 0.85, 0.45, { segX: 8, segY: 6, oval: 0.18 });
  const patchMesh = markNamedPart(makeMesh('sack_patch_back', patchGeo, matPatch));
  patchMesh.position.set(0.055 * S, L.baseY + 0.42 * L.sackH, -(L.rBelly * 0.94 * L.zSquash));
  patchMesh.rotation.set(-0.08, Math.PI + 0.16, 0.12);
  animGroup.add(patchMesh);
  patchGeo.dispose();

  const stitchGeo = makeRoundedBox(0.022 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  for (const [si, sx, sy, sr] of [[1, -0.45, 0.42, 0.65], [2, 0.45, 0.42, -0.65], [3, -0.45, -0.42, -0.65], [4, 0.45, -0.42, 0.65]]) {
    const stitch = makeMesh(`sack_patch_stitch_${si}`, stitchGeo, matRope);
    stitch.position.set(sx * patchW, sy * patchH, 0.004 * S);
    stitch.rotation.z = sr;
    patchMesh.add(stitch);
  }
  stitchGeo.dispose();

  const ropeSegs = lodSeg(24, 16);
  for (const [cIdx, yOff, rBump] of [[1, 0, 0], [2, -0.024 * S, 0.008 * S]]) {
    const loopPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const rx = L.rRopeLoop + rBump;
      const rz = rx * L.zSquash;
      const waveY = Math.sin(a * 2 + cIdx) * 0.006 * S;
      loopPts.push([Math.cos(a) * rx, L.neckY + yOff + waveY, Math.sin(a) * rz]);
    }
    const coilGeo = makeTaperedTube(loopPts, 0.015 * S, ropeSegs, lodSeg(8, 6), { closed: true, profile: 'round' });
    const coilMesh = markNamedPart(makeMesh(`sack_rope_coil_${cIdx}`, coilGeo, matRope));
    animGroup.add(coilMesh);
    coilGeo.dispose();
  }

  const knotZ = L.rRopeLoop * L.zSquash + 0.012 * S;
  const knotGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.0, scaleX: 1.25, scaleY: 0.92, scaleZ: 0.85, seed: 5 });
  const knotMesh = markNamedPart(makeMesh('sack_rope_knot', knotGeo, matRope));
  knotMesh.position.set(0, L.neckY - 0.010 * S, knotZ);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  const tailLPts = [
    [-0.012 * S, L.neckY - 0.015 * S, knotZ],
    [-0.045 * S, L.neckY - 0.075 * S, knotZ + 0.022 * S],
    [-0.068 * S, L.neckY - 0.145 * S, knotZ + 0.032 * S]
  ];
  const tailRPts = [
    [0.012 * S, L.neckY - 0.015 * S, knotZ],
    [0.042 * S, L.neckY - 0.068 * S, knotZ + 0.024 * S],
    [0.056 * S, L.neckY - 0.125 * S, knotZ + 0.028 * S]
  ];
  for (const [tTag, tPts] of [['l', tailLPts], ['r', tailRPts]]) {
    const tailGeo = makeTaperedTube(tPts, [0.013 * S, 0.011 * S, 0.008 * S], lodSeg(10, 6), lodSeg(7, 5), { profile: 'round' });
    const tailMesh = makeMesh(`sack_rope_tail_${tTag}`, tailGeo, matRope);
    animGroup.add(tailMesh);
    tailGeo.dispose();
  }

  const tagX = 0.115 * S;
  const tagY = L.neckY - 0.145 * S;
  const tagZ = L.rBelly * 0.86 * L.zSquash + 0.014 * S;
  makeStrutBetween('sack_tag_cord', [0.012 * S, L.neckY - 0.015 * S, knotZ], [tagX, tagY + 0.046 * S, tagZ], 0.0045 * S, matRope, {
    embed: 0.010 * S, radialSeg: 6, parent: animGroup
  });

  const tagGroup = makeGroup('sack_tag_group');
  tagGroup.position.set(tagX, tagY, tagZ);
  tagGroup.rotation.set(-0.22, 0.36, 0.14);
  animGroup.add(tagGroup);

  const tagCardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.050 * S], [0.036 * S, 0.050 * S], [0.042 * S, -0.048 * S], [-0.042 * S, -0.048 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const tagCard = markNamedPart(makeMesh('sack_tag_card', tagCardGeo, matWood));
  tagGroup.add(tagCard);
  tagCardGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(0.011 * S, 0.0035 * S, 6, 12);
  const grommet = makeMesh('sack_tag_grommet', grommetGeo, matBrass);
  grommet.position.set(0, 0.034 * S, 0.005 * S);
  tagGroup.add(grommet);
  grommetGeo.dispose();

  const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 1)));
  const sealMesh = markNamedPart(makeMesh('sack_wax_seal', sealGeo, matSeal, false));
  sealMesh.position.set(0, -0.010 * S, 0.011 * S);
  sealMesh.scale.set(1.0, 1.0, 0.45);
  tagGroup.add(sealMesh);
  sealGeo.dispose();

  if (isOpenTop) {
    const cuffPts = [];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const rCuff = L.rNeck * 1.06 + Math.sin(a * 3) * 0.008 * S;
      const yWave = Math.cos(a * 4) * 0.010 * S;
      cuffPts.push([Math.cos(a) * rCuff, L.baseY + L.sackH - 0.018 * S + yWave, Math.sin(a) * rCuff * L.zSquash]);
    }
    const cuffGeo = makeTaperedTube(cuffPts, 0.038 * S, lodSeg(26, 16), lodSeg(10, 6), {
      closed: true, profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0]
    });
    const cuffMesh = markNamedPart(makeMesh('sack_rolled_cuff', cuffGeo, matBurlap));
    animGroup.add(cuffMesh);
    cuffGeo.dispose();

    const grainProfile = [
      [0, 0],
      [L.rNeck * 0.96, 0],
      [L.rNeck * 0.92, 0.035 * S],
      [L.rNeck * 0.70, 0.088 * S],
      [L.rNeck * 0.36, 0.125 * S],
      [0, 0.138 * S]
    ];
    const grainGeo = makeLatheProfile(grainProfile, lodSeg(20, 14), [1.0, 1.0, L.zSquash], 55);
    const grainMesh = markNamedPart(makeMesh('grain_mound', grainGeo, matGrain));
    grainMesh.position.set(0, L.baseY + L.sackH - 0.025 * S, 0);
    animGroup.add(grainMesh);
    grainGeo.dispose();

    const clusterGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.5, scaleX: 1.3, scaleY: 0.65, scaleZ: 0.9, seed: 31 });
    const clusterCoords = [
      [-0.075, 0.078, 0.045],
      [0.068, 0.082, -0.038],
      [-0.025, 0.105, -0.052],
      [0.082, 0.062, 0.055],
      [-0.088, 0.060, -0.028]
    ];
    for (const [ci, [cx, cy, cz]] of clusterCoords.entries()) {
      const cl = makeMesh(`grain_cluster_${ci + 1}`, clusterGeo, matGrain);
      cl.position.set(cx * S, L.baseY + L.sackH - 0.025 * S + cy * S, cz * S);
      cl.rotation.set(0.2 * ci, 0.9 * ci, 0.15 * ci);
      animGroup.add(cl);
    }
    clusterGeo.dispose();

    const scoopGroup = makeGroup('grain_scoop_group');
    scoopGroup.position.set(0.032 * S, L.baseY + L.sackH + 0.068 * S, 0.015 * S);
    scoopGroup.rotation.set(0.36, -0.52, -0.34);
    animGroup.add(scoopGroup);

    const scoopBowlGeo = makeLatheProfile([
      [0, -0.065 * S],
      [0.036 * S, -0.055 * S],
      [0.052 * S, -0.015 * S],
      [0.050 * S, 0.045 * S],
      [0.036 * S, 0.062 * S],
      [0, 0.058 * S]
    ], lodSeg(14, 10), [1.0, 1.0, 0.72], 45);
    const scoopBowl = markNamedPart(makeMesh('scoop_bowl', scoopBowlGeo, matWood));
    scoopGroup.add(scoopBowl);
    scoopBowlGeo.dispose();

    const scoopHandleGeo = makeTaperedTube(
      [[0, 0.045 * S, 0], [0, 0.115 * S, 0.008 * S], [0, 0.175 * S, 0.012 * S]],
      [0.014 * S, 0.016 * S, 0.019 * S], lodSeg(10, 6), lodSeg(8, 6), { profile: 'round' }
    );
    const scoopHandle = markNamedPart(makeMesh('scoop_handle', scoopHandleGeo, matWoodDark));
    scoopGroup.add(scoopHandle);
    scoopHandleGeo.dispose();

    const ferruleGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
    const ferrule = makeMesh('scoop_ferrule', ferruleGeo, matBrass);
    ferrule.rotation.x = Math.PI * 0.5;
    ferrule.position.set(0, 0.062 * S, 0.002 * S);
    scoopGroup.add(ferrule);
    ferruleGeo.dispose();

    const spillGeo = makeLatheProfile([
      [0, 0],
      [0.082 * S, 0],
      [0.062 * S, 0.016 * S],
      [0.028 * S, 0.028 * S],
      [0, 0.032 * S]
    ], lodSeg(14, 10), [1.15, 1.0, 0.85], 50);
    const spillMesh = markNamedPart(makeMesh('spilled_grain_pile', spillGeo, matGrain));
    spillMesh.position.set(-L.rBase * 0.88, L.baseY, L.rBase * 0.76);
    animGroup.add(spillMesh);
    spillGeo.dispose();

    const kernelGeo = makeSmoothBlob(0.013 * S, { wSeg: 6, hSeg: 5, amp: 0.10, freq: 3.0, scaleX: 1.4, scaleY: 0.65, scaleZ: 0.9, seed: 41 });
    for (const [ki, kx, kz] of [[1, -0.05, 0.04], [2, 0.04, 0.05], [3, -0.01, 0.07]]) {
      const kMesh = makeMesh(`spilled_kernel_${ki}`, kernelGeo, matGrain);
      kMesh.position.set(-L.rBase * 0.88 + kx * S, L.baseY + 0.009 * S, L.rBase * 0.76 + kz * S);
      kMesh.rotation.y = ki * 1.1;
      animGroup.add(kMesh);
    }
    kernelGeo.dispose();
  } else {
    const frillCoreGeo = makeLatheProfile([
      [0, 0],
      [L.rNeck * 0.94, 0],
      [L.rNeck * 1.38, 0.065 * S],
      [L.rNeck * 1.62, 0.125 * S],
      [L.rNeck * 1.10, 0.140 * S],
      [0, 0.115 * S]
    ], lodSeg(18, 12), [1.0, 1.0, L.zSquash], 50);
    const frillCore = markNamedPart(makeMesh('sack_frill_core', frillCoreGeo, matBurlap));
    frillCore.position.set(0, L.neckY + 0.005 * S, 0);
    animGroup.add(frillCore);
    frillCoreGeo.dispose();

    const lobeGeo = makeCurvedPatch(0.088 * S, 0.115 * S, 0.016 * S, 1.6, 0.8, { segX: 6, segY: 6, oval: 0.35 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.25;
      const lobe = makeMesh(`sack_frill_lobe_${i + 1}`, lobeGeo, i % 2 === 0 ? matBurlap : matPatch);
      const rLobe = L.rNeck * 1.28;
      lobe.position.set(Math.cos(a) * rLobe, L.neckY + 0.082 * S, Math.sin(a) * rLobe * L.zSquash);
      lobe.rotation.set(0.45, Math.atan2(Math.cos(a), Math.sin(a)), (rand() - 0.5) * 0.18);
      animGroup.add(lobe);
    }
    lobeGeo.dispose();

    for (const [wi, tiltZ, leanX] of [[1, 0.34, -0.065], [2, 0.52, -0.105]]) {
      const stalkPts = [
        [-0.035 * S, L.neckY - 0.02 * S, knotZ - 0.010 * S],
        [leanX * S, L.neckY + 0.085 * S, knotZ + 0.018 * S],
        [(leanX - 0.035) * S, L.neckY + 0.185 * S, knotZ + 0.025 * S]
      ];
      const stalkGeo = makeTaperedTube(stalkPts, [0.007 * S, 0.006 * S, 0.004 * S], lodSeg(10, 6), 6, { profile: 'round' });
      const stalk = makeMesh(`wheat_stalk_${wi}`, stalkGeo, matGrain);
      animGroup.add(stalk);
      stalkGeo.dispose();

      const earGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 4.0, scaleX: 0.72, scaleY: 2.1, scaleZ: 0.72, seed: 60 + wi });
      const ear = markNamedPart(makeMesh(`wheat_ear_${wi}`, earGeo, matGrain));
      ear.position.set((leanX - 0.038) * S, L.neckY + 0.205 * S, knotZ + 0.026 * S);
      ear.rotation.set(0.18, 0.2 * wi, tiltZ);
      animGroup.add(ear);
      earGeo.dispose();
    }
  }

  const topSocketY = L.baseY + L.sackH + (isOpenTop ? 0.115 * S : 0.155 * S);
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.rBase * 0.95, L.baseY, L.rBase * 0.95], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_sack_body',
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
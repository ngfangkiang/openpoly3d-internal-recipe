// Asset: grain_sack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Stylized burlap grain sack with open/tied mouth states, wooden scoop, and companion pouch

export const meta = {
  id: 'grain_sack',
  name: 'Stylized Grain Sack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'resource_container', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['grain', 'sack', 'burlap', 'flour', 'wheat', 'harvest', 'crafting', 'resource', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the grain sack for stacking small props, lanterns, or companion pouches',
    side_scoop_slot: 'Side anchor beside the sack base for leaning harvest tools or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_wheat',
      options: ['golden_wheat', 'roasted_coffee', 'spiced_saffron']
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    isOpenMouth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideCluster: {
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harvest Wheat Sack',
      values: { colorway: 'golden_wheat', accentColor: '', sackFullness: 1.0, isOpenMouth: true, hasSideCluster: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Tied Sack',
      values: { colorway: 'roasted_coffee', accentColor: '', sackFullness: 0.85, isOpenMouth: false, hasSideCluster: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Brimming Market Bundle',
      values: { colorway: 'spiced_saffron', accentColor: '', sackFullness: 1.20, isOpenMouth: true, hasSideCluster: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Evening Mill Reserve',
      values: { colorway: 'golden_wheat', accentColor: '#FF9E2C', sackFullness: 1.05, isOpenMouth: true, hasSideCluster: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin Tied Coffee Sacks',
      values: { colorway: 'roasted_coffee', accentColor: '#E8833A', sackFullness: 1.10, isOpenMouth: false, hasSideCluster: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_storage_barrel',
    'harvest_wheat_bundle',
    'wooden_supply_crate',
    'merchant_balance_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
    makeCurvedPatch, makeBeveledExtrude, makeRoundedBox, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_wheat', 'roasted_coffee', 'spiced_saffron'], 'golden_wheat');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sackFullness = clamp(options.sackFullness, 0.80, 1.25, 1.0);
  const isOpenMouth = options.isOpenMouth !== undefined ? Boolean(options.isOpenMouth) : true;
  const hasSideCluster = options.hasSideCluster !== undefined ? Boolean(options.hasSideCluster) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, sackFullness, isOpenMouth, hasSideCluster, nightMode, scale: scaleVal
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
    golden_wheat:   { burlap: '#C8A878', patch: '#B08C5B', rope: '#8F6A3E', grain: '#E8BC4A', wood: '#8B5A32', brass: '#D4A24C', seal: '#FF9E2C' },
    roasted_coffee: { burlap: '#A8845A', patch: '#8E6B46', rope: '#6B4C2C', grain: '#4E3121', wood: '#633D24', brass: '#C99646', seal: '#E8833A' },
    spiced_saffron: { burlap: '#DFCBA7', patch: '#C8AF84', rope: '#9C3B3B', grain: '#F2A324', wood: '#9C6234', brass: '#E2B654', seal: '#FF7B29' }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_wheat;
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const sackH = (isOpenMouth ? 0.68 : 0.72) * S;
  const rBelly = 0.275 * sackFullness * S;
  const rBase = rBelly * 0.78;
  const rNeck = (isOpenMouth ? rBelly * 0.68 : rBelly * 0.36);
  const neckY = (isOpenMouth ? 0.54 : 0.56) * S;
  const ovalX = 1.05;
  const ovalZ = 0.93;
  const rMiniBelly = 0.145 * S;
  const miniH = 0.36 * S;
  const miniDist = rBelly * ovalX + rMiniBelly + 0.022 * S;
  const miniX = miniDist * 0.86;
  const miniZ = miniDist * 0.44;
  const spillX = -(rBelly * ovalX + 0.075 * S);
  const spillZ = rBelly * ovalZ * 0.52;

  const L = strictLayout({
    S, sackH, rBelly, rBase, rNeck, neckY, ovalX, ovalZ,
    rMiniBelly, miniH, miniDist, miniX, miniZ, spillX, spillZ,
    isOpenMouth, hasSideCluster
  });

  const matBurlap = makeMat('mat_sack_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.85,
    weathering: roleProfile.weatheringPreset
  });
  const matPatch = makeMat('mat_sack_patch', 'secondary_trim', {
    color: pal.patch, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.65
  });
  const matRope = makeMat('mat_sack_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.82, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.75
  });
  const matGrain = makeMat('mat_grain_pile', 'primary_surface', {
    color: pal.grain, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'cork', normalScale: 0.9
  });
  const matWood = makeMat('mat_wood_scoop', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.55
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSeal = makeMat('mat_wax_seal', 'emissive_core', {
    color: sealHex, roughness: 0.16, metalness: 0.12,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.18,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_wheat;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_sack_burlap) matByName.mat_sack_burlap.color.set(p.burlap);
    if (matByName.mat_sack_patch) matByName.mat_sack_patch.color.set(p.patch);
    if (matByName.mat_sack_rope) matByName.mat_sack_rope.color.set(p.rope);
    if (matByName.mat_grain_pile) matByName.mat_grain_pile.color.set(p.grain);
    if (matByName.mat_wood_scoop) matByName.mat_wood_scoop.color.set(p.wood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_wax_seal) {
      matByName.mat_wax_seal.color.set(sHex);
      setDayEmissive(matByName.mat_wax_seal, sHex, 0.18);
      setNightEmissive(matByName.mat_wax_seal, sHex, 1.35);
    }
  });

  // Primary plump burlap sack body (watertight lathe)
  const bodyPairs = isOpenMouth
    ? [
        [0, 0],
        [L.rBase * 0.92, 0.004 * S],
        [L.rBelly * 0.96, 0.075 * S],
        [L.rBelly * 1.03, 0.19 * S],
        [L.rBelly * 0.98, 0.33 * S],
        [L.rBelly * 0.84, 0.45 * S],
        [L.rNeck, L.neckY],
        [L.rNeck * 1.08, 0.61 * S],
        [L.rNeck * 0.82, 0.615 * S],
        [L.rNeck * 0.72, 0.53 * S],
        [0, 0.52 * S]
      ]
    : [
        [0, 0],
        [L.rBase * 0.92, 0.004 * S],
        [L.rBelly * 0.97, 0.08 * S],
        [L.rBelly * 1.04, 0.21 * S],
        [L.rBelly * 0.96, 0.36 * S],
        [L.rBelly * 0.74, 0.48 * S],
        [L.rNeck, L.neckY],
        [0, L.neckY + 0.02 * S]
      ];
  const bodyGeo = makeLatheProfile(bodyPairs, lodSeg(24, 16), [L.ovalX, 1.0, L.ovalZ]);
  const bodyMesh = markNamedPart(makeMesh('grain_sack_body', bodyGeo, matBurlap));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 4 soft pinched bottom burlap corner "ears"
  const earGeo = makeSmoothBlob(0.068 * S, {
    wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.08, freq: 2.6, scaleX: 1.22, scaleY: 0.68, scaleZ: 0.92, seed: 11
  });
  for (const [ei, [sx, sz]] of [[-1, 1], [1, 1], [-1, -1], [1, -1]].entries()) {
    const ear = makeMesh(`sack_corner_ear_${ei + 1}`, earGeo, matBurlap);
    const ang = Math.atan2(sz, sx);
    ear.position.set(
      Math.cos(ang) * L.rBelly * L.ovalX * 0.84,
      0.052 * S,
      Math.sin(ang) * L.rBelly * L.ovalZ * 0.84
    );
    ear.rotation.set(sz * 0.22, -ang, -sx * 0.28);
    animGroup.add(ear);
  }
  earGeo.dispose();

  // Left & right stitched side seam ridges + chunky whip-stitches
  const stitchGeo = makeRoundedBox(0.022 * S, 0.011 * S, 0.028 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const seamPts = [
      [sx * L.rBase * L.ovalX * 0.95, 0.05 * S, 0],
      [sx * L.rBelly * L.ovalX * 1.02, 0.20 * S, 0],
      [sx * L.rBelly * L.ovalX * 0.95, 0.35 * S, 0],
      [sx * L.rBelly * L.ovalX * 0.78, 0.47 * S, 0],
      [sx * L.rNeck * L.ovalX * 0.98, L.neckY - 0.01 * S, 0]
    ];
    const seamGeo = makeTaperedTube(seamPts, [0.012 * S, 0.014 * S, 0.013 * S, 0.011 * S, 0.010 * S], lodSeg(14, 10), lodSeg(8, 6), {
      profile: 'd_trim', normalHint: [sx, 0, 0]
    });
    const seamMesh = makeMesh(`sack_seam_${tag}`, seamGeo, matPatch);
    animGroup.add(seamMesh);
    seamGeo.dispose();

    const stitchHeights = [0.13, 0.23, 0.33, 0.43];
    const stitchRadii = [1.01, 1.03, 0.96, 0.82];
    for (const [si, hy] of stitchHeights.entries()) {
      const st = makeMesh(`sack_stitch_${tag}_${si + 1}`, stitchGeo, matRope);
      st.position.set(sx * L.rBelly * L.ovalX * stitchRadii[si], hy * S, 0);
      st.rotation.z = sx * (0.28 + (rand() - 0.5) * 0.08);
      animGroup.add(st);
    }
  }
  stitchGeo.dispose();

  // Back-3/4 storytelling detail: sewn burlap repair patch with corner stitches
  const patchGeo = makeCurvedPatch(0.16 * S, 0.13 * S, 0.014 * S, 2.2 / S, 1.2 / S, { segX: 8, segY: 6, oval: 0.18 });
  const backPatch = markNamedPart(makeMesh('sack_back_patch', patchGeo, matPatch));
  backPatch.position.set(-0.04 * S, 0.27 * S, -(L.rBelly * L.ovalZ * 0.96));
  backPatch.rotation.set(0.08, Math.PI + 0.14, 0.12);
  animGroup.add(backPatch);
  patchGeo.dispose();

  const patchThreadGeo = makeRoundedBox(0.026 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  for (const [pi, [px, py, rotZ]] of [
    [-0.062, 0.046, 0.65], [0.062, 0.046, -0.65],
    [-0.062, -0.046, -0.65], [0.062, -0.046, 0.65]
  ].entries()) {
    const pt = makeMesh(`sack_patch_stitch_${pi + 1}`, patchThreadGeo, matRope);
    pt.position.set(
      -0.04 * S + px * S,
      0.27 * S + py * S,
      -(L.rBelly * L.ovalZ * 0.995)
    );
    pt.rotation.set(0.08, 0.14, rotZ);
    animGroup.add(pt);
  }
  patchThreadGeo.dispose();

  // Front harvest stencil emblem decal
  const matStencilDecal = makeCanvasDecal('mat_sack_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(72, 46, 22, 0.82)';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, w * 0.32, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(78, 48, 22, 0.86)';
    ctx2d.fillRect(w * 0.485, h * 0.24, w * 0.03, h * 0.38);
    for (let i = 0; i < 4; i++) {
      const yy = h * (0.28 + i * 0.075);
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.43, yy, 14, 7, -0.55, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.57, yy, 14, 7, 0.55, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARVEST', w * 0.5, h * 0.72, w * 0.64);
  }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0, alphaTest: 0.15 });

  mountSurfaceDecal('sack_front_stencil', bodyMesh, matStencilDecal, [0.26 * S * sackFullness, 0.26 * S], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Double-wrapped cinched hemp rope collar around neck
  const ropeSegs = lodSeg(22, 14);
  for (const [ri, yOff] of [[-0.012, 0], [0.012, 1]].entries()) {
    const rLoopX = (L.rNeck * L.ovalX) + 0.014 * S;
    const rLoopZ = (L.rNeck * L.ovalZ) + 0.014 * S;
    const loopPts = [];
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      loopPts.push([Math.cos(a) * rLoopX, L.neckY + yOff[0] * S + Math.sin(a * 2) * 0.004 * S, Math.sin(a) * rLoopZ]);
    }
    const ropeGeo = makeTaperedTube(loopPts, 0.016 * S, ropeSegs, lodSeg(8, 6), { closed: true });
    const ropeMesh = markNamedPart(makeMesh(`sack_neck_rope_${ri + 1}`, ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }

  // Front rope knot + twin draped rope tails + brass mill tag & glowing wax seal charm
  const knotZ = L.rNeck * L.ovalZ + 0.026 * S;
  const knotGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.0, scaleX: 1.25, scaleY: 0.88, scaleZ: 0.95, seed: 5 });
  const knotMesh = markNamedPart(makeMesh('sack_rope_knot', knotGeo, matRope));
  knotMesh.position.set(0.03 * S, L.neckY, knotZ);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  const tailPtsL = [
    [0.022 * S, L.neckY - 0.005 * S, knotZ],
    [-0.015 * S, L.neckY - 0.065 * S, knotZ + 0.036 * S],
    [-0.038 * S, L.neckY - 0.135 * S, knotZ + 0.056 * S]
  ];
  const tailGeoL = makeTaperedTube(tailPtsL, [0.013 * S, 0.012 * S, 0.009 * S], 10, 7);
  animGroup.add(makeMesh('sack_rope_tail_1', tailGeoL, matRope));
  tailGeoL.dispose();

  const tailPtsR = [
    [0.038 * S, L.neckY - 0.005 * S, knotZ],
    [0.082 * S, L.neckY - 0.062 * S, knotZ + 0.038 * S],
    [0.102 * S, L.neckY - 0.125 * S, knotZ + 0.062 * S]
  ];
  const tailGeoR = makeTaperedTube(tailPtsR, [0.013 * S, 0.012 * S, 0.009 * S], 10, 7);
  animGroup.add(makeMesh('sack_rope_tail_2', tailGeoR, matRope));
  tailGeoR.dispose();

  const tagRing = makeMesh('sack_tag_ring', new THREE.TorusGeometry(0.015 * S, 0.004 * S, 6, 12), matBrass);
  tagRing.position.set(0.102 * S, L.neckY - 0.128 * S, knotZ + 0.062 * S);
  tagRing.rotation.y = 0.25;
  animGroup.add(tagRing);

  const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.036 * S], [0.032 * S, 0.036 * S], [0.036 * S, -0.028 * S], [0, -0.052 * S], [-0.036 * S, -0.028 * S]],
    0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const tagMesh = markNamedPart(makeMesh('sack_mill_tag', tagGeo, matBrass));
  tagMesh.position.set(0.105 * S, L.neckY - 0.168 * S, knotZ + 0.068 * S);
  tagMesh.rotation.set(-0.14, 0.22, 0.06);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
  const sealMesh = markNamedPart(makeMesh('sack_wax_seal', sealGeo, matSeal, false));
  sealMesh.position.set(0.107 * S, L.neckY - 0.166 * S, knotZ + 0.079 * S);
  sealMesh.rotation.set(0.2, 0.35, 0.1);
  animGroup.add(sealMesh);
  sealGeo.dispose();

  let topStackY = L.sackH;

  if (isOpenMouth) {
    // Thick rolled burlap cuff collar
    const cuffPairs = [
      [0, 0],
      [L.rNeck * 0.86, 0],
      [L.rNeck * 1.18, 0.022 * S],
      [L.rNeck * 1.24, 0.064 * S],
      [L.rNeck * 1.14, 0.105 * S],
      [L.rNeck * 0.90, 0.112 * S],
      [L.rNeck * 0.78, 0.065 * S],
      [0, 0.045 * S]
    ];
    const cuffGeo = makeLatheProfile(cuffPairs, lodSeg(22, 14), [L.ovalX, 1.0, L.ovalZ]);
    const cuffMesh = markNamedPart(makeMesh('sack_rolled_cuff', cuffGeo, matPatch));
    cuffMesh.position.set(0, L.neckY - 0.012 * S, 0);
    animGroup.add(cuffMesh);
    cuffGeo.dispose();

    // Brimming golden grain mound
    const grainGeo = makeSmoothBlob(L.rNeck * 0.92, {
      wSeg: lodSeg(16, 12), hSeg: lodSeg(10, 8), amp: 0.075, freq: 3.4,
      scaleX: L.ovalX * 1.02, scaleY: 0.56, scaleZ: L.ovalZ * 1.02, seed: 23
    });
    const grainMound = markNamedPart(makeMesh('sack_grain_mound', grainGeo, matGrain));
    grainMound.position.set(0, L.neckY + 0.078 * S, 0);
    animGroup.add(grainMound);
    grainGeo.dispose();

    // Sculpted top grain clumps for crisp top-down texture silhouette
    const clumpGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.8, scaleX: 1.2, scaleY: 0.65, scaleZ: 0.9, seed: 31 });
    for (const [ci, [cx, cy, cz]] of [
      [-0.07, 0.042, 0.04], [0.065, 0.048, -0.035], [0.01, 0.064, 0.02],
      [-0.04, 0.038, -0.06], [0.075, 0.032, 0.05]
    ].entries()) {
      const clump = makeMesh(`sack_grain_clump_${ci + 1}`, clumpGeo, matGrain);
      clump.position.set(cx * S * sackFullness, L.neckY + 0.095 * S + cy * S, cz * S * sackFullness);
      clump.rotation.set(0.2 * ci, 0.9 * ci, 0.15 * ci);
      animGroup.add(clump);
    }
    clumpGeo.dispose();

    // Carved wooden grain scoop nestled into the grain mound
    const scoopBowlPairs = [
      [0, 0],
      [0.042 * S, 0.008 * S],
      [0.056 * S, 0.052 * S],
      [0.060 * S, 0.112 * S],
      [0.046 * S, 0.114 * S],
      [0.042 * S, 0.054 * S],
      [0, 0.022 * S]
    ];
    const scoopBowlGeo = makeLatheProfile(scoopBowlPairs, lodSeg(14, 10), [1.0, 1.0, 0.72]);
    const scoopHandleGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0.006 * S], [0.013 * S, 0.045 * S],
      [0.019 * S, 0.105 * S], [0.014 * S, 0.125 * S], [0, 0.130 * S]
    ], lodSeg(12, 8));
    const scoopFerruleGeo = makeLatheProfile([
      [0, 0], [0.019 * S, 0.002 * S], [0.019 * S, 0.022 * S], [0, 0.024 * S]
    ], lodSeg(12, 8));

    const scoopBowl = markNamedPart(makeMesh('grain_scoop_bowl', scoopBowlGeo, matWood));
    scoopBowl.position.set(-0.04 * S, L.neckY + 0.105 * S, 0.01 * S);
    scoopBowl.rotation.set(0.25, 0.45, -1.12);
    animGroup.add(scoopBowl);

    const scoopHandle = markNamedPart(makeMesh('grain_scoop_handle', scoopHandleGeo, matWood));
    scoopHandle.position.set(0.055 * S, L.neckY + 0.148 * S, 0.042 * S);
    scoopHandle.rotation.set(0.25, 0.45, -1.12);
    animGroup.add(scoopHandle);

    const scoopFerrule = makeMesh('grain_scoop_ferrule', scoopFerruleGeo, matBrass);
    scoopFerrule.position.set(0.042 * S, L.neckY + 0.142 * S, 0.038 * S);
    scoopFerrule.rotation.set(0.25, 0.45, -1.12);
    animGroup.add(scoopFerrule);

    scoopBowlGeo.dispose(); scoopHandleGeo.dispose(); scoopFerruleGeo.dispose();
    topStackY = L.neckY + 0.175 * S;
  } else {
    // Tied pleated burlap crown rosette
    const crownPairs = [
      [0, 0],
      [L.rNeck * 0.94, 0.005 * S],
      [L.rNeck * 1.48, 0.075 * S],
      [L.rNeck * 1.72, 0.138 * S],
      [L.rNeck * 1.38, 0.155 * S],
      [L.rNeck * 0.72, 0.112 * S],
      [0, 0.095 * S]
    ];
    const crownGeo = makeLatheProfile(crownPairs, lodSeg(18, 12), [L.ovalX, 1.0, L.ovalZ]);
    const crownMesh = markNamedPart(makeMesh('sack_tied_crown', crownGeo, matBurlap));
    crownMesh.position.set(0, L.neckY - 0.008 * S, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const foldGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.8, scaleX: 0.72, scaleY: 1.25, scaleZ: 1.08, seed: 19 });
    for (let fi = 0; fi < 4; fi++) {
      const a = (fi / 4) * Math.PI * 2 + 0.35;
      const fold = makeMesh(`sack_crown_fold_${fi + 1}`, foldGeo, fi % 2 === 0 ? matBurlap : matPatch);
      fold.position.set(Math.cos(a) * L.rNeck * 1.12, L.neckY + 0.098 * S, Math.sin(a) * L.rNeck * 1.12);
      fold.rotation.set(Math.sin(a) * 0.38, -a, -Math.cos(a) * 0.38);
      animGroup.add(fold);
    }
    foldGeo.dispose();
    topStackY = L.neckY + 0.165 * S;
  }

  // Companion side cluster: mini tied grain pouch + spilled grain pile + wheat stalks
  if (hasSideCluster) {
    const miniPairs = [
      [0, 0],
      [L.rMiniBelly * 0.80, 0.004 * S],
      [L.rMiniBelly * 1.04, 0.078 * S],
      [L.rMiniBelly * 0.94, 0.175 * S],
      [L.rMiniBelly * 0.44, 0.255 * S],
      [L.rMiniBelly * 0.68, 0.335 * S],
      [0, 0.345 * S]
    ];
    const miniGeo = makeLatheProfile(miniPairs, lodSeg(18, 12), [1.04, 1.0, 0.94]);
    const miniSack = markNamedPart(makeMesh('mini_grain_sack', miniGeo, matPatch));
    miniSack.position.set(L.miniX, 0, L.miniZ);
    miniSack.rotation.y = -0.55;
    animGroup.add(miniSack);
    miniGeo.dispose();

    const miniRopePts = [];
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      miniRopePts.push([
        L.miniX + Math.cos(a) * (L.rMiniBelly * 0.50),
        0.255 * S,
        L.miniZ + Math.sin(a) * (L.rMiniBelly * 0.48)
      ]);
    }
    const miniRopeGeo = makeTaperedTube(miniRopePts, 0.011 * S, 14, 6, { closed: true });
    animGroup.add(makeMesh('mini_sack_rope', miniRopeGeo, matRope));
    miniRopeGeo.dispose();

    const miniTag = makeMesh('mini_sack_tag', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.009 * S, 0.003 * S, 1, 2.4)), matBrass);
    miniTag.position.set(L.miniX - 0.025 * S, 0.205 * S, L.miniZ + L.rMiniBelly * 0.68);
    miniTag.rotation.set(-0.18, -0.35, 0.08);
    animGroup.add(miniTag);

    // Spilled golden grain pile on front-left floor (y >= 0, zero floor lift)
    const spillGeo = makeSmoothBlob(0.115 * S, {
      wSeg: 12, hSeg: 8, amp: 0.11, freq: 3.2, scaleX: 1.25, scaleY: 0.34, scaleZ: 1.05, seed: 41
    });
    const spillMesh = markNamedPart(makeMesh('spilled_grain_mound', spillGeo, matGrain));
    spillMesh.position.set(L.spillX, 0.028 * S, L.spillZ);
    animGroup.add(spillMesh);
    spillGeo.dispose();

    // 3 hero wheat stalks tucked beside the spilled grain & leaning against the main sack
    const headGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.09, freq: 3.0, scaleX: 0.65, scaleY: 2.35, scaleZ: 0.65, seed: 53 });
    for (const [wi, [dx, dz, tiltX, tiltZ]] of [
      [-0.015, 0.01, 0.10, -0.22],
      [0.018, -0.012, -0.06, -0.30],
      [-0.032, -0.024, 0.14, -0.16]
    ].entries()) {
      const sx0 = L.spillX + dx * S;
      const sz0 = L.spillZ + dz * S;
      const stalkPts = [
        [sx0, 0.015 * S, sz0],
        [sx0 + 0.045 * S, 0.22 * S, sz0 - 0.015 * S],
        [sx0 + 0.085 * S + tiltZ * 0.08 * S, 0.42 * S, sz0 - 0.03 * S + tiltX * 0.08 * S]
      ];
      const stalkGeo = makeTaperedTube(stalkPts, [0.007 * S, 0.006 * S, 0.0045 * S], 10, 6);
      animGroup.add(makeMesh(`wheat_stalk_${wi + 1}`, stalkGeo, matGrain));
      stalkGeo.dispose();

      const head = makeMesh(`wheat_head_${wi + 1}`, headGeo, matGrain);
      head.position.set(stalkPts[2][0], stalkPts[2][1] + 0.022 * S, stalkPts[2][2]);
      head.rotation.set(tiltX, 0.4 * wi, tiltZ - 0.18);
      animGroup.add(head);
    }
    headGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('side_scoop_slot', animGroup, [-(L.rBelly * L.ovalX + 0.06 * S), 0.14 * S, 0.08 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_grain_sack',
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
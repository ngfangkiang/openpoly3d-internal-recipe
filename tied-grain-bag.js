// Asset: tied_grain_bag | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'tied_grain_bag',
  name: 'Tied Grain Bag',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'resource_prop', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['grain', 'sack', 'bag', 'farm', 'crafting', 'resource', 'harvest', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center above the tied sack collar for stacking small props or labels',
    slot_1: 'Front-right ground anchor beside the sack for scoops, bowls, or tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_wheat',
      options: ['golden_wheat', 'roasted_barley', 'indigo_mill']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagFullness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.25,
      step: 0.05
    },
    hasPalletAndSpill: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWaxSealAndTag: {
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
      label: 'Golden Wheat Sack',
      values: { colorway: 'golden_wheat', accentColor: '', bagFullness: 1.0, hasPalletAndSpill: true, hasWaxSealAndTag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Sack',
      values: { colorway: 'roasted_barley', accentColor: '', bagFullness: 0.75, hasPalletAndSpill: false, hasWaxSealAndTag: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Harvest Bundle',
      values: { colorway: 'golden_wheat', accentColor: '', bagFullness: 1.25, hasPalletAndSpill: true, hasWaxSealAndTag: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Indigo Night Mill Sack',
      values: { colorway: 'indigo_mill', accentColor: '#FF9E2C', bagFullness: 1.05, hasPalletAndSpill: true, hasWaxSealAndTag: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Floor-Seated Sealed Sack',
      values: { colorway: 'roasted_barley', accentColor: '#C93B4B', bagFullness: 1.15, hasPalletAndSpill: false, hasWaxSealAndTag: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_harvest_crate',
    'millstone_grinder',
    'wheat_sheaf_bundle',
    'wooden_grain_barrel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
    makeTaperedTube, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_wheat', 'roasted_barley', 'indigo_mill'], 'golden_wheat');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagFullness = clamp(options.bagFullness, 0.75, 1.25, 1.0);
  const hasPalletAndSpill = options.hasPalletAndSpill !== undefined ? Boolean(options.hasPalletAndSpill) : true;
  const hasWaxSealAndTag = options.hasWaxSealAndTag !== undefined ? Boolean(options.hasWaxSealAndTag) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagFullness, hasPalletAndSpill, hasWaxSealAndTag, nightMode, scale: scaleVal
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
    golden_wheat:   { burlap: '#C69F6E', patch: '#A98153', rope: '#7D5A36', wood: '#8D5F38', grain: '#E8B84B', wax: '#B8363E', tag: '#F2E5C8', brass: '#D4A24C', iron: '#3E4550', ember: '#FF9E2C' },
    roasted_barley: { burlap: '#A88259', patch: '#8A6440', rope: '#614328', wood: '#6E4726', grain: '#D69A3A', wax: '#9E322C', tag: '#E9DAC0', brass: '#C79440', iron: '#383E47', ember: '#FF8424' },
    indigo_mill:    { burlap: '#B9A386', patch: '#43587A', rope: '#6E5338', wood: '#7B5434', grain: '#E2BE62', wax: '#355A9A', tag: '#F0E9D8', brass: '#D4A854', iron: '#333B46', ember: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_wheat;
  const sealHex = resolveHex(accentColor, pal.wax);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const runnerH = 0.044 * S;
  const plankH = 0.024 * S;
  const palletH = hasPalletAndSpill ? (runnerH + plankH) : 0;
  const palletW = 0.78 * S * Math.max(0.92, 0.84 + bagFullness * 0.16);
  const palletD = 0.68 * S * Math.max(0.92, 0.84 + bagFullness * 0.16);
  const bagBaseY = hasPalletAndSpill ? (palletH - 0.008 * S) : 0;
  const bagH = (0.70 + (bagFullness - 1.0) * 0.12) * S;
  const rBelly = 0.255 * bagFullness * S;
  const rBase = rBelly * 0.86;
  const rNeck = 0.105 * (0.9 + bagFullness * 0.1) * S;
  const rMouth = rNeck * 1.46;
  const neckY = bagBaseY + bagH * 0.785;
  const sackScaleX = 1.07;
  const sackScaleZ = 0.91;
  const rRope = 0.0155 * S;

  const L = strictLayout({
    S, runnerH, plankH, palletH, palletW, palletD,
    bagBaseY, bagH, rBelly, rBase, rNeck, rMouth, neckY,
    sackScaleX, sackScaleZ, rRope,
    hasPalletAndSpill, hasWaxSealAndTag
  });

  const matBurlap = makeMat('mat_grain_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.9,
    weathering: roleProfile.weatheringPreset
  });
  const matPatch = makeMat('mat_grain_patch', 'cloth_accent', {
    color: pal.patch, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.75
  });
  const matRope = makeMat('mat_grain_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.85
  });
  const matWood = makeMat('mat_grain_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    weathering: 'subtle'
  });
  const matGrain = makeMat('mat_grain_kernels', 'primary_surface', {
    color: pal.grain, roughness: 0.56, metalness: 0.04,
    microTexture: true, microKind: 'cork', normalScale: 0.8
  });
  const matTag = makeMat('mat_grain_tag', 'cloth_accent', {
    color: pal.tag, roughness: 0.78, metalness: 0.01
  });
  const matWax = makeMat('mat_grain_wax', 'secondary_trim', {
    color: sealHex, roughness: 0.42, metalness: 0.06
  });
  const matBrass = makeMat('mat_grain_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_grain_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matThroat = makeMat('mat_grain_throat', 'cloth_accent', {
    color: '#3A281A', roughness: 0.92, metalness: 0.0
  });
  const matEmber = makeMat('mat_grain_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.15,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.12,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_wheat;
    const sHex = rHex(applied.accentColor, p.wax);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_grain_burlap) matByName.mat_grain_burlap.color.set(p.burlap);
    if (matByName.mat_grain_patch) matByName.mat_grain_patch.color.set(p.patch);
    if (matByName.mat_grain_rope) matByName.mat_grain_rope.color.set(p.rope);
    if (matByName.mat_grain_wood) matByName.mat_grain_wood.color.set(p.wood);
    if (matByName.mat_grain_kernels) matByName.mat_grain_kernels.color.set(p.grain);
    if (matByName.mat_grain_tag) matByName.mat_grain_tag.color.set(p.tag);
    if (matByName.mat_grain_wax) matByName.mat_grain_wax.color.set(sHex);
    if (matByName.mat_grain_brass) matByName.mat_grain_brass.color.set(p.brass);
    if (matByName.mat_grain_iron) matByName.mat_grain_iron.color.set(p.iron);
    if (matByName.mat_grain_ember) {
      matByName.mat_grain_ember.color.set(eHex);
      setDayEmissive(matByName.mat_grain_ember, eHex, 0.12);
      setNightEmissive(matByName.mat_grain_ember, eHex, 1.25);
    }
  });

  // 1. Primary sculpted burlap grain bag body (watertight lathe profile)
  const sackProfile = [
    [0, 0],
    [L.rBase * 0.72, 0],
    [L.rBase * 0.96, L.bagH * 0.045],
    [L.rBelly * 1.03, L.bagH * 0.21],
    [L.rBelly * 0.99, L.bagH * 0.43],
    [L.rBelly * 0.80, L.bagH * 0.63],
    [L.rNeck * 1.06, L.bagH * 0.75],
    [L.rNeck * 0.95, L.bagH * 0.79],
    [L.rMouth * 1.05, L.bagH * 0.94],
    [L.rMouth * 0.98, L.bagH * 1.0],
    [L.rMouth * 0.84, L.bagH * 0.985],
    [L.rNeck * 0.62, L.bagH * 0.82],
    [0, L.bagH * 0.80]
  ];
  const bagGeo = makeLatheProfile(sackProfile, 22, [L.sackScaleX, 1.0, L.sackScaleZ], 55);
  const bagMesh = markNamedPart(makeMesh('grain_bag_body', bagGeo, matBurlap));
  bagMesh.position.set(0, L.bagBaseY, 0);
  animGroup.add(bagMesh);
  bagGeo.dispose();

  // Inner dark cinched mouth plug for top-down depth
  const throatGeo = makeSmoothBlob(L.rNeck * 0.64, {
    wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.2, scaleX: L.sackScaleX, scaleY: 0.55, scaleZ: L.sackScaleZ, seed: 11
  });
  const throatMesh = makeMesh('grain_bag_inner_mouth', throatGeo, matThroat);
  throatMesh.position.set(0, L.bagBaseY + L.bagH * 0.84, 0);
  animGroup.add(throatMesh);
  throatGeo.dispose();

  // Lower stitched sack corner ears (left & right bottom bulges)
  const earGeo = makeSmoothBlob(L.rBelly * 0.34, {
    wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.6, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.92, seed: 23
  });
  for (const sx of [-1, 1]) {
    const ear = markNamedPart(makeMesh(`grain_bag_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matBurlap));
    ear.position.set(sx * L.rBelly * 0.86, L.bagBaseY + L.bagH * 0.13, (sx > 0 ? 0.012 : -0.014) * S);
    ear.rotation.set(0.06 * sx, 0.12 * sx, -sx * 0.24);
    animGroup.add(ear);
  }
  earGeo.dispose();

  // Vertical side-stitching welt ridges on left & right flanks
  for (const sx of [-1, 1]) {
    const seamPts = [
      [sx * L.rBase * 0.94 * L.sackScaleX, L.bagBaseY + L.bagH * 0.08, 0],
      [sx * L.rBelly * 1.02 * L.sackScaleX, L.bagBaseY + L.bagH * 0.28, 0.006 * S * sx],
      [sx * L.rBelly * 0.94 * L.sackScaleX, L.bagBaseY + L.bagH * 0.50, 0.004 * S * sx],
      [sx * L.rNeck * 1.04 * L.sackScaleX, L.bagBaseY + L.bagH * 0.74, 0]
    ];
    const seamGeo = makeTaperedTube(seamPts, [0.011 * S, 0.013 * S, 0.012 * S, 0.009 * S], 12, 6, { profile: 'd_trim' });
    const seamMesh = makeMesh(`grain_bag_seam_${sx > 0 ? 'l' : 'r'}`, seamGeo, matPatch);
    animGroup.add(seamMesh);
    seamGeo.dispose();
  }

  // 2. Ruffled cloth crown pleats above the cinched rope collar
  const ruffleGeo = makeSmoothBlob(L.rMouth * 0.44, {
    wSeg: 8, hSeg: 6, amp: 0.11, freq: 2.8, scaleX: 0.92, scaleY: 1.32, scaleZ: 0.46, seed: 31
  });
  const ruffleCount = 6;
  for (let i = 0; i < ruffleCount; i++) {
    const ang = (i / ruffleCount) * Math.PI * 2 + 0.22;
    const rad = L.rMouth * 0.72;
    const rf = makeMesh(`grain_bag_ruffle_${i + 1}`, ruffleGeo, matBurlap);
    rf.position.set(
      Math.cos(ang) * rad * L.sackScaleX,
      L.bagBaseY + L.bagH * (0.91 + (rand() - 0.5) * 0.03),
      Math.sin(ang) * rad * L.sackScaleZ
    );
    rf.rotation.set(
      Math.sin(ang) * 0.34 + (rand() - 0.5) * 0.08,
      -ang + Math.PI * 0.5,
      -Math.cos(ang) * 0.34
    );
    animGroup.add(rf);
  }
  ruffleGeo.dispose();

  // 3. Multi-wrap cinched hemp rope collar, front knot, and draped rope tails
  const coilOffsets = [-0.022 * S, 0, 0.022 * S];
  for (const [ci, dy] of coilOffsets.entries()) {
    const coilPts = [];
    const segs = 20;
    const rCoil = L.rNeck * (1.03 + (ci === 1 ? 0.03 : 0)) + L.rRope * 0.55;
    for (let s = 0; s < segs; s++) {
      const a = (s / segs) * Math.PI * 2;
      const wave = Math.sin(a * 3 + ci * 1.4) * 0.0045 * S;
      coilPts.push([
        Math.cos(a) * rCoil * L.sackScaleX,
        L.neckY + dy + wave,
        Math.sin(a) * rCoil * L.sackScaleZ
      ]);
    }
    const coilGeo = makeTaperedTube(coilPts, L.rRope, 24, 8, { closed: true });
    const coilMesh = markNamedPart(makeMesh(`grain_bag_rope_coil_${ci + 1}`, coilGeo, matRope));
    animGroup.add(coilMesh);
    coilGeo.dispose();
  }

  const knotZ = (L.rNeck * 1.06 + L.rRope * 0.9) * L.sackScaleZ;
  const knotGeo = makeSmoothBlob(0.032 * S, {
    wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: 1.25, scaleY: 0.88, scaleZ: 0.85, seed: 41
  });
  const knotMesh = markNamedPart(makeMesh('grain_bag_rope_knot', knotGeo, matRope));
  knotMesh.position.set(0, L.neckY, knotZ);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  // Left & right asymmetric draped rope tails with bound ends
  const tailLeftPts = [
    [-0.012 * S, L.neckY - 0.006 * S, knotZ],
    [-0.055 * S, L.neckY - 0.068 * S, knotZ + 0.052 * S],
    [-0.088 * S, L.neckY - 0.145 * S, L.rBelly * 0.90 * L.sackScaleZ + 0.018 * S],
    [-0.078 * S, L.neckY - 0.215 * S, L.rBelly * 0.96 * L.sackScaleZ + 0.016 * S]
  ];
  const tailRightPts = [
    [0.012 * S, L.neckY - 0.006 * S, knotZ],
    [0.048 * S, L.neckY - 0.060 * S, knotZ + 0.048 * S],
    [0.068 * S, L.neckY - 0.125 * S, L.rBelly * 0.89 * L.sackScaleZ + 0.018 * S]
  ];
  const tailLGeo = makeTaperedTube(tailLeftPts, [L.rRope * 0.95, L.rRope * 0.88, L.rRope * 0.82, L.rRope * 0.72], 14, 7);
  const tailRGeo = makeTaperedTube(tailRightPts, [L.rRope * 0.95, L.rRope * 0.86, L.rRope * 0.76], 12, 7);
  animGroup.add(makeMesh('grain_bag_rope_tail_l', tailLGeo, matRope));
  animGroup.add(makeMesh('grain_bag_rope_tail_r', tailRGeo, matRope));
  tailLGeo.dispose();
  tailRGeo.dispose();

  const agletGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  const tipL = makeMesh('grain_bag_rope_tip_l', agletGeo, matBrass);
  tipL.position.set(...tailLeftPts[tailLeftPts.length - 1]);
  tipL.rotation.set(0.18, 0.1, -0.15);
  animGroup.add(tipL);
  const tipR = makeMesh('grain_bag_rope_tip_r', agletGeo, matBrass);
  tipR.position.set(...tailRightPts[tailRightPts.length - 1]);
  tipR.rotation.set(0.22, -0.1, 0.18);
  animGroup.add(tipR);
  agletGeo.dispose();

  // 4. Back-3/4 storytelling detail: stitched cloth mend patch on rear-right flank
  const patchAng = Math.PI + 0.42;
  const patchRadX = L.rBelly * 0.95 * L.sackScaleX;
  const patchRadZ = L.rBelly * 0.95 * L.sackScaleZ;
  const patchY = L.bagBaseY + L.bagH * 0.36;
  const patchGeo = makeRoundedBox(0.115 * S, 0.092 * S, 0.014 * S, 0.008 * S, 1, 2.4);
  const patchMesh = markNamedPart(makeMesh('grain_bag_back_patch', patchGeo, matPatch));
  patchMesh.position.set(Math.sin(patchAng) * patchRadX, patchY, Math.cos(patchAng) * patchRadZ);
  patchMesh.rotation.set(-0.08, patchAng, 0.11);
  animGroup.add(patchMesh);
  patchGeo.dispose();

  const stitchGeo = makeRoundedBox(0.024 * S, 0.007 * S, 0.007 * S, 0.002 * S, 1, 2.2);
  for (const [si, sx, sy] of [[1, -0.044, 0.032], [2, 0.044, 0.032], [3, -0.044, -0.032], [4, 0.044, -0.032]]) {
    const st = makeMesh(`grain_bag_patch_stitch_${si}`, stitchGeo, matRope);
    st.position.set(sx * S, sy * S, 0.008 * S);
    st.rotation.z = (sx * sy > 0 ? -0.65 : 0.65);
    patchMesh.add(st);
  }
  stitchGeo.dispose();

  // 5. Front stenciled mill emblem decal (256x256, maxWidth-safe)
  const matStencil = makeCanvasDecal('mat_grain_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B321C';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#6A4728';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    // Stylized wheat emblem
    ctx2d.strokeStyle = '#4B321C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.66);
    ctx2d.lineTo(w * 0.5, h * 0.26);
    ctx2d.stroke();

    ctx2d.fillStyle = '#5C3C20';
    for (let k = 0; k < 4; k++) {
      const ky = h * (0.31 + k * 0.075);
      for (const sgn of [-1, 1]) {
        ctx2d.save();
        ctx2d.translate(w * 0.5 + sgn * 14, ky);
        ctx2d.rotate(sgn * 0.55);
        ctx2d.beginPath();
        ctx2d.ellipse(0, 0, 12, 6, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.restore();
      }
    }

    ctx2d.fillStyle = '#3F2815';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MILL NO. 7', w * 0.5, h * 0.78, w - 76);
  }, { width: 256, height: 256, roughness: 0.85, metalness: 0.0, alphaTest: 0.2 });

  mountSurfaceDecal('grain_bag_front_stencil', bagMesh, matStencil, [0.22 * S, 0.22 * S], {
    face: '+z',
    offsetUV: [0, -0.09 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Optional hanging parchment mill tag + wax seal medallion (with nightMode hearth glow)
  if (L.hasWaxSealAndTag) {
    const tagCordPts = [
      [0.018 * S, L.neckY - 0.008 * S, knotZ + 0.010 * S],
      [0.088 * S, L.neckY - 0.048 * S, knotZ + 0.068 * S],
      [0.125 * S, L.neckY - 0.110 * S, L.rBelly * 0.86 * L.sackScaleZ + 0.032 * S]
    ];
    const cordGeo = makeTaperedTube(tagCordPts, 0.0048 * S, 10, 6);
    animGroup.add(makeMesh('mill_tag_cord', cordGeo, matRope));
    cordGeo.dispose();

    const tagAnchor = tagCordPts[2];
    const tagShape = [
      [-0.036 * S, 0.048 * S],
      [0.036 * S, 0.048 * S],
      [0.046 * S, 0.028 * S],
      [0.046 * S, -0.056 * S],
      [-0.046 * S, -0.056 * S],
      [-0.046 * S, 0.028 * S]
    ];
    const tagGeo = makeBeveledExtrude(tagShape, 0.009 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 });
    const tagMesh = markNamedPart(makeMesh('mill_tag_card', tagGeo, matTag));
    tagMesh.position.set(tagAnchor[0] + 0.008 * S, tagAnchor[1] - 0.038 * S, tagAnchor[2] + 0.006 * S);
    tagMesh.rotation.set(-0.24, 0.42, 0.16);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const eyelet = makeMesh('mill_tag_eyelet', new THREE.TorusGeometry(0.0085 * S, 0.0026 * S, 6, 12), matBrass);
    eyelet.position.set(0, 0.034 * S, 0.006 * S);
    tagMesh.add(eyelet);

    const matTagPrint = makeCanvasDecal('mat_mill_tag_print', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4C2C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(10, 12, w - 20, h - 24);
      ctx2d.fillStyle = '#3B2614';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('WHEAT', w * 0.5, h * 0.44, w - 34);
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('50 KG', w * 0.5, h * 0.72, w - 34);
    }, { width: 128, height: 128, roughness: 0.76, metalness: 0.0, alphaTest: 0.2 });

    mountSurfaceDecal('mill_tag_label', tagMesh, matTagPrint, [0.076 * S, 0.078 * S], {
      face: '+z',
      offsetUV: [0, -0.008 * S],
      surfaceOffset: 0.003 * S,
      parent: tagMesh
    });

    // Wax seal medallion mounted on the front knot
    const sealProfile = [
      [0, 0],
      [0.032 * S, 0],
      [0.036 * S, 0.006 * S],
      [0.031 * S, 0.013 * S],
      [0.021 * S, 0.010 * S],
      [0.018 * S, 0.014 * S],
      [0, 0.014 * S]
    ];
    const sealGeo = makeLatheProfile(sealProfile, 16, [1, 1, 1], 40);
    const sealMesh = markNamedPart(makeMesh('mill_wax_seal', sealGeo, matWax));
    sealMesh.position.set(0, L.neckY - 0.010 * S, knotZ + 0.022 * S);
    sealMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(sealMesh);
    sealGeo.dispose();

    const sealCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    const sealCore = markNamedPart(makeMesh('mill_seal_core', sealCoreGeo, matEmber, false));
    sealCore.position.set(0, 0.015 * S, 0);
    sealCore.scale.set(1.0, 0.45, 1.0);
    sealMesh.add(sealCore);
    sealCoreGeo.dispose();
  }

  // 7. Optional slatted wooden pallet, spilled grain mound, wooden scoop, and tucked wheat stalks
  if (L.hasPalletAndSpill) {
    const runnerW = 0.072 * S;
    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(runnerW, L.runnerH, L.palletD, 0.007 * S, 1, 2.5));
    const runnerXs = [-L.palletW * 0.5 + runnerW * 0.55, 0, L.palletW * 0.5 - runnerW * 0.55];
    for (const [ri, rx] of runnerXs.entries()) {
      const runner = makeMesh(`pallet_runner_${ri + 1}`, runnerGeo, matWood);
      runner.position.set(rx, L.runnerH * 0.5, 0);
      animGroup.add(runner);
    }
    runnerGeo.dispose();

    const plankCount = 4;
    const plankGap = 0.022 * S;
    const plankD = (L.palletD - plankGap * (plankCount - 1)) / plankCount;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palletW, L.plankH, plankD, 0.006 * S, 1, 2.5));
    const nailGeo = new THREE.SphereGeometry(0.0065 * S, 6, 5);
    for (let pi = 0; pi < plankCount; pi++) {
      const pz = -L.palletD * 0.5 + plankD * 0.5 + pi * (plankD + plankGap);
      const plank = markNamedPart(makeMesh(`pallet_plank_${pi + 1}`, plankGeo, matWood));
      plank.position.set(0, L.runnerH + L.plankH * 0.5, pz);
      plank.rotation.y = (rand() - 0.5) * 0.014;
      animGroup.add(plank);

      for (const sx of [-1, 1]) {
        const nail = makeMesh(`pallet_nail_${pi + 1}_${sx > 0 ? 'l' : 'r'}`, nailGeo, matIron);
        nail.position.set(sx * (L.palletW * 0.5 - runnerW * 0.55), L.runnerH + L.plankH + 0.001 * S, pz);
        animGroup.add(nail);
      }
    }
    plankGeo.dispose();
    nailGeo.dispose();

    // Spilled grain mound resting on the front-right pallet corner (clear of bag belly)
    const spillX = L.palletW * 0.27;
    const spillZ = L.palletD * 0.30;
    const spillGeo = makeSmoothBlob(0.105 * S, {
      wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.25, scaleY: 0.36, scaleZ: 1.08, seed: 53
    });
    const spillMesh = markNamedPart(makeMesh('grain_spill_mound', spillGeo, matGrain));
    spillMesh.position.set(spillX, L.palletH + 0.016 * S, spillZ);
    animGroup.add(spillMesh);
    spillGeo.dispose();

    // Wooden grain scoop resting atop the grain mound
    const scoopBowlProfile = [
      [0, 0],
      [0.036 * S, 0.004 * S],
      [0.044 * S, 0.032 * S],
      [0.042 * S, 0.095 * S],
      [0.036 * S, 0.095 * S],
      [0.034 * S, 0.022 * S],
      [0, 0.014 * S]
    ];
    const scoopBowlGeo = makeLatheProfile(scoopBowlProfile, 14, [1.05, 1.0, 0.85], 45);
    const scoopBowl = markNamedPart(makeMesh('grain_scoop_bowl', scoopBowlGeo, matWood));
    scoopBowl.position.set(spillX + 0.015 * S, L.palletH + 0.046 * S, spillZ + 0.012 * S);
    scoopBowl.rotation.set(Math.PI * 0.44, -0.58, 0.14);
    animGroup.add(scoopBowl);
    scoopBowlGeo.dispose();

    const scoopHandleGeo = makeTaperedTube(
      [[0, 0, 0], [0, -0.055 * S, 0], [0, -0.105 * S, 0]],
      [0.014 * S, 0.012 * S, 0.015 * S],
      10, 8
    );
    const scoopHandle = makeMesh('grain_scoop_handle', scoopHandleGeo, matWood);
    scoopBowl.add(scoopHandle);
    scoopHandleGeo.dispose();

    const ferruleGeo = makeRoundedBox(0.032 * S, 0.018 * S, 0.032 * S, 0.006 * S, 1, 2.5);
    const ferrule = makeMesh('grain_scoop_ferrule', ferruleGeo, matBrass);
    ferrule.position.set(0, -0.008 * S, 0);
    scoopBowl.add(ferrule);
    ferruleGeo.dispose();

    // Two golden wheat stalks tucked into the upper-left rope cinch (hero asymmetry)
    const stalkDefs = [
      { id: 1, dx: -0.012, dz: 0.014, leanX: -0.11, leanZ: 0.04, h: 0.24 },
      { id: 2, dx: 0.016, dz: -0.012, leanX: -0.16, leanZ: -0.03, h: 0.21 }
    ];
    const headGeo = makeSmoothBlob(0.022 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 4.0, scaleX: 0.72, scaleY: 2.35, scaleZ: 0.72, seed: 67
    });
    for (const sd of stalkDefs) {
      const baseX = -L.rNeck * 0.92 * L.sackScaleX + sd.dx * S;
      const baseZ = 0.02 * S + sd.dz * S;
      const stemPts = [
        [baseX, L.neckY - 0.03 * S, baseZ],
        [baseX + sd.leanX * 0.45 * S, L.neckY + sd.h * 0.55 * S, baseZ + sd.leanZ * 0.5 * S],
        [baseX + sd.leanX * S, L.neckY + sd.h * S, baseZ + sd.leanZ * S]
      ];
      const stemGeo = makeTaperedTube(stemPts, [0.0055 * S, 0.0045 * S, 0.0038 * S], 10, 6);
      animGroup.add(makeMesh(`wheat_stalk_stem_${sd.id}`, stemGeo, matGrain));
      stemGeo.dispose();

      const head = markNamedPart(makeMesh(`wheat_stalk_head_${sd.id}`, headGeo, matGrain));
      head.position.set(...stemPts[2]);
      head.rotation.set(sd.leanZ * 2.2, 0.3 * sd.id, -sd.leanX * 3.0);
      animGroup.add(head);
    }
    headGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.bagBaseY + L.bagH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rBelly * 1.08, L.bagBaseY, L.rBelly * 0.72], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_tied_grain_bag',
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
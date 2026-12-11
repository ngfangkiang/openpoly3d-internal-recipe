// Asset: grain_burlap_sack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'grain_burlap_sack',
  name: 'Grain Burlap Sack',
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
  affordances: ['placeable_floor', 'resource_source', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['grain', 'burlap', 'sack', 'farm', 'market', 'crafting', 'resource', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Open grain mouth for scoops, grain pickups, or harvest status VFX',
    top_stack: 'Top crown of the sack for stacking small pouches, tags, or market props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_wheat',
      options: ['golden_wheat', 'oat_harvest', 'spiced_millet']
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
      min: 0.78,
      max: 1.22,
      step: 0.04
    },
    sackStyle: {
      type: 'select',
      group: 'structure',
      default: 'open_rolled',
      options: ['open_rolled', 'tied_cinch', 'twin_bundle']
    },
    hasWoodenScoop: {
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
      label: 'Open Golden Wheat Sack',
      values: { colorway: 'golden_wheat', accentColor: '', sackFullness: 1.0, sackStyle: 'open_rolled', hasWoodenScoop: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Tied Oat Sack',
      values: { colorway: 'oat_harvest', accentColor: '', sackFullness: 0.82, sackStyle: 'tied_cinch', hasWoodenScoop: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Twin Harvest Bundle',
      values: { colorway: 'golden_wheat', accentColor: '', sackFullness: 1.18, sackStyle: 'twin_bundle', hasWoodenScoop: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Sealed Millet Sack',
      values: { colorway: 'spiced_millet', accentColor: '#FF9E2C', sackFullness: 1.04, sackStyle: 'open_rolled', hasWoodenScoop: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tied Spiced Sack With Scoop',
      values: { colorway: 'spiced_millet', accentColor: '#D4A24C', sackFullness: 0.96, sackStyle: 'tied_cinch', hasWoodenScoop: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_grain_scoop',
    'wheat_sheaf_bundle',
    'wooden_market_crate',
    'flour_storage_barrel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeCurvedPatch,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_wheat', 'oat_harvest', 'spiced_millet'], 'golden_wheat');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sackFullness = clamp(options.sackFullness, 0.78, 1.22, 1.0);
  const sackStyle = pick(options.sackStyle, ['open_rolled', 'tied_cinch', 'twin_bundle'], 'open_rolled');
  const hasWoodenScoop = options.hasWoodenScoop !== undefined ? Boolean(options.hasWoodenScoop) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, sackFullness, sackStyle, hasWoodenScoop, nightMode, scale: scaleVal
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
    golden_wheat:  { burlap: '#B89564', patch: '#9E7B4C', rope: '#7E5E38', grain: '#E8BD52', wood: '#96653B', brass: '#D4A24C', seal: '#C93B4B', stencilInk: '#4A311B' },
    oat_harvest:   { burlap: '#C7B08A', patch: '#A98E66', rope: '#8B724E', grain: '#DEC98B', wood: '#8A5E38', brass: '#C49A48', seal: '#3B8C5A', stencilInk: '#4D3B26' },
    spiced_millet: { burlap: '#A47B4E', patch: '#876039', rope: '#634427', grain: '#DF9B3B', wood: '#774B29', brass: '#D9A74A', seal: '#FF9E2C', stencilInk: '#3D2412' }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_wheat;
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const isOpenTop = sackStyle === 'open_rolled' || sackStyle === 'twin_bundle';
  const hasCompanion = sackStyle === 'twin_bundle';
  const rBase = 0.255 * sackFullness * S;
  const rBelly = 0.305 * sackFullness * S;
  const rNeck = (isOpenTop ? 0.215 : 0.125) * sackFullness * S;
  const bodyH = (isOpenTop ? 0.66 : 0.60) * S;
  const neckY = isOpenTop ? bodyH * 0.80 : bodyH * 0.90;
  const scaleX = 1.05;
  const scaleZ = 0.94;
  const rComp = rBelly * 0.64;
  const hComp = bodyH * 0.76;

  const L = strictLayout({
    S, rBase, rBelly, rNeck, bodyH, neckY, scaleX, scaleZ, rComp, hComp
  });

  const matBurlap = makeMat('mat_sack_burlap', 'primary_surface', {
    color: pal.burlap,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 0.72,
    weathering: roleProfile.weatheringPreset
  });
  const matPatch = makeMat('mat_sack_patch', 'cloth_accent', {
    color: pal.patch,
    roughness: 0.86,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.55
  });
  const matRope = makeMat('mat_sack_rope', 'secondary_trim', {
    color: pal.rope,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 0.68
  });
  const matGrain = makeMat('mat_grain_gold', 'organic_skin', {
    color: pal.grain,
    roughness: 0.62,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.65
  });
  const matWood = makeMat('mat_scoop_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.48
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSeal = makeMat('mat_wax_seal', 'emissive_core', {
    color: sealHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: sealHex,
    emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: sealHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: sealHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_wheat;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_sack_burlap) matByName.mat_sack_burlap.color.set(p.burlap);
    if (matByName.mat_sack_patch) matByName.mat_sack_patch.color.set(p.patch);
    if (matByName.mat_sack_rope) matByName.mat_sack_rope.color.set(p.rope);
    if (matByName.mat_grain_gold) matByName.mat_grain_gold.color.set(p.grain);
    if (matByName.mat_scoop_wood) matByName.mat_scoop_wood.color.set(p.wood);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_wax_seal) {
      matByName.mat_wax_seal.color.set(sHex);
      setDayEmissive(matByName.mat_wax_seal, sHex, 0.12);
      setNightEmissive(matByName.mat_wax_seal, sHex, 1.35);
    }
  });

  const evalSackRadiusAtY = (yVal) => {
    const t = Math.max(0, Math.min(1, yVal / L.bodyH));
    if (t < 0.25) return L.rBase + (L.rBelly * 1.03 - L.rBase) * (t / 0.25);
    if (t < 0.55) return L.rBelly * (1.03 - 0.06 * ((t - 0.25) / 0.30));
    return L.rBelly * 0.97 + (L.rNeck - L.rBelly * 0.97) * ((t - 0.55) / 0.45);
  };

  // Primary sculpted burlap sack body (watertight lathe with gravity slump)
  const bodyProfile = [
    [0, 0],
    [L.rBase * 0.78, 0],
    [L.rBase * 0.98, 0.028 * S],
    [L.rBelly * 1.03, L.bodyH * 0.22],
    [L.rBelly * 1.00, L.bodyH * 0.44],
    [L.rBelly * 0.89, L.bodyH * 0.66],
    [L.rNeck * (isOpenTop ? 1.06 : 1.18), L.bodyH * 0.84],
    [L.rNeck, L.bodyH * 0.95],
    [L.rNeck * 0.92, L.bodyH],
    [0, L.bodyH]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, 24, [L.scaleX, 1.0, L.scaleZ]);
  const bodyMesh = markNamedPart(makeMesh('sack_body', bodyGeo, matBurlap));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Lower gravity-slump base fold
  const baseFoldPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const wave = 1.0 + 0.03 * Math.sin(a * 4 + 0.6);
    baseFoldPts.push([
      Math.cos(a) * L.rBase * L.scaleX * 0.98 * wave,
      0.032 * S + 0.006 * S * Math.sin(a * 3),
      Math.sin(a) * L.rBase * L.scaleZ * 0.98 * wave
    ]);
  }
  const baseFoldGeo = makeTaperedTube(baseFoldPts, 0.026 * S, 24, 8, { closed: true, profile: 'round' });
  const baseFold = makeMesh('sack_base_fold', baseFoldGeo, matPatch);
  animGroup.add(baseFold);
  baseFoldGeo.dispose();

  // Bottom pinched burlap corner ears
  const earGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.6, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.85, seed: 11 });
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`sack_corner_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matBurlap);
    ear.position.set(sx * (L.rBase * L.scaleX * 0.96), 0.044 * S, 0.02 * S);
    ear.rotation.set(0.08 * sx, 0.14 * sx, -0.32 * sx);
    animGroup.add(ear);
  }
  earGeo.dispose();

  // Left and right stitched vertical seam welts
  for (const sx of [-1, 1]) {
    const seamPts = [];
    for (let i = 0; i <= 7; i++) {
      const t = 0.10 + (i / 7) * 0.76;
      const y = L.bodyH * t;
      const r = evalSackRadiusAtY(y) * L.scaleX;
      seamPts.push([sx * (r - 0.004 * S), y, 0]);
    }
    const seamGeo = makeTaperedTube(seamPts, 0.014 * S, 14, 6, { profile: 'd_trim', normalHint: [sx, 0, 0] });
    const seam = makeMesh(`sack_side_seam_${sx > 0 ? 'l' : 'r'}`, seamGeo, matPatch);
    animGroup.add(seam);
    seamGeo.dispose();
  }

  // Back-left stitched canvas repair patch for back_34 richness
  const patchY = L.bodyH * 0.44;
  const patchR = evalSackRadiusAtY(patchY);
  const patchAng = Math.PI + 0.42;
  const patchGeo = makeCurvedPatch(0.145 * S, 0.125 * S, 0.012 * S, 1.35, 0.85, { segX: 6, segY: 6, oval: 0.18 });
  const patchMesh = markNamedPart(makeMesh('sack_patch_back', patchGeo, matPatch));
  patchMesh.position.set(Math.sin(patchAng) * patchR * L.scaleX * 0.99, patchY, Math.cos(patchAng) * patchR * L.scaleZ * 0.99);
  patchMesh.rotation.set(-0.08, patchAng, 0.14);
  animGroup.add(patchMesh);
  patchGeo.dispose();

  const stitchGeo = makeRoundedBox(0.022 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const stitchOffsets = [
    [-0.062, 0.036], [0.062, 0.036], [-0.062, -0.036], [0.062, -0.036]
  ];
  for (const [idx, [ox, oy]] of stitchOffsets.entries()) {
    const st = makeMesh(`sack_patch_stitch_${idx + 1}`, stitchGeo, matRope);
    st.position.set(ox * S, oy * S, 0.006 * S);
    st.rotation.z = (idx % 2 === 0 ? 0.18 : -0.18);
    patchMesh.add(st);
  }
  stitchGeo.dispose();

  // Front vintage grain stencil decal on +Z belly
  const matStencil = makeCanvasDecal('mat_sack_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencilInk;
    ctx2d.fillStyle = pal.stencilInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 18, w - 28, h - 36);
    ctx2d.lineWidth = 2.5;
    ctx2d.strokeRect(24, 28, w - 48, h - 56);

    // Stylized wheat stalk emblem
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.25);
    ctx2d.lineTo(w * 0.5, h * 0.58);
    ctx2d.stroke();
    for (let k = 0; k < 4; k++) {
      const gy = h * (0.29 + k * 0.065);
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.44, gy, 11, 5, -0.55, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.56, gy, 11, 5, 0.55, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARVEST GRAIN', w * 0.5, h * 0.72, w - 64);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('GRADE A · 50 KG', w * 0.5, h * 0.83, w - 64);
  }, { width: 256, height: 256, roughness: 0.88, metalness: 0.0, alphaTest: 0.22 });

  mountSurfaceDecal('sack_front_stencil', bodyMesh, matStencil, [L.rBelly * 0.94, L.bodyH * 0.40], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Stacked hemp rope coils around the neck
  const rNeckCoil = evalSackRadiusAtY(L.neckY);
  const coilCount = isOpenTop ? 2 : 3;
  for (let c = 0; c < coilCount; c++) {
    const cy = L.neckY + (c - (coilCount - 1) * 0.5) * 0.024 * S;
    const rc = evalSackRadiusAtY(cy) + 0.008 * S;
    const coilPts = [];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      coilPts.push([
        Math.cos(a) * rc * L.scaleX,
        cy + 0.004 * S * Math.sin(a * 2 + c),
        Math.sin(a) * rc * L.scaleZ
      ]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.015 * S, 24, 8, { closed: true, profile: 'round' });
    const coil = makeMesh(`sack_rope_coil_${c + 1}`, coilGeo, matRope);
    coil.rotation.z = (rand() - 0.5) * 0.05;
    animGroup.add(coil);
    coilGeo.dispose();
  }

  // Asymmetric hemp knot + hanging rope tails + wooden trade tag + wax seal (front-left +X shoulder, clear of front stencil)
  const knotAng = 0.62;
  const knotX = Math.sin(knotAng) * (rNeckCoil + 0.018 * S) * L.scaleX;
  const knotZ = Math.cos(knotAng) * (rNeckCoil + 0.018 * S) * L.scaleZ;
  const knotGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.95, seed: 21 });
  const knotMesh = markNamedPart(makeMesh('sack_rope_knot', knotGeo, matRope));
  knotMesh.position.set(knotX, L.neckY, knotZ);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  for (const [tIdx, dirSgn] of [[-1], [1]].map((v, i) => [i + 1, v[0]])) {
    const tailPts = [
      [knotX, L.neckY - 0.005 * S, knotZ],
      [knotX + dirSgn * 0.035 * S, L.neckY - 0.065 * S, knotZ + 0.030 * S],
      [knotX + dirSgn * 0.052 * S, L.neckY - 0.135 * S, knotZ + 0.044 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.013 * S, 0.011 * S, 0.007 * S], 10, 6, { profile: 'round' });
    const tail = makeMesh(`sack_rope_tail_${tIdx}`, tailGeo, matRope);
    animGroup.add(tail);
    tailGeo.dispose();
  }

  // Wooden harvest trade tag suspended from knot via brass grommet & cord
  const tagPos = [knotX + 0.055 * S, L.neckY - 0.11 * S, knotZ + 0.042 * S];
  const tagCord = makeStrutBetween('sack_tag_cord', [knotX, L.neckY - 0.008 * S, knotZ], [tagPos[0], tagPos[1] + 0.046 * S, tagPos[2]], 0.005 * S, matRope, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });
  tagCord.castShadow = true;

  const tagPts = [
    [-0.034 * S, 0.050 * S],
    [0.034 * S, 0.050 * S],
    [0.042 * S, 0.025 * S],
    [0.042 * S, -0.048 * S],
    [-0.042 * S, -0.048 * S],
    [-0.042 * S, 0.025 * S]
  ];
  const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tagPts, 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const tagMesh = markNamedPart(makeMesh('sack_trade_tag', tagGeo, matWood));
  tagMesh.position.set(tagPos[0], tagPos[1], tagPos[2]);
  tagMesh.rotation.set(-0.14, knotAng + 0.15, -0.12);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(0.010 * S, 0.0035 * S, 6, 12);
  const grommet = makeMesh('sack_tag_grommet', grommetGeo, matBrass);
  grommet.position.set(0, 0.034 * S, 0.006 * S);
  tagMesh.add(grommet);
  grommetGeo.dispose();

  // Localized glossy harvest wax seal (glows warmly in nightMode, <= 10% surface area)
  const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 1)));
  const sealMesh = markNamedPart(makeMesh('sack_wax_seal', sealGeo, matSeal, false));
  sealMesh.scale.set(1.05, 1.05, 0.48);
  sealMesh.position.set(0, -0.012 * S, 0.011 * S);
  tagMesh.add(sealMesh);
  sealGeo.dispose();

  let topSocketY = L.bodyH + 0.14 * S;

  if (isOpenTop) {
    // Chunky rolled-down burlap collar framing the open mouth
    const cuffPts = [];
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      const w = 1.0 + 0.035 * Math.sin(a * 5 + 0.4);
      cuffPts.push([
        Math.cos(a) * (L.rNeck + 0.022 * S) * L.scaleX * w,
        L.bodyH - 0.012 * S + 0.010 * S * Math.cos(a * 3),
        Math.sin(a) * (L.rNeck + 0.022 * S) * L.scaleZ * w
      ]);
    }
    const cuffGeo = makeTaperedTube(cuffPts, 0.042 * S, 28, 10, { closed: true, profile: 'round' });
    const cuffMesh = markNamedPart(makeMesh('sack_rolled_cuff', cuffGeo, matPatch));
    animGroup.add(cuffMesh);
    cuffGeo.dispose();

    // Overflowing golden grain dome seated snugly inside the rolled cuff
    const grainDomeGeo = makeSmoothBlob(L.rNeck * 0.96, {
      wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.6, scaleX: L.scaleX * 0.98, scaleY: 0.62, scaleZ: L.scaleZ * 0.98, seed: 33
    });
    const grainDome = markNamedPart(makeMesh('grain_mound_main', grainDomeGeo, matGrain));
    grainDome.position.set(0, L.bodyH + 0.008 * S, 0);
    animGroup.add(grainDome);
    grainDomeGeo.dispose();

    // Secondary sculpted grain clusters on top + small floor spill for top_down richness
    const topClusterGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.0, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.15, seed: 41 });
    const topOffsets = [
      [-0.06, 0.072, 0.04],
      [0.07, 0.068, -0.03],
      [-0.02, 0.088, -0.05]
    ];
    for (const [i, [gx, gy, gz]] of topOffsets.entries()) {
      const cl = makeMesh(`grain_top_cluster_${i + 1}`, topClusterGeo, matGrain);
      cl.position.set(gx * S, L.bodyH + gy * S, gz * S);
      cl.rotation.y = i * 1.1;
      animGroup.add(cl);
    }
    topClusterGeo.dispose();

    const spillGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 6, amp: 0.12, freq: 2.8, scaleX: 1.45, scaleY: 0.30, scaleZ: 1.15, seed: 49 });
    const spillMesh = makeMesh('grain_floor_spill', spillGeo, matGrain);
    spillMesh.position.set(L.rBase * 0.85, 0.018 * S, L.rBase * 0.72);
    spillMesh.rotation.y = 0.45;
    animGroup.add(spillMesh);
    spillGeo.dispose();

    topSocketY = L.bodyH + 0.135 * S;
  } else {
    // Tied cinched burlap crown with 6 radial pleated frill lobes
    const cinchCoreGeo = makeSmoothBlob(L.rNeck * 0.94, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 57 });
    const cinchCore = markNamedPart(makeMesh('sack_cinch_core', cinchCoreGeo, matBurlap));
    cinchCore.position.set(0, L.bodyH + 0.038 * S, 0);
    animGroup.add(cinchCore);
    cinchCoreGeo.dispose();

    const frillGeo = makeCurvedPatch(0.115 * S, 0.145 * S, 0.018 * S, 1.5, -0.9, { segX: 5, segY: 6, oval: 0.35 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.25;
      const frill = makeMesh(`sack_cinch_frill_${i + 1}`, frillGeo, i % 2 === 0 ? matBurlap : matPatch);
      frill.position.set(Math.sin(a) * L.rNeck * 0.78, L.bodyH + 0.062 * S, Math.cos(a) * L.rNeck * 0.78);
      frill.rotation.set(0.36 + (rand() - 0.5) * 0.08, a, (rand() - 0.5) * 0.10);
      animGroup.add(frill);
    }
    frillGeo.dispose();

    topSocketY = L.bodyH + 0.155 * S;
  }

  // Optional leaning companion sack in twin_bundle mode (sum-of-radii spacing + lifted pivot for zero FLOOR_PROP_LIFT)
  if (hasCompanion) {
    const compGroup = markNamedPart(makeGroup('companion_sack_group'));
    const compTilt = -0.20;
    const compLiftY = L.rComp * Math.sin(Math.abs(compTilt)) + 0.004 * S;
    const compX = -(L.rBelly * L.scaleX + L.rComp * 0.88 + 0.015 * S);
    const compZ = 0.05 * S;
    compGroup.position.set(compX, compLiftY, compZ);
    compGroup.rotation.set(0.06, 0.32, compTilt);
    animGroup.add(compGroup);

    const compProfile = [
      [0, 0],
      [L.rComp * 0.78, 0],
      [L.rComp * 0.96, 0.025 * S],
      [L.rComp * 1.02, L.hComp * 0.28],
      [L.rComp * 0.94, L.hComp * 0.56],
      [L.rComp * 0.52, L.hComp * 0.86],
      [L.rComp * 0.44, L.hComp],
      [0, L.hComp]
    ];
    const compGeo = makeLatheProfile(compProfile, 18, [1.02, 1.0, 0.94]);
    const compMesh = markNamedPart(makeMesh('companion_sack_body', compGeo, matPatch));
    compGroup.add(compMesh);
    compGeo.dispose();

    const compRopePts = [];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      compRopePts.push([
        Math.cos(a) * L.rComp * 0.54,
        L.hComp * 0.86,
        Math.sin(a) * L.rComp * 0.50
      ]);
    }
    const compRopeGeo = makeTaperedTube(compRopePts, 0.012 * S, 18, 6, { closed: true, profile: 'round' });
    compGroup.add(makeMesh('companion_sack_rope', compRopeGeo, matRope));
    compRopeGeo.dispose();

    const compFrillGeo = makeCurvedPatch(0.085 * S, 0.105 * S, 0.015 * S, 1.4, -0.8, { segX: 4, segY: 5, oval: 0.35 });
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      const cf = makeMesh(`companion_sack_frill_${i + 1}`, compFrillGeo, matBurlap);
      cf.position.set(Math.sin(a) * L.rComp * 0.36, L.hComp + 0.036 * S, Math.cos(a) * L.rComp * 0.36);
      cf.rotation.set(0.32, a, 0);
      compGroup.add(cf);
    }
    compFrillGeo.dispose();
  }

  // Sculpted wooden grain scoop with brass ferrule & rivets
  if (hasWoodenScoop) {
    const scoopGroup = markNamedPart(makeGroup('wooden_grain_scoop'));

    const bowlGeo = makeRecessedPanel(0.115 * S, 0.062 * S, 0.175 * S, 0.016 * S, 0.044 * S, 0.012 * S, { upAxis: '+y' });
    const bowlMesh = makeMesh('scoop_bowl', bowlGeo, matWood);
    scoopGroup.add(bowlMesh);
    bowlGeo.dispose();

    const handleProfile = [
      [0, 0],
      [0.014 * S, 0],
      [0.016 * S, 0.04 * S],
      [0.013 * S, 0.09 * S],
      [0.019 * S, 0.145 * S],
      [0.014 * S, 0.165 * S],
      [0, 0.172 * S]
    ];
    const handleGeo = makeLatheProfile(handleProfile, 12);
    const handleMesh = makeMesh('scoop_handle', handleGeo, matWood);
    handleMesh.rotation.x = -Math.PI * 0.5;
    handleMesh.position.set(0, 0.008 * S, -0.082 * S);
    scoopGroup.add(handleMesh);
    handleGeo.dispose();

    const ferruleProfile = [
      [0, 0],
      [0.019 * S, 0],
      [0.020 * S, 0.024 * S],
      [0, 0.024 * S]
    ];
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile(ferruleProfile, 12));
    const ferruleMesh = makeMesh('scoop_ferrule', ferruleGeo, matBrass);
    ferruleMesh.rotation.x = -Math.PI * 0.5;
    ferruleMesh.position.set(0, 0.008 * S, -0.076 * S);
    scoopGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const scoopRivetGeo = new THREE.SphereGeometry(0.005 * S, 6, 6);
    for (const sx of [-1, 1]) {
      const rv = makeMesh(`scoop_rivet_${sx > 0 ? 'l' : 'r'}`, scoopRivetGeo, matBrass);
      rv.position.set(sx * 0.018 * S, 0.008 * S, -0.088 * S);
      scoopGroup.add(rv);
    }
    scoopRivetGeo.dispose();

    if (isOpenTop) {
      scoopGroup.position.set(-0.045 * S, L.bodyH + 0.055 * S, 0.025 * S);
      scoopGroup.rotation.set(-0.46, -0.52, -0.18);
    } else {
      const tuckX = -(evalSackRadiusAtY(L.neckY) * L.scaleX + 0.026 * S);
      scoopGroup.position.set(tuckX, L.neckY - 0.04 * S, 0.02 * S);
      scoopGroup.rotation.set(1.22, 0.14, 0.34);
    }
    animGroup.add(scoopGroup);
  }

  addSocket('interior_socket', animGroup, [0, L.bodyH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'tool', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_grain_sack_body',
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
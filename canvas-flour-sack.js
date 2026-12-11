// Asset: canvas_flour_sack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted plump milled-flour canvas sack with cinched twine or rolled-open scoop mouth,
// vintage wheat-mill front stencil, stitched back patch, and optional duckboard pallet + spice pouch.

export const meta = {
  id: 'canvas_flour_sack',
  name: 'Canvas Flour Sack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_ingredient', 'breakable_container', 'customizable_colorway'],
  sceneTags: ['flour', 'sack', 'canvas', 'baking', 'mill', 'grain', 'crafting', 'resource', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown or rolled mouth of the flour sack for stacking small pouches or utensils',
    slot_1: 'Front-right floor or pallet anchor beside the sack for scoops, bowls, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_burlap',
      options: ['natural_burlap', 'bleached_bakery', 'royal_mill']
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
    mouthStyle: {
      type: 'select',
      group: 'structure',
      default: 'cinched_twine',
      options: ['cinched_twine', 'rolled_open']
    },
    hasSideDetails: {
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
      label: 'Natural Burlap Flour Sack',
      values: { colorway: 'natural_burlap', accentColor: '', sackFullness: 1.0, mouthStyle: 'cinched_twine', hasSideDetails: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bakery Sack',
      values: { colorway: 'bleached_bakery', accentColor: '', sackFullness: 0.82, mouthStyle: 'cinched_twine', hasSideDetails: false, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Royal Mill Open Sack',
      values: { colorway: 'royal_mill', accentColor: '', sackFullness: 1.20, mouthStyle: 'rolled_open', hasSideDetails: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Hearth-Sealed Mill Sack',
      values: { colorway: 'royal_mill', accentColor: '#FF9E2C', sackFullness: 1.04, mouthStyle: 'rolled_open', hasSideDetails: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Scooped Linen Sack',
      values: { colorway: 'bleached_bakery', accentColor: '#C93B4B', sackFullness: 0.92, mouthStyle: 'rolled_open', hasSideDetails: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_grain_barrel',
    'stone_mill_grinder',
    'woven_wheat_basket',
    'rustic_bakers_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeTaperedTube,
    makeLatheProfile, makeBeveledExtrude, makeCurvedPatch, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_burlap', 'bleached_bakery', 'royal_mill'], 'natural_burlap');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sackFullness = clamp(options.sackFullness, 0.78, 1.22, 1.0);
  const mouthStyle = pick(options.mouthStyle, ['cinched_twine', 'rolled_open'], 'cinched_twine');
  const hasSideDetails = options.hasSideDetails !== undefined ? Boolean(options.hasSideDetails) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, sackFullness, mouthStyle, hasSideDetails, nightMode, scale: scaleVal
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
    natural_burlap:  { canvas: '#CBB188', patch: '#B5966B', twine: '#8C6A42', wood: '#9C6B3F', brass: '#D4A24C', seal: '#C93B4B', ink: '#5C3A21' },
    bleached_bakery: { canvas: '#E8DEC8', patch: '#D4C3A3', twine: '#9A784E', wood: '#A8784A', brass: '#CFA052', seal: '#2F6FD6', ink: '#3B4C66' },
    royal_mill:      { canvas: '#D8C5A0', patch: '#B89B6E', twine: '#7B5A36', wood: '#7D512C', brass: '#E2B24A', seal: '#B83244', ink: '#4A2B18' }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_burlap;
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const runnerH = 0.032 * S;
  const slatH = 0.020 * S;
  const palletH = hasSideDetails ? (runnerH + slatH) : 0;
  const baseY = palletH;
  const sackW = 0.48 * sackFullness * S;
  const sackD = 0.36 * sackFullness * S;
  const sackH = (mouthStyle === 'rolled_open' ? 0.54 : 0.64) * (0.90 + 0.10 * sackFullness) * S;
  const rBellyX = sackW * 0.50;
  const rBellyZ = sackD * 0.50;
  const rNeckX = rBellyX * (mouthStyle === 'rolled_open' ? 0.78 : 0.33);
  const rNeckZ = rBellyZ * (mouthStyle === 'rolled_open' ? 0.78 : 0.33);
  const neckY = baseY + sackH * (mouthStyle === 'rolled_open' ? 0.94 : 0.85);
  const crownTopY = baseY + sackH + (mouthStyle === 'rolled_open' ? 0.075 * S : 0.145 * S);
  const palletW = sackW * 1.46;
  const palletD = sackD * 1.56;
  const rPouch = 0.088 * S;
  const pouchX = rBellyX + rPouch + 0.016 * S;
  const pouchZ = rBellyZ * 0.52;

  const L = strictLayout({
    S, runnerH, slatH, palletH, baseY, sackW, sackD, sackH,
    rBellyX, rBellyZ, rNeckX, rNeckZ, neckY, crownTopY,
    palletW, palletD, rPouch, pouchX, pouchZ,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matCanvas = makeMat('mat_sack_canvas', 'primary_surface', {
    color: pal.canvas, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.42,
    aoMode: 'warm', aoAxis: 'y', aoBottom: 0.62, aoTop: 1.04
  });
  const matPatch = makeMat('mat_sack_patch', 'cloth_accent', {
    color: pal.patch, roughness: 0.85, metalness: 0.01,
    microTexture: true, microKind: 'cloth', normalScale: 0.35,
    aoMode: 'warm'
  });
  const matTwine = makeMat('mat_sack_twine', 'secondary_trim', {
    color: pal.twine, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.50,
    aoMode: 'warm'
  });
  const matFlour = makeMat('mat_milled_flour', 'stone_mineral', {
    color: '#FBF6EC', roughness: 0.92, metalness: 0.0,
    aoMode: 'warm', aoAxis: 'radial_y', aoBottom: 0.82, aoTop: 1.04
  });
  const matWood = makeMat('mat_mill_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', normalScale: 0.40,
    aoMode: 'warm'
  });
  const matBrass = makeMat('mat_mill_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCavity = makeMat('mat_sack_cavity', 'secondary_trim', {
    color: '#4E3B28', roughness: 0.92, metalness: 0.0
  });
  const matWaxSeal = makeMat('mat_wax_seal', 'emissive_core', {
    color: sealHex, roughness: 0.16, metalness: 0.12,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.12,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_burlap;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_sack_canvas) matByName.mat_sack_canvas.color.set(p.canvas);
    if (matByName.mat_sack_patch) matByName.mat_sack_patch.color.set(p.patch);
    if (matByName.mat_sack_twine) matByName.mat_sack_twine.color.set(p.twine);
    if (matByName.mat_mill_wood) matByName.mat_mill_wood.color.set(p.wood);
    if (matByName.mat_mill_brass) matByName.mat_mill_brass.color.set(p.brass);
    if (matByName.mat_wax_seal) {
      matByName.mat_wax_seal.color.set(sHex);
      setDayEmissive(matByName.mat_wax_seal, sHex, 0.12);
      setNightEmissive(matByName.mat_wax_seal, sHex, 1.25);
    }
  });

  const makePillowProfile = (nPts, squirclePow, pleatCount, pleatAmp) => {
    const pts = [];
    for (let i = 0; i < nPts; i++) {
      const a = (i / nPts) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const sq = Math.pow(Math.abs(ca), squirclePow) + Math.pow(Math.abs(sa), squirclePow);
      const rSq = Math.pow(sq, -1 / squirclePow);
      const rPleat = 1 + pleatAmp * Math.cos(a * pleatCount);
      pts.push([ca * rSq * rPleat, sa * rSq * rPleat]);
    }
    return pts;
  };

  const ringPts = lodSeg(20, 14);
  const sackPath = [
    [0, L.baseY, 0],
    [0.004 * S, L.baseY + L.sackH * 0.24, 0.012 * S],
    [-0.005 * S, L.baseY + L.sackH * 0.56, 0.006 * S],
    [0.006 * S, L.baseY + L.sackH * 0.84, -0.006 * S],
    [0.008 * S, L.baseY + L.sackH, -0.008 * S]
  ];
  const sackStations = mouthStyle === 'rolled_open'
    ? [
      { t: 0.00, profile: makePillowProfile(ringPts, 2.35, 4, 0.012), scaleX: L.rBellyX * 0.86, scaleY: L.rBellyZ * 0.86 },
      { t: 0.14, profile: makePillowProfile(ringPts, 2.45, 4, 0.018), scaleX: L.rBellyX * 1.04, scaleY: L.rBellyZ * 1.04 },
      { t: 0.44, profile: makePillowProfile(ringPts, 2.35, 5, 0.016), scaleX: L.rBellyX * 1.00, scaleY: L.rBellyZ * 0.98 },
      { t: 0.76, profile: makePillowProfile(ringPts, 2.20, 5, 0.020), scaleX: L.rBellyX * 0.88, scaleY: L.rBellyZ * 0.86 },
      { t: 0.94, profile: makePillowProfile(ringPts, 2.10, 6, 0.022), scaleX: L.rNeckX * 1.02, scaleY: L.rNeckZ * 1.02 },
      { t: 1.00, profile: makePillowProfile(ringPts, 2.05, 6, 0.018), scaleX: L.rNeckX * 0.96, scaleY: L.rNeckZ * 0.96 }
    ]
    : [
      { t: 0.00, profile: makePillowProfile(ringPts, 2.40, 4, 0.012), scaleX: L.rBellyX * 0.86, scaleY: L.rBellyZ * 0.86 },
      { t: 0.14, profile: makePillowProfile(ringPts, 2.50, 4, 0.020), scaleX: L.rBellyX * 1.05, scaleY: L.rBellyZ * 1.05 },
      { t: 0.46, profile: makePillowProfile(ringPts, 2.35, 5, 0.018), scaleX: L.rBellyX * 0.99, scaleY: L.rBellyZ * 0.96 },
      { t: 0.74, profile: makePillowProfile(ringPts, 2.15, 6, 0.028), scaleX: L.rBellyX * 0.72, scaleY: L.rBellyZ * 0.70 },
      { t: 0.92, profile: makePillowProfile(ringPts, 2.00, 6, 0.045), scaleX: L.rNeckX * 1.04, scaleY: L.rNeckZ * 1.04 },
      { t: 1.00, profile: makePillowProfile(ringPts, 2.00, 6, 0.052), scaleX: L.rNeckX * 0.94, scaleY: L.rNeckZ * 0.94 }
    ];

  const sackBodyGeo = makeLoftSurface(sackPath, sackStations, {
    tubularSeg: lodSeg(18, 12),
    radialSeg: ringPts,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const sackBody = markNamedPart(makeMesh('sack_body', sackBodyGeo, matCanvas));
  animGroup.add(sackBody);
  sackBodyGeo.dispose();

  const earGeo = makeSmoothBlob(0.064 * S, {
    wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.6, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.88, seed: 11
  });
  for (const sx of [-1, 1]) {
    const ear = markNamedPart(makeMesh(`sack_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matCanvas));
    ear.position.set(sx * (L.rBellyX * 0.88), L.baseY + 0.056 * S, 0.008 * S);
    ear.rotation.set(0.06 * sx, 0.14 * sx, -0.34 * sx);
    animGroup.add(ear);

    const seamPts = [
      [sx * (L.rBellyX * 0.95), L.baseY + 0.07 * S, 0.006 * S],
      [sx * (L.rBellyX * 1.03), L.baseY + L.sackH * 0.26, 0.010 * S],
      [sx * (L.rBellyX * 0.98), L.baseY + L.sackH * 0.54, 0.004 * S],
      [sx * (L.rBellyX * (mouthStyle === 'rolled_open' ? 0.86 : 0.70)), L.baseY + L.sackH * 0.78, -0.004 * S]
    ];
    const seamGeo = makeTaperedTube(seamPts, [0.009 * S, 0.011 * S, 0.010 * S, 0.008 * S], lodSeg(10, 8), 6, {
      profile: 'd_trim', normalHint: [sx, 0, 0]
    });
    const seam = makeMesh(`sack_seam_${sx > 0 ? 'l' : 'r'}`, seamGeo, matTwine);
    animGroup.add(seam);
    seamGeo.dispose();
  }
  earGeo.dispose();

  const backPatchGeo = makeCurvedPatch(0.11 * S, 0.092 * S, 0.008 * S, 1.8 / S, 0.9 / S, { segX: 6, segY: 5, oval: 0.18 });
  const backPatch = markNamedPart(makeMesh('sack_back_patch', backPatchGeo, matPatch));
  backPatch.position.set(-L.rBellyX * 0.24, L.baseY + L.sackH * 0.50, -L.rBellyZ * 0.95);
  backPatch.rotation.set(-0.06, Math.PI + 0.18, 0.08);
  animGroup.add(backPatch);
  backPatchGeo.dispose();

  const stitchGeo = makeRoundedBox(0.020 * S, 0.0045 * S, 0.006 * S, 0.0018 * S, 1, 2.4);
  for (const [si, sx, sy, rotZ] of [[1, -0.046, 0.036, 0.52], [2, 0.046, 0.036, -0.52], [3, -0.046, -0.036, -0.52], [4, 0.046, -0.036, 0.52]]) {
    const st = makeMesh(`sack_back_stitch_${si}`, stitchGeo, matTwine, false);
    st.position.set(sx * S, sy * S, 0.005 * S);
    st.rotation.z = rotZ;
    backPatch.add(st);
  }
  stitchGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_flour_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.fillStyle = pal.ink;
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    ctx2d.strokeStyle = sealHex;
    ctx2d.fillStyle = sealHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 48);
    ctx2d.lineTo(w * 0.5, 118);
    ctx2d.stroke();
    for (let k = 0; k < 4; k++) {
      const gy = 58 + k * 14;
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5 - 16, gy, 11, 5, -0.5, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5 + 16, gy, 11, 5, 0.5, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = pal.ink;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.fillText('FINEST MILL', w * 0.5, 146, w - 72);
    ctx2d.font = 'bold 38px Georgia, serif';
    ctx2d.fillText('FLOUR', w * 0.5, 184, w - 72);
    ctx2d.fillStyle = sealHex;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('STONE GROUND · 25 KG', w * 0.5, 218, w - 72);
  }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0, transparent: true });

  mountSurfaceDecal('sack_front_stencil', sackBody, matStencilDecal, [L.sackW * 0.54, L.sackH * 0.44], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (mouthStyle === 'cinched_twine') {
    const neckCx = 0.007 * S;
    const neckCz = -0.007 * S;
    const coilSegs = lodSeg(16, 12);
    for (let c = 0; c < 3; c++) {
      const cy = L.neckY + (c - 1) * 0.015 * S;
      const rCx = L.rNeckX * (1.06 + (c === 1 ? 0.04 : 0));
      const rCz = L.rNeckZ * (1.06 + (c === 1 ? 0.04 : 0));
      const cPts = [];
      for (let i = 0; i < coilSegs; i++) {
        const a = (i / coilSegs) * Math.PI * 2;
        cPts.push([
          neckCx + Math.cos(a) * rCx,
          cy + Math.sin(a * 2 + c) * 0.003 * S,
          neckCz + Math.sin(a) * rCz
        ]);
      }
      const coilGeo = makeTaperedTube(cPts, 0.0095 * S, coilSegs, 7, { closed: true, profile: 'round' });
      const coil = makeMesh(`sack_twine_coil_${c + 1}`, coilGeo, matTwine);
      animGroup.add(coil);
      coilGeo.dispose();
    }

    const knotPos = [neckCx + 0.012 * S, L.neckY, neckCz + L.rNeckZ * 1.09];
    const knotGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.0, scaleX: 1.25, scaleY: 0.92, scaleZ: 0.95, seed: 19 });
    const knotMesh = markNamedPart(makeMesh('sack_twine_knot', knotGeo, matTwine));
    knotMesh.position.set(knotPos[0], knotPos[1], knotPos[2]);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const tail1Pts = [
      knotPos,
      [knotPos[0] + 0.042 * S, knotPos[1] - 0.036 * S, knotPos[2] + 0.036 * S],
      [knotPos[0] + 0.068 * S, knotPos[1] - 0.105 * S, knotPos[2] + 0.056 * S],
      [knotPos[0] + 0.074 * S, knotPos[1] - 0.165 * S, knotPos[2] + 0.062 * S]
    ];
    const tail2Pts = [
      knotPos,
      [knotPos[0] - 0.034 * S, knotPos[1] - 0.042 * S, knotPos[2] + 0.034 * S],
      [knotPos[0] - 0.052 * S, knotPos[1] - 0.112 * S, knotPos[2] + 0.054 * S],
      [knotPos[0] - 0.044 * S, knotPos[1] - 0.158 * S, knotPos[2] + 0.058 * S]
    ];
    for (const [ti, tPts] of [[1, tail1Pts], [2, tail2Pts]]) {
      const tGeo = makeTaperedTube(tPts, [0.009 * S, 0.008 * S, 0.007 * S, 0.006 * S], 10, 6, { profile: 'round' });
      animGroup.add(makeMesh(`sack_twine_tail_${ti}`, tGeo, matTwine));
      tGeo.dispose();
    }

    const crownPts = [
      [neckCx, L.neckY + 0.006 * S, neckCz],
      [neckCx + 0.004 * S, L.neckY + 0.065 * S, neckCz - 0.004 * S],
      [neckCx + 0.008 * S, L.crownTopY, neckCz - 0.006 * S]
    ];
    const crownStations = [
      { t: 0.0, profile: makePillowProfile(ringPts, 2.0, 6, 0.08), scaleX: L.rNeckX * 0.98, scaleY: L.rNeckZ * 0.98 },
      { t: 0.55, profile: makePillowProfile(ringPts, 1.9, 6, 0.14), scaleX: L.rNeckX * 1.48, scaleY: L.rNeckZ * 1.38 },
      { t: 1.0, profile: makePillowProfile(ringPts, 1.85, 6, 0.18), scaleX: L.rNeckX * 1.72, scaleY: L.rNeckZ * 1.56 }
    ];
    const crownGeo = makeLoftSurface(crownPts, crownStations, {
      tubularSeg: 10, radialSeg: ringPts, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const crownMesh = markNamedPart(makeMesh('sack_ruffle_crown', crownGeo, matCanvas));
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const recessGeo = makeLatheProfile([
      [0, 0],
      [L.rNeckX * 0.85, 0.006 * S],
      [L.rNeckX * 1.12, 0.018 * S],
      [0, 0.014 * S]
    ], 14, [1, 1, L.rNeckZ / Math.max(0.01, L.rNeckX)]);
    const recessMesh = makeMesh('sack_crown_recess', recessGeo, matCavity, false);
    recessMesh.position.set(neckCx + 0.008 * S, L.crownTopY - 0.008 * S, neckCz - 0.006 * S);
    animGroup.add(recessMesh);
    recessGeo.dispose();

    const tagRing = makeMesh('sack_tag_ring', new THREE.TorusGeometry(0.015 * S, 0.004 * S, 6, 12), matBrass, false);
    tagRing.position.set(knotPos[0] + 0.026 * S, knotPos[1] - 0.022 * S, knotPos[2] + 0.020 * S);
    tagRing.rotation.set(0.25, 0.35, 0);
    animGroup.add(tagRing);

    const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.032 * S, 0.044 * S], [0.032 * S, 0.044 * S], [0.038 * S, -0.046 * S], [0, -0.062 * S], [-0.038 * S, -0.046 * S]],
      0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const tagMesh = markNamedPart(makeMesh('sack_mill_tag', tagGeo, matWood));
    tagMesh.position.set(knotPos[0] + 0.038 * S, knotPos[1] - 0.072 * S, knotPos[2] + 0.034 * S);
    tagMesh.rotation.set(-0.22, 0.32, 0.14);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const sealGeo = makeLatheProfile([
      [0, -0.005 * S], [0.020 * S, -0.005 * S], [0.022 * S, 0.003 * S], [0.014 * S, 0.007 * S], [0, 0.007 * S]
    ], 12);
    const sealMesh = markNamedPart(makeMesh('sack_wax_seal', sealGeo, matWaxSeal, false));
    sealMesh.rotation.x = Math.PI * 0.5;
    sealMesh.position.set(0, -0.014 * S, 0.008 * S);
    tagMesh.add(sealMesh);
    sealGeo.dispose();
  } else {
    const rimCx = 0.008 * S;
    const rimCz = -0.007 * S;
    const rimY = L.baseY + L.sackH;
    const cuffSegs = lodSeg(20, 14);
    for (const [ci, yOff, rExpand, tubeR, matCuff] of [
      ['outer', -0.012 * S, 1.07, 0.034 * S, matPatch],
      ['inner', 0.006 * S, 0.96, 0.022 * S, matCanvas]
    ]) {
      const cPts = [];
      for (let i = 0; i < cuffSegs; i++) {
        const a = (i / cuffSegs) * Math.PI * 2;
        const wv = 1 + 0.025 * Math.cos(a * 5);
        cPts.push([
          rimCx + Math.cos(a) * L.rNeckX * rExpand * wv,
          rimY + yOff + Math.sin(a * 3) * 0.006 * S,
          rimCz + Math.sin(a) * L.rNeckZ * rExpand * wv
        ]);
      }
      const cuffGeo = makeTaperedTube(cPts, tubeR, cuffSegs, 10, { closed: true, profile: 'round' });
      const cuffMesh = markNamedPart(makeMesh(`sack_cuff_${ci}`, cuffGeo, matCuff));
      animGroup.add(cuffMesh);
      cuffGeo.dispose();
    }

    const flourGeo = makeSmoothBlob(L.rNeckX * 0.90, {
      wSeg: 14, hSeg: 10, amp: 0.075, freq: 3.2,
      scaleX: 1.02, scaleY: 0.52, scaleZ: (L.rNeckZ / Math.max(0.01, L.rNeckX)) * 0.98, seed: 29
    });
    const flourMesh = markNamedPart(makeMesh('sack_flour_mound', flourGeo, matFlour));
    flourMesh.position.set(rimCx, rimY + 0.004 * S, rimCz);
    animGroup.add(flourMesh);
    flourGeo.dispose();

    const scoopGroup = new THREE.Group();
    scoopGroup.name = 'wooden_scoop_group';
    scoopGroup.position.set(rimCx + 0.024 * S, rimY + 0.044 * S, rimCz + 0.012 * S);
    scoopGroup.rotation.set(0.24, 0.42, -0.58);
    animGroup.add(scoopGroup);

    const handleGeo = makeLatheProfile([
      [0, 0], [0.013 * S, 0.004 * S], [0.016 * S, 0.022 * S],
      [0.011 * S, 0.072 * S], [0.014 * S, 0.118 * S], [0.010 * S, 0.132 * S], [0, 0.136 * S]
    ], 12);
    const handleMesh = markNamedPart(makeMesh('scoop_handle', handleGeo, matWood));
    handleMesh.position.set(0, 0.024 * S, 0);
    scoopGroup.add(handleMesh);
    handleGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.017 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    const ferruleMesh = makeMesh('scoop_ferrule', ferruleGeo, matBrass);
    ferruleMesh.position.set(0, 0.014 * S, 0);
    scoopGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const bowlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-0.036 * S, 0.014 * S], [-0.044 * S, -0.022 * S], [-0.032 * S, -0.048 * S],
        [0.032 * S, -0.048 * S], [0.044 * S, -0.022 * S], [0.036 * S, 0.014 * S],
        [0.026 * S, 0.010 * S], [0.030 * S, -0.022 * S], [0.022 * S, -0.036 * S],
        [-0.022 * S, -0.036 * S], [-0.030 * S, -0.022 * S], [-0.026 * S, 0.010 * S]
      ],
      0.115 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const bowlMesh = markNamedPart(makeMesh('scoop_bowl', bowlGeo, matWood));
    bowlMesh.position.set(0, -0.042 * S, 0);
    scoopGroup.add(bowlMesh);
    bowlGeo.dispose();

    const scoopFlourGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 3.1, scaleX: 1.0, scaleY: 1.25, scaleZ: 0.72, seed: 37 });
    const scoopFlour = makeMesh('scoop_flour_heap', scoopFlourGeo, matFlour, false);
    scoopFlour.position.set(0, -0.042 * S, 0.010 * S);
    scoopGroup.add(scoopFlour);
    scoopFlourGeo.dispose();

    const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.014 * S, 0.006 * S, 1, 2.8));
    const badgeMesh = markNamedPart(makeMesh('sack_cuff_badge', badgeGeo, matBrass));
    badgeMesh.position.set(rimCx + L.rNeckX * 0.42, rimY - 0.018 * S, rimCz + L.rNeckZ * 1.12);
    badgeMesh.rotation.set(0.10, 0.34, -0.06);
    animGroup.add(badgeMesh);
    badgeGeo.dispose();

    const sealGeo = makeLatheProfile([
      [0, -0.004 * S], [0.018 * S, -0.004 * S], [0.020 * S, 0.003 * S], [0.012 * S, 0.007 * S], [0, 0.007 * S]
    ], 12);
    const sealMesh = markNamedPart(makeMesh('sack_wax_seal', sealGeo, matWaxSeal, false));
    sealMesh.rotation.x = Math.PI * 0.5;
    sealMesh.position.set(0, 0, 0.009 * S);
    badgeMesh.add(sealMesh);
    sealGeo.dispose();
  }

  if (hasSideDetails) {
    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.runnerH, L.palletD * 0.92, 0.007 * S, 1, L.smoothness));
    for (const sx of [-1, 1]) {
      const runner = markNamedPart(makeMesh(`pallet_runner_${sx > 0 ? 'l' : 'r'}`, runnerGeo, matWood));
      runner.position.set(sx * (L.palletW * 0.36), L.runnerH * 0.5, 0);
      animGroup.add(runner);
    }
    runnerGeo.dispose();

    const slatCount = 4;
    const slatD = (L.palletD * 0.84) / slatCount;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palletW, L.slatH, slatD * 0.86, 0.005 * S, 1, L.smoothness));
    for (let i = 0; i < slatCount; i++) {
      const sz = -L.palletD * 0.42 + (i + 0.5) * slatD;
      const slat = makeMesh(`pallet_slat_${i + 1}`, slatGeo, matWood);
      slat.position.set(0, L.runnerH + L.slatH * 0.5, sz);
      slat.rotation.y = (rand() - 0.5) * 0.024;
      animGroup.add(slat);
    }
    slatGeo.dispose();

    const boltGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bolt = makeMesh(`pallet_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass, false);
        bolt.position.set(sx * (L.palletW * 0.36), L.palletH + 0.003 * S, sz * (L.palletD * 0.36));
        bolt.scale.set(1, 0.55, 1);
        animGroup.add(bolt);
      }
    }
    boltGeo.dispose();

    const spillGeo = makeSmoothBlob(0.092 * S, { wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.25, scaleY: 0.18, scaleZ: 0.95, seed: 41 });
    const spillMesh = makeMesh('flour_spill_dusting', spillGeo, matFlour, false);
    spillMesh.position.set(-L.rBellyX * 0.56, L.baseY + 0.008 * S, L.rBellyZ * 0.96);
    animGroup.add(spillMesh);
    spillGeo.dispose();

    const pouchBodyGeo = makeLatheProfile([
      [0, 0],
      [L.rPouch * 0.82, 0.004 * S],
      [L.rPouch * 1.04, 0.055 * S],
      [L.rPouch * 0.92, 0.115 * S],
      [L.rPouch * 0.38, 0.155 * S],
      [L.rPouch * 0.56, 0.195 * S],
      [0, 0.188 * S]
    ], 14, [1.0, 1.0, 0.92]);
    const pouchBody = markNamedPart(makeMesh('companion_spice_pouch', pouchBodyGeo, matPatch));
    pouchBody.position.set(L.pouchX, L.baseY, L.pouchZ);
    pouchBody.rotation.y = -0.35;
    animGroup.add(pouchBody);
    pouchBodyGeo.dispose();

    const pTiePts = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      pTiePts.push([Math.cos(a) * L.rPouch * 0.42, 0.154 * S, Math.sin(a) * L.rPouch * 0.39]);
    }
    const pTieGeo = makeTaperedTube(pTiePts, 0.0065 * S, 12, 6, { closed: true, profile: 'round' });
    const pTie = makeMesh('companion_pouch_twine', pTieGeo, matTwine, false);
    pouchBody.add(pTie);
    pTieGeo.dispose();

    const sidePatchGeo = makeCurvedPatch(0.088 * S, 0.074 * S, 0.007 * S, 2.2 / S, 1.1 / S, { segX: 6, segY: 5, oval: 0.22 });
    const sidePatch = makeMesh('sack_side_patch', sidePatchGeo, matPatch);
    sidePatch.position.set(-L.rBellyX * 0.96, L.baseY + L.sackH * 0.36, 0.012 * S);
    sidePatch.rotation.set(0.04, -Math.PI * 0.5, 0.12);
    animGroup.add(sidePatch);
    sidePatchGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0.008 * S, L.crownTopY, -0.006 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [L.pouchX, L.baseY + (hasSideDetails ? 0.195 * S : 0), L.pouchZ], [0, -0.35, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_flour_sack',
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
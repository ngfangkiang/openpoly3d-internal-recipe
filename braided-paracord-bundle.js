// Asset: braided_paracord_bundle | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Chunky cinched 550 paracord hank with braided coil tiers, cobra whipping collar, leather cinch straps, spec patch, and forged D-carabiner.

export const meta = {
  id: 'braided_paracord_bundle',
  name: 'Braided Paracord Bundle',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'collectible_pickup', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'paracord', 'rope', 'survival', 'bundle', 'crafting', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for carrying or equipping the paracord bundle',
    top_stack: 'Top center of the cinched collar for stacking small camp tools or pouches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_olive',
      options: ['ranger_olive', 'rescue_orange', 'alpine_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bundleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.74,
      step: 0.04
    },
    coilLayers: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasCarabiner: {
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
      label: 'Ranger Olive Hank',
      values: { colorway: 'ranger_olive', accentColor: '', bundleLength: 0.56, coilLayers: 4, hasCarabiner: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Coil',
      values: { colorway: 'alpine_cobalt', accentColor: '', bundleLength: 0.42, coilLayers: 3, hasCarabiner: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition Rescue Bundle',
      values: { colorway: 'rescue_orange', accentColor: '', bundleLength: 0.72, coilLayers: 5, hasCarabiner: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Paracord',
      values: { colorway: 'rescue_orange', accentColor: '#00E5FF', bundleLength: 0.58, coilLayers: 4, hasCarabiner: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heavy Alpine Rigging',
      values: { colorway: 'alpine_cobalt', accentColor: '#FF9E2C', bundleLength: 0.64, coilLayers: 5, hasCarabiner: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camp_brass_lantern',
    'canvas_bedroll_pack',
    'forged_camp_hatchet',
    'wooden_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeTaperedTube,
    makeLatheProfile, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_olive', 'rescue_orange', 'alpine_cobalt'], 'ranger_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bundleLength = clamp(options.bundleLength, 0.42, 0.74, 0.56);
  const coilLayers = clampInt(options.coilLayers, 3, 5, 4);
  const hasCarabiner = options.hasCarabiner !== undefined ? Boolean(options.hasCarabiner) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bundleLength, coilLayers, hasCarabiner, nightMode, scale: scaleVal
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
    ranger_olive:  { cord: '#3B6E4C', braid: '#2C4A36', leather: '#6B4426', brass: '#D4A24C', carabiner: '#3A414A', glow: '#FF9E2C' },
    rescue_orange: { cord: '#D95B26', braid: '#3A414A', leather: '#5A3A22', brass: '#E0B252', carabiner: '#525964', glow: '#00E5FF' },
    alpine_cobalt: { cord: '#2F6FD6', braid: '#1E3C6E', leather: '#784E2C', brass: '#C8CFD8', carabiner: '#C93B4B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const halfLen = bundleLength * 0.5 * S;
  const halfDepth = 0.115 * S;
  const rCord = 0.022 * S;
  const rTracer = 0.011 * S;
  const layerStepY = rCord * 1.56;
  const bundleH = rCord * 2 + (coilLayers - 1) * layerStepY;
  const midY = bundleH * 0.5;
  const rWrap = 0.014 * S;
  const collarHalfW = 0.068 * S;
  const waistRy = midY + rWrap * 0.55;
  const waistRz = halfDepth * 0.66 + rCord * 0.92 + rWrap * 0.35;
  const strapX = collarHalfW + 0.044 * S;
  const strapThick = 0.008 * S;
  const patchW = collarHalfW * 1.65;
  const patchH = Math.min(bundleH * 0.58, 0.088 * S);
  const patchD = 0.016 * S;

  const L = strictLayout({
    S, halfLen, halfDepth, rCord, rTracer, layerStepY, bundleH, midY,
    rWrap, collarHalfW, waistRy, waistRz, strapX, strapThick,
    patchW, patchH, patchD, coilLayers, hasCarabiner
  });

  const matCord = makeMat('mat_paracord_main', 'cloth_accent', {
    color: pal.cord, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket', weathering: roleProfile.weatheringPreset
  });
  const matBraid = makeMat('mat_paracord_braid', 'secondary_trim', {
    color: pal.braid, roughness: 0.80, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_cinch_leather', 'wood_natural', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matCarabiner = makeMat('mat_carabiner_body', 'primary_surface', {
    color: pal.carabiner, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matGlow = makeMat('mat_survival_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_paracord_main) matByName.mat_paracord_main.color.set(p.cord);
    if (matByName.mat_paracord_braid) matByName.mat_paracord_braid.color.set(p.braid);
    if (matByName.mat_cinch_leather) matByName.mat_cinch_leather.color.set(p.leather);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_carabiner_body) matByName.mat_carabiner_body.color.set(p.carabiner);
    if (matByName.mat_survival_glow) {
      matByName.mat_survival_glow.color.set(gHex);
      setDayEmissive(matByName.mat_survival_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_survival_glow, gHex, 1.35);
    }
  });

  const evalPinch = (nx) => 1.0 - 0.34 * Math.exp(-Math.pow(nx / 0.36, 2));

  // Primary stacked paracord coil loops + intertwined braided tracer strands
  const coilSamples = 32;
  for (let i = 0; i < L.coilLayers; i++) {
    const uNorm = L.coilLayers > 1 ? (i / (L.coilLayers - 1)) - 0.5 : 0;
    const yLayer = L.rCord + i * L.layerStepY;
    const lenScale = 1.0 - Math.abs(uNorm) * 0.08;
    const depthScale = 1.0 - Math.abs(uNorm) * 0.06;
    const jitterYaw = (rand() - 0.5) * 0.035;
    const cosJ = Math.cos(jitterYaw);
    const sinJ = Math.sin(jitterYaw);

    const mainPts = [];
    const tracerPts = [];
    for (let k = 0; k < coilSamples; k++) {
      const th = (k / coilSamples) * Math.PI * 2;
      const cx = Math.cos(th);
      const sz = Math.sin(th);
      const pinch = evalPinch(cx);
      const lx = cx * L.halfLen * lenScale;
      const lz = sz * L.halfDepth * depthScale * pinch;
      const rx = lx * cosJ - lz * sinJ;
      const rz = lx * sinJ + lz * cosJ;
      const waveY = Math.sin(th * 8 + i * 1.45) * L.rCord * 0.14;
      mainPts.push([rx, yLayer + waveY, rz]);

      const helixAng = th * 14 + i * 2.1;
      const radialOut = L.rCord * 0.62;
      const tx = rx + cx * Math.cos(helixAng) * radialOut * 0.55;
      const ty = yLayer + waveY + Math.sin(helixAng) * radialOut * 0.72;
      const tz = rz + sz * Math.cos(helixAng) * radialOut * 0.82;
      tracerPts.push([tx, Math.max(L.rTracer * 1.05, ty), tz]);
    }

    const loopGeo = makeTaperedTube(mainPts, L.rCord, 36, 8, { closed: true, profile: 'round' });
    const loopMesh = makeMesh(`paracord_coil_layer_${i + 1}`, loopGeo, i % 2 === 0 ? matCord : matBraid);
    if (i === 0) markNamedPart(loopMesh);
    animGroup.add(loopMesh);
    loopGeo.dispose();

    const tracerGeo = makeTaperedTube(tracerPts, L.rTracer, 40, 6, { closed: true, profile: 'round' });
    const tracerMesh = makeMesh(`paracord_braid_strand_${i + 1}`, tracerGeo, i % 2 === 0 ? matBraid : matCord);
    animGroup.add(tracerMesh);
    tracerGeo.dispose();
  }

  // Center cobra-weave whipping collar cinching the bundle waist
  const wrapCount = 6;
  const wrapSamples = 22;
  for (let w = 0; w < wrapCount; w++) {
    const t = wrapCount > 1 ? (w / (wrapCount - 1)) - 0.5 : 0;
    const xBase = t * L.collarHalfW * 1.82;
    const dirSign = w % 2 === 0 ? 1 : -1;
    const wrapPts = [];
    for (let k = 0; k < wrapSamples; k++) {
      const a = (k / wrapSamples) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const sq = 0.86;
      const sy = Math.sign(sa) * Math.pow(Math.abs(sa), sq) * L.waistRy;
      const sz = Math.sign(ca) * Math.pow(Math.abs(ca), sq) * L.waistRz;
      const xSkew = dirSign * Math.sin(a * 2) * 0.005 * S;
      wrapPts.push([xBase + xSkew, L.midY + sy, sz]);
    }
    const wrapGeo = makeTaperedTube(wrapPts, L.rWrap, 22, 7, { closed: true, profile: 'round' });
    const wrapMesh = makeMesh(`collar_whipping_wrap_${w + 1}`, wrapGeo, w % 2 === 0 ? matBraid : matCord);
    if (w === 0) markNamedPart(wrapMesh);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();
  }

  // Dual leather cinch straps with chunky brass buckles
  const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.044 * S, 0.004 * S, 2, 2.4));
  const bucklePinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const xStrap = sx * L.strapX;
    const pinchS = evalPinch(L.strapX / L.halfLen);
    const strapRz = L.halfDepth * pinchS + L.rCord * 0.96 + L.strapThick * 0.5;
    const strapRy = L.midY + L.strapThick * 0.55;
    const strapPts = [];
    for (let k = 0; k < 20; k++) {
      const a = (k / 20) * Math.PI * 2;
      const sy = Math.sign(Math.sin(a)) * Math.pow(Math.abs(Math.sin(a)), 0.82) * strapRy;
      const sz = Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), 0.82) * strapRz;
      strapPts.push([xStrap, L.midY + sy, sz]);
    }
    const strapGeo = makeTaperedTube(strapPts, L.strapThick, 22, 6, {
      closed: true, profile: 'strap', aspect: 2.3, normalHint: [1, 0, 0]
    });
    animGroup.add(markNamedPart(makeMesh(`cinch_strap_${sideTag}`, strapGeo, matLeather)));
    strapGeo.dispose();

    const buckle = makeMesh(`cinch_buckle_${sideTag}`, buckleFrameGeo, matBrass);
    buckle.position.set(xStrap, L.midY + strapRy + 0.005 * S, 0);
    animGroup.add(buckle);

    const pin = makeMesh(`cinch_buckle_pin_${sideTag}`, bucklePinGeo, matCarabiner);
    pin.position.set(xStrap, L.midY + strapRy + 0.010 * S, 0);
    animGroup.add(pin);

    for (const szSign of [-1, 1]) {
      const rvt = makeMesh(`cinch_rivet_${sideTag}_${szSign > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rvt.position.set(xStrap, L.midY + strapRy * 0.25, szSign * (strapRz + 0.005 * S));
      animGroup.add(rvt);
    }
  }
  buckleFrameGeo.dispose();
  bucklePinGeo.dispose();

  // Front leather spec patch + 256x128 canvas decal
  const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.patchW, L.patchH, L.patchD, 0.006 * S, 2, 2.3));
  const patchMesh = markNamedPart(makeMesh('paracord_spec_patch', patchGeo, matLeather));
  patchMesh.position.set(0, L.midY, L.waistRz + L.rWrap * 0.55);
  animGroup.add(patchMesh);
  patchGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const stud = makeMesh(`patch_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      stud.position.set(
        sx * (L.patchW * 0.42),
        L.midY + sy * (L.patchH * 0.36),
        L.waistRz + L.rWrap * 0.55 + L.patchD * 0.48
      );
      animGroup.add(stud);
    }
  }
  rivetGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_paracord_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8D7B9';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A311A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B1E12';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('550 PARACORD', w * 0.5, h * 0.38, w - 34);
    ctx2d.fillStyle = '#7A4A22';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('30M · 7-STRAND', w * 0.5, h * 0.72, w - 34);
  }, { width: 256, height: 128, roughness: 0.76, metalness: 0.02, transparent: false });

  mountSurfaceDecal('paracord_spec_decal', patchMesh, matSpecDecal, [L.patchW * 0.82, L.patchH * 0.76], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Hero asymmetry: loose cord tail + luminous survival bead + monkey-fist stopper knot on front-right (-X)
  const tailPts = [
    [-L.strapX, L.rCord * 1.15, L.waistRz * 0.92],
    [-L.strapX - 0.035 * S, L.rCord * 0.95, L.waistRz + 0.042 * S],
    [-L.strapX - 0.010 * S, L.rCord * 0.85, L.waistRz + 0.095 * S],
    [-L.strapX + 0.036 * S, L.rCord * 0.90, L.waistRz + 0.118 * S]
  ];
  const tailGeo = makeTaperedTube(tailPts, L.rCord * 0.76, 16, 7, { profile: 'round' });
  animGroup.add(markNamedPart(makeMesh('paracord_tail_lead', tailGeo, matCord)));
  tailGeo.dispose();

  const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S], [0.016 * S, -0.016 * S], [0.022 * S, -0.008 * S],
    [0.019 * S, 0], [0.022 * S, 0.008 * S], [0.016 * S, 0.016 * S], [0, 0.016 * S]
  ], 14));
  const beadMesh = markNamedPart(makeMesh('paracord_glow_bead', beadGeo, matGlow, false));
  beadMesh.position.set(-L.strapX - 0.004 * S, L.rCord * 0.92, L.waistRz + 0.098 * S);
  beadMesh.rotation.set(0, 0.45, Math.PI * 0.5);
  animGroup.add(beadMesh);
  beadGeo.dispose();

  const knotGeo = makeSmoothBlob(0.026 * S, {
    wSeg: 12, hSeg: 10, amp: 0.12, freq: 3.4, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05, seed: 19
  });
  const knotMesh = markNamedPart(makeMesh('paracord_stopper_knot', knotGeo, matBraid));
  knotMesh.position.set(-L.strapX + 0.044 * S, L.rCord * 1.02, L.waistRz + 0.122 * S);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  const agletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.010 * S, 0.024 * S], [0.006 * S, 0.028 * S], [0, 0.028 * S]
  ], 10));
  const agletMesh = makeMesh('paracord_brass_aglet', agletGeo, matBrass);
  agletMesh.position.set(-L.strapX + 0.064 * S, L.rCord * 0.92, L.waistRz + 0.128 * S);
  agletMesh.rotation.set(0, 0.25, -Math.PI * 0.5);
  animGroup.add(agletMesh);
  agletGeo.dispose();

  // Optional forged D-carabiner clipped around the left (+X) paracord bight
  if (L.hasCarabiner) {
    const carabGroup = makeGroup('carabiner_assembly');
    carabGroup.position.set(L.halfLen + 0.012 * S, Math.max(L.midY, 0.072 * S), 0);
    carabGroup.rotation.set(0.18, -0.22, 0);
    animGroup.add(carabGroup);

    const rCarab = 0.010 * S;
    const cSpinePts = [
      [-0.036 * S, 0.044 * S, 0],
      [-0.052 * S, 0.020 * S, 0],
      [-0.052 * S, -0.020 * S, 0],
      [-0.034 * S, -0.046 * S, 0],
      [0.012 * S, -0.052 * S, 0],
      [0.056 * S, -0.036 * S, 0],
      [0.072 * S, 0.0, 0],
      [0.056 * S, 0.038 * S, 0],
      [0.014 * S, 0.050 * S, 0]
    ];
    const spineGeo = makeTaperedTube(cSpinePts, rCarab, 26, 8, { profile: 'round' });
    carabGroup.add(markNamedPart(makeMesh('carabiner_d_spine', spineGeo, matCarabiner)));
    spineGeo.dispose();

    const gateA = [-0.034 * S, 0.043 * S, 0];
    const gateB = [0.015 * S, 0.049 * S, 0];
    carabGroup.add(makeStrutBetween('carabiner_spring_gate', gateA, gateB, rCarab * 0.72, matBrass, {
      embed: 0.008 * S, radialSeg: 8
    }));

    const lockSleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.016 * S], [rCarab * 1.18, -0.016 * S], [rCarab * 1.24, -0.008 * S],
      [rCarab * 1.18, 0], [rCarab * 1.24, 0.008 * S], [rCarab * 1.18, 0.016 * S], [0, 0.016 * S]
    ], 12));
    const lockSleeve = makeMesh('carabiner_lock_sleeve', lockSleeveGeo, matBrass);
    lockSleeve.position.set(-0.010 * S, 0.046 * S, 0);
    lockSleeve.rotation.set(0, 0, Math.PI * 0.5 - 0.12);
    carabGroup.add(lockSleeve);
    lockSleeveGeo.dispose();

    const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5));
    const catchNode = makeMesh('carabiner_nose_catch', catchGeo, matCarabiner);
    catchNode.position.set(0.016 * S, 0.049 * S, 0);
    carabGroup.add(catchNode);
    catchGeo.dispose();

    const pullPts = [
      [0.068 * S, 0.0, 0],
      [0.098 * S, -0.008 * S, 0.016 * S],
      [0.116 * S, -0.016 * S, 0],
      [0.098 * S, -0.008 * S, -0.016 * S]
    ];
    const pullGeo = makeTaperedTube(pullPts, 0.0055 * S, 16, 6, { closed: true, profile: 'round' });
    carabGroup.add(makeMesh('carabiner_glow_lanyard', pullGeo, matGlow, false));
    pullGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.midY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.bundleH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_paracord_bundle',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}
// Asset: bundled_firewood | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy artisan bundled firewood with pyramid-packed round/split logs, perimeter straps, optional carrier harness & embedded camp hatchet.
export const meta = {
  id: 'bundled_firewood',
  name: 'Bundled Firewood',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'crafting_fuel', 'camp_prop', 'customizable_colorway'],
  sceneTags: ['camping', 'firewood', 'logs', 'outdoor', 'survival', 'cozy', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the firewood bundle for stacking small camp gear or tinder',
    carry_grip: 'Upper handle grip point for carrying or hanging the bundle',
    slot_1: 'Front-right strap ring anchor for a camp lantern fob or small accessory'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'birch_camp', 'charred_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    logLength: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.54,
      max: 0.92,
      step: 0.04
    },
    hasCampHatchet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCarrierHarness: {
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
      label: 'Warm Oak Camp Bundle',
      values: { colorway: 'warm_oak', accentColor: '', logLength: 0.72, hasCampHatchet: true, hasCarrierHarness: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Kindling',
      values: { colorway: 'birch_camp', accentColor: '', logLength: 0.56, hasCampHatchet: false, hasCarrierHarness: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Timber Stack',
      values: { colorway: 'warm_oak', accentColor: '#D4A24C', logLength: 0.90, hasCampHatchet: true, hasCarrierHarness: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Campfire Night Bundle',
      values: { colorway: 'charred_cedar', accentColor: '#FF9E2C', logLength: 0.76, hasCampHatchet: true, hasCarrierHarness: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Birch Carrier Sling',
      values: { colorway: 'birch_camp', accentColor: '#3B8C5A', logLength: 0.68, hasCampHatchet: false, hasCarrierHarness: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camp_stone_firepit',
    'brass_camping_lantern',
    'chopping_stump_axe',
    'canvas_camp_tent'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'birch_camp', 'charred_cedar'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const logLength = clamp(options.logLength, 0.54, 0.92, 0.72);
  const hasCampHatchet = options.hasCampHatchet !== undefined ? Boolean(options.hasCampHatchet) : true;
  const hasCarrierHarness = options.hasCarrierHarness !== undefined ? Boolean(options.hasCarrierHarness) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, logLength, hasCampHatchet, hasCarrierHarness, nightMode, scale: scaleVal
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
    warm_oak:      { bark: '#6E4726', heart: '#D9AE7A', strap: '#5A3A22', rope: '#C9A978', brass: '#D4A24C', iron: '#3A414A', tag: '#C93B4B', ember: '#FF9E2C' },
    birch_camp:    { bark: '#DDD6C8', heart: '#E6C69C', strap: '#4E6B48', rope: '#D6BE92', brass: '#C89D52', iron: '#454D57', tag: '#3B8C5A', ember: '#FFB347' },
    charred_cedar: { bark: '#4A3428', heart: '#B87B50', strap: '#3F2B1D', rope: '#A68A64', brass: '#C7923E', iron: '#2F353E', tag: '#B84A39', ember: '#FF6B2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const tagHex = resolveHex(accentColor, pal.tag);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const bundleLen = logLength * S;
  const rLog = 0.064 * S;
  const rowStepY = rLog * Math.sqrt(3) * 0.96;
  const yRow0 = rLog;
  const yRow1 = yRow0 + rowStepY;
  const yRow2 = yRow1 + rowStepY;
  const bundleTopY = yRow2 + rLog;
  const strapX = bundleLen * 0.27;
  const handleY = bundleTopY + 0.115 * S;
  const buckleY = yRow1 + 0.012 * S;
  const buckleZ = 3.24 * rLog;
  const fobY = buckleY - 0.048 * S;
  const fobZ = buckleZ + 0.042 * S;

  const L = strictLayout({
    S, bundleLen, rLog, rowStepY, yRow0, yRow1, yRow2, bundleTopY,
    strapX, handleY, buckleY, buckleZ, fobY, fobZ,
    hasCampHatchet: hasCampHatchet ? 1 : 0,
    hasCarrierHarness: hasCarrierHarness ? 1 : 0
  });

  const matBark = makeMat('mat_log_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matHeart = makeMat('mat_log_heartwood', 'wood_natural', {
    color: pal.heart, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matStrap = makeMat('mat_strap_leather', 'cloth_accent', {
    color: pal.strap, roughness: 0.60, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matRope = makeMat('mat_rope_hemp', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matTagAccent = makeMat('mat_tag_accent', 'secondary_trim', {
    color: tagHex, roughness: 0.52, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_fob_glass', 'glass_clear', {
    color: '#FFF2DC', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.10,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.16,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const tHex = rHex(applied.accentColor, p.tag);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_log_bark) matByName.mat_log_bark.color.set(p.bark);
    if (matByName.mat_log_heartwood) matByName.mat_log_heartwood.color.set(p.heart);
    if (matByName.mat_strap_leather) matByName.mat_strap_leather.color.set(p.strap);
    if (matByName.mat_rope_hemp) matByName.mat_rope_hemp.color.set(p.rope);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_tag_accent) matByName.mat_tag_accent.color.set(tHex);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.16);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.45);
    }
  });

  const matRingDecal = makeCanvasDecal('mat_log_ring_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#E0B984';
    ctx2d.fillRect(0, 0, w, h);
    const ringColors = ['#C4925A', '#B17D47', '#C99862', '#9F6C39', '#BA8852'];
    for (let i = 0; i < 5; i++) {
      ctx2d.strokeStyle = ringColors[i];
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, (i + 1) * (w * 0.082), 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.34, cy - h * 0.14);
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx - w * 0.22, cy + h * 0.26);
    ctx2d.stroke();
  }, { width: 128, height: 128, roughness: 0.74, metalness: 0.02, clipCircle: true });

  const logSpecs = [
    { id: 'r0_0', row: 0, z: -3.06 * L.rLog, y: L.yRow0, split: false, lenScale: 0.99, radScale: 0.99, xShift: -0.012 * S },
    { id: 'r0_1', row: 0, z: -1.02 * L.rLog, y: L.yRow0, split: true,  lenScale: 1.02, radScale: 1.00, xShift:  0.010 * S },
    { id: 'r0_2', row: 0, z:  1.02 * L.rLog, y: L.yRow0, split: false, lenScale: 0.98, radScale: 1.01, xShift: -0.008 * S },
    { id: 'r0_3', row: 0, z:  3.06 * L.rLog, y: L.yRow0, split: false, lenScale: 1.01, radScale: 0.98, xShift:  0.014 * S },
    { id: 'r1_0', row: 1, z: -2.04 * L.rLog, y: L.yRow1, split: true,  lenScale: 0.97, radScale: 0.98, xShift:  0.012 * S },
    { id: 'r1_1', row: 1, z:  0.00 * L.rLog, y: L.yRow1, split: false, lenScale: 1.03, radScale: 1.02, xShift: -0.006 * S },
    { id: 'r1_2', row: 1, z:  2.04 * L.rLog, y: L.yRow1, split: true,  lenScale: 0.99, radScale: 0.99, xShift:  0.015 * S },
    { id: 'r2_0', row: 2, z: -1.02 * L.rLog, y: L.yRow2, split: true,  lenScale: 0.96, radScale: 0.97, xShift: -0.014 * S },
    { id: 'r2_1', row: 2, z:  1.02 * L.rLog, y: L.yRow2, split: false, lenScale: 1.01, radScale: 1.00, xShift:  0.008 * S }
  ];

  const heroEndMeshes = [];
  for (let i = 0; i < logSpecs.length; i++) {
    const spec = logSpecs[i];
    const halfL = L.bundleLen * 0.5 * spec.lenScale;
    const rad = L.rLog * spec.radScale;
    const jitterYaw = (rand() - 0.5) * 0.045;
    const jitterRoll = (rand() - 0.5) * 0.25;

    if (!spec.split) {
      const bumpA = 0.94 + rand() * 0.08;
      const bumpB = 0.95 + rand() * 0.09;
      const logGeo = makeLatheProfile([
        [0, -halfL],
        [rad * 0.92, -halfL],
        [rad * 0.99, -halfL * 0.86],
        [rad * bumpA, -halfL * 0.35],
        [rad * 0.97, 0],
        [rad * bumpB, halfL * 0.38],
        [rad * 0.98, halfL * 0.86],
        [rad * 0.91, halfL],
        [0, halfL]
      ], 12);
      const logMesh = markNamedPart(makeMesh(`firewood_log_${spec.id}`, logGeo, matBark));
      logMesh.rotation.set(jitterRoll, jitterYaw, -Math.PI * 0.5);
      logMesh.position.set(spec.xShift, spec.y, spec.z);
      animGroup.add(logMesh);
      logGeo.dispose();

      const capGeo = makeLatheProfile([
        [0, 0],
        [rad * 0.80, 0],
        [rad * 0.82, 0.005 * S],
        [0, 0.006 * S]
      ], 10);
      for (const sideSign of [-1, 1]) {
        const cap = makeMesh(`log_heart_${spec.id}_${sideSign > 0 ? 'p' : 'n'}`, capGeo, matHeart);
        cap.position.set(spec.xShift + sideSign * (halfL - 0.001 * S), spec.y, spec.z);
        cap.rotation.set(0, jitterYaw, sideSign > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        animGroup.add(cap);
        if (sideSign > 0 && (spec.id === 'r0_3' || spec.id === 'r1_1' || spec.id === 'r2_1')) {
          heroEndMeshes.push({ mesh: cap, diam: rad * 1.48 });
        }
      }
      capGeo.dispose();
    } else {
      const wedgePts = [
        [-rad * 0.88, -rad * 0.72],
        [ rad * 0.88, -rad * 0.72],
        [ rad * 0.96, -rad * 0.10],
        [ rad * 0.56,  rad * 0.72],
        [ 0.00,        rad * 0.94],
        [-rad * 0.62,  rad * 0.68],
        [-rad * 0.94, -rad * 0.06]
      ];
      const splitGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        wedgePts, halfL * 2, 0.009 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }
      ));
      const splitMesh = markNamedPart(makeMesh(`firewood_split_${spec.id}`, splitGeo, matHeart));
      splitMesh.position.set(spec.xShift, spec.y, spec.z);
      splitMesh.rotation.set(spec.row === 2 ? Math.PI * 0.12 : jitterRoll * 0.4, jitterYaw, 0);
      animGroup.add(splitMesh);
      splitGeo.dispose();

      const barkCapGeo = makeBeveledExtrude(
        [
          [-rad * 0.96, -rad * 0.76],
          [ rad * 0.96, -rad * 0.76],
          [ rad * 0.98, -rad * 0.52],
          [-rad * 0.98, -rad * 0.52]
        ],
        halfL * 1.94, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
      );
      const barkCap = makeMesh(`split_bark_${spec.id}`, barkCapGeo, matBark);
      barkCap.position.set(spec.xShift, spec.y, spec.z);
      barkCap.rotation.copy(splitMesh.rotation);
      animGroup.add(barkCap);
      barkCapGeo.dispose();
    }
  }

  for (let h = 0; h < heroEndMeshes.length; h++) {
    const entry = heroEndMeshes[h];
    mountSurfaceDecal(`log_end_ring_${h + 1}`, entry.mesh, matRingDecal, [entry.diam, entry.diam], {
      face: '+x',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }

  const strapLoopPts = [
    [0, 0.14 * L.rLog, -3.72 * L.rLog],
    [0, 0.08 * L.rLog,  0.00],
    [0, 0.14 * L.rLog,  3.72 * L.rLog],
    [0, 1.05 * L.rLog,  4.22 * L.rLog],
    [0, 2.82 * L.rLog,  3.18 * L.rLog],
    [0, 4.62 * L.rLog,  2.14 * L.rLog],
    [0, 5.44 * L.rLog,  1.10 * L.rLog],
    [0, 5.50 * L.rLog,  0.00],
    [0, 5.44 * L.rLog, -1.10 * L.rLog],
    [0, 4.62 * L.rLog, -2.14 * L.rLog],
    [0, 2.82 * L.rLog, -3.18 * L.rLog],
    [0, 1.05 * L.rLog, -4.22 * L.rLog]
  ];

  const bindMat = hasCarrierHarness ? matStrap : matRope;
  const strapGeo = makeTaperedTube(
    strapLoopPts,
    hasCarrierHarness ? 0.022 * S : 0.015 * S,
    40,
    8,
    hasCarrierHarness
      ? { closed: true, profile: 'strap', aspect: 0.32, widthHint: [1, 0, 0] }
      : { closed: true, profile: 'round' }
  );
  const buckleFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, -0.032 * S], [0.026 * S, -0.032 * S], [0.026 * S, 0.032 * S], [-0.026 * S, 0.032 * S]],
    0.014 * S, 0.004 * S,
    {
      axis: 'z',
      cornerRadius: 0.006 * S,
      bevelSegments: 1,
      holes: [[[-0.014 * S, -0.019 * S], [0.014 * S, -0.019 * S], [0.014 * S, 0.019 * S], [-0.014 * S, 0.019 * S]]]
    }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sideTag of ['l', 'r']) {
    const sx = sideTag === 'l' ? -1 : 1;
    const strap = markNamedPart(makeMesh(`bundle_binding_${sideTag}`, strapGeo, bindMat));
    strap.position.set(sx * L.strapX, 0, 0);
    animGroup.add(strap);

    if (hasCarrierHarness) {
      const buckle = markNamedPart(makeMesh(`strap_buckle_${sideTag}`, buckleFrameGeo, matBrass));
      buckle.position.set(sx * L.strapX, L.buckleY, L.buckleZ);
      buckle.rotation.set(-0.52, 0, 0);
      animGroup.add(buckle);

      const pinGeo = makeRoundedBox(0.006 * S, 0.044 * S, 0.008 * S, 0.002 * S, 1, 2.4);
      const pin = makeMesh(`strap_pin_${sideTag}`, pinGeo, matBrass);
      pin.position.set(sx * L.strapX, L.buckleY, L.buckleZ + 0.005 * S);
      pin.rotation.set(-0.52, 0, 0);
      animGroup.add(pin);
      pinGeo.dispose();

      for (const rz of [-1, 1]) {
        const rivet = makeMesh(`strap_rivet_${sideTag}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rivet.position.set(sx * L.strapX, 5.48 * L.rLog, rz * 0.62 * L.rLog);
        animGroup.add(rivet);
      }
    } else {
      const knotGeo = makeRoundedBox(0.036 * S, 0.030 * S, 0.030 * S, 0.010 * S, 2, 2.3);
      const knot = makeMesh(`rope_knot_${sideTag}`, knotGeo, matRope);
      knot.position.set(sx * L.strapX, L.buckleY, L.buckleZ);
      knot.rotation.set(0.2, sx * 0.25, 0.15);
      animGroup.add(knot);
      knotGeo.dispose();

      const tailGeo = makeTaperedTube([
        [0, 0, 0],
        [sx * 0.018 * S, -0.045 * S, 0.022 * S],
        [sx * 0.030 * S, -0.095 * S, 0.036 * S]
      ], [0.012 * S, 0.010 * S, 0.008 * S], 10, 6);
      const tail = makeMesh(`rope_tail_${sideTag}`, tailGeo, matRope);
      tail.position.set(sx * L.strapX, L.buckleY, L.buckleZ);
      animGroup.add(tail);
      tailGeo.dispose();
    }
  }
  strapGeo.dispose();
  buckleFrameGeo.dispose();
  rivetGeo.dispose();

  if (hasCarrierHarness) {
    const rHandle = 0.021 * S;
    const halfSpan = L.strapX + 0.032 * S;
    const handleGeo = makeLatheProfile([
      [0, -halfSpan],
      [rHandle * 0.82, -halfSpan],
      [rHandle * 1.12, -halfSpan * 0.86],
      [rHandle * 0.94, -halfSpan * 0.65],
      [rHandle * 1.06, 0],
      [rHandle * 0.94, halfSpan * 0.65],
      [rHandle * 1.12, halfSpan * 0.86],
      [rHandle * 0.82, halfSpan],
      [0, halfSpan]
    ], 12);
    const handleMesh = markNamedPart(makeMesh('carrier_wood_handle', handleGeo, matHeart));
    handleMesh.rotation.z = -Math.PI * 0.5;
    handleMesh.position.set(0, L.handleY, 0);
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const dRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 14);
    for (const sideTag of ['l', 'r']) {
      const sx = sideTag === 'l' ? -1 : 1;
      const riserGeo = makeTaperedTube([
        [0, 5.42 * L.rLog, -0.010 * S],
        [0, 5.42 * L.rLog + 0.055 * S, 0],
        [0, L.handleY - 0.016 * S, 0]
      ], 0.017 * S, 10, 8, { profile: 'strap', aspect: 0.34, widthHint: [1, 0, 0] });
      const riser = makeMesh(`carrier_riser_${sideTag}`, riserGeo, matStrap);
      riser.position.set(sx * L.strapX, 0, 0);
      animGroup.add(riser);
      riserGeo.dispose();

      const dRing = makeMesh(`carrier_dring_${sideTag}`, dRingGeo, matBrass);
      dRing.rotation.y = Math.PI * 0.5;
      dRing.position.set(sx * L.strapX, L.handleY - 0.004 * S, 0);
      animGroup.add(dRing);
    }
    dRingGeo.dispose();

    const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.044 * S, 0.036 * S], [0.044 * S, 0.036 * S], [0.044 * S, -0.022 * S], [0, -0.044 * S], [-0.044 * S, -0.022 * S]],
      0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const tagMesh = markNamedPart(makeMesh('camp_wood_tag', tagGeo, matTagAccent));
    tagMesh.position.set(-L.strapX, L.buckleY - 0.052 * S, L.buckleZ + 0.030 * S);
    tagMesh.rotation.set(-0.34, 0.08, -0.06);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_camp_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#2E6F40';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.16);
      ctx2d.lineTo(w * 0.64, h * 0.44);
      ctx2d.lineTo(w * 0.36, h * 0.44);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#3A281A';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('DRY OAK', w * 0.5, h * 0.74, w - 40);
    }, { width: 256, height: 192, roughness: 0.55, metalness: 0.02 });

    mountSurfaceDecal('camp_tag_label', tagMesh, matTagDecal, [0.072 * S, 0.054 * S], {
      face: '+z',
      offsetUV: [0, 0.004 * S],
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const rFob = 0.024 * S;
    const fobCapGeo = makeLatheProfile([
      [0, 0],
      [rFob * 1.04, 0],
      [rFob * 0.96, 0.012 * S],
      [rFob * 0.42, 0.022 * S],
      [0, 0.024 * S]
    ], 12);
    const fobCap = markNamedPart(makeMesh('ember_fob_cap', fobCapGeo, matBrass));
    fobCap.position.set(L.strapX, L.fobY + 0.022 * S, L.fobZ);
    animGroup.add(fobCap);

    const fobBase = makeMesh('ember_fob_base', fobCapGeo, matBrass);
    fobBase.rotation.x = Math.PI;
    fobBase.position.set(L.strapX, L.fobY - 0.022 * S, L.fobZ);
    animGroup.add(fobBase);
    fobCapGeo.dispose();

    const fobGlassGeo = makeLatheProfile([
      [rFob * 0.88, -0.024 * S],
      [rFob * 0.94, 0],
      [rFob * 0.88, 0.024 * S]
    ], 12);
    const fobGlass = makeMesh('ember_fob_glass', fobGlassGeo, matGlass, false);
    fobGlass.position.set(L.strapX, L.fobY, L.fobZ);
    animGroup.add(fobGlass);
    fobGlassGeo.dispose();

    const emberCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rFob * 0.56, 0)));
    const emberCore = markNamedPart(makeMesh('ember_fob_core', emberCoreGeo, matEmber, false));
    emberCore.position.set(L.strapX, L.fobY, L.fobZ);
    animGroup.add(emberCore);
    emberCoreGeo.dispose();

    const fobLinkGeo = new THREE.TorusGeometry(0.012 * S, 0.0035 * S, 6, 10);
    const fobLink = makeMesh('ember_fob_link', fobLinkGeo, matBrass);
    fobLink.position.set(L.strapX, L.fobY + 0.048 * S, L.fobZ - 0.006 * S);
    animGroup.add(fobLink);
    fobLinkGeo.dispose();
  }

  if (hasCampHatchet) {
    const hatchetGroup = new THREE.Group();
    hatchetGroup.name = 'camp_hatchet_assembly';
    hatchetGroup.position.set(L.bundleLen * 0.36, L.yRow2 + L.rLog * 0.72, 0.92 * L.rLog);
    hatchetGroup.rotation.set(0.10, -0.22, -0.26);
    animGroup.add(hatchetGroup);

    const headPts = [
      [-0.032 * S, -0.030 * S],
      [ 0.030 * S, -0.034 * S],
      [ 0.044 * S,  0.002 * S],
      [ 0.036 * S,  0.056 * S],
      [ 0.004 * S,  0.068 * S],
      [-0.038 * S,  0.048 * S]
    ];
    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      headPts, 0.028 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }
    ));
    const headMesh = markNamedPart(makeMesh('hatchet_head', headGeo, matIron));
    headMesh.position.set(0, 0.010 * S, 0);
    hatchetGroup.add(headMesh);
    headGeo.dispose();

    const collarGeo = makeRoundedBox(0.038 * S, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.6);
    const collarMesh = makeMesh('hatchet_collar', collarGeo, matBrass);
    collarMesh.position.set(0.006 * S, 0.060 * S, 0);
    hatchetGroup.add(collarMesh);
    collarGeo.dispose();

    const haftGeo = makeTaperedTube([
      [0.004 * S,  0.024 * S, 0],
      [0.010 * S,  0.110 * S, 0],
      [0.024 * S,  0.205 * S, 0],
      [0.012 * S,  0.295 * S, 0],
      [0.022 * S,  0.345 * S, 0]
    ], [0.016 * S, 0.014 * S, 0.015 * S, 0.017 * S, 0.020 * S], 18, 10, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, 1] });
    const haftMesh = markNamedPart(makeMesh('hatchet_handle', haftGeo, matHeart));
    hatchetGroup.add(haftMesh);
    haftGeo.dispose();

    const gripGeo = makeTaperedTube([
      [0.022 * S, 0.215 * S, 0],
      [0.014 * S, 0.285 * S, 0],
      [0.019 * S, 0.325 * S, 0]
    ], [0.017 * S, 0.019 * S, 0.021 * S], 10, 10, { profile: 'd_trim', aspect: 0.74, normalHint: [0, 0, 1] });
    const gripMesh = makeMesh('hatchet_leather_grip', gripGeo, matStrap);
    hatchetGroup.add(gripMesh);
    gripGeo.dispose();

    const pommelRing = makeMesh('hatchet_pommel_ring', new THREE.TorusGeometry(0.012 * S, 0.0035 * S, 6, 10), matBrass);
    pommelRing.position.set(0.022 * S, 0.352 * S, 0);
    hatchetGroup.add(pommelRing);
  }

  const rTwig = 0.015 * S;
  const twigSpecs = [
    { name: 'kindling_twig_1', pos: [-L.bundleLen * 0.24, rTwig, 4.35 * L.rLog + 0.016 * S], yaw: 0.14, len: 0.28 * S },
    { name: 'kindling_twig_2', pos: [-L.bundleLen * 0.16, rTwig, 4.35 * L.rLog + 0.048 * S], yaw: -0.09, len: 0.24 * S },
    { name: 'kindling_twig_3', pos: [-L.bundleLen * 0.20, rTwig * 2.65, 4.35 * L.rLog + 0.032 * S], yaw: 0.06, len: 0.22 * S }
  ];
  for (const tw of twigSpecs) {
    const halfTw = tw.len * 0.5;
    const twigGeo = makeLatheProfile([
      [0, -halfTw],
      [rTwig * 0.86, -halfTw],
      [rTwig * 1.04, 0],
      [rTwig * 0.82, halfTw],
      [0, halfTw]
    ], 8);
    const twig = makeMesh(tw.name, twigGeo, matBark);
    twig.rotation.set(0, tw.yaw, -Math.PI * 0.5);
    twig.position.set(tw.pos[0], tw.pos[1], tw.pos[2]);
    animGroup.add(twig);
    twigGeo.dispose();
  }

  const chipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034 * S, -0.016 * S], [0.036 * S, -0.012 * S], [0.026 * S, 0.018 * S], [-0.028 * S, 0.014 * S]],
    0.012 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const chipSpecs = [
    { name: 'wood_chip_front', pos: [L.bundleLen * 0.28, 0.007 * S, 4.38 * L.rLog + 0.022 * S], yaw: 0.42 },
    { name: 'wood_chip_rear',  pos: [-L.bundleLen * 0.18, 0.007 * S, -4.35 * L.rLog - 0.026 * S], yaw: -0.58 }
  ];
  for (const ch of chipSpecs) {
    const chip = makeMesh(ch.name, chipGeo, matHeart);
    chip.position.set(ch.pos[0], ch.pos[1], ch.pos[2]);
    chip.rotation.y = ch.yaw;
    animGroup.add(chip);
  }
  chipGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.bundleTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('carry_grip', animGroup, [0, hasCarrierHarness ? L.handleY : L.bundleTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.strapX, L.fobY, L.fobZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_firewood_bundle',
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
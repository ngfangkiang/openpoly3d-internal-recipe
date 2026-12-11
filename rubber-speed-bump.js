// Asset: rubber_speed_bump | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Modular interlocking rubber speed bump with alternating hazard segments, bullnose end caps, hex lag bolts, and solar cat's-eye reflectors.
// Archetype: interactive_prop | Rig: static_diorama | Align: auto-bottom

export const meta = {
  id: 'rubber_speed_bump',
  name: 'Rubber Speed Bump',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'traffic_calming', 'modular_snap', 'customizable_colorway'],
  sceneTags: ['road', 'traffic', 'safety', 'speed_bump', 'rubber', 'hazard', 'street', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.74 },
  socketDescriptions: {
    snap_left: 'Left end modular snap point for chaining adjacent speed bump sections',
    snap_right: 'Right end modular snap point for chaining adjacent speed bump sections',
    top_stack: 'Top center deck anchor for status markers or temporary safety cones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'safety_orange', 'civic_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    segmentCount: {
      type: 'number',
      group: 'proportion',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.4,
      step: 0.05
    },
    hasEndCaps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasReflectorStuds: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Hazard Speed Bump',
      values: {
        colorway: 'hazard_yellow',
        accentColor: '',
        segmentCount: 5,
        scale: 1.0,
        hasEndCaps: true,
        hasReflectorStuds: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Utility Strip',
      values: {
        colorway: 'civic_white',
        accentColor: '',
        segmentCount: 3,
        scale: 0.8,
        hasEndCaps: false,
        hasReflectorStuds: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Wide Lane Safety Ramp',
      values: {
        colorway: 'safety_orange',
        accentColor: '',
        segmentCount: 7,
        scale: 1.25,
        hasEndCaps: true,
        hasReflectorStuds: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Solar-Stud Speed Bump',
      values: {
        colorway: 'hazard_yellow',
        accentColor: '#FF9E2C',
        segmentCount: 6,
        scale: 1.0,
        hasEndCaps: true,
        hasReflectorStuds: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Heavy Cable-Guard Ramp',
      values: {
        colorway: 'safety_orange',
        accentColor: '#00E5FF',
        segmentCount: 4,
        scale: 1.0,
        hasEndCaps: true,
        hasReflectorStuds: false,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'reflective_traffic_cone',
    'steel_parking_bollard',
    'portable_road_barrier',
    'solar_warning_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'safety_orange', 'civic_white'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const segmentCount = clampInt(options.segmentCount, 3, 7, 5);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);
  const hasEndCaps = options.hasEndCaps !== undefined ? Boolean(options.hasEndCaps) : true;
  const hasReflectorStuds = options.hasReflectorStuds !== undefined ? Boolean(options.hasReflectorStuds) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    accentColor,
    segmentCount,
    scale: scaleVal,
    hasEndCaps,
    hasReflectorStuds,
    nightMode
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
    hazard_yellow: { rubber: '#2B3038', stripe: '#F2B830', base: '#1E2228', steel: '#B8C4D0', darkSteel: '#3A414A', lens: '#FFAE2B' },
    safety_orange: { rubber: '#2A2D34', stripe: '#EA6A28', base: '#1D2026', steel: '#B8C4D0', darkSteel: '#3B424C', lens: '#FF5E2B' },
    civic_white:   { rubber: '#2E333B', stripe: '#E4EAF0', base: '#20242B', steel: '#C2CDD8', darkSteel: '#3E4652', lens: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const lensHex = resolveHex(accentColor, pal.lens);

  const S = scaleVal;
  const segLen = 0.42 * S;
  const seamGap = 0.008 * S;
  const bumpD = 0.44 * S;
  const halfD = bumpD * 0.5;
  const bumpH = 0.088 * S;
  const baseApronH = 0.016 * S;
  const capLen = 0.22 * S;
  const totalBodyW = segmentCount * segLen;
  const totalW = hasEndCaps ? totalBodyW + capLen * 2 : totalBodyW + 0.024 * S;
  const rBolt = 0.014 * S;
  const rWasher = 0.024 * S;
  const slopeMidZ = halfD * 0.61;
  const slopeMidY = bumpH * 0.74;
  const slopeAng = Math.atan2(0.36 * bumpH, 0.34 * halfD);
  const centerIdx = Math.floor(segmentCount * 0.5);

  const L = strictLayout({
    S,
    segmentCount,
    segLen,
    seamGap,
    bumpD,
    halfD,
    bumpH,
    baseApronH,
    capLen,
    totalBodyW,
    totalW,
    rBolt,
    rWasher,
    slopeMidZ,
    slopeMidY,
    slopeAng,
    centerIdx,
    hasEndCaps,
    hasReflectorStuds
  });

  const matRubberBlack = makeMat('mat_rubber_black', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubberStripe = makeMat('mat_rubber_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubberBase = makeMat('mat_rubber_base', 'stone_mineral', {
    color: pal.base,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteelBolt = makeMat('mat_steel_bolt', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteelDark = makeMat('mat_steel_dark', 'metal_hardware', {
    color: pal.darkSteel,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.82
  });
  const matReflectorLens = makeMat('mat_reflector_lens', 'emissive_core', {
    color: lensHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: lensHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: lensHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: lensHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const lHex = rHex(applied.accentColor, p.lens);
    if (matByName.mat_rubber_black) matByName.mat_rubber_black.color.set(p.rubber);
    if (matByName.mat_rubber_stripe) matByName.mat_rubber_stripe.color.set(p.stripe);
    if (matByName.mat_rubber_base) matByName.mat_rubber_base.color.set(p.base);
    if (matByName.mat_steel_bolt) matByName.mat_steel_bolt.color.set(p.steel);
    if (matByName.mat_steel_dark) matByName.mat_steel_dark.color.set(p.darkSteel);
    if (matByName.mat_reflector_lens) {
      matByName.mat_reflector_lens.color.set(lHex);
      setDayEmissive(matByName.mat_reflector_lens, lHex, 0.22);
      setNightEmissive(matByName.mat_reflector_lens, lHex, 1.55);
    }
  });

  // Continuous lower vulcanized spine bridging interlocking segment seams
  const spineGeo = makeRoundedBox(
    L.totalBodyW - 0.016 * S,
    L.baseApronH * 1.15,
    L.bumpD * 0.86,
    0.006 * S,
    { segments: 2, smoothness: 2.4 }
  );
  const spineMesh = markNamedPart(makeMesh('bump_interlock_spine', spineGeo, matRubberBase));
  spineMesh.position.set(0, L.baseApronH * 0.575, 0);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // Parabolic speed-bump cross-section extruded along X
  const profilePts = [
    [-L.halfD, 0],
    [-L.halfD, L.baseApronH],
    [-L.halfD * 0.78, L.bumpH * 0.56],
    [-L.halfD * 0.44, L.bumpH * 0.92],
    [-L.halfD * 0.18, L.bumpH],
    [ L.halfD * 0.18, L.bumpH],
    [ L.halfD * 0.44, L.bumpH * 0.92],
    [ L.halfD * 0.78, L.bumpH * 0.56],
    [ L.halfD, L.baseApronH],
    [ L.halfD, 0]
  ];
  const segGeo = makeBeveledExtrude(profilePts, L.segLen - L.seamGap, 0.010 * S, {
    axis: 'x',
    cornerRadius: 0.012 * S,
    bevelSegments: 2,
    smoothBevel: true
  });

  const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.segLen * 0.76,
    0.012 * S,
    0.022 * S,
    0.004 * S,
    { segments: 1, smoothness: 2.3 }
  ));
  const washerGeo = new THREE.CylinderGeometry(L.rWasher, L.rWasher * 1.08, 0.010 * S, 8);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.05, 0.016 * S, 6);
  const studBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.095 * S,
    0.018 * S,
    0.052 * S,
    0.006 * S,
    { segments: 1, smoothness: 2.4 }
  ));
  const studLensGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
    0.068 * S,
    0.016 * S,
    0.032 * S,
    0.004 * S,
    { segments: 1, smoothness: 2.2 }
  )));

  let centerSegMesh = null;

  for (let i = 0; i < L.segmentCount; i++) {
    const segX = -L.totalBodyW * 0.5 + (i + 0.5) * L.segLen;
    const isStripe = i % 2 === 1;
    const segMat = isStripe ? matRubberStripe : matRubberBlack;
    const segMesh = markNamedPart(makeMesh(`bump_seg_${i + 1}`, segGeo, segMat));
    segMesh.position.set(segX, 0, 0);
    animGroup.add(segMesh);
    if (i === L.centerIdx) centerSegMesh = segMesh;

    // Anti-slip traction ribs on crown (skip center zone on centerSeg so stencil decal stays unobstructed)
    if (i !== L.centerIdx) {
      for (const [tzIdx, tz] of [[-0.044 * S], [0.044 * S]].map((v, idx) => [idx, v[0]])) {
        const tread = makeMesh(`bump_tread_${i + 1}_${tzIdx === 0 ? 'b' : 'f'}`, treadGeo, matRubberBase);
        tread.position.set(segX, L.bumpH - 0.001 * S, tz);
        animGroup.add(tread);
      }
    } else {
      for (const sx of [-1, 1]) {
        const sideTread = makeMesh(`bump_center_rib_${sx > 0 ? 'r' : 'l'}`, treadGeo, matRubberBase);
        sideTread.scale.set(0.24, 1, 1);
        sideTread.position.set(segX + sx * (L.segLen * 0.36), L.bumpH - 0.001 * S, 0);
        animGroup.add(sideTread);
      }
    }

    // Recessed galvanized anchor bolts on both +Z and -Z approach ramps
    for (const sz of [-1, 1]) {
      const boltOffsetX = sz * (L.segLen * 0.28);
      const boltX = segX + boltOffsetX;
      const sideTag = sz > 0 ? 'f' : 'b';

      const washer = makeMesh(`bump_washer_${i + 1}_${sideTag}`, washerGeo, matSteelDark);
      washer.position.set(boltX, L.slopeMidY - 0.003 * S, sz * (L.slopeMidZ + 0.002 * S));
      washer.rotation.x = sz * L.slopeAng;
      animGroup.add(washer);

      const bolt = makeMesh(`bump_bolt_${i + 1}_${sideTag}`, boltGeo, matSteelBolt);
      bolt.position.set(boltX, L.slopeMidY + 0.004 * S, sz * (L.slopeMidZ + 0.005 * S));
      bolt.rotation.x = sz * L.slopeAng;
      animGroup.add(bolt);

      // Solar cat's-eye reflector housings & emissive prism lenses on both approaches
      if (L.hasReflectorStuds) {
        const bezel = markNamedPart(makeMesh(`bump_reflector_bezel_${i + 1}_${sideTag}`, studBezelGeo, matSteelBolt));
        bezel.position.set(segX, L.slopeMidY - 0.001 * S, sz * (L.slopeMidZ + 0.002 * S));
        bezel.rotation.x = sz * L.slopeAng;
        animGroup.add(bezel);

        const lens = makeMesh(`bump_reflector_lens_${i + 1}_${sideTag}`, studLensGeo, matReflectorLens, false);
        lens.position.set(segX, L.slopeMidY + 0.005 * S, sz * (L.slopeMidZ + 0.008 * S));
        lens.rotation.x = sz * L.slopeAng;
        animGroup.add(lens);
      }
    }
  }

  // High-contrast top-deck safety stencil on center segment
  const matStencilDecal = makeCanvasDecal('mat_bump_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(24, 28, 34, 0.88)';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#F2B830';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F2B830';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SLOW', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.05 });

  if (centerSegMesh) {
    mountSurfaceDecal('bump_slow_stencil', centerSegMesh, matStencilDecal, [L.segLen * 0.54, L.bumpD * 0.28], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // Rounded bullnose end caps OR exposed heavy steel modular joiner plates
  if (L.hasEndCaps) {
    const capDomeGeo = makeRoundedBox(
      L.capLen * 1.12,
      L.bumpH * 0.90,
      L.bumpD * 0.92,
      L.bumpH * 0.42,
      { segments: 2, smoothness: 2.35, taper: 0.72, taperAnchor: 'bottom' }
    );
    const capApronGeo = makeRoundedBox(
      L.capLen * 1.06,
      L.baseApronH * 1.18,
      L.bumpD * 0.98,
      0.007 * S,
      { segments: 2, smoothness: 2.3 }
    );

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'r' : 'l';
      const capCenterX = sx * (L.totalBodyW * 0.5 + L.capLen * 0.44);

      const capDome = markNamedPart(makeMesh(`bump_endcap_${sideTag}`, capDomeGeo, matRubberBlack));
      capDome.position.set(capCenterX, L.bumpH * 0.45, 0);
      animGroup.add(capDome);

      const capApron = makeMesh(`bump_endcap_apron_${sideTag}`, capApronGeo, matRubberBase);
      capApron.position.set(capCenterX + sx * (0.006 * S), L.baseApronH * 0.59, 0);
      animGroup.add(capApron);

      const capWasher = makeMesh(`bump_endcap_washer_${sideTag}`, washerGeo, matSteelDark);
      capWasher.position.set(capCenterX + sx * (L.capLen * 0.14), L.bumpH * 0.87, 0);
      animGroup.add(capWasher);

      const capBolt = makeMesh(`bump_endcap_bolt_${sideTag}`, boltGeo, matSteelBolt);
      capBolt.position.set(capCenterX + sx * (L.capLen * 0.14), L.bumpH * 0.92, 0);
      animGroup.add(capBolt);
    }
    capDomeGeo.dispose();
    capApronGeo.dispose();
  } else {
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      0.022 * S,
      L.bumpH * 0.62,
      L.bumpD * 0.74,
      0.006 * S,
      { segments: 1, smoothness: 2.4 }
    ));
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'r' : 'l';
      const tiePlate = markNamedPart(makeMesh(`bump_end_tie_${sideTag}`, tiePlateGeo, matSteelDark));
      tiePlate.position.set(sx * (L.totalBodyW * 0.5 + 0.004 * S), L.bumpH * 0.34, 0);
      animGroup.add(tiePlate);
    }
    tiePlateGeo.dispose();
  }

  segGeo.dispose();
  treadGeo.dispose();
  washerGeo.dispose();
  boltGeo.dispose();
  studBezelGeo.dispose();
  studLensGeo.dispose();

  addSocket('snap_left', animGroup, [-L.totalW * 0.5, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [L.totalW * 0.5, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.bumpH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_speed_bump_body',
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
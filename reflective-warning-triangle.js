// Asset: reflective_warning_triangle | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'reflective_warning_triangle',
  name: 'Reflective Warning Triangle',
  pack: 'emergency_rescue',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['safety', 'warning', 'emergency', 'rescue', 'hazard', 'roadside', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Mount point for safety beacon lights or hazard flares',
    base_anchor: 'Rigging socket for towing line attachments or weight bags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emergency_red',
      options: ['emergency_red', 'hazard_orange', 'neon_lime']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    triangleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.45,
      min: 0.35,
      max: 0.60,
      step: 0.05
    },
    hasBaseWeights: {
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
      min: 0.8,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Roadside Warning',
      values: { colorway: 'emergency_red', accentColor: '', triangleHeight: 0.45, hasBaseWeights: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Sign',
      values: { colorway: 'hazard_orange', accentColor: '', triangleHeight: 0.35, hasBaseWeights: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Duty Highway Triangle',
      values: { colorway: 'emergency_red', accentColor: '', triangleHeight: 0.60, hasBaseWeights: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Luminous Night Hazard',
      values: { colorway: 'neon_lime', accentColor: '#FF3B6B', triangleHeight: 0.48, hasBaseWeights: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Asymmetrical Caution Sign',
      values: { colorway: 'hazard_orange', accentColor: '#00E5FF', triangleHeight: 0.50, hasBaseWeights: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'emergency_road_flare',
    'traffic_safety_cone',
    'hazard_warning_barricade',
    'breakdown_tool_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emergency_red', 'hazard_orange', 'neon_lime'], 'emergency_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const triangleHeight = clamp(options.triangleHeight, 0.35, 0.60, 0.45);
  const hasBaseWeights = options.hasBaseWeights !== undefined ? Boolean(options.hasBaseWeights) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, triangleHeight, hasBaseWeights, nightMode, scale: scaleVal
  });

  const PALETTES = {
    emergency_red: { base: '#2A2C30', reflective: '#C93B4B', secondary: '#E6EAEF', neon: '#FF3B6B' },
    hazard_orange: { base: '#1D1E22', reflective: '#FF9E2C', secondary: '#D4A24C', neon: '#FFD54F' },
    neon_lime:     { base: '#202225', reflective: '#56A846', secondary: '#EEF5FB', neon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.emergency_red;
  const neonHex = resolveHex(accentColor, pal.neon);

  const S = scaleVal;
  const triH = triangleHeight * S;
  const triW = triH * 1.15;
  const triThick = 0.038 * S;
  const footH = 0.045 * S;
  const barW = 0.58 * S;
  const barD = 0.08 * S;

  const L = strictLayout({ S, triH, triW, triThick, footH, barW, barD });

  const matBase = makeMat('mat_tri_base', 'metal_hardware', { color: pal.base, roughness: 0.32, metalness: 0.54 });
  const matReflective = makeMat('mat_tri_reflective', 'emissive_core', {
    color: pal.reflective, roughness: 0.18, metalness: 0.10,
    emissive: pal.reflective, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.reflective, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.reflective, nightEmissiveIntensity: 1.45,
    nightUseAccent: false
  });
  const matSecondary = makeMat('mat_tri_secondary', 'primary_surface', { color: pal.secondary, roughness: 0.40, metalness: 0.05 });
  const matNeon = makeMat('mat_tri_neon', 'emissive_core', {
    color: neonHex, roughness: 0.15, metalness: 0.12,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.35,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emergency_red;
    const n = rHex(applied.accentColor, p.neon);
    if (matByName.mat_tri_base) matByName.mat_tri_base.color.set(p.base);
    if (matByName.mat_tri_reflective) {
      matByName.mat_tri_reflective.color.set(p.reflective);
      setDayEmissive(matByName.mat_tri_reflective, p.reflective, 0.22);
      setNightEmissive(matByName.mat_tri_reflective, p.reflective, 1.45);
    }
    if (matByName.mat_tri_secondary) matByName.mat_tri_secondary.color.set(p.secondary);
    if (matByName.mat_tri_neon) {
      matByName.mat_tri_neon.color.set(n);
      setDayEmissive(matByName.mat_tri_neon, n, 0.35);
      setNightEmissive(matByName.mat_tri_neon, n, 1.85);
    }
  });

  const standY = L.footH * 0.5;
  const metalStandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.footH, L.barD, 0.012 * S, 1, 3.0));
  const metalStand = markNamedPart(makeMesh('warning_metal_stand', metalStandGeo, matBase));
  metalStand.position.set(0, standY, 0);
  animGroup.add(metalStand);
  metalStandGeo.dispose();

  if (hasBaseWeights) {
    const weightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.footH * 1.3, 0.12 * S, 0.015 * S, 1, 3.0));
    for (const sx of [-1, 1]) {
      const weight = makeMesh(`warning_base_weight_${sx > 0 ? 'l' : 'r'}`, weightGeo, matSecondary);
      weight.position.set(sx * (L.barW * 0.42), L.footH * 0.65, 0);
      animGroup.add(weight);
    }
    weightGeo.dispose();
  }

  const armW = 0.055 * S;
  const outerY0 = L.footH;
  const outerY1 = L.footH + L.triH;
  const outerHalfW = L.triW * 0.5;

  const outerShapePts = [
    [-outerHalfW, outerY0],
    [0, outerY1],
    [outerHalfW, outerY0]
  ];

  const borderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    outerShapePts,
    L.triThick,
    0.008 * S,
    { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 1, closed: true, wallThickness: armW }
  ));
  const borderMesh = markNamedPart(makeMesh('warning_outer_border', borderGeo, matReflective));
  borderMesh.position.set(0, 0, 0);
  animGroup.add(borderMesh);
  borderGeo.dispose();

  const innerArmW = armW * 0.65;
  const innerY0 = outerY0 + armW * 0.85;
  const innerY1 = outerY1 - armW * 1.15;
  const innerHalfW = (L.triW - armW * 1.8) * 0.5;

  const innerShapePts = [
    [-innerHalfW, innerY0],
    [0, innerY1],
    [innerHalfW, innerY0]
  ];

  const innerBorderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    innerShapePts,
    L.triThick * 0.82,
    0.006 * S,
    { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1, closed: true, wallThickness: innerArmW }
  ));
  const innerBorderMesh = markNamedPart(makeMesh('warning_inner_border', innerBorderGeo, matSecondary));
  innerBorderMesh.position.set(0, 0, 0.0035 * S);
  animGroup.add(innerBorderMesh);
  innerBorderGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, L.triThick * 1.2, 8);
  pinGeo.rotateX(Math.PI * 0.5);
  const pin1 = makeMesh('warning_hinge_pin_top', pinGeo, matBase);
  pin1.position.set(0, outerY1 - armW * 0.5, 0);
  const pin2 = makeMesh('warning_hinge_pin_l', pinGeo, matBase);
  pin2.position.set(-outerHalfW + armW * 0.5, outerY0 + armW * 0.5, 0);
  const pin3 = makeMesh('warning_hinge_pin_r', pinGeo, matBase);
  pin3.position.set(outerHalfW - armW * 0.5, outerY0 + armW * 0.5, 0);
  animGroup.add(pin1, pin2, pin3);
  pinGeo.dispose();

  const flareGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
  const cautionGlow = makeMesh('warning_apex_flare', flareGeo, matNeon, false);
  cautionGlow.position.set(0, outerY1 + 0.012 * S, 0);
  animGroup.add(cautionGlow);
  flareGeo.dispose();

  addSocket('top_stack', animGroup, [0, outerY1 + 0.038 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('base_anchor', animGroup, [0, standY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_warning_base',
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
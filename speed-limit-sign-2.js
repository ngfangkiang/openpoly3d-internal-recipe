// Asset: speed_limit_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'speed_limit_sign',
  name: 'Speed Limit Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'customizable_colorway', 'emissive_glow'],
  sceneTags: ['road', 'highway', 'sign', 'prop', 'street', 'city', 'traffic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Top of the sign post near the warning light for custom steam, sparks, or weather effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'highway_yellow',
      options: ['highway_yellow', 'urban_white', 'hazard_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    speedLimit: {
      type: 'select',
      group: 'structure',
      default: '50',
      options: ['30', '50', '80', '110']
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.50,
      min: 2.00,
      max: 3.20,
      step: 0.10
    },
    hasWarningLight: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Highway Sign',
      values: { colorway: 'highway_yellow', accentColor: '', speedLimit: '50', signHeight: 2.50, hasWarningLight: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Speed Urban Post',
      values: { colorway: 'urban_white', accentColor: '', speedLimit: '30', signHeight: 2.00, hasWarningLight: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Expressway Limit Sign',
      values: { colorway: 'highway_yellow', accentColor: '', speedLimit: '110', signHeight: 3.10, hasWarningLight: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Active Night Warning Post',
      values: { colorway: 'hazard_orange', accentColor: '#FF9E2C', speedLimit: '80', signHeight: 2.60, hasWarningLight: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Construction Zone Sign',
      values: { colorway: 'hazard_orange', accentColor: '', speedLimit: '50', signHeight: 2.90, hasWarningLight: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'traffic_light_post',
    'road_safety_cone',
    'street_lamp_classic',
    'road_barrier_concrete'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['highway_yellow', 'urban_white', 'hazard_orange'], 'highway_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const speedLimit = pick(options.speedLimit, ['30', '50', '80', '110'], '50');
  const signHeight = clamp(options.signHeight, 2.00, 3.20, 2.50);
  const hasWarningLight = options.hasWarningLight !== undefined ? Boolean(options.hasWarningLight) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, speedLimit, signHeight, hasWarningLight, nightMode, scale: scaleVal
  });

  const PALETTES = {
    highway_yellow: { base: '#2E333B', post: '#7A828E', bezel: '#D4A24C', signBg: '#FFF6E5', accent: '#FF9E2C' },
    urban_white:    { base: '#3A414A', post: '#B8C4D0', bezel: '#525964', signBg: '#EEF5FB', accent: '#00E5FF' },
    hazard_orange:  { base: '#252930', post: '#525964', bezel: '#C93B4B', signBg: '#FFF6E5', accent: '#FF5500' }
  };
  const pal = PALETTES[colorway] || PALETTES.highway_yellow;
  const lightHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const totalH = signHeight * S;
  const concreteBaseH = 0.32 * S;
  const concreteBaseW = 0.45 * S;
  const postRadius = 0.045 * S;
  const signPlateW = 0.52 * S;
  const signPlateH = 0.52 * S;
  const signPlateD = 0.024 * S;
  const signCenterY = totalH - signPlateH * 0.5 - (hasWarningLight ? 0.14 * S : 0.05 * S);
  const L = strictLayout({ S, totalH, concreteBaseH, concreteBaseW, postRadius, signPlateW, signPlateH, signPlateD, signCenterY });

  const matConcrete = makeMat('mat_sign_concrete', 'stone_mineral', { color: '#828892', roughness: 0.88, metalness: 0.04 });
  const matMetalPost = makeMat('mat_sign_post', 'metal_hardware', { color: pal.post, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88 });
  const matBezel = makeMat('mat_sign_bezel', 'metal_hardware', { color: pal.bezel, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90 });
  const matPlateBg = makeMat('mat_sign_plate_bg', 'primary_surface', { color: pal.signBg, roughness: 0.45, metalness: 0.06 });
  const matRubberSeal = makeMat('mat_sign_seal', 'secondary_trim', { color: '#242830', roughness: 0.65, metalness: 0.02 });
  const matWarningGlass = makeMat('mat_sign_light_glass', 'emissive_core', {
    color: lightHex, roughness: 0.12, metalness: 0.18,
    emissive: lightHex, emissiveIntensity: nightMode ? 1.80 : 0.12,
    dayEmissive: lightHex, dayEmissiveIntensity: 0.12,
    nightEmissive: lightHex, nightEmissiveIntensity: 1.80,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.highway_yellow;
    const lHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_sign_post) matByName.mat_sign_post.color.set(p.post);
    if (matByName.mat_sign_bezel) matByName.mat_sign_bezel.color.set(p.bezel);
    if (matByName.mat_sign_plate_bg) matByName.mat_sign_plate_bg.color.set(p.signBg);
    if (matByName.mat_sign_light_glass) {
      matByName.mat_sign_light_glass.color.set(lHex);
      setDayEmissive(matByName.mat_sign_light_glass, lHex, 0.12);
      setNightEmissive(matByName.mat_sign_light_glass, lHex, 1.80);
    }
  });

  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.concreteBaseW, L.concreteBaseH, L.concreteBaseW, 0.035 * S, 1, 3.2));
  const baseMesh = markNamedPart(makeMesh('sign_concrete_base', baseGeo, matConcrete));
  baseMesh.position.set(0, L.concreteBaseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.022 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`sign_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetalPost);
      bolt.position.set(sx * (L.concreteBaseW * 0.34), L.concreteBaseH + 0.011 * S, sz * (L.concreteBaseW * 0.34));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const postGeo = new THREE.CylinderGeometry(L.postRadius, L.postRadius, L.totalH - L.concreteBaseH, 12);
  const postMesh = markNamedPart(makeMesh('sign_metal_post', postGeo, matMetalPost));
  postMesh.position.set(0, L.concreteBaseH + (L.totalH - L.concreteBaseH) * 0.5, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const collarGeo = new THREE.CylinderGeometry(L.postRadius * 1.5, L.postRadius * 1.5, 0.042 * S, 12);
  const collar = makeMesh('sign_post_collar', collarGeo, matMetalPost);
  collar.position.set(0, L.concreteBaseH + 0.021 * S, 0);
  animGroup.add(collar);
  collarGeo.dispose();

  const signOffset = makeOffsetGroup(animGroup, 'sign_plate_offset', { pos: [0, L.signCenterY, 0] });

  const pointsHex = [];
  const numSides = 8;
  const hexRadius = L.signPlateW * 0.54;
  for (let i = 0; i < numSides; i++) {
    const angle = (i * Math.PI * 2) / numSides + Math.PI / 8;
    pointsHex.push([Math.cos(angle) * hexRadius, Math.sin(angle) * hexRadius]);
  }
  const signPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    pointsHex, L.signPlateD, 0.008 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  const signPlate = markNamedPart(makeMesh('sign_plate', signPlateGeo, matPlateBg));
  signPlate.position.set(0, 0, L.postRadius + L.signPlateD * 0.5 + 0.004 * S);
  signOffset.add(signPlate);
  signPlateGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    pointsHex, L.signPlateD + 0.008 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2, hollow: true, wallThickness: 0.024 * S }
  ));
  const signBezel = makeMesh('sign_bezel', bezelGeo, matBezel);
  signBezel.position.set(0, 0, L.postRadius + L.signPlateD * 0.5 + 0.002 * S);
  signOffset.add(signBezel);
  bezelGeo.dispose();

  const clampGeo = new THREE.BoxGeometry(0.12 * S, 0.18 * S, 0.06 * S);
  const clampBack = makeMesh('sign_clamp_back', clampGeo, matMetalPost);
  clampBack.position.set(0, 0, -L.postRadius);
  signOffset.add(clampBack);
  clampGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_speed_limit_graphics', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);

    const margin = 14;
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 18;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.5 - margin - ctx2d.lineWidth * 0.5, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#1D212A';
    ctx2d.font = 'bold 96px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(speedLimit, w * 0.5, h * 0.46, w - 60);

    ctx2d.fillStyle = '#5A6270';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('km/h', w * 0.5, h * 0.76, w - 40);
  }, { width: 256, height: 256, roughness: 0.40, metalness: 0.08 });

  mountSurfaceDecal('sign_speed_graphics', signPlate, matSignDecal, [L.signPlateW * 0.74, L.signPlateH * 0.74], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: signOffset
  });

  if (hasWarningLight) {
    const lightCapY = L.totalH - L.concreteBaseH;
    const lightBracketGeo = new THREE.BoxGeometry(0.08 * S, 0.08 * S, 0.08 * S);
    const lightBracket = makeMesh('sign_light_bracket', lightBracketGeo, matBezel);
    lightBracket.position.set(0, L.totalH - 0.04 * S, 0);
    animGroup.add(lightBracket);
    lightBracketGeo.dispose();

    const beaconGeo = makeLatheProfile([
      [0, 0],
      [0.038 * S, 0],
      [0.038 * S, 0.016 * S],
      [0.032 * S, 0.056 * S],
      [0.018 * S, 0.082 * S],
      [0, 0.092 * S]
    ], 12);
    const beacon = markNamedPart(makeMesh('sign_warning_beacon', beaconGeo, matWarningGlass));
    beacon.position.set(0, L.totalH, 0);
    animGroup.add(beacon);
    beaconGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.038 * S, 0.008 * S, 8, 12);
    const lightRing = makeMesh('sign_light_ring', ringGeo, matBezel);
    lightRing.rotation.x = Math.PI / 2;
    lightRing.position.set(0, L.totalH + 0.008 * S, 0);
    animGroup.add(lightRing);
    ringGeo.dispose();
  }

  addSocket('vfx_origin', animGroup, [0, L.totalH + (hasWarningLight ? 0.10 * S : 0.02 * S), 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });

  addAutoCollider(animGroup, {
    name: 'col_sign_base',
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
// Asset: alien_skull_head | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Sculpted elongated alien skull relic with articulated hinged cranium, glowing bio-core, and neural crest.
// Hardware: hinge_mechanism (lid_pivot, core_pivot) | Sockets: interior_socket, top_stack, slot_1

export const meta = {
  id: 'alien_skull_head',
  name: 'Alien Skull Head',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['alien', 'skull', 'relic', 'scifi', 'trigger', 'artifact', 'xeno'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cranial vault cavity for glowing alien energy orbs or relic pickups',
    top_stack: 'Crown crest mount on top of the hinged cranium for small props or VFX signifiers',
    slot_1: 'Front plinth relic recess for keystones, runes, or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_xeno',
      options: ['ivory_xeno', 'obsidian_void', 'jade_fossil']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    craniumStretch: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    hasNeuralCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Ivory Xeno Relic',
      values: { colorway: 'ivory_xeno', accentColor: '', craniumStretch: 1.08, hasNeuralCrown: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Fossil Skull',
      values: { colorway: 'jade_fossil', accentColor: '', craniumStretch: 0.85, hasNeuralCrown: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Void Sovereign',
      values: { colorway: 'obsidian_void', accentColor: '#00E5FF', craniumStretch: 1.35, hasNeuralCrown: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Awakened Bio-Core',
      values: { colorway: 'obsidian_void', accentColor: '#39FF14', craniumStretch: 1.15, hasNeuralCrown: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Smooth Elongated Specimen',
      values: { colorway: 'jade_fossil', accentColor: '#FF3B6B', craniumStretch: 1.25, hasNeuralCrown: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'alien_bio_containment_pod',
    'xeno_rune_pedestal',
    'plasma_relic_key',
    'exoplanet_crystal_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_xeno', 'obsidian_void', 'jade_fossil'], 'ivory_xeno');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const craniumStretch = clamp(options.craniumStretch, 0.85, 1.35, 1.08);
  const hasNeuralCrown = options.hasNeuralCrown !== undefined ? Boolean(options.hasNeuralCrown) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, craniumStretch, hasNeuralCrown, openAmount, nightMode, scale: scaleVal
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
    ivory_xeno:    { bone: '#D8CEBC', ridge: '#A89B84', cavity: '#22242B', teeth: '#EFE8D8', metal: '#3B424D', brass: '#D4A24C', core: '#00E5FF', lens: '#142630' },
    obsidian_void: { bone: '#3D424F', ridge: '#272B35', cavity: '#12141A', teeth: '#C9D2DC', metal: '#4D5666', brass: '#B68A45', core: '#FF3B6B', lens: '#261420' },
    jade_fossil:   { bone: '#7FA18C', ridge: '#4F6E5D', cavity: '#1A2622', teeth: '#DFE8DF', metal: '#3A4642', brass: '#CFA656', core: '#FF9E2C', lens: '#192E24' }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_xeno;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const plinthH = 0.095 * S;
  const rPlinthBot = 0.24 * S;
  const rPlinthTop = 0.195 * S;
  const mandibleY = plinthH + 0.088 * S;
  const hingeY = mandibleY + 0.128 * S;
  const hingeZ = -0.105 * S;
  const skullLenBack = 0.25 * S * craniumStretch;
  const skullLenFront = 0.255 * S;
  const skullHalfW = 0.155 * S;
  const skullH = 0.235 * S;

  const L = strictLayout({
    S, craniumStretch, hasNeuralCrown, openAmount,
    plinthH, rPlinthBot, rPlinthTop,
    mandibleY, hingeY, hingeZ,
    skullLenBack, skullLenFront, skullHalfW, skullH
  });

  const matBone = makeMat('mat_skull_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'horn_bone', aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matRidge = makeMat('mat_skull_ridge', 'secondary_trim', {
    color: pal.ridge, roughness: 0.62, metalness: 0.06,
    microTexture: true, microKind: 'horn_bone', aoMode: 'cool'
  });
  const matCavity = makeMat('mat_skull_cavity', 'stone_mineral', {
    color: pal.cavity, roughness: 0.88, metalness: 0.02
  });
  const matTeeth = makeMat('mat_skull_teeth', 'primary_surface', {
    color: pal.teeth, roughness: 0.40, metalness: 0.04
  });
  const matMetal = makeMat('mat_relic_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_relic_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCore = makeMat('mat_bio_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.14,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLens = makeMat('mat_lens_glass', 'glass_clear', {
    color: pal.lens, roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.44, depthWrite: false, transparentLayer: 'outer'
  });

  const matPlinthGlyph = makeCanvasDecal('mat_plinth_glyph', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1C2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    for (let i = 0; i < 3; i++) {
      const a = -Math.PI * 0.5 + (i * Math.PI * 2) / 3;
      const px = cx + Math.cos(a) * w * 0.34;
      const py = cy + Math.sin(a) * w * 0.34;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = coreHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    size: 256, clipCircle: true, roughness: 0.30, metalness: 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.15,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_xeno;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_skull_bone) matByName.mat_skull_bone.color.set(p.bone);
    if (matByName.mat_skull_ridge) matByName.mat_skull_ridge.color.set(p.ridge);
    if (matByName.mat_skull_cavity) matByName.mat_skull_cavity.color.set(p.cavity);
    if (matByName.mat_skull_teeth) matByName.mat_skull_teeth.color.set(p.teeth);
    if (matByName.mat_relic_metal) matByName.mat_relic_metal.color.set(p.metal);
    if (matByName.mat_relic_brass) matByName.mat_relic_brass.color.set(p.brass);
    if (matByName.mat_lens_glass) matByName.mat_lens_glass.color.set(p.lens);
    if (matByName.mat_bio_core) {
      matByName.mat_bio_core.color.set(cHex);
      setDayEmissive(matByName.mat_bio_core, cHex, 0.24);
      setNightEmissive(matByName.mat_bio_core, cHex, 1.45);
    }
    if (matByName.mat_plinth_glyph) {
      setDayEmissive(matByName.mat_plinth_glyph, cHex, 0.15);
      setNightEmissive(matByName.mat_plinth_glyph, cHex, 1.15);
    }
  });

  const makeSkullSection = (rx, ryTop, ryBot, templePinch = 0.08) => {
    const pts = [];
    const n = 14;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const ry = sa >= 0 ? ryTop : ryBot;
      const pinch = sa > 0.15 && sa < 0.72 ? (1.0 - templePinch * Math.abs(ca)) : 1.0;
      const crownNarrow = sa > 0.65 ? (1.0 - 0.12 * (sa - 0.65)) : 1.0;
      pts.push([ca * rx * pinch * crownNarrow, sa * ry]);
    }
    return pts;
  };

  // --- 1. Relic Plinth Base & Cervical Spine Support (animGroup) ---
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH * 0.36],
    [L.rPlinthBot * 0.90, L.plinthH * 0.62],
    [L.rPlinthTop, L.plinthH * 0.68],
    [L.rPlinthTop, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('skull_plinth_base', plinthGeo, matMetal));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthTop * 0.84, 0],
    [L.rPlinthTop * 0.84, 0.018 * S],
    [L.rPlinthTop * 0.74, 0.028 * S],
    [0, 0.028 * S]
  ], 8));
  const plinthCollar = makeMesh('skull_plinth_collar', plinthCollarGeo, matCavity);
  plinthCollar.position.set(0, L.plinthH - 0.004 * S, 0);
  animGroup.add(plinthCollar);
  plinthCollarGeo.dispose();

  const medallionPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.058 * S, 0.014 * S], [0.050 * S, 0.020 * S], [0, 0.020 * S]
  ], 16));
  const medallionPlate = markNamedPart(makeMesh('skull_plinth_medallion', medallionPlateGeo, matBrass));
  medallionPlate.rotation.x = Math.PI * 0.5;
  medallionPlate.position.set(0, L.plinthH * 0.44, L.rPlinthBot * 0.90);
  animGroup.add(medallionPlate);
  medallionPlateGeo.dispose();

  mountSurfaceDecal('skull_plinth_glyph', medallionPlate, matPlinthGlyph, [0.092 * S, 0.092 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.052 * S, 0.008 * S, 1, 2.8));
  for (const angDeg of [45, 135, 225, 315]) {
    const rad = (angDeg * Math.PI) / 180;
    const clampMesh = makeMesh(`skull_plinth_clamp_${angDeg}`, clampGeo, matBrass);
    clampMesh.position.set(Math.sin(rad) * L.rPlinthTop * 0.94, L.plinthH * 0.76, Math.cos(rad) * L.rPlinthTop * 0.94);
    clampMesh.rotation.y = rad;
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  // Cervical Spine Vertebrae anchoring rear mandible into plinth
  const vertGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.064 * S, 0.018 * S], [0.052 * S, 0.036 * S], [0.062 * S, 0.052 * S], [0, 0.052 * S]
  ], lodSeg(12, 8));
  for (const [vi, vy, vz] of [[1, L.plinthH + 0.008 * S, -0.072 * S], [2, L.plinthH + 0.054 * S, -0.088 * S]]) {
    const vert = markNamedPart(makeMesh(`skull_vertebra_${vi}`, vertGeo, matRidge));
    vert.position.set(0, vy, vz);
    vert.rotation.x = -0.18;
    animGroup.add(vert);
  }
  vertGeo.dispose();

  // Front cradle struts supporting lower jawbone cleanly
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `skull_cradle_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.095 * S, L.plinthH + 0.006 * S, 0.055 * S],
      [sx * 0.078 * S, L.mandibleY + 0.004 * S, 0.092 * S],
      [0.014 * S, 0.011 * S],
      matMetal,
      { embed: 0.016 * S, parent: animGroup }
    );
  }

  // --- 2. Lower Mandible & Lower Teeth (animGroup) ---
  const mandiblePts = [
    [-0.125 * S, L.hingeY - 0.005 * S, L.hingeZ + 0.004 * S],
    [-0.118 * S, L.mandibleY + 0.025 * S, -0.025 * S],
    [-0.088 * S, L.mandibleY + 0.006 * S, 0.088 * S],
    [-0.042 * S, L.mandibleY - 0.004 * S, 0.148 * S],
    [0,          L.mandibleY - 0.008 * S, 0.166 * S],
    [0.042 * S,  L.mandibleY - 0.004 * S, 0.148 * S],
    [0.088 * S,  L.mandibleY + 0.006 * S, 0.088 * S],
    [0.118 * S,  L.mandibleY + 0.025 * S, -0.025 * S],
    [0.125 * S,  L.hingeY - 0.005 * S, L.hingeZ + 0.004 * S]
  ];
  const mandibleRadii = [0.022 * S, 0.028 * S, 0.026 * S, 0.024 * S, 0.028 * S, 0.024 * S, 0.026 * S, 0.028 * S, 0.022 * S];
  const mandibleGeo = makeTaperedTube(mandiblePts, mandibleRadii, lodSeg(24, 16), lodSeg(10, 8), {
    profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0], capEnds: true
  });
  const mandibleMesh = markNamedPart(makeMesh('skull_mandible_arch', mandibleGeo, matBone));
  animGroup.add(mandibleMesh);
  mandibleGeo.dispose();

  const chinKeelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.046 * S, 0.012 * S, 2, 2.3, 0.76));
  const chinKeel = makeMesh('skull_chin_keel', chinKeelGeo, matRidge);
  chinKeel.position.set(0, L.mandibleY - 0.016 * S, 0.162 * S);
  chinKeel.rotation.x = 0.22;
  animGroup.add(chinKeel);
  chinKeelGeo.dispose();

  const lowerToothGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.010 * S, 0.016 * S], [0.004 * S, 0.044 * S], [0, 0.050 * S]
  ], 8);
  const toothAngles = [-0.62, -0.36, -0.13, 0.13, 0.36, 0.62];
  for (const [ti, ta] of toothAngles.entries()) {
    const isFang = ti === 0 || ti === 5;
    const tMesh = makeMesh(`skull_tooth_low_${ti + 1}`, lowerToothGeo, matTeeth);
    tMesh.position.set(Math.sin(ta) * 0.088 * S, L.mandibleY + 0.006 * S, 0.080 * S + Math.cos(ta) * 0.084 * S);
    tMesh.scale.set(isFang ? 1.15 : 0.85, isFang ? 1.18 : 0.82, isFang ? 1.15 : 0.85);
    tMesh.rotation.set(0.10, ta, -Math.sin(ta) * 0.12);
    animGroup.add(tMesh);
  }
  lowerToothGeo.dispose();

  // TMJ Mechanical Hinge Knuckles bridging mandible to lid_pivot
  const tmjGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [0.032 * S, -0.022 * S], [0.036 * S, -0.008 * S], [0.036 * S, 0.008 * S], [0.032 * S, 0.022 * S], [0, 0.022 * S]
  ], 12));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tmj = markNamedPart(makeMesh(`skull_tmj_${sx > 0 ? 'l' : 'r'}`, tmjGeo, matMetal));
    tmj.rotation.z = Math.PI * 0.5;
    tmj.position.set(sx * 0.128 * S, L.hingeY, L.hingeZ);
    animGroup.add(tmj);

    const pin = makeMesh(`skull_tmj_pin_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    pin.position.set(sx * 0.150 * S, L.hingeY, L.hingeZ);
    animGroup.add(pin);
  }
  tmjGeo.dispose();

  // --- 3. Glowing Alien Bio-Core inside Oral/Cranial Vault (core_pivot) ---
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.mandibleY + 0.072 * S, 0.022 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 1)));
  const coreMesh = markNamedPart(makeMesh('skull_bio_core', coreGeo, matCore, false));
  coreMesh.scale.set(0.92, 1.18, 0.92);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const coreBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.044 * S, 0.026 * S], [0.026 * S, 0.040 * S], [0, 0.040 * S]
  ], 8));
  const coreBase = makeMesh('skull_core_cradle', coreBaseGeo, matBrass);
  coreBase.position.set(0, L.plinthH + 0.018 * S, 0.022 * S);
  animGroup.add(coreBase);
  coreBaseGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3;
    makeStrutBetween(
      `skull_core_prong_${i + 1}`,
      [Math.cos(a) * 0.038 * S, L.plinthH + 0.042 * S, 0.022 * S + Math.sin(a) * 0.038 * S],
      [Math.cos(a) * 0.054 * S, L.mandibleY + 0.064 * S, 0.022 * S + Math.sin(a) * 0.054 * S],
      [0.008 * S, 0.005 * S],
      matBrass,
      { embed: 0.010 * S, parent: animGroup }
    );
  }

  // --- 4. Hinged Upper Alien Cranium (lid_pivot -> lid_open_offset) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.68, 0, 0] });

  const craniumPath = [
    [0, 0.145 * S, -L.skullLenBack],
    [0, 0.155 * S, -L.skullLenBack * 0.55],
    [0, 0.125 * S, -0.020 * S],
    [0, 0.088 * S,  0.105 * S],
    [0, 0.038 * S,  0.205 * S],
    [0, -0.015 * S, L.skullLenFront]
  ];
  const craniumStations = [
    { t: 0.00, profile: makeSkullSection(0.058 * S, 0.068 * S, 0.042 * S, 0.04) },
    { t: 0.24, profile: makeSkullSection(0.132 * S, 0.138 * S, 0.082 * S, 0.06) },
    { t: 0.52, profile: makeSkullSection(L.skullHalfW, 0.162 * S, 0.098 * S, 0.10) },
    { t: 0.74, profile: makeSkullSection(0.142 * S, 0.134 * S, 0.088 * S, 0.12) },
    { t: 0.90, profile: makeSkullSection(0.104 * S, 0.082 * S, 0.066 * S, 0.06) },
    { t: 1.00, profile: makeSkullSection(0.068 * S, 0.044 * S, 0.040 * S, 0.02) }
  ];
  const craniumGeo = makeLoftSurface(craniumPath, craniumStations, {
    tubularSeg: lodSeg(20, 14),
    radialSeg: lodSeg(16, 12),
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const craniumMesh = markNamedPart(makeMesh('skull_cranium_main', craniumGeo, matBone));
  lidOffset.add(craniumMesh);
  craniumGeo.dispose();

  // Maxilla Upper Jaw Block & Dark Palate Cavity
  const maxillaGeo = makeRoundedBox(0.156 * S, 0.072 * S, 0.128 * S, 0.022 * S, 2, 2.35, 0.82);
  const maxillaMesh = markNamedPart(makeMesh('skull_maxilla', maxillaGeo, matBone));
  maxillaMesh.position.set(0, -0.038 * S, 0.195 * S);
  lidOffset.add(maxillaMesh);
  maxillaGeo.dispose();

  const palateGeo = makeRoundedBox(0.124 * S, 0.022 * S, 0.106 * S, 0.008 * S, 1, 2.6);
  const palateMesh = makeMesh('skull_palate_cavity', palateGeo, matCavity);
  palateMesh.position.set(0, -0.068 * S, 0.186 * S);
  lidOffset.add(palateMesh);
  palateGeo.dispose();

  // Upper Fangs & Teeth
  const upperToothGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.011 * S, -0.018 * S], [0.004 * S, -0.048 * S], [0, -0.056 * S]
  ], 8);
  for (const [ti, ta] of toothAngles.entries()) {
    const isFang = ti === 0 || ti === 5;
    const uTooth = makeMesh(`skull_tooth_up_${ti + 1}`, upperToothGeo, matTeeth);
    uTooth.position.set(Math.sin(ta) * 0.080 * S, -0.062 * S, 0.172 * S + Math.cos(ta) * 0.076 * S);
    uTooth.scale.set(isFang ? 1.24 : 0.86, isFang ? 1.28 : 0.82, isFang ? 1.24 : 0.86);
    uTooth.rotation.set(-0.08, ta, Math.sin(ta) * 0.10);
    lidOffset.add(uTooth);
  }
  upperToothGeo.dispose();

  // Iconic Slanted Almond Alien Eye Sockets (Left & Right)
  const makeAlmondOrbitPts = (rx, ry) => {
    const pts = [];
    const n = 14;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const taperX = ca > 0 ? 1.18 : 0.86;
      const taperY = ca > 0 ? (1.0 - 0.22 * ca) : (1.0 + 0.12 * ca);
      pts.push([ca * rx * taperX, sa * ry * taperY, -Math.pow(ca, 2) * 0.016 * S]);
    }
    return pts;
  };
  const orbitRimGeo = makeTaperedTube(makeAlmondOrbitPts(0.054 * S, 0.036 * S), 0.013 * S, lodSeg(18, 12), 8, {
    closed: true, profile: 'd_trim', aspect: 1.15
  });
  const orbitCavityGeo = makeSmoothBlob(0.046 * S, {
    wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.18, scaleY: 0.78, scaleZ: 0.45, seed: 3
  });
  const eyeCoreGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.010 * S], [0.014 * S, 0.018 * S], [0, 0.020 * S]
  ], 12);
  const eyeLensGeo = makeSmoothBlob(0.042 * S, {
    wSeg: 12, hSeg: 10, amp: 0.01, freq: 1.5, scaleX: 1.15, scaleY: 0.74, scaleZ: 0.46, seed: 5
  });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eyeGrp = makeOffsetGroup(lidOffset, `skull_orbit_${tag}_offset`, {
      rot: [-0.22, sx * 0.42, sx * 0.34],
      pos: [sx * 0.082 * S, 0.078 * S, 0.205 * S]
    });

    const rim = markNamedPart(makeMesh(`skull_orbit_rim_${tag}`, orbitRimGeo, matRidge));
    if (sx < 0) rim.rotation.z = Math.PI;
    eyeGrp.add(rim);

    const cav = makeMesh(`skull_orbit_cavity_${tag}`, orbitCavityGeo, matCavity);
    cav.position.set(0, 0, -0.014 * S);
    eyeGrp.add(cav);

    const eCore = markNamedPart(makeMesh(`skull_eye_core_${tag}`, eyeCoreGeo, matCore, false));
    eCore.rotation.x = Math.PI * 0.5;
    eCore.position.set(0, 0, -0.002 * S);
    eyeGrp.add(eCore);

    const lens = makeMesh(`skull_eye_lens_${tag}`, eyeLensGeo, matLens, false);
    lens.position.set(0, 0, 0.004 * S);
    eyeGrp.add(lens);

    // Flared Zygomatic Cheekbone Arch
    const cheekPts = [
      [sx * 0.085 * S, 0.018 * S, 0.215 * S],
      [sx * 0.146 * S, 0.012 * S, 0.125 * S],
      [sx * 0.148 * S, 0.022 * S, 0.025 * S],
      [sx * 0.122 * S, 0.014 * S, -0.032 * S]
    ];
    const cheekGeo = makeTaperedTube(cheekPts, [0.016 * S, 0.020 * S, 0.017 * S, 0.015 * S], 12, 8, {
      profile: 'd_trim', aspect: 1.25, capEnds: true
    });
    const cheekMesh = markNamedPart(makeMesh(`skull_cheekbone_${tag}`, cheekGeo, matRidge));
    lidOffset.add(cheekMesh);
    cheekGeo.dispose();
  }
  orbitRimGeo.dispose(); orbitCavityGeo.dispose(); eyeCoreGeo.dispose(); eyeLensGeo.dispose();

  // Nasal Slit Bridge & Twin Recessed Nostrils
  const nasalBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.036 * S, 0.006 * S, 1, 2.5, 0.72));
  const nasalBridge = makeMesh('skull_nasal_bridge', nasalBridgeGeo, matRidge);
  nasalBridge.position.set(0, 0.026 * S, 0.252 * S);
  nasalBridge.rotation.x = -0.32;
  lidOffset.add(nasalBridge);
  nasalBridgeGeo.dispose();

  const nostrilGeo = makeRoundedBox(0.011 * S, 0.038 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const nostril = makeMesh(`skull_nostril_${sx > 0 ? 'l' : 'r'}`, nostrilGeo, matCavity);
    nostril.position.set(sx * 0.018 * S, 0.016 * S, 0.250 * S);
    nostril.rotation.set(-0.28, sx * 0.26, -sx * 0.16);
    lidOffset.add(nostril);
  }
  nostrilGeo.dispose();

  // Cranial Suture Seams & Rear Occipital Hardware (Top-Down & Back-3/4 Polish)
  const suturePts = [
    [0, 0.125 * S, 0.205 * S],
    [0, 0.215 * S, 0.105 * S],
    [0, 0.282 * S, -0.020 * S],
    [0, 0.285 * S, -L.skullLenBack * 0.56],
    [0, 0.208 * S, -L.skullLenBack * 0.96]
  ];
  const sutureGeo = makeTaperedTube(suturePts, [0.008 * S, 0.011 * S, 0.012 * S, 0.010 * S, 0.007 * S], 16, 6, {
    profile: 'd_trim', aspect: 1.2, normalHint: [0, 1, 0], capEnds: true
  });
  const sutureMesh = makeMesh('skull_suture_sagittal', sutureGeo, matRidge);
  lidOffset.add(sutureMesh);
  sutureGeo.dispose();

  const occipitalPortGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.046 * S, 0.016 * S], [0.034 * S, 0.028 * S], [0, 0.028 * S]
  ], 10));
  const occipitalPort = markNamedPart(makeMesh('skull_occipital_port', occipitalPortGeo, matMetal));
  occipitalPort.rotation.x = -Math.PI * 0.5 + 0.35;
  occipitalPort.position.set(0, 0.148 * S, -L.skullLenBack + 0.012 * S);
  lidOffset.add(occipitalPort);
  occipitalPortGeo.dispose();

  const occipitalNodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const occipitalNode = makeMesh('skull_occipital_node', occipitalNodeGeo, matCore, false);
  occipitalNode.position.set(0, 0.140 * S, -L.skullLenBack - 0.010 * S);
  lidOffset.add(occipitalNode);
  occipitalNodeGeo.dispose();

  // Asymmetric Hero Detail: Left Temple Relic Repair Clasp + Rivets
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.056 * S, 0.088 * S, 0.005 * S, 1, 2.8));
  const templeClasp = markNamedPart(makeMesh('skull_temple_clasp_l', claspGeo, matBrass));
  templeClasp.position.set(L.skullHalfW * 0.90, 0.145 * S, 0.045 * S);
  templeClasp.rotation.set(0.15, 0.24, -0.22);
  lidOffset.add(templeClasp);
  claspGeo.dispose();

  for (const rz of [-0.026 * S, 0.026 * S]) {
    const criv = makeMesh(`skull_clasp_rivet_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
    criv.position.set(L.skullHalfW * 0.96, 0.145 * S, 0.045 * S + rz);
    lidOffset.add(criv);
  }
  rivetGeo.dispose();

  // --- 5. Optional Neural Crown Crest & Parietal Ribs (hasNeuralCrown structure knob) ---
  if (L.hasNeuralCrown) {
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.026 * S, 0], [0.028 * S, 0], [0.008 * S, 0.062 * S], [-0.036 * S, 0.072 * S]],
      0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const finSpecs = [
      [1, 0.195 * S,  0.110 * S, 0.72, -0.35],
      [2, 0.258 * S,  0.025 * S, 0.95, -0.20],
      [3, 0.285 * S, -0.075 * S, 1.08, -0.05],
      [4, 0.268 * S, -L.skullLenBack * 0.62, 0.96, 0.18],
      [5, 0.212 * S, -L.skullLenBack * 0.90, 0.74, 0.42]
    ];
    for (const [fi, fy, fz, fScale, fRotX] of finSpecs) {
      const fin = markNamedPart(makeMesh(`skull_crest_fin_${fi}`, finGeo, matRidge));
      fin.position.set(0, fy, fz);
      fin.scale.setScalar(fScale);
      fin.rotation.x = fRotX;
      lidOffset.add(fin);
    }
    finGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const ribPts = [
        [sx * 0.105 * S, 0.165 * S,  0.145 * S],
        [sx * 0.158 * S, 0.205 * S,  0.035 * S],
        [sx * 0.145 * S, 0.218 * S, -L.skullLenBack * 0.48],
        [sx * 0.088 * S, 0.188 * S, -L.skullLenBack * 0.88]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.009 * S, 0.014 * S, 0.013 * S, 0.008 * S], 14, 8, {
        profile: 'd_trim', aspect: 1.25, capEnds: true
      });
      const rib = markNamedPart(makeMesh(`skull_neural_rib_${tag}`, ribGeo, matMetal));
      lidOffset.add(rib);
      ribGeo.dispose();

      const bead = makeMesh(`skull_synapse_${tag}`, beadGeo, matCore, false);
      bead.position.set(sx * 0.160 * S, 0.208 * S, 0.035 * S);
      lidOffset.add(bead);
    }
    beadGeo.dispose();
  }

  // --- 6. Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.mandibleY + 0.072 * S, 0.022 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hasNeuralCrown ? 0.355 * S : 0.292 * S, -0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH + 0.012 * S, L.rPlinthTop * 0.85], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_skull_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_skull_cranium',
    type: 'sphere',
    parentNode: lidOffset,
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
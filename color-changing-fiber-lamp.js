// Asset: color_changing_fiber_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi tabletop fiber-optic lamp with rotating RGB LED core, crystal dome, and multi-tier glowing fiber spray.
export const meta = {
  id: 'color_changing_fiber_lamp',
  name: 'Color-Changing Fiber Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_emitter', 'ambient_decor', 'customizable_colorway'],
  sceneTags: ['lamp', 'lighting', 'fiber_optic', 'rgb', 'retro_tech', 'desk_decor', 'luminaire'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper emitter crown anchor for floating ambient sparkle VFX',
    interior_socket: 'Internal LED emitter throat for color-filter or crystal core swaps',
    slot_1: 'Front-right pedestal rim perch for tiny decorative charms or tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'prism_pearl',
      options: ['prism_pearl', 'midnight_nebula', 'retro_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fiberHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.18,
      max: 0.38,
      step: 0.02
    },
    hasCrystalDome: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    fiberTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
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
      label: 'Prism Pearl Lamp',
      values: { colorway: 'prism_pearl', accentColor: '', fiberHeight: 0.28, hasCrystalDome: true, fiberTiers: 3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Mini',
      values: { colorway: 'retro_chrome', accentColor: '', fiberHeight: 0.18, hasCrystalDome: false, fiberTiers: 2, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Nebula Fountain',
      values: { colorway: 'midnight_nebula', accentColor: '', fiberHeight: 0.38, hasCrystalDome: true, fiberTiers: 3, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Prism Glow',
      values: { colorway: 'midnight_nebula', accentColor: '#00E5FF', fiberHeight: 0.30, hasCrystalDome: true, fiberTiers: 3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Tall Bouquet',
      values: { colorway: 'retro_chrome', accentColor: '#FF3B6B', fiberHeight: 0.34, hasCrystalDome: false, fiberTiers: 3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_lava_lamp',
    'crystal_plasma_globe',
    'neon_desk_sign',
    'smart_rgb_nightlight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['prism_pearl', 'midnight_nebula', 'retro_chrome'], 'prism_pearl');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fiberHeight = clamp(options.fiberHeight, 0.18, 0.38, 0.28);
  const hasCrystalDome = options.hasCrystalDome !== undefined ? Boolean(options.hasCrystalDome) : true;
  const fiberTiers = clampInt(options.fiberTiers, 2, 3, 3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, fiberHeight, hasCrystalDome, fiberTiers, nightMode, scale: scaleVal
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
    prism_pearl: {
      base: '#F2ECE4',
      trim: '#C9D2DC',
      rubber: '#343A44',
      strand: '#DCEEFF',
      tipA: '#00E5FF',
      tipB: '#FF3B6B',
      tipC: '#FF9E2C'
    },
    midnight_nebula: {
      base: '#2D3448',
      trim: '#D4A24C',
      rubber: '#1E222C',
      strand: '#C8DCFF',
      tipA: '#9D4EDD',
      tipB: '#00E5FF',
      tipC: '#FF4D94'
    },
    retro_chrome: {
      base: '#9BA7B6',
      trim: '#E0B45A',
      rubber: '#2A2E35',
      strand: '#E4F4FF',
      tipA: '#3FB950',
      tipB: '#00E5FF',
      tipC: '#FFD166'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.prism_pearl;
  const tipAHex = resolveHex(accentColor, pal.tipA);

  const S = scaleVal;
  const footH = 0.014 * S;
  const baseH = 0.135 * S;
  const collarH = 0.036 * S;
  const rFoot = 0.092 * S;
  const rBaseBot = 0.088 * S;
  const rBaseWaist = 0.056 * S;
  const rCollar = 0.046 * S;
  const rThroat = 0.030 * S;
  const emitterY = footH + baseH + collarH;
  const coreY = footH + baseH + collarH * 0.55;
  const sprayH = fiberHeight * S;
  const rDial = 0.017 * S;
  const rCord = 0.0045 * S;
  const L = strictLayout({
    S, footH, baseH, collarH, rFoot, rBaseBot, rBaseWaist, rCollar, rThroat,
    emitterY, coreY, sprayH, rDial, rCord, hasCrystalDome, fiberTiers
  });

  const matRubber = makeMat('mat_lamp_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBase = makeMat('mat_lamp_base', 'primary_surface', {
    color: pal.base,
    roughness: Math.min(0.46, roleProfile.roughnessLadder.primary),
    metalness: colorway === 'retro_chrome' ? 0.42 : 0.08,
    hdrMetalness: colorway === 'retro_chrome' ? 0.78 : 0.12,
    clearcoat: 0.32,
    clearcoatRoughness: 0.24
  });
  const matChrome = makeMat('mat_lamp_chrome', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matThroat = makeMat('mat_lamp_throat', 'secondary_trim', {
    color: '#222730',
    roughness: 0.62,
    metalness: 0.18
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.strand,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.40,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matStrand = makeMat('mat_fiber_strand', 'glass_clear', {
    color: pal.strand,
    roughness: 0.16,
    metalness: 0.10,
    transparent: true,
    opacity: 0.62,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matLedCore = makeMat('mat_led_core', 'emissive_core', {
    color: tipAHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: tipAHex,
    emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: tipAHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: tipAHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matTipA = makeMat('mat_fiber_tip_a', 'emissive_core', {
    color: tipAHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: tipAHex,
    emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: tipAHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: tipAHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matTipB = makeMat('mat_fiber_tip_b', 'emissive_core', {
    color: pal.tipB,
    roughness: 0.12,
    metalness: 0.10,
    emissive: pal.tipB,
    emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: pal.tipB,
    dayEmissiveIntensity: 0.30,
    nightEmissive: pal.tipB,
    nightEmissiveIntensity: 1.55
  });
  const matTipC = makeMat('mat_fiber_tip_c', 'emissive_core', {
    color: pal.tipC,
    roughness: 0.12,
    metalness: 0.10,
    emissive: pal.tipC,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: pal.tipC,
    dayEmissiveIntensity: 0.28,
    nightEmissive: pal.tipC,
    nightEmissiveIntensity: 1.45
  });

  registerMaterialEffect(matLedCore, { pulseHz: 0.65, pulseAmpRange: [0.78, 1.22] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.prism_pearl;
    const aHex = rHex(applied.accentColor, p.tipA);
    if (matByName.mat_lamp_base) matByName.mat_lamp_base.color.set(p.base);
    if (matByName.mat_lamp_chrome) matByName.mat_lamp_chrome.color.set(p.trim);
    if (matByName.mat_lamp_rubber) matByName.mat_lamp_rubber.color.set(p.rubber);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.strand);
    if (matByName.mat_fiber_strand) matByName.mat_fiber_strand.color.set(p.strand);
    if (matByName.mat_led_core) {
      matByName.mat_led_core.color.set(aHex);
      setDayEmissive(matByName.mat_led_core, aHex, 0.35);
      setNightEmissive(matByName.mat_led_core, aHex, 1.55);
    }
    if (matByName.mat_fiber_tip_a) {
      matByName.mat_fiber_tip_a.color.set(aHex);
      setDayEmissive(matByName.mat_fiber_tip_a, aHex, 0.32);
      setNightEmissive(matByName.mat_fiber_tip_a, aHex, 1.65);
    }
    if (matByName.mat_fiber_tip_b) {
      matByName.mat_fiber_tip_b.color.set(p.tipB);
      setDayEmissive(matByName.mat_fiber_tip_b, p.tipB, 0.30);
      setNightEmissive(matByName.mat_fiber_tip_b, p.tipB, 1.55);
    }
    if (matByName.mat_fiber_tip_c) {
      matByName.mat_fiber_tip_c.color.set(p.tipC);
      setDayEmissive(matByName.mat_fiber_tip_c, p.tipC, 0.28);
      setNightEmissive(matByName.mat_fiber_tip_c, p.tipC, 1.45);
    }
  });

  const segLathe = lodSeg(24, 14);

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.94, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.98, L.footH],
    [0, L.footH]
  ], segLathe);
  const footMesh = markNamedPart(makeMesh('lamp_rubber_foot', footGeo, matRubber));
  animGroup.add(footMesh);
  footGeo.dispose();

  const lowerRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.footH - 0.002 * S],
    [L.rBaseBot * 1.03, L.footH - 0.002 * S],
    [L.rBaseBot * 1.04, L.footH + 0.012 * S],
    [L.rBaseBot * 0.98, L.footH + 0.018 * S],
    [0, L.footH + 0.018 * S]
  ], segLathe));
  const lowerRing = markNamedPart(makeMesh('lamp_lower_bezel', lowerRingGeo, matChrome));
  animGroup.add(lowerRing);
  lowerRingGeo.dispose();

  const baseGeo = makeLatheProfile([
    [0, L.footH + 0.010 * S],
    [L.rBaseBot * 0.98, L.footH + 0.010 * S],
    [L.rBaseBot * 0.96, L.footH + L.baseH * 0.16],
    [L.rBaseBot * 0.84, L.footH + L.baseH * 0.42],
    [L.rBaseWaist * 1.08, L.footH + L.baseH * 0.68],
    [L.rBaseWaist * 0.96, L.footH + L.baseH * 0.88],
    [L.rCollar * 0.96, L.footH + L.baseH],
    [0, L.footH + L.baseH]
  ], segLathe);
  const baseMesh = markNamedPart(makeMesh('lamp_pedestal_body', baseGeo, matBase));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.baseH * 0.66, 0.012 * S, 0.0035 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * (Math.PI * 0.5);
    const rib = makeMesh(`lamp_flute_rib_${i + 1}`, ribGeo, matChrome);
    const rMid = (L.rBaseBot * 0.86 + L.rBaseWaist) * 0.5 - 0.003 * S;
    rib.position.set(Math.sin(ang) * rMid, L.footH + L.baseH * 0.52, Math.cos(ang) * rMid);
    rib.rotation.y = ang;
    rib.rotation.x = -0.22;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.footH + L.baseH - 0.008 * S],
    [L.rCollar * 0.98, L.footH + L.baseH - 0.008 * S],
    [L.rCollar * 1.08, L.footH + L.baseH + L.collarH * 0.35],
    [L.rCollar * 1.14, L.footH + L.baseH + L.collarH * 0.82],
    [L.rCollar * 1.02, L.emitterY],
    [L.rThroat * 1.05, L.emitterY],
    [L.rThroat * 0.96, L.emitterY - 0.014 * S],
    [0, L.emitterY - 0.014 * S]
  ], segLathe));
  const collarMesh = markNamedPart(makeMesh('lamp_emitter_collar', collarGeo, matChrome));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const throatGeo = makeLatheProfile([
    [0, L.emitterY - 0.018 * S],
    [L.rThroat * 0.98, L.emitterY - 0.018 * S],
    [L.rThroat * 0.98, L.emitterY - 0.004 * S],
    [0, L.emitterY - 0.004 * S]
  ], lodSeg(16, 10));
  const throatMesh = markNamedPart(makeMesh('lamp_emitter_throat', throatGeo, matThroat));
  animGroup.add(throatMesh);
  throatGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y' }
  }));

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rThroat * 0.72, 1)));
  const coreGem = markNamedPart(makeMesh('lamp_led_core', coreGemGeo, matLedCore, false));
  coreGem.scale.set(1.0, 0.78, 1.0);
  coreGem.position.set(0, L.collarH * 0.42, 0);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  const wheelChipGeo = makeRoundedBox(0.012 * S, 0.007 * S, 0.012 * S, 0.002 * S, 1, 2.4);
  const chipMats = [matTipA, matTipB, matTipC];
  for (let c = 0; c < 3; c++) {
    const cAng = (c / 3) * Math.PI * 2;
    const chip = makeMesh(`lamp_color_wheel_led_${c + 1}`, wheelChipGeo, chipMats[c], false);
    chip.position.set(Math.sin(cAng) * L.rThroat * 0.56, L.collarH * 0.24, Math.cos(cAng) * L.rThroat * 0.56);
    corePivot.add(chip);
  }
  wheelChipGeo.dispose();

  if (L.hasCrystalDome) {
    const domeGeo = makeLatheProfile([
      [0, L.emitterY - 0.008 * S],
      [L.rThroat * 1.02, L.emitterY - 0.008 * S],
      [L.rThroat * 1.08, L.emitterY + 0.012 * S],
      [L.rThroat * 0.88, L.emitterY + 0.030 * S],
      [L.rThroat * 0.46, L.emitterY + 0.042 * S],
      [0, L.emitterY + 0.046 * S]
    ], lodSeg(16, 10));
    const domeMesh = markNamedPart(makeMesh('lamp_crystal_dome', domeGeo, matGlass, false));
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.008 * S, 0], [0.008 * S, 0], [0.005 * S, 0.026 * S], [0, 0.034 * S], [-0.005 * S, 0.026 * S]],
      0.005 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ));
    for (let p = 0; p < 6; p++) {
      const pAng = (p / 6) * Math.PI * 2;
      const petal = makeMesh(`lamp_crown_petal_${p + 1}`, petalGeo, matChrome);
      petal.position.set(Math.sin(pAng) * (L.rCollar * 0.96), L.emitterY - 0.004 * S, Math.cos(pAng) * (L.rCollar * 0.96));
      petal.rotation.y = pAng;
      petal.rotation.x = 0.34;
      animGroup.add(petal);
    }
    petalGeo.dispose();
  }

  const ctrlY = L.footH + L.baseH * 0.34;
  const ctrlZ = L.rBaseBot * 0.82;
  const ctrlBayGeo = makeRecessedPanel(0.068 * S, 0.048 * S, 0.024 * S, 0.008 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' });
  const ctrlBay = markNamedPart(makeMesh('lamp_control_bay', ctrlBayGeo, matChrome));
  ctrlBay.position.set(0, ctrlY, ctrlZ);
  ctrlBay.rotation.x = -0.22;
  animGroup.add(ctrlBay);
  ctrlBayGeo.dispose();

  const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial * 0.94, 0.011 * S],
    [L.rDial * 0.86, 0.014 * S],
    [0, 0.014 * S]
  ], lodSeg(18, 12)));
  const dialMesh = markNamedPart(makeMesh('lamp_mode_dial', dialGeo, matBase));
  dialMesh.position.set(-0.009 * S, ctrlY + 0.001 * S, ctrlZ + 0.008 * S);
  dialMesh.rotation.x = Math.PI * 0.5 - 0.22;
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  const btnMesh = markNamedPart(makeMesh('lamp_power_button', btnGeo, matLedCore, false));
  btnMesh.position.set(0.018 * S, ctrlY + 0.001 * S, ctrlZ + 0.011 * S);
  btnMesh.rotation.x = -0.22;
  animGroup.add(btnMesh);
  btnGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_lamp_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E2430';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    const cols = ['#00E5FF', '#FF3B6B', '#FF9E2C', '#3FB950', '#9D4EDD', '#FFD166'];
    for (let k = 0; k < cols.length; k++) {
      const a0 = (k / cols.length) * Math.PI * 2;
      const a1 = ((k + 1) / cols.length) * Math.PI * 2;
      ctx2d.strokeStyle = cols[k];
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.34, a0 + 0.06, a1 - 0.06);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RGB', cx, cy, w * 0.44);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.16 });
  mountSurfaceDecal('lamp_dial_face_decal', dialMesh, matDialDecal, [L.rDial * 1.56, L.rDial * 1.56], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const rearPortGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const rearPort = markNamedPart(makeMesh('lamp_rear_power_port', rearPortGeo, matRubber));
  rearPort.position.set(0, L.footH + 0.026 * S, -L.rBaseBot * 0.88);
  animGroup.add(rearPort);
  rearPortGeo.dispose();

  const strainGeo = makeLatheProfile([
    [0, 0],
    [0.009 * S, 0],
    [0.007 * S, 0.016 * S],
    [0.0055 * S, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(12, 8));
  const strainMesh = markNamedPart(makeMesh('lamp_cord_strain_relief', strainGeo, matRubber));
  strainMesh.rotation.x = -Math.PI * 0.5;
  strainMesh.position.set(-0.008 * S, L.footH + 0.018 * S, -L.rBaseBot * 0.96);
  animGroup.add(strainMesh);
  strainGeo.dispose();

  const cordPts = [
    [-0.008 * S, L.footH + 0.018 * S, -L.rBaseBot * 1.08],
    [-0.020 * S, L.rCord * 1.55, -L.rBaseBot * 1.32],
    [-0.052 * S, L.rCord, -L.rBaseBot * 1.46],
    [-0.088 * S, L.rCord, -L.rBaseBot * 1.30]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, lodSeg(12, 8), lodSeg(7, 5), { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('lamp_power_cord_stub', cordGeo, matRubber));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_lamp_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9D2DC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF3F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRISM FIBER 5V', w * 0.5, h * 0.44, w - 28);
    ctx2d.fillStyle = '#9AA6B8';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('RGB-LED MODEL 01', w * 0.5, h * 0.76, w - 28);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.42 });
  mountSurfaceDecal('lamp_rear_spec_plate', rearPort, matSpecDecal, [0.036 * S, 0.018 * S], {
    face: '-z',
    offsetUV: [0, 0.003 * S],
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const tierConfigs = L.fiberTiers === 3
    ? [
        { name: 'inner', count: 8, hMul: 1.00, spreadMul: 0.36, droopMul: 0.04, rOrigin: L.rThroat * 0.28, rTip: 0.0052 * S, matIdxOffset: 0 },
        { name: 'mid', count: 12, hMul: 0.88, spreadMul: 0.66, droopMul: 0.14, rOrigin: L.rThroat * 0.52, rTip: 0.0050 * S, matIdxOffset: 1 },
        { name: 'outer', count: 14, hMul: 0.72, spreadMul: 0.94, droopMul: 0.28, rOrigin: L.rThroat * 0.76, rTip: 0.0046 * S, matIdxOffset: 2 }
      ]
    : [
        { name: 'inner', count: 8, hMul: 0.98, spreadMul: 0.42, droopMul: 0.06, rOrigin: L.rThroat * 0.34, rTip: 0.0052 * S, matIdxOffset: 0 },
        { name: 'outer', count: 12, hMul: 0.76, spreadMul: 0.88, droopMul: 0.24, rOrigin: L.rThroat * 0.70, rTip: 0.0048 * S, matIdxOffset: 1 }
      ];

  const tipMats = [matTipA, matTipB, matTipC];
  const tipGeo = new THREE.SphereGeometry(0.0050 * S, lodSeg(6, 5), lodSeg(5, 4));
  const strandTubSeg = lodSeg(8, 5);
  const strandRadSeg = lodSeg(5, 4);

  for (let tIdx = 0; tIdx < tierConfigs.length; tIdx++) {
    const tc = tierConfigs[tIdx];
    const phaseShift = tIdx * 0.37;
    for (let i = 0; i < tc.count; i++) {
      const jitterAng = (rand() - 0.5) * 0.14;
      const jitterH = 0.93 + rand() * 0.14;
      const ang = phaseShift + (i / tc.count) * Math.PI * 2 + jitterAng;
      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);

      const maxSpread = L.sprayH * 0.62 * tc.spreadMul;
      const apexH = L.sprayH * tc.hMul * jitterH;
      const endY = L.emitterY + apexH * (1.0 - tc.droopMul);

      const p0 = [sinA * tc.rOrigin, L.emitterY - 0.010 * S, cosA * tc.rOrigin];
      const p1 = [sinA * (tc.rOrigin + maxSpread * 0.24), L.emitterY + apexH * 0.46, cosA * (tc.rOrigin + maxSpread * 0.24)];
      const p2 = [sinA * (tc.rOrigin + maxSpread * 0.66), L.emitterY + apexH * 0.94, cosA * (tc.rOrigin + maxSpread * 0.66)];
      const p3 = [sinA * (tc.rOrigin + maxSpread), endY, cosA * (tc.rOrigin + maxSpread)];

      const strandGeo = makeTaperedTube([p0, p1, p2, p3], [0.0020 * S, 0.0017 * S, 0.0014 * S, 0.0012 * S], strandTubSeg, strandRadSeg, { capEnds: true });
      const strand = makeMesh(`fiber_${tc.name}_${i + 1}`, strandGeo, matStrand, false);
      animGroup.add(strand);
      strandGeo.dispose();

      const tipMat = tipMats[(i + tc.matIdxOffset) % tipMats.length];
      const tip = makeMesh(`fiber_tip_${tc.name}_${i + 1}`, tipGeo, tipMat, false);
      tip.position.set(p3[0], p3[1], p3[2]);
      const tipScale = tc.rTip / (0.0050 * S);
      tip.scale.set(tipScale, tipScale, tipScale);
      animGroup.add(tip);
    }
  }
  tipGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.emitterY + L.sprayH, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('interior_socket', corePivot, [0, L.collarH * 0.42, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rBaseBot * 0.72, L.footH + 0.018 * S, L.rBaseBot * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([footMesh, baseMesh, collarMesh], {
    name: 'col_lamp_base',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_lamp_spray',
    type: 'sphere',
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
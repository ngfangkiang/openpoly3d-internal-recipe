// Asset: string_fairy_lights | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Wall-mounted stylized catenary string fairy lights with brass J-hooks, rotary dimmer box, glass globes, and optional double-strand bunting.
export const meta = {
  id: 'string_fairy_lights',
  name: 'String Fairy Lights',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['lighting', 'fairy_lights', 'string_lights', 'cozy', 'holiday', 'lamp', 'decor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Primary wall attachment plane centered between the two mounting plaques',
    slot_1: 'Center catenary apex for hanging charms, ornaments, or status VFX',
    slot_2: 'Bottom power inlet port on the dimmer controller box'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_bistro',
      options: ['warm_bistro', 'festive_pastel', 'nordic_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spanWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.4,
      max: 3.2,
      step: 0.2
    },
    bulbCount: {
      type: 'integer',
      group: 'structure',
      default: 7,
      min: 5,
      max: 11,
      step: 2
    },
    hasSecondStrand: {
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
      label: 'Warm Bistro Double Strand',
      values: { colorway: 'warm_bistro', accentColor: '', spanWidth: 2.2, bulbCount: 7, hasSecondStrand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Copper Single',
      values: { colorway: 'nordic_copper', accentColor: '', spanWidth: 1.4, bulbCount: 5, hasSecondStrand: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Festival Garland',
      values: { colorway: 'festive_pastel', accentColor: '', spanWidth: 3.2, bulbCount: 11, hasSecondStrand: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cozy Night Glow',
      values: { colorway: 'warm_bistro', accentColor: '#FF9E2C', spanWidth: 2.4, bulbCount: 9, hasSecondStrand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Nordic Cyan Single',
      values: { colorway: 'nordic_copper', accentColor: '#00E5FF', spanWidth: 2.6, bulbCount: 7, hasSecondStrand: false, nightMode: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_wall_sconce',
    'paper_festival_lantern',
    'patio_lantern_post',
    'cozy_desk_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_bistro', 'festive_pastel', 'nordic_copper'], 'warm_bistro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spanWidth = clamp(options.spanWidth, 1.4, 3.2, 2.2);
  const bulbCount = clampInt(options.bulbCount, 5, 11, 7);
  const hasSecondStrand = options.hasSecondStrand !== undefined ? Boolean(options.hasSecondStrand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, spanWidth, bulbCount, hasSecondStrand, nightMode, scale: scaleVal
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
    warm_bistro: {
      wood: '#8E5E36',
      cord: '#3A3532',
      hardware: '#D4A24C',
      iron: '#3E454E',
      clothA: '#C94A4A',
      clothB: '#E8C47C',
      glowA: '#FFAD42',
      glowB: '#FFD470',
      led: '#56D364'
    },
    festive_pastel: {
      wood: '#A67C52',
      cord: '#4A4E58',
      hardware: '#DFB664',
      iron: '#525A66',
      clothA: '#E86F8A',
      clothB: '#5BB8E8',
      glowA: '#FF6B9D',
      glowB: '#4CE0FF',
      led: '#00E5FF'
    },
    nordic_copper: {
      wood: '#6B4E37',
      cord: '#2C313A',
      hardware: '#C87D55',
      iron: '#343A42',
      clothA: '#3B6E5C',
      clothB: '#D9C7B0',
      glowA: '#FFB85C',
      glowB: '#FFE4A8',
      led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_bistro;
  const glowAHex = resolveHex(accentColor, pal.glowA);
  const glowBHex = resolveHex(accentColor, pal.glowB);

  const S = scaleVal;
  const spanW = spanWidth * S;
  const halfSpan = spanW * 0.5;
  const anchorY = 1.65 * S;
  const plaqueW = 0.14 * S;
  const plaqueH = 0.20 * S;
  const plaqueD = 0.032 * S;
  const hookZ = plaqueD + 0.068 * S;
  const sagPrimary = spanW * 0.21;
  const sagSecondary = spanW * 0.35;
  const bowPrimary = 0.038 * S;
  const bowSecondary = 0.072 * S;
  const rCord = 0.0085 * S;
  const rHook = 0.0095 * S;
  const rBulb = 0.038 * S;
  const rCore = 0.016 * S;
  const rRivet = 0.0095 * S;
  const rDial = 0.024 * S;
  const rLed = 0.0075 * S;
  const dropLen = 0.036 * S;
  const boxW = 0.125 * S;
  const boxH = 0.175 * S;
  const boxD = 0.052 * S;
  const boxY = anchorY - 0.32 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const secBulbCount = Math.max(3, bulbCount - 2);

  const L = strictLayout({
    S, spanW, halfSpan, anchorY, plaqueW, plaqueH, plaqueD, hookZ,
    sagPrimary, sagSecondary, bowPrimary, bowSecondary,
    rCord, rHook, rBulb, rCore, rRivet, rDial, rLed, dropLen,
    boxW, boxH, boxD, boxY, smoothVal, secBulbCount
  });

  const matWood = makeMat('mat_plaque_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matCord = makeMat('mat_braided_cord', 'secondary_trim', {
    color: pal.cord, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matClothA = makeMat('mat_bunting_a', 'cloth_accent', {
    color: pal.clothA, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matClothB = makeMat('mat_bunting_b', 'cloth_accent', {
    color: pal.clothB, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_bulb_glass', 'glass_clear', {
    color: '#FFFDF7', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide,
    transparentLayer: 'outer', renderOrder: 6
  });
  const matGlowA = makeMat('mat_bulb_glow_a', 'emissive_core', {
    color: glowAHex, roughness: 0.14, metalness: 0.08,
    emissive: glowAHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: glowAHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowAHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matGlowB = makeMat('mat_bulb_glow_b', 'emissive_core', {
    color: glowBHex, roughness: 0.14, metalness: 0.08,
    emissive: glowBHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowBHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowBHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_dimmer_led', 'emissive_core', {
    color: pal.led, roughness: 0.16, metalness: 0.10,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.4 : 0.30,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.30,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.4
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_bistro;
    const gA = rHex(applied.accentColor, p.glowA);
    const gB = rHex(applied.accentColor, p.glowB);
    if (matByName.mat_plaque_wood) matByName.mat_plaque_wood.color.set(p.wood);
    if (matByName.mat_braided_cord) matByName.mat_braided_cord.color.set(p.cord);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_bunting_a) matByName.mat_bunting_a.color.set(p.clothA);
    if (matByName.mat_bunting_b) matByName.mat_bunting_b.color.set(p.clothB);
    if (matByName.mat_bulb_glow_a) {
      matByName.mat_bulb_glow_a.color.set(gA);
      setDayEmissive(matByName.mat_bulb_glow_a, gA, 0.24);
      setNightEmissive(matByName.mat_bulb_glow_a, gA, 1.65);
    }
    if (matByName.mat_bulb_glow_b) {
      matByName.mat_bulb_glow_b.color.set(gB);
      setDayEmissive(matByName.mat_bulb_glow_b, gB, 0.22);
      setNightEmissive(matByName.mat_bulb_glow_b, gB, 1.55);
    }
    if (matByName.mat_dimmer_led) {
      matByName.mat_dimmer_led.color.set(p.led);
      setDayEmissive(matByName.mat_dimmer_led, p.led, 0.30);
      setNightEmissive(matByName.mat_dimmer_led, p.led, 1.4);
    }
  });

  // 1. Left & Right Wall Mounting Plaques, Rear Keyhole Plates, Escutcheons & J-Hooks
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.016 * S, {
    segments: 2, smoothness: L.smoothVal
  }));
  const escGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW * 0.62, L.plaqueH * 0.56, 0.014 * S, 0.008 * S, {
    segments: 2, smoothness: L.smoothVal
  }));
  const rearBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW * 0.54, L.plaqueH * 0.68, 0.008 * S, 0.004 * S, {
    segments: 1, smoothness: 2.5
  }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const hookSegs = lodSeg(14, 10);
  const hookPts = [
    [0, 0, L.plaqueD * 0.55],
    [0, -0.006 * S, L.plaqueD + 0.036 * S],
    [0, -0.022 * S, L.hookZ - 0.004 * S],
    [0, -0.008 * S, L.hookZ + 0.016 * S],
    [0, 0.022 * S, L.hookZ + 0.018 * S]
  ];
  const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube(hookPts, [L.rHook * 1.15, L.rHook, L.rHook, L.rHook * 0.92, L.rHook * 0.8], hookSegs, 8, {
    profile: 'round'
  }));
  const clampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [L.rCord * 1.65, -0.014 * S],
    [L.rCord * 1.85, 0],
    [L.rCord * 1.65, 0.014 * S],
    [0, 0.014 * S]
  ], lodSeg(10, 8)));

  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const px = sx * L.halfSpan;
    const plaque = markNamedPart(makeMesh(`wall_plaque_${sideTag}`, plaqueGeo, matWood));
    plaque.position.set(px, L.anchorY, L.plaqueD * 0.5);
    animGroup.add(plaque);

    const esc = makeMesh(`wall_escutcheon_${sideTag}`, escGeo, matHardware);
    esc.position.set(px, L.anchorY, L.plaqueD + 0.003 * S);
    animGroup.add(esc);

    const rearPlate = makeMesh(`wall_rear_plate_${sideTag}`, rearBracketGeo, matIron);
    rearPlate.position.set(px, L.anchorY, 0.004 * S);
    animGroup.add(rearPlate);

    for (const [ryTag, rySign] of [['top', 1], ['bot', -1]]) {
      const rivet = makeMesh(`plaque_rivet_${sideTag}_${ryTag}`, rivetGeo, matHardware);
      rivet.position.set(px, L.anchorY + rySign * (L.plaqueH * 0.36), L.plaqueD + 0.002 * S);
      animGroup.add(rivet);
    }

    const hook = markNamedPart(makeMesh(`wall_jhook_${sideTag}`, hookGeo, matIron));
    hook.position.set(px, L.anchorY, 0);
    animGroup.add(hook);

    const clampRing = makeMesh(`cord_clamp_${sideTag}`, clampGeo, matHardware);
    clampRing.position.set(px, L.anchorY - 0.010 * S, L.hookZ);
    clampRing.rotation.z = Math.PI * 0.5;
    animGroup.add(clampRing);
  }
  plaqueGeo.dispose();
  escGeo.dispose();
  rearBracketGeo.dispose();
  rivetGeo.dispose();
  hookGeo.dispose();
  clampGeo.dispose();

  // 2. Wall-Mounted Rotary Dimmer & Power Controller Box (Left Side Hero Asymmetry)
  const dimmerGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.016 * S, 0.012 * S, 0.008 * S, {
    upAxis: '+z'
  }));
  const dimmerBox = markNamedPart(makeMesh('dimmer_control_box', dimmerGeo, matIron));
  dimmerBox.position.set(-L.halfSpan, L.boxY, L.boxD * 0.5);
  animGroup.add(dimmerBox);
  dimmerGeo.dispose();

  const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial * 1.04, 0.009 * S],
    [L.rDial * 0.88, 0.022 * S],
    [L.rDial * 0.72, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(14, 10)));
  const dimmerDial = markNamedPart(makeMesh('dimmer_rotary_dial', dialGeo, matHardware));
  dimmerDial.position.set(-L.halfSpan, L.boxY - 0.018 * S, L.boxD - 0.011 * S);
  dimmerDial.rotation.x = Math.PI * 0.5;
  animGroup.add(dimmerDial);
  dialGeo.dispose();

  const ledMesh = makeMesh('dimmer_status_led', new THREE.SphereGeometry(L.rLed, 8, 6), matLed, false);
  ledMesh.position.set(-L.halfSpan + L.boxW * 0.24, L.boxY + L.boxH * 0.24, L.boxD - 0.009 * S);
  animGroup.add(ledMesh);

  const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.028 * S, 0.018 * S, 0.004 * S, {
    segments: 1, smoothness: 2.4
  }));
  const toggleSwitch = makeMesh('dimmer_toggle_switch', toggleGeo, matHardware);
  toggleSwitch.position.set(-L.halfSpan - L.boxW * 0.22, L.boxY + L.boxH * 0.24, L.boxD - 0.004 * S);
  toggleSwitch.rotation.x = -0.25;
  animGroup.add(toggleSwitch);
  toggleGeo.dispose();

  const matDimmerDecal = makeCanvasDecal('mat_dimmer_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5E6C8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FAIRY DIM', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 80, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('dimmer_front_label', dimmerBox, matDimmerDecal, [L.boxW * 0.72, 0.026 * S], {
    face: '+z',
    offsetUV: [0, -L.boxH * 0.35],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const leadPts = [
    [-L.halfSpan, L.boxY + L.boxH * 0.46, L.boxD * 0.52],
    [-L.halfSpan - 0.018 * S, L.boxY + L.boxH * 0.75, L.boxD * 0.72],
    [-L.halfSpan - 0.014 * S, L.anchorY - 0.11 * S, L.hookZ - 0.012 * S],
    [-L.halfSpan, L.anchorY - 0.010 * S, L.hookZ]
  ];
  const leadCordGeo = makeTaperedTube(leadPts, L.rCord * 0.95, lodSeg(14, 10), 8, { profile: 'round' });
  const leadCord = markNamedPart(makeMesh('dimmer_lead_cord', leadCordGeo, matCord));
  animGroup.add(leadCord);
  leadCordGeo.dispose();

  const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.014 * S, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(10, 8)));
  const topGrommet = makeMesh('dimmer_top_grommet', grommetGeo, matHardware);
  topGrommet.position.set(-L.halfSpan, L.boxY + L.boxH * 0.48, L.boxD * 0.52);
  animGroup.add(topGrommet);
  grommetGeo.dispose();

  // 3. Shared Sculpted Bulb Geometries (Socket Cap, Glass Globe, Faceted Glowing Core)
  const bulbSegs = lodSeg(12, 8);
  const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.013 * S, -0.012 * S],
    [0.020 * S, -0.018 * S],
    [0.022 * S, -0.036 * S],
    [0.019 * S, -0.044 * S],
    [0, -0.044 * S]
  ], bulbSegs));

  const globeGeo = makeLatheProfile([
    [0, -0.040 * S],
    [0.018 * S, -0.042 * S],
    [L.rBulb * 0.82, -0.062 * S],
    [L.rBulb, -0.088 * S],
    [L.rBulb * 0.86, -0.114 * S],
    [L.rBulb * 0.42, -0.130 * S],
    [0, -0.136 * S]
  ], bulbSegs);

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));

  const buildStrand = (prefix, sag, bowZ, count, hasBunting) => {
    const sampleCount = 24;
    const pts = [];
    const evalCurve = (t) => {
      const x = -L.halfSpan + t * L.spanW;
      const y = (L.anchorY - 0.010 * S) - 4 * sag * t * (1 - t);
      const z = L.hookZ + bowZ * Math.sin(Math.PI * t);
      return [x, y, z];
    };
    for (let i = 0; i <= sampleCount; i++) {
      pts.push(evalCurve(i / sampleCount));
    }
    const cordGeo = makeTaperedTube(pts, L.rCord, lodSeg(28, 18), 8, { profile: 'round' });
    const cordMesh = markNamedPart(makeMesh(`${prefix}_catenary_cord`, cordGeo, matCord));
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const tStart = 0.10;
    const tEnd = 0.90;
    for (let i = 0; i < count; i++) {
      const u = count > 1 ? tStart + (i / (count - 1)) * (tEnd - tStart) : 0.5;
      const [bx, by, bz] = evalCurve(u);
      const tiltX = (rand() - 0.5) * 0.07;
      const tiltZ = (rand() - 0.5) * 0.08;
      const glowMat = i % 2 === 0 ? matGlowA : matGlowB;

      const dropGeo = makeTaperedTube([[0, 0.005 * S, 0], [0, -L.dropLen, 0]], L.rCord * 0.72, 4, 6, { profile: 'round' });
      const dropMesh = makeMesh(`${prefix}_drop_${i + 1}`, dropGeo, matCord);
      dropMesh.position.set(bx, by, bz);
      dropMesh.rotation.set(tiltX, 0, tiltZ);
      animGroup.add(dropMesh);
      dropGeo.dispose();

      const sock = makeMesh(`${prefix}_socket_${i + 1}`, socketGeo, matHardware);
      sock.position.set(bx, by - L.dropLen + 0.004 * S, bz);
      sock.rotation.set(tiltX, 0, tiltZ);
      animGroup.add(sock);

      const core = makeMesh(`${prefix}_core_${i + 1}`, coreGeo, glowMat, false);
      core.position.set(bx, by - L.dropLen - 0.084 * S, bz);
      core.rotation.set(tiltX, i * 0.65, tiltZ);
      core.scale.set(0.9, 1.35, 0.9);
      animGroup.add(core);

      const globe = makeMesh(`${prefix}_globe_${i + 1}`, globeGeo, matGlass, false);
      globe.position.set(bx, by - L.dropLen + 0.004 * S, bz);
      globe.rotation.set(tiltX, 0, tiltZ);
      animGroup.add(globe);
    }

    if (hasBunting && count >= 3) {
      const flagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.044 * S, 0], [0.044 * S, 0], [0.032 * S, -0.072 * S], [0, -0.098 * S], [-0.032 * S, -0.072 * S]],
        0.009 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
      ));
      const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.034 * S, 0.018 * S, 0.003 * S, {
        segments: 1, smoothness: 2.3
      }));
      for (let i = 0; i < count - 1; i++) {
        const uMid = tStart + ((i + 0.5) / (count - 1)) * (tEnd - tStart);
        const [fx, fy, fz] = evalCurve(uMid);
        const slope = -4 * sag * (1 - 2 * uMid) / L.spanW;
        const slopeZ = Math.atan(slope);

        const clip = makeMesh(`${prefix}_clip_${i + 1}`, clipGeo, matWood);
        clip.position.set(fx, fy + 0.004 * S, fz);
        clip.rotation.z = slopeZ;
        animGroup.add(clip);

        const flag = makeMesh(`${prefix}_pennant_${i + 1}`, flagGeo, i % 2 === 0 ? matClothA : matClothB);
        flag.position.set(fx, fy - 0.006 * S, fz + 0.002 * S);
        flag.rotation.set(0.05, 0, slopeZ * 0.55);
        animGroup.add(flag);
      }
      flagGeo.dispose();
      clipGeo.dispose();
    }
  };

  buildStrand('primary', L.sagPrimary, L.bowPrimary, bulbCount, false);
  if (hasSecondStrand) {
    buildStrand('secondary', L.sagSecondary, L.bowSecondary, L.secBulbCount, true);
  }

  socketGeo.dispose();
  globeGeo.dispose();
  coreGeo.dispose();

  // 4. Sockets & Physics Collider
  addSocket('wall_mount', animGroup, [0, L.anchorY, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.anchorY - L.sagPrimary - 0.010 * S, L.hookZ + L.bowPrimary], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.halfSpan, L.boxY - L.boxH * 0.5, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_string_fairy_lights',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}
// Asset: ceramic_slow_cooker | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'ceramic_slow_cooker',
  name: 'Ceramic Slow Cooker',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'cooking_appliance', 'customizable_colorway'],
  sceneTags: ['kitchen', 'appliance', 'slow_cooker', 'ceramic', 'cooking', 'retro_tech', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside removable glazed ceramic crock for stew, broth, or ingredient pickups',
    top_stack: 'Top center of hinged glass lid handle for stacking small kitchen props',
    slot_1: 'Countertop side rest zone beside the slow cooker for a serving ladle or spice jar'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sage_enamel',
      options: ['sage_enamel', 'terracotta_retro', 'brushed_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasStewContents: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sage Enamel Slow Cooker',
      values: { colorway: 'sage_enamel', accentColor: '', potWidth: 0.36, hasStewContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty 2-Qt Cooker',
      values: { colorway: 'brushed_steel', accentColor: '', potWidth: 0.28, hasStewContents: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Family Feast Terracotta Cooker',
      values: { colorway: 'terracotta_retro', accentColor: '', potWidth: 0.46, hasStewContents: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Simmer Mode',
      values: { colorway: 'terracotta_retro', accentColor: '#FF9E2C', potWidth: 0.38, hasStewContents: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Steel Empty Pot',
      values: { colorway: 'brushed_steel', accentColor: '#00E5FF', potWidth: 0.44, hasStewContents: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_soup_ladle',
    'retro_kitchen_toaster',
    'ceramic_spice_jar_set',
    'enamel_dutch_oven'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeCurvedPatch,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sage_enamel', 'terracotta_retro', 'brushed_steel'], 'sage_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potWidth = clamp(options.potWidth, 0.28, 0.46, 0.36);
  const hasStewContents = options.hasStewContents !== undefined ? Boolean(options.hasStewContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, potWidth, hasStewContents, openAmount, nightMode, scale: scaleVal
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
    sage_enamel: {
      body: '#6B8F71', bodyRough: 0.36, bodyMetal: 0.14, bodyHdrMetal: 0.36,
      ceramic: '#FFF6E5', trim: '#343A42', steel: '#BCC7D4', brass: '#D4A24C',
      led: '#FF9E2C', broth: '#9C4820', carrot: '#E36B2C', potato: '#E8CC8C'
    },
    terracotta_retro: {
      body: '#C65D3B', bodyRough: 0.38, bodyMetal: 0.12, bodyHdrMetal: 0.32,
      ceramic: '#F5E6D3', trim: '#3D312A', steel: '#D4B886', brass: '#E2B64D',
      led: '#FF6B2B', broth: '#8C3B1A', carrot: '#E57A32', potato: '#E6C884'
    },
    brushed_steel: {
      body: '#A9B4C0', bodyRough: 0.28, bodyMetal: 0.54, bodyHdrMetal: 0.88,
      ceramic: '#2D323B', trim: '#23272E', steel: '#CFD8E2', brass: '#D4A24C',
      led: '#00E5FF', broth: '#96451E', carrot: '#E0682A', potato: '#E4C682'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sage_enamel;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const ovalRatio = 0.78;
  const rx = potWidth * 0.5 * S;
  const rz = rx * ovalRatio;
  const footH = 0.022 * S;
  const skirtH = 0.030 * S;
  const shellH = 0.172 * S;
  const rimY = footH + skirtH + shellH;
  const crockRimLift = 0.016 * S;
  const crockTopY = rimY + crockRimLift;
  const crockFloorY = footH + skirtH + 0.036 * S;
  const lidDomeH = 0.062 * S;
  const lidHingeY = crockTopY + 0.004 * S;
  const lidHingeZ = -rz * 0.94;
  const rDial = 0.026 * S;
  const rLed = 0.0085 * S;
  const rFoot = 0.020 * S;
  const rRivet = 0.0055 * S;
  const rVent = 0.009 * S;

  const L = strictLayout({
    S, ovalRatio, rx, rz, footH, skirtH, shellH, rimY,
    crockRimLift, crockTopY, crockFloorY, lidDomeH, lidHingeY, lidHingeZ,
    rDial, rLed, rFoot, rRivet, rVent
  });

  const matBody = makeMat('mat_cooker_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: pal.bodyHdrMetal,
    clearcoat: 0.42,
    clearcoatRoughness: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matCeramic = makeMat('mat_ceramic_crock', 'stone_mineral', {
    color: pal.ceramic,
    roughness: 0.42,
    metalness: 0.04,
    clearcoat: 0.50,
    clearcoatRoughness: 0.18
  });
  const matTrim = makeMat('mat_trim_polymer', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lid_glass', 'glass_clear', {
    color: '#D8EFF9',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.40,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_power_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBroth = makeMat('mat_stew_broth', 'organic_skin', {
    color: pal.broth,
    roughness: 0.18,
    metalness: 0.04,
    emissive: '#3D1504',
    emissiveIntensity: nightMode ? 0.34 : 0.06,
    dayEmissive: '#3D1504',
    dayEmissiveIntensity: 0.06,
    nightEmissive: '#8A320A',
    nightEmissiveIntensity: 0.34
  });
  const matCarrot = makeMat('mat_stew_carrot', 'cloth_accent', {
    color: pal.carrot,
    roughness: 0.64,
    metalness: 0.02
  });
  const matPotato = makeMat('mat_stew_potato', 'cloth_accent', {
    color: pal.potato,
    roughness: 0.70,
    metalness: 0.02
  });
  const matHerb = makeMat('mat_stew_herb', 'cloth_accent', {
    color: '#3B8C5A',
    roughness: 0.72,
    metalness: 0.02
  });

  const matDialDecal = makeCanvasDecal('mat_cooker_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#232830';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 6, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 22, -Math.PI * 0.75, Math.PI * 0.25);
    ctx2d.stroke();
    const labels = [
      { txt: 'OFF', ang: -Math.PI * 0.75 },
      { txt: 'WARM', ang: -Math.PI * 0.42 },
      { txt: 'LOW', ang: -Math.PI * 0.08 },
      { txt: 'HIGH', ang: Math.PI * 0.25 }
    ];
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (const item of labels) {
      const tx = cx + Math.cos(item.ang) * (rad - 44);
      const ty = cy + Math.sin(item.ang) * (rad - 44);
      ctx2d.fillText(item.txt, tx, ty, 58);
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.12 });

  const matSpecPlateDecal = makeCanvasDecal('mat_cooker_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F37';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SLOW COOKER 240W', w * 0.5, 44, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('CERAMIC STONEWARE', w * 0.5, 76, w - 32);
    ctx2d.fillStyle = '#9EAAB8';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('MODEL SC-70 · CERTIFIED', w * 0.5, 104, w - 32);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sage_enamel;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cooker_body) {
      matByName.mat_cooker_body.color.set(p.body);
      setBasePbr(matByName.mat_cooker_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
    }
    if (matByName.mat_ceramic_crock) matByName.mat_ceramic_crock.color.set(p.ceramic);
    if (matByName.mat_trim_polymer) matByName.mat_trim_polymer.color.set(p.trim);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_stew_broth) {
      matByName.mat_stew_broth.color.set(p.broth);
      setDayEmissive(matByName.mat_stew_broth, '#3D1504', 0.06);
      setNightEmissive(matByName.mat_stew_broth, '#8A320A', 0.34);
    }
    if (matByName.mat_power_led) {
      matByName.mat_power_led.color.set(lHex);
      setDayEmissive(matByName.mat_power_led, lHex, 0.28);
      setNightEmissive(matByName.mat_power_led, lHex, 1.45);
    }
  });

  const latheSegs = lodSeg(32, 18);

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.86, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.92, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], lodSeg(14, 10));
  for (const [fx, fz, fTag] of [
    [-L.rx * 0.60, L.rz * 0.56, 'fl'],
    [L.rx * 0.60, L.rz * 0.56, 'fr'],
    [-L.rx * 0.60, -L.rz * 0.56, 'bl'],
    [L.rx * 0.60, -L.rz * 0.56, 'br']
  ]) {
    const foot = makeMesh(`cooker_foot_${fTag}`, footGeo, matTrim);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const skirtGeo = makeLatheProfile([
    [0, 0],
    [L.rx * 0.86, 0],
    [L.rx * 0.94, L.skirtH * 0.42],
    [L.rx * 0.96, L.skirtH + 0.008 * S],
    [0, L.skirtH + 0.008 * S]
  ], latheSegs, [1, 1, L.ovalRatio]);
  const skirtMesh = markNamedPart(makeMesh('cooker_base_skirt', skirtGeo, matTrim));
  skirtMesh.position.set(0, L.footH, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const jacketGeo = makeLatheProfile([
    [0, 0],
    [L.rx * 0.93, 0],
    [L.rx * 0.99, L.shellH * 0.18],
    [L.rx * 1.02, L.shellH * 0.52],
    [L.rx * 1.00, L.shellH * 0.88],
    [L.rx * 0.96, L.shellH],
    [L.rx * 0.88, L.shellH - 0.006 * S],
    [L.rx * 0.86, L.shellH * 0.22],
    [0, L.shellH * 0.20]
  ], latheSegs, [1, 1, L.ovalRatio]);
  const jacketMesh = markNamedPart(makeMesh('cooker_outer_jacket', jacketGeo, matBody));
  jacketMesh.position.set(0, L.footH + L.skirtH, 0);
  animGroup.add(jacketMesh);
  jacketGeo.dispose();

  const collarGeo = makeLatheProfile([
    [L.rx * 0.90, -0.008 * S],
    [L.rx * 1.015, -0.008 * S],
    [L.rx * 1.028, 0.004 * S],
    [L.rx * 0.995, 0.012 * S],
    [L.rx * 0.915, 0.010 * S],
    [L.rx * 0.90, -0.008 * S]
  ], latheSegs, [1, 1, L.ovalRatio]);
  const collarMesh = markNamedPart(makeMesh('cooker_rim_collar', collarGeo, matSteel));
  collarMesh.position.set(0, L.rimY - 0.002 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const crockH = L.crockTopY - L.crockFloorY;
  const crockGeo = makeLatheProfile([
    [0, 0],
    [L.rx * 0.80, 0],
    [L.rx * 0.88, crockH * 0.72],
    [L.rx * 0.93, crockH * 0.92],
    [L.rx * 0.96, crockH],
    [L.rx * 0.90, crockH + 0.005 * S],
    [L.rx * 0.85, crockH - 0.004 * S],
    [L.rx * 0.81, crockH * 0.72],
    [L.rx * 0.74, 0.016 * S],
    [0, 0.014 * S]
  ], latheSegs, [1, 1, L.ovalRatio]);
  const crockMesh = markNamedPart(makeMesh('cooker_ceramic_crock', crockGeo, matCeramic));
  crockMesh.position.set(0, L.crockFloorY, 0);
  crockMesh.userData.aoOccluder = false;
  animGroup.add(crockMesh);
  crockGeo.dispose();

  const consoleW = 0.135 * S;
  const consoleH = 0.082 * S;
  const consoleD = 0.056 * S;
  const consoleY = L.footH + L.skirtH + 0.052 * S;
  const consoleZ = L.rz * 0.94;
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(consoleW, consoleH, consoleD, 0.014 * S, 2, 2.35));
  const consoleMesh = markNamedPart(makeMesh('cooker_control_console', consoleGeo, matTrim));
  consoleMesh.position.set(0, consoleY, consoleZ);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const bezelGeo = makeRecessedPanel(consoleW * 0.88, consoleH * 0.78, 0.018 * S, 0.008 * S, 0.007 * S, 0.004 * S, { face: '+z' });
  const bezelMesh = makeMesh('cooker_control_bezel', bezelGeo, matSteel);
  bezelMesh.position.set(0, consoleY, consoleZ + consoleD * 0.5 + 0.003 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const dialBossGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 1.12, 0],
    [L.rDial * 1.12, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(20, 12));
  const dialBoss = makeMesh('cooker_dial_boss', dialBossGeo, matSteel);
  dialBoss.rotation.x = Math.PI * 0.5;
  dialBoss.position.set(-0.018 * S, consoleY, consoleZ + consoleD * 0.5 + 0.004 * S);
  animGroup.add(dialBoss);
  dialBossGeo.dispose();

  mountSurfaceDecal('cooker_dial_faceplate', dialBoss, matDialDecal, [L.rDial * 1.96, L.rDial * 1.96], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [-0.018 * S, consoleY, consoleZ + consoleD * 0.5 + 0.014 * S], {
    role: 'control_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));
  const dialKnobGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 0.58, 0],
    [L.rDial * 0.64, 0.016 * S],
    [L.rDial * 0.50, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(16, 10));
  const dialKnob = makeMesh('cooker_dial_knob', dialKnobGeo, matTrim);
  dialKnob.rotation.x = Math.PI * 0.5;
  dialPivot.add(dialKnob);
  dialKnobGeo.dispose();

  const dialFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.007 * S, L.rDial * 1.18, 0.016 * S, 0.0025 * S, 1, 2.4));
  const dialFin = makeMesh('cooker_dial_pointer', dialFinGeo, matBrass);
  dialFin.position.set(0, 0.003 * S, 0.016 * S);
  dialPivot.add(dialFin);
  dialFinGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rLed * 1.25, 0.0028 * S, 8, 14);
  const ledRing = makeMesh('cooker_led_ring', ledRingGeo, matBrass);
  ledRing.position.set(0.036 * S, consoleY + 0.008 * S, consoleZ + consoleD * 0.5 + 0.010 * S);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(L.rLed, 12, 8);
  const ledMesh = markNamedPart(makeMesh('cooker_power_led', ledGeo, matLed, false));
  ledMesh.scale.set(1, 1, 0.55);
  ledMesh.position.set(0.036 * S, consoleY + 0.008 * S, consoleZ + consoleD * 0.5 + 0.011 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const escutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.068 * S, 0.005 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.050 * S, 0.024 * S, 0.004 * S, 1, 2.4));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const handleY = L.footH + L.skirtH + L.shellH * 0.64;
    const escut = makeMesh(`cooker_handle_plate_${tag}`, escutGeo, matSteel);
    escut.position.set(sx * (L.rx * 0.99), handleY, 0);
    animGroup.add(escut);

    const loopGeo = makeTaperedTube([
      [sx * (L.rx * 0.96), handleY, -0.024 * S],
      [sx * (L.rx + 0.036 * S), handleY + 0.012 * S, -0.028 * S],
      [sx * (L.rx + 0.044 * S), handleY + 0.015 * S, 0],
      [sx * (L.rx + 0.036 * S), handleY + 0.012 * S, 0.028 * S],
      [sx * (L.rx * 0.96), handleY, 0.024 * S]
    ], 0.0105 * S, lodSeg(18, 12), lodSeg(10, 8), { profile: 'round' });
    const handleMesh = markNamedPart(makeMesh(`cooker_side_handle_${tag}`, loopGeo, matTrim));
    animGroup.add(handleMesh);
    loopGeo.dispose();

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`cooker_handle_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.rx * 0.99 + 0.008 * S), handleY, sz * 0.024 * S);
      animGroup.add(rv);
    }

    const latch = makeMesh(`cooker_lid_clamp_${tag}`, latchBaseGeo, matSteel);
    latch.position.set(sx * (L.rx * 1.005), L.rimY - 0.028 * S, 0.048 * S);
    animGroup.add(latch);

    const bailGeo = makeTaperedTube([
      [sx * (L.rx * 1.01), L.rimY - 0.022 * S, 0.038 * S],
      [sx * (L.rx * 1.032), L.rimY + 0.016 * S, 0.042 * S],
      [sx * (L.rx * 1.032), L.rimY + 0.016 * S, 0.054 * S],
      [sx * (L.rx * 1.01), L.rimY - 0.022 * S, 0.058 * S]
    ], 0.0032 * S, 12, 6, { profile: 'round' });
    const bail = makeMesh(`cooker_clamp_bail_${tag}`, bailGeo, matBrass);
    animGroup.add(bail);
    bailGeo.dispose();
  }
  escutGeo.dispose();
  rivetGeo.dispose();
  latchBaseGeo.dispose();

  const specPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.048 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const specPlate = markNamedPart(makeMesh('cooker_rear_spec_plate', specPlateGeo, matSteel));
  specPlate.position.set(0, L.footH + L.skirtH + L.shellH * 0.62, -L.rz * 1.005);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  mountSurfaceDecal('cooker_rear_spec_decal', specPlate, matSpecPlateDecal, [0.084 * S, 0.040 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cleatPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.016 * S, 0.026 * S, 0.003 * S, 1, 2.4));
  const cleatCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, 0.008 * S, 0.003 * S, 1, 2.4));
  const cordY = L.footH + L.skirtH + 0.040 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = makeMesh(`cooker_cord_cleat_${tag}`, cleatPostGeo, matTrim);
    post.position.set(sx * 0.036 * S, cordY, -L.rz * 0.99 - 0.006 * S);
    animGroup.add(post);
    const cap = makeMesh(`cooker_cord_cap_${tag}`, cleatCapGeo, matTrim);
    cap.position.set(sx * 0.039 * S, cordY, -L.rz * 0.99 - 0.019 * S);
    animGroup.add(cap);
  }
  cleatPostGeo.dispose();
  cleatCapGeo.dispose();

  const cordLoopGeo = makeTaperedTube([
    [-0.038 * S, cordY + 0.012 * S, -L.rz * 1.01 - 0.010 * S],
    [0.038 * S, cordY + 0.012 * S, -L.rz * 1.01 - 0.010 * S],
    [0.048 * S, cordY, -L.rz * 1.01 - 0.012 * S],
    [0.038 * S, cordY - 0.012 * S, -L.rz * 1.01 - 0.010 * S],
    [-0.038 * S, cordY - 0.012 * S, -L.rz * 1.01 - 0.010 * S],
    [-0.048 * S, cordY, -L.rz * 1.01 - 0.012 * S]
  ], 0.0048 * S, 20, 8, { closed: true, profile: 'round' });
  const cordLoop = makeMesh('cooker_power_cord_wrap', cordLoopGeo, matTrim);
  animGroup.add(cordLoop);
  cordLoopGeo.dispose();

  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.024 * S, 0.005 * S, 1, 2.4));
  const hingeBase = makeMesh('cooker_rear_hinge_base', hingeBaseGeo, matSteel);
  hingeBase.position.set(0, L.lidHingeY - 0.012 * S, L.lidHingeZ - 0.008 * S);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.064 * S, 10);
  const hingePin = makeMesh('cooker_rear_hinge_pin', hingePinGeo, matBrass);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  if (hasStewContents) {
    const brothY = L.crockFloorY + crockH * 0.64;
    const brothGeo = makeLatheProfile([
      [0, 0],
      [L.rx * 0.77, 0],
      [L.rx * 0.78, 0.014 * S],
      [L.rx * 0.42, 0.017 * S],
      [0, 0.015 * S]
    ], lodSeg(24, 14), [1, 1, L.ovalRatio]);
    const brothMesh = markNamedPart(makeMesh('cooker_stew_broth', brothGeo, matBroth));
    brothMesh.position.set(0, brothY - 0.012 * S, 0);
    animGroup.add(brothMesh);
    brothGeo.dispose();

    const carrotGeo = makeLatheProfile([
      [0, 0],
      [0.015 * S, 0],
      [0.016 * S, 0.010 * S],
      [0, 0.011 * S]
    ], 10);
    const potatoGeo = makeSmoothBlob(0.018 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.92, seed: 11
    });
    const herbGeo = makeCurvedPatch(0.024 * S, 0.013 * S, 0.0024 * S, 0.25, 0.12, { segX: 4, segY: 3, oval: 0.85 });

    for (const [ci, cx, cz] of [[1, -0.052, 0.022], [2, 0.044, -0.026], [3, 0.012, 0.046]]) {
      const carrot = makeMesh(`cooker_stew_carrot_${ci}`, carrotGeo, matCarrot);
      carrot.position.set(cx * S, brothY + 0.001 * S, cz * S);
      carrot.rotation.set((rand() - 0.5) * 0.28, rand() * Math.PI, (rand() - 0.5) * 0.28);
      animGroup.add(carrot);
    }
    for (const [pi, px, pz] of [[1, 0.048, 0.026], [2, -0.036, -0.034], [3, -0.008, 0.006]]) {
      const potato = makeMesh(`cooker_stew_potato_${pi}`, potatoGeo, matPotato);
      potato.position.set(px * S, brothY + 0.003 * S, pz * S);
      potato.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI, (rand() - 0.5) * 0.35);
      animGroup.add(potato);
    }
    for (const [hi, hx, hz] of [[1, 0.014, -0.012], [2, -0.032, 0.018]]) {
      const herb = makeMesh(`cooker_stew_herb_${hi}`, herbGeo, matHerb);
      herb.rotation.set(-Math.PI * 0.5 + (rand() - 0.5) * 0.15, rand() * Math.PI, 0);
      herb.position.set(hx * S, brothY + 0.007 * S, hz * S);
      animGroup.add(herb);
    }
    carrotGeo.dispose();
    potatoGeo.dispose();
    herbGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidBandGeo = makeLatheProfile([
    [L.rx * 0.87, -0.004 * S],
    [L.rx * 0.96, -0.004 * S],
    [L.rx * 0.965, 0.012 * S],
    [L.rx * 0.91, 0.016 * S],
    [L.rx * 0.87, 0.008 * S],
    [L.rx * 0.87, -0.004 * S]
  ], latheSegs, [1, 1, L.ovalRatio]);
  const lidBand = markNamedPart(makeMesh('cooker_lid_rim', lidBandGeo, matSteel));
  lidBand.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidBand);
  lidBandGeo.dispose();

  const lidGasketGeo = makeLatheProfile([
    [L.rx * 0.83, -0.007 * S],
    [L.rx * 0.87, -0.007 * S],
    [L.rx * 0.87, 0.004 * S],
    [L.rx * 0.83, 0.004 * S],
    [L.rx * 0.83, -0.007 * S]
  ], latheSegs, [1, 1, L.ovalRatio]);
  const lidGasket = makeMesh('cooker_lid_gasket', lidGasketGeo, matTrim);
  lidGasket.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidGasket);
  lidGasketGeo.dispose();

  const glassDomeGeo = makeLatheProfile([
    [L.rx * 0.90, 0.010 * S],
    [L.rx * 0.80, L.lidDomeH * 0.44],
    [L.rx * 0.56, L.lidDomeH * 0.78],
    [L.rx * 0.26, L.lidDomeH * 0.96],
    [0, L.lidDomeH]
  ], latheSegs, [1, 1, L.ovalRatio]);
  const glassDome = markNamedPart(makeMesh('cooker_lid_glass', glassDomeGeo, matGlass, false));
  glassDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(glassDome);
  glassDomeGeo.dispose();

  const lidHingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.028 * S, 0.003 * S, 1, 2.4));
  const lidHingeStrap = makeMesh('cooker_lid_hinge_strap', lidHingeStrapGeo, matSteel);
  lidHingeStrap.position.set(0, 0.005 * S, 0.008 * S);
  lidOffset.add(lidHingeStrap);
  lidHingeStrapGeo.dispose();

  const lidHandleGeo = makeTaperedTube([
    [-0.048 * S, L.lidDomeH - 0.008 * S, lidCenterZ],
    [-0.042 * S, L.lidDomeH + 0.028 * S, lidCenterZ],
    [0, L.lidDomeH + 0.034 * S, lidCenterZ],
    [0.042 * S, L.lidDomeH + 0.028 * S, lidCenterZ],
    [0.048 * S, L.lidDomeH - 0.008 * S, lidCenterZ]
  ], 0.010 * S, lodSeg(18, 12), lodSeg(10, 8), { profile: 'round' });
  const lidHandle = markNamedPart(makeMesh('cooker_lid_handle', lidHandleGeo, matTrim));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const handleCollarGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.013 * S, 0.009 * S],
    [0, 0.009 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const hc = makeMesh(`cooker_lid_handle_collar_${sx > 0 ? 'l' : 'r'}`, handleCollarGeo, matBrass);
    hc.position.set(sx * 0.047 * S, L.lidDomeH - 0.012 * S, lidCenterZ);
    lidOffset.add(hc);
  }
  handleCollarGeo.dispose();

  const ventGeo = new THREE.TorusGeometry(L.rVent, 0.0026 * S, 8, 14);
  const ventMesh = makeMesh('cooker_lid_steam_vent', ventGeo, matSteel);
  ventMesh.rotation.x = Math.PI * 0.5;
  ventMesh.position.set(0.056 * S, L.lidDomeH * 0.84, lidCenterZ - 0.026 * S);
  lidOffset.add(ventMesh);
  ventGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.crockFloorY + crockH * 0.62, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.044 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rx + 0.095 * S, 0, L.rz * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addAutoCollider(animGroup, {
    name: 'col_slow_cooker_body',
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
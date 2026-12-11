// Asset: camp_light | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy retro-modern camping lantern with glowing filament core, wire cage, storm shade & hinged bail handle
// Archetype: interactive_prop | Rig: static_diorama | Shading: hybrid

export const meta = {
  id: 'camp_light',
  name: 'Camping Lantern Light',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'light_source', 'portable_prop', 'customizable_colorway'],
  sceneTags: ['camping', 'lantern', 'lamp', 'outdoor', 'light', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of lantern glass globe for flame or glow VFX attachments',
    top_stack: 'Top finial loop anchor for hanging hooks or overhead suspension ropes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_ranger',
      options: ['pine_ranger', 'campfire_red', 'brass_explorer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.38,
      max: 0.56,
      step: 0.02
    },
    hasReflectorShade: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWireCage: {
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
      label: 'Pine Ranger Lantern',
      values: {
        colorway: 'pine_ranger',
        accentColor: '',
        lanternHeight: 0.46,
        hasReflectorShade: true,
        hasWireCage: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Pocket Trail Lamp',
      values: {
        colorway: 'brass_explorer',
        accentColor: '',
        lanternHeight: 0.38,
        hasReflectorShade: false,
        hasWireCage: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Basecamp Storm Lantern',
      values: {
        colorway: 'campfire_red',
        accentColor: '',
        lanternHeight: 0.56,
        hasReflectorShade: true,
        hasWireCage: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Midnight Campfire Glow',
      values: {
        colorway: 'pine_ranger',
        accentColor: '#FF9E2C',
        lanternHeight: 0.48,
        hasReflectorShade: true,
        hasWireCage: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Caged Expedition Lamp',
      values: {
        colorway: 'campfire_red',
        accentColor: '#00E5FF',
        lanternHeight: 0.44,
        hasReflectorShade: false,
        hasWireCage: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'canvas_camp_tent',
    'wooden_campfire_pit',
    'folding_camp_chair',
    'enamel_camp_mug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_ranger', 'campfire_red', 'brass_explorer'], 'pine_ranger');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.38, 0.56, 0.46);
  const hasReflectorShade = options.hasReflectorShade !== undefined ? Boolean(options.hasReflectorShade) : true;
  const hasWireCage = options.hasWireCage !== undefined ? Boolean(options.hasWireCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, hasReflectorShade, hasWireCage, nightMode, scale: scaleVal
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
    pine_ranger:    { enamel: '#2E6F40', shadeUnder: '#FFF6E5', brass: '#D4A24C', iron: '#3A414A', rubber: '#262B32', wood: '#8C5B34', glow: '#FF9E2C' },
    campfire_red:   { enamel: '#C93B4B', shadeUnder: '#FFF4DE', brass: '#DFB056', iron: '#343A44', rubber: '#23272E', wood: '#7A4C2B', glow: '#FFAE38' },
    brass_explorer: { enamel: '#B68438', shadeUnder: '#F7EFE0', brass: '#E2B85C', iron: '#3B3734', rubber: '#2A2624', wood: '#6E4726', glow: '#FFD066' }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_ranger;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = lanternHeight * S;
  const footH = 0.024 * S;
  const rFoot = 0.118 * S;
  const tankBotY = footH - 0.004 * S;
  const tankH = H * 0.28;
  const tankTopY = tankBotY + tankH;
  const rTank = 0.116 * S;
  const collarH = 0.032 * S;
  const collarTopY = tankTopY + collarH;
  const rCollar = 0.088 * S;
  const globeBotY = collarTopY - 0.006 * S;
  const globeH = H * 0.42;
  const globeTopY = globeBotY + globeH;
  const rGlobe = 0.080 * S;
  const rGlobeBelly = 0.094 * S;
  const chimneyBotY = globeTopY - 0.008 * S;
  const chimneyH = H * 0.18;
  const chimneyTopY = chimneyBotY + chimneyH;
  const rChimney = 0.076 * S;
  const finialH = 0.032 * S;
  const finialTopY = chimneyTopY + finialH;
  const lugY = chimneyBotY + chimneyH * 0.48;
  const lugX = rChimney + 0.012 * S;
  const bailArchH = (finialTopY - lugY) + 0.078 * S;
  const rShade = rTank * 1.46;

  const L = strictLayout({
    S, H, footH, rFoot, tankBotY, tankH, tankTopY, rTank,
    collarH, collarTopY, rCollar, globeBotY, globeH, globeTopY,
    rGlobe, rGlobeBelly, chimneyBotY, chimneyH, chimneyTopY,
    rChimney, finialH, finialTopY, lugY, lugX, bailArchH, rShade,
    hasReflectorShade, hasWireCage
  });

  const matEnamel = makeMat('mat_lantern_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.40,
    metalness: 0.08,
    clearcoat: 0.35,
    clearcoatRoughness: 0.28,
    weathering: roleProfile.weatheringPreset
  });
  const matShadeUnder = makeMat('mat_lantern_shade_under', 'secondary_trim', {
    color: pal.shadeUnder,
    roughness: 0.34,
    metalness: 0.06
  });
  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matKnurledBrass = makeMat('mat_lantern_knurled_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microKind: 'knurled_grip'
  });
  const matIron = makeMat('mat_lantern_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_lantern_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matWood = makeMat('mat_lantern_grip_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.30,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matCoreGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: '#FFF4DC',
    roughness: 0.16,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.85 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFilament = makeMat('mat_lantern_filament', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 2.40 : 0.42,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 2.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_ranger;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lantern_enamel) matByName.mat_lantern_enamel.color.set(p.enamel);
    if (matByName.mat_lantern_shade_under) matByName.mat_lantern_shade_under.color.set(p.shadeUnder);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_lantern_knurled_brass) matByName.mat_lantern_knurled_brass.color.set(p.brass);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_rubber) matByName.mat_lantern_rubber.color.set(p.rubber);
    if (matByName.mat_lantern_grip_wood) matByName.mat_lantern_grip_wood.color.set(p.wood);
    if (matByName.mat_lantern_core) {
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.24);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.85);
    }
    if (matByName.mat_lantern_filament) {
      matByName.mat_lantern_filament.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_filament, gHex, 0.42);
      setNightEmissive(matByName.mat_lantern_filament, gHex, 2.40);
    }
  });

  // 1. Rubberized base ring & 4 chunky bumper feet
  const baseRingGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rFoot * 0.96, 0.004 * S],
    [L.rFoot, 0.010 * S],
    [L.rFoot * 0.99, L.footH],
    [L.rTank * 0.92, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], 28);
  const baseRing = markNamedPart(makeMesh('lantern_base_ring', baseRingGeo, matRubber));
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const footPadGeo = makeRoundedBox(0.044 * S, 0.016 * S, 0.032 * S, 0.006 * S, 2, 2.3);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const pad = makeMesh(`lantern_foot_pad_${i + 1}`, footPadGeo, matRubber);
    pad.position.set(Math.cos(a) * (L.rFoot * 0.82), 0.008 * S, Math.sin(a) * (L.rFoot * 0.82));
    pad.rotation.y = -a + Math.PI / 2;
    animGroup.add(pad);
  }
  footPadGeo.dispose();

  // 2. Sculpted bulbous enamel tank body & upper brass shoulder collar
  const tankGeo = makeLatheProfile([
    [0, L.tankBotY],
    [L.rTank * 0.94, L.tankBotY],
    [L.rTank * 1.02, L.tankBotY + L.tankH * 0.16],
    [L.rTank, L.tankBotY + L.tankH * 0.58],
    [L.rTank * 0.94, L.tankBotY + L.tankH * 0.82],
    [L.rCollar * 1.04, L.tankTopY],
    [0, L.tankTopY]
  ], 32);
  const tankMesh = markNamedPart(makeMesh('lantern_tank_body', tankGeo, matEnamel));
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const tankTrimRingGeo = new THREE.TorusGeometry(L.rTank * 1.005, 0.0065 * S, 8, 32);
  const tankTrimRing = makeMesh('lantern_tank_waist_ring', tankTrimRingGeo, matBrass);
  tankTrimRing.rotation.x = Math.PI / 2;
  tankTrimRing.position.y = L.tankBotY + L.tankH * 0.18;
  animGroup.add(tankTrimRing);
  tankTrimRingGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.tankTopY - 0.006 * S],
    [L.rCollar * 1.08, L.tankTopY - 0.006 * S],
    [L.rCollar * 1.08, L.tankTopY + L.collarH * 0.35],
    [L.rCollar * 0.98, L.tankTopY + L.collarH * 0.52],
    [L.rCollar * 1.02, L.collarTopY],
    [L.rGlobe * 0.88, L.collarTopY + 0.006 * S],
    [0, L.collarTopY + 0.006 * S]
  ], 30);
  const collarMesh = markNamedPart(makeMesh('lantern_shoulder_collar', collarGeo, matBrass));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 3. Front (+Z) recessed control console: rotary dimmer, status LED & circular pressure gauge
  const consoleW = 0.098 * S;
  const consoleH = 0.062 * S;
  const consoleD = 0.030 * S;
  const consoleY = L.tankBotY + L.tankH * 0.54;
  const consoleGeo = makeRecessedPanel(consoleW, consoleH, consoleD, 0.009 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('lantern_control_console', consoleGeo, matIron));
  consoleMesh.position.set(0, consoleY, L.rTank - 0.006 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const dimmerGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.016 * S, 0.004 * S],
    [0.016 * S, 0.018 * S],
    [0.013 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 18);
  const dimmerKnob = markNamedPart(makeMesh('lantern_dimmer_knob', dimmerGeo, matKnurledBrass));
  dimmerKnob.rotation.x = Math.PI / 2;
  dimmerKnob.position.set(0.022 * S, consoleY, L.rTank + 0.002 * S);
  animGroup.add(dimmerKnob);
  dimmerGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0055 * S, 10, 8);
  const statusLed = makeMesh('lantern_status_led', ledGeo, matFilament, false);
  statusLed.position.set(0.022 * S, consoleY + 0.019 * S, L.rTank + 0.006 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  const rGauge = 0.017 * S;
  const gaugeBezelGeo = new THREE.CylinderGeometry(rGauge, rGauge * 1.06, 0.016 * S, 20);
  const gaugeBezel = makeMesh('lantern_gauge_bezel', gaugeBezelGeo, matBrass);
  gaugeBezel.rotation.x = Math.PI / 2;
  gaugeBezel.position.set(-0.021 * S, consoleY, L.rTank + 0.004 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_lantern_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.stroke();
    ctx2d.lineWidth = 14;
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.76, Math.PI * 0.85, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.76, Math.PI * 1.65, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#262B32';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PWR', cx, cy + r * 0.58, w * 0.52);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.12 });
  mountSurfaceDecal('lantern_gauge_face', gaugeBezel, matGaugeDecal, [rGauge * 1.72, rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // 4. Back (-Z) brass manufacturer nameplate & rubber-capped fuel/charge port
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.016 * S, 0.004 * S, 2, 2.4));
  const backPlate = markNamedPart(makeMesh('lantern_back_plate', plateGeo, matBrass));
  backPlate.position.set(0, L.tankBotY + L.tankH * 0.56, -(L.rTank - 0.003 * S));
  animGroup.add(backPlate);
  plateGeo.dispose();

  const matPlateDecal = makeCanvasDecal('mat_lantern_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2C1A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB056';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF4DC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAMP LIGHT', w * 0.5, h * 0.48, w * 0.78);
    ctx2d.fillStyle = '#DFB056';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('OUTDOOR MK-IV', w * 0.5, h * 0.78, w * 0.78);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.30 });
  mountSurfaceDecal('lantern_back_nameplate', backPlate, matPlateDecal, [0.076 * S, 0.028 * S], {
    face: '-z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const capGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.018 * S, 0.008 * S],
    [0.015 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 16);
  const fillerCap = makeMesh('lantern_filler_cap', capGeo, matKnurledBrass);
  fillerCap.rotation.x = -Math.PI * 0.34;
  fillerCap.position.set(0.056 * S, L.tankTopY - 0.016 * S, -0.068 * S);
  animGroup.add(fillerCap);
  capGeo.dispose();

  // Side asymmetric lanyard ring & braided leather charm on -X tank shoulder
  const sideLugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014 * S, -0.016 * S], [0.014 * S, -0.016 * S], [0.012 * S, 0.014 * S], [-0.012 * S, 0.014 * S]],
    0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const charmLug = makeMesh('lantern_charm_lug', sideLugGeo, matBrass);
  charmLug.position.set(-(L.rTank - 0.002 * S), L.tankBotY + L.tankH * 0.64, 0);
  animGroup.add(charmLug);
  sideLugGeo.dispose();

  const lanyardRing = makeMesh('lantern_lanyard_ring', new THREE.TorusGeometry(0.012 * S, 0.003 * S, 8, 16), matBrass);
  lanyardRing.rotation.y = Math.PI / 2;
  lanyardRing.position.set(-(L.rTank + 0.012 * S), L.tankBotY + L.tankH * 0.56, 0);
  animGroup.add(lanyardRing);

  const tagGeo = makeRoundedBox(0.010 * S, 0.036 * S, 0.022 * S, 0.004 * S, 2, 2.3);
  const leatherTag = makeMesh('lantern_leather_tag', tagGeo, matWood);
  leatherTag.position.set(-(L.rTank + 0.016 * S), L.tankBotY + L.tankH * 0.38, 0.004 * S);
  leatherTag.rotation.z = 0.14;
  animGroup.add(leatherTag);
  tagGeo.dispose();

  // 5. Inner reflector dish, core_pivot glowing filament core & outer glass globe
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.globeBotY + L.globeH * 0.50, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 0, bobAmpMeters: 0, bobHz: 0 }
  }));

  const burnerBaseGeo = makeLatheProfile([
    [0, -L.globeH * 0.48],
    [0.038 * S, -L.globeH * 0.48],
    [0.032 * S, -L.globeH * 0.34],
    [0.020 * S, -L.globeH * 0.28],
    [0, -L.globeH * 0.28]
  ], 20);
  const burnerBase = makeMesh('lantern_burner_pedestal', burnerBaseGeo, matBrass);
  corePivot.add(burnerBase);
  burnerBaseGeo.dispose();

  const coreColGeo = makeLatheProfile([
    [0, -L.globeH * 0.30],
    [0.018 * S, -L.globeH * 0.26],
    [0.022 * S, 0],
    [0.017 * S, L.globeH * 0.26],
    [0, L.globeH * 0.31]
  ], 20);
  const coreMesh = markNamedPart(makeMesh('lantern_emitter_core', coreColGeo, matCoreGlow, false));
  corePivot.add(coreMesh);
  coreColGeo.dispose();

  const filamentGeo = wrapRibbonOnSurface(0.024 * S, -L.globeH * 0.22, L.globeH * 0.22, {
    turns: 3.5,
    samples: 48,
    thickness: 0.0035 * S,
    width: 0.0055 * S,
    embed: 0.001 * S,
    profile: 'round'
  });
  const filamentCoil = makeMesh('lantern_filament_coil', filamentGeo, matFilament, false);
  corePivot.add(filamentCoil);
  filamentGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `lantern_core_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.028 * S, -L.globeH * 0.46, 0],
      [sx * 0.026 * S, L.globeH * 0.46, 0],
      0.0035 * S,
      matBrass,
      { embed: 0.006 * S, radialSeg: 8, parent: corePivot }
    );
  }

  const topReflectorGeo = makeLatheProfile([
    [0, L.globeTopY - 0.004 * S],
    [L.rGlobe * 0.78, L.globeTopY - 0.004 * S],
    [L.rGlobe * 0.56, L.globeTopY - 0.020 * S],
    [0, L.globeTopY - 0.020 * S]
  ], 24);
  const topReflector = makeMesh('lantern_inner_reflector', topReflectorGeo, matBrass);
  animGroup.add(topReflector);
  topReflectorGeo.dispose();

  const globeGeo = makeLatheProfile([
    [0, L.globeBotY],
    [L.rGlobe * 0.94, L.globeBotY],
    [L.rGlobeBelly, L.globeBotY + L.globeH * 0.36],
    [L.rGlobeBelly * 0.99, L.globeBotY + L.globeH * 0.64],
    [L.rGlobe * 0.92, L.globeTopY],
    [0, L.globeTopY]
  ], 32);
  const globeMesh = markNamedPart(makeMesh('lantern_glass_globe', globeGeo, matGlass, false));
  animGroup.add(globeMesh);
  globeGeo.dispose();

  // 6. Optional protective brass wire cage (structure knob)
  if (L.hasWireCage) {
    const cageR = L.rGlobeBelly + 0.014 * S;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const pts = [
        [ca * L.rCollar * 0.94, L.tankTopY + L.collarH * 0.55, sa * L.rCollar * 0.94],
        [ca * cageR, L.globeBotY + L.globeH * 0.25, sa * cageR],
        [ca * (cageR + 0.004 * S), L.globeBotY + L.globeH * 0.50, sa * (cageR + 0.004 * S)],
        [ca * cageR, L.globeBotY + L.globeH * 0.75, sa * cageR],
        [ca * L.rChimney * 0.94, L.chimneyBotY + 0.016 * S, sa * L.rChimney * 0.94]
      ];
      const barGeo = makeTaperedTube(pts, 0.0042 * S, 16, 8);
      const bar = makeMesh(`lantern_cage_bar_${i + 1}`, barGeo, matBrass);
      animGroup.add(bar);
      barGeo.dispose();
    }

    const ringGeo = new THREE.TorusGeometry(cageR + 0.002 * S, 0.0042 * S, 8, 32);
    for (const [rIdx, ry] of [[1, L.globeBotY + L.globeH * 0.34], [2, L.globeBotY + L.globeH * 0.66]]) {
      const ring = makeMesh(`lantern_cage_ring_${rIdx}`, ringGeo, matBrass);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = ry;
      animGroup.add(ring);
    }
    ringGeo.dispose();
  }

  // 7. Ventilated enamel chimney crown, radial louvres & finial
  const chimneyBaseRingGeo = makeLatheProfile([
    [0, L.chimneyBotY],
    [L.rChimney * 1.12, L.chimneyBotY],
    [L.rChimney * 1.12, L.chimneyBotY + 0.016 * S],
    [L.rChimney * 0.98, L.chimneyBotY + 0.022 * S],
    [0, L.chimneyBotY + 0.022 * S]
  ], 28);
  const chimneyBaseRing = makeMesh('lantern_chimney_collar', chimneyBaseRingGeo, matBrass);
  animGroup.add(chimneyBaseRing);
  chimneyBaseRingGeo.dispose();

  const chimneyGeo = makeLatheProfile([
    [0, L.chimneyBotY + 0.014 * S],
    [L.rChimney * 0.98, L.chimneyBotY + 0.014 * S],
    [L.rChimney * 0.94, L.chimneyBotY + L.chimneyH * 0.56],
    [L.rChimney * 0.80, L.chimneyBotY + L.chimneyH * 0.86],
    [L.rChimney * 0.52, L.chimneyTopY],
    [0, L.chimneyTopY]
  ], 28);
  const chimneyMesh = markNamedPart(makeMesh('lantern_chimney_crown', chimneyGeo, matEnamel));
  animGroup.add(chimneyMesh);
  chimneyGeo.dispose();

  const ventFinGeo = makeRoundedBox(0.016 * S, 0.012 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const fin = makeMesh(`lantern_vent_fin_${i + 1}`, ventFinGeo, matIron);
    fin.position.set(
      Math.cos(a) * (L.rChimney * 0.86),
      L.chimneyBotY + L.chimneyH * 0.72,
      Math.sin(a) * (L.rChimney * 0.86)
    );
    fin.rotation.y = -a + Math.PI / 2;
    animGroup.add(fin);
  }
  ventFinGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, L.chimneyTopY - 0.006 * S],
    [L.rChimney * 0.48, L.chimneyTopY - 0.006 * S],
    [L.rChimney * 0.44, L.chimneyTopY + 0.008 * S],
    [0.018 * S, L.chimneyTopY + 0.012 * S],
    [0.016 * S, L.finialTopY - 0.006 * S],
    [0.010 * S, L.finialTopY],
    [0, L.finialTopY]
  ], 20);
  const finialCap = markNamedPart(makeMesh('lantern_top_finial', finialGeo, matBrass));
  animGroup.add(finialCap);
  finialGeo.dispose();

  const hangLoop = makeMesh('lantern_hang_loop', new THREE.TorusGeometry(0.014 * S, 0.0036 * S, 8, 18), matBrass);
  hangLoop.position.set(0, L.finialTopY + 0.009 * S, 0);
  animGroup.add(hangLoop);

  // 8. Optional flared enamel storm reflector shade (structure knob)
  if (L.hasReflectorShade) {
    const shadeTopGeo = makeLatheProfile([
      [0, L.chimneyBotY + 0.020 * S],
      [L.rChimney * 0.96, L.chimneyBotY + 0.020 * S],
      [L.rShade * 0.76, L.chimneyBotY + 0.012 * S],
      [L.rShade, L.chimneyBotY - 0.014 * S],
      [L.rShade * 0.98, L.chimneyBotY - 0.020 * S],
      [L.rChimney * 0.92, L.chimneyBotY + 0.012 * S],
      [0, L.chimneyBotY + 0.012 * S]
    ], 32);
    const shadeTop = markNamedPart(makeMesh('lantern_reflector_shade', shadeTopGeo, matEnamel));
    animGroup.add(shadeTop);
    shadeTopGeo.dispose();

    const shadeUnderGeo = makeLatheProfile([
      [0, L.chimneyBotY + 0.008 * S],
      [L.rChimney * 0.92, L.chimneyBotY + 0.008 * S],
      [L.rShade * 0.94, L.chimneyBotY - 0.021 * S],
      [L.rShade * 0.90, L.chimneyBotY - 0.022 * S],
      [L.rChimney * 0.88, L.chimneyBotY + 0.004 * S],
      [0, L.chimneyBotY + 0.004 * S]
    ], 28);
    const shadeUnder = makeMesh('lantern_shade_underside', shadeUnderGeo, matShadeUnder);
    animGroup.add(shadeUnder);
    shadeUnderGeo.dispose();
  }

  // 9. Hinged arched bail handle with turned wooden grip (Zeroed Rest Pose)
  const bailLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.020 * S, 0.005 * S, 2, 2.3));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`lantern_bail_lug_${sx > 0 ? 'l' : 'r'}`, bailLugGeo, matBrass);
    lug.position.set(sx * (L.rChimney * 0.96), L.lugY, 0);
    animGroup.add(lug);
  }
  bailLugGeo.dispose();

  const maxTiltDeg = L.hasReflectorShade ? 48 : 105;
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.lugY, 0], {
    role: 'bail_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-maxTiltDeg, maxTiltDeg] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_rest_offset', { rot: [0.16, 0, 0] });

  const bailPts = [
    [-(L.lugX - 0.010 * S), 0, 0],
    [-L.lugX * 1.18, L.bailArchH * 0.38, 0],
    [-L.lugX * 0.96, L.bailArchH * 0.86, 0],
    [-0.042 * S, L.bailArchH, 0],
    [0.042 * S, L.bailArchH, 0],
    [L.lugX * 0.96, L.bailArchH * 0.86, 0],
    [L.lugX * 1.18, L.bailArchH * 0.38, 0],
    [L.lugX - 0.010 * S, 0, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0046 * S, 28, 8);
  const bailWire = markNamedPart(makeMesh('lantern_bail_wire', bailGeo, matIron));
  handleOffset.add(bailWire);
  bailGeo.dispose();

  const gripHalfL = 0.044 * S;
  const gripGeo = makeLatheProfile([
    [0, -gripHalfL],
    [0.009 * S, -gripHalfL],
    [0.012 * S, -gripHalfL * 0.72],
    [0.014 * S, 0],
    [0.012 * S, gripHalfL * 0.72],
    [0.009 * S, gripHalfL],
    [0, gripHalfL]
  ], 18);
  const handleGrip = markNamedPart(makeMesh('lantern_handle_grip', gripGeo, matWood));
  handleGrip.rotation.z = Math.PI / 2;
  handleGrip.position.set(0, L.bailArchH, 0);
  handleOffset.add(handleGrip);
  gripGeo.dispose();

  const ferruleGeo = new THREE.CylinderGeometry(0.0105 * S, 0.0105 * S, 0.010 * S, 14);
  for (const sx of [-1, 1]) {
    const ferrule = makeMesh(`lantern_grip_ferrule_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
    ferrule.rotation.z = Math.PI / 2;
    ferrule.position.set(sx * (gripHalfL - 0.002 * S), L.bailArchH, 0);
    handleOffset.add(ferrule);
  }
  ferruleGeo.dispose();

  // 10. Sockets & Analytical Collider
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.finialTopY + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_camp_light_body',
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
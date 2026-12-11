// Asset: floor_vacuum | Pack: interior | OpenPoly3D V1.0 Recipe
// Upright Cyclonic Floor Vacuum — Vinyl-Chibi Stylized Home Appliance
// Rig: hinge_mechanism (lever_pivot wand recline + lid_pivot dustbin top lid)

export const meta = {
  id: 'floor_vacuum',
  name: 'Cyclonic Floor Vacuum',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['interior', 'appliance', 'vacuum', 'floor', 'home', 'cleaning', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cyclonic dustbin cavity for debris or filter cartridge',
    top_stack: 'Top center of dustbin lid for accessory cap or status indicator',
    slot_1: 'Side caddy clip on vacuum spine for nozzle or brush tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ceramic_teal',
      options: ['ceramic_teal', 'crimson_turbo', 'studio_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    nozzleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    hasSideAttachments: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ceramic Teal Upright',
      values: { colorway: 'ceramic_teal', accentColor: '', nozzleWidth: 0.34, hasSideAttachments: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slim Vacuum',
      values: { colorway: 'studio_graphite', accentColor: '', nozzleWidth: 0.28, hasSideAttachments: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Pro Turbo',
      values: { colorway: 'crimson_turbo', accentColor: '', nozzleWidth: 0.44, hasSideAttachments: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night LED Sweep',
      values: { colorway: 'studio_graphite', accentColor: '#00E5FF', nozzleWidth: 0.36, hasSideAttachments: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Cordless',
      values: { colorway: 'crimson_turbo', accentColor: '#FF9E2C', nozzleWidth: 0.38, hasSideAttachments: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'robot_floor_vacuum',
    'charging_dock_station',
    'utility_broom_bucket',
    'air_purifier_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeStrutBetween, wrapRibbonOnSurface,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ceramic_teal', 'crimson_turbo', 'studio_graphite'], 'ceramic_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const nozzleWidth = clamp(options.nozzleWidth, 0.28, 0.44, 0.34);
  const hasSideAttachments = options.hasSideAttachments !== undefined ? Boolean(options.hasSideAttachments) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, nozzleWidth, hasSideAttachments, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    ceramic_teal:    { body: '#3B9E9C', dark: '#38414C', rubber: '#262B33', metal: '#C4CFD9', accent: '#FF9E2C', glow: '#00E5FF', filter: '#F2EFE6' },
    crimson_turbo:   { body: '#C93B4B', dark: '#323741', rubber: '#22262D', metal: '#BCC7D3', accent: '#F2B83B', glow: '#FF9E2C', filter: '#EFECE2' },
    studio_graphite: { body: '#525B68', dark: '#2B3038', rubber: '#1F232A', metal: '#CFD9E3', accent: '#2F6FD6', glow: '#00E5FF', filter: '#F4F7FA' }
  };
  const pal = PALETTES[colorway] || PALETTES.ceramic_teal;
  const glowHex = resolveHex(accentColor, pal.glow);
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const rWheel = 0.068 * S;
  const wheelThick = 0.032 * S;
  const headW = nozzleWidth * S;
  const headH = 0.088 * S;
  const headD = 0.24 * S;
  const headClearY = 0.014 * S;
  const headCenterZ = 0.045 * S;
  const wheelZ = -0.055 * S;
  const neckY = 0.086 * S;
  const neckZ = -0.048 * S;
  const spineH = 0.98 * S;
  const motorH = 0.24 * S;
  const motorW = 0.145 * S;
  const motorD = 0.135 * S;
  const rWand = 0.022 * S;
  const rBin = 0.072 * S;
  const binH = 0.26 * S;
  const binBaseY = 0.30 * S;
  const binOffsetZ = 0.105 * S;
  const lidH = 0.046 * S;
  const lidHingeY = binBaseY + binH;
  const lidHingeZ = binOffsetZ - rBin + 0.008 * S;
  const rRoller = 0.024 * S;

  const L = strictLayout({
    S, rWheel, wheelThick, headW, headH, headD, headClearY, headCenterZ, wheelZ,
    neckY, neckZ, spineH, motorH, motorW, motorD, rWand, rBin, binH,
    binBaseY, binOffsetZ, lidH, lidHingeY, lidHingeZ, rRoller,
    hasSideAttachments: hasSideAttachments ? 1 : 0,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBody = makeMat('mat_vac_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.05, clearcoat: 0.25, clearcoatRoughness: 0.28
  });
  const matDark = makeMat('mat_vac_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.72, metalness: 0.06
  });
  const matRubber = makeMat('mat_vac_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_vac_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_vac_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.34, metalness: 0.14
  });
  const matFilter = makeMat('mat_vac_filter', 'stone_mineral', {
    color: pal.filter, roughness: 0.86, metalness: 0.0
  });
  const matGlass = makeMat('mat_vac_glass', 'glass_clear', {
    color: '#D8F1FA', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_vac_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ceramic_teal;
    const gHex = rHex(applied.accentColor, p.glow);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_vac_body) matByName.mat_vac_body.color.set(p.body);
    if (matByName.mat_vac_dark) matByName.mat_vac_dark.color.set(p.dark);
    if (matByName.mat_vac_rubber) matByName.mat_vac_rubber.color.set(p.rubber);
    if (matByName.mat_vac_metal) matByName.mat_vac_metal.color.set(p.metal);
    if (matByName.mat_vac_accent) matByName.mat_vac_accent.color.set(aHex);
    if (matByName.mat_vac_filter) matByName.mat_vac_filter.color.set(p.filter);
    if (matByName.mat_vac_glow) {
      matByName.mat_vac_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vac_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_vac_glow, gHex, 1.45);
    }
  });

  // ── 1. Floor Nozzle Head & Wheels (Grounded at y = 0) ──
  const headGroup = makeGroup('vacuum_head_group');
  animGroup.add(headGroup);

  const headShellGeo = makeRoundedBox(L.headW, L.headH, L.headD, 0.024 * S, 2, 2.35, 0.94);
  const headShell = markNamedPart(makeMesh('vacuum_nozzle_head', headShellGeo, matBody));
  headShell.position.set(0, L.headClearY + L.headH * 0.5, L.headCenterZ);
  headGroup.add(headShell);
  headShellGeo.dispose();

  const solePlateGeo = makeRoundedBox(L.headW * 0.96, 0.020 * S, L.headD * 0.94, 0.008 * S, 1, 2.5);
  const solePlate = makeMesh('vacuum_sole_plate', solePlateGeo, matDark);
  solePlate.position.set(0, L.headClearY + 0.004 * S, L.headCenterZ);
  headGroup.add(solePlate);
  solePlateGeo.dispose();

  const bumperGeo = makeRoundedBox(L.headW + 0.016 * S, 0.028 * S, 0.044 * S, 0.012 * S, 2, 2.4);
  const bumper = markNamedPart(makeMesh('vacuum_front_bumper', bumperGeo, matRubber));
  bumper.position.set(0, L.headClearY + 0.022 * S, L.headCenterZ + L.headD * 0.5 - 0.008 * S);
  headGroup.add(bumper);
  bumperGeo.dispose();

  const headlightBarGeo = makeRoundedBox(L.headW * 0.68, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.6);
  const headlightBar = markNamedPart(makeMesh('vacuum_led_headlight', headlightBarGeo, matGlow, false));
  headlightBar.position.set(0, L.headClearY + 0.046 * S, L.headCenterZ + L.headD * 0.5 + 0.003 * S);
  headGroup.add(headlightBar);
  headlightBarGeo.dispose();

  // Front brushroll inspection window + internal bristle roller
  const brushBezelGeo = makeRecessedPanel(L.headW * 0.78, 0.026 * S, 0.072 * S, 0.014 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' });
  const brushBezel = makeMesh('vacuum_brush_bezel', brushBezelGeo, matDark);
  brushBezel.position.set(0, L.headClearY + L.headH - 0.006 * S, L.headCenterZ + L.headD * 0.16);
  headGroup.add(brushBezel);
  brushBezelGeo.dispose();

  const rollerGeo = makeLatheProfile([
    [0, -L.headW * 0.34], [L.rRoller, -L.headW * 0.34], [L.rRoller, L.headW * 0.34], [0, L.headW * 0.34]
  ], 14);
  const rollerMesh = markNamedPart(makeMesh('vacuum_brush_roller', rollerGeo, matDark));
  rollerMesh.rotation.z = Math.PI * 0.5;
  rollerMesh.position.set(0, L.headClearY + L.headH * 0.56, L.headCenterZ + L.headD * 0.16);
  headGroup.add(rollerMesh);
  rollerGeo.dispose();

  const bristleRibbonGeo = wrapRibbonOnSurface(L.rRoller + 0.002 * S, -L.headW * 0.31, L.headW * 0.31, {
    turns: 2.5, samples: 28, thickness: 0.004 * S, width: 0.010 * S, embed: 0.001 * S, profile: 'strap'
  });
  const bristleRibbon = makeMesh('vacuum_brush_bristles', bristleRibbonGeo, matAccent);
  bristleRibbon.rotation.z = Math.PI * 0.5;
  bristleRibbon.position.copy(rollerMesh.position);
  headGroup.add(bristleRibbon);
  bristleRibbonGeo.dispose();

  const brushGlassGeo = makeRoundedBox(L.headW * 0.72, 0.010 * S, 0.056 * S, 0.004 * S, 1, 2.5);
  const brushGlass = makeMesh('vacuum_brush_window', brushGlassGeo, matGlass, false);
  brushGlass.position.set(0, L.headClearY + L.headH + 0.004 * S, L.headCenterZ + L.headD * 0.16);
  headGroup.add(brushGlass);
  brushGlassGeo.dispose();

  // Rear axle + twin sculpted stabilizer wheels touching y = 0
  const wheelX = L.headW * 0.5 + L.wheelThick * 0.38;
  makeStrutBetween('vacuum_rear_axle', [-wheelX, L.rWheel, L.wheelZ], [wheelX, L.rWheel, L.wheelZ], 0.014 * S, matMetal, {
    parent: headGroup, embed: 0.012 * S
  });

  const tireGeo = makeLatheProfile([
    [0, -L.wheelThick * 0.5], [L.rWheel * 0.88, -L.wheelThick * 0.5],
    [L.rWheel, -L.wheelThick * 0.34], [L.rWheel, L.wheelThick * 0.34],
    [L.rWheel * 0.88, L.wheelThick * 0.5], [0, L.wheelThick * 0.5]
  ], 18);
  const hubGeo = makeLatheProfile([
    [0, -L.wheelThick * 0.55], [L.rWheel * 0.52, -L.wheelThick * 0.55],
    [L.rWheel * 0.58, 0], [L.rWheel * 0.52, L.wheelThick * 0.55], [0, L.wheelThick * 0.55]
  ], 14);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const tire = markNamedPart(makeMesh(`vacuum_wheel_${tag}`, tireGeo, matRubber));
    tire.rotation.z = Math.PI * 0.5;
    tire.position.set(sgn * wheelX, L.rWheel, L.wheelZ);
    const hub = makeMesh(`vacuum_wheel_hub_${tag}`, hubGeo, matMetal);
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(sgn * (wheelX + 0.002 * S), L.rWheel, L.wheelZ);
    headGroup.add(tire, hub);
  }
  tireGeo.dispose();
  hubGeo.dispose();

  // Rear swivel knuckle + asymmetric foot release pedal (+X rear-left)
  const knuckleGeo = makeLatheProfile([
    [0, -0.044 * S], [0.036 * S, -0.044 * S], [0.044 * S, -0.022 * S],
    [0.044 * S, 0.022 * S], [0.036 * S, 0.044 * S], [0, 0.044 * S]
  ], 14);
  const knuckle = makeMesh('vacuum_swivel_knuckle', knuckleGeo, matDark);
  knuckle.rotation.z = Math.PI * 0.5;
  knuckle.position.set(0, L.neckY, L.neckZ);
  headGroup.add(knuckle);
  knuckleGeo.dispose();

  const pedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.068 * S, 0.008 * S, 1, 2.6));
  const pedal = markNamedPart(makeMesh('vacuum_foot_pedal', pedalGeo, matAccent));
  pedal.position.set(L.headW * 0.30, L.headClearY + L.headH * 0.62, L.wheelZ - 0.022 * S);
  pedal.rotation.x = -0.22;
  headGroup.add(pedal);
  pedalGeo.dispose();

  // ── 2. Articulated Reclining Spine & Motor Housing (lever_pivot) ──
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.neckY, L.neckZ], {
    role: 'wand_recline',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-52, 0] },
    defaultOpenRatio: 0
  }));
  const wandOff = makeOffsetGroup(leverPivot, 'wand_recline_offset', { rot: [-0.14, 0, 0] });

  // Lower motor pod & rear exhaust louvers (Back 3/4 detail)
  const motorPodGeo = makeRoundedBox(L.motorW, L.motorH, L.motorD, 0.028 * S, 2, 2.35, 0.92);
  const motorPod = markNamedPart(makeMesh('vacuum_motor_pod', motorPodGeo, matBody));
  motorPod.position.set(0, L.motorH * 0.5 + 0.035 * S, 0.012 * S);
  wandOff.add(motorPod);
  motorPodGeo.dispose();

  const motorCollarGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.052 * S, 0.028 * S], [0.048 * S, 0.055 * S], [0, 0.055 * S]
  ], 14);
  const motorCollar = makeMesh('vacuum_neck_collar', motorCollarGeo, matDark);
  motorCollar.position.set(0, -0.008 * S, 0);
  wandOff.add(motorCollar);
  motorCollarGeo.dispose();

  const rearVentGeo = makeRecessedPanel(L.motorW * 0.66, L.motorH * 0.56, 0.024 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const rearVent = makeMesh('vacuum_rear_exhaust_vent', rearVentGeo, matDark);
  rearVent.position.set(0, L.motorH * 0.52 + 0.035 * S, 0.012 * S - L.motorD * 0.5 - 0.002 * S);
  wandOff.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(L.motorW * 0.52, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`vacuum_vent_louver_${i + 1}`, louverGeo, matMetal);
    louver.position.set(0, L.motorH * 0.34 + 0.035 * S + i * 0.024 * S, 0.012 * S - L.motorD * 0.5 - 0.004 * S);
    wandOff.add(louver);
  }
  louverGeo.dispose();

  // Main aluminum wand spine + rear cord-wrap hooks
  const wandGeo = makeLatheProfile([
    [0, 0.24 * S], [L.rWand * 1.18, 0.24 * S], [L.rWand * 1.15, 0.30 * S],
    [L.rWand, 0.32 * S], [L.rWand, L.spineH - 0.14 * S],
    [L.rWand * 1.25, L.spineH - 0.12 * S], [0, L.spineH - 0.12 * S]
  ], 14);
  const wandMesh = markNamedPart(makeMesh('vacuum_spine_wand', wandGeo, matMetal));
  wandOff.add(wandMesh);
  wandGeo.dispose();

  const upperHookGeo = makeTaperedTube([
    [0, L.spineH - 0.24 * S, -L.rWand + 0.004 * S],
    [0, L.spineH - 0.24 * S, -L.rWand - 0.036 * S],
    [0, L.spineH - 0.21 * S, -L.rWand - 0.044 * S]
  ], [0.008 * S, 0.007 * S, 0.006 * S], 10, 8, { capEnds: true });
  const lowerHookGeo = makeTaperedTube([
    [0, 0.34 * S, -L.rWand + 0.004 * S],
    [0, 0.34 * S, -L.rWand - 0.036 * S],
    [0, 0.31 * S, -L.rWand - 0.044 * S]
  ], [0.008 * S, 0.007 * S, 0.006 * S], 10, 8, { capEnds: true });
  wandOff.add(
    makeMesh('vacuum_cord_hook_top', upperHookGeo, matDark),
    makeMesh('vacuum_cord_hook_bot', lowerHookGeo, matDark)
  );
  upperHookGeo.dispose();
  lowerHookGeo.dispose();

  // ── 3. Cyclonic Dustbin & Hinged Top Lid (lid_pivot) ──
  const binCradleGeo = makeRoundedBox(L.rBin * 1.65, 0.042 * S, L.binOffsetZ + L.rBin * 0.9, 0.012 * S, 2, 2.4);
  const binCradle = makeMesh('vacuum_bin_cradle', binCradleGeo, matDark);
  binCradle.position.set(0, L.binBaseY - 0.012 * S, (L.binOffsetZ + L.rBin * 0.25) * 0.5);
  wandOff.add(binCradle);
  binCradleGeo.dispose();

  const binGlassGeo = makeLatheProfile([
    [0, 0], [L.rBin * 0.96, 0], [L.rBin, 0.018 * S],
    [L.rBin, L.binH - 0.014 * S], [L.rBin * 0.97, L.binH], [0, L.binH]
  ], 20);
  const binGlass = markNamedPart(makeMesh('vacuum_dustbin_shell', binGlassGeo, matGlass, false));
  binGlass.position.set(0, L.binBaseY, L.binOffsetZ);
  wandOff.add(binGlass);
  binGlassGeo.dispose();

  const cycloneCoreGeo = makeLatheProfile([
    [0, 0.025 * S], [L.rBin * 0.34, 0.025 * S], [L.rBin * 0.52, L.binH * 0.42],
    [L.rBin * 0.62, L.binH * 0.72], [L.rBin * 0.48, L.binH * 0.86], [0, L.binH * 0.86]
  ], 16);
  const cycloneCore = markNamedPart(makeMesh('vacuum_cyclone_core', cycloneCoreGeo, matAccent));
  cycloneCore.position.set(0, L.binBaseY, L.binOffsetZ);
  wandOff.add(cycloneCore);
  cycloneCoreGeo.dispose();

  const meshShroudGeo = makeLatheProfile([
    [0, L.binH * 0.28], [L.rBin * 0.60, L.binH * 0.28],
    [L.rBin * 0.64, L.binH * 0.68], [0, L.binH * 0.68]
  ], 16);
  const meshShroud = makeMesh('vacuum_filter_shroud', meshShroudGeo, matMetal);
  meshShroud.position.set(0, L.binBaseY, L.binOffsetZ);
  wandOff.add(meshShroud);
  meshShroudGeo.dispose();

  const binTopCollarGeo = makeRecessedPanel(L.rBin * 1.92, 0.032 * S, L.rBin * 1.92, 0.018 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' });
  const binTopCollar = makeMesh('vacuum_bin_top_collar', binTopCollarGeo, matDark);
  binTopCollar.position.set(0, L.binBaseY + L.binH - 0.010 * S, L.binOffsetZ);
  wandOff.add(binTopCollar);
  binTopCollarGeo.dispose();

  const hepaFilterGeo = makeLatheProfile([
    [0, 0], [L.rBin * 0.62, 0], [L.rBin * 0.62, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const hepaFilter = markNamedPart(makeMesh('vacuum_hepa_filter', hepaFilterGeo, matFilter));
  hepaFilter.position.set(0, L.binBaseY + L.binH - 0.018 * S, L.binOffsetZ);
  wandOff.add(hepaFilter);
  hepaFilterGeo.dispose();

  // Hinge bridge from spine to bin rear rim
  makeStrutBetween('vacuum_bin_top_brace', [0, L.lidHingeY - 0.014 * S, 0], [0, L.lidHingeY - 0.014 * S, L.lidHingeZ], 0.014 * S, matDark, {
    parent: wandOff, embed: 0.010 * S
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', wandOff, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.18, 0, 0] });

  const lidCenterZ = L.binOffsetZ - L.lidHingeZ;
  const lidCapGeo = makeLatheProfile([
    [0, 0], [L.rBin * 1.04, 0], [L.rBin * 1.04, L.lidH * 0.45],
    [L.rBin * 0.90, L.lidH * 0.88], [L.rBin * 0.72, L.lidH], [0, L.lidH]
  ], 20);
  const lidCap = markNamedPart(makeMesh('vacuum_dustbin_lid', lidCapGeo, matBody));
  lidCap.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidCap);
  lidCapGeo.dispose();

  const lidLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.024 * S, 0.020 * S, 0.006 * S, 1, 2.5));
  const lidLatch = makeMesh('vacuum_lid_latch', lidLatchGeo, matAccent);
  lidLatch.position.set(0, L.lidH * 0.25, lidCenterZ + L.rBin * 1.04);
  lidOffset.add(lidLatch);
  lidLatchGeo.dispose();

  const matLidDialDecal = makeCanvasDecal('mat_vac_lid_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CYCLONE', w * 0.5, h * 0.44, w * 0.68);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('MAX', w * 0.5, h * 0.62, w * 0.50);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.15,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.12,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85, nightUseAccent: true
  });
  const dialDiam = L.rBin * 1.24;
  mountSurfaceDecal('vacuum_lid_dial_decal', lidCap, matLidDialDecal, [dialDiam, dialDiam], {
    face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: lidOffset
  });

  // ── 4. Upper Ergonomic Handle & Telemetry Console ──
  const consoleGeo = makeRoundedBox(0.088 * S, 0.115 * S, 0.086 * S, 0.020 * S, 2, 2.35);
  const consoleMesh = markNamedPart(makeMesh('vacuum_handle_console', consoleGeo, matBody));
  consoleMesh.position.set(0, L.spineH - 0.10 * S, 0.012 * S);
  wandOff.add(consoleMesh);
  consoleGeo.dispose();

  const matTelemetryDecal = makeCanvasDecal('mat_vac_telemetry', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E27';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B9E9C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    for (let b = 0; b < 4; b++) {
      ctx2d.fillStyle = b < 3 ? '#00E5FF' : '#3A4656';
      ctx2d.fillRect(28 + b * 52, 42, 40, 26);
    }
    ctx2d.fillStyle = '#E8F4F8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TURBO 98%', w * 0.5, 108, w - 32);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.20, metalness: 0.10,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.18,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95, nightUseAccent: true
  });
  mountSurfaceDecal('vacuum_console_screen', consoleMesh, matTelemetryDecal, [0.062 * S, 0.040 * S], {
    face: '+z', offsetUV: [0, 0.012 * S], surfaceOffset: 0.004 * S, parent: wandOff
  });

  const powerRingGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 8, 16);
  const powerRing = makeMesh('vacuum_power_led_ring', powerRingGeo, matGlow, false);
  powerRing.position.set(0, L.spineH - 0.125 * S, 0.057 * S);
  wandOff.add(powerRing);
  powerRingGeo.dispose();

  const handleLoopGeo = makeTaperedTube([
    [0, L.spineH - 0.055 * S, 0.015 * S],
    [0, L.spineH + 0.055 * S, 0.055 * S],
    [0, L.spineH + 0.115 * S, 0.012 * S],
    [0, L.spineH + 0.088 * S, -0.055 * S],
    [0, L.spineH - 0.015 * S, -0.052 * S],
    [0, L.spineH - 0.072 * S, -0.012 * S]
  ], [0.018 * S, 0.019 * S, 0.020 * S, 0.019 * S, 0.018 * S, 0.017 * S], 20, 10, { capEnds: true });
  const handleLoop = markNamedPart(makeMesh('vacuum_d_handle', handleLoopGeo, matRubber));
  wandOff.add(handleLoop);
  handleLoopGeo.dispose();

  const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.032 * S, 0.008 * S], [0.024 * S, -0.042 * S], [0, -0.034 * S]],
    0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const triggerMesh = makeMesh('vacuum_handle_trigger', triggerGeo, matAccent);
  triggerMesh.position.set(0, L.spineH + 0.025 * S, 0.004 * S);
  wandOff.add(triggerMesh);
  triggerGeo.dispose();

  // ── 5. Optional Side Tool Caddy & Corrugated Flex Hose (Structure Knob) ──
  if (hasSideAttachments) {
    const clipX = -0.048 * S;
    const clipY = 0.64 * S;
    const caddyGeo = makeRoundedBox(0.058 * S, 0.044 * S, 0.042 * S, 0.008 * S, 1, 2.5);
    const caddy = markNamedPart(makeMesh('vacuum_tool_caddy', caddyGeo, matDark));
    caddy.position.set(clipX * 0.72, clipY, -0.004 * S);
    wandOff.add(caddy);
    caddyGeo.dispose();

    const creviceGeo = makeLatheProfile([
      [0, -0.11 * S], [0.015 * S, -0.11 * S], [0.014 * S, 0.02 * S],
      [0.009 * S, 0.10 * S], [0, 0.10 * S]
    ], 10, [1.0, 1.0, 0.58]);
    const creviceTool = markNamedPart(makeMesh('vacuum_crevice_nozzle', creviceGeo, matBody));
    creviceTool.position.set(clipX - 0.012 * S, clipY + 0.01 * S, -0.004 * S);
    wandOff.add(creviceTool);
    creviceGeo.dispose();

    const brushHeadGeo = makeRoundedBox(0.038 * S, 0.052 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    const brushHead = makeMesh('vacuum_dusting_brush', brushHeadGeo, matRubber);
    brushHead.position.set(clipX - 0.012 * S, clipY - 0.125 * S, -0.004 * S);
    wandOff.add(brushHead);
    brushHeadGeo.dispose();

    const hoseGeo = makeTaperedTube([
      [0.052 * S, 0.06 * S, -0.018 * S],
      [0.102 * S, 0.11 * S, -0.058 * S],
      [0.108 * S, 0.21 * S, -0.068 * S],
      [0.082 * S, 0.29 * S, -0.044 * S],
      [0.050 * S, 0.32 * S, 0.002 * S]
    ], 0.018 * S, 18, 10, { capEnds: true });
    const flexHose = markNamedPart(makeMesh('vacuum_flex_hose', hoseGeo, matRubber));
    wandOff.add(flexHose);
    hoseGeo.dispose();

    const cuffGeo = makeLatheProfile([
      [0, -0.016 * S], [0.024 * S, -0.016 * S], [0.024 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const cuffBot = makeMesh('vacuum_hose_cuff_bot', cuffGeo, matMetal);
    cuffBot.rotation.z = Math.PI * 0.35;
    cuffBot.position.set(0.060 * S, 0.068 * S, -0.024 * S);
    const cuffTop = makeMesh('vacuum_hose_cuff_top', cuffGeo, matMetal);
    cuffTop.rotation.z = Math.PI * 0.42;
    cuffTop.position.set(0.058 * S, 0.314 * S, -0.006 * S);
    wandOff.add(cuffBot, cuffTop);
    cuffGeo.dispose();
  }

  // ── 6. Sockets & Colliders ──
  addSocket('interior_socket', wandOff, [0, L.binBaseY + L.binH * 0.50, L.binOffsetZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', wandOff, [-0.065 * S, 0.64 * S, -0.004 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(headGroup, {
    name: 'col_vacuum_head',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(wandOff, {
    name: 'col_vacuum_body',
    type: 'box',
    parentNode: leverPivot,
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
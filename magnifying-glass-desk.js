// Asset: magnifying_glass_desk | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center
// Articulated desktop magnifier with pull-out specimen drawer, toggle switch, optional clips & LED ring light

export const meta = {
  id: 'magnifying_glass_desk',
  name: 'Articulated Desk Magnifying Glass',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'articulated_arm', 'illuminated_task_lamp', 'specimen_tray', 'customizable_colorway'],
  sceneTags: ['desk', 'magnifier', 'lamp', 'magnifying_glass', 'optical', 'workshop', 'detective', 'studio'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center of the weighted base specimen stage directly beneath the magnifying lens',
    interior_socket: 'Inside the pull-out front specimen drawer for tiny gems, coins, or tools',
    top_stack: 'Top center of the magnifier lens bezel ring'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_brass',
      options: ['vintage_brass', 'studio_chrome', 'emerald_banker']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.02
    },
    hasSpecimenClips: {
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
      label: 'Vintage Brass Desk Magnifier',
      values: { colorway: 'vintage_brass', accentColor: '', armHeight: 0.42, hasSpecimenClips: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome Reader',
      values: { colorway: 'studio_chrome', accentColor: '', armHeight: 0.32, hasSpecimenClips: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Watchmaker Bench Lamp',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', armHeight: 0.56, hasSpecimenClips: true, openAmount: 0.5, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Illuminated Lab Inspection',
      values: { colorway: 'studio_chrome', accentColor: '#00E5FF', armHeight: 0.46, hasSpecimenClips: true, openAmount: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Emerald Banker Tall Stand',
      values: { colorway: 'emerald_banker', accentColor: '#FFE08A', armHeight: 0.50, hasSpecimenClips: false, openAmount: 0.3, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'vintage_banker_desk_lamp',
    'brass_caliper_tool_tray',
    'antique_detective_desk_globe',
    'watchmaker_loupe_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_brass', 'studio_chrome', 'emerald_banker'], 'vintage_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armHeight = clamp(options.armHeight, 0.32, 0.56, 0.42);
  const hasSpecimenClips = options.hasSpecimenClips !== undefined ? Boolean(options.hasSpecimenClips) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armHeight, hasSpecimenClips, openAmount, nightMode, scale: scaleVal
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
    vintage_brass: {
      base: '#5C3A21',
      metal: '#D4A24C',
      darkMetal: '#3A414A',
      rubber: '#2E333B',
      velvet: '#7E2A32',
      glass: '#BCE8FA',
      glow: '#FFAE42'
    },
    studio_chrome: {
      base: '#3D444E',
      metal: '#C4D0DC',
      darkMetal: '#2B313A',
      rubber: '#22262C',
      velvet: '#2A4E6E',
      glass: '#D0F0FF',
      glow: '#7CE8FF'
    },
    emerald_banker: {
      base: '#225941',
      metal: '#D9A74A',
      darkMetal: '#2A332F',
      rubber: '#252B28',
      velvet: '#8A2E34',
      glass: '#C6F2E8',
      glow: '#FFE08A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = 0.28 * S;
  const baseD = 0.30 * S;
  const baseH = 0.088 * S;
  const footH = 0.012 * S;
  const bayBorder = 0.018 * S;
  const bayRecess = 0.15 * S;
  const baseCenterY = footH + baseH * 0.5;
  const baseTopY = footH + baseH;
  const deckH = 0.014 * S;
  const deckTopY = baseTopY + deckH - 0.004 * S;

  const drawerW = baseW - 2 * bayBorder - 0.010 * S;
  const drawerH = baseH - 2 * bayBorder - 0.008 * S;
  const drawerD = 0.135 * S;

  const rearMountZ = -baseD * 0.32;
  const turretH = 0.048 * S;
  const armBaseY = deckTopY + turretH + 0.012 * S;
  const lowerArmLen = armHeight * 0.54 * S;
  const upperArmLen = armHeight * 0.54 * S;
  const rLens = 0.095 * S;
  const rBezelOuter = rLens + 0.022 * S;
  const bezelH = 0.028 * S;
  const rStage = 0.072 * S;
  const rFoot = 0.022 * S;
  const rTurret = 0.036 * S;
  const rKnob = 0.016 * S;

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, bayBorder, bayRecess, baseCenterY, baseTopY, deckH, deckTopY,
    drawerW, drawerH, drawerD, rearMountZ, turretH, armBaseY, lowerArmLen, upperArmLen,
    rLens, rBezelOuter, bezelH, rStage, rFoot, rTurret, rKnob, hasSpecimenClips
  });

  const matBase = makeMat('mat_desk_base', 'primary_surface', {
    color: pal.base,
    roughness: colorway === 'vintage_brass' ? 0.72 : 0.44,
    metalness: 0.06,
    microTexture: true,
    microKind: colorway === 'vintage_brass' ? 'wood' : 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_desk_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matKnurl = makeMat('mat_desk_knurl', 'secondary_trim', {
    color: pal.metal,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matDarkMetal = makeMat('mat_desk_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_desk_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matVelvet = makeMat('mat_drawer_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_magnifier_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matGlow = makeMat('mat_ring_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_desk_base) matByName.mat_desk_base.color.set(p.base);
    if (matByName.mat_desk_metal) matByName.mat_desk_metal.color.set(p.metal);
    if (matByName.mat_desk_knurl) matByName.mat_desk_knurl.color.set(p.metal);
    if (matByName.mat_desk_dark_metal) matByName.mat_desk_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_desk_rubber) matByName.mat_desk_rubber.color.set(p.rubber);
    if (matByName.mat_drawer_velvet) matByName.mat_drawer_velvet.color.set(p.velvet);
    if (matByName.mat_magnifier_glass) matByName.mat_magnifier_glass.color.set(p.glass);
    if (matByName.mat_ring_led) {
      matByName.mat_ring_led.color.set(gHex);
      setDayEmissive(matByName.mat_ring_led, gHex, 0.16);
      setNightEmissive(matByName.mat_ring_led, gHex, 1.55);
    }
  });

  // 1. Weighted Base Housing (Hollow Front Drawer Recess) & Rubber Feet
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.bayBorder, L.bayRecess, 0.010 * S, { upAxis: '+z' });
  const baseMesh = markNamedPart(makeMesh('magnifier_base', baseGeo, matBase));
  baseMesh.position.set(0, L.baseCenterY, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.85, 0],
    [L.rFoot, 0.004 * S],
    [L.rFoot * 0.92, L.footH + 0.004 * S],
    [0, L.footH + 0.004 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.036 * S), 0, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Stepped Top Deck Plinth & Circular Specimen Stage
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.018 * S, L.deckH, L.baseD - 0.018 * S, 0.005 * S, 2, 2.4));
  const deckMesh = markNamedPart(makeMesh('base_top_deck', deckGeo, matMetal));
  deckMesh.position.set(0, L.baseTopY + L.deckH * 0.5 - 0.004 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const stageGeo = makeLatheProfile([
    [0, 0],
    [L.rStage + 0.008 * S, 0],
    [L.rStage + 0.008 * S, 0.006 * S],
    [L.rStage, 0.009 * S],
    [0, 0.009 * S]
  ], 24);
  const stageMesh = markNamedPart(makeMesh('specimen_stage_pad', stageGeo, matRubber));
  stageMesh.position.set(0, L.deckTopY - 0.002 * S, 0.012 * S);
  animGroup.add(stageMesh);
  stageGeo.dispose();

  const stageRimGeo = new THREE.TorusGeometry(L.rStage + 0.005 * S, 0.0045 * S, 8, 24);
  const stageRim = makeMesh('specimen_stage_rim', stageRimGeo, matMetal);
  stageRim.rotation.x = Math.PI / 2;
  stageRim.position.set(0, L.deckTopY + 0.005 * S, 0.012 * S);
  animGroup.add(stageRim);
  stageRimGeo.dispose();

  // Front Deck Ruler & Brass Nameplate Decal
  const matDeckDecal = makeCanvasDecal('mat_deck_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A231B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OPTICAL BENCH · 3.5X', w * 0.5, 34, w - 28);
    ctx2d.strokeStyle = '#E6C275';
    ctx2d.lineWidth = 2;
    for (let i = 0; i <= 20; i++) {
      const tx = 18 + (w - 36) * (i / 20);
      const tickH = i % 5 === 0 ? 18 : 10;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, h - 10);
      ctx2d.lineTo(tx, h - 10 - tickH);
      ctx2d.stroke();
    }
  }, { width: 256, height: 84, roughness: 0.34, metalness: 0.30, transparent: false });
  mountSurfaceDecal('deck_scale_plate', deckMesh, matDeckDecal, [0.118 * S, 0.036 * S], {
    face: '+y',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 2. Pull-Out Specimen Drawer (Prismatic Slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.baseCenterY, L.baseD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.11 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * 0.095 * S]
  });

  const trayGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.010 * S, L.drawerH * 0.68, 0.004 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('specimen_drawer_tray', trayGeo, matDarkMetal));
  trayMesh.position.set(0, 0, -L.drawerD * 0.5 - 0.004 * S);
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const linerGeo = makeRoundedBox(L.drawerW - 0.024 * S, 0.006 * S, L.drawerD - 0.024 * S, 0.002 * S, 1, 2.2);
  const linerMesh = makeMesh('specimen_drawer_liner', linerGeo, matVelvet);
  linerMesh.position.set(0, -L.drawerH * 0.22, -L.drawerD * 0.5 - 0.004 * S);
  drawerOffset.add(linerMesh);
  linerGeo.dispose();

  const specimenGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const specimenGem = makeMesh('drawer_specimen_crystal', specimenGemGeo, matGlow, false);
  specimenGem.position.set(-0.028 * S, -L.drawerH * 0.06, -L.drawerD * 0.5);
  specimenGem.rotation.set(0.4, 0.7, 0.2);
  drawerOffset.add(specimenGem);
  specimenGemGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.006 * S, L.drawerH + 0.004 * S, 0.012 * S, 0.004 * S, 2, 2.4));
  const drawerFace = makeMesh('specimen_drawer_face', drawerFaceGeo, matBase);
  drawerFace.position.set(0, 0, 0.002 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullGeo = makeTaperedTube([
    [-0.036 * S, 0, 0.004 * S],
    [-0.032 * S, 0, 0.020 * S],
    [0.032 * S, 0, 0.020 * S],
    [0.036 * S, 0, 0.004 * S]
  ], 0.0048 * S, 14, 8);
  const drawerPull = makeMesh('specimen_drawer_pull', pullGeo, matMetal);
  drawerOffset.add(drawerPull);
  pullGeo.dispose();

  // 3. Tactile Power Toggle Switch (lever_pivot) & Dimmer Knob
  const switchCollarGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.014 * S, 0.010 * S],
    [0.010 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 14);
  const switchX = -L.baseW * 0.34;
  const controlZ = L.baseD * 0.32;
  const switchCollar = makeMesh('power_switch_collar', switchCollarGeo, matDarkMetal);
  switchCollar.position.set(switchX, L.deckTopY - 0.002 * S, controlZ);
  animGroup.add(switchCollar);
  switchCollarGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [switchX, L.deckTopY + 0.010 * S, controlZ], {
    role: 'power_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-32, 32] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_toggle_offset', {
    rot: [nightMode ? -0.44 : 0.42, 0, 0]
  });
  const toggleBatGeo = makeLatheProfile([
    [0, -0.004 * S],
    [0.0038 * S, 0],
    [0.0068 * S, 0.022 * S],
    [0.0048 * S, 0.027 * S],
    [0, 0.028 * S]
  ], 12);
  const toggleBat = makeMesh('power_switch_bat', toggleBatGeo, matMetal);
  leverOffset.add(toggleBat);
  toggleBatGeo.dispose();

  const pilotLampGeo = new THREE.SphereGeometry(0.0055 * S, 10, 8);
  const pilotLamp = makeMesh('power_pilot_led', pilotLampGeo, matGlow, false);
  pilotLamp.position.set(switchX + 0.024 * S, L.deckTopY + 0.003 * S, controlZ);
  animGroup.add(pilotLamp);
  pilotLampGeo.dispose();

  const dimmerGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 1.15, 0],
    [L.rKnob * 1.15, 0.005 * S],
    [L.rKnob, 0.007 * S],
    [L.rKnob, 0.020 * S],
    [L.rKnob * 0.85, 0.023 * S],
    [0, 0.023 * S]
  ], 18);
  const dimmerKnob = markNamedPart(makeMesh('brightness_dimmer_knob', dimmerGeo, matKnurl));
  dimmerKnob.position.set(L.baseW * 0.34, L.deckTopY - 0.002 * S, controlZ);
  animGroup.add(dimmerKnob);
  dimmerGeo.dispose();

  // 4. Optional Twin Specimen Alligator Clips (Structure Knob)
  if (L.hasSpecimenClips) {
    const clipPedGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, 0],
      [0.012 * S, 0.014 * S],
      [0.008 * S, 0.022 * S],
      [0, 0.022 * S]
    ], 12);
    const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.016 * S, -0.004 * S], [0.016 * S, -0.002 * S], [0.016 * S, 0.004 * S], [-0.016 * S, 0.006 * S]],
      0.009 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const mountX = sx * (L.baseW * 0.36);
      const mountZ = 0.012 * S;
      const ped = makeMesh(`specimen_clip_base_${tag}`, clipPedGeo, matDarkMetal);
      ped.position.set(mountX, L.deckTopY - 0.002 * S, mountZ);
      animGroup.add(ped);

      const stalkGeo = makeTaperedTube([
        [mountX, L.deckTopY + 0.018 * S, mountZ],
        [mountX - sx * 0.014 * S, L.deckTopY + 0.056 * S, mountZ + 0.004 * S],
        [mountX - sx * 0.044 * S, L.deckTopY + 0.046 * S, mountZ]
      ], [0.0042 * S, 0.0036 * S, 0.0034 * S], 12, 8);
      const stalk = makeMesh(`specimen_clip_arm_${tag}`, stalkGeo, matMetal);
      animGroup.add(stalk);
      stalkGeo.dispose();

      const jaw = makeMesh(`specimen_clip_jaw_${tag}`, jawGeo, matMetal);
      jaw.position.set(mountX - sx * 0.054 * S, L.deckTopY + 0.044 * S, mountZ);
      jaw.rotation.z = sx * 0.38;
      animGroup.add(jaw);
    }
    clipPedGeo.dispose();
    jawGeo.dispose();
  }

  // 5. Rear Turret Column & Articulated Pantograph Arm Chain
  const turretGeo = makeLatheProfile([
    [0, 0],
    [L.rTurret * 1.15, 0],
    [L.rTurret * 1.15, 0.012 * S],
    [L.rTurret * 0.88, 0.022 * S],
    [L.rTurret * 0.72, L.turretH],
    [0, L.turretH]
  ], 20);
  const turretMesh = markNamedPart(makeMesh('arm_rear_turret', turretGeo, matDarkMetal));
  turretMesh.position.set(0, L.deckTopY - 0.004 * S, L.rearMountZ);
  animGroup.add(turretMesh);
  turretGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, 0.034 * S, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`turret_clevis_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matMetal);
    cheek.position.set(sx * 0.018 * S, L.deckTopY + L.turretH + 0.006 * S, L.rearMountZ);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Joint 1: Lower Arm Pivot
  const armLowerPivot = markNamedPart(mountPivotAtLocal('arm_lower_pivot', animGroup, [0, L.armBaseY, L.rearMountZ], {
    role: 'arm_lower_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] }
  }));
  const armLowerOffset = makeOffsetGroup(armLowerPivot, 'arm_lower_offset', {
    rot: [-0.32 - openAmount * 0.08, 0, 0]
  });

  const tensionKnobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.72, 0],
    [L.rKnob * 0.72, 0.008 * S],
    [L.rKnob * 1.05, 0.010 * S],
    [L.rKnob * 1.05, 0.022 * S],
    [L.rKnob * 0.85, 0.025 * S],
    [0, 0.025 * S]
  ], 16);
  const lowerKnob = makeMesh('lower_tension_knob', tensionKnobGeo, matKnurl);
  lowerKnob.rotation.z = -Math.PI / 2;
  lowerKnob.position.set(0.022 * S, 0, 0);
  armLowerOffset.add(lowerKnob);

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `lower_arm_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.016 * S, 0, 0],
      [sx * 0.016 * S, L.lowerArmLen, 0],
      [0.0072 * S, 0.0064 * S],
      matMetal,
      { embed: 0.008 * S, radialSeg: 10, parent: armLowerOffset }
    );
  }
  const lowerTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const lowerTie = makeMesh('lower_arm_crossbar', lowerTieGeo, matDarkMetal);
  lowerTie.position.set(0, L.lowerArmLen * 0.52, 0);
  armLowerOffset.add(lowerTie);
  lowerTieGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, 0.012 * S, -0.012 * S],
    [0, L.lowerArmLen * 0.35, -0.028 * S],
    [0, L.lowerArmLen * 0.72, -0.024 * S],
    [0, L.lowerArmLen - 0.010 * S, -0.012 * S]
  ], 0.0038 * S, 16, 8);
  const lowerCord = makeMesh('arm_power_cord_lower', cordGeo, matRubber);
  armLowerOffset.add(lowerCord);
  cordGeo.dispose();

  // Joint 2: Upper Arm Pivot
  const armUpperPivot = markNamedPart(mountPivotAtLocal('arm_upper_pivot', armLowerOffset, [0, L.lowerArmLen, 0], {
    role: 'arm_upper_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 48] }
  }));
  const armUpperOffset = makeOffsetGroup(armUpperPivot, 'arm_upper_offset', {
    rot: [1.50 + openAmount * 0.14, 0, 0]
  });

  const elbowHubGeo = makeLatheProfile([
    [0, -0.026 * S],
    [0.020 * S, -0.026 * S],
    [0.024 * S, -0.020 * S],
    [0.024 * S, 0.020 * S],
    [0.020 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 18);
  const elbowHub = markNamedPart(makeMesh('arm_elbow_hub', elbowHubGeo, matDarkMetal));
  elbowHub.rotation.z = Math.PI / 2;
  armUpperOffset.add(elbowHub);
  elbowHubGeo.dispose();

  for (const sx of [-1, 1]) {
    const eKnob = makeMesh(`elbow_tension_knob_${sx > 0 ? 'l' : 'r'}`, tensionKnobGeo, matKnurl);
    eKnob.rotation.z = -sx * Math.PI / 2;
    eKnob.position.set(sx * 0.022 * S, 0, 0);
    armUpperOffset.add(eKnob);

    makeStrutBetween(
      `upper_arm_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.014 * S, 0, 0],
      [sx * 0.012 * S, L.upperArmLen, 0],
      [0.0066 * S, 0.0056 * S],
      matMetal,
      { embed: 0.008 * S, radialSeg: 10, parent: armUpperOffset }
    );
  }
  tensionKnobGeo.dispose();

  const springGeo = makeTaperedTube([
    [0, 0.028 * S, 0.015 * S],
    [0, L.upperArmLen * 0.50, 0.020 * S],
    [0, L.upperArmLen - 0.028 * S, 0.014 * S]
  ], 0.0052 * S, 16, 10);
  const upperSpring = makeMesh('upper_arm_tension_rod', springGeo, matKnurl);
  armUpperOffset.add(upperSpring);
  springGeo.dispose();

  // Rear counterweight finial on elbow (back-3/4 silhouette polish)
  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.016 * S, 0.016 * S],
    [0.011 * S, 0.032 * S],
    [0, 0.036 * S]
  ], 14);
  const elbowFinial = makeMesh('elbow_counterweight_finial', finialGeo, matMetal);
  elbowFinial.rotation.x = Math.PI;
  elbowFinial.position.set(0, -0.016 * S, 0);
  armUpperOffset.add(elbowFinial);
  finialGeo.dispose();

  // 6. Joint 3: Magnifier Optical Lens Head
  const lensHeadPivot = markNamedPart(mountPivotAtLocal('lens_head_pivot', armUpperOffset, [0, L.upperArmLen, 0], {
    role: 'lens_tilt',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-45, 45], z: [-35, 35] }
  }));
  const lensHeadOffset = makeOffsetGroup(lensHeadPivot, 'lens_head_offset', {
    rot: [-1.02 - openAmount * 0.14, 0, 0]
  });

  const lensCenterZ = L.rLens + 0.024 * S;

  // Neck swivel collar & yoke
  const neckCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.040 * S, 0.006 * S, 2, 2.4));
  const neckCollar = markNamedPart(makeMesh('lens_neck_yoke', neckCollarGeo, matDarkMetal));
  neckCollar.position.set(0, 0, 0.014 * S);
  lensHeadOffset.add(neckCollar);
  neckCollarGeo.dispose();

  // Sculpted Hollow Magnifier Bezel Ring
  const bezelGeo = makeLatheProfile([
    [L.rLens - 0.004 * S, -L.bezelH * 0.36],
    [L.rLens + 0.004 * S, -L.bezelH * 0.50],
    [L.rBezelOuter - 0.004 * S, -L.bezelH * 0.50],
    [L.rBezelOuter, -L.bezelH * 0.30],
    [L.rBezelOuter, L.bezelH * 0.30],
    [L.rBezelOuter - 0.005 * S, L.bezelH * 0.50],
    [L.rLens + 0.002 * S, L.bezelH * 0.50],
    [L.rLens - 0.004 * S, L.bezelH * 0.32],
    [L.rLens - 0.004 * S, -L.bezelH * 0.36]
  ], 32);
  const bezelMesh = markNamedPart(makeMesh('magnifier_lens_bezel', bezelGeo, matMetal));
  bezelMesh.position.set(0, 0, lensCenterZ);
  lensHeadOffset.add(bezelMesh);
  bezelGeo.dispose();

  // Outer Knurled Grip Band
  const gripBandGeo = makeLatheProfile([
    [L.rBezelOuter - 0.002 * S, -L.bezelH * 0.24],
    [L.rBezelOuter + 0.004 * S, -L.bezelH * 0.20],
    [L.rBezelOuter + 0.004 * S, L.bezelH * 0.20],
    [L.rBezelOuter - 0.002 * S, L.bezelH * 0.24],
    [L.rBezelOuter - 0.002 * S, -L.bezelH * 0.24]
  ], 32);
  const gripBand = makeMesh('bezel_knurled_band', gripBandGeo, matKnurl);
  gripBand.position.set(0, 0, lensCenterZ);
  lensHeadOffset.add(gripBand);
  gripBandGeo.dispose();

  // Biconvex Optical Glass Lens (Watertight Lathe)
  const lensGeo = makeLatheProfile([
    [0, -0.011 * S],
    [L.rLens * 0.45, -0.0095 * S],
    [L.rLens * 0.82, -0.0058 * S],
    [L.rLens + 0.002 * S, 0],
    [L.rLens * 0.82, 0.0058 * S],
    [L.rLens * 0.45, 0.0095 * S],
    [0, 0.011 * S]
  ], 28);
  const lensMesh = markNamedPart(makeMesh('magnifier_optical_lens', lensGeo, matGlass, false));
  lensMesh.position.set(0, 0, lensCenterZ);
  lensHeadOffset.add(lensMesh);
  lensGeo.dispose();

  // Under-Bezel LED Task Ring Light (Localized Emissive)
  const ringLedGeo = new THREE.TorusGeometry(L.rLens + 0.009 * S, 0.0048 * S, 8, 28);
  const ringLed = markNamedPart(makeMesh('magnifier_led_ring', ringLedGeo, matGlow, false));
  ringLed.rotation.x = Math.PI / 2;
  ringLed.position.set(0, -L.bezelH * 0.48, lensCenterZ);
  lensHeadOffset.add(ringLed);
  ringLedGeo.dispose();

  // 4 Retaining Clips around Top Bezel (Top-Down Detail)
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.008 * S, 0.018 * S, 0.002 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const clip = makeMesh(`bezel_retainer_clip_${i + 1}`, clipGeo, matDarkMetal);
    clip.position.set(
      Math.cos(ang) * (L.rLens + 0.010 * S),
      L.bezelH * 0.46,
      lensCenterZ + Math.sin(ang) * (L.rLens + 0.010 * S)
    );
    clip.rotation.y = -ang + Math.PI / 2;
    lensHeadOffset.add(clip);
  }
  clipGeo.dispose();

  // Top Rear Magnification Medallion + Circular 3.5X Decal
  const badgeBossGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.016 * S, 0.007 * S],
    [0.014 * S, 0.009 * S],
    [0, 0.009 * S]
  ], 18);
  const badgeBoss = makeMesh('bezel_mag_medallion', badgeBossGeo, matDarkMetal);
  badgeBoss.position.set(0, L.bezelH * 0.42, 0.016 * S);
  lensHeadOffset.add(badgeBoss);
  badgeBossGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_mag_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF0C2';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('3.5X', w * 0.5, h * 0.52, w * 0.72);
  }, { width: 128, height: 128, roughness: 0.30, metalness: 0.35, clipCircle: true });
  mountSurfaceDecal('bezel_mag_badge', badgeBoss, matBadgeDecal, [0.025 * S, 0.025 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: lensHeadOffset
  });

  // Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0, L.deckTopY + 0.008 * S, 0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('interior_socket', drawerOffset, [0, -L.drawerH * 0.14, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lensHeadOffset, [0, L.bezelH * 0.52, lensCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_desk_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bezelMesh, {
    name: 'col_magnifier_head',
    type: 'sphere',
    parentNode: lensHeadOffset,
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
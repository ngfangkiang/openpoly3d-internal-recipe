// Asset: makeup_mirror_lighted | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Tabletop Hollywood/LED lighted makeup vanity mirror with tilting clevis, tri-fold wings & jewelry drawer.

export const meta = {
  id: 'makeup_mirror_lighted',
  name: 'Lighted Makeup Mirror',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'tiltable_mirror', 'illuminated_ring', 'customizable_colorway'],
  sceneTags: ['makeup', 'mirror', 'vanity', 'lighted', 'lamp', 'beauty', 'led', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left vanity organizer tray bay for lipstick, brushes, or small bottles',
    slot_2: 'Right vanity organizer tray bay for compacts, vials, or jewelry',
    interior_socket: 'Inside sliding velvet jewelry drawer in the mirror base',
    top_stack: 'Top center of the main mirror frame for clip-on accessories or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pearl_rose',
      options: ['pearl_rose', 'champagne_gold', 'studio_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mirrorWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    hasSideWings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bulbStyle: {
      type: 'select',
      group: 'structure',
      default: 'hollywood_bulbs',
      options: ['hollywood_bulbs', 'led_halo_ring']
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Pearl Rose Hollywood Vanity',
      values: {
        colorway: 'pearl_rose',
        accentColor: '',
        mirrorWidth: 0.36,
        hasSideWings: true,
        bulbStyle: 'hollywood_bulbs',
        openAmount: 0.35,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Halo Mirror',
      values: {
        colorway: 'studio_obsidian',
        accentColor: '',
        mirrorWidth: 0.26,
        hasSideWings: false,
        bulbStyle: 'led_halo_ring',
        openAmount: 0.15,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Backstage Tri-Fold',
      values: {
        colorway: 'champagne_gold',
        accentColor: '',
        mirrorWidth: 0.48,
        hasSideWings: true,
        bulbStyle: 'hollywood_bulbs',
        openAmount: 0.75,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Studio Glow Night Mode',
      values: {
        colorway: 'studio_obsidian',
        accentColor: '#FFF0D4',
        mirrorWidth: 0.40,
        hasSideWings: true,
        bulbStyle: 'led_halo_ring',
        openAmount: 0.50,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Single-Panel Hollywood Mirror',
      values: {
        colorway: 'champagne_gold',
        accentColor: '#FF9E2C',
        mirrorWidth: 0.42,
        hasSideWings: false,
        bulbStyle: 'hollywood_bulbs',
        openAmount: 0.40,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'vanity_makeup_stool',
    'cosmetic_brush_organizer',
    'perfume_atomizer_bottle',
    'ring_light_desk_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pearl_rose', 'champagne_gold', 'studio_obsidian'], 'pearl_rose');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mirrorWidth = clamp(options.mirrorWidth, 0.26, 0.48, 0.36);
  const hasSideWings = options.hasSideWings !== undefined ? Boolean(options.hasSideWings) : true;
  const bulbStyle = pick(options.bulbStyle, ['hollywood_bulbs', 'led_halo_ring'], 'hollywood_bulbs');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, mirrorWidth, hasSideWings, bulbStyle, openAmount, nightMode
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
    pearl_rose: {
      body: '#F2D5D0',
      trim: '#D9A08B',
      velvet: '#C48B88',
      rubber: '#4A4346',
      glass: '#DCEBF5',
      led: '#FFF2DC',
      uiGlow: '#FF9E6D'
    },
    champagne_gold: {
      body: '#EDE4D5',
      trim: '#D4A24C',
      velvet: '#B8A38A',
      rubber: '#3E3A36',
      glass: '#E2EEF6',
      led: '#FFF5E2',
      uiGlow: '#FFCA6B'
    },
    studio_obsidian: {
      body: '#2E333B',
      trim: '#B8C4D0',
      velvet: '#444C59',
      rubber: '#23272E',
      glass: '#D6E8F4',
      led: '#F5FAFF',
      uiGlow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pearl_rose;
  const ledHex = resolveHex(accentColor, pal.led);
  const uiHex = resolveHex(accentColor, pal.uiGlow);

  const frameW = mirrorWidth;
  const frameH = mirrorWidth * 1.16;
  const frameD = 0.036;
  const bezelBorder = 0.036;
  const baseW = mirrorWidth * 0.96;
  const baseD = Math.max(0.18, mirrorWidth * 0.56);
  const baseH = 0.056;
  const footH = 0.012;
  const baseTopY = footH + baseH;
  const colZ = -baseD * 0.24;
  const rColBot = 0.032;
  const rColTop = 0.018;
  const trunnionY = baseTopY + Math.hypot(frameH * 0.5, frameD * 0.5) + 0.030;
  const pivotZ = colZ + rColTop + 0.022;
  const mirrorLocalZ = 0.034;
  const drawerW = baseW * 0.62;
  const drawerH = baseH * 0.44;
  const drawerD = baseD * 0.44;
  const drawerSlideMax = 0.075;
  const wingW = frameW * 0.44;
  const wingH = frameH * 0.94;
  const wingD = 0.024;
  const rBulb = 0.0145;
  const rHinge = 0.0085;
  const rKnob = 0.015;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    frameW, frameH, frameD, bezelBorder,
    baseW, baseD, baseH, footH, baseTopY,
    colZ, rColBot, rColTop, trunnionY, pivotZ, mirrorLocalZ,
    drawerW, drawerH, drawerD, drawerSlideMax,
    wingW, wingH, wingD, rBulb, rHinge, rKnob, smooth
  });

  const matBody = makeMat('mat_mirror_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.05,
    microTexture: true,
    microKind: 'panel_lines',
    normalScale: 0.14
  });
  const matTrim = makeMat('mat_mirror_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_tray_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth',
    normalScale: 0.22
  });
  const matRubber = makeMat('mat_mirror_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.18
  });
  const matGlass = makeMat('mat_mirror_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.09,
    metalness: 0.48,
    hdrMetalness: 0.94,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06
  });
  const matLed = makeMat('mat_mirror_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.20,
    metalness: 0.04,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matUiLed = makeMat('mat_touch_indicator', 'emissive_core', {
    color: uiHex,
    roughness: 0.18,
    metalness: 0.10,
    emissive: uiHex,
    emissiveIntensity: nightMode ? 1.35 : 0.35,
    dayEmissive: uiHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: uiHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matTouchDecal = makeCanvasDecal('mat_touch_ui_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.88)';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, h * 0.30, -Math.PI * 0.25, Math.PI * 1.25);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.5, h * 0.48);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(255,255,255,0.78)';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('M', w * 0.20, h * 0.5, w * 0.22);
    ctx2d.fillText('P', w * 0.80, h * 0.5, w * 0.22);
  }, {
    width: 256,
    height: 96,
    roughness: 0.16,
    metalness: 0.12,
    dayEmissive: uiHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: uiHex,
    nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matRearPlateDecal = makeCanvasDecal('mat_rear_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E7D3';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LUMIERE VANITY', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('LED 3000K-6000K · 5V DC', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.42, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pearl_rose;
    const lHex = rHex(applied.accentColor, p.led);
    const uHex = rHex(applied.accentColor, p.uiGlow);
    if (matByName.mat_mirror_body) matByName.mat_mirror_body.color.set(p.body);
    if (matByName.mat_mirror_trim) matByName.mat_mirror_trim.color.set(p.trim);
    if (matByName.mat_tray_velvet) matByName.mat_tray_velvet.color.set(p.velvet);
    if (matByName.mat_mirror_rubber) matByName.mat_mirror_rubber.color.set(p.rubber);
    if (matByName.mat_mirror_glass) matByName.mat_mirror_glass.color.set(p.glass);
    if (matByName.mat_mirror_led) {
      matByName.mat_mirror_led.color.set(lHex);
      setDayEmissive(matByName.mat_mirror_led, lHex, 0.28);
      setNightEmissive(matByName.mat_mirror_led, lHex, 1.45);
    }
    if (matByName.mat_touch_indicator) {
      matByName.mat_touch_indicator.color.set(uHex);
      setDayEmissive(matByName.mat_touch_indicator, uHex, 0.35);
      setNightEmissive(matByName.mat_touch_indicator, uHex, 1.35);
    }
    if (matByName.mat_touch_ui_decal) {
      setDayEmissive(matByName.mat_touch_ui_decal, uHex, 0.22);
      setNightEmissive(matByName.mat_touch_ui_decal, uHex, 1.10);
    }
  });

  // --- Base Plinth, Recessed Cosmetics Tray & Feet ---
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.022, L.baseH * 0.34, 0.010, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('vanity_base_plinth', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const trayMatGeo = makeRoundedBox(L.baseW - 0.056, 0.008, L.baseD - 0.056, 0.004, 1, 2.4);
  const trayMatMesh = markNamedPart(makeMesh('vanity_tray_velvet', trayMatGeo, matVelvet));
  trayMatMesh.position.set(0, L.baseTopY - L.baseH * 0.34 + 0.004, 0);
  animGroup.add(trayMatMesh);
  trayMatGeo.dispose();

  const trimLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.008, 0.009, L.baseD + 0.008, 0.004, 1, 2.6));
  const trimLip = makeMesh('vanity_base_trim_lip', trimLipGeo, matTrim);
  trimLip.position.set(0, L.footH + 0.010, 0);
  animGroup.add(trimLip);
  trimLipGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.016, 0], [0.018, L.footH * 0.55], [0.015, L.footH + 0.006], [0, L.footH + 0.006]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.036), 0, sz * (L.baseD * 0.5 - 0.034));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Rear USB-C Power Port Housing on Base Back
  const portHousingGeo = makeRecessedPanel(0.044, 0.022, 0.016, 0.007, 0.008, 0.003, { upAxis: '-z' });
  const portHousing = makeMesh('rear_usbc_port_housing', portHousingGeo, matRubber);
  portHousing.position.set(L.baseW * 0.24, L.footH + L.baseH * 0.44, -L.baseD * 0.5 - 0.002);
  animGroup.add(portHousing);
  portHousingGeo.dispose();

  // Front Sliding Velvet Jewelry Drawer (Mandatory Prismatic Joint)
  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_tray_pivot',
    animGroup,
    [0, L.footH + L.baseH * 0.34, L.baseD * 0.5 - L.drawerD * 0.5 + 0.006],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      slideAxis: [0, 0, 1],
      limitsMeters: { z: [0, L.drawerSlideMax] },
      defaultOpenRatio: openAmount * 0.45
    }
  ));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerSlideMax * 0.45]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.010, L.drawerH * 0.65, 0.004, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('jewelry_drawer_box', drawerBoxGeo, matBody));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerLinerGeo = makeRoundedBox(L.drawerW - 0.024, 0.006, L.drawerD - 0.024, 0.003, 1, 2.2);
  const drawerLiner = makeMesh('jewelry_drawer_liner', drawerLinerGeo, matVelvet);
  drawerLiner.position.set(0, -L.drawerH * 0.14, 0);
  drawerOffset.add(drawerLiner);
  drawerLinerGeo.dispose();

  const pullBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.34, 0.009, 0.010, 0.0035, 1, 2.8));
  const pullBar = makeMesh('jewelry_drawer_pull', pullBarGeo, matTrim);
  pullBar.position.set(0, 0, L.drawerD * 0.5 + 0.011);
  drawerOffset.add(pullBar);
  pullBarGeo.dispose();

  const pullPostGeo = new THREE.CylinderGeometry(0.004, 0.004, 0.018, 8);
  for (const sx of [-1, 1]) {
    const post = makeMesh(`drawer_pull_post_${sx > 0 ? 'l' : 'r'}`, pullPostGeo, matTrim);
    post.rotation.x = Math.PI * 0.5;
    post.position.set(sx * L.drawerW * 0.13, 0, L.drawerD * 0.5 + 0.004);
    drawerOffset.add(post);
  }
  pullPostGeo.dispose();

  // --- Rear Pedestal Column & Tilt Clevis ---
  const colBotY = L.baseTopY - L.baseH * 0.36;
  const colLen = L.trunnionY - colBotY;
  const colGeo = makeLatheProfile([
    [0, 0],
    [L.rColBot * 1.25, 0],
    [L.rColBot * 1.18, 0.014],
    [L.rColBot * 0.86, 0.030],
    [L.rColTop * 1.05, colLen - 0.026],
    [L.rColTop * 1.28, colLen - 0.010],
    [L.rColTop * 1.15, colLen + 0.008],
    [0, colLen + 0.008]
  ], 18);
  const colMesh = markNamedPart(makeMesh('pedestal_column', colGeo, matTrim));
  colMesh.position.set(0, colBotY, L.colZ);
  animGroup.add(colMesh);
  colGeo.dispose();

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.042, 0.052, 0.009, 1, 2.6));
  const clevisMesh = markNamedPart(makeMesh('tilt_clevis_housing', clevisGeo, matTrim));
  clevisMesh.position.set(0, L.trunnionY, L.colZ + 0.018);
  animGroup.add(clevisMesh);
  clevisGeo.dispose();

  // Asymmetric Knurled Tension Knob on Left Side of Clevis
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.55, 0], [L.rKnob * 0.55, 0.014],
    [L.rKnob, 0.018], [L.rKnob, 0.032], [L.rKnob * 0.82, 0.036], [0, 0.036]
  ], 14);
  const knobMesh = markNamedPart(makeMesh('tilt_tension_knob', knobGeo, matTrim));
  knobMesh.rotation.z = -Math.PI * 0.5;
  knobMesh.position.set(0.020, L.trunnionY, L.pivotZ);
  animGroup.add(knobMesh);
  knobGeo.dispose();

  // --- Tilting Main Mirror Assembly ---
  const mirrorTiltPivot = markNamedPart(mountPivotAtLocal(
    'mirror_tilt_pivot',
    animGroup,
    [0, L.trunnionY, L.pivotZ],
    {
      role: 'mirror_tilt',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-25, 6] },
      defaultOpenRatio: openAmount
    }
  ));
  const previewTiltRad = -0.10 - openAmount * 0.14;
  const mirrorTiltOffset = makeOffsetGroup(mirrorTiltPivot, 'mirror_tilt_offset', {
    rot: [previewTiltRad, 0, 0]
  });

  const spineMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.044, 0.034, 0.007, 1, 2.6));
  const spineMount = makeMesh('mirror_rear_trunnion_lug', spineMountGeo, matTrim);
  spineMount.position.set(0, 0, 0.012);
  mirrorTiltOffset.add(spineMount);
  spineMountGeo.dispose();

  const frameGeo = makeRecessedPanel(L.frameW, L.frameH, L.frameD, L.bezelBorder, 0.012, 0.009, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('mirror_main_frame', frameGeo, matBody));
  frameMesh.position.set(0, 0, L.mirrorLocalZ);
  mirrorTiltOffset.add(frameMesh);
  frameGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.008, L.frameH + 0.008, L.frameD * 0.56, 0.010, 2, L.smooth));
  const trimBand = makeMesh('mirror_outer_trim_band', trimBandGeo, matTrim);
  trimBand.position.set(0, 0, L.mirrorLocalZ - 0.002);
  mirrorTiltOffset.add(trimBand);
  trimBandGeo.dispose();

  const glassW = L.frameW - L.bezelBorder * 2 + 0.006;
  const glassH = L.frameH - L.bezelBorder * 2 + 0.006;
  const glassGeo = makeRoundedBox(glassW, glassH, 0.008, 0.003, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('mirror_main_glass', glassGeo, matGlass));
  glassMesh.position.set(0, 0, L.mirrorLocalZ + L.frameD * 0.5 - 0.011);
  mirrorTiltOffset.add(glassMesh);
  glassGeo.dispose();

  // Rear Battery Hatch & Spec Nameplate for back_34 Polish
  const backHatchGeo = makeRoundedBox(L.frameW * 0.44, L.frameH * 0.24, 0.008, 0.004, 1, 2.4);
  const backHatch = makeMesh('mirror_rear_battery_hatch', backHatchGeo, matBody);
  backHatch.position.set(0, -L.frameH * 0.26, L.mirrorLocalZ - L.frameD * 0.5 - 0.002);
  mirrorTiltOffset.add(backHatch);
  backHatchGeo.dispose();

  mountSurfaceDecal('mirror_rear_nameplate', frameMesh, matRearPlateDecal, [L.frameW * 0.42, 0.044], {
    face: '-z',
    offsetUV: [0, L.frameH * 0.24],
    surfaceOffset: 0.0045,
    parent: mirrorTiltOffset
  });

  // Touch Sensor Bar & Power Indicator on Lower Glass
  mountSurfaceDecal('mirror_touch_controls', glassMesh, matTouchDecal, [0.095, 0.036], {
    face: '+z',
    offsetUV: [0, -glassH * 0.36],
    surfaceOffset: 0.0045,
    parent: mirrorTiltOffset
  });

  const touchDotGeo = new THREE.CylinderGeometry(0.0042, 0.0042, 0.004, 10);
  const touchDot = makeMesh('mirror_power_indicator_dot', touchDotGeo, matUiLed, false);
  touchDot.rotation.x = Math.PI * 0.5;
  touchDot.position.set(0, -glassH * 0.43, L.mirrorLocalZ + L.frameD * 0.5 - 0.005);
  mirrorTiltOffset.add(touchDot);
  touchDotGeo.dispose();

  // --- Structure Knob: Hollywood Vanity Bulbs vs Continuous LED Halo Ring ---
  const frontBezelZ = L.mirrorLocalZ + L.frameD * 0.5;
  if (bulbStyle === 'hollywood_bulbs') {
    const bulbGeo = makeLatheProfile([
      [0, 0],
      [L.rBulb * 0.54, 0],
      [L.rBulb * 0.62, L.rBulb * 0.35],
      [L.rBulb, L.rBulb * 0.95],
      [L.rBulb * 0.96, L.rBulb * 1.45],
      [L.rBulb * 0.58, L.rBulb * 1.88],
      [0, L.rBulb * 2.0]
    ], 12);
    const socketGeo = makeLatheProfile([
      [0, 0], [L.rBulb * 0.78, 0], [L.rBulb * 0.74, 0.009], [L.rBulb * 0.58, 0.011], [0, 0.011]
    ], 10);

    const bx = L.frameW * 0.5 - L.bezelBorder * 0.5;
    const byTop = L.frameH * 0.5 - L.bezelBorder * 0.5;
    const sideCount = L.frameH > 0.44 ? 4 : 3;
    const bulbCoords = [];
    for (let i = 0; i < sideCount; i++) {
      const t = sideCount > 1 ? i / (sideCount - 1) : 0.5;
      const yPos = -byTop * 0.78 + t * (byTop * 1.56);
      bulbCoords.push([-bx, yPos]);
      bulbCoords.push([bx, yPos]);
    }
    const topCols = L.frameW > 0.40 ? [-0.36, 0, 0.36] : [-0.32, 0.32];
    for (const frac of topCols) {
      bulbCoords.push([frac * (L.frameW * 0.5 - L.bezelBorder), byTop]);
    }

    bulbCoords.forEach(([px, py], idx) => {
      const colSocket = makeMesh(`bulb_collar_${idx + 1}`, socketGeo, matTrim);
      colSocket.rotation.x = Math.PI * 0.5;
      colSocket.position.set(px, py, frontBezelZ - 0.002);
      mirrorTiltOffset.add(colSocket);

      const bulb = makeMesh(`vanity_bulb_${idx + 1}`, bulbGeo, matLed, false);
      bulb.rotation.x = Math.PI * 0.5;
      bulb.position.set(px, py, frontBezelZ + 0.006);
      mirrorTiltOffset.add(bulb);
    });
    bulbGeo.dispose();
    socketGeo.dispose();
  } else {
    const stripThick = 0.011;
    const stripDepth = 0.008;
    const stripZ = frontBezelZ - 0.001;
    const haloW = L.frameW - L.bezelBorder * 0.92;
    const haloH = L.frameH - L.bezelBorder * 0.92;

    const hStripGeo = makeRoundedBox(haloW, stripThick, stripDepth, 0.003, 1, 2.4);
    const vStripGeo = makeRoundedBox(stripThick, haloH - stripThick * 1.6, stripDepth, 0.003, 1, 2.4);
    for (const sy of [-1, 1]) {
      const hs = makeMesh(`led_halo_${sy > 0 ? 'top' : 'bot'}`, hStripGeo, matLed, false);
      hs.position.set(0, sy * (haloH * 0.5 - stripThick * 0.5), stripZ);
      mirrorTiltOffset.add(hs);
    }
    for (const sx of [-1, 1]) {
      const vs = makeMesh(`led_halo_${sx > 0 ? 'l' : 'r'}`, vStripGeo, matLed, false);
      vs.position.set(sx * (haloW * 0.5 - stripThick * 0.5), 0, stripZ);
      mirrorTiltOffset.add(vs);
    }
    hStripGeo.dispose();
    vStripGeo.dispose();
  }

  // --- Structure Knob: Hinged Tri-Fold Magnifying Side Wings ---
  if (hasSideWings) {
    const wingFoldRad = (1.0 - openAmount) * 0.72 + 0.14;
    const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.036, 10);
    const wingFrameGeo = makeRecessedPanel(L.wingW, L.wingH, L.wingD, 0.020, 0.008, 0.006, { upAxis: '+z' });
    const wingGlassGeo = makeRoundedBox(L.wingW - 0.034, L.wingH - 0.034, 0.006, 0.003, 1, 2.2);
    const wingLedGeo = makeRoundedBox(0.008, L.wingH - 0.048, 0.006, 0.0025, 1, 2.2);
    const magRingGeo = new THREE.TorusGeometry(Math.min(L.wingW * 0.30, 0.046), 0.0035, 8, 20);

    for (const side of ['l', 'r']) {
      const sgn = side === 'l' ? 1 : -1;
      const hingeX = sgn * (L.frameW * 0.5 + 0.005);
      const hingeZ = L.mirrorLocalZ + L.frameD * 0.5 - L.wingD * 0.5;

      const doorPivot = markNamedPart(mountPivotAtLocal(
        `door_${side}_pivot`,
        mirrorTiltOffset,
        [hingeX, 0, hingeZ],
        {
          role: 'wing_hinge',
          kind: 'rigid_pivot',
          order: 'XYZ',
          axes: ['y'],
          limitsDeg: side === 'l' ? { y: [-85, 10] } : { y: [-10, 85] },
          defaultOpenRatio: openAmount
        }
      ));
      const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, {
        rot: [0, -sgn * wingFoldRad, 0]
      });

      for (const hy of [-L.wingH * 0.30, L.wingH * 0.30]) {
        const knuckle = makeMesh(`wing_hinge_${side}_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matTrim);
        knuckle.position.set(0, hy, 0);
        doorOffset.add(knuckle);
      }

      const wFrame = markNamedPart(makeMesh(`mirror_wing_frame_${side}`, wingFrameGeo, matBody));
      wFrame.position.set(sgn * (L.wingW * 0.5 + 0.004), 0, 0);
      doorOffset.add(wFrame);

      const wGlass = makeMesh(`mirror_wing_glass_${side}`, wingGlassGeo, matGlass);
      wGlass.position.set(sgn * (L.wingW * 0.5 + 0.004), 0, L.wingD * 0.5 - 0.007);
      doorOffset.add(wGlass);

      const wLed = makeMesh(`mirror_wing_led_${side}`, wingLedGeo, matLed, false);
      wLed.position.set(sgn * (L.wingW - 0.008), 0, L.wingD * 0.5 - 0.001);
      doorOffset.add(wLed);

      // Right wing features dual 2x/3x magnifying zone divider ring
      if (side === 'r') {
        const magRing = makeMesh('mirror_wing_mag_ring', magRingGeo, matTrim);
        magRing.position.set(sgn * (L.wingW * 0.5 + 0.004), L.wingH * 0.16, L.wingD * 0.5 - 0.002);
        doorOffset.add(magRing);
      }
    }

    hingeGeo.dispose();
    wingFrameGeo.dispose();
    wingGlassGeo.dispose();
    wingLedGeo.dispose();
    magRingGeo.dispose();
  }

  // --- Standard Sockets & Colliders ---
  addSocket('slot_1', animGroup, [L.baseW * 0.28, L.baseTopY - L.baseH * 0.30, L.baseD * 0.14], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.baseW * 0.28, L.baseTopY - L.baseH * 0.30, L.baseD * 0.14], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOffset, [0, 0.004, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', mirrorTiltOffset, [0, L.frameH * 0.5 + 0.006, L.mirrorLocalZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([baseMesh, colMesh], {
    name: 'col_mirror_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(mirrorTiltOffset, {
    name: 'col_mirror_head',
    type: 'box',
    parentNode: mirrorTiltOffset,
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
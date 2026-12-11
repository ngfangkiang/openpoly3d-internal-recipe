// Asset: built_in_wall_oven | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'built_in_wall_oven',
  name: 'Built-In Wall Oven',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['openable_appliance', 'kitchen_wall_oven', 'slide_out_rack', 'warming_drawer', 'customizable_colorway'],
  sceneTags: ['kitchen', 'oven', 'appliance', 'interior', 'furniture', 'built_in', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the main slide-out baking rack for pans, roasts, or pastries',
    slot_1: 'Inside the bottom pull-out warming drawer for trays or dishes',
    top_stack: 'Top crown surface of the built-in oven housing for kitchen decor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'matte_obsidian', 'cream_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ovenWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.60,
      max: 0.90,
      step: 0.05
    },
    ovenStyle: {
      type: 'select',
      group: 'structure',
      default: 'double_stack',
      options: ['single_unit', 'double_stack']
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Double Brushed Steel Oven',
      values: { colorway: 'brushed_steel', accentColor: '', ovenWidth: 0.76, ovenStyle: 'double_stack', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single Obsidian',
      values: { colorway: 'matte_obsidian', accentColor: '', ovenWidth: 0.60, ovenStyle: 'single_unit', openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Heritage Double Oven',
      values: { colorway: 'cream_brass', accentColor: '', ovenWidth: 0.90, ovenStyle: 'double_stack', openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Active Baking Glow',
      values: { colorway: 'matte_obsidian', accentColor: '#FF9E2C', ovenWidth: 0.80, ovenStyle: 'double_stack', openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Cream Single Wall Unit',
      values: { colorway: 'cream_brass', accentColor: '#00E5FF', ovenWidth: 0.80, ovenStyle: 'single_unit', openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'kitchen_induction_cooktop',
    'built_in_range_hood',
    'kitchen_island_counter',
    'ceramic_roasting_dish'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'matte_obsidian', 'cream_brass'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ovenWidth = clamp(options.ovenWidth, 0.60, 0.90, 0.76);
  const ovenStyle = pick(options.ovenStyle, ['single_unit', 'double_stack'], 'double_stack');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);
  const isDouble = ovenStyle === 'double_stack';

  setAppliedOptions({
    colorway, accentColor, ovenWidth, ovenStyle, openAmount, nightMode, scale: scaleVal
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
    brushed_steel: {
      cabinet: '#7E6148', fascia: '#C0C9D4', hardware: '#DDE4EC',
      trimDark: '#2E343D', enamel: '#252A32', glow: '#FF9E2C', ui: '#00E5FF',
      fasciaRough: 0.28, fasciaMetal: 0.54, fasciaHdr: 0.88
    },
    matte_obsidian: {
      cabinet: '#4B4F57', fascia: '#2D323A', hardware: '#B8C4D0',
      trimDark: '#1E2228', enamel: '#20242B', glow: '#FF9E2C', ui: '#00E5FF',
      fasciaRough: 0.42, fasciaMetal: 0.20, fasciaHdr: 0.48
    },
    cream_brass: {
      cabinet: '#8C623D', fascia: '#EFE6D5', hardware: '#D4A24C',
      trimDark: '#423932', enamel: '#2B2826', glow: '#FFB347', ui: '#FF9E2C',
      fasciaRough: 0.36, fasciaMetal: 0.08, fasciaHdr: 0.22
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const glowHex = resolveHex(accentColor, pal.glow);
  const uiHex = resolveHex(accentColor, pal.ui);

  const S = scaleVal;
  const cabW = ovenWidth * S;
  const cabD = 0.64 * S;
  const sideThick = 0.045 * S;
  const innerW = cabW - sideThick * 2;
  const toeKickH = 0.11 * S;
  const drawerH = 0.21 * S;
  const drawerGap = 0.045 * S;
  const mainCavityH = 0.54 * S;
  const midMullionH = 0.055 * S;
  const upperCavityH = isDouble ? 0.43 * S : 0.16 * S;
  const controlH = 0.16 * S;
  const crownH = 0.055 * S;

  const drawerCenterY = toeKickH + drawerH * 0.5;
  const mainBotY = toeKickH + drawerH + drawerGap;
  const mainCenterY = mainBotY + mainCavityH * 0.5;
  const upperBotY = mainBotY + mainCavityH + midMullionH;
  const upperCenterY = upperBotY + upperCavityH * 0.5;
  const controlBotY = upperBotY + upperCavityH + 0.02 * S;
  const controlCenterY = controlBotY + controlH * 0.5;
  const totalH = controlBotY + controlH + crownH;

  const frontZ = cabD * 0.5;
  const cavityD = cabD - 0.09 * S;
  const cavityRecessD = cavityD - 0.07 * S;
  const cavityBorder = 0.036 * S;
  const doorThick = 0.038 * S;
  const doorW = innerW + 0.028 * S;
  const drawerStroke = 0.28 * S;
  const rackStroke = 0.26 * S;

  const L = strictLayout({
    S, isDouble, cabW, cabD, sideThick, innerW,
    toeKickH, drawerH, drawerGap, mainCavityH, midMullionH, upperCavityH, controlH, crownH,
    drawerCenterY, mainBotY, mainCenterY, upperBotY, upperCenterY, controlBotY, controlCenterY, totalH,
    frontZ, cavityD, cavityRecessD, cavityBorder, doorThick, doorW, drawerStroke, rackStroke
  });

  const matCabinet = makeMat('mat_oven_cabinet', 'wood_natural', {
    color: pal.cabinet, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matFascia = makeMat('mat_oven_fascia', 'secondary_trim', {
    color: pal.fascia, roughness: pal.fasciaRough, metalness: pal.fasciaMetal, hdrMetalness: pal.fasciaHdr,
    microKind: 'metal'
  });
  const matHardware = makeMat('mat_oven_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTrimDark = makeMat('mat_oven_trim_dark', 'secondary_trim', {
    color: pal.trimDark, roughness: 0.50, metalness: 0.22, hdrMetalness: 0.45, microKind: 'knurled_grip'
  });
  const matEnamel = makeMat('mat_oven_enamel', 'stone_mineral', {
    color: pal.enamel, roughness: 0.62, metalness: 0.08
  });
  const matRearSteel = makeMat('mat_oven_rear_steel', 'metal_hardware', {
    color: '#6C7480', roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
  });
  const matGlass = makeMat('mat_oven_glass', 'glass_clear', {
    color: '#1E2936', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matDish = makeMat('mat_oven_dish', 'primary_surface', {
    color: '#C94A38', roughness: 0.38, metalness: 0.04
  });
  const matHeater = makeMat('mat_oven_heater', 'emissive_core', {
    color: '#4A2E2A', roughness: 0.36, metalness: 0.45,
    emissive: '#FF4D1A', emissiveIntensity: nightMode ? 1.55 : 0.04,
    dayEmissive: '#3A2420', dayEmissiveIntensity: 0.04,
    nightEmissive: '#FF4D1A', nightEmissiveIntensity: 1.55
  });
  const matLampGlow = makeMat('mat_oven_lamp', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplay = makeCanvasDecal('mat_oven_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#253342';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = uiHex;
    ctx2d.font = 'bold 58px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('375°F  00:42', w * 0.5, h * 0.46, w - 48);
    ctx2d.fillStyle = '#A8C0D6';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('CONVECT BAKE  •  PREHEAT READY', w * 0.5, h * 0.80, w - 56);
  }, {
    width: 512, height: 160, transparent: false, roughness: 0.18, metalness: 0.06,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.32,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.32,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_oven_cabinet) matByName.mat_oven_cabinet.color.set(p.cabinet);
    if (matByName.mat_oven_fascia) {
      matByName.mat_oven_fascia.color.set(p.fascia);
      setBasePbr(matByName.mat_oven_fascia, { roughness: p.fasciaRough, metalness: p.fasciaMetal, hdrMetalness: p.fasciaHdr });
    }
    if (matByName.mat_oven_hardware) matByName.mat_oven_hardware.color.set(p.hardware);
    if (matByName.mat_oven_trim_dark) matByName.mat_oven_trim_dark.color.set(p.trimDark);
    if (matByName.mat_oven_enamel) matByName.mat_oven_enamel.color.set(p.enamel);
    if (matByName.mat_oven_heater) {
      setDayEmissive(matByName.mat_oven_heater, '#3A2420', 0.04);
      setNightEmissive(matByName.mat_oven_heater, '#FF4D1A', 1.55);
    }
    if (matByName.mat_oven_lamp) {
      matByName.mat_oven_lamp.color.set(gHex);
      setDayEmissive(matByName.mat_oven_lamp, gHex, 0.18);
      setNightEmissive(matByName.mat_oven_lamp, gHex, 1.45);
    }
    if (matByName.mat_oven_display) {
      setDayEmissive(matByName.mat_oven_display, '#FFFFFF', 0.32);
      setNightEmissive(matByName.mat_oven_display, '#FFFFFF', 1.15);
    }
  });

  // --- Primary Architectural Built-In Housing Surround ---
  const plinth = markNamedPart(makeMesh('oven_toe_kick', makeRoundedBox(L.cabW - 0.03 * S, L.toeKickH, L.cabD - 0.06 * S, 0.008 * S, 1, 2.6), matTrimDark));
  plinth.position.set(0, L.toeKickH * 0.5, -0.02 * S);
  animGroup.add(plinth);

  const sidePanelH = L.totalH - L.toeKickH - L.crownH;
  const sidePanelY = L.toeKickH + sidePanelH * 0.5;
  const sideGeo = makeRoundedBox(L.sideThick, sidePanelH, L.cabD, 0.012 * S, 2, 2.5);
  for (const sgn of [-1, 1]) {
    const side = markNamedPart(makeMesh(`oven_cabinet_side_${sgn > 0 ? 'l' : 'r'}`, sideGeo, matCabinet));
    side.position.set(sgn * (L.cabW * 0.5 - L.sideThick * 0.5), sidePanelY, 0);
    animGroup.add(side);
  }
  sideGeo.dispose();

  const crown = markNamedPart(makeMesh('oven_crown_cap', makeRoundedBox(L.cabW + 0.024 * S, L.crownH, L.cabD + 0.02 * S, 0.014 * S, 2, 2.4), matCabinet));
  crown.position.set(0, L.totalH - L.crownH * 0.5, 0.006 * S);
  animGroup.add(crown);

  const topFlue = makeMesh('oven_top_vent_flue', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.62, 0.024 * S, 0.16 * S, 0.008 * S, 1, 2.6)), matRearSteel);
  topFlue.position.set(0, L.totalH + 0.008 * S, -L.cabD * 0.22);
  animGroup.add(topFlue);

  const backPanelH = sidePanelH;
  const backPanel = markNamedPart(makeMesh('oven_rear_service_panel', makeRecessedPanel(L.innerW + 0.012 * S, backPanelH, 0.048 * S, 0.045 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }), matRearSteel));
  backPanel.rotation.y = Math.PI;
  backPanel.position.set(0, sidePanelY, -L.cabD * 0.5 + 0.024 * S);
  animGroup.add(backPanel);

  // Rear cooling louvers & armored power junction box (Back 3/4 detail)
  const rearLouverGeo = makeRoundedBox(L.innerW * 0.52, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`oven_rear_louver_${i + 1}`, rearLouverGeo, matTrimDark);
    slat.position.set(0, L.controlCenterY - 0.04 * S - i * 0.032 * S, -L.cabD * 0.5 - 0.004 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  rearLouverGeo.dispose();

  const junctionBox = makeMesh('oven_rear_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.042 * S, 0.008 * S, 1, 2.6)), matTrimDark);
  junctionBox.position.set(-L.innerW * 0.26, L.toeKickH + 0.24 * S, -L.cabD * 0.5 - 0.014 * S);
  animGroup.add(junctionBox);

  const conduitGeo = makeTaperedTube([
    [-L.innerW * 0.26, L.toeKickH + 0.18 * S, -L.cabD * 0.5 - 0.018 * S],
    [-L.innerW * 0.24, L.toeKickH + 0.09 * S, -L.cabD * 0.5 - 0.036 * S],
    [-L.innerW * 0.12, L.toeKickH * 0.65, -L.cabD * 0.5 - 0.022 * S],
    [-L.innerW * 0.04, L.toeKickH * 0.55, -L.cabD * 0.5 + 0.02 * S]
  ], 0.012 * S, 12, 8);
  animGroup.add(makeMesh('oven_power_conduit', conduitGeo, matHardware));
  conduitGeo.dispose();

  // Horizontal structural dividers
  const lowerShelf = makeMesh('oven_lower_divider', makeRoundedBox(L.innerW + 0.01 * S, L.drawerGap, L.cabD - 0.04 * S, 0.006 * S, 1, 2.6), matTrimDark);
  lowerShelf.position.set(0, L.toeKickH + L.drawerH + L.drawerGap * 0.5, 0);
  const midMullion = makeMesh('oven_mid_mullion', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.016 * S, L.midMullionH, L.cabD - 0.02 * S, 0.008 * S, 1, 2.6)), matFascia);
  midMullion.position.set(0, L.mainBotY + L.mainCavityH + L.midMullionH * 0.5, 0.004 * S);
  animGroup.add(lowerShelf, midMullion);

  // --- Helper: Build Hollow Oven Cavity + Fan + Heater + Door ---
  const rHandle = 0.013 * S;
  const doorAngleMain = openAmount * (Math.PI * 0.48);
  const rackSlideMain = openAmount >= 0.62 ? ((openAmount - 0.62) / 0.38) * 0.18 * S : 0;

  // Main Oven Cavity (Hollow +Z recess)
  const mainCavityGeo = makeRecessedPanel(L.innerW, L.mainCavityH, L.cavityD, L.cavityBorder, L.cavityRecessD, 0.010 * S, { upAxis: '+z' });
  const mainCavity = markNamedPart(makeMesh('oven_main_cavity', mainCavityGeo, matEnamel));
  mainCavity.position.set(0, L.mainCenterY, L.frontZ - L.cavityD * 0.5 - 0.004 * S);
  animGroup.add(mainCavity);
  mainCavityGeo.dispose();

  const mainBackInnerZ = L.frontZ - 0.004 * S - L.cavityRecessD;
  const rFan = 0.105 * S;
  const fanShroudGeo = makeLatheProfile([[0, 0], [rFan, 0], [rFan * 0.92, 0.022 * S], [rFan * 0.45, 0.026 * S], [0, 0.026 * S]], 14);
  const mainFan = makeMesh('oven_main_convection_fan', fanShroudGeo, matRearSteel);
  mainFan.rotation.x = Math.PI * 0.5;
  mainFan.position.set(0, L.mainCenterY + 0.02 * S, mainBackInnerZ + 0.006 * S);
  animGroup.add(mainFan);

  const heaterW = L.innerW * 0.34;
  const heaterY = L.mainBotY + L.mainCavityH - L.cavityBorder - 0.022 * S;
  const mainHeaterGeo = makeTaperedTube([
    [-heaterW * 0.45, heaterY, mainBackInnerZ + 0.01 * S],
    [-heaterW, heaterY, L.frontZ - 0.12 * S],
    [-heaterW * 0.3, heaterY, L.frontZ - 0.11 * S],
    [0, heaterY, mainBackInnerZ + 0.09 * S],
    [heaterW * 0.3, heaterY, L.frontZ - 0.11 * S],
    [heaterW, heaterY, L.frontZ - 0.12 * S],
    [heaterW * 0.45, heaterY, mainBackInnerZ + 0.01 * S]
  ], 0.008 * S, 20, 6);
  animGroup.add(makeMesh('oven_main_broil_element', mainHeaterGeo, matHeater, false));
  mainHeaterGeo.dispose();

  const mainLamp = makeMesh('oven_main_interior_lamp', new THREE.SphereGeometry(0.026 * S, 10, 8), matLampGlow, false);
  mainLamp.position.set(L.innerW * 0.32, L.mainBotY + L.mainCavityH - L.cavityBorder - 0.024 * S, mainBackInnerZ + 0.022 * S);
  animGroup.add(mainLamp);

  // Slide-out Main Wire Baking Rack (prismatic_slide)
  const rackW = L.innerW - L.cavityBorder * 2 - 0.024 * S;
  const rackD = L.cavityRecessD - 0.07 * S;
  const rackY = L.mainBotY + L.mainCavityH * 0.38;
  const rackMainPivot = markNamedPart(mountPivotAtLocal('rack_main_pivot', animGroup, [0, rackY, L.frontZ - 0.055 * S], {
    role: 'rack_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.rackStroke] }, defaultOpenRatio: openAmount >= 0.62 ? 0.5 : 0
  }));
  const rackMainOff = makeOffsetGroup(rackMainPivot, 'rack_main_offset', { pos: [0, 0, rackSlideMain] });

  const rackFrameGeo = makeTaperedTube([
    [-rackW * 0.5, 0, 0],
    [rackW * 0.5, 0, 0],
    [rackW * 0.5, 0, -rackD],
    [-rackW * 0.5, 0, -rackD]
  ], 0.006 * S, 16, 6, { closed: true });
  rackMainOff.add(makeMesh('oven_main_rack_frame', rackFrameGeo, matHardware));
  rackFrameGeo.dispose();

  const rackBarGeo = makeRoundedBox(0.007 * S, 0.007 * S, rackD - 0.01 * S, 0.002 * S, 1, 2.4);
  for (let i = -3; i <= 3; i++) {
    const bar = makeMesh(`oven_main_rack_bar_${i + 4}`, rackBarGeo, matHardware);
    bar.position.set(i * (rackW * 0.13), 0, -rackD * 0.5);
    rackMainOff.add(bar);
  }
  rackBarGeo.dispose();

  const dishW = rackW * 0.56;
  const dishD = rackD * 0.58;
  const dishGeo = makeRecessedPanel(dishW, 0.068 * S, dishD, 0.018 * S, 0.052 * S, 0.010 * S, { upAxis: '+y' });
  const dishMesh = markNamedPart(makeMesh('oven_roasting_dish', dishGeo, matDish));
  dishMesh.position.set(0, 0.036 * S, -rackD * 0.5);
  rackMainOff.add(dishMesh);
  dishGeo.dispose();

  // Primary Hinged Drop-Down Oven Door (hinge at bottom edge, +X opens forward/down)
  const doorMainPivot = markNamedPart(mountPivotAtLocal('door_main_pivot', animGroup, [0, L.mainBotY, L.frontZ], {
    role: 'oven_door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [0, 90] }, defaultOpenRatio: openAmount
  }));
  const doorMainOffset = makeOffsetGroup(doorMainPivot, 'door_main_offset', { rot: [doorAngleMain, 0, 0] });

  const mainDoorFrameGeo = makeRecessedPanel(L.doorW, L.mainCavityH + 0.012 * S, L.doorThick, 0.062 * S, L.doorThick * 0.72, 0.010 * S, {
    upAxis: '+z', omitBack: true
  });
  const mainDoorFrame = markNamedPart(makeMesh('oven_main_door_frame', mainDoorFrameGeo, matFascia));
  mainDoorFrame.position.set(0, L.mainCavityH * 0.5, L.doorThick * 0.5);
  doorMainOffset.add(mainDoorFrame);
  mainDoorFrameGeo.dispose();

  const mainGlass = makeMesh('oven_main_door_glass', makeRoundedBox(L.doorW - 0.11 * S, L.mainCavityH - 0.105 * S, 0.010 * S, 0.004 * S, 1, 2.4), matGlass, false);
  mainGlass.position.set(0, L.mainCavityH * 0.5, L.doorThick * 0.52);
  doorMainOffset.add(mainGlass);

  const handleSpan = L.doorW * 0.76;
  const handleY = L.mainCavityH - 0.036 * S;
  const handleZ = L.doorThick + 0.044 * S;
  const mainHandleBar = markNamedPart(makeMesh('oven_main_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(handleSpan, rHandle * 2.1, rHandle * 2.1, rHandle * 0.85, 2, 2.4)), matHardware));
  mainHandleBar.position.set(0, handleY, handleZ);
  doorMainOffset.add(mainHandleBar);

  const standoffGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.056 * S, 0.006 * S, 1, 2.6);
  const hingeKnuckleGeo = makeRoundedBox(0.036 * S, 0.026 * S, 0.046 * S, 0.006 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const post = makeMesh(`oven_main_handle_post_${tag}`, standoffGeo, matHardware);
    post.position.set(sgn * (handleSpan * 0.42), handleY, L.doorThick + 0.020 * S);
    const knuckle = makeMesh(`oven_main_hinge_${tag}`, hingeKnuckleGeo, matTrimDark);
    knuckle.position.set(sgn * (L.doorW * 0.38), 0.012 * S, 0.004 * S);
    doorMainOffset.add(post, knuckle);
  }

  // --- Structure Knob Branch: Double Stack Upper Oven vs Single Unit Fascia ---
  if (L.isDouble) {
    const upCavityGeo = makeRecessedPanel(L.innerW, L.upperCavityH, L.cavityD, L.cavityBorder, L.cavityRecessD, 0.010 * S, { upAxis: '+z' });
    const upCavity = markNamedPart(makeMesh('oven_upper_cavity', upCavityGeo, matEnamel));
    upCavity.position.set(0, L.upperCenterY, L.frontZ - L.cavityD * 0.5 - 0.004 * S);
    animGroup.add(upCavity);
    upCavityGeo.dispose();

    const upFan = makeMesh('oven_upper_convection_fan', fanShroudGeo, matRearSteel);
    upFan.rotation.x = Math.PI * 0.5;
    upFan.scale.set(0.82, 0.82, 0.82);
    upFan.position.set(0, L.upperCenterY + 0.01 * S, mainBackInnerZ + 0.006 * S);
    animGroup.add(upFan);

    const upLamp = makeMesh('oven_upper_interior_lamp', new THREE.SphereGeometry(0.022 * S, 8, 6), matLampGlow, false);
    upLamp.position.set(-L.innerW * 0.30, L.upperBotY + L.upperCavityH - L.cavityBorder - 0.02 * S, mainBackInnerZ + 0.022 * S);
    animGroup.add(upLamp);

    const upRackGeo = makeTaperedTube([
      [-rackW * 0.5, 0, 0],
      [rackW * 0.5, 0, 0],
      [rackW * 0.5, 0, -rackD * 0.9],
      [-rackW * 0.5, 0, -rackD * 0.9]
    ], 0.0055 * S, 14, 6, { closed: true });
    const upRack = makeMesh('oven_upper_rack', upRackGeo, matHardware);
    upRack.position.set(0, L.upperBotY + L.upperCavityH * 0.42, L.frontZ - 0.065 * S);
    animGroup.add(upRack);
    upRackGeo.dispose();

    const doorUpPivot = markNamedPart(mountPivotAtLocal('door_upper_pivot', animGroup, [0, L.upperBotY, L.frontZ], {
      role: 'oven_upper_door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
      limitsDeg: { x: [0, 90] }, defaultOpenRatio: openAmount * 0.4
    }));
    const doorUpOffset = makeOffsetGroup(doorUpPivot, 'door_upper_offset', { rot: [openAmount * (Math.PI * 0.20), 0, 0] });

    const upDoorFrameGeo = makeRecessedPanel(L.doorW, L.upperCavityH + 0.010 * S, L.doorThick, 0.056 * S, L.doorThick * 0.72, 0.010 * S, {
      upAxis: '+z', omitBack: true
    });
    const upDoorFrame = markNamedPart(makeMesh('oven_upper_door_frame', upDoorFrameGeo, matFascia));
    upDoorFrame.position.set(0, L.upperCavityH * 0.5, L.doorThick * 0.5);
    doorUpOffset.add(upDoorFrame);
    upDoorFrameGeo.dispose();

    const upGlass = makeMesh('oven_upper_door_glass', makeRoundedBox(L.doorW - 0.10 * S, L.upperCavityH - 0.095 * S, 0.010 * S, 0.004 * S, 1, 2.4), matGlass, false);
    upGlass.position.set(0, L.upperCavityH * 0.5, L.doorThick * 0.52);
    doorUpOffset.add(upGlass);

    const upHandleY = L.upperCavityH - 0.032 * S;
    const upHandle = markNamedPart(makeMesh('oven_upper_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(handleSpan, rHandle * 2.0, rHandle * 2.0, rHandle * 0.85, 2, 2.4)), matHardware));
    upHandle.position.set(0, upHandleY, handleZ);
    doorUpOffset.add(upHandle);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const post = makeMesh(`oven_upper_handle_post_${tag}`, standoffGeo, matHardware);
      post.position.set(sgn * (handleSpan * 0.42), upHandleY, L.doorThick + 0.020 * S);
      const knuckle = makeMesh(`oven_upper_hinge_${tag}`, hingeKnuckleGeo, matTrimDark);
      knuckle.position.set(sgn * (L.doorW * 0.38), 0.012 * S, 0.004 * S);
      doorUpOffset.add(post, knuckle);
    }
  } else {
    // Single-unit upper built-in trim & recessed heat-vent louver bay
    const singleBayGeo = makeRecessedPanel(L.doorW, L.upperCavityH, 0.05 * S, 0.028 * S, 0.026 * S, 0.008 * S, { upAxis: '+z' });
    const singleBay = markNamedPart(makeMesh('oven_single_vent_bay', singleBayGeo, matFascia));
    singleBay.position.set(0, L.upperCenterY, L.frontZ - 0.005 * S);
    animGroup.add(singleBay);
    singleBayGeo.dispose();

    const ventSlatGeo = makeRoundedBox(L.doorW - 0.08 * S, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.6);
    for (let i = 0; i < 3; i++) {
      const v = makeMesh(`oven_front_vent_slat_${i + 1}`, ventSlatGeo, matTrimDark);
      v.position.set(0, L.upperCenterY + (i - 1) * 0.028 * S, L.frontZ + 0.010 * S);
      animGroup.add(v);
    }
    ventSlatGeo.dispose();
  }
  fanShroudGeo.dispose();
  standoffGeo.dispose();
  hingeKnuckleGeo.dispose();

  // --- Top Control Panel Fascia, Digital LED Display & Rotary Knobs ---
  const controlPanel = markNamedPart(makeMesh('oven_control_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.controlH, 0.044 * S, 0.010 * S, 2, 2.5)), matFascia));
  controlPanel.position.set(0, L.controlCenterY, L.frontZ + 0.016 * S);
  animGroup.add(controlPanel);

  const screenW = L.doorW * 0.38;
  const screenH = L.controlH * 0.56;
  const screenBezel = makeMesh('oven_display_bezel', makeRecessedPanel(screenW, screenH, 0.022 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }), matTrimDark);
  screenBezel.position.set(0, L.controlCenterY, L.frontZ + 0.036 * S);
  animGroup.add(screenBezel);

  mountSurfaceDecal('oven_display_screen', screenBezel, matDisplay, [screenW - 0.022 * S, screenH - 0.022 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.008 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const rKnob = 0.024 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob * 1.15, 0], [rKnob * 1.15, 0.008 * S],
    [rKnob, 0.010 * S], [rKnob * 0.96, 0.032 * S], [rKnob * 0.80, 0.036 * S], [0, 0.036 * S]
  ], 14);
  const haloGeo = new THREE.TorusGeometry(rKnob * 1.08, 0.0035 * S, 6, 16);
  const knobOffsets = [-0.40, -0.27, 0.27, 0.40];
  for (const [idx, frac] of knobOffsets.entries()) {
    const kx = frac * L.doorW;
    const knob = markNamedPart(makeMesh(`oven_control_knob_${idx + 1}`, knobGeo, matHardware));
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(kx, L.controlCenterY, L.frontZ + 0.036 * S);
    const halo = makeMesh(`oven_knob_halo_${idx + 1}`, haloGeo, matLampGlow, false);
    halo.position.set(kx, L.controlCenterY, L.frontZ + 0.040 * S);
    animGroup.add(knob, halo);
  }
  knobGeo.dispose();
  haloGeo.dispose();

  // --- Bottom Pull-Out Warming Drawer (prismatic_slide) ---
  const drawerSlidePos = openAmount * 0.30 * L.drawerStroke;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_warming_pivot', animGroup, [0, L.drawerCenterY, L.frontZ], {
    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * 0.30
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_warming_offset', { pos: [0, 0, drawerSlidePos] });

  const drawerBoxD = L.cabD - 0.12 * S;
  const drawerBoxGeo = makeRecessedPanel(L.innerW - 0.02 * S, L.drawerH - 0.024 * S, drawerBoxD, 0.020 * S, (L.drawerH - 0.024 * S) * 0.78, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('oven_warming_drawer_box', drawerBoxGeo, matRearSteel));
  drawerBox.position.set(0, 0, -drawerBoxD * 0.5);
  drawerOff.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFront = markNamedPart(makeMesh('oven_warming_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.drawerH, 0.032 * S, 0.009 * S, 2, 2.5)), matFascia));
  drawerFront.position.set(0, 0, 0.016 * S);
  const drawerHandle = makeMesh('oven_warming_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(handleSpan * 0.68, rHandle * 1.7, rHandle * 1.8, rHandle * 0.75, 2, 2.4)), matHardware);
  drawerHandle.position.set(0, L.drawerH * 0.22, 0.056 * S);
  drawerOff.add(drawerFront, drawerHandle);

  const drPostGeo = makeRoundedBox(0.018 * S, 0.020 * S, 0.036 * S, 0.005 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const dp = makeMesh(`oven_drawer_handle_post_${sgn > 0 ? 'l' : 'r'}`, drPostGeo, matHardware);
    dp.position.set(sgn * (handleSpan * 0.28), L.drawerH * 0.22, 0.038 * S);
    drawerOff.add(dp);
  }
  drPostGeo.dispose();

  // --- Sockets & Analytical Colliders ---
  addSocket('interior_socket', rackMainOff, [0, 0.045 * S, -rackD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', drawerOff, [0, -0.02 * S, -drawerBoxD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinth, crown, backPanel, mainCavity, controlPanel], {
    name: 'col_oven_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorMainOffset, {
    name: 'col_oven_main_door',
    type: 'box',
    parentNode: doorMainOffset,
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
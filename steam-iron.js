// Asset: steam_iron | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial Hero Steam Iron · Lofted Soleplate, Translucent Water Tank, Ergonomic Handle, Rotary Dial & Optional Charging Dock
export const meta = {
  id: 'steam_iron',
  name: 'Ergonomic Steam Iron',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'commercial_product', 'customizable_colorway'],
  sceneTags: ['appliance', 'steam_iron', 'household', 'product', 'ecommerce', 'ceramic', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above handle arch for commercial callout tag or status icon',
    steam_tip_fx: 'Front soleplate nose prow for steam burst or mist spray VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ceramic_teal',
      options: ['ceramic_teal', 'crimson_studio', 'champagne_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ironLength: {
      type: 'number',
      group: 'proportion',
      default: 1.06,
      min: 0.90,
      max: 1.22,
      step: 0.04
    },
    hasDockBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    fillCapOpen: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ceramic Teal Cordless',
      values: { colorway: 'ceramic_teal', accentColor: '', ironLength: 1.06, hasDockBase: true, fillCapOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Corded',
      values: { colorway: 'champagne_pro', accentColor: '', ironLength: 0.90, hasDockBase: false, fillCapOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Studio Pro Dock',
      values: { colorway: 'crimson_studio', accentColor: '', ironLength: 1.22, hasDockBase: true, fillCapOpen: 0.5, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Ready Steam Mode',
      values: { colorway: 'ceramic_teal', accentColor: '#00E5FF', ironLength: 1.08, hasDockBase: true, fillCapOpen: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crimson Corded Classic',
      values: { colorway: 'crimson_studio', accentColor: '#FF9E2C', ironLength: 1.02, hasDockBase: false, fillCapOpen: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'garment_steamer_stand',
    'folding_ironing_board',
    'cordless_handheld_vacuum',
    'smart_espresso_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ceramic_teal', 'crimson_studio', 'champagne_pro'], 'ceramic_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ironLength = clamp(options.ironLength, 0.90, 1.22, 1.06);
  const hasDockBase = options.hasDockBase !== undefined ? Boolean(options.hasDockBase) : true;
  const fillCapOpen = clamp(options.fillCapOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, ironLength, hasDockBase, fillCapOpen, nightMode, scale: S
  });

  const PALETTES = {
    ceramic_teal:   { body: '#2B8A9C', trim: '#DCE4EC', rubber: '#282E36', sole: '#B8C4D0', tank: '#8FD3F4', water: '#3AA6C8', brass: '#D4A24C', glow: '#00E5FF' },
    crimson_studio: { body: '#C93B4B', trim: '#E6E2DC', rubber: '#262930', sole: '#AEB8C4', tank: '#9ED8F5', water: '#49A5CC', brass: '#D9A74A', glow: '#FF9E2C' },
    champagne_pro:  { body: '#DFD2C0', trim: '#525964', rubber: '#2F333B', sole: '#C2CCD6', tank: '#A6DCF0', water: '#46B2CE', brass: '#D4A24C', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.ceramic_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const ironL = ironLength * S;
  const halfL = ironL * 0.5;
  const halfW = 0.245 * S;
  const dockH = hasDockBase ? 0.105 * S : 0;
  const dockPadH = hasDockBase ? 0.018 * S : 0;
  const ironBaseY = hasDockBase ? (dockH + dockPadH - 0.004 * S) : 0;
  const soleH = 0.044 * S;
  const skirtH = 0.048 * S;
  const tankTopY = ironBaseY + soleH + skirtH + 0.165 * S;
  const shroudTopY = tankTopY + 0.068 * S;
  const handlePeakY = shroudTopY + 0.255 * S;
  const dialZ = 0.02 * halfL;
  const dialY = shroudTopY - 0.012 * S;
  const rDial = 0.088 * S;
  const rNozzle = 0.026 * S;
  const rCord = 0.020 * S;

  const L = strictLayout({
    S, ironL, halfL, halfW, dockH, dockPadH, ironBaseY,
    soleH, skirtH, tankTopY, shroudTopY, handlePeakY,
    dialZ, dialY, rDial, rNozzle, rCord,
    hasDockBase
  });

  const matBody = makeMat('mat_iron_body', 'primary_surface', {
    color: pal.body, roughness: 0.26, metalness: 0.08, hdrClearcoat: 0.78, hdrClearcoatRoughness: 0.16
  });
  const matTrim = makeMat('mat_iron_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.80
  });
  const matRubber = makeMat('mat_iron_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSole = makeMat('mat_iron_soleplate', 'metal_hardware', {
    color: pal.sole, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_iron_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTankGlass = makeMat('mat_iron_tank_glass', 'glass_clear', {
    color: pal.tank, roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.44, depthWrite: false
  });
  const matWaterCore = makeMat('mat_iron_water_core', 'primary_surface', {
    color: pal.water, roughness: 0.12, metalness: 0.06, hdrClearcoat: 0.85
  });
  const matLed = makeMat('mat_iron_led', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ceramic_teal;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_iron_body) matByName.mat_iron_body.color.set(p.body);
    if (matByName.mat_iron_trim) matByName.mat_iron_trim.color.set(p.trim);
    if (matByName.mat_iron_rubber) matByName.mat_iron_rubber.color.set(p.rubber);
    if (matByName.mat_iron_soleplate) matByName.mat_iron_soleplate.color.set(p.sole);
    if (matByName.mat_iron_brass) matByName.mat_iron_brass.color.set(p.brass);
    if (matByName.mat_iron_tank_glass) matByName.mat_iron_tank_glass.color.set(p.tank);
    if (matByName.mat_iron_water_core) matByName.mat_iron_water_core.color.set(p.water);
    if (matByName.mat_iron_led) {
      matByName.mat_iron_led.color.set(g);
      setDayEmissive(matByName.mat_iron_led, g, 0.28);
      setNightEmissive(matByName.mat_iron_led, g, 1.45);
    }
  });

  const makeIronSection = (hw, yBot, yTop, topPow = 0.72, botRatio = 0.92, segs = 16) => {
    const pts = [];
    const yMid = yBot + (yTop - yBot) * 0.36;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const c = Math.cos(a);
      const s = Math.sin(a);
      let x;
      let y;
      if (s >= 0) {
        x = Math.sign(c) * Math.pow(Math.abs(c), 0.76) * hw;
        y = yMid + Math.pow(s, topPow) * (yTop - yMid);
      } else {
        x = Math.sign(c) * Math.pow(Math.abs(c), 0.50) * hw * botRatio;
        y = yMid - Math.pow(Math.abs(s), 0.42) * (yMid - yBot);
      }
      pts.push([x, y]);
    }
    return pts;
  };

  const zFracs = [-1.0, -0.68, -0.26, 0.24, 0.68, 1.0];
  const wFracs = [0.80, 0.97, 1.00, 0.78, 0.42, 0.07];
  const loftPath = zFracs.map((zf) => [0, 0, zf * L.halfL]);
  const loftOpts = { tubularSeg: 22, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true };

  // 1. Soleplate & Beveled Metallic Rim
  const soleStations = zFracs.map((zf, i) => ({
    t: (zf + 1) * 0.5,
    profile: makeIronSection(L.halfW * wFracs[i], L.ironBaseY, L.ironBaseY + L.soleH, 0.52, 0.96)
  }));
  const soleGeo = bakeConvexEdgeHighlight(makeLoftSurface(loftPath, soleStations, loftOpts));
  const soleMesh = markNamedPart(makeMesh('iron_soleplate', soleGeo, matSole));
  animGroup.add(soleMesh);
  soleGeo.dispose();

  // 2. Heat-Shield Rubberized Skirt Bumper
  const skirtY0 = L.ironBaseY + L.soleH - 0.005 * S;
  const skirtY1 = skirtY0 + L.skirtH;
  const skirtStations = zFracs.map((zf, i) => ({
    t: (zf + 1) * 0.5,
    profile: makeIronSection(L.halfW * wFracs[i] * 0.93, skirtY0, skirtY1, 0.65, 0.95)
  }));
  const skirtGeo = makeLoftSurface(loftPath, skirtStations, loftOpts);
  const skirtMesh = markNamedPart(makeMesh('iron_skirt_bumper', skirtGeo, matRubber));
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  // Side steam vent ports recessed along soleplate flanks
  const ventGeo = makeRoundedBox(0.014 * S, 0.012 * S, 0.026 * S, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const [vi, zf, wf] of [[1, -0.45, 0.97], [2, -0.10, 0.95], [3, 0.28, 0.75], [4, 0.58, 0.49]]) {
      const vent = makeMesh(`iron_sole_vent_${sx > 0 ? 'l' : 'r'}_${vi}`, ventGeo, matBrass);
      vent.position.set(sx * (L.halfW * wf * 0.97), L.ironBaseY + L.soleH * 0.48, zf * L.halfL);
      vent.rotation.y = sx * -0.18 * (zf > 0 ? 1.8 : 0.4);
      animGroup.add(vent);
    }
  }
  ventGeo.dispose();

  // 3. Translucent Water Tank Reservoir & Inner Water Core
  const tankY0 = skirtY1 - 0.006 * S;
  const tankTopFracs = [1.02, 1.00, 0.96, 0.84, 0.58, 0.24];
  const tankStations = zFracs.map((zf, i) => {
    const yTop = tankY0 + (L.tankTopY - tankY0) * tankTopFracs[i];
    return {
      t: (zf + 1) * 0.5,
      profile: makeIronSection(L.halfW * wFracs[i] * 0.88, tankY0, yTop, 0.78, 0.94)
    };
  });
  const tankGeo = makeLoftSurface(loftPath, tankStations, loftOpts);
  const tankMesh = markNamedPart(makeMesh('iron_water_tank_glass', tankGeo, matTankGlass, false));
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const waterZFracs = [-0.84, -0.52, -0.14, 0.26, 0.62];
  const waterWFracs = [0.70, 0.76, 0.75, 0.58, 0.30];
  const waterPath = waterZFracs.map((zf) => [0, 0, zf * L.halfL]);
  const waterStations = waterZFracs.map((zf, i) => ({
    t: i / (waterZFracs.length - 1),
    profile: makeIronSection(L.halfW * waterWFracs[i], tankY0 + 0.012 * S, tankY0 + 0.095 * S, 0.55, 0.92)
  }));
  const waterGeo = makeLoftSurface(waterPath, waterStations, { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
  const waterMesh = makeMesh('iron_water_level_core', waterGeo, matWaterCore, false);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  // 4. Sculpted Glossy Upper Shroud Cowling
  const shroudZFracs = [-0.96, -0.62, -0.22, 0.22, 0.62, 0.90];
  const shroudWFracs = [0.76, 0.85, 0.84, 0.68, 0.38, 0.14];
  const shroudBotFracs = [0.84, 0.82, 0.78, 0.66, 0.42, 0.16];
  const shroudTopOffsets = [0.068, 0.064, 0.056, 0.044, 0.032, 0.018];
  const shroudPath = shroudZFracs.map((zf) => [0, 0, zf * L.halfL]);
  const shroudStations = shroudZFracs.map((zf, i) => {
    const yBot = tankY0 + (L.tankTopY - tankY0) * shroudBotFracs[i];
    const yTop = yBot + shroudTopOffsets[i] * S;
    return {
      t: i / (shroudZFracs.length - 1),
      profile: makeIronSection(L.halfW * shroudWFracs[i], yBot, yTop, 0.82, 0.92)
    };
  });
  const shroudGeo = makeLoftSurface(shroudPath, shroudStations, loftOpts);
  const shroudMesh = markNamedPart(makeMesh('iron_upper_shroud', shroudGeo, matBody));
  animGroup.add(shroudMesh);
  shroudGeo.dispose();

  // 5. Ergonomic Arched Handle (widthHint: [1, 0, 0] keeps strap wide along X)
  const handlePts = [
    [0, L.shroudTopY - 0.035 * S, 0.42 * L.halfL],
    [0, L.shroudTopY + 0.115 * S, 0.36 * L.halfL],
    [0, L.handlePeakY - 0.015 * S, 0.22 * L.halfL],
    [0, L.handlePeakY, -0.14 * L.halfL],
    [0, L.handlePeakY - 0.025 * S, -0.56 * L.halfL],
    [0, L.shroudTopY + 0.120 * S, -0.84 * L.halfL],
    [0, L.shroudTopY - 0.020 * S, -0.86 * L.halfL]
  ];
  const handleRadii = [0.046 * S, 0.042 * S, 0.040 * S, 0.042 * S, 0.044 * S, 0.048 * S, 0.052 * S];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 24, 14, {
    profile: 'strap', aspect: 1.55, widthHint: [1, 0, 0], capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('iron_handle_arch', handleGeo, matBody));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // Soft-touch rubberized grip wrap along upper handle arch
  const gripPts = [
    [0, L.handlePeakY - 0.008 * S, 0.16 * L.halfL],
    [0, L.handlePeakY + 0.004 * S, -0.12 * L.halfL],
    [0, L.handlePeakY - 0.014 * S, -0.46 * L.halfL]
  ];
  const gripGeo = makeTaperedTube(gripPts, [0.044 * S, 0.046 * S, 0.044 * S], 14, 12, {
    profile: 'strap', aspect: 1.58, widthHint: [1, 0, 0], capEnds: true
  });
  const gripMesh = markNamedPart(makeMesh('iron_handle_grip_pad', gripGeo, matRubber));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  // Sculpted front handle neck & rear heel bridge collars
  const frontNeck = makeMesh('iron_handle_front_neck', makeRoundedBox(0.145 * S, 0.13 * S, 0.14 * S, 0.028 * S, 2, roleProfile.smoothness), matTrim);
  frontNeck.position.set(0, L.shroudTopY + 0.025 * S, 0.39 * L.halfL);
  frontNeck.rotation.x = -0.22;
  const rearPillar = makeMesh('iron_handle_rear_pillar', makeRoundedBox(0.175 * S, 0.15 * S, 0.13 * S, 0.028 * S, 2, roleProfile.smoothness), matTrim);
  rearPillar.position.set(0, L.shroudTopY + 0.035 * S, -0.84 * L.halfL);
  rearPillar.rotation.x = 0.14;
  animGroup.add(frontNeck, rearPillar);

  // 6. Top Handle Control Deck: Steam Burst, Spray Button, Steam Slider & Backlit Status Display
  const btnBezel = makeMesh('iron_button_bezel', makeRoundedBox(0.13 * S, 0.038 * S, 0.15 * S, 0.012 * S, 2, 2.6), matTrim);
  btnBezel.position.set(0, L.handlePeakY + 0.012 * S, 0.28 * L.halfL);
  btnBezel.rotation.x = 0.34;
  animGroup.add(btnBezel);

  const btnSteam = makeMesh('iron_steam_burst_btn', makeRoundedBox(0.044 * S, 0.032 * S, 0.056 * S, 0.009 * S, 2, 2.4), matBody);
  btnSteam.position.set(0.030 * S, L.handlePeakY + 0.026 * S, 0.25 * L.halfL);
  btnSteam.rotation.x = 0.34;
  const btnSpray = makeMesh('iron_water_spray_btn', makeRoundedBox(0.044 * S, 0.032 * S, 0.056 * S, 0.009 * S, 2, 2.4), matSole);
  btnSpray.position.set(-0.030 * S, L.handlePeakY + 0.026 * S, 0.25 * L.halfL);
  btnSpray.rotation.x = 0.34;
  animGroup.add(btnSteam, btnSpray);

  // Prismatic Steam Selector Slider
  const steamSliderPivot = markNamedPart(mountPivotAtLocal('steam_slider_pivot', animGroup, [0, L.handlePeakY + 0.022 * S, 0.35 * L.halfL], {
    role: 'steam_selector',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-0.028 * S, 0.028 * S] },
    defaultOpenRatio: 0.5
  }));
  const sliderKnob = makeMesh('iron_steam_slider_knob', makeRoundedBox(0.042 * S, 0.024 * S, 0.036 * S, 0.006 * S, 2, 2.4), matRubber);
  sliderKnob.rotation.x = 0.36;
  steamSliderPivot.add(sliderKnob);

  // Under-Handle Steam Trigger
  const triggerMesh = makeMesh('iron_steam_trigger', makeRoundedBox(0.056 * S, 0.044 * S, 0.072 * S, 0.012 * S, 2, 2.4), matRubber);
  triggerMesh.position.set(0, L.handlePeakY - 0.058 * S, 0.14 * L.halfL);
  triggerMesh.rotation.x = 0.28;
  animGroup.add(triggerMesh);

  // Top Handle Digital Temp Display + Decal
  const displayHousing = makeMesh('iron_handle_display_bezel', makeRecessedPanel(0.11 * S, 0.028 * S, 0.125 * S, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '+y' }), matRubber);
  displayHousing.position.set(0, L.handlePeakY + 0.028 * S, -0.54 * L.halfL);
  displayHousing.rotation.x = -0.18;
  animGroup.add(displayHousing);

  const matDisplayDecal = makeCanvasDecal('mat_iron_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('210°C', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('STEAM MAX', w * 0.5, h * 0.76, w - 36);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.14, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });
  mountSurfaceDecal('iron_handle_display_decal', displayHousing, matDisplayDecal, [0.082 * S, 0.094 * S], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 7. Front Water Spray Nozzle & Hinged Water-Tank Fill Cap
  const sprayHousing = makeMesh('iron_spray_housing', makeRoundedBox(0.082 * S, 0.054 * S, 0.085 * S, 0.016 * S, 2, 2.5), matTrim);
  sprayHousing.position.set(0, L.tankTopY - 0.032 * S, 0.62 * L.halfL);
  sprayHousing.rotation.x = 0.26;
  animGroup.add(sprayHousing);

  const nozzleGeo = makeLatheProfile([[0, 0], [L.rNozzle, 0], [L.rNozzle * 0.85, 0.022 * S], [L.rNozzle * 0.52, 0.036 * S], [0, 0.036 * S]], 14);
  const nozzleMesh = markNamedPart(makeMesh('iron_spray_nozzle', nozzleGeo, matBrass));
  nozzleMesh.rotation.x = Math.PI * 0.5 + 0.22;
  nozzleMesh.position.set(0, L.tankTopY - 0.044 * S, 0.69 * L.halfL);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  const fillHingeY = L.shroudTopY - 0.016 * S;
  const fillHingeZ = 0.52 * L.halfL;
  const fillPortBezel = makeMesh('iron_fill_port_bezel', makeRoundedBox(0.098 * S, 0.028 * S, 0.092 * S, 0.012 * S, 2, 2.5), matRubber);
  fillPortBezel.position.set(0, fillHingeY - 0.012 * S, fillHingeZ + 0.036 * S);
  fillPortBezel.rotation.x = 0.28;
  animGroup.add(fillPortBezel);

  const fillCapPivot = markNamedPart(mountPivotAtLocal('fill_cap_pivot', animGroup, [0, fillHingeY, fillHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: fillCapOpen
  }));
  const fillCapOffset = makeOffsetGroup(fillCapPivot, 'fill_cap_offset', { rot: [-fillCapOpen * 1.42, 0, 0] });

  const fillCapLid = markNamedPart(makeMesh('iron_fill_cap_lid', makeRoundedBox(0.088 * S, 0.022 * S, 0.084 * S, 0.010 * S, 2, 2.5), matBody));
  fillCapLid.position.set(0, 0.002 * S, 0.042 * S);
  fillCapLid.rotation.x = 0.26;
  const fillCapTab = makeMesh('iron_fill_cap_tab', makeRoundedBox(0.040 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5), matTrim);
  fillCapTab.position.set(0, -0.006 * S, 0.082 * S);
  fillCapOffset.add(fillCapLid, fillCapTab);

  // 8. Rotary Temperature Control Dial + Glowing Ready LED Ring (core_pivot)
  const dialCollarGeo = makeLatheProfile([[0, 0], [L.rDial * 1.18, 0], [L.rDial * 1.14, 0.024 * S], [L.rDial * 0.98, 0.030 * S], [0, 0.030 * S]], 20);
  const dialCollar = makeMesh('iron_dial_collar', dialCollarGeo, matRubber);
  dialCollar.position.set(0, L.dialY - 0.010 * S, L.dialZ);
  animGroup.add(dialCollar);
  dialCollarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.dialY + 0.022 * S, L.dialZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const ledRingGeo = new THREE.TorusGeometry(L.rDial * 1.03, 0.009 * S, 8, 24);
  const ledRing = makeMesh('iron_dial_led_ring', ledRingGeo, matLed, false);
  ledRing.rotation.x = Math.PI * 0.5;
  corePivot.add(ledRing);
  ledRingGeo.dispose();

  const tempDialPivot = markNamedPart(mountPivotAtLocal('temp_dial_pivot', animGroup, [0, L.dialY + 0.024 * S, L.dialZ], {
    role: 'temperature_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-150, 150] }
  }));
  const dialKnobGeo = makeLatheProfile([
    [0, 0], [L.rDial * 0.94, 0], [L.rDial * 0.98, 0.016 * S],
    [L.rDial * 0.92, 0.044 * S], [L.rDial * 0.84, 0.052 * S], [0, 0.052 * S]
  ], 22);
  const dialKnob = markNamedPart(makeMesh('iron_temp_dial_knob', dialKnobGeo, matSole));
  tempDialPivot.add(dialKnob);
  dialKnobGeo.dispose();

  const dialPointer = makeMesh('iron_temp_dial_pointer', makeRoundedBox(0.016 * S, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.4), matBody);
  dialPointer.position.set(0, 0.054 * S, L.rDial * 0.62);
  tempDialPivot.add(dialPointer);

  const matDialDecal = makeCanvasDecal('mat_iron_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#1C212A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 18, Math.PI * 0.78, Math.PI * 2.22);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LINEN', cx, cy - r * 0.44, w * 0.48);
    ctx2d.fillText('COTTON', cx + r * 0.42, cy + 6, w * 0.34);
    ctx2d.fillText('SILK', cx - r * 0.42, cy + 6, w * 0.34);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('MAX STEAM', cx, cy + r * 0.44, w * 0.52);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.15 });
  mountSurfaceDecal('iron_temp_dial_decal', dialKnob, matDialDecal, [L.rDial * 1.48, L.rDial * 1.48], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: tempDialPivot
  });

  // 9. Rear Heel Rest Bumpers & Recessed Spec Plate (Back-3/4 Polish)
  const heelGeo = makeRoundedBox(0.052 * S, 0.175 * S, 0.044 * S, 0.014 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`iron_heel_bumper_${sx > 0 ? 'l' : 'r'}`, heelGeo, matRubber);
    bumper.position.set(sx * (L.halfW * 0.58), L.ironBaseY + 0.145 * S, -L.halfL + 0.010 * S);
    bumper.rotation.x = 0.08;
    animGroup.add(bumper);
  }
  heelGeo.dispose();

  const rearSpecHousing = makeMesh('iron_rear_spec_recess', makeRecessedPanel(0.165 * S, 0.095 * S, 0.032 * S, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), matTrim);
  rearSpecHousing.position.set(0, L.ironBaseY + 0.165 * S, -L.halfL + 0.016 * S);
  animGroup.add(rearSpecHousing);

  const matRearSpec = makeCanvasDecal('mat_iron_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181D24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRO STEAM 2400W', w * 0.5, h * 0.40, w - 36);
    ctx2d.fillStyle = '#9FB0C4';
    ctx2d.font = '24px sans-serif';
    ctx2d.fillText('220-240V · 350ML CERAMIC', w * 0.5, h * 0.74, w - 36);
  }, { width: 384, height: 192, transparent: false, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('iron_rear_spec_decal', rearSpecHousing, matRearSpec, [0.132 * S, 0.066 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Side Water-Level Gauge Badges on Left & Right Tank Flanks
  const matGaugeDecal = makeCanvasDecal('mat_iron_gauge_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#EEF5FB';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h * 0.28);
    ctx2d.lineTo(w - 28, h * 0.28);
    ctx2d.moveTo(56, h * 0.58);
    ctx2d.lineTo(w - 56, h * 0.58);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MAX 350ML', w * 0.5, h * 0.20, w - 32);
  }, { width: 256, height: 160, roughness: 0.22, metalness: 0.08 });
  for (const sx of [-1, 1]) {
    mountSurfaceDecal(`iron_side_gauge_${sx > 0 ? 'l' : 'r'}`, tankMesh, matGaugeDecal, [0.16 * S, 0.082 * S], {
      face: sx > 0 ? '+x' : '-x',
      offsetUV: [0, 0.015 * S],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 10. Structure Variant: Charging/Resting Dock Base vs. Classic Swivel Cord Boot & Coiled Tail
  if (L.hasDockBase) {
    const dockW = L.halfW * 2.42;
    const dockD = L.ironL * 1.18;
    const dockPlinth = markNamedPart(makeMesh('dock_plinth', makeRoundedBox(dockW, L.dockH, dockD, 0.036 * S, 3, 2.6), matRubber));
    dockPlinth.position.set(0, L.dockH * 0.5, -0.02 * L.halfL);
    animGroup.add(dockPlinth);

    const dockRim = makeMesh('dock_rim_collar', makeRoundedBox(dockW * 0.94, 0.022 * S, dockD * 0.94, 0.026 * S, 2, 2.6), matTrim);
    dockRim.position.set(0, L.dockH - 0.004 * S, -0.02 * L.halfL);
    const dockHeatPad = makeMesh('dock_heat_pad', makeRoundedBox(dockW * 0.84, L.dockPadH, dockD * 0.84, 0.018 * S, 2, 2.6), matSole);
    dockHeatPad.position.set(0, L.dockH + L.dockPadH * 0.5 - 0.002 * S, -0.01 * L.halfL);
    animGroup.add(dockRim, dockHeatPad);

    const footGeo = makeRoundedBox(0.085 * S, 0.022 * S, 0.085 * S, 0.010 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
        foot.position.set(sx * (dockW * 0.38), 0.011 * S, -0.02 * L.halfL + sz * (dockD * 0.38));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    // Rear Charging Heel Cradle + Twin Brass Contacts + LED Status Bar
    const cradle = markNamedPart(makeMesh('dock_rear_cradle', makeRoundedBox(dockW * 0.54, 0.14 * S, 0.085 * S, 0.020 * S, 2, 2.5), matBody));
    cradle.position.set(0, L.dockH + 0.062 * S, -L.halfL - 0.048 * S);
    animGroup.add(cradle);

    const pinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.032 * S, 10);
    for (const sx of [-1, 1]) {
      const pin = makeMesh(`dock_charge_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
      pin.rotation.x = Math.PI * 0.5;
      pin.position.set(sx * 0.042 * S, L.dockH + 0.068 * S, -L.halfL - 0.004 * S);
      animGroup.add(pin);
    }
    pinGeo.dispose();

    const dockLed = makeMesh('dock_status_led', makeRoundedBox(dockW * 0.42, 0.014 * S, 0.020 * S, 0.005 * S, 1, 2.4), matLed, false);
    dockLed.position.set(0, L.dockH * 0.52, dockD * 0.5 - 0.02 * L.halfL + 0.004 * S);
    animGroup.add(dockLed);

    // Front Showcase Spec Plaque mounted via mountOnBounds + mountSurfaceDecal
    const plaqueBezel = markNamedPart(makeMesh('dock_plaque_bezel', makeRoundedBox(0.28 * S, 0.068 * S, 0.036 * S, 0.010 * S, 2, 2.6), matTrim));
    mountOnBounds(plaqueBezel, dockPlinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_dock_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#11161F';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 44px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CERAMIC PRO · 2400W', w * 0.5, h * 0.52, w - 40);
    }, {
      width: 512, height: 144, transparent: false, roughness: 0.24, metalness: 0.14,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('dock_plaque_face', plaqueBezel, matPlaque, [0.235 * S, 0.048 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  } else {
    // Classic 360° Swivel Cord Strain-Relief Boot + Coiled Fabric Power Cord
    const bootGeo = makeLatheProfile([
      [0, 0], [0.034 * S, 0], [0.030 * S, 0.035 * S], [0.024 * S, 0.075 * S], [0.018 * S, 0.115 * S], [0, 0.115 * S]
    ], 14);
    const bootMesh = markNamedPart(makeMesh('cord_swivel_boot', bootGeo, matRubber));
    bootMesh.rotation.x = -Math.PI * 0.5 - 0.24;
    bootMesh.position.set(0, L.ironBaseY + 0.088 * S, -L.halfL + 0.012 * S);
    animGroup.add(bootMesh);
    bootGeo.dispose();

    const cordPts = [
      [0, L.ironBaseY + 0.062 * S, -L.halfL - 0.095 * S],
      [0.035 * S, L.ironBaseY + L.rCord, -L.halfL - 0.19 * S],
      [0.145 * S, L.ironBaseY + L.rCord, -L.halfL - 0.16 * S],
      [0.195 * S, L.ironBaseY + L.rCord, -L.halfL - 0.04 * S],
      [0.125 * S, L.ironBaseY + L.rCord, -L.halfL + 0.06 * S],
      [0.045 * S, L.ironBaseY + L.rCord, -L.halfL - 0.02 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, L.rCord, 24, 10, { profile: 'round', capEnds: true });
    const cordMesh = markNamedPart(makeMesh('cord_braided_tail', cordGeo, matRubber));
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const plugBody = makeMesh('cord_plug_body', makeRoundedBox(0.058 * S, 0.042 * S, 0.072 * S, 0.010 * S, 2, 2.4), matTrim);
    plugBody.position.set(0.022 * S, L.ironBaseY + 0.024 * S, -L.halfL - 0.046 * S);
    plugBody.rotation.y = -0.65;
    animGroup.add(plugBody);

    const plugPinGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.028 * S, 8);
    for (const sx of [-1, 1]) {
      const p = makeMesh(`cord_plug_pin_${sx > 0 ? 'l' : 'r'}`, plugPinGeo, matBrass);
      p.rotation.x = Math.PI * 0.5;
      p.position.set(0.002 * S + sx * 0.012 * S, L.ironBaseY + 0.024 * S, -L.halfL - 0.082 * S);
      animGroup.add(p);
    }
    plugPinGeo.dispose();
  }

  // Sockets & Analytical Collider
  addSocket('label_anchor', animGroup, [0, L.handlePeakY + 0.14 * S, -0.05 * L.halfL], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('steam_tip_fx', animGroup, [0, L.ironBaseY + L.soleH * 0.7, L.halfL + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_steam_iron_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}
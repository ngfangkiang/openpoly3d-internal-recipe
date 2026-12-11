// Asset: light_switch_plate | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back

export const meta = {
  id: 'light_switch_plate',
  name: 'Light Switch Plate',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'toggle_switch', 'night_indicator', 'customizable_colorway'],
  sceneTags: ['lighting', 'switch', 'wall_plate', 'electrical', 'interior', 'interactive', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear junction box conduit anchor flush against the wall surface',
    slot_1: 'Top indicator anchor for interaction prompts or status VFX',
    top_stack: 'Upper rim of faceplate for small labels or trim props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_matte',
      options: ['ivory_matte', 'brushed_brass', 'slate_modern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gangCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasSafetyCover: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    switchOn: {
      type: 'boolean',
      group: 'state',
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Dual Switch',
      values: { colorway: 'ivory_matte', accentColor: '', gangCount: 2, hasSafetyCover: false, switchOn: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Mini Switch',
      values: { colorway: 'ivory_matte', accentColor: '', gangCount: 1, hasSafetyCover: false, switchOn: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Triple Brass Guarded',
      values: { colorway: 'brushed_brass', accentColor: '', gangCount: 3, hasSafetyCover: true, switchOn: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Slate Glow',
      values: { colorway: 'slate_modern', accentColor: '#00E5FF', gangCount: 2, hasSafetyCover: true, switchOn: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Triple Modern Bank',
      values: { colorway: 'slate_modern', accentColor: '#FF9E2C', gangCount: 3, hasSafetyCover: false, switchOn: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wall_power_outlet',
    'modern_wall_sconce',
    'smart_thermostat_panel',
    'circuit_breaker_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_matte', 'brushed_brass', 'slate_modern'], 'ivory_matte');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gangCount = clampInt(options.gangCount, 1, 3, 2);
  const hasSafetyCover = Boolean(options.hasSafetyCover);
  const switchOn = options.switchOn !== undefined ? Boolean(options.switchOn) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, gangCount, hasSafetyCover, switchOn, nightMode, scale: scaleVal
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
    ivory_matte: {
      plate: '#F3EDE2', plateRough: 0.44, plateMetal: 0.04,
      bezel: '#D6CEC0', rocker: '#FAF6EE',
      hardware: '#D4A24C', gasket: '#3E444D', backBox: '#4D5560',
      led: '#FF9E2C', glass: '#B8E0F6'
    },
    brushed_brass: {
      plate: '#D4A24C', plateRough: 0.28, plateMetal: 0.56,
      bezel: '#4E3E30', rocker: '#3A322C',
      hardware: '#B88A38', gasket: '#2E3238', backBox: '#3B4048',
      led: '#FF9E2C', glass: '#E6D6B8'
    },
    slate_modern: {
      plate: '#3E4550', plateRough: 0.46, plateMetal: 0.12,
      bezel: '#2A3038', rocker: '#4F5866',
      hardware: '#B8C4D0', gasket: '#232830', backBox: '#333942',
      led: '#00E5FF', glass: '#8FD3F4'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_matte;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const smoothVal = roleProfile.smoothness || 2.35;
  const gangPitch = 0.112 * S;
  const plateW = (0.132 + gangCount * 0.112) * S;
  const plateH = 0.280 * S;
  const plateD = 0.024 * S;
  const plateRecessD = 0.012 * S;
  const gasketD = 0.010 * S;
  const backBoxW = plateW - 0.056 * S;
  const backBoxH = plateH - 0.056 * S;
  const backBoxD = 0.036 * S;
  const plateCenterZ = 0.016 * S;
  const plateFrontZ = plateCenterZ + plateD * 0.5;
  const plateRecessZ = plateFrontZ - plateRecessD;
  const bezelW = 0.088 * S;
  const bezelH = 0.152 * S;
  const bezelD = 0.020 * S;
  const rockerW = 0.058 * S;
  const rockerH = 0.116 * S;
  const rockerPivotZ = plateRecessZ + 0.010 * S;
  const screwOffsetX = plateW * 0.5 - 0.026 * S;
  const coverW = gangCount * gangPitch + 0.026 * S;
  const coverH = bezelH + 0.044 * S;
  const coverD = 0.048 * S;
  const coverHingeY = coverH * 0.5 + 0.008 * S;

  const L = strictLayout({
    S, smoothVal, gangCount, gangPitch,
    plateW, plateH, plateD, plateRecessD, gasketD,
    backBoxW, backBoxH, backBoxD,
    plateCenterZ, plateFrontZ, plateRecessZ,
    bezelW, bezelH, bezelD,
    rockerW, rockerH, rockerPivotZ,
    screwOffsetX, coverW, coverH, coverD, coverHingeY
  });

  const matPlate = makeMat('mat_switch_plate', 'primary_surface', {
    color: pal.plate, roughness: pal.plateRough, metalness: pal.plateMetal,
    hdrMetalness: pal.plateMetal > 0.3 ? 0.88 : 0.12,
    weathering: roleProfile.weatheringPreset
  });
  const matBezel = makeMat('mat_switch_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.52, metalness: 0.08
  });
  const matRocker = makeMat('mat_switch_rocker', 'primary_surface', {
    color: pal.rocker, roughness: 0.38, metalness: 0.04
  });
  const matHardware = makeMat('mat_switch_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGasket = makeMat('mat_switch_gasket', 'secondary_trim', {
    color: pal.gasket, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBackBox = makeMat('mat_switch_backbox', 'secondary_trim', {
    color: pal.backBox, roughness: 0.74, metalness: 0.14
  });
  const matLed = makeMat('mat_switch_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : (switchOn ? 0.32 : 0.05),
    dayEmissive: ledHex, dayEmissiveIntensity: switchOn ? 0.32 : 0.05,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_switch_cover_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_matte;
    const lHex = rHex(applied.accentColor, p.led);
    const isOn = applied.switchOn !== undefined ? Boolean(applied.switchOn) : true;
    if (matByName.mat_switch_plate) {
      matByName.mat_switch_plate.color.set(p.plate);
      setBasePbr(matByName.mat_switch_plate, {
        roughness: p.plateRough,
        metalness: p.plateMetal,
        hdrMetalness: p.plateMetal > 0.3 ? 0.88 : 0.12
      });
    }
    if (matByName.mat_switch_bezel) matByName.mat_switch_bezel.color.set(p.bezel);
    if (matByName.mat_switch_rocker) matByName.mat_switch_rocker.color.set(p.rocker);
    if (matByName.mat_switch_hardware) matByName.mat_switch_hardware.color.set(p.hardware);
    if (matByName.mat_switch_gasket) matByName.mat_switch_gasket.color.set(p.gasket);
    if (matByName.mat_switch_backbox) matByName.mat_switch_backbox.color.set(p.backBox);
    if (matByName.mat_switch_cover_glass) matByName.mat_switch_cover_glass.color.set(p.glass);
    if (matByName.mat_switch_led) {
      matByName.mat_switch_led.color.set(lHex);
      setDayEmissive(matByName.mat_switch_led, lHex, isOn ? 0.32 : 0.05);
      setNightEmissive(matByName.mat_switch_led, lHex, 1.45);
    }
  });

  // Rear gasket & recessed electrical junction box (back_34 detail)
  const gasketGeo = makeRoundedBox(L.plateW - 0.016 * S, L.plateH - 0.016 * S, L.gasketD, 0.006 * S, 2, L.smoothVal);
  const gasketMesh = markNamedPart(makeMesh('switch_wall_gasket', gasketGeo, matGasket));
  gasketMesh.position.set(0, 0, 0.001 * S);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const backBoxGeo = makeRoundedBox(L.backBoxW, L.backBoxH, L.backBoxD, 0.008 * S, 2, L.smoothVal);
  const backBoxMesh = markNamedPart(makeMesh('switch_back_housing', backBoxGeo, matBackBox));
  backBoxMesh.position.set(0, 0, -L.backBoxD * 0.5 + 0.002 * S);
  animGroup.add(backBoxMesh);
  backBoxGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.012 * S, 0.004 * S, 2, 2.4));
  for (const [tag, sy] of [['top', 1], ['bot', -1]]) {
    const lug = makeMesh(`switch_back_lug_${tag}`, lugGeo, matHardware);
    lug.position.set(0, sy * (L.backBoxH * 0.5 + 0.004 * S), -0.008 * S);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const rKnockout = 0.018 * S;
  const knockoutGeo = makeLatheProfile([
    [0, 0],
    [rKnockout, 0],
    [rKnockout, 0.006 * S],
    [rKnockout * 0.72, 0.008 * S],
    [rKnockout * 0.55, 0.004 * S],
    [0, 0.004 * S]
  ], lodSeg(16, 10));
  for (const [ki, kx] of [[1, -L.backBoxW * 0.24], [2, L.backBoxW * 0.24]]) {
    const ko = makeMesh(`switch_back_knockout_${ki}`, knockoutGeo, matGasket);
    ko.rotation.x = -Math.PI * 0.5;
    ko.position.set(kx, -L.backBoxH * 0.22, -L.backBoxD + 0.002 * S);
    animGroup.add(ko);
  }
  knockoutGeo.dispose();

  // Primary faceplate with recessed central switch bay
  const plateBorderX = Math.max(0.036 * S, (L.plateW - L.gangCount * L.gangPitch) * 0.5);
  const plateGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.plateW, L.plateH, L.plateD, plateBorderX * 0.72, L.plateRecessD, 0.007 * S, { upAxis: '+z' })
  );
  const plateMesh = markNamedPart(makeMesh('switch_faceplate', plateGeo, matPlate));
  plateMesh.position.set(0, 0, L.plateCenterZ);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  // Outer perimeter decorative molding frame (proud by 6mm, inset from outer edge by 16mm)
  const trimGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.plateW - 0.016 * S, L.plateH - 0.016 * S, 0.010 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '+z', omitBack: true })
  );
  const trimMesh = markNamedPart(makeMesh('switch_outer_trim', trimGeo, matBezel));
  trimMesh.position.set(0, 0, L.plateFrontZ + 0.001 * S);
  animGroup.add(trimMesh);
  trimGeo.dispose();

  // Left & Right slotted mounting screws
  const rScrew = 0.011 * S;
  const screwGeo = makeLatheProfile([
    [0, -0.004 * S],
    [rScrew * 0.65, -0.004 * S],
    [rScrew, 0.001 * S],
    [rScrew * 0.92, 0.006 * S],
    [rScrew * 0.45, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(16, 10));
  const slotGeo = makeRoundedBox(rScrew * 1.45, 0.0028 * S, 0.003 * S, 0.0008 * S, 1, 2.2);

  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const screw = markNamedPart(makeMesh(`switch_screw_${sideTag}`, screwGeo, matHardware));
    screw.rotation.x = Math.PI * 0.5;
    screw.position.set(sx * L.screwOffsetX, 0, L.plateFrontZ);
    animGroup.add(screw);

    const slot = makeMesh(`switch_screw_slot_${sideTag}`, slotGeo, matGasket);
    slot.position.set(sx * L.screwOffsetX, 0, L.plateFrontZ + 0.0075 * S);
    slot.rotation.z = sx > 0 ? 0.35 : -0.25;
    animGroup.add(slot);
  }
  screwGeo.dispose();
  slotGeo.dispose();

  // Front top circuit label decal & rear electrical rating decal
  const matFrontDecal = makeCanvasDecal('mat_switch_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F3EDE2';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIGHTS', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('switch_front_label', plateMesh, matFrontDecal, [0.092 * S, 0.022 * S], {
    face: '+z',
    offsetUV: [0, L.plateH * 0.5 - 0.028 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_switch_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8E2D5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E333B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#232830';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('240V ~ 16A', w * 0.5, h * 0.38, w - 28);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('IP44 CERTIFIED', w * 0.5, h * 0.72, w - 28);
  }, { width: 256, height: 128, roughness: 0.65, metalness: 0.05 });
  mountSurfaceDecal('switch_back_spec_decal', backBoxMesh, matBackDecal, [L.backBoxW * 0.68, L.backBoxH * 0.32], {
    face: '-z',
    offsetUV: [0, L.backBoxH * 0.18],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Gang assemblies: recessed bezel + hinged rocker paddle + grip rib + pilot LED + pivot pin
  const bezelGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.bezelW, L.bezelH, L.bezelD, 0.011 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' })
  );
  const rockerProfile2D = [
    [-0.004 * S, L.rockerH * 0.46],
    [0.022 * S, L.rockerH * 0.50],
    [0.017 * S, 0],
    [0.022 * S, -L.rockerH * 0.50],
    [-0.004 * S, -L.rockerH * 0.46]
  ];
  const rockerGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(rockerProfile2D, L.rockerW, 0.004 * S, {
      axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
    })
  );
  const ribGeo = makeRoundedBox(L.rockerW * 0.66, 0.006 * S, 0.005 * S, 0.0018 * S, 2, 2.2);
  const ledGeo = makeRoundedBox(L.rockerW * 0.52, 0.007 * S, 0.005 * S, 0.0018 * S, 2, 2.2);
  const rPin = 0.0045 * S;
  const pinGeo = makeLatheProfile([
    [0, -L.rockerW * 0.56],
    [rPin, -L.rockerW * 0.56],
    [rPin, L.rockerW * 0.56],
    [0, L.rockerW * 0.56]
  ], lodSeg(10, 8));

  const rockerAngleX = switchOn ? -0.22 : 0.22;

  for (let i = 0; i < L.gangCount; i++) {
    const gangX = (i - (L.gangCount - 1) * 0.5) * L.gangPitch;
    const idx = i + 1;

    const bezel = markNamedPart(makeMesh(`switch_bezel_${idx}`, bezelGeo, matBezel));
    bezel.position.set(gangX, 0, L.plateRecessZ + L.bezelD * 0.5 - 0.002 * S);
    animGroup.add(bezel);

    const pin = makeMesh(`switch_hinge_pin_${idx}`, pinGeo, matHardware);
    pin.rotation.z = -Math.PI * 0.5;
    pin.position.set(gangX, 0, L.rockerPivotZ);
    animGroup.add(pin);

    const pivotName = i === 0 ? 'lever_pivot' : `lever_${idx}_pivot`;
    const swPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [gangX, 0, L.rockerPivotZ], {
      role: 'switch_rocker',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-18, 18] },
      defaultOpenRatio: switchOn ? 1.0 : 0.0
    }));
    const swOffset = makeOffsetGroup(swPivot, `lever_${idx}_offset`, { rot: [rockerAngleX, 0, 0] });

    const rocker = markNamedPart(makeMesh(`switch_rocker_${idx}`, rockerGeo, matRocker));
    swOffset.add(rocker);

    const rib = makeMesh(`switch_rocker_rib_${idx}`, ribGeo, matBezel);
    rib.position.set(0, -L.rockerH * 0.30, 0.021 * S);
    swOffset.add(rib);

    const led = makeMesh(`switch_led_bar_${idx}`, ledGeo, matLed, false);
    led.position.set(0, L.rockerH * 0.30, 0.021 * S);
    swOffset.add(led);
  }
  bezelGeo.dispose();
  rockerGeo.dispose();
  ribGeo.dispose();
  ledGeo.dispose();
  pinGeo.dispose();

  // Optional hinged translucent safety cover hood
  if (hasSafetyCover) {
    const rKnuckle = 0.008 * S;
    const knuckleGeo = makeLatheProfile([
      [0, -0.014 * S],
      [rKnuckle, -0.014 * S],
      [rKnuckle, 0.014 * S],
      [0, 0.014 * S]
    ], lodSeg(12, 8));
    const hingePinGeo = makeLatheProfile([
      [0, -L.coverW * 0.44],
      [rKnuckle * 0.55, -L.coverW * 0.44],
      [rKnuckle * 0.55, L.coverW * 0.44],
      [0, L.coverW * 0.44]
    ], lodSeg(12, 8));

    for (const [kTag, sx] of [['l', -1], ['r', 1]]) {
      const knuckle = makeMesh(`switch_cover_knuckle_${kTag}`, knuckleGeo, matHardware);
      knuckle.rotation.z = -Math.PI * 0.5;
      knuckle.position.set(sx * L.coverW * 0.34, L.coverHingeY, L.plateFrontZ + 0.006 * S);
      animGroup.add(knuckle);
    }
    const hingePin = makeMesh('switch_cover_hinge_pin', hingePinGeo, matHardware);
    hingePin.rotation.z = -Math.PI * 0.5;
    hingePin.position.set(0, L.coverHingeY, L.plateFrontZ + 0.006 * S);
    animGroup.add(hingePin);
    knuckleGeo.dispose();
    hingePinGeo.dispose();

    const coverPivot = markNamedPart(mountPivotAtLocal('cover_pivot', animGroup, [0, L.coverHingeY, L.plateFrontZ + 0.006 * S], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-110, 0] },
      defaultOpenRatio: switchOn ? 0.25 : 0.0
    }));
    const coverOffset = makeOffsetGroup(coverPivot, 'cover_open_offset', { rot: [switchOn ? -0.45 : 0, 0, 0] });

    const hoodGeo = makeRecessedPanel(L.coverW, L.coverH, L.coverD, 0.010 * S, L.coverD * 0.74, 0.005 * S, { upAxis: '-z' });
    const hoodMesh = markNamedPart(makeMesh('switch_safety_hood', hoodGeo, matGlass, false));
    hoodMesh.position.set(0, -L.coverH * 0.5 - 0.008 * S, L.coverD * 0.5);
    coverOffset.add(hoodMesh);
    hoodGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coverW * 0.56, 0.014 * S, 0.014 * S, 0.003 * S, 2, 2.2));
    const strapMesh = makeMesh('switch_cover_strap', strapGeo, matHardware);
    strapMesh.position.set(0, -0.004 * S, 0.008 * S);
    coverOffset.add(strapMesh);
    strapGeo.dispose();

    const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.012 * S, 0.016 * S, 0.003 * S, 2, 2.2));
    const tabMesh = makeMesh('switch_cover_latch_tab', tabGeo, matHardware);
    tabMesh.position.set(0, -L.coverH - 0.010 * S, L.coverD * 0.85);
    coverOffset.add(tabMesh);
    tabGeo.dispose();
  }

  addSocket('wall_mount', animGroup, [0, 0, -L.backBoxD], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.plateH * 0.5 + 0.02 * S, L.plateFrontZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.plateH * 0.5, L.plateCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_switch_plate',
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
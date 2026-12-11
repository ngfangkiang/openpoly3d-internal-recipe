// Asset: light_switch_plate | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Wall-mounted multi-gang interactive light switch plate with hinged rockers, toggles, dimmer & optional flip guard.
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
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_switch', 'night_indicator', 'customizable_colorway'],
  sceneTags: ['lighting', 'switch', 'electrical', 'wall_prop', 'interior', 'modern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall contact anchor flush at z=0 with +Z outward normal',
    top_stack: 'Upper faceplate ledge for small indicator tags or wiring conduit clips',
    slot_1: 'Front switch bay anchor for status VFX or interaction prompt signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_modern',
      options: ['ivory_modern', 'matte_obsidian', 'brushed_brass', 'retro_mint']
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
    switchStyle: {
      type: 'select',
      group: 'structure',
      default: 'rocker',
      options: ['rocker', 'toggle', 'dimmer_combo']
    },
    hasSafetyCover: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ivory Dual Rocker',
      values: { colorway: 'ivory_modern', accentColor: '', gangCount: 2, switchStyle: 'rocker', hasSafetyCover: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Obsidian Single Toggle',
      values: { colorway: 'matte_obsidian', accentColor: '', gangCount: 1, switchStyle: 'toggle', hasSafetyCover: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Brass 3-Gang Dimmer Guard',
      values: { colorway: 'brushed_brass', accentColor: '', gangCount: 3, switchStyle: 'dimmer_combo', hasSafetyCover: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Locator Switch',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', gangCount: 2, switchStyle: 'rocker', hasSafetyCover: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Mint Triple Toggle',
      values: { colorway: 'retro_mint', accentColor: '#FF9E2C', gangCount: 3, switchStyle: 'toggle', hasSafetyCover: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wall_power_outlet',
    'modern_wall_sconce',
    'smart_thermostat_panel',
    'industrial_breaker_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_modern', 'matte_obsidian', 'brushed_brass', 'retro_mint'], 'ivory_modern');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gangCount = clampInt(options.gangCount, 1, 3, 2);
  const switchStyle = pick(options.switchStyle, ['rocker', 'toggle', 'dimmer_combo'], 'rocker');
  const hasSafetyCover = Boolean(options.hasSafetyCover);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, gangCount, switchStyle, hasSafetyCover, nightMode, scale: scaleVal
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
    ivory_modern:   { plate: '#F2ECE1', bezel: '#DDD5C7', rocker: '#FAF6EE', metal: '#B8C4D0', rubber: '#2F3540', led: '#00E5FF', plateRough: 0.42, plateMetal: 0.04 },
    matte_obsidian: { plate: '#2E333B', bezel: '#232830', rocker: '#3A414A', metal: '#9AA6B4', rubber: '#1C2026', led: '#00E5FF', plateRough: 0.50, plateMetal: 0.08 },
    brushed_brass:  { plate: '#C89B4B', bezel: '#8F6A2E', rocker: '#3A414A', metal: '#E0B866', rubber: '#2B2825', led: '#FF9E2C', plateRough: 0.28, plateMetal: 0.56 },
    retro_mint:     { plate: '#8BC7B3', bezel: '#6AA894', rocker: '#FFF6E5', metal: '#D4A24C', rubber: '#333A38', led: '#FF9E2C', plateRough: 0.44, plateMetal: 0.04 }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_modern;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const gangPitch = 0.076 * S;
  const plateW = (0.084 + gangCount * 0.076) * S;
  const plateH = 0.240 * S;
  const gasketD = 0.008 * S;
  const plateD = 0.024 * S;
  const plateCenterZ = gasketD - 0.002 * S + plateD * 0.5;
  const plateFrontZ = plateCenterZ + plateD * 0.5;
  const bezelW = plateW - 0.036 * S;
  const bezelH = 0.146 * S;
  const bezelD = 0.018 * S;
  const bezelRecess = 0.006 * S;
  const bezelCenterZ = plateFrontZ + 0.003 * S;
  const bezelFrontZ = bezelCenterZ + bezelD * 0.5;
  const recessFloorZ = bezelFrontZ - bezelRecess;
  const wellW = 0.058 * S;
  const wellH = 0.112 * S;
  const wellD = 0.016 * S;
  const wellRecess = 0.005 * S;
  const wellCenterZ = recessFloorZ + 0.003 * S;
  const wellFrontZ = wellCenterZ + wellD * 0.5;
  const wellFloorZ = wellFrontZ - wellRecess;
  const rScrew = 0.0095 * S;
  const rKnob = 0.023 * S;
  const rHinge = 0.0075 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, gangCount, hasSafetyCover, gangPitch,
    plateW, plateH, gasketD, plateD, plateCenterZ, plateFrontZ,
    bezelW, bezelH, bezelD, bezelRecess, bezelCenterZ, bezelFrontZ, recessFloorZ,
    wellW, wellH, wellD, wellRecess, wellCenterZ, wellFrontZ, wellFloorZ,
    rScrew, rKnob, rHinge, smooth
  });

  const matPlate = makeMat('mat_switch_plate', 'primary_surface', {
    color: pal.plate, roughness: pal.plateRough, metalness: pal.plateMetal,
    hdrMetalness: pal.plateMetal > 0.3 ? 0.88 : 0.08,
    microKind: 'panel_lines', normalScale: 0.18
  });
  const matBezel = makeMat('mat_switch_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.56, metalness: 0.08,
    microKind: 'panel_lines', normalScale: 0.22
  });
  const matRocker = makeMat('mat_switch_rocker', 'primary_surface', {
    color: pal.rocker, roughness: 0.36, metalness: 0.05
  });
  const matMetal = makeMat('mat_switch_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'knurled_grip', normalScale: 0.20
  });
  const matRubber = makeMat('mat_switch_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microKind: 'rubber', normalScale: 0.35
  });
  const matGlass = makeMat('mat_switch_glass', 'glass_clear', {
    color: '#CBEAF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_switch_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_modern;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_switch_plate) {
      matByName.mat_switch_plate.color.set(p.plate);
      setBasePbr(matByName.mat_switch_plate, {
        roughness: p.plateRough,
        metalness: p.plateMetal,
        hdrMetalness: p.plateMetal > 0.3 ? 0.88 : 0.08
      });
    }
    if (matByName.mat_switch_bezel) matByName.mat_switch_bezel.color.set(p.bezel);
    if (matByName.mat_switch_rocker) matByName.mat_switch_rocker.color.set(p.rocker);
    if (matByName.mat_switch_metal) matByName.mat_switch_metal.color.set(p.metal);
    if (matByName.mat_switch_rubber) matByName.mat_switch_rubber.color.set(p.rubber);
    if (matByName.mat_switch_led) {
      matByName.mat_switch_led.color.set(lHex);
      setDayEmissive(matByName.mat_switch_led, lHex, 0.16);
      setNightEmissive(matByName.mat_switch_led, lHex, 1.45);
    }
  });

  // 1. Rear wall gasket & back-view junction details (back_34 polish, flush at z=0)
  const gasketGeo = makeRecessedPanel(
    L.plateW - 0.010 * S, L.plateH - 0.010 * S, L.gasketD,
    0.014 * S, 0.004 * S, 0.002 * S, { upAxis: '-z' }
  );
  const gasketMesh = markNamedPart(makeMesh('wall_gasket', gasketGeo, matRubber));
  gasketMesh.position.set(0, 0, L.gasketD * 0.5);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const rearEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.003 * S, 0.002 * S, 1, 2.4));
  for (const [tag, sy] of [['t', 1], ['b', -1]]) {
    const ear = makeMesh(`rear_mount_ear_${tag}`, rearEarGeo, matMetal);
    ear.position.set(0, sy * (L.plateH * 0.5 - 0.028 * S), 0.0035 * S);
    animGroup.add(ear);
  }
  rearEarGeo.dispose();

  const rearTermGeo = makeRoundedBox(L.plateW * 0.52, L.plateH * 0.42, 0.003 * S, 0.002 * S, 1, 2.4);
  const rearTerm = makeMesh('rear_terminal_block', rearTermGeo, matBezel);
  rearTerm.position.set(0, 0, 0.0032 * S);
  animGroup.add(rearTerm);
  rearTermGeo.dispose();

  // 2. Primary chamfered faceplate & inner architectural bezel
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.011 * S, 2, L.smooth));
  const plateMesh = markNamedPart(makeMesh('switch_faceplate', plateGeo, matPlate));
  plateMesh.position.set(0, 0, L.plateCenterZ);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.bezelW, L.bezelH, L.bezelD,
    0.012 * S, L.bezelRecess, 0.004 * S, { upAxis: '+z' }
  ));
  const bezelMesh = markNamedPart(makeMesh('plate_inner_bezel', bezelGeo, matBezel));
  bezelMesh.position.set(0, 0, L.bezelCenterZ);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bezelW - 0.008 * S, 0.005 * S, 0.006 * S, 0.0018 * S, 1, 2.4));
  for (const [tag, sy] of [['top', 1], ['bot', -1]]) {
    const bar = makeMesh(`plate_trim_${tag}`, trimBarGeo, matMetal);
    bar.position.set(0, sy * (L.bezelH * 0.5 + 0.007 * S), L.plateFrontZ + 0.002 * S);
    animGroup.add(bar);
  }
  trimBarGeo.dispose();

  // 3. Four corner slotted mounting screws
  const screwHeadGeo = makeLatheProfile([
    [0, 0], [L.rScrew * 0.92, 0], [L.rScrew, 0.0018 * S],
    [L.rScrew * 0.78, 0.0042 * S], [0, 0.0048 * S]
  ], 12);
  const screwSlotGeo = makeRoundedBox(L.rScrew * 1.45, 0.0024 * S, 0.0022 * S, 0.0006 * S, 1, 2.2);
  const screwX = L.plateW * 0.5 - 0.020 * S;
  const screwY = L.plateH * 0.5 - 0.020 * S;
  for (const [tx, sx] of [['l', -1], ['r', 1]]) {
    for (const [ty, sy] of [['t', 1], ['b', -1]]) {
      const sHead = makeMesh(`corner_screw_${ty}${tx}`, screwHeadGeo, matMetal);
      sHead.rotation.x = Math.PI * 0.5;
      sHead.position.set(sx * screwX, sy * screwY, L.plateFrontZ - 0.001 * S);
      animGroup.add(sHead);

      const sSlot = makeMesh(`corner_screw_slot_${ty}${tx}`, screwSlotGeo, matRubber, false);
      sSlot.position.set(sx * screwX, sy * screwY, L.plateFrontZ + 0.0042 * S);
      sSlot.rotation.z = (rand() - 0.5) * 0.35;
      animGroup.add(sSlot);
    }
  }
  screwHeadGeo.dispose();
  screwSlotGeo.dispose();

  // 4. Engraved top circuit label decal & bottom night-locator LED strip
  const matLabelDecal = makeCanvasDecal('mat_switch_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8A252';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const labelTxt = gangCount === 1 ? 'MAIN LIGHT' : (gangCount === 2 ? 'ROOM · HALL' : 'ZONE 1 · 2 · 3');
    ctx2d.fillText(labelTxt, w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.38, metalness: 0.24 });

  mountSurfaceDecal('plate_label_decal', plateMesh, matLabelDecal, [0.068 * S, 0.019 * S], {
    face: '+z',
    offsetUV: [0, L.plateH * 0.5 - 0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const locHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.015 * S, 0.008 * S, 0.003 * S, 1, 2.4));
  const locHousing = markNamedPart(makeMesh('night_locator_housing', locHousingGeo, matRubber));
  locHousing.position.set(0, -(L.plateH * 0.5 - 0.022 * S), L.plateFrontZ + 0.001 * S);
  animGroup.add(locHousing);
  locHousingGeo.dispose();

  const locBarGeo = makeRoundedBox(0.056 * S, 0.007 * S, 0.005 * S, 0.002 * S, 1, 2.2);
  const locBar = markNamedPart(makeMesh('night_locator_bar', locBarGeo, matEmissive, false));
  locBar.position.set(0, -(L.plateH * 0.5 - 0.022 * S), L.plateFrontZ + 0.0052 * S);
  animGroup.add(locBar);
  locBarGeo.dispose();

  // 5. Per-gang switch bays, hinged levers/rockers, and optional rotary dimmer
  const wellGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.wellW, L.wellH, L.wellD,
    0.007 * S, L.wellRecess, 0.0025 * S, { upAxis: '+z' }
  ));

  const rockerProfile = [
    [-0.006 * S, -0.044 * S],
    [0.012 * S, -0.042 * S],
    [0.016 * S, 0.0],
    [0.011 * S, 0.042 * S],
    [-0.006 * S, 0.044 * S]
  ];
  const rockerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rockerProfile, 0.038 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
  }));
  const rockerRibGeo = makeRoundedBox(0.024 * S, 0.0032 * S, 0.0032 * S, 0.001 * S, 1, 2.2);
  const ledPipGeo = makeRoundedBox(0.014 * S, 0.0045 * S, 0.003 * S, 0.001 * S, 1, 2.2);

  const hexPts = [];
  for (let h = 0; h < 6; h++) {
    const ang = (h / 6) * Math.PI * 2;
    hexPts.push([Math.cos(ang) * 0.014 * S, Math.sin(ang) * 0.014 * S]);
  }
  const hexNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.008 * S, 0.0016 * S, {
    axis: 'z', cornerRadius: 0.0015 * S, bevelSegments: 1
  }));
  const collarGeo = makeLatheProfile([
    [0, 0], [0.0095 * S, 0], [0.0095 * S, 0.007 * S], [0.0075 * S, 0.009 * S], [0, 0.009 * S]
  ], 12);
  const batGeo = makeLatheProfile([
    [0, -0.005 * S], [0.0048 * S, -0.005 * S], [0.0042 * S, 0.008 * S],
    [0.0072 * S, 0.026 * S], [0.0062 * S, 0.033 * S], [0, 0.035 * S]
  ], 12);

  const matDimmerDecal = switchStyle === 'dimmer_combo' ? makeCanvasDecal('mat_dimmer_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B313A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E0B866';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, Math.PI * 0.78, Math.PI * 2.22);
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - w * 0.28, 7, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.30, metalness: 0.35 }) : null;

  for (let i = 0; i < L.gangCount; i++) {
    const slotX = (i - (L.gangCount - 1) * 0.5) * L.gangPitch;
    const idx = i + 1;

    const wellMesh = markNamedPart(makeMesh(`switch_well_${idx}`, wellGeo, matBezel));
    wellMesh.position.set(slotX, 0, L.wellCenterZ);
    animGroup.add(wellMesh);

    const isDimmerSlot = switchStyle === 'dimmer_combo' && L.gangCount >= 2 && i === L.gangCount - 1;
    if (isDimmerSlot) {
      const dimmerRingGeo = makeLatheProfile([
        [0, 0], [L.rKnob * 1.18, 0], [L.rKnob * 1.18, 0.006 * S], [L.rKnob * 0.96, 0.009 * S], [0, 0.009 * S]
      ], 16);
      const dimmerRing = makeMesh(`dimmer_bezel_${idx}`, dimmerRingGeo, matRubber);
      dimmerRing.rotation.x = Math.PI * 0.5;
      dimmerRing.position.set(slotX, 0, L.wellFloorZ - 0.001 * S);
      animGroup.add(dimmerRing);
      dimmerRingGeo.dispose();

      const dimmerPivot = markNamedPart(mountPivotAtLocal('dimmer_pivot', animGroup, [slotX, 0, L.wellFloorZ + 0.008 * S], {
        role: 'rotary_dimmer',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-135, 135] }
      }));
      const dimmerOffset = makeOffsetGroup(dimmerPivot, 'dimmer_offset', { rot: [0, 0, -0.45] });

      const knobGeo = makeLatheProfile([
        [0, -0.004 * S], [L.rKnob * 0.96, -0.004 * S], [L.rKnob, 0.002 * S],
        [L.rKnob * 0.98, 0.020 * S], [L.rKnob * 0.84, 0.025 * S], [0, 0.025 * S]
      ], 16);
      const knobMesh = markNamedPart(makeMesh(`dimmer_knob_${idx}`, knobGeo, matMetal));
      knobMesh.rotation.x = Math.PI * 0.5;
      dimmerOffset.add(knobMesh);
      knobGeo.dispose();

      const pointerGeo = makeRoundedBox(0.0042 * S, L.rKnob * 0.72, 0.004 * S, 0.0012 * S, 1, 2.2);
      const pointer = makeMesh(`dimmer_pointer_${idx}`, pointerGeo, matEmissive, false);
      pointer.position.set(0, L.rKnob * 0.34, 0.026 * S);
      dimmerOffset.add(pointer);
      pointerGeo.dispose();

      if (matDimmerDecal) {
        mountSurfaceDecal(`dimmer_dial_decal_${idx}`, knobMesh, matDimmerDecal, [L.rKnob * 1.48, L.rKnob * 1.48], {
          face: '+z',
          shape: 'circle',
          surfaceOffset: 0.0045 * S,
          parent: dimmerOffset
        });
      }
      continue;
    }

    const pivotName = i === 0 ? 'lever_pivot' : `lever_${idx}_pivot`;
    const isSwitchOn = (i % 2 === 0);
    const leverPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [slotX, 0, L.wellFloorZ + 0.003 * S], {
      role: 'switch_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-22, 22] },
      defaultOpenRatio: isSwitchOn ? 1 : 0
    }));

    if (switchStyle === 'toggle') {
      const hexNut = makeMesh(`toggle_hex_nut_${idx}`, hexNutGeo, matMetal);
      hexNut.position.set(slotX, 0, L.wellFloorZ + 0.003 * S);
      animGroup.add(hexNut);

      const collar = makeMesh(`toggle_collar_${idx}`, collarGeo, matMetal);
      collar.rotation.x = Math.PI * 0.5;
      collar.position.set(slotX, 0, L.wellFloorZ + 0.006 * S);
      animGroup.add(collar);

      const leverOffset = makeOffsetGroup(leverPivot, `lever_${idx}_offset`, { rot: [isSwitchOn ? -0.30 : 0.30, 0, 0] });
      const bat = markNamedPart(makeMesh(`toggle_bat_${idx}`, batGeo, matMetal));
      bat.rotation.x = Math.PI * 0.5;
      bat.position.set(0, 0, 0.008 * S);
      leverOffset.add(bat);

      const pip = makeMesh(`switch_led_${idx}`, ledPipGeo, matEmissive, false);
      pip.position.set(slotX, 0.036 * S, L.wellFloorZ + 0.003 * S);
      animGroup.add(pip);
    } else {
      const leverOffset = makeOffsetGroup(leverPivot, `lever_${idx}_offset`, { rot: [isSwitchOn ? -0.18 : 0.18, 0, 0] });
      const rocker = markNamedPart(makeMesh(`rocker_paddle_${idx}`, rockerGeo, matRocker));
      leverOffset.add(rocker);

      const rib = makeMesh(`rocker_rib_${idx}`, rockerRibGeo, matMetal);
      rib.position.set(0, 0.028 * S, 0.0155 * S);
      leverOffset.add(rib);

      const pip = makeMesh(`switch_led_${idx}`, ledPipGeo, matEmissive, false);
      pip.position.set(0, -0.028 * S, 0.0155 * S);
      leverOffset.add(pip);

      if (switchStyle === 'dimmer_combo' && L.gangCount === 1) {
        const sliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.014 * S, 0.009 * S, 0.002 * S, 1, 2.2));
        const slider = makeMesh('single_dimmer_slider', sliderGeo, matMetal);
        slider.position.set(0.018 * S, 0.010 * S, 0.014 * S);
        leverOffset.add(slider);
        sliderGeo.dispose();
      }
    }
  }

  wellGeo.dispose();
  rockerGeo.dispose();
  rockerRibGeo.dispose();
  ledPipGeo.dispose();
  hexNutGeo.dispose();
  collarGeo.dispose();
  batGeo.dispose();

  // 6. Optional hinged clear safety flip-cover
  if (L.hasSafetyCover) {
    const coverW = L.bezelW + 0.008 * S;
    const coverH = L.bezelH + 0.010 * S;
    const coverD = 0.028 * S;
    const hingeY = coverH * 0.5 + 0.004 * S;
    const hingeZ = L.plateFrontZ + 0.006 * S;

    const knuckleGeo = makeLatheProfile([
      [0, -0.012 * S], [L.rHinge, -0.012 * S], [L.rHinge, 0.012 * S], [0, 0.012 * S]
    ], 10);
    for (const [kTag, sx] of [['l', -1], ['r', 1]]) {
      const knuckle = makeMesh(`guard_hinge_knuckle_${kTag}`, knuckleGeo, matMetal);
      knuckle.rotation.z = Math.PI * 0.5;
      knuckle.position.set(sx * (coverW * 0.30), hingeY, hingeZ - 0.003 * S);
      animGroup.add(knuckle);
    }
    knuckleGeo.dispose();

    const guardPivot = markNamedPart(mountPivotAtLocal('guard_pivot', animGroup, [0, hingeY, hingeZ], {
      role: 'cover_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-105, 0] },
      defaultOpenRatio: 0.22
    }));
    const guardOffset = makeOffsetGroup(guardPivot, 'guard_open_offset', { rot: [-0.26, 0, 0] });

    const rimT = 0.008 * S;
    const topRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(coverW, rimT, coverD, 0.002 * S, 1, 2.4));
    const sideRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimT, coverH - rimT * 2, coverD, 0.002 * S, 1, 2.4));
    const topRim = makeMesh('guard_rim_top', topRimGeo, matMetal);
    topRim.position.set(0, -rimT * 0.5, coverD * 0.5);
    guardOffset.add(topRim);

    const botRim = makeMesh('guard_rim_bot', topRimGeo, matMetal);
    botRim.position.set(0, -(coverH - rimT * 0.5), coverD * 0.5);
    guardOffset.add(botRim);

    for (const [sTag, sx] of [['l', -1], ['r', 1]]) {
      const sRim = makeMesh(`guard_rim_${sTag}`, sideRimGeo, matMetal);
      sRim.position.set(sx * (coverW * 0.5 - rimT * 0.5), -coverH * 0.5, coverD * 0.5);
      guardOffset.add(sRim);
    }
    topRimGeo.dispose();
    sideRimGeo.dispose();

    const glassGeo = makeRoundedBox(coverW - rimT * 1.6, coverH - rimT * 1.6, 0.004 * S, 0.0015 * S, 1, 2.2);
    const glassPane = markNamedPart(makeMesh('guard_glass_pane', glassGeo, matGlass, false));
    glassPane.position.set(0, -coverH * 0.5, coverD - 0.003 * S);
    guardOffset.add(glassPane);
    glassGeo.dispose();

    const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.4));
    const liftTab = makeMesh('guard_lift_tab', tabGeo, matMetal);
    liftTab.position.set(0, -(coverH + 0.002 * S), coverD + 0.003 * S);
    guardOffset.add(liftTab);
    tabGeo.dispose();
  }

  // 7. Strongly-bound sockets & physics collider
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [0, L.plateH * 0.5, L.plateCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, 0, L.wellFrontZ + 0.016 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_light_switch_plate',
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
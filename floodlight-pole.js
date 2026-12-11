// Asset: floodlight_pole | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'floodlight_pole',
  name: 'Floodlight Pole',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'light_source', 'night_illuminated', 'tiltable_head', 'customizable_colorway'],
  sceneTags: ['lighting', 'floodlight', 'pole', 'lamp', 'industrial', 'stadium', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    light_beam_1: 'Forward-facing floodlight emitter origin mounted on the tilting lamp head array',
    top_stack: 'Top mast finial cap for mounting warning beacons, cameras, or weather sensors',
    wall_mount: 'Lower mast service junction port for attaching cables, conduits, or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_steel',
      options: ['galvanized_steel', 'hazard_yellow', 'stadium_dark']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.6,
      max: 4.2,
      step: 0.2
    },
    lampCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 4,
      step: 1
    },
    hasControlBox: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltDeg: {
      type: 'number',
      group: 'state',
      default: 20,
      min: 0,
      max: 45,
      step: 5
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Galvanized Twin Floodlight',
      values: { colorway: 'galvanized_steel', accentColor: '', poleHeight: 3.6, lampCount: 2, hasControlBox: true, tiltDeg: 20, nightMode: false }
    },
    compact_min: {
      label: 'Compact Single Yard Light',
      values: { colorway: 'stadium_dark', accentColor: '', poleHeight: 2.6, lampCount: 1, hasControlBox: false, tiltDeg: 15, nightMode: false }
    },
    grand_max: {
      label: 'Grand Quad Worksite Tower',
      values: { colorway: 'hazard_yellow', accentColor: '', poleHeight: 4.2, lampCount: 4, hasControlBox: true, tiltDeg: 25, nightMode: false }
    },
    night_or_state: {
      label: 'Night Stadium Triple Array',
      values: { colorway: 'stadium_dark', accentColor: '#FFF0C8', poleHeight: 3.6, lampCount: 3, hasControlBox: true, tiltDeg: 30, nightMode: true }
    },
    alt_silhouette: {
      label: 'Hazard Dual Mast (Clean)',
      values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', poleHeight: 3.2, lampCount: 2, hasControlBox: false, tiltDeg: 35, nightMode: false }
    }
  },
  relatedAssets: [
    'portable_work_light',
    'industrial_street_lamp',
    'diesel_power_generator',
    'warning_beacon_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_steel', 'hazard_yellow', 'stadium_dark'], 'galvanized_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.6, 4.2, 3.6);
  const lampCount = clampInt(options.lampCount, 1, 4, 2);
  const hasControlBox = options.hasControlBox !== undefined ? Boolean(options.hasControlBox) : true;
  const tiltDeg = clamp(options.tiltDeg, 0, 45, 20);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, poleHeight, lampCount, hasControlBox, tiltDeg, nightMode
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
    galvanized_steel: {
      concrete: '#828890',
      pole: '#A9B6C4',
      housing: '#4A535E',
      iron: '#343B44',
      accentTrim: '#D4A24C',
      beam: '#FFF4D4'
    },
    hazard_yellow: {
      concrete: '#7D828A',
      pole: '#E5A823',
      housing: '#383F49',
      iron: '#2B313A',
      accentTrim: '#D95D2B',
      beam: '#FFF0C2'
    },
    stadium_dark: {
      concrete: '#70767F',
      pole: '#3D4550',
      housing: '#2D343E',
      iron: '#242A32',
      accentTrim: '#5C9CE6',
      beam: '#E8F6FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
  const beamHex = resolveHex(accentColor, pal.beam);

  const plinthH = 0.24;
  const rPlinthBot = 0.26;
  const rPlinthTop = 0.21;
  const plateW = 0.34;
  const plateH = 0.032;
  const rPoleBot = 0.082;
  const rPoleTop = 0.052;
  const poleBotY = plinthH + plateH - 0.012;
  const poleTopY = poleHeight - 0.14;
  const crossbarY = poleTopY - 0.12;
  const lampW = 0.34;
  const lampH = 0.24;
  const lampD = 0.15;
  const lampGap = 0.08;
  const crossbarW = Math.max(0.46, lampCount * lampW + Math.max(0, lampCount - 1) * lampGap + 0.18);
  const crossbarH = 0.072;
  const crossbarD = 0.076;
  const headPivotY = crossbarY + crossbarH * 0.5 + 0.16;
  const headPivotZ = 0.045;
  const boxY = Math.min(1.28, poleHeight * 0.38);
  const boxW = 0.24;
  const boxH = 0.34;
  const boxD = 0.15;
  const rConduit = 0.016;
  const rKnob = 0.024;
  const tiltRad = THREE.MathUtils.degToRad(tiltDeg);

  const L = strictLayout({
    plinthH, rPlinthBot, rPlinthTop, plateW, plateH,
    rPoleBot, rPoleTop, poleBotY, poleTopY,
    crossbarY, crossbarW, crossbarH, crossbarD,
    lampW, lampH, lampD, lampGap,
    headPivotY, headPivotZ,
    boxY, boxW, boxH, boxD,
    rConduit, rKnob, tiltRad,
    poleHeight, lampCount
  });

  const matConcrete = makeMat('mat_concrete_plinth', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matPole = makeMat('mat_pole_steel', 'primary_surface', {
    color: pal.pole,
    roughness: 0.32,
    metalness: 0.52,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matHousing = makeMat('mat_housing_trim', 'secondary_trim', {
    color: pal.housing,
    roughness: 0.38,
    metalness: 0.44,
    hdrMetalness: 0.80,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matIron = makeMat('mat_hardware_dark', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_brass_fastener', 'metal_hardware', {
    color: pal.accentTrim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matLedCore = makeMat('mat_led_core', 'emissive_core', {
    color: '#FFFDF6',
    roughness: 0.14,
    metalness: 0.10,
    emissive: beamHex,
    emissiveIntensity: nightMode ? 1.85 : 0.14,
    dayEmissive: beamHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: beamHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_status_led', 'emissive_core', {
    color: '#3FB950',
    roughness: 0.14,
    metalness: 0.10,
    emissive: '#3FB950',
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: '#3FB950',
    dayEmissiveIntensity: 0.22,
    nightEmissive: '#3FB950',
    nightEmissiveIntensity: 1.45
  });
  const matLensGlass = makeMat('mat_lens_glass', 'glass_clear', {
    color: '#DDF2FF',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 4
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
    const bHex = rHex(applied.accentColor, p.beam);
    if (matByName.mat_concrete_plinth) matByName.mat_concrete_plinth.color.set(p.concrete);
    if (matByName.mat_pole_steel) matByName.mat_pole_steel.color.set(p.pole);
    if (matByName.mat_housing_trim) matByName.mat_housing_trim.color.set(p.housing);
    if (matByName.mat_hardware_dark) matByName.mat_hardware_dark.color.set(p.iron);
    if (matByName.mat_brass_fastener) matByName.mat_brass_fastener.color.set(p.accentTrim);
    if (matByName.mat_led_core) {
      setDayEmissive(matByName.mat_led_core, bHex, 0.14);
      setNightEmissive(matByName.mat_led_core, bHex, 1.85);
    }
    if (matByName.mat_status_led) {
      setDayEmissive(matByName.mat_status_led, '#3FB950', 0.22);
      setNightEmissive(matByName.mat_status_led, '#3FB950', 1.45);
    }
  });

  // 1. Concrete Foundation Plinth + Steel Anchor Baseplate + Gussets + Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH * 0.22],
    [L.rPlinthBot - 0.018, L.plinthH * 0.78],
    [L.rPlinthTop, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateW, 0.010, 2, 2.4));
  const basePlate = markNamedPart(makeMesh('steel_baseplate', basePlateGeo, matIron));
  basePlate.position.set(0, L.plinthH + L.plateH * 0.5 - 0.004, 0);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.095, 0], [0.018, 0.19], [0, 0.19]],
    0.020, 0.004, { axis: 'z', cornerRadius: 0.005, bevelSegments: 1 }
  ));
  for (let gIdx = 0; gIdx < 4; gIdx++) {
    const ang = gIdx * (Math.PI * 0.5);
    const gusset = makeMesh(`base_gusset_${gIdx + 1}`, gussetGeo, matPole);
    gusset.rotation.y = ang;
    gusset.position.set(
      Math.cos(ang) * (L.rPoleBot - 0.016),
      L.plinthH + L.plateH - 0.008,
      -Math.sin(ang) * (L.rPoleBot - 0.016)
    );
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [0.022, 0], [0.022, 0.008], [0.016, 0.008], [0.016, 0.028], [0.011, 0.036], [0, 0.036]
  ], 6);
  const boltOff = L.plateW * 0.5 - 0.044;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matAccent);
      bolt.position.set(sx * boltOff, L.plinthH + L.plateH - 0.006, sz * boltOff);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Tapered Structural Mast + Mid Collar + Rear Service Hatch + Top Photocell Cap
  const midCollarY = L.poleBotY + (L.poleTopY - L.poleBotY) * 0.44;
  const rPoleMid = THREE.MathUtils.lerp(L.rPoleBot, L.rPoleTop, 0.44);
  const mastGeo = makeLatheProfile([
    [0, L.poleBotY],
    [L.rPoleBot, L.poleBotY],
    [rPoleMid + 0.006, midCollarY - 0.025],
    [rPoleMid + 0.018, midCollarY - 0.018],
    [rPoleMid + 0.018, midCollarY + 0.026],
    [rPoleMid, midCollarY + 0.032],
    [L.rPoleTop, L.poleTopY],
    [0, L.poleTopY]
  ], lodSeg(12, 8));
  const mastMesh = markNamedPart(makeMesh('tapered_mast', mastGeo, matPole));
  animGroup.add(mastMesh);
  mastGeo.dispose();

  // Rear maintenance hatch on -Z lower mast (back_34 detail)
  const hatchY = L.poleBotY + 0.46;
  const rHatchPole = THREE.MathUtils.lerp(L.rPoleBot, L.rPoleTop, 0.46 / (L.poleTopY - L.poleBotY));
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.24, 0.026, 0.007, 1, 2.5));
  const hatchMesh = markNamedPart(makeMesh('rear_access_hatch', hatchGeo, matHousing));
  hatchMesh.position.set(0, hatchY, -(rHatchPole + 0.004));
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const hatchBoltGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.016, 6);
  for (const [hbIdx, hy] of [[1, hatchY + 0.082], [2, hatchY - 0.082]]) {
    const hb = makeMesh(`hatch_bolt_${hbIdx}`, hatchBoltGeo, matAccent);
    hb.rotation.x = Math.PI * 0.5;
    hb.position.set(0, hy, -(rHatchPole + 0.018));
    animGroup.add(hb);
  }
  hatchBoltGeo.dispose();

  // Top mast cap + daylight photocell dome (top_down detail)
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.poleTopY - 0.012],
    [L.rPoleTop + 0.016, L.poleTopY - 0.012],
    [L.rPoleTop + 0.018, L.poleTopY + 0.026],
    [L.rPoleTop * 0.72, L.poleTopY + 0.044],
    [L.rPoleTop * 0.56, L.poleTopY + 0.044],
    [L.rPoleTop * 0.56, L.poleTopY + 0.095],
    [L.rPoleTop * 0.44, L.poleTopY + 0.125],
    [0, L.poleTopY + 0.132]
  ], lodSeg(12, 8)));
  const capMesh = markNamedPart(makeMesh('mast_top_finial', capGeo, matIron));
  animGroup.add(capMesh);
  capGeo.dispose();

  // 3. Optional Macro-Asymmetric Weatherproof Electrical Control Box + Armored Conduit
  if (hasControlBox) {
    const rBoxPole = THREE.MathUtils.lerp(L.rPoleBot, L.rPoleTop, (L.boxY - L.poleBotY) / (L.poleTopY - L.poleBotY));
    const boxX = rBoxPole + L.boxW * 0.5 + 0.022;

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(rBoxPole * 2 + 0.048, 0.028, rBoxPole * 2 + 0.024, 0.007, 1, 2.4));
    for (const [sIdx, sy] of [[1, L.boxY + L.boxH * 0.34], [2, L.boxY - L.boxH * 0.34]]) {
      const strap = makeMesh(`control_box_strap_${sIdx}`, strapGeo, matIron);
      strap.position.set(0.016, sy, 0);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    const boxBodyGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.022, 0.024, 0.008, { upAxis: '+z' });
    const boxBody = markNamedPart(makeMesh('electrical_control_box', boxBodyGeo, matHousing));
    boxBody.position.set(boxX, L.boxY, 0);
    animGroup.add(boxBody);
    boxBodyGeo.dispose();

    const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.028, L.boxH - 0.028, 0.022, 0.006, 1, 2.4));
    const boxDoor = markNamedPart(makeMesh('control_box_door', doorGeo, matPole));
    boxDoor.position.set(boxX, L.boxY, L.boxD * 0.5 + 0.006);
    animGroup.add(boxDoor);
    doorGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.068, 0.022, 0.005, 1, 2.4));
    const latch = makeMesh('control_box_latch', latchGeo, matAccent);
    latch.position.set(boxX + L.boxW * 0.34, L.boxY, L.boxD * 0.5 + 0.020);
    animGroup.add(latch);
    latchGeo.dispose();

    const statusLedGeo = new THREE.SphereGeometry(0.013, 8, 6);
    const statusLed = makeMesh('control_status_led', statusLedGeo, matStatusLed, false);
    statusLed.position.set(boxX - L.boxW * 0.24, L.boxY + L.boxH * 0.32, L.boxD * 0.5 + 0.018);
    animGroup.add(statusLed);
    statusLedGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_hazard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2C12E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E232A';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#1E232A';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.16);
      ctx2d.lineTo(w * 0.76, h * 0.62);
      ctx2d.lineTo(w * 0.24, h * 0.62);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#F2C12E';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.53, h * 0.28);
      ctx2d.lineTo(w * 0.42, h * 0.46);
      ctx2d.lineTo(w * 0.51, h * 0.46);
      ctx2d.lineTo(w * 0.46, h * 0.58);
      ctx2d.lineTo(w * 0.59, h * 0.42);
      ctx2d.lineTo(w * 0.50, h * 0.42);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#1E232A';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('240V LED', w * 0.5, h * 0.80, w - 36);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.08 });

    mountSurfaceDecal('control_box_warning_decal', boxDoor, matHazardDecal, [L.boxW * 0.62, L.boxW * 0.62], {
      face: '+z',
      offsetUV: [0, -0.025],
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    // Armored power conduit curving from control box top up into crossbar hub
    const conduitPts = [
      [boxX - 0.02, L.boxY + L.boxH * 0.5 - 0.01, -0.01],
      [boxX - 0.04, L.boxY + L.boxH * 0.5 + 0.14, -0.015],
      [rPoleMid + 0.032, midCollarY, -0.015],
      [L.rPoleTop + 0.028, L.crossbarY - 0.16, -0.012],
      [L.rPoleTop + 0.012, L.crossbarY - 0.02, -0.006]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, lodSeg(16, 10), 8, { profile: 'round' });
    const conduitMesh = markNamedPart(makeMesh('armored_power_conduit', conduitGeo, matIron));
    animGroup.add(conduitMesh);
    conduitGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.026, 0.046, 0.006, 1, 2.2));
    for (const [cIdx, cy] of [[1, midCollarY + 0.25], [2, L.crossbarY - 0.36]]) {
      const rAtC = THREE.MathUtils.lerp(L.rPoleBot, L.rPoleTop, (cy - L.poleBotY) / (L.poleTopY - L.poleBotY));
      const clamp = makeMesh(`conduit_clamp_${cIdx}`, clampGeo, matAccent);
      clamp.position.set(rAtC + 0.024, cy, -0.012);
      animGroup.add(clamp);
    }
    clampGeo.dispose();
  }

  // 4. Crossbar T-Arm, Center Clamp Saddle & Twin Diagonal Brace Struts
  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crossbarW, L.crossbarH, L.crossbarD, 0.012, 2, 2.4));
  const crossbarMesh = markNamedPart(makeMesh('lamp_crossbar', crossbarGeo, matPole));
  crossbarMesh.position.set(0, L.crossbarY, 0.018);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, L.crossbarH + 0.038, L.rPoleTop * 2 + 0.072, 0.010, 1, 2.4));
  const saddleMesh = markNamedPart(makeMesh('crossbar_clamp_saddle', saddleGeo, matIron));
  saddleMesh.position.set(0, L.crossbarY, 0.006);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  const rearHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.11, 0.078, 0.010, 1, 2.4));
  const rearHub = markNamedPart(makeMesh('crossbar_junction_hub', rearHubGeo, matHousing));
  rearHub.position.set(0, L.crossbarY + 0.01, -(L.rPoleTop + 0.032));
  animGroup.add(rearHub);
  rearHubGeo.dispose();

  const strutAttachX = Math.min(L.crossbarW * 0.36, Math.max(0.18, L.crossbarW * 0.34));
  const strutBotY = L.crossbarY - 0.36;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `crossbar_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.rPoleTop - 0.008), strutBotY, 0.005],
      [sx * strutAttachX, L.crossbarY - L.crossbarH * 0.35, 0.018],
      0.018,
      matIron,
      { embed: 0.022, radialSeg: 8, parent: animGroup }
    );
  }

  // 5. Floodlight Head Array (Stationary U-Yokes on Crossbar + Zeroed head_tilt_pivot)
  const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', animGroup, [0, L.headPivotY, L.headPivotZ], {
    role: 'lamp_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 50] },
    defaultOpenRatio: tiltDeg / 45
  }));
  const headTiltOffset = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  const spanStep = L.lampW + L.lampGap;
  const startX = -((L.lampCount - 1) * spanStep) * 0.5;
  const yokeW = L.lampW + 0.056;
  const yokeArmH = L.headPivotY - (L.crossbarY + L.crossbarH * 0.5) + 0.032;

  const yokeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(yokeW, 0.028, 0.056, 0.006, 1, 2.4));
  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, yokeArmH, 0.044, 0.006, 1, 2.4));
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob, 0], [L.rKnob, 0.018], [L.rKnob * 0.72, 0.026], [0, 0.026]
  ], 8);

  const housingGeo = makeRecessedPanel(L.lampW, L.lampH, L.lampD, 0.026, 0.052, 0.012, { upAxis: '+z' });
  const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.095, -0.016], [0.095, -0.030], [0, -0.018]],
    L.lampW + 0.012, 0.004, { axis: 'x', cornerRadius: 0.004, bevelSegments: 1 }
  ));
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lampW * 0.84, 0.014, 0.038, 0.004, 1, 2.2));
  const ledCoreGeo = makeRoundedBox(L.lampW - 0.068, L.lampH - 0.068, 0.018, 0.005, 1, 2.2);
  const lensGeo = makeRoundedBox(L.lampW - 0.056, L.lampH - 0.056, 0.012, 0.004, 1, 2.2);
  const gridBarHGeo = makeRoundedBox(L.lampW - 0.062, 0.010, 0.010, 0.003, 1, 2.0);
  const gridBarVGeo = makeRoundedBox(0.010, L.lampH - 0.062, 0.010, 0.003, 1, 2.0);

  for (let i = 0; i < L.lampCount; i++) {
    const lx = startX + i * spanStep;
    const tag = i + 1;

    // Stationary U-yoke mounted to crossbar
    const yBase = makeMesh(`lamp_yoke_base_${tag}`, yokeBaseGeo, matIron);
    yBase.position.set(lx, L.crossbarY + L.crossbarH * 0.5 + 0.008, L.headPivotZ);
    animGroup.add(yBase);

    for (const sx of [-1, 1]) {
      const yArm = makeMesh(`lamp_yoke_arm_${tag}_${sx > 0 ? 'l' : 'r'}`, yokeArmGeo, matIron);
      yArm.position.set(
        lx + sx * (yokeW * 0.5 - 0.013),
        L.crossbarY + L.crossbarH * 0.5 + yokeArmH * 0.5 + 0.006,
        L.headPivotZ
      );
      animGroup.add(yArm);

      const knob = makeMesh(`lamp_trunnion_knob_${tag}_${sx > 0 ? 'l' : 'r'}`, knobGeo, matAccent);
      knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      knob.position.set(lx + sx * (yokeW * 0.5 - 0.002), L.headPivotY, L.headPivotZ);
      animGroup.add(knob);
    }

    // Tilting floodlight housing mounted inside headTiltOffset
    const housing = markNamedPart(makeMesh(`floodlight_housing_${tag}`, housingGeo, matHousing));
    housing.position.set(lx, 0, 0);
    headTiltOffset.add(housing);

    // Top glare-shield visor hood
    const visor = makeMesh(`floodlight_visor_${tag}`, visorGeo, matIron);
    visor.position.set(lx, L.lampH * 0.5 + 0.004, L.lampD * 0.5 - 0.012);
    headTiltOffset.add(visor);

    // Rear heatsink cooling fins (back_34 & top_down detail)
    for (let f = 0; f < 4; f++) {
      const fy = (f - 1.5) * 0.044;
      const fin = makeMesh(`floodlight_fin_${tag}_${f + 1}`, finGeo, matIron);
      fin.position.set(lx, fy, -(L.lampD * 0.5 + 0.014));
      headTiltOffset.add(fin);
    }

    // Recessed LED emitter core + divider grid + tempered lens glass (stepped cleanly in Z)
    const ledCore = makeMesh(`floodlight_led_core_${tag}`, ledCoreGeo, matLedCore, false);
    ledCore.position.set(lx, 0, L.lampD * 0.5 - 0.042);
    headTiltOffset.add(ledCore);

    const gBarH = makeMesh(`floodlight_grid_h_${tag}`, gridBarHGeo, matIron, false);
    gBarH.position.set(lx, 0, L.lampD * 0.5 - 0.026);
    headTiltOffset.add(gBarH);

    const gBarV = makeMesh(`floodlight_grid_v_${tag}`, gridBarVGeo, matIron, false);
    gBarV.position.set(lx, 0, L.lampD * 0.5 - 0.022);
    headTiltOffset.add(gBarV);

    const lens = makeMesh(`floodlight_lens_${tag}`, lensGeo, matLensGlass, false);
    lens.position.set(lx, 0, L.lampD * 0.5 - 0.008);
    headTiltOffset.add(lens);
  }

  yokeBaseGeo.dispose();
  yokeArmGeo.dispose();
  knobGeo.dispose();
  housingGeo.dispose();
  visorGeo.dispose();
  finGeo.dispose();
  ledCoreGeo.dispose();
  lensGeo.dispose();
  gridBarHGeo.dispose();
  gridBarVGeo.dispose();

  // 6. Standard Hardware Sockets & Low-Poly Analytical Colliders
  addSocket('light_beam_1', headTiltOffset, [0, 0, L.lampD * 0.5 + 0.02], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });
  addSocket('top_stack', animGroup, [0, L.poleTopY + 0.132, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.boxY, L.rPoleBot + 0.02], [0, 0, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addCollider({
    name: 'col_pole_mast',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.poleHeight * 0.5, 0],
    halfExtents: [L.rPlinthBot, L.poleHeight * 0.5, L.rPlinthBot],
    layer: 'prop'
  });
  addCollider({
    name: 'col_lamp_head_array',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.headPivotY, L.headPivotZ],
    halfExtents: [L.crossbarW * 0.52, L.lampH * 0.65, L.lampD * 0.85],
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
// Asset: roll_cage_tubing | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// FIA-spec tubular steel motorsport roll cage with dimple-die gussets, door X-bars, and safety kit.
export const meta = {
  id: 'roll_cage_tubing',
  name: 'Roll Cage Tubing',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'vehicle_chassis_upgrade', 'customizable_colorway', 'structural_frame'],
  sceneTags: ['racing', 'motorsport', 'roll_cage', 'tubing', 'chassis', 'garage', 'industrial', 'steel'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center floor bay inside the roll cage for mounting a racing bucket seat or telemetry rig',
    top_stack: 'Upper roof halo center crossbar for mounting roof scoops, light bars, or action cameras',
    slot_1: 'Harness bar center-left mount for 5-point racing harness or action camera roll-bar clamp',
    slot_2: 'Right rear stay mount for auxiliary fire suppression or telemetry hardware'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'motorsport_red',
      options: ['motorsport_red', 'chromoly_titanium', 'hazard_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cageWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.12,
      max: 1.62,
      step: 0.05
    },
    hasDoorBars: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSafetyKit: {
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
      label: 'FIA 6-Point Motorsport Cage',
      values: { colorway: 'motorsport_red', accentColor: '', cageWidth: 1.36, hasDoorBars: true, hasSafetyKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stripped Track-Day Hoop',
      values: { colorway: 'chromoly_titanium', accentColor: '', cageWidth: 1.12, hasDoorBars: false, hasSafetyKit: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Widebody GT Endurance Cage',
      values: { colorway: 'hazard_yellow', accentColor: '', cageWidth: 1.62, hasDoorBars: true, hasSafetyKit: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Endurance Pit-Telemetry Cage',
      values: { colorway: 'chromoly_titanium', accentColor: '#00E5FF', cageWidth: 1.40, hasDoorBars: true, hasSafetyKit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Side Rally Spec Cage',
      values: { colorway: 'motorsport_red', accentColor: '#FF9E2C', cageWidth: 1.48, hasDoorBars: false, hasSafetyKit: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'racing_bucket_seat',
    'hydraulic_floor_jack',
    'pit_tool_cabinet',
    'alloy_racing_wheel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile, lodSeg,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['motorsport_red', 'chromoly_titanium', 'hazard_yellow'], 'motorsport_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cageWidth = clamp(options.cageWidth, 1.12, 1.62, 1.36);
  const hasDoorBars = options.hasDoorBars !== undefined ? Boolean(options.hasDoorBars) : true;
  const hasSafetyKit = options.hasSafetyKit !== undefined ? Boolean(options.hasSafetyKit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cageWidth, hasDoorBars, hasSafetyKit, nightMode, scale: scaleVal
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
    motorsport_red:    { tube: '#C93B4B', hardware: '#B8C4D0', plate: '#3A414A', foam: '#282C34', bottle: '#D9383A', led: '#00E5FF' },
    chromoly_titanium: { tube: '#8C97A4', hardware: '#D4A24C', plate: '#2E333B', foam: '#242830', bottle: '#C93B4B', led: '#00E5FF' },
    hazard_yellow:     { tube: '#E6B422', hardware: '#B8C4D0', plate: '#2E333B', foam: '#252932', bottle: '#C93B4B', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.motorsport_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const halfW = cageWidth * 0.5 * S;
  const roofHalfW = halfW * 0.82;
  const rearHalfW = halfW * 0.86;
  const cageH = 1.18 * S;
  const plateH = 0.026 * S;
  const rearPlinthH = 0.15 * S;
  const plateW = 0.17 * S;
  const plateD = 0.19 * S;
  const zMain = -0.18 * S;
  const zFrontBot = 0.84 * S;
  const zFrontTop = 0.52 * S;
  const zRearBot = -0.96 * S;
  const dashY = 0.56 * S;
  const zDash = zFrontBot - 0.06 * S;
  const harnessY = 0.62 * S;
  const rMain = 0.028 * S;
  const rBrace = 0.021 * S;
  const rPad = 0.041 * S;
  const rBottle = 0.056 * S;
  const rBolt = 0.011 * S;

  const L = strictLayout({
    S, halfW, roofHalfW, rearHalfW, cageH, plateH, rearPlinthH, plateW, plateD,
    zMain, zFrontBot, zFrontTop, zRearBot, dashY, zDash, harnessY,
    rMain, rBrace, rPad, rBottle, rBolt, hasDoorBars, hasSafetyKit
  });

  const smoothVal = roleProfile.smoothness || 2.55;
  const matTube = makeMat('mat_cage_tube', 'primary_surface', {
    color: pal.tube, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.68,
    clearcoat: 0.22, clearcoatRoughness: 0.32, microTexture: true, microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matHardware = makeMat('mat_cage_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matPlate = makeMat('mat_cage_plate', 'secondary_trim', {
    color: pal.plate, roughness: 0.58, metalness: 0.42, hdrMetalness: 0.72,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFoam = makeMat('mat_cage_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBottle = makeMat('mat_cage_bottle', 'secondary_trim', {
    color: pal.bottle, roughness: 0.22, metalness: 0.36, hdrMetalness: 0.65,
    clearcoat: 0.45, clearcoatRoughness: 0.18
  });
  const matBrass = makeMat('mat_cage_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLed = makeMat('mat_cage_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.motorsport_red;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cage_tube) matByName.mat_cage_tube.color.set(p.tube);
    if (matByName.mat_cage_hardware) matByName.mat_cage_hardware.color.set(p.hardware);
    if (matByName.mat_cage_plate) matByName.mat_cage_plate.color.set(p.plate);
    if (matByName.mat_cage_foam) matByName.mat_cage_foam.color.set(p.foam);
    if (matByName.mat_cage_bottle) matByName.mat_cage_bottle.color.set(p.bottle);
    if (matByName.mat_cage_led) {
      matByName.mat_cage_led.color.set(lHex);
      setDayEmissive(matByName.mat_cage_led, lHex, 0.22);
      setNightEmissive(matByName.mat_cage_led, lHex, 1.45);
    }
  });

  const tubeSeg = lodSeg(26, 14);
  const radSeg = lodSeg(12, 8);

  const mainHoopPts = [
    [-L.halfW, L.plateH * 0.5, L.zMain],
    [-L.halfW, L.cageH * 0.45, L.zMain],
    [-L.halfW * 0.95, L.cageH * 0.82, L.zMain],
    [-L.roofHalfW, L.cageH, L.zMain],
    [0, L.cageH + 0.012 * L.S, L.zMain],
    [L.roofHalfW, L.cageH, L.zMain],
    [L.halfW * 0.95, L.cageH * 0.82, L.zMain],
    [L.halfW, L.cageH * 0.45, L.zMain],
    [L.halfW, L.plateH * 0.5, L.zMain]
  ];
  const mainHoopGeo = makeTaperedTube(mainHoopPts, L.rMain, tubeSeg, radSeg, { capEnds: true });
  const mainHoop = markNamedPart(makeMesh('cage_main_hoop', mainHoopGeo, matTube));
  animGroup.add(mainHoop);
  mainHoopGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const aPillarPts = [
      [sx * L.halfW, L.plateH * 0.5, L.zFrontBot],
      [sx * L.halfW, L.dashY, L.zDash],
      [sx * L.halfW * 0.94, L.cageH * 0.83, L.zFrontTop + 0.13 * L.S],
      [sx * L.roofHalfW, L.cageH, L.zFrontTop],
      [sx * L.roofHalfW, L.cageH, (L.zFrontTop + L.zMain) * 0.5],
      [sx * L.roofHalfW, L.cageH, L.zMain - 0.012 * L.S]
    ];
    const aPillarGeo = makeTaperedTube(aPillarPts, L.rMain, tubeSeg, radSeg, { capEnds: true });
    const aPillar = markNamedPart(makeMesh(`cage_apillar_${tag}`, aPillarGeo, matTube));
    animGroup.add(aPillar);
    aPillarGeo.dispose();
  }

  const headerPts = [
    [-L.roofHalfW - 0.008 * L.S, L.cageH, L.zFrontTop],
    [-L.roofHalfW * 0.5, L.cageH + 0.010 * L.S, L.zFrontTop + 0.024 * L.S],
    [0, L.cageH + 0.014 * L.S, L.zFrontTop + 0.032 * L.S],
    [L.roofHalfW * 0.5, L.cageH + 0.010 * L.S, L.zFrontTop + 0.024 * L.S],
    [L.roofHalfW + 0.008 * L.S, L.cageH, L.zFrontTop]
  ];
  const headerGeo = makeTaperedTube(headerPts, L.rMain * 0.94, lodSeg(18, 10), radSeg, { capEnds: true });
  const headerBar = markNamedPart(makeMesh('cage_windshield_header', headerGeo, matTube));
  animGroup.add(headerBar);
  headerGeo.dispose();

  const dashPts = [
    [-L.halfW, L.dashY, L.zDash],
    [-L.halfW * 0.45, L.dashY, L.zDash + 0.022 * L.S],
    [0, L.dashY, L.zDash + 0.030 * L.S],
    [L.halfW * 0.45, L.dashY, L.zDash + 0.022 * L.S],
    [L.halfW, L.dashY, L.zDash]
  ];
  const dashGeo = makeTaperedTube(dashPts, L.rBrace * 1.08, lodSeg(16, 10), radSeg, { capEnds: true });
  const dashBar = markNamedPart(makeMesh('cage_dash_bar', dashGeo, matTube));
  animGroup.add(dashBar);
  dashGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const stay = markNamedPart(makeStrutBetween(
      `cage_rear_stay_${tag}`,
      [sx * L.roofHalfW, L.cageH - 0.012 * L.S, L.zMain],
      [sx * L.rearHalfW, L.rearPlinthH - 0.012 * L.S, L.zRearBot],
      L.rMain * 0.90, matTube, { embed: 0.018 * L.S, radialSeg: radSeg, parent: animGroup }
    ));
    void stay;

    makeStrutBetween(
      `cage_roof_v_${tag}`,
      [0, L.cageH + 0.014 * L.S, L.zFrontTop + 0.030 * L.S],
      [sx * L.roofHalfW * 0.92, L.cageH, L.zMain],
      L.rBrace * 0.92, matTube, { embed: 0.016 * L.S, radialSeg: radSeg, parent: animGroup }
    );
  }

  markNamedPart(makeStrutBetween(
    'cage_harness_bar',
    [-L.halfW * 0.98, L.harnessY, L.zMain],
    [L.halfW * 0.98, L.harnessY, L.zMain],
    L.rBrace, matTube, { embed: 0.016 * L.S, radialSeg: radSeg, parent: animGroup }
  ));

  markNamedPart(makeStrutBetween(
    'cage_main_diagonal',
    [-L.roofHalfW * 0.94, L.cageH - 0.012 * L.S, L.zMain - 0.010 * L.S],
    [L.halfW * 0.97, L.plateH + 0.032 * L.S, L.zMain - 0.010 * L.S],
    L.rBrace, matTube, { embed: 0.016 * L.S, radialSeg: radSeg, parent: animGroup }
  ));

  markNamedPart(makeStrutBetween(
    'cage_rear_cross_bar',
    [-L.rearHalfW, L.rearPlinthH * 0.72, L.zRearBot],
    [L.rearHalfW, L.rearPlinthH * 0.72, L.zRearBot],
    L.rBrace, matTube, { embed: 0.018 * L.S, radialSeg: radSeg, parent: animGroup }
  ));

  makeStrutBetween(
    'cage_rear_diagonal',
    [L.roofHalfW * 0.94, L.cageH - 0.018 * L.S, L.zMain],
    [-L.rearHalfW * 0.96, L.rearPlinthH * 0.82, L.zRearBot],
    L.rBrace * 0.90, matTube, { embed: 0.016 * L.S, radialSeg: radSeg, parent: animGroup }
  );

  const floorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.008 * L.S, { segments: 2, smoothness: smoothVal }));
  const rearPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW * 1.05, L.rearPlinthH, L.plateD * 1.05, 0.012 * L.S, { segments: 2, smoothness: smoothVal, taper: 0.88 }));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * L.S, 6);

  const plateDefs = [
    ['fl', L.halfW, L.plateH, L.zFrontBot, false],
    ['fr', -L.halfW, L.plateH, L.zFrontBot, false],
    ['ml', L.halfW, L.plateH, L.zMain, false],
    ['mr', -L.halfW, L.plateH, L.zMain, false],
    ['rl', L.rearHalfW, L.rearPlinthH, L.zRearBot, true],
    ['rr', -L.rearHalfW, L.rearPlinthH, L.zRearBot, true]
  ];
  for (const [tag, px, ph, pz, isRear] of plateDefs) {
    const pMesh = markNamedPart(makeMesh(`cage_plate_${tag}`, isRear ? rearPlinthGeo : floorPlateGeo, matPlate));
    pMesh.position.set(px, ph * 0.5, pz);
    animGroup.add(pMesh);

    const bxOff = L.plateW * 0.34;
    const bzOff = L.plateD * 0.34;
    for (const [bIdx, sx, sz] of [[1, 1, 1], [2, -1, -1]]) {
      const bolt = makeMesh(`cage_bolt_${tag}_${bIdx}`, boltGeo, matHardware);
      bolt.position.set(px + sx * bxOff, ph + 0.004 * L.S, pz + sz * bzOff);
      animGroup.add(bolt);
    }
  }
  floorPlateGeo.dispose();
  rearPlinthGeo.dispose();
  boltGeo.dispose();

  const makeHoleRing = (cx, cy, r, segs = 10) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
    return pts;
  };
  const gussetSize = 0.145 * L.S;
  const gussetPts = [[0, 0], [gussetSize, 0], [0, -gussetSize]];
  const gussetHole = makeHoleRing(gussetSize * 0.30, -gussetSize * 0.30, gussetSize * 0.17, 10);
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    gussetPts, 0.012 * L.S, 0.003 * L.S,
    { axis: 'z', cornerRadius: 0.008 * L.S, bevelSegments: 1, holes: [gussetHole] }
  ));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const gMain = makeMesh(`cage_gusset_main_${tag}`, gussetGeo, matHardware);
    gMain.position.set(sx * (L.roofHalfW - 0.006 * L.S), L.cageH - 0.008 * L.S, L.zMain);
    if (sx > 0) gMain.rotation.y = Math.PI;
    animGroup.add(gMain);

    const gRoof = makeMesh(`cage_gusset_roof_${tag}`, gussetGeo, matHardware);
    gRoof.position.set(sx * L.roofHalfW, L.cageH - 0.010 * L.S, L.zFrontTop + 0.006 * L.S);
    gRoof.rotation.y = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(gRoof);
  }
  gussetGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.026 * L.S], [L.rMain * 1.24, -0.026 * L.S],
    [L.rMain * 1.32, -0.016 * L.S], [L.rMain * 1.32, 0.016 * L.S],
    [L.rMain * 1.24, 0.026 * L.S], [0, 0.026 * L.S]
  ], radSeg);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cMain = makeMesh(`cage_collar_main_${tag}`, collarGeo, matHardware);
    cMain.position.set(sx * L.halfW, L.harnessY, L.zMain);
    animGroup.add(cMain);

    const cDash = makeMesh(`cage_collar_dash_${tag}`, collarGeo, matHardware);
    cDash.position.set(sx * L.halfW, L.dashY, L.zDash);
    animGroup.add(cDash);
  }
  collarGeo.dispose();

  if (L.hasDoorBars) {
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * L.S, 0.072 * L.S, 0.072 * L.S, 0.010 * L.S, { segments: 2, smoothness: smoothVal }));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const pFL = [sx * (L.halfW - 0.006 * L.S), L.plateH + 0.09 * L.S, L.zFrontBot - 0.02 * L.S];
      const pRM = [sx * (L.halfW - 0.006 * L.S), L.harnessY - 0.04 * L.S, L.zMain];
      const pFM = [sx * (L.halfW + 0.006 * L.S), L.dashY - 0.04 * L.S, L.zDash];
      const pRL = [sx * (L.halfW + 0.006 * L.S), L.plateH + 0.09 * L.S, L.zMain];

      markNamedPart(makeStrutBetween(`cage_door_bar_${tag}_1`, pFL, pRM, L.rBrace, matTube, { embed: 0.016 * L.S, radialSeg: radSeg, parent: animGroup }));
      markNamedPart(makeStrutBetween(`cage_door_bar_${tag}_2`, pFM, pRL, L.rBrace, matTube, { embed: 0.016 * L.S, radialSeg: radSeg, parent: animGroup }));

      const xClamp = makeMesh(`cage_door_x_clamp_${tag}`, clampGeo, matHardware);
      xClamp.position.set(sx * L.halfW, (pFL[1] + pRM[1] + pFM[1] + pRL[1]) * 0.25, (L.zDash + L.zMain) * 0.5);
      animGroup.add(xClamp);
    }
    clampGeo.dispose();
  }

  const badgeW = 0.22 * L.S;
  const badgeH = 0.078 * L.S;
  const badgeD = 0.024 * L.S;
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, badgeD, 0.006 * L.S, { segments: 2, smoothness: smoothVal }));
  const badgeMesh = markNamedPart(makeMesh('cage_fia_badge', badgeGeo, matPlate));
  badgeMesh.position.set(0, L.dashY, L.zDash + 0.030 * L.S + L.rBrace * 0.85);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const dashLedGeo = makeRoundedBox(0.036 * L.S, 0.010 * L.S, 0.010 * L.S, 0.003 * L.S, 1, 2.4);
  const dashLed = makeMesh('cage_dash_status_led', dashLedGeo, matLed, false);
  dashLed.position.set(badgeW * 0.34, L.dashY + badgeH * 0.22, L.zDash + 0.030 * L.S + L.rBrace * 0.85 + badgeD * 0.52);
  animGroup.add(dashLed);
  dashLedGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_cage_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(14, 14, 12, h - 28);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('FIA 8862-CAGE', 36, 48, w - 52);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('CrMo 4130 · 45x2.5mm', 36, 82, w - 52);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '15px monospace';
    ctx2d.fillText('HOMOL. #OP3D-0426', 36, 108, w - 52);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('cage_fia_spec_decal', badgeMesh, matSpecDecal, [badgeW * 0.88, badgeH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * L.S,
    parent: animGroup
  });

  if (L.hasSafetyKit) {
    const strapGeo = makeLatheProfile([
      [0, -0.008 * L.S], [L.rPad * 1.07, -0.008 * L.S],
      [L.rPad * 1.07, 0.008 * L.S], [0, 0.008 * L.S]
    ], radSeg);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const padPts = [
        [sx * L.roofHalfW, L.cageH, L.zFrontTop - 0.06 * L.S],
        [sx * L.roofHalfW, L.cageH, L.zMain + 0.06 * L.S]
      ];
      const padGeo = makeTaperedTube(padPts, L.rPad, 10, radSeg, { capEnds: true });
      const padMesh = markNamedPart(makeMesh(`cage_foam_pad_${tag}`, padGeo, matFoam));
      animGroup.add(padMesh);
      padGeo.dispose();

      for (const [sIdx, zFrac] of [[1, 0.25], [2, 0.75]]) {
        const strap = makeMesh(`cage_pad_strap_${tag}_${sIdx}`, strapGeo, matHardware);
        strap.rotation.x = Math.PI * 0.5;
        strap.position.set(sx * L.roofHalfW, L.cageH, L.zFrontTop - 0.06 * L.S + (L.zMain - L.zFrontTop + 0.12 * L.S) * zFrac);
        animGroup.add(strap);
      }
    }
    strapGeo.dispose();

    const telemW = 0.20 * L.S;
    const telemH = 0.088 * L.S;
    const telemD = 0.064 * L.S;
    const telemGeo = makeRecessedPanel(telemW, telemH, telemD, 0.012 * L.S, 0.010 * L.S, 0.006 * L.S, { upAxis: '+z' });
    const telemBox = markNamedPart(makeMesh('cage_telemetry_box', telemGeo, matPlate));
    telemBox.position.set(0, L.cageH - 0.036 * L.S, L.zFrontTop + 0.032 * L.S);
    animGroup.add(telemBox);
    telemGeo.dispose();

    const roofLedGeo = makeRoundedBox(telemW * 0.78, 0.012 * L.S, 0.012 * L.S, 0.003 * L.S, 1, 2.4);
    const roofLed = markNamedPart(makeMesh('cage_telemetry_led', roofLedGeo, matLed, false));
    roofLed.position.set(0, L.cageH + 0.012 * L.S, L.zFrontTop + 0.032 * L.S + telemD * 0.45);
    animGroup.add(roofLed);
    roofLedGeo.dispose();

    const matTelemScreen = makeCanvasDecal('mat_cage_telem_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0D131A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.fillText('LAP 01:24.8', 18, 48, w - 36);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.fillText('G-LOAD 1.8G  OK', 18, 92, w - 36);
    }, {
      width: 256, height: 128, transparent: false, roughness: 0.14, metalness: 0.10,
      dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.16,
      nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85
    });

    mountSurfaceDecal('cage_telemetry_screen_decal', telemBox, matTelemScreen, [telemW * 0.82, telemH * 0.72], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.010 * L.S,
      surfaceOffset: 0.004 * L.S,
      parent: animGroup
    });

    const pTop = new THREE.Vector3(-L.roofHalfW, L.cageH - 0.012 * L.S, L.zMain);
    const pBot = new THREE.Vector3(-L.rearHalfW, L.rearPlinthH - 0.012 * L.S, L.zRearBot);
    const stayMid = pTop.clone().lerp(pBot, 0.52);
    const stayAxis = pTop.clone().sub(pBot).normalize();
    const inwardOffset = new THREE.Vector3(0.082 * L.S, 0.036 * L.S, 0);

    const extGroup = makeGroup('cage_extinguisher_assembly');
    extGroup.position.copy(stayMid).add(inwardOffset);
    extGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), stayAxis);
    animGroup.add(extGroup);

    const bottleH = 0.32 * L.S;
    const bottleGeo = makeLatheProfile([
      [0, -bottleH * 0.5],
      [L.rBottle * 0.90, -bottleH * 0.5],
      [L.rBottle, -bottleH * 0.44],
      [L.rBottle, bottleH * 0.28],
      [L.rBottle * 0.78, bottleH * 0.42],
      [L.rBottle * 0.34, bottleH * 0.50],
      [0, bottleH * 0.50]
    ], lodSeg(16, 10));
    const bottleMesh = markNamedPart(makeMesh('cage_fire_extinguisher', bottleGeo, matBottle));
    extGroup.add(bottleMesh);
    bottleGeo.dispose();

    const valveGeo = makeLatheProfile([
      [0, 0], [L.rBottle * 0.36, 0], [L.rBottle * 0.36, 0.048 * L.S],
      [L.rBottle * 0.26, 0.056 * L.S], [0, 0.056 * L.S]
    ], 10);
    const valveMesh = makeMesh('cage_extinguisher_valve', valveGeo, matBrass);
    valveMesh.position.set(0, bottleH * 0.48, 0);
    extGroup.add(valveMesh);
    valveGeo.dispose();

    const extClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * L.S, 0.026 * L.S, 0.046 * L.S, 0.005 * L.S, 1, 2.6));
    for (const [cIdx, cy] of [[1, -bottleH * 0.24], [2, bottleH * 0.18]]) {
      const clampBracket = makeMesh(`cage_ext_clamp_${cIdx}`, extClampGeo, matHardware);
      clampBracket.position.set(-0.046 * L.S, cy, 0);
      extGroup.add(clampBracket);
    }
    extClampGeo.dispose();

    const gaugeGeo = new THREE.CylinderGeometry(0.018 * L.S, 0.018 * L.S, 0.014 * L.S, 12);
    const gaugeMesh = makeMesh('cage_ext_gauge', gaugeGeo, matHardware);
    gaugeMesh.rotation.x = Math.PI * 0.5;
    gaugeMesh.position.set(0, bottleH * 0.50 + 0.026 * L.S, L.rBottle * 0.36);
    extGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_cage_gauge_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2F5F8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2E333B';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#3B8C5A';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 1.1, Math.PI * 1.9);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.72, h * 0.34);
      ctx2d.stroke();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.16, metalness: 0.10 });

    mountSurfaceDecal('cage_ext_gauge_dial', gaugeMesh, matGaugeDecal, [0.032 * L.S, 0.032 * L.S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.003 * L.S,
      parent: extGroup
    });
  }

  addSocket('interior_socket', animGroup, [0, L.plateH, (L.zDash + L.zMain) * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'character_driver', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.cageH + 0.025 * L.S, (L.zFrontTop + L.zMain) * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0.22 * L.S, L.harnessY + L.rBrace, L.zMain], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('slot_2', animGroup, [-L.rearHalfW * 0.90, L.rearPlinthH + 0.35 * L.S, (L.zMain + L.zRearBot) * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_roll_cage_frame',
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
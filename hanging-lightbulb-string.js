// Asset: hanging_lightbulb_string | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Wall-mounted catenary festoon bulb string with forged scroll brackets, dimmer box, E27 brass sockets, and optional wire cages.
// Rig: static_diorama | Align: wall-back | PBR: matte rubber cable + forged iron + brushed brass + clear glass + localized filament glow.

export const meta = {
  id: 'hanging_lightbulb_string',
  name: 'Hanging Lightbulb String',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['lighting', 'bulb', 'string_lights', 'festoon', 'cafe', 'lamp', 'patio'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Center rear wall anchor plane for mounting the string span',
    snap_left: 'Left bracket hook anchor for chaining an adjacent light string span',
    snap_right: 'Right bracket hook anchor for chaining an adjacent light string span'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_cafe',
      options: ['warm_cafe', 'industrial_loft', 'festive_market']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spanWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 1.6,
      max: 3.4,
      step: 0.2
    },
    bulbCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasBulbCages: {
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
      label: 'Warm Cafe Festoon',
      values: { colorway: 'warm_cafe', accentColor: '', spanWidth: 2.4, bulbCount: 5, hasBulbCages: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare String',
      values: { colorway: 'industrial_loft', accentColor: '', spanWidth: 1.6, bulbCount: 3, hasBulbCages: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Market Span',
      values: { colorway: 'festive_market', accentColor: '', spanWidth: 3.4, bulbCount: 7, hasBulbCages: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Evening Bistro',
      values: { colorway: 'warm_cafe', accentColor: '#FF9E2C', spanWidth: 2.6, bulbCount: 5, hasBulbCages: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Loft Edison Span',
      values: { colorway: 'industrial_loft', accentColor: '#FFE08A', spanWidth: 2.8, bulbCount: 6, hasBulbCages: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_mounted_brass_sconce',
    'wooden_patio_pergola_post',
    'vintage_cafe_bistro_table',
    'hanging_paper_lantern_garland'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_cafe', 'industrial_loft', 'festive_market'], 'warm_cafe');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spanWidth = clamp(options.spanWidth, 1.6, 3.4, 2.4);
  const bulbCount = clampInt(options.bulbCount, 3, 7, 5);
  const hasBulbCages = options.hasBulbCages !== undefined ? Boolean(options.hasBulbCages) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, spanWidth, bulbCount, hasBulbCages, nightMode, scale: scaleVal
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
    warm_cafe:       { cable: '#2B2E34', iron: '#3A414A', brass: '#D4A24C', glass: '#FFF6E5', glow: '#FF9E2C', box: '#4A515C' },
    industrial_loft: { cable: '#24272D', iron: '#2F353E', brass: '#B87B4B', glass: '#E6F2FA', glow: '#FFB84D', box: '#383F48' },
    festive_market:  { cable: '#3B322C', iron: '#4B3E36', brass: '#E2B14C', glass: '#FFF8EB', glow: '#FF7A2F', box: '#5E4B3E' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_cafe;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const spanW = spanWidth * S;
  const halfSpan = spanW * 0.5;
  const anchorY = 0.62 * S;
  const plateW = 0.088 * S;
  const plateH = 0.145 * S;
  const plateD = 0.024 * S;
  const hookZ = 0.22 * S;
  const hookY = anchorY + 0.024 * S;
  const rHook = 0.020 * S;
  const sagDepth = clamp(spanWidth * 0.14, 0.22, 0.44, 0.34) * S;
  const rCable = 0.011 * S;
  const dropLen = 0.092 * S;
  const socketH = 0.056 * S;
  const rSocketTop = 0.019 * S;
  const rSocketBot = 0.024 * S;
  const bulbH = 0.118 * S;
  const rBulbMax = 0.044 * S;
  const boxW = 0.112 * S;
  const boxH = 0.086 * S;
  const boxD = 0.044 * S;

  const L = strictLayout({
    S, spanW, halfSpan, anchorY, plateW, plateH, plateD,
    hookZ, hookY, rHook, sagDepth, rCable, dropLen,
    socketH, rSocketTop, rSocketBot, bulbH, rBulbMax,
    boxW, boxH, boxD
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherMode = roleProfile.weatheringPreset || 'subtle';

  const matCable = makeMat('mat_string_cable', 'secondary_trim', {
    color: pal.cable,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    weathering: weatherMode
  });
  const matIron = makeMat('mat_bracket_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.40,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal',
    weathering: weatherMode
  });
  const matBrass = makeMat('mat_socket_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: 'none'
  });
  const matBox = makeMat('mat_dimmer_box', 'primary_surface', {
    color: pal.box,
    roughness: 0.54,
    metalness: 0.24,
    hdrMetalness: 0.48,
    weathering: weatherMode
  });
  const matGlass = makeMat('mat_bulb_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.08,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 6
  });
  const matFilament = makeMat('mat_bulb_filament', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.85 : 0.38,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.38,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: '#3FB950',
    roughness: 0.14,
    metalness: 0.08,
    emissive: '#3FB950',
    emissiveIntensity: nightMode ? 1.4 : 0.25,
    dayEmissive: '#3FB950',
    dayEmissiveIntensity: 0.25,
    nightEmissive: '#3FB950',
    nightEmissiveIntensity: 1.4
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_cafe;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_string_cable) matByName.mat_string_cable.color.set(p.cable);
    if (matByName.mat_bracket_iron) matByName.mat_bracket_iron.color.set(p.iron);
    if (matByName.mat_socket_brass) matByName.mat_socket_brass.color.set(p.brass);
    if (matByName.mat_dimmer_box) matByName.mat_dimmer_box.color.set(p.box);
    if (matByName.mat_bulb_glass) matByName.mat_bulb_glass.color.set(p.glass);
    if (matByName.mat_bulb_filament) {
      matByName.mat_bulb_filament.color.set(gHex);
      setDayEmissive(matByName.mat_bulb_filament, gHex, 0.38);
      setNightEmissive(matByName.mat_bulb_filament, gHex, 1.85);
    }
    if (matByName.mat_status_led) {
      setDayEmissive(matByName.mat_status_led, '#3FB950', 0.25);
      setNightEmissive(matByName.mat_status_led, '#3FB950', 1.4);
    }
  });

  const evalCatenaryY = (t) => {
    const u = (t - 0.5) * 2;
    return L.hookY - L.rHook * 1.35 - L.sagDepth * (1 - u * u);
  };

  // Primary: Left & Right Wall-Mount Scroll Brackets
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.008 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const hookRingGeo = new THREE.TorusGeometry(L.rHook, 0.0065 * S, 8, lodSeg(14, 10));
  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.018 * S, 0.010 * S],
    [0.011 * S, 0.022 * S],
    [0.014 * S, 0.032 * S],
    [0.007 * S, 0.042 * S],
    [0, 0.046 * S]
  ], lodSeg(12, 8));
  const thimbleGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rCable * 1.55, -0.020 * S],
    [L.rCable * 1.75, 0],
    [L.rCable * 1.55, 0.020 * S],
    [0, 0.022 * S]
  ], lodSeg(10, 8));

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const sideTag = sx < 0 ? 'l' : 'r';
    const bx = sx * L.halfSpan;
    const bracketGrp = markNamedPart(makeGroup(`wall_bracket_${sideTag}`));
    animGroup.add(bracketGrp);

    const plate = makeMesh(`bracket_plate_${sideTag}`, plateGeo, matIron);
    plate.position.set(bx, L.anchorY, L.plateD * 0.5);
    bracketGrp.add(plate);

    for (const rx of [-1, 1]) {
      for (const ry of [-1, 1]) {
        const bolt = makeMesh(`bracket_bolt_${sideTag}_${rx > 0 ? 'i' : 'o'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
        bolt.position.set(bx + rx * (L.plateW * 0.30), L.anchorY + ry * (L.plateH * 0.32), L.plateD + 0.002 * S);
        bracketGrp.add(bolt);
      }
    }

    const armPts = [
      [bx, L.anchorY + 0.016 * S, L.plateD * 0.65],
      [bx, L.anchorY + 0.032 * S, L.hookZ * 0.42],
      [bx, L.hookY + 0.006 * S, L.hookZ * 0.80],
      [bx, L.hookY, L.hookZ + 0.012 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.016 * S, 0.013 * S, 0.011 * S, 0.012 * S], lodSeg(12, 8), 8);
    const arm = makeMesh(`bracket_arm_${sideTag}`, armGeo, matIron);
    bracketGrp.add(arm);
    armGeo.dispose();

    const brace = makeStrutBetween(
      `bracket_brace_${sideTag}`,
      [bx, L.anchorY - L.plateH * 0.28, L.plateD * 0.72],
      [bx, L.hookY - 0.004 * S, L.hookZ * 0.68],
      [0.011 * S, 0.009 * S],
      matIron,
      { embed: 0.010 * S, radialSeg: 8, parent: bracketGrp }
    );
    void brace;

    const finial = makeMesh(`bracket_finial_${sideTag}`, finialGeo, matBrass);
    finial.position.set(bx, L.hookY + 0.006 * S, L.hookZ);
    bracketGrp.add(finial);

    const hookRing = makeMesh(`bracket_ring_${sideTag}`, hookRingGeo, matBrass);
    hookRing.position.set(bx, L.hookY - L.rHook * 0.85, L.hookZ);
    hookRing.rotation.y = Math.PI * 0.5;
    bracketGrp.add(hookRing);

    const thimble = makeMesh(`cable_thimble_${sideTag}`, thimbleGeo, matBrass);
    thimble.position.set(bx - sx * 0.024 * S, evalCatenaryY(sideIdx === 0 ? 0.012 : 0.988), L.hookZ);
    thimble.rotation.z = Math.PI * 0.5;
    bracketGrp.add(thimble);
  }
  plateGeo.dispose();
  rivetGeo.dispose();
  hookRingGeo.dispose();
  finialGeo.dispose();
  thimbleGeo.dispose();

  // Secondary Asymmetric Detail: Right-Side Wall Dimmer / Junction Box
  const dimmerGrp = markNamedPart(makeGroup('wall_dimmer_box'));
  animGroup.add(dimmerGrp);
  const boxCenterY = L.anchorY - L.plateH * 0.5 - L.boxH * 0.5 - 0.048 * S;
  const boxCenterX = L.halfSpan;
  const boxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.008 * S, 2, smoothVal));
  const boxMesh = makeMesh('dimmer_housing', boxGeo, matBox);
  boxMesh.position.set(boxCenterX, boxCenterY, L.boxD * 0.5);
  dimmerGrp.add(boxMesh);
  boxGeo.dispose();

  makeStrutBetween(
    'dimmer_conduit',
    [boxCenterX, L.anchorY - L.plateH * 0.42, L.plateD * 0.55],
    [boxCenterX, boxCenterY + L.boxH * 0.42, L.plateD * 0.55],
    [0.010 * S, 0.010 * S],
    matCable,
    { embed: 0.010 * S, radialSeg: 8, parent: dimmerGrp }
  );

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.014 * S, 0.012 * S],
    [0.012 * S, 0.017 * S],
    [0, 0.018 * S]
  ], 12);
  const dimmerKnob = makeMesh('dimmer_rotary_knob', knobGeo, matBrass);
  dimmerKnob.position.set(boxCenterX + L.boxW * 0.22, boxCenterY - 0.004 * S, L.boxD - 0.002 * S);
  dimmerKnob.rotation.x = Math.PI * 0.5;
  dimmerGrp.add(dimmerKnob);
  knobGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const statusLed = makeMesh('dimmer_status_led', ledGeo, matLed, false);
  statusLed.position.set(boxCenterX + L.boxW * 0.22, boxCenterY + L.boxH * 0.26, L.boxD + 0.001 * S);
  dimmerGrp.add(statusLed);
  ledGeo.dispose();

  const matDimmerDial = makeCanvasDecal('mat_dimmer_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#232830';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let k = 0; k < 7; k++) {
      const a = Math.PI * 0.75 + (k / 6) * Math.PI * 1.5;
      ctx2d.strokeStyle = k >= 5 ? '#FF9E2C' : '#E8EEF5';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (rad * 0.62), cy + Math.sin(a) * (rad * 0.62));
      ctx2d.lineTo(cx + Math.cos(a) * (rad * 0.84), cy + Math.sin(a) * (rad * 0.84));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DIM', cx, cy, rad * 1.1);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.18, clipCircle: true });
  mountSurfaceDecal('dimmer_dial_decal', boxMesh, matDimmerDial, [0.044 * S, 0.044 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [-0.022 * S, 0],
    surfaceOffset: 0.004 * S,
    parent: dimmerGrp
  });

  // Primary: Main Catenary Braided Cable
  const cablePts = [];
  const sampleCount = 19;
  for (let i = 0; i < sampleCount; i++) {
    const t = i / (sampleCount - 1);
    const x = (t - 0.5) * L.spanW;
    const y = evalCatenaryY(t);
    cablePts.push([x, y, L.hookZ]);
  }
  const mainCableGeo = makeTaperedTube(cablePts, L.rCable, lodSeg(28, 14), lodSeg(10, 6));
  const mainCableMesh = markNamedPart(makeMesh('catenary_main_cable', mainCableGeo, matCable));
  animGroup.add(mainCableMesh);
  mainCableGeo.dispose();

  // Shared Bulb Assembly Geometries
  const spliceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, 0.030 * S, 0.007 * S, 1, 2.4));
  const socketGeo = makeLatheProfile([
    [0, -L.socketH],
    [L.rSocketBot * 0.94, -L.socketH],
    [L.rSocketBot * 1.06, -L.socketH * 0.84],
    [L.rSocketBot * 0.96, -L.socketH * 0.68],
    [L.rSocketBot * 1.04, -L.socketH * 0.52],
    [L.rSocketTop * 1.08, -L.socketH * 0.24],
    [L.rSocketTop * 0.85, -L.socketH * 0.06],
    [L.rSocketTop * 0.58, 0],
    [0, 0]
  ], lodSeg(12, 8));

  const globeGeo = makeLatheProfile([
    [0, -L.bulbH],
    [L.rBulbMax * 0.42, -L.bulbH * 0.96],
    [L.rBulbMax * 0.84, -L.bulbH * 0.82],
    [L.rBulbMax, -L.bulbH * 0.58],
    [L.rBulbMax * 0.92, -L.bulbH * 0.34],
    [L.rBulbMax * 0.56, -L.bulbH * 0.12],
    [L.rSocketBot * 0.72, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(14, 10));

  const filamentPts = [
    [-0.008 * S, 0.004 * S, 0],
    [-0.014 * S, -L.bulbH * 0.38, 0.004 * S],
    [-0.010 * S, -L.bulbH * 0.68, 0],
    [0, -L.bulbH * 0.74, -0.004 * S],
    [0.010 * S, -L.bulbH * 0.68, 0],
    [0.014 * S, -L.bulbH * 0.38, -0.004 * S],
    [0.008 * S, 0.004 * S, 0]
  ];
  const filamentGeo = makeTaperedTube(filamentPts, 0.0036 * S, lodSeg(12, 8), 6);

  const cageCollarGeo = hasBulbCages ? new THREE.TorusGeometry(L.rSocketBot * 1.05, 0.0045 * S, 6, lodSeg(12, 8)) : null;
  const cageRingGeo = hasBulbCages ? new THREE.TorusGeometry(L.rBulbMax * 1.18, 0.0042 * S, 6, lodSeg(14, 10)) : null;
  const cageApexGeo = hasBulbCages ? new THREE.TorusGeometry(0.014 * S, 0.0040 * S, 6, 10) : null;

  const ribGeos = [];
  if (hasBulbCages) {
    for (let r = 0; r < 3; r++) {
      const ang = (r / 3) * Math.PI * 2 + Math.PI / 6;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const rTop = L.rSocketBot * 1.05;
      const rBelly = L.rBulbMax * 1.22;
      const rLow = L.rBulbMax * 1.16;
      const rBot = 0.014 * S;
      const pts = [
        [ca * rTop, 0.008 * S, sa * rTop],
        [ca * (rTop * 1.25), -L.bulbH * 0.22, sa * (rTop * 1.25)],
        [ca * rBelly, -L.bulbH * 0.56, sa * rBelly],
        [ca * rLow, -L.bulbH * 0.80, sa * rLow],
        [ca * rBot, -L.bulbH * 1.08, sa * rBot]
      ];
      ribGeos.push(makeTaperedTube(pts, 0.0036 * S, 8, 5));
    }
  }

  // Secondary & Tertiary: Hanging Bulb Assemblies along the Catenary
  for (let i = 0; i < bulbCount; i++) {
    const t = (i + 1) / (bulbCount + 1);
    const bx = (t - 0.5) * L.spanW;
    const by = evalCatenaryY(t);
    const idx = i + 1;

    const bulbGrp = markNamedPart(makeGroup(`bulb_assembly_${idx}`));
    bulbGrp.position.set(bx, by, L.hookZ);
    const microTiltZ = (rand() - 0.5) * 0.06;
    const microTiltX = (rand() - 0.5) * 0.04;
    bulbGrp.rotation.set(microTiltX, 0, microTiltZ);
    animGroup.add(bulbGrp);

    const splice = makeMesh(`cable_splice_${idx}`, spliceGeo, matCable);
    bulbGrp.add(splice);

    const socketTopY = -L.dropLen;
    makeStrutBetween(
      `bulb_drop_cord_${idx}`,
      [0, -0.008 * S, 0],
      [0, socketTopY - 0.010 * S, 0],
      [0.0068 * S, 0.0068 * S],
      matCable,
      { embed: 0.008 * S, radialSeg: 8, parent: bulbGrp }
    );

    const socketMesh = makeMesh(`bulb_socket_${idx}`, socketGeo, matBrass);
    socketMesh.position.set(0, socketTopY, 0);
    bulbGrp.add(socketMesh);

    const globeOriginY = socketTopY - L.socketH;
    const filamentMesh = makeMesh(`bulb_filament_${idx}`, filamentGeo, matFilament, false);
    filamentMesh.position.set(0, globeOriginY, 0);
    bulbGrp.add(filamentMesh);

    const globeMesh = makeMesh(`bulb_glass_${idx}`, globeGeo, matGlass, false);
    globeMesh.position.set(0, globeOriginY, 0);
    bulbGrp.add(globeMesh);

    if (hasBulbCages && cageCollarGeo && cageRingGeo && cageApexGeo) {
      const collar = makeMesh(`bulb_cage_collar_${idx}`, cageCollarGeo, matIron);
      collar.position.set(0, globeOriginY + 0.008 * S, 0);
      collar.rotation.x = Math.PI * 0.5;
      bulbGrp.add(collar);

      const guardRing = makeMesh(`bulb_cage_ring_${idx}`, cageRingGeo, matIron);
      guardRing.position.set(0, globeOriginY - L.bulbH * 0.78, 0);
      guardRing.rotation.x = Math.PI * 0.5;
      bulbGrp.add(guardRing);

      const apexRing = makeMesh(`bulb_cage_apex_${idx}`, cageApexGeo, matIron);
      apexRing.position.set(0, globeOriginY - L.bulbH * 1.08, 0);
      apexRing.rotation.x = Math.PI * 0.5;
      bulbGrp.add(apexRing);

      for (let r = 0; r < ribGeos.length; r++) {
        const rib = makeMesh(`bulb_cage_rib_${idx}_${r + 1}`, ribGeos[r], matIron);
        rib.position.set(0, globeOriginY, 0);
        bulbGrp.add(rib);
      }
    }
  }

  spliceGeo.dispose();
  socketGeo.dispose();
  globeGeo.dispose();
  filamentGeo.dispose();
  if (cageCollarGeo) cageCollarGeo.dispose();
  if (cageRingGeo) cageRingGeo.dispose();
  if (cageApexGeo) cageApexGeo.dispose();
  for (const rg of ribGeos) rg.dispose();

  // Standard Sockets & Analytical Collider
  addSocket('wall_mount', animGroup, [0, L.anchorY, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: []
  });
  addSocket('snap_left', animGroup, [-L.halfSpan, L.hookY, L.hookZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('snap_right', animGroup, [L.halfSpan, L.hookY, L.hookZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_lightbulb_string',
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
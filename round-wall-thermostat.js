// Asset: round_wall_thermostat | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: rotary_mechanism | Pivot: wall-back (+Z front)
// Features: Knurled rotary dial ring, 512px circular gauge decal, domed crystal lens, mode toggle & night backlight

export const meta = {
  id: 'round_wall_thermostat',
  name: 'Round Wall Thermostat',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.16,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'rotary_dial', 'status_indicator', 'customizable_colorway'],
  sceneTags: ['thermostat', 'retro_tech', 'wall', 'dial', 'hvac', 'prop', 'smart_home'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall mounting plane and conduit wiring anchor',
    vfx_origin: 'Front dial center for status pulse or climate hologram signifier'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'champagne_brass',
      options: ['champagne_brass', 'brushed_chrome', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dialDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.18,
      min: 0.14,
      max: 0.24,
      step: 0.01
    },
    hasTrimPlate: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    targetTempRatio: {
      type: 'number',
      group: 'state',
      default: 0.55,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Champagne Dial',
      values: { colorway: 'champagne_brass', accentColor: '', dialDiameter: 0.18, hasTrimPlate: true, targetTempRatio: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Wall Puck',
      values: { colorway: 'brushed_chrome', accentColor: '', dialDiameter: 0.14, hasTrimPlate: false, targetTempRatio: 0.35, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Obsidian Controller',
      values: { colorway: 'matte_obsidian', accentColor: '', dialDiameter: 0.24, hasTrimPlate: true, targetTempRatio: 0.80, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Glow Heating',
      values: { colorway: 'matte_obsidian', accentColor: '#FF9E2C', dialDiameter: 0.19, hasTrimPlate: true, targetTempRatio: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Frameless Chrome',
      values: { colorway: 'brushed_chrome', accentColor: '#00E5FF', dialDiameter: 0.22, hasTrimPlate: false, targetTempRatio: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_light_switch',
    'retro_vent_grille',
    'smart_smoke_detector',
    'analog_wall_barometer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['champagne_brass', 'brushed_chrome', 'matte_obsidian'], 'champagne_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dialDiameter = clamp(options.dialDiameter, 0.14, 0.24, 0.18);
  const hasTrimPlate = options.hasTrimPlate !== undefined ? Boolean(options.hasTrimPlate) : true;
  const targetTempRatio = clamp(options.targetTempRatio, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, dialDiameter, hasTrimPlate, targetTempRatio, nightMode, scale: scaleVal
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
    champagne_brass: { plate: '#EAE4D8', body: '#6D675E', dark: '#272A30', metal: '#D4A857', hardware: '#B8C4D0', glow: '#FF9E2C' },
    brushed_chrome:  { plate: '#E4E9EF', body: '#525964', dark: '#1F242C', metal: '#C4CFD9', hardware: '#8F9BA8', glow: '#00E5FF' },
    matte_obsidian:  { plate: '#3A414A', body: '#2B3038', dark: '#171A20', metal: '#58616E', hardware: '#D4A24C', glow: '#FF6B35' }
  };
  const pal = PALETTES[colorway] || PALETTES.champagne_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rOuter = dialDiameter * 0.5 * S;
  const rWallCollar = rOuter * 0.90;
  const rDialInner = rOuter * 0.75;
  const rFaceDisk = rOuter * 0.72;
  const rLens = rOuter * 0.74;
  const rHub = rOuter * 0.15;
  const plateW = rOuter * 2.52;
  const plateH = rOuter * 2.38;
  const plateD = 0.016 * S;
  const baseZ = hasTrimPlate ? plateD : 0;
  const bodyDepth = 0.058 * S;
  const collarLen = 0.026 * S;
  const dialZ = baseZ + collarLen;
  const bezelLen = bodyDepth - collarLen;
  const faceZ = baseZ + bodyDepth - 0.015 * S;
  const glassZ = baseZ + bodyDepth - 0.005 * S;
  const dialAngleRad = -(targetTempRatio - 0.5) * 2.15;
  const tempCelsius = Math.round(15 + targetTempRatio * 15);
  const segRing = lodSeg(32, 16);

  const L = strictLayout({
    S, rOuter, rWallCollar, rDialInner, rFaceDisk, rLens, rHub,
    plateW, plateH, plateD, baseZ, bodyDepth, collarLen, dialZ, bezelLen,
    faceZ, glassZ, dialAngleRad, tempCelsius, segRing, hasTrimPlate
  });

  const matPlate = makeMat('mat_thermo_plate', 'secondary_trim', {
    color: pal.plate, roughness: 0.84, metalness: 0.02, weathering: 'none'
  });
  const matBody = makeMat('mat_thermo_body', 'primary_surface', {
    color: pal.body, roughness: 0.54, metalness: 0.06, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matDark = makeMat('mat_thermo_dark', 'primary_surface', {
    color: pal.dark, roughness: 0.72, metalness: 0.08
  });
  const matMetal = makeMat('mat_thermo_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matHardware = makeMat('mat_thermo_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_thermo_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_thermo_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_thermo_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    const bgGrad = ctx2d.createRadialGradient(cx, cy * 0.92, r * 0.1, cx, cy, r);
    bgGrad.addColorStop(0, '#2B313B');
    bgGrad.addColorStop(1, '#161920');
    ctx2d.fillStyle = bgGrad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#4B5566';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();

    const startA = Math.PI * 0.75;
    const endA = Math.PI * 2.25;
    const arcGrad = ctx2d.createLinearGradient(cx - r, cy, cx + r, cy);
    arcGrad.addColorStop(0, '#00C8FF');
    arcGrad.addColorStop(0.5, '#EEF5FB');
    arcGrad.addColorStop(1, '#FF8C2A');
    ctx2d.strokeStyle = arcGrad;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.80, startA, endA);
    ctx2d.stroke();

    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      const a = startA + t * (endA - startA);
      const isMajor = i % 5 === 0;
      const r0 = r * (isMajor ? 0.64 : 0.70);
      const r1 = r * 0.76;
      ctx2d.strokeStyle = isMajor ? '#F4F7FA' : '#8A95A5';
      ctx2d.lineWidth = isMajor ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.font = 'bold 92px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`${L.tempCelsius}°`, cx, cy - 12, w * 0.56);

    ctx2d.fillStyle = '#9BA8B8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('HEAT · AUTO', cx, cy + 72, w * 0.54);

    ctx2d.fillStyle = '#00C8FF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('15°', cx - r * 0.48, cy + r * 0.52, w * 0.22);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('30°', cx + r * 0.48, cy + r * 0.52, w * 0.22);
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.34,
    metalness: 0.08,
    emissive: '#DDEEFF',
    emissiveIntensity: nightMode ? 0.85 : 0.10,
    dayEmissive: '#DDEEFF',
    dayEmissiveIntensity: 0.10,
    nightEmissive: '#E6F4FF',
    nightEmissiveIntensity: 0.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.champagne_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_thermo_plate) matByName.mat_thermo_plate.color.set(p.plate);
    if (matByName.mat_thermo_body) matByName.mat_thermo_body.color.set(p.body);
    if (matByName.mat_thermo_dark) matByName.mat_thermo_dark.color.set(p.dark);
    if (matByName.mat_thermo_metal) matByName.mat_thermo_metal.color.set(p.metal);
    if (matByName.mat_thermo_hardware) matByName.mat_thermo_hardware.color.set(p.hardware);
    if (matByName.mat_thermo_glow) {
      matByName.mat_thermo_glow.color.set(gHex);
      setDayEmissive(matByName.mat_thermo_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_thermo_glow, gHex, 1.45);
    }
    if (matByName.mat_thermo_dial_decal) {
      setDayEmissive(matByName.mat_thermo_dial_decal, '#DDEEFF', 0.10);
      setNightEmissive(matByName.mat_thermo_dial_decal, '#E6F4FF', 0.85);
    }
  });

  if (L.hasTrimPlate) {
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.022 * S, {
      segments: 2, smoothness: 2.35
    }));
    const plateMesh = markNamedPart(makeMesh('thermostat_trim_plate', plateGeo, matPlate));
    plateMesh.position.set(0, 0, L.plateD * 0.5);
    animGroup.add(plateMesh);
    plateGeo.dispose();

    const screwHeadGeo = makeLatheProfile([
      [0, 0],
      [0.0085 * S, 0],
      [0.0085 * S, 0.0025 * S],
      [0.0065 * S, 0.0045 * S],
      [0, 0.0048 * S]
    ], 12);
    const screwSlotGeo = makeRoundedBox(0.011 * S, 0.0022 * S, 0.0022 * S, 0.0006 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const scX = sx * (L.plateW * 0.5 - 0.026 * S);
        const scY = sy * (L.plateH * 0.5 - 0.026 * S);
        const tag = `${sy > 0 ? 't' : 'b'}${sx > 0 ? 'l' : 'r'}`;
        const screw = makeMesh(`plate_screw_${tag}`, screwHeadGeo, matHardware);
        screw.rotation.x = Math.PI * 0.5;
        screw.position.set(scX, scY, L.plateD - 0.001 * S);
        animGroup.add(screw);

        const slot = makeMesh(`plate_screw_slot_${tag}`, screwSlotGeo, matDark, false);
        slot.position.set(scX, scY, L.plateD + 0.0038 * S);
        slot.rotation.z = 0.35 * sx * sy;
        animGroup.add(slot);
      }
    }
    screwHeadGeo.dispose();
    screwSlotGeo.dispose();
  }

  const gasketGeo = makeLatheProfile([
    [0, 0],
    [L.rWallCollar * 0.86, 0],
    [L.rWallCollar * 0.88, 0.004 * S],
    [0, 0.004 * S]
  ], L.segRing);
  const rearGasket = markNamedPart(makeMesh('rear_wiring_gasket', gasketGeo, matDark));
  rearGasket.rotation.x = Math.PI * 0.5;
  rearGasket.position.set(0, 0, 0.0005 * S);
  animGroup.add(rearGasket);
  gasketGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rWallCollar * 0.96, 0],
    [L.rWallCollar, 0.004 * S],
    [L.rWallCollar, L.collarLen - 0.003 * S],
    [L.rWallCollar * 0.95, L.collarLen + 0.004 * S],
    [0, L.collarLen + 0.004 * S]
  ], L.segRing);
  const collarMesh = markNamedPart(makeMesh('thermostat_wall_collar', collarGeo, matBody));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, 0, Math.max(0, L.baseZ - 0.004 * S));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const ventFinGeo = makeRoundedBox(0.018 * S, 0.0042 * S, 0.012 * S, 0.0012 * S, 1, 2.6);
  for (const sy of [1, -1]) {
    for (let i = -2; i <= 2; i++) {
      const ang = (i * 15) * (Math.PI / 180);
      const rVent = L.rWallCollar - 0.001 * S;
      const fin = makeMesh(`collar_vent_${sy > 0 ? 'top' : 'bot'}_${i + 3}`, ventFinGeo, matDark);
      fin.position.set(Math.sin(ang) * rVent, sy * Math.cos(ang) * rVent, L.baseZ + L.collarLen * 0.48);
      fin.rotation.z = -sy * ang;
      animGroup.add(fin);
    }
  }
  ventFinGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rOuter * 0.935, 0.0048 * S, 10, L.segRing);
  const glowRing = markNamedPart(makeMesh('thermostat_glow_ring', glowRingGeo, matGlow, false));
  glowRing.position.set(0, 0, L.dialZ - 0.001 * S);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  const coreDrumGeo = makeLatheProfile([
    [0, 0],
    [L.rFaceDisk, 0],
    [L.rFaceDisk, L.faceZ - L.baseZ],
    [L.rFaceDisk * 0.97, L.faceZ - L.baseZ + 0.002 * S],
    [0, L.faceZ - L.baseZ + 0.002 * S]
  ], L.segRing);
  const facePlateMesh = markNamedPart(makeMesh('thermostat_face_plate', coreDrumGeo, matDark));
  facePlateMesh.rotation.x = Math.PI * 0.5;
  facePlateMesh.position.set(0, 0, L.baseZ);
  animGroup.add(facePlateMesh);
  coreDrumGeo.dispose();

  const decalDiam = L.rFaceDisk * 1.84;
  mountSurfaceDecal('thermostat_dial_face', facePlateMesh, matDialDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0, L.dialZ], {
    role: 'dial_bezel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] },
    defaultOpenRatio: targetTempRatio
  }));
  const dialRotOffset = makeOffsetGroup(ringOuterPivot, 'dial_rot_offset', { rot: [0, 0, L.dialAngleRad] });

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rDialInner, 0],
    [L.rOuter * 0.97, 0],
    [L.rOuter, 0.004 * S],
    [L.rOuter, L.bezelLen - 0.006 * S],
    [L.rOuter * 0.94, L.bezelLen],
    [L.rDialInner + 0.004 * S, L.bezelLen],
    [L.rDialInner, L.bezelLen - 0.005 * S],
    [L.rDialInner, 0]
  ], L.segRing));
  const bezelMesh = markNamedPart(makeMesh('thermostat_dial_bezel', bezelGeo, matMetal));
  bezelMesh.rotation.x = Math.PI * 0.5;
  dialRotOffset.add(bezelMesh);
  bezelGeo.dispose();

  const knurlCount = 24;
  const knurlGeo = makeRoundedBox(0.0046 * S, 0.0048 * S, L.bezelLen * 0.68, 0.0014 * S, 1, 2.4);
  for (let k = 0; k < knurlCount; k++) {
    const ka = (k / knurlCount) * Math.PI * 2;
    const rib = makeMesh(`dial_knurl_${k + 1}`, knurlGeo, matMetal, false);
    rib.position.set(Math.cos(ka) * (L.rOuter - 0.0006 * S), Math.sin(ka) * (L.rOuter - 0.0006 * S), L.bezelLen * 0.46);
    rib.rotation.z = ka;
    dialRotOffset.add(rib);
  }
  knurlGeo.dispose();

  const pipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.018 * S, 0.007 * S, 0.0022 * S, 1, 2.6));
  const indexPip = markNamedPart(makeMesh('thermostat_dial_index_pip', pipGeo, matGlow, false));
  indexPip.position.set(0, (L.rOuter + L.rDialInner) * 0.5, L.bezelLen - 0.001 * S);
  dialRotOffset.add(indexPip);
  pipGeo.dispose();

  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0, L.faceZ + 0.005 * S], {
    role: 'temp_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] },
    defaultOpenRatio: targetTempRatio
  }));
  const pointerRotOffset = makeOffsetGroup(ringInnerPivot, 'pointer_rot_offset', { rot: [0, 0, L.dialAngleRad] });

  const hubGeo = makeLatheProfile([
    [0, 0],
    [L.rHub, 0],
    [L.rHub * 0.92, 0.0055 * S],
    [L.rHub * 0.55, 0.0078 * S],
    [0, 0.0082 * S]
  ], 18);
  const hubMesh = markNamedPart(makeMesh('thermostat_center_hub', hubGeo, matHardware));
  hubMesh.rotation.x = Math.PI * 0.5;
  pointerRotOffset.add(hubMesh);
  hubGeo.dispose();

  const needleLen = L.rFaceDisk * 0.78;
  const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.0055 * S, -L.rHub * 0.65],
    [0.0055 * S, -L.rHub * 0.65],
    [0.0024 * S, needleLen],
    [0, needleLen + 0.006 * S],
    [-0.0024 * S, needleLen]
  ], 0.0032 * S, 0.0008 * S, { axis: 'z', cornerRadius: 0.0008 * S, bevelSegments: 1 }));
  const needleMesh = markNamedPart(makeMesh('thermostat_temp_needle', needleGeo, matGlow, false));
  needleMesh.position.set(0, 0, 0.0032 * S);
  pointerRotOffset.add(needleMesh);
  needleGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0],
    [L.rLens, 0],
    [L.rLens, 0.0028 * S],
    [L.rLens * 0.72, 0.0072 * S],
    [L.rLens * 0.36, 0.0096 * S],
    [0, 0.0104 * S]
  ], L.segRing);
  const glassLens = markNamedPart(makeMesh('thermostat_glass_lens', lensGeo, matGlass, false));
  glassLens.rotation.x = Math.PI * 0.5;
  glassLens.position.set(0, 0, L.glassZ);
  animGroup.add(glassLens);
  lensGeo.dispose();

  const podX = L.rOuter * 0.66;
  const podY = -L.rOuter * 0.76;
  const podZ = L.baseZ + 0.011 * S;
  const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.022 * S, 0.007 * S, 1, 2.5));
  const statusPod = markNamedPart(makeMesh('thermostat_status_pod', podGeo, matBody));
  statusPod.position.set(podX, podY, podZ);
  statusPod.rotation.z = 0.62;
  animGroup.add(statusPod);
  podGeo.dispose();

  const ledBezelGeo = new THREE.TorusGeometry(0.0065 * S, 0.0018 * S, 8, 14);
  const ledBezel = makeMesh('thermostat_led_bezel', ledBezelGeo, matHardware, false);
  ledBezel.position.set(podX, podY, podZ + 0.0108 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0052 * S, 10, 8);
  const statusLed = markNamedPart(makeMesh('thermostat_status_led', ledGeo, matGlow, false));
  statusLed.position.set(podX, podY, podZ + 0.0102 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  const swX = -L.rOuter * 0.66;
  const swY = -L.rOuter * 0.76;
  const swZ = L.baseZ + 0.011 * S;
  const swHousingGeo = makeRecessedPanel(0.032 * S, 0.032 * S, 0.022 * S, 0.006 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' });
  const swHousing = markNamedPart(makeMesh('thermostat_mode_housing', swHousingGeo, matBody));
  swHousing.position.set(swX, swY, swZ);
  animGroup.add(swHousing);
  swHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [swX, swY, swZ + 0.004 * S], {
    role: 'mode_toggle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [-0.32, 0, 0] });
  const leverBatGeo = makeLatheProfile([
    [0, 0],
    [0.0034 * S, 0],
    [0.0026 * S, 0.008 * S],
    [0.0048 * S, 0.016 * S],
    [0.0042 * S, 0.019 * S],
    [0, 0.0198 * S]
  ], 12);
  const leverBat = markNamedPart(makeMesh('thermostat_mode_lever', leverBatGeo, matHardware));
  leverBat.rotation.x = Math.PI * 0.5;
  leverOffset.add(leverBat);
  leverBatGeo.dispose();

  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['pipe_port']
  });
  addSocket('vfx_origin', animGroup, [0, 0, L.glassZ + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_thermostat_body',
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
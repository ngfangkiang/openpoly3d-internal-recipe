// Asset: par_stage_spotlight | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// PAR64 floor-standing stage spotlight with dual scissor yoke, articulated tilt head, rear DMX-512 panel, and optional 4-leaf barn doors.
// Rig: static_diorama + lamp_head_pivot (X-tilt) + core_pivot (emissive emitter) | alignMode: bottom-only.

export const meta = {
  id: 'par_stage_spotlight',
  name: 'PAR Stage Spotlight',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'articulated_tilt', 'customizable_colorway'],
  sceneTags: ['stage', 'spotlight', 'par64', 'lighting', 'concert', 'lamp', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    beam_emitter: 'Front optical aperture for volumetric light cone or stage beam VFX',
    truss_mount: 'Lower yoke center clamp point for mounting onto overhead stage trusses or floor stands'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_black',
      options: ['matte_black', 'brushed_chrome', 'road_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.52,
      step: 0.02
    },
    hasBarnDoors: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAngleDeg: {
      type: 'number',
      group: 'state',
      default: -15,
      min: -45,
      max: 45,
      step: 5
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
      label: 'Touring Matte PAR64',
      values: { colorway: 'matte_black', accentColor: '', barrelLength: 0.42, hasBarnDoors: true, tiltAngleDeg: -15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short-Nose Floor Can',
      values: { colorway: 'brushed_chrome', accentColor: '', barrelLength: 0.32, hasBarnDoors: false, tiltAngleDeg: -25, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Long-Nose Concert PAR',
      values: { colorway: 'road_brass', accentColor: '#FF3B6B', barrelLength: 0.52, hasBarnDoors: true, tiltAngleDeg: -10, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Live Stage Beam Mode',
      values: { colorway: 'matte_black', accentColor: '#00E5FF', barrelLength: 0.44, hasBarnDoors: true, tiltAngleDeg: -20, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open-Face Chrome Wash',
      values: { colorway: 'brushed_chrome', accentColor: '#FF9E2C', barrelLength: 0.38, hasBarnDoors: false, tiltAngleDeg: 10, nightMode: true, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_truss_pillar',
    'dmx_lighting_console',
    'stage_floor_monitor_speaker',
    'vintage_tripod_fresnel_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_black', 'brushed_chrome', 'road_brass'], 'matte_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 0.32, 0.52, 0.42);
  const hasBarnDoors = options.hasBarnDoors !== undefined ? Boolean(options.hasBarnDoors) : true;
  const tiltAngleDeg = clamp(options.tiltAngleDeg, -45, 45, -15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelLength, hasBarnDoors, tiltAngleDeg, nightMode, scale: scaleVal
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
    matte_black:    { housing: '#2B303A', yoke: '#3A414D', hardware: '#B8C4D0', rubber: '#1F232A', reflector: '#DCE5EE', beam: '#FF9E2C' },
    brushed_chrome: { housing: '#B8C4D0', yoke: '#4D5563', hardware: '#D4A24C', rubber: '#262B33', reflector: '#EEF5FB', beam: '#00E5FF' },
    road_brass:     { housing: '#5E4934', yoke: '#3B342E', hardware: '#D4A24C', rubber: '#23201E', reflector: '#F0DEC0', beam: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_black;
  const beamHex = resolveHex(accentColor, pal.beam);

  const S = scaleVal;
  const rBarrel = 0.132 * S;
  const barrelLen = barrelLength * S;
  const halfLen = barrelLen * 0.5;
  const cavityDepth = 0.095 * S;
  const footH = 0.024 * S;
  const baseBarH = 0.022 * S;
  const baseBarY = footH + baseBarH * 0.5;
  const yokeHalfW = rBarrel + 0.044 * S;
  const yokeArmW = 0.018 * S;
  const yokeArmD = 0.042 * S;
  const footSpreadZ = 0.145 * S;
  const yokePivotY = baseBarY + rBarrel + 0.135 * S;
  const rKnob = 0.036 * S;
  const gelFrameSize = rBarrel * 2.16;
  const gelFrameDepth = 0.026 * S;
  const dmxW = 0.148 * S;
  const dmxH = 0.092 * S;
  const dmxD = 0.046 * S;
  const tiltRad = (tiltAngleDeg * Math.PI) / 180;

  const L = strictLayout({
    S, rBarrel, barrelLen, halfLen, cavityDepth,
    footH, baseBarH, baseBarY, yokeHalfW, yokeArmW, yokeArmD,
    footSpreadZ, yokePivotY, rKnob, gelFrameSize, gelFrameDepth,
    dmxW, dmxH, dmxD, tiltRad, hasBarnDoors
  });

  const matHousing = makeMat('mat_par_housing', 'primary_surface', {
    color: pal.housing,
    roughness: colorway === 'brushed_chrome' ? 0.30 : 0.44,
    metalness: colorway === 'brushed_chrome' ? 0.56 : 0.46,
    hdrMetalness: colorway === 'brushed_chrome' ? 0.90 : 0.78,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matYoke = makeMat('mat_par_yoke', 'secondary_trim', {
    color: pal.yoke,
    roughness: 0.52,
    metalness: 0.44,
    hdrMetalness: 0.76,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matHardware = makeMat('mat_par_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_par_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matReflector = makeMat('mat_par_reflector', 'metal_hardware', {
    color: pal.reflector,
    roughness: 0.16,
    metalness: 0.58,
    hdrMetalness: 0.92,
    aoAxis: 'radial_z'
  });
  const matLens = makeMat('mat_par_lens', 'glass_clear', {
    color: '#D8F0FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.40,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matEmitter = makeMat('mat_par_emitter', 'emissive_core', {
    color: beamHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beamHex,
    emissiveIntensity: nightMode ? 2.15 : 0.28,
    dayEmissive: beamHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: beamHex,
    nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });

  const matDmxDecal = makeCanvasDecal('mat_par_dmx_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#525964';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#0A0D11';
    ctx2d.fillRect(28, 28, 220, 92);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(28, 28, 220, 92);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 58px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('A001', 138, 76, 196);

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('DMX-512', 274, 56, 210);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('PAR-64 LED', 274, 92, 210);

    const btnLabels = ['MENU', 'UP', 'DN', 'ENT'];
    for (let i = 0; i < 4; i++) {
      const bx = 34 + i * 116;
      ctx2d.fillStyle = '#2E3440';
      ctx2d.fillRect(bx, 150, 92, 54);
      ctx2d.strokeStyle = '#7A828E';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(bx, 150, 92, 54);
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(btnLabels[i], bx + 46, 178, 80);
    }

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(466, 56, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512,
    height: 256,
    roughness: 0.28,
    metalness: 0.12,
    transparent: false,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.12,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 0.72
  });

  const matSpecDecal = makeCanvasDecal('mat_par_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20252E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(16, 16, w - 32, 34);
    ctx2d.fillStyle = '#181C22';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PAR-64 STAGE PRO', w * 0.5, 33, w - 48);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('240V · 50/60Hz · IP20', w * 0.5, 86, w - 48);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_black;
    const bHex = rHex(applied.accentColor, p.beam);
    if (matByName.mat_par_housing) {
      matByName.mat_par_housing.color.set(p.housing);
      setBasePbr(matByName.mat_par_housing, {
        roughness: applied.colorway === 'brushed_chrome' ? 0.30 : 0.44,
        metalness: applied.colorway === 'brushed_chrome' ? 0.56 : 0.46,
        hdrMetalness: applied.colorway === 'brushed_chrome' ? 0.90 : 0.78
      });
    }
    if (matByName.mat_par_yoke) matByName.mat_par_yoke.color.set(p.yoke);
    if (matByName.mat_par_hardware) matByName.mat_par_hardware.color.set(p.hardware);
    if (matByName.mat_par_rubber) matByName.mat_par_rubber.color.set(p.rubber);
    if (matByName.mat_par_reflector) matByName.mat_par_reflector.color.set(p.reflector);
    if (matByName.mat_par_emitter) {
      matByName.mat_par_emitter.color.set(bHex);
      setDayEmissive(matByName.mat_par_emitter, bHex, 0.28);
      setNightEmissive(matByName.mat_par_emitter, bHex, 2.15);
    }
    if (matByName.mat_par_dmx_decal) {
      setDayEmissive(matByName.mat_par_dmx_decal, '#00E5FF', 0.12);
      setNightEmissive(matByName.mat_par_dmx_decal, '#00E5FF', 0.72);
    }
  });

  // ---- 1. Floor-Standing Split Dual-Yoke Base (grounded at y = 0) ----
  const baseCrossW = L.yokeHalfW * 2.0 + L.yokeArmW;
  const floorBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(baseCrossW, L.baseBarH, 0.036 * S, 0.006 * S, 2, 2.6));
  const frontFloorBar = markNamedPart(makeMesh('yoke_base_bar_front', floorBarGeo, matYoke));
  frontFloorBar.position.set(0, L.baseBarY, L.footSpreadZ);
  animGroup.add(frontFloorBar);

  const rearFloorBar = markNamedPart(makeMesh('yoke_base_bar_rear', floorBarGeo, matYoke));
  rearFloorBar.position.set(0, L.baseBarY, -L.footSpreadZ);
  animGroup.add(rearFloorBar);
  floorBarGeo.dispose();

  const centerSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.baseBarH * 0.92, L.footSpreadZ * 2.0 + 0.012 * S, 0.006 * S, 2, 2.6));
  const centerSpine = markNamedPart(makeMesh('yoke_base_spine', centerSpineGeo, matYoke));
  centerSpine.position.set(0, L.baseBarY + 0.001 * S, 0);
  animGroup.add(centerSpine);
  centerSpineGeo.dispose();

  const clampBossGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.026 * S, 0.018 * S],
    [0.018 * S, 0.024 * S],
    [0.018 * S, 0.036 * S],
    [0, 0.036 * S]
  ], lodSeg(14, 10), null, 40);
  const clampBoss = markNamedPart(makeMesh('truss_clamp_boss', clampBossGeo, matHardware));
  clampBoss.position.set(0, L.baseBarY + L.baseBarH * 0.42, 0);
  animGroup.add(clampBoss);
  clampBossGeo.dispose();

  const footPadGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.028 * S, L.footH * 0.35],
    [0.023 * S, L.footH],
    [0.018 * S, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], lodSeg(14, 10), null, 45);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fPad = makeMesh(`yoke_foot_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
      fPad.position.set(sx * (L.yokeHalfW - 0.012 * S), 0, sz * L.footSpreadZ);
      animGroup.add(fPad);
    }
  }
  footPadGeo.dispose();

  const yokeArmH = L.yokePivotY - L.baseBarY + 0.024 * S;
  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeArmW, yokeArmH, L.yokeArmD, 0.005 * S, 2, 2.5));
  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.42, 0],
    [L.rKnob * 0.42, 0.012 * S],
    [L.rKnob, 0.016 * S],
    [L.rKnob, 0.032 * S],
    [L.rKnob * 0.72, 0.038 * S],
    [0, 0.038 * S]
  ], lodSeg(16, 10), null, 38);
  const washerGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.62, 0],
    [L.rKnob * 0.62, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(14, 10), null, 40);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const armX = sx * L.yokeHalfW;

    const armMesh = markNamedPart(makeMesh(`yoke_arm_${sideTag}`, yokeArmGeo, matYoke));
    armMesh.position.set(armX, L.baseBarY + yokeArmH * 0.5 - 0.008 * S, 0);
    animGroup.add(armMesh);

    makeStrutBetween(`yoke_brace_front_${sideTag}`,
      [armX, L.baseBarY, L.footSpreadZ - 0.006 * S],
      [armX, L.yokePivotY - 0.055 * S, 0.008 * S],
      [0.011 * S, 0.010 * S], matYoke, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(`yoke_brace_rear_${sideTag}`,
      [armX, L.baseBarY, -L.footSpreadZ + 0.006 * S],
      [armX, L.yokePivotY - 0.055 * S, -0.008 * S],
      [0.011 * S, 0.010 * S], matYoke, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );

    const washer = makeMesh(`yoke_washer_${sideTag}`, washerGeo, matHardware);
    washer.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    washer.position.set(armX - sx * (L.yokeArmW * 0.5 + 0.008 * S), L.yokePivotY, 0);
    animGroup.add(washer);

    const knob = markNamedPart(makeMesh(`yoke_lock_knob_${sideTag}`, knobGeo, matRubber));
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(armX + sx * (L.yokeArmW * 0.42), L.yokePivotY, 0);
    animGroup.add(knob);

    makeStrutBetween(`yoke_trunnion_axle_${sideTag}`,
      [armX, L.yokePivotY, 0],
      [sx * (L.rBarrel - 0.022 * S), L.yokePivotY, 0],
      0.013 * S, matHardware, { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    );
  }
  yokeArmGeo.dispose(); knobGeo.dispose(); washerGeo.dispose();

  // Asymmetric focal detail on right (-X) yoke arm: braided safety tether clip
  const tetherGeo = makeTaperedTube([
    [-L.yokeHalfW + 0.004 * S, L.yokePivotY - 0.06 * S, -0.016 * S],
    [-L.yokeHalfW - 0.022 * S, L.yokePivotY - 0.11 * S, -0.048 * S],
    [-L.yokeHalfW - 0.014 * S, L.baseBarY + 0.05 * S, -0.072 * S],
    [-L.yokeHalfW + 0.004 * S, L.baseBarY + 0.01 * S, -L.footSpreadZ * 0.72]
  ], 0.0055 * S, 16, 6, { capEnds: true });
  const safetyTether = makeMesh('yoke_safety_tether_r', tetherGeo, matHardware);
  animGroup.add(safetyTether);
  tetherGeo.dispose();

  // ---- 2. Articulated PAR64 Barrel Assembly (Zeroed Rest Pose) ----
  const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', animGroup, [0, L.yokePivotY, 0], {
    role: 'lamp_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] },
    defaultOpenRatio: 0
  }));
  const lampHeadOffset = makeOffsetGroup(lampHeadPivot, 'lamp_head_offset', { rot: [L.tiltRad, 0, 0] });

  const rRear = L.rBarrel * 0.86;
  const rMid = L.rBarrel * 0.96;
  const barrelProfile = [
    [0, -L.halfLen],
    [rRear * 0.82, -L.halfLen],
    [rRear, -L.halfLen + 0.024 * S],
    [rRear, -L.halfLen * 0.42],
    [rMid, -L.halfLen * 0.28],
    [L.rBarrel, L.halfLen * 0.25],
    [L.rBarrel * 1.03, L.halfLen - 0.028 * S],
    [L.rBarrel * 1.03, L.halfLen],
    [L.rBarrel * 0.88, L.halfLen],
    [L.rBarrel * 0.84, L.halfLen - L.cavityDepth],
    [0, L.halfLen - L.cavityDepth - 0.012 * S]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, lodSeg(28, 18), null, 38);
  const barrelMesh = markNamedPart(makeMesh('par_barrel_body', barrelGeo, matHousing));
  barrelMesh.rotation.x = Math.PI * 0.5;
  lampHeadOffset.add(barrelMesh);
  barrelGeo.dispose();

  // Circumferential cooling fins along rear half
  const finRingGeo = makeLatheProfile([
    [rRear * 0.96, -0.005 * S],
    [L.rBarrel * 1.045, -0.005 * S],
    [L.rBarrel * 1.06, 0],
    [L.rBarrel * 1.045, 0.005 * S],
    [rRear * 0.96, 0.005 * S]
  ], lodSeg(24, 16), null, 45);
  for (let i = 0; i < 4; i++) {
    const zFin = -L.halfLen * 0.72 + i * (L.barrelLen * 0.115);
    const fin = makeMesh(`par_cooling_fin_${i + 1}`, finRingGeo, matYoke);
    fin.rotation.x = Math.PI * 0.5;
    fin.position.set(0, 0, zFin);
    lampHeadOffset.add(fin);
  }
  finRingGeo.dispose();

  // Side trunnion boss collars on the barrel
  const bossGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.028 * S, 0.022 * S],
    [0.020 * S, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(14, 10), null, 40);
  for (const sx of [-1, 1]) {
    const boss = makeMesh(`barrel_trunnion_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matHardware);
    boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    boss.position.set(sx * (L.rBarrel - 0.012 * S), 0, 0);
    lampHeadOffset.add(boss);
  }
  bossGeo.dispose();

  // Top aiming grab handle (strong top_down & back_34 silhouette)
  const handleGeo = makeTaperedTube([
    [-0.068 * S, L.rBarrel * 0.82, -L.halfLen * 0.68],
    [-0.068 * S, L.rBarrel * 1.24, -L.halfLen * 0.68],
    [0, L.rBarrel * 1.30, -L.halfLen * 0.68],
    [0.068 * S, L.rBarrel * 1.24, -L.halfLen * 0.68],
    [0.068 * S, L.rBarrel * 0.82, -L.halfLen * 0.68]
  ], 0.011 * S, 20, 8, { capEnds: true });
  const aimHandle = markNamedPart(makeMesh('par_aim_handle', handleGeo, matRubber));
  lampHeadOffset.add(aimHandle);
  handleGeo.dispose();

  // Asymmetric left-flank (+X) serialized spec plate (behind yoke arm)
  const specPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.064 * S, 0.118 * S, 0.004 * S, 1, 2.8));
  const specPlate = makeMesh('par_spec_plate_l', specPlateGeo, matYoke);
  specPlate.position.set(rRear + 0.002 * S, 0.018 * S, -L.halfLen * 0.44);
  lampHeadOffset.add(specPlate);
  specPlateGeo.dispose();

  mountSurfaceDecal('par_spec_plate_decal', specPlate, matSpecDecal, [0.104 * S, 0.052 * S], {
    face: '+x',
    surfaceOffset: 0.0045 * S,
    parent: lampHeadOffset
  });

  // ---- 3. Rear DMX-512 Control Module & Ports (back_34 hero detail) ----
  const dmxBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dmxW, L.dmxH, L.dmxD, 0.008 * S, 2, 2.6));
  const rearDmxBox = markNamedPart(makeMesh('par_rear_dmx_box', dmxBoxGeo, matYoke));
  rearDmxBox.position.set(0, 0.012 * S, -L.halfLen - L.dmxD * 0.34);
  lampHeadOffset.add(rearDmxBox);
  dmxBoxGeo.dispose();

  mountSurfaceDecal('par_dmx_panel_decal', rearDmxBox, matDmxDecal, [L.dmxW * 0.86, L.dmxH * 0.78], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: lampHeadOffset
  });

  const xlrGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.018 * S],
    [0.014 * S, 0.022 * S],
    [0.011 * S, 0.022 * S],
    [0.011 * S, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(12, 8), null, 40);
  for (const [tag, px] of [['in', -0.044 * S], ['out', 0.044 * S]]) {
    const port = makeMesh(`par_dmx_port_${tag}`, xlrGeo, matHardware);
    port.rotation.x = -Math.PI * 0.5;
    port.position.set(px, -0.058 * S, -L.halfLen + 0.004 * S);
    lampHeadOffset.add(port);
  }
  xlrGeo.dispose();

  // Power cable strain relief + pigtail loop at bottom-rear
  const cordGeo = makeTaperedTube([
    [0, -0.062 * S, -L.halfLen + 0.006 * S],
    [0, -0.072 * S, -L.halfLen - 0.044 * S],
    [-0.032 * S, -0.102 * S, -L.halfLen - 0.052 * S],
    [-0.058 * S, -0.118 * S, -L.halfLen - 0.018 * S]
  ], [0.011 * S, 0.008 * S, 0.007 * S, 0.007 * S], 14, 7, { capEnds: true });
  const powerCord = makeMesh('par_power_pigtail', cordGeo, matRubber);
  lampHeadOffset.add(powerCord);
  cordGeo.dispose();

  // ---- 4. Optical Core (core_pivot) + Parabolic Reflector + Fresnel Lens ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lampHeadOffset, [0, 0, L.halfLen - L.cavityDepth * 0.52], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const reflectorGeo = makeLatheProfile([
    [0, -0.034 * S],
    [L.rBarrel * 0.42, -0.028 * S],
    [L.rBarrel * 0.72, 0.002 * S],
    [L.rBarrel * 0.83, 0.036 * S],
    [L.rBarrel * 0.80, 0.038 * S],
    [L.rBarrel * 0.68, 0.006 * S],
    [L.rBarrel * 0.38, -0.022 * S],
    [0, -0.026 * S]
  ], lodSeg(24, 16), null, 45);
  const reflectorMesh = markNamedPart(makeMesh('par_reflector_dish', reflectorGeo, matReflector, false));
  reflectorMesh.rotation.x = Math.PI * 0.5;
  corePivot.add(reflectorMesh);
  reflectorGeo.dispose();

  const emitterCenterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 1)));
  const emitterCenter = markNamedPart(makeMesh('par_emitter_center', emitterCenterGeo, matEmitter, false));
  emitterCenter.scale.set(1, 1, 0.55);
  emitterCenter.position.set(0, 0, -0.014 * S);
  corePivot.add(emitterCenter);
  emitterCenterGeo.dispose();

  const diodeGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const diode = makeMesh(`par_emitter_diode_${i + 1}`, diodeGeo, matEmitter, false);
    diode.scale.set(1, 1, 0.55);
    diode.position.set(Math.cos(ang) * 0.056 * S, Math.sin(ang) * 0.056 * S, -0.002 * S);
    corePivot.add(diode);
  }
  diodeGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0.012 * S],
    [L.rBarrel * 0.36, 0.010 * S],
    [L.rBarrel * 0.64, 0.005 * S],
    [L.rBarrel * 0.85, 0],
    [L.rBarrel * 0.85, -0.006 * S],
    [0, -0.006 * S]
  ], lodSeg(24, 16), null, 50);
  const fresnelLens = markNamedPart(makeMesh('par_fresnel_lens', lensGeo, matLens, false));
  fresnelLens.rotation.x = Math.PI * 0.5;
  fresnelLens.position.set(0, 0, L.halfLen - 0.014 * S);
  lampHeadOffset.add(fresnelLens);
  lensGeo.dispose();

  // ---- 5. Front Color-Gel Frame Holder + Optional 4-Leaf Barn Doors ----
  const frameBarThick = 0.022 * S;
  const frameSpan = L.gelFrameSize;
  const frameZ = L.halfLen + L.gelFrameDepth * 0.28;

  const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameSpan, frameBarThick, L.gelFrameDepth, 0.004 * S, 1, 2.8));
  const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameBarThick, frameSpan - frameBarThick * 1.6, L.gelFrameDepth, 0.004 * S, 1, 2.8));

  for (const [tag, fy] of [['top', frameSpan * 0.5 - frameBarThick * 0.5], ['bot', -(frameSpan * 0.5 - frameBarThick * 0.5)]]) {
    const hBar = makeMesh(`gel_frame_${tag}`, hBarGeo, matYoke);
    hBar.position.set(0, fy, frameZ);
    lampHeadOffset.add(hBar);
  }
  for (const [tag, fx] of [['l', frameSpan * 0.5 - frameBarThick * 0.5], ['r', -(frameSpan * 0.5 - frameBarThick * 0.5)]]) {
    const vBar = makeMesh(`gel_frame_${tag}`, vBarGeo, matYoke);
    vBar.position.set(fx, 0, frameZ);
    lampHeadOffset.add(vBar);
  }
  hBarGeo.dispose(); vBarGeo.dispose();

  // Top spring-loaded gel frame latch
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.026 * S, 0.004 * S, 1, 2.8));
  const gelLatch = markNamedPart(makeMesh('gel_frame_latch_top', latchGeo, matHardware));
  gelLatch.position.set(0, frameSpan * 0.5 + 0.006 * S, frameZ - 0.002 * S);
  lampHeadOffset.add(gelLatch);
  latchGeo.dispose();

  if (L.hasBarnDoors) {
    const leafRootW = frameSpan * 0.84;
    const leafTipW = frameSpan * 1.12;
    const leafLen = 0.145 * S;
    const leafThick = 0.008 * S;
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-leafRootW * 0.5, 0],
      [leafRootW * 0.5, 0],
      [leafTipW * 0.5, leafLen],
      [-leafTipW * 0.5, leafLen]
    ], leafThick, 0.0025 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));

    const hingePinGeo = makeLatheProfile([
      [0, -leafRootW * 0.36],
      [0.008 * S, -leafRootW * 0.36],
      [0.008 * S, leafRootW * 0.36],
      [0, leafRootW * 0.36]
    ], 10, null, 40);

    const openFlare = 0.62;
    const edgeOff = frameSpan * 0.5 - 0.006 * S;
    const hingeZ = frameZ + L.gelFrameDepth * 0.5;

    const leafSpecs = [
      { tag: 'top', pos: [0, edgeOff, hingeZ], rot: [Math.PI * 0.5 - openFlare, 0, 0], pinRot: [0, 0, Math.PI * 0.5] },
      { tag: 'bot', pos: [0, -edgeOff, hingeZ], rot: [-Math.PI * 0.5 + openFlare, 0, Math.PI], pinRot: [0, 0, Math.PI * 0.5] },
      { tag: 'l',   pos: [edgeOff, 0, hingeZ], rot: [0, Math.PI * 0.5 - openFlare, -Math.PI * 0.5], pinRot: [0, 0, 0] },
      { tag: 'r',   pos: [-edgeOff, 0, hingeZ], rot: [0, -Math.PI * 0.5 + openFlare, Math.PI * 0.5], pinRot: [0, 0, 0] }
    ];

    for (const sp of leafSpecs) {
      const hinge = makeMesh(`barndoor_hinge_${sp.tag}`, hingePinGeo, matHardware);
      hinge.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
      hinge.rotation.set(sp.pinRot[0], sp.pinRot[1], sp.pinRot[2]);
      lampHeadOffset.add(hinge);

      const leaf = markNamedPart(makeMesh(`barndoor_leaf_${sp.tag}`, leafGeo, matYoke));
      leaf.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
      leaf.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
      lampHeadOffset.add(leaf);
    }
    leafGeo.dispose();
    hingePinGeo.dispose();
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('beam_emitter', lampHeadOffset, [0, 0, L.halfLen + L.gelFrameDepth + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('truss_mount', animGroup, [0, L.baseBarY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_par_spotlight',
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
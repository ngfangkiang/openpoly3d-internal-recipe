// Asset: creature_leg_joint | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Zeroed Rest Pose + Telescoping Pistons)

export const meta = {
  id: 'creature_leg_joint',
  name: 'Biomechanical Creature Leg Joint',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'articulated_joint', 'pipe_ports'],
  sceneTags: ['creature', 'leg', 'joint', 'biomech', 'cybernetic', 'space', 'machinery', 'actuator'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Lower plinth limb-mount port for attaching a tibia foot or chassis strut',
    port_b: 'Upper femur flange port for mounting to a creature hip or pelvis socket'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'xenochitin_teal',
      options: ['xenochitin_teal', 'obsidian_crimson', 'brass_carapace']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    teethCount: {
      type: 'number',
      group: 'proportion',
      default: 12,
      min: 10,
      max: 16,
      step: 2
    },
    hasArmorShield: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    flexAngleDeg: {
      type: 'number',
      group: 'state',
      default: 15,
      min: 0,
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Xenochitin Biomech Joint',
      values: { colorway: 'xenochitin_teal', accentColor: '', teethCount: 12, hasArmorShield: true, flexAngleDeg: 15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Exposed Light Actuator',
      values: { colorway: 'obsidian_crimson', accentColor: '', teethCount: 10, hasArmorShield: false, flexAngleDeg: 0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Kaiju Knee Assembly',
      values: { colorway: 'brass_carapace', accentColor: '', teethCount: 16, hasArmorShield: true, flexAngleDeg: 30, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Overcharged Night Synovial',
      values: { colorway: 'xenochitin_teal', accentColor: '#00E5FF', teethCount: 14, hasArmorShield: true, flexAngleDeg: 25, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Telemetry Frame',
      values: { colorway: 'obsidian_crimson', accentColor: '#FF9E2C', teethCount: 12, hasArmorShield: false, flexAngleDeg: 35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'creature_claw_foot',
    'creature_hip_socket',
    'biomech_tendon_conduit',
    'xenotech_spine_segment'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeCurvedPatch,
    buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
    bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['xenochitin_teal', 'obsidian_crimson', 'brass_carapace'], 'xenochitin_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const teethCount = clampInt(options.teethCount, 10, 16, 12);
  const hasArmorShield = options.hasArmorShield !== undefined ? Boolean(options.hasArmorShield) : true;
  const flexAngleDeg = clamp(options.flexAngleDeg, 0, 45, 15);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, teethCount, hasArmorShield, flexAngleDeg, nightMode, scale: S });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    xenochitin_teal:  { carapace: '#2D6B6F', alloy: '#4A5462', gear: '#B8C4D0', bone: '#D8CDB8', rubber: '#262A32', glow: '#00E5FF' },
    obsidian_crimson: { carapace: '#3B2832', alloy: '#363C46', gear: '#C94B56', bone: '#C8B9A6', rubber: '#1F2229', glow: '#FF3B6B' },
    brass_carapace:   { carapace: '#4D5A3E', alloy: '#3E444D', gear: '#D4A24C', bone: '#DECBA8', rubber: '#282624', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.xenochitin_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    baseW: 0.62 * S,
    baseH: 0.12 * S,
    baseD: 0.66 * S,
    padH: 0.036 * S,
    tibiaH: 0.56 * S,
    kneeY: 0.72 * S,
    kneeZ: 0.04 * S,
    yokeHalfX: 0.195 * S,
    rGear: 0.185 * S,
    rCondyle: 0.125 * S,
    rCore: 0.068 * S,
    femurLen: 0.64 * S,
    femurFwd: -0.08 * S,
    rFlange: 0.19 * S,
    rGauge: 0.095 * S,
    rPistonOuter: 0.032 * S,
    rPistonInner: 0.018 * S,
    smooth: roleProfile.smoothness || 2.4
  });

  const matCarapace = makeMat('mat_joint_carapace', 'primary_surface', {
    color: pal.carapace, roughness: 0.44, metalness: 0.08, microKind: 'scales', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matAlloy = makeMat('mat_joint_alloy', 'metal_hardware', {
    color: pal.alloy, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'panel_lines'
  });
  const matGear = makeMat('mat_joint_gear', 'metal_hardware', {
    color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
  });
  const matChrome = makeMat('mat_joint_chrome', 'metal_hardware', {
    color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBone = makeMat('mat_joint_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.68, metalness: 0.03, microKind: 'horn_bone'
  });
  const matRubber = makeMat('mat_joint_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_joint_bio_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matGauge = makeCanvasDecal('mat_joint_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#151922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.78, Math.PI * 1.92);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SYN-PSI', w * 0.5, h * 0.77, w * 0.56);
  }, {
    width: 256, height: 256, clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.xenochitin_teal;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_joint_carapace) matByName.mat_joint_carapace.color.set(p.carapace);
    if (matByName.mat_joint_alloy) matByName.mat_joint_alloy.color.set(p.alloy);
    if (matByName.mat_joint_gear) matByName.mat_joint_gear.color.set(p.gear);
    if (matByName.mat_joint_bone) matByName.mat_joint_bone.color.set(p.bone);
    if (matByName.mat_joint_rubber) matByName.mat_joint_rubber.color.set(p.rubber);
    if (matByName.mat_joint_bio_core) {
      matByName.mat_joint_bio_core.color.set(g);
      setDayEmissive(matByName.mat_joint_bio_core, g, 0.28);
      setNightEmissive(matByName.mat_joint_bio_core, g, 1.55);
    }
    if (matByName.mat_joint_gauge_decal) {
      setDayEmissive(matByName.mat_joint_gauge_decal, g, 0.22);
      setNightEmissive(matByName.mat_joint_gauge_decal, g, 1.25);
    }
  });

  // 1. Lower Grounded Mounting Plinth & Tibia Yoke Assembly (animGroup)
  const rubberPadGeo = makeRoundedBox(L.baseW + 0.04 * S, L.padH, L.baseD + 0.04 * S, 0.014 * S, 2, L.smooth);
  const rubberPad = markNamedPart(makeMesh('joint_base_gasket', rubberPadGeo, matRubber));
  rubberPad.position.set(0, L.padH * 0.5, 0);
  animGroup.add(rubberPad);
  rubberPadGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.026 * S, 2, L.smooth, 0.90));
  const plinth = markNamedPart(makeMesh('joint_base_plinth', plinthGeo, matAlloy));
  plinth.position.set(0, L.padH + L.baseH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, 0.052 * S, 0.010 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`joint_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.baseW * 0.37), L.padH + L.baseH - 0.002 * S, sz * (L.baseD * 0.37));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const tibiaShaftGeo = makeLoftSurface(
    [[0, L.padH + L.baseH - 0.02 * S, -0.02 * S], [0, L.kneeY * 0.52, 0.01 * S], [0, L.kneeY - 0.06 * S, L.kneeZ]],
    [
      { t: 0.0, profile: 'circle', scaleX: 0.165 * S, scaleY: 0.185 * S },
      { t: 0.52, profile: 'circle', scaleX: 0.132 * S, scaleY: 0.148 * S },
      { t: 1.0, profile: 'circle', scaleX: 0.145 * S, scaleY: 0.155 * S }
    ],
    { tubularSeg: 12, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
  );
  const tibiaShaft = markNamedPart(makeMesh('joint_tibia_bone', tibiaShaftGeo, matBone));
  animGroup.add(tibiaShaft);
  tibiaShaftGeo.dispose();

  const shinPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.24 * S, 0.36 * S, 0.034 * S, 1.4 / S, 0.45 / S, { segX: 8, segY: 8, oval: 0.35 }));
  const shinPlate = markNamedPart(makeMesh('joint_tibia_carapace', shinPlateGeo, matCarapace));
  shinPlate.position.set(0, L.padH + L.baseH + 0.22 * S, 0.145 * S);
  shinPlate.rotation.x = -0.08;
  animGroup.add(shinPlate);
  shinPlateGeo.dispose();

  const rearClevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.12 * S, 0.15 * S, 0.020 * S, 2, 2.5));
  const rearClevis = makeMesh('joint_tibia_rear_clevis', rearClevisGeo, matAlloy);
  rearClevis.position.set(0, L.padH + L.baseH + 0.10 * S, -0.155 * S);
  animGroup.add(rearClevis);
  rearClevisGeo.dispose();

  const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, -0.26 * S], [0.095 * S, -0.26 * S], [0.115 * S, 0.04 * S], [0.0, 0.135 * S], [-0.115 * S, 0.04 * S]],
    0.068 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 1 }
  ));
  const collarGeo = makeLatheProfile(
    [[0, -0.038 * S], [L.rCondyle * 0.92, -0.038 * S], [L.rCondyle * 1.04, -0.015 * S], [L.rCondyle * 1.04, 0.015 * S], [L.rCondyle * 0.92, 0.038 * S], [0, 0.038 * S]],
    14
  );
  collarGeo.rotateZ(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const yokeArm = markNamedPart(makeMesh(`joint_yoke_fork_${tag}`, yokeArmGeo, matAlloy));
    yokeArm.position.set(sx * L.yokeHalfX, L.kneeY, L.kneeZ);
    animGroup.add(yokeArm);

    const collar = makeMesh(`joint_axle_housing_${tag}`, collarGeo, matCarapace);
    collar.position.set(sx * (L.yokeHalfX + 0.025 * S), L.kneeY, L.kneeZ);
    animGroup.add(collar);
  }
  yokeArmGeo.dispose();
  collarGeo.dispose();

  // 2. Concentric Rotary Condyle Gear (gear_pivot — X-axis radial AO)
  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.kneeY, L.kneeZ], {
    role: 'condyle_ratchet',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));

  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(teethCount, L.rGear, L.rGear * 0.80, 0.48),
    0.26 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 }
  ));
  gearPivot.add(markNamedPart(makeMesh('joint_condyle_gear', cogGeo, matGear)));
  cogGeo.dispose();

  const drumGeo = makeLatheProfile(
    [[0, -0.175 * S], [L.rCondyle * 0.86, -0.175 * S], [L.rCondyle * 0.96, -0.145 * S], [L.rCondyle * 0.96, 0.145 * S], [L.rCondyle * 0.86, 0.175 * S], [0, 0.175 * S]],
    14
  );
  drumGeo.rotateZ(Math.PI * 0.5);
  gearPivot.add(makeMesh('joint_condyle_drum', drumGeo, matAlloy));
  drumGeo.dispose();

  const bearingRingGeo = new THREE.TorusGeometry(L.rCondyle * 0.72, 0.016 * S, 8, 16);
  bearingRingGeo.rotateY(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const ring = makeMesh(`joint_bearing_ring_${sx > 0 ? 'l' : 'r'}`, bearingRingGeo, matChrome);
    ring.position.set(sx * (L.yokeHalfX + 0.056 * S), 0, 0);
    gearPivot.add(ring);
  }
  bearingRingGeo.dispose();

  // 3. Bio-Synovial Energy Core Node (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.kneeY, L.kneeZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const coreLensGeo = makeLatheProfile(
    [[0, -0.022 * S], [L.rCore, -0.018 * S], [L.rCore * 0.85, 0.018 * S], [0, 0.030 * S]],
    12
  );
  for (const sx of [-1, 1]) {
    const lens = makeMesh(`joint_synovial_core_${sx > 0 ? 'l' : 'r'}`, coreLensGeo, matGlow, false);
    lens.rotation.z = -sx * Math.PI * 0.5;
    lens.position.set(sx * (L.yokeHalfX + 0.058 * S), 0, 0);
    corePivot.add(lens);
  }
  coreLensGeo.dispose();

  // 4. Articulated Upper Femur Assembly (knee_pivot -> knee_flex_offset, Zeroed Rest Pose)
  const flexRad = (flexAngleDeg * Math.PI) / 180;
  const kneePivot = markNamedPart(mountPivotAtLocal('knee_pivot', animGroup, [0, L.kneeY, L.kneeZ], {
    role: 'knee_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 25] },
    defaultOpenRatio: flexAngleDeg / 45
  }));
  const kneeFlexOffset = makeOffsetGroup(kneePivot, 'knee_flex_offset', { rot: [-flexRad, 0, 0] });

  const bellowsGeo = makeLatheProfile(
    [
      [0, -0.02 * S], [0.145 * S, 0.0], [0.165 * S, 0.045 * S], [0.132 * S, 0.085 * S],
      [0.162 * S, 0.125 * S], [0.130 * S, 0.165 * S], [0.152 * S, 0.205 * S], [0, 0.215 * S]
    ],
    14
  );
  const bellows = markNamedPart(makeMesh('joint_synovial_bellows', bellowsGeo, matRubber));
  bellows.position.set(0, 0.02 * S, -0.01 * S);
  kneeFlexOffset.add(bellows);
  bellowsGeo.dispose();

  const femurGeo = makeLoftSurface(
    [[0, 0.02 * S, 0], [0, L.femurLen * 0.50, L.femurFwd * 0.45], [0, L.femurLen, L.femurFwd]],
    [
      { t: 0.0, profile: 'circle', scaleX: 0.130 * S, scaleY: 0.145 * S },
      { t: 0.50, profile: 'circle', scaleX: 0.155 * S, scaleY: 0.175 * S },
      { t: 1.0, profile: 'circle', scaleX: 0.142 * S, scaleY: 0.158 * S }
    ],
    { tubularSeg: 12, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
  );
  const femurMesh = markNamedPart(makeMesh('joint_femur_bone', femurGeo, matBone));
  kneeFlexOffset.add(femurMesh);
  femurGeo.dispose();

  const femurArmorGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.28 * S, 0.34 * S, 0.036 * S, 1.35 / S, 0.40 / S, { segX: 8, segY: 8, oval: 0.32 }));
  const femurArmor = markNamedPart(makeMesh('joint_femur_carapace', femurArmorGeo, matCarapace));
  femurArmor.position.set(0, L.femurLen * 0.54, L.femurFwd * 0.45 + 0.155 * S);
  femurArmor.rotation.x = -0.14;
  kneeFlexOffset.add(femurArmor);
  femurArmorGeo.dispose();

  const upperLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.11 * S, 0.14 * S, 0.018 * S, 2, 2.5));
  const upperLug = makeMesh('joint_femur_rear_lug', upperLugGeo, matAlloy);
  upperLug.position.set(0, L.femurLen * 0.56, L.femurFwd * 0.55 - 0.15 * S);
  kneeFlexOffset.add(upperLug);
  upperLugGeo.dispose();

  const flangeGeo = makeLatheProfile(
    [
      [0, 0], [L.rFlange * 0.78, 0], [L.rFlange, 0.022 * S], [L.rFlange, 0.068 * S],
      [L.rFlange * 0.72, 0.088 * S], [L.rFlange * 0.72, 0.115 * S], [0, 0.115 * S]
    ],
    16
  );
  const upperFlange = markNamedPart(makeMesh('joint_hip_flange', flangeGeo, matAlloy));
  upperFlange.position.set(0, L.femurLen - 0.02 * S, L.femurFwd);
  kneeFlexOffset.add(upperFlange);
  flangeGeo.dispose();

  const flangeBoltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.032 * S, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const fBolt = makeMesh(`joint_flange_bolt_${i + 1}`, flangeBoltGeo, matChrome);
    fBolt.position.set(
      Math.cos(ang) * (L.rFlange * 0.82),
      L.femurLen + 0.056 * S,
      L.femurFwd + Math.sin(ang) * (L.rFlange * 0.82)
    );
    kneeFlexOffset.add(fBolt);
  }
  flangeBoltGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const tendonGeo = makeTaperedTube(
      [
        [sx * 0.135 * S, 0.06 * S, 0.06 * S],
        [sx * 0.185 * S, L.femurLen * 0.42, 0.02 * S],
        [sx * 0.155 * S, L.femurLen * 0.86, L.femurFwd + 0.04 * S]
      ],
      [0.024 * S, 0.030 * S, 0.022 * S], 12, 8, { profile: 'round' }
    );
    kneeFlexOffset.add(makeMesh(`joint_lateral_tendon_${tag}`, tendonGeo, matRubber));
    tendonGeo.dispose();
  }

  // 5. Macro Asymmetric Focal Accents (Right Telemetry Gauge Pod & Left Synovial Bypass Conduit)
  const gaugePodGeo = makeLatheProfile(
    [[0, -0.055 * S], [L.rGauge * 0.86, -0.055 * S], [L.rGauge, -0.035 * S], [L.rGauge, 0.045 * S], [0, 0.045 * S]],
    16
  );
  gaugePodGeo.rotateX(Math.PI * 0.5);
  const gaugePod = markNamedPart(makeMesh('joint_telemetry_gauge_pod', gaugePodGeo, matAlloy));
  gaugePod.position.set(-0.185 * S, L.femurLen * 0.66, L.femurFwd * 0.60 + 0.055 * S);
  kneeFlexOffset.add(gaugePod);
  gaugePodGeo.dispose();

  const gaugeBezelGeo = new THREE.TorusGeometry(L.rGauge * 0.94, 0.012 * S, 8, 16);
  const gaugeBezel = makeMesh('joint_telemetry_gauge_bezel', gaugeBezelGeo, matChrome);
  gaugeBezel.position.set(-0.185 * S, L.femurLen * 0.66, L.femurFwd * 0.60 + 0.100 * S);
  kneeFlexOffset.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('joint_telemetry_gauge_face', gaugePod, matGauge, [L.rGauge * 1.65, L.rGauge * 1.65], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: kneeFlexOffset
  });

  const bypassGeo = makeTaperedTube(
    [
      [0.145 * S, L.femurLen * 0.24, -0.04 * S],
      [0.245 * S, L.femurLen * 0.46, -0.10 * S],
      [0.235 * S, L.femurLen * 0.72, L.femurFwd - 0.08 * S],
      [0.140 * S, L.femurLen * 0.88, L.femurFwd - 0.02 * S]
    ],
    [0.020 * S, 0.026 * S, 0.024 * S, 0.020 * S], 14, 8, { profile: 'round' }
  );
  kneeFlexOffset.add(markNamedPart(makeMesh('joint_synovial_bypass_hose', bypassGeo, matGlow, false)));
  bypassGeo.dispose();

  // 6. Optional Articulated Patella Carapace Shield (Structure Knob: hasArmorShield)
  if (hasArmorShield) {
    const patellaGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.32 * S, 0.28 * S, 0.042 * S, 1.8 / S, 1.35 / S, { segX: 10, segY: 8, oval: 0.45 }));
    const patella = markNamedPart(makeMesh('joint_patella_shield', patellaGeo, matCarapace));
    patella.position.set(0, 0.06 * S, L.rGear + 0.048 * S);
    patella.rotation.x = 0.16;
    kneeFlexOffset.add(patella);
    patellaGeo.dispose();

    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.04 * S, -0.10 * S], [0.075 * S, -0.02 * S], [0.055 * S, 0.11 * S], [-0.04 * S, 0.08 * S]],
      0.046 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
    ));
    const crest = makeMesh('joint_patella_crest', crestGeo, matBone);
    crest.position.set(0, 0.08 * S, L.rGear + 0.072 * S);
    kneeFlexOffset.add(crest);
    crestGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.072 * S, 0.10 * S, 0.010 * S, 1, 2.5));
    const shieldRivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const clampBracket = makeMesh(`joint_patella_clamp_${tag}`, clampGeo, matAlloy);
      clampBracket.position.set(sx * 0.135 * S, 0.065 * S, L.rGear - 0.005 * S);
      kneeFlexOffset.add(clampBracket);

      const sRivet = makeMesh(`joint_patella_rivet_${tag}`, shieldRivetGeo, matChrome);
      sRivet.position.set(sx * 0.095 * S, 0.085 * S, L.rGear + 0.065 * S);
      kneeFlexOffset.add(sRivet);
    }
    clampGeo.dispose();
    shieldRivetGeo.dispose();
  }

  // 7. Twin Coupled Rear Hydraulic Tendon Pistons (buildTelescopingPiston — look_at_pair)
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    buildTelescopingPiston(
      `joint_tendon_piston_${tag}`,
      animGroup,
      [sx * 0.125 * S, L.padH + L.baseH + 0.12 * S, -0.185 * S],
      kneeFlexOffset,
      [sx * 0.125 * S, L.femurLen * 0.56, L.femurFwd * 0.55 - 0.175 * S],
      [L.rPistonOuter, L.rPistonInner],
      { cylinder: matAlloy, rod: matChrome },
      { embed: 0.020 * S, maxStrokeRatio: 1.55 }
    );
  }

  // 8. Standard Hardware Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [0, 0.02 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });
  addSocket('port_b', kneeFlexOffset, [0, L.femurLen + 0.095 * S, L.femurFwd], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });

  addAutoCollider([rubberPad, plinth, tibiaShaft, rearClevis], {
    name: 'col_joint_lower',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([femurMesh, upperFlange, bellows], {
    name: 'col_joint_upper',
    type: 'capsule',
    parentNode: kneeFlexOffset,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}
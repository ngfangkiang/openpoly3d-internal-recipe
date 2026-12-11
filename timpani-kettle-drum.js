// Asset: timpani_kettle_drum | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Parabolic hammered copper orchestral timpani with cast tripod base, 6 T-handle lugs,
// articulated foot-operated tuning pedal, pitch-indicator gauge, and toggleable mallet rack.

export const meta = {
  id: 'timpani_kettle_drum',
  name: 'Timpani Kettle Drum',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['musical_instrument', 'percussion_station', 'foot_pedal_tuner', 'surface_placement'],
  sceneTags: ['timpani', 'kettle_drum', 'orchestra', 'music', 'stage', 'percussion', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of drumhead for resting mallets, sheet music, or strike VFX',
    top_stack: 'Upper rim plane for stacking small percussion accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'concert_copper',
      options: ['concert_copper', 'symphony_brass', 'ebony_stage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.58,
      max: 0.86,
      step: 0.04
    },
    hasMalletRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pedalAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      label: '29-Inch Concert Copper',
      values: { colorway: 'concert_copper', accentColor: '', bowlDiameter: 0.74, hasMalletRack: true, pedalAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: '23-Inch High Timpani',
      values: { colorway: 'symphony_brass', accentColor: '', bowlDiameter: 0.58, hasMalletRack: false, pedalAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: '32-Inch Bass Timpani',
      values: { colorway: 'concert_copper', accentColor: '', bowlDiameter: 0.86, hasMalletRack: true, pedalAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Orchestra Pit Night',
      values: { colorway: 'ebony_stage', accentColor: '#FF9E2C', bowlDiameter: 0.78, hasMalletRack: true, pedalAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Soloist Bare Kettle',
      values: { colorway: 'ebony_stage', accentColor: '#00E5FF', bowlDiameter: 0.70, hasMalletRack: false, pedalAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'concert_music_stand',
    'orchestra_conductor_podium',
    'symphonic_snare_drum',
    'concert_grand_piano'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['concert_copper', 'symphony_brass', 'ebony_stage'], 'concert_copper');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlDiameter = clamp(options.bowlDiameter, 0.58, 0.86, 0.74);
  const hasMalletRack = options.hasMalletRack !== undefined ? Boolean(options.hasMalletRack) : true;
  const pedalAmount = clamp(options.pedalAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlDiameter, hasMalletRack, pedalAmount, nightMode, scale: S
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
    concert_copper: { bowl: '#C4683A', frame: '#2E333B', hardware: '#D8B058', head: '#F3E7CE', felt: '#F6F2E9', wood: '#B8844A', glow: '#FF9E2C' },
    symphony_brass: { bowl: '#D4A24C', frame: '#363C46', hardware: '#C4CED8', head: '#F6EEDB', felt: '#C93B4B', wood: '#9C6B3F', glow: '#FFF0A8' },
    ebony_stage:    { bowl: '#343A44', frame: '#23272F', hardware: '#D4A24C', head: '#EDE4D3', felt: '#2F6FD6', wood: '#7A5230', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.concert_copper;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rBowl = bowlDiameter * 0.5 * S;
  const rRing = rBowl + 0.052 * S;
  const rBase = Math.max(0.28 * S, rBowl * 0.82);
  const rCaster = 0.032 * S;
  const headY = 0.80 * S;
  const bowlTopY = headY - 0.008 * S;
  const bowlDepth = Math.min(0.46 * S, Math.max(0.36 * S, bowlDiameter * 0.56 * S));
  const bowlBotY = bowlTopY - bowlDepth;
  const ringY = bowlTopY - 0.072 * S;
  const hubY = 0.135 * S;
  const pedalHingeY = hubY + 0.015 * S;
  const pedalHingeZ = rBase + 0.045 * S;
  const L = strictLayout({
    S, rBowl, rRing, rBase, rCaster, headY, bowlTopY, bowlDepth, bowlBotY,
    ringY, hubY, pedalHingeY, pedalHingeZ,
    smooth: roleProfile.smoothness || 2.45
  });

  const matBowl = makeMat('mat_timpani_bowl', 'primary_surface', {
    color: pal.bowl, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_timpani_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.54, metalness: 0.44, hdrMetalness: 0.78,
    microKind: 'metal', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_timpani_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matHead = makeMat('mat_timpani_head', 'cloth_accent', {
    color: pal.head, roughness: 0.74, metalness: 0.02, microKind: 'leather'
  });
  const matWood = makeMat('mat_timpani_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02
  });
  const matFelt = makeMat('mat_timpani_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_timpani_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_timpani_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.concert_copper;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_timpani_bowl) matByName.mat_timpani_bowl.color.set(p.bowl);
    if (matByName.mat_timpani_frame) matByName.mat_timpani_frame.color.set(p.frame);
    if (matByName.mat_timpani_hardware) matByName.mat_timpani_hardware.color.set(p.hardware);
    if (matByName.mat_timpani_head) matByName.mat_timpani_head.color.set(p.head);
    if (matByName.mat_timpani_felt) matByName.mat_timpani_felt.color.set(p.felt);
    if (matByName.mat_timpani_wood) matByName.mat_timpani_wood.color.set(p.wood);
    if (matByName.mat_timpani_glow) {
      matByName.mat_timpani_glow.color.set(gHex);
      setDayEmissive(matByName.mat_timpani_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_timpani_glow, gHex, 1.45);
    }
  });

  // 1. Primary Parabolic Hammered Copper Kettle Bowl (Watertight Lathe)
  const bowlPts = [[0, L.bowlBotY]];
  const bowlSteps = 14;
  for (let i = 1; i <= bowlSteps; i++) {
    const t = i / bowlSteps;
    const y = L.bowlBotY + L.bowlDepth * t;
    const r = L.rBowl * Math.pow(Math.sin(t * Math.PI * 0.5), 0.72);
    bowlPts.push([r, y]);
  }
  bowlPts.push([L.rBowl + 0.012 * S, L.bowlTopY - 0.004 * S]);
  bowlPts.push([L.rBowl - 0.014 * S, L.bowlTopY - 0.016 * S]);
  bowlPts.push([0, L.bowlTopY - 0.016 * S]);
  const bowlGeo = makeLatheProfile(bowlPts, 28, null, 35);
  const bowlMesh = markNamedPart(makeMesh('timpani_copper_bowl', bowlGeo, matBowl));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const ventGeo = makeLatheProfile([
    [0, L.bowlBotY - 0.014 * S],
    [0.048 * S, L.bowlBotY - 0.014 * S],
    [0.056 * S, L.bowlBotY + 0.008 * S],
    [0, L.bowlBotY + 0.008 * S]
  ], 14);
  const ventMesh = makeMesh('timpani_bottom_vent', ventGeo, matHardware);
  animGroup.add(ventMesh);
  ventGeo.dispose();

  // 2. Taut Calfskin Drumhead & Counterhoop
  const headGeo = makeLatheProfile([
    [0, L.bowlTopY - 0.010 * S],
    [L.rBowl + 0.014 * S, L.bowlTopY - 0.010 * S],
    [L.rBowl + 0.016 * S, L.headY],
    [L.rBowl - 0.008 * S, L.headY + 0.002 * S],
    [0, L.headY + 0.002 * S]
  ], 28);
  const headMesh = markNamedPart(makeMesh('timpani_drumhead', headGeo, matHead));
  animGroup.add(headMesh);
  headGeo.dispose();

  const matHeadDecal = makeCanvasDecal('mat_timpani_head_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.48;
    const grad = ctx2d.createRadialGradient(cx, cy, rMax * 0.1, cx, cy, rMax);
    grad.addColorStop(0, 'rgba(246, 236, 214, 0.92)');
    grad.addColorStop(0.75, 'rgba(232, 214, 182, 0.92)');
    grad.addColorStop(1, 'rgba(204, 180, 144, 0.96)');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = 'rgba(138, 108, 72, 0.34)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(120, 88, 56, 0.24)';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + rMax * 0.58, rMax * 0.12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = 'rgba(92, 68, 44, 0.55)';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CONCERT', cx, cy - rMax * 0.78, w * 0.55);
  }, { size: 256, clipCircle: true, roughness: 0.76, metalness: 0.02 });
  mountSurfaceDecal('timpani_head_decal', headMesh, matHeadDecal, [L.rBowl * 1.72, L.rBowl * 1.72], {
    face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const hoopGeo = makeLatheProfile([
    [L.rBowl + 0.006 * S, L.bowlTopY - 0.016 * S],
    [L.rBowl + 0.038 * S, L.bowlTopY - 0.016 * S],
    [L.rBowl + 0.042 * S, L.bowlTopY],
    [L.rBowl + 0.036 * S, L.headY + 0.016 * S],
    [L.rBowl + 0.014 * S, L.headY + 0.016 * S],
    [L.rBowl + 0.006 * S, L.headY + 0.004 * S],
    [L.rBowl + 0.006 * S, L.bowlTopY - 0.016 * S]
  ], 28);
  const hoopMesh = markNamedPart(makeMesh('timpani_counterhoop', hoopGeo, matHardware));
  animGroup.add(hoopMesh);
  hoopGeo.dispose();

  // 3. Lower Cast Suspension Ring & 6 Tension Lug Assemblies
  const suspRingGeo = makeLatheProfile([
    [L.rBowl + 0.014 * S, L.ringY - 0.022 * S],
    [L.rRing + 0.010 * S, L.ringY - 0.022 * S],
    [L.rRing + 0.014 * S, L.ringY],
    [L.rRing + 0.010 * S, L.ringY + 0.022 * S],
    [L.rBowl + 0.014 * S, L.ringY + 0.022 * S],
    [L.rBowl + 0.014 * S, L.ringY - 0.022 * S]
  ], 28);
  const suspRing = markNamedPart(makeMesh('timpani_suspension_ring', suspRingGeo, matFrame));
  animGroup.add(suspRing);
  suspRingGeo.dispose();

  const lugBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.056 * S, 0.009 * S, 1, 2.5));
  const tHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.018 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const collarGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.017 * S, 0.024 * S], [0, 0.024 * S]], 10);
  const lugAnglesDeg = [30, 90, 150, 210, 270, 330];

  for (const [idx, deg] of lugAnglesDeg.entries()) {
    const rad = (deg * Math.PI) / 180;
    const sx = Math.sin(rad);
    const sz = Math.cos(rad);
    const rRod = L.rBowl + 0.032 * S;
    const rx = sx * rRod;
    const rz = sz * rRod;

    const boss = makeMesh(`timpani_lug_boss_${idx + 1}`, lugBossGeo, matFrame);
    boss.position.set(sx * (L.rRing + 0.002 * S), L.ringY, sz * (L.rRing + 0.002 * S));
    boss.rotation.y = rad;
    animGroup.add(boss);

    makeStrutBetween(`timpani_ring_bracket_${idx + 1}`, [sx * (L.rBowl - 0.016 * S), L.ringY, sz * (L.rBowl - 0.016 * S)], [sx * L.rRing, L.ringY, sz * L.rRing], 0.015 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween(`timpani_tension_rod_${idx + 1}`, [rx, L.ringY - 0.016 * S, rz], [rx, L.headY + 0.042 * S, rz], 0.008 * S, matHardware, { parent: animGroup, embed: 0.010 * S });

    const collar = makeMesh(`timpani_lug_collar_${idx + 1}`, collarGeo, matHardware);
    collar.position.set(rx, L.headY + 0.012 * S, rz);
    animGroup.add(collar);

    const tBar = makeMesh(`timpani_t_handle_${idx + 1}`, tHandleGeo, matHardware);
    tBar.position.set(rx, L.headY + 0.048 * S, rz);
    tBar.rotation.y = rad;
    animGroup.add(tBar);
  }
  lugBossGeo.dispose(); tHandleGeo.dispose(); collarGeo.dispose();

  // 4. Cast-Iron Tripod Base, Central Spider Column, 6 V-Truss Struts & 3 Stage Casters
  const hubGeo = makeLatheProfile([
    [0, L.hubY - 0.045 * S],
    [0.092 * S, L.hubY - 0.045 * S],
    [0.108 * S, L.hubY],
    [0.084 * S, L.hubY + 0.052 * S],
    [0, L.hubY + 0.052 * S]
  ], 18);
  const hubMesh = markNamedPart(makeMesh('timpani_base_hub', hubGeo, matFrame));
  animGroup.add(hubMesh);
  hubGeo.dispose();

  makeStrutBetween('timpani_spider_column', [0, L.hubY + 0.035 * S, 0], [0, L.bowlBotY + 0.015 * S, 0], [0.024 * S, 0.018 * S], matHardware, { parent: animGroup, embed: 0.016 * S });

  const casterWheelGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rCaster, -0.014 * S], [L.rCaster, 0.014 * S], [0, 0.014 * S]
  ], 14);
  casterWheelGeo.rotateZ(Math.PI * 0.5);
  const casterForkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.072 * S, 0.048 * S, 0.008 * S, 1, 2.5));
  const brakeTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.042 * S, 0.004 * S, 1, 2.5));
  const footAnglesDeg = [0, 120, 240];

  for (const [fi, fDeg] of footAnglesDeg.entries()) {
    const fRad = (fDeg * Math.PI) / 180;
    const fx = Math.sin(fRad) * L.rBase;
    const fz = Math.cos(fRad) * L.rBase;

    makeStrutBetween(`timpani_tripod_arm_${fi + 1}`, [0, L.hubY, 0], [fx, L.hubY - 0.012 * S, fz], [0.028 * S, 0.022 * S], matFrame, { parent: animGroup, embed: 0.018 * S });

    const fork = makeMesh(`timpani_caster_fork_${fi + 1}`, casterForkGeo, matFrame);
    fork.position.set(fx, L.rCaster + 0.056 * S, fz);
    fork.rotation.y = fRad;
    const wheel = makeMesh(`timpani_caster_wheel_${fi + 1}`, casterWheelGeo, matRubber);
    wheel.position.set(fx, L.rCaster, fz);
    wheel.rotation.y = fRad;
    const brake = makeMesh(`timpani_caster_brake_${fi + 1}`, brakeTabGeo, matHardware);
    brake.position.set(fx + Math.sin(fRad) * 0.028 * S, L.rCaster + 0.042 * S, fz + Math.cos(fRad) * 0.028 * S);
    brake.rotation.y = fRad;
    animGroup.add(fork, wheel, brake);

    const lugLeftDeg = (fDeg + 30) % 360;
    const lugRightDeg = (fDeg + 330) % 360;
    for (const [si, targetDeg] of [lugLeftDeg, lugRightDeg].entries()) {
      const tRad = (targetDeg * Math.PI) / 180;
      const tx = Math.sin(tRad) * L.rRing;
      const tz = Math.cos(tRad) * L.rRing;
      makeStrutBetween(`timpani_frame_strut_${fi + 1}_${si + 1}`, [fx, L.hubY, fz], [tx, L.ringY - 0.008 * S, tz], [0.016 * S, 0.014 * S], matFrame, { parent: animGroup, embed: 0.016 * S });
    }
  }
  casterWheelGeo.dispose(); casterForkGeo.dispose(); brakeTabGeo.dispose();

  // 5. Articulated Foot Tuning Pedal (`hinge_mechanism` Primary Joint)
  const pedalHousing = markNamedPart(makeMesh('timpani_pedal_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.145 * S, 0.125 * S, 0.016 * S, 2, L.smooth)), matFrame));
  pedalHousing.position.set(0, L.hubY + 0.032 * S, L.rBase - 0.010 * S);
  animGroup.add(pedalHousing);

  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.pedalHingeY, L.pedalHingeZ], {
    role: 'pedal_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 22] },
    defaultOpenRatio: pedalAmount
  }));
  const pedalTiltRad = (-16 + pedalAmount * 34) * (Math.PI / 180);
  const pedalOffset = makeOffsetGroup(pedalPivot, 'pedal_tilt_offset', { rot: [pedalTiltRad, 0, 0] });

  const pedalPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.022 * S, 0.215 * S, 0.008 * S, 2, L.smooth));
  const pedalPlate = markNamedPart(makeMesh('timpani_pedal_plate', pedalPlateGeo, matHardware));
  pedalPlate.position.set(0, 0, 0.072 * S);
  const pedalTread = makeMesh('timpani_pedal_tread', makeRoundedBox(0.082 * S, 0.010 * S, 0.175 * S, 0.004 * S, 1, 2.6), matRubber);
  pedalTread.position.set(0, 0.014 * S, 0.075 * S);
  const toeClutch = makeMesh('timpani_pedal_clutch', bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.018 * S, 0.042 * S, 0.005 * S, 1, 2.6)), matFrame);
  toeClutch.position.set(0, 0.016 * S, 0.168 * S);
  pedalOffset.add(pedalPlate, pedalTread, toeClutch);
  pedalPlateGeo.dispose();

  makeStrutBetween('timpani_pedal_link_rod', [0, L.hubY + 0.075 * S, L.rBase], [0, L.ringY - 0.010 * S, L.rRing - 0.015 * S], 0.010 * S, matHardware, { parent: animGroup, embed: 0.015 * S });

  // 6. Pitch-Indicator Tuning Gauge (`gauge_needle_pivot`) + Orchestra Pit Clip Lamp
  const gaugeRad = (60 * Math.PI) / 180;
  const gx = Math.sin(gaugeRad) * (L.rRing + 0.028 * S);
  const gz = Math.cos(gaugeRad) * (L.rRing + 0.028 * S);
  const gaugeArcPts = [
    [-0.115 * S, -0.022 * S], [0.115 * S, -0.022 * S],
    [0.125 * S, 0.032 * S], [0, 0.044 * S], [-0.125 * S, 0.032 * S]
  ];
  const gaugeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gaugeArcPts, 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const gaugeMount = markNamedPart(makeMesh('timpani_tuning_gauge', gaugeGeo, matFrame));
  gaugeMount.position.set(gx, L.headY - 0.018 * S, gz);
  gaugeMount.rotation.y = gaugeRad;
  animGroup.add(gaugeMount);
  gaugeGeo.dispose();

  makeStrutBetween('timpani_gauge_arm', [Math.sin(gaugeRad) * L.rRing, L.ringY + 0.012 * S, Math.cos(gaugeRad) * L.rRing], [gx, L.headY - 0.032 * S, gz], 0.011 * S, matHardware, { parent: animGroup, embed: 0.012 * S });

  const matGaugeDecal = makeCanvasDecal('mat_timpani_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8B058';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    const notes = ['F', 'G', 'A', 'B', 'C'];
    ctx2d.fillStyle = '#F7F1E1';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    for (let i = 0; i < notes.length; i++) {
      const nx = 34 + i * ((w - 68) / (notes.length - 1));
      ctx2d.fillText(notes[i], nx, h * 0.62, 34);
      ctx2d.fillStyle = '#D8B058';
      ctx2d.fillRect(nx - 2, 10, 4, 14);
      ctx2d.fillStyle = '#F7F1E1';
    }
  }, { width: 256, height: 80, transparent: false, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('timpani_gauge_scale', gaugeMount, matGaugeDecal, [0.215 * S, 0.048 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const gaugeNeedlePivot = markNamedPart(mountPivotAtLocal('gauge_needle_pivot', animGroup, [gx, L.headY - 0.032 * S, gz], {
    role: 'gauge_indicator',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['z'],
    limitsDeg: { z: [-38, 38] },
    defaultOpenRatio: pedalAmount
  }));
  const gaugeNeedleOrient = makeOffsetGroup(gaugeNeedlePivot, 'gauge_needle_orient', { rot: [0, gaugeRad, 0] });
  const needleSweepRad = (0.5 - pedalAmount) * 1.05;
  const gaugeNeedleOffset = makeOffsetGroup(gaugeNeedleOrient, 'gauge_needle_offset', { rot: [0, 0, needleSweepRad] });
  const needleMesh = makeMesh('timpani_gauge_needle', bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.072 * S, 0.012 * S, 0.003 * S, 1, 2.5)), matGlow, false);
  needleMesh.position.set(0, 0.034 * S, 0.018 * S);
  gaugeNeedleOffset.add(needleMesh);

  const lampHood = makeMesh('timpani_pit_lamp_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.022 * S, 0.042 * S, 0.006 * S, 1, 2.5)), matFrame);
  lampHood.position.set(gx + Math.sin(gaugeRad) * 0.014 * S, L.headY + 0.038 * S, gz + Math.cos(gaugeRad) * 0.014 * S);
  lampHood.rotation.y = gaugeRad;
  const lampStrip = makeMesh('timpani_pit_lamp_strip', makeRoundedBox(0.078 * S, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.6), matGlow, false);
  lampStrip.position.set(gx + Math.sin(gaugeRad) * 0.020 * S, L.headY + 0.026 * S, gz + Math.cos(gaugeRad) * 0.020 * S);
  lampStrip.rotation.y = gaugeRad;
  animGroup.add(lampHood, lampStrip);

  // 7. Rear Fine-Tuner Crank & Manufacturer Plaque (`back_34` Detail)
  const rearBoss = markNamedPart(makeMesh('timpani_rear_tuner_boss', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.078 * S, 0.056 * S, 0.010 * S, 2, L.smooth)), matFrame));
  rearBoss.position.set(0, L.ringY, -(L.rRing + 0.016 * S));
  animGroup.add(rearBoss);

  const crankShaftGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.064 * S], [0, 0.064 * S]], 10);
  crankShaftGeo.rotateX(Math.PI * 0.5);
  const crankShaft = makeMesh('timpani_fine_tuner_shaft', crankShaftGeo, matHardware);
  crankShaft.position.set(0, L.ringY + 0.010 * S, -(L.rRing + 0.088 * S));
  const crankKnob = makeMesh('timpani_fine_tuner_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.026 * S, 0.022 * S, 0.007 * S, 1, 2.5)), matHardware);
  crankKnob.position.set(0, L.ringY + 0.010 * S, -(L.rRing + 0.094 * S));
  animGroup.add(crankShaft, crankKnob);
  crankShaftGeo.dispose();

  const matRearPlaque = makeCanvasDecal('mat_timpani_rear_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2418';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8B058';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F2D27A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SYMPHONIC', w * 0.5, h * 0.45, w - 24);
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('SERIES IV', w * 0.5, h * 0.78, w - 24);
  }, { width: 160, height: 80, transparent: false, roughness: 0.30, metalness: 0.42 });
  mountSurfaceDecal('timpani_rear_plaque', rearBoss, matRearPlaque, [0.092 * S, 0.048 * S], {
    face: '-z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 8. Optional Side Mallet Rack & Pair of Felt-Tipped Timpani Mallets (`structure` Toggle)
  if (hasMalletRack) {
    const rackRad = (-60 * Math.PI) / 180;
    const rx = Math.sin(rackRad) * (L.rRing + 0.068 * S);
    const rz = Math.cos(rackRad) * (L.rRing + 0.068 * S);

    const rackTray = markNamedPart(makeMesh('timpani_mallet_rack', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.024 * S, 0.088 * S, 0.008 * S, 2, L.smooth)), matFrame));
    rackTray.position.set(rx, L.ringY + 0.010 * S, rz);
    rackTray.rotation.y = rackRad;
    const rackLiner = makeMesh('timpani_mallet_liner', makeRoundedBox(0.128 * S, 0.008 * S, 0.072 * S, 0.003 * S, 1, 2.5), matFelt);
    rackLiner.position.set(rx, L.ringY + 0.023 * S, rz);
    rackLiner.rotation.y = rackRad;
    animGroup.add(rackTray, rackLiner);

    makeStrutBetween('timpani_rack_arm_1', [Math.sin(rackRad - 0.10) * L.rRing, L.ringY, Math.cos(rackRad - 0.10) * L.rRing], [rx, L.ringY + 0.006 * S, rz], 0.011 * S, matHardware, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('timpani_rack_arm_2', [Math.sin(rackRad + 0.10) * L.rRing, L.ringY, Math.cos(rackRad + 0.10) * L.rRing], [rx, L.ringY + 0.006 * S, rz], 0.011 * S, matHardware, { parent: animGroup, embed: 0.014 * S });

    const rMalletHead = 0.024 * S;
    const shaftGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.0055 * S, 0.34 * S], [0, 0.34 * S]], 10);
    const feltHeadGeo = new THREE.SphereGeometry(rMalletHead, 12, 10);
    const malletOffsets = [-0.036 * S, 0.036 * S];

    for (const [mi, mOff] of malletOffsets.entries()) {
      const malletGrp = new THREE.Group();
      malletGrp.name = `timpani_mallet_${mi + 1}`;
      const mx = rx + Math.cos(rackRad) * mOff;
      const mz = rz - Math.sin(rackRad) * mOff;
      malletGrp.position.set(mx, L.ringY - 0.14 * S, mz);
      malletGrp.rotation.set(0.08 * (mi === 0 ? 1 : -1), rackRad, 0.14);

      const shaft = makeMesh(`timpani_mallet_shaft_${mi + 1}`, shaftGeo, matWood);
      const feltHead = makeMesh(`timpani_mallet_head_${mi + 1}`, feltHeadGeo, matFelt);
      feltHead.position.set(0, 0.345 * S, 0);
      malletGrp.add(shaft, feltHead);
      animGroup.add(malletGrp);
    }
    shaftGeo.dispose(); feltHeadGeo.dispose();
  }

  addSocket('tabletop_center', animGroup, [0, L.headY + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.headY + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_timpani_body',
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
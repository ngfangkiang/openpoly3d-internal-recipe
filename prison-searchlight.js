// Asset: prison_searchlight | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Heavy industrial watchtower/yard rotary searchlight with gimbaled Fresnel drum, junction box, and optional cage & glare visor.
// Articulated turret_yaw_pivot -> lamp_pitch_pivot + core_pivot (Zeroed Rest Pose, bottom-only alignment).

export const meta = {
  id: 'prison_searchlight',
  name: 'Prison Searchlight',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'luminaire_light', 'rotary_searchlight', 'customizable_colorway'],
  sceneTags: ['prison', 'searchlight', 'spotlight', 'security', 'watchtower', 'industrial', 'lamp', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    beam_origin: 'Front center of the Fresnel searchlight lens for attaching volumetric spotlight beam VFX',
    top_stack: 'Upper crown of the searchlight drum for optional siren beacons or telemetry antennas',
    port_a: 'Lower electrical junction box conduit port for power cable or pipe runs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'penitentiary_steel',
      options: ['penitentiary_steel', 'hazard_yellow', 'watchtower_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.55,
      max: 2.65,
      step: 0.1
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGlareVisor: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Penitentiary Steel Guard',
      values: { colorway: 'penitentiary_steel', accentColor: '', pedestalHeight: 2.05, hasProtectiveCage: true, hasGlareVisor: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unshrouded Spot',
      values: { colorway: 'watchtower_olive', accentColor: '', pedestalHeight: 1.55, hasProtectiveCage: false, hasGlareVisor: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Hazard Yard Tower',
      values: { colorway: 'hazard_yellow', accentColor: '', pedestalHeight: 2.65, hasProtectiveCage: true, hasGlareVisor: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Lockdown Sweep',
      values: { colorway: 'penitentiary_steel', accentColor: '#FFF2CC', pedestalHeight: 2.25, hasProtectiveCage: true, hasGlareVisor: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Lens Visored Spot',
      values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', pedestalHeight: 1.85, hasProtectiveCage: false, hasGlareVisor: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'prison_watchtower_bell',
    'security_wall_floodlight',
    'barbed_wire_fence_post',
    'industrial_alarm_siren'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['penitentiary_steel', 'hazard_yellow', 'watchtower_olive'], 'penitentiary_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 1.55, 2.65, 2.05);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const hasGlareVisor = options.hasGlareVisor !== undefined ? Boolean(options.hasGlareVisor) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasProtectiveCage, hasGlareVisor, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    penitentiary_steel: { housing: '#3B434E', trim: '#7A8696', hardware: '#C4CDD6', concrete: '#6A7078', rubber: '#262A30', lamp: '#FFF4D6', beacon: '#FF3B4E' },
    hazard_yellow:      { housing: '#C99628', trim: '#323842', hardware: '#B8C4D0', concrete: '#686E75', rubber: '#23272D', lamp: '#FFF2C2', beacon: '#FF5E1A' },
    watchtower_olive:   { housing: '#4A5746', trim: '#353C38', hardware: '#C8B07A', concrete: '#72756E', rubber: '#272A26', lamp: '#FFF0C8', beacon: '#FF3B4E' }
  };
  const pal = PALETTES[colorway] || PALETTES.penitentiary_steel;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const plinthW = 0.88 * S;
  const plinthH = 0.24 * S;
  const plateW = 0.68 * S;
  const plateH = 0.048 * S;
  const plateTopY = plinthH + plateH;
  const colH = (pedestalHeight - 0.28) * S;
  const slewY = plateTopY + colH;
  const rColBot = 0.145 * S;
  const rColTop = 0.115 * S;
  const rTurntable = 0.22 * S;
  const deckH = 0.085 * S;
  const trunnionLocalY = deckH + 0.44 * S;
  const rDrum = 0.275 * S;
  const drumHalfLen = 0.26 * S;
  const drumFrontZ = drumHalfLen;
  const drumRearZ = -drumHalfLen - 0.09 * S;
  const yokeHalfW = rDrum + 0.055 * S;
  const jboxY = plateTopY + Math.min(colH * 0.48, 0.72 * S);
  const jboxX = -rColBot - 0.11 * S;
  const rLens = rDrum * 0.84;
  const rWheel = 0.125 * S;
  const pitchRad = 0.175;

  const L = strictLayout({
    S, plinthW, plinthH, plateW, plateH, plateTopY, colH, slewY,
    rColBot, rColTop, rTurntable, deckH, trunnionLocalY,
    rDrum, drumHalfLen, drumFrontZ, drumRearZ, yokeHalfW,
    jboxY, jboxX, rLens, rWheel, pitchRad,
    hasProtectiveCage, hasGlareVisor
  });

  const matConcrete = makeMat('mat_sl_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matHousing = makeMat('mat_sl_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.80, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_sl_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84
  });
  const matHardware = makeMat('mat_sl_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTurntable = makeMat('mat_sl_turntable', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_y'
  });
  const matDrum = makeMat('mat_sl_drum', 'primary_surface', {
    color: pal.housing, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, aoAxis: 'radial_y', microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_sl_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });
  const matReflector = makeMat('mat_sl_reflector', 'metal_hardware', {
    color: '#E6EEF6', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_sl_lens_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLampCore = makeMat('mat_sl_lamp_core', 'emissive_core', {
    color: lampHex, roughness: 0.10, metalness: 0.08,
    emissive: lampHex, emissiveIntensity: nightMode ? 2.15 : 0.28,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.28,
    nightEmissive: lampHex, nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_sl_beacon', 'emissive_core', {
    color: pal.beacon, roughness: 0.12, metalness: 0.10,
    emissive: pal.beacon, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: pal.beacon, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.beacon, nightEmissiveIntensity: 1.65
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.penitentiary_steel;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_sl_concrete) matByName.mat_sl_concrete.color.set(p.concrete);
    if (matByName.mat_sl_housing) matByName.mat_sl_housing.color.set(p.housing);
    if (matByName.mat_sl_drum) matByName.mat_sl_drum.color.set(p.housing);
    if (matByName.mat_sl_trim) matByName.mat_sl_trim.color.set(p.trim);
    if (matByName.mat_sl_turntable) matByName.mat_sl_turntable.color.set(p.trim);
    if (matByName.mat_sl_hardware) matByName.mat_sl_hardware.color.set(p.hardware);
    if (matByName.mat_sl_rubber) matByName.mat_sl_rubber.color.set(p.rubber);
    if (matByName.mat_sl_lamp_core) {
      matByName.mat_sl_lamp_core.color.set(lHex);
      setDayEmissive(matByName.mat_sl_lamp_core, lHex, 0.28);
      setNightEmissive(matByName.mat_sl_lamp_core, lHex, 2.15);
    }
    if (matByName.mat_sl_beacon) {
      matByName.mat_sl_beacon.color.set(p.beacon);
      setDayEmissive(matByName.mat_sl_beacon, p.beacon, 0.22);
      setNightEmissive(matByName.mat_sl_beacon, p.beacon, 1.65);
    }
  });

  // 1. Anchored Concrete Plinth, Steel Baseplate & Gusset Ribs
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.036 * S, 2, 2.5, 0.90);
  const plinthMesh = markNamedPart(makeMesh('sl_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateW, 0.014 * S, 2, 2.6));
  const plateMesh = markNamedPart(makeMesh('sl_anchor_plate', plateGeo, matTrim));
  plateMesh.position.set(0, L.plinthH + L.plateH * 0.5 - 0.008 * S, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.012 * S],
    [0.022 * S, 0.012 * S], [0.022 * S, 0.038 * S], [0, 0.038 * S]
  ], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`sl_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
      bolt.position.set(sx * (L.plateW * 0.38), L.plateTopY - 0.010 * S, sz * (L.plateW * 0.38));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const gussetPts = [
    [0, 0], [0.18 * S, 0], [0.18 * S, 0.035 * S], [0.032 * S, 0.24 * S], [0, 0.24 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.036 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }));
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
    const gusset = makeMesh(`sl_base_gusset_${i + 1}`, gussetGeo, matTrim);
    gusset.rotation.y = ang;
    gusset.position.set(Math.cos(ang) * (L.rColBot - 0.02 * S), L.plateTopY - 0.012 * S, -Math.sin(ang) * (L.rColBot - 0.02 * S));
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // 2. Tapered Steel Pedestal Column, Maintenance Rungs & Asymmetric Junction Box
  const colGeo = makeLatheProfile([
    [0, 0],
    [L.rColBot * 1.24, 0],
    [L.rColBot * 1.24, 0.055 * S],
    [L.rColBot, 0.08 * S],
    [L.rColBot * 0.94, L.colH * 0.45],
    [L.rColTop * 1.15, L.colH * 0.47],
    [L.rColTop * 1.15, L.colH * 0.51],
    [L.rColTop * 1.02, L.colH * 0.53],
    [L.rColTop, L.colH - 0.09 * S],
    [L.rTurntable * 0.94, L.colH - 0.045 * S],
    [L.rTurntable * 0.94, L.colH + 0.012 * S],
    [0, L.colH + 0.012 * S]
  ], 18);
  const colMesh = markNamedPart(makeMesh('sl_pedestal_column', colGeo, matHousing));
  colMesh.position.set(0, L.plateTopY - 0.014 * S, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const rungCount = 3;
  const rungGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.5));
  for (let r = 0; r < rungCount; r++) {
    const ry = L.plateTopY + L.colH * (0.24 + r * 0.24);
    const rungBar = makeMesh(`sl_rear_rung_${r + 1}`, rungGeo, matHardware);
    rungBar.position.set(0, ry, -L.rColBot - 0.068 * S);
    animGroup.add(rungBar);
    for (const sx of [-1, 1]) {
      const stand = makeStrutBetween(
        `sl_rear_rung_leg_${r + 1}_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.075 * S, ry, -L.rColTop * 0.85],
        [sx * 0.075 * S, ry, -L.rColBot - 0.068 * S],
        0.012 * S, matTrim, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
      stand.castShadow = true;
    }
  }
  rungGeo.dispose();

  const jboxW = 0.24 * S;
  const jboxH = 0.36 * S;
  const jboxD = 0.22 * S;
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(jboxW, jboxH, jboxD, 0.018 * S, 2, 2.5));
  const jboxMesh = markNamedPart(makeMesh('sl_junction_box', jboxGeo, matTrim));
  jboxMesh.position.set(L.jboxX, L.jboxY, 0.02 * S);
  animGroup.add(jboxMesh);
  jboxGeo.dispose();

  const jboxStrapGeo = makeRoundedBox(0.08 * S, 0.032 * S, 0.05 * S, 0.006 * S, 1, 2.5);
  for (const sy of [-1, 1]) {
    const strap = makeMesh(`sl_jbox_bracket_${sy > 0 ? 'top' : 'bot'}`, jboxStrapGeo, matHardware);
    strap.position.set(L.jboxX + jboxW * 0.5 + 0.02 * S, L.jboxY + sy * 0.11 * S, 0.02 * S);
    animGroup.add(strap);
  }
  jboxStrapGeo.dispose();

  const jboxLed = makeMesh('sl_jbox_status_led', new THREE.SphereGeometry(0.018 * S, 8, 6), matBeacon, false);
  jboxLed.position.set(L.jboxX - jboxW * 0.5 - 0.008 * S, L.jboxY + jboxH * 0.30, 0.07 * S);
  animGroup.add(jboxLed);

  const matHazardDecal = makeCanvasDecal('mat_sl_hazard_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8B828';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    for (let i = -h; i < w + h; i += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 18, 0);
      ctx2d.lineTo(i - 10, 34); ctx2d.lineTo(i - 28, 34);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(i, h - 34); ctx2d.lineTo(i + 18, h - 34);
      ctx2d.lineTo(i - 10, h); ctx2d.lineTo(i - 28, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#1B1F26';
    ctx2d.fillRect(14, 42, w - 28, h - 84);
    ctx2d.fillStyle = '#F7C948';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.42, w - 42);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('SECTOR 04', w * 0.5, h * 0.62, w - 42);
  }, { width: 256, height: 192, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('sl_jbox_hazard_decal', jboxMesh, matHazardDecal, [0.19 * S, 0.145 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const topConduitGeo = makeTaperedTube([
    [L.jboxX, L.jboxY + jboxH * 0.46, 0.02 * S],
    [L.jboxX, L.jboxY + jboxH * 0.72, 0.02 * S],
    [L.jboxX * 0.55, L.jboxY + jboxH * 0.88, 0.01 * S],
    [-L.rColTop * 0.65, L.jboxY + jboxH * 0.88, 0]
  ], 0.022 * S, 12, 8);
  animGroup.add(makeMesh('sl_power_conduit_upper', topConduitGeo, matRubber));
  topConduitGeo.dispose();

  const botConduitGeo = makeTaperedTube([
    [L.jboxX, L.jboxY - jboxH * 0.46, 0.02 * S],
    [L.jboxX, L.plateTopY + 0.14 * S, 0.02 * S],
    [L.jboxX * 0.72, L.plinthH + 0.03 * S, 0.08 * S],
    [L.jboxX * 0.72, L.plinthH - 0.04 * S, 0.08 * S]
  ], 0.026 * S, 14, 8);
  animGroup.add(makeMesh('sl_power_conduit_lower', botConduitGeo, matRubber));
  botConduitGeo.dispose();

  // 3. 360-Deg Slew-Ring Turntable & Trunnion Yoke (turret_yaw_pivot)
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
    role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const yawOffset = makeOffsetGroup(turretYawPivot, 'yaw_offset', { rot: [0, 0, 0] });

  const turntableGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rTurntable, -0.012 * S],
    [L.rTurntable, 0.035 * S],
    [L.rTurntable * 0.88, 0.05 * S],
    [L.rTurntable * 0.88, L.deckH],
    [0, L.deckH]
  ], 20);
  yawOffset.add(markNamedPart(makeMesh('sl_turntable_deck', turntableGeo, matTurntable)));
  turntableGeo.dispose();

  const ringBoltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.024 * S, 6);
  for (let b = 0; b < 8; b++) {
    const ba = (b / 8) * Math.PI * 2;
    const rb = makeMesh(`sl_slew_bolt_${b + 1}`, ringBoltGeo, matHardware);
    rb.position.set(Math.cos(ba) * L.rTurntable * 0.90, 0.046 * S, Math.sin(ba) * L.rTurntable * 0.90);
    yawOffset.add(rb);
  }
  ringBoltGeo.dispose();

  const yokeCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.07 * S, 0.072 * S, 0.16 * S, 0.016 * S, 2, 2.5));
  const yokeCross = markNamedPart(makeMesh('sl_yoke_crossbar', yokeCrossGeo, matTrim));
  yokeCross.position.set(0, L.deckH + 0.025 * S, 0);
  yawOffset.add(yokeCross);
  yokeCrossGeo.dispose();

  const armH = L.trunnionLocalY - L.deckH + 0.05 * S;
  const yokeArmPts = [
    [-0.072 * S, 0], [0.072 * S, 0], [0.056 * S, armH], [-0.056 * S, armH]
  ];
  const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokeArmPts, 0.058 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 1 }));
  const trunnionCapGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.044 * S, 0.052 * S], [0, 0.052 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    const arm = markNamedPart(makeMesh(`sl_yoke_arm_${sideTag}`, yokeArmGeo, matTrim));
    arm.position.set(sgn * L.yokeHalfW, L.deckH + 0.01 * S, 0);
    yawOffset.add(arm);

    const cap = makeMesh(`sl_trunnion_cap_${sideTag}`, trunnionCapGeo, matHardware);
    cap.rotation.z = -sgn * Math.PI * 0.5;
    cap.position.set(sgn * (L.yokeHalfW + 0.026 * S), L.trunnionLocalY, 0);
    yawOffset.add(cap);

    const axle = makeStrutBetween(
      `sl_trunnion_axle_${sideTag}`,
      [sgn * (L.rDrum - 0.025 * S), L.trunnionLocalY, 0],
      [sgn * (L.yokeHalfW + 0.025 * S), L.trunnionLocalY, 0],
      0.034 * S, matHardware, { embed: 0.015 * S, radialSeg: 10, parent: yawOffset }
    );
    axle.castShadow = true;
  }
  yokeArmGeo.dispose();
  trunnionCapGeo.dispose();

  // Asymmetric Elevation Crank Handwheel on +X Trunnion Hub
  const wheelX = L.yokeHalfW + 0.11 * S;
  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.016 * S, 8, 16);
  wheelRimGeo.rotateY(Math.PI * 0.5);
  const wheelRim = markNamedPart(makeMesh('sl_elevation_handwheel', wheelRimGeo, matHardware));
  wheelRim.position.set(wheelX, L.trunnionLocalY, 0);
  yawOffset.add(wheelRim);
  wheelRimGeo.dispose();

  const spokeGeo = makeRoundedBox(0.018 * S, L.rWheel * 1.92, 0.020 * S, 0.005 * S, 1, 2.5);
  const spA = makeMesh('sl_handwheel_spoke_a', spokeGeo, matTrim);
  spA.position.set(wheelX, L.trunnionLocalY, 0);
  const spB = makeMesh('sl_handwheel_spoke_b', spokeGeo, matTrim);
  spB.rotation.x = Math.PI * 0.5;
  spB.position.set(wheelX, L.trunnionLocalY, 0);
  yawOffset.add(spA, spB);
  spokeGeo.dispose();

  makeStrutBetween(
    'sl_handwheel_shaft',
    [L.yokeHalfW + 0.04 * S, L.trunnionLocalY, 0],
    [wheelX + 0.015 * S, L.trunnionLocalY, 0],
    0.020 * S, matHardware, { embed: 0.01 * S, radialSeg: 8, parent: yawOffset }
  );
  const crankKnob = makeMesh('sl_handwheel_knob', new THREE.CylinderGeometry(0.015 * S, 0.017 * S, 0.068 * S, 8), matRubber);
  crankKnob.rotation.z = -Math.PI * 0.5;
  crankKnob.position.set(wheelX + 0.042 * S, L.trunnionLocalY + L.rWheel * 0.78, 0);
  yawOffset.add(crankKnob);

  // 4. Pitching Searchlight Optical Drum, Cooling Fins, Rear Handles & Lens (lamp_pitch_pivot)
  const lampPitchPivot = markNamedPart(mountPivotAtLocal('lamp_pitch_pivot', yawOffset, [0, L.trunnionLocalY, 0], {
    role: 'lamp_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-45, 55] }
  }));
  const pitchOffset = makeOffsetGroup(lampPitchPivot, 'pitch_offset', { rot: [L.pitchRad, 0, 0] });

  const drumProfile = [
    [0, L.drumRearZ],
    [L.rDrum * 0.62, L.drumRearZ],
    [L.rDrum * 0.86, L.drumRearZ + 0.06 * S],
    [L.rDrum * 0.94, -L.drumHalfLen * 0.72],
    [L.rDrum, -L.drumHalfLen * 0.55],
    [L.rDrum, L.drumFrontZ - 0.075 * S],
    [L.rDrum * 1.09, L.drumFrontZ - 0.055 * S],
    [L.rDrum * 1.09, L.drumFrontZ],
    [L.rLens * 0.96, L.drumFrontZ],
    [L.rLens * 0.96, L.drumFrontZ - 0.045 * S],
    [L.rLens * 0.84, L.drumFrontZ - 0.08 * S],
    [0, L.drumFrontZ - 0.08 * S]
  ];
  const drumGeo = makeLatheProfile(drumProfile, 24);
  drumGeo.rotateX(Math.PI * 0.5);
  const drumMesh = markNamedPart(makeMesh('sl_lamp_drum', drumGeo, matDrum));
  pitchOffset.add(drumMesh);
  drumGeo.dispose();

  const bezelRingGeo = new THREE.TorusGeometry(L.rDrum * 1.045, 0.022 * S, 10, 24);
  const bezelRing = markNamedPart(makeMesh('sl_front_bezel_ring', bezelRingGeo, matTrim));
  bezelRing.position.set(0, 0, L.drumFrontZ - 0.008 * S);
  pitchOffset.add(bezelRing);
  bezelRingGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.058 * S, 0.17 * S, 0.006 * S, 1, 2.5));
  for (let f = 0; f < 6; f++) {
    const fa = (f / 6) * Math.PI * 2 + Math.PI / 6;
    const fin = makeMesh(`sl_cooling_fin_${f + 1}`, finGeo, matTrim);
    fin.position.set(Math.cos(fa) * (L.rDrum * 0.95), Math.sin(fa) * (L.rDrum * 0.95), -L.drumHalfLen * 0.42);
    fin.rotation.z = fa - Math.PI * 0.5;
    pitchOffset.add(fin);
  }
  finGeo.dispose();

  // Rear Inspection Nameplate & Dual Operator Aiming Handles (Back-3/4 Detail)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.14 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  const rearPlate = markNamedPart(makeMesh('sl_rear_access_plate', rearPlateGeo, matTrim));
  rearPlate.position.set(0, 0, L.drumRearZ - 0.008 * S);
  pitchOffset.add(rearPlate);
  rearPlateGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_sl_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SL-900 ARC', w * 0.5, h * 0.36, w - 34);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('4000W · 240V', w * 0.5, h * 0.68, w - 34);
  }, { width: 256, height: 160, roughness: 0.36, metalness: 0.30 });
  mountSurfaceDecal('sl_rear_spec_decal', rearPlate, matSpecDecal, [0.185 * S, 0.115 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: pitchOffset
  });

  for (const sgn of [-1, 1]) {
    const handlePts = [
      [sgn * 0.145 * S, 0.075 * S, L.drumRearZ + 0.025 * S],
      [sgn * 0.175 * S, 0.075 * S, L.drumRearZ - 0.075 * S],
      [sgn * 0.175 * S, -0.075 * S, L.drumRearZ - 0.075 * S],
      [sgn * 0.145 * S, -0.075 * S, L.drumRearZ + 0.025 * S]
    ];
    const hGeo = makeTaperedTube(handlePts, 0.015 * S, 12, 8);
    pitchOffset.add(makeMesh(`sl_aim_handle_${sgn > 0 ? 'l' : 'r'}`, hGeo, matRubber));
    hGeo.dispose();
  }

  // Parabolic Reflector Dish, Energy Core Bulb (core_pivot) & Fresnel Glass Lens
  const reflectorGeo = makeLatheProfile([
    [0, L.drumFrontZ - 0.075 * S],
    [L.rLens * 0.48, L.drumFrontZ - 0.068 * S],
    [L.rLens * 0.88, L.drumFrontZ - 0.032 * S],
    [L.rLens * 0.96, L.drumFrontZ - 0.020 * S],
    [L.rLens * 0.96, L.drumFrontZ - 0.036 * S],
    [0, L.drumFrontZ - 0.088 * S]
  ], 22);
  reflectorGeo.rotateX(Math.PI * 0.5);
  pitchOffset.add(makeMesh('sl_parabolic_reflector', reflectorGeo, matReflector));
  reflectorGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', pitchOffset, [0, 0, L.drumFrontZ - 0.055 * S], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
  }));
  const bulbGeo = makeLatheProfile([
    [0, -0.02 * S], [0.042 * S, -0.02 * S], [0.068 * S, 0.015 * S],
    [0.052 * S, 0.048 * S], [0, 0.058 * S]
  ], 14);
  bulbGeo.rotateX(Math.PI * 0.5);
  corePivot.add(markNamedPart(makeMesh('sl_xenon_arc_core', bulbGeo, matLampCore, false)));
  bulbGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rLens * 0.45, 0.014 * S],
    [L.rLens * 0.80, 0.006 * S],
    [L.rLens * 0.98, -0.008 * S],
    [L.rLens * 0.98, -0.018 * S],
    [0, -0.004 * S]
  ], 22);
  lensGeo.rotateX(Math.PI * 0.5);
  const lensMesh = markNamedPart(makeMesh('sl_fresnel_lens', lensGeo, matGlass, false));
  lensMesh.position.set(0, 0, L.drumFrontZ + 0.002 * S);
  pitchOffset.add(lensMesh);
  lensGeo.dispose();

  // 5. Structure Knob 1: Heavy Welded Protective Front Cage
  if (L.hasProtectiveCage) {
    const cageZ = L.drumFrontZ + 0.036 * S;
    const rCage = L.rDrum * 0.96;
    const outerRingGeo = new THREE.TorusGeometry(rCage, 0.012 * S, 8, 22);
    const outerRing = markNamedPart(makeMesh('sl_cage_outer_ring', outerRingGeo, matHardware));
    outerRing.position.set(0, 0, cageZ);
    pitchOffset.add(outerRing);
    outerRingGeo.dispose();

    const innerRingGeo = new THREE.TorusGeometry(rCage * 0.50, 0.010 * S, 8, 18);
    const innerRing = makeMesh('sl_cage_inner_ring', innerRingGeo, matHardware);
    innerRing.position.set(0, 0, cageZ + 0.006 * S);
    pitchOffset.add(innerRing);
    innerRingGeo.dispose();

    makeStrutBetween('sl_cage_bar_h', [-rCage, 0, cageZ], [rCage, 0, cageZ], 0.010 * S, matHardware, { embed: 0.006 * S, radialSeg: 8, parent: pitchOffset });
    makeStrutBetween('sl_cage_bar_v', [0, -rCage, cageZ + 0.008 * S], [0, rCage, cageZ + 0.008 * S], 0.010 * S, matHardware, { embed: 0.006 * S, radialSeg: 8, parent: pitchOffset });

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.032 * S, 0.056 * S, 0.006 * S, 1, 2.5));
    for (let c = 0; c < 4; c++) {
      const ca = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cl = makeMesh(`sl_cage_clamp_${c + 1}`, clampGeo, matTrim);
      cl.position.set(Math.cos(ca) * (L.rDrum * 1.03), Math.sin(ca) * (L.rDrum * 1.03), L.drumFrontZ + 0.014 * S);
      cl.rotation.z = ca;
      pitchOffset.add(cl);
    }
    clampGeo.dispose();
  }

  // 6. Structure Knob 2: Cantilevered Glare Visor Hood & Top Warning Beacon
  if (L.hasGlareVisor) {
    const visorTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rDrum * 1.65, 0.028 * S, 0.26 * S, 0.008 * S, 1, 2.6));
    const visorTop = markNamedPart(makeMesh('sl_glare_visor_hood', visorTopGeo, matHousing));
    visorTop.position.set(0, L.rDrum * 1.04, L.drumFrontZ + 0.105 * S);
    visorTop.rotation.x = 0.16;
    pitchOffset.add(visorTop);
    visorTopGeo.dispose();

    const blinderPts = [
      [0, -0.06 * S], [0.22 * S, 0.02 * S], [0.22 * S, 0.15 * S], [0, 0.18 * S]
    ];
    const blinderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(blinderPts, 0.022 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
      const blinder = makeMesh(`sl_visor_blinder_${sgn > 0 ? 'l' : 'r'}`, blinderGeo, matHousing);
      blinder.position.set(sgn * (L.rDrum * 0.86), L.rDrum * 0.78, L.drumFrontZ - 0.02 * S);
      pitchOffset.add(blinder);
    }
    blinderGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.052 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    const beaconBase = makeMesh('sl_top_beacon_base', beaconBaseGeo, matTrim);
    beaconBase.position.set(0, L.rDrum - 0.012 * S, -0.03 * S);
    pitchOffset.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDome = markNamedPart(makeMesh('sl_warning_beacon', new THREE.SphereGeometry(0.050 * S, 12, 8), matBeacon, false));
    beaconDome.position.set(0, L.rDrum + 0.062 * S, -0.03 * S);
    pitchOffset.add(beaconDome);
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('beam_origin', pitchOffset, [0, 0, L.drumFrontZ + (L.hasProtectiveCage ? 0.06 * S : 0.03 * S)], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });
  addSocket('top_stack', pitchOffset, [0, L.rDrum + (L.hasGlareVisor ? 0.125 * S : 0.02 * S), -0.03 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('port_a', animGroup, [L.jboxX, L.jboxY - jboxH * 0.5, 0.02 * S], [Math.PI * 0.5, 0, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([plinthMesh, colMesh, jboxMesh], {
    name: 'col_searchlight_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(pitchOffset, {
    name: 'col_searchlight_head',
    type: 'box',
    parentNode: pitchOffset,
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
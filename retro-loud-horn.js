// Asset: retro_loud_horn | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'retro_loud_horn',
  name: 'Retro Loud Horn',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'interactive_trigger', 'audio_emitter', 'customizable_colorway'],
  sceneTags: ['retro', 'horn', 'megaphone', 'bullhorn', 'loudspeaker', 'audio', 'prop', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Front acoustic bell mouth center for soundwave rings or shout VFX',
    top_stack: 'Top chassis carry rail mount for small beacons, clips, or props',
    interior_socket: 'Rear amplifier battery compartment slot for power cell pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rescue_red',
      options: ['rescue_red', 'hazard_amber', 'studio_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellFlare: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.78,
      max: 1.28,
      step: 0.05
    },
    hasDeskStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggerPull: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Rescue Red Bullhorn',
      values: { colorway: 'rescue_red', accentColor: '', bellFlare: 1.0, hasDeskStand: true, triggerPull: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Handheld Horn',
      values: { colorway: 'studio_teal', accentColor: '', bellFlare: 0.78, hasDeskStand: false, triggerPull: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Stadium Hailer',
      values: { colorway: 'hazard_amber', accentColor: '', bellFlare: 1.28, hasDeskStand: true, triggerPull: 0.2, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Broadcast Alert',
      values: { colorway: 'rescue_red', accentColor: '#00E5FF', bellFlare: 1.05, hasDeskStand: true, triggerPull: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Handheld Megaphone',
      values: { colorway: 'studio_teal', accentColor: '#FF9E2C', bellFlare: 1.20, hasDeskStand: false, triggerPull: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'retro_cassette_boombox',
    'handheld_walkie_talkie',
    'wall_mounted_klaxon_alarm',
    'vintage_studio_microphone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rescue_red', 'hazard_amber', 'studio_teal'], 'rescue_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellFlare = clamp(options.bellFlare, 0.78, 1.28, 1.0);
  const hasDeskStand = options.hasDeskStand !== undefined ? Boolean(options.hasDeskStand) : true;
  const triggerPull = clamp(options.triggerPull, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellFlare, hasDeskStand, triggerPull, nightMode, scale: scaleVal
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
    rescue_red:   { body: '#C93B4B', cream: '#FFF6E5', iron: '#3A414A', brass: '#D4A24C', rubber: '#2B3038', glow: '#FF9E2C' },
    hazard_amber: { body: '#DE9226', cream: '#F5EBD6', iron: '#323740', brass: '#B8C4D0', rubber: '#262A32', glow: '#FF3B6B' },
    studio_teal:  { body: '#2C7F7B', cream: '#F7F1E3', iron: '#38404B', brass: '#D4A24C', rubber: '#282E36', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.rescue_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH = 0.044 * S;
  const rPlinth = 0.148 * S;
  const gripBotY = 0.068 * S;
  const hornAxisY = 0.345 * S;
  const rChassis = 0.088 * S;
  const chassisLen = 0.21 * S;
  const bellStartZ = -0.02 * S;
  const rearZ = bellStartZ - chassisLen;
  const bellLen = 0.30 * S * (0.86 + 0.14 * bellFlare);
  const bellFrontZ = bellStartZ + bellLen;
  const rBellThroat = 0.086 * S;
  const rBellMouth = 0.152 * S * bellFlare;
  const gripTopY = hornAxisY - rChassis * 0.78;
  const gripZ = bellStartZ - chassisLen * 0.40;
  const triggerPivotY = gripTopY - 0.020 * S;
  const triggerPivotZ = gripZ + 0.044 * S;
  const trunnionZ = bellStartZ - chassisLen * 0.44;
  const yokeHalfW = rChassis + 0.036 * S;

  const L = strictLayout({
    S, plinthH, rPlinth, gripBotY, hornAxisY, rChassis, chassisLen,
    bellStartZ, rearZ, bellLen, bellFrontZ, rBellThroat, rBellMouth,
    gripTopY, gripZ, triggerPivotY, triggerPivotZ, trunnionZ, yokeHalfW,
    hasDeskStand
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_horn_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, surfaceFinish: 'satin'
  });
  const matCream = makeMat('mat_horn_cream', 'secondary_trim', {
    color: pal.cream, roughness: 0.46, metalness: 0.04
  });
  const matIron = makeMat('mat_horn_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_horn_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_horn_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_horn_glass', 'glass_clear', {
    color: '#A8E0FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_horn_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rescue_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_horn_body) matByName.mat_horn_body.color.set(p.body);
    if (matByName.mat_horn_cream) matByName.mat_horn_cream.color.set(p.cream);
    if (matByName.mat_horn_iron) matByName.mat_horn_iron.color.set(p.iron);
    if (matByName.mat_horn_brass) matByName.mat_horn_brass.color.set(p.brass);
    if (matByName.mat_horn_rubber) matByName.mat_horn_rubber.color.set(p.rubber);
    if (matByName.mat_horn_glow) {
      matByName.mat_horn_glow.color.set(gHex);
      setDayEmissive(matByName.mat_horn_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_horn_glow, gHex, 1.45);
    }
  });

  // 1. Primary: Flared hollow acoustic bell cone (+Z)
  const bellPairs = [
    [0, 0],
    [L.rBellThroat * 0.96, 0],
    [L.rBellThroat, 0.025 * S],
    [L.rBellThroat + (L.rBellMouth - L.rBellThroat) * 0.16, L.bellLen * 0.26],
    [L.rBellThroat + (L.rBellMouth - L.rBellThroat) * 0.44, L.bellLen * 0.56],
    [L.rBellThroat + (L.rBellMouth - L.rBellThroat) * 0.78, L.bellLen * 0.82],
    [L.rBellMouth, L.bellLen * 0.96],
    [L.rBellMouth - 0.004 * S, L.bellLen],
    [L.rBellMouth - 0.015 * S, L.bellLen],
    [L.rBellMouth - 0.018 * S, L.bellLen * 0.94],
    [L.rBellThroat + (L.rBellMouth - L.rBellThroat) * 0.72 - 0.014 * S, L.bellLen * 0.78],
    [L.rBellThroat + (L.rBellMouth - L.rBellThroat) * 0.36 - 0.014 * S, L.bellLen * 0.48],
    [L.rBellThroat * 0.62, L.bellLen * 0.16],
    [L.rBellThroat * 0.44, 0.032 * S],
    [0, 0.032 * S]
  ];
  const bellGeo = makeLatheProfile(bellPairs, lodSeg(28, 16));
  const bellMesh = markNamedPart(makeMesh('horn_bell_shell', bellGeo, matBody));
  bellMesh.rotation.x = Math.PI * 0.5;
  bellMesh.position.set(0, L.hornAxisY, L.bellStartZ);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  // Cream inner acoustic liner collar for high-contrast front 3/4 readability
  const linerPairs = [
    [L.rBellThroat * 0.45, 0.036 * S],
    [L.rBellThroat * 0.60, L.bellLen * 0.18],
    [L.rBellThroat + (L.rBellMouth - L.rBellThroat) * 0.34 - 0.017 * S, L.bellLen * 0.50],
    [L.rBellThroat + (L.rBellMouth - L.rBellThroat) * 0.69 - 0.017 * S, L.bellLen * 0.80],
    [L.rBellMouth - 0.021 * S, L.bellLen * 0.93],
    [L.rBellMouth - 0.025 * S, L.bellLen * 0.93],
    [L.rBellThroat + (L.rBellMouth - L.rBellThroat) * 0.66 - 0.022 * S, L.bellLen * 0.79],
    [L.rBellThroat * 0.42, 0.042 * S],
    [0, 0.042 * S]
  ];
  const linerGeo = makeLatheProfile(linerPairs, lodSeg(24, 14));
  const linerMesh = markNamedPart(makeMesh('horn_inner_liner', linerGeo, matCream));
  linerMesh.rotation.x = Math.PI * 0.5;
  linerMesh.position.set(0, L.hornAxisY, L.bellStartZ);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Front thick rubber bumper ring
  const bumperGeo = new THREE.TorusGeometry(L.rBellMouth - 0.002 * S, 0.017 * S, lodSeg(10, 6), lodSeg(28, 16));
  const bumperMesh = markNamedPart(makeMesh('horn_rim_bumper', bumperGeo, matRubber));
  bumperMesh.position.set(0, L.hornAxisY, L.bellFrontZ);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // 2. Acoustic Phase Plug & Energy Core Pivot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.hornAxisY, L.bellStartZ + 0.055 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const plugLen = L.bellLen * 0.42;
  const plugPairs = [
    [0, -0.024 * S],
    [0.036 * S, -0.024 * S],
    [0.044 * S, 0.012 * S],
    [0.042 * S, plugLen * 0.45],
    [0.028 * S, plugLen * 0.80],
    [0.012 * S, plugLen * 0.96],
    [0, plugLen]
  ];
  const plugGeo = makeLatheProfile(plugPairs, lodSeg(18, 12));
  const plugMesh = markNamedPart(makeMesh('horn_phase_plug', plugGeo, matCream));
  plugMesh.rotation.x = Math.PI * 0.5;
  corePivot.add(plugMesh);
  plugGeo.dispose();

  const plugCapGeo = new THREE.TorusGeometry(0.039 * S, 0.0075 * S, 8, lodSeg(20, 12));
  const plugRing = markNamedPart(makeMesh('horn_acoustic_led_ring', plugCapGeo, matGlow, false));
  plugRing.position.set(0, 0, plugLen * 0.36);
  corePivot.add(plugRing);
  plugCapGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0.026 * S, 0], [L.rBellThroat * 0.84, 0.016 * S], [L.rBellThroat * 0.72, 0.058 * S], [0.024 * S, 0.052 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  for (let fi = 0; fi < 3; fi++) {
    const ang = (fi * Math.PI * 2) / 3 + Math.PI / 6;
    const fin = makeMesh(`horn_phase_fin_${fi + 1}`, finGeo, matBrass);
    fin.rotation.z = ang;
    fin.position.set(0, 0, 0.012 * S);
    corePivot.add(fin);
  }
  finGeo.dispose();

  // 3. Rear Amplifier Barrel & Stepped Brass Collar
  const ampPairs = [
    [0, 0],
    [L.rChassis * 0.84, 0],
    [L.rChassis * 0.94, 0.016 * S],
    [L.rChassis, 0.042 * S],
    [L.rChassis, L.chassisLen * 0.52],
    [L.rChassis * 1.03, L.chassisLen * 0.58],
    [L.rChassis * 1.03, L.chassisLen * 0.68],
    [L.rChassis * 0.99, L.chassisLen * 0.74],
    [L.rChassis * 0.98, L.chassisLen + 0.014 * S],
    [0, L.chassisLen + 0.014 * S]
  ];
  const ampGeo = makeLatheProfile(ampPairs, lodSeg(24, 14));
  const ampMesh = markNamedPart(makeMesh('horn_amp_body', ampGeo, matIron));
  ampMesh.rotation.x = Math.PI * 0.5;
  ampMesh.position.set(0, L.hornAxisY, L.rearZ);
  animGroup.add(ampMesh);
  ampGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(L.rChassis * 1.01, 0.013 * S, 8, lodSeg(24, 14));
  const collarMesh = markNamedPart(makeMesh('horn_throat_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.hornAxisY, L.bellStartZ + 0.004 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 4. Rear Control Bay (Back 3/4 Hero Detail: VU Dial Decal + Brass Volume Knob + Toggle)
  const rearCapW = L.rChassis * 1.32;
  const rearCapGeo = makeRecessedPanel(rearCapW, rearCapW, 0.032 * S, 0.014 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' });
  const rearCapMesh = markNamedPart(makeMesh('horn_rear_control_panel', rearCapGeo, matBrass));
  rearCapMesh.position.set(0, L.hornAxisY, L.rearZ - 0.008 * S);
  animGroup.add(rearCapMesh);
  rearCapGeo.dispose();

  const vuRadius = rearCapW * 0.34;
  const vuBackingGeo = makeLatheProfile([[0, 0], [vuRadius, 0], [vuRadius, 0.008 * S], [0, 0.008 * S]], lodSeg(20, 12));
  const vuBacking = makeMesh('horn_vu_dial_base', vuBackingGeo, matIron);
  vuBacking.rotation.x = -Math.PI * 0.5;
  vuBacking.position.set(-0.014 * S, L.hornAxisY + 0.012 * S, L.rearZ - 0.015 * S);
  animGroup.add(vuBacking);
  vuBackingGeo.dispose();

  const matVuDecal = makeCanvasDecal('mat_horn_vu_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#FBF3DF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();

    ctx2d.strokeStyle = '#2C7F7B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 28, rad * 0.64, Math.PI * 1.18, Math.PI * 1.62);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 28, rad * 0.64, Math.PI * 1.62, Math.PI * 1.84);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + 36);
    ctx2d.lineTo(cx + 58, cy - 42);
    ctx2d.stroke();

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 36, 14, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('dB MAX', cx, cy + 88, w * 0.58);
  }, {
    size: 256, clipCircle: true, roughness: 0.28, metalness: 0.05,
    dayEmissive: '#FFF2CC', dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFE099', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('horn_rear_vu_decal', vuBacking, matVuDecal, [vuRadius * 1.82, vuRadius * 1.82], {
    face: '-z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const rKnob = 0.018 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob, 0], [rKnob * 1.04, 0.016 * S], [rKnob * 0.86, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(14, 10));
  const volKnob = markNamedPart(makeMesh('horn_volume_knob', knobGeo, matBrass));
  volKnob.rotation.x = -Math.PI * 0.5;
  volKnob.position.set(0.036 * S, L.hornAxisY - 0.030 * S, L.rearZ - 0.016 * S);
  animGroup.add(volKnob);
  knobGeo.dispose();

  const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.026 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  const powerToggle = makeMesh('horn_power_switch', toggleGeo, matBody);
  powerToggle.position.set(-0.036 * S, L.hornAxisY - 0.034 * S, L.rearZ - 0.020 * S);
  powerToggle.rotation.x = -0.35;
  animGroup.add(powerToggle);
  toggleGeo.dispose();

  // 5. Side Vent Louvers, Raised Spec Badges & 512px Side Decals
  const sideVentGeo = makeRecessedPanel(0.020 * S, 0.056 * S, 0.072 * S, 0.008 * S, 0.008 * S, 0.004 * S, { upAxis: '+x' });
  const sideVentGeoL = makeRecessedPanel(0.020 * S, 0.056 * S, 0.072 * S, 0.008 * S, 0.008 * S, 0.004 * S, { upAxis: '-x' });
  const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.094 * S, 0.004 * S, 1, smoothVal));

  const matSideBadge = makeCanvasDecal('mat_horn_side_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(22, 22, 42, h - 44);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('120 dB', 80, h * 0.64, w - 104);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const vent = makeMesh(`horn_side_vent_${tag}`, sx > 0 ? sideVentGeo : sideVentGeoL, matBrass);
    vent.position.set(sx * (L.rChassis - 0.004 * S), L.hornAxisY - 0.010 * S, L.rearZ + 0.052 * S);
    animGroup.add(vent);

    const plate = makeMesh(`horn_badge_plate_${tag}`, sidePlateGeo, matIron);
    plate.position.set(sx * (L.rChassis - 0.002 * S), L.hornAxisY + 0.032 * S, L.bellStartZ - 0.058 * S);
    animGroup.add(plate);

    mountSurfaceDecal(`horn_side_badge_${tag}`, plate, matSideBadge, [0.082 * S, 0.034 * S], {
      face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.004 * S, parent: animGroup
    });
  }
  sideVentGeo.dispose(); sideVentGeoL.dispose(); sidePlateGeo.dispose();

  // 6. Top Carry Handle Rail & Asymmetric Status Beacon (Top-Down + Hero Asymmetry)
  const railPts = [
    [0, L.hornAxisY + L.rChassis * 0.90, L.rearZ + 0.036 * S],
    [0, L.hornAxisY + L.rChassis + 0.044 * S, L.rearZ + 0.056 * S],
    [0, L.hornAxisY + L.rChassis + 0.048 * S, L.bellStartZ - 0.048 * S],
    [0, L.hornAxisY + L.rChassis * 0.90, L.bellStartZ - 0.028 * S]
  ];
  const railGeo = makeTaperedTube(railPts, 0.011 * S, { tubularSeg: 18, radialSeg: 10, profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] });
  const railMesh = markNamedPart(makeMesh('horn_top_carry_rail', railGeo, matBrass));
  animGroup.add(railMesh);
  railGeo.dispose();

  const mountBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.024 * S, 0.030 * S, 0.006 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const [mIdx, mz] of [[1, L.rearZ + 0.036 * S], [2, L.bellStartZ - 0.028 * S]]) {
    const blk = makeMesh(`horn_rail_mount_${mIdx}`, mountBlockGeo, matIron);
    blk.position.set(0, L.hornAxisY + L.rChassis * 0.94, mz);
    animGroup.add(blk);
    for (const rx of [-0.012 * S, 0.012 * S]) {
      const rv = makeMesh(`horn_rail_rivet_${mIdx}_${rx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rv.position.set(rx, L.hornAxisY + L.rChassis * 0.94 + 0.012 * S, mz);
      animGroup.add(rv);
    }
  }
  mountBlockGeo.dispose();

  // Asymmetric top-left acoustic alert beacon
  const beaconX = 0.046 * S;
  const beaconY = L.hornAxisY + L.rChassis * 0.84;
  const beaconZ = L.rearZ + 0.068 * S;
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.014 * S], [0.020 * S, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(14, 10));
  const beaconBase = makeMesh('horn_beacon_collar', beaconBaseGeo, matBrass);
  beaconBase.position.set(beaconX, beaconY, beaconZ);
  beaconBase.rotation.z = -0.42;
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
  const beaconCore = markNamedPart(makeMesh('horn_beacon_core', beaconCoreGeo, matGlow, false));
  beaconCore.position.set(beaconX + 0.008 * S, beaconY + 0.018 * S, beaconZ);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [0.019 * S, 0], [0.019 * S, 0.016 * S], [0.013 * S, 0.028 * S], [0, 0.032 * S]
  ], lodSeg(14, 10));
  const beaconDome = makeMesh('horn_beacon_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(beaconX + 0.005 * S, beaconY + 0.011 * S, beaconZ);
  beaconDome.rotation.z = -0.42;
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  // 7. Ergonomic Pistol Grip, Rubber Footpad, Trigger Guard & Articulated Trigger Lever
  const gripH = L.gripTopY - L.gripBotY;
  const gripShape = [
    [-0.028 * S, 0.020 * S],
    [0.032 * S, 0.020 * S],
    [0.026 * S, -gripH * 0.35],
    [0.014 * S, -gripH * 0.88],
    [0.022 * S, -gripH],
    [-0.038 * S, -gripH],
    [-0.044 * S, -gripH * 0.72],
    [-0.034 * S, -gripH * 0.25]
  ];
  const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gripShape, 0.044 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const gripMesh = markNamedPart(makeMesh('horn_pistol_grip', gripGeo, matBody));
  gripMesh.position.set(0, L.gripTopY, L.gripZ);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const gripSleeveGeo = makeRoundedBox(0.050 * S, gripH * 0.62, 0.058 * S, 0.012 * S, 2, 2.3);
  const gripSleeve = makeMesh('horn_grip_rubber_sleeve', gripSleeveGeo, matRubber);
  gripSleeve.position.set(0, L.gripTopY - gripH * 0.52, L.gripZ - 0.008 * S);
  gripSleeve.rotation.x = 0.08;
  animGroup.add(gripSleeve);
  gripSleeveGeo.dispose();

  // Wide flat rubberized heel so handheld mode rests flat on y = 0
  const gripFootGeo = makeRoundedBox(0.082 * S, 0.022 * S, 0.118 * S, 0.008 * S, 2, 2.5, 0.86);
  const gripFoot = markNamedPart(makeMesh('horn_grip_footpad', gripFootGeo, matRubber));
  gripFoot.position.set(0, L.gripBotY + 0.008 * S, L.gripZ - 0.008 * S);
  animGroup.add(gripFoot);
  gripFootGeo.dispose();

  const lanyardGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 14);
  const lanyardRing = makeMesh('horn_lanyard_ring', lanyardGeo, matBrass);
  lanyardRing.rotation.y = Math.PI * 0.5;
  lanyardRing.position.set(0, L.gripBotY + 0.022 * S, L.gripZ - 0.056 * S);
  animGroup.add(lanyardRing);
  lanyardGeo.dispose();

  // Trigger guard loop
  const guardPts = [
    [0, L.gripTopY + 0.006 * S, L.gripZ + 0.086 * S],
    [0, L.gripTopY - 0.068 * S, L.gripZ + 0.082 * S],
    [0, L.gripTopY - 0.084 * S, L.gripZ + 0.048 * S],
    [0, L.gripTopY - 0.080 * S, L.gripZ + 0.012 * S]
  ];
  const guardGeo = makeTaperedTube(guardPts, 0.0075 * S, { tubularSeg: 16, radialSeg: 8, profile: 'strap', aspect: 1.6, normalHint: [0, 0, 1] });
  const guardMesh = markNamedPart(makeMesh('horn_trigger_guard', guardGeo, matIron));
  animGroup.add(guardMesh);
  guardGeo.dispose();

  // Mandatory hinge_mechanism joint: lever_pivot (Zeroed Rest Pose + OffsetGroup)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.triggerPivotY, L.triggerPivotZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 32] },
    defaultOpenRatio: triggerPull
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [triggerPull * 0.48, 0, 0] });

  const triggerShape = [
    [-0.008 * S, 0.012 * S],
    [0.014 * S, 0.006 * S],
    [0.018 * S, -0.026 * S],
    [0.008 * S, -0.054 * S],
    [-0.006 * S, -0.050 * S],
    [-0.002 * S, -0.022 * S]
  ];
  const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triggerShape, 0.018 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const triggerMesh = markNamedPart(makeMesh('horn_trigger_blade', triggerGeo, matBrass));
  leverOffset.add(triggerMesh);
  triggerGeo.dispose();

  // 8. Conditional Structure: Weighted Retro Swivel Cradle Stand
  const standNodes = [];
  if (L.hasDeskStand) {
    const plinthPairs = [
      [0, 0],
      [L.rPlinth, 0],
      [L.rPlinth, L.plinthH * 0.45],
      [L.rPlinth * 0.90, L.plinthH * 0.88],
      [L.rPlinth * 0.84, L.plinthH],
      [0, L.plinthH]
    ];
    const plinthGeo = makeLatheProfile(plinthPairs, lodSeg(24, 14));
    const plinthMesh = markNamedPart(makeMesh('stand_base_plinth', plinthGeo, matIron));
    plinthMesh.position.set(0, 0, L.trunnionZ + 0.015 * S);
    animGroup.add(plinthMesh);
    standNodes.push(plinthMesh);
    plinthGeo.dispose();

    const plinthRingGeo = new THREE.TorusGeometry(L.rPlinth * 0.93, 0.0075 * S, 8, lodSeg(24, 14));
    const plinthRing = makeMesh('stand_plinth_ring', plinthRingGeo, matBrass);
    plinthRing.rotation.x = Math.PI * 0.5;
    plinthRing.position.set(0, L.plinthH * 0.72, L.trunnionZ + 0.015 * S);
    animGroup.add(plinthRing);
    standNodes.push(plinthRing);
    plinthRingGeo.dispose();

    const armKnobGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.024 * S, 0.016 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]
    ], lodSeg(14, 10));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const armPts = [
        [sx * (L.rPlinth * 0.66), L.plinthH * 0.65, L.trunnionZ + 0.015 * S],
        [sx * (L.yokeHalfW + 0.010 * S), L.plinthH + 0.065 * S, L.trunnionZ + 0.008 * S],
        [sx * L.yokeHalfW, L.hornAxisY - 0.050 * S, L.trunnionZ],
        [sx * L.yokeHalfW, L.hornAxisY + 0.010 * S, L.trunnionZ]
      ];
      const armGeo = makeTaperedTube(armPts, [0.015 * S, 0.013 * S, 0.012 * S, 0.012 * S], {
        tubularSeg: 16, radialSeg: 10, profile: 'strap', aspect: 1.5, normalHint: [0, 0, 1]
      });
      const armMesh = markNamedPart(makeMesh(`stand_yoke_arm_${tag}`, armGeo, matIron));
      animGroup.add(armMesh);
      standNodes.push(armMesh);
      armGeo.dispose();

      // Trunnion axle bridge embedding cleanly into amp chassis
      const axle = makeStrutBetween(
        `stand_trunnion_axle_${tag}`,
        [sx * (L.rChassis * 0.80), L.hornAxisY, L.trunnionZ],
        [sx * (L.yokeHalfW + 0.008 * S), L.hornAxisY, L.trunnionZ],
        0.014 * S, matBrass, { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
      );
      standNodes.push(axle);

      const thumbKnob = makeMesh(`stand_thumbscrew_${tag}`, armKnobGeo, matBrass);
      thumbKnob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      thumbKnob.position.set(sx * (L.yokeHalfW + 0.008 * S), L.hornAxisY, L.trunnionZ);
      animGroup.add(thumbKnob);
      standNodes.push(thumbKnob);
    }
    armKnobGeo.dispose();

    const brace = makeStrutBetween(
      'stand_lower_brace',
      [-(L.yokeHalfW + 0.006 * S), L.plinthH + 0.050 * S, L.trunnionZ + 0.008 * S],
      [L.yokeHalfW + 0.006 * S, L.plinthH + 0.050 * S, L.trunnionZ + 0.008 * S],
      0.009 * S, matBrass, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
    standNodes.push(brace);
  }
  rivetGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('vfx_emitter', animGroup, [0, L.hornAxisY, L.bellFrontZ + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status'],
    provides: 'tool'
  });
  addSocket('top_stack', animGroup, [0, L.hornAxisY + L.rChassis + 0.054 * S, L.rearZ + L.chassisLen * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.hornAxisY, L.rearZ - 0.018 * S], [0, Math.PI, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider([bellMesh, ampMesh, gripMesh, gripFoot], {
    name: 'col_horn_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (standNodes.length > 0) {
    addAutoCollider(standNodes, {
      name: 'col_stand_base',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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
// Asset: refractor_telescope | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Stylized Alt-Az Refractor Telescope with telescoping tripod, accessory tray, articulated fork mount, focuser slide, and piggyback finder scope.
// Rig: handheld_showcase | Pivot: bottom-center | Align: auto-bottom

export const meta = {
  id: 'refractor_telescope',
  name: 'Refractor Telescope',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'aimable_optics', 'customizable_colorway'],
  sceneTags: ['science', 'astronomy', 'telescope', 'optics', 'observatory', 'education', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating UI callout anchor above the telescope optical tube',
    optic_rail: 'Top accessory dovetail rail on the optical tube for cameras or laser pointers',
    top_stack: 'Center of the tripod accessory tray for spare eyepieces or star charts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'observatory_white',
      options: ['observatory_white', 'brass_antique', 'cobalt_lab']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tubeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    hasFinderScope: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    elevationAngle: {
      type: 'number',
      group: 'state',
      default: 24,
      min: 5,
      max: 55,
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Observatory White Refractor',
      values: { colorway: 'observatory_white', accentColor: '', tubeLength: 0.86, hasFinderScope: true, elevationAngle: 24, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lab Spotter',
      values: { colorway: 'cobalt_lab', accentColor: '', tubeLength: 0.68, hasFinderScope: false, elevationAngle: 15, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Brass Equatorial',
      values: { colorway: 'brass_antique', accentColor: '', tubeLength: 1.08, hasFinderScope: true, elevationAngle: 35, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Stargazer Mode',
      values: { colorway: 'observatory_white', accentColor: '#00E5FF', tubeLength: 0.90, hasFinderScope: true, elevationAngle: 40, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Antique Spyglass',
      values: { colorway: 'brass_antique', accentColor: '#FF9E2C', tubeLength: 0.82, hasFinderScope: false, elevationAngle: 10, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'celestial_armillary_globe',
    'brass_compound_microscope',
    'star_chart_orrery',
    'astronomer_field_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['observatory_white', 'brass_antique', 'cobalt_lab'], 'observatory_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tubeLength = clamp(options.tubeLength, 0.68, 1.08, 0.86);
  const hasFinderScope = options.hasFinderScope !== undefined ? Boolean(options.hasFinderScope) : true;
  const elevationAngle = clamp(options.elevationAngle, 5, 55, 24);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tubeLength, hasFinderScope, elevationAngle, nightMode, scale: scaleVal
  });

  const PALETTES = {
    observatory_white: {
      tube: '#EEF3F8',
      metal: '#D4A24C',
      darkMetal: '#343B46',
      leg: '#8B5A32',
      rubber: '#262B33',
      glass: '#7FD1F5',
      glow: '#00E5FF'
    },
    brass_antique: {
      tube: '#D8A94E',
      metal: '#B87B32',
      darkMetal: '#3A312B',
      leg: '#6E4224',
      rubber: '#2B2420',
      glass: '#8FD3F4',
      glow: '#FF9E2C'
    },
    cobalt_lab: {
      tube: '#2F6FD6',
      metal: '#C2CEDB',
      darkMetal: '#2B323D',
      leg: '#4B5564',
      rubber: '#21262E',
      glass: '#66E0FF',
      glow: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.observatory_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const S = scaleVal;
  const L = strictLayout({
    S,
    hubY: 0.78 * S,
    hubH: 0.085 * S,
    rHub: 0.072 * S,
    legSpreadR: 0.34 * S,
    trayY: 0.40 * S,
    rTray: 0.145 * S,
    rFoot: 0.032 * S,
    footH: 0.028 * S,
    azY: 0.825 * S,
    forkBaseH: 0.036 * S,
    forkHalfSpan: 0.098 * S,
    trunnionLocalY: 0.175 * S,
    tubeLen: tubeLength * S,
    rTube: 0.056 * S,
    rDew: 0.068 * S,
    rFinder: 0.018 * S,
    elevRad: (elevationAngle * Math.PI) / 180,
    hasFinderScope
  });

  const matTube = makeMat('mat_scope_tube', 'primary_surface', {
    color: pal.tube,
    roughness: 0.34,
    metalness: colorway === 'brass_antique' ? 0.52 : 0.12,
    hdrMetalness: colorway === 'brass_antique' ? 0.88 : 0.18,
    hdrClearcoat: 0.55
  });
  const matMetal = makeMat('mat_scope_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_scope_mount', 'secondary_trim', {
    color: pal.darkMetal,
    roughness: 0.44,
    metalness: 0.42,
    hdrMetalness: 0.76
  });
  const matLeg = makeMat('mat_scope_leg', 'wood_natural', {
    color: pal.leg,
    roughness: 0.74,
    metalness: 0.03
  });
  const matRubber = makeMat('mat_scope_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_scope_lens', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.18,
    transparent: true,
    opacity: 0.72,
    depthWrite: false
  });
  const matGlow = makeMat('mat_scope_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.observatory_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scope_tube) {
      matByName.mat_scope_tube.color.set(p.tube);
      setBasePbr(matByName.mat_scope_tube, {
        metalness: applied.colorway === 'brass_antique' ? 0.52 : 0.12,
        hdrMetalness: applied.colorway === 'brass_antique' ? 0.88 : 0.18
      });
    }
    if (matByName.mat_scope_metal) matByName.mat_scope_metal.color.set(p.metal);
    if (matByName.mat_scope_mount) matByName.mat_scope_mount.color.set(p.darkMetal);
    if (matByName.mat_scope_leg) matByName.mat_scope_leg.color.set(p.leg);
    if (matByName.mat_scope_rubber) matByName.mat_scope_rubber.color.set(p.rubber);
    if (matByName.mat_scope_lens) matByName.mat_scope_lens.color.set(p.glass);
    if (matByName.mat_scope_glow) {
      matByName.mat_scope_glow.color.set(g);
      setDayEmissive(matByName.mat_scope_glow, g, 0.25);
      setNightEmissive(matByName.mat_scope_glow, g, 1.45);
    }
  });

  // 1. Tripod Hub & Stabilizer Column
  const hubGeo = makeLatheProfile([
    [0, -L.hubH * 0.5],
    [L.rHub * 0.92, -L.hubH * 0.5],
    [L.rHub, -L.hubH * 0.35],
    [L.rHub, L.hubH * 0.35],
    [L.rHub * 0.88, L.hubH * 0.5],
    [0, L.hubH * 0.5]
  ], 18);
  const hubMesh = markNamedPart(makeMesh('tripod_hub', hubGeo, matDarkMetal));
  hubMesh.position.set(0, L.hubY, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const colGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, L.hubY - L.trayY + 0.02 * S],
    [0, L.hubY - L.trayY + 0.02 * S]
  ], 12);
  const centerCol = makeMesh('tripod_center_column', colGeo, matMetal);
  centerCol.position.set(0, L.trayY - 0.01 * S, 0);
  animGroup.add(centerCol);
  colGeo.dispose();

  // Front Spec Plaque mounted cleanly on tripod hub front (+Z)
  const plaqueHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.056 * S, 0.026 * S, 0.006 * S, 2, roleProfile.smoothness));
  const plaqueHousing = markNamedPart(makeMesh('telescope_plaque_bezel', plaqueHousingGeo, matMetal));
  mountOnBounds(plaqueHousing, hubMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
  plaqueHousingGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_scope_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141923';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('80mm f/10', w * 0.5, h * 0.44, w - 64);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('REFRACTOR', w * 0.5, h * 0.78, w - 64);
  }, {
    width: 512,
    height: 256,
    roughness: 0.24,
    metalness: 0.15,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  mountSurfaceDecal('telescope_plaque_face', plaqueHousing, matPlaque, [0.096 * S, 0.042 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Tripod Accessory Tray & Spare Eyepieces
  const trayGeo = makeLatheProfile([
    [0, 0],
    [L.rTray * 0.92, 0],
    [L.rTray, 0.012 * S],
    [L.rTray, 0.028 * S],
    [L.rTray - 0.014 * S, 0.028 * S],
    [L.rTray - 0.014 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 18);
  const trayMesh = markNamedPart(makeMesh('tripod_accessory_tray', trayGeo, matDarkMetal));
  trayMesh.position.set(0, L.trayY, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const spareEpGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.014 * S, 0.024 * S],
    [0.019 * S, 0.028 * S],
    [0.019 * S, 0.044 * S],
    [0.015 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 12);
  for (const [eIdx, eAng] of [[1, 0.55], [2, -0.65]]) {
    const ep = makeMesh(`tripod_spare_eyepiece_${eIdx}`, spareEpGeo, eIdx === 1 ? matMetal : matRubber);
    ep.position.set(Math.sin(eAng) * L.rTray * 0.58, L.trayY + 0.008 * S, Math.cos(eAng) * L.rTray * 0.58);
    animGroup.add(ep);
  }
  spareEpGeo.dispose();

  // 3. Three Telescoping Tripod Legs, Mid Clamps, Spreader Struts & Rubber Feet
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.95, L.footH * 0.55],
    [L.rFoot * 0.65, L.footH],
    [0, L.footH]
  ], 12);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.052 * S, 0.046 * S, 0.010 * S, 2, roleProfile.smoothness));
  const knobSmallGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  const legAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
  for (let i = 0; i < 3; i++) {
    const ang = legAngles[i];
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);

    const pTop = [sx * (L.rHub * 0.85), L.hubY - 0.018 * S, sz * (L.rHub * 0.85)];
    const pBot = [sx * L.legSpreadR, L.footH * 0.72, sz * L.legSpreadR];
    const tMid = 0.52;
    const pMid = [
      pTop[0] + (pBot[0] - pTop[0]) * tMid,
      pTop[1] + (pBot[1] - pTop[1]) * tMid,
      pTop[2] + (pBot[2] - pTop[2]) * tMid
    ];

    // Clevis hinge ear on hub
    const earGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.5);
    const ear = makeMesh(`tripod_clevis_${i + 1}`, earGeo, matDarkMetal);
    ear.position.set(pTop[0], pTop[1], pTop[2]);
    ear.rotation.y = ang;
    animGroup.add(ear);
    earGeo.dispose();

    // Upper & lower leg segments
    makeStrutBetween(`tripod_leg_upper_${i + 1}`, pTop, pMid, [0.022 * S, 0.019 * S], matLeg, {
      embed: 0.016 * S, radialSeg: 10, parent: animGroup
    });
    makeStrutBetween(`tripod_leg_lower_${i + 1}`, pMid, pBot, [0.014 * S, 0.012 * S], matMetal, {
      embed: 0.016 * S, radialSeg: 10, parent: animGroup
    });

    // Mid-leg locking clamp + thumbscrew
    const clampMesh = makeMesh(`tripod_leg_clamp_${i + 1}`, clampGeo, matDarkMetal);
    clampMesh.position.set(pMid[0], pMid[1], pMid[2]);
    clampMesh.rotation.y = ang;
    animGroup.add(clampMesh);

    const clampKnob = makeMesh(`tripod_clamp_knob_${i + 1}`, knobSmallGeo, matMetal);
    clampKnob.position.set(pMid[0] + sx * 0.026 * S, pMid[1], pMid[2] + sz * 0.026 * S);
    animGroup.add(clampKnob);

    // Spreader strut from tray to mid-leg
    const pTrayEdge = [sx * (L.rTray * 0.86), L.trayY + 0.012 * S, sz * (L.rTray * 0.86)];
    makeStrutBetween(`tripod_spreader_${i + 1}`, pTrayEdge, pMid, 0.009 * S, matDarkMetal, {
      embed: 0.014 * S, radialSeg: 8, parent: animGroup
    });

    // Floor-resting rubber foot
    const footMesh = makeMesh(`tripod_foot_${i + 1}`, footGeo, matRubber);
    footMesh.position.set(sx * L.legSpreadR, 0, sz * L.legSpreadR);
    animGroup.add(footMesh);
  }
  footGeo.dispose();
  clampGeo.dispose();
  knobSmallGeo.dispose();

  // 4. Azimuth Pivot & Alt-Az Fork Yoke
  const azimuthPivot = markNamedPart(mountPivotAtLocal('azimuth_pivot', animGroup, [0, L.azY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const azRingGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rHub * 0.94, -0.012 * S],
    [L.rHub * 0.98, 0],
    [L.rHub * 0.98, 0.024 * S],
    [L.rHub * 0.84, 0.032 * S],
    [0, 0.032 * S]
  ], 18);
  const azRing = markNamedPart(makeMesh('mount_azimuth_dial', azRingGeo, matMetal));
  azimuthPivot.add(azRing);
  azRingGeo.dispose();

  const forkBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.forkHalfSpan * 2.28, L.forkBaseH, 0.095 * S, 0.012 * S, 2, roleProfile.smoothness));
  const forkBase = markNamedPart(makeMesh('mount_fork_base', forkBaseGeo, matDarkMetal));
  forkBase.position.set(0, 0.034 * S, 0);
  azimuthPivot.add(forkBase);
  forkBaseGeo.dispose();

  const forkArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.036 * S, 0],
    [0.036 * S, 0],
    [0.028 * S, L.trunnionLocalY + 0.016 * S],
    [-0.028 * S, L.trunnionLocalY + 0.016 * S]
  ], 0.030 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }));

  const trunnionCapGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.026 * S, 0.018 * S],
    [0.018 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const arm = makeMesh(`mount_fork_arm_${tag}`, forkArmGeo, matDarkMetal);
    arm.position.set(sx * L.forkHalfSpan, 0.026 * S, 0);
    azimuthPivot.add(arm);

    const cap = makeMesh(`mount_trunnion_knob_${tag}`, trunnionCapGeo, matMetal);
    cap.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    cap.position.set(sx * (L.forkHalfSpan + 0.010 * S), L.trunnionLocalY, 0);
    azimuthPivot.add(cap);
  }
  forkArmGeo.dispose();
  trunnionCapGeo.dispose();

  // Asymmetric slow-motion control knob on right fork side (-X)
  makeStrutBetween('mount_slowmo_rod', [-L.forkHalfSpan, L.trunnionLocalY - 0.055 * S, -0.015 * S], [-L.forkHalfSpan - 0.055 * S, L.trunnionLocalY - 0.075 * S, -0.095 * S], 0.007 * S, matMetal, {
    embed: 0.012 * S, radialSeg: 8, parent: azimuthPivot
  });
  const slowmoGripGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.044 * S, 0.009 * S, 2, 2.4);
  const slowmoGrip = makeMesh('mount_slowmo_grip', slowmoGripGeo, matRubber);
  slowmoGrip.position.set(-L.forkHalfSpan - 0.055 * S, L.trunnionLocalY - 0.075 * S, -0.105 * S);
  azimuthPivot.add(slowmoGrip);
  slowmoGripGeo.dispose();

  // 5. Altitude Pivot & Zeroed Offset Sink for Optical Tube Assembly (OTA)
  const altitudePivot = markNamedPart(mountPivotAtLocal('altitude_pivot', azimuthPivot, [0, L.trunnionLocalY, 0], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 10] }
  }));
  const altitudeOffset = makeOffsetGroup(altitudePivot, 'altitude_offset', { rot: [-L.elevRad, 0, 0] });

  // Trunnion axle bridging cleanly across both fork arms
  makeStrutBetween('ota_trunnion_axle', [-L.forkHalfSpan, 0, 0], [L.forkHalfSpan, 0, 0], 0.016 * S, matMetal, {
    embed: 0.012 * S, radialSeg: 10, parent: altitudeOffset
  });

  // Twin Tube Cradle Clamping Rings + Dovetail Bar
  const dovetailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.24 * S, 0.006 * S, 2, roleProfile.smoothness));
  const dovetail = makeMesh('ota_dovetail_bar', dovetailGeo, matDarkMetal);
  dovetail.position.set(0, -L.rTube - 0.006 * S, 0);
  altitudeOffset.add(dovetail);
  dovetailGeo.dispose();

  const ringGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rTube + 0.013 * S, -0.018 * S],
    [L.rTube + 0.015 * S, -0.012 * S],
    [L.rTube + 0.015 * S, 0.012 * S],
    [L.rTube + 0.013 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 18);
  for (const [rIdx, rz] of [[1, -0.085 * S], [2, 0.085 * S]]) {
    const ring = makeMesh(`ota_cradle_ring_${rIdx}`, ringGeo, matMetal);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 0, rz);
    altitudeOffset.add(ring);
  }
  ringGeo.dispose();

  // Main Optical Tube (along +Z via rotation.x = Math.PI / 2)
  const zRear = -L.tubeLen * 0.44;
  const zFront = L.tubeLen * 0.36;
  const zDewEnd = L.tubeLen * 0.56;
  const otaGeo = makeLatheProfile([
    [0, zRear],
    [L.rTube * 0.72, zRear],
    [L.rTube * 0.94, zRear + 0.035 * S],
    [L.rTube, zRear + 0.055 * S],
    [L.rTube * 1.02, zFront - 0.02 * S],
    [L.rDew * 0.96, zFront],
    [L.rDew, zFront + 0.018 * S],
    [L.rDew, zDewEnd],
    [L.rDew * 0.88, zDewEnd],
    [L.rDew * 0.85, zFront + 0.035 * S],
    [0, zFront + 0.035 * S]
  ], 22);
  const otaMesh = markNamedPart(makeMesh('ota_main_tube', otaGeo, matTube));
  otaMesh.rotation.x = Math.PI / 2;
  altitudeOffset.add(otaMesh);
  otaGeo.dispose();

  // Front Dew Shield Brass Trim Band + Subtle Night Calibration Ring
  const trimBandGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rDew + 0.006 * S, -0.014 * S],
    [L.rDew + 0.006 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 20);
  const dewTrim = makeMesh('ota_dew_trim_band', trimBandGeo, matMetal);
  dewTrim.rotation.x = Math.PI / 2;
  dewTrim.position.set(0, 0, zFront + 0.022 * S);
  altitudeOffset.add(dewTrim);
  trimBandGeo.dispose();

  const lensRingGeo = new THREE.TorusGeometry(L.rDew * 0.84, 0.005 * S, 8, 22);
  const lensRing = makeMesh('ota_lens_reticle_ring', lensRingGeo, matGlow, false);
  lensRing.position.set(0, 0, zDewEnd - 0.022 * S);
  altitudeOffset.add(lensRing);
  lensRingGeo.dispose();

  // Multi-Coated Convex Objective Glass Lens
  const lensGeo = makeLatheProfile([
    [0, 0],
    [L.rDew * 0.84, 0],
    [L.rDew * 0.84, 0.008 * S],
    [L.rDew * 0.56, 0.024 * S],
    [0, 0.030 * S]
  ], 18);
  const objLens = markNamedPart(makeMesh('ota_objective_lens', lensGeo, matGlass, false));
  objLens.rotation.x = Math.PI / 2;
  objLens.position.set(0, 0, zFront + 0.038 * S);
  altitudeOffset.add(objLens);
  lensGeo.dispose();

  // 6. Rear Focuser Collar, Dual Knurled Focus Wheels & Prismatic Drawtube Slide
  const focuserCollarGeo = makeLatheProfile([
    [0, -0.055 * S],
    [L.rTube * 0.58, -0.055 * S],
    [L.rTube * 0.68, -0.042 * S],
    [L.rTube * 0.68, 0.012 * S],
    [0, 0.012 * S]
  ], 16);
  const focuserCollar = markNamedPart(makeMesh('ota_focuser_housing', focuserCollarGeo, matDarkMetal));
  focuserCollar.rotation.x = Math.PI / 2;
  focuserCollar.position.set(0, 0, zRear);
  altitudeOffset.add(focuserCollar);
  focuserCollarGeo.dispose();

  makeStrutBetween('focuser_knob_axle', [-0.058 * S, -0.018 * S, zRear - 0.028 * S], [0.058 * S, -0.018 * S, zRear - 0.028 * S], 0.006 * S, matMetal, {
    embed: 0.008 * S, radialSeg: 8, parent: altitudeOffset
  });
  const focusWheelGeo = makeLatheProfile([
    [0, -0.011 * S],
    [0.024 * S, -0.011 * S],
    [0.026 * S, -0.006 * S],
    [0.026 * S, 0.006 * S],
    [0.024 * S, 0.011 * S],
    [0, 0.011 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const wheel = makeMesh(`focuser_wheel_${sx > 0 ? 'l' : 'r'}`, focusWheelGeo, matMetal);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(sx * 0.056 * S, -0.018 * S, zRear - 0.028 * S);
    altitudeOffset.add(wheel);
  }
  focusWheelGeo.dispose();

  const focuserPivot = markNamedPart(mountPivotAtLocal('focuser_pivot', altitudeOffset, [0, 0, zRear - 0.050 * S], {
    role: 'focuser_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-0.06 * S, 0] }
  }));

  const drawtubeGeo = makeLatheProfile([
    [0, -0.075 * S],
    [L.rTube * 0.42, -0.075 * S],
    [L.rTube * 0.42, 0.022 * S],
    [0, 0.022 * S]
  ], 14);
  const drawtube = makeMesh('focuser_drawtube', drawtubeGeo, matMetal);
  drawtube.rotation.x = Math.PI / 2;
  focuserPivot.add(drawtube);
  drawtubeGeo.dispose();

  // 90-Degree Star Diagonal & Sculpted Eyepiece
  const diagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.062 * S, 0.064 * S, 0.012 * S, 2, roleProfile.smoothness));
  const starDiagonal = markNamedPart(makeMesh('ota_star_diagonal', diagGeo, matDarkMetal));
  starDiagonal.position.set(0, 0.008 * S, -0.095 * S);
  focuserPivot.add(starDiagonal);
  diagGeo.dispose();

  const eyepieceGeo = makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.020 * S, 0.036 * S],
    [0.026 * S, 0.044 * S],
    [0.026 * S, 0.062 * S],
    [0.022 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 14);
  const eyepiece = markNamedPart(makeMesh('ota_eyepiece', eyepieceGeo, matMetal));
  eyepiece.position.set(0, 0.034 * S, -0.098 * S);
  focuserPivot.add(eyepiece);
  eyepieceGeo.dispose();

  const eyecupGeo = makeLatheProfile([
    [0, 0],
    [0.025 * S, 0],
    [0.028 * S, 0.018 * S],
    [0.021 * S, 0.018 * S],
    [0.017 * S, 0.006 * S],
    [0, 0.006 * S]
  ], 14);
  const eyecup = makeMesh('ota_eyecup_rubber', eyecupGeo, matRubber);
  eyecup.position.set(0, 0.098 * S, -0.098 * S);
  focuserPivot.add(eyecup);
  eyecupGeo.dispose();

  // 7. Piggyback Finder Scope (Structure Knob · Hero Asymmetry on Upper-Left Shoulder)
  if (hasFinderScope) {
    const fX = L.rTube * 0.88;
    const fY = L.rTube * 1.18;
    const fZMid = zRear + 0.14 * S;

    const stalkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.042 * S, 0.006 * S, 2, roleProfile.smoothness));
    const stalk = makeMesh('finder_mount_stalk', stalkGeo, matDarkMetal);
    stalk.position.set(fX * 0.72, fY * 0.68, fZMid);
    stalk.rotation.z = -0.52;
    altitudeOffset.add(stalk);
    stalkGeo.dispose();

    const finderRingGeo = new THREE.TorusGeometry(L.rFinder + 0.008 * S, 0.005 * S, 8, 16);
    for (const [frIdx, frZ] of [[1, fZMid - 0.038 * S], [2, fZMid + 0.038 * S]]) {
      const fRing = makeMesh(`finder_ring_${frIdx}`, finderRingGeo, matMetal);
      fRing.position.set(fX, fY, frZ);
      altitudeOffset.add(fRing);
    }
    finderRingGeo.dispose();

    const finderTubeGeo = makeLatheProfile([
      [0, -0.11 * S],
      [L.rFinder * 0.78, -0.11 * S],
      [L.rFinder, -0.08 * S],
      [L.rFinder, 0.08 * S],
      [L.rFinder * 1.28, 0.095 * S],
      [L.rFinder * 1.28, 0.135 * S],
      [L.rFinder * 1.05, 0.135 * S],
      [0, 0.125 * S]
    ], 14);
    const finderTube = markNamedPart(makeMesh('finder_scope_tube', finderTubeGeo, matTube));
    finderTube.rotation.x = Math.PI / 2;
    finderTube.position.set(fX, fY, fZMid);
    altitudeOffset.add(finderTube);
    finderTubeGeo.dispose();

    const finderLensGeo = new THREE.SphereGeometry(L.rFinder * 1.05, 10, 8);
    const finderLens = makeMesh('finder_scope_lens', finderLensGeo, matGlass, false);
    finderLens.scale.set(1, 1, 0.35);
    finderLens.position.set(fX, fY, fZMid + 0.128 * S);
    altitudeOffset.add(finderLens);
    finderLensGeo.dispose();

    const finderLed = makeMesh('finder_reticle_led', new THREE.SphereGeometry(0.007 * S, 8, 6), matGlow, false);
    finderLed.position.set(fX, fY + L.rFinder + 0.006 * S, fZMid - 0.055 * S);
    altitudeOffset.add(finderLed);
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('label_anchor', animGroup, [0, L.hubY + 0.56 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('optic_rail', altitudeOffset, [0, L.rTube + 0.018 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.trayY + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_telescope_tripod',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(altitudeOffset, {
    name: 'col_telescope_ota',
    type: 'box',
    parentNode: altitudeOffset,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}
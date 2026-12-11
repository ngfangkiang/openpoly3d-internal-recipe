// Asset: brass_refractor_telescope | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Alt-azimuth brass refractor telescope on wooden tripod with articulated yaw/pitch pivots,
// optional parallel finder scope + accessory tray, engraved compass/altitude decals, and night reticle glow.

export const meta = {
  id: 'brass_refractor_telescope',
  name: 'Brass Refractor Telescope',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotatable_azimuth', 'tiltable_elevation', 'customizable_colorway'],
  sceneTags: ['telescope', 'observatory', 'astronomy', 'brass', 'retro_tech', 'optical', 'tripod'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Front optical aperture center of the telescope dew shield for lens glint or starlight VFX',
    top_stack: 'Center of the lower tripod spreader tray for placing star charts, compasses, or spare lenses',
    slot_1: 'Upper optical barrel accessory rail for mounting lanterns, cameras, or arcane star-finders'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'observatory_brass',
      options: ['observatory_brass', 'ivory_mariner', 'midnight_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tripodHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.85,
      max: 1.38,
      step: 0.05
    },
    hasFinderScope: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    elevationDeg: {
      type: 'number',
      group: 'state',
      default: 28,
      min: 0,
      max: 60,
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
      label: 'Observatory Brass',
      values: { colorway: 'observatory_brass', accentColor: '', tripodHeight: 1.12, hasFinderScope: true, elevationDeg: 28, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Spotter',
      values: { colorway: 'ivory_mariner', accentColor: '', tripodHeight: 0.85, hasFinderScope: false, elevationDeg: 15, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Astrograph',
      values: { colorway: 'observatory_brass', accentColor: '', tripodHeight: 1.38, hasFinderScope: true, elevationDeg: 45, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Starlight Observatory',
      values: { colorway: 'midnight_chrome', accentColor: '#00E5FF', tripodHeight: 1.15, hasFinderScope: true, elevationDeg: 50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mariner Deck Scope',
      values: { colorway: 'ivory_mariner', accentColor: '#FF9E2C', tripodHeight: 1.0, hasFinderScope: false, elevationDeg: 10, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'celestial_armillary_sphere',
    'brass_mariner_sextant',
    'astronomer_star_chart_desk',
    'observatory_oil_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['observatory_brass', 'ivory_mariner', 'midnight_chrome'], 'observatory_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tripodHeight = clamp(options.tripodHeight, 0.85, 1.38, 1.12);
  const hasFinderScope = options.hasFinderScope !== undefined ? Boolean(options.hasFinderScope) : true;
  const elevationDeg = clamp(options.elevationDeg, 0, 60, 28);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tripodHeight, hasFinderScope, elevationDeg, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    observatory_brass: {
      tube: '#D4A24C', brass: '#E2B659', wood: '#7E4F2C', iron: '#383F49',
      leather: '#5B3720', lens: '#68C8F5', glow: '#FF9E2C', tubeMetal: 0.56, tubeRough: 0.28
    },
    ivory_mariner: {
      tube: '#F2ECE1', brass: '#D6A44B', wood: '#96633B', iron: '#3E4754',
      leather: '#6A4125', lens: '#5CC4F0', glow: '#FF9E2C', tubeMetal: 0.10, tubeRough: 0.38
    },
    midnight_chrome: {
      tube: '#2C384B', brass: '#B9C7D8', wood: '#48382E', iron: '#2A303A',
      leather: '#352B27', lens: '#4AD4FF', glow: '#00E5FF', tubeMetal: 0.44, tubeRough: 0.26
    }
  };
  const pal = PALETTES[colorway] || PALETTES.observatory_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hubY = tripodHeight * S;
  const hubH = 0.068 * S;
  const rHub = 0.088 * S;
  const rFootSpread = (0.40 + (tripodHeight - 0.85) * 0.24) * S;
  const footH = 0.054 * S;
  const legSplitT = 0.56;
  const spreaderY = hubY * (1 - legSplitT) + footH * 0.4;
  const rTray = 0.145 * S;
  const yokeBaseY = hubY + hubH * 0.5;
  const rTubeMain = 0.074 * S;
  const rDew = 0.094 * S;
  const yokeHalfW = rTubeMain + 0.044 * S;
  const trunnionLocalY = 0.235 * S;
  const tubeRearZ = -0.34 * S;
  const tubeFrontZ = 0.56 * S;
  const rFinder = 0.024 * S;
  const rWheel = 0.028 * S;
  const elevRad = (elevationDeg * Math.PI) / 180;

  const L = strictLayout({
    S, hubY, hubH, rHub, rFootSpread, footH, legSplitT, spreaderY, rTray,
    yokeBaseY, rTubeMain, rDew, yokeHalfW, trunnionLocalY,
    tubeRearZ, tubeFrontZ, rFinder, rWheel, elevRad
  });

  const matWood = makeMat('mat_scope_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matTube = makeMat('mat_scope_tube', 'primary_surface', {
    color: pal.tube, roughness: pal.tubeRough, metalness: pal.tubeMetal,
    hdrMetalness: pal.tubeMetal > 0.3 ? 0.88 : 0.16,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_scope_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_scope_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.68,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matLeather = makeMat('mat_scope_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_scope_glass', 'glass_clear', {
    color: pal.lens, roughness: 0.09, metalness: 0.18,
    transparent: true, opacity: 0.76, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_scope_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.observatory_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scope_wood) matByName.mat_scope_wood.color.set(p.wood);
    if (matByName.mat_scope_tube) {
      matByName.mat_scope_tube.color.set(p.tube);
      setBasePbr(matByName.mat_scope_tube, {
        roughness: p.tubeRough, metalness: p.tubeMetal, hdrMetalness: p.tubeMetal > 0.3 ? 0.88 : 0.16
      });
    }
    if (matByName.mat_scope_brass) matByName.mat_scope_brass.color.set(p.brass);
    if (matByName.mat_scope_iron) matByName.mat_scope_iron.color.set(p.iron);
    if (matByName.mat_scope_leather) matByName.mat_scope_leather.color.set(p.leather);
    if (matByName.mat_scope_glass) matByName.mat_scope_glass.color.set(p.lens);
    if (matByName.mat_scope_glow) {
      matByName.mat_scope_glow.color.set(gHex);
      setDayEmissive(matByName.mat_scope_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_scope_glow, gHex, 1.45);
    }
  });

  const radialMain = lodSeg(22, 12);
  const radialSmall = lodSeg(14, 8);

  // 1. Tripod Crown Hub & 3 Articulated Wooden Legs
  const hubGeo = makeLatheProfile([
    [0, -L.hubH * 0.5],
    [L.rHub * 0.84, -L.hubH * 0.5],
    [L.rHub, -L.hubH * 0.25],
    [L.rHub, L.hubH * 0.24],
    [L.rHub * 0.90, L.hubH * 0.42],
    [L.rHub * 0.90, L.hubH * 0.5],
    [0, L.hubH * 0.5]
  ], radialMain);
  const hubMesh = markNamedPart(makeMesh('tripod_crown_hub', hubGeo, matIron));
  hubMesh.position.set(0, L.hubY, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.030 * S, 0.016 * S],
    [0.022 * S, 0.028 * S],
    [0.021 * S, L.footH],
    [0, L.footH]
  ], radialSmall);
  const clampCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.052 * S, 0.064 * S, 0.010 * S, 1, 2.4));
  const thumbKnobGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.008 * S, 0.016 * S],
    [0.018 * S, 0.018 * S], [0.018 * S, 0.030 * S], [0, 0.030 * S]
  ], radialSmall);
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.5));

  const legMidPoints = [];
  for (let i = 0; i < 3; i++) {
    const az = Math.PI / 6 + (i * Math.PI * 2) / 3;
    const ca = Math.cos(az);
    const sa = Math.sin(az);
    const tx = -sa;
    const tz = ca;

    const topCenter = [ca * (L.rHub * 0.78), L.hubY - 0.006 * S, sa * (L.rHub * 0.78)];
    const footPos = [ca * L.rFootSpread, L.footH * 0.78, sa * L.rFootSpread];
    const midPos = [
      topCenter[0] + (footPos[0] - topCenter[0]) * L.legSplitT,
      topCenter[1] + (footPos[1] - topCenter[1]) * L.legSplitT,
      topCenter[2] + (footPos[2] - topCenter[2]) * L.legSplitT
    ];
    legMidPoints.push(midPos);

    const lug = makeMesh(`tripod_lug_${i + 1}`, lugGeo, matBrass);
    lug.position.set(ca * (L.rHub * 0.88), L.hubY - 0.004 * S, sa * (L.rHub * 0.88));
    lug.rotation.y = -az + Math.PI / 2;
    animGroup.add(lug);

    for (const [si, sgn] of [-1, 1].entries()) {
      const topSide = [topCenter[0] + tx * sgn * 0.022 * S, topCenter[1], topCenter[2] + tz * sgn * 0.022 * S];
      const midSide = [midPos[0] + tx * sgn * 0.016 * S, midPos[1], midPos[2] + tz * sgn * 0.016 * S];
      makeStrutBetween(`tripod_leg_${i + 1}_upper_${si + 1}`, topSide, midSide, [0.014 * S, 0.013 * S], matWood, {
        embed: 0.016 * S, radialSeg: 10, parent: animGroup
      });
    }

    makeStrutBetween(`tripod_leg_${i + 1}_lower`, midPos, footPos, [0.018 * S, 0.014 * S], matWood, {
      embed: 0.018 * S, radialSeg: 10, parent: animGroup
    });

    const collar = makeMesh(`tripod_leg_${i + 1}_clamp`, clampCollarGeo, matBrass);
    collar.position.set(midPos[0], midPos[1], midPos[2]);
    collar.rotation.y = -az + Math.PI / 2;
    animGroup.add(collar);

    const knob = makeMesh(`tripod_leg_${i + 1}_knob`, thumbKnobGeo, matIron);
    knob.position.set(midPos[0] + ca * 0.024 * S, midPos[1], midPos[2] + sa * 0.024 * S);
    knob.rotation.set(0, -az, -Math.PI / 2);
    animGroup.add(knob);

    const foot = makeMesh(`tripod_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(ca * L.rFootSpread, 0, sa * L.rFootSpread);
    animGroup.add(foot);
  }
  footGeo.dispose(); clampCollarGeo.dispose(); thumbKnobGeo.dispose(); lugGeo.dispose();

  // Spreader Hub & Optional Accessory Tray + Spare Eyepieces
  const spreaderHubGeo = makeLatheProfile([
    [0, -0.018 * S], [0.044 * S, -0.018 * S], [0.048 * S, 0.0],
    [0.042 * S, 0.018 * S], [0, 0.018 * S]
  ], radialSmall);
  const spreaderHub = markNamedPart(makeMesh('tripod_spreader_hub', spreaderHubGeo, matBrass));
  spreaderHub.position.set(0, L.spreaderY, 0);
  animGroup.add(spreaderHub);
  spreaderHubGeo.dispose();

  for (let i = 0; i < 3; i++) {
    makeStrutBetween(`tripod_spreader_arm_${i + 1}`, [0, L.spreaderY, 0], legMidPoints[i], [0.009 * S, 0.008 * S], matIron, {
      embed: 0.014 * S, radialSeg: 8, parent: animGroup
    });
  }

  if (hasFinderScope) {
    const trayGeo = makeLatheProfile([
      [0, 0], [L.rTray * 0.92, 0], [L.rTray, 0.014 * S],
      [L.rTray, 0.032 * S], [L.rTray * 0.88, 0.032 * S],
      [L.rTray * 0.86, 0.014 * S], [0, 0.014 * S]
    ], radialMain);
    const trayMesh = markNamedPart(makeMesh('tripod_accessory_tray', trayGeo, matWood));
    trayMesh.position.set(0, L.spreaderY + 0.012 * S, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const spareEyeGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0], [0.015 * S, 0.022 * S],
      [0.020 * S, 0.028 * S], [0.020 * S, 0.048 * S],
      [0.014 * S, 0.054 * S], [0, 0.054 * S]
    ], radialSmall);
    for (const [idx, sx, sz] of [[1, -0.058 * S, 0.048 * S], [2, 0.064 * S, 0.034 * S]]) {
      const ep = makeMesh(`tray_spare_eyepiece_${idx}`, spareEyeGeo, idx === 1 ? matBrass : matIron);
      ep.position.set(sx, L.spreaderY + 0.024 * S, sz);
      animGroup.add(ep);
    }
    spareEyeGeo.dispose();
  }

  // 2. Azimuth Turntable & Fork Yoke (turret_yaw_pivot)
  const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yokeBaseY, 0], {
    role: 'azimuth_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const azPlateGeo = makeLatheProfile([
    [0, -0.008 * S], [L.rHub * 0.88, -0.008 * S],
    [L.rHub * 0.96, 0.006 * S], [L.rHub * 0.96, 0.028 * S],
    [L.rHub * 0.86, 0.036 * S], [0, 0.036 * S]
  ], radialMain);
  const azPlate = markNamedPart(makeMesh('azimuth_turntable', azPlateGeo, matBrass));
  turretYaw.add(azPlate);
  azPlateGeo.dispose();

  const matCompassDecal = makeCanvasDecal('mat_scope_compass_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#2A2318';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2B659';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    for (let d = 0; d < 36; d++) {
      const a = (d * Math.PI * 2) / 36;
      const r0 = d % 3 === 0 ? rad * 0.70 : rad * 0.82;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.94, cy + Math.sin(a) * rad * 0.94);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F6E2B0';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', cx, cy - rad * 0.48, 40);
    ctx2d.fillText('S', cx, cy + rad * 0.48, 40);
    ctx2d.fillText('E', cx + rad * 0.48, cy, 40);
    ctx2d.fillText('W', cx - rad * 0.48, cy, 40);
  }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('azimuth_compass_dial', azPlate, matCompassDecal, [L.rHub * 1.48, L.rHub * 1.48], {
    face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: turretYaw
  });

  const yokeCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.044 * S, 0.046 * S, 0.088 * S, 0.012 * S, 2, 2.4));
  const yokeCross = markNamedPart(makeMesh('yoke_cross_bar', yokeCrossGeo, matIron));
  yokeCross.position.set(0, 0.052 * S, 0);
  turretYaw.add(yokeCross);
  yokeCrossGeo.dispose();

  const yokeArmH = L.trunnionLocalY - 0.036 * S;
  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, yokeArmH, 0.072 * S, 0.010 * S, 2, 2.4, 0.82));
  const trunnionCapGeo = makeLatheProfile([
    [0, -0.022 * S], [0.034 * S, -0.022 * S], [0.038 * S, 0.0],
    [0.034 * S, 0.022 * S], [0, 0.022 * S]
  ], radialSmall);
  const lockWheelGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.018 * S],
    [0.030 * S, 0.020 * S], [0.030 * S, 0.034 * S], [0, 0.034 * S]
  ], radialSmall);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const arm = makeMesh(`yoke_arm_${tag}`, yokeArmGeo, matIron);
    arm.position.set(sgn * L.yokeHalfW, 0.052 * S + yokeArmH * 0.48, 0);
    turretYaw.add(arm);

    const cap = makeMesh(`yoke_trunnion_cap_${tag}`, trunnionCapGeo, matBrass);
    cap.position.set(sgn * L.yokeHalfW, L.trunnionLocalY, 0);
    cap.rotation.z = -Math.PI / 2;
    turretYaw.add(cap);

    const wheel = makeMesh(`yoke_alt_knob_${tag}`, lockWheelGeo, matBrass);
    wheel.position.set(sgn * (L.yokeHalfW + 0.018 * S), L.trunnionLocalY, 0);
    wheel.rotation.z = sgn > 0 ? -Math.PI / 2 : Math.PI / 2;
    turretYaw.add(wheel);
  }
  yokeArmGeo.dispose(); trunnionCapGeo.dispose(); lockWheelGeo.dispose();

  // Asymmetric Left Slow-Motion Control Rod & Knurled Grip
  makeStrutBetween(
    'slow_motion_rod',
    [L.yokeHalfW + 0.014 * S, L.trunnionLocalY - 0.045 * S, -0.02 * S],
    [L.yokeHalfW + 0.075 * S, L.trunnionLocalY - 0.14 * S, -0.19 * S],
    [0.007 * S, 0.007 * S], matBrass, { embed: 0.012 * S, radialSeg: 8, parent: turretYaw }
  );
  const slowKnobGeo = makeLatheProfile([
    [0, -0.024 * S], [0.016 * S, -0.024 * S], [0.019 * S, 0],
    [0.016 * S, 0.024 * S], [0, 0.024 * S]
  ], radialSmall);
  const slowKnob = makeMesh('slow_motion_knob', slowKnobGeo, matIron);
  slowKnob.position.set(L.yokeHalfW + 0.075 * S, L.trunnionLocalY - 0.14 * S, -0.19 * S);
  slowKnob.rotation.set(Math.PI * 0.36, 0, -0.26);
  turretYaw.add(slowKnob);
  slowKnobGeo.dispose();

  // 3. Elevation Optical Tube Assembly (barrel_pitch_pivot -> tube_pitch_offset)
  const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0], {
    role: 'altitude_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 15] }
  }));
  const tubeOffset = makeOffsetGroup(barrelPitch, 'tube_pitch_offset', { rot: [-L.elevRad, 0, 0] });

  const tubeGeo = makeLatheProfile([
    [0, L.tubeRearZ],
    [0.048 * S, L.tubeRearZ],
    [0.068 * S, L.tubeRearZ + 0.07 * S],
    [L.rTubeMain, -0.20 * S],
    [L.rTubeMain * 1.06, 0.30 * S],
    [L.rDew * 0.96, 0.34 * S],
    [L.rDew * 0.96, 0.40 * S],
    [L.rDew, 0.42 * S],
    [L.rDew, L.tubeFrontZ],
    [L.rDew * 0.87, L.tubeFrontZ],
    [L.rDew * 0.85, 0.44 * S],
    [0, 0.44 * S]
  ], radialMain);
  const tubeMesh = markNamedPart(makeMesh('optical_tube_main', tubeGeo, matTube));
  tubeMesh.rotation.x = Math.PI / 2;
  tubeOffset.add(tubeMesh);
  tubeGeo.dispose();

  // Objective Lens & Starlight Glint Ring
  const lensGeo = makeLatheProfile([
    [0, 0], [L.rDew * 0.84, 0], [L.rDew * 0.84, 0.012 * S],
    [L.rDew * 0.45, 0.026 * S], [0, 0.030 * S]
  ], radialMain);
  const lensMesh = markNamedPart(makeMesh('objective_lens', lensGeo, matGlass, false));
  lensMesh.rotation.x = Math.PI / 2;
  lensMesh.position.set(0, 0, 0.44 * S);
  tubeOffset.add(lensMesh);
  lensGeo.dispose();

  const lensRingGeo = makeLatheProfile([
    [L.rDew * 0.83, -0.006 * S], [L.rDew * 0.88, -0.006 * S],
    [L.rDew * 0.88, 0.006 * S], [L.rDew * 0.83, 0.006 * S]
  ], radialMain);
  const lensRing = makeMesh('objective_reticle_ring', lensRingGeo, matGlow, false);
  lensRing.rotation.x = Math.PI / 2;
  lensRing.position.set(0, 0, 0.468 * S);
  tubeOffset.add(lensRing);
  lensRingGeo.dispose();

  // Dew Shield Rim, Brass Cradle Rings & Stitched Leather Wrap
  const dewRimGeo = makeLatheProfile([
    [L.rDew * 0.86, 0], [L.rDew * 1.04, 0],
    [L.rDew * 1.04, 0.022 * S], [L.rDew * 0.86, 0.022 * S]
  ], radialMain);
  const dewRim = makeMesh('dew_shield_brass_rim', dewRimGeo, matBrass);
  dewRim.rotation.x = Math.PI / 2;
  dewRim.position.set(0, 0, L.tubeFrontZ - 0.018 * S);
  tubeOffset.add(dewRim);
  dewRimGeo.dispose();

  const leatherWrapGeo = makeLatheProfile([
    [0, -0.068 * S], [L.rTubeMain * 1.07, -0.068 * S],
    [L.rTubeMain * 1.07, 0.068 * S], [0, 0.068 * S]
  ], radialMain);
  const leatherWrap = markNamedPart(makeMesh('barrel_leather_grip', leatherWrapGeo, matLeather));
  leatherWrap.rotation.x = Math.PI / 2;
  tubeOffset.add(leatherWrap);
  leatherWrapGeo.dispose();

  const cradleRingGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rTubeMain * 1.15, -0.018 * S],
    [L.rTubeMain * 1.18, 0], [L.rTubeMain * 1.15, 0.018 * S], [0, 0.018 * S]
  ], radialMain);
  for (const [ri, rz] of [[1, -0.072 * S], [2, 0.072 * S], [3, 0.355 * S]]) {
    const ring = makeMesh(`barrel_brass_ring_${ri}`, cradleRingGeo, matBrass);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 0, rz);
    tubeOffset.add(ring);
  }
  cradleRingGeo.dispose();

  // Side Trunnion Axles connecting barrel cleanly into fork yoke
  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `trunnion_axle_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (L.rTubeMain * 0.82), 0, 0],
      [sgn * L.yokeHalfW, 0, 0],
      [0.018 * S, 0.018 * S], matBrass, { embed: 0.016 * S, radialSeg: 10, parent: tubeOffset }
    );
  }

  // Engraved Brass Serial Plaque on Upper Barrel
  const matPlaqueDecal = makeCanvasDecal('mat_scope_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B659';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7E4B4';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ASTRO-90', w * 0.5, h * 0.38, w - 32);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('F/11 · 900MM', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.42 });
  mountSurfaceDecal('barrel_maker_plaque', tubeMesh, matPlaqueDecal, [0.14 * S, 0.052 * S], {
    face: '+y', offsetUV: [0, -0.18 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: tubeOffset
  });

  // Rear Rack-and-Pinion Focuser, Focus Wheels, Star Diagonal & Eyepiece
  const focuserGeo = makeLatheProfile([
    [0, -0.11 * S], [0.028 * S, -0.11 * S],
    [0.032 * S, -0.07 * S], [0.044 * S, -0.05 * S],
    [0.044 * S, 0.01 * S], [0, 0.01 * S]
  ], radialSmall);
  const focuserMesh = markNamedPart(makeMesh('focuser_drawtube', focuserGeo, matBrass));
  focuserMesh.rotation.x = Math.PI / 2;
  focuserMesh.position.set(0, 0, L.tubeRearZ);
  tubeOffset.add(focuserMesh);
  focuserGeo.dispose();

  makeStrutBetween(
    'focuser_wheel_axle',
    [-0.068 * S, -0.024 * S, L.tubeRearZ - 0.045 * S],
    [0.068 * S, -0.024 * S, L.tubeRearZ - 0.045 * S],
    [0.007 * S, 0.007 * S], matBrass, { embed: 0.008 * S, radialSeg: 8, parent: tubeOffset }
  );

  const focusWheelGeo = makeLatheProfile([
    [0, -0.011 * S], [L.rWheel, -0.011 * S],
    [L.rWheel * 1.06, 0], [L.rWheel, 0.011 * S], [0, 0.011 * S]
  ], radialSmall);
  for (const sgn of [-1, 1]) {
    const fw = makeMesh(`focus_wheel_${sgn > 0 ? 'l' : 'r'}`, focusWheelGeo, matIron);
    fw.position.set(sgn * 0.068 * S, -0.024 * S, L.tubeRearZ - 0.045 * S);
    fw.rotation.z = Math.PI / 2;
    tubeOffset.add(fw);
  }
  focusWheelGeo.dispose();

  const diagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.062 * S, 0.062 * S, 0.012 * S, 2, 2.4));
  const diagMesh = markNamedPart(makeMesh('star_diagonal_prism', diagGeo, matIron));
  diagMesh.position.set(0, 0.006 * S, L.tubeRearZ - 0.125 * S);
  tubeOffset.add(diagMesh);
  diagGeo.dispose();

  const eyepieceGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.036 * S],
    [0.028 * S, 0.048 * S], [0.028 * S, 0.072 * S],
    [0.022 * S, 0.080 * S], [0, 0.080 * S]
  ], radialSmall);
  const eyepieceMesh = markNamedPart(makeMesh('eyepiece_barrel', eyepieceGeo, matBrass));
  eyepieceMesh.position.set(0, 0.030 * S, L.tubeRearZ - 0.125 * S);
  tubeOffset.add(eyepieceMesh);
  eyepieceGeo.dispose();

  const eyeCupGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.016 * S],
    [0.018 * S, 0.018 * S], [0.016 * S, 0.006 * S], [0, 0.006 * S]
  ], radialSmall);
  const eyeCup = makeMesh('eyepiece_rubber_cup', eyeCupGeo, matLeather);
  eyeCup.position.set(0, 0.106 * S, L.tubeRearZ - 0.125 * S);
  tubeOffset.add(eyeCup);
  eyeCupGeo.dispose();

  // 4. Optional Parallel Finder Scope (Asymmetric Upper-Left Mount)
  if (hasFinderScope) {
    const fX = 0.084 * S;
    const fY = 0.086 * S;
    const finderGeo = makeLatheProfile([
      [0, -0.17 * S], [0.016 * S, -0.17 * S],
      [0.021 * S, -0.12 * S], [L.rFinder, 0.11 * S],
      [L.rFinder * 1.18, 0.12 * S], [L.rFinder * 1.18, 0.16 * S],
      [L.rFinder * 0.92, 0.16 * S], [0, 0.13 * S]
    ], radialSmall);
    const finderMesh = markNamedPart(makeMesh('finder_scope_tube', finderGeo, matBrass));
    finderMesh.rotation.x = Math.PI / 2;
    finderMesh.position.set(fX, fY, -0.02 * S);
    tubeOffset.add(finderMesh);
    finderGeo.dispose();

    const finderLensGeo = makeLatheProfile([
      [0, 0], [L.rFinder * 0.92, 0], [L.rFinder * 0.92, 0.008 * S], [0, 0.012 * S]
    ], radialSmall);
    const finderLens = makeMesh('finder_scope_lens', finderLensGeo, matGlass, false);
    finderLens.rotation.x = Math.PI / 2;
    finderLens.position.set(fX, fY, 0.12 * S);
    tubeOffset.add(finderLens);
    finderLensGeo.dispose();

    const finderReticleGeo = makeLatheProfile([
      [0.016 * S, 0], [0.022 * S, 0], [0.022 * S, 0.008 * S], [0.016 * S, 0.008 * S]
    ], radialSmall);
    const finderReticle = makeMesh('finder_reticle_glow', finderReticleGeo, matGlow, false);
    finderReticle.rotation.x = Math.PI / 2;
    finderReticle.position.set(fX, fY, -0.188 * S);
    tubeOffset.add(finderReticle);
    finderReticleGeo.dispose();

    const fRingGeo = makeLatheProfile([
      [L.rFinder * 1.02, -0.010 * S], [L.rFinder * 1.32, -0.010 * S],
      [L.rFinder * 1.32, 0.010 * S], [L.rFinder * 1.02, 0.010 * S]
    ], radialSmall);
    for (const [fi, fz] of [[1, -0.08 * S], [2, 0.06 * S]]) {
      const fr = makeMesh(`finder_bracket_ring_${fi}`, fRingGeo, matIron);
      fr.rotation.x = Math.PI / 2;
      fr.position.set(fX, fY, fz);
      tubeOffset.add(fr);

      makeStrutBetween(
        `finder_stanchion_${fi}`,
        [0.044 * S, 0.048 * S, fz],
        [fX, fY, fz],
        [0.009 * S, 0.008 * S], matIron, { embed: 0.014 * S, radialSeg: 8, parent: tubeOffset }
      );
    }
    fRingGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('turret_muzzle', tubeOffset, [0, 0, L.tubeFrontZ + 0.01 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });
  addSocket('top_stack', animGroup, [0, L.spreaderY + (hasFinderScope ? 0.036 : 0.022) * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', tubeOffset, [0, L.rTubeMain * 1.12, 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_telescope_tripod',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(tubeOffset, {
    name: 'col_telescope_tube',
    type: 'box',
    parentNode: tubeOffset,
    layer: 'mechanism'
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
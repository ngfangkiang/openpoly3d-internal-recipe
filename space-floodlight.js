// Asset: space_floodlight | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Lunar/orbital telescoping tripod floodlight tower with modular 1-3 LED pods,
// rear photovoltaic charger wing, recessed telemetry deck, and articulated tilt yoke.

export const meta = {
  id: 'space_floodlight',
  name: 'Space Floodlight',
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
  affordances: ['placeable_floor', 'light_source', 'articulated_head', 'customizable_colorway'],
  sceneTags: ['space', 'scifi', 'floodlight', 'lamp', 'lighting', 'colony', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crossbar mount above the floodlight yoke for compact sensors or beacons',
    slot_1: 'Front power-pack utility deck for spare battery cells or field tools',
    vfx_origin: 'Front center of the floodlight array facing +Z for volumetric light cones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'lunar_white',
      options: ['lunar_white', 'mars_hazard', 'deep_space_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.50,
      min: 1.95,
      max: 3.20,
      step: 0.15
    },
    lampCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasSolarWing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAngleDeg: {
      type: 'number',
      group: 'state',
      default: 15,
      min: -20,
      max: 45,
      step: 5
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Lunar Twin Floodlight',
      values: {
        colorway: 'lunar_white',
        accentColor: '',
        mastHeight: 2.50,
        lampCount: 2,
        hasSolarWing: true,
        tiltAngleDeg: 15,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Single Beacon',
      values: {
        colorway: 'mars_hazard',
        accentColor: '',
        mastHeight: 1.95,
        lampCount: 1,
        hasSolarWing: false,
        tiltAngleDeg: 10,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Triple Solar Tower',
      values: {
        colorway: 'lunar_white',
        accentColor: '#FF9E2C',
        mastHeight: 3.20,
        lampCount: 3,
        hasSolarWing: true,
        tiltAngleDeg: 25,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Orbital Night Array',
      values: {
        colorway: 'deep_space_navy',
        accentColor: '#00E5FF',
        mastHeight: 2.65,
        lampCount: 2,
        hasSolarWing: true,
        tiltAngleDeg: 20,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Low Triple Hazard Rig',
      values: {
        colorway: 'mars_hazard',
        accentColor: '#FF3B6B',
        mastHeight: 2.35,
        lampCount: 3,
        hasSolarWing: false,
        tiltAngleDeg: -10,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'portable_fusion_generator',
    'lunar_comms_beacon',
    'scifi_hazard_barricade',
    'colony_cable_reel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['lunar_white', 'mars_hazard', 'deep_space_navy'], 'lunar_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 1.95, 3.20, 2.50);
  const lampCount = clampInt(options.lampCount, 1, 3, 2);
  const hasSolarWing = options.hasSolarWing !== undefined ? Boolean(options.hasSolarWing) : true;
  const tiltAngleDeg = clamp(options.tiltAngleDeg, -20, 45, 15);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, mastHeight, lampCount, hasSolarWing, tiltAngleDeg, nightMode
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
    lunar_white: {
      body: '#E4EAF0',
      frame: '#3B4452',
      steel: '#B8C4D0',
      trim: '#F08C2E',
      rubber: '#2A3038',
      solar: '#1D355C',
      led: '#DFF7FF',
      beacon: '#FF9E2C'
    },
    mars_hazard: {
      body: '#E2AC2B',
      frame: '#333942',
      steel: '#AEB9C5',
      trim: '#C93B4B',
      rubber: '#262B33',
      solar: '#1B3052',
      led: '#FFF0C2',
      beacon: '#FF5A36'
    },
    deep_space_navy: {
      body: '#355680',
      frame: '#2C3440',
      steel: '#C4CFD9',
      trim: '#D4A24C',
      rubber: '#242930',
      solar: '#162A4C',
      led: '#7CEEFF',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.lunar_white;
  const ledHex = resolveHex(accentColor, pal.led);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const footH = 0.055;
  const rFoot = 0.115;
  const legSpreadR = 0.56;
  const baseHubY = 0.24;
  const packW = 0.44;
  const packH = 0.36;
  const packD = 0.40;
  const packY = 0.14 + packH * 0.5;
  const mastBaseY = packY + packH * 0.5 - 0.02;
  const mastTopY = mastHeight;
  const mastSpan = mastTopY - mastBaseY;
  const yokeW = 0.26;
  const yokeH = 0.20;
  const headPivotY = mastTopY + yokeH * 0.72;
  const podW = 0.34;
  const podH = 0.26;
  const podD = 0.20;
  const podSpacing = 0.41;
  const barW = lampCount === 1 ? 0.42 : (lampCount === 2 ? 0.86 : 1.28);
  const solarY = mastBaseY + mastSpan * 0.56;
  const tiltRad = (tiltAngleDeg * Math.PI) / 180;

  const L = strictLayout({
    footH, rFoot, legSpreadR, baseHubY,
    packW, packH, packD, packY,
    mastBaseY, mastTopY, mastSpan,
    yokeW, yokeH, headPivotY,
    podW, podH, podD, podSpacing, barW,
    solarY, tiltRad, lampCount, hasSolarWing
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_floodlight_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_floodlight_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_floodlight_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matTrim = makeMat('mat_floodlight_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.10,
    microTexture: true, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_floodlight_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSolar = makeMat('mat_floodlight_solar', 'secondary_trim', {
    color: pal.solar, roughness: 0.22, metalness: 0.42, hdrMetalness: 0.72
  });
  const matGlass = makeMat('mat_floodlight_glass', 'glass_clear', {
    color: '#CBEBFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_floodlight_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.85 : 0.26,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.26,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_floodlight_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
    const lHex = rHex(applied.accentColor, p.led);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_floodlight_body) matByName.mat_floodlight_body.color.set(p.body);
    if (matByName.mat_floodlight_frame) matByName.mat_floodlight_frame.color.set(p.frame);
    if (matByName.mat_floodlight_steel) matByName.mat_floodlight_steel.color.set(p.steel);
    if (matByName.mat_floodlight_trim) matByName.mat_floodlight_trim.color.set(p.trim);
    if (matByName.mat_floodlight_rubber) matByName.mat_floodlight_rubber.color.set(p.rubber);
    if (matByName.mat_floodlight_solar) matByName.mat_floodlight_solar.color.set(p.solar);
    if (matByName.mat_floodlight_led) {
      matByName.mat_floodlight_led.color.set(lHex);
      setDayEmissive(matByName.mat_floodlight_led, lHex, 0.26);
      setNightEmissive(matByName.mat_floodlight_led, lHex, 1.85);
    }
    if (matByName.mat_floodlight_beacon) {
      matByName.mat_floodlight_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_floodlight_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_floodlight_beacon, bHex, 1.55);
    }
  });

  const baseGroup = makeGroup('base_assembly');
  animGroup.add(baseGroup);

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW + 0.08, 0.065, L.packD + 0.08, 0.016, 2, smoothVal));
  const skidMesh = markNamedPart(makeMesh('base_chassis_skid', skidGeo, matFrame));
  skidMesh.position.set(0, 0.125, 0);
  baseGroup.add(skidMesh);
  skidGeo.dispose();

  const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.036, 2, smoothVal, 0.94));
  const packMesh = markNamedPart(makeMesh('power_pack_housing', packGeo, matBody));
  packMesh.position.set(0, L.packY, 0);
  baseGroup.add(packMesh);
  packGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW * 0.88, 0.032, L.packD * 0.88, 0.012, 2, smoothVal));
  const capMesh = makeMesh('power_pack_top_deck', capGeo, matTrim);
  capMesh.position.set(0, L.packY + L.packH * 0.5 + 0.012, 0);
  baseGroup.add(capMesh);
  capGeo.dispose();

  const consoleGeo = makeRecessedPanel(0.24, 0.14, 0.042, 0.022, 0.018, 0.008, { face: '+z' });
  const consoleMesh = markNamedPart(makeMesh('power_pack_console', consoleGeo, matFrame));
  consoleMesh.position.set(0, L.packY + 0.02, L.packD * 0.5 + 0.012);
  baseGroup.add(consoleMesh);
  consoleGeo.dispose();

  const matConsoleDecal = makeCanvasDecal('mat_floodlight_console_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111A26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('PWR 98%', 18, 42, w - 36);
    for (let bi = 0; bi < 6; bi++) {
      ctx2d.fillStyle = bi < 5 ? '#34D399' : '#1E293B';
      ctx2d.fillRect(18 + bi * 34, 58, 26, 22);
    }
    ctx2d.fillStyle = '#F59E0B';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('LUM-ARRAY MK IV', 18, 108, w - 36);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.22, metalness: 0.10,
    dayEmissive: '#0B3A52', dayEmissiveIntensity: 0.25,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('console_screen_decal', consoleMesh, matConsoleDecal, [0.185, 0.092], {
    face: '+z', insideRecess: true, recessDepth: 0.015, surfaceOffset: 0.004, parent: baseGroup
  });

  const rearFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.022, 0.036, 0.006, 1, 2.8));
  for (let fi = 0; fi < 4; fi++) {
    const fin = makeMesh(`pack_heatsink_fin_${fi + 1}`, rearFinGeo, matFrame);
    fin.position.set(0, L.packY - 0.09 + fi * 0.056, -L.packD * 0.5 - 0.012);
    baseGroup.add(fin);
  }
  rearFinGeo.dispose();

  const handleBarGeo = makeTaperedTube(
    [[0, -0.055, -0.08], [0.042, -0.055, -0.07], [0.042, -0.055, 0.07], [0, -0.055, 0.08]],
    0.013, 14, lodSeg(8, 6)
  );
  for (const sx of [-1, 1]) {
    const hdl = makeMesh(`pack_carry_handle_${sx > 0 ? 'l' : 'r'}`, handleBarGeo, matSteel);
    hdl.position.set(sx * (L.packW * 0.5 - 0.008), L.packY + 0.09, 0);
    if (sx < 0) hdl.rotation.y = Math.PI;
    baseGroup.add(hdl);
  }
  handleBarGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.96, L.footH * 0.45],
    [L.rFoot * 0.72, L.footH],
    [0, L.footH]
  ], lodSeg(16, 10));
  const ankleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.065, 0.085, 0.014, 1, 2.8));
  const hipBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.085, 0.11, 0.014, 1, 2.8));

  const legAnglesDeg = [180, 58, -58];
  for (const [idx, angDeg] of legAnglesDeg.entries()) {
    const rad = (angDeg * Math.PI) / 180;
    const dx = Math.sin(rad);
    const dz = Math.cos(rad);
    const fx = dx * L.legSpreadR;
    const fz = dz * L.legSpreadR;

    const foot = markNamedPart(makeMesh(`tripod_foot_${idx + 1}`, footGeo, matRubber));
    foot.position.set(fx, 0, fz);
    baseGroup.add(foot);

    const ankle = makeMesh(`tripod_ankle_${idx + 1}`, ankleGeo, matSteel);
    ankle.position.set(fx, L.footH + 0.022, fz);
    ankle.rotation.y = rad;
    baseGroup.add(ankle);

    const hipX = dx * 0.19;
    const hipZ = dz * 0.19;
    const hip = makeMesh(`tripod_hip_clevis_${idx + 1}`, hipBracketGeo, matFrame);
    hip.position.set(hipX, L.baseHubY + 0.06, hipZ);
    hip.rotation.y = rad;
    baseGroup.add(hip);

    makeStrutBetween(
      `tripod_leg_upper_${idx + 1}`,
      [hipX, L.baseHubY + 0.08, hipZ],
      [fx, L.footH + 0.035, fz],
      [0.030, 0.024],
      matFrame,
      { embed: 0.022, radialSeg: lodSeg(10, 8), parent: baseGroup }
    );
    makeStrutBetween(
      `tripod_leg_lower_${idx + 1}`,
      [dx * 0.16, 0.12, dz * 0.16],
      [fx * 0.72, L.footH + 0.08, fz * 0.72],
      [0.017, 0.015],
      matSteel,
      { embed: 0.018, radialSeg: lodSeg(8, 6), parent: baseGroup }
    );
  }
  footGeo.dispose(); ankleGeo.dispose(); hipBracketGeo.dispose();

  const mastProfile = [
    [0, 0],
    [0.085, 0],
    [0.085, 0.06],
    [0.062, 0.09],
    [0.056, L.mastSpan * 0.36],
    [0.070, L.mastSpan * 0.365],
    [0.070, L.mastSpan * 0.405],
    [0.044, L.mastSpan * 0.415],
    [0.042, L.mastSpan * 0.72],
    [0.056, L.mastSpan * 0.725],
    [0.056, L.mastSpan * 0.76],
    [0.032, L.mastSpan * 0.77],
    [0.032, L.mastSpan],
    [0, L.mastSpan]
  ];
  const mastGeo = makeLatheProfile(mastProfile, lodSeg(18, 12));
  const mastMesh = markNamedPart(makeMesh('telescopic_mast', mastGeo, matSteel));
  mastMesh.position.set(0, L.mastBaseY, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.082, 0], [0.086, 0.025], [0.082, 0.055], [0, 0.055]
  ], lodSeg(14, 10));
  const baseCollar = makeMesh('mast_base_collar', collarGeo, matTrim);
  baseCollar.position.set(0, L.mastBaseY + 0.015, 0);
  animGroup.add(baseCollar);
  collarGeo.dispose();

  const cablePts = [];
  const cableSteps = 10;
  for (let ci = 0; ci <= cableSteps; ci++) {
    const t = ci / cableSteps;
    const cy = L.packY + 0.08 + t * (L.mastTopY - L.packY - 0.14);
    const cz = -0.068 - 0.035 * Math.sin(t * Math.PI * 3.0) - (t < 0.15 ? 0.09 * (1 - t / 0.15) : 0);
    const cx = 0.032 * Math.cos(t * Math.PI * 3.0);
    cablePts.push([cx, cy, cz]);
  }
  const cableGeo = makeTaperedTube(cablePts, 0.012, 22, lodSeg(8, 6));
  const cableMesh = markNamedPart(makeMesh('mast_power_conduit', cableGeo, matRubber));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.034, 0.12, 0.008, 1, 2.8));
  for (const [ci, frac] of [[1, 0.24], [2, 0.52], [3, 0.80]]) {
    const clampMesh = makeMesh(`mast_cable_clamp_${ci}`, clampGeo, matFrame);
    clampMesh.position.set(0, L.mastBaseY + L.mastSpan * frac, -0.028);
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.15, 0.12, 0.016, 2, smoothVal));
  const jboxMesh = markNamedPart(makeMesh('mast_junction_box', jboxGeo, matBody));
  jboxMesh.position.set(0.088, L.mastBaseY + L.mastSpan * 0.28, 0.01);
  animGroup.add(jboxMesh);
  jboxGeo.dispose();

  const jboxLed = makeMesh('junction_status_led', new THREE.SphereGeometry(0.014, 8, 6), matBeacon, false);
  jboxLed.position.set(0.088, L.mastBaseY + L.mastSpan * 0.28 + 0.035, 0.072);
  animGroup.add(jboxLed);

  const matHazardDecal = makeCanvasDecal('mat_floodlight_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F59E0B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E242B';
    for (let sx = -h; sx < w + h; sx += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 16, 0);
      ctx2d.lineTo(sx - h + 16, h);
      ctx2d.lineTo(sx - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 128, height: 48, transparent: false, roughness: 0.45, metalness: 0.05 });
  mountSurfaceDecal('junction_hazard_stripe', jboxMesh, matHazardDecal, [0.085, 0.032], {
    face: '+z', offsetUV: [0, -0.04], surfaceOffset: 0.0045, parent: animGroup
  });

  if (L.hasSolarWing) {
    const solarGroup = makeGroup('solar_wing_assembly');
    animGroup.add(solarGroup);

    const solarAttachY = L.solarY;
    const panelCenterZ = -0.34;
    const panelCenterY = solarAttachY + 0.16;

    makeStrutBetween(
      'solar_support_arm',
      [0, solarAttachY, -0.02],
      [0, panelCenterY - 0.03, panelCenterZ + 0.04],
      [0.022, 0.018],
      matFrame,
      { embed: 0.02, radialSeg: lodSeg(8, 6), parent: solarGroup }
    );

    const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.07, 0.08, 0.014, 1, 2.8));
    const knuckle = makeMesh('solar_mount_knuckle', knuckleGeo, matSteel);
    knuckle.position.set(0, panelCenterY - 0.03, panelCenterZ + 0.03);
    solarGroup.add(knuckle);
    knuckleGeo.dispose();

    const solarFrameGeo = makeRecessedPanel(0.56, 0.036, 0.38, 0.026, 0.014, 0.008, { face: '+y' });
    const solarFrame = markNamedPart(makeMesh('solar_charger_wing', solarFrameGeo, matSteel));
    solarFrame.position.set(0, panelCenterY, panelCenterZ);
    solarFrame.rotation.x = -0.46;
    solarGroup.add(solarFrame);
    solarFrameGeo.dispose();

    const matSolarDecal = makeCanvasDecal('mat_solar_cells_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#152B52';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#60A5FA';
      ctx2d.lineWidth = 3;
      const cols = 4;
      const rows = 3;
      for (let c = 1; c < cols; c++) {
        ctx2d.beginPath();
        ctx2d.moveTo((w * c) / cols, 0);
        ctx2d.lineTo((w * c) / cols, h);
        ctx2d.stroke();
      }
      for (let r = 1; r < rows; r++) {
        ctx2d.beginPath();
        ctx2d.moveTo(0, (h * r) / rows);
        ctx2d.lineTo(w, (h * r) / rows);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#93C5FD';
      ctx2d.lineWidth = 1.5;
      for (let c = 0; c < cols; c++) {
        const cx = ((c + 0.5) * w) / cols;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, 0);
        ctx2d.lineTo(cx, h);
        ctx2d.stroke();
      }
    }, { width: 256, height: 192, transparent: false, roughness: 0.20, metalness: 0.42 });
    mountSurfaceDecal('solar_cell_grid', solarFrame, matSolarDecal, [0.49, 0.31], {
      face: '+y', insideRecess: true, recessDepth: 0.011, surfaceOffset: 0.004, parent: solarGroup
    });
  }

  const yokeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW, 0.052, 0.11, 0.014, 2, smoothVal));
  const yokeBase = markNamedPart(makeMesh('head_yoke_base', yokeBaseGeo, matFrame));
  yokeBase.position.set(0, L.mastTopY + 0.018, 0);
  animGroup.add(yokeBase);
  yokeBaseGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, L.yokeH, 0.095, 0.010, 2, smoothVal));
  const trunnionCapGeo = makeLatheProfile([
    [0, 0], [0.036, 0], [0.036, 0.022], [0.026, 0.032], [0, 0.032]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`head_yoke_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
    cheek.position.set(sx * (L.yokeW * 0.5 - 0.016), L.mastTopY + L.yokeH * 0.5, 0);
    animGroup.add(cheek);

    const cap = makeMesh(`head_trunnion_knob_${sx > 0 ? 'l' : 'r'}`, trunnionCapGeo, matTrim);
    cap.position.set(sx * (L.yokeW * 0.5 + 0.006), L.headPivotY, 0);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(cap);
  }
  cheekGeo.dispose(); trunnionCapGeo.dispose();

  const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', animGroup, [0, L.headPivotY, 0], {
    role: 'lamp_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 55] }
  }));
  const lampTiltOffset = makeOffsetGroup(lampHeadPivot, 'lamp_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW, 0.062, 0.072, 0.014, 2, smoothVal));
  const crossbarMesh = markNamedPart(makeMesh('lamp_array_crossbar', crossbarGeo, matFrame));
  crossbarMesh.position.set(0, 0, 0);
  lampTiltOffset.add(crossbarMesh);
  crossbarGeo.dispose();

  const aimHandleGeo = makeTaperedTube(
    [[0, 0.04, 0], [0.065, 0.04, -0.02], [0.065, -0.04, -0.02], [0, -0.04, 0]],
    0.012, 12, lodSeg(8, 6)
  );
  for (const sx of [-1, 1]) {
    const aimH = makeMesh(`lamp_aim_handle_${sx > 0 ? 'l' : 'r'}`, aimHandleGeo, matTrim);
    aimH.position.set(sx * (L.barW * 0.5 - 0.008), 0, 0);
    if (sx < 0) aimH.rotation.y = Math.PI;
    lampTiltOffset.add(aimH);
  }
  aimHandleGeo.dispose();

  const podShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.028, 2, smoothVal));
  const podBezelGeo = makeRecessedPanel(L.podW * 0.92, L.podH * 0.88, 0.048, 0.024, 0.024, 0.008, { face: '+z' });
  const podVisorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-L.podW * 0.44, 0], [L.podW * 0.44, 0], [L.podW * 0.36, 0.085], [-L.podW * 0.36, 0.085]],
    0.018, 0.004, { axis: 'y', cornerRadius: 0.010, bevelSegments: 1 }
  ));
  const podFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.74, 0.018, 0.032, 0.005, 1, 2.8));
  const ledPlateGeo = makeRoundedBox(L.podW * 0.72, L.podH * 0.64, 0.018, 0.006, 1, 2.6);
  const glassGeo = makeRoundedBox(L.podW * 0.78, L.podH * 0.70, 0.012, 0.005, 1, 2.6);
  const boltGeo = new THREE.SphereGeometry(0.010, 8, 6);

  for (let pi = 0; pi < L.lampCount; pi++) {
    const px = (pi - (L.lampCount - 1) * 0.5) * L.podSpacing;
    const podGroup = makeGroup(`floodlight_pod_${pi + 1}`);
    podGroup.position.set(px, 0.015, 0.055);
    lampTiltOffset.add(podGroup);

    const shell = markNamedPart(makeMesh(`lamp_pod_shell_${pi + 1}`, podShellGeo, matBody));
    podGroup.add(shell);

    const bezel = makeMesh(`lamp_pod_bezel_${pi + 1}`, podBezelGeo, matFrame);
    bezel.position.set(0, 0, L.podD * 0.5 + 0.012);
    podGroup.add(bezel);

    const ledPlate = makeMesh(`lamp_pod_led_${pi + 1}`, ledPlateGeo, matLed, false);
    ledPlate.position.set(0, 0, L.podD * 0.5 + 0.015);
    podGroup.add(ledPlate);

    const lens = makeMesh(`lamp_pod_lens_${pi + 1}`, glassGeo, matGlass, false);
    lens.position.set(0, 0, L.podD * 0.5 + 0.032);
    podGroup.add(lens);

    const visorTop = makeMesh(`lamp_pod_visor_top_${pi + 1}`, podVisorGeo, matTrim);
    visorTop.position.set(0, L.podH * 0.5 - 0.006, L.podD * 0.5 + 0.018);
    visorTop.rotation.x = 0.14;
    podGroup.add(visorTop);

    for (let rfi = 0; rfi < 3; rfi++) {
      const rFin = makeMesh(`lamp_pod_fin_${pi + 1}_${rfi + 1}`, podFinGeo, matFrame);
      rFin.position.set(0, -0.055 + rfi * 0.055, -L.podD * 0.5 - 0.012);
      podGroup.add(rFin);
    }

    for (const bx of [-1, 1]) {
      for (const by of [-1, 1]) {
        const bolt = makeMesh(`lamp_pod_bolt_${pi + 1}_${bx > 0 ? 'l' : 'r'}_${by > 0 ? 't' : 'b'}`, boltGeo, matSteel);
        bolt.position.set(bx * (L.podW * 0.40), by * (L.podH * 0.36), L.podD * 0.5 + 0.036);
        podGroup.add(bolt);
      }
    }
  }
  podShellGeo.dispose(); podBezelGeo.dispose(); podVisorGeo.dispose();
  podFinGeo.dispose(); ledPlateGeo.dispose(); glassGeo.dispose(); boltGeo.dispose();

  const beaconY = L.podH * 0.5 + 0.032;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lampTiltOffset, [0, beaconY, 0.02], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.044, 0], [0.044, 0.028], [0.034, 0.042], [0, 0.042]
  ], lodSeg(12, 8));
  const beaconBase = makeMesh('strobe_beacon_base', beaconBaseGeo, matFrame);
  corePivot.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0.036], [0.030, 0.036], [0.030, 0.068], [0.022, 0.088], [0, 0.095]
  ], lodSeg(12, 8));
  const beaconDome = markNamedPart(makeMesh('strobe_beacon_dome', beaconDomeGeo, matBeacon, false));
  corePivot.add(beaconDome);
  beaconDomeGeo.dispose();

  const beaconRing = makeMesh('strobe_beacon_guard', new THREE.TorusGeometry(0.040, 0.006, 6, 14), matSteel);
  beaconRing.rotation.x = Math.PI * 0.5;
  beaconRing.position.set(0, 0.062, 0);
  corePivot.add(beaconRing);

  addSocket('top_stack', lampTiltOffset, [0, beaconY + 0.10, 0.02], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.packY + L.packH * 0.5 + 0.028, 0.08], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('vfx_origin', lampTiltOffset, [0, 0.015, L.podD * 0.5 + 0.095], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(baseGroup, {
    name: 'col_floodlight_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lampTiltOffset, {
    name: 'col_floodlight_head',
    type: 'box',
    parentNode: lampTiltOffset,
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
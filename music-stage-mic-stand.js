// Asset: music_stage_mic_stand | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'music_stage_mic_stand',
  name: 'Music Stage Microphone Stand',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'adjustable_boom', 'stage_audio_rig', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'microphone', 'stand', 'concert', 'audio', 'studio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Mid-pole accessory tray surface for guitar picks, capo, or setlist notes',
    mic_mount: 'Threaded shock-mount cradle at boom tip for vocal microphones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stage_matte_black',
      options: ['stage_matte_black', 'vintage_chrome', 'jazz_brass']
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.15,
      max: 1.75,
      step: 0.05
    },
    baseStyle: {
      type: 'select',
      group: 'structure',
      default: 'tripod',
      options: ['tripod', 'round_weighted']
    },
    hasAccessoryTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    boomTilt: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Stage Boom Tripod',
      values: { colorway: 'stage_matte_black', standHeight: 1.45, baseStyle: 'tripod', hasAccessoryTray: true, boomTilt: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Weighted Vocal',
      values: { colorway: 'stage_matte_black', standHeight: 1.15, baseStyle: 'round_weighted', hasAccessoryTray: false, boomTilt: 0.15, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Chrome Concert',
      values: { colorway: 'vintage_chrome', standHeight: 1.75, baseStyle: 'tripod', hasAccessoryTray: true, boomTilt: 0.65, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Live On-Air Stage',
      values: { colorway: 'stage_matte_black', standHeight: 1.50, baseStyle: 'tripod', hasAccessoryTray: true, boomTilt: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Jazz Lounge Brass',
      values: { colorway: 'jazz_brass', standHeight: 1.35, baseStyle: 'round_weighted', hasAccessoryTray: true, boomTilt: 0.80, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_monitor_wedge',
    'guitar_amp_combo',
    'stage_lighting_truss',
    'keyboard_synth_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stage_matte_black', 'vintage_chrome', 'jazz_brass'], 'stage_matte_black');
  const standHeight = clamp(options.standHeight, 1.15, 1.75, 1.45);
  const baseStyle = pick(options.baseStyle, ['tripod', 'round_weighted'], 'tripod');
  const hasAccessoryTray = options.hasAccessoryTray !== undefined ? Boolean(options.hasAccessoryTray) : true;
  const boomTilt = clamp(options.boomTilt, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, standHeight, baseStyle, hasAccessoryTray, boomTilt, nightMode, scale: S });

  inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    stage_matte_black: {
      tube: '#2A2E35', hardware: '#B8C4D0', rubber: '#1F2329', grille: '#9AA4B2',
      tray: '#343A44', accent: '#C93B4B', glow: '#00E5FF'
    },
    vintage_chrome: {
      tube: '#C2CCD6', hardware: '#DCE4EC', rubber: '#262B33', grille: '#D0D8E2',
      tray: '#464E5B', accent: '#2F6FD6', glow: '#FF3B6B'
    },
    jazz_brass: {
      tube: '#C89B46', hardware: '#E4BD6C', rubber: '#2D2622', grille: '#E6C67A',
      tray: '#4A3928', accent: '#B83B3B', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.stage_matte_black;

  const boomHubY = standHeight * S;
  const clutchY = boomHubY * 0.54;
  const trayY = boomHubY * 0.68;
  const baseSpread = 0.32 * S;
  const rRoundBase = 0.20 * S;
  const roundBaseH = 0.068 * S;
  const tripodHubY = 0.16 * S;
  const rTubeLow = 0.015 * S;
  const rTubeUp = 0.011 * S;
  const boomFrontLen = 0.44 * S;
  const boomRearLen = 0.22 * S;
  const rBoom = 0.009 * S;
  const boomTiltRad = (0.35 - boomTilt) * 0.78;
  const L = strictLayout({
    S, boomHubY, clutchY, trayY, baseSpread, rRoundBase, roundBaseH, tripodHubY,
    rTubeLow, rTubeUp, boomFrontLen, boomRearLen, rBoom, boomTiltRad
  });

  const matTube = makeMat('mat_stand_tube', 'primary_surface', {
    color: pal.tube, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matHardware = makeMat('mat_stand_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGrille = makeMat('mat_mic_grille', 'metal_hardware', {
    color: pal.grille, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
  });
  const matTray = makeMat('mat_accessory_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.64, metalness: 0.22
  });
  const matAccent = makeMat('mat_stage_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_stage_led', 'emissive_core', {
    color: pal.glow, roughness: 0.12, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stage_matte_black;
    if (matByName.mat_stand_tube) matByName.mat_stand_tube.color.set(p.tube);
    if (matByName.mat_stand_hardware) matByName.mat_stand_hardware.color.set(p.hardware);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_mic_grille) matByName.mat_mic_grille.color.set(p.grille);
    if (matByName.mat_accessory_tray) matByName.mat_accessory_tray.color.set(p.tray);
    if (matByName.mat_stage_accent) matByName.mat_stage_accent.color.set(p.accent);
    if (matByName.mat_stage_led) {
      matByName.mat_stage_led.color.set(p.glow);
      setDayEmissive(matByName.mat_stage_led, p.glow, 0.22);
      setNightEmissive(matByName.mat_stage_led, p.glow, 1.45);
    }
  });

  const segL = lodSeg(14, 10);
  const segM = lodSeg(10, 8);

  if (baseStyle === 'tripod') {
    const hubGeo = makeLatheProfile([
      [0, L.tripodHubY - 0.055 * S], [0.026 * S, L.tripodHubY - 0.052 * S],
      [0.036 * S, L.tripodHubY - 0.025 * S], [0.036 * S, L.tripodHubY + 0.028 * S],
      [0.024 * S, L.tripodHubY + 0.048 * S], [0, L.tripodHubY + 0.052 * S]
    ], segL);
    const hubMesh = markNamedPart(makeMesh('tripod_center_hub', hubGeo, matRubber));
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const lowerCollarGeo = makeLatheProfile([
      [0, 0.058 * S], [0.024 * S, 0.062 * S], [0.026 * S, 0.098 * S], [0, 0.102 * S]
    ], segM);
    animGroup.add(makeMesh('tripod_brace_collar', lowerCollarGeo, matHardware));
    lowerCollarGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.026 * S, 0.012 * S],
      [0.018 * S, 0.036 * S], [0, 0.040 * S]
    ], segM);
    const legAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
    for (const [idx, ang] of legAngles.entries()) {
      const fx = Math.sin(ang) * L.baseSpread;
      const fz = Math.cos(ang) * L.baseSpread;
      const hx = Math.sin(ang) * 0.024 * S;
      const hz = Math.cos(ang) * 0.024 * S;
      const mx = Math.sin(ang) * (L.baseSpread * 0.48);
      const mz = Math.cos(ang) * (L.baseSpread * 0.48);

      makeStrutBetween(
        `tripod_leg_${idx + 1}`, [hx, L.tripodHubY, hz], [fx, 0.024 * S, fz],
        [0.012 * S, 0.011 * S], matTube, { parent: animGroup, embed: 0.014 * S, radialSeg: segM }
      );
      makeStrutBetween(
        `tripod_brace_${idx + 1}`, [hx * 0.8, 0.080 * S, hz * 0.8], [mx, 0.095 * S, mz],
        0.007 * S, matHardware, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
      );
      const foot = makeMesh(`tripod_foot_${idx + 1}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
    }
    footGeo.dispose();
  } else {
    const baseGeo = makeLatheProfile([
      [0, 0.008 * S], [L.rRoundBase * 0.96, 0.008 * S], [L.rRoundBase, 0.018 * S],
      [L.rRoundBase * 0.98, 0.034 * S], [L.rRoundBase * 0.82, 0.052 * S],
      [L.rRoundBase * 0.34, L.roundBaseH], [0, L.roundBaseH]
    ], lodSeg(20, 14));
    const baseMesh = markNamedPart(makeMesh('weighted_round_base', baseGeo, matTube));
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const padGeo = makeLatheProfile([
      [0, 0], [L.rRoundBase * 0.98, 0], [L.rRoundBase * 0.99, 0.012 * S], [0, 0.012 * S]
    ], lodSeg(18, 12));
    animGroup.add(makeMesh('weighted_base_rubber_pad', padGeo, matRubber));
    padGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, L.rRoundBase * 0.62, 0.006 * S, 1, 2.4));
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const rib = makeMesh(`weighted_base_rib_${i + 1}`, ribGeo, matHardware);
      rib.position.set(Math.sin(a) * L.rRoundBase * 0.52, 0.044 * S, Math.cos(a) * L.rRoundBase * 0.52);
      rib.rotation.y = a;
      animGroup.add(rib);
    }
    ribGeo.dispose();

    const matBadge = makeCanvasDecal('mat_base_badge_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1D222A';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      ctx2d.fillStyle = '#F2F6FA';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PRO-STAGE', w * 0.5, h * 0.44, w * 0.72);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('SERIES V1', w * 0.5, h * 0.64, w * 0.64);
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });
    mountSurfaceDecal('base_brand_medallion', baseMesh, matBadge, [0.088 * S, 0.088 * S], {
      face: '+y', shape: 'circle', offsetUV: [0, -0.095 * S], surfaceOffset: 0.004 * S, parent: animGroup
    });

    const collarGeo = makeLatheProfile([
      [0, L.roundBaseH - 0.008 * S], [0.036 * S, L.roundBaseH - 0.005 * S],
      [0.032 * S, L.roundBaseH + 0.038 * S], [0.022 * S, L.roundBaseH + 0.056 * S],
      [0, L.roundBaseH + 0.058 * S]
    ], segL);
    animGroup.add(makeMesh('weighted_base_collar', collarGeo, matHardware));
    collarGeo.dispose();
  }

  const poleStartY = baseStyle === 'tripod' ? 0.072 * S : L.roundBaseH - 0.005 * S;
  const lowShaftGeo = makeLatheProfile([
    [0, poleStartY], [L.rTubeLow, poleStartY], [L.rTubeLow, L.clutchY], [0, L.clutchY]
  ], segM);
  const lowShaft = markNamedPart(makeMesh('stand_lower_shaft', lowShaftGeo, matTube));
  animGroup.add(lowShaft);
  lowShaftGeo.dispose();

  const clutchGeo = makeLatheProfile([
    [0, L.clutchY - 0.048 * S], [0.022 * S, L.clutchY - 0.044 * S],
    [0.028 * S, L.clutchY - 0.022 * S], [0.025 * S, L.clutchY],
    [0.028 * S, L.clutchY + 0.024 * S], [0.019 * S, L.clutchY + 0.050 * S],
    [0, L.clutchY + 0.052 * S]
  ], segL);
  const clutchMesh = markNamedPart(makeMesh('height_clutch_sleeve', clutchGeo, matRubber));
  animGroup.add(clutchMesh);
  clutchGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0045 * S, 8, segL);
  const clutchLed = makeMesh('height_clutch_led_ring', ledRingGeo, matLed, false);
  clutchLed.rotation.x = Math.PI * 0.5;
  clutchLed.position.set(0, L.clutchY + 0.038 * S, 0);
  animGroup.add(clutchLed);
  ledRingGeo.dispose();

  const upShaftGeo = makeLatheProfile([
    [0, L.clutchY + 0.032 * S], [L.rTubeUp, L.clutchY + 0.032 * S],
    [L.rTubeUp, L.boomHubY - 0.012 * S], [0, L.boomHubY - 0.012 * S]
  ], segM);
  const upShaft = markNamedPart(makeMesh('stand_upper_shaft', upShaftGeo, matHardware));
  animGroup.add(upShaft);
  upShaftGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.036 * S, 0.005 * S, 1, 2.5));
  for (const [ci, cy] of [[1, L.clutchY * 0.52], [2, L.clutchY + (L.boomHubY - L.clutchY) * 0.56]]) {
    const clip = makeMesh(`xlr_cable_clip_${ci}`, clipGeo, matRubber);
    clip.position.set(-0.006 * S, cy, -0.012 * S);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  const cablePts = [
    [-0.010 * S, L.boomHubY - 0.04 * S, -0.018 * S],
    [-0.024 * S, L.boomHubY * 0.76, -0.014 * S],
    [-0.018 * S, L.clutchY + 0.02 * S, -0.024 * S],
    [0.016 * S, L.clutchY * 0.62, -0.026 * S],
    [-0.022 * S, L.clutchY * 0.28, -0.028 * S],
    [-0.09 * S, 0.022 * S, -0.10 * S],
    [-0.17 * S, 0.010 * S, -0.14 * S],
    [-0.11 * S, 0.010 * S, -0.22 * S],
    [-0.02 * S, 0.010 * S, -0.18 * S]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.0055 * S, 22, 8);
  animGroup.add(makeMesh('xlr_stage_cable', cableGeo, matRubber));
  cableGeo.dispose();

  let trayMeshRef = null;
  if (hasAccessoryTray) {
    const clampMesh = makeMesh('tray_pole_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.4)), matRubber);
    clampMesh.position.set(0, L.trayY, 0);
    animGroup.add(clampMesh);

    const trayX = 0.145 * S;
    const trayZ = 0.025 * S;
    makeStrutBetween('tray_mount_arm', [0, L.trayY, 0], [trayX - 0.06 * S, L.trayY, trayZ], 0.008 * S, matHardware, { parent: animGroup, embed: 0.012 * S });

    const trayGeo = makeRecessedPanel(0.19 * S, 0.024 * S, 0.135 * S, 0.014 * S, 0.015 * S, 0.005 * S, { upAxis: '+y' });
    trayMeshRef = markNamedPart(makeMesh('stage_accessory_tray', trayGeo, matTray));
    trayMeshRef.position.set(trayX, L.trayY + 0.006 * S, trayZ);
    animGroup.add(trayMeshRef);
    trayGeo.dispose();

    const pickGeo = makeBeveledExtrude(
      [[0, 0.016 * S], [0.013 * S, -0.012 * S], [-0.013 * S, -0.012 * S]],
      0.003 * S, 0.001 * S, { axis: 'y', cornerRadius: 0.004 * S }
    );
    for (const [pi, px, pz, pyRot] of [[1, -0.048, 0.022, 0.3], [2, -0.022, 0.028, -0.5], [3, -0.042, -0.018, 1.1]]) {
      const pMesh = makeMesh(`guitar_pick_${pi}`, pickGeo, matAccent);
      pMesh.position.set(trayX + px * S, L.trayY + 0.006 * S, trayZ + pz * S);
      pMesh.rotation.y = pyRot;
      animGroup.add(pMesh);
    }
    pickGeo.dispose();

    const matSetlist = makeCanvasDecal('mat_setlist_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F2E4';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1E242E';
      ctx2d.fillRect(10, 12, w - 20, 26);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('LIVE SETLIST', w * 0.5, 31, w - 28);
      ctx2d.fillStyle = '#2A303A';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.textAlign = 'left';
      const tracks = ['1. INTRO GROOVE', '2. NEON NIGHTS', '3. STAGE ECHO', '4. ENCORE JAM'];
      tracks.forEach((line, idx) => {
        ctx2d.fillText(line, 18, 66 + idx * 32, w - 36);
      });
    }, { width: 192, height: 192, transparent: false, roughness: 0.78, metalness: 0.0 });
    const cardMesh = makeMesh('setlist_card', makeRoundedBox(0.072 * S, 0.003 * S, 0.092 * S, 0.001 * S, 1, 2.4), matTray);
    cardMesh.position.set(trayX + 0.036 * S, L.trayY + 0.005 * S, trayZ);
    cardMesh.rotation.y = -0.08;
    animGroup.add(cardMesh);
    mountSurfaceDecal('setlist_print', cardMesh, matSetlist, [0.066 * S, 0.084 * S], {
      face: '+y', surfaceOffset: 0.002 * S, parent: animGroup
    });

    const ringHolder = makeMesh('bottle_ring_holder', new THREE.TorusGeometry(0.042 * S, 0.0055 * S, 8, segL), matHardware);
    ringHolder.rotation.x = Math.PI * 0.5;
    ringHolder.position.set(-0.062 * S, L.trayY, 0);
    makeStrutBetween('bottle_ring_strut', [-0.016 * S, L.trayY, 0], [-0.024 * S, L.trayY, 0], 0.006 * S, matHardware, { parent: animGroup });
    animGroup.add(ringHolder);
  }

  const boomPivot = markNamedPart(mountPivotAtLocal('boom_arm_pivot', animGroup, [0, L.boomHubY, 0], {
    role: 'boom_hinge', kind: 'rigid_pivot', order: 'YXZ',
    axes: ['x', 'y'], limitsDeg: { x: [-55, 45], y: [-180, 180] },
    defaultOpenRatio: boomTilt
  }));
  const boomOffset = makeOffsetGroup(boomPivot, 'boom_tilt_offset', { rot: [L.boomTiltRad, 0, 0] });

  const hubHousing = markNamedPart(makeMesh('boom_clutch_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.056 * S, 0.064 * S, 0.012 * S, 2, 2.4)), matRubber));
  boomOffset.add(hubHousing);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', boomOffset, [0.028 * S, 0, 0], {
    role: 'clutch_lever', kind: 'rigid_pivot', order: 'XYZ',
    axes: ['x'], limitsDeg: { x: [-90, 90] }
  }));
  const leverHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.095 * S, 0.006 * S, 2, 2.4));
  const leverHandle = makeMesh('boom_tbar_handle', leverHandleGeo, matHardware);
  leverHandle.position.set(0.014 * S, 0, 0);
  leverPivot.add(leverHandle);
  leverHandleGeo.dispose();

  const boomArmGeo = makeLatheProfile([
    [0, -L.boomRearLen], [L.rBoom, -L.boomRearLen],
    [L.rBoom, L.boomFrontLen], [0, L.boomFrontLen]
  ], segM);
  const boomArm = markNamedPart(makeMesh('boom_arm_tube', boomArmGeo, matTube));
  boomArm.rotation.x = Math.PI * 0.5;
  boomOffset.add(boomArm);
  boomArmGeo.dispose();

  const cwGeo = makeLatheProfile([
    [0, -L.boomRearLen - 0.052 * S], [0.016 * S, -L.boomRearLen - 0.048 * S],
    [0.028 * S, -L.boomRearLen - 0.022 * S], [0.024 * S, -L.boomRearLen + 0.012 * S],
    [0.013 * S, -L.boomRearLen + 0.024 * S], [0, -L.boomRearLen + 0.026 * S]
  ], segL);
  const cwMesh = markNamedPart(makeMesh('boom_counterweight', cwGeo, matRubber));
  cwMesh.rotation.x = Math.PI * 0.5;
  boomOffset.add(cwMesh);
  cwGeo.dispose();

  const micClipPivot = markNamedPart(mountPivotAtLocal('mic_clip_pivot', boomOffset, [0, 0, L.boomFrontLen], {
    role: 'mic_tilt', kind: 'rigid_pivot', order: 'XYZ',
    axes: ['x'], limitsDeg: { x: [-65, 65] }
  }));
  const micOffset = makeOffsetGroup(micClipPivot, 'mic_clip_offset', { rot: [-L.boomTiltRad * 0.68, 0, 0] });

  const mountStem = makeMesh('shock_mount_stem', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.044 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matHardware);
  mountStem.position.set(0, 0.022 * S, 0);
  micOffset.add(mountStem);

  const shockCenterY = 0.072 * S;
  const shockOuter = markNamedPart(makeMesh('shock_mount_outer_ring', new THREE.TorusGeometry(0.042 * S, 0.0055 * S, 8, segL), matTube));
  shockOuter.position.set(0, shockCenterY, 0.015 * S);
  const shockInner = makeMesh('shock_mount_inner_collar', new THREE.TorusGeometry(0.020 * S, 0.0045 * S, 8, segM), matRubber);
  shockInner.position.set(0, shockCenterY, 0.015 * S);
  micOffset.add(shockOuter, shockInner);

  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI * 0.5 + Math.PI * 0.25;
    makeStrutBetween(
      `shock_band_${i + 1}`,
      [Math.cos(a) * 0.020 * S, shockCenterY + Math.sin(a) * 0.020 * S, 0.015 * S],
      [Math.cos(a) * 0.041 * S, shockCenterY + Math.sin(a) * 0.041 * S, 0.015 * S],
      0.0028 * S, matAccent, { parent: micOffset, embed: 0.003 * S, radialSeg: 6 }
    );
  }

  const micBodyGeo = makeLatheProfile([
    [0, -0.095 * S], [0.011 * S, -0.095 * S], [0.013 * S, -0.068 * S],
    [0.018 * S, 0.015 * S], [0.021 * S, 0.052 * S], [0, 0.054 * S]
  ], segL);
  const micBody = markNamedPart(makeMesh('vocal_mic_body', micBodyGeo, matTube));
  micBody.rotation.x = Math.PI * 0.5;
  micBody.position.set(0, shockCenterY, 0.025 * S);
  micOffset.add(micBody);
  micBodyGeo.dispose();

  const micLedRing = makeMesh('mic_onair_led_ring', new THREE.TorusGeometry(0.0215 * S, 0.0032 * S, 8, segL), matLed, false);
  micLedRing.position.set(0, shockCenterY, 0.072 * S);
  micOffset.add(micLedRing);

  const micXlrJack = makeMesh('mic_xlr_connector', bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.020 * S, 0.036 * S, 0.006 * S, 1, 2.4)), matRubber);
  micXlrJack.position.set(0, shockCenterY, -0.082 * S);
  micOffset.add(micXlrJack);

  const grilleMesh = markNamedPart(makeMesh('vocal_mic_capsule_grille', new THREE.SphereGeometry(0.031 * S, segL, segM), matGrille));
  grilleMesh.scale.set(1.0, 1.0, 1.12);
  grilleMesh.position.set(0, shockCenterY, 0.104 * S);
  const grilleBand = makeMesh('vocal_mic_grille_band', new THREE.TorusGeometry(0.0315 * S, 0.0035 * S, 8, segL), matHardware);
  grilleBand.rotation.y = Math.PI * 0.5;
  grilleBand.position.set(0, shockCenterY, 0.104 * S);
  micOffset.add(grilleMesh, grilleBand);

  const goosePts = [
    [-0.010 * S, 0.010 * S, -0.015 * S],
    [-0.062 * S, 0.038 * S, 0.045 * S],
    [-0.054 * S, 0.072 * S, 0.145 * S],
    [-0.032 * S, 0.074 * S, 0.172 * S]
  ];
  const gooseGeo = makeTaperedTube(goosePts, 0.0045 * S, 14, 8);
  micOffset.add(makeMesh('pop_filter_gooseneck', gooseGeo, matRubber));
  gooseGeo.dispose();

  const popRing = markNamedPart(makeMesh('pop_filter_ring', new THREE.TorusGeometry(0.056 * S, 0.005 * S, 8, segL), matTube));
  popRing.position.set(0, shockCenterY, 0.176 * S);
  const popScreenGeo = makeLatheProfile([
    [0, -0.002 * S], [0.054 * S, -0.002 * S], [0.054 * S, 0.002 * S], [0, 0.002 * S]
  ], segL);
  const popScreen = makeMesh('pop_filter_mesh', popScreenGeo, matAccent);
  popScreen.rotation.x = Math.PI * 0.5;
  popScreen.position.set(0, shockCenterY, 0.176 * S);
  micOffset.add(popRing, popScreen);
  popScreenGeo.dispose();

  addSocket('mic_mount', micOffset, [0, shockCenterY, 0.104 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket(
    'tabletop_center',
    animGroup,
    hasAccessoryTray ? [0.145 * S, L.trayY + 0.014 * S, 0.025 * S] : [0, L.clutchY + 0.055 * S, 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );

  addAutoCollider(animGroup, { name: 'col_mic_stand_base', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(boomOffset, { name: 'col_mic_boom_arm', type: 'box', parentNode: boomOffset, layer: 'prop' });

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
// Asset: umbrella_reflector_photography | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Studio bounce umbrella reflector on a 3-legged telescoping light stand with articulated strobe head.
// Rig: static_diorama + lamp_head_pivot (X-axis tilt); supports diffuser scrim, studio kit, and nightMode.

export const meta = {
  id: 'umbrella_reflector_photography',
  name: 'Photography Umbrella Reflector',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'studio_light_source', 'tiltable_head', 'customizable_colorway'],
  sceneTags: ['photography', 'studio', 'umbrella', 'reflector', 'lighting', 'strobe', 'lamp', 'creator'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    light_emit_socket: 'Front center of parabolic umbrella opening (+Z) for volumetric beam or studio light attachment',
    top_stack: 'Cold-shoe mount on top of strobe housing for wireless trigger or small studio accessory',
    slot_1: 'Floor zone beside tripod base for counterweight or power pack placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_silver',
      options: ['studio_silver', 'warm_gold', 'pearl_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canopyDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.16,
      step: 0.04
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.72,
      min: 1.35,
      max: 2.10,
      step: 0.05
    },
    hasDiffuserScrim: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    hasStudioKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Silver Bounce',
      values: {
        colorway: 'studio_silver',
        accentColor: '',
        canopyDiameter: 0.94,
        standHeight: 1.72,
        hasDiffuserScrim: false,
        hasStudioKit: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Pearl Travel Stand',
      values: {
        colorway: 'pearl_white',
        accentColor: '',
        canopyDiameter: 0.72,
        standHeight: 1.35,
        hasDiffuserScrim: false,
        hasStudioKit: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Warm Gold Parabolic',
      values: {
        colorway: 'warm_gold',
        accentColor: '',
        canopyDiameter: 1.16,
        standHeight: 2.10,
        hasDiffuserScrim: false,
        hasStudioKit: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Active Studio Key Light',
      values: {
        colorway: 'studio_silver',
        accentColor: '#00E5FF',
        canopyDiameter: 0.98,
        standHeight: 1.78,
        hasDiffuserScrim: true,
        hasStudioKit: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Warm Diffused Brolly Box',
      values: {
        colorway: 'warm_gold',
        accentColor: '#FF9E2C',
        canopyDiameter: 1.06,
        standHeight: 1.60,
        hasDiffuserScrim: true,
        hasStudioKit: false,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'studio_softbox_light',
    'camera_tripod_rig',
    'backdrop_paper_stand',
    'collapsible_disc_reflector'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_silver', 'warm_gold', 'pearl_white'], 'studio_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canopyDiameter = clamp(options.canopyDiameter, 0.72, 1.16, 0.94);
  const standHeight = clamp(options.standHeight, 1.35, 2.10, 1.72);
  const hasDiffuserScrim = options.hasDiffuserScrim !== undefined ? Boolean(options.hasDiffuserScrim) : false;
  const hasStudioKit = options.hasStudioKit !== undefined ? Boolean(options.hasStudioKit) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, canopyDiameter, standHeight, hasDiffuserScrim, hasStudioKit, nightMode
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
    studio_silver: {
      canopyOuter: '#252A32',
      reflector: '#DCE4EE',
      reflectorRough: 0.22,
      reflectorMetal: 0.56,
      body: '#353C47',
      metal: '#B8C4D0',
      brass: '#D4A24C',
      sandbag: '#4A433B',
      glow: '#FFF2DC',
      led: '#00E5FF'
    },
    warm_gold: {
      canopyOuter: '#272320',
      reflector: '#E5B454',
      reflectorRough: 0.24,
      reflectorMetal: 0.56,
      body: '#3A3430',
      metal: '#B4BCC6',
      brass: '#E0AC48',
      sandbag: '#5A4634',
      glow: '#FFD28A',
      led: '#FF9E2C'
    },
    pearl_white: {
      canopyOuter: '#303846',
      reflector: '#F4F6FA',
      reflectorRough: 0.44,
      reflectorMetal: 0.06,
      body: '#444D5B',
      metal: '#C4CFD9',
      brass: '#CFA052',
      sandbag: '#4D5560',
      glow: '#F2FAFF',
      led: '#4DD0E1'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_silver;
  const ledHex = resolveHex(accentColor, pal.led);
  const flashHex = resolveHex(accentColor, pal.glow);

  const rCanopy = canopyDiameter * 0.5;
  const canopyDepth = rCanopy * 0.56;
  const rSpread = clamp(0.34 + standHeight * 0.055, 0.38, 0.48, 0.44);
  const footH = 0.032;
  const spiderHubY = 0.14;
  const legCollarY = 0.44;
  const headY = standHeight - 0.14;
  const colBotTopY = spiderHubY + (headY - spiderHubY) * 0.44;
  const colMidTopY = spiderHubY + (headY - spiderHubY) * 0.76;
  const rColBot = 0.022;
  const rColMid = 0.017;
  const rColTop = 0.013;
  const shaftY = 0.036;
  const strobeY = 0.142;
  const strobeZ = 0.025;
  const strobeW = 0.125;
  const strobeH = 0.118;
  const strobeD = 0.195;
  const zRim = -(rCanopy * 0.42 + 0.065);
  const zApex = zRim - canopyDepth;
  const rShaft = 0.0065;
  const packX = rSpread * 0.58;
  const packZ = -rSpread * 0.22;
  const packW = 0.19;
  const packH = 0.135;
  const packD = 0.13;
  const tiltRad = 0.16;

  const L = strictLayout({
    rCanopy, canopyDepth, rSpread, footH, spiderHubY, legCollarY, headY,
    colBotTopY, colMidTopY, rColBot, rColMid, rColTop,
    shaftY, strobeY, strobeZ, strobeW, strobeH, strobeD,
    zRim, zApex, rShaft, packX, packZ, packW, packH, packD, tiltRad
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matCanopyOuter = makeMat('mat_umbrella_outer', 'cloth_accent', {
    color: pal.canopyOuter, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matReflector = makeMat('mat_umbrella_reflector', 'secondary_trim', {
    color: pal.reflector, roughness: pal.reflectorRough, metalness: pal.reflectorMetal,
    hdrMetalness: pal.reflectorMetal > 0.3 ? 0.88 : 0.12
  });
  const matBody = makeMat('mat_strobe_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.56
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: '#22262C', roughness: 0.84, metalness: 0.03, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_stand_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSandbag = makeMat('mat_sandbag_canvas', 'cloth_accent', {
    color: pal.sandbag, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matDiffuser = makeMat('mat_diffuser_scrim', 'glass_clear', {
    color: '#F7FAFF', roughness: 0.52, metalness: 0.0,
    transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
  });
  const matFlashGlow = makeMat('mat_flash_glow', 'emissive_core', {
    color: flashHex, roughness: 0.14, metalness: 0.08,
    emissive: flashHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: flashHex, dayEmissiveIntensity: 0.28,
    nightEmissive: flashHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matLedGlow = makeMat('mat_led_glow', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matLcdDecal = makeCanvasDecal('mat_strobe_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 40px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('1/4', 20, 62, 110);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('5600K', w - 20, 46, 110);
    ctx2d.fillStyle = '#FBBF24';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('CH 01', w - 20, 74, 110);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(20, 88, w - 40, 18);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.fillRect(20, 88, (w - 40) * 0.72, 18);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.18, metalness: 0.08,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.16,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.92
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_silver;
    const nextLed = rHex(applied.accentColor, p.led);
    const nextFlash = rHex(applied.accentColor, p.glow);
    if (matByName.mat_umbrella_outer) matByName.mat_umbrella_outer.color.set(p.canopyOuter);
    if (matByName.mat_umbrella_reflector) {
      matByName.mat_umbrella_reflector.color.set(p.reflector);
      setBasePbr(matByName.mat_umbrella_reflector, {
        roughness: p.reflectorRough,
        metalness: p.reflectorMetal,
        hdrMetalness: p.reflectorMetal > 0.3 ? 0.88 : 0.12
      });
    }
    if (matByName.mat_strobe_body) matByName.mat_strobe_body.color.set(p.body);
    if (matByName.mat_stand_metal) matByName.mat_stand_metal.color.set(p.metal);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_sandbag_canvas) matByName.mat_sandbag_canvas.color.set(p.sandbag);
    if (matByName.mat_flash_glow) {
      matByName.mat_flash_glow.color.set(nextFlash);
      setDayEmissive(matByName.mat_flash_glow, nextFlash, 0.28);
      setNightEmissive(matByName.mat_flash_glow, nextFlash, 1.65);
    }
    if (matByName.mat_led_glow) {
      matByName.mat_led_glow.color.set(nextLed);
      setDayEmissive(matByName.mat_led_glow, nextLed, 0.35);
      setNightEmissive(matByName.mat_led_glow, nextLed, 1.55);
    }
    if (matByName.mat_strobe_lcd) {
      setDayEmissive(matByName.mat_strobe_lcd, nextLed, 0.16);
      setNightEmissive(matByName.mat_strobe_lcd, nextLed, 0.92);
    }
  });

  // ---- 1. Tripod Light Stand Base & Telescoping Column ----
  const standGroup = markNamedPart(new THREE.Group());
  standGroup.name = 'light_stand_base';
  animGroup.add(standGroup);

  const hubGeo = makeLatheProfile([
    [0, 0], [0.030, 0], [0.038, 0.012], [0.038, 0.048], [0.028, 0.058], [0, 0.058]
  ], lodSeg(12, 8));
  const spiderHub = markNamedPart(makeMesh('stand_spider_hub', hubGeo, matBody));
  spiderHub.position.set(0, L.spiderHubY - 0.029, 0);
  standGroup.add(spiderHub);

  const upperCollar = markNamedPart(makeMesh('stand_upper_collar', hubGeo, matBody));
  upperCollar.position.set(0, L.legCollarY - 0.029, 0);
  standGroup.add(upperCollar);
  hubGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.026, 0], [0.028, 0.008], [0.020, L.footH], [0, L.footH]
  ], lodSeg(10, 8));

  const legAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
  for (let i = 0; i < 3; i++) {
    const ang = legAngles[i];
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);
    const fx = sx * L.rSpread;
    const fz = sz * L.rSpread;

    const foot = makeMesh(`tripod_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    standGroup.add(foot);

    makeStrutBetween(
      `tripod_leg_${i + 1}`,
      [sx * 0.028, L.legCollarY, sz * 0.028],
      [fx, L.footH * 0.68, fz],
      [0.013, 0.011],
      matBody,
      { embed: 0.016, radialSeg: lodSeg(8, 6), parent: standGroup }
    );

    const midX = sx * L.rSpread * 0.56;
    const midZ = sz * L.rSpread * 0.56;
    const midY = L.legCollarY * 0.44 + L.footH * 0.38;
    makeStrutBetween(
      `tripod_spreader_${i + 1}`,
      [sx * 0.026, L.spiderHubY, sz * 0.026],
      [midX, midY, midZ],
      [0.0085, 0.0085],
      matMetal,
      { embed: 0.014, radialSeg: lodSeg(8, 6), parent: standGroup }
    );
  }
  footGeo.dispose();

  const colBotGeo = makeLatheProfile([
    [0, L.spiderHubY - 0.03], [L.rColBot, L.spiderHubY - 0.03],
    [L.rColBot, L.colBotTopY], [0, L.colBotTopY]
  ], lodSeg(12, 8));
  standGroup.add(markNamedPart(makeMesh('column_lower_tube', colBotGeo, matBody)));
  colBotGeo.dispose();

  const colMidGeo = makeLatheProfile([
    [0, L.colBotTopY - 0.03], [L.rColMid, L.colBotTopY - 0.03],
    [L.rColMid, L.colMidTopY], [0, L.colMidTopY]
  ], lodSeg(12, 8));
  standGroup.add(markNamedPart(makeMesh('column_mid_tube', colMidGeo, matBody)));
  colMidGeo.dispose();

  const colTopGeo = makeLatheProfile([
    [0, L.colMidTopY - 0.03], [L.rColTop, L.colMidTopY - 0.03],
    [L.rColTop, L.headY - 0.035], [0.009, L.headY - 0.035],
    [0.009, L.headY + 0.015], [0, L.headY + 0.015]
  ], lodSeg(12, 8));
  standGroup.add(markNamedPart(makeMesh('column_upper_riser', colTopGeo, matMetal)));
  colTopGeo.dispose();

  const lockGeo = makeLatheProfile([
    [0, -0.024], [0.030, -0.024], [0.033, -0.014], [0.033, 0.014], [0.028, 0.024], [0, 0.024]
  ], lodSeg(12, 8));
  const knobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.024, 0.020, 0.006, 2, smoothVal));
  for (const [idx, lockY] of [[1, L.colBotTopY], [2, L.colMidTopY]]) {
    const lock = makeMesh(`column_lock_collar_${idx}`, lockGeo, matRubber);
    lock.position.set(0, lockY, 0);
    standGroup.add(lock);

    const lockKnob = makeMesh(`column_lock_knob_${idx}`, knobGeo, matBrass);
    lockKnob.position.set(-0.040, lockY, 0);
    standGroup.add(lockKnob);
  }
  lockGeo.dispose();
  knobGeo.dispose();

  // ---- 2. Optional Studio Accessories Kit (Sandbag + Floor Power Pack + Cable) ----
  if (hasStudioKit) {
    const bagGroup = markNamedPart(new THREE.Group());
    bagGroup.name = 'counterweight_sandbag';
    const bagY = L.spiderHubY + 0.042;
    const bagZ = -L.rSpread * 0.44;
    bagGroup.position.set(0, bagY, bagZ);
    standGroup.add(bagGroup);

    const pouchGeo = makeSmoothBlob(0.068, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 0.85, scaleY: 0.72, scaleZ: 1.25, seed: 19
    });
    for (const sx of [-1, 1]) {
      const pouch = makeMesh(`sandbag_pouch_${sx > 0 ? 'l' : 'r'}`, pouchGeo, matSandbag);
      pouch.position.set(sx * 0.056, -0.018, 0);
      pouch.rotation.z = -sx * 0.34;
      bagGroup.add(pouch);
    }
    pouchGeo.dispose();

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.026, 0.095, 0.008, 2, smoothVal));
    const bagBridge = makeMesh('sandbag_bridge', bridgeGeo, matSandbag);
    bagBridge.position.set(0, 0.018, 0);
    bagGroup.add(bagBridge);
    bridgeGeo.dispose();

    const bagStrapGeo = makeTaperedTube([
      [-0.032, 0.024, 0], [-0.022, 0.068, 0], [0.022, 0.068, 0], [0.032, 0.024, 0]
    ], 0.008, lodSeg(12, 8), 6, { profile: 'strap', aspect: 0.45 });
    bagGroup.add(makeMesh('sandbag_handle_strap', bagStrapGeo, matRubber));
    bagStrapGeo.dispose();

    const packGroup = markNamedPart(new THREE.Group());
    packGroup.name = 'studio_power_pack';
    packGroup.position.set(L.packX, 0, L.packZ);
    packGroup.rotation.y = -0.32;
    standGroup.add(packGroup);

    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.014, 2, smoothVal));
    const packBody = makeMesh('power_pack_chassis', packGeo, matBody);
    packBody.position.set(0, L.packH * 0.5, 0);
    packGroup.add(packBody);
    packGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW + 0.012, 0.024, L.packD + 0.012, 0.008, 2, smoothVal));
    const packBase = makeMesh('power_pack_bumper', bumperGeo, matRubber);
    packBase.position.set(0, 0.012, 0);
    packGroup.add(packBase);
    bumperGeo.dispose();

    const packHandleGeo = makeTaperedTube([
      [-0.055, L.packH - 0.006, 0], [-0.048, L.packH + 0.038, 0],
      [0.048, L.packH + 0.038, 0], [0.055, L.packH - 0.006, 0]
    ], 0.0085, lodSeg(12, 8), 6);
    packGroup.add(makeMesh('power_pack_handle', packHandleGeo, matMetal));
    packHandleGeo.dispose();

    const packLed = makeMesh('power_pack_led', new THREE.SphereGeometry(0.010, 8, 6), matLedGlow, false);
    packLed.position.set(0.055, L.packH * 0.68, L.packD * 0.5 + 0.002);
    packGroup.add(packLed);

    const cablePts = [
      [0.014, L.headY - 0.06, -0.018],
      [0.036, L.colMidTopY, -0.028],
      [0.048, L.colBotTopY, -0.032],
      [0.085, L.legCollarY * 0.72, -0.045],
      [L.packX * 0.58, 0.055, L.packZ * 0.75],
      [L.packX - 0.05, L.packH * 0.58, L.packZ]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.0065, lodSeg(20, 12), 6);
    standGroup.add(markNamedPart(makeMesh('studio_power_cable', cableGeo, matRubber)));
    cableGeo.dispose();
  }

  // ---- 3. Articulated Tilt Bracket, Studio Strobe Head & Umbrella Reflector ----
  const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', animGroup, [0, L.headY, 0], {
    role: 'lamp_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-20, 25] }
  }));
  const lampHeadOffset = makeOffsetGroup(lampHeadPivot, 'lamp_head_offset', { rot: [L.tiltRad, 0, 0] });

  // Tilt bracket & locking T-handle
  const bracketBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.086, 0.064, 0.010, 2, smoothVal));
  const bracketBase = markNamedPart(makeMesh('tilt_bracket_clamp', bracketBaseGeo, matBody));
  bracketBase.position.set(0, 0.012, 0);
  lampHeadOffset.add(bracketBase);
  bracketBaseGeo.dispose();

  const ratchetStemGeo = makeLatheProfile([
    [0, 0], [0.011, 0], [0.011, 0.042], [0.017, 0.046], [0.017, 0.064], [0, 0.064]
  ], lodSeg(10, 8));
  const ratchetStem = makeMesh('tilt_lock_stem', ratchetStemGeo, matBrass);
  ratchetStem.rotation.z = Math.PI * 0.5;
  ratchetStem.position.set(-0.024, 0.024, 0);
  lampHeadOffset.add(ratchetStem);
  ratchetStemGeo.dispose();

  const ratchetHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.092, 0.022, 0.006, 2, smoothVal));
  const ratchetHandle = makeMesh('tilt_lock_handle', ratchetHandleGeo, matRubber);
  ratchetHandle.position.set(-0.088, -0.008, 0);
  lampHeadOffset.add(ratchetHandle);
  ratchetHandleGeo.dispose();

  const thumbScrewGeo = makeLatheProfile([
    [0, 0], [0.007, 0], [0.007, 0.024], [0.015, 0.026], [0.015, 0.038], [0, 0.038]
  ], lodSeg(10, 8));
  const thumbScrew = makeMesh('umbrella_shaft_thumbscrew', thumbScrewGeo, matBrass);
  thumbScrew.rotation.z = -Math.PI * 0.5;
  thumbScrew.position.set(0.024, L.shaftY, 0);
  lampHeadOffset.add(thumbScrew);
  thumbScrewGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, 0.056, 0.052, 0.008, 2, smoothVal));
  const strobeYoke = makeMesh('strobe_mount_yoke', yokeGeo, matMetal);
  strobeYoke.position.set(0, 0.072, L.strobeZ * 0.6);
  lampHeadOffset.add(strobeYoke);
  yokeGeo.dispose();

  // Studio Monolight / Strobe Head (aimed -Z into the concave reflector)
  const strobeBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strobeW, L.strobeH, L.strobeD, 0.020, 2, smoothVal));
  const strobeBody = markNamedPart(makeMesh('strobe_housing', strobeBodyGeo, matBody));
  strobeBody.position.set(0, L.strobeY, L.strobeZ);
  lampHeadOffset.add(strobeBody);
  strobeBodyGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010, L.strobeH * 0.62, 0.012, 0.003, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (let f = 0; f < 4; f++) {
      const fin = makeMesh(`strobe_vent_fin_${sx > 0 ? 'l' : 'r'}_${f + 1}`, finGeo, matRubber);
      fin.position.set(sx * (L.strobeW * 0.5 + 0.003), L.strobeY, L.strobeZ - 0.045 + f * 0.026);
      lampHeadOffset.add(fin);
    }
  }
  finGeo.dispose();

  const topHandleGeo = makeTaperedTube([
    [0, L.strobeY + L.strobeH * 0.44, L.strobeZ - 0.055],
    [0, L.strobeY + L.strobeH * 0.5 + 0.042, L.strobeZ - 0.045],
    [0, L.strobeY + L.strobeH * 0.5 + 0.042, L.strobeZ + 0.048],
    [0, L.strobeY + L.strobeH * 0.44, L.strobeZ + 0.058]
  ], 0.010, lodSeg(12, 8), 6);
  lampHeadOffset.add(markNamedPart(makeMesh('strobe_top_handle', topHandleGeo, matRubber)));
  topHandleGeo.dispose();

  // Strobe Rear Control Panel (facing +Z, cleanly visible in front_34 & side views)
  const panelBackZ = L.strobeZ + L.strobeD * 0.5;
  const lcdBezelGeo = makeRecessedPanel(0.088, 0.048, 0.016, 0.007, 0.007, 0.004, { face: '+z' });
  const lcdBezel = markNamedPart(makeMesh('strobe_lcd_bezel', lcdBezelGeo, matRubber));
  lcdBezel.position.set(0, L.strobeY + 0.018, panelBackZ + 0.004);
  lampHeadOffset.add(lcdBezel);
  lcdBezelGeo.dispose();

  mountSurfaceDecal('strobe_lcd_screen', lcdBezel, matLcdDecal, [0.070, 0.032], {
    face: '+z',
    surfaceOffset: 0.003,
    insideRecess: true,
    recessDepth: 0.006,
    parent: lampHeadOffset
  });

  const dialGeo = makeLatheProfile([
    [0, 0], [0.013, 0], [0.013, 0.012], [0.011, 0.015], [0, 0.015]
  ], lodSeg(10, 8));
  for (const [dIdx, dx] of [[1, -0.026], [2, 0.026]]) {
    const dial = makeMesh(`strobe_control_dial_${dIdx}`, dialGeo, matBrass);
    dial.rotation.x = Math.PI * 0.5;
    dial.position.set(dx, L.strobeY - 0.028, panelBackZ - 0.002);
    lampHeadOffset.add(dial);
  }
  dialGeo.dispose();

  const statusLed = makeMesh('strobe_status_led', new THREE.SphereGeometry(0.007, 8, 6), matLedGlow, false);
  statusLed.position.set(0, L.strobeY - 0.028, panelBackZ + 0.004);
  lampHeadOffset.add(statusLed);

  // Strobe Front Reflector Bowl & Xenon Flash Tube (facing -Z into umbrella dish)
  const bowlZ = L.strobeZ - L.strobeD * 0.5;
  const bowlGeo = makeLatheProfile([
    [0, 0], [0.046, 0], [0.068, 0.056], [0.062, 0.060], [0.040, 0.010], [0, 0.010]
  ], lodSeg(14, 10));
  const flashBowl = markNamedPart(makeMesh('strobe_flash_bowl', bowlGeo, matMetal));
  flashBowl.rotation.x = -Math.PI * 0.5;
  flashBowl.position.set(0, L.strobeY, bowlZ + 0.008);
  lampHeadOffset.add(flashBowl);
  bowlGeo.dispose();

  const flashTube = markNamedPart(makeMesh('strobe_xenon_ring', new THREE.TorusGeometry(0.032, 0.0075, 8, 16), matFlashGlow, false));
  flashTube.position.set(0, L.strobeY, bowlZ - 0.018);
  lampHeadOffset.add(flashTube);

  const modelBulbGeo = makeLatheProfile([
    [0, 0], [0.012, 0.008], [0.017, 0.024], [0.013, 0.038], [0, 0.042]
  ], lodSeg(10, 8));
  const modelBulb = makeMesh('strobe_modeling_bulb', modelBulbGeo, matFlashGlow, false);
  modelBulb.rotation.x = -Math.PI * 0.5;
  modelBulb.position.set(0, L.strobeY, bowlZ - 0.004);
  lampHeadOffset.add(modelBulb);
  modelBulbGeo.dispose();

  // ---- 4. Hero Parabolic Umbrella Reflector Canopy, Shaft & Ribs ----
  const shaftLen = Math.abs(L.zApex) + 0.14;
  const shaftGeo = makeLatheProfile([
    [0, 0], [L.rShaft, 0], [L.rShaft, shaftLen], [0, shaftLen]
  ], lodSeg(10, 8));
  const umbrellaShaft = markNamedPart(makeMesh('umbrella_central_shaft', shaftGeo, matMetal));
  umbrellaShaft.rotation.x = -Math.PI * 0.5;
  umbrellaShaft.position.set(0, L.shaftY, 0.095);
  lampHeadOffset.add(umbrellaShaft);
  shaftGeo.dispose();

  const shaftEndGeo = makeLatheProfile([
    [0, 0], [0.011, 0], [0.011, 0.020], [0, 0.024]
  ], lodSeg(10, 8));
  const shaftStopper = makeMesh('umbrella_shaft_stopper', shaftEndGeo, matRubber);
  shaftStopper.rotation.x = Math.PI * 0.5;
  shaftStopper.position.set(0, L.shaftY, 0.092);
  lampHeadOffset.add(shaftStopper);

  const apexFinial = makeMesh('umbrella_apex_finial', shaftEndGeo, matBrass);
  apexFinial.rotation.x = -Math.PI * 0.5;
  apexFinial.position.set(0, L.shaftY, L.zApex - 0.016);
  lampHeadOffset.add(apexFinial);
  shaftEndGeo.dispose();

  const runnerGeo = makeLatheProfile([
    [0, -0.018], [0.018, -0.018], [0.022, 0], [0.018, 0.018], [0, 0.018]
  ], lodSeg(10, 8));
  const runnerZ = L.zRim - L.canopyDepth * 0.24;
  const runnerCollar = markNamedPart(makeMesh('umbrella_runner_collar', runnerGeo, matBody));
  runnerCollar.rotation.x = -Math.PI * 0.5;
  runnerCollar.position.set(0, L.shaftY, runnerZ);
  lampHeadOffset.add(runnerCollar);
  runnerGeo.dispose();

  // Parabolic 8-panel faceted outer shell + inset inner metallic reflector dish
  const ribCount = 8;
  const outerPts = [];
  const steps = 6;
  const wallT = 0.014;
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const rr = u * L.rCanopy;
    const yy = L.canopyDepth * (1 - u * u);
    outerPts.push([rr, yy]);
  }
  outerPts.push([L.rCanopy, -wallT * 0.5]);
  for (let i = steps; i >= 0; i--) {
    const u = i / steps;
    const rr = Math.max(0, u * (L.rCanopy - wallT));
    const yy = Math.max(-wallT * 0.5, L.canopyDepth * (1 - u * u) - wallT);
    outerPts.push([rr, yy]);
  }
  const outerCanopyGeo = makeLatheProfile(outerPts, ribCount, null, 28);
  const outerCanopy = markNamedPart(makeMesh('umbrella_outer_canopy', outerCanopyGeo, matCanopyOuter));
  outerCanopy.rotation.x = -Math.PI * 0.5;
  outerCanopy.position.set(0, L.shaftY, L.zRim);
  lampHeadOffset.add(outerCanopy);
  outerCanopyGeo.dispose();

  const innerPts = [];
  const innerOffset = 0.016;
  const rInner = L.rCanopy - 0.018;
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const rr = u * rInner;
    const yy = L.canopyDepth * (1 - u * u) - innerOffset;
    innerPts.push([rr, yy]);
  }
  for (let i = steps; i >= 0; i--) {
    const u = i / steps;
    const rr = u * rInner;
    const yy = L.canopyDepth * (1 - u * u) - innerOffset - 0.007;
    innerPts.push([rr, yy]);
  }
  const innerDishGeo = makeLatheProfile(innerPts, ribCount, null, 28);
  const innerDish = markNamedPart(makeMesh('umbrella_inner_reflector', innerDishGeo, matReflector));
  innerDish.rotation.x = -Math.PI * 0.5;
  innerDish.position.set(0, L.shaftY, L.zRim);
  lampHeadOffset.add(innerDish);
  innerDishGeo.dispose();

  // 8 Interior Stretcher Ribs + Rim Tip Caps
  const tipCapGeo = new THREE.SphereGeometry(0.012, 8, 6);
  for (let i = 0; i < ribCount; i++) {
    const ang = (i / ribCount) * Math.PI * 2;
    const cx = Math.cos(ang);
    const cy = Math.sin(ang);

    const midU = 0.54;
    const ribMidX = cx * rInner * midU;
    const ribMidY = L.shaftY + cy * rInner * midU;
    const ribMidZ = L.zRim - (L.canopyDepth * (1 - midU * midU) - innerOffset - 0.008);

    makeStrutBetween(
      `umbrella_stretcher_rib_${i + 1}`,
      [cx * 0.014, L.shaftY + cy * 0.014, runnerZ],
      [ribMidX, ribMidY, ribMidZ],
      0.0042,
      matMetal,
      { embed: 0.010, radialSeg: 6, parent: lampHeadOffset }
    );

    const tipX = cx * L.rCanopy;
    const tipY = L.shaftY + cy * L.rCanopy;
    const tipCap = makeMesh(`umbrella_rim_tip_${i + 1}`, tipCapGeo, matBrass);
    tipCap.position.set(tipX, tipY, L.zRim + 0.004);
    lampHeadOffset.add(tipCap);
  }
  tipCapGeo.dispose();

  // Optional Front Translucent Diffuser Scrim + Elastic Rim Band
  if (hasDiffuserScrim) {
    const scrimRimGeo = makeLatheProfile([
      [L.rCanopy - 0.014, -0.010],
      [L.rCanopy + 0.012, -0.010],
      [L.rCanopy + 0.012, 0.016],
      [L.rCanopy - 0.014, 0.016],
      [L.rCanopy - 0.014, -0.010]
    ], ribCount, null, 28);
    const scrimRim = markNamedPart(makeMesh('diffuser_elastic_rim', scrimRimGeo, matRubber));
    scrimRim.rotation.x = -Math.PI * 0.5;
    scrimRim.position.set(0, L.shaftY, L.zRim + 0.008);
    lampHeadOffset.add(scrimRim);
    scrimRimGeo.dispose();

    const scrimGeo = makeLatheProfile([
      [0, 0.010], [L.rCanopy * 0.5, 0.006], [L.rCanopy - 0.008, 0],
      [L.rCanopy - 0.008, -0.008], [L.rCanopy * 0.5, -0.002], [0, 0.002]
    ], ribCount, null, 28);
    const scrimMesh = markNamedPart(makeMesh('diffuser_front_scrim', scrimGeo, matDiffuser, false));
    scrimMesh.rotation.x = Math.PI * 0.5;
    scrimMesh.position.set(0, L.shaftY, L.zRim + 0.018);
    lampHeadOffset.add(scrimMesh);
    scrimGeo.dispose();
  }

  // ---- 5. Sockets & Analytical Colliders ----
  addSocket('light_emit_socket', lampHeadOffset, [0, L.shaftY, L.zRim + 0.03], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', lampHeadOffset, [0, L.strobeY + L.strobeH * 0.5 + 0.044, L.strobeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.packX, 0, L.packZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(standGroup, {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lampHeadOffset, {
    name: 'col_umbrella_head',
    type: 'box',
    parentNode: lampHeadOffset,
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
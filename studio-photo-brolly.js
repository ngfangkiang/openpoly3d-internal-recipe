// Asset: studio_photo_brolly | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Studio photography parabolic umbrella light with telescopic tripod, monolight strobe, tilt yoke, and counterweight pack.

export const meta = {
  id: 'studio_photo_brolly',
  name: 'Studio Photo Brolly',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'studio_lighting', 'adjustable_tilt', 'customizable_colorway'],
  sceneTags: ['studio', 'photography', 'brolly', 'umbrella', 'strobe', 'lighting', 'lamp', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top cold-shoe accessory mount above the strobe monolight housing',
    slot_1: 'Strobe flash tube emitter anchor for volumetric light cones or flash VFX',
    slot_2: 'Floor space beside tripod base for spare light modifiers or power packs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_silver',
      options: ['studio_silver', 'warm_gold', 'translucent_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.35,
      max: 2.35,
      step: 0.10
    },
    brollyDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasSandbagAndBattery: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAngle: {
      type: 'number',
      group: 'state',
      default: 12,
      min: -25,
      max: 35,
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
      label: 'Silver Bounce Studio Brolly',
      values: {
        colorway: 'studio_silver',
        accentColor: '',
        standHeight: 1.85,
        brollyDiameter: 1.05,
        hasSandbagAndBattery: true,
        tiltAngle: 12,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Shoot-Through Brolly',
      values: {
        colorway: 'translucent_white',
        accentColor: '',
        standHeight: 1.35,
        brollyDiameter: 0.75,
        hasSandbagAndBattery: false,
        tiltAngle: 0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Warm Gold Parabolic',
      values: {
        colorway: 'warm_gold',
        accentColor: '',
        standHeight: 2.35,
        brollyDiameter: 1.35,
        hasSandbagAndBattery: true,
        tiltAngle: 18,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Active Strobe Night Shoot',
      values: {
        colorway: 'studio_silver',
        accentColor: '#00E5FF',
        standHeight: 1.90,
        brollyDiameter: 1.10,
        hasSandbagAndBattery: true,
        tiltAngle: 15,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Low-Angle Wide Gold Fill',
      values: {
        colorway: 'warm_gold',
        accentColor: '#FF9E2C',
        standHeight: 1.65,
        brollyDiameter: 1.25,
        hasSandbagAndBattery: false,
        tiltAngle: -15,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'studio_softbox_light',
    'cinema_tripod_camera',
    'seamless_backdrop_stand',
    'collapsible_light_reflector'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_silver', 'warm_gold', 'translucent_white'], 'studio_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.35, 2.35, 1.85);
  const brollyDiameter = clamp(options.brollyDiameter, 0.75, 1.35, 1.05);
  const hasSandbagAndBattery = options.hasSandbagAndBattery !== undefined ? Boolean(options.hasSandbagAndBattery) : true;
  const tiltAngle = clamp(options.tiltAngle, -25, 35, 12);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, standHeight, brollyDiameter, hasSandbagAndBattery, tiltAngle, nightMode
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
      canopyInner: '#DCE5F0',
      standDark: '#303640',
      metalBright: '#B8C4D0',
      strobeBody: '#38404B',
      accent: '#FF7A29',
      sandbag: '#4A5058',
      flashCore: '#FFF7E8',
      innerMetalness: 0.56,
      innerRoughness: 0.24
    },
    warm_gold: {
      canopyOuter: '#2B2E36',
      canopyInner: '#E8B84E',
      standDark: '#383432',
      metalBright: '#D4A24C',
      strobeBody: '#3E3A38',
      accent: '#D9434E',
      sandbag: '#5A4A3A',
      flashCore: '#FFBE55',
      innerMetalness: 0.58,
      innerRoughness: 0.22
    },
    translucent_white: {
      canopyOuter: '#EDF2F7',
      canopyInner: '#FFFBF2',
      standDark: '#444C58',
      metalBright: '#C6D0DC',
      strobeBody: '#4C5664',
      accent: '#00C8E6',
      sandbag: '#525A66',
      flashCore: '#F4FAFF',
      innerMetalness: 0.04,
      innerRoughness: 0.54
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_silver;
  const accentHex = resolveHex(accentColor, pal.accent);
  const flashHex = resolveHex(accentColor, pal.flashCore);

  const rBrolly = brollyDiameter * 0.5;
  const canopyDepth = brollyDiameter * 0.28;
  const rLegSpread = clamp(0.36 + (standHeight - 1.35) * 0.13, 0.36, 0.50, 0.42);
  const hubLowY = 0.22;
  const hubTopY = 0.52;
  const headY = standHeight - 0.16;
  const tier1Y = hubTopY + (headY - hubTopY) * 0.36;
  const tier2Y = hubTopY + (headY - hubTopY) * 0.72;
  const rColBot = 0.022;
  const rColMid = 0.017;
  const rColTop = 0.013;
  const rFoot = 0.026;
  const rShaft = 0.0065;
  const strobeW = 0.145;
  const strobeH = 0.138;
  const strobeD = 0.215;
  const strobeCenterY = 0.125;
  const strobeCenterZ = 0.035;
  const shaftOffsetY = 0.062;
  const brollyRimZ = -0.14 - brollyDiameter * 0.06;
  const brollyApexZ = brollyRimZ - canopyDepth;
  const tiltRad = (tiltAngle * Math.PI) / 180;
  const smoothness = roleProfile ? roleProfile.smoothness : 2.35;

  const L = strictLayout({
    standHeight, brollyDiameter, rBrolly, canopyDepth, rLegSpread,
    hubLowY, hubTopY, headY, tier1Y, tier2Y,
    rColBot, rColMid, rColTop, rFoot, rShaft,
    strobeW, strobeH, strobeD, strobeCenterY, strobeCenterZ,
    shaftOffsetY, brollyRimZ, brollyApexZ, tiltRad, smoothness,
    hasSandbagAndBattery
  });

  const matCanopyOuter = makeMat('mat_brolly_outer', 'cloth_accent', {
    color: pal.canopyOuter,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matCanopyInner = makeMat('mat_brolly_inner', 'primary_surface', {
    color: pal.canopyInner,
    roughness: pal.innerRoughness,
    metalness: pal.innerMetalness,
    hdrMetalness: colorway === 'translucent_white' ? 0.06 : 0.88
  });
  const matStandDark = makeMat('mat_stand_dark', 'secondary_trim', {
    color: pal.standDark,
    roughness: 0.44,
    metalness: 0.48,
    hdrMetalness: 0.78
  });
  const matMetalBright = makeMat('mat_metal_bright', 'metal_hardware', {
    color: pal.metalBright,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matStrobeBody = makeMat('mat_strobe_body', 'primary_surface', {
    color: pal.strobeBody,
    roughness: 0.42,
    metalness: 0.36,
    hdrMetalness: 0.65,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_studio_rubber', 'secondary_trim', {
    color: '#20242A',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matAccent = makeMat('mat_studio_accent', 'secondary_trim', {
    color: accentHex,
    roughness: 0.36,
    metalness: 0.14
  });
  const matSandbag = makeMat('mat_sandbag_canvas', 'cloth_accent', {
    color: pal.sandbag,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matFlashCore = makeMat('mat_strobe_flash', 'emissive_core', {
    color: flashHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: flashHex,
    emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: flashHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: flashHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matReadyLed = makeMat('mat_ready_led', 'emissive_core', {
    color: '#3FB950',
    roughness: 0.14,
    metalness: 0.10,
    emissive: '#3FB950',
    emissiveIntensity: nightMode ? 1.40 : 0.25,
    dayEmissive: '#3FB950',
    dayEmissiveIntensity: 0.25,
    nightEmissive: '#3FB950',
    nightEmissiveIntensity: 1.40
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_silver;
    const aHex = rHex(applied.accentColor, p.accent);
    const fHex = rHex(applied.accentColor, p.flashCore);
    if (matByName.mat_brolly_outer) matByName.mat_brolly_outer.color.set(p.canopyOuter);
    if (matByName.mat_brolly_inner) {
      matByName.mat_brolly_inner.color.set(p.canopyInner);
      setBasePbr(matByName.mat_brolly_inner, {
        roughness: p.innerRoughness,
        metalness: p.innerMetalness,
        hdrMetalness: applied.colorway === 'translucent_white' ? 0.06 : 0.88
      });
    }
    if (matByName.mat_stand_dark) matByName.mat_stand_dark.color.set(p.standDark);
    if (matByName.mat_metal_bright) matByName.mat_metal_bright.color.set(p.metalBright);
    if (matByName.mat_strobe_body) matByName.mat_strobe_body.color.set(p.strobeBody);
    if (matByName.mat_studio_accent) matByName.mat_studio_accent.color.set(aHex);
    if (matByName.mat_sandbag_canvas) matByName.mat_sandbag_canvas.color.set(p.sandbag);
    if (matByName.mat_strobe_flash) {
      matByName.mat_strobe_flash.color.set(fHex);
      setDayEmissive(matByName.mat_strobe_flash, fHex, 0.28);
      setNightEmissive(matByName.mat_strobe_flash, fHex, 1.85);
    }
    if (matByName.mat_ready_led) {
      setDayEmissive(matByName.mat_ready_led, '#3FB950', 0.25);
      setNightEmissive(matByName.mat_ready_led, '#3FB950', 1.40);
    }
  });

  // --- 1. Telescopic Tripod Stand ---
  const standGroup = markNamedPart(makeGroup('tripod_stand'));
  animGroup.add(standGroup);

  const legAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.94, 0.016], [L.rFoot * 0.72, 0.036], [0, 0.036]
  ], lodSeg(12, 8));

  for (let i = 0; i < legAngles.length; i++) {
    const ang = legAngles[i];
    const dirX = Math.sin(ang);
    const dirZ = Math.cos(ang);
    const fx = dirX * L.rLegSpread;
    const fz = dirZ * L.rLegSpread;

    const foot = makeMesh(`tripod_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    standGroup.add(foot);

    const topAttach = [dirX * 0.034, L.hubTopY, dirZ * 0.034];
    const botAttach = [fx, 0.026, fz];
    makeStrutBetween(`tripod_leg_${i + 1}`, botAttach, topAttach, [0.012, 0.014], matStandDark, {
      embedA: 0.010, embedB: 0.016, radialSeg: lodSeg(10, 6), parent: standGroup
    });

    const midFrac = 0.56;
    const legMid = [
      botAttach[0] + (topAttach[0] - botAttach[0]) * midFrac,
      botAttach[1] + (topAttach[1] - botAttach[1]) * midFrac,
      botAttach[2] + (topAttach[2] - botAttach[2]) * midFrac
    ];
    const lowAttach = [dirX * 0.030, L.hubLowY, dirZ * 0.030];
    makeStrutBetween(`tripod_spreader_${i + 1}`, lowAttach, legMid, [0.0085, 0.0085], matMetalBright, {
      embedA: 0.012, embedB: 0.010, radialSeg: lodSeg(8, 6), parent: standGroup
    });
  }
  footGeo.dispose();

  const spiderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028], [0.038, -0.028], [0.044, -0.014], [0.044, 0.014], [0.036, 0.028], [0, 0.028]
  ], lodSeg(14, 10)));
  const lowHub = markNamedPart(makeMesh('tripod_lower_hub', spiderGeo, matStandDark));
  lowHub.position.set(0, L.hubLowY, 0);
  standGroup.add(lowHub);
  const topHub = markNamedPart(makeMesh('tripod_upper_hub', spiderGeo, matStandDark));
  topHub.position.set(0, L.hubTopY, 0);
  standGroup.add(topHub);
  spiderGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, 0.024, 0.024, 0.007, 1, L.smoothness));
  const lowHubKnob = makeMesh('tripod_hub_knob', knobGeo, matAccent);
  lowHubKnob.position.set(0.046, L.hubLowY, 0.018);
  standGroup.add(lowHubKnob);

  const colBotGeo = makeLatheProfile([
    [0, L.hubLowY - 0.036], [L.rColBot, L.hubLowY - 0.036], [L.rColBot, L.tier1Y], [0, L.tier1Y]
  ], lodSeg(14, 10));
  const colBot = markNamedPart(makeMesh('stand_column_lower', colBotGeo, matStandDark));
  standGroup.add(colBot);
  colBotGeo.dispose();

  const colMidGeo = makeLatheProfile([
    [0, L.tier1Y - 0.02], [L.rColMid, L.tier1Y - 0.02], [L.rColMid, L.tier2Y], [0, L.tier2Y]
  ], lodSeg(14, 10));
  const colMid = makeMesh('stand_column_mid', colMidGeo, matStandDark);
  standGroup.add(colMid);
  colMidGeo.dispose();

  const colTopGeo = makeLatheProfile([
    [0, L.tier2Y - 0.02], [L.rColTop, L.tier2Y - 0.02], [L.rColTop, L.headY - 0.015], [0, L.headY - 0.015]
  ], lodSeg(12, 8));
  const colTop = makeMesh('stand_column_upper', colTopGeo, matMetalBright);
  standGroup.add(colTop);
  colTopGeo.dispose();

  const spigotGeo = makeLatheProfile([
    [0, L.headY - 0.024], [0.011, L.headY - 0.024], [0.011, L.headY + 0.024], [0.0085, L.headY + 0.028], [0, L.headY + 0.028]
  ], lodSeg(12, 8));
  const spigot = makeMesh('stand_top_spigot', spigotGeo, matMetalBright);
  standGroup.add(spigot);
  spigotGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028], [0.027, -0.028], [0.031, -0.016], [0.031, 0.016], [0.025, 0.028], [0, 0.028]
  ], lodSeg(14, 10)));
  for (const [ci, cy] of [[1, L.tier1Y], [2, L.tier2Y]]) {
    const collar = makeMesh(`stand_lock_collar_${ci}`, collarGeo, matRubber);
    collar.position.set(0, cy, 0);
    standGroup.add(collar);
    const lever = makeMesh(`stand_lock_knob_${ci}`, knobGeo, matAccent);
    lever.position.set(0.034, cy, 0);
    standGroup.add(lever);
  }
  collarGeo.dispose();
  knobGeo.dispose();

  // --- 2. Optional Counterweight Sandbag & Studio Power Pack ---
  if (L.hasSandbagAndBattery) {
    const rearLegMidZ = -(L.rLegSpread * 0.44);
    const rearLegMidY = 0.026 + (L.hubTopY - 0.026) * 0.46;

    const pouchGeo = makeSmoothBlob(0.088, {
      wSeg: 12, hSeg: 10, amp: 0.09, freq: 2.6, scaleX: 0.85, scaleY: 0.92, scaleZ: 1.25, seed: 19
    });
    for (const [si, sx] of [[1, -0.078], [2, 0.078]]) {
      const pouch = makeMesh(`sandbag_pouch_${si}`, pouchGeo, matSandbag);
      pouch.position.set(sx, rearLegMidY - 0.022, rearLegMidZ);
      pouch.rotation.z = sx > 0 ? -0.22 : 0.22;
      standGroup.add(pouch);
    }
    pouchGeo.dispose();

    const saddleGeo = makeRoundedBox(0.145, 0.026, 0.14, 0.010, 2, L.smoothness);
    const saddle = markNamedPart(makeMesh('sandbag_saddle', saddleGeo, matSandbag));
    saddle.position.set(0, rearLegMidY + 0.014, rearLegMidZ);
    standGroup.add(saddle);
    saddleGeo.dispose();

    const bagHandleGeo = makeTaperedTube([
      [-0.035, rearLegMidY + 0.022, rearLegMidZ],
      [-0.024, rearLegMidY + 0.064, rearLegMidZ],
      [0.024, rearLegMidY + 0.064, rearLegMidZ],
      [0.035, rearLegMidY + 0.022, rearLegMidZ]
    ], 0.0085, { tubularSeg: 10, radialSeg: 6, profile: 'strap', aspect: 0.55 });
    standGroup.add(makeMesh('sandbag_handle', bagHandleGeo, matRubber));
    bagHandleGeo.dispose();

    const packX = 0.25;
    const packZ = -0.21;
    const packW = 0.21;
    const packH = 0.155;
    const packD = 0.145;
    const packFootH = 0.016;
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(packW, packH, packD, 0.018, 2, L.smoothness));
    const packBody = markNamedPart(makeMesh('power_pack_box', packGeo, matStrobeBody));
    packBody.position.set(packX, packFootH + packH * 0.5, packZ);
    packBody.rotation.y = -0.35;
    standGroup.add(packBody);
    packGeo.dispose();

    const pFootGeo = makeLatheProfile([[0, 0], [0.016, 0], [0.014, packFootH + 0.006], [0, packFootH + 0.006]], 8);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pf = makeMesh(`power_pack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pFootGeo, matRubber);
        const rx = sx * (packW * 0.36);
        const rz = sz * (packD * 0.34);
        const c = Math.cos(-0.35);
        const s = Math.sin(-0.35);
        pf.position.set(packX + rx * c + rz * s, 0, packZ - rx * s + rz * c);
        standGroup.add(pf);
      }
    }
    pFootGeo.dispose();

    const packHandleGeo = makeTaperedTube([
      [-0.062, packH * 0.46, 0],
      [-0.050, packH * 0.46 + 0.042, 0],
      [0.050, packH * 0.46 + 0.042, 0],
      [0.062, packH * 0.46, 0]
    ], 0.009, { tubularSeg: 10, radialSeg: 8 });
    const packHandle = makeMesh('power_pack_handle', packHandleGeo, matMetalBright);
    packBody.add(packHandle);
    packHandleGeo.dispose();

    const packFaceDecal = makeCanvasDecal('mat_power_pack_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181E26';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#4B5869';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('500Ws PRO', w * 0.5, h * 0.48, w - 28);
      ctx2d.fillStyle = '#3FB950';
      ctx2d.fillRect(28, h * 0.66, (w - 56) * 0.78, 12);
    }, { width: 256, height: 128, transparent: false, roughness: 0.22, metalness: 0.12 });
    mountSurfaceDecal('power_pack_display', packBody, packFaceDecal, [packW * 0.68, packH * 0.46], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: packBody
    });

    const cablePts = [
      [packX - 0.05, packFootH + packH - 0.01, packZ + 0.02],
      [packX * 0.55, packFootH + packH + 0.08, packZ * 0.65],
      [0.026, L.hubLowY + 0.04, -0.022],
      [0.024, L.hubTopY, -0.020],
      [0.020, L.tier1Y, -0.018],
      [0.016, L.tier2Y, -0.016],
      [0.018, L.headY - 0.01, 0.008]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.0062, { tubularSeg: 24, radialSeg: 7 });
    standGroup.add(makeMesh('power_pack_cable', cableGeo, matRubber));
    cableGeo.dispose();
  }

  // --- 3. Articulated Tilt Head, Monolight Strobe & Umbrella Bracket ---
  const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', animGroup, [0, L.headY, 0], {
    role: 'head_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] }
  }));
  const headTiltOffset = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.088, 0.072, 0.012, 2, L.smoothness));
  const yokeMesh = markNamedPart(makeMesh('tilt_yoke_bracket', yokeGeo, matStandDark));
  yokeMesh.position.set(0, 0.028, 0);
  headTiltOffset.add(yokeMesh);
  yokeGeo.dispose();

  const ratchetStemGeo = makeLatheProfile([[0, 0], [0.012, 0], [0.012, 0.042], [0, 0.042]], 10);
  const ratchetStem = makeMesh('tilt_ratchet_stem', ratchetStemGeo, matMetalBright);
  ratchetStem.rotation.z = -Math.PI * 0.5;
  ratchetStem.position.set(0.026, 0.028, 0);
  headTiltOffset.add(ratchetStem);
  ratchetStemGeo.dispose();

  const ratchetGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.115, 0.028, 0.009, 2, L.smoothness));
  const ratchetGrip = markNamedPart(makeMesh('tilt_ratchet_handle', ratchetGripGeo, matAccent));
  ratchetGrip.position.set(0.066, -0.012, 0.014);
  ratchetGrip.rotation.x = 0.25;
  headTiltOffset.add(ratchetGrip);
  ratchetGripGeo.dispose();

  const brollyClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.036, 0.088, 0.009, 1, L.smoothness));
  const brollyClamp = makeMesh('brolly_shaft_clamp', brollyClampGeo, matMetalBright);
  brollyClamp.position.set(0, L.shaftOffsetY, -0.004);
  headTiltOffset.add(brollyClamp);
  brollyClampGeo.dispose();

  const strobeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strobeW, L.strobeH, L.strobeD, 0.026, 2, L.smoothness));
  const strobeBody = markNamedPart(makeMesh('strobe_monolight_body', strobeGeo, matStrobeBody));
  strobeBody.position.set(0, L.strobeCenterY, L.strobeCenterZ);
  headTiltOffset.add(strobeBody);
  strobeGeo.dispose();

  const finGeo = makeRoundedBox(0.010, 0.016, L.strobeD * 0.56, 0.003, 1, 2.8);
  for (const sx of [-1, 1]) {
    for (let fi = -1; fi <= 1; fi++) {
      const fin = makeMesh(`strobe_vent_fin_${sx > 0 ? 'l' : 'r'}_${fi + 2}`, finGeo, matStandDark);
      fin.position.set(sx * (L.strobeW * 0.5 + 0.002), L.strobeCenterY + fi * 0.026, L.strobeCenterZ + 0.012);
      headTiltOffset.add(fin);
    }
  }
  finGeo.dispose();

  const topHandleGeo = makeTaperedTube([
    [0, L.strobeCenterY + L.strobeH * 0.45, L.strobeCenterZ - 0.058],
    [0, L.strobeCenterY + L.strobeH * 0.45 + 0.044, L.strobeCenterZ - 0.044],
    [0, L.strobeCenterY + L.strobeH * 0.45 + 0.044, L.strobeCenterZ + 0.044],
    [0, L.strobeCenterY + L.strobeH * 0.45, L.strobeCenterZ + 0.058]
  ], 0.010, { tubularSeg: 12, radialSeg: 8 });
  headTiltOffset.add(makeMesh('strobe_top_handle', topHandleGeo, matRubber));
  topHandleGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.strobeW * 0.80, L.strobeH * 0.76, 0.022, 0.012, 0.010, 0.004, { upAxis: '+z' });
  const rearPanel = makeMesh('strobe_rear_panel', rearPanelGeo, matStandDark);
  rearPanel.position.set(0, L.strobeCenterY, L.strobeCenterZ + L.strobeD * 0.5 + 0.003);
  headTiltOffset.add(rearPanel);
  rearPanelGeo.dispose();

  const matLcdDecal = makeCanvasDecal('mat_strobe_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B425B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#5CE1FF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('6.0', 22, 66, 110);
    ctx2d.fillStyle = '#FFAE42';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('5600K', w - 20, 56, 110);
    ctx2d.fillStyle = '#9FB6CC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CH 01  TTL', 22, h - 22, w - 44);
  }, {
    width: 256,
    height: 128,
    transparent: false,
    roughness: 0.16,
    metalness: 0.08,
    dayEmissive: '#38B6FF',
    dayEmissiveIntensity: 0.22,
    nightEmissive: '#5CE1FF',
    nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('strobe_lcd_screen', rearPanel, matLcdDecal, [L.strobeW * 0.56, L.strobeH * 0.36], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010,
    surfaceOffset: 0.0035,
    offsetUV: [0, 0.014],
    parent: headTiltOffset
  });

  const dialGeo = makeLatheProfile([[0, 0], [0.014, 0], [0.013, 0.016], [0, 0.016]], 10);
  const dialMesh = makeMesh('strobe_power_dial', dialGeo, matAccent);
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(0.026, L.strobeCenterY - 0.030, L.strobeCenterZ + L.strobeD * 0.5 + 0.005);
  headTiltOffset.add(dialMesh);
  dialGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0075, 8, 6);
  const readyLed = makeMesh('strobe_ready_led', ledGeo, matReadyLed, false);
  readyLed.position.set(-0.028, L.strobeCenterY - 0.030, L.strobeCenterZ + L.strobeD * 0.5 + 0.008);
  headTiltOffset.add(readyLed);
  ledGeo.dispose();

  const reflectorGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.056, 0], [0.074, 0.062], [0.068, 0.062], [0.050, 0.008], [0, 0.008]
  ], lodSeg(16, 12)));
  const reflectorMesh = markNamedPart(makeMesh('strobe_front_reflector', reflectorGeo, matMetalBright));
  reflectorMesh.rotation.x = -Math.PI * 0.5;
  reflectorMesh.position.set(0, L.strobeCenterY, L.strobeCenterZ - L.strobeD * 0.5 + 0.008);
  headTiltOffset.add(reflectorMesh);
  reflectorGeo.dispose();

  // --- 4. Core Pivot (Flash Tube & Modeling Lamp) ---
  const flashZ = L.strobeCenterZ - L.strobeD * 0.5 - 0.026;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headTiltOffset, [0, L.strobeCenterY, flashZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));

  const flashRingGeo = new THREE.TorusGeometry(0.034, 0.0078, 8, lodSeg(18, 12));
  const flashRing = markNamedPart(makeMesh('strobe_flash_tube', flashRingGeo, matFlashCore, false));
  corePivot.add(flashRing);
  flashRingGeo.dispose();

  const bulbGeo = makeLatheProfile([
    [0, -0.012], [0.014, -0.012], [0.018, 0.006], [0.013, 0.024], [0, 0.030]
  ], lodSeg(12, 8));
  const bulbMesh = makeMesh('strobe_modeling_bulb', bulbGeo, matFlashCore, false);
  bulbMesh.rotation.x = -Math.PI * 0.5;
  bulbMesh.position.set(0, 0, 0.014);
  corePivot.add(bulbMesh);
  bulbGeo.dispose();

  // --- 5. Parabolic 8-Gore Photo Brolly Canopy, Ribs & Central Shaft ---
  const brollyGroup = markNamedPart(makeGroup('brolly_canopy_assembly'));
  brollyGroup.position.set(0, L.strobeCenterY - 0.022, 0);
  headTiltOffset.add(brollyGroup);

  const goreCount = 8;
  const profileSteps = 7;
  const outerWallT = 0.008;
  const linerGap = 0.010;
  const linerT = 0.007;

  const evalParabolaY = (frac) => L.canopyDepth * Math.pow(frac, 1.82);

  const outerPairs = [[0, 0]];
  for (let s = 1; s <= profileSteps; s++) {
    const f = s / profileSteps;
    outerPairs.push([L.rBrolly * f, evalParabolaY(f)]);
  }
  for (let s = profileSteps; s >= 1; s--) {
    const f = s / profileSteps;
    outerPairs.push([Math.max(0.004, L.rBrolly * f - outerWallT), evalParabolaY(f) + outerWallT * 0.85]);
  }
  outerPairs.push([0, outerWallT]);

  const outerCanopyGeo = makeLatheProfile(outerPairs, goreCount, null, 28);
  const outerCanopy = markNamedPart(makeMesh('brolly_outer_canopy', outerCanopyGeo, matCanopyOuter));
  outerCanopy.rotation.x = Math.PI * 0.5;
  outerCanopy.position.set(0, 0, L.brollyApexZ);
  brollyGroup.add(outerCanopy);
  outerCanopyGeo.dispose();

  const rInnerMax = L.rBrolly - outerWallT - linerGap;
  const innerPairs = [[0, outerWallT + linerGap]];
  for (let s = 1; s <= profileSteps; s++) {
    const f = s / profileSteps;
    innerPairs.push([rInnerMax * f, evalParabolaY(f) + outerWallT + linerGap]);
  }
  for (let s = profileSteps; s >= 1; s--) {
    const f = s / profileSteps;
    innerPairs.push([Math.max(0.004, rInnerMax * f - linerT), evalParabolaY(f) + outerWallT + linerGap + linerT]);
  }
  innerPairs.push([0, outerWallT + linerGap + linerT]);

  const innerLinerGeo = makeLatheProfile(innerPairs, goreCount, null, 28);
  const innerLiner = markNamedPart(makeMesh('brolly_inner_reflector', innerLinerGeo, matCanopyInner));
  innerLiner.rotation.x = Math.PI * 0.5;
  innerLiner.position.set(0, 0, L.brollyApexZ);
  brollyGroup.add(innerLiner);
  innerLinerGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.056], [0.008, -0.056], [0.015, -0.032], [0.026, -0.006], [0.026, 0.012], [0, 0.012]
  ], 10));
  const finialMesh = makeMesh('brolly_apex_finial', finialGeo, matMetalBright);
  finialMesh.rotation.x = Math.PI * 0.5;
  finialMesh.position.set(0, 0, L.brollyApexZ + 0.004);
  brollyGroup.add(finialMesh);
  finialGeo.dispose();

  const shaftEndZ = 0.14;
  const shaftStartZ = L.brollyApexZ + 0.012;
  const shaftLen = shaftEndZ - shaftStartZ;
  const shaftGeo = makeLatheProfile([
    [0, 0], [L.rShaft, 0], [L.rShaft, shaftLen], [0, shaftLen]
  ], 10);
  const shaftMesh = markNamedPart(makeMesh('brolly_center_shaft', shaftGeo, matMetalBright));
  shaftMesh.rotation.x = Math.PI * 0.5;
  shaftMesh.position.set(0, 0, shaftStartZ);
  brollyGroup.add(shaftMesh);
  shaftGeo.dispose();

  const runnerZ = L.brollyApexZ + L.canopyDepth * 0.62;
  const runnerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022], [0.020, -0.022], [0.024, 0], [0.020, 0.022], [0, 0.022]
  ], 10));
  const runnerMesh = markNamedPart(makeMesh('brolly_runner_hub', runnerGeo, matStandDark));
  runnerMesh.rotation.x = Math.PI * 0.5;
  runnerMesh.position.set(0, 0, runnerZ);
  brollyGroup.add(runnerMesh);
  runnerGeo.dispose();

  const tipCapGeo = makeLatheProfile([[0, 0], [0.009, 0], [0.007, 0.022], [0, 0.024]], 8);
  const ribZOffset = L.brollyApexZ + outerWallT + linerGap + linerT + 0.004;

  for (let k = 0; k < goreCount; k++) {
    const phi = (k / goreCount) * Math.PI * 2;
    const dx = Math.sin(phi);
    const dy = Math.cos(phi);

    const ribPts = [];
    for (let s = 0; s <= 5; s++) {
      const f = s / 5;
      const rad = rInnerMax * f;
      ribPts.push([dx * rad, dy * rad, ribZOffset + evalParabolaY(f)]);
    }
    const ribGeo = makeTaperedTube(ribPts, 0.0042, { tubularSeg: 8, radialSeg: 5 });
    brollyGroup.add(makeMesh(`brolly_rib_${k + 1}`, ribGeo, matMetalBright));
    ribGeo.dispose();

    const midF = 0.54;
    const midPt = [dx * rInnerMax * midF, dy * rInnerMax * midF, ribZOffset + evalParabolaY(midF)];
    const hubPt = [dx * 0.016, dy * 0.016, runnerZ];
    makeStrutBetween(`brolly_stretcher_${k + 1}`, hubPt, midPt, 0.0036, matMetalBright, {
      embedA: 0.008, embedB: 0.008, radialSeg: 5, parent: brollyGroup
    });

    const tipCap = makeMesh(`brolly_rib_tip_${k + 1}`, tipCapGeo, matAccent);
    tipCap.position.set(dx * (L.rBrolly - 0.004), dy * (L.rBrolly - 0.004), L.brollyRimZ + 0.008);
    tipCap.rotation.z = -phi;
    brollyGroup.add(tipCap);
  }
  tipCapGeo.dispose();

  // --- 6. Sockets & Analytical Colliders ---
  addSocket('top_stack', headTiltOffset, [0, L.strobeCenterY + L.strobeH * 0.5 + 0.050, L.strobeCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', corePivot, [0, 0, -0.025], [0, Math.PI, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-0.26, 0, -0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(standGroup, {
    name: 'col_tripod_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(headTiltOffset, {
    name: 'col_brolly_head',
    type: 'box',
    parentNode: headTiltOffset,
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
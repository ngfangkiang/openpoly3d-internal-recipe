// Asset: studio_lighting_stand | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Three-stage telescoping studio Fresnel/LED lighting stand with tripod spreader, tilt yoke, articulated barn doors, and optional ballast pack.
export const meta = {
  id: 'studio_lighting_stand',
  name: 'Studio Lighting Stand',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'light_emitter', 'articulated_barn_doors', 'customizable_colorway'],
  sceneTags: ['studio', 'lighting', 'lamp', 'tripod', 'cinema', 'photography', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Cold-shoe accessory mount on top of lamp housing for wireless triggers or flags',
    slot_1: 'Front lens bezel mount for beam VFX cones, gels, or diffuser attachments',
    interior_socket: 'Tripod spreader anchor for ballast sandbags or spare battery packs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cinema_matte',
      options: ['cinema_matte', 'chrome_studio', 'amber_vintage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.55,
      max: 2.75,
      step: 0.10
    },
    hasPowerPack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.7,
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cinema Key Light',
      values: { colorway: 'cinema_matte', accentColor: '', standHeight: 2.15, hasPowerPack: true, openAmount: 0.7, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Backlight Stand',
      values: { colorway: 'chrome_studio', accentColor: '', standHeight: 1.55, hasPowerPack: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Boom Key Light',
      values: { colorway: 'cinema_matte', accentColor: '#FF9E2C', standHeight: 2.75, hasPowerPack: true, openAmount: 0.9, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Active Set Key Light',
      values: { colorway: 'cinema_matte', accentColor: '#00E5FF', standHeight: 2.25, hasPowerPack: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage Tungsten Fill',
      values: { colorway: 'amber_vintage', accentColor: '#FF9E2C', standHeight: 1.85, hasPowerPack: false, openAmount: 0.6, nightMode: true, scale: 1.0 }
    }
  },
  relatedAssets: [
    'studio_softbox_diffuser',
    'cinema_camera_tripod',
    'foldable_reflector_disc',
    'studio_sandbag_weight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cinema_matte', 'chrome_studio', 'amber_vintage'], 'cinema_matte');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.55, 2.75, 2.15);
  const hasPowerPack = options.hasPowerPack !== undefined ? Boolean(options.hasPowerPack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.7);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasPowerPack, openAmount, nightMode, scale: scaleVal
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
    cinema_matte:  { body: '#2E343D', metal: '#A8B3C0', trim: '#D4A24C', rubber: '#22262C', accent: '#D64545', emitter: '#FFF4DC' },
    chrome_studio: { body: '#454D59', metal: '#CFD8E3', trim: '#7A8696', rubber: '#282C33', accent: '#2F6FD6', emitter: '#E6F7FF' },
    amber_vintage: { body: '#4C3D34', metal: '#B8A890', trim: '#E0A84B', rubber: '#2B2420', accent: '#C93B4B', emitter: '#FFB85C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cinema_matte;
  const emitHex = resolveHex(accentColor, pal.emitter);

  const S = scaleVal;
  const totalMastH = standHeight * S;
  const tripodRadius = 0.44 * S;
  const footH = 0.036 * S;
  const rFoot = 0.034 * S;
  const rLeg = 0.015 * S;
  const lowerHubY = 0.16 * S;
  const upperHubY = 0.56 * S;
  const mastBaseBotY = 0.11 * S;
  const mastSeg1TopY = Math.min(totalMastH * 0.48, 1.08 * S);
  const mastSeg2TopY = Math.min(totalMastH * 0.76, mastSeg1TopY + (totalMastH - mastSeg1TopY) * 0.54);
  const mastTopY = totalMastH;
  const rMastBase = 0.025 * S;
  const rMastMid = 0.020 * S;
  const rMastTop = 0.015 * S;
  const yokeBaseY = mastTopY + 0.055 * S;
  const yokeHalfW = 0.185 * S;
  const yokeArmH = 0.215 * S;
  const yokeAxisY = yokeBaseY + yokeArmH;
  const headW = 0.28 * S;
  const headH = 0.25 * S;
  const headD = 0.30 * S;
  const bezelHalfW = headW * 0.47;
  const bezelHalfH = headH * 0.47;
  const rLens = headH * 0.35;
  const sm = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalMastH, tripodRadius, footH, rFoot, rLeg,
    lowerHubY, upperHubY, mastBaseBotY, mastSeg1TopY, mastSeg2TopY, mastTopY,
    rMastBase, rMastMid, rMastTop,
    yokeBaseY, yokeHalfW, yokeArmH, yokeAxisY,
    headW, headH, headD, bezelHalfW, bezelHalfH, rLens, sm,
    hasPowerPack
  });

  const matBody = makeMat('mat_stand_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.48,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_stand_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matTrim = makeMat('mat_stand_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_stand_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.36, metalness: 0.30, hdrMetalness: 0.65
  });
  const matGlass = makeMat('mat_stand_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false
  });
  const matEmitter = makeMat('mat_stand_emitter', 'emissive_core', {
    color: emitHex, roughness: 0.14, metalness: 0.08,
    emissive: emitHex, emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: emitHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emitHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matPackLed = makeMat('mat_pack_led', 'emissive_core', {
    color: '#3FB950', roughness: 0.16, metalness: 0.10,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.4 : 0.2,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.2,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.4
  });

  const matRearOled = makeCanvasDecal('mat_rear_oled', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F161F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4A5E';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('5600K', w * 0.5, h * 0.48, w - 28);
    ctx2d.fillStyle = '#FFB85C';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('DMX 01 · 100%', w * 0.5, h * 0.80, w - 28);
  }, {
    width: 256, height: 128, roughness: 0.22, metalness: 0.05, transparent: false,
    dayEmissive: '#143242', dayEmissiveIntensity: 0.25,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
  });

  const matSideBadge = makeCanvasDecal('mat_side_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LUMEN-600D', w * 0.5, h * 0.64, w - 20);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.20, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cinema_matte;
    const eHex = rHex(applied.accentColor, p.emitter);
    if (matByName.mat_stand_body) matByName.mat_stand_body.color.set(p.body);
    if (matByName.mat_stand_metal) matByName.mat_stand_metal.color.set(p.metal);
    if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_stand_accent) matByName.mat_stand_accent.color.set(p.accent);
    if (matByName.mat_stand_emitter) {
      matByName.mat_stand_emitter.color.set(eHex);
      setDayEmissive(matByName.mat_stand_emitter, eHex, 0.22);
      setNightEmissive(matByName.mat_stand_emitter, eHex, 1.85);
    }
    if (matByName.mat_rear_oled) {
      setDayEmissive(matByName.mat_rear_oled, '#143242', 0.25);
      setNightEmissive(matByName.mat_rear_oled, '#00E5FF', 1.15);
    }
    if (matByName.mat_pack_led) {
      setDayEmissive(matByName.mat_pack_led, '#3FB950', 0.2);
      setNightEmissive(matByName.mat_pack_led, '#3FB950', 1.4);
    }
  });

  // 1. Tripod Base & Spreader Assembly
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.45],
    [L.rLeg * 1.38, L.footH * 0.85], [L.rLeg * 1.15, L.footH], [0, L.footH]
  ], 14);
  const legAngles = [-Math.PI * 0.5, Math.PI / 6, (5 * Math.PI) / 6];
  const legTags = ['back', 'fl', 'fr'];

  for (let i = 0; i < 3; i++) {
    const ang = legAngles[i];
    const tag = legTags[i];
    const fx = Math.cos(ang) * L.tripodRadius;
    const fz = Math.sin(ang) * L.tripodRadius;

    const foot = makeMesh(`tripod_foot_${tag}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);

    const legTop = [Math.cos(ang) * (L.rMastBase * 1.45), L.upperHubY, Math.sin(ang) * (L.rMastBase * 1.45)];
    const legBot = [fx, L.footH * 0.65, fz];
    makeStrutBetween(`tripod_leg_${tag}`, legTop, legBot, [L.rLeg, L.rLeg * 0.92], matBody, {
      embed: 0.016 * S, radialSeg: 10, parent: animGroup
    });

    const midX = (legTop[0] + legBot[0]) * 0.52;
    const midY = (legTop[1] + legBot[1]) * 0.50;
    const midZ = (legTop[2] + legBot[2]) * 0.52;
    const strutIn = [Math.cos(ang) * (L.rMastBase * 1.35), L.lowerHubY, Math.sin(ang) * (L.rMastBase * 1.35)];
    makeStrutBetween(`tripod_spreader_${tag}`, strutIn, [midX, midY, midZ], [0.010 * S, 0.010 * S], matMetal, {
      embed: 0.014 * S, radialSeg: 8, parent: animGroup
    });
  }
  footGeo.dispose();

  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.036 * S], [L.rMastBase * 1.68, -0.036 * S], [L.rMastBase * 1.85, -0.018 * S],
    [L.rMastBase * 1.85, 0.018 * S], [L.rMastBase * 1.62, 0.036 * S], [0, 0.036 * S]
  ], 16));
  const lowerHub = markNamedPart(makeMesh('tripod_lower_hub', hubGeo, matBody));
  lowerHub.position.set(0, L.lowerHubY, 0);
  animGroup.add(lowerHub);

  const upperHub = markNamedPart(makeMesh('tripod_upper_hub', hubGeo, matBody));
  upperHub.position.set(0, L.upperHubY, 0);
  animGroup.add(upperHub);
  hubGeo.dispose();

  const knobCapGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.022 * S], [0.022 * S, 0.028 * S],
    [0.022 * S, 0.048 * S], [0.016 * S, 0.054 * S], [0, 0.054 * S]
  ], 12);
  const hubKnob = makeMesh('tripod_hub_lock_knob', knobCapGeo, matTrim);
  hubKnob.rotation.z = -Math.PI * 0.5;
  hubKnob.position.set(L.rMastBase * 1.55, L.upperHubY, 0);
  animGroup.add(hubKnob);

  // 2. Three-Stage Telescoping Center Mast & Lock Collars
  const mastBaseGeo = makeLatheProfile([
    [0, L.mastBaseBotY], [L.rMastBase * 1.12, L.mastBaseBotY], [L.rMastBase, L.mastBaseBotY + 0.02 * S],
    [L.rMastBase, L.mastSeg1TopY], [0, L.mastSeg1TopY]
  ], 16);
  const mastBase = markNamedPart(makeMesh('mast_stage_1', mastBaseGeo, matBody));
  animGroup.add(mastBase);
  mastBaseGeo.dispose();

  const mastMidGeo = makeLatheProfile([
    [0, L.mastSeg1TopY - 0.03 * S], [L.rMastMid, L.mastSeg1TopY - 0.03 * S],
    [L.rMastMid, L.mastSeg2TopY], [0, L.mastSeg2TopY]
  ], 14);
  const mastMid = markNamedPart(makeMesh('mast_stage_2', mastMidGeo, matMetal));
  animGroup.add(mastMid);
  mastMidGeo.dispose();

  const mastTopGeo = makeLatheProfile([
    [0, L.mastSeg2TopY - 0.03 * S], [L.rMastTop, L.mastSeg2TopY - 0.03 * S],
    [L.rMastTop, L.mastTopY], [L.rMastTop * 0.72, L.mastTopY + 0.01 * S],
    [L.rMastTop * 0.72, L.yokeBaseY + 0.015 * S], [0, L.yokeBaseY + 0.015 * S]
  ], 14);
  const mastTop = markNamedPart(makeMesh('mast_stage_3', mastTopGeo, matMetal));
  animGroup.add(mastTop);
  mastTopGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.032 * S], [L.rMastBase * 1.48, -0.032 * S], [L.rMastBase * 1.56, -0.016 * S],
    [L.rMastBase * 1.56, 0.018 * S], [L.rMastBase * 1.38, 0.034 * S], [0, 0.034 * S]
  ], 16));
  const collar1 = makeMesh('mast_collar_1', collarGeo, matBody);
  collar1.position.set(0, L.mastSeg1TopY, 0);
  animGroup.add(collar1);

  const collar2 = makeMesh('mast_collar_2', collarGeo, matBody);
  collar2.scale.set(0.84, 0.92, 0.84);
  collar2.position.set(0, L.mastSeg2TopY, 0);
  animGroup.add(collar2);
  collarGeo.dispose();

  const knob1 = makeMesh('mast_knob_1', knobCapGeo, matTrim);
  knob1.rotation.z = Math.PI * 0.5;
  knob1.position.set(-L.rMastBase * 1.32, L.mastSeg1TopY, 0);
  animGroup.add(knob1);

  const knob2 = makeMesh('mast_knob_2', knobCapGeo, matTrim);
  knob2.rotation.z = -Math.PI * 0.5;
  knob2.position.set(L.rMastBase * 1.12, L.mastSeg2TopY, 0);
  animGroup.add(knob2);
  knobCapGeo.dispose();

  const spigotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.026 * S], [0.028 * S, -0.026 * S], [0.032 * S, -0.012 * S],
    [0.032 * S, 0.024 * S], [0.024 * S, 0.034 * S], [0, 0.034 * S]
  ], 14));
  const spigotMount = markNamedPart(makeMesh('yoke_spigot_receiver', spigotGeo, matTrim));
  spigotMount.position.set(0, L.yokeBaseY - 0.012 * S, 0);
  animGroup.add(spigotMount);
  spigotGeo.dispose();

  // 3. U-Shaped Yoke Bracket & Tilt Lock Lever
  const yokeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.038 * S, 0.034 * S, 0.044 * S, 0.008 * S, 2, L.sm));
  const yokeBar = markNamedPart(makeMesh('yoke_crossbar', yokeBarGeo, matMetal));
  yokeBar.position.set(0, L.yokeBaseY + 0.018 * S, 0);
  animGroup.add(yokeBar);
  yokeBarGeo.dispose();

  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.yokeArmH + 0.026 * S, 0.044 * S, 0.008 * S, 2, L.sm));
  const rosetteGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.016 * S], [0.020 * S, 0.022 * S], [0, 0.022 * S]
  ], 14);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const arm = makeMesh(`yoke_arm_${tag}`, yokeArmGeo, matMetal);
    arm.position.set(sx * L.yokeHalfW, L.yokeBaseY + L.yokeArmH * 0.5 + 0.018 * S, 0);
    animGroup.add(arm);

    const ros = makeMesh(`yoke_rosette_${tag}`, rosetteGeo, matTrim);
    ros.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    ros.position.set(sx * (L.yokeHalfW + 0.012 * S), L.yokeAxisY, 0);
    animGroup.add(ros);
  }
  yokeArmGeo.dispose();
  rosetteGeo.dispose();

  const tiltLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.095 * S, 0.026 * S, 0.007 * S, 2, L.sm));
  const tiltLever = markNamedPart(makeMesh('yoke_tilt_lever', tiltLeverGeo, matAccent));
  tiltLever.position.set(L.yokeHalfW + 0.040 * S, L.yokeAxisY - 0.032 * S, 0);
  tiltLever.rotation.x = 0.22;
  animGroup.add(tiltLever);
  tiltLeverGeo.dispose();

  // 4. Articulated Lamp Head Pivot (Zeroed Rest Pose)
  const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', animGroup, [0, L.yokeAxisY, 0], {
    role: 'lamp_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] }
  }));
  const lampHeadOffset = makeOffsetGroup(lampHeadPivot, 'lamp_head_offset', { rot: [0.14, 0, 0] });

  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.024 * S, 2, L.sm, 0.96));
  const housingMesh = markNamedPart(makeMesh('lamp_housing', housingGeo, matBody));
  lampHeadOffset.add(housingMesh);
  housingGeo.dispose();

  // Trunnion bosses bridging housing to yoke arms
  const bossGeo = makeLatheProfile([
    [0, -L.yokeHalfW], [0.022 * S, -L.yokeHalfW], [0.022 * S, L.yokeHalfW], [0, L.yokeHalfW]
  ], 12);
  const trunnionAxle = makeMesh('lamp_trunnion_axle', bossGeo, matTrim);
  trunnionAxle.rotation.z = Math.PI * 0.5;
  lampHeadOffset.add(trunnionAxle);
  bossGeo.dispose();

  // Side brand badge decal on +X outer housing wall
  mountSurfaceDecal('lamp_side_badge', housingMesh, matSideBadge, [0.15 * S, 0.038 * S], {
    face: '+x',
    offsetUV: [0, 0.062 * S],
    surfaceOffset: 0.0045 * S,
    parent: lampHeadOffset
  });

  // Recessed Front Bezel, Emitter Core & Fresnel Lens
  const bezelGeo = makeRecessedPanel(L.headW * 0.96, L.headH * 0.96, 0.044 * S, 0.028 * S, 0.030 * S, 0.008 * S, { face: '+z' });
  const bezelMesh = markNamedPart(makeMesh('lamp_front_bezel', bezelGeo, matMetal));
  bezelMesh.position.set(0, 0, L.headD * 0.5 + 0.008 * S);
  lampHeadOffset.add(bezelMesh);
  bezelGeo.dispose();

  const emitterGeo = makeLatheProfile([
    [0, 0], [L.rLens * 0.88, 0], [L.rLens * 0.92, 0.012 * S], [L.rLens * 0.70, 0.018 * S], [0, 0.018 * S]
  ], 18);
  const emitterMesh = markNamedPart(makeMesh('lamp_emitter_core', emitterGeo, matEmitter, false));
  emitterMesh.rotation.x = Math.PI * 0.5;
  emitterMesh.position.set(0, 0, L.headD * 0.5 - 0.004 * S);
  lampHeadOffset.add(emitterMesh);
  emitterGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0], [L.rLens, 0], [L.rLens, 0.010 * S],
    [L.rLens * 0.76, 0.018 * S], [L.rLens * 0.50, 0.024 * S],
    [L.rLens * 0.25, 0.028 * S], [0, 0.030 * S]
  ], 20);
  const lensMesh = markNamedPart(makeMesh('lamp_fresnel_lens', lensGeo, matGlass, false));
  lensMesh.rotation.x = Math.PI * 0.5;
  lensMesh.position.set(0, 0, L.headD * 0.5 + 0.008 * S);
  lampHeadOffset.add(lensMesh);
  lensGeo.dispose();

  // Top Vent Cap & Cold-Shoe Accessory Mount (Top-Down Polish)
  const topVentGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.66, 0.022 * S, L.headD * 0.58, 0.007 * S, 2, L.sm));
  const topVent = makeMesh('lamp_top_vent_cap', topVentGeo, matMetal);
  topVent.position.set(0, L.headH * 0.5 + 0.004 * S, -0.015 * S);
  lampHeadOffset.add(topVent);
  topVentGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.016 * S, 0.052 * S, 0.004 * S, 1, 2.8));
  const coldShoe = markNamedPart(makeMesh('lamp_cold_shoe', shoeGeo, matTrim));
  coldShoe.position.set(0, L.headH * 0.5 + 0.018 * S, 0.045 * S);
  lampHeadOffset.add(coldShoe);
  shoeGeo.dispose();

  // Rear Heatsink Fins, Grab Handle & Recessed DMX/OLED Control Panel (Back-3/4 Polish)
  const finGeo = makeRoundedBox(0.012 * S, L.headH * 0.66, 0.032 * S, 0.004 * S, 1, 2.6);
  for (let fi = -2; fi <= 2; fi++) {
    const fin = makeMesh(`lamp_rear_fin_${fi + 3}`, finGeo, matMetal);
    fin.position.set(fi * 0.042 * S, 0.022 * S, -L.headD * 0.5 - 0.008 * S);
    lampHeadOffset.add(fin);
  }
  finGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.headW * 0.72, L.headH * 0.42, 0.026 * S, 0.014 * S, 0.010 * S, 0.005 * S, { face: '-z' });
  const rearPanel = markNamedPart(makeMesh('lamp_rear_control_panel', rearPanelGeo, matBody));
  rearPanel.position.set(0, -L.headH * 0.16, -L.headD * 0.5 - 0.018 * S);
  lampHeadOffset.add(rearPanel);
  rearPanelGeo.dispose();

  mountSurfaceDecal('lamp_rear_oled_screen', rearPanel, matRearOled, [L.headW * 0.44, L.headH * 0.24], {
    face: '-z',
    offsetUV: [-0.022 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: lampHeadOffset
  });

  const dialGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.016 * S], [0.011 * S, 0.020 * S], [0, 0.020 * S]
  ], 12);
  for (const [di, dy] of [[1, 0.020], [2, -0.024]]) {
    const dial = makeMesh(`lamp_rear_dial_${di}`, dialGeo, matTrim);
    dial.rotation.x = -Math.PI * 0.5;
    dial.position.set(0.068 * S, -L.headH * 0.16 + dy * S, -L.headD * 0.5 - 0.026 * S);
    lampHeadOffset.add(dial);
  }
  dialGeo.dispose();

  const grabGeo = makeTaperedTube([
    [-L.headW * 0.34, L.headH * 0.28, -L.headD * 0.5 + 0.01 * S],
    [-L.headW * 0.34, L.headH * 0.28, -L.headD * 0.5 - 0.068 * S],
    [0, L.headH * 0.30, -L.headD * 0.5 - 0.076 * S],
    [L.headW * 0.34, L.headH * 0.28, -L.headD * 0.5 - 0.068 * S],
    [L.headW * 0.34, L.headH * 0.28, -L.headD * 0.5 + 0.01 * S]
  ], 0.011 * S, 18, 8);
  const grabHandle = markNamedPart(makeMesh('lamp_rear_grab_handle', grabGeo, matAccent));
  lampHeadOffset.add(grabHandle);
  grabGeo.dispose();

  // 5. Articulated Barn Doors (door_l_pivot & door_r_pivot) + Upper/Lower Baffles
  const barnZ = L.headD * 0.5 + 0.032 * S;
  const miniFlapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bezelHalfW * 1.88, 0.010 * S, 0.095 * S, 0.003 * S, 1, 2.6));
  const topFlap = makeMesh('barn_flap_top', miniFlapGeo, matBody);
  topFlap.position.set(0, L.bezelHalfH + 0.022 * S, barnZ + 0.040 * S);
  topFlap.rotation.x = -0.38;
  lampHeadOffset.add(topFlap);

  const botFlap = makeMesh('barn_flap_bottom', miniFlapGeo, matBody);
  botFlap.position.set(0, -L.bezelHalfH - 0.022 * S, barnZ + 0.040 * S);
  botFlap.rotation.x = 0.38;
  lampHeadOffset.add(botFlap);
  miniFlapGeo.dispose();

  const leafW = L.bezelHalfW * 0.96;
  const leafH = L.bezelHalfH * 1.92;
  const leafThick = 0.010 * S;
  const doorOpenRad = openAmount * 2.15;

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', lampHeadOffset, [L.bezelHalfW, 0, barnZ], {
    role: 'barn_door_left',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 130] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, doorOpenRad, 0] });

  const leafLGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -leafH * 0.5], [-leafW, -leafH * 0.42], [-leafW, leafH * 0.42], [0, leafH * 0.5]
  ], leafThick, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const doorLMesh = markNamedPart(makeMesh('barn_door_l', leafLGeo, matBody));
  doorLMesh.position.set(0, 0, leafThick * 0.65);
  doorLOffset.add(doorLMesh);
  leafLGeo.dispose();

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', lampHeadOffset, [-L.bezelHalfW, 0, barnZ], {
    role: 'barn_door_right',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-130, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, -doorOpenRad, 0] });

  const leafRGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -leafH * 0.5], [leafW, -leafH * 0.42], [leafW, leafH * 0.42], [0, leafH * 0.5]
  ], leafThick, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const doorRMesh = markNamedPart(makeMesh('barn_door_r', leafRGeo, matBody));
  doorRMesh.position.set(0, 0, leafThick * 0.65);
  doorROffset.add(doorRMesh);
  leafRGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -leafH * 0.36], [0.009 * S, -leafH * 0.36], [0.009 * S, leafH * 0.36], [0, leafH * 0.36]
  ], 10);
  for (const [hTag, hParent] of [['l', doorLPivot], ['r', doorRPivot]]) {
    const pin = makeMesh(`barn_hinge_${hTag}`, hingePinGeo, matTrim);
    hParent.add(pin);
  }
  hingePinGeo.dispose();

  // 6. Optional Hero Asymmetry: Mast-Mounted Ballast Power Pack & Coiled Cable
  if (L.hasPowerPack) {
    const packY = L.upperHubY + 0.22 * S;
    const packX = -0.078 * S;
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.195 * S, 0.125 * S, 0.014 * S, 2, L.sm));
    const packMesh = markNamedPart(makeMesh('ballast_power_pack', packGeo, matBody));
    packMesh.position.set(packX, packY, -0.012 * S);
    animGroup.add(packMesh);
    packGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.068 * S, 0.008 * S, 1, 2.8));
    const packClamp = makeMesh('ballast_mast_clamp', clampGeo, matMetal);
    packClamp.position.set(-0.020 * S, packY, -0.006 * S);
    animGroup.add(packClamp);
    clampGeo.dispose();

    const ledGeo = makeRoundedBox(0.012 * S, 0.026 * S, 0.012 * S, 0.003 * S, 1, 2.4);
    const packLed = makeMesh('ballast_status_led', ledGeo, matPackLed, false);
    packLed.position.set(packX - 0.028 * S, packY + 0.056 * S, 0.052 * S);
    animGroup.add(packLed);
    ledGeo.dispose();

    const cablePts = [
      [packX, packY + 0.090 * S, -0.018 * S],
      [-0.052 * S, packY + 0.19 * S, -0.048 * S],
      [-0.036 * S, L.mastSeg1TopY + 0.12 * S, -0.036 * S],
      [-0.030 * S, L.mastSeg2TopY + 0.10 * S, -0.032 * S],
      [-0.055 * S, L.yokeBaseY + 0.06 * S, -0.058 * S],
      [-0.042 * S, L.yokeAxisY - 0.04 * S, -L.headD * 0.42]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.0085 * S, 26, 8);
    const cableMesh = markNamedPart(makeMesh('ballast_power_cable', cableGeo, matRubber));
    animGroup.add(cableMesh);
    cableGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', lampHeadOffset, [0, L.headH * 0.5 + 0.026 * S, 0.045 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', lampHeadOffset, [0, 0, barnZ + 0.025 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.lowerHubY + 0.042 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([lowerHub, upperHub, mastBase, mastMid, mastTop], {
    name: 'col_stand_tripod',
    type: 'box',
    parentNode: animGroup,
    pad: 0.02 * S,
    layer: 'prop'
  });
  addAutoCollider([housingMesh, bezelMesh], {
    name: 'col_lamp_head',
    type: 'box',
    parentNode: lampHeadOffset,
    pad: 0.015 * S,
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
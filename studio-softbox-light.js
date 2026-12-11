// Asset: studio_softbox_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Role: Articulated tripod studio softbox luminaire with yoke tilt, rear DMX panel, ballast pack, and toggleable barn doors + grid.
// Controls: colorway, accentColor, standHeight, hasBarnDoors, tiltAngleDeg, nightMode, scale

export const meta = {
  id: 'studio_softbox_light',
  name: 'Studio Softbox Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'articulated_tilt', 'customizable_colorway'],
  sceneTags: ['studio', 'softbox', 'light', 'lamp', 'photography', 'creator', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    light_emitter: 'Front center of the softbox diffuser face for volumetric light cone or beam VFX',
    accessory_shoe: 'Top cold-shoe rail on rear lamp housing for wireless triggers or small monitors',
    base_counterweight: 'Lower tripod spider collar for hanging sandbags or studio battery packs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_pro',
      options: ['matte_pro', 'cine_titanium', 'vintage_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.40,
      max: 2.20,
      step: 0.05
    },
    hasBarnDoors: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAngleDeg: {
      type: 'number',
      group: 'state',
      default: 10,
      min: -25,
      max: 35,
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Studio Key Light',
      values: { colorway: 'matte_pro', accentColor: '', standHeight: 1.80, hasBarnDoors: true, tiltAngleDeg: 10, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Fill Softbox',
      values: { colorway: 'cine_titanium', accentColor: '', standHeight: 1.40, hasBarnDoors: false, tiltAngleDeg: 0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Tall Boom Key Rig',
      values: { colorway: 'matte_pro', accentColor: '', standHeight: 2.20, hasBarnDoors: true, tiltAngleDeg: 15, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Active Studio Key (On)',
      values: { colorway: 'cine_titanium', accentColor: '#FFF2DC', standHeight: 1.85, hasBarnDoors: true, tiltAngleDeg: 12, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage Brass Bare Box',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', standHeight: 1.65, hasBarnDoors: false, tiltAngleDeg: -10, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'studio_ring_light',
    'cinema_spotlight_fresnel',
    'collapsible_reflector_stand',
    'studio_boom_mic_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_pro', 'cine_titanium', 'vintage_brass'], 'matte_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.40, 2.20, 1.80);
  const hasBarnDoors = options.hasBarnDoors !== undefined ? Boolean(options.hasBarnDoors) : true;
  const tiltAngleDeg = clamp(options.tiltAngleDeg, -25, 35, 10);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasBarnDoors, tiltAngleDeg, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    matte_pro:     { body: '#363C45', metal: '#B8C4D0', fabric: '#252930', accent: '#D64545', rubber: '#1F2329', diffuser: '#FFF8EE', led: '#00E5FF' },
    cine_titanium: { body: '#525B68', metal: '#C6D1DC', fabric: '#2B313B', accent: '#2F6FD6', rubber: '#22262E', diffuser: '#F4F9FF', led: '#00E5FF' },
    vintage_brass: { body: '#453A32', metal: '#D4A24C', fabric: '#332A24', accent: '#D4A24C', rubber: '#26201C', diffuser: '#FFE9C4', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_pro;
  const diffHex = resolveHex(accentColor, pal.diffuser);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const H = standHeight * S;
  const boxW = 0.64 * S;
  const boxH = 0.48 * S;
  const rearBoxW = 0.24 * S;
  const rearBoxH = 0.22 * S;
  const lampW = 0.21 * S;
  const lampH = 0.21 * S;
  const lampDepth = 0.28 * S;
  const speedringD = 0.055 * S;
  const hoodLen = 0.34 * S;
  const hoodFrontZ = speedringD + hoodLen;
  const headPivotY = H - boxH * 0.46;
  const yokeDrop = lampH * 0.76;
  const yokeBaseY = headPivotY - yokeDrop;
  const yokeHalfW = lampW * 0.5 + 0.044 * S;
  const footH = 0.042 * S;
  const footSpread = 0.44 * S;
  const lowerHubY = 0.21 * S;
  const upperCollarY = 0.50 * S;
  const stage1TopY = Math.min(yokeBaseY - 0.36 * S, 0.84 * S);
  const stage2TopY = Math.min(yokeBaseY - 0.16 * S, (stage1TopY + yokeBaseY) * 0.54);
  const ballastY = (upperCollarY + stage1TopY) * 0.5;
  const rMastBot = 0.025 * S;
  const rMastMid = 0.019 * S;
  const rMastTop = 0.014 * S;
  const rLeg = 0.014 * S;
  const rKnob = 0.030 * S;
  const rSpeedRing = 0.105 * S;
  const smoothness = roleProfile ? roleProfile.smoothness : 2.35;

  const L = strictLayout({
    S, H, boxW, boxH, rearBoxW, rearBoxH, lampW, lampH, lampDepth,
    speedringD, hoodLen, hoodFrontZ, headPivotY, yokeDrop, yokeBaseY, yokeHalfW,
    footH, footSpread, lowerHubY, upperCollarY, stage1TopY, stage2TopY, ballastY,
    rMastBot, rMastMid, rMastTop, rLeg, rKnob, rSpeedRing, smoothness
  });

  const matBody = makeMat('mat_sb_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.72
  });
  const matMetal = makeMat('mat_sb_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSilver = makeMat('mat_sb_silver', 'metal_hardware', {
    color: '#D8E0E8', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFabric = makeMat('mat_sb_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matAccent = makeMat('mat_sb_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.80
  });
  const matRubber = makeMat('mat_sb_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matDiffuser = makeMat('mat_sb_diffuser', 'emissive_core', {
    color: diffHex, roughness: 0.50, metalness: 0.02,
    emissive: diffHex, emissiveIntensity: nightMode ? 1.15 : 0.14,
    dayEmissive: diffHex, dayEmissiveIntensity: 0.14,
    nightEmissive: diffHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_sb_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matOled = makeCanvasDecal('mat_sb_oled', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D151E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B4C66';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('5600K', 18, 48, 128);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('100%', w - 18, 48, 92);
    ctx2d.fillStyle = '#8FAAC2';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('DMX CH-04 · CCT', 18, 82, w - 36);
    ctx2d.fillStyle = '#1B2D3E';
    ctx2d.fillRect(18, 94, w - 36, 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(18, 94, (w - 36) * 0.86, 16);
  }, {
    width: 256, height: 128, roughness: 0.18, metalness: 0.10, transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.12,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.90
  });

  const matBadge = makeCanvasDecal('mat_sb_badge', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(8, 16, w - 16, h - 32);
    ctx2d.fillStyle = '#D64545';
    ctx2d.fillRect(8, 16, 14, h - 32);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 32px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('LUMEN 600D', 34, 62, w - 52);
    ctx2d.fillStyle = '#9BA8B8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CRI 98 · STUDIO COB', 34, 92, w - 52);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22, transparent: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_pro;
    const dHex = rHex(applied.accentColor, p.diffuser);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_sb_body) matByName.mat_sb_body.color.set(p.body);
    if (matByName.mat_sb_metal) matByName.mat_sb_metal.color.set(p.metal);
    if (matByName.mat_sb_fabric) matByName.mat_sb_fabric.color.set(p.fabric);
    if (matByName.mat_sb_accent) matByName.mat_sb_accent.color.set(p.accent);
    if (matByName.mat_sb_rubber) matByName.mat_sb_rubber.color.set(p.rubber);
    if (matByName.mat_sb_diffuser) {
      matByName.mat_sb_diffuser.color.set(dHex);
      setDayEmissive(matByName.mat_sb_diffuser, dHex, 0.14);
      setNightEmissive(matByName.mat_sb_diffuser, dHex, 1.15);
    }
    if (matByName.mat_sb_led) {
      matByName.mat_sb_led.color.set(lHex);
      setDayEmissive(matByName.mat_sb_led, lHex, 0.22);
      setNightEmissive(matByName.mat_sb_led, lHex, 1.55);
    }
    if (matByName.mat_sb_oled) {
      setDayEmissive(matByName.mat_sb_oled, '#00E5FF', 0.12);
      setNightEmissive(matByName.mat_sb_oled, '#00E5FF', 0.90);
    }
  });

  // ---- 1. Tripod Base & 3-Stage Telescoping Mast ----
  const hubGeo = makeLatheProfile([
    [0, -0.026 * S], [0.036 * S, -0.026 * S], [0.044 * S, -0.012 * S],
    [0.044 * S, 0.012 * S], [0.036 * S, 0.026 * S], [0, 0.026 * S]
  ], 14);
  const lowerHub = markNamedPart(makeMesh('tripod_lower_hub', hubGeo, matBody));
  lowerHub.position.set(0, L.lowerHubY, 0);
  animGroup.add(lowerHub);

  const upperCollar = markNamedPart(makeMesh('tripod_upper_collar', hubGeo, matBody));
  upperCollar.position.set(0, L.upperCollarY, 0);
  animGroup.add(upperCollar);
  hubGeo.dispose();

  const collarAccentGeo = makeLatheProfile([
    [0, -0.012 * S], [0.048 * S, -0.012 * S], [0.050 * S, 0],
    [0.048 * S, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const upperBand = makeMesh('tripod_collar_ring', collarAccentGeo, matAccent);
  upperBand.position.set(0, L.upperCollarY + 0.022 * S, 0);
  animGroup.add(upperBand);

  const footGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.030 * S, 0.014 * S],
    [0.022 * S, L.footH], [0, L.footH]
  ], 12);
  const legAngles = [Math.PI * 0.1667, Math.PI * 0.8333, -Math.PI * 0.5];
  for (let i = 0; i < 3; i++) {
    const ang = legAngles[i];
    const fx = Math.cos(ang) * L.footSpread;
    const fz = Math.sin(ang) * L.footSpread;
    const foot = makeMesh(`tripod_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);

    makeStrutBetween(
      `tripod_leg_${i + 1}`,
      [Math.cos(ang) * 0.034 * S, L.upperCollarY, Math.sin(ang) * 0.034 * S],
      [fx, L.footH * 0.72, fz],
      [L.rLeg, L.rLeg * 0.92],
      matBody,
      { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
    );

    const midX = (Math.cos(ang) * 0.034 * S + fx) * 0.54;
    const midY = (L.upperCollarY + L.footH * 0.72) * 0.46;
    const midZ = (Math.sin(ang) * 0.034 * S + fz) * 0.54;
    makeStrutBetween(
      `tripod_spreader_${i + 1}`,
      [Math.cos(ang) * 0.034 * S, L.lowerHubY, Math.sin(ang) * 0.034 * S],
      [midX, midY, midZ],
      [L.rLeg * 0.72, L.rLeg * 0.68],
      matMetal,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
  }
  footGeo.dispose();

  const mastBotGeo = makeLatheProfile([
    [0, L.lowerHubY - 0.03 * S], [L.rMastBot, L.lowerHubY - 0.03 * S],
    [L.rMastBot, L.stage1TopY], [0, L.stage1TopY]
  ], 14);
  const mastBot = markNamedPart(makeMesh('stand_mast_lower', mastBotGeo, matBody));
  animGroup.add(mastBot);
  mastBotGeo.dispose();

  const mastMidGeo = makeLatheProfile([
    [0, L.stage1TopY - 0.02 * S], [L.rMastMid, L.stage1TopY - 0.02 * S],
    [L.rMastMid, L.stage2TopY], [0, L.stage2TopY]
  ], 14);
  const mastMid = markNamedPart(makeMesh('stand_mast_mid', mastMidGeo, matBody));
  animGroup.add(mastMid);
  mastMidGeo.dispose();

  const mastTopGeo = makeLatheProfile([
    [0, L.stage2TopY - 0.02 * S], [L.rMastTop, L.stage2TopY - 0.02 * S],
    [L.rMastTop, L.yokeBaseY + 0.018 * S], [0, L.yokeBaseY + 0.018 * S]
  ], 14);
  const mastTop = markNamedPart(makeMesh('stand_mast_upper', mastTopGeo, matMetal));
  animGroup.add(mastTop);
  mastTopGeo.dispose();

  const lockSleeveGeo = makeLatheProfile([
    [0, -0.028 * S], [0.033 * S, -0.028 * S], [0.036 * S, -0.010 * S],
    [0.036 * S, 0.010 * S], [0.031 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const wingKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.020 * S, 0.006 * S, 1, L.smoothness));
  for (const [idx, cy, kDir] of [[1, L.stage1TopY, 1], [2, L.stage2TopY, -1]]) {
    const sleeve = makeMesh(`stand_lock_collar_${idx}`, lockSleeveGeo, matBody);
    sleeve.position.set(0, cy, 0);
    animGroup.add(sleeve);

    const ring = makeMesh(`stand_lock_accent_${idx}`, collarAccentGeo, matAccent);
    ring.position.set(0, cy + 0.018 * S, 0);
    ring.scale.set(0.76, 0.72, 0.76);
    animGroup.add(ring);

    const knob = makeMesh(`stand_lock_knob_${idx}`, wingKnobGeo, matRubber);
    knob.position.set(kDir * 0.044 * S, cy, 0);
    animGroup.add(knob);
  }
  collarAccentGeo.dispose();
  lockSleeveGeo.dispose();
  wingKnobGeo.dispose();

  // ---- 2. Lower Ballast DMX Power Pack & Coiled Power Cable (Asymmetric Detail) ----
  const clampArmGeo = makeRoundedBox(0.068 * S, 0.052 * S, 0.056 * S, 0.008 * S, 1, L.smoothness);
  const clampArm = makeMesh('ballast_mast_clamp', clampArmGeo, matMetal);
  clampArm.position.set(0.042 * S, L.ballastY, 0);
  animGroup.add(clampArm);
  clampArmGeo.dispose();

  const ballastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.21 * S, 0.13 * S, 0.016 * S, 2, L.smoothness));
  const ballastMesh = markNamedPart(makeMesh('studio_ballast_pack', ballastGeo, matBody));
  ballastMesh.position.set(0.105 * S, L.ballastY, 0);
  animGroup.add(ballastMesh);
  ballastGeo.dispose();

  const ballastTrimGeo = makeRoundedBox(0.102 * S, 0.018 * S, 0.136 * S, 0.005 * S, 1, L.smoothness);
  for (const [ri, ry] of [[1, -0.072 * S], [2, 0.072 * S]]) {
    const rib = makeMesh(`ballast_bumper_${ri}`, ballastTrimGeo, matRubber);
    rib.position.set(0.105 * S, L.ballastY + ry, 0);
    animGroup.add(rib);
  }
  ballastTrimGeo.dispose();

  const ballastLed = makeMesh('ballast_status_led', new THREE.SphereGeometry(0.008 * S, 8, 6), matLed, false);
  ballastLed.position.set(0.105 * S, L.ballastY + 0.038 * S, 0.066 * S);
  animGroup.add(ballastLed);

  mountSurfaceDecal('ballast_brand_decal', ballastMesh, matBadge, [0.105 * S, 0.052 * S], {
    face: '+x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cablePts = [
    [0.105 * S, L.ballastY + 0.092 * S, -0.02 * S],
    [0.095 * S, L.ballastY + 0.22 * S, -0.065 * S],
    [0.048 * S, (L.ballastY + L.yokeBaseY) * 0.52, -0.058 * S],
    [-0.036 * S, L.yokeBaseY - 0.14 * S, -0.064 * S],
    [-0.042 * S, L.yokeBaseY + 0.06 * S, -0.10 * S],
    [0, L.headPivotY - 0.04 * S, -L.lampDepth * 0.52]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.0075 * S, 22, 8);
  const cableMesh = markNamedPart(makeMesh('power_cable_loop', cableGeo, matRubber));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // ---- 3. U-Shaped Yoke Bracket & Spigot Clamp ----
  const spigotGeo = makeLatheProfile([
    [0, -0.042 * S], [0.028 * S, -0.042 * S], [0.032 * S, -0.014 * S],
    [0.032 * S, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const spigotMesh = makeMesh('yoke_spigot_receiver', spigotGeo, matBody);
  spigotMesh.position.set(0, L.yokeBaseY, 0);
  animGroup.add(spigotMesh);
  spigotGeo.dispose();

  const yokeCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.036 * S, 0.036 * S, 0.052 * S, 0.010 * S, 2, L.smoothness));
  const yokeCross = markNamedPart(makeMesh('yoke_crossbar', yokeCrossGeo, matBody));
  yokeCross.position.set(0, L.yokeBaseY + 0.022 * S, 0);
  animGroup.add(yokeCross);
  yokeCrossGeo.dispose();

  const yokeArmH = L.yokeDrop + 0.032 * S;
  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, yokeArmH, 0.050 * S, 0.008 * S, 2, L.smoothness));
  const rosetteGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rKnob, -0.018 * S], [L.rKnob * 0.92, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const trunnionPinGeo = makeLatheProfile([
    [0, -0.032 * S], [0.018 * S, -0.032 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]
  ], 12);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const arm = makeMesh(`yoke_arm_${sideTag}`, yokeArmGeo, matBody);
    arm.position.set(sx * L.yokeHalfW, L.yokeBaseY + 0.014 * S + yokeArmH * 0.5, 0);
    animGroup.add(arm);

    const knob = makeMesh(`yoke_tilt_knob_${sideTag}`, rosetteGeo, matAccent);
    knob.rotation.z = -sx * Math.PI * 0.5;
    knob.position.set(sx * (L.yokeHalfW + 0.024 * S), L.headPivotY, 0);
    animGroup.add(knob);

    const pin = makeMesh(`yoke_trunnion_${sideTag}`, trunnionPinGeo, matMetal);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * (L.yokeHalfW - 0.022 * S), L.headPivotY, 0);
    animGroup.add(pin);
  }
  yokeArmGeo.dispose();
  rosetteGeo.dispose();
  trunnionPinGeo.dispose();

  // ---- 4. Articulated Softbox Head (Zeroed Tilt Pivot + Offset Sink) ----
  const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', animGroup, [0, L.headPivotY, 0], {
    role: 'head_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 45] }
  }));
  const tiltRad = (tiltAngleDeg * Math.PI) / 180;
  const headTiltOffset = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', { rot: [tiltRad, 0, 0] });

  // Lamp Engine Housing (COB LED Barrel)
  const lampBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lampW, L.lampH, L.lampDepth, 0.034 * S, 2, L.smoothness));
  const lampBody = markNamedPart(makeMesh('lamp_engine_housing', lampBodyGeo, matBody));
  lampBody.position.set(0, 0, -L.lampDepth * 0.42);
  headTiltOffset.add(lampBody);
  lampBodyGeo.dispose();

  // Cooling Heatsink Fins along Lamp Barrel (Stepped in Z for zero Z-fighting)
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lampW + 0.018 * S, L.lampH + 0.018 * S, 0.014 * S, 0.026 * S, 2, L.smoothness));
  for (let fi = 0; fi < 4; fi++) {
    const fin = makeMesh(`lamp_heatsink_fin_${fi + 1}`, finGeo, matMetal);
    fin.position.set(0, 0, -0.045 * S - fi * 0.036 * S);
    headTiltOffset.add(fin);
  }
  finGeo.dispose();

  // Top Cold-Shoe Accessory Rail
  const shoeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.020 * S, 0.068 * S, 0.005 * S, 1, L.smoothness));
  const shoeBase = markNamedPart(makeMesh('lamp_cold_shoe', shoeBaseGeo, matAccent));
  shoeBase.position.set(0, L.lampH * 0.5 + 0.008 * S, -L.lampDepth * 0.42);
  headTiltOffset.add(shoeBase);
  shoeBaseGeo.dispose();

  // Rear Aiming Grab Handle (Back-3/4 Hero Silhouette)
  const handlePts = [
    [-0.062 * S, 0.042 * S, -L.lampDepth * 0.86],
    [-0.062 * S, 0.042 * S, -L.lampDepth * 1.18],
    [0.062 * S, 0.042 * S, -L.lampDepth * 1.18],
    [0.062 * S, 0.042 * S, -L.lampDepth * 0.86]
  ];
  const rearHandleGeo = makeTaperedTube(handlePts, 0.011 * S, 18, 10);
  const rearHandle = markNamedPart(makeMesh('lamp_rear_handle', rearHandleGeo, matRubber));
  headTiltOffset.add(rearHandle);
  rearHandleGeo.dispose();

  // Rear DMX Control Panel (Recessed Panel + OLED Screen + Dual Dimmer Dials)
  const dmxPanelGeo = makeRecessedPanel(L.lampW * 0.78, L.lampH * 0.48, 0.026 * S, 0.012 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
  const dmxPanel = markNamedPart(makeMesh('lamp_dmx_panel', dmxPanelGeo, matBody));
  dmxPanel.position.set(0, -L.lampH * 0.14, -L.lampDepth * 0.92 - 0.004 * S);
  headTiltOffset.add(dmxPanel);
  dmxPanelGeo.dispose();

  mountSurfaceDecal('lamp_oled_screen', dmxPanel, matOled, [L.lampW * 0.52, L.lampH * 0.28], {
    face: '-z',
    offsetUV: [-0.016 * S, 0],
    insideRecess: true,
    recessDepth: 0.008 * S,
    surfaceOffset: 0.003 * S,
    parent: headTiltOffset
  });

  const dialGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.012 * S, 0.018 * S], [0, 0.018 * S]
  ], 12);
  for (const [di, dy] of [[1, -L.lampH * 0.06], [2, -L.lampH * 0.22]]) {
    const dial = makeMesh(`lamp_dimmer_dial_${di}`, dialGeo, matAccent);
    dial.rotation.x = -Math.PI * 0.5;
    dial.position.set(L.lampW * 0.25, dy, -L.lampDepth * 0.92 - 0.012 * S);
    headTiltOffset.add(dial);
  }
  dialGeo.dispose();

  const lampPowerLed = makeMesh('lamp_power_led', new THREE.SphereGeometry(0.007 * S, 8, 6), matLed, false);
  lampPowerLed.position.set(-L.lampW * 0.30, L.lampH * 0.24, -L.lampDepth * 0.92 - 0.010 * S);
  headTiltOffset.add(lampPowerLed);

  // Bowens Speedring Collar
  const speedringGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rSpeedRing, -0.012 * S], [L.rSpeedRing * 1.06, L.speedringD * 0.45],
    [L.rSpeedRing * 1.02, L.speedringD], [0, L.speedringD]
  ], 16);
  const speedring = markNamedPart(makeMesh('bowens_speedring', speedringGeo, matMetal));
  speedring.rotation.x = Math.PI * 0.5;
  speedring.position.set(0, 0, L.lampDepth * 0.04);
  headTiltOffset.add(speedring);
  speedringGeo.dispose();

  // Tapered Softbox Hood (Primary Pyramidal Loft)
  const hoodPath = [
    [0, 0, L.speedringD * 0.65],
    [0, 0, L.speedringD + L.hoodLen * 0.38],
    [0, 0, L.hoodFrontZ]
  ];
  const hoodStations = [
    { t: 0.0, profile: 'rect', scaleX: L.rearBoxW * 0.5, scaleY: L.rearBoxH * 0.5 },
    { t: 0.45, profile: 'rect', scaleX: L.boxW * 0.38, scaleY: L.boxH * 0.38 },
    { t: 1.0, profile: 'rect', scaleX: L.boxW * 0.5, scaleY: L.boxH * 0.5 }
  ];
  const hoodGeo = makeLoftSurface(hoodPath, hoodStations, {
    tubularSeg: 12,
    radialSeg: 16,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0]
  });
  const hoodMesh = markNamedPart(makeMesh('softbox_fabric_hood', hoodGeo, matFabric));
  headTiltOffset.add(hoodMesh);
  hoodGeo.dispose();

  // 4 External Corner Tension Rods & Seam Ribs
  const cornerSigns = [[-1, 1], [1, 1], [1, -1], [-1, -1]];
  for (let ci = 0; ci < 4; ci++) {
    const [sx, sy] = cornerSigns[ci];
    makeStrutBetween(
      `softbox_corner_rod_${ci + 1}`,
      [sx * L.rearBoxW * 0.46, sy * L.rearBoxH * 0.46, L.speedringD * 0.72],
      [sx * L.boxW * 0.49, sy * L.boxH * 0.49, L.hoodFrontZ - 0.008 * S],
      [0.0085 * S, 0.0085 * S],
      matAccent,
      { embed: 0.012 * S, radialSeg: 8, parent: headTiltOffset }
    );
  }

  // Front Recessed Bezel + Inner Silver Liner + Glowing Frosted Diffuser
  const bezelGeo = makeRecessedPanel(L.boxW + 0.024 * S, L.boxH + 0.024 * S, 0.048 * S, 0.034 * S, 0.032 * S, 0.010 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('softbox_front_bezel', bezelGeo, matFabric));
  bezelMesh.position.set(0, 0, L.hoodFrontZ - 0.006 * S);
  headTiltOffset.add(bezelMesh);
  bezelGeo.dispose();

  const silverRimGeo = makeRecessedPanel(L.boxW - 0.036 * S, L.boxH - 0.036 * S, 0.026 * S, 0.016 * S, 0.018 * S, 0.004 * S, { upAxis: '+z' });
  const silverRim = makeMesh('softbox_reflector_rim', silverRimGeo, matSilver);
  silverRim.position.set(0, 0, L.hoodFrontZ - 0.004 * S);
  headTiltOffset.add(silverRim);
  silverRimGeo.dispose();

  const diffGeo = makeRoundedBox(L.boxW - 0.062 * S, L.boxH - 0.062 * S, 0.014 * S, 0.006 * S, 2, L.smoothness);
  const diffMesh = markNamedPart(makeMesh('softbox_diffuser_panel', diffGeo, matDiffuser, false));
  diffMesh.position.set(0, 0, L.hoodFrontZ + 0.004 * S);
  headTiltOffset.add(diffMesh);
  diffGeo.dispose();

  // ---- 5. Toggleable Barn Doors & Egg-Crate Diffusion Grid (Structure Knob) ----
  if (hasBarnDoors) {
    // Non-coplanar Egg-Crate Louvers (Vertical slats stepped +0.007*S ahead of horizontal slats)
    const vSlatGeo = makeRoundedBox(0.009 * S, L.boxH - 0.068 * S, 0.022 * S, 0.002 * S, 1, L.smoothness);
    for (const [vi, vx] of [[1, -L.boxW * 0.16], [2, L.boxW * 0.16]]) {
      const slat = makeMesh(`softbox_grid_v_${vi}`, vSlatGeo, matRubber);
      slat.position.set(vx, 0, L.hoodFrontZ + 0.020 * S);
      headTiltOffset.add(slat);
    }
    vSlatGeo.dispose();

    const hSlatGeo = makeRoundedBox(L.boxW - 0.068 * S, 0.009 * S, 0.018 * S, 0.002 * S, 1, L.smoothness);
    for (const [hi, hy] of [[1, -L.boxH * 0.15], [2, L.boxH * 0.15]]) {
      const slat = makeMesh(`softbox_grid_h_${hi}`, hSlatGeo, matRubber);
      slat.position.set(0, hy, L.hoodFrontZ + 0.015 * S);
      headTiltOffset.add(slat);
    }
    hSlatGeo.dispose();

    // Articulated Left & Right Barn Door Flaps (Zeroed Pivots + Offset Sink)
    const sideFlapW = L.boxW * 0.34;
    const sideFlapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, -L.boxH * 0.46], [sideFlapW, -L.boxH * 0.52],
      [sideFlapW, L.boxH * 0.52], [0, L.boxH * 0.46]
    ], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));
    const hingeKnuckleGeo = makeRoundedBox(0.024 * S, 0.044 * S, 0.022 * S, 0.005 * S, 1, L.smoothness);

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const bPivot = markNamedPart(mountPivotAtLocal(
        `barn_door_${sideTag}_pivot`,
        headTiltOffset,
        [sx * (L.boxW * 0.5 + 0.002 * S), 0, L.hoodFrontZ + 0.016 * S],
        {
          role: 'barn_door_hinge',
          kind: 'rigid_pivot',
          order: 'XYZ',
          axes: ['y'],
          limitsDeg: { y: sx > 0 ? [-110, 15] : [-15, 110] }
        }
      ));
      const bOffset = makeOffsetGroup(bPivot, `barn_door_${sideTag}_offset`, { rot: [0, -sx * 0.92, 0] });

      const flap = makeMesh(`barn_door_flap_${sideTag}`, sideFlapGeo, matBody);
      if (sx < 0) {
        flap.rotation.y = Math.PI;
      }
      bOffset.add(flap);

      for (const [ki, ky] of [[1, -L.boxH * 0.28], [2, L.boxH * 0.28]]) {
        const kn = makeMesh(`barn_hinge_${sideTag}_${ki}`, hingeKnuckleGeo, matMetal);
        kn.position.set(sx * (L.boxW * 0.5 + 0.002 * S), ky, L.hoodFrontZ + 0.012 * S);
        headTiltOffset.add(kn);
      }
    }
    sideFlapGeo.dispose();

    // Top & Bottom Barn Door Visor Flaps
    const tbFlapH = L.boxH * 0.30;
    const tbFlapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-L.boxW * 0.45, 0], [L.boxW * 0.45, 0],
      [L.boxW * 0.50, tbFlapH], [-L.boxW * 0.50, tbFlapH]
    ], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));

    for (const [tbTag, sy] of [['top', 1], ['bot', -1]]) {
      const tbFlap = makeMesh(`barn_door_flap_${tbTag}`, tbFlapGeo, matBody);
      tbFlap.position.set(0, sy * (L.boxH * 0.5 + 0.002 * S), L.hoodFrontZ + 0.016 * S);
      tbFlap.rotation.x = sy > 0 ? 0.98 : Math.PI - 0.98;
      headTiltOffset.add(tbFlap);

      for (const [ki, kx] of [[1, -L.boxW * 0.26], [2, L.boxW * 0.26]]) {
        const kn = makeMesh(`barn_hinge_${tbTag}_${ki}`, hingeKnuckleGeo, matMetal);
        kn.rotation.z = Math.PI * 0.5;
        kn.position.set(kx, sy * (L.boxH * 0.5 + 0.002 * S), L.hoodFrontZ + 0.012 * S);
        headTiltOffset.add(kn);
      }
    }
    tbFlapGeo.dispose();
    hingeKnuckleGeo.dispose();
  }

  // ---- 6. Sockets & Colliders ----
  addSocket('light_emitter', headTiltOffset, [0, 0, L.hoodFrontZ + 0.028 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('accessory_shoe', headTiltOffset, [0, L.lampH * 0.5 + 0.020 * S, -L.lampDepth * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('base_counterweight', animGroup, [0, L.lowerHubY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([lowerHub, upperCollar, mastBot, ballastMesh], {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(headTiltOffset, {
    name: 'col_softbox_head',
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
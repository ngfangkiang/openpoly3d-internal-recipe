// Asset: lava_motion_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Iconic retro-modern tabletop lava motion lamp with glowing floating wax blobs, glass vessel, rotary dimmer, and braided cord.

export const meta = {
  id: 'lava_motion_lamp',
  name: 'Lava Motion Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'light_source', 'ambient_motion', 'customizable_colorway'],
  sceneTags: ['lamp', 'lava_lamp', 'lighting', 'retro', 'desk', 'ambient', 'glow'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial of the lamp cap for subtle status VFX or ambient motes',
    vfx_emitter: 'Center of the glass vessel for glowing ambient light aura or heat shimmer VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'magma_sunset',
      options: ['magma_sunset', 'electric_cyan', 'violet_nebula', 'atomic_lime']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    baseStyle: {
      type: 'select',
      group: 'structure',
      default: 'rocket_fins',
      options: ['rocket_fins', 'classic_cone', 'ringed_plinth']
    },
    waxDensity: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Magma Sunset Rocket',
      values: { colorway: 'magma_sunset', accentColor: '', lampHeight: 0.44, baseStyle: 'rocket_fins', waxDensity: 5, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Cyan Classic',
      values: { colorway: 'electric_cyan', accentColor: '', lampHeight: 0.34, baseStyle: 'classic_cone', waxDensity: 3, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Nebula Rocket',
      values: { colorway: 'violet_nebula', accentColor: '', lampHeight: 0.56, baseStyle: 'rocket_fins', waxDensity: 7, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Midnight Magma Glow',
      values: { colorway: 'magma_sunset', accentColor: '#FF5E1A', lampHeight: 0.46, baseStyle: 'ringed_plinth', waxDensity: 6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Atomic Ringed Lamp',
      values: { colorway: 'atomic_lime', accentColor: '#39FF14', lampHeight: 0.48, baseStyle: 'ringed_plinth', waxDensity: 4, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'retro_desk_clock',
    'midcentury_table_lamp',
    'neon_desk_sign',
    'vinyl_turntable_player'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['magma_sunset', 'electric_cyan', 'violet_nebula', 'atomic_lime'], 'magma_sunset');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 0.34, 0.56, 0.44);
  const baseStyle = pick(options.baseStyle, ['rocket_fins', 'classic_cone', 'ringed_plinth'], 'rocket_fins');
  const waxDensity = clampInt(options.waxDensity, 3, 7, 5);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, baseStyle, waxDensity, nightMode, scale: scaleVal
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
    magma_sunset:  { body: '#C4CCD4', trim: '#D4A24C', rubber: '#2C3138', cord: '#3E444E', glass: '#FFE3CC', wax: '#FF4E1A', bulb: '#FFB347' },
    electric_cyan: { body: '#363E4A', trim: '#B8C4D0', rubber: '#22272E', cord: '#2F3640', glass: '#C8F4FF', wax: '#00E5FF', bulb: '#6BF0FF' },
    violet_nebula: { body: '#2E2B3D', trim: '#D8A85B', rubber: '#201E2B', cord: '#3A3450', glass: '#E8D2FF', wax: '#D63BFF', bulb: '#FF66C4' },
    atomic_lime:   { body: '#D0D6DC', trim: '#525A66', rubber: '#262B31', cord: '#353C45', glass: '#DCFFD6', wax: '#5CFF2E', bulb: '#B8FF4A' }
  };
  const pal = PALETTES[colorway] || PALETTES.magma_sunset;
  const waxHex = resolveHex(accentColor, pal.wax);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const footH = 0.014 * S;
  const baseH = totalH * 0.30;
  const baseTopY = footH + baseH;
  const waistY = footH + baseH * 0.66;
  const rBaseBot = totalH * 0.182;
  const rWaist = totalH * 0.096;
  const rCradle = totalH * 0.130;

  const vesselBotY = baseTopY - 0.014 * S;
  const vesselH = totalH * 0.54;
  const vesselTopY = vesselBotY + vesselH;
  const vesselMidY = vesselBotY + vesselH * 0.44;
  const rBelly = totalH * 0.158;
  const rNeck = totalH * 0.070;

  const capBotY = vesselTopY - 0.012 * S;
  const capH = totalH * 0.16;
  const capTopY = capBotY + capH;
  const rCapBot = rNeck + 0.008 * S;
  const rCapTop = rNeck * 0.64;

  const dialY = footH + baseH * 0.33;
  const rAtDial = rBaseBot + (rWaist - rBaseBot) * (0.33 / 0.66);
  const dialZ = rAtDial + 0.012 * S;

  const L = strictLayout({
    S, totalH, footH, baseH, baseTopY, waistY,
    rBaseBot, rWaist, rCradle,
    vesselBotY, vesselH, vesselTopY, vesselMidY, rBelly, rNeck,
    capBotY, capH, capTopY, rCapBot, rCapTop,
    dialY, rAtDial, dialZ,
    waxDensity,
    isRocketFins: baseStyle === 'rocket_fins',
    isRingedPlinth: baseStyle === 'ringed_plinth',
    isClassicCone: baseStyle === 'classic_cone'
  });

  const matBody = makeMat('mat_lamp_body', 'metal_hardware', {
    color: pal.body,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lamp_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_lamp_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCord = makeMat('mat_lamp_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    transparentLayer: 'outer'
  });
  const matWax = makeMat('mat_lamp_wax', 'emissive_core', {
    color: waxHex,
    roughness: 0.16,
    metalness: 0.04,
    emissive: waxHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: waxHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: waxHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: pal.bulb,
    roughness: 0.14,
    metalness: 0.05,
    emissive: pal.bulb,
    emissiveIntensity: nightMode ? 1.85 : 0.35,
    dayEmissive: pal.bulb,
    dayEmissiveIntensity: 0.35,
    nightEmissive: pal.bulb,
    nightEmissiveIntensity: 1.85
  });

  registerMaterialEffect(matWax, { pulseHz: 0.35, pulseAmpRange: [0.85, 1.15] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.magma_sunset;
    const wHex = rHex(applied.accentColor, p.wax);
    if (matByName.mat_lamp_body) matByName.mat_lamp_body.color.set(p.body);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_rubber) matByName.mat_lamp_rubber.color.set(p.rubber);
    if (matByName.mat_lamp_cord) matByName.mat_lamp_cord.color.set(p.cord);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_wax) {
      matByName.mat_lamp_wax.color.set(wHex);
      setDayEmissive(matByName.mat_lamp_wax, wHex, 0.28);
      setNightEmissive(matByName.mat_lamp_wax, wHex, 1.55);
    }
    if (matByName.mat_lamp_bulb) {
      matByName.mat_lamp_bulb.color.set(p.bulb);
      setDayEmissive(matByName.mat_lamp_bulb, p.bulb, 0.35);
      setNightEmissive(matByName.mat_lamp_bulb, p.bulb, 1.85);
    }
  });

  const latheSeg = lodSeg(24, 14);
  const baseGroup = [];

  // 1. Matte rubber non-slip foot plinth
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rBaseBot * 0.96, 0],
    [L.rBaseBot * 1.01, L.footH * 0.45],
    [L.rBaseBot * 0.99, L.footH],
    [0, L.footH]
  ], latheSeg, null, 38);
  const footMesh = markNamedPart(makeMesh('lamp_foot_pad', footGeo, matRubber));
  animGroup.add(footMesh);
  baseGroup.push(footMesh);
  footGeo.dispose();

  // 2. Spun-metal hourglass conical base
  const baseGeo = makeLatheProfile([
    [0, L.footH - 0.002 * S],
    [L.rBaseBot * 0.98, L.footH - 0.002 * S],
    [L.rBaseBot, L.footH + L.baseH * 0.08],
    [L.rBaseBot * 0.78, L.footH + L.baseH * 0.36],
    [L.rWaist * 1.04, L.waistY - 0.010 * S],
    [L.rWaist, L.waistY],
    [L.rWaist * 1.06, L.waistY + 0.012 * S],
    [L.rCradle * 0.96, L.baseTopY - 0.012 * S],
    [L.rCradle, L.baseTopY],
    [L.rCradle * 0.86, L.baseTopY],
    [L.rCradle * 0.78, L.baseTopY - 0.020 * S],
    [0, L.baseTopY - 0.020 * S]
  ], latheSeg, null, 42);
  const baseMesh = markNamedPart(makeMesh('lamp_base_cone', baseGeo, matBody));
  animGroup.add(baseMesh);
  baseGroup.push(baseMesh);
  baseGeo.dispose();

  // 3. Waist collar & cradle trim rings
  const waistRingGeo = new THREE.TorusGeometry(L.rWaist + 0.003 * S, 0.0065 * S, 8, latheSeg);
  const waistRing = makeMesh('lamp_waist_ring', waistRingGeo, matTrim);
  waistRing.rotation.x = Math.PI * 0.5;
  waistRing.position.set(0, L.waistY, 0);
  animGroup.add(waistRing);
  waistRingGeo.dispose();

  const cradleRingGeo = new THREE.TorusGeometry(L.rCradle + 0.002 * S, 0.0055 * S, 8, latheSeg);
  const cradleRing = makeMesh('lamp_cradle_ring', cradleRingGeo, matTrim);
  cradleRing.rotation.x = Math.PI * 0.5;
  cradleRing.position.set(0, L.baseTopY - 0.002 * S, 0);
  animGroup.add(cradleRing);
  cradleRingGeo.dispose();

  // 4. Structural base variant (adds/removes meshes cleanly across presets)
  if (L.isRocketFins) {
    const finPts = [
      [0, 0],
      [0.056 * S, 0],
      [0.048 * S, 0.022 * S],
      [0.024 * S, L.baseH * 0.62],
      [0, L.baseH * 0.74]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.012 * S, 0.003 * S, {
      axis: 'z',
      cornerRadius: 0.004 * S,
      bevelSegments: 2
    }));
    const finBoltGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const finAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (const [fi, ang] of finAngles.entries()) {
      const fin = markNamedPart(makeMesh(`lamp_rocket_fin_${fi + 1}`, finGeo, matTrim));
      const rMount = L.rBaseBot * 0.72;
      fin.position.set(Math.sin(ang) * rMount, L.footH * 0.5, Math.cos(ang) * rMount);
      fin.rotation.y = ang - Math.PI * 0.5;
      animGroup.add(fin);
      baseGroup.push(fin);

      const bolt = makeMesh(`lamp_fin_rivet_${fi + 1}`, finBoltGeo, matBody);
      bolt.position.set(Math.sin(ang) * (rMount + 0.016 * S), L.footH + L.baseH * 0.42, Math.cos(ang) * (rMount + 0.016 * S));
      animGroup.add(bolt);
    }
    finGeo.dispose();
    finBoltGeo.dispose();
  } else if (L.isRingedPlinth) {
    const ringOffsets = [
      [L.footH + L.baseH * 0.16, L.rBaseBot * 0.96, 0.007 * S],
      [L.footH + L.baseH * 0.38, L.rBaseBot * 0.79, 0.006 * S],
      [L.footH + L.baseH * 0.54, L.rBaseBot * 0.66, 0.0055 * S]
    ];
    for (const [ri, [ry, rr, tubeR]] of ringOffsets.entries()) {
      const rGeo = new THREE.TorusGeometry(rr, tubeR, 8, latheSeg);
      const rMesh = makeMesh(`lamp_plinth_ring_${ri + 1}`, rGeo, matTrim);
      rMesh.rotation.x = Math.PI * 0.5;
      rMesh.position.set(0, ry, 0);
      animGroup.add(rMesh);
      rGeo.dispose();
    }
    const studGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
    for (let si = 0; si < 6; si++) {
      const ang = (si / 6) * Math.PI * 2 + Math.PI / 6;
      const stud = makeMesh(`lamp_plinth_rivet_${si + 1}`, studGeo, matTrim);
      stud.position.set(Math.sin(ang) * (L.rBaseBot * 0.99), L.footH + L.baseH * 0.08, Math.cos(ang) * (L.rBaseBot * 0.99));
      animGroup.add(stud);
    }
    studGeo.dispose();
  } else {
    const pipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.4));
    for (let vi = 0; vi < 4; vi++) {
      const ang = Math.PI * 0.25 + vi * Math.PI * 0.5;
      const pip = makeMesh(`lamp_vent_louvre_${vi + 1}`, pipGeo, matRubber);
      const rPip = L.rWaist * 1.14;
      pip.position.set(Math.sin(ang) * rPip, L.waistY - 0.016 * S, Math.cos(ang) * rPip);
      pip.rotation.y = ang;
      animGroup.add(pip);
    }
    pipGeo.dispose();
  }

  // 5. Front control bezel (+Z), rotary dimmer pivot, power LED, and retro nameplate decal
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.030 * S, 0.006 * S, 2, 2.4));
  const bezelMesh = markNamedPart(makeMesh('lamp_control_bezel', bezelGeo, matRubber));
  bezelMesh.position.set(0, L.dialY, L.rAtDial - 0.003 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const dimmerPivot = markNamedPart(mountPivotAtLocal('dimmer_pivot', animGroup, [-0.011 * S, L.dialY, L.dialZ], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));
  const dialGeo = makeLatheProfile([
    [0, -0.004 * S],
    [0.012 * S, -0.004 * S],
    [0.012 * S, 0.009 * S],
    [0.010 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 14, null, 36);
  const dialMesh = makeMesh('lamp_dimmer_knob', dialGeo, matTrim);
  dialMesh.rotation.x = Math.PI * 0.5;
  dimmerPivot.add(dialMesh);
  dialGeo.dispose();

  const dialNotchGeo = makeRoundedBox(0.003 * S, 0.008 * S, 0.004 * S, 0.001 * S, 1, 2.2);
  const dialNotch = makeMesh('lamp_dimmer_notch', dialNotchGeo, matBody);
  dialNotch.position.set(0, 0.004 * S, 0.012 * S);
  dimmerPivot.add(dialNotch);
  dialNotchGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  const ledMesh = makeMesh('lamp_power_led', ledGeo, matBulb, false);
  ledMesh.position.set(0.014 * S, L.dialY + 0.008 * S, L.dialZ + 0.001 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_lamp_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ASTRO', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('LAVA 63', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('lamp_brand_plate', bezelMesh, matBadgeDecal, [0.022 * S, 0.012 * S], {
    face: '+z',
    offsetUV: [0.012 * S, -0.009 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 6. Rear power cord grommet, braided cord, and inline rocker switch (-Z for back_34 polish)
  const grommetGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.009 * S, 0.012 * S],
    [0.006 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 12, null, 38);
  const grommetMesh = makeMesh('lamp_cord_grommet', grommetGeo, matRubber);
  grommetMesh.rotation.x = -Math.PI * 0.5;
  grommetMesh.position.set(0, L.footH + 0.018 * S, -(L.rBaseBot - 0.008 * S));
  animGroup.add(grommetMesh);
  grommetGeo.dispose();

  const cordPts = [
    [0, L.footH + 0.018 * S, -(L.rBaseBot - 0.010 * S)],
    [0.004 * S, L.footH + 0.004 * S, -(L.rBaseBot + 0.024 * S)],
    [0.022 * S, 0.0055 * S, -(L.rBaseBot + 0.056 * S)],
    [0.046 * S, 0.0055 * S, -(L.rBaseBot + 0.088 * S)],
    [0.072 * S, 0.0055 * S, -(L.rBaseBot + 0.118 * S)],
    [0.102 * S, 0.0055 * S, -(L.rBaseBot + 0.132 * S)]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0052 * S, lodSeg(20, 12), 8, { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('lamp_power_cord', cordGeo, matCord));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const switchPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.044 * S, 0.005 * S, 2, 2.4));
  const switchPod = markNamedPart(makeMesh('lamp_inline_switch', switchPodGeo, matRubber));
  switchPod.position.set(0.046 * S, 0.009 * S, -(L.rBaseBot + 0.088 * S));
  switchPod.rotation.y = 0.62;
  animGroup.add(switchPod);
  switchPodGeo.dispose();

  const rockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.007 * S, 0.018 * S, 0.002 * S, 1, 2.2));
  const rockerMesh = makeMesh('lamp_switch_rocker', rockerGeo, matTrim);
  rockerMesh.position.set(0.046 * S, 0.0185 * S, -(L.rBaseBot + 0.088 * S));
  rockerMesh.rotation.set(0.16, 0.62, 0);
  animGroup.add(rockerMesh);
  rockerGeo.dispose();

  // 7. Internal heating coil & glowing halogen base bulb
  const coilGeo = new THREE.TorusGeometry(L.rCradle * 0.54, 0.0055 * S, 8, 18);
  const coilMesh = makeMesh('lamp_heater_coil', coilGeo, matTrim);
  coilMesh.rotation.x = Math.PI * 0.5;
  coilMesh.position.set(0, L.vesselBotY + 0.010 * S, 0);
  animGroup.add(coilMesh);
  coilGeo.dispose();

  const bulbGeo = makeSmoothBlob(L.rCradle * 0.34, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0, seed: 3 });
  const bulbMesh = markNamedPart(makeMesh('lamp_heater_bulb', bulbGeo, matBulb, false));
  bulbMesh.position.set(0, L.vesselBotY + 0.012 * S, 0);
  animGroup.add(bulbMesh);
  bulbGeo.dispose();

  // 8. Molten bottom wax pool & rising organic wax blobs under core_pivot
  const waxPoolGeo = makeSmoothBlob(L.rBelly * 0.68, {
    wSeg: lodSeg(16, 10), hSeg: lodSeg(10, 6), amp: 0.11, freq: 2.6,
    scaleX: 1.0, scaleY: 0.36, scaleZ: 0.96, seed: 11
  });
  const waxPool = markNamedPart(makeMesh('lamp_wax_pool', waxPoolGeo, matWax, false));
  waxPool.position.set(0, L.vesselBotY + 0.026 * S, 0);
  animGroup.add(waxPool);
  waxPoolGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.vesselMidY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] },
    idleMotion: { spinRpm: 3, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.35 }
  }));

  const evalVesselInnerR = (u) => {
    if (u <= 0.24) {
      const k = u / 0.24;
      return (L.rCradle * 0.80 + (L.rBelly - L.rCradle * 0.80) * k) - 0.016 * S;
    }
    const k = (u - 0.24) / 0.76;
    return (L.rBelly + (L.rNeck - L.rBelly) * k) - 0.014 * S;
  };

  const blobSpecs = [
    { u: 0.24, r: 0.030, sx: 1.08, sy: 1.28, sz: 0.96, ox: -0.014, oz: 0.012, seed: 21 },
    { u: 0.44, r: 0.026, sx: 0.94, sy: 1.38, sz: 1.02, ox: 0.015,  oz: -0.010, seed: 33 },
    { u: 0.66, r: 0.022, sx: 1.05, sy: 1.18, sz: 0.92, ox: -0.008, oz: -0.008, seed: 47 },
    { u: 0.34, r: 0.019, sx: 0.92, sy: 1.24, sz: 0.95, ox: 0.020,  oz: 0.014, seed: 59 },
    { u: 0.56, r: 0.017, sx: 1.02, sy: 1.12, sz: 0.98, ox: -0.016, oz: 0.010, seed: 71 },
    { u: 0.78, r: 0.015, sx: 0.96, sy: 1.10, sz: 0.94, ox: 0.006,  oz: 0.006, seed: 83 },
    { u: 0.16, r: 0.021, sx: 1.14, sy: 0.92, sz: 1.05, ox: 0.014,  oz: -0.016, seed: 97 }
  ];

  for (let bi = 0; bi < L.waxDensity; bi++) {
    const sp = blobSpecs[bi];
    const maxInnerR = Math.max(0.016 * S, evalVesselInnerR(sp.u));
    const rBlob = Math.min(sp.r * S, maxInnerR * 0.52);
    const maxOffset = Math.max(0, maxInnerR - rBlob * 1.15);
    const dist = Math.hypot(sp.ox * S, sp.oz * S);
    const clampK = dist > maxOffset && dist > 1e-5 ? maxOffset / dist : 1.0;

    const bGeo = makeSmoothBlob(rBlob, {
      wSeg: lodSeg(14, 8), hSeg: lodSeg(10, 6),
      amp: 0.14, freq: 2.4,
      scaleX: sp.sx, scaleY: sp.sy, scaleZ: sp.sz,
      seed: sp.seed
    });
    const blobMesh = makeMesh(`lamp_wax_blob_${bi + 1}`, bGeo, matWax, false);
    blobMesh.userData.allowFloat = true;
    const worldY = L.vesselBotY + sp.u * L.vesselH;
    blobMesh.position.set(sp.ox * S * clampK, worldY - L.vesselMidY, sp.oz * S * clampK);
    corePivot.add(blobMesh);
    bGeo.dispose();
  }

  // Rising micro-droplet pearls for medium-small silhouette contrast
  const dropletGeo = makeSmoothBlob(0.0085 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: 0.95, scaleY: 1.2, scaleZ: 0.95, seed: 109 });
  for (const [di, du, dx, dz] of [[1, 0.30, -0.020, -0.012], [2, 0.52, 0.014, 0.012], [3, 0.72, -0.006, 0.008]]) {
    const drop = makeMesh(`lamp_wax_droplet_${di}`, dropletGeo, matWax, false);
    drop.userData.allowFloat = true;
    drop.position.set(dx * S, (L.vesselBotY + du * L.vesselH) - L.vesselMidY, dz * S);
    corePivot.add(drop);
  }
  dropletGeo.dispose();

  // 9. Translucent tapered glass vessel (watertight lathe, FrontSide, depthWrite: false)
  const vesselGroup = [];
  const glassGeo = makeLatheProfile([
    [0, L.vesselBotY],
    [L.rCradle * 0.84, L.vesselBotY],
    [L.rCradle * 0.94, L.vesselBotY + L.vesselH * 0.04],
    [L.rBelly * 0.95, L.vesselBotY + L.vesselH * 0.14],
    [L.rBelly, L.vesselBotY + L.vesselH * 0.24],
    [L.rBelly * 0.96, L.vesselBotY + L.vesselH * 0.36],
    [L.rBelly * 0.78, L.vesselBotY + L.vesselH * 0.62],
    [L.rNeck * 1.18, L.vesselBotY + L.vesselH * 0.86],
    [L.rNeck, L.vesselTopY],
    [0, L.vesselTopY]
  ], latheSeg, null, 45);
  const glassMesh = markNamedPart(makeMesh('lamp_glass_vessel', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  vesselGroup.push(glassMesh);
  glassGeo.dispose();

  // 10. Spun-metal tapered top cap, trim ring, recessed top vent & finial (top_down polish)
  const capGeo = makeLatheProfile([
    [0, L.capBotY],
    [L.rCapBot, L.capBotY],
    [L.rCapBot * 1.02, L.capBotY + L.capH * 0.14],
    [L.rCapTop * 1.14, L.capBotY + L.capH * 0.78],
    [L.rCapTop, L.capTopY - 0.004 * S],
    [L.rCapTop * 0.82, L.capTopY],
    [L.rCapTop * 0.66, L.capTopY - 0.006 * S],
    [0, L.capTopY - 0.006 * S]
  ], latheSeg, null, 40);
  const capMesh = markNamedPart(makeMesh('lamp_top_cap', capGeo, matBody));
  animGroup.add(capMesh);
  vesselGroup.push(capMesh);
  capGeo.dispose();

  const capRingGeo = new THREE.TorusGeometry(L.rCapBot + 0.002 * S, 0.0045 * S, 8, latheSeg);
  const capRing = makeMesh('lamp_cap_trim_ring', capRingGeo, matTrim);
  capRing.rotation.x = Math.PI * 0.5;
  capRing.position.set(0, L.capBotY + 0.004 * S, 0);
  animGroup.add(capRing);
  capRingGeo.dispose();

  const capVentGeo = makeLatheProfile([
    [0, L.capTopY - 0.007 * S],
    [L.rCapTop * 0.62, L.capTopY - 0.007 * S],
    [L.rCapTop * 0.58, L.capTopY - 0.001 * S],
    [0, L.capTopY - 0.001 * S]
  ], 16, null, 36);
  const capVent = makeMesh('lamp_cap_vent_disc', capVentGeo, matRubber);
  animGroup.add(capVent);
  capVentGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, L.capTopY - 0.002 * S],
    [0.011 * S, L.capTopY - 0.002 * S],
    [0.009 * S, L.capTopY + 0.009 * S],
    [0.003 * S, L.capTopY + 0.013 * S],
    [0, L.capTopY + 0.014 * S]
  ], 14, null, 38);
  const finialMesh = markNamedPart(makeMesh('lamp_cap_finial', finialGeo, matTrim));
  animGroup.add(finialMesh);
  vesselGroup.push(finialMesh);
  finialGeo.dispose();

  // 11. Standard sockets & analytical colliders
  addSocket('top_stack', animGroup, [0, L.capTopY + 0.014 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(baseGroup, {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(vesselGroup, {
    name: 'col_lamp_vessel',
    type: 'box',
    parentNode: animGroup,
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
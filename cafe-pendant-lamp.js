// Asset: cafe_pendant_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama + sway_pivot & core_pivot
// Silhouette: Ceiling canopy -> braided cord -> ventilated brass neck w/ rotary switch -> enameled shade -> ST64 Edison bulb & optional wire cage

export const meta = {
  id: 'cafe_pendant_lamp',
  name: 'Cafe Pendant Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.40,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['hangable_ceiling', 'emissive_luminaire', 'pendulum_sway', 'customizable_colorway'],
  sceneTags: ['cafe', 'bistro', 'pendant', 'lamp', 'lighting', 'interior', 'vintage', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of ceiling canopy flange for ceiling junction mounting',
    slot_1: 'Center of Edison bulb filament for warm light halo or dust-mote VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'espresso_brass',
      options: ['espresso_brass', 'sage_enamel', 'terracotta_copper']
    },
    shadeStyle: {
      type: 'select',
      group: 'structure',
      default: 'bell_dome',
      options: ['bell_dome', 'factory_flare', 'tiered_bistro']
    },
    hasWireCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    shadeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.64,
      step: 0.02
    },
    dropHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.85,
      max: 1.65,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Espresso Bistro Pendant',
      values: { colorway: 'espresso_brass', shadeStyle: 'bell_dome', hasWireCage: true, shadeWidth: 0.48, dropHeight: 1.20, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Counter Mini',
      values: { colorway: 'sage_enamel', shadeStyle: 'bell_dome', hasWireCage: false, shadeWidth: 0.36, dropHeight: 0.85, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Roastery Barn Lamp',
      values: { colorway: 'terracotta_copper', shadeStyle: 'factory_flare', hasWireCage: true, shadeWidth: 0.64, dropHeight: 1.60, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Warm Glow',
      values: { colorway: 'espresso_brass', shadeStyle: 'bell_dome', hasWireCage: true, shadeWidth: 0.50, dropHeight: 1.25, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tiered Parisian Bistro',
      values: { colorway: 'sage_enamel', shadeStyle: 'tiered_bistro', hasWireCage: false, shadeWidth: 0.54, dropHeight: 1.15, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_wall_sconce',
    'cafe_counter_table_lamp',
    'neon_coffee_sign',
    'brass_track_spotlight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['espresso_brass', 'sage_enamel', 'terracotta_copper'], 'espresso_brass');
  const shadeStyle = pick(options.shadeStyle, ['bell_dome', 'factory_flare', 'tiered_bistro'], 'bell_dome');
  const hasWireCage = options.hasWireCage !== undefined ? Boolean(options.hasWireCage) : true;
  const shadeWidth = clamp(options.shadeWidth, 0.36, 0.64, 0.48);
  const dropHeight = clamp(options.dropHeight, 0.85, 1.65, 1.20);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, shadeStyle, hasWireCage, shadeWidth, dropHeight, nightMode, scale: scaleVal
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
    espresso_brass: {
      shade: '#2E2420',
      interior: '#F5EBDC',
      brass: '#D4A24C',
      iron: '#3A4048',
      cord: '#3A332E',
      glass: '#E2F2FA',
      glow: '#FF9E2C',
      badgeBg: '#231A16'
    },
    sage_enamel: {
      shade: '#4D735C',
      interior: '#FAF3E6',
      brass: '#D8AE5E',
      iron: '#3F4744',
      cord: '#7E6A52',
      glass: '#E6F5FA',
      glow: '#FFB347',
      badgeBg: '#2E4738'
    },
    terracotta_copper: {
      shade: '#B5583D',
      interior: '#F8EFE2',
      brass: '#C97A4B',
      iron: '#3A3638',
      cord: '#35383E',
      glass: '#E8F2F8',
      glow: '#FFA630',
      badgeBg: '#6E3220'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.espresso_brass;

  const S = scaleVal;
  const totalH = dropHeight * S;
  const shadeW = shadeWidth * S;
  const rShadeRim = shadeW * 0.5;
  const shadeHRatio = shadeStyle === 'factory_flare' ? 0.44 : (shadeStyle === 'tiered_bistro' ? 0.54 : 0.62);
  const shadeH = shadeW * shadeHRatio;
  const canopyH = 0.052 * S;
  const rCanopy = 0.088 * S;
  const strainH = 0.032 * S;
  const canopyTopY = totalH;
  const canopyBotY = totalH - canopyH;
  const swayPivotY = canopyBotY - strainH * 0.65;
  const ventH = 0.092 * S;
  const rVent = 0.044 * S;
  const rCord = 0.0085 * S;
  const rBulb = 0.040 * S;
  const bulbH = 0.132 * S;
  const bottomAllowance = hasWireCage ? 0.13 * S : 0.07 * S;
  const cordLen = Math.max(0.24 * S, swayPivotY - ventH - shadeH - bottomAllowance);
  const finialTopLocalY = -cordLen;
  const shadeTopLocalY = finialTopLocalY - ventH;
  const shadeRimLocalY = shadeTopLocalY - shadeH;
  const socketDrop = Math.max(0.062 * S, shadeH * 0.54);
  const socketBotLocalY = shadeTopLocalY - socketDrop;
  const bulbCenterLocalY = socketBotLocalY - bulbH * 0.46;
  const bulbBotLocalY = socketBotLocalY - bulbH;
  const rCageTop = 0.034 * S;
  const rCageMid = Math.min(rShadeRim - 0.028 * S, Math.max(rBulb + 0.032 * S, 0.074 * S));
  const rCageBot = 0.042 * S;
  const cageTopLocalY = socketBotLocalY + 0.016 * S;
  const cageMidLocalY = bulbCenterLocalY - 0.008 * S;
  const cageBotLocalY = bulbBotLocalY - 0.032 * S;

  const L = strictLayout({
    S, totalH, shadeW, rShadeRim, shadeH, canopyH, rCanopy, strainH,
    canopyTopY, canopyBotY, swayPivotY, ventH, rVent, rCord,
    rBulb, bulbH, cordLen, finialTopLocalY, shadeTopLocalY, shadeRimLocalY,
    socketDrop, socketBotLocalY, bulbCenterLocalY, bulbBotLocalY,
    rCageTop, rCageMid, rCageBot, cageTopLocalY, cageMidLocalY, cageBotLocalY
  });

  const matShade = makeMat('mat_lamp_shade', 'primary_surface', {
    color: pal.shade,
    roughness: 0.36,
    metalness: 0.06,
    clearcoat: 0.35,
    clearcoatRoughness: 0.24,
    weathering: roleProfile.weatheringPreset
  });
  const matInterior = makeMat('mat_lamp_interior', 'secondary_trim', {
    color: pal.interior,
    roughness: 0.62,
    metalness: 0.02
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_lamp_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.38,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matCord = makeMat('mat_lamp_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 2
  });
  const matFilament = makeMat('mat_lamp_filament', 'emissive_core', {
    color: pal.glow,
    roughness: 0.14,
    metalness: 0.10,
    emissive: pal.glow,
    emissiveIntensity: nightMode ? 1.85 : 0.32,
    dayEmissive: pal.glow,
    dayEmissiveIntensity: 0.32,
    nightEmissive: pal.glow,
    nightEmissiveIntensity: 1.85
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.espresso_brass;
    if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
    if (matByName.mat_lamp_interior) matByName.mat_lamp_interior.color.set(p.interior);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_cord) matByName.mat_lamp_cord.color.set(p.cord);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_filament) {
      matByName.mat_lamp_filament.color.set(p.glow);
      setDayEmissive(matByName.mat_lamp_filament, p.glow, 0.32);
      setNightEmissive(matByName.mat_lamp_filament, p.glow, 1.85);
    }
  });

  const radialSeg = lodSeg(24, 14);

  // 1. Ceiling Canopy Assembly (static on animGroup)
  const canopyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.canopyTopY],
    [L.rCanopy * 1.06, L.canopyTopY],
    [L.rCanopy * 1.06, L.canopyTopY - 0.010 * S],
    [L.rCanopy * 0.94, L.canopyTopY - 0.014 * S],
    [L.rCanopy * 0.86, L.canopyTopY - 0.028 * S],
    [L.rCanopy * 0.56, L.canopyBotY + 0.006 * S],
    [L.rCanopy * 0.34, L.canopyBotY],
    [0, L.canopyBotY]
  ], radialSeg));
  const canopyMesh = markNamedPart(makeMesh('lamp_canopy_base', canopyGeo, matShade));
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const canopyRingGeo = new THREE.TorusGeometry(L.rCanopy * 0.94, 0.0065 * S, 8, radialSeg);
  const canopyRing = makeMesh('lamp_canopy_trim_ring', canopyRingGeo, matBrass);
  canopyRing.rotation.x = Math.PI * 0.5;
  canopyRing.position.set(0, L.canopyTopY - 0.013 * S, 0);
  animGroup.add(canopyRing);
  canopyRingGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const screw = makeMesh(`lamp_canopy_screw_${i + 1}`, screwGeo, matBrass);
    screw.scale.set(1.0, 0.65, 1.0);
    screw.position.set(Math.cos(ang) * L.rCanopy * 0.78, L.canopyTopY - 0.022 * S, Math.sin(ang) * L.rCanopy * 0.78);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  const strainGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.canopyBotY + 0.012 * S],
    [0.026 * S, L.canopyBotY + 0.012 * S],
    [0.026 * S, L.canopyBotY - 0.006 * S],
    [0.018 * S, L.canopyBotY - 0.014 * S],
    [0.016 * S, L.canopyBotY - L.strainH],
    [0, L.canopyBotY - L.strainH]
  ], lodSeg(16, 10)));
  const strainMesh = markNamedPart(makeMesh('lamp_strain_relief', strainGeo, matBrass));
  animGroup.add(strainMesh);
  strainGeo.dispose();

  // 2. Pendulum Sway Pivot (Zeroed Rest Pose)
  const swayPivot = markNamedPart(mountPivotAtLocal('sway_pivot', animGroup, [0, L.swayPivotY, 0], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 2.2, swayHz: 0.45 }
  }));

  // 3. Braided Cord + Mid Adjuster Bead
  const cordGeo = makeTaperedTube([
    [0, 0.014 * S, 0],
    [0.002 * S, -L.cordLen * 0.33, 0.001 * S],
    [-0.002 * S, -L.cordLen * 0.66, -0.001 * S],
    [0, -L.cordLen - 0.016 * S, 0]
  ], L.rCord, { tubularSeg: 12, radialSeg: 8, capEnds: true });
  const cordMesh = markNamedPart(makeMesh('lamp_braided_cord', cordGeo, matCord));
  swayPivot.add(cordMesh);
  cordGeo.dispose();

  const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.018 * S],
    [0.014 * S, 0.016 * S],
    [0.019 * S, 0.006 * S],
    [0.019 * S, -0.006 * S],
    [0.014 * S, -0.016 * S],
    [0, -0.018 * S]
  ], lodSeg(14, 10)));
  const cordBead = makeMesh('lamp_cord_adjuster_bead', beadGeo, matBrass);
  cordBead.position.set(0, -L.cordLen * 0.28, 0);
  swayPivot.add(cordBead);
  beadGeo.dispose();

  // 4. Ventilated Brass Neck Housing + Cooling Louvers + Asymmetric Rotary Switch
  const ventGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.finialTopLocalY + 0.014 * S],
    [0.016 * S, L.finialTopLocalY + 0.014 * S],
    [0.022 * S, L.finialTopLocalY + 0.002 * S],
    [0.036 * S, L.finialTopLocalY - 0.014 * S],
    [L.rVent * 0.94, L.finialTopLocalY - 0.026 * S],
    [L.rVent * 1.04, L.finialTopLocalY - 0.042 * S],
    [L.rVent * 0.96, L.finialTopLocalY - 0.058 * S],
    [L.rVent * 1.12, L.shadeTopLocalY + 0.014 * S],
    [L.rVent * 1.24, L.shadeTopLocalY - 0.006 * S],
    [0, L.shadeTopLocalY - 0.006 * S]
  ], radialSeg));
  const ventMesh = markNamedPart(makeMesh('lamp_vent_housing', ventGeo, matBrass));
  swayPivot.add(ventMesh);
  ventGeo.dispose();

  const ventRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.036 * S, 0.014 * S, 0.003 * S, 1, 2.5));
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI * 2) / 6;
    const rib = makeMesh(`lamp_vent_rib_${i + 1}`, ventRibGeo, matIron);
    rib.position.set(
      Math.cos(ang) * (L.rVent * 0.98),
      L.finialTopLocalY - 0.048 * S,
      Math.sin(ang) * (L.rVent * 0.98)
    );
    rib.rotation.y = -ang + Math.PI * 0.5;
    swayPivot.add(rib);
  }
  ventRibGeo.dispose();

  // Asymmetric vintage rotary paddle switch on +X side of neck
  const switchBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [0.013 * S, -0.014 * S],
    [0.013 * S, 0.018 * S],
    [0.009 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 12));
  const switchBoss = markNamedPart(makeMesh('lamp_rotary_switch_boss', switchBossGeo, matIron));
  switchBoss.rotation.z = -Math.PI * 0.5;
  switchBoss.position.set(L.rVent * 0.96, L.finialTopLocalY - 0.062 * S, 0);
  swayPivot.add(switchBoss);
  switchBossGeo.dispose();

  const switchKeyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.006 * S, -0.024 * S],
    [0.006 * S, -0.024 * S],
    [0.010 * S, 0.024 * S],
    [-0.010 * S, 0.024 * S]
  ], 0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  const switchKey = markNamedPart(makeMesh('lamp_rotary_switch_key', switchKeyGeo, matBrass));
  switchKey.rotation.set(0.32, Math.PI * 0.5, 0);
  switchKey.position.set(L.rVent * 0.96 + 0.025 * S, L.finialTopLocalY - 0.062 * S, 0);
  swayPivot.add(switchKey);
  switchKeyGeo.dispose();

  const switchDotGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const switchDot = makeMesh('lamp_switch_indicator', switchDotGeo, matFilament, false);
  switchDot.position.set(L.rVent * 0.96 + 0.016 * S, L.finialTopLocalY - 0.050 * S, 0.009 * S);
  swayPivot.add(switchDot);
  switchDotGeo.dispose();

  // 5. Primary Hero Shade (Outer Enamel Shell + Recessed Warm Reflector Lining + Brass Rim)
  const rNeck = L.rVent * 1.18;
  const buildShadeOuterCurve = () => {
    if (shadeStyle === 'factory_flare') {
      return [
        [rNeck, L.shadeTopLocalY],
        [rNeck + (L.rShadeRim - rNeck) * 0.20, L.shadeTopLocalY - L.shadeH * 0.14],
        [rNeck + (L.rShadeRim - rNeck) * 0.56, L.shadeTopLocalY - L.shadeH * 0.40],
        [rNeck + (L.rShadeRim - rNeck) * 0.86, L.shadeTopLocalY - L.shadeH * 0.72],
        [L.rShadeRim, L.shadeRimLocalY + 0.010 * S],
        [L.rShadeRim + 0.006 * S, L.shadeRimLocalY]
      ];
    }
    if (shadeStyle === 'tiered_bistro') {
      return [
        [rNeck, L.shadeTopLocalY],
        [rNeck + (L.rShadeRim - rNeck) * 0.36, L.shadeTopLocalY - L.shadeH * 0.10],
        [rNeck + (L.rShadeRim - rNeck) * 0.64, L.shadeTopLocalY - L.shadeH * 0.36],
        [rNeck + (L.rShadeRim - rNeck) * 0.68, L.shadeTopLocalY - L.shadeH * 0.44],
        [rNeck + (L.rShadeRim - rNeck) * 0.90, L.shadeTopLocalY - L.shadeH * 0.72],
        [L.rShadeRim, L.shadeRimLocalY + 0.010 * S],
        [L.rShadeRim + 0.006 * S, L.shadeRimLocalY]
      ];
    }
    return [
      [rNeck, L.shadeTopLocalY],
      [rNeck + (L.rShadeRim - rNeck) * 0.42, L.shadeTopLocalY - L.shadeH * 0.12],
      [rNeck + (L.rShadeRim - rNeck) * 0.74, L.shadeTopLocalY - L.shadeH * 0.38],
      [rNeck + (L.rShadeRim - rNeck) * 0.93, L.shadeTopLocalY - L.shadeH * 0.70],
      [L.rShadeRim, L.shadeRimLocalY + 0.012 * S],
      [L.rShadeRim + 0.005 * S, L.shadeRimLocalY]
    ];
  };

  const outerCurve = buildShadeOuterCurve();
  const wallT = 0.011 * S;
  const shadeOuterPairs = [[0, L.shadeTopLocalY + 0.005 * S], ...outerCurve];
  shadeOuterPairs.push([L.rShadeRim - wallT, L.shadeRimLocalY - 0.003 * S]);
  for (let i = outerCurve.length - 2; i >= 0; i--) {
    const [rx, ry] = outerCurve[i];
    shadeOuterPairs.push([Math.max(0.015 * S, rx - wallT), ry - wallT * 0.5]);
  }
  shadeOuterPairs.push([0, L.shadeTopLocalY - wallT]);

  const shadeOuterGeo = makeLatheProfile(shadeOuterPairs, lodSeg(30, 18));
  const shadeOuterMesh = markNamedPart(makeMesh('lamp_shade_outer', shadeOuterGeo, matShade));
  swayPivot.add(shadeOuterMesh);
  shadeOuterGeo.dispose();

  // Warm cream inner reflector lining (stepped inward by 0.008*S to prevent any coplanar Z-fighting)
  const linerOffset = wallT + 0.007 * S;
  const linerThick = 0.004 * S;
  const innerLinerPairs = [[0, L.shadeTopLocalY - linerOffset]];
  for (let i = 0; i < outerCurve.length - 1; i++) {
    const [rx, ry] = outerCurve[i];
    innerLinerPairs.push([Math.max(0.018 * S, rx - linerOffset), Math.max(L.shadeRimLocalY + 0.014 * S, ry - linerOffset * 0.4)]);
  }
  for (let i = outerCurve.length - 2; i >= 0; i--) {
    const [rx, ry] = outerCurve[i];
    innerLinerPairs.push([Math.max(0.014 * S, rx - linerOffset - linerThick), Math.max(L.shadeRimLocalY + 0.014 * S, ry - linerOffset * 0.4 - linerThick * 0.5)]);
  }
  innerLinerPairs.push([0, L.shadeTopLocalY - linerOffset - linerThick]);

  const shadeInnerGeo = makeLatheProfile(innerLinerPairs, lodSeg(26, 16));
  const shadeInnerMesh = markNamedPart(makeMesh('lamp_shade_inner_reflector', shadeInnerGeo, matInterior));
  swayPivot.add(shadeInnerMesh);
  shadeInnerGeo.dispose();

  const rimBeadGeo = new THREE.TorusGeometry(L.rShadeRim, 0.009 * S, 10, lodSeg(30, 18));
  const rimBead = markNamedPart(makeMesh('lamp_shade_rim_bead', rimBeadGeo, matBrass));
  rimBead.rotation.x = Math.PI * 0.5;
  rimBead.position.set(0, L.shadeRimLocalY, 0);
  swayPivot.add(rimBead);
  rimBeadGeo.dispose();

  // Crown mounting rivets (detail for top_down and back_34 views)
  const crownRivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rPos = rNeck * 1.12;
    const crownRivet = makeMesh(`lamp_crown_rivet_${i + 1}`, crownRivetGeo, matBrass);
    crownRivet.position.set(Math.cos(ang) * rPos, L.shadeTopLocalY - 0.008 * S, Math.sin(ang) * rPos);
    swayPivot.add(crownRivet);
  }
  crownRivetGeo.dispose();

  // Front roastery medallion badge decal on +Z slope of shade
  const matBadgeDecal = makeCanvasDecal('mat_lamp_roastery_badge', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5EBDC';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAFE', cx, cy - 16, w * 0.62);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('EST. 1928', cx, cy + 28, w * 0.56);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.35, clipCircle: true });
  const badgeDia = Math.min(0.088 * S, L.shadeH * 0.34);
  mountSurfaceDecal('lamp_roastery_medallion', shadeOuterMesh, matBadgeDecal, [badgeDia, badgeDia], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -L.shadeH * 0.08],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: swayPivot
  });

  // 6. Optional Tiered Bistro Glare-Shield Louver Ring (structure variant)
  if (shadeStyle === 'tiered_bistro') {
    const tierTopY = L.shadeRimLocalY - 0.028 * S;
    const tierBotY = tierTopY - 0.044 * S;
    const rTierTop = L.rShadeRim * 0.84;
    const rTierBot = L.rShadeRim * 0.66;
    const tierThick = 0.008 * S;
    const tierGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rTierTop, tierTopY],
      [rTierBot, tierBotY],
      [rTierBot - tierThick, tierBotY],
      [rTierTop - tierThick, tierTopY],
      [rTierTop, tierTopY]
    ], lodSeg(28, 16)));
    const tierRing = markNamedPart(makeMesh('lamp_tiered_louver_ring', tierGeo, matBrass));
    swayPivot.add(tierRing);
    tierGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
      const pTop = [Math.cos(ang) * (L.rShadeRim * 0.88), L.shadeRimLocalY + 0.010 * S, Math.sin(ang) * (L.rShadeRim * 0.88)];
      const pBot = [Math.cos(ang) * (rTierTop - tierThick * 0.5), tierTopY - 0.008 * S, Math.sin(ang) * (rTierTop - tierThick * 0.5)];
      makeStrutBetween(`lamp_tier_strut_${i + 1}`, pTop, pBot, 0.0055 * S, matBrass, { embed: 0.010 * S, radialSeg: 8, parent: swayPivot });
    }
  }

  // 7. Brass E27 Socket Cup + Edison ST64 Bulb (core_pivot)
  const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.shadeTopLocalY - 0.004 * S],
    [0.028 * S, L.shadeTopLocalY - 0.004 * S],
    [0.028 * S, L.socketBotLocalY + 0.024 * S],
    [0.032 * S, L.socketBotLocalY + 0.018 * S],
    [0.032 * S, L.socketBotLocalY + 0.008 * S],
    [0.024 * S, L.socketBotLocalY],
    [0, L.socketBotLocalY]
  ], lodSeg(18, 12)));
  const socketMesh = markNamedPart(makeMesh('lamp_bulb_socket_cup', socketGeo, matBrass));
  swayPivot.add(socketMesh);
  socketGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', swayPivot, [0, L.bulbCenterLocalY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const bulbLocalTop = L.socketBotLocalY - L.bulbCenterLocalY + 0.008 * S;
  const bulbLocalBot = L.bulbBotLocalY - L.bulbCenterLocalY;

  const stemGeo = makeLatheProfile([
    [0, bulbLocalTop],
    [0.010 * S, bulbLocalTop],
    [0.007 * S, 0.018 * S],
    [0.004 * S, -0.010 * S],
    [0, -0.012 * S]
  ], 10);
  const stemMesh = makeMesh('lamp_bulb_stem', stemGeo, matIron, false);
  corePivot.add(stemMesh);
  stemGeo.dispose();

  for (const sx of [-1, 1]) {
    const filPts = [
      [sx * 0.004 * S, 0.014 * S, 0],
      [sx * 0.014 * S, 0.002 * S, 0.006 * S],
      [sx * 0.012 * S, -0.022 * S, -0.005 * S],
      [0, -0.034 * S, 0]
    ];
    const filGeo = makeTaperedTube(filPts, 0.0026 * S, { tubularSeg: 10, radialSeg: 6, capEnds: true });
    const filMesh = makeMesh(`lamp_filament_coil_${sx > 0 ? 'l' : 'r'}`, filGeo, matFilament, false);
    corePivot.add(filMesh);
    filGeo.dispose();
  }

  const bulbGlassGeo = makeLatheProfile([
    [0, bulbLocalTop],
    [0.020 * S, bulbLocalTop],
    [0.022 * S, bulbLocalTop - 0.018 * S],
    [L.rBulb * 0.84, 0.012 * S],
    [L.rBulb, -0.014 * S],
    [L.rBulb * 0.82, bulbLocalBot + 0.022 * S],
    [L.rBulb * 0.34, bulbLocalBot + 0.005 * S],
    [0, bulbLocalBot]
  ], lodSeg(22, 14));
  const bulbGlassMesh = markNamedPart(makeMesh('lamp_bulb_glass', bulbGlassGeo, matGlass, false));
  corePivot.add(bulbGlassMesh);
  bulbGlassGeo.dispose();

  // 8. Optional Industrial Wire Guard Cage (adds/removes meshes)
  if (hasWireCage) {
    const collarGeo = new THREE.TorusGeometry(L.rCageTop, 0.006 * S, 8, lodSeg(18, 12));
    const cageCollar = markNamedPart(makeMesh('lamp_cage_collar', collarGeo, matBrass));
    cageCollar.rotation.x = Math.PI * 0.5;
    cageCollar.position.set(0, L.cageTopLocalY, 0);
    swayPivot.add(cageCollar);
    collarGeo.dispose();

    const midRingGeo = new THREE.TorusGeometry(L.rCageMid, 0.0042 * S, 8, lodSeg(22, 14));
    const cageMidRing = markNamedPart(makeMesh('lamp_cage_mid_ring', midRingGeo, matBrass));
    cageMidRing.rotation.x = Math.PI * 0.5;
    cageMidRing.position.set(0, L.cageMidLocalY, 0);
    swayPivot.add(cageMidRing);
    midRingGeo.dispose();

    const botRingGeo = new THREE.TorusGeometry(L.rCageBot, 0.0048 * S, 8, lodSeg(18, 12));
    const cageBotRing = markNamedPart(makeMesh('lamp_cage_bottom_ring', botRingGeo, matBrass));
    cageBotRing.rotation.x = Math.PI * 0.5;
    cageBotRing.position.set(0, L.cageBotLocalY, 0);
    swayPivot.add(cageBotRing);
    botRingGeo.dispose();

    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI * 2) / 6;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * L.rCageTop, L.cageTopLocalY, sa * L.rCageTop],
        [ca * (L.rCageMid * 0.88), (L.cageTopLocalY + L.cageMidLocalY) * 0.5, sa * (L.rCageMid * 0.88)],
        [ca * L.rCageMid, L.cageMidLocalY, sa * L.rCageMid],
        [ca * (L.rCageMid * 0.82), (L.cageMidLocalY + L.cageBotLocalY) * 0.5, sa * (L.rCageMid * 0.82)],
        [ca * L.rCageBot, L.cageBotLocalY, sa * L.rCageBot]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.0038 * S, { tubularSeg: 10, radialSeg: 6, capEnds: true });
      const ribMesh = makeMesh(`lamp_cage_rib_${i + 1}`, ribGeo, matBrass);
      swayPivot.add(ribMesh);
      ribGeo.dispose();
    }

    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI) / 3;
      const pA = [Math.cos(ang) * L.rCageBot, L.cageBotLocalY, Math.sin(ang) * L.rCageBot];
      const pB = [-Math.cos(ang) * L.rCageBot, L.cageBotLocalY, -Math.sin(ang) * L.rCageBot];
      makeStrutBetween(`lamp_cage_cross_${i + 1}`, pA, pB, 0.0034 * S, matBrass, { embed: 0.004 * S, radialSeg: 6, parent: swayPivot });
    }

    const botFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.cageBotLocalY + 0.006 * S],
      [0.010 * S, L.cageBotLocalY + 0.002 * S],
      [0.012 * S, L.cageBotLocalY - 0.008 * S],
      [0.005 * S, L.cageBotLocalY - 0.020 * S],
      [0, L.cageBotLocalY - 0.024 * S]
    ], 12));
    const botFinial = makeMesh('lamp_cage_finial', botFinialGeo, matBrass);
    swayPivot.add(botFinial);
    botFinialGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.canopyTopY, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('slot_1', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([canopyMesh, strainMesh], {
    name: 'col_lamp_canopy',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(swayPivot, {
    name: 'col_lamp_pendant',
    type: 'capsule',
    parentNode: swayPivot,
    axis: 'y',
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
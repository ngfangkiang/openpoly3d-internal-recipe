// Asset: emerald_green_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Vintage Emerald Banker's Desk Lamp with articulated tilting cased-glass shade,
// recessed brass pen tray, beaded pull-chain switch, and day/night Edison filament glow.

export const meta = {
  id: 'emerald_green_lamp',
  name: 'Emerald Green Banker Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['lamp', 'green', 'emerald', 'banker', 'desk', 'lighting', 'vintage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    light_emitter: 'Warm downward light origin inside the emerald shade for point/spot lights or moth VFX',
    base_tray_slot: 'Front brass desk tray slot on the plinth for small stationery or pickup props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_brass',
      options: ['emerald_brass', 'jade_bronze', 'malachite_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stemHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.58,
      step: 0.02
    },
    hasPullChainAndTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    shadeTilt: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      min: 0.75,
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Emerald & Brass',
      values: { colorway: 'emerald_brass', accentColor: '', stemHeight: 0.42, hasPullChainAndTray: true, shadeTilt: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Jade Study Lamp',
      values: { colorway: 'jade_bronze', accentColor: '', stemHeight: 0.32, hasPullChainAndTray: false, shadeTilt: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Library Banker Lamp',
      values: { colorway: 'emerald_brass', accentColor: '', stemHeight: 0.56, hasPullChainAndTray: true, shadeTilt: 0.4, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Midnight Reading Glow',
      values: { colorway: 'emerald_brass', accentColor: '#FFB347', stemHeight: 0.44, hasPullChainAndTray: true, shadeTilt: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Malachite Chrome Architect',
      values: { colorway: 'malachite_chrome', accentColor: '#7CFFB2', stemHeight: 0.50, hasPullChainAndTray: false, shadeTilt: 0.7, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'vintage_brass_desk_clock',
    'leather_blotter_pad',
    'stained_glass_table_lamp',
    'wall_sconce_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_brass', 'jade_bronze', 'malachite_chrome'], 'emerald_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stemHeight = clamp(options.stemHeight, 0.32, 0.58, 0.42);
  const hasPullChainAndTray = options.hasPullChainAndTray !== undefined ? Boolean(options.hasPullChainAndTray) : true;
  const shadeTilt = clamp(options.shadeTilt, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, stemHeight, hasPullChainAndTray, shadeTilt, nightMode, scale: scaleVal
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
    emerald_brass: {
      shade: '#1B8A5A',
      brass: '#D4A24C',
      wood: '#5A3A24',
      felt: '#1B4A34',
      liner: '#FFF3DA',
      cord: '#3A2C22',
      glow: '#FFB347'
    },
    jade_bronze: {
      shade: '#2B9A6E',
      brass: '#A67A4B',
      wood: '#453022',
      felt: '#214232',
      liner: '#F9F0DC',
      cord: '#2F2620',
      glow: '#FF9E2C'
    },
    malachite_chrome: {
      shade: '#127A56',
      brass: '#C2CCD6',
      wood: '#3A414A',
      felt: '#1A3E35',
      liner: '#F2FAF6',
      cord: '#2B3038',
      glow: '#FFE08A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = 0.25 * S;
  const baseD = 0.22 * S;
  const feltH = 0.008 * S;
  const plinthLowerH = 0.028 * S;
  const plinthLowerTopY = feltH + plinthLowerH - 0.002 * S;
  const plinthUpperW = baseW * 0.82;
  const plinthUpperD = baseD * 0.74;
  const plinthUpperH = 0.022 * S;
  const plinthUpperZ = -0.014 * S;
  const plinthUpperTopY = plinthLowerTopY + plinthUpperH - 0.004 * S;
  const stemZ = -0.028 * S;
  const collarBaseY = plinthUpperTopY - 0.004 * S;
  const collarTopY = collarBaseY + 0.044 * S;
  const stemSpanH = stemHeight * S;
  const yokeY = collarTopY + stemSpanH * 0.62;
  const shadePivotY = yokeY + 0.068 * S;
  const shadePivotZ = 0.036 * S;
  const shadeW = 0.28 * S;
  const shadeHalfW = shadeW * 0.5;
  const yokeArmOutX = shadeHalfW + 0.018 * S;
  const tiltRad = (shadeTilt - 0.25) * 0.65;
  const rStem = 0.013 * S;
  const rYoke = 0.0085 * S;
  const rCord = 0.0065 * S;
  const rBead = 0.0055 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseD, feltH, plinthLowerH, plinthLowerTopY,
    plinthUpperW, plinthUpperD, plinthUpperH, plinthUpperZ, plinthUpperTopY,
    stemZ, collarBaseY, collarTopY, stemSpanH, yokeY,
    shadePivotY, shadePivotZ, shadeW, shadeHalfW, yokeArmOutX,
    tiltRad, rStem, rYoke, rCord, rBead, smoothness
  });

  const matEmerald = makeMat('mat_lamp_emerald', 'primary_surface', {
    color: pal.shade,
    roughness: 0.14,
    metalness: 0.08,
    clearcoat: 0.85,
    clearcoatRoughness: 0.08,
    dayEmissive: pal.shade,
    dayEmissiveIntensity: 0.04,
    nightEmissive: pal.shade,
    nightEmissiveIntensity: 0.28
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03
  });
  const matFelt = makeMat('mat_lamp_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matCord = makeMat('mat_lamp_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matLiner = makeMat('mat_lamp_liner', 'secondary_trim', {
    color: pal.liner,
    roughness: 0.34,
    metalness: 0.02,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.65 : 0.06,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  const matBulbGlass = makeMat('mat_lamp_bulb_glass', 'glass_clear', {
    color: '#FFF8E8',
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matFilament = makeMat('mat_lamp_filament', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_emerald) {
      matByName.mat_lamp_emerald.color.set(p.shade);
      setDayEmissive(matByName.mat_lamp_emerald, p.shade, 0.04);
      setNightEmissive(matByName.mat_lamp_emerald, p.shade, 0.28);
    }
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_felt) matByName.mat_lamp_felt.color.set(p.felt);
    if (matByName.mat_lamp_cord) matByName.mat_lamp_cord.color.set(p.cord);
    if (matByName.mat_lamp_liner) {
      matByName.mat_lamp_liner.color.set(p.liner);
      setDayEmissive(matByName.mat_lamp_liner, gHex, 0.06);
      setNightEmissive(matByName.mat_lamp_liner, gHex, 0.65);
    }
    if (matByName.mat_lamp_filament) {
      matByName.mat_lamp_filament.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_filament, gHex, 0.22);
      setNightEmissive(matByName.mat_lamp_filament, gHex, 1.65);
    }
  });

  // 1. Stepped Plinth Base & Rear Cord Hardware
  const feltGeo = makeRoundedBox(L.baseW * 0.96, L.feltH, L.baseD * 0.96, 0.004 * S, 2, L.smoothness);
  const feltMesh = makeMesh('lamp_felt_pad', feltGeo, matFelt);
  feltMesh.position.set(0, L.feltH * 0.5, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const lowerPlinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.baseW, L.plinthLowerH, L.baseD, 0.010 * S, 2, L.smoothness, 0.94)
  );
  const lowerPlinth = markNamedPart(makeMesh('lamp_plinth_lower', lowerPlinthGeo, matWood));
  lowerPlinth.position.set(0, L.feltH + L.plinthLowerH * 0.5 - 0.002 * S, 0);
  animGroup.add(lowerPlinth);
  lowerPlinthGeo.dispose();

  const upperPlinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthUpperW, L.plinthUpperH, L.plinthUpperD, 0.009 * S, 2, L.smoothness, 0.92)
  );
  const upperPlinth = markNamedPart(makeMesh('lamp_plinth_upper', upperPlinthGeo, matBrass));
  upperPlinth.position.set(0, L.plinthLowerTopY + L.plinthUpperH * 0.5 - 0.004 * S, L.plinthUpperZ);
  animGroup.add(upperPlinth);
  upperPlinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.018 * S, 0.005 * S],
    [0.015 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`lamp_corner_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.baseW * 0.42), 0.001 * S, sz * (L.baseD * 0.40));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_lamp_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(7, 7, w - 14, h - 14);
    ctx2d.fillStyle = '#F7D77E';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EMERALD NO.4', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 80, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('lamp_maker_plaque', lowerPlinth, matPlaque, [0.088 * S, 0.018 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.042 * S, 0.010 * S],
    [0.032 * S, 0.018 * S],
    [0.028 * S, 0.028 * S],
    [0.020 * S, 0.038 * S],
    [0.018 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 18));
  const collarMesh = markNamedPart(makeMesh('lamp_pedestal_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.collarBaseY, L.stemZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const dimmerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.013 * S, 0.008 * S],
    [0.010 * S, 0.012 * S],
    [0.014 * S, 0.018 * S],
    [0.013 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 14));
  const dimmerMesh = markNamedPart(makeMesh('lamp_rear_dimmer', dimmerGeo, matBrass));
  dimmerMesh.position.set(-L.plinthUpperW * 0.34, L.plinthUpperTopY - 0.003 * S, L.plinthUpperZ - L.plinthUpperD * 0.24);
  animGroup.add(dimmerMesh);
  dimmerGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.010 * S, 0.010 * S],
    [0.008 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 12);
  const grommetMesh = makeMesh('lamp_cord_grommet', grommetGeo, matBrass);
  grommetMesh.rotation.x = -Math.PI * 0.5;
  grommetMesh.position.set(0, L.feltH + L.plinthLowerH * 0.45, -L.baseD * 0.5 + 0.004 * S);
  animGroup.add(grommetMesh);
  grommetGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, L.feltH + L.plinthLowerH * 0.45, -L.baseD * 0.5 + 0.006 * S],
    [0.006 * S, L.rCord + 0.006 * S, -L.baseD * 0.5 - 0.032 * S],
    [0.046 * S, L.rCord + 0.001 * S, -L.baseD * 0.5 - 0.068 * S],
    [0.095 * S, L.rCord + 0.001 * S, -L.baseD * 0.5 - 0.048 * S],
    [0.112 * S, L.rCord + 0.001 * S, -L.baseD * 0.5 - 0.008 * S]
  ], L.rCord, 18, 8);
  const cordMesh = markNamedPart(makeMesh('lamp_power_cord', cordGeo, matCord));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 2. Curved Brass Gooseneck Stem & Twin Yoke Arms
  const stemPts = [
    [0, L.collarTopY - 0.008 * S, L.stemZ],
    [0, L.collarTopY + L.stemSpanH * 0.22, L.stemZ - 0.018 * S],
    [0, L.collarTopY + L.stemSpanH * 0.44, L.stemZ - 0.006 * S],
    [0, L.yokeY, L.shadePivotZ - 0.022 * S]
  ];
  const stemGeo = makeTaperedTube(stemPts, [L.rStem * 1.08, L.rStem, L.rStem * 0.94, L.rStem * 0.92], 20, 12);
  const stemMesh = markNamedPart(makeMesh('lamp_stem_neck', stemGeo, matBrass));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const midNodeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S],
    [0.018 * S, -0.012 * S],
    [0.023 * S, 0],
    [0.018 * S, 0.012 * S],
    [0, 0.016 * S]
  ], 16));
  const midNode = makeMesh('lamp_stem_collar_node', midNodeGeo, matBrass);
  midNode.position.set(0, L.collarTopY + L.stemSpanH * 0.28, L.stemZ - 0.016 * S);
  animGroup.add(midNode);
  midNodeGeo.dispose();

  const yokeHubGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.052 * S, 0.030 * S, 0.036 * S, 0.008 * S, 2, L.smoothness)
  );
  const yokeHub = markNamedPart(makeMesh('lamp_yoke_hub', yokeHubGeo, matBrass));
  yokeHub.position.set(0, L.yokeY, L.shadePivotZ - 0.020 * S);
  animGroup.add(yokeHub);
  yokeHubGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.017 * S, 0.008 * S],
    [0.012 * S, 0.014 * S],
    [0.016 * S, 0.020 * S],
    [0.014 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 14));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armGeo = makeTaperedTube([
      [sx * 0.016 * S, L.yokeY, L.shadePivotZ - 0.018 * S],
      [sx * (L.shadeHalfW * 0.62), L.yokeY + 0.012 * S, L.shadePivotZ - 0.014 * S],
      [sx * L.yokeArmOutX, L.yokeY + 0.036 * S, L.shadePivotZ - 0.004 * S],
      [sx * L.yokeArmOutX, L.shadePivotY, L.shadePivotZ],
      [sx * (L.shadeHalfW - 0.006 * S), L.shadePivotY, L.shadePivotZ]
    ], L.rYoke, 18, 10);
    const armMesh = markNamedPart(makeMesh(`lamp_yoke_arm_${tag}`, armGeo, matBrass));
    animGroup.add(armMesh);
    armGeo.dispose();

    const knob = markNamedPart(makeMesh(`lamp_hinge_knob_${tag}`, knobGeo, matBrass));
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * (L.yokeArmOutX + 0.004 * S), L.shadePivotY, L.shadePivotZ);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  // 3. Articulated Emerald Cased-Glass Shade & Glowing Edison Bulb
  const shadePivot = markNamedPart(mountPivotAtLocal('shade_pivot', animGroup, [0, L.shadePivotY, L.shadePivotZ], {
    role: 'shade_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 40] },
    defaultOpenRatio: shadeTilt
  }));
  const shadeOffset = makeOffsetGroup(shadePivot, 'shade_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  const shadeProfileOuter = [
    [-0.072 * S, -0.022 * S],
    [-0.078 * S, 0.020 * S],
    [-0.062 * S, 0.056 * S],
    [-0.022 * S, 0.076 * S],
    [0.028 * S, 0.074 * S],
    [0.068 * S, 0.050 * S],
    [0.088 * S, 0.010 * S],
    [0.096 * S, -0.026 * S]
  ];
  const shadeProfileInner = [
    [0.082 * S, -0.026 * S],
    [0.074 * S, 0.008 * S],
    [0.056 * S, 0.040 * S],
    [0.022 * S, 0.061 * S],
    [-0.020 * S, 0.063 * S],
    [-0.052 * S, 0.045 * S],
    [-0.065 * S, 0.016 * S],
    [-0.060 * S, -0.022 * S]
  ];
  const shadeShellGeo = makeBeveledExtrude(
    [...shadeProfileOuter, ...shadeProfileInner],
    L.shadeW, 0.004 * S,
    { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }
  );
  const shadeMesh = markNamedPart(makeMesh('lamp_emerald_shade', shadeShellGeo, matEmerald));
  shadeOffset.add(shadeMesh);
  shadeShellGeo.dispose();

  const linerProfile = [
    [-0.054 * S, -0.019 * S],
    [-0.058 * S, 0.014 * S],
    [-0.046 * S, 0.040 * S],
    [-0.018 * S, 0.056 * S],
    [0.019 * S, 0.054 * S],
    [0.050 * S, 0.035 * S],
    [0.067 * S, 0.006 * S],
    [0.074 * S, -0.023 * S],
    [0.066 * S, -0.023 * S],
    [0.059 * S, 0.004 * S],
    [0.044 * S, 0.030 * S],
    [0.016 * S, 0.048 * S],
    [-0.016 * S, 0.050 * S],
    [-0.040 * S, 0.034 * S],
    [-0.050 * S, 0.012 * S],
    [-0.046 * S, -0.019 * S]
  ];
  const linerGeo = makeBeveledExtrude(
    linerProfile,
    L.shadeW - 0.016 * S, 0.002 * S,
    { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }
  );
  const linerMesh = markNamedPart(makeMesh('lamp_shade_liner', linerGeo, matLiner, false));
  shadeOffset.add(linerMesh);
  linerGeo.dispose();

  const endCapProfile = [
    [-0.076 * S, -0.024 * S],
    [-0.082 * S, 0.021 * S],
    [-0.065 * S, 0.059 * S],
    [-0.023 * S, 0.080 * S],
    [0.029 * S, 0.078 * S],
    [0.072 * S, 0.053 * S],
    [0.092 * S, 0.011 * S],
    [0.100 * S, -0.028 * S]
  ];
  const endCapGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(endCapProfile, 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 })
  );
  for (const sx of [-1, 1]) {
    const cap = markNamedPart(makeMesh(`lamp_shade_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass));
    cap.position.set(sx * (L.shadeHalfW + 0.005 * S), 0, 0);
    shadeOffset.add(cap);
  }
  endCapGeo.dispose();

  const crestGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.shadeW * 0.86, 0.014 * S, 0.024 * S, 0.005 * S, 2, L.smoothness)
  );
  const crestMesh = markNamedPart(makeMesh('lamp_shade_crest', crestGeo, matBrass));
  crestMesh.position.set(0, 0.078 * S, 0.004 * S);
  shadeOffset.add(crestMesh);
  crestGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  for (const [ri, rx] of [[1, -0.092 * S], [2, 0], [3, 0.092 * S]]) {
    const rv = makeMesh(`lamp_crest_rivet_${ri}`, rivetGeo, matBrass);
    rv.position.set(rx, 0.085 * S, 0.004 * S);
    shadeOffset.add(rv);
  }
  rivetGeo.dispose();

  const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.056 * S],
    [0.020 * S, 0.056 * S],
    [0.022 * S, 0.042 * S],
    [0.017 * S, 0.032 * S],
    [0.019 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 14));
  const socketMesh = markNamedPart(makeMesh('lamp_bulb_socket', socketGeo, matBrass));
  socketMesh.position.set(0, 0, -0.002 * S);
  shadeOffset.add(socketMesh);
  socketGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', shadeOffset, [0, 0.022 * S, -0.002 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y']
  }));

  const bulbGeo = makeLatheProfile([
    [0, 0.004 * S],
    [0.013 * S, 0.004 * S],
    [0.017 * S, -0.008 * S],
    [0.024 * S, -0.024 * S],
    [0.021 * S, -0.038 * S],
    [0.011 * S, -0.046 * S],
    [0, -0.048 * S]
  ], 16);
  const bulbMesh = markNamedPart(makeMesh('lamp_edison_bulb', bulbGeo, matBulbGlass, false));
  corePivot.add(bulbMesh);
  bulbGeo.dispose();

  const filamentGeo = makeTaperedTube([
    [-0.004 * S, -0.002 * S, 0],
    [-0.009 * S, -0.018 * S, 0],
    [-0.005 * S, -0.034 * S, 0],
    [0, -0.037 * S, 0],
    [0.005 * S, -0.034 * S, 0],
    [0.009 * S, -0.018 * S, 0],
    [0.004 * S, -0.002 * S, 0]
  ], 0.0024 * S, 16, 6);
  const filamentMesh = markNamedPart(makeMesh('lamp_edison_filament', filamentGeo, matFilament, false));
  corePivot.add(filamentMesh);
  filamentGeo.dispose();

  // 4. Optional Structure: Beaded Pull-Chain Switch & Recessed Desk Pen Tray
  if (hasPullChainAndTray) {
    const chainX = -0.056 * S;
    const chainTopY = 0.026 * S;
    const chainLen = 0.105 * S;
    const chainStemGeo = makeTaperedTube([
      [chainX, chainTopY, -0.004 * S],
      [chainX, chainTopY - chainLen, -0.004 * S]
    ], 0.0022 * S, 8, 6);
    const chainStem = markNamedPart(makeMesh('lamp_pull_chain', chainStemGeo, matBrass));
    shadeOffset.add(chainStem);
    chainStemGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(L.rBead, 8, 6);
    for (let bi = 1; bi <= 5; bi++) {
      const bead = makeMesh(`lamp_pull_bead_${bi}`, beadGeo, matBrass);
      bead.position.set(chainX, chainTopY - bi * 0.017 * S, -0.004 * S);
      shadeOffset.add(bead);
    }
    beadGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.007 * S, 0],
      [0.011 * S, -0.009 * S],
      [0.009 * S, -0.020 * S],
      [0.004 * S, -0.027 * S],
      [0, -0.029 * S]
    ], 12));
    const finialMesh = markNamedPart(makeMesh('lamp_pull_finial', finialGeo, matBrass));
    finialMesh.position.set(chainX, chainTopY - chainLen + 0.004 * S, -0.004 * S);
    shadeOffset.add(finialMesh);
    finialGeo.dispose();

    const trayW = L.baseW * 0.72;
    const trayH = 0.016 * S;
    const trayD = 0.044 * S;
    const trayZ = L.baseD * 0.5 - 0.030 * S;
    const trayGeo = bakeConvexEdgeHighlight(
      makeRecessedPanel(trayW, trayH, trayD, 0.009 * S, trayH * 0.58, 0.003 * S, { upAxis: '+y' })
    );
    const trayMesh = markNamedPart(makeMesh('lamp_pen_tray', trayGeo, matBrass));
    trayMesh.position.set(0, L.plinthLowerTopY + trayH * 0.5 - 0.003 * S, trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const penGeo = makeLatheProfile([
      [0, -0.062 * S],
      [0.002 * S, -0.052 * S],
      [0.0055 * S, -0.036 * S],
      [0.006 * S, 0.048 * S],
      [0.0045 * S, 0.060 * S],
      [0, 0.062 * S]
    ], 10);
    const penMesh = markNamedPart(makeMesh('lamp_desk_pen', penGeo, matEmerald));
    penMesh.rotation.z = Math.PI * 0.5;
    penMesh.rotation.y = 0.06;
    penMesh.position.set(0.004 * S, L.plinthLowerTopY + trayH * 0.45, trayZ);
    animGroup.add(penMesh);
    penGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('light_emitter', corePivot, [0, -0.030 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_emitter']
  });
  addSocket('base_tray_slot', animGroup, [0, L.plinthLowerTopY + 0.012 * S, L.baseD * 0.5 - 0.030 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([lowerPlinth, upperPlinth, collarMesh], {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shadeMesh, crestMesh], {
    name: 'col_lamp_shade',
    type: 'box',
    parentNode: shadeOffset,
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
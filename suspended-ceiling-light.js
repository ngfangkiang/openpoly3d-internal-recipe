// Asset: suspended_ceiling_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Architectural linear suspended ceiling luminaire with twin suspension cables, recessed optical diffuser, and optional acoustic baffle.
// Rig: static_diorama (anim_root -> fixture_pivot -> core_pivot) | Day/Night decoupled emissive.

export const meta = {
  id: 'suspended_ceiling_light',
  name: 'Suspended Ceiling Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['ceiling_mounted', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['lighting', 'lamp', 'ceiling', 'pendant', 'luminaire', 'modern', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Ceiling junction box mount point on top center of canopy plate',
    interior_socket: 'Optical LED core emitter center for volumetric light or bloom VFX',
    slot_1: 'Under-diffuser center point for downward light cone VFX or hanging charm'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_obsidian',
      options: ['matte_obsidian', 'brushed_brass', 'nordic_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fixtureWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.30,
      min: 0.90,
      max: 1.80,
      step: 0.10
    },
    dropHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.70,
      max: 1.50,
      step: 0.10
    },
    hasAcousticBaffle: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Obsidian Architectural Pendant',
      values: { colorway: 'matte_obsidian', accentColor: '', fixtureWidth: 1.30, dropHeight: 1.05, hasAcousticBaffle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nordic Oak Bar',
      values: { colorway: 'nordic_oak', accentColor: '', fixtureWidth: 0.90, dropHeight: 0.70, hasAcousticBaffle: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Brass Gallery Luminaire',
      values: { colorway: 'brushed_brass', accentColor: '', fixtureWidth: 1.80, dropHeight: 1.40, hasAcousticBaffle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Evening Wash',
      values: { colorway: 'matte_obsidian', accentColor: '#FF9E2C', fixtureWidth: 1.35, dropHeight: 1.05, hasAcousticBaffle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Cyan Studio Bar',
      values: { colorway: 'brushed_brass', accentColor: '#00E5FF', fixtureWidth: 1.60, dropHeight: 0.85, hasAcousticBaffle: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'architectural_wall_sconce',
    'brass_floor_lamp',
    'recessed_ceiling_spotlight',
    'smart_dimmer_wall_switch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_obsidian', 'brushed_brass', 'nordic_oak'], 'matte_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fixtureWidth = clamp(options.fixtureWidth, 0.90, 1.80, 1.30);
  const dropHeight = clamp(options.dropHeight, 0.70, 1.50, 1.05);
  const hasAcousticBaffle = options.hasAcousticBaffle !== undefined ? Boolean(options.hasAcousticBaffle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, fixtureWidth, dropHeight, hasAcousticBaffle, nightMode, scale: scaleVal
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
    matte_obsidian: {
      primary: '#343A44',
      trim: '#D4A24C',
      baffle: '#6E4726',
      cable: '#8D99A8',
      cord: '#2B3038',
      glass: '#FFF6E5',
      glow: '#FF9E2C',
      primaryRough: 0.44,
      primaryMetal: 0.36,
      baffleMicro: 'wood'
    },
    brushed_brass: {
      primary: '#C99A49',
      trim: '#3A414A',
      baffle: '#48505C',
      cable: '#B8C4D0',
      cord: '#2E333B',
      glass: '#FFF6E5',
      glow: '#FFBD59',
      primaryRough: 0.28,
      primaryMetal: 0.56,
      baffleMicro: 'cloth_fold'
    },
    nordic_oak: {
      primary: '#9C6B3F',
      trim: '#D4A24C',
      baffle: '#525964',
      cable: '#9BA7B4',
      cord: '#3A3F47',
      glass: '#F2FAFF',
      glow: '#FFE0A3',
      primaryRough: 0.74,
      primaryMetal: 0.02,
      baffleMicro: 'cloth_fold'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const barW = fixtureWidth * S;
  const barH = 0.125 * S;
  const barD = 0.165 * S;
  const diffuserDrop = 0.022 * S;
  const dropH = dropHeight * S;
  const canopyW = Math.min(barW * 0.72, 0.78 * S);
  const canopyH = 0.056 * S;
  const canopyTrimH = 0.016 * S;
  const canopyD = 0.125 * S;
  const cableX = Math.min(canopyW * 0.38, barW * 0.36);
  const baffleGap = 0.036 * S;
  const baffleH = 0.135 * S;
  const baffleD = 0.044 * S;
  const baffleW = barW * 0.84;
  const canopyBotY = diffuserDrop + barH + dropH;
  const canopyCenterY = canopyBotY + canopyH * 0.5;
  const canopyTopY = canopyBotY + canopyH + canopyTrimH;
  const localBarTopY = -dropH;
  const localBarCenterY = -dropH - barH * 0.5;
  const localDiffuserBotY = -dropH - barH - diffuserDrop;
  const localBaffleCenterY = localBarTopY + baffleGap + baffleH * 0.5;

  const L = strictLayout({
    S, barW, barH, barD, diffuserDrop, dropH,
    canopyW, canopyH, canopyTrimH, canopyD, cableX,
    baffleGap, baffleH, baffleD, baffleW,
    canopyBotY, canopyCenterY, canopyTopY,
    localBarTopY, localBarCenterY, localDiffuserBotY, localBaffleCenterY,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matPrimary = makeMat('mat_light_primary', 'primary_surface', {
    color: pal.primary,
    roughness: pal.primaryRough,
    metalness: pal.primaryMetal,
    hdrMetalness: pal.primaryMetal > 0.2 ? 0.82 : 0.04,
    microTexture: true,
    microKind: colorway === 'nordic_oak' ? 'wood' : 'panel_lines',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_light_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matBaffle = makeMat('mat_light_baffle', colorway === 'matte_obsidian' ? 'wood_natural' : 'cloth_accent', {
    color: pal.baffle,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: pal.baffleMicro
  });
  const matCable = makeMat('mat_light_cable', 'metal_hardware', {
    color: pal.cable,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matCord = makeMat('mat_light_cord', 'secondary_trim', {
    color: pal.cord,
    roughness: 0.72,
    metalness: 0.04,
    microTexture: true,
    microKind: 'cloth'
  });
  const matGlass = makeMat('mat_light_diffuser', 'glass_clear', {
    color: pal.glass,
    roughness: 0.14,
    metalness: 0.08,
    transparent: true,
    opacity: 0.58,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_light_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  registerMaterialEffect(matEmissive, { pulseHz: 0.35, pulseAmpRange: [0.94, 1.06] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_light_primary) {
      matByName.mat_light_primary.color.set(p.primary);
      setBasePbr(matByName.mat_light_primary, {
        roughness: p.primaryRough,
        metalness: p.primaryMetal,
        hdrMetalness: p.primaryMetal > 0.2 ? 0.82 : 0.04
      });
    }
    if (matByName.mat_light_trim) matByName.mat_light_trim.color.set(p.trim);
    if (matByName.mat_light_baffle) matByName.mat_light_baffle.color.set(p.baffle);
    if (matByName.mat_light_cable) matByName.mat_light_cable.color.set(p.cable);
    if (matByName.mat_light_cord) matByName.mat_light_cord.color.set(p.cord);
    if (matByName.mat_light_diffuser) matByName.mat_light_diffuser.color.set(p.glass);
    if (matByName.mat_light_emissive) {
      matByName.mat_light_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_light_emissive, gHex, 0.24);
      setNightEmissive(matByName.mat_light_emissive, gHex, 1.55);
    }
  });

  // 1. Ceiling Canopy Assembly (anchored on animGroup)
  const canopyGroup = markNamedPart(K.makeGroup('ceiling_canopy_group'));
  animGroup.add(canopyGroup);

  const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, L.canopyH, L.canopyD, 0.016 * S, 2, L.smoothness));
  const canopyPlate = markNamedPart(makeMesh('ceiling_canopy_plate', canopyGeo, matPrimary));
  canopyPlate.position.set(0, L.canopyCenterY, 0);
  canopyGroup.add(canopyPlate);
  canopyGeo.dispose();

  const canopyFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.canopyW + 0.026 * S, L.canopyTrimH, L.canopyD + 0.026 * S, 0.008 * S, 2, 2.4
  ));
  const canopyFlange = markNamedPart(makeMesh('ceiling_canopy_flange', canopyFlangeGeo, matTrim));
  canopyFlange.position.set(0, L.canopyBotY + L.canopyH + L.canopyTrimH * 0.5 - 0.003 * S, 0);
  canopyGroup.add(canopyFlange);
  canopyFlangeGeo.dispose();

  const glandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.024 * S],
    [0.010 * S, -0.024 * S],
    [0.012 * S, -0.012 * S],
    [0.018 * S, -0.004 * S],
    [0.018 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 12));
  for (const sx of [-1, 1]) {
    const gland = makeMesh(`canopy_cable_gland_${sx > 0 ? 'l' : 'r'}`, glandGeo, matTrim);
    gland.position.set(sx * L.cableX, L.canopyBotY, 0);
    canopyGroup.add(gland);
  }
  glandGeo.dispose();

  const cordCollarGeo = makeLatheProfile([
    [0, -0.020 * S],
    [0.008 * S, -0.020 * S],
    [0.014 * S, -0.006 * S],
    [0.016 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 10);
  const cordCollar = makeMesh('canopy_cord_collar', cordCollarGeo, matTrim);
  cordCollar.position.set(0, L.canopyBotY, 0);
  canopyGroup.add(cordCollar);
  cordCollarGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`canopy_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
      bolt.scale.set(1, 0.65, 1);
      bolt.position.set(sx * (L.canopyW * 0.42), L.canopyTopY - 0.002 * S, sz * (L.canopyD * 0.34));
      canopyGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Suspended Pendulum Pivot (zeroed rest pose at canopy swivel plane)
  const fixturePivot = markNamedPart(mountPivotAtLocal('fixture_pivot', animGroup, [0, L.canopyBotY, 0], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-12, 12], z: [-12, 12] },
    idleMotion: { swayAmpDeg: 1.2, swayHz: 0.35 }
  }));

  // Twin steel suspension cables + turnbuckles + lower bar couplers
  const turnbuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.036 * S],
    [0.007 * S, -0.036 * S],
    [0.011 * S, -0.026 * S],
    [0.009 * S, -0.014 * S],
    [0.012 * S, 0],
    [0.009 * S, 0.014 * S],
    [0.011 * S, 0.026 * S],
    [0.007 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 10));
  const couplerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S],
    [0.017 * S, -0.016 * S],
    [0.017 * S, 0.010 * S],
    [0.011 * S, 0.026 * S],
    [0.007 * S, 0.034 * S],
    [0, 0.034 * S]
  ], 12));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `suspension_cable_${tag}`,
      [sx * L.cableX, 0.014 * S, 0],
      [sx * L.cableX, L.localBarTopY - 0.014 * S, 0],
      0.0038 * S,
      matCable,
      { embed: 0.008 * S, radialSeg: 8, parent: fixturePivot }
    );

    const turnbuckle = makeMesh(`cable_turnbuckle_${tag}`, turnbuckleGeo, matTrim);
    turnbuckle.position.set(sx * L.cableX, -L.dropH * 0.24, 0);
    fixturePivot.add(turnbuckle);

    const coupler = makeMesh(`bar_cable_coupler_${tag}`, couplerGeo, matTrim);
    coupler.position.set(sx * L.cableX, L.localBarTopY, 0);
    fixturePivot.add(coupler);
  }
  turnbuckleGeo.dispose();
  couplerGeo.dispose();

  // Central braided power cord with subtle organic S-curve
  const cordPts = [
    [0, 0.012 * S, 0],
    [0, -L.dropH * 0.25, 0.016 * S],
    [0, -L.dropH * 0.55, -0.014 * S],
    [0, -L.dropH * 0.82, 0.010 * S],
    [0, L.localBarTopY - 0.012 * S, 0]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0052 * S, 18, 8);
  const powerCord = markNamedPart(makeMesh('braided_power_cord', cordGeo, matCord));
  fixturePivot.add(powerCord);
  cordGeo.dispose();

  // 3. Main Linear Luminaire Chassis (downward-opening recessed optical cavity)
  const housingGeo = makeRecessedPanel(
    L.barW, L.barH, L.barD, 0.026 * S, L.barH * 0.58, 0.014 * S, { upAxis: '-y' }
  );
  const housingMesh = markNamedPart(makeMesh('luminaire_chassis', housingGeo, matPrimary));
  housingMesh.position.set(0, L.localBarCenterY, 0);
  fixturePivot.add(housingMesh);
  housingGeo.dispose();

  // Stepped top spine cap + thermal louver fins (top_down detail)
  const topSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.barW - 0.056 * S, 0.022 * S, L.barD - 0.036 * S, 0.008 * S, 2, 2.35
  ));
  const topSpine = markNamedPart(makeMesh('luminaire_top_spine', topSpineGeo, matPrimary));
  topSpine.position.set(0, L.localBarTopY + 0.006 * S, 0);
  fixturePivot.add(topSpine);
  topSpineGeo.dispose();

  const junctionCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.092 * S, 0.024 * S, 0.072 * S, 0.008 * S, 1, 2.4
  ));
  const junctionCap = makeMesh('bar_junction_cap', junctionCapGeo, matTrim);
  junctionCap.position.set(0, L.localBarTopY + 0.016 * S, 0);
  fixturePivot.add(junctionCap);
  junctionCapGeo.dispose();

  const ventFinGeo = makeRoundedBox(0.018 * S, 0.012 * S, L.barD - 0.058 * S, 0.003 * S, 1, 2.6);
  for (const vx of [-0.22, -0.11, 0.11, 0.22]) {
    const fin = makeMesh(`thermal_vent_fin_${vx < 0 ? 'l' : 'r'}_${Math.round(Math.abs(vx) * 100)}`, ventFinGeo, matTrim);
    fin.position.set(vx * L.barW, L.localBarTopY + 0.017 * S, 0);
    fixturePivot.add(fin);
  }
  ventFinGeo.dispose();

  // Sculpted brass end caps + 1.5x decorative hex rivets (front & back symmetry)
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.032 * S, L.barH + 0.014 * S, L.barD + 0.014 * S, 0.010 * S, 2, 2.45
  ));
  const rivetGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.008 * S, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const endCap = markNamedPart(makeMesh(`luminaire_end_cap_${tag}`, endCapGeo, matTrim));
    endCap.position.set(sx * (L.barW * 0.5 + 0.006 * S), L.localBarCenterY, 0);
    fixturePivot.add(endCap);

    for (const sz of [-1, 1]) {
      const rivet = makeMesh(`end_cap_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matCable);
      rivet.rotation.x = Math.PI / 2;
      rivet.position.set(sx * (L.barW * 0.5 + 0.006 * S), L.localBarCenterY, sz * (L.barD * 0.5 + 0.008 * S));
      fixturePivot.add(rivet);
    }
  }
  endCapGeo.dispose();
  rivetGeo.dispose();

  // Front (+Z) and Back (-Z) brushed-brass horizontal accent rails (4-view polish)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.barW - 0.024 * S, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.5
  ));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`chassis_accent_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matTrim);
    rail.position.set(0, L.localBarCenterY + L.barH * 0.28, sz * (L.barD * 0.5 + 0.002 * S));
    fixturePivot.add(rail);
  }
  railGeo.dispose();

  // Manufacturer spec badge decal on front (+Z) and rear (-Z) faces
  const matSpecDecal = makeCanvasDecal('mat_luminaire_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(18, 22, 16, h - 44);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP-L100', 48, h * 0.42, w - 68);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('2700K STUDIO', 48, h * 0.72, w - 68);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('luminaire_front_badge', housingMesh, matSpecDecal, [0.16 * S, 0.052 * S], {
    face: '+z',
    offsetUV: [0, -0.016 * S],
    surfaceOffset: 0.0045 * S,
    parent: fixturePivot
  });
  mountSurfaceDecal('luminaire_back_badge', housingMesh, matSpecDecal, [0.14 * S, 0.046 * S], {
    face: '-z',
    offsetUV: [0, -0.016 * S],
    surfaceOffset: 0.0045 * S,
    parent: fixturePivot
  });

  // 4. Emissive Optical Core (core_pivot) + Frosted Diffuser Lens + Louvers
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', fixturePivot, [0, L.localBarCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 0] }
  }));

  const ledCoreGeo = makeRoundedBox(
    L.barW - 0.072 * S, 0.022 * S, L.barD - 0.068 * S, 0.007 * S, 1, 2.3
  );
  const ledCore = markNamedPart(makeMesh('led_emitter_bar', ledCoreGeo, matEmissive, false));
  ledCore.position.set(0, -L.barH * 0.14, 0);
  corePivot.add(ledCore);
  ledCoreGeo.dispose();

  const uplightGeo = makeRoundedBox(
    L.barW - 0.18 * S, 0.010 * S, 0.018 * S, 0.004 * S, 1, 2.4
  );
  const uplightStrip = makeMesh('uplight_glow_strip', uplightGeo, matEmissive, false);
  uplightStrip.position.set(0, L.barH * 0.5 + 0.016 * S, 0);
  corePivot.add(uplightStrip);
  uplightGeo.dispose();

  const diffuserGeo = makeRoundedBox(
    L.barW - 0.056 * S, L.diffuserDrop + 0.020 * S, L.barD - 0.052 * S, 0.009 * S, 2, 2.2
  );
  const diffuserMesh = markNamedPart(makeMesh('frosted_diffuser_lens', diffuserGeo, matGlass, false));
  diffuserMesh.position.set(0, L.localBarCenterY - L.barH * 0.5 - L.diffuserDrop * 0.5 + 0.008 * S, 0);
  fixturePivot.add(diffuserMesh);
  diffuserGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.012 * S, 0.018 * S, L.barD - 0.044 * S, 0.003 * S, 1, 2.5
  ));
  for (const lx of [-0.30, -0.10, 0.10, 0.30]) {
    const louver = makeMesh(`diffuser_louver_${lx < 0 ? 'l' : 'r'}_${Math.round(Math.abs(lx) * 100)}`, louverGeo, matTrim);
    louver.position.set(lx * L.barW, L.localBarCenterY - L.barH * 0.5 - L.diffuserDrop * 0.5 + 0.002 * S, 0);
    fixturePivot.add(louver);
  }
  louverGeo.dispose();

  // 5. Optional Upper Acoustic Baffle Fin & Yoke Struts (structure knob)
  if (hasAcousticBaffle) {
    const hw = L.baffleW * 0.5;
    const hh = L.baffleH * 0.5;
    const bafflePts = [
      [-hw, -hh],
      [hw, -hh],
      [hw - 0.065 * S, hh],
      [-hw + 0.065 * S, hh]
    ];
    const baffleGeo = makeBeveledExtrude(bafflePts, L.baffleD, 0.010 * S, {
      axis: 'z',
      cornerRadius: 0.018 * S,
      cornerSegments: 3,
      bevelSegments: 2
    });
    const baffleMesh = markNamedPart(makeMesh('acoustic_baffle_fin', baffleGeo, matBaffle));
    baffleMesh.position.set(0, L.localBaffleCenterY, 0);
    fixturePivot.add(baffleMesh);
    baffleGeo.dispose();

    const baffleTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.baffleW - 0.15 * S, 0.016 * S, L.baffleD + 0.010 * S, 0.005 * S, 1, 2.4
    ));
    const baffleTrim = makeMesh('acoustic_baffle_top_trim', baffleTrimGeo, matTrim);
    baffleTrim.position.set(0, L.localBaffleCenterY + hh + 0.002 * S, 0);
    fixturePivot.add(baffleTrim);
    baffleTrimGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.014 * S],
      [0.014 * S, -0.014 * S],
      [0.014 * S, 0.014 * S],
      [0, 0.014 * S]
    ], 10));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const strutX = sx * Math.min(L.baffleW * 0.34, L.cableX);
      makeStrutBetween(
        `baffle_yoke_strut_${tag}`,
        [strutX, L.localBarTopY - 0.006 * S, 0],
        [strutX, L.localBaffleCenterY - hh + 0.018 * S, 0],
        0.0085 * S,
        matTrim,
        { embed: 0.006 * S, radialSeg: 8, parent: fixturePivot }
      );

      const collar = makeMesh(`baffle_cable_collar_${tag}`, collarGeo, matTrim);
      collar.position.set(sx * L.cableX, L.localBaffleCenterY + hh + 0.004 * S, 0);
      fixturePivot.add(collar);
    }
    collarGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.canopyTopY, 0], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status'],
    provides: 'prop_small'
  });
  addSocket('interior_socket', corePivot, [0, -L.barH * 0.14, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', fixturePivot, [0, L.localDiffuserBotY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(canopyGroup, {
    name: 'col_ceiling_canopy',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(housingMesh, {
    name: 'col_luminaire_bar',
    type: 'box',
    parentNode: fixturePivot,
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
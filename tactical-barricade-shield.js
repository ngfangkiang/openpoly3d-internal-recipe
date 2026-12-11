// Asset: tactical_barricade_shield | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Deployable tactical ballistic barricade shield with recessed armored viewport, folding flank wings,
// rear A-frame stabilizer legs, optional overhead strobe lightbar, and day/night tactical beacon.

export const meta = {
  id: 'tactical_barricade_shield',
  name: 'Tactical Barricade Shield',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'deployable_cover', 'foldable_wings', 'customizable_colorway'],
  sceneTags: ['tactical', 'barricade', 'shield', 'cover', 'ballistic', 'military', 'swat', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper armor brow for mounting beacons, optics, or small tactical props',
    interior_socket: 'Sheltered rear ground deck behind the barricade for ammo crates or medkits',
    slot_1: 'Rear upper firing-rest rail for bracing ranged weapons or tactical gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'swat_slate',
      options: ['swat_slate', 'olive_tactical', 'hazard_industrial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shieldWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.90,
      max: 1.45,
      step: 0.05
    },
    hasTopLightBar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'SWAT Breach Barricade',
      values: { colorway: 'swat_slate', accentColor: '', shieldWidth: 1.15, hasTopLightBar: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Folded Shield',
      values: { colorway: 'olive_tactical', accentColor: '', shieldWidth: 0.90, hasTopLightBar: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Deployed Bunker',
      values: { colorway: 'hazard_industrial', accentColor: '', shieldWidth: 1.45, hasTopLightBar: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night-Ops Strobe Barrier',
      values: { colorway: 'swat_slate', accentColor: '#00E5FF', shieldWidth: 1.20, hasTopLightBar: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Recon Barrier',
      values: { colorway: 'olive_tactical', accentColor: '#FF9E2C', shieldWidth: 1.30, hasTopLightBar: false, openAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate',
    'portable_floodlight_tripod',
    'sandbag_cover_wall',
    'breaching_charge_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['swat_slate', 'olive_tactical', 'hazard_industrial'], 'swat_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shieldWidth = clamp(options.shieldWidth, 0.90, 1.45, 1.15);
  const hasTopLightBar = options.hasTopLightBar !== undefined ? Boolean(options.hasTopLightBar) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shieldWidth, hasTopLightBar, openAmount, nightMode, scale: scaleVal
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
    swat_slate: {
      armor: '#3D4654',
      trim: '#252B34',
      steel: '#94A0AE',
      rubber: '#1E2228',
      accent: '#00E5FF',
      stripe: '#E6B84C',
      decalBg: '#232933'
    },
    olive_tactical: {
      armor: '#4A5741',
      trim: '#2D3429',
      steel: '#8E968A',
      rubber: '#20241E',
      accent: '#FF9E2C',
      stripe: '#D4A24C',
      decalBg: '#283024'
    },
    hazard_industrial: {
      armor: '#454C57',
      trim: '#D49A2A',
      steel: '#9AA7B5',
      rubber: '#21252B',
      accent: '#FF3B6B',
      stripe: '#F2C14E',
      decalBg: '#2A2F38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.swat_slate;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const mainW = shieldWidth * 0.62 * S;
  const wingW = shieldWidth * 0.25 * S;
  const mainD = 0.105 * S;
  const plinthH = 0.092 * S;
  const plinthW = mainW + 0.065 * S;
  const plinthD = 0.23 * S;
  const lowerH = 0.72 * S;
  const upperH = 0.44 * S;
  const splitY = plinthH + lowerH;
  const topY = splitY + upperH;
  const wingH = 1.04 * S;
  const wingCenterY = plinthH + 0.06 * S + wingH * 0.5;
  const wingThick = 0.058 * S;
  const rearLegZ = 0.52 * S;
  const rBolt = 0.011 * S;
  const rHinge = 0.019 * S;
  const rStrut = 0.018 * S;
  const foldRad = (1.0 - openAmount) * 1.12;
  const smooth = clamp(roleProfile.smoothness, 2.35, 2.65, 2.55);

  const L = strictLayout({
    S, mainW, wingW, mainD, plinthH, plinthW, plinthD,
    lowerH, upperH, splitY, topY, wingH, wingCenterY, wingThick,
    rearLegZ, rBolt, rHinge, rStrut, foldRad, smooth, hasTopLightBar
  });

  const matArmor = makeMat('mat_barricade_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.52, metalness: 0.28, hdrMetalness: 0.48,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_barricade_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.60, metalness: 0.24, hdrMetalness: 0.44,
    microTexture: true, microKind: 'carbon_weave', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_barricade_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_barricade_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_barricade_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
  });
  const matEmissive = makeMat('mat_barricade_emissive', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.20,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.swat_slate;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_barricade_armor) matByName.mat_barricade_armor.color.set(p.armor);
    if (matByName.mat_barricade_trim) matByName.mat_barricade_trim.color.set(p.trim);
    if (matByName.mat_barricade_steel) matByName.mat_barricade_steel.color.set(p.steel);
    if (matByName.mat_barricade_rubber) matByName.mat_barricade_rubber.color.set(p.rubber);
    if (matByName.mat_barricade_emissive) {
      matByName.mat_barricade_emissive.color.set(aHex);
      setDayEmissive(matByName.mat_barricade_emissive, aHex, 0.20);
      setNightEmissive(matByName.mat_barricade_emissive, aHex, 1.45);
    }
  });

  // 1. Grounded Heavy Base Plinth & Anti-Slip Rubber Bumper Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.94
  }));
  const plinthMesh = markNamedPart(makeMesh('barricade_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.plinthH * 0.5, -0.015 * S);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footPadGeo = makeRoundedBox(0.115 * S, 0.026 * S, 0.088 * S, 0.008 * S, { segments: 1, smoothness: 2.5 });
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`base_rubber_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
      pad.position.set(sx * (L.plinthW * 0.42), 0.013 * S, -0.015 * S + sz * (L.plinthD * 0.40));
      animGroup.add(pad);
    }
  }
  footPadGeo.dispose();

  // 2. Main Central Ballistic Bulkhead (Lower Hull + Belt + Recessed Upper Viewport)
  const lowerHullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mainW, L.lowerH, L.mainD, 0.016 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.97
  }));
  const lowerHull = markNamedPart(makeMesh('barricade_lower_hull', lowerHullGeo, matArmor));
  lowerHull.position.set(0, L.plinthH + L.lowerH * 0.5 - 0.008 * S, 0);
  animGroup.add(lowerHull);
  lowerHullGeo.dispose();

  const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mainW + 0.026 * S, 0.058 * S, L.mainD + 0.026 * S, 0.011 * S, {
    segments: 2, smoothness: 2.6
  }));
  const beltMesh = markNamedPart(makeMesh('barricade_mid_belt', beltGeo, matTrim));
  beltMesh.position.set(0, L.splitY, 0);
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const upperRecessGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.mainW, L.upperH, L.mainD, 0.082 * S, 0.044 * S, 0.014 * S, { upAxis: '+z' }
  ));
  const upperHull = markNamedPart(makeMesh('barricade_viewport_hull', upperRecessGeo, matArmor));
  upperHull.position.set(0, L.splitY + L.upperH * 0.5 + 0.004 * S, 0);
  animGroup.add(upperHull);
  upperRecessGeo.dispose();

  const vpW = L.mainW - 0.175 * S;
  const vpH = L.upperH - 0.175 * S;
  const vpCenterY = L.splitY + L.upperH * 0.5 + 0.004 * S;

  const vpBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    vpW + 0.036 * S, vpH + 0.036 * S, 0.032 * S, 0.022 * S, 0.020 * S, 0.006 * S, { upAxis: '+z' }
  ));
  const vpBezel = markNamedPart(makeMesh('barricade_viewport_bezel', vpBezelGeo, matSteel));
  vpBezel.position.set(0, vpCenterY, L.mainD * 0.5 - 0.024 * S);
  animGroup.add(vpBezel);
  vpBezelGeo.dispose();

  const vpGlassGeo = makeRoundedBox(vpW - 0.008 * S, vpH - 0.008 * S, 0.018 * S, 0.004 * S, { segments: 1, smoothness: 2.4 });
  const vpGlass = markNamedPart(makeMesh('barricade_viewport_glass', vpGlassGeo, matGlass, false));
  vpGlass.position.set(0, vpCenterY, L.mainD * 0.5 - 0.020 * S);
  animGroup.add(vpGlass);
  vpGlassGeo.dispose();

  const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, vpH + 0.012 * S, 0.024 * S, 0.004 * S, { segments: 1, smoothness: 2.6 }));
  for (const mx of [-vpW * 0.28, vpW * 0.28]) {
    const mullion = makeMesh(`viewport_mullion_${mx > 0 ? 'l' : 'r'}`, mullionGeo, matTrim);
    mullion.position.set(mx, vpCenterY, L.mainD * 0.5 - 0.012 * S);
    animGroup.add(mullion);
  }
  mullionGeo.dispose();

  // 3. Front Ballistic Armor Tiles, Bolts & Stencil Decal
  const tileW = (L.mainW - 0.14 * S) * 0.46;
  const tileH = 0.24 * S;
  const tileGeo = bakeConvexEdgeHighlight(makeRoundedBox(tileW, tileH, 0.028 * S, 0.008 * S, {
    segments: 1, smoothness: 2.6, taper: 0.95
  }));
  for (const [txIdx, tx] of [-tileW * 0.54, tileW * 0.54].entries()) {
    const tile = makeMesh(`front_armor_tile_${txIdx + 1}`, tileGeo, matTrim);
    tile.position.set(tx, L.plinthH + L.lowerH * 0.72, L.mainD * 0.5 + 0.012 * S);
    animGroup.add(tile);
  }
  tileGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);
  boltGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const [byIdx, by] of [L.plinthH + 0.12 * S, L.splitY, L.topY - 0.045 * S].entries()) {
      const bolt = makeMesh(`front_bolt_${sx > 0 ? 'l' : 'r'}_${byIdx + 1}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.mainW * 0.43), by, L.mainD * 0.5 + 0.014 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_barricade_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.stripe;
    for (let i = -2; i < 10; i++) {
      const x0 = 26 + i * 56;
      ctx2d.beginPath();
      ctx2d.moveTo(x0, h - 54);
      ctx2d.lineTo(x0 + 26, h - 54);
      ctx2d.lineTo(x0 + 10, h - 22);
      ctx2d.lineTo(x0 - 16, h - 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 56px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT-07 // COVER', w * 0.5, h * 0.36, w - 64);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('BALLISTIC GRADE IV', w * 0.5, h * 0.61, w - 72);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.14 });

  mountSurfaceDecal('barricade_front_stencil', lowerHull, matStencilDecal, [L.mainW * 0.74, 0.25 * S], {
    face: '+z',
    offsetUV: [0, -0.14 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 4. Rear A-Frame Stabilizer Legs, Ground Anchors & Operator Handles (back_34 Polish)
  const rearFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.046 * S, 0.17 * S, 0.010 * S, {
    segments: 1, smoothness: 2.5
  }));
  const spikeGeo = new THREE.ConeGeometry(0.018 * S, 0.044 * S, 6);
  const rearLegX = L.mainW * 0.35;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const footPos = [sx * rearLegX, 0.023 * S, -L.rearLegZ];
    const rearFoot = markNamedPart(makeMesh(`rear_anchor_foot_${tag}`, rearFootGeo, matTrim));
    rearFoot.position.set(footPos[0], footPos[1], footPos[2]);
    animGroup.add(rearFoot);

    const claw = makeMesh(`rear_anchor_claw_${tag}`, spikeGeo, matSteel);
    claw.position.set(footPos[0], 0.046 * S, footPos[2] - 0.062 * S);
    claw.rotation.x = -0.35;
    animGroup.add(claw);

    makeStrutBetween(
      `rear_stabilizer_strut_${tag}`,
      [sx * rearLegX, L.splitY - 0.04 * S, -L.mainD * 0.5 + 0.012 * S],
      [footPos[0], 0.032 * S, footPos[2]],
      [L.rStrut * 1.15, L.rStrut],
      matSteel,
      { embedA: 0.02 * S, embedB: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    makeStrutBetween(
      `rear_lower_tie_${tag}`,
      [sx * rearLegX, L.plinthH * 0.55, -L.plinthD * 0.45],
      [footPos[0], 0.032 * S, footPos[2]],
      L.rStrut * 0.82,
      matTrim,
      { embedA: 0.018 * S, embedB: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    const handlePts = [
      [sx * (L.mainW * 0.34), L.splitY - 0.08 * S, -L.mainD * 0.5 + 0.012 * S],
      [sx * (L.mainW * 0.34), L.splitY - 0.09 * S, -L.mainD * 0.5 - 0.055 * S],
      [sx * (L.mainW * 0.34), L.splitY - 0.29 * S, -L.mainD * 0.5 - 0.055 * S],
      [sx * (L.mainW * 0.34), L.splitY - 0.30 * S, -L.mainD * 0.5 + 0.012 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.013 * S, 12, 8, { capEnds: true });
    const handleMesh = makeMesh(`rear_operator_handle_${tag}`, handleGeo, matRubber);
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }
  rearFootGeo.dispose();
  spikeGeo.dispose();

  makeStrutBetween(
    'rear_cross_brace',
    [-rearLegX, 0.24 * S, -L.rearLegZ * 0.66],
    [rearLegX, 0.24 * S, -L.rearLegZ * 0.66],
    L.rStrut * 0.85,
    matSteel,
    { embedA: 0.016 * S, embedB: 0.016 * S, radialSeg: 8, parent: animGroup }
  );

  const batteryPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mainW * 0.42, 0.22 * S, 0.075 * S, 0.012 * S, {
    segments: 1, smoothness: 2.5
  }));
  const batteryPack = markNamedPart(makeMesh('rear_power_pack', batteryPackGeo, matTrim));
  batteryPack.position.set(0, L.plinthH + L.lowerH * 0.52, -L.mainD * 0.5 - 0.028 * S);
  animGroup.add(batteryPack);
  batteryPackGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.055 * S, 0.016 * S, 0.012 * S, 0.003 * S, { segments: 1, smoothness: 2.2 });
  const rearLed = makeMesh('rear_pack_status_led', statusLedGeo, matEmissive, false);
  rearLed.position.set(L.mainW * 0.12, L.plinthH + L.lowerH * 0.58, -L.mainD * 0.5 - 0.066 * S);
  animGroup.add(rearLed);
  statusLedGeo.dispose();

  // 5. Articulated Folding Flanking Armor Wings (door_l_pivot, door_r_pivot)
  const wingShapePts = [
    [0.016 * S, -L.wingH * 0.48],
    [L.wingW * 0.88, -L.wingH * 0.48],
    [L.wingW, -L.wingH * 0.34],
    [L.wingW, L.wingH * 0.34],
    [L.wingW * 0.84, L.wingH * 0.50],
    [0.016 * S, L.wingH * 0.50]
  ];
  const wingOffsets = {};

  for (const sx of [1, -1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pivotName = `door_${tag}_pivot`;
    const limitsY = sx > 0 ? [-15, 105] : [-105, 15];
    const hingePos = [sx * (L.mainW * 0.5 + 0.015 * S), L.wingCenterY, -L.mainD * 0.22];

    const wingPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, hingePos, {
      role: `wing_hinge_${tag}`,
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));

    const wingOffset = makeOffsetGroup(wingPivot, `wing_${tag}_fold_offset`, {
      rot: [0, sx * L.foldRad, 0]
    });
    wingOffsets[tag] = wingOffset;

    const mirroredPts = sx > 0 ? wingShapePts : wingShapePts.map(([px, py]) => [-px, py]).reverse();
    const wingPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mirroredPts, L.wingThick, 0.010 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const wingPlate = markNamedPart(makeMesh(`barricade_wing_plate_${tag}`, wingPlateGeo, matArmor));
    wingPlate.position.set(0, 0, L.wingThick * 0.20);
    wingOffset.add(wingPlate);
    wingPlateGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingW * 0.68, 0.068 * S, 0.022 * S, 0.006 * S, {
      segments: 1, smoothness: 2.5
    }));
    for (const [rIdx, ry] of [-L.wingH * 0.24, L.wingH * 0.24].entries()) {
      const rib = makeMesh(`wing_rib_${tag}_${rIdx + 1}`, ribGeo, matTrim);
      rib.position.set(sx * (L.wingW * 0.50), ry, L.wingThick * 0.5 + 0.018 * S);
      wingOffset.add(rib);
    }
    ribGeo.dispose();

    const portFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      L.wingW * 0.42, 0.14 * S, 0.024 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }
    ));
    const portFrame = makeMesh(`wing_firing_port_${tag}`, portFrameGeo, matSteel);
    portFrame.position.set(sx * (L.wingW * 0.52), L.wingH * 0.02, L.wingThick * 0.5 + 0.014 * S);
    wingOffset.add(portFrame);
    portFrameGeo.dispose();

    const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.095 * S, 10);
    const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.052 * S, 0.024 * S, 0.006 * S, {
      segments: 1, smoothness: 2.5
    }));
    for (const [hIdx, hy] of [-L.wingH * 0.30, L.wingH * 0.30].entries()) {
      const barrel = makeMesh(`wing_hinge_barrel_${tag}_${hIdx + 1}`, hingeBarrelGeo, matSteel);
      barrel.position.set(0, hy, 0);
      wingPivot.add(barrel);

      const strap = makeMesh(`wing_hinge_strap_${tag}_${hIdx + 1}`, hingeStrapGeo, matSteel);
      strap.position.set(sx * 0.036 * S, hy, L.wingThick * 0.5 + 0.010 * S);
      wingOffset.add(strap);
    }
    hingeBarrelGeo.dispose();
    hingeStrapGeo.dispose();
  }

  // 6. Standard core_pivot Energy Beacon & Optional Top Tactical Floodlight Bar
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.topY + 0.026 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const beaconHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.044 * S, 0.072 * S, 0.010 * S, {
    segments: 1, smoothness: 2.5
  }));
  const beaconHousing = makeMesh('beacon_core_housing', beaconHousingGeo, matTrim);
  corePivot.add(beaconHousing);
  beaconHousingGeo.dispose();

  const beaconCoreGeo = makeRoundedBox(0.096 * S, 0.022 * S, 0.078 * S, 0.006 * S, { segments: 1, smoothness: 2.2 });
  const beaconCore = markNamedPart(makeMesh('beacon_core_lens', beaconCoreGeo, matEmissive, false));
  beaconCore.position.set(0, 0.004 * S, 0.004 * S);
  corePivot.add(beaconCore);
  beaconCoreGeo.dispose();

  if (L.hasTopLightBar) {
    const barW = L.mainW * 0.86;
    const barY = L.topY + 0.095 * S;
    const lightBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.064 * S, 0.076 * S, 0.012 * S, {
      segments: 2, smoothness: 2.5
    }));
    const lightBar = markNamedPart(makeMesh('top_tactical_lightbar', lightBarGeo, matTrim));
    lightBar.position.set(0, barY, 0.006 * S);
    animGroup.add(lightBar);
    lightBarGeo.dispose();

    const lampLensGeo = makeRoundedBox(barW * 0.24, 0.036 * S, 0.016 * S, 0.005 * S, { segments: 1, smoothness: 2.2 });
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lamp = makeMesh(`lightbar_optic_${tag}`, lampLensGeo, matEmissive, false);
      lamp.position.set(sx * (barW * 0.28), barY, 0.044 * S);
      animGroup.add(lamp);

      makeStrutBetween(
        `lightbar_stanchion_${tag}`,
        [sx * (barW * 0.36), L.topY - 0.010 * S, 0],
        [sx * (barW * 0.36), barY - 0.018 * S, 0.006 * S],
        0.016 * S,
        matSteel,
        { embedA: 0.016 * S, embedB: 0.016 * S, radialSeg: 8, parent: animGroup }
      );

      const guardPts = [
        [sx * (barW * 0.46), L.topY - 0.010 * S, 0.012 * S],
        [sx * (barW * 0.52), barY + 0.046 * S, 0.012 * S],
        [sx * (barW * 0.16), barY + 0.046 * S, 0.012 * S],
        [sx * (barW * 0.14), barY + 0.018 * S, 0.012 * S]
      ];
      const guardGeo = makeTaperedTube(guardPts, 0.010 * S, 12, 8, { capEnds: true });
      const guard = makeMesh(`lightbar_roll_guard_${tag}`, guardGeo, matSteel);
      animGroup.add(guard);
      guardGeo.dispose();
    }
    lampLensGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topY + (L.hasTopLightBar ? 0.142 * S : 0.052 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, 0.04 * S, -L.rearLegZ * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.topY - 0.02 * S, -L.mainD * 0.5 - 0.025 * S], [0, 0, 0], {
    accepts: ['weapon_ranged', 'prop_small']
  });

  addAutoCollider([plinthMesh, lowerHull, upperHull], {
    name: 'col_barricade_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(wingOffsets.l, {
    name: 'col_barricade_wing_l',
    type: 'box',
    parentNode: wingOffsets.l,
    layer: 'prop'
  });
  addAutoCollider(wingOffsets.r, {
    name: 'col_barricade_wing_r',
    type: 'box',
    parentNode: wingOffsets.r,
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
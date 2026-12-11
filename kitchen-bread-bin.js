// Asset: kitchen_bread_bin | Pack: interior | OpenPoly3D V1.0 Recipe
// Artisan countertop bread bin with hollow vaulted roll-top lid, pull-out bamboo cutting board, and baked loaves.

export const meta = {
  id: 'kitchen_bread_bin',
  name: 'Artisan Roll-Top Bread Bin',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['openable_container', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['kitchen', 'bread_bin', 'bakery', 'countertop', 'storage', 'interior', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the bread bin cavity for artisan loaves, baguettes, or wrapped pastries',
    top_stack: 'Top crown of the closed bread bin lid for stacking butter dishes, timers, or spice jars'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_enamel',
      options: ['cream_enamel', 'sage_cottage', 'walnut_bakery']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.54,
      step: 0.02
    },
    hasBreadContents: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cream Enamel Bread Bin',
      values: { colorway: 'cream_enamel', accentColor: '', binWidth: 0.42, hasBreadContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Sage Bin',
      values: { colorway: 'sage_cottage', accentColor: '', binWidth: 0.32, hasBreadContents: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Walnut Bakery Bin',
      values: { colorway: 'walnut_bakery', accentColor: '', binWidth: 0.54, hasBreadContents: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Midnight Kitchen Glow',
      values: { colorway: 'sage_cottage', accentColor: '#FF9E2C', binWidth: 0.44, hasBreadContents: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Walnut Bin',
      values: { colorway: 'walnut_bakery', accentColor: '#D4A24C', binWidth: 0.48, hasBreadContents: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_butter_dish',
    'wooden_knife_block',
    'countertop_coffee_grinder',
    'kitchen_spice_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeLatheProfile,
    makeSmoothBlob, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_enamel', 'sage_cottage', 'walnut_bakery'], 'cream_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 0.32, 0.54, 0.42);
  const hasBreadContents = options.hasBreadContents !== undefined ? Boolean(options.hasBreadContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, binWidth, hasBreadContents, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    cream_enamel:  { body: '#F4EDE0', wood: '#B8844E', trim: '#D4A24C', rubber: '#353A42', cloth: '#C94A4A', crust: '#C67C3B', glow: '#FF9E2C', enamelRough: 0.38 },
    sage_cottage:  { body: '#7E9A84', wood: '#C49562', trim: '#C4CDD6', rubber: '#2F3638', cloth: '#E8DFCF', crust: '#C98240', glow: '#FFAE42', enamelRough: 0.40 },
    walnut_bakery: { body: '#7A4E2D', wood: '#5B391E', trim: '#D4A24C', rubber: '#2A2826', cloth: '#EFE6D5', crust: '#D08844', glow: '#FF9E2C', enamelRough: 0.70 }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_enamel;
  const glowHex = resolveHex(accentColor, pal.glow);
  const isWoodBody = colorway === 'walnut_bakery';

  const binW = binWidth * S;
  const binD = 0.28 * S;
  const footH = 0.018 * S;
  const plinthH = 0.034 * S;
  const bodyH = 0.142 * S;
  const lidH = 0.068 * S;
  const archH = 0.054 * S;
  const wallThick = 0.020 * S;
  const lidWallThick = 0.015 * S;
  const plinthY = footH + plinthH * 0.5;
  const bodyBaseY = footH + plinthH;
  const bodyCenterY = bodyBaseY + bodyH * 0.5;
  const lidHingeY = bodyBaseY + bodyH;
  const lidHingeZ = -binD * 0.5;
  const boardW = binW - 0.044 * S;
  const boardH = plinthH * 0.56;
  const boardD = binD - 0.024 * S;
  const boardStroke = 0.16 * S;
  const cavityFloorY = bodyBaseY + bodyH * 0.22;

  const L = strictLayout({
    S, binW, binD, footH, plinthH, bodyH, lidH, archH,
    wallThick, lidWallThick, plinthY, bodyBaseY, bodyCenterY,
    lidHingeY, lidHingeZ, boardW, boardH, boardD, boardStroke, cavityFloorY,
    hasBreadContents
  });

  const matBody = makeMat('mat_bin_body', isWoodBody ? 'wood_natural' : 'primary_surface', {
    color: pal.body,
    roughness: pal.enamelRough,
    metalness: isWoodBody ? 0.02 : 0.08,
    clearcoat: isWoodBody ? 0.05 : 0.35,
    clearcoatRoughness: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_bin_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02
  });
  const matTrim = makeMat('mat_bin_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matCloth = makeMat('mat_bin_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matCrust = makeMat('mat_bread_crust', 'organic_skin', {
    color: pal.crust,
    roughness: 0.80,
    metalness: 0.0,
    microKind: 'cork'
  });
  const matFlour = makeMat('mat_bread_flour', 'secondary_trim', {
    color: '#F3E8D2',
    roughness: 0.90,
    metalness: 0.0
  });
  const matGlow = makeMat('mat_bin_indicator', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_enamel;
    const gHex = rHex(applied.accentColor, p.glow);
    const woodMode = applied.colorway === 'walnut_bakery';
    if (matByName.mat_bin_body) {
      matByName.mat_bin_body.color.set(p.body);
      setBasePbr(matByName.mat_bin_body, { roughness: p.enamelRough, metalness: woodMode ? 0.02 : 0.08 });
    }
    if (matByName.mat_bin_wood) matByName.mat_bin_wood.color.set(p.wood);
    if (matByName.mat_bin_trim) matByName.mat_bin_trim.color.set(p.trim);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_bin_cloth) matByName.mat_bin_cloth.color.set(p.cloth);
    if (matByName.mat_bread_crust) matByName.mat_bread_crust.color.set(p.crust);
    if (matByName.mat_bin_indicator) {
      matByName.mat_bin_indicator.color.set(gHex);
      setDayEmissive(matByName.mat_bin_indicator, gHex, 0.14);
      setNightEmissive(matByName.mat_bin_indicator, gHex, 1.40);
    }
  });

  // 1. Lower wooden plinth & 4 rubberized turned bun feet
  const plinthGeo = makeRecessedPanel(L.binW + 0.014 * S, L.plinthH, L.binD + 0.014 * S, 0.016 * S, L.binD * 0.82, 0.006 * S, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('bin_wood_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.plinthY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rFoot = 0.018 * S;
  const footGeo = makeLatheProfile([
    [0, 0.004 * S], [rFoot * 0.85, 0.004 * S], [rFoot, L.footH * 0.55],
    [rFoot * 0.78, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 12);
  const padGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.82, 0], [rFoot * 0.86, 0.005 * S], [0, 0.005 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.binW * 0.5 - 0.036 * S);
      const fz = sz * (L.binD * 0.5 - 0.036 * S);
      const foot = makeMesh(`bin_foot_${tag}`, footGeo, matTrim);
      foot.position.set(fx, 0, fz);
      const pad = makeMesh(`bin_foot_pad_${tag}`, padGeo, matRubber);
      pad.position.set(fx, 0, fz);
      animGroup.add(foot, pad);
    }
  }
  footGeo.dispose();
  padGeo.dispose();

  // 2. Slide-out bamboo cutting board / crumb tray (prismatic_slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_board_pivot', animGroup, [0, L.plinthY, L.binD * 0.5 - 0.006 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.boardStroke] },
    defaultOpenRatio: openAmount * 0.55
  }));
  const boardOffset = makeOffsetGroup(drawerPivot, 'board_slide_offset', { pos: [0, 0, openAmount * 0.55 * L.boardStroke] });

  const boardGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, 0.018 * S, L.boardH * 0.35, 0.004 * S, { upAxis: '+y' });
  const boardMesh = markNamedPart(makeMesh('bin_cutting_board', boardGeo, matWood));
  boardMesh.position.set(0, 0, -L.boardD * 0.5 + 0.008 * S);
  const boardPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.011 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  const boardPull = makeMesh('bin_board_pull', boardPullGeo, matTrim);
  boardPull.position.set(0, 0, 0.014 * S);
  boardOffset.add(boardMesh, boardPull);
  boardGeo.dispose();
  boardPullGeo.dispose();

  // 3. Main hollow bread bin basin (native +Y recessed cavity)
  const baseGeo = makeRecessedPanel(L.binW, L.bodyH, L.binD, L.wallThick, L.bodyH * 0.78, 0.010 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('bin_main_basin', baseGeo, matBody));
  baseMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Side recessed carry grips (+X and -X)
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const gripFace = sgn > 0 ? '+x' : '-x';
    const gripGeo = makeRecessedPanel(0.014 * S, 0.032 * S, 0.092 * S, 0.006 * S, 0.008 * S, 0.003 * S, { upAxis: gripFace });
    const gripMesh = makeMesh(`bin_side_grip_${tag}`, gripGeo, matTrim);
    gripMesh.position.set(sgn * (L.binW * 0.5 + 0.002 * S), L.bodyCenterY + 0.008 * S, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();
  }

  // Front vintage bakery emblem decal + subtle night-mode freshness indicator pill
  const matBakeryDecal = makeCanvasDecal('mat_bread_bin_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#3B2A1E';
    ctx2d.beginPath();
    ctx2d.roundRect(10, 10, w - 20, h - 20, 22);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.roundRect(16, 16, w - 32, h - 32, 16);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7EFE2';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BREAD', w * 0.5, h * 0.48, w - 56);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '600 16px sans-serif';
    ctx2d.fillText('EST. BAKERY', w * 0.5, h * 0.78, w - 64);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18 });

  mountSurfaceDecal('bin_front_emblem', baseMesh, matBakeryDecal, [0.145 * S, 0.068 * S], {
    face: '+z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledGeo = makeRoundedBox(0.026 * S, 0.007 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const ledMesh = markNamedPart(makeMesh('bin_status_led', ledGeo, matGlow, false));
  ledMesh.position.set(L.binW * 0.5 - 0.045 * S, L.bodyBaseY + 0.024 * S, L.binD * 0.5 + 0.002 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // Rear detail: twin brass barrel hinges + 4 airflow vent grommets + rear maker plate
  const rHinge = 0.009 * S;
  const hingeGeo = makeLatheProfile([
    [0, -0.024 * S], [rHinge, -0.024 * S], [rHinge, 0.024 * S], [0, 0.024 * S]
  ], 10);
  for (const [hi, hx] of [[-1, -L.binW * 0.30], [1, L.binW * 0.30]]) {
    const hinge = makeMesh(`bin_rear_hinge_${hi > 0 ? 'l' : 'r'}`, hingeGeo, matTrim);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  const rVent = 0.009 * S;
  const ventGeo = makeLatheProfile([
    [0, 0], [rVent, 0], [rVent, 0.008 * S], [rVent * 0.68, 0.008 * S], [rVent * 0.68, 0.003 * S], [0, 0.003 * S]
  ], 10);
  for (let vi = 0; vi < 4; vi++) {
    const vx = (-1.5 + vi) * (L.binW * 0.16);
    const vent = makeMesh(`bin_rear_vent_${vi + 1}`, ventGeo, matTrim);
    vent.rotation.x = -Math.PI * 0.5;
    vent.position.set(vx, L.bodyCenterY + 0.018 * S, -L.binD * 0.5 - 0.001 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.008 * S, 0.003 * S, 1, 2.5));
  const rearPlate = makeMesh('bin_rear_badge', rearPlateGeo, matTrim);
  rearPlate.position.set(0, L.bodyBaseY + 0.036 * S, -L.binD * 0.5 - 0.002 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // 4. Optional artisan bread contents (linen cloth + sourdough boule + French baguette)
  if (L.hasBreadContents) {
    const clothGeo = makeRoundedBox(L.binW - 0.064 * S, 0.009 * S, L.binD - 0.060 * S, 0.004 * S, 1, 2.3);
    const clothMesh = markNamedPart(makeMesh('bin_linen_cloth', clothGeo, matCloth));
    clothMesh.position.set(0, L.cavityFloorY + 0.004 * S, 0);
    animGroup.add(clothMesh);
    clothGeo.dispose();

    const bouleRadius = Math.min(0.068 * S, (L.binW - 0.08 * S) * 0.24);
    const bouleGeo = makeSmoothBlob(bouleRadius, {
      wSeg: 14, hSeg: 10, amp: 0.05, freq: 3.2, scaleX: 1.15, scaleY: 0.68, scaleZ: 1.02, seed: 11
    });
    const bouleMesh = markNamedPart(makeMesh('bread_sourdough_boule', bouleGeo, matCrust));
    const bouleX = -L.binW * 0.16;
    const bouleY = L.cavityFloorY + 0.008 * S + bouleRadius * 0.58;
    bouleMesh.position.set(bouleX, bouleY, 0.006 * S);
    animGroup.add(bouleMesh);
    bouleGeo.dispose();

    for (let si = -1; si <= 1; si++) {
      const scoreGeo = makeTaperedTube(
        [[-bouleRadius * 0.55, 0, si * bouleRadius * 0.34], [0, bouleRadius * 0.12, si * bouleRadius * 0.32], [bouleRadius * 0.55, 0, si * bouleRadius * 0.30]],
        [0.003 * S, 0.0065 * S, 0.003 * S],
        { tubularSeg: 8, radialSeg: 6 }
      );
      const scoreMesh = makeMesh(`bread_boule_score_${si + 2}`, scoreGeo, matFlour);
      scoreMesh.position.set(bouleX, bouleY + bouleRadius * 0.54, 0.006 * S);
      animGroup.add(scoreMesh);
      scoreGeo.dispose();
    }

    const rBaguette = 0.025 * S;
    const bagLen = Math.min(0.145 * S, L.binD - 0.092 * S);
    const bagGeo = makeTaperedTube(
      [[0, 0, -bagLen * 0.5], [0.004 * S, 0.004 * S, 0], [-0.003 * S, 0, bagLen * 0.5]],
      [rBaguette * 0.48, rBaguette, rBaguette * 0.52],
      { tubularSeg: 12, radialSeg: 10, capEnds: true }
    );
    const bagMesh = markNamedPart(makeMesh('bread_artisan_baguette', bagGeo, matCrust));
    const bagX = L.binW * 0.21;
    const bagY = L.cavityFloorY + 0.008 * S + rBaguette * 0.88;
    bagMesh.position.set(bagX, bagY, -0.004 * S);
    bagMesh.rotation.y = -0.18;
    animGroup.add(bagMesh);
    bagGeo.dispose();
  }

  // 5. Hinged hollow vaulted roll-top lid (Zeroed Rest Pose + makeOffsetGroup)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.binW, L.binW * 1.006, L.lidH, L.binD, L.binD * 1.006, L.archH, {
    hollow: true,
    wallThickness: L.lidWallThick
  });
  const lidMesh = markNamedPart(makeMesh('bin_vaulted_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.binD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin brushed-metal vaulted edge trim ribs (hollow to match lid interior)
  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.022 * S, 0.024 * S, L.lidH + 0.006 * S, L.binD + 0.010 * S, L.binD + 0.012 * S, L.archH + 0.006 * S,
    { hollow: true, wallThickness: 0.014 * S }
  ));
  for (const sgn of [-1, 1]) {
    const band = makeMesh(`bin_lid_trim_${sgn > 0 ? 'l' : 'r'}`, lidBandGeo, matTrim);
    band.position.set(sgn * (L.binW * 0.5 - 0.014 * S), L.lidH * 0.5, L.binD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Front lid pull handle (twin brass standoffs + turned wood grip bar)
  const handleW = Math.min(0.16 * S, L.binW * 0.42);
  const handleY = L.lidH * 0.46;
  const handleZ = L.binD + 0.024 * S;
  const rGrip = 0.011 * S;
  const gripGeo = makeLatheProfile([
    [0, -handleW * 0.5], [rGrip * 0.85, -handleW * 0.5], [rGrip, -handleW * 0.35],
    [rGrip * 1.08, 0], [rGrip, handleW * 0.35], [rGrip * 0.85, handleW * 0.5], [0, handleW * 0.5]
  ], 12);
  const gripBar = markNamedPart(makeMesh('bin_lid_handle_bar', gripGeo, matWood));
  gripBar.rotation.z = Math.PI * 0.5;
  gripBar.position.set(0, handleY, handleZ);
  lidOffset.add(gripBar);
  gripGeo.dispose();

  const standoffGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.007 * S, 0.028 * S], [0, 0.028 * S]
  ], 8);
  for (const sgn of [-1, 1]) {
    const standoff = makeMesh(`bin_handle_post_${sgn > 0 ? 'l' : 'r'}`, standoffGeo, matTrim);
    standoff.rotation.x = Math.PI * 0.5;
    standoff.position.set(sgn * (handleW * 0.38), handleY, L.binD - 0.004 * S);
    lidOffset.add(standoff);
  }
  standoffGeo.dispose();

  // 6. Standard sockets & analytical physics collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.binD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_bread_bin_body',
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
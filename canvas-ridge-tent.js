// Asset: canvas_ridge_tent | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Style: vinyl_chibi cozy_artisan_wood

export const meta = {
  id: 'canvas_ridge_tent',
  name: 'Canvas Ridge Tent',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'tent', 'shelter', 'canvas', 'lantern', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside tent floor mat for sleeping gear, lantern, or loot pickups',
    top_stack: 'Top center of ridge beam for flags, weather vanes, or camp status VFX',
    slot_1: 'Front entrance camp mat for shoes, campfire kettle, or lantern props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'expedition_cream',
      options: ['expedition_cream', 'forest_ranger', 'sunset_ochre']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tentWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.1,
      min: 1.8,
      max: 2.5,
      step: 0.1
    },
    hasCampGear: {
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
      min: 0.8,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Expedition Cream Tent',
      values: { colorway: 'expedition_cream', accentColor: '', tentWidth: 2.1, hasCampGear: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Scout Bivouac',
      values: { colorway: 'forest_ranger', accentColor: '', tentWidth: 1.8, hasCampGear: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Basecamp Pavilion',
      values: { colorway: 'sunset_ochre', accentColor: '', tentWidth: 2.5, hasCampGear: true, openAmount: 0.85, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Lantern Lit Forest Camp',
      values: { colorway: 'forest_ranger', accentColor: '#FF9E2C', tentWidth: 2.2, hasCampGear: true, openAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Trail Shelter',
      values: { colorway: 'sunset_ochre', accentColor: '#FFBE42', tentWidth: 2.3, hasCampGear: false, openAmount: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'campfire_stone_ring',
    'wooden_folding_camp_chair',
    'expedition_hiking_backpack',
    'brass_camping_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['expedition_cream', 'forest_ranger', 'sunset_ochre'], 'expedition_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tentWidth = clamp(options.tentWidth, 1.8, 2.5, 2.1);
  const hasCampGear = options.hasCampGear !== undefined ? Boolean(options.hasCampGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({ colorway, accentColor, tentWidth, hasCampGear, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    expedition_cream: { canvas: '#EFE5CE', trim: '#B84A39', ground: '#4D5B49', bedroll: '#356D8C', rug: '#C96A42', wood: '#8C5B34', glow: '#FF9E2C' },
    forest_ranger:    { canvas: '#4A7352', trim: '#D6A64F', ground: '#3B423D', bedroll: '#B84A39', rug: '#D8B77C', wood: '#754A28', glow: '#FF9E2C' },
    sunset_ochre:     { canvas: '#D99443', trim: '#3B5C6E', ground: '#59483B', bedroll: '#3E7A56', rug: '#EFE2C6', wood: '#6E4424', glow: '#FFBE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.expedition_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const groundH = 0.056 * S;
  const tentW = tentWidth * S;
  const tentD = 2.55 * S;
  const eaveH = 0.44 * S;
  const eaveY = groundH + eaveH;
  const roofW = tentW + 0.36 * S;
  const roofD = tentD + 0.38 * S;
  const pitchH = 1.22 * S;
  const roofThick = 0.072 * S;
  const roofSag = 0.052 * S;
  const ridgeY = eaveY + pitchH;
  const frontZ = tentD * 0.5;
  const rearZ = -tentD * 0.5;
  const doorHalfW = Math.min(tentW * 0.28, 0.58 * S);
  const roofYAtDoorJamb = eaveY + evalFlaredRoofY(doorHalfW, frontZ, roofW, pitchH, roofD, roofSag, 'z');
  const doorH = Math.max(0.76 * S, roofYAtDoorJamb - groundH - 0.08 * S);

  const L = strictLayout({
    S, groundH, tentW, tentD, eaveH, eaveY,
    roofW, roofD, pitchH, roofThick, roofSag, ridgeY,
    frontZ, rearZ, doorHalfW, doorH,
    wallThick: 0.052 * S,
    rPole: 0.036 * S,
    rRope: 0.0085 * S,
    rStake: 0.022 * S,
    rLantern: 0.068 * S,
    rLog: 0.056 * S
  });

  const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', {
    color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_tent_trim', 'cloth_accent', {
    color: pal.trim, roughness: 0.80, metalness: 0.02, microKind: 'cloth'
  });
  const matGround = makeMat('mat_tent_groundsheet', 'secondary_trim', {
    color: pal.ground, roughness: 0.72, metalness: 0.04, microKind: 'rubber'
  });
  const matLeather = makeMat('mat_tent_leather', 'secondary_trim', {
    color: '#5C3A21', roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matWood = makeMat('mat_tent_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matBark = makeMat('mat_tent_bark', 'wood_natural', {
    color: '#573B26', roughness: 0.88, metalness: 0.02, microKind: 'bark'
  });
  const matWoodCut = makeMat('mat_tent_wood_cut', 'wood_natural', {
    color: '#D8B482', roughness: 0.78, metalness: 0.02
  });
  const matRope = makeMat('mat_tent_rope', 'cloth_accent', {
    color: '#D9C5A0', roughness: 0.86, metalness: 0.02
  });
  const matBedroll = makeMat('mat_tent_bedroll', 'cloth_accent', {
    color: pal.bedroll, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRug = makeMat('mat_tent_rug', 'cloth_accent', {
    color: pal.rug, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_tent_iron', 'metal_hardware', {
    color: '#3B424C', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF4DC', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.expedition_cream;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
    if (matByName.mat_tent_trim) matByName.mat_tent_trim.color.set(p.trim);
    if (matByName.mat_tent_groundsheet) matByName.mat_tent_groundsheet.color.set(p.ground);
    if (matByName.mat_tent_bedroll) matByName.mat_tent_bedroll.color.set(p.bedroll);
    if (matByName.mat_tent_rug) matByName.mat_tent_rug.color.set(p.rug);
    if (matByName.mat_tent_wood) matByName.mat_tent_wood.color.set(p.wood);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Groundsheet & Entrance Mat
  const groundsheet = markNamedPart(makeMesh(
    'tent_groundsheet',
    makeRoundedBox(L.tentW + 0.16 * S, L.groundH, L.tentD + 0.18 * S, 0.022 * S, 2, 2.35),
    matGround
  ));
  groundsheet.position.set(0, L.groundH * 0.5, 0);
  animGroup.add(groundsheet);

  const entryMat = makeMesh(
    'tent_entry_mat',
    makeRoundedBox(L.doorHalfW * 2.0 + 0.14 * S, 0.024 * S, 0.44 * S, 0.01 * S, 2, 2.4),
    matRug
  );
  entryMat.position.set(0, 0.012 * S, L.frontZ + 0.30 * S);
  animGroup.add(entryMat);

  // 2. Hollow Canvas Shell: Side Walls, Front Gable with Doorway, Rear Gable, Flared Roof
  const sideWallGeo = makeRoundedBox(L.wallThick, L.eaveH + 0.04 * S, L.tentD - 0.02 * S, 0.016 * S, 2, 2.4);
  for (const sgn of [-1, 1]) {
    const sw = markNamedPart(makeMesh(`tent_side_wall_${sgn > 0 ? 'l' : 'r'}`, sideWallGeo, matCanvas));
    sw.position.set(sgn * (L.tentW * 0.5 - L.wallThick * 0.5), L.groundH + L.eaveH * 0.5, 0);
    animGroup.add(sw);

    const skirt = makeMesh(`tent_side_skirt_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, 0.11 * S, L.tentD + 0.02 * S, 0.008 * S, 1, 2.4), matTrim);
    skirt.position.set(sgn * (L.tentW * 0.5 + 0.006 * S), L.groundH + 0.05 * S, 0);
    animGroup.add(skirt);
  }
  sideWallGeo.dispose();

  const halfW = L.tentW * 0.5;
  const frontPts = [
    [-halfW, -0.01 * S],
    [-L.doorHalfW, -0.01 * S],
    [-L.doorHalfW, L.doorH],
    [L.doorHalfW, L.doorH],
    [L.doorHalfW, -0.01 * S],
    [halfW, -0.01 * S],
    [halfW, L.eaveH]
  ];
  for (let k = 0; k <= 12; k++) {
    const gx = halfW - (k / 12) * L.tentW;
    const gy = L.eaveH + evalFlaredRoofY(gx, L.frontZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'z') + 0.025 * S;
    frontPts.push([gx, gy]);
  }
  frontPts.push([-halfW, L.eaveH]);

  const frontGableGeo = makeBeveledExtrude(frontPts, L.wallThick, 0.012 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 });
  const frontGable = markNamedPart(makeMesh('tent_front_gable', frontGableGeo, matCanvas));
  frontGable.position.set(0, L.groundH, L.frontZ - L.wallThick * 0.5);
  animGroup.add(frontGable);
  frontGableGeo.dispose();

  const rearPts = [[-halfW, -0.01 * S], [halfW, -0.01 * S], [halfW, L.eaveH]];
  for (let k = 0; k <= 12; k++) {
    const gx = halfW - (k / 12) * L.tentW;
    const gy = L.eaveH + evalFlaredRoofY(gx, L.rearZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'z') + 0.025 * S;
    rearPts.push([gx, gy]);
  }
  rearPts.push([-halfW, L.eaveH]);

  const rearGableGeo = makeBeveledExtrude(rearPts, L.wallThick, 0.012 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 });
  const rearGable = markNamedPart(makeMesh('tent_rear_gable', rearGableGeo, matCanvas));
  rearGable.position.set(0, L.groundH, L.rearZ + L.wallThick * 0.5);
  animGroup.add(rearGable);
  rearGableGeo.dispose();

  // Rear Recessed Vent Window + Rolled Canvas Valance (Back-3/4 Polish)
  const rearWinFrame = markNamedPart(makeMesh('tent_rear_vent', makeRecessedPanel(0.56 * S, 0.42 * S, 0.08 * S, 0.055 * S, 0.048 * S, 0.012 * S, { upAxis: '-z' }), matTrim));
  rearWinFrame.position.set(0, L.groundH + 0.68 * S, L.rearZ - 0.016 * S);
  animGroup.add(rearWinFrame);

  const rearRoll = makeMesh('tent_rear_vent_roll', makeRoundedBox(0.60 * S, 0.088 * S, 0.088 * S, 0.036 * S, 2, 2.3), matCanvas);
  rearRoll.position.set(0, L.groundH + 0.92 * S, L.rearZ - 0.044 * S);
  animGroup.add(rearRoll);

  for (const sx of [-0.18 * S, 0.18 * S]) {
    const tie = makeMesh(`rear_roll_tie_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.105 * S, 0.10 * S, 0.008 * S, 1, 2.4), matLeather);
    tie.position.set(sx, L.groundH + 0.92 * S, L.rearZ - 0.044 * S);
    animGroup.add(tie);
  }

  // Flared Canvas Roof Canopy + Ridge Cap + Seam Ribs
  const roofMesh = markNamedPart(makeMesh(
    'tent_canvas_roof',
    makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'z' }),
    matCanvas
  ));
  roofMesh.position.set(0, L.eaveY, 0);
  animGroup.add(roofMesh);

  const ridgeCap = markNamedPart(makeMesh(
    'tent_ridge_cap',
    makeRoundedBox(0.20 * S, 0.095 * S, L.roofD + 0.04 * S, 0.036 * S, 2, 2.4),
    matTrim
  ));
  ridgeCap.position.set(0, L.ridgeY + 0.048 * S, 0);
  animGroup.add(ridgeCap);

  // Decorative Canvas Valance Trim along Left & Right Eaves
  const eaveTrimGeo = makeRoundedBox(0.038 * S, 0.11 * S, L.roofD + 0.01 * S, 0.012 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const et = makeMesh(`tent_eave_valance_${sgn > 0 ? 'l' : 'r'}`, eaveTrimGeo, matTrim);
    et.position.set(sgn * (L.roofW * 0.5 - 0.018 * S), L.eaveY - 0.035 * S, 0);
    animGroup.add(et);
  }
  eaveTrimGeo.dispose();

  // Leather Ridge Peak Patches (Front & Rear)
  const peakPatchGeo = makeRoundedBox(0.24 * S, 0.14 * S, 0.045 * S, 0.014 * S, 1, 2.4);
  for (const [tag, pz] of [['f', L.frontZ + 0.012 * S], ['b', L.rearZ - 0.012 * S]]) {
    const patch = makeMesh(`tent_peak_patch_${tag}`, peakPatchGeo, matLeather);
    patch.position.set(0, L.ridgeY - 0.03 * S, pz);
    animGroup.add(patch);
  }
  peakPatchGeo.dispose();

  // 3. Wooden Ridge Pole + Internal A-Frame Support Poles + Brass Finials
  const ridgePoleZFront = L.frontZ + 0.44 * S;
  const ridgePoleZRear = L.rearZ - 0.24 * S;
  const ridgePole = markNamedPart(makeStrutBetween(
    'tent_ridge_pole',
    [0, L.ridgeY - 0.03 * S, ridgePoleZRear],
    [0, L.ridgeY - 0.03 * S, ridgePoleZFront],
    L.rPole, matWood, { parent: animGroup, embed: 0.01 * S, radialSeg: 10 }
  ));

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPole * 1.15, 0], [L.rPole * 1.18, 0.045 * S],
    [L.rPole * 0.72, 0.065 * S], [L.rPole * 1.12, 0.105 * S], [0, 0.135 * S]
  ], 12));
  for (const [tag, pz, rx] of [['f', ridgePoleZFront, Math.PI * 0.5], ['b', ridgePoleZRear, -Math.PI * 0.5]]) {
    const fin = makeMesh(`ridge_finial_${tag}`, finialGeo, matBrass);
    fin.position.set(0, L.ridgeY - 0.03 * S, pz);
    fin.rotation.x = rx;
    animGroup.add(fin);
  }
  finialGeo.dispose();

  // Twin Internal A-Frame Wooden Poles (Front & Rear, safely behind door flap hinges)
  for (const [zTag, pz] of [['f', L.frontZ - 0.08 * S], ['b', L.rearZ + 0.08 * S]]) {
    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `aframe_pole_${zTag}_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * (L.tentW * 0.43), L.groundH, pz],
        [0, L.ridgeY - 0.03 * S, pz],
        L.rPole * 0.85, matWood, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
      );
    }
  }

  // Doorway Leather Trim Frame
  const lintelTrim = makeMesh('door_lintel_trim', makeRoundedBox(L.doorHalfW * 2.0 + 0.12 * S, 0.068 * S, 0.072 * S, 0.012 * S, 1, 2.5), matTrim);
  lintelTrim.position.set(0, L.groundH + L.doorH + 0.024 * S, L.frontZ + 0.008 * S);
  animGroup.add(lintelTrim);

  // 4. Articulated Front Canvas Door Flaps (Zeroed Rest Pose `door_l_pivot` & `door_r_pivot`)
  const flapW = L.doorHalfW - 0.012 * S;
  const flapH = L.doorH - 0.016 * S;
  const flapGeo = makeRoundedBox(flapW, flapH, 0.034 * S, 0.012 * S, 2, 2.35);
  const flapBorderGeo = makeRoundedBox(0.052 * S, flapH - 0.02 * S, 0.042 * S, 0.01 * S, 1, 2.4);
  const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6));

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHalfW, L.groundH + L.doorH * 0.5, L.frontZ + 0.018 * S], {
    role: 'door_hinge_left',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 115] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.85, 0] });
  const flapL = markNamedPart(makeMesh('tent_door_flap_l', flapGeo, matCanvas));
  flapL.position.set(-(flapW * 0.5 + 0.004 * S), 0, 0);
  const borderL = makeMesh('tent_door_border_l', flapBorderGeo, matTrim);
  borderL.position.set(-(flapW - 0.018 * S), 0, 0);
  const toggleL = makeMesh('tent_door_toggle_l', toggleGeo, matBrass);
  toggleL.position.set(-(flapW - 0.026 * S), 0.06 * S, 0.024 * S);
  doorLOffset.add(flapL, borderL, toggleL);

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.doorHalfW, L.groundH + L.doorH * 0.5, L.frontZ + 0.018 * S], {
    role: 'door_hinge_right',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, -openAmount * 1.85, 0] });
  const flapR = markNamedPart(makeMesh('tent_door_flap_r', flapGeo, matCanvas));
  flapR.position.set(flapW * 0.5 + 0.004 * S, 0, 0);
  const borderR = makeMesh('tent_door_border_r', flapBorderGeo, matTrim);
  borderR.position.set(flapW - 0.018 * S, 0, 0);
  const toggleR = makeMesh('tent_door_toggle_r', toggleGeo, matBrass);
  toggleR.position.set(flapW - 0.026 * S, -0.06 * S, 0.024 * S);
  doorROffset.add(flapR, borderR, toggleR);

  flapGeo.dispose(); flapBorderGeo.dispose(); toggleGeo.dispose();

  // 5. Hanging Brass Camp Lantern (Front Ridge Overhang, clears open door flaps)
  const lanternZ = ridgePoleZFront - 0.14 * S;
  const lanternTopY = L.ridgeY - 0.05 * S;
  makeStrutBetween('lantern_hang_hook', [0, lanternTopY, lanternZ], [0, lanternTopY - 0.10 * S, lanternZ], 0.009 * S, matIron, { parent: animGroup, embed: 0.012 * S });

  const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rLantern * 0.95, 0], [L.rLantern * 1.05, 0.032 * S],
    [L.rLantern * 0.88, 0.058 * S], [0, 0.058 * S]
  ], 12));
  const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.85, 0.048 * S],
    [L.rLantern * 0.42, 0.072 * S], [0, 0.078 * S]
  ], 12));
  const lanternBaseY = lanternTopY - 0.28 * S;
  const lanternBase = markNamedPart(makeMesh('camp_lantern_base', lanternBaseGeo, matBrass));
  lanternBase.position.set(0, lanternBaseY, lanternZ);
  const lanternCap = makeMesh('camp_lantern_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(0, lanternBaseY + 0.14 * S, lanternZ);
  const lanternGlass = makeMesh('camp_lantern_glass', makeLatheProfile([
    [0, 0], [L.rLantern * 0.72, 0], [L.rLantern * 0.82, 0.045 * S], [L.rLantern * 0.72, 0.09 * S], [0, 0.09 * S]
  ], 12), matGlass, false);
  lanternGlass.position.set(0, lanternBaseY + 0.054 * S, lanternZ);
  const lanternCore = markNamedPart(makeMesh('camp_lantern_flame', makeLatheProfile([
    [0, 0], [L.rLantern * 0.34, 0.015 * S], [L.rLantern * 0.30, 0.055 * S], [0, 0.072 * S]
  ], 10), matGlow, false));
  lanternCore.position.set(0, lanternBaseY + 0.062 * S, lanternZ);
  animGroup.add(lanternBase, lanternCap, lanternGlass, lanternCore);
  lanternBaseGeo.dispose(); lanternCapGeo.dispose();

  for (const ang of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]) {
    const gx = Math.cos(ang) * L.rLantern * 0.88;
    const gz = lanternZ + Math.sin(ang) * L.rLantern * 0.88;
    makeStrutBetween(`lantern_guard_${Math.round(ang * 10)}`, [gx, lanternBaseY + 0.05 * S, gz], [gx, lanternBaseY + 0.148 * S, gz], 0.006 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
  }

  // 6. Guy Ropes, Brass Eave Grommets & Wooden Ground Stakes (3 per side)
  const stakeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rStake * 0.65, 0.02 * S], [L.rStake, 0.19 * S], [L.rStake * 1.15, 0.22 * S], [0, 0.235 * S]
  ], 8));
  const grommetGeo = new THREE.TorusGeometry(0.024 * S, 0.008 * S, 6, 12);
  const ropeZs = [-L.tentD * 0.42, 0, L.tentD * 0.42];
  for (const sgn of [-1, 1]) {
    for (const [ri, rz] of ropeZs.entries()) {
      const eaveX = sgn * (L.roofW * 0.5 - 0.02 * S);
      const stakeX = sgn * (L.roofW * 0.5 + 0.36 * S);

      const grom = makeMesh(`eave_grommet_${sgn > 0 ? 'l' : 'r'}_${ri + 1}`, grommetGeo, matBrass);
      grom.rotation.y = Math.PI * 0.5;
      grom.position.set(eaveX, L.eaveY + 0.01 * S, rz);
      animGroup.add(grom);

      const stake = makeMesh(`tent_stake_${sgn > 0 ? 'l' : 'r'}_${ri + 1}`, stakeGeo, matIron);
      stake.position.set(stakeX, 0, rz);
      stake.rotation.z = sgn * -0.24;
      animGroup.add(stake);

      makeStrutBetween(
        `guy_rope_${sgn > 0 ? 'l' : 'r'}_${ri + 1}`,
        [eaveX, L.eaveY + 0.01 * S, rz],
        [stakeX + sgn * 0.03 * S, 0.16 * S, rz],
        L.rRope, matRope, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
      );
    }
  }
  stakeGeo.dispose(); grommetGeo.dispose();

  // 7. Cozy Interior Props (Rug, Sleeping Roll, Pillow, Camp Supply Crate)
  const innerRug = makeMesh('tent_interior_rug', makeRoundedBox(L.tentW * 0.68, 0.018 * S, L.tentD * 0.68, 0.008 * S, 1, 2.4), matRug);
  innerRug.position.set(0, L.groundH + 0.009 * S, -0.05 * S);
  animGroup.add(innerRug);

  const bedX = L.tentW * 0.22;
  const bedroll = markNamedPart(makeMesh('tent_sleeping_pad', makeRoundedBox(0.58 * S, 0.095 * S, 1.48 * S, 0.038 * S, 2, 2.3), matBedroll));
  bedroll.position.set(bedX, L.groundH + 0.065 * S, -0.18 * S);
  animGroup.add(bedroll);

  const pillow = makeMesh('tent_pillow', makeRoundedBox(0.46 * S, 0.11 * S, 0.26 * S, 0.048 * S, 2, 2.2), matCanvas);
  pillow.position.set(bedX, L.groundH + 0.14 * S, -0.74 * S);
  pillow.rotation.y = 0.08;
  animGroup.add(pillow);

  const innerCrate = markNamedPart(makeMesh('tent_supply_crate', makeRoundedBox(0.44 * S, 0.30 * S, 0.38 * S, 0.022 * S, 2, 2.5), matWood));
  innerCrate.position.set(-L.tentW * 0.24, L.groundH + 0.168 * S, -0.45 * S);
  innerCrate.rotation.y = 0.14;
  animGroup.add(innerCrate);

  const crateStrap = makeMesh('tent_crate_strap', makeRoundedBox(0.46 * S, 0.048 * S, 0.40 * S, 0.008 * S, 1, 2.6), matIron);
  crateStrap.position.set(-L.tentW * 0.24, L.groundH + 0.26 * S, -0.45 * S);
  crateStrap.rotation.y = 0.14;
  animGroup.add(crateStrap);

  // 8. 512px Expedition Camp Emblem Decal (Front Upper Gable)
  const emblemMat = makeCanvasDecal('mat_tent_emblem_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
    ctx2d.fillStyle = pal.trim;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F6E9C9';
    ctx2d.lineWidth = 14;
    ctx2d.stroke();

    ctx2d.fillStyle = '#F6E9C9';
    ctx2d.beginPath();
    ctx2d.moveTo(cx - rad * 0.55, cy + rad * 0.22);
    ctx2d.lineTo(cx - rad * 0.12, cy - rad * 0.42);
    ctx2d.lineTo(cx + rad * 0.20, cy + rad * 0.06);
    ctx2d.lineTo(cx + rad * 0.36, cy - rad * 0.22);
    ctx2d.lineTo(cx + rad * 0.58, cy + rad * 0.22);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFBE42';
    ctx2d.beginPath();
    ctx2d.arc(cx + rad * 0.30, cy - rad * 0.44, rad * 0.11, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#F6E9C9';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BASECAMP', cx, cy + rad * 0.52, w * 0.64);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.72, metalness: 0.04 });

  const emblemY = L.groundH + L.doorH + (L.ridgeY - (L.groundH + L.doorH)) * 0.46;
  const emblemSize = Math.min(0.32 * S, (L.ridgeY - (L.groundH + L.doorH)) * 0.58);
  mountSurfaceDecal('tent_front_emblem', frontGable, emblemMat, [emblemSize, emblemSize], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, emblemY - (L.groundH + (L.ridgeY - L.groundH) * 0.5)],
    surfaceOffset: 0.008 * S,
    parent: animGroup
  });

  // 9. Optional Asymmetric Camp Gear (`hasCampGear`: Firewood Pyramid + Chopping Stump + Rolled Pack)
  if (hasCampGear) {
    const woodBaseX = -(L.tentW * 0.5 + 0.58 * S);
    const woodBaseZ = 0.58 * S;
    const logLen = 0.44 * S;
    const logGeo = makeLatheProfile([
      [0, -logLen * 0.5], [L.rLog, -logLen * 0.5], [L.rLog * 0.96, 0], [L.rLog, logLen * 0.5], [0, logLen * 0.5]
    ], 8);
    const logRows = [
      { count: 3, y: L.rLog },
      { count: 2, y: L.rLog + L.rLog * Math.sqrt(3) },
      { count: 1, y: L.rLog + 2 * L.rLog * Math.sqrt(3) }
    ];
    let logIdx = 1;
    for (const row of logRows) {
      const startX = -((row.count - 1) * L.rLog * 2.04) * 0.5;
      for (let c = 0; c < row.count; c++) {
        const log = makeMesh(`camp_firewood_${logIdx++}`, logGeo, matBark);
        log.position.set(woodBaseX + startX + c * L.rLog * 2.04, row.y, woodBaseZ);
        log.rotation.set(Math.PI * 0.5 + (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.06, 0);
        animGroup.add(log);
      }
    }
    logGeo.dispose();

    const stumpX = woodBaseX - 0.06 * S;
    const stumpZ = woodBaseZ + 0.48 * S;
    const stump = markNamedPart(makeMesh('camp_chopping_stump', makeLatheProfile([
      [0, 0], [0.18 * S, 0], [0.16 * S, 0.14 * S], [0.15 * S, 0.30 * S], [0, 0.30 * S]
    ], 10), matBark));
    stump.position.set(stumpX, 0, stumpZ);
    const stumpTop = makeMesh('camp_stump_top', makeLatheProfile([
      [0, 0], [0.142 * S, 0], [0.142 * S, 0.012 * S], [0, 0.012 * S]
    ], 10), matWoodCut);
    stumpTop.position.set(stumpX, 0.296 * S, stumpZ);
    animGroup.add(stump, stumpTop);

    // Rolled Canvas Bedroll + Leather Straps leaning on Left Exterior
    const packX = L.tentW * 0.5 + 0.24 * S;
    const packZ = 0.56 * S;
    const packBody = markNamedPart(makeMesh('camp_expedition_pack', makeRoundedBox(0.28 * S, 0.44 * S, 0.36 * S, 0.055 * S, 2, 2.3), matLeather));
    packBody.position.set(packX, 0.22 * S, packZ);
    packBody.rotation.y = -0.22;
    const packFlap = makeMesh('camp_pack_flap', makeRoundedBox(0.30 * S, 0.12 * S, 0.38 * S, 0.036 * S, 2, 2.3), matTrim);
    packFlap.position.set(packX, 0.41 * S, packZ);
    packFlap.rotation.y = -0.22;
    const packRoll = makeMesh('camp_pack_bedroll', makeTaperedTube([[0, 0, -0.20 * S], [0, 0, 0.20 * S]], 0.072 * S, 8, 10), matBedroll);
    packRoll.position.set(packX, 0.51 * S, packZ);
    packRoll.rotation.y = -0.22;
    animGroup.add(packBody, packFlap, packRoll);
  }

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.groundH + 0.03 * S, 0.08 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.ridgeY + 0.10 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, 0.03 * S, L.frontZ + 0.30 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([groundsheet, frontGable, rearGable, roofMesh], {
    name: 'col_tent_main',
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
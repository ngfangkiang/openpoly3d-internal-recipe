// Asset: camping_folding_chair | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'camping_folding_chair',
  name: 'Camping Folding Chair',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'sittable_furniture', 'foldable_mechanism', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'chair', 'folding', 'camp', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Center of the canvas seat sling for characters or rested camp gear',
    top_stack: 'Upper seat surface for placing folded blankets or small camp props',
    cup_slot: 'Right-armrest cupholder ring for camp mugs or thermoses',
    interior_socket: 'Rear backrest canvas pocket for folded maps or trail notes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_olive',
      options: ['ranger_olive', 'canyon_terracotta', 'midnight_indigo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    seatWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.50,
      max: 0.70,
      step: 0.05
    },
    hasSideGear: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    foldAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Olive Camp Chair',
      values: { colorway: 'ranger_olive', accentColor: '', seatWidth: 0.58, hasSideGear: true, foldAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Trail Chair',
      values: { colorway: 'canyon_terracotta', accentColor: '', seatWidth: 0.50, hasSideGear: false, foldAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Basecamp Lounger',
      values: { colorway: 'midnight_indigo', accentColor: '', seatWidth: 0.70, hasSideGear: true, foldAmount: 0.2, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Fireside Night Camp',
      values: { colorway: 'ranger_olive', accentColor: '#FF9E2C', seatWidth: 0.60, hasSideGear: true, foldAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Folded Pack-Up State',
      values: { colorway: 'canyon_terracotta', accentColor: '#00E5FF', seatWidth: 0.58, hasSideGear: false, foldAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'campfire_stone_ring',
    'canvas_dome_tent',
    'enamel_camp_lantern',
    'collapsible_camp_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    makeCurvedPatch, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
    bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_olive', 'canyon_terracotta', 'midnight_indigo'], 'ranger_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const seatWidth = clamp(options.seatWidth, 0.50, 0.70, 0.58);
  const hasSideGear = options.hasSideGear !== undefined ? Boolean(options.hasSideGear) : true;
  const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, seatWidth, hasSideGear, foldAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    ranger_olive: {
      canvas: '#46644B',
      pillow: '#667E5A',
      frame: '#343B44',
      wood: '#9C6B3F',
      leather: '#6A4426',
      brass: '#D4A24C',
      mug: '#C93B4B',
      glow: '#FF9E2C'
    },
    canyon_terracotta: {
      canvas: '#B85A3A',
      pillow: '#D8845B',
      frame: '#3B3735',
      wood: '#855732',
      leather: '#5A3A22',
      brass: '#E0B25A',
      mug: '#2F6FD6',
      glow: '#FF9E2C'
    },
    midnight_indigo: {
      canvas: '#324B6E',
      pillow: '#4E6B94',
      frame: '#2B3038',
      wood: '#A67A4B',
      leather: '#5E3D24',
      brass: '#C8D2DC',
      mug: '#E2A43B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    seatW: seatWidth * S,
    seatD: 0.48 * S,
    seatY: 0.44 * S,
    backH: 0.48 * S,
    armY: 0.62 * S,
    footH: 0.032 * S,
    legHalfW: (seatWidth * 0.5 + 0.026) * S,
    frontZ: 0.22 * S,
    rearZ: -0.22 * S,
    rTube: 0.0135 * S,
    rBrace: 0.0105 * S,
    backTiltZ: -0.075 * S,
    armW: 0.068 * S,
    armThick: 0.026 * S,
    armLen: 0.44 * S,
    cupOffsetX: (seatWidth * 0.5 + 0.088) * S,
    cupZ: 0.17 * S
  });

  const matCanvas = makeMat('mat_chair_canvas', 'cloth_accent', {
    color: pal.canvas,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'cloth_fold',
    weathering: roleProfile.weatheringPreset
  });
  const matPillow = makeMat('mat_chair_pillow', 'cloth_accent', {
    color: pal.pillow,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matFrame = makeMat('mat_chair_frame', 'primary_surface', {
    color: pal.frame,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84,
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_chair_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02
  });
  const matLeather = makeMat('mat_chair_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.74,
    metalness: 0.03,
    microKind: 'leather'
  });
  const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
    color: '#252930',
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matMug = makeMat('mat_chair_mug', 'secondary_trim', {
    color: pal.mug,
    roughness: 0.20,
    metalness: 0.14
  });
  const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.50 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_chair_canvas) matByName.mat_chair_canvas.color.set(p.canvas);
    if (matByName.mat_chair_pillow) matByName.mat_chair_pillow.color.set(p.pillow);
    if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
    if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
    if (matByName.mat_chair_leather) matByName.mat_chair_leather.color.set(p.leather);
    if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
    if (matByName.mat_chair_mug) matByName.mat_chair_mug.color.set(p.mug);
    if (matByName.mat_chair_glow) {
      matByName.mat_chair_glow.color.set(g);
      setDayEmissive(matByName.mat_chair_glow, g, 0.22);
      setNightEmissive(matByName.mat_chair_glow, g, 1.50);
    }
  });

  // 1. Feet & X-Frame Scissor Leg Assembly
  const footGeo = makeLatheProfile([
    [0, 0], [0.025 * S, 0], [0.026 * S, 0.012 * S], [0.020 * S, L.footH], [0, L.footH]
  ], 10);
  const hubGeo = makeLatheProfile([
    [0, -0.022 * S], [0.022 * S, -0.022 * S], [0.024 * S, 0], [0.022 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const boltGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.013 * S, 0.008 * S], [0.009 * S, 0.011 * S], [0, 0.011 * S]
  ], 8);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const xOuter = sgn * (L.legHalfW + 0.008 * S);
    const xInner = sgn * (L.legHalfW - 0.010 * S);
    const xMid = sgn * L.legHalfW;

    for (const [fTag, zPos, xLeg] of [['f', L.frontZ, xOuter], ['b', L.rearZ, xInner]]) {
      const foot = markNamedPart(makeMesh(`chair_foot_${tag}_${fTag}`, footGeo, matRubber));
      foot.position.set(xLeg, 0, zPos);
      animGroup.add(foot);
    }

    makeStrutBetween(
      `chair_leg_fwd_${tag}`,
      [xOuter, L.footH * 0.75, L.frontZ],
      [xOuter, L.seatY, L.rearZ],
      L.rTube, matFrame, { parent: animGroup, embed: 0.012 * S }
    );
    makeStrutBetween(
      `chair_leg_rear_${tag}`,
      [xInner, L.footH * 0.75, L.rearZ],
      [xInner, L.seatY, L.frontZ],
      L.rTube, matFrame, { parent: animGroup, embed: 0.012 * S }
    );

    const hub = markNamedPart(makeMesh(`chair_scissor_hub_${tag}`, hubGeo, matFrame));
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(xMid, L.seatY * 0.52, 0);
    animGroup.add(hub);

    const bolt = makeMesh(`chair_scissor_bolt_${tag}`, boltGeo, matBrass);
    bolt.rotation.z = -sgn * Math.PI * 0.5;
    bolt.position.set(xMid + sgn * 0.020 * S, L.seatY * 0.52, 0);
    animGroup.add(bolt);

    // Side seat rail + vertical armrest supports
    makeStrutBetween(
      `chair_seat_rail_${tag}`,
      [xMid, L.seatY, L.rearZ],
      [xMid, L.seatY, L.frontZ],
      L.rTube, matFrame, { parent: animGroup, embed: 0.014 * S }
    );
    makeStrutBetween(
      `chair_arm_post_f_${tag}`,
      [xMid, L.seatY - 0.01 * S, L.frontZ - 0.018 * S],
      [xMid, L.armY - 0.008 * S, L.frontZ - 0.032 * S],
      L.rTube * 0.92, matFrame, { parent: animGroup, embed: 0.014 * S }
    );
    makeStrutBetween(
      `chair_arm_post_b_${tag}`,
      [xMid, L.seatY - 0.01 * S, L.rearZ + 0.012 * S],
      [xMid, L.armY - 0.008 * S, L.rearZ + 0.008 * S],
      L.rTube * 0.92, matFrame, { parent: animGroup, embed: 0.014 * S }
    );

    // Sculpted warm wood armrest + brass top rivets
    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armThick, L.armLen, 0.010 * S, 2, 2.4));
    const armMesh = markNamedPart(makeMesh(`chair_armrest_${tag}`, armGeo, matWood));
    armMesh.position.set(xMid, L.armY, -0.005 * S);
    animGroup.add(armMesh);
    armGeo.dispose();

    for (const [rTag, rZ] of [['f', L.frontZ - 0.034 * S], ['b', L.rearZ + 0.010 * S]]) {
      const armRivet = makeMesh(`chair_arm_rivet_${tag}_${rTag}`, boltGeo, matBrass);
      armRivet.position.set(xMid, L.armY + L.armThick * 0.45, rZ);
      animGroup.add(armRivet);
    }
  }

  // Front & rear lower cross-stretchers + under-seat transverse rails
  makeStrutBetween(
    'chair_cross_brace_front',
    [-L.legHalfW, 0.14 * S, L.frontZ * 0.48],
    [L.legHalfW, 0.14 * S, L.frontZ * 0.48],
    L.rBrace, matFrame, { parent: animGroup, embed: 0.016 * S }
  );
  makeStrutBetween(
    'chair_cross_brace_rear',
    [-L.legHalfW, 0.14 * S, L.rearZ * 0.48],
    [L.legHalfW, 0.14 * S, L.rearZ * 0.48],
    L.rBrace, matFrame, { parent: animGroup, embed: 0.016 * S }
  );
  makeStrutBetween(
    'chair_seat_bar_front',
    [-L.legHalfW, L.seatY - 0.006 * S, L.frontZ],
    [L.legHalfW, L.seatY - 0.006 * S, L.frontZ],
    L.rTube, matFrame, { parent: animGroup, embed: 0.016 * S }
  );
  makeStrutBetween(
    'chair_seat_bar_rear',
    [-L.legHalfW, L.seatY - 0.006 * S, L.rearZ],
    [L.legHalfW, L.seatY - 0.006 * S, L.rearZ],
    L.rTube, matFrame, { parent: animGroup, embed: 0.016 * S }
  );

  // 2. Plump Canvas Seat Sling & Leather Reinforcements
  const seatGeo = makeRoundedBox(L.seatW, 0.044 * S, L.seatD, 0.018 * S, 2, 2.25);
  const seatMesh = markNamedPart(makeMesh('chair_seat_sling', seatGeo, matCanvas));
  seatMesh.position.set(0, L.seatY + 0.006 * S, 0);
  animGroup.add(seatMesh);
  seatGeo.dispose();

  const patchGeo = makeRoundedBox(0.068 * S, 0.048 * S, 0.068 * S, 0.010 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const patch = makeMesh(`chair_seat_patch_${pTag}`, patchGeo, matLeather);
      patch.position.set(sx * (L.seatW * 0.5 - 0.022 * S), L.seatY + 0.007 * S, sz * (L.seatD * 0.5 - 0.022 * S));
      animGroup.add(patch);
    }
  }
  patchGeo.dispose();

  // 3. Recline Locking Lever Pivot (Right Armrest)
  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    animGroup,
    [-L.legHalfW - 0.024 * S, L.armY - 0.022 * S, 0.06 * S],
    {
      role: 'recline_latch',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-35, 35] },
      defaultOpenRatio: foldAmount
    }
  ));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_actuate_offset', { rot: [-foldAmount * 0.52, 0, 0] });
  const leverBracket = makeMesh('chair_lever_housing', makeRoundedBox(0.026 * S, 0.032 * S, 0.044 * S, 0.006 * S, 1, 2.5), matFrame);
  const leverHandle = makeMesh('chair_lever_paddle', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.072 * S, 0.006 * S, 1, 2.5)), matBrass);
  leverHandle.position.set(-0.012 * S, -0.006 * S, 0.036 * S);
  leverOff.add(leverBracket, leverHandle);

  // 4. Hinged Folding Backrest Assembly (Zeroed Rest Pose)
  const backrestPivot = markNamedPart(mountPivotAtLocal(
    'backrest_pivot',
    animGroup,
    [0, L.seatY, L.rearZ],
    {
      role: 'backrest_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-20, 70] },
      defaultOpenRatio: foldAmount
    }
  ));
  const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_fold_offset', { rot: [foldAmount * 1.08, 0, 0] });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.020 * S], [0.024 * S, -0.020 * S], [0.026 * S, 0], [0.024 * S, 0.020 * S], [0, 0.020 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const xPost = sgn * L.legHalfW;
    const knuckle = makeMesh(`chair_back_knuckle_${tag}`, hingeKnuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(xPost, 0, 0);
    backrestOff.add(knuckle);

    makeStrutBetween(
      `chair_back_post_${tag}`,
      [xPost, 0, 0],
      [xPost, L.backH, L.backTiltZ],
      L.rTube, matFrame, { parent: backrestOff, embed: 0.014 * S }
    );
  }
  hingeKnuckleGeo.dispose();

  makeStrutBetween(
    'chair_back_top_rail',
    [-L.legHalfW, L.backH, L.backTiltZ],
    [L.legHalfW, L.backH, L.backTiltZ],
    L.rTube, matFrame, { parent: backrestOff, embed: 0.016 * S }
  );

  // Ergonomic curved canvas backrest
  const backSlingGeo = makeCurvedPatch(L.seatW * 0.98, L.backH * 0.86, 0.034 * S, 0.24, 0.06, { segX: 10, segY: 8 });
  const backSling = markNamedPart(makeMesh('chair_backrest_sling', backSlingGeo, matCanvas));
  backSling.position.set(0, L.backH * 0.52, L.backTiltZ * 0.52 + 0.010 * S);
  backSling.rotation.x = -Math.atan2(-L.backTiltZ, L.backH);
  backrestOff.add(backSling);
  backSlingGeo.dispose();

  // Woven outdoor trail emblem decal on upper front backrest
  const matCrestDecal = makeCanvasDecal('mat_chair_trail_crest', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B352B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B25A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8D8B8';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.72);
    ctx2d.lineTo(w * 0.44, h * 0.26);
    ctx2d.lineTo(w * 0.62, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.48, h * 0.72);
    ctx2d.lineTo(w * 0.66, h * 0.36);
    ctx2d.lineTo(w * 0.80, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BASECAMP', w * 0.5, h * 0.88, w - 32);
  }, { width: 256, height: 128, roughness: 0.75, metalness: 0.04 });
  mountSurfaceDecal('chair_back_emblem', backSling, matCrestDecal, [0.16 * S, 0.08 * S], {
    face: '+z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: backrestOff
  });

  // Quilted headrest pillow + twin leather straps
  const pillowGeo = makeRoundedBox(L.seatW * 0.56, 0.105 * S, 0.072 * S, 0.032 * S, 2, 2.15);
  const pillowMesh = markNamedPart(makeMesh('chair_head_pillow', pillowGeo, matPillow));
  pillowMesh.position.set(0, L.backH - 0.045 * S, L.backTiltZ + 0.044 * S);
  backrestOff.add(pillowMesh);
  pillowGeo.dispose();

  for (const sgn of [-1, 1]) {
    const strapGeo = makeTaperedTube([
      [sgn * L.seatW * 0.16, L.backH - 0.095 * S, L.backTiltZ + 0.035 * S],
      [sgn * L.seatW * 0.16, L.backH + 0.015 * S, L.backTiltZ + 0.025 * S],
      [sgn * L.seatW * 0.16, L.backH + 0.015 * S, L.backTiltZ - 0.024 * S],
      [sgn * L.seatW * 0.16, L.backH - 0.095 * S, L.backTiltZ - 0.020 * S]
    ], 0.011 * S, 10, 6, { profile: 'strap', aspect: 0.45 });
    const strap = makeMesh(`chair_pillow_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matLeather);
    backrestOff.add(strap);
    strapGeo.dispose();
  }

  // Rear 3/4 Detail: Recessed Backrest Gear Pocket + Rolled Trail Map
  const pocketW = L.seatW * 0.66;
  const pocketH = L.backH * 0.38;
  const pocketGeo = makeRecessedPanel(pocketW, pocketH, 0.042 * S, 0.016 * S, 0.030 * S, 0.008 * S, { upAxis: '+y' });
  const pocketMesh = markNamedPart(makeMesh('chair_rear_pocket', pocketGeo, matPillow));
  pocketMesh.position.set(0, L.backH * 0.38, L.backTiltZ * 0.38 - 0.032 * S);
  pocketMesh.rotation.x = -Math.atan2(-L.backTiltZ, L.backH);
  backrestOff.add(pocketMesh);
  pocketGeo.dispose();

  const mapRollGeo = makeLatheProfile([
    [0, -0.10 * S], [0.016 * S, -0.10 * S], [0.017 * S, 0.10 * S], [0, 0.10 * S]
  ], 10);
  const mapRoll = makeMesh('chair_rear_trail_map', mapRollGeo, matWood);
  mapRoll.rotation.z = Math.PI * 0.42;
  mapRoll.position.set(0.03 * S, L.backH * 0.56, L.backTiltZ * 0.56 - 0.034 * S);
  backrestOff.add(mapRoll);
  mapRollGeo.dispose();

  // Rear night-visible reflective camp beacon clip on top-right backrest rail
  const beaconClip = makeMesh('chair_night_beacon_clip', makeRoundedBox(0.038 * S, 0.028 * S, 0.024 * S, 0.006 * S, 1, 2.5), matFrame);
  beaconClip.position.set(L.seatW * 0.36, L.backH + 0.002 * S, L.backTiltZ - 0.018 * S);
  const beaconLens = makeMesh('chair_night_beacon_lens', makeRoundedBox(0.026 * S, 0.014 * S, 0.010 * S, 0.004 * S, 1, 2.5), matGlow, false);
  beaconLens.position.set(L.seatW * 0.36, L.backH + 0.002 * S, L.backTiltZ - 0.029 * S);
  backrestOff.add(beaconClip, beaconLens);

  // 5. Conditional Side Gear: Cupholder + Enameled Camp Mug + Mini Hanging Lantern + Side Pouch
  if (hasSideGear) {
    // Right armrest cupholder ring & basket
    makeStrutBetween(
      'chair_cupholder_strut',
      [-L.legHalfW, L.armY - 0.008 * S, L.cupZ],
      [-L.cupOffsetX + 0.036 * S, L.armY - 0.008 * S, L.cupZ],
      0.009 * S, matFrame, { parent: animGroup, embed: 0.012 * S }
    );
    const holderBasketGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.048 * S, 0.075 * S], [0.052 * S, 0.085 * S],
      [0.044 * S, 0.085 * S], [0.040 * S, 0.010 * S], [0, 0.010 * S]
    ], 12);
    const holderBasket = markNamedPart(makeMesh('chair_cupholder_basket', holderBasketGeo, matRubber));
    holderBasket.position.set(-L.cupOffsetX, L.armY - 0.088 * S, L.cupZ);
    animGroup.add(holderBasket);
    holderBasketGeo.dispose();

    // Stylized enameled camp mug seated inside cupholder
    const mugGeo = makeLatheProfile([
      [0, 0], [0.035 * S, 0], [0.038 * S, 0.088 * S], [0.041 * S, 0.094 * S],
      [0.033 * S, 0.094 * S], [0.031 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const mugMesh = markNamedPart(makeMesh('chair_camp_mug', mugGeo, matMug));
    mugMesh.position.set(-L.cupOffsetX, L.armY - 0.076 * S, L.cupZ);
    const mugRim = makeMesh('chair_camp_mug_rim', new THREE.TorusGeometry(0.037 * S, 0.004 * S, 6, 12), matBrass);
    mugRim.rotation.x = Math.PI * 0.5;
    mugRim.position.set(-L.cupOffsetX, L.armY + 0.018 * S, L.cupZ);
    const mugHandle = makeMesh('chair_camp_mug_handle', new THREE.TorusGeometry(0.022 * S, 0.005 * S, 6, 10, Math.PI), matMug);
    mugHandle.rotation.z = Math.PI * 0.5;
    mugHandle.position.set(-L.cupOffsetX - 0.036 * S, L.armY - 0.032 * S, L.cupZ);
    animGroup.add(mugMesh, mugRim, mugHandle);
    mugGeo.dispose();

    // Left armrest side organizer pouch
    const sidePouch = markNamedPart(makeMesh('chair_side_pouch', makeRoundedBox(0.046 * S, 0.14 * S, 0.18 * S, 0.012 * S, 2, 2.35), matLeather));
    sidePouch.position.set(L.legHalfW + 0.032 * S, L.armY - 0.095 * S, -0.02 * S);
    const pouchFlap = makeMesh('chair_side_pouch_flap', makeRoundedBox(0.052 * S, 0.048 * S, 0.184 * S, 0.010 * S, 1, 2.4), matCanvas);
    pouchFlap.position.set(L.legHalfW + 0.034 * S, L.armY - 0.040 * S, -0.02 * S);
    const pouchSnap = makeMesh('chair_side_pouch_snap', boltGeo, matBrass);
    pouchSnap.rotation.z = -Math.PI * 0.5;
    pouchSnap.position.set(L.legHalfW + 0.058 * S, L.armY - 0.054 * S, -0.02 * S);
    animGroup.add(sidePouch, pouchFlap, pouchSnap);

    // Clip-on mini camp lantern on left front armrest hook
    const lx = L.legHalfW + 0.046 * S;
    const ly = L.armY - 0.014 * S;
    const lz = L.frontZ - 0.028 * S;
    makeStrutBetween('chair_lantern_hook', [L.legHalfW, ly, lz], [lx, ly, lz], 0.006 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
    const lanternCapGeo = makeLatheProfile([
      [0, 0], [0.034 * S, 0], [0.026 * S, 0.018 * S], [0.012 * S, 0.026 * S], [0, 0.026 * S]
    ], 10);
    const lanternCap = markNamedPart(makeMesh('chair_mini_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(lx, ly - 0.028 * S, lz);
    const lanternCoreGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0.004 * S], [0.028 * S, 0.034 * S], [0.022 * S, 0.064 * S], [0, 0.066 * S]
    ], 10);
    const lanternCore = makeMesh('chair_mini_lantern_glow', lanternCoreGeo, matGlow, false);
    lanternCore.position.set(lx, ly - 0.092 * S, lz);
    const lanternBase = makeMesh('chair_mini_lantern_base', makeRoundedBox(0.054 * S, 0.018 * S, 0.054 * S, 0.008 * S, 1, 2.5), matFrame);
    lanternBase.position.set(lx, ly - 0.100 * S, lz);
    animGroup.add(lanternCap, lanternCore, lanternBase);
    lanternCapGeo.dispose();
    lanternCoreGeo.dispose();
  }

  footGeo.dispose();
  hubGeo.dispose();
  boltGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('seat_point', animGroup, [0, L.seatY + 0.028 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.seatY + 0.028 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cup_slot', animGroup, [-L.cupOffsetX, L.armY - 0.01 * S, L.cupZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', backrestOff, [0, L.backH * 0.42, L.backTiltZ * 0.42 - 0.04 * S], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, { name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(backrestOff, { name: 'col_chair_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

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
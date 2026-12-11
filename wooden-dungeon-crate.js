// Asset: wooden_dungeon_crate | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: #11 interactive_prop | Rig: hinge_mechanism | License: MIT

export const meta = {
  id: 'wooden_dungeon_crate',
  name: 'Wooden Dungeon Crate',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'crate', 'wooden', 'container', 'supply', 'cargo', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow crate cavity for loot drops, potions, or glowing relics',
    slot_1: 'Front-left interior cargo slot for small props or pickups',
    slot_2: 'Front-right interior cargo slot for small props or pickups',
    top_stack: 'Top center of hinged crate lid for stacking smaller crates, lanterns, or maps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oak_supply',
      options: ['oak_supply', 'ironbound_armory', 'arcane_smuggler']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.20,
      step: 0.04
    },
    hasCargoContents: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Oak Supply Crate',
      values: { colorway: 'oak_supply', accentColor: '', crateWidth: 0.96, hasCargoContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Ration Box',
      values: { colorway: 'ironbound_armory', accentColor: '', crateWidth: 0.76, hasCargoContents: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Armory Cargo Crate',
      values: { colorway: 'ironbound_armory', accentColor: '', crateWidth: 1.20, hasCargoContents: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Smuggler Arcane Stash',
      values: { colorway: 'arcane_smuggler', accentColor: '#00E5FF', crateWidth: 1.00, hasCargoContents: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Merchant Shipping Crate',
      values: { colorway: 'oak_supply', accentColor: '#FF9E2C', crateWidth: 1.12, hasCargoContents: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'stylized_treasure_chest',
    'wooden_ale_barrel',
    'dungeon_supply_sack',
    'iron_padlock_chain'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oak_supply', 'ironbound_armory', 'arcane_smuggler'], 'oak_supply');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.76, 1.20, 0.96);
  const hasCargoContents = options.hasCargoContents !== undefined ? Boolean(options.hasCargoContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasCargoContents, openAmount, nightMode, scale: scaleVal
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
    oak_supply:       { wood: '#9C6B3F', frame: '#6E4726', iron: '#3A414A', brass: '#D4A24C', cloth: '#E2C285', gem: '#FF9E2C' },
    ironbound_armory: { wood: '#6E4726', frame: '#4E321B', iron: '#2E333B', brass: '#B8C4D0', cloth: '#9E8C70', gem: '#FF3B6B' },
    arcane_smuggler:  { wood: '#5A3A22', frame: '#3E2717', iron: '#3A414A', brass: '#D4A24C', cloth: '#6B5B95', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.oak_supply;
  const sealHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const crateW = crateWidth * S;
  const crateD = 0.88 * S;
  const footH = 0.042 * S;
  const baseH = 0.78 * S;
  const lidH = 0.11 * S;
  const wallThick = 0.068 * S;
  const recessD = baseH * 0.76;
  const cornerW = 0.064 * S;
  const braceThick = 0.024 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -crateD * 0.5;
  const rRivet = 0.012 * S;
  const rRope = 0.016 * S;

  const L = strictLayout({
    S, crateW, crateD, footH, baseH, lidH, wallThick, recessD,
    cornerW, braceThick, lidHingeY, lidHingeZ, rRivet, rRope,
    hasCargoContents, openAmount, smoothness: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matFrame = makeMat('mat_crate_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.70, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_crate_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
  });
  const matSeal = makeMat('mat_crate_seal', 'emissive_core', {
    color: sealHex, roughness: 0.14, metalness: 0.16,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.20,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oak_supply;
    const sHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_frame) matByName.mat_crate_frame.color.set(p.frame);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_cloth) matByName.mat_crate_cloth.color.set(p.cloth);
    if (matByName.mat_crate_seal) {
      matByName.mat_crate_seal.color.set(sHex);
      setDayEmissive(matByName.mat_crate_seal, sHex, 0.20);
      setNightEmissive(matByName.mat_crate_seal, sHex, 1.35);
    }
  });

  // 1. Primary Hollow Crate Cavity Base
  const baseGeo = makeRecessedPanel(L.crateW, L.baseH, L.crateD, L.wallThick, L.recessD, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base_cavity', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Corner Feet, Vertical Timber Stiles, Iron Corner Brackets & Domed Rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.footH, 0.13 * S, 0.012 * S, { segments: 2, smoothness: L.smoothness }));
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerW, L.baseH + 0.008 * S, L.cornerW, 0.012 * S, { segments: 2, smoothness: L.smoothness }));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerW + 0.018 * S, 0.095 * S, L.cornerW + 0.018 * S, 0.010 * S, { segments: 2, smoothness: 2.5 }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const [xi, sx] of [-1, 1].entries()) {
    const xTag = sx > 0 ? 'l' : 'r';
    for (const [zi, sz] of [-1, 1].entries()) {
      const zTag = sz > 0 ? 'f' : 'b';
      const cx = sx * (L.crateW * 0.5 - L.cornerW * 0.36);
      const cz = sz * (L.crateD * 0.5 - L.cornerW * 0.36);

      const foot = makeMesh(`crate_foot_${xTag}_${zTag}`, footGeo, matIron);
      foot.position.set(cx, L.footH * 0.5, cz);
      animGroup.add(foot);

      const stile = makeMesh(`crate_stile_${xTag}_${zTag}`, stileGeo, matFrame);
      stile.position.set(cx, L.footH + L.baseH * 0.5, cz);
      animGroup.add(stile);

      const botBracket = makeMesh(`crate_bracket_bot_${xTag}_${zTag}`, bracketGeo, matIron);
      botBracket.position.set(cx, L.footH + 0.052 * S, cz);
      animGroup.add(botBracket);

      const topBracket = makeMesh(`crate_bracket_top_${xTag}_${zTag}`, bracketGeo, matIron);
      topBracket.position.set(cx, L.footH + L.baseH - 0.052 * S, cz);
      animGroup.add(topBracket);

      const rivet = makeMesh(`crate_rivet_${xi}_${zi}`, rivetGeo, matBrass);
      rivet.position.set(
        sx * (L.crateW * 0.5 - L.cornerW * 0.32),
        L.footH + L.baseH - 0.052 * S,
        sz * (L.crateD * 0.5 + L.cornerW * 0.18 + 0.008 * S)
      );
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  stileGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  // 3. Diagonal Timber Cross-Braces (Front, Back, Left, Right)
  const fbBraceLen = Math.hypot(L.crateW - L.cornerW * 1.4, L.baseH - 0.14 * S);
  const fbBraceAngle = Math.atan2(L.baseH - 0.14 * S, L.crateW - L.cornerW * 1.4);
  const fbBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(fbBraceLen, 0.068 * S, L.braceThick, 0.009 * S, { segments: 2, smoothness: L.smoothness }));

  for (const [zi, sz] of [-1, 1].entries()) {
    const zTag = sz > 0 ? 'front' : 'back';
    const brace = markNamedPart(makeMesh(`crate_brace_${zTag}`, fbBraceGeo, matFrame));
    brace.position.set(0, L.footH + L.baseH * 0.5, sz * (L.crateD * 0.5 + L.braceThick * 0.35));
    brace.rotation.z = sz > 0 ? fbBraceAngle : -fbBraceAngle;
    animGroup.add(brace);
  }
  fbBraceGeo.dispose();

  const lrBraceLen = Math.hypot(L.crateD - L.cornerW * 1.4, L.baseH - 0.14 * S);
  const lrBraceAngle = Math.atan2(L.baseH - 0.14 * S, L.crateD - L.cornerW * 1.4);
  const lrBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.braceThick, 0.068 * S, lrBraceLen, 0.009 * S, { segments: 2, smoothness: L.smoothness }));

  for (const [xi, sx] of [-1, 1].entries()) {
    const xTag = sx > 0 ? 'l' : 'r';
    const sideBrace = markNamedPart(makeMesh(`crate_side_brace_${xTag}`, lrBraceGeo, matFrame));
    sideBrace.position.set(sx * (L.crateW * 0.5 + L.braceThick * 0.35), L.footH + L.baseH * 0.5, 0);
    sideBrace.rotation.x = sx > 0 ? lrBraceAngle : -lrBraceAngle;
    animGroup.add(sideBrace);
  }
  lrBraceGeo.dispose();

  // 4. Side Iron Cleats & Sculpted Rope Carry Handles
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.056 * S, 0.22 * S, 0.008 * S, { segments: 2, smoothness: 2.4 }));
  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    const sideX = sx * (L.crateW * 0.5 + L.braceThick * 0.72);
    const handleY = L.footH + L.baseH * 0.66;

    const cleat = makeMesh(`crate_handle_cleat_${xTag}`, cleatGeo, matIron);
    cleat.position.set(sideX, handleY, 0);
    animGroup.add(cleat);

    const ropeGeo = makeTaperedTube([
      [sideX, handleY, -0.075 * S],
      [sideX + sx * 0.048 * S, handleY - 0.055 * S, -0.045 * S],
      [sideX + sx * 0.062 * S, handleY - 0.082 * S, 0],
      [sideX + sx * 0.048 * S, handleY - 0.055 * S, 0.045 * S],
      [sideX, handleY, 0.075 * S]
    ], [L.rRope * 0.9, L.rRope, L.rRope * 1.08, L.rRope, L.rRope * 0.9], 12, 8);
    const ropeHandle = markNamedPart(makeMesh(`crate_rope_handle_${xTag}`, ropeGeo, matCloth));
    animGroup.add(ropeHandle);
    ropeGeo.dispose();
  }
  cleatGeo.dispose();

  // 5. Front Lock Escutcheon Plate, Arcane Shipping Seal & Cargo Stencil Decal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.078 * S, 0.062 * S],
    [0.078 * S, 0.062 * S],
    [0.064 * S, -0.068 * S],
    [0, -0.102 * S],
    [-0.064 * S, -0.068 * S]
  ], 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const lockPlate = markNamedPart(makeMesh('crate_lock_plate', lockPlateGeo, matIron));
  lockPlate.position.set(0, L.lidHingeY - 0.058 * S, L.crateD * 0.5 + L.braceThick + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const sealGem = markNamedPart(makeMesh('crate_arcane_seal', sealGemGeo, matSeal, false));
  sealGem.position.set(0, L.lidHingeY - 0.056 * S, L.crateD * 0.5 + L.braceThick + 0.028 * S);
  animGroup.add(sealGem);
  sealGemGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_crate_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2312';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E2C285';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUPPLY VII', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 96, roughness: 0.62, metalness: 0.12 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matStencilDecal, [0.28 * S, 0.105 * S], {
    face: '+z',
    offsetUV: [0, -0.18 * S],
    surfaceOffset: L.braceThick + 0.005 * S,
    parent: animGroup
  });

  // 6. Optional Interior Cargo Contents (Padded Straw Cushion, Supply Rolls & Arcane Crystal Ingots)
  if (L.hasCargoContents) {
    const floorY = L.footH + L.baseH - L.recessD;
    const innerW = L.crateW - L.wallThick * 2.3;
    const innerD = L.crateD - L.wallThick * 2.3;

    const padGeo = makeSmoothBlob(innerW * 0.42, {
      wSeg: 12, hSeg: 8, amp: 0.07, freq: 3.2, scaleX: 1.15, scaleY: 0.34, scaleZ: 0.92, seed: 11
    });
    const cargoPad = markNamedPart(makeMesh('crate_cargo_bedding', padGeo, matCloth));
    cargoPad.position.set(0, floorY + 0.14 * S, 0);
    animGroup.add(cargoPad);
    padGeo.dispose();

    const rollR = 0.082 * S;
    const rollLen = innerW * 0.76;
    const rollGeo = bakeConvexEdgeHighlight(makeRoundedBox(rollLen, rollR * 1.85, rollR * 1.85, rollR * 0.72, { segments: 2, smoothness: 2.5 }));
    for (const [ri, rz] of [-innerD * 0.22, innerD * 0.18].entries()) {
      const roll = makeMesh(`crate_supply_roll_${ri + 1}`, rollGeo, matFrame);
      roll.position.set(0, floorY + 0.25 * S + ri * 0.028 * S, rz);
      roll.rotation.z = (ri === 0 ? 1 : -1) * 0.04;
      animGroup.add(roll);
    }
    rollGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
    for (const [ci, cx, cz] of [[1, -innerW * 0.22, -0.02 * S], [2, innerW * 0.20, 0.04 * S], [3, 0.02 * S, -0.08 * S]]) {
      const crystal = makeMesh(`crate_cargo_crystal_${ci}`, crystalGeo, matSeal, false);
      crystal.position.set(cx, floorY + 0.34 * S + ci * 0.015 * S, cz);
      crystal.rotation.set(0.25 * ci, 0.6 * ci, 0.18 * ci);
      animGroup.add(crystal);
    }
    crystalGeo.dispose();
  }

  // 7. Articulated Hinged Crate Lid (Zeroed Rest Pose + Hollow Under-Clearance)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: L.openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openAmount * 1.45, 0, 0] });

  const lidFrameH = L.lidH * 0.68;
  const lidFrameGeo = makeRecessedPanel(
    L.crateW + 0.024 * S,
    lidFrameH,
    L.crateD + 0.024 * S,
    L.wallThick * 0.95,
    lidFrameH * 0.58,
    0.014 * S,
    { upAxis: '-y' }
  );
  const lidFrame = markNamedPart(makeMesh('crate_lid_frame', lidFrameGeo, matFrame));
  lidFrame.position.set(0, lidFrameH * 0.5, L.crateD * 0.5);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const slatCount = 3;
  const slatGap = 0.012 * S;
  const slatD = (L.crateD - 0.08 * S - slatGap * (slatCount - 1)) / slatCount;
  const slatH = L.lidH * 0.42;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crateW - 0.04 * S, slatH, slatD, 0.010 * S, { segments: 2, smoothness: L.smoothness }));

  for (let i = 0; i < slatCount; i++) {
    const sz = 0.04 * S + slatD * 0.5 + i * (slatD + slatGap);
    const slat = makeMesh(`crate_lid_slat_${i + 1}`, slatGeo, matWood);
    slat.position.set(0, lidFrameH + slatH * 0.38, sz);
    lidOffset.add(slat);
  }
  slatGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, slatH + 0.018 * S, L.crateD + 0.036 * S, 0.008 * S, { segments: 2, smoothness: 2.5 }));
  for (const [si, bx] of [-L.crateW * 0.32, L.crateW * 0.32].entries()) {
    const strap = makeMesh(`crate_lid_strap_${si + 1}`, strapGeo, matIron);
    strap.position.set(bx, lidFrameH + slatH * 0.42, L.crateD * 0.5);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.105 * S, 0.026 * S, 0.008 * S, { segments: 2, smoothness: 2.6 }));
  const lidHasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matBrass));
  lidHasp.position.set(0, 0.012 * S, L.crateD + L.braceThick + 0.018 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  // 8. Sockets & Analytical Collider
  const socketFloorY = L.footH + L.baseH - L.recessD + 0.08 * S;
  addSocket('interior_socket', animGroup, [0, socketFloorY + 0.18 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.crateW * 0.20, socketFloorY + 0.14 * S, L.crateD * 0.14], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.crateW * 0.20, socketFloorY + 0.14 * S, L.crateD * 0.14], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, lidFrameH + slatH * 0.88, L.crateD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_crate_body',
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
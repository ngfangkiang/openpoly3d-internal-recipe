// Asset: arena_wood_crate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Reinforced timber arena supply crate with hollow cavity, hinged plank lid, stenciled plaques, and optional interior cargo.

export const meta = {
  id: 'arena_wood_crate',
  name: 'Arena Wood Crate',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'openable_container', 'destructible_cover', 'loot_source', 'customizable_colorway'],
  sceneTags: ['arena', 'crate', 'wood', 'destructible', 'supply', 'cover', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow crate cavity for arena pickups, health canisters, or ammo drops',
    top_stack: 'Top center of the hinged plank lid for stacking secondary crates, lanterns, or arena props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coliseum_oak',
      options: ['coliseum_oak', 'iron_foundry', 'tournament_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.78,
      max: 1.18,
      step: 0.04
    },
    hasArenaSupplies: {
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
      label: 'Coliseum Supply Crate',
      values: { colorway: 'coliseum_oak', accentColor: '', crateWidth: 0.98, hasArenaSupplies: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Ammo Box',
      values: { colorway: 'iron_foundry', accentColor: '', crateWidth: 0.78, hasArenaSupplies: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Tournament Crate',
      values: { colorway: 'tournament_crimson', accentColor: '', crateWidth: 1.18, hasArenaSupplies: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Arena Beacon Crate',
      values: { colorway: 'iron_foundry', accentColor: '#00E5FF', crateWidth: 1.02, hasArenaSupplies: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Cover Crate',
      values: { colorway: 'tournament_crimson', accentColor: '#FF9E2C', crateWidth: 1.14, hasArenaSupplies: false, openAmount: 0.2, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arena_supply_barrel',
    'wooden_barricade_shield',
    'arena_weapon_rack',
    'iron_spike_trap'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coliseum_oak', 'iron_foundry', 'tournament_crimson'], 'coliseum_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.78, 1.18, 0.98);
  const hasArenaSupplies = options.hasArenaSupplies !== undefined ? Boolean(options.hasArenaSupplies) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasArenaSupplies, openAmount, nightMode, scale: scaleVal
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
    coliseum_oak:       { wood: '#9C6B3F', trimWood: '#6E4726', iron: '#3A414A', brass: '#D4A24C', cloth: '#C93B4B', glow: '#FF9E2C', decalBg: '#4A301A' },
    iron_foundry:       { wood: '#7D6045', trimWood: '#523C2A', iron: '#2F3640', brass: '#B8C4D0', cloth: '#2F6FD6', glow: '#00E5FF', decalBg: '#2C323B' },
    tournament_crimson: { wood: '#8E5A36', trimWood: '#5E3422', iron: '#363238', brass: '#E2B44F', cloth: '#B82E3D', glow: '#FF3B6B', decalBg: '#5C1E26' }
  };
  const pal = PALETTES[colorway] || PALETTES.coliseum_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boxW = crateWidth * S;
  const boxH = 0.74 * S;
  const boxD = Math.max(0.76 * S, crateWidth * 0.86 * S);
  const footH = 0.056 * S;
  const wallT = 0.068 * S;
  const frameW = 0.088 * S;
  const frameProtrude = 0.024 * S;
  const braceThick = 0.022 * S;
  const lidThick = 0.048 * S;
  const battenH = 0.032 * S;
  const lidHingeY = footH + boxH;
  const lidHingeZ = -boxD * 0.5;
  const innerW = boxW - wallT * 2.2;
  const innerD = boxD - wallT * 2.2;
  const floorY = footH + boxH * 0.20;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, boxW, boxH, boxD, footH, wallT, frameW, frameProtrude,
    braceThick, lidThick, battenH, lidHingeY, lidHingeZ,
    innerW, innerD, floorY, smooth
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matTrimWood = makeMat('mat_crate_trim_wood', 'secondary_trim', {
    color: pal.trimWood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_crate_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_crate_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coliseum_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_trim_wood) matByName.mat_crate_trim_wood.color.set(p.trimWood);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_cloth) matByName.mat_crate_cloth.color.set(p.cloth);
    if (matByName.mat_crate_glow) {
      matByName.mat_crate_glow.color.set(gHex);
      setDayEmissive(matByName.mat_crate_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_crate_glow, gHex, 1.35);
    }
  });

  // 1. Hollow Recessed Crate Body
  const baseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.boxH * 0.80, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_body', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Heavy Timber Skid Runners
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.96, L.footH, 0.12 * S, 0.014 * S, 2, L.smooth));
  for (const [idx, sz] of [-1, 1].entries()) {
    const skid = markNamedPart(makeMesh(`crate_skid_${idx === 0 ? 'b' : 'f'}`, skidGeo, matTrimWood));
    skid.position.set(0, L.footH * 0.5, sz * (L.boxD * 0.5 - 0.11 * S));
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 3. Raised Perimeter Timber Frame (Corner Stiles + Top/Bottom Rails)
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.boxH + 0.010 * S, L.frameW, 0.014 * S, 2, L.smooth));
  const railFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - L.frameW * 1.4, L.frameW * 0.92, L.frameProtrude + 0.016 * S, 0.012 * S, 2, L.smooth));
  const railLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameProtrude + 0.016 * S, L.frameW * 0.92, L.boxD - L.frameW * 1.4, 0.012 * S, 2, L.smooth));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stile = makeMesh(`crate_stile_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stileGeo, matTrimWood);
      stile.position.set(
        sx * (L.boxW * 0.5 - L.frameW * 0.5 + L.frameProtrude),
        L.footH + L.boxH * 0.5,
        sz * (L.boxD * 0.5 - L.frameW * 0.5 + L.frameProtrude)
      );
      animGroup.add(stile);
    }
  }

  for (const sy of [-1, 1]) {
    const railY = L.footH + (sy > 0 ? L.boxH - L.frameW * 0.44 : L.frameW * 0.44);
    for (const sz of [-1, 1]) {
      const railFB = makeMesh(`crate_rail_fb_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'r'}`, railFBGeo, matTrimWood);
      railFB.position.set(0, railY, sz * (L.boxD * 0.5 + L.frameProtrude * 0.5 - 0.004 * S));
      animGroup.add(railFB);
    }
    for (const sx of [-1, 1]) {
      const railLR = makeMesh(`crate_rail_lr_${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`, railLRGeo, matTrimWood);
      railLR.position.set(sx * (L.boxW * 0.5 + L.frameProtrude * 0.5 - 0.004 * S), railY, 0);
      animGroup.add(railLR);
    }
  }
  stileGeo.dispose();
  railFBGeo.dispose();
  railLRGeo.dispose();

  // 4. Diagonal Cross-Bracing on All 4 Sides (Stepped Clear of Base Wall & Outer Rails)
  const diagLenFB = Math.hypot(L.boxW - L.frameW * 1.9, L.boxH - L.frameW * 1.9);
  const diagAngFB = Math.atan2(L.boxH - L.frameW * 1.9, L.boxW - L.frameW * 1.9);
  const diagFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(diagLenFB, 0.088 * S, L.braceThick, 0.010 * S, 2, L.smooth));
  for (const sz of [-1, 1]) {
    const brace = makeMesh(`crate_brace_fb_${sz > 0 ? 'f' : 'b'}`, diagFBGeo, matTrimWood);
    brace.position.set(0, L.footH + L.boxH * 0.5, sz * (L.boxD * 0.5 + L.braceThick * 0.36));
    brace.rotation.z = sz * diagAngFB + (rand() - 0.5) * 0.02;
    animGroup.add(brace);
  }
  diagFBGeo.dispose();

  const diagLenLR = Math.hypot(L.boxD - L.frameW * 1.9, L.boxH - L.frameW * 1.9);
  const diagAngLR = Math.atan2(L.boxH - L.frameW * 1.9, L.boxD - L.frameW * 1.9);
  const diagLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.braceThick, 0.088 * S, diagLenLR, 0.010 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const brace = makeMesh(`crate_brace_lr_${sx > 0 ? 'l' : 'r'}`, diagLRGeo, matTrimWood);
    brace.position.set(sx * (L.boxW * 0.5 + L.braceThick * 0.36), L.footH + L.boxH * 0.5, 0);
    brace.rotation.x = -sx * diagAngLR + (rand() - 0.5) * 0.02;
    animGroup.add(brace);
  }
  diagLRGeo.dispose();

  // 5. Forged Iron Corner Brackets, Domed Rivets & Side Carry Handles
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.022 * S, 0.115 * S, L.frameW + 0.022 * S, 0.012 * S, 2, 2.5));
  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const rHandle = 0.056 * S;
  const handleGeo = new THREE.TorusGeometry(rHandle, 0.013 * S, 8, 16);
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.12 * S, 0.18 * S, 0.008 * S, 1, 2.6));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const bracketY = L.footH + (sy > 0 ? L.boxH - 0.055 * S : 0.055 * S);
        const br = makeMesh(`crate_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${sy > 0 ? 't' : 'b'}`, bracketGeo, matIron);
        br.position.set(
          sx * (L.boxW * 0.5 - L.frameW * 0.5 + L.frameProtrude + 0.004 * S),
          bracketY,
          sz * (L.boxD * 0.5 - L.frameW * 0.5 + L.frameProtrude + 0.004 * S)
        );
        animGroup.add(br);

        const riv = makeMesh(`crate_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(
          sx * (L.boxW * 0.5 - L.frameW * 0.5 + L.frameProtrude),
          bracketY,
          sz * (L.boxD * 0.5 + L.frameProtrude + 0.014 * S)
        );
        animGroup.add(riv);
      }
    }

    const plate = makeMesh(`crate_handle_plate_${sx > 0 ? 'l' : 'r'}`, handlePlateGeo, matIron);
    plate.position.set(sx * (L.boxW * 0.5 + L.braceThick * 0.72), L.footH + L.boxH * 0.52, 0);
    animGroup.add(plate);

    const handle = markNamedPart(makeMesh(`crate_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBrass));
    handle.rotation.y = Math.PI * 0.5;
    handle.position.set(sx * (L.boxW * 0.5 + L.braceThick * 0.72 + 0.018 * S), L.footH + L.boxH * 0.50, 0);
    animGroup.add(handle);
  }
  bracketGeo.dispose();
  rivetGeo.dispose();
  handleGeo.dispose();
  handlePlateGeo.dispose();

  // 6. Front & Back Stenciled Arena Crest Plaques (Outer Unobstructed Faces for Decals)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.020 * S, 0.008 * S, 1, 2.6));
  const frontPlaque = markNamedPart(makeMesh('crate_front_plaque', plaqueGeo, matTrimWood));
  frontPlaque.position.set(0, L.footH + L.boxH * 0.46, L.boxD * 0.5 + L.braceThick * 0.82);
  animGroup.add(frontPlaque);

  const backPlaque = markNamedPart(makeMesh('crate_back_plaque', plaqueGeo, matTrimWood));
  backPlaque.position.set(0, L.footH + L.boxH * 0.46, -(L.boxD * 0.5 + L.braceThick * 0.82));
  animGroup.add(backPlaque);
  plaqueGeo.dispose();

  const matArenaDecal = makeCanvasDecal('mat_arena_crate_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B44F';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w * 0.68, 70);
    ctx2d.lineTo(w * 0.5, 112);
    ctx2d.lineTo(w * 0.32, 70);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA', w * 0.5, h * 0.78, w - 44);
  }, { width: 256, height: 176, roughness: 0.42, metalness: 0.14 });

  mountSurfaceDecal('crate_front_stencil', frontPlaque, matArenaDecal, [0.27 * S, 0.18 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('crate_back_stencil', backPlaque, matArenaDecal, [0.27 * S, 0.18 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 7. Front Lock Escutcheon & Glowing Arena Rune Affordance
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075 * S, 0.052 * S], [0.075 * S, 0.052 * S], [0.060 * S, -0.068 * S], [0, -0.095 * S], [-0.060 * S, -0.068 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('crate_lock_plate', lockPlateGeo, matIron));
  lockPlate.position.set(0, L.lidHingeY - 0.052 * S, L.boxD * 0.5 + L.frameProtrude + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const latchRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const latchRune = markNamedPart(makeMesh('crate_latch_rune', latchRuneGeo, matGlow, false));
  latchRune.position.set(0, L.lidHingeY - 0.048 * S, L.boxD * 0.5 + L.frameProtrude + 0.026 * S);
  animGroup.add(latchRune);
  latchRuneGeo.dispose();

  // 8. Optional Interior Arena Supplies (Packed Cleanly Below Lid Plane)
  if (hasArenaSupplies) {
    const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.42, 0.11 * S, L.innerD * 0.36, 0.012 * S, 2, L.smooth));
    const wedgeA = makeMesh('crate_supply_box_a', wedgeGeo, matTrimWood);
    wedgeA.position.set(-L.innerW * 0.22, L.floorY + 0.055 * S, -L.innerD * 0.18);
    wedgeA.rotation.y = 0.08;
    animGroup.add(wedgeA);

    const wedgeB = makeMesh('crate_supply_box_b', wedgeGeo, matWood);
    wedgeB.position.set(-L.innerW * 0.20, L.floorY + 0.165 * S, -L.innerD * 0.16);
    wedgeB.rotation.y = -0.14;
    animGroup.add(wedgeB);
    wedgeGeo.dispose();

    const rRoll = 0.088 * S;
    const rollLen = L.innerD * 0.72;
    const rollGeo = makeLatheProfile(
      [
        [0, -rollLen * 0.5],
        [rRoll * 0.92, -rollLen * 0.5],
        [rRoll, -rollLen * 0.42],
        [rRoll * 0.97, 0],
        [rRoll, rollLen * 0.42],
        [rRoll * 0.92, rollLen * 0.5],
        [0, rollLen * 0.5]
      ],
      14
    );
    const clothRoll = markNamedPart(makeMesh('crate_banner_roll', rollGeo, matCloth));
    clothRoll.rotation.x = Math.PI * 0.5;
    clothRoll.position.set(L.innerW * 0.24, L.floorY + rRoll, 0);
    animGroup.add(clothRoll);
    rollGeo.dispose();

    const strapGeo = new THREE.TorusGeometry(rRoll + 0.006 * S, 0.011 * S, 8, 16);
    for (const [si, sz] of [-1, 1].entries()) {
      const strap = makeMesh(`crate_roll_strap_${si + 1}`, strapGeo, matBrass);
      strap.position.set(L.innerW * 0.24, L.floorY + rRoll, sz * rollLen * 0.26);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    const rVial = 0.072 * S;
    const vialH = 0.28 * S;
    const vialGeo = makeLatheProfile(
      [
        [0, 0],
        [rVial * 0.85, 0],
        [rVial, vialH * 0.12],
        [rVial, vialH * 0.86],
        [rVial * 0.82, vialH],
        [0, vialH]
      ],
      14
    );
    const canisterCore = markNamedPart(makeMesh('crate_energy_canister', vialGeo, matGlow, false));
    canisterCore.position.set(-L.innerW * 0.20, L.floorY + 0.004 * S, L.innerD * 0.22);
    animGroup.add(canisterCore);
    vialGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile(
      [
        [0, 0],
        [rVial * 1.12, 0],
        [rVial * 1.12, 0.042 * S],
        [rVial * 0.94, 0.052 * S],
        [0, 0.052 * S]
      ],
      12
    ));
    for (const [ci, cy] of [0, vialH - 0.044 * S].entries()) {
      const cap = makeMesh(`crate_canister_cap_${ci + 1}`, capGeo, matIron);
      cap.position.set(-L.innerW * 0.20, L.floorY + cy, L.innerD * 0.22);
      animGroup.add(cap);
    }
    capGeo.dispose();
  }

  // 9. Hinged Plank Lid Assembly (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidW = L.boxW + L.frameProtrude * 1.9;
  const lidD = L.boxD + L.frameProtrude * 1.9;
  const plankCount = 3;
  const plankGap = 0.010 * S;
  const plankD = (lidD - plankGap * (plankCount - 1)) / plankCount;
  const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW, L.lidThick, plankD, 0.011 * S, 2, L.smooth));

  let midPlaqueHost = null;
  for (let i = 0; i < plankCount; i++) {
    const pz = L.boxD * 0.5 + (i - 1) * (plankD + plankGap);
    const plank = markNamedPart(makeMesh(`crate_lid_plank_${i + 1}`, plankGeo, matWood));
    plank.position.set(0, L.lidThick * 0.5, pz);
    lidOffset.add(plank);
    if (i === 1) midPlaqueHost = plank;
  }
  plankGeo.dispose();

  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.battenH, lidD * 0.94, 0.010 * S, 2, L.smooth));
  for (const [bi, bx] of [-lidW * 0.34, lidW * 0.34].entries()) {
    const batten = makeMesh(`crate_lid_batten_${bi + 1}`, battenGeo, matTrimWood);
    batten.position.set(bx, L.lidThick + L.battenH * 0.5 - 0.004 * S, L.boxD * 0.5);
    lidOffset.add(batten);
  }
  battenGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.24 * S, 0.006 * S, 1, 2.6));
  const knuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.082 * S, 10);
  for (const [hi, hx] of [-lidW * 0.34, lidW * 0.34].entries()) {
    const strap = makeMesh(`crate_lid_hinge_${hi + 1}`, hingeGeo, matIron);
    strap.position.set(hx, L.lidThick + L.battenH + 0.004 * S, 0.11 * S);
    lidOffset.add(strap);

    const knuckle = makeMesh(`crate_hinge_knuckle_${hi + 1}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, 0.006 * S, -0.008 * S);
    lidOffset.add(knuckle);
  }
  hingeGeo.dispose();
  knuckleGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.105 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.008 * S, L.boxD + L.frameProtrude + 0.012 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  if (midPlaqueHost) {
    const matTopStencil = makeCanvasDecal('mat_crate_top_stencil', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SUPPLY 01', w * 0.5, h * 0.5, w - 40);
    }, { width: 256, height: 112, roughness: 0.65, metalness: 0.05 });

    mountSurfaceDecal('crate_top_stencil', midPlaqueHost, matTopStencil, [lidW * 0.42, plankD * 0.72], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: lidOffset
    });
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.floorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + L.battenH, L.boxD * 0.5], [0, 0, 0], {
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
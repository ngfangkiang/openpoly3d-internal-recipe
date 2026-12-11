// Asset: locked_key_block | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl-chibi dungeon/platformer locked key block with recessed top chamber,
// hinged armored lid, sliding iron bolts, forged corner brackets, optional binding chains, and glowing keyhole core.

export const meta = {
  id: 'locked_key_block',
  name: 'Locked Key Block',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'openable_container', 'key_lock_trigger', 'customizable_colorway'],
  sceneTags: ['puzzle', 'dungeon', 'platformer', 'lock', 'keyhole', 'trigger', 'block', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top recessed chamber for hidden keys, gems, or puzzle relics',
    top_stack: 'Top center of hinged lid for stacking crates, lanterns, or switches',
    slot_1: 'Front keyhole insertion point for matching dungeon or golden key'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gilded_dungeon',
      options: ['gilded_dungeon', 'iron_vault', 'arcade_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.3,
      step: 0.05
    },
    hasBindingChains: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Gilded Dungeon Lock Block',
      values: { colorway: 'gilded_dungeon', accentColor: '', blockSize: 1.0, hasBindingChains: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unchained Vault Cube',
      values: { colorway: 'iron_vault', accentColor: '', blockSize: 0.8, hasBindingChains: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Golden Key Monolith',
      values: { colorway: 'arcade_gold', accentColor: '', blockSize: 1.3, hasBindingChains: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Runic Lock Block',
      values: { colorway: 'iron_vault', accentColor: '#00E5FF', blockSize: 1.05, hasBindingChains: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Gilded Puzzle Cube',
      values: { colorway: 'arcade_gold', accentColor: '#FF9E2C', blockSize: 1.15, hasBindingChains: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_boss_key',
    'stone_pressure_plate',
    'wall_lever_switch',
    'ironbound_puzzle_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gilded_dungeon', 'iron_vault', 'arcade_gold'], 'gilded_dungeon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockSize = clamp(options.blockSize, 0.8, 1.3, 1.0);
  const hasBindingChains = options.hasBindingChains !== undefined ? Boolean(options.hasBindingChains) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockSize, hasBindingChains, openAmount, nightMode, scale: scaleVal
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
    gilded_dungeon: { block: '#697280', trim: '#D4A24C', iron: '#383F49', liner: '#2B2430', glow: '#FF9E2C' },
    iron_vault:     { block: '#4E5663', trim: '#9AA6B5', iron: '#2B313B', liner: '#1F2633', glow: '#00E5FF' },
    arcade_gold:    { block: '#C98A2E', trim: '#F2C14E', iron: '#4B3A2C', liner: '#3A2318', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.gilded_dungeon;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const U = blockSize * S;
  const footH = 0.042 * S;
  const plinthH = 0.088 * S;
  const bodyW = 0.88 * U;
  const bodyD = 0.88 * U;
  const bodyH = 0.72 * U;
  const lidH = 0.115 * U;
  const lidCapH = 0.046 * U;
  const bodyBotY = footH + plinthH;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const lidHingeY = bodyBotY + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const keyholeY = bodyCenterY + 0.03 * U;
  const cavityCenterY = lidHingeY - bodyH * 0.24;
  const rCorner = 0.024 * S;
  const rRivet = 0.013 * S;
  const rRing = 0.064 * S;
  const rBolt = 0.032 * S;
  const rGem = 0.034 * S;
  const rLink = 0.034 * S;

  const L = strictLayout({
    S, U, footH, plinthH, bodyW, bodyD, bodyH, lidH, lidCapH,
    bodyBotY, bodyCenterY, lidHingeY, lidHingeZ, keyholeY, cavityCenterY,
    rCorner, rRivet, rRing, rBolt, rGem, rLink,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
  });

  const matBlock = makeMat('mat_lock_block', 'stone_mineral', {
    color: pal.block,
    roughness: 0.86,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lock_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_lock_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matLiner = makeMat('mat_lock_liner', 'secondary_trim', {
    color: pal.liner,
    roughness: 0.78,
    metalness: 0.05,
    microTexture: true,
    microKind: 'leather'
  });
  const matGlow = makeMat('mat_lock_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gilded_dungeon;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lock_block) matByName.mat_lock_block.color.set(p.block);
    if (matByName.mat_lock_trim) matByName.mat_lock_trim.color.set(p.trim);
    if (matByName.mat_lock_iron) matByName.mat_lock_iron.color.set(p.iron);
    if (matByName.mat_lock_liner) matByName.mat_lock_liner.color.set(p.liner);
    if (matByName.mat_lock_glow) {
      matByName.mat_lock_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lock_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lock_glow, gHex, 1.45);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW + 0.072 * S, L.plinthH, L.bodyD + 0.072 * S, 0.018 * S, 2, L.smoothness
  ));
  const plinthMesh = markNamedPart(makeMesh('block_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * U, L.footH + 0.01 * S, 0.14 * U, 0.014 * S, 1, 2.6));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * U, L.bodyH + 0.016 * S, 0.088 * U, 0.014 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`block_foot_${sTag}`, footGeo, matIron);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.042 * U), (L.footH + 0.01 * S) * 0.5, sz * (L.bodyD * 0.5 - 0.042 * U));
      animGroup.add(foot);

      const post = makeMesh(`block_corner_post_${sTag}`, cornerPostGeo, matTrim);
      post.position.set(sx * (L.bodyW * 0.5 - 0.016 * U), L.bodyCenterY, sz * (L.bodyD * 0.5 - 0.016 * U));
      animGroup.add(post);

      for (const [rIdx, ry] of [[1, L.bodyBotY + L.bodyH * 0.20], [2, L.bodyBotY + L.bodyH * 0.80]]) {
        const rivetZ = makeMesh(`block_rivet_z_${sTag}_${rIdx}`, rivetGeo, matIron);
        rivetZ.position.set(sx * (L.bodyW * 0.5 - 0.016 * U), ry, sz * (L.bodyD * 0.5 + 0.030 * U));
        animGroup.add(rivetZ);

        const rivetX = makeMesh(`block_rivet_x_${sTag}_${rIdx}`, rivetGeo, matIron);
        rivetX.position.set(sx * (L.bodyW * 0.5 + 0.030 * U), ry, sz * (L.bodyD * 0.5 - 0.016 * U));
        animGroup.add(rivetX);
      }
    }
  }
  footGeo.dispose();
  cornerPostGeo.dispose();

  const bodyGeo = makeRecessedPanel(
    L.bodyW, L.bodyH, L.bodyD, 0.095 * U, L.bodyH * 0.52, 0.018 * S, { upAxis: '+y' }
  );
  const bodyMesh = markNamedPart(makeMesh('block_main_body', bodyGeo, matBlock));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const innerPadGeo = makeRoundedBox(L.bodyW - 0.21 * U, 0.036 * S, L.bodyD - 0.21 * U, 0.010 * S, 1, 2.4);
  const innerPad = makeMesh('block_cavity_liner', innerPadGeo, matLiner);
  innerPad.position.set(0, L.lidHingeY - L.bodyH * 0.50, 0);
  animGroup.add(innerPad);
  innerPadGeo.dispose();

  const innerSealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * U, 0)));
  const innerSeal = markNamedPart(makeMesh('block_inner_relic_core', innerSealGeo, matGlow, false));
  innerSeal.position.set(0, L.lidHingeY - L.bodyH * 0.41, 0);
  animGroup.add(innerSeal);
  innerSealGeo.dispose();

  const faceFrameW = L.bodyW - 0.20 * U;
  const faceFrameH = L.bodyH - 0.14 * U;
  const frontRecessGeo = makeRecessedPanel(faceFrameW, faceFrameH, 0.044 * S, 0.048 * U, 0.022 * S, 0.010 * S, { face: '+z' });
  const frontRecess = markNamedPart(makeMesh('block_front_frame', frontRecessGeo, matIron));
  frontRecess.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + 0.012 * S);
  animGroup.add(frontRecess);
  frontRecessGeo.dispose();

  const backRecessGeo = makeRecessedPanel(faceFrameW, faceFrameH, 0.044 * S, 0.048 * U, 0.022 * S, 0.010 * S, { face: '-z' });
  const backRecess = markNamedPart(makeMesh('block_back_frame', backRecessGeo, matIron));
  backRecess.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 - 0.012 * S);
  animGroup.add(backRecess);
  backRecessGeo.dispose();

  const sideRecessLGeo = makeRecessedPanel(0.044 * S, faceFrameH, faceFrameW, 0.048 * U, 0.022 * S, 0.010 * S, { face: '+x' });
  const sideRecessL = makeMesh('block_side_frame_l', sideRecessLGeo, matIron);
  sideRecessL.position.set(L.bodyW * 0.5 + 0.012 * S, L.bodyCenterY, 0);
  animGroup.add(sideRecessL);
  sideRecessLGeo.dispose();

  const sideRecessRGeo = makeRecessedPanel(0.044 * S, faceFrameH, faceFrameW, 0.048 * U, 0.022 * S, 0.010 * S, { face: '-x' });
  const sideRecessR = makeMesh('block_side_frame_r', sideRecessRGeo, matIron);
  sideRecessR.position.set(-L.bodyW * 0.5 - 0.012 * S, L.bodyCenterY, 0);
  animGroup.add(sideRecessR);
  sideRecessRGeo.dispose();

  const escutcheonPts = [
    [-0.145 * U, 0.175 * U],
    [0.145 * U, 0.175 * U],
    [0.165 * U, 0.055 * U],
    [0.115 * U, -0.135 * U],
    [0, -0.195 * U],
    [-0.115 * U, -0.135 * U],
    [-0.165 * U, 0.055 * U]
  ];
  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(escutcheonPts, 0.036 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.016 * U, bevelSegments: 2
  }));
  const escutcheon = markNamedPart(makeMesh('block_keyhole_escutcheon', escutcheonGeo, matTrim));
  escutcheon.position.set(0, L.keyholeY, L.bodyD * 0.5 + 0.028 * S);
  animGroup.add(escutcheon);
  escutcheonGeo.dispose();

  const keyBoreGeo = new THREE.CylinderGeometry(0.054 * U, 0.054 * U, 0.024 * S, 16);
  const keyBore = markNamedPart(makeMesh('block_keyhole_bore', keyBoreGeo, matLiner));
  keyBore.rotation.x = Math.PI * 0.5;
  keyBore.position.set(0, L.keyholeY + 0.036 * U, L.bodyD * 0.5 + 0.042 * S);
  animGroup.add(keyBore);
  keyBoreGeo.dispose();

  const keySlotPts = [
    [-0.024 * U, 0.032 * U],
    [0.024 * U, 0.032 * U],
    [0.044 * U, -0.115 * U],
    [-0.044 * U, -0.115 * U]
  ];
  const keySlotGeo = makeBeveledExtrude(keySlotPts, 0.024 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.006 * U, bevelSegments: 1
  });
  const keySlot = makeMesh('block_keyhole_slot', keySlotGeo, matLiner);
  keySlot.position.set(0, L.keyholeY + 0.008 * U, L.bodyD * 0.5 + 0.042 * S);
  animGroup.add(keySlot);
  keySlotGeo.dispose();

  const keyGlowGeo = new THREE.CylinderGeometry(0.028 * U, 0.028 * U, 0.012 * S, 12);
  const keyGlow = makeMesh('block_keyhole_glow', keyGlowGeo, matGlow, false);
  keyGlow.rotation.x = Math.PI * 0.5;
  keyGlow.position.set(0, L.keyholeY + 0.036 * U, L.bodyD * 0.5 + 0.050 * S);
  animGroup.add(keyGlow);
  keyGlowGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.keyholeY + 0.132 * U, L.bodyD * 0.5 + 0.054 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const coreGem = markNamedPart(makeMesh('block_lock_gem', coreGemGeo, matGlow, false));
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  const matFrontPlaque = makeCanvasDecal('mat_block_front_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOCKED', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.24 });
  mountSurfaceDecal('block_front_plaque', frontRecess, matFrontPlaque, [0.28 * U, 0.095 * U], {
    face: '+z',
    offsetUV: [0, -0.22 * U],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matBackSeal = makeCanvasDecal('mat_block_back_seal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillRect(w * 0.44, h * 0.48, w * 0.12, h * 0.24);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.30, clipCircle: true });
  mountSurfaceDecal('block_back_seal', backRecess, matBackSeal, [0.24 * U, 0.24 * U], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.015 * S, 8, 16);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.10 * U, 0.10 * U, 0.012 * S, 1, 2.6));
  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * U, L.rBolt * 1.9, L.rBolt * 1.9, 0.010 * S, 1, 2.5));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const collar = makeMesh(`block_bolt_collar_${sideTag}`, collarGeo, matTrim);
    collar.position.set(sx * (L.bodyW * 0.5 + 0.024 * S), L.bodyCenterY + 0.11 * U, 0);
    animGroup.add(collar);

    const boltPivot = markNamedPart(mountPivotAtLocal(`bolt_${sideTag}_pivot`, animGroup, [sx * (L.bodyW * 0.5 + 0.052 * S), L.bodyCenterY + 0.11 * U, 0], {
      role: 'lock_bolt_slide',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: { x: sx > 0 ? [-0.068 * S, 0] : [0, 0.068 * S] },
      defaultOpenRatio: openAmount
    }));
    const boltOffset = makeOffsetGroup(boltPivot, `bolt_${sideTag}_offset`, {
      rot: [0, 0, 0],
      pos: [-sx * openAmount * 0.064 * S, 0, 0]
    });
    const boltMesh = makeMesh(`block_lock_bolt_${sideTag}`, boltGeo, matIron);
    boltOffset.add(boltMesh);

    const handleBracket = makeMesh(`block_ring_bracket_${sideTag}`, rivetGeo, matTrim);
    handleBracket.scale.set(1.8, 1.8, 1.8);
    handleBracket.position.set(sx * (L.bodyW * 0.5 + 0.032 * S), L.bodyCenterY - 0.11 * U, 0);
    animGroup.add(handleBracket);

    const carryRing = makeMesh(`block_carry_ring_${sideTag}`, ringGeo, matIron);
    carryRing.rotation.y = Math.PI * 0.5;
    carryRing.position.set(sx * (L.bodyW * 0.5 + 0.044 * S), L.bodyCenterY - 0.16 * U, 0);
    animGroup.add(carryRing);
  }
  ringGeo.dispose();
  collarGeo.dispose();
  boltGeo.dispose();
  rivetGeo.dispose();

  if (hasBindingChains) {
    const linkGeo = new THREE.TorusGeometry(L.rLink, 0.011 * S, 7, 12);
    const bandYLevels = [L.bodyBotY + L.bodyH * 0.24, L.bodyBotY + L.bodyH * 0.76];
    const spanHalf = L.bodyW * 0.5 - 0.07 * U;
    const chainZ = L.bodyD * 0.5 + 0.046 * S;
    const chainX = L.bodyW * 0.5 + 0.046 * S;
    const linkCount = 7;

    for (const [bIdx, by] of bandYLevels.entries()) {
      for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        for (let i = 0; i < linkCount; i++) {
          const t = i / (linkCount - 1);
          const lx = -spanHalf + t * spanHalf * 2;
          if (sz > 0 && Math.abs(lx) < 0.18 * U) continue;
          const link = makeMesh(`chain_z_${bIdx}_${zTag}_${i}`, linkGeo, matIron);
          link.position.set(lx, by, sz * chainZ);
          link.rotation.x = i % 2 === 0 ? 0.22 : Math.PI * 0.44;
          animGroup.add(link);
        }
      }
      for (const sx of [-1, 1]) {
        const xTag = sx > 0 ? 'l' : 'r';
        for (let i = 0; i < linkCount; i++) {
          const t = i / (linkCount - 1);
          const lz = -spanHalf + t * spanHalf * 2;
          const link = makeMesh(`chain_x_${bIdx}_${xTag}_${i}`, linkGeo, matIron);
          link.position.set(sx * chainX, by, lz);
          link.rotation.y = Math.PI * 0.5;
          link.rotation.z = i % 2 === 0 ? 0.22 : Math.PI * 0.44;
          animGroup.add(link);
        }
      }
    }

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `chain_shackle_front_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.bodyW * 0.5 - 0.015 * U), bandYLevels[1], L.bodyD * 0.5 + 0.020 * S],
        [sx * 0.155 * U, L.keyholeY + 0.115 * U, L.bodyD * 0.5 + 0.036 * S],
        0.014 * S, matTrim, { embed: 0.016 * S, parent: animGroup }
      );
    }
    linkGeo.dispose();
  }

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `rear_hinge_strap_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.bodyW * 0.28, L.lidHingeY - 0.16 * U, -L.bodyD * 0.5 - 0.018 * S],
      [sx * L.bodyW * 0.28, L.lidHingeY + 0.008 * S, -L.bodyD * 0.5 - 0.018 * S],
      0.022 * S, matTrim, { embed: 0.015 * S, parent: animGroup }
    );
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.35, 0, 0]
  });

  const lidBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW + 0.068 * S, L.lidH, L.bodyD + 0.068 * S, 0.022 * S, 2, L.smoothness
  ));
  const lidBase = markNamedPart(makeMesh('block_lid_slab', lidBaseGeo, matBlock));
  lidBase.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidBase);
  lidBaseGeo.dispose();

  const lidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW - 0.12 * U, L.lidCapH, L.bodyD - 0.12 * U, 0.016 * S, 2, 2.4
  ));
  const lidCap = markNamedPart(makeMesh('block_lid_crown', lidCapGeo, matTrim));
  lidCap.position.set(0, L.lidH + L.lidCapH * 0.5 - 0.006 * S, L.bodyD * 0.5);
  lidOffset.add(lidCap);
  lidCapGeo.dispose();

  const lidCrossGeoA = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.082 * S, 0.032 * S, 0.088 * U, 0.009 * S, 1, 2.6));
  const lidCrossA = makeMesh('block_lid_strap_x', lidCrossGeoA, matIron);
  lidCrossA.position.set(0, L.lidH + 0.006 * S, L.bodyD * 0.5);
  lidOffset.add(lidCrossA);
  lidCrossGeoA.dispose();

  const lidCrossGeoB = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * U, 0.032 * S, L.bodyD + 0.082 * S, 0.009 * S, 1, 2.6));
  const lidCrossB = makeMesh('block_lid_strap_z', lidCrossGeoB, matIron);
  lidCrossB.position.set(0, L.lidH + 0.014 * S, L.bodyD * 0.5);
  lidOffset.add(lidCrossB);
  lidCrossGeoB.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * U, 0.11 * U, 0.032 * S, 0.010 * S, 1, 2.6));
  const lidHasp = markNamedPart(makeMesh('block_lid_hasp', lidHaspGeo, matTrim));
  lidHasp.position.set(0, 0.012 * S, L.bodyD + 0.038 * S);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  const topGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * U, 0)));
  const topGem = makeMesh('block_lid_top_gem', topGemGeo, matGlow, false);
  topGem.position.set(0, L.lidH + L.lidCapH + 0.014 * S, L.bodyD * 0.5);
  lidOffset.add(topGem);
  topGemGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.12 * U, 12);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.bodyW * 0.28, 0.006 * S, -0.018 * S);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityCenterY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidCapH, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.keyholeY, L.bodyD * 0.5 + 0.056 * S], [0, 0, 0], {
    accepts: ['pickup', 'tool', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_locked_key_block',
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
// Asset: question_mark_block | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'question_mark_block',
  name: 'Question Mark Block',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['platformer', 'arcade', 'mystery', 'block', 'trigger', 'loot', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Hollow cavity inside the mystery block for spawning power-ups or coins',
    top_stack: 'Top center of the hinged cap for stacking blocks, coins, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_gold',
      options: ['classic_gold', 'arcade_ruby', 'cyber_mint', 'spent_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.20,
      step: 0.04
    },
    hasRewardCore: {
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
      label: 'Classic Gold Mystery Block',
      values: { colorway: 'classic_gold', accentColor: '', blockWidth: 0.92, hasRewardCore: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Spent Bronze Block',
      values: { colorway: 'spent_bronze', accentColor: '', blockWidth: 0.76, hasRewardCore: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Ruby Jackpot Block',
      values: { colorway: 'arcade_ruby', accentColor: '', blockWidth: 1.16, hasRewardCore: true, openAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Neon Cyber Mystery Block',
      values: { colorway: 'cyber_mint', accentColor: '#00E5FF', blockWidth: 0.92, hasRewardCore: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Bonus Block',
      values: { colorway: 'classic_gold', accentColor: '#FF3B6B', blockWidth: 1.08, hasRewardCore: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arcade_star_coin',
    'spring_bounce_pad',
    'brick_break_block',
    'checkpoint_flag_pole'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_gold', 'arcade_ruby', 'cyber_mint', 'spent_bronze'], 'classic_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockWidth = clamp(options.blockWidth, 0.72, 1.20, 0.92);
  const hasRewardCore = options.hasRewardCore !== undefined ? Boolean(options.hasRewardCore) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockWidth, hasRewardCore, openAmount, nightMode, scale: scaleVal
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
    classic_gold: { shell: '#F2B632', trim: '#C48126', iron: '#3A3E4A', glyph: '#FFF7E4', liner: '#5A2236', core: '#FFE14D' },
    arcade_ruby:  { shell: '#D93B4E', trim: '#E0A83E', iron: '#342A36', glyph: '#FFF5E8', liner: '#3D192B', core: '#FF9E2C' },
    cyber_mint:   { shell: '#2EA89C', trim: '#7A8DA0', iron: '#2A313D', glyph: '#E8FFF9', liner: '#1F2C3B', core: '#00E5FF' },
    spent_bronze: { shell: '#8A674A', trim: '#5E4B3C', iron: '#32363F', glyph: '#C7B8A4', liner: '#332826', core: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_gold;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const w = blockWidth * S;
  const d = 0.92 * S;
  const footH = 0.042 * S;
  const bodyH = 0.74 * S;
  const lidH = 0.145 * S;
  const wallThick = 0.075 * S;
  const cavityDepth = bodyH * 0.72;
  const cavityFloorY = footH + bodyH - cavityDepth;
  const bevel = 0.022 * S;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -d * 0.5;
  const qScale = 0.255 * S;
  const rRivet = 0.017 * S;
  const rStarOuter = bodyH * 0.25;
  const rStarInner = rStarOuter * 0.46;
  const rewardBaseY = footH + bodyH * 0.62;
  const rewardLiftMax = bodyH * 0.62;
  const emblemDia = Math.min(w, d) * 0.52;

  const L = strictLayout({
    S, w, d, footH, bodyH, lidH, wallThick, cavityDepth, cavityFloorY,
    bevel, lidHingeY, lidHingeZ, qScale, rRivet, rStarOuter, rStarInner,
    rewardBaseY, rewardLiftMax, emblemDia
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matShell = makeMat('mat_block_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.12,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_block_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_block_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.72, metalness: 0.08
  });
  const matGlyph = makeMat('mat_question_glyph', 'secondary_trim', {
    color: pal.glyph, roughness: 0.36, metalness: 0.06
  });
  const matLiner = makeMat('mat_block_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_reward_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.18,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matEye = makeMat('mat_star_eye', 'glass_clear', {
    color: '#1E222B', roughness: 0.10, metalness: 0.12
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_gold;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_block_shell) matByName.mat_block_shell.color.set(p.shell);
    if (matByName.mat_block_trim) matByName.mat_block_trim.color.set(p.trim);
    if (matByName.mat_block_iron) matByName.mat_block_iron.color.set(p.iron);
    if (matByName.mat_question_glyph) matByName.mat_question_glyph.color.set(p.glyph);
    if (matByName.mat_block_liner) matByName.mat_block_liner.color.set(p.liner);
    if (matByName.mat_reward_core) {
      matByName.mat_reward_core.color.set(cHex);
      setDayEmissive(matByName.mat_reward_core, cHex, 0.22);
      setNightEmissive(matByName.mat_reward_core, cHex, 1.40);
    }
  });

  const baseGeo = makeRecessedPanel(L.w, L.bodyH, L.d, L.wallThick, L.cavityDepth, L.bevel, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('block_body', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const linerGeo = makeRoundedBox(L.w - L.wallThick * 2.15, 0.024 * S, L.d - L.wallThick * 2.15, 0.008 * S, 1, 2.5);
  const linerMesh = makeMesh('block_interior_liner', linerGeo, matLiner);
  linerMesh.position.set(0, L.cavityFloorY + 0.010 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const footFullH = L.footH + 0.012 * S;
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, footFullH, 0.135 * S, 0.018 * S, 2, smoothVal));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.bodyH + 0.008 * S, 0.068 * S, 0.014 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`block_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.w * 0.5 - 0.075 * S), footFullH * 0.5, sz * (L.d * 0.5 - 0.075 * S));
      animGroup.add(foot);

      const post = makeMesh(`block_corner_post_${tag}`, cornerPostGeo, matTrim);
      post.position.set(sx * (L.w * 0.5 - 0.016 * S), L.footH + L.bodyH * 0.5, sz * (L.d * 0.5 - 0.016 * S));
      animGroup.add(post);

      for (const [ryIdx, ryFrac] of [[1, 0.16], [2, 0.84]]) {
        const rivetZ = makeMesh(`block_rivet_z_${tag}_${ryIdx}`, rivetGeo, matIron);
        rivetZ.position.set(sx * (L.w * 0.5 - 0.016 * S), L.footH + L.bodyH * ryFrac, sz * (L.d * 0.5 + 0.014 * S));
        animGroup.add(rivetZ);

        const rivetX = makeMesh(`block_rivet_x_${tag}_${ryIdx}`, rivetGeo, matIron);
        rivetX.position.set(sx * (L.w * 0.5 + 0.014 * S), L.footH + L.bodyH * ryFrac, sz * (L.d * 0.5 - 0.016 * S));
        animGroup.add(rivetX);
      }
    }
  }
  footGeo.dispose();
  cornerPostGeo.dispose();
  rivetGeo.dispose();

  const railXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w - 0.095 * S, 0.044 * S, 0.036 * S, 0.010 * S, 1, 2.6));
  const railZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, L.d - 0.095 * S, 0.010 * S, 1, 2.6));
  for (const [yIdx, yPos] of [[1, L.footH + 0.026 * S], [2, L.footH + L.bodyH - 0.026 * S]]) {
    for (const sz of [-1, 1]) {
      const rx = makeMesh(`block_rail_x_${yIdx}_${sz > 0 ? 'f' : 'b'}`, railXGeo, matTrim);
      rx.position.set(0, yPos, sz * (L.d * 0.5 - 0.004 * S));
      animGroup.add(rx);
    }
    for (const sx of [-1, 1]) {
      const rz = makeMesh(`block_rail_z_${yIdx}_${sx > 0 ? 'l' : 'r'}`, railZGeo, matTrim);
      rz.position.set(sx * (L.w * 0.5 - 0.004 * S), yPos, 0);
      animGroup.add(rz);
    }
  }
  railXGeo.dispose();
  railZGeo.dispose();

  const q = L.qScale;
  const qHookPts = [
    [-0.20 * q, -0.22 * q], [-0.20 * q, 0.04 * q], [0.18 * q, 0.22 * q], [0.24 * q, 0.42 * q],
    [0.12 * q, 0.56 * q], [-0.14 * q, 0.56 * q], [-0.28 * q, 0.40 * q], [-0.64 * q, 0.40 * q],
    [-0.58 * q, 0.76 * q], [-0.22 * q, 0.96 * q], [0.26 * q, 0.96 * q], [0.62 * q, 0.72 * q],
    [0.64 * q, 0.30 * q], [0.44 * q, 0.02 * q], [0.20 * q, -0.08 * q], [0.20 * q, -0.22 * q]
  ];
  const qHookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(qHookPts, 0.030 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const qShadowGeo = makeBeveledExtrude(qHookPts, 0.024 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
  });
  const qDotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * q, 0.38 * q, 0.036 * S, 0.07 * q, 2, 2.3));
  const qDotShadowGeo = makeRoundedBox(0.42 * q, 0.38 * q, 0.026 * S, 0.06 * q, 1, 2.4);

  const faceConfigs = [
    { tag: 'front', pos: [0, L.footH + L.bodyH * 0.49, L.d * 0.5 + 0.012 * S], rotY: 0 },
    { tag: 'back',  pos: [0, L.footH + L.bodyH * 0.49, -L.d * 0.5 - 0.012 * S], rotY: Math.PI },
    { tag: 'left',  pos: [L.w * 0.5 + 0.012 * S, L.footH + L.bodyH * 0.49, 0], rotY: Math.PI * 0.5 },
    { tag: 'right', pos: [-L.w * 0.5 - 0.012 * S, L.footH + L.bodyH * 0.49, 0], rotY: -Math.PI * 0.5 }
  ];
  for (const fc of faceConfigs) {
    const faceGroup = new THREE.Group();
    faceGroup.name = `qmark_face_${fc.tag}`;
    faceGroup.position.set(fc.pos[0], fc.pos[1], fc.pos[2]);
    faceGroup.rotation.y = fc.rotY;

    const hookMesh = makeMesh(`qmark_hook_${fc.tag}`, qHookGeo, matGlyph);
    hookMesh.position.set(0, -0.02 * S, 0.006 * S);
    faceGroup.add(hookMesh);

    const hookShadow = makeMesh(`qmark_hook_shadow_${fc.tag}`, qShadowGeo, matIron);
    hookShadow.position.set(0.016 * S, -0.036 * S, -0.004 * S);
    faceGroup.add(hookShadow);

    const dotMesh = makeMesh(`qmark_dot_${fc.tag}`, qDotGeo, matGlyph);
    dotMesh.position.set(0, -0.58 * q - 0.02 * S, 0.006 * S);
    faceGroup.add(dotMesh);

    const dotShadow = makeMesh(`qmark_dot_shadow_${fc.tag}`, qDotShadowGeo, matIron);
    dotShadow.position.set(0.016 * S, -0.58 * q - 0.036 * S, -0.004 * S);
    faceGroup.add(dotShadow);

    animGroup.add(faceGroup);
  }
  qHookGeo.dispose();
  qShadowGeo.dispose();
  qDotGeo.dispose();
  qDotShadowGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.11 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const barrel = makeMesh(`block_hinge_barrel_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matIron);
    barrel.position.set(sx * L.w * 0.28, L.lidHingeY - 0.012 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(barrel);
  }
  hingeBarrelGeo.dispose();

  if (hasRewardCore) {
    const springGeo = new THREE.TorusGeometry(0.11 * S, 0.016 * S, 8, 16);
    springGeo.rotateX(Math.PI * 0.5);
    for (const [si, sy] of [[1, 0.026], [2, 0.062], [3, 0.098]]) {
      const coil = makeMesh(`reward_spring_coil_${si}`, springGeo, matTrim);
      coil.position.set(0, L.cavityFloorY + sy * S, 0);
      animGroup.add(coil);
    }
    springGeo.dispose();

    const rewardSlidePivot = markNamedPart(mountPivotAtLocal('reward_slide_pivot', animGroup, [0, L.rewardBaseY, 0], {
      role: 'reward_lift',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [0, L.rewardLiftMax] },
      defaultOpenRatio: openAmount
    }));
    const rewardSlideOffset = makeOffsetGroup(rewardSlidePivot, 'reward_slide_offset', {
      pos: [0, openAmount * L.rewardLiftMax, 0]
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rewardSlideOffset, [0, 0, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 1.1 }
    }));

    const starPts = [];
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI) / 5 + Math.PI * 0.5;
      const rPt = i % 2 === 0 ? L.rStarOuter : L.rStarInner;
      starPts.push([Math.cos(ang) * rPt, Math.sin(ang) * rPt]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.056 * S, 0.014 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }));
    const starMesh = markNamedPart(makeMesh('reward_super_star', starGeo, matCore, false));
    corePivot.add(starMesh);
    starGeo.dispose();

    const eyeGeo = makeRoundedBox(0.018 * S, 0.044 * S, 0.016 * S, 0.007 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
      const eye = makeMesh(`reward_star_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matEye, false);
      eye.position.set(sx * 0.036 * S, 0.014 * S, 0.034 * S);
      corePivot.add(eye);
    }
    eyeGeo.dispose();

    const haloGeo = new THREE.TorusGeometry(L.rStarOuter * 1.18, 0.010 * S, 8, 24);
    const haloMesh = makeMesh('reward_star_halo', haloGeo, matTrim, false);
    haloMesh.rotation.set(0.35, 0.25, 0);
    corePivot.add(haloMesh);
    haloGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeRoundedBox(L.w + 0.018 * S, L.lidH, L.d + 0.018 * S, 0.024 * S, 2, smoothVal);
  const lidMesh = markNamedPart(makeMesh('block_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.d * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidStudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.030 * S, 0.072 * S, 0.012 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stud = makeMesh(`lid_corner_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidStudGeo, matTrim);
      stud.position.set(sx * (L.w * 0.5 - 0.055 * S), L.lidH + 0.008 * S, L.d * 0.5 + sz * (L.d * 0.5 - 0.055 * S));
      lidOffset.add(stud);
    }
  }
  lidStudGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.052 * S, 0.068 * S, 0.010 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matTrim);
    knuckle.position.set(sx * L.w * 0.28, 0.016 * S, 0.018 * S);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.032 * S, 0.010 * S, 1, 2.8));
  const claspMesh = markNamedPart(makeMesh('lid_front_clasp', claspGeo, matTrim));
  claspMesh.position.set(0, 0.005 * S, L.d + 0.016 * S);
  lidOffset.add(claspMesh);
  claspGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const claspGem = makeMesh('lid_clasp_gem', claspGemGeo, matCore, false);
  claspGem.position.set(0, 0.005 * S, L.d + 0.034 * S);
  lidOffset.add(claspGem);
  claspGemGeo.dispose();

  const matTopEmblem = makeCanvasDecal('mat_block_top_emblem', (ctx2d, cw, ch) => {
    const cx = cw * 0.5;
    const cy = ch * 0.5;
    const rOuter = cw * 0.46;
    ctx2d.fillStyle = '#3A3E4A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E6B24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 10, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF7E4';
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 - Math.PI * 0.5;
      const r = i % 2 === 0 ? cw * 0.27 : cw * 0.12;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.24 });

  mountSurfaceDecal('block_top_emblem', lidMesh, matTopEmblem, [L.emblemDia, L.emblemDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.d * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_question_block',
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
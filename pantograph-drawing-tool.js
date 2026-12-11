// Asset: pantograph_drawing_tool | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Articulated 2:1 parallelogram pantograph drafting linkage on a beveled architect's board.
// Features zeroed hinge pivots, blueprint canvas decal, tracer lens, pencil chuck, and optional desk lamp.

export const meta = {
  id: 'pantograph_drawing_tool',
  name: 'Pantograph Drawing Tool',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'articulated_linkage', 'drafting_station', 'customizable_colorway'],
  sceneTags: ['pantograph', 'drafting', 'drawing', 'retro_tech', 'atelier', 'blueprint', 'mechanical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Drafting board pencil chuck anchor for swapping styluses or small tools',
    slot_2: 'Right-hand drafting board margin for inkwells, rulers, or small desk props',
    top_stack: 'Center drafting sheet surface for placing reference blueprints or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_brass',
      options: ['atelier_brass', 'drafting_chrome', 'blueprint_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.78,
      max: 1.14,
      step: 0.04
    },
    hasDraftingAccessories: {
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
      label: 'Atelier Brass Pantograph',
      values: { colorway: 'atelier_brass', accentColor: '', boardWidth: 0.94, hasDraftingAccessories: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Pantograph',
      values: { colorway: 'drafting_chrome', accentColor: '', boardWidth: 0.78, hasDraftingAccessories: false, openAmount: 0.05, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master Studio Drafting Rig',
      values: { colorway: 'atelier_brass', accentColor: '', boardWidth: 1.14, hasDraftingAccessories: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Blueprint Desk',
      values: { colorway: 'blueprint_slate', accentColor: '#FF9E2C', boardWidth: 0.98, hasDraftingAccessories: true, openAmount: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Chrome Linkage',
      values: { colorway: 'drafting_chrome', accentColor: '#00E5FF', boardWidth: 1.06, hasDraftingAccessories: false, openAmount: 0.75, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_drafting_compass_set',
    'mechanical_slide_rule',
    'architect_blueprint_tube',
    'brass_magnifying_loupe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_brass', 'drafting_chrome', 'blueprint_slate'], 'atelier_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.78, 1.14, 0.94);
  const hasDraftingAccessories = options.hasDraftingAccessories !== undefined ? Boolean(options.hasDraftingAccessories) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasDraftingAccessories, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    atelier_brass:   { wood: '#9C6B3F', trim: '#6E4726', arm: '#D4A24C', brass: '#E2B45A', iron: '#3A414A', pencil: '#C93B4B', lamp: '#2E6F40', glow: '#FF9E2C', sheetBg: '#F6EEDB', sheetInk: '#2F486E' },
    drafting_chrome: { wood: '#B88B5A', trim: '#785636', arm: '#B8C4D0', brass: '#D4A24C', iron: '#363D47', pencil: '#2F6FD6', lamp: '#4A5564', glow: '#00E5FF', sheetBg: '#F4F7FA', sheetInk: '#1F3A5F' },
    blueprint_slate: { wood: '#525964', trim: '#383E47', arm: '#C6CED8', brass: '#D9A74A', iron: '#2A3038', pencil: '#E07A38', lamp: '#24344D', glow: '#FF9E2C', sheetBg: '#1E467A', sheetInk: '#DCEEFF' }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardD = 0.64 * S;
  const boardH = 0.044 * S;
  const footH = 0.022 * S;
  const boardTopY = footH + boardH;
  const armLen = Math.min(0.355 * S, boardW * 0.375);
  const halfArm = armLen * 0.5;
  const barW = 0.026 * S;
  const barThick = 0.0085 * S;
  const barStepY = barThick + 0.0065 * S;
  const armY = boardTopY + 0.056 * S;
  const anchorX = -boardW * 0.39;
  const anchorZ = -boardD * 0.33;
  const theta1 = 0.06 - openAmount * 0.30;
  const theta2 = -1.32 + openAmount * 0.72;

  const L = strictLayout({
    S, boardW, boardD, boardH, footH, boardTopY,
    armLen, halfArm, barW, barThick, barStepY, armY,
    anchorX, anchorZ, theta1, theta2
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_board_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
  const matTrim = makeMat('mat_board_trim', 'wood_natural', { color: pal.trim, roughness: 0.76, metalness: 0.03 });
  const matArm = makeMat('mat_pantograph_arm', 'primary_surface', { color: pal.arm, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matIron = makeMat('mat_clamp_iron', 'secondary_trim', { color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82 });
  const matPencil = makeMat('mat_pencil_body', 'cloth_accent', { color: pal.pencil, roughness: 0.46, metalness: 0.04 });
  const matLamp = makeMat('mat_lamp_shade', 'primary_surface', { color: pal.lamp, roughness: 0.34, metalness: 0.36, hdrMetalness: 0.65 });
  const matRubber = makeMat('mat_rubber_foot', 'stone_mineral', { color: '#2E333B', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
  const matEraser = makeMat('mat_eraser_pink', 'organic_skin', { color: '#F29A9A', roughness: 0.78, metalness: 0.02 });
  const matGlass = makeMat('mat_sight_lens', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_board_trim) matByName.mat_board_trim.color.set(p.trim);
    if (matByName.mat_pantograph_arm) matByName.mat_pantograph_arm.color.set(p.arm);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_clamp_iron) matByName.mat_clamp_iron.color.set(p.iron);
    if (matByName.mat_pencil_body) matByName.mat_pencil_body.color.set(p.pencil);
    if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.lamp);
    if (matByName.mat_lamp_glow) {
      matByName.mat_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_lamp_glow, gHex, 1.55);
    }
  });

  // 1. Architect's Drafting Board Plinth + Corner Brackets + Rear Kickstand Spine
  const boardGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.014 * S, { segments: 2, smoothness: smoothVal, taper: 0.985 });
  const boardMesh = markNamedPart(makeMesh('drafting_board', boardGeo, matWood));
  boardMesh.position.set(0, L.footH + L.boardH * 0.5, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const trimFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.94, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  const trimFront = makeMesh('board_pencil_ledge', trimFrontGeo, matTrim);
  trimFront.position.set(0, L.boardTopY + 0.004 * S, L.boardD * 0.5 - 0.022 * S);
  animGroup.add(trimFront);
  trimFrontGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.028 * S, 0.008 * S], [0.022 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], lodSeg(12, 8));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.boardH + 0.006 * S, 0.056 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`board_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.boardW * 0.5 - 0.062 * S), 0, sz * (L.boardD * 0.5 - 0.058 * S));
      animGroup.add(foot);

      const corner = makeMesh(`board_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.boardW * 0.5 - 0.022 * S), L.footH + L.boardH * 0.5, sz * (L.boardD * 0.5 - 0.022 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`board_rivet_${tag}`, rivetGeo, matIron);
      rivet.position.set(sx * (L.boardW * 0.5 - 0.020 * S), L.boardTopY + 0.004 * S, sz * (L.boardD * 0.5 - 0.020 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose(); cornerGeo.dispose(); rivetGeo.dispose();

  // Rear easel rail & hinge blocks for back_34 visual richness
  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.68, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  const rearBar = makeMesh('board_rear_spine', rearBarGeo, matTrim);
  rearBar.position.set(0, L.footH + L.boardH * 0.42, -L.boardD * 0.5 - 0.006 * S);
  animGroup.add(rearBar);
  rearBarGeo.dispose();

  const rearKnuckleGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.028 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`board_rear_hinge_${sx > 0 ? 'l' : 'r'}`, rearKnuckleGeo, matBrass);
    knuckle.position.set(sx * L.boardW * 0.24, L.footH + L.boardH * 0.45, -L.boardD * 0.5 - 0.007 * S);
    animGroup.add(knuckle);
  }
  rearKnuckleGeo.dispose();

  // Blueprint / Vellum Drafting Sheet Decal on top face (+Y)
  const matSheetDecal = makeCanvasDecal('mat_drafting_sheet_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.sheetBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = colorway === 'blueprint_slate' ? 'rgba(220,238,255,0.22)' : 'rgba(47,72,110,0.16)';
    ctx2d.lineWidth = 1;
    for (let gx = 24; gx < w - 24; gx += 24) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 18); ctx2d.lineTo(gx, h - 18); ctx2d.stroke();
    }
    for (let gy = 18; gy < h - 18; gy += 24) {
      ctx2d.beginPath(); ctx2d.moveTo(24, gy); ctx2d.lineTo(w - 24, gy); ctx2d.stroke();
    }

    ctx2d.strokeStyle = pal.sheetInk;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 16, w - 36, h - 32);

    // Masking tape strips at 4 corners
    ctx2d.fillStyle = 'rgba(226, 194, 133, 0.85)';
    ctx2d.fillRect(6, 6, 36, 16);
    ctx2d.fillRect(w - 42, 6, 36, 16);
    ctx2d.fillRect(6, h - 22, 36, 16);
    ctx2d.fillRect(w - 42, h - 22, 36, 16);

    // Reference small compass star (left) and 2:1 enlarged traced star (right)
    const drawStar = (cx, cy, rOut, rIn) => {
      ctx2d.beginPath();
      for (let i = 0; i < 16; i++) {
        const ang = (i * Math.PI) / 8;
        const rad = i % 2 === 0 ? rOut : rIn;
        const px = cx + Math.cos(ang) * rad;
        const py = cy + Math.sin(ang) * rad;
        if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOut * 0.62, 0, Math.PI * 2);
      ctx2d.stroke();
    };
    ctx2d.strokeStyle = pal.sheetInk;
    ctx2d.lineWidth = 2.2;
    drawStar(w * 0.34, h * 0.50, 36, 14);
    ctx2d.lineWidth = 3.0;
    drawStar(w * 0.66, h * 0.56, 70, 26);

    // Title block
    ctx2d.strokeStyle = pal.sheetInk;
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(w - 178, h - 58, 154, 36);
    ctx2d.fillStyle = pal.sheetInk;
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('PANTOGRAPH 2:1', w - 168, h - 36, 136);
  }, { width: 512, height: 384, roughness: 0.84, metalness: 0.0 });

  mountSurfaceDecal('drafting_sheet_decal', boardMesh, matSheetDecal, [L.boardW * 0.84, L.boardD * 0.78], {
    face: '+y',
    offsetUV: [-0.02 * S, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Heavy Anchor Clamp & Fulcrum Post (at anchorX, anchorZ)
  const clampBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.072 * S, 0.010 * S, 1, 2.4));
  const clampBase = markNamedPart(makeMesh('anchor_clamp_block', clampBaseGeo, matIron));
  clampBase.position.set(L.anchorX, L.boardTopY + 0.006 * S, L.anchorZ);
  animGroup.add(clampBase);
  clampBaseGeo.dispose();

  const postH = L.armY - L.boardTopY + 0.024 * S;
  const fulcrumPostGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.014 * S], [0.014 * S, 0.018 * S],
    [0.014 * S, postH - 0.012 * S], [0.020 * S, postH - 0.008 * S], [0.020 * S, postH], [0, postH]
  ], lodSeg(16, 10));
  const fulcrumPost = markNamedPart(makeMesh('anchor_fulcrum_post', fulcrumPostGeo, matBrass));
  fulcrumPost.position.set(L.anchorX, L.boardTopY - 0.006 * S, L.anchorZ);
  animGroup.add(fulcrumPost);
  fulcrumPostGeo.dispose();

  // Knurled side thumbscrew on anchor clamp
  const screwShaftGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.006 * S, 0.032 * S], [0.016 * S, 0.034 * S], [0.016 * S, 0.048 * S], [0, 0.048 * S]
  ], lodSeg(12, 8));
  const clampScrew = makeMesh('anchor_thumbscrew', screwShaftGeo, matBrass);
  clampScrew.rotation.z = Math.PI * 0.5;
  clampScrew.position.set(L.anchorX - 0.028 * S, L.boardTopY + 0.016 * S, L.anchorZ);
  animGroup.add(clampScrew);
  screwShaftGeo.dispose();

  // Glowing vernier index ring on fulcrum collar (localized nightMode accent)
  const indexRingGeo = new THREE.TorusGeometry(0.021 * S, 0.0035 * S, 8, 18);
  const indexRing = makeMesh('anchor_index_glow', indexRingGeo, matGlow, false);
  indexRing.rotation.x = Math.PI * 0.5;
  indexRing.position.set(L.anchorX, L.boardTopY + 0.024 * S, L.anchorZ);
  animGroup.add(indexRing);
  indexRingGeo.dispose();

  // Shared Pivot Boss + Knurled Nut builder geometry
  const bossGeo = makeLatheProfile([
    [0, -0.010 * S], [0.015 * S, -0.010 * S], [0.015 * S, 0.006 * S],
    [0.011 * S, 0.009 * S], [0.011 * S, 0.020 * S], [0.014 * S, 0.022 * S],
    [0.014 * S, 0.030 * S], [0, 0.030 * S]
  ], lodSeg(14, 10));

  const matScaleDecal = makeCanvasDecal('mat_ruler_ticks_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = 'rgba(0,0,0,0)';
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B261E';
    ctx2d.fillStyle = '#2B261E';
    ctx2d.lineWidth = 2;
    for (let i = 1; i < 24; i++) {
      const tx = (i / 24) * w;
      const th = i % 4 === 0 ? h * 0.55 : h * 0.30;
      ctx2d.beginPath(); ctx2d.moveTo(tx, 0); ctx2d.lineTo(tx, th); ctx2d.stroke();
    }
    ctx2d.font = 'bold 12px monospace';
    ctx2d.fillText('1:2   1:3   1:4   2:1', 28, h - 6, w - 56);
  }, { width: 256, height: 32, roughness: 0.42, metalness: 0.20 });

  // 3. Articulated 4-Bar Parallelogram Linkage (Zeroed Pivots + Offset Groups)
  // Bar 1: Main Anchor Arm (lever_pivot at P0)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.anchorX, L.armY, L.anchorZ], {
    role: 'pantograph_main_arm',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-35, 25] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_arm_offset', { rot: [0, L.theta1, 0] });

  const longBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armLen + 0.032 * S, L.barThick, L.barW, 0.0035 * S, 1, 2.6));
  const bar1Mesh = markNamedPart(makeMesh('pantograph_bar_anchor', longBarGeo, matArm));
  bar1Mesh.position.set(L.armLen * 0.5, 0, 0);
  leverOffset.add(bar1Mesh);

  mountSurfaceDecal('bar1_scale_decal', bar1Mesh, matScaleDecal, [L.armLen * 0.82, L.barW * 0.72], {
    face: '+y',
    surfaceOffset: 0.0025 * S,
    parent: leverOffset
  });

  // Ratio indexing holes / brass studs along Bar 1
  const studGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, L.barThick + 0.004 * S, 8);
  for (const frac of [0.25, 0.375, 0.625, 0.75]) {
    const stud = makeMesh(`bar1_ratio_pin_${Math.round(frac * 100)}`, studGeo, matIron);
    stud.position.set(L.armLen * frac, 0, 0);
    leverOffset.add(stud);
  }

  // Bar 2: Outer Drawing Arm (arm_elbow_pivot at P1 = [armLen, barStepY, 0] in leverOffset)
  const elbowPivot = markNamedPart(mountPivotAtLocal('arm_elbow_pivot', leverOffset, [L.armLen, L.barStepY, 0], {
    role: 'pantograph_elbow_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 25] }
  }));
  const elbowOffset = makeOffsetGroup(elbowPivot, 'arm_elbow_offset', { rot: [0, L.theta2, 0] });

  const bar2Mesh = markNamedPart(makeMesh('pantograph_bar_outer', longBarGeo, matArm));
  bar2Mesh.position.set(L.armLen * 0.5, 0, 0);
  elbowOffset.add(bar2Mesh);
  longBarGeo.dispose();

  const elbowBoss = makeMesh('joint_boss_elbow', bossGeo, matBrass);
  elbowBoss.position.set(0, -L.barStepY * 0.5, 0);
  elbowOffset.add(elbowBoss);

  // Bar 3: Inner Parallel Tracer Arm (arm_inner_pivot at M1 = [halfArm, barStepY, 0] in leverOffset)
  const innerPivot = markNamedPart(mountPivotAtLocal('arm_inner_pivot', leverOffset, [L.halfArm, L.barStepY, 0], {
    role: 'pantograph_inner_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 25] }
  }));
  const innerOffset = makeOffsetGroup(innerPivot, 'arm_inner_offset', { rot: [0, L.theta2, 0] });

  const shortBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfArm + 0.028 * S, L.barThick, L.barW * 0.92, 0.0035 * S, 1, 2.6));
  const bar3Mesh = markNamedPart(makeMesh('pantograph_bar_inner', shortBarGeo, matArm));
  bar3Mesh.position.set(L.halfArm * 0.5, 0, 0);
  innerOffset.add(bar3Mesh);

  const innerBoss = makeMesh('joint_boss_inner', bossGeo, matBrass);
  innerBoss.position.set(0, -L.barStepY * 0.5, 0);
  innerOffset.add(innerBoss);

  // Bar 4: Cross Link Arm connecting M3 ([halfArm, -barStepY, 0] in elbowOffset) -> M2 (Tracer Stylus)
  const crossPivot = markNamedPart(mountPivotAtLocal('arm_cross_pivot', elbowOffset, [L.halfArm, -L.barStepY, 0], {
    role: 'pantograph_cross_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 95] }
  }));
  const crossOffset = makeOffsetGroup(crossPivot, 'arm_cross_offset', { rot: [0, Math.PI - L.theta2, 0] });

  const bar4Mesh = markNamedPart(makeMesh('pantograph_bar_cross', shortBarGeo, matArm));
  bar4Mesh.position.set(L.halfArm * 0.5, 0, 0);
  crossOffset.add(bar4Mesh);
  shortBarGeo.dispose();

  const crossBoss = makeMesh('joint_boss_cross', bossGeo, matBrass);
  crossBoss.position.set(0, L.barStepY * 0.5, 0);
  crossOffset.add(crossBoss);
  studGeo.dispose();

  // 4. Tracer Stylus Assembly at M2 ([halfArm, 0, 0] in innerOffset)
  const stylusYDrop = (L.armY + L.barStepY) - (L.boardTopY + 0.005 * S);
  const stylusGeo = makeLatheProfile([
    [0, -stylusYDrop], [0.0028 * S, -stylusYDrop + 0.012 * S], [0.009 * S, -0.018 * S],
    [0.014 * S, -0.012 * S], [0.014 * S, 0.018 * S], [0.018 * S, 0.024 * S],
    [0.016 * S, 0.044 * S], [0.010 * S, 0.052 * S], [0, 0.052 * S]
  ], lodSeg(14, 10));
  const tracerStylus = markNamedPart(makeMesh('tracer_stylus_needle', stylusGeo, matBrass));
  tracerStylus.position.set(L.halfArm, 0, 0);
  innerOffset.add(tracerStylus);
  stylusGeo.dispose();

  // Clear magnifying sighting ring around tracer point
  const sightRingGeo = new THREE.TorusGeometry(0.022 * S, 0.004 * S, 8, 18);
  const sightRing = makeMesh('tracer_sight_bezel', sightRingGeo, matIron);
  sightRing.rotation.x = Math.PI * 0.5;
  sightRing.position.set(L.halfArm, -stylusYDrop * 0.62, 0);
  innerOffset.add(sightRing);
  sightRingGeo.dispose();

  const sightLensGeo = new THREE.CylinderGeometry(0.019 * S, 0.019 * S, 0.004 * S, 16);
  const sightLens = makeMesh('tracer_sight_lens', sightLensGeo, matGlass, false);
  sightLens.position.set(L.halfArm, -stylusYDrop * 0.62, 0);
  innerOffset.add(sightLens);
  sightLensGeo.dispose();

  // 5. Drawing Pencil Carriage & Sculpted Drafting Pencil at P2 ([armLen, 0, 0] in elbowOffset)
  const colletGeo = makeLatheProfile([
    [0, -0.026 * S], [0.014 * S, -0.026 * S], [0.018 * S, -0.012 * S],
    [0.018 * S, 0.016 * S], [0.022 * S, 0.020 * S], [0.022 * S, 0.030 * S], [0, 0.030 * S]
  ], lodSeg(14, 10));
  const pencilCollet = markNamedPart(makeMesh('pencil_collet_chuck', colletGeo, matBrass));
  pencilCollet.position.set(L.armLen, 0, 0);
  elbowOffset.add(pencilCollet);
  colletGeo.dispose();

  const pencilShaftGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.135 * S, 6);
  const pencilShaft = markNamedPart(makeMesh('drafting_pencil_body', pencilShaftGeo, matPencil));
  pencilShaft.position.set(L.armLen, -stylusYDrop + 0.095 * S, 0);
  elbowOffset.add(pencilShaft);
  pencilShaftGeo.dispose();

  const pencilTipGeo = makeLatheProfile([
    [0, -stylusYDrop], [0.0022 * S, -stylusYDrop + 0.007 * S],
    [0.0085 * S, -stylusYDrop + 0.028 * S], [0, -stylusYDrop + 0.028 * S]
  ], 8);
  const pencilTip = makeMesh('drafting_pencil_tip', pencilTipGeo, matWood);
  pencilTip.position.set(L.armLen, 0, 0);
  elbowOffset.add(pencilTip);
  pencilTipGeo.dispose();

  const ferruleGeo = new THREE.CylinderGeometry(0.0092 * S, 0.0092 * S, 0.018 * S, 10);
  const ferrule = makeMesh('drafting_pencil_ferrule', ferruleGeo, matBrass);
  ferrule.position.set(L.armLen, -stylusYDrop + 0.168 * S, 0);
  elbowOffset.add(ferrule);
  ferruleGeo.dispose();

  const eraserCapGeo = makeLatheProfile([
    [0, 0], [0.0084 * S, 0], [0.0084 * S, 0.013 * S], [0.005 * S, 0.017 * S], [0, 0.017 * S]
  ], 10);
  const eraserCap = makeMesh('drafting_pencil_eraser', eraserCapGeo, matEraser);
  eraserCap.position.set(L.armLen, -stylusYDrop + 0.176 * S, 0);
  elbowOffset.add(eraserCap);
  eraserCapGeo.dispose();

  // Subtle alignment glow ring on pencil collet
  const colletGlowGeo = new THREE.TorusGeometry(0.020 * S, 0.003 * S, 8, 16);
  const colletGlow = makeMesh('pencil_collet_glow', colletGlowGeo, matGlow, false);
  colletGlow.rotation.x = Math.PI * 0.5;
  colletGlow.position.set(L.armLen, 0.022 * S, 0);
  elbowOffset.add(colletGlow);
  colletGlowGeo.dispose();
  bossGeo.dispose();

  // 6. Optional Structure Knob: Drafting Desk Accessories (Mini Task Lamp + Parallel Ruler + Lead Tin)
  if (hasDraftingAccessories) {
    const lampX = L.boardW * 0.37;
    const lampZ = -L.boardD * 0.34;
    const lampBaseGeo = makeLatheProfile([
      [0, 0], [0.058 * S, 0], [0.056 * S, 0.012 * S], [0.036 * S, 0.022 * S], [0.018 * S, 0.030 * S], [0, 0.030 * S]
    ], lodSeg(16, 10));
    const lampBase = markNamedPart(makeMesh('desk_lamp_base', lampBaseGeo, matLamp));
    lampBase.position.set(lampX, L.boardTopY - 0.004 * S, lampZ);
    animGroup.add(lampBase);
    lampBaseGeo.dispose();

    const pLampA = [lampX, L.boardTopY + 0.020 * S, lampZ];
    const pLampElbow = [lampX + 0.042 * S, L.boardTopY + 0.175 * S, lampZ - 0.018 * S];
    const pLampHead = [lampX - 0.068 * S, L.boardTopY + 0.255 * S, lampZ + 0.052 * S];
    makeStrutBetween('desk_lamp_strut_lower', pLampA, pLampElbow, 0.0075 * S, matBrass, { embed: 0.012 * S, parent: animGroup });
    makeStrutBetween('desk_lamp_strut_upper', pLampElbow, pLampHead, 0.0065 * S, matBrass, { embed: 0.012 * S, parent: animGroup });

    const lampKnuckleGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
    const lampKnuckle = makeMesh('desk_lamp_elbow', lampKnuckleGeo, matIron);
    lampKnuckle.position.set(pLampElbow[0], pLampElbow[1], pLampElbow[2]);
    animGroup.add(lampKnuckle);
    lampKnuckleGeo.dispose();

    const shadeGroup = new THREE.Group();
    shadeGroup.name = 'desk_lamp_head_grp';
    shadeGroup.position.set(pLampHead[0], pLampHead[1], pLampHead[2]);
    shadeGroup.rotation.set(0.32, -0.58, 0.28);
    animGroup.add(shadeGroup);

    const shadeGeo = makeLatheProfile([
      [0, 0.036 * S], [0.022 * S, 0.034 * S], [0.034 * S, 0.018 * S],
      [0.056 * S, -0.026 * S], [0.050 * S, -0.026 * S], [0.028 * S, 0.014 * S],
      [0.016 * S, 0.024 * S], [0, 0.024 * S]
    ], lodSeg(18, 12));
    const lampShade = markNamedPart(makeMesh('desk_lamp_shade', shadeGeo, matLamp));
    shadeGroup.add(lampShade);
    shadeGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
    const lampBulb = markNamedPart(makeMesh('desk_lamp_bulb', bulbGeo, matGlow, false));
    lampBulb.position.set(0, -0.006 * S, 0);
    shadeGroup.add(lampBulb);
    bulbGeo.dispose();

    // Brass Drafting Set-Square resting cleanly on front-right board margin
    const sqPts = [[0, 0], [0.13 * S, 0], [0, 0.13 * S]];
    const sqHole = [[0.024 * S, 0.024 * S], [0.082 * S, 0.024 * S], [0.024 * S, 0.082 * S]];
    const setSquareGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sqPts, 0.006 * S, 0.0018 * S, {
      axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1, holes: [sqHole]
    }));
    const setSquare = markNamedPart(makeMesh('drafting_set_square', setSquareGeo, matBrass));
    setSquare.position.set(L.boardW * 0.29, L.boardTopY + 0.003 * S, L.boardD * 0.24);
    setSquare.rotation.y = -0.35 + (rand() - 0.5) * 0.08;
    animGroup.add(setSquare);
    setSquareGeo.dispose();

    // Vintage Lead Tin + Rubber Eraser Block on right margin
    const tinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.036 * S, 0.005 * S, 1, 2.5));
    const leadTin = markNamedPart(makeMesh('drafting_lead_tin', tinGeo, matIron));
    leadTin.position.set(L.boardW * 0.37, L.boardTopY + 0.008 * S, -0.05 * S);
    leadTin.rotation.y = 1.48 + (rand() - 0.5) * 0.10;
    animGroup.add(leadTin);
    tinGeo.dispose();

    const blockEraserGeo = makeRoundedBox(0.044 * S, 0.015 * S, 0.024 * S, 0.004 * S, 1, 2.4);
    const blockEraser = makeMesh('drafting_eraser_block', blockEraserGeo, matEraser);
    blockEraser.position.set(L.boardW * 0.36, L.boardTopY + 0.0065 * S, 0.055 * S);
    blockEraser.rotation.y = 0.22 + (rand() - 0.5) * 0.12;
    animGroup.add(blockEraser);
    blockEraserGeo.dispose();
  }

  // 7. Strongly-Bound Sockets & Analytical Colliders
  addSocket('slot_1', elbowOffset, [L.armLen, 0.035 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.boardW * 0.34, L.boardTopY, 0.0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.boardTopY, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(boardMesh, {
    name: 'col_drafting_board',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bar1Mesh, bar2Mesh, bar3Mesh, bar4Mesh], {
    name: 'col_pantograph_linkage',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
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
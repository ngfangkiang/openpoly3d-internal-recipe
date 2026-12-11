// Asset: sheet_of_sandpaper | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | License: MIT

export const meta = {
  id: 'sheet_of_sandpaper',
  name: 'Sheet of Sandpaper',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'crafting_resource', 'woodworking_tool', 'customizable_colorway'],
  sceneTags: ['crafting', 'woodworking', 'workshop', 'sandpaper', 'tool', 'resource', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of block for stacking spare sandpaper sheets or pencils',
    clamp_socket: 'Mounting point for interchangeable clamping plates and guide rails'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'workshop_amber',
      options: ['workshop_amber', 'industrial_silicon', 'garnet_artisan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sheetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    hasSandingBlock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSheetStack: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Workshop Sandpaper & Block',
      values: { colorway: 'workshop_amber', accentColor: '', sheetWidth: 0.24, hasSandingBlock: true, hasSheetStack: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Raw Sandpaper Sheet',
      values: { colorway: 'industrial_silicon', accentColor: '', sheetWidth: 0.18, hasSandingBlock: false, hasSheetStack: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Master Artisan Finishing Station',
      values: { colorway: 'garnet_artisan', accentColor: '', sheetWidth: 0.30, hasSandingBlock: true, hasSheetStack: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Phosphor Inspection Block',
      values: { colorway: 'industrial_silicon', accentColor: '#00E5FF', sheetWidth: 0.22, hasSandingBlock: true, hasSheetStack: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Carpenter Clamping Block',
      values: { colorway: 'garnet_artisan', accentColor: '#FF9E2C', sheetWidth: 0.28, hasSandingBlock: true, hasSheetStack: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'carpentry_workbench',
    'woodworking_chisel',
    'hand_plane_tool',
    'timber_lumber_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['workshop_amber', 'industrial_silicon', 'garnet_artisan'], 'workshop_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sheetWidth = clamp(options.sheetWidth, 0.18, 0.32, 0.24);
  const hasSandingBlock = options.hasSandingBlock !== undefined ? Boolean(options.hasSandingBlock) : true;
  const hasSheetStack = options.hasSheetStack !== undefined ? Boolean(options.hasSheetStack) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, sheetWidth, hasSandingBlock, hasSheetStack, nightMode, scale: scaleVal
  });

  const PALETTES = {
    workshop_amber: {
      grit: '#C67D48',
      backing: '#E6C28B',
      wood: '#8F5D32',
      metal: '#D4A24C',
      rubber: '#2C313A',
      accent: '#FF9E2C'
    },
    industrial_silicon: {
      grit: '#3A3F47',
      backing: '#7E90A3',
      wood: '#4A3528',
      metal: '#B0B9C4',
      rubber: '#1F2228',
      accent: '#00E5FF'
    },
    garnet_artisan: {
      grit: '#9E4436',
      backing: '#DEB87A',
      wood: '#783A24',
      metal: '#474E59',
      rubber: '#2A2D33',
      accent: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.workshop_amber;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const sheetW = sheetWidth * S;
  const sheetL = sheetWidth * 1.38 * S;
  const sheetThick = 0.0032 * S;
  const blockW = sheetW * 0.74;
  const blockL = sheetL * 0.70;
  const blockH = 0.046 * S;
  const cushionH = 0.008 * S;
  const clampBarW = blockW * 0.94;
  const clampBarThick = 0.010 * S;
  const clampBarH = 0.014 * S;
  const totalBlockH = cushionH + blockH;

  const L = strictLayout({
    S, sheetW, sheetL, sheetThick,
    blockW, blockL, blockH, cushionH,
    clampBarW, clampBarThick, clampBarH, totalBlockH
  });

  const matGrit = makeMat('mat_sandpaper_grit', 'stone_mineral', {
    color: pal.grit,
    roughness: 0.88,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });

  const matBacking = makeMat('mat_sandpaper_backing', 'cloth_accent', {
    color: pal.backing,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });

  const matWood = makeMat('mat_sanding_block_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.68,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });

  const matRubber = makeMat('mat_sanding_cushion', 'organic_skin', {
    color: pal.rubber,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });

  const matMetal = makeMat('mat_sanding_hardware', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.90
  });

  const matIndicator = makeMat('mat_sanding_indicator', 'emissive_core', {
    color: accentHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.25 : 0.08,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.workshop_amber;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_sandpaper_grit) matByName.mat_sandpaper_grit.color.set(p.grit);
    if (matByName.mat_sandpaper_backing) matByName.mat_sandpaper_backing.color.set(p.backing);
    if (matByName.mat_sanding_block_wood) matByName.mat_sanding_block_wood.color.set(p.wood);
    if (matByName.mat_sanding_cushion) matByName.mat_sanding_cushion.color.set(p.rubber);
    if (matByName.mat_sanding_hardware) matByName.mat_sanding_hardware.color.set(p.metal);
    if (matByName.mat_sanding_indicator) {
      matByName.mat_sanding_indicator.color.set(aHex);
      setDayEmissive(matByName.mat_sanding_indicator, aHex, 0.08);
      setNightEmissive(matByName.mat_sanding_indicator, aHex, 1.25);
    }
  });

  // Base elevation stack calculation
  const stackStepY = 0.0022 * S;
  const baseSheetY = hasSheetStack ? stackStepY * 2 : 0;

  // 1. Stacked lower reserve sandpaper sheets (optional)
  if (hasSheetStack) {
    const stack1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.sheetW * 0.99, L.sheetThick, L.sheetL * 0.99, 0.003 * S, 1, 2.4));
    const stack1 = markNamedPart(makeMesh('sandpaper_stack_sheet_1', stack1Geo, matBacking));
    stack1.position.set(0.004 * S, L.sheetThick * 0.5, -0.003 * S);
    stack1.rotation.y = 0.018;
    animGroup.add(stack1);
    stack1Geo.dispose();

    const stack2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.sheetW * 0.995, L.sheetThick, L.sheetL * 0.995, 0.003 * S, 1, 2.4));
    const stack2 = markNamedPart(makeMesh('sandpaper_stack_sheet_2', stack2Geo, matGrit));
    stack2.position.set(-0.003 * S, L.sheetThick * 0.5 + stackStepY, 0.002 * S);
    stack2.rotation.y = -0.014;
    animGroup.add(stack2);
    stack2Geo.dispose();
  }

  // 2. Primary active sandpaper sheet (abrasive grit surface + backing layer)
  const mainSheetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sheetW, L.sheetThick, L.sheetL, 0.004 * S, 1, 2.5));
  const mainSheet = markNamedPart(makeMesh('sandpaper_main_sheet', mainSheetGeo, matGrit));
  mainSheet.position.set(0, baseSheetY + L.sheetThick * 0.5, 0);
  animGroup.add(mainSheet);
  mainSheetGeo.dispose();

  // Curled corner feature: slight artisanal paper curl at front-right corner
  const curlCornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.038 * S, 0], [0.038 * S, 0.038 * S], [0.012 * S, 0.032 * S]],
    0.0028 * S, 0.001 * S, { axis: 'y', cornerRadius: 0.002 * S }
  ));
  const curlCorner = markNamedPart(makeMesh('sandpaper_curled_corner', curlCornerGeo, matBacking));
  curlCorner.position.set(L.sheetW * 0.5 - 0.038 * S, baseSheetY + L.sheetThick + 0.002 * S, L.sheetL * 0.5 - 0.038 * S);
  curlCorner.rotation.set(-0.08, 0, 0.12);
  animGroup.add(curlCorner);
  curlCornerGeo.dispose();

  // Authentic grit stamp decal on the sandpaper backing
  const matDecal = makeCanvasDecal('mat_sandpaper_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6C28B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8B5A32';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = '#6E3F24';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('P120 · ALUM OXIDE', w * 0.5, 30, w - 16);

    ctx2d.font = '12px sans-serif';
    ctx2d.fillText('RESIN BONDED · HEAVY DUTY', w * 0.5, 48, w - 20);

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.84, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 64, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('sandpaper_grit_badge', mainSheet, matDecal, [0.12 * S, 0.045 * S], {
    face: '+y',
    offsetUV: [0, -0.06 * S],
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  // 3. Woodworking Hand Sanding Block (optional structure knob)
  if (hasSandingBlock) {
    const blockBaseY = baseSheetY + L.sheetThick;

    // Resilient cork / rubber cushion under the block
    const cushionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW, L.cushionH, L.blockL, 0.004 * S, 1, 2.6));
    const cushion = markNamedPart(makeMesh('sanding_block_cushion', cushionGeo, matRubber));
    cushion.position.set(0, blockBaseY + L.cushionH * 0.5, 0);
    animGroup.add(cushion);
    cushionGeo.dispose();

    // Sculpted ergonomic wooden block body
    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW, L.blockH, L.blockL, 0.008 * S, 1, 2.5));
    const blockBody = markNamedPart(makeMesh('sanding_block_body', bodyGeo, matWood));
    blockBody.position.set(0, blockBaseY + L.cushionH + L.blockH * 0.5, 0);
    animGroup.add(blockBody);
    bodyGeo.dispose();

    // Ergonomic top grip ridge
    const topGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW * 0.56, 0.016 * S, L.blockL * 0.72, 0.006 * S, 1, 2.4));
    const topGrip = markNamedPart(makeMesh('sanding_block_top_grip', topGripGeo, matWood));
    topGrip.position.set(0, blockBaseY + L.cushionH + L.blockH + 0.008 * S, 0);
    animGroup.add(topGrip);
    topGripGeo.dispose();

    // Ergonomic finger/thumb bevels on lateral sides
    const grooveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.022 * S, L.blockL * 0.58, 0.003 * S, 1, 2.2));
    for (const sx of [-1, 1]) {
      const groove = makeMesh(`sanding_block_side_groove_${sx > 0 ? 'l' : 'r'}`, grooveGeo, matWood);
      groove.position.set(sx * (L.blockW * 0.5 - 0.003 * S), blockBaseY + L.cushionH + L.blockH * 0.52, 0);
      animGroup.add(groove);
    }
    grooveGeo.dispose();

    // Spring-steel / brass clamping bars at front and back
    const clampBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampBarW, L.clampBarH, L.clampBarThick, 0.003 * S, 1, 2.4));
    for (const [ci, sz] of [[1, 1], [2, -1]]) {
      const clampBar = markNamedPart(makeMesh(`sanding_clamp_bar_${ci > 1 ? 'rear' : 'front'}`, clampBarGeo, matMetal));
      clampBar.position.set(0, blockBaseY + L.cushionH + L.clampBarH * 0.5 + 0.004 * S, sz * (L.blockL * 0.5 + 0.004 * S));
      animGroup.add(clampBar);
    }
    clampBarGeo.dispose();

    // Knurled brass thumbscrews / wingnuts securing the clamping bars
    const screwHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.2));
    const screwPinGeo = new THREE.CylinderGeometry(0.0035 * S, 0.0035 * S, 0.016 * S, 8);

    for (const sx of [-1, 1]) {
      for (const [ci, sz] of [[1, 1], [2, -1]]) {
        const sideStr = sx > 0 ? 'l' : 'r';
        const endStr = sz > 0 ? 'f' : 'r';

        const head = makeMesh(`clamp_screw_head_${sideStr}_${endStr}`, screwHeadGeo, matMetal);
        head.position.set(sx * (L.blockW * 0.32), blockBaseY + L.cushionH + L.clampBarH + 0.006 * S, sz * (L.blockL * 0.5 + 0.006 * S));
        head.rotation.y = sx * 0.35 + sz * 0.2;
        animGroup.add(head);

        const pin = makeMesh(`clamp_screw_pin_${sideStr}_${endStr}`, screwPinGeo, matMetal);
        pin.position.set(sx * (L.blockW * 0.32), blockBaseY + L.cushionH + L.clampBarH * 0.5, sz * (L.blockL * 0.5 + 0.006 * S));
        animGroup.add(pin);
      }

      // Lateral tension guide brackets
      const guideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.024 * S, 0.045 * S, 0.002 * S, 1, 2.2));
      const guide = makeMesh(`sanding_guide_bracket_${sx > 0 ? 'l' : 'r'}`, guideGeo, matMetal);
      guide.position.set(sx * (L.blockW * 0.5 + 0.002 * S), blockBaseY + L.cushionH + 0.014 * S, 0);
      animGroup.add(guide);
      guideGeo.dispose();
    }
    screwHeadGeo.dispose(); screwPinGeo.dispose();

    // State / night mode inspection guide indicator (emissive accent badge)
    const indicatorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.004 * S, 0.018 * S, 0.002 * S, 1, 2.0));
    const indicator = markNamedPart(makeMesh('sanding_inspection_badge', indicatorGeo, matIndicator));
    indicator.position.set(0, blockBaseY + L.cushionH + L.blockH + 0.016 * S + 0.002 * S, -L.blockL * 0.22);
    animGroup.add(indicator);
    indicatorGeo.dispose();

    // Workshop ambient sawdust deposit accent propped alongside the block
    const dustMoundGeo = makeSmoothBlob(0.022 * S, {
      wSeg: 10, hSeg: 6, amp: 0.04, freq: 3.5, scaleX: 1.4, scaleY: 0.32, scaleZ: 0.9, seed: 14
    });
    const dustMound = markNamedPart(makeMesh('workshop_sawdust_pile', dustMoundGeo, matBacking));
    dustMound.position.set(L.blockW * 0.5 + 0.026 * S, baseSheetY + 0.004 * S, L.blockL * 0.24);
    animGroup.add(dustMound);
    dustMoundGeo.dispose();
  }

  // Sockets for stacking crafting tools, pencils, or clamps
  addSocket('top_stack', animGroup, [0, baseSheetY + (hasSandingBlock ? L.totalBlockH + 0.024 * S : L.sheetThick), 0], [0, 0, 0], {
    accepts: ['crafting_resource', 'prop_small', 'pickup']
  });

  addSocket('clamp_socket', animGroup, [0, baseSheetY + L.sheetThick, L.sheetL * 0.46], [0, 0, 0], {
    accepts: ['tool_part', 'guide_rail']
  });

  // Standard prop collision box
  addAutoCollider(animGroup, {
    name: 'col_sandpaper_prop',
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
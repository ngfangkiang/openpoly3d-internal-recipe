// Asset: bamboo_drafting_slide_rule | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Duplex laminated bamboo slide rule with prismatic sliding tongue, brass-framed glass cursor, and drafting stand.

export const meta = {
  id: 'bamboo_drafting_slide_rule',
  name: 'Bamboo Drafting Slide Rule',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'customizable_colorway', 'retro_instrument'],
  sceneTags: ['retro_tech', 'drafting', 'bamboo', 'slide_rule', 'engineering', 'instrument', 'desk_prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of cursor runner or drafting cradle for small calibration weights or loupes',
    slot_1: 'Front drafting tray groove for resting a cedar drafting pencil or brass divider'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_bamboo',
      options: ['vintage_bamboo', 'toasted_teak', 'ebony_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ruleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.72,
      max: 1.14,
      step: 0.06
    },
    hasDraftingStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    slideOffset: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: -1.0,
      max: 1.0,
      step: 0.1
    },
    cursorOffset: {
      type: 'number',
      group: 'state',
      default: 0.18,
      min: -1.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Bamboo on Cradle',
      values: { colorway: 'vintage_bamboo', accentColor: '', ruleLength: 0.90, hasDraftingStand: true, slideOffset: 0.25, cursorOffset: 0.18, nightMode: false }
    },
    compact_min: {
      label: 'Compact Pocket Rule (Flat)',
      values: { colorway: 'toasted_teak', accentColor: '', ruleLength: 0.72, hasDraftingStand: false, slideOffset: 0.0, cursorOffset: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Ebony Master Duplex',
      values: { colorway: 'ebony_brass', accentColor: '', ruleLength: 1.14, hasDraftingStand: true, slideOffset: -0.45, cursorOffset: 0.35, nightMode: false }
    },
    night_or_state: {
      label: 'Illuminated Drafting Desk',
      values: { colorway: 'vintage_bamboo', accentColor: '#FF9E2C', ruleLength: 0.96, hasDraftingStand: true, slideOffset: 0.55, cursorOffset: -0.25, nightMode: true }
    },
    alt_silhouette: {
      label: 'Flat Ebony Blueprint Rule',
      values: { colorway: 'ebony_brass', accentColor: '#00E5FF', ruleLength: 1.02, hasDraftingStand: false, slideOffset: -0.35, cursorOffset: -0.40, nightMode: false }
    }
  },
  relatedAssets: [
    'brass_drafting_compass',
    'architect_triangle_set',
    'vintage_mechanical_calculator',
    'tilted_wooden_drafting_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeStrutBetween,
    makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_bamboo', 'toasted_teak', 'ebony_brass'], 'vintage_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ruleLength = clamp(options.ruleLength, 0.72, 1.14, 0.90);
  const hasDraftingStand = options.hasDraftingStand !== undefined ? Boolean(options.hasDraftingStand) : true;
  const slideOffset = clamp(options.slideOffset, -1.0, 1.0, 0.25);
  const cursorOffset = clamp(options.cursorOffset, -1.0, 1.0, 0.18);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, ruleLength, hasDraftingStand, slideOffset, cursorOffset, nightMode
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
    vintage_bamboo: {
      bamboo: '#C99B58',
      darkWood: '#6E4726',
      celluloid: '#F6F0DF',
      brass: '#D4A24C',
      darkMetal: '#3E4652',
      felt: '#2E6F40',
      pencil: '#D9822B',
      hairline: '#D9383A'
    },
    toasted_teak: {
      bamboo: '#9C6B3F',
      darkWood: '#52341C',
      celluloid: '#EFE6D1',
      brass: '#C6934B',
      darkMetal: '#353C45',
      felt: '#6A2E35',
      pencil: '#C93B4B',
      hairline: '#FF5A36'
    },
    ebony_brass: {
      bamboo: '#4B3D34',
      darkWood: '#2E2622',
      celluloid: '#EAE6DC',
      brass: '#E0B254',
      darkMetal: '#2B3038',
      felt: '#274C5E',
      pencil: '#3B6E8C',
      hairline: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_bamboo;
  const hairlineHex = resolveHex(accentColor, pal.hairline);

  const halfLen = ruleLength * 0.5;
  const statorW = 0.064;
  const tongueW = 0.068;
  const channelGap = 0.004;
  const totalW = statorW * 2 + tongueW + channelGap * 2;
  const halfW = totalW * 0.5;
  const statorZ = tongueW * 0.5 + channelGap + statorW * 0.5;
  const ruleThick = 0.026;
  const faceThick = 0.005;
  const braceW = 0.052;
  const braceX = halfLen - braceW * 0.5 + 0.008;
  const cursorW = 0.104;
  const cursorRailH = 0.014;
  const tiltRad = hasDraftingStand ? 0.42 : 0.0;
  const footH = 0.016;
  const plinthH = 0.028;
  const plinthW = ruleLength * 0.92;
  const plinthD = 0.255;
  const padH = 0.012;
  const cradleX = halfLen - 0.088;
  const cradleW = 0.032;
  const ruleCenterZ = hasDraftingStand ? -0.012 : 0.0;
  const ruleCenterY = hasDraftingStand
    ? footH + plinthH + 0.064 + halfW * Math.sin(tiltRad) + (ruleThick * 0.5 + faceThick) * Math.cos(tiltRad)
    : padH + ruleThick * 0.5 + faceThick;
  const maxSlide = ruleLength * 0.28;
  const maxCursor = Math.max(0.08, halfLen - 0.106 - cursorW * 0.5 - 0.012);
  const slidePosX = slideOffset * maxSlide;
  const cursorPosX = cursorOffset * maxCursor;
  const rScrew = 0.0068;
  const rPencil = 0.0082;

  const L = strictLayout({
    ruleLength, halfLen, statorW, tongueW, channelGap, totalW, halfW, statorZ,
    ruleThick, faceThick, braceW, braceX, cursorW, cursorRailH, tiltRad,
    footH, plinthH, plinthW, plinthD, padH, cradleX, cradleW,
    ruleCenterY, ruleCenterZ, maxSlide, maxCursor, slidePosX, cursorPosX,
    rScrew, rPencil
  });

  const matBamboo = makeMat('mat_rule_bamboo', 'wood_natural', {
    color: pal.bamboo,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.darkWood,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matCelluloid = makeMat('mat_rule_celluloid', 'primary_surface', {
    color: pal.celluloid,
    roughness: 0.44,
    metalness: 0.02
  });
  const matBrass = makeMat('mat_rule_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_rule_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matFelt = makeMat('mat_stand_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matPencil = makeMat('mat_drafting_pencil', 'secondary_trim', {
    color: pal.pencil,
    roughness: 0.52,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_cursor_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.30,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matHairline = makeMat('mat_rule_hairline', 'emissive_core', {
    color: hairlineHex,
    roughness: 0.16,
    metalness: 0.08,
    emissive: hairlineHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: hairlineHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: hairlineHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLampStrip = makeMat('mat_stand_lamp', 'emissive_core', {
    color: '#FFE0A6',
    roughness: 0.20,
    metalness: 0.08,
    emissive: '#FF9E2C',
    emissiveIntensity: nightMode ? 1.35 : 0.08,
    dayEmissive: '#FF9E2C',
    dayEmissiveIntensity: 0.08,
    nightEmissive: '#FF9E2C',
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_bamboo;
    const hHex = rHex(applied.accentColor, p.hairline);
    if (matByName.mat_rule_bamboo) matByName.mat_rule_bamboo.color.set(p.bamboo);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.darkWood);
    if (matByName.mat_rule_celluloid) matByName.mat_rule_celluloid.color.set(p.celluloid);
    if (matByName.mat_rule_brass) matByName.mat_rule_brass.color.set(p.brass);
    if (matByName.mat_rule_dark_metal) matByName.mat_rule_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_stand_felt) matByName.mat_stand_felt.color.set(p.felt);
    if (matByName.mat_drafting_pencil) matByName.mat_drafting_pencil.color.set(p.pencil);
    if (matByName.mat_rule_hairline) {
      matByName.mat_rule_hairline.color.set(hHex);
      setDayEmissive(matByName.mat_rule_hairline, hHex, 0.22);
      setNightEmissive(matByName.mat_rule_hairline, hHex, 1.45);
    }
    if (matByName.mat_stand_lamp) {
      setDayEmissive(matByName.mat_stand_lamp, '#FF9E2C', 0.08);
      setNightEmissive(matByName.mat_stand_lamp, '#FF9E2C', 1.35);
    }
  });

  function drawLogScale(ctx2d, w, h, rows, bgHex) {
    ctx2d.fillStyle = bgHex;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9BCA0';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(3, 3, w - 6, h - 6);

    const x0 = w * 0.085;
    const span = w * 0.84;
    for (const row of rows) {
      const yLine = h * row.yFrac;
      const dir = row.dir;
      ctx2d.strokeStyle = row.color;
      ctx2d.fillStyle = row.color;
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.moveTo(x0, yLine);
      ctx2d.lineTo(x0 + span, yLine);
      ctx2d.stroke();

      ctx2d.font = 'bold 16px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(row.label, w * 0.042, yLine + dir * 10, w * 0.068);
      ctx2d.fillText(row.rightLabel || row.label, w * 0.96, yLine + dir * 10, w * 0.068);

      const cycles = row.cycles || 1;
      for (let c = 0; c < cycles; c++) {
        for (let n = 1; n <= 10; n++) {
          if (c > 0 && n === 1) continue;
          const uRaw = (c + Math.log10(n)) / cycles;
          const u = row.reversed ? (1 - uRaw) : uRaw;
          const px = x0 + u * span;
          const tickH = (n === 1 || n === 10) ? 18 : 13;
          ctx2d.lineWidth = (n === 1 || n === 10) ? 2.4 : 1.6;
          ctx2d.beginPath();
          ctx2d.moveTo(px, yLine);
          ctx2d.lineTo(px, yLine + dir * tickH);
          ctx2d.stroke();

          ctx2d.font = 'bold 13px sans-serif';
          const numTxt = n === 10 ? '1' : String(n);
          ctx2d.fillText(numTxt, px, yLine + dir * (tickH + 9), 18);

          if (n < 10) {
            const subSteps = n < 4 ? 5 : 2;
            for (let s = 1; s < subSteps; s++) {
              const v = n + s / subSteps;
              const usRaw = (c + Math.log10(v)) / cycles;
              const us = row.reversed ? (1 - usRaw) : usRaw;
              const ps = x0 + us * span;
              ctx2d.lineWidth = 1.1;
              ctx2d.beginPath();
              ctx2d.moveTo(ps, yLine);
              ctx2d.lineTo(ps, yLine + dir * 8);
              ctx2d.stroke();
            }
          }
        }
      }
    }
  }

  const matUpperScale = makeCanvasDecal('mat_scale_upper_front', (ctx2d, w, h) => {
    drawLogScale(ctx2d, w, h, [
      { label: 'K', rightLabel: 'X3', yFrac: 0.22, dir: 1, cycles: 3, color: '#22201C' },
      { label: 'A', rightLabel: 'X2', yFrac: 0.88, dir: -1, cycles: 2, color: '#22201C' }
    ], pal.celluloid);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.02 });

  const matSlideScale = makeCanvasDecal('mat_scale_slide_front', (ctx2d, w, h) => {
    drawLogScale(ctx2d, w, h, [
      { label: 'B', rightLabel: 'X2', yFrac: 0.12, dir: 1, cycles: 2, color: '#22201C' },
      { label: 'CI', rightLabel: '1/X', yFrac: 0.50, dir: 1, cycles: 1, reversed: true, color: '#B8292F' },
      { label: 'C', rightLabel: 'X', yFrac: 0.90, dir: -1, cycles: 1, color: '#22201C' }
    ], pal.celluloid);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.02 });

  const matLowerScale = makeCanvasDecal('mat_scale_lower_front', (ctx2d, w, h) => {
    drawLogScale(ctx2d, w, h, [
      { label: 'D', rightLabel: 'X', yFrac: 0.14, dir: 1, cycles: 1, color: '#22201C' },
      { label: 'LL3', rightLabel: 'e^X', yFrac: 0.86, dir: -1, cycles: 1, color: '#1F5C42' }
    ], pal.celluloid);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.02 });

  const matBackScale = makeCanvasDecal('mat_scale_duplex_back', (ctx2d, w, h) => {
    drawLogScale(ctx2d, w, h, [
      { label: 'S', rightLabel: 'SIN', yFrac: 0.22, dir: 1, cycles: 1, color: '#1F4B7A' },
      { label: 'T', rightLabel: 'TAN', yFrac: 0.84, dir: -1, cycles: 1, color: '#22201C' }
    ], pal.celluloid);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.02 });

  const ruleGroup = makeGroup('slide_rule_body_group');
  ruleGroup.position.set(0, L.ruleCenterY, L.ruleCenterZ);
  ruleGroup.rotation.set(L.tiltRad, 0, 0);
  animGroup.add(ruleGroup);

  const statorGeo = makeRoundedBox(L.ruleLength, L.ruleThick, L.statorW, 0.005, 2, 2.35);
  const statorFaceGeo = makeRoundedBox(L.ruleLength - 0.018, L.faceThick, L.statorW - 0.008, 0.0018, 1, 2.6);
  const inlayGeo = makeRoundedBox(0.014, L.ruleThick * 0.62, 0.004, 0.001, 1, 2.8);

  const statorUpper = markNamedPart(makeMesh('stator_upper_bamboo', statorGeo, matBamboo));
  statorUpper.position.set(0, 0, -L.statorZ);
  ruleGroup.add(statorUpper);

  const statorLower = markNamedPart(makeMesh('stator_lower_bamboo', statorGeo, matBamboo));
  statorLower.position.set(0, 0, L.statorZ);
  ruleGroup.add(statorLower);

  const statorUpperFace = makeMesh('stator_upper_face_front', statorFaceGeo, matCelluloid);
  statorUpperFace.position.set(0, L.ruleThick * 0.5 + L.faceThick * 0.36, -L.statorZ);
  ruleGroup.add(statorUpperFace);

  const statorLowerFace = makeMesh('stator_lower_face_front', statorFaceGeo, matCelluloid);
  statorLowerFace.position.set(0, L.ruleThick * 0.5 + L.faceThick * 0.36, L.statorZ);
  ruleGroup.add(statorLowerFace);

  const statorUpperBack = makeMesh('stator_upper_face_back', statorFaceGeo, matCelluloid);
  statorUpperBack.position.set(0, -(L.ruleThick * 0.5 + L.faceThick * 0.36), -L.statorZ);
  ruleGroup.add(statorUpperBack);

  const statorLowerBack = makeMesh('stator_lower_face_back', statorFaceGeo, matCelluloid);
  statorLowerBack.position.set(0, -(L.ruleThick * 0.5 + L.faceThick * 0.36), L.statorZ);
  ruleGroup.add(statorLowerBack);

  mountSurfaceDecal('decal_upper_front', statorUpperFace, matUpperScale, [L.ruleLength - 0.11, L.statorW - 0.012], {
    face: '+y', surfaceOffset: 0.0022, parent: ruleGroup
  });
  mountSurfaceDecal('decal_lower_front', statorLowerFace, matLowerScale, [L.ruleLength - 0.11, L.statorW - 0.012], {
    face: '+y', surfaceOffset: 0.0022, parent: ruleGroup
  });
  mountSurfaceDecal('decal_upper_back', statorUpperBack, matBackScale, [L.ruleLength - 0.11, L.statorW - 0.012], {
    face: '-y', surfaceOffset: 0.0022, parent: ruleGroup
  });
  mountSurfaceDecal('decal_lower_back', statorLowerBack, matBackScale, [L.ruleLength - 0.11, L.statorW - 0.012], {
    face: '-y', surfaceOffset: 0.0022, parent: ruleGroup
  });

  for (const [idx, ix] of [-0.26, 0.0, 0.26].entries()) {
    const nodeTop = makeMesh(`bamboo_inlay_top_${idx + 1}`, inlayGeo, matDarkWood);
    nodeTop.position.set(ix * L.ruleLength, 0, -L.halfW - 0.001);
    ruleGroup.add(nodeTop);
    const nodeBot = makeMesh(`bamboo_inlay_bot_${idx + 1}`, inlayGeo, matDarkWood);
    nodeBot.position.set(ix * L.ruleLength, 0, L.halfW + 0.001);
    ruleGroup.add(nodeBot);
  }
  statorGeo.dispose(); statorFaceGeo.dispose(); inlayGeo.dispose();

  const braceBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.braceW, 0.0085, L.totalW + 0.008, 0.0025, 1, 2.8));
  const braceSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012, L.ruleThick + L.faceThick * 2 + 0.012, L.statorW + 0.006, 0.0025, 1, 2.8));
  const screwGeo = makeLatheProfile([
    [0, 0], [L.rScrew, 0], [L.rScrew, 0.0038], [L.rScrew * 0.72, 0.0058], [0, 0.0062]
  ], 10);
  const slotGeo = makeRoundedBox(L.rScrew * 1.35, 0.0022, 0.0022, 0.0005, 1, 2.5);

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const sideTag = sx < 0 ? 'l' : 'r';
    const bx = sx * L.braceX;
    for (const [fy, fTag] of [[1, 'top'], [-1, 'bot']]) {
      const bar = markNamedPart(makeMesh(`end_brace_${sideTag}_${fTag}`, braceBarGeo, matBrass));
      bar.position.set(bx, fy * (L.ruleThick * 0.5 + L.faceThick + 0.003), 0);
      ruleGroup.add(bar);

      for (const [sz, zTag] of [[-1, 'u'], [1, 'd']]) {
        const screw = makeMesh(`brace_screw_${sideTag}_${fTag}_${zTag}`, screwGeo, matBrass);
        screw.position.set(bx, fy * (L.ruleThick * 0.5 + L.faceThick + 0.0065), sz * L.statorZ);
        if (fy < 0) screw.rotation.x = Math.PI;
        ruleGroup.add(screw);

        const slot = makeMesh(`brace_slot_${sideTag}_${fTag}_${zTag}`, slotGeo, matDarkMetal, false);
        slot.position.set(bx, fy * (L.ruleThick * 0.5 + L.faceThick + 0.0122), sz * L.statorZ);
        slot.rotation.y = 0.35 * (sideIdx + 1) * sz;
        ruleGroup.add(slot);
      }
    }
    for (const [sz, zTag] of [[-1, 'u'], [1, 'd']]) {
      const sideCap = makeMesh(`end_brace_cap_${sideTag}_${zTag}`, braceSideGeo, matBrass);
      sideCap.position.set(sx * (L.halfLen + 0.003), 0, sz * L.statorZ);
      ruleGroup.add(sideCap);
    }
  }
  braceBarGeo.dispose(); braceSideGeo.dispose(); screwGeo.dispose(); slotGeo.dispose();

  const slidePivot = markNamedPart(mountPivotAtLocal('drawer_slide_pivot', animGroup, [0, L.ruleCenterY, L.ruleCenterZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.maxSlide, L.maxSlide] },
    defaultOpenRatio: slideOffset
  }));
  const slideOffsetGrp = makeOffsetGroup(slidePivot, 'slide_tongue_offset', {
    rot: [L.tiltRad, 0, 0],
    pos: [L.slidePosX, 0, 0]
  });

  const tongueGeo = makeRoundedBox(L.ruleLength + 0.012, L.ruleThick - 0.002, L.tongueW, 0.004, 2, 2.35);
  const tongueMesh = markNamedPart(makeMesh('slide_tongue_bamboo', tongueGeo, matBamboo));
  slideOffsetGrp.add(tongueMesh);
  tongueGeo.dispose();

  const guideRailGeo = makeRoundedBox(L.ruleLength + 0.006, 0.008, L.channelGap + 0.010, 0.0015, 1, 2.6);
  for (const [sz, zTag] of [[-1, 'u'], [1, 'd']]) {
    const rail = makeMesh(`tongue_guide_rail_${zTag}`, guideRailGeo, matDarkWood);
    rail.position.set(0, 0, sz * (L.tongueW * 0.5 + L.channelGap * 0.5));
    slideOffsetGrp.add(rail);
  }
  guideRailGeo.dispose();

  const tongueFaceGeo = makeRoundedBox(L.ruleLength - 0.012, L.faceThick, L.tongueW - 0.006, 0.0016, 1, 2.6);
  const tongueFront = makeMesh('slide_tongue_face_front', tongueFaceGeo, matCelluloid);
  tongueFront.position.set(0, L.ruleThick * 0.5 + L.faceThick * 0.28, 0);
  slideOffsetGrp.add(tongueFront);

  const tongueBack = makeMesh('slide_tongue_face_back', tongueFaceGeo, matCelluloid);
  tongueBack.position.set(0, -(L.ruleThick * 0.5 + L.faceThick * 0.28), 0);
  slideOffsetGrp.add(tongueBack);
  tongueFaceGeo.dispose();

  mountSurfaceDecal('decal_slide_front', tongueFront, matSlideScale, [L.ruleLength - 0.11, L.tongueW - 0.010], {
    face: '+y', surfaceOffset: 0.0022, parent: slideOffsetGrp
  });
  mountSurfaceDecal('decal_slide_back', tongueBack, matBackScale, [L.ruleLength - 0.11, L.tongueW - 0.010], {
    face: '-y', surfaceOffset: 0.0022, parent: slideOffsetGrp
  });

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, L.ruleThick * 0.68, L.tongueW * 0.56, 0.004, 1, 2.6));
  for (const [sx, sTag] of [[-1, 'l'], [1, 'r']]) {
    const tab = makeMesh(`slide_thumb_tab_${sTag}`, tabGeo, matBrass);
    tab.position.set(sx * (L.halfLen + 0.008), 0, 0);
    slideOffsetGrp.add(tab);
  }
  tabGeo.dispose();

  const cursorPivot = markNamedPart(mountPivotAtLocal('cursor_runner_pivot', animGroup, [0, L.ruleCenterY, L.ruleCenterZ], {
    role: 'cursor_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.maxCursor, L.maxCursor] },
    defaultOpenRatio: cursorOffset
  }));
  const cursorOffsetGrp = makeOffsetGroup(cursorPivot, 'cursor_runner_offset', {
    rot: [L.tiltRad, 0, 0],
    pos: [L.cursorPosX, 0, 0]
  });

  const runnerShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cursorW + 0.012, L.ruleThick + L.faceThick * 2 + 0.018, L.cursorRailH, 0.0035, 1, 2.8));
  const cursorStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011, 0.0085, L.totalW + 0.014, 0.0022, 1, 2.8));
  const glassGeo = makeRoundedBox(L.cursorW - 0.014, 0.0055, L.totalW - 0.008, 0.0012, 1, 2.6);
  const hairlineGeo = makeRoundedBox(0.0028, 0.0022, L.totalW - 0.012, 0.0005, 1, 2.4);
  const cursorScrewGeo = new THREE.SphereGeometry(0.0052, 8, 6);

  for (const [sz, zTag] of [[-1, 'top'], [1, 'bot']]) {
    const shoe = markNamedPart(makeMesh(`cursor_shoe_${zTag}`, runnerShoeGeo, matBrass));
    shoe.position.set(0, 0, sz * (L.halfW + L.cursorRailH * 0.5 - 0.002));
    cursorOffsetGrp.add(shoe);
  }
  const springClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cursorW * 0.55, 0.006, 0.008, 0.0018, 1, 2.6));
  const springClip = makeMesh('cursor_tension_clip', springClipGeo, matDarkMetal);
  springClip.position.set(0, 0, -(L.halfW + L.cursorRailH + 0.002));
  cursorOffsetGrp.add(springClip);
  springClipGeo.dispose();

  for (const [fy, fTag] of [[1, 'front'], [-1, 'back']]) {
    const planeY = fy * (L.ruleThick * 0.5 + L.faceThick + 0.0085);
    const glass = markNamedPart(makeMesh(`cursor_glass_${fTag}`, glassGeo, matGlass, false));
    glass.position.set(0, planeY, 0);
    cursorOffsetGrp.add(glass);

    const hairline = markNamedPart(makeMesh(`cursor_hairline_${fTag}`, hairlineGeo, matHairline, false));
    hairline.position.set(0, planeY + fy * 0.0036, 0);
    cursorOffsetGrp.add(hairline);

    for (const [sx, sTag] of [[-1, 'l'], [1, 'r']]) {
      const stile = makeMesh(`cursor_stile_${fTag}_${sTag}`, cursorStileGeo, matBrass);
      stile.position.set(sx * (L.cursorW * 0.5 - 0.002), planeY, 0);
      cursorOffsetGrp.add(stile);

      for (const [sz, zTag] of [[-1, 'u'], [1, 'd']]) {
        const cScrew = makeMesh(`cursor_screw_${fTag}_${sTag}_${zTag}`, cursorScrewGeo, matDarkMetal, false);
        cScrew.position.set(sx * (L.cursorW * 0.34), planeY + fy * 0.0042, sz * (L.halfW + L.cursorRailH * 0.45));
        cursorOffsetGrp.add(cScrew);
      }
    }
  }
  runnerShoeGeo.dispose(); cursorStileGeo.dispose(); glassGeo.dispose(); hairlineGeo.dispose(); cursorScrewGeo.dispose();

  if (hasDraftingStand) {
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.008, 2, 2.4));
    const plinth = markNamedPart(makeMesh('stand_plinth', plinthGeo, matDarkWood));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0], [0.018, 0], [0.022, L.footH * 0.55], [0.016, L.footH], [0, L.footH]
    ], 12);
    for (const [sx, xTag] of [[-1, 'l'], [1, 'r']]) {
      for (const [sz, zTag] of [[-1, 'b'], [1, 'f']]) {
        const foot = makeMesh(`stand_foot_${xTag}_${zTag}`, footGeo, matBrass);
        foot.position.set(sx * (L.plinthW * 0.5 - 0.045), 0, sz * (L.plinthD * 0.5 - 0.036));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const baseTopY = L.footH + L.plinthH;
    const ruleUnder = -(L.ruleThick * 0.5 + L.faceThick);
    const cosT = Math.cos(L.tiltRad);
    const sinT = Math.sin(L.tiltRad);
    const rearZ = L.ruleCenterZ + ruleUnder * sinT + (-L.halfW + 0.008) * cosT;
    const rearY = L.ruleCenterY + ruleUnder * cosT - (-L.halfW + 0.008) * sinT + 0.003;
    const frontZ = L.ruleCenterZ + ruleUnder * sinT + (L.halfW - 0.004) * cosT;
    const frontY = L.ruleCenterY + ruleUnder * cosT - (L.halfW - 0.004) * sinT + 0.003;
    const lipZ = frontZ + 0.020 * cosT;
    const lipY = frontY + 0.018 * cosT;

    const cradlePts = [
      [rearZ - 0.014, baseTopY - 0.004],
      [lipZ + 0.010, baseTopY - 0.004],
      [lipZ + 0.010, lipY],
      [frontZ + 0.006, lipY],
      [frontZ, frontY],
      [rearZ, rearY],
      [rearZ - 0.014, rearY - 0.012]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, L.cradleW, 0.004, {
      axis: 'x', cornerRadius: 0.006, bevelSegments: 1
    }));
    const feltPadGeo = makeRoundedBox(L.cradleW + 0.004, 0.005, L.totalW - 0.018, 0.001, 1, 2.4);

    for (const [sx, xTag] of [[-1, 'l'], [1, 'r']]) {
      const arm = markNamedPart(makeMesh(`stand_cradle_${xTag}`, cradleGeo, matDarkWood));
      arm.position.set(sx * L.cradleX, 0, 0);
      animGroup.add(arm);

      const felt = makeMesh(`stand_cradle_felt_${xTag}`, feltPadGeo, matFelt, false);
      felt.position.set(sx * L.cradleX, (rearY + frontY) * 0.5 - 0.001, (rearZ + frontZ) * 0.5);
      felt.rotation.set(L.tiltRad, 0, 0);
      animGroup.add(felt);
    }
    cradleGeo.dispose(); feltPadGeo.dispose();

    const strutY = baseTopY + (rearY - baseTopY) * 0.52;
    const strutZ = rearZ - 0.002;
    makeStrutBetween('stand_rear_strut', [-L.cradleX, strutY, strutZ], [L.cradleX, strutY, strutZ], 0.0095, matBrass, {
      embed: 0.010, radialSeg: 10, parent: animGroup
    });

    const lampBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.56, 0.008, 0.012, 0.002, 1, 2.6));
    const lampBar = makeMesh('stand_reading_lamp', lampBarGeo, matLampStrip, false);
    lampBar.position.set(0, baseTopY + 0.005, L.plinthD * 0.5 - 0.022);
    animGroup.add(lampBar);
    lampBarGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.020, 0.008, 0.002, 1, 2.6));
    const plate = markNamedPart(makeMesh('stand_nameplate', plateGeo, matBrass));
    plate.position.set(0, L.footH + L.plinthH * 0.5, L.plinthD * 0.5 + 0.002);
    animGroup.add(plate);
    plateGeo.dispose();

    const matPlateDecal = makeCanvasDecal('mat_stand_nameplate_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3A2A14';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E0B254';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#F6E2B3';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BAMBOO DUPLEX NO.260', w * 0.5, h * 0.52, w - 24);
    }, { width: 256, height: 64, roughness: 0.30, metalness: 0.32 });
    mountSurfaceDecal('decal_stand_nameplate', plate, matPlateDecal, [0.165, 0.015], {
      face: '+z', surfaceOffset: 0.0025, parent: animGroup
    });

    const pencilLen = Math.min(0.32, L.plinthW * 0.42);
    const pencilY = baseTopY + L.rPencil;
    const pencilZ = L.plinthD * 0.5 - 0.044;
    const pencilBodyGeo = new THREE.CylinderGeometry(L.rPencil, L.rPencil, pencilLen, 6);
    const pencilBody = markNamedPart(makeMesh('drafting_pencil_body', pencilBodyGeo, matPencil));
    pencilBody.rotation.z = Math.PI * 0.5;
    pencilBody.position.set(0.02, pencilY, pencilZ);
    animGroup.add(pencilBody);
    pencilBodyGeo.dispose();

    const ferruleGeo = new THREE.CylinderGeometry(L.rPencil * 1.04, L.rPencil * 1.04, 0.022, 10);
    const ferrule = makeMesh('drafting_pencil_ferrule', ferruleGeo, matBrass);
    ferrule.rotation.z = Math.PI * 0.5;
    ferrule.position.set(0.02 - pencilLen * 0.5 - 0.010, pencilY, pencilZ);
    animGroup.add(ferrule);
    ferruleGeo.dispose();

    const eraserGeo = new THREE.CylinderGeometry(L.rPencil * 0.96, L.rPencil * 0.96, 0.016, 10);
    const eraser = makeMesh('drafting_pencil_eraser', eraserGeo, matHairline, false);
    eraser.rotation.z = Math.PI * 0.5;
    eraser.position.set(0.02 - pencilLen * 0.5 - 0.027, pencilY, pencilZ);
    animGroup.add(eraser);
    eraserGeo.dispose();

    const tipConeGeo = new THREE.ConeGeometry(L.rPencil * 0.96, 0.032, 8);
    const tipCone = makeMesh('drafting_pencil_tip', tipConeGeo, matBamboo);
    tipCone.rotation.z = -Math.PI * 0.5;
    tipCone.position.set(0.02 + pencilLen * 0.5 + 0.015, pencilY, pencilZ);
    animGroup.add(tipCone);
    tipConeGeo.dispose();

    const leadTipGeo = new THREE.ConeGeometry(L.rPencil * 0.34, 0.012, 8);
    const leadTip = makeMesh('drafting_pencil_lead', leadTipGeo, matDarkMetal, false);
    leadTip.rotation.z = -Math.PI * 0.5;
    leadTip.position.set(0.02 + pencilLen * 0.5 + 0.032, pencilY, pencilZ);
    animGroup.add(leadTip);
    leadTipGeo.dispose();
  } else {
    const padGeo = makeRoundedBox(0.036, L.padH, 0.036, 0.004, 1, 2.4);
    for (const [sx, xTag] of [[-1, 'l'], [1, 'r']]) {
      for (const [sz, zTag] of [[-1, 'u'], [1, 'd']]) {
        const pad = makeMesh(`desk_pad_${xTag}_${zTag}`, padGeo, matFelt);
        pad.position.set(sx * (L.halfLen - 0.042), L.padH * 0.5, sz * L.statorZ);
        animGroup.add(pad);
      }
    }
    padGeo.dispose();
  }

  addSocket('top_stack', cursorOffsetGrp, [0, L.ruleThick * 0.5 + L.faceThick + 0.014, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, hasDraftingStand ? L.footH + L.plinthH + 0.008 : 0.008, hasDraftingStand ? L.plinthD * 0.5 - 0.044 : L.halfW + 0.045], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_slide_rule_body',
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
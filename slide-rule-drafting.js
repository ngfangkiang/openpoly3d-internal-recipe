// Asset: slide_rule_drafting | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Duplex drafting slide rule with prismatic slide bar, glass hairline cursor, optional magnifier loupe & desk stand.

export const meta = {
  id: 'slide_rule_drafting',
  name: 'Drafting Slide Rule',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'prismatic_slide', 'precision_instrument', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'drafting', 'slide_rule', 'engineering', 'desk_prop', 'precision'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center above the main scale deck for small markers or reference cards',
    slot_1: 'Tracking socket mounted on the sliding glass cursor runner',
    interior_socket: 'Front desk dock slot alongside the rule for drafting styluses or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_mahogany',
      options: ['ivory_mahogany', 'yellow_aluminum', 'ebony_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ruleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.72,
      step: 0.02
    },
    hasDeskStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMagnifierLoupe: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    slideOffset: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: -1.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Ivory Mahogany',
      values: {
        colorway: 'ivory_mahogany',
        accentColor: '',
        ruleLength: 0.56,
        hasDeskStand: true,
        hasMagnifierLoupe: true,
        slideOffset: 0.15,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Pocket Field Rule',
      values: {
        colorway: 'yellow_aluminum',
        accentColor: '',
        ruleLength: 0.42,
        hasDeskStand: false,
        hasMagnifierLoupe: false,
        slideOffset: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Master Studio Duplex',
      values: {
        colorway: 'ebony_brass',
        accentColor: '',
        ruleLength: 0.72,
        hasDeskStand: true,
        hasMagnifierLoupe: true,
        slideOffset: 0.45,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Illuminated Rule',
      values: {
        colorway: 'ebony_brass',
        accentColor: '#00E5FF',
        ruleLength: 0.58,
        hasDeskStand: true,
        hasMagnifierLoupe: false,
        slideOffset: -0.35,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Flat Magnifier Rule',
      values: {
        colorway: 'yellow_aluminum',
        accentColor: '#FF9E2C',
        ruleLength: 0.52,
        hasDeskStand: false,
        hasMagnifierLoupe: true,
        slideOffset: 0.30,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'brass_drafting_compass',
    'architect_drafting_table',
    'mechanical_desk_lamp',
    'wooden_t_square_ruler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_mahogany', 'yellow_aluminum', 'ebony_brass'], 'ivory_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ruleLength = clamp(options.ruleLength, 0.42, 0.72, 0.56);
  const hasDeskStand = options.hasDeskStand !== undefined ? Boolean(options.hasDeskStand) : true;
  const hasMagnifierLoupe = options.hasMagnifierLoupe !== undefined ? Boolean(options.hasMagnifierLoupe) : true;
  const slideOffset = clamp(options.slideOffset, -1.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, ruleLength, hasDeskStand, hasMagnifierLoupe, slideOffset, nightMode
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
    ivory_mahogany: {
      laminate: '#F2EAD7',
      core: '#7A4326',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      rubber: '#2E333B',
      pencil: '#C93B4B',
      accent: '#E03B4B',
      scaleBg: '#F6F0E1',
      scaleInk: '#1F242B',
      scaleRed: '#C7343E'
    },
    yellow_aluminum: {
      laminate: '#E8C94A',
      core: '#4A525E',
      brass: '#B8C4D0',
      steel: '#3A414A',
      rubber: '#252930',
      pencil: '#2F6FD6',
      accent: '#00E5FF',
      scaleBg: '#EDD158',
      scaleInk: '#1A1E24',
      scaleRed: '#B82832'
    },
    ebony_brass: {
      laminate: '#EAE3D2',
      core: '#2E333B',
      brass: '#CFA04A',
      steel: '#8E99A8',
      rubber: '#1F2329',
      pencil: '#3B8C5A',
      accent: '#FF9E2C',
      scaleBg: '#F0E9D8',
      scaleInk: '#1B1F26',
      scaleRed: '#D4571C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_mahogany;
  const accentHex = resolveHex(accentColor, pal.accent);

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.4);
  const ruleLen = ruleLength;
  const railD = 0.042;
  const channelD = 0.046;
  const ruleW = railD * 2 + channelD;
  const railCenterZ = (channelD + railD) * 0.5;
  const ruleThick = 0.024;
  const lamThick = 0.006;
  const bedThick = 0.006;
  const slideThick = 0.013;
  const slideBarD = 0.040;
  const footH = 0.009;
  const standLiftH = 0.054;
  const baseLiftY = hasDeskStand ? standLiftH : footH;
  const ruleCenterY = baseLiftY + ruleThick * 0.5;
  const scaleTopY = baseLiftY + ruleThick + lamThick;
  const maxSlideTravel = ruleLen * 0.24;
  const maxCursorTravel = ruleLen * 0.34;
  const slidePosX = slideOffset * maxSlideTravel;
  const cursorPosX = clamp(-slideOffset * maxCursorTravel * 0.62 + 0.035, -maxCursorTravel, maxCursorTravel, 0.035);
  const cursorW = 0.096;
  const cursorBarH = 0.014;
  const cursorBarD = 0.016;
  const glassThick = 0.004;
  const glassCenterY = scaleTopY + 0.008;
  const rScrew = 0.0075;
  const rLens = 0.030;
  const rPencil = 0.007;

  const L = strictLayout({
    smooth, ruleLen, railD, channelD, ruleW, railCenterZ, ruleThick, lamThick,
    bedThick, slideThick, slideBarD, footH, standLiftH, baseLiftY, ruleCenterY,
    scaleTopY, maxSlideTravel, maxCursorTravel, slidePosX, cursorPosX,
    cursorW, cursorBarH, cursorBarD, glassThick, glassCenterY, rScrew, rLens, rPencil
  });

  const matLaminate = makeMat('mat_rule_laminate', 'primary_surface', {
    color: pal.laminate, roughness: 0.44, metalness: 0.04, weathering: 'subtle'
  });
  const matCore = makeMat('mat_rule_core', 'wood_natural', {
    color: pal.core, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_rule_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_rule_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_rule_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'rubber'
  });
  const matPencil = makeMat('mat_drafting_pencil', 'cloth_accent', {
    color: pal.pencil, roughness: 0.48, metalness: 0.04
  });
  const matGlass = makeMat('mat_cursor_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matHairline = makeMat('mat_cursor_hairline', 'emissive_core', {
    color: accentHex, roughness: 0.16, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_mahogany;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_rule_laminate) matByName.mat_rule_laminate.color.set(p.laminate);
    if (matByName.mat_rule_core) matByName.mat_rule_core.color.set(p.core);
    if (matByName.mat_rule_brass) matByName.mat_rule_brass.color.set(p.brass);
    if (matByName.mat_rule_steel) matByName.mat_rule_steel.color.set(p.steel);
    if (matByName.mat_rule_rubber) matByName.mat_rule_rubber.color.set(p.rubber);
    if (matByName.mat_drafting_pencil) matByName.mat_drafting_pencil.color.set(p.pencil);
    if (matByName.mat_cursor_hairline) {
      matByName.mat_cursor_hairline.color.set(aHex);
      setDayEmissive(matByName.mat_cursor_hairline, aHex, 0.22);
      setNightEmissive(matByName.mat_cursor_hairline, aHex, 1.45);
    }
  });

  // Helper to paint crisp logarithmic scale ticks on 512x128 canvas decals
  const drawLogScale = (ctx2d, w, h, labelLeft, labelRight, ticksOnBottom, inverted) => {
    ctx2d.fillStyle = pal.scaleBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.scaleInk;
    ctx2d.lineWidth = 2;
    const marginX = 34;
    const usableW = w - marginX * 2;
    const baseY = ticksOnBottom ? h - 10 : 10;
    const dirY = ticksOnBottom ? -1 : 1;

    ctx2d.beginPath();
    ctx2d.moveTo(marginX, baseY);
    ctx2d.lineTo(w - marginX, baseY);
    ctx2d.stroke();

    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = inverted ? pal.scaleRed : pal.scaleInk;
    ctx2d.fillText(labelLeft, 18, h * 0.56, 28);
    ctx2d.fillStyle = pal.scaleInk;
    ctx2d.fillText(labelRight, w - 18, h * 0.56, 28);

    for (let n = 1; n <= 10; n++) {
      const logPos = Math.log10(n);
      const u = inverted ? 1.0 - logPos : logPos;
      const x = marginX + u * usableW;
      ctx2d.strokeStyle = inverted ? pal.scaleRed : pal.scaleInk;
      ctx2d.lineWidth = 2.6;
      ctx2d.beginPath();
      ctx2d.moveTo(x, baseY);
      ctx2d.lineTo(x, baseY + dirY * 42);
      ctx2d.stroke();

      ctx2d.font = 'bold 21px sans-serif';
      ctx2d.fillStyle = inverted ? pal.scaleRed : pal.scaleInk;
      ctx2d.fillText(String(n === 10 ? 1 : n), x, ticksOnBottom ? baseY - 48 : baseY + 66, 28);

      if (n < 10) {
        const subSteps = n < 3 ? 10 : 5;
        for (let s = 1; s < subSteps; s++) {
          const val = n + s / subSteps;
          const su = inverted ? 1.0 - Math.log10(val) : Math.log10(val);
          const sx = marginX + su * usableW;
          const isMid = subSteps === 10 && s === 5;
          ctx2d.lineWidth = isMid ? 2.0 : 1.3;
          ctx2d.beginPath();
          ctx2d.moveTo(sx, baseY);
          ctx2d.lineTo(sx, baseY + dirY * (isMid ? 30 : 20));
          ctx2d.stroke();
        }
      }
    }

    const piU = inverted ? 1.0 - Math.log10(Math.PI) : Math.log10(Math.PI);
    const piX = marginX + piU * usableW;
    ctx2d.strokeStyle = pal.scaleRed;
    ctx2d.lineWidth = 2.4;
    ctx2d.beginPath();
    ctx2d.moveTo(piX, baseY);
    ctx2d.lineTo(piX, baseY + dirY * 48);
    ctx2d.stroke();
    ctx2d.font = 'bold 18px serif';
    ctx2d.fillStyle = pal.scaleRed;
    ctx2d.fillText('π', piX, ticksOnBottom ? 24 : h - 14, 24);
  };

  // ---- Primary: Upper & Lower Stator Stock Rails + Laminates + Recessed Bed ----
  const railGeo = makeRoundedBox(L.ruleLen, L.ruleThick, L.railD, 0.005, 2, L.smooth);
  const lamGeo = makeRoundedBox(L.ruleLen - 0.024, L.lamThick, L.railD - 0.007, 0.0022, 1, 2.5);
  const guideStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ruleLen - 0.020, 0.005, 0.004, 0.001, 1, 2.8));

  const statorTopRail = markNamedPart(makeMesh('stator_rail_top', railGeo, matCore));
  statorTopRail.position.set(0, L.ruleCenterY, -L.railCenterZ);
  animGroup.add(statorTopRail);

  const statorBotRail = markNamedPart(makeMesh('stator_rail_bot', railGeo, matCore));
  statorBotRail.position.set(0, L.ruleCenterY, L.railCenterZ);
  animGroup.add(statorBotRail);

  const lamTopMesh = markNamedPart(makeMesh('laminate_scale_top', lamGeo, matLaminate));
  lamTopMesh.position.set(0, L.baseLiftY + L.ruleThick + L.lamThick * 0.5, -L.railCenterZ);
  animGroup.add(lamTopMesh);

  const lamBotMesh = markNamedPart(makeMesh('laminate_scale_bot', lamGeo, matLaminate));
  lamBotMesh.position.set(0, L.baseLiftY + L.ruleThick + L.lamThick * 0.5, L.railCenterZ);
  animGroup.add(lamBotMesh);

  for (const [gTag, gz] of [['top', -(L.channelD * 0.5 - 0.001)], ['bot', L.channelD * 0.5 - 0.001]]) {
    const strip = makeMesh(`guide_strip_${gTag}`, guideStripGeo, matBrass);
    strip.position.set(0, L.baseLiftY + L.bedThick + 0.004, gz);
    animGroup.add(strip);
  }
  railGeo.dispose(); lamGeo.dispose(); guideStripGeo.dispose();

  const bedGeo = makeRoundedBox(L.ruleLen - 0.010, L.bedThick, L.channelD + 0.018, 0.002, 1, 2.4);
  const bedMesh = markNamedPart(makeMesh('stator_channel_bed', bedGeo, matCore));
  bedMesh.position.set(0, L.baseLiftY + L.bedThick * 0.5, 0);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  // Scale Decals on Upper & Lower Fixed Stator Laminates
  const matTopScaleDecal = makeCanvasDecal('mat_scale_top_decal', (ctx2d, w, h) => {
    drawLogScale(ctx2d, w, h, 'A', 'K', true, false);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.04 });

  const matBotScaleDecal = makeCanvasDecal('mat_scale_bot_decal', (ctx2d, w, h) => {
    drawLogScale(ctx2d, w, h, 'D', 'L', false, false);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.04 });

  mountSurfaceDecal('decal_scale_top', lamTopMesh, matTopScaleDecal, [L.ruleLen - 0.056, L.railD - 0.011], {
    face: '+y',
    surfaceOffset: 0.0025,
    parent: animGroup
  });
  mountSurfaceDecal('decal_scale_bot', lamBotMesh, matBotScaleDecal, [L.ruleLen - 0.056, L.railD - 0.011], {
    face: '+y',
    surfaceOffset: 0.0025,
    parent: animGroup
  });

  // Back-3/4 Manufacturer Spec Plaque on Rear Stator Face (-Z)
  const matRearPlaque = makeCanvasDecal('mat_rear_spec_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2EAD7';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('POLY-LOG DUPLEX 100', w * 0.5, h * 0.62, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.42 });

  mountSurfaceDecal('decal_rear_plaque', statorTopRail, matRearPlaque, [0.14, 0.015], {
    face: '-z',
    surfaceOffset: 0.0025,
    parent: animGroup
  });

  // ---- Secondary: Precision Brass Tension End-Braces + Knurled Screws + Corner Feet ----
  const braceW = 0.028;
  const braceH = L.ruleThick + 0.008;
  const braceD = L.ruleW + 0.010;
  const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(braceW, braceH, braceD, 0.0045, 2, 2.5));
  const screwGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rScrew * 0.72, 0],
    [L.rScrew * 0.72, 0.004],
    [L.rScrew, 0.0045],
    [L.rScrew, 0.0095],
    [L.rScrew * 0.80, 0.011],
    [0, 0.011]
  ], 14));
  const footGeo = makeRoundedBox(0.022, L.footH, 0.022, 0.003, 1, 2.4);

  for (const [sx, sTag] of [[-1, 'l'], [1, 'r']]) {
    const bx = sx * (L.ruleLen * 0.5 - braceW * 0.34);
    const brace = markNamedPart(makeMesh(`end_brace_${sTag}`, braceGeo, matBrass));
    brace.position.set(bx, L.ruleCenterY + 0.001, 0);
    animGroup.add(brace);

    for (const [sz, zTag] of [[-1, 't'], [1, 'b']]) {
      const screw = makeMesh(`brace_screw_${sTag}_${zTag}`, screwGeo, matSteel);
      screw.position.set(bx, L.baseLiftY + L.ruleThick + 0.002, sz * L.railCenterZ);
      animGroup.add(screw);

      if (!hasDeskStand) {
        const foot = makeMesh(`corner_foot_${sTag}_${zTag}`, footGeo, matRubber);
        foot.position.set(bx, L.footH * 0.5, sz * L.railCenterZ);
        animGroup.add(foot);
      }
    }
  }
  braceGeo.dispose(); screwGeo.dispose(); footGeo.dispose();

  // ---- Articulated Joint 1: Prismatic Central Slide Bar (slide_bar_pivot) ----
  const slideBarPivot = markNamedPart(mountPivotAtLocal('slide_bar_pivot', animGroup, [0, L.baseLiftY + L.bedThick + 0.005, 0], {
    role: 'rule_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['x'],
    slideAxis: [1, 0, 0],
    limitsMeters: { x: [-L.maxSlideTravel, L.maxSlideTravel] },
    defaultOpenRatio: (slideOffset + 1.0) * 0.5
  }));
  const slideBarOffset = makeOffsetGroup(slideBarPivot, 'slide_bar_offset', { pos: [L.slidePosX, 0, 0] });

  const slideCoreGeo = makeRoundedBox(L.ruleLen + 0.012, L.slideThick, L.slideBarD, 0.003, 2, L.smooth);
  const slideCoreMesh = markNamedPart(makeMesh('slide_bar_core', slideCoreGeo, matCore));
  slideCoreMesh.position.set(0, L.slideThick * 0.5, 0);
  slideBarOffset.add(slideCoreMesh);
  slideCoreGeo.dispose();

  const slideLamGeo = makeRoundedBox(L.ruleLen - 0.014, L.lamThick, L.slideBarD - 0.006, 0.002, 1, 2.5);
  const slideLamMesh = markNamedPart(makeMesh('slide_bar_laminate', slideLamGeo, matLaminate));
  slideLamMesh.position.set(0, L.slideThick + L.lamThick * 0.5, 0);
  slideBarOffset.add(slideLamMesh);
  slideLamGeo.dispose();

  const matSlideScaleDecal = makeCanvasDecal('mat_scale_slide_decal', (ctx2d, w, h) => {
    drawLogScale(ctx2d, w, h, 'CI', 'C', true, true);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.04 });

  mountSurfaceDecal('decal_scale_slide', slideLamMesh, matSlideScaleDecal, [L.ruleLen - 0.048, L.slideBarD - 0.010], {
    face: '+y',
    surfaceOffset: 0.0025,
    parent: slideBarOffset
  });

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, L.slideThick + 0.005, L.slideBarD * 0.72, 0.0035, 2, 2.6));
  for (const [sx, sTag] of [[-1, 'l'], [1, 'r']]) {
    const tab = makeMesh(`slide_pull_tab_${sTag}`, tabGeo, matBrass);
    tab.position.set(sx * (L.ruleLen * 0.5 + 0.009), L.slideThick * 0.5 + 0.001, 0);
    slideBarOffset.add(tab);
  }
  tabGeo.dispose();

  // ---- Articulated Joint 2: Prismatic Glass Hairline Cursor (cursor_runner_pivot) ----
  const cursorPivot = markNamedPart(mountPivotAtLocal('cursor_runner_pivot', animGroup, [0, L.scaleTopY, 0], {
    role: 'cursor_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['x'],
    slideAxis: [1, 0, 0],
    limitsMeters: { x: [-L.maxCursorTravel, L.maxCursorTravel] },
    defaultOpenRatio: 0.5
  }));
  const cursorOffset = makeOffsetGroup(cursorPivot, 'cursor_runner_offset', { pos: [L.cursorPosX, 0, 0] });

  const cBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cursorW, L.cursorBarH, L.cursorBarD, 0.003, 2, 2.5));
  const cShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cursorW * 0.88, 0.016, 0.009, 0.0022, 1, 2.6));
  const cScrewGeo = makeLatheProfile([
    [0, 0],
    [0.0042, 0],
    [0.0042, 0.005],
    [0.0028, 0.0065],
    [0, 0.0065]
  ], 10);

  const cursorBarZ = L.ruleW * 0.5 + L.cursorBarD * 0.25;
  for (const [sz, zTag] of [[-1, 'top'], [1, 'bot']]) {
    const cBar = markNamedPart(makeMesh(`cursor_bar_${zTag}`, cBarGeo, matBrass));
    cBar.position.set(0, L.cursorBarH * 0.5 + 0.004, sz * cursorBarZ);
    cursorOffset.add(cBar);

    const cShoe = makeMesh(`cursor_shoe_${zTag}`, cShoeGeo, matSteel);
    cShoe.position.set(0, -0.003, sz * (L.ruleW * 0.5 + 0.0055));
    cursorOffset.add(cShoe);

    for (const [sx, xTag] of [[-1, 'l'], [1, 'r']]) {
      const cs = makeMesh(`cursor_screw_${zTag}_${xTag}`, cScrewGeo, matSteel);
      cs.position.set(sx * (L.cursorW * 0.36), L.cursorBarH + 0.003, sz * cursorBarZ);
      cursorOffset.add(cs);
    }
  }
  cBarGeo.dispose(); cShoeGeo.dispose(); cScrewGeo.dispose();

  const glassW = L.cursorW - 0.006;
  const glassD = L.ruleW + 0.006;
  const glassGeo = makeRoundedBox(glassW, L.glassThick, glassD, 0.0015, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('cursor_glass_window', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.glassCenterY - L.scaleTopY, 0);
  cursorOffset.add(glassMesh);
  glassGeo.dispose();

  // Hairline Indicator Rod & Front Index Jewel (localized <= 10% emissive accent)
  const hairlineGeo = makeRoundedBox(0.0028, 0.0024, L.ruleW + 0.002, 0.0008, 1, 2.2);
  const hairlineMesh = markNamedPart(makeMesh('cursor_hairline', hairlineGeo, matHairline, false));
  hairlineMesh.position.set(0, L.glassCenterY - L.scaleTopY + L.glassThick * 0.5 + 0.001, 0);
  cursorOffset.add(hairlineMesh);
  hairlineGeo.dispose();

  const pipGeo = makeRoundedBox(0.012, 0.006, 0.008, 0.002, 1, 2.4);
  const indexPip = makeMesh('cursor_index_pip', pipGeo, matHairline, false);
  indexPip.position.set(0, L.cursorBarH * 0.5 + 0.005, cursorBarZ + L.cursorBarD * 0.5 + 0.001);
  cursorOffset.add(indexPip);
  pipGeo.dispose();

  // ---- Optional Structure 1: Optical Brass Magnifier Loupe on Cursor ----
  if (hasMagnifierLoupe) {
    const loupeY = L.glassCenterY - L.scaleTopY + 0.028;
    const bezelGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rLens, 0.0046, 10, 24));
    const loupeBezel = markNamedPart(makeMesh('magnifier_loupe_bezel', bezelGeo, matBrass));
    loupeBezel.rotation.x = Math.PI * 0.5;
    loupeBezel.position.set(0, loupeY, 0);
    cursorOffset.add(loupeBezel);
    bezelGeo.dispose();

    const lensGeo = makeLatheProfile([
      [0, -0.0025],
      [L.rLens * 0.88, -0.001],
      [L.rLens * 0.94, 0.0],
      [L.rLens * 0.88, 0.003],
      [L.rLens * 0.55, 0.006],
      [0, 0.0075]
    ], 20);
    const loupeLens = makeMesh('magnifier_loupe_lens', lensGeo, matGlass, false);
    loupeLens.position.set(0, loupeY, 0);
    cursorOffset.add(loupeLens);
    lensGeo.dispose();

    for (const [sz, zTag] of [[-1, 'top'], [1, 'bot']]) {
      makeStrutBetween(
        `magnifier_strut_${zTag}`,
        [0, L.cursorBarH + 0.002, sz * cursorBarZ],
        [0, loupeY, sz * (L.rLens - 0.001)],
        [0.0032, 0.0028],
        matBrass,
        { embed: 0.004, radialSeg: 8, parent: cursorOffset }
      );
    }
  }

  // ---- Optional Structure 2: Sculpted Walnut & Brass Drafting Desk Stand + Pencil ----
  if (hasDeskStand) {
    const cradlePts = [
      [-L.ruleW * 0.56, 0],
      [L.ruleW * 0.72, 0],
      [L.ruleW * 0.66, L.standLiftH * 0.42],
      [L.ruleW * 0.46, L.standLiftH * 0.42],
      [L.ruleW * 0.42, L.standLiftH + 0.004],
      [-L.ruleW * 0.46, L.standLiftH + 0.004],
      [-L.ruleW * 0.56, L.standLiftH * 0.55]
    ];
    const cradleGeo = makeBeveledExtrude(cradlePts, 0.026, 0.0035, {
      axis: 'x',
      cornerRadius: 0.005,
      bevelSegments: 2
    });
    const padGeo = makeRoundedBox(0.028, 0.006, L.ruleW * 1.24, 0.002, 1, 2.4);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030, 0.007, L.ruleW * 0.90, 0.002, 1, 2.6));
    const standX = L.ruleLen * 0.34;

    for (const [sx, sTag] of [[-1, 'l'], [1, 'r']]) {
      const cx = sx * standX;
      const cradle = markNamedPart(makeMesh(`desk_stand_cradle_${sTag}`, cradleGeo, matCore));
      cradle.position.set(cx, 0.005, 0);
      animGroup.add(cradle);

      const pad = makeMesh(`desk_stand_pad_${sTag}`, padGeo, matRubber);
      pad.position.set(cx, 0.003, L.ruleW * 0.08);
      animGroup.add(pad);

      const cap = makeMesh(`desk_stand_cap_${sTag}`, capGeo, matBrass);
      cap.position.set(cx, L.standLiftH - 0.001, 0);
      animGroup.add(cap);
    }
    cradleGeo.dispose(); padGeo.dispose(); capGeo.dispose();

    makeStrutBetween(
      'desk_stand_tie_bar',
      [-standX, L.standLiftH * 0.34, -L.ruleW * 0.16],
      [standX, L.standLiftH * 0.34, -L.ruleW * 0.16],
      0.006,
      matBrass,
      { embed: 0.010, radialSeg: 10, parent: animGroup }
    );

    // Sculpted Drafting Lead-Holder Pencil resting cleanly on the front cradle ledges
    const pencilLen = L.ruleLen * 0.62;
    const pencilY = 0.005 + L.standLiftH * 0.42 + L.rPencil;
    const pencilZ = L.ruleW * 0.57;

    const pBodyGeo = new THREE.CylinderGeometry(L.rPencil, L.rPencil, pencilLen * 0.72, 6);
    const pBody = markNamedPart(makeMesh('drafting_pencil_body', pBodyGeo, matPencil));
    pBody.rotation.z = -Math.PI * 0.5;
    pBody.position.set(-pencilLen * 0.06, pencilY, pencilZ);
    animGroup.add(pBody);
    pBodyGeo.dispose();

    const pGripGeo = makeLatheProfile([
      [0, 0],
      [L.rPencil * 1.06, 0],
      [L.rPencil * 1.06, pencilLen * 0.16],
      [L.rPencil * 0.96, pencilLen * 0.18],
      [L.rPencil * 0.36, pencilLen * 0.28],
      [L.rPencil * 0.12, pencilLen * 0.32],
      [0, pencilLen * 0.33]
    ], 12);
    const pGrip = makeMesh('drafting_pencil_cone', pGripGeo, matBrass);
    pGrip.rotation.z = -Math.PI * 0.5;
    pGrip.position.set(pencilLen * 0.29, pencilY, pencilZ);
    animGroup.add(pGrip);
    pGripGeo.dispose();

    const pCapGeo = makeLatheProfile([
      [0, 0],
      [L.rPencil * 0.95, 0],
      [L.rPencil * 0.95, 0.024],
      [L.rPencil * 0.72, 0.028],
      [0, 0.028]
    ], 10);
    const pCap = makeMesh('drafting_pencil_cap', pCapGeo, matSteel);
    pCap.rotation.z = Math.PI * 0.5;
    pCap.position.set(-pencilLen * 0.41, pencilY, pencilZ);
    animGroup.add(pCap);
    pCapGeo.dispose();
  }

  // ---- Standard Hardware Sockets & Analytical Collider ----
  addSocket('top_stack', animGroup, [0, L.scaleTopY + 0.018, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', cursorOffset, [0, L.glassCenterY - L.scaleTopY + 0.012, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.baseLiftY + 0.012, L.ruleW * 0.5 + 0.024], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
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
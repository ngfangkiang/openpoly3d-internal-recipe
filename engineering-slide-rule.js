// Asset: engineering_slide_rule | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (dual prismatic_slide)

export const meta = {
  id: 'engineering_slide_rule',
  name: 'Engineering Slide Rule',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'interactive_mechanism', 'prismatic_slide', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'slide_rule', 'calculator', 'drafting', 'engineering', 'vintage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the slide rule assembly for small drafting tools or pickups',
    slot_1: 'Glass cursor upper bezel mount for a magnifying loupe or status indicator VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_mahogany',
      options: ['ivory_mahogany', 'aluminum_aerospace', 'brass_steampunk']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ruleLength: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.80,
      max: 1.32,
      step: 0.04
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    slideOffset: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: -0.50,
      max: 0.50,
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mahogany Duplex Rule',
      values: { colorway: 'ivory_mahogany', accentColor: '', ruleLength: 1.04, hasDisplayStand: true, slideOffset: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Aero Rule',
      values: { colorway: 'aluminum_aerospace', accentColor: '', ruleLength: 0.80, hasDisplayStand: false, slideOffset: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master Brass Desk Rule',
      values: { colorway: 'brass_steampunk', accentColor: '', ruleLength: 1.32, hasDisplayStand: true, slideOffset: 0.45, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Backlit Aerospace Rule',
      values: { colorway: 'aluminum_aerospace', accentColor: '#00E5FF', ruleLength: 1.08, hasDisplayStand: true, slideOffset: -0.30, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Flat Field Brass Rule',
      values: { colorway: 'brass_steampunk', accentColor: '#FF9E2C', ruleLength: 1.16, hasDisplayStand: false, slideOffset: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_drafting_compass',
    'mechanical_curta_calculator',
    'wooden_t_square_ruler',
    'vintage_desk_drafting_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_mahogany', 'aluminum_aerospace', 'brass_steampunk'], 'ivory_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ruleLength = clamp(options.ruleLength, 0.80, 1.32, 1.04);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const slideOffset = clamp(options.slideOffset, -0.50, 0.50, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, ruleLength, hasDisplayStand, slideOffset, nightMode, scale: scaleVal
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
      wood: '#6E4226',
      plinth: '#54321C',
      facing: '#F6EFE0',
      metal: '#D4A24C',
      trim: '#3D352E',
      glass: '#C6EBFF',
      hairline: '#E63946',
      ink: '#1E242B',
      inkAccent: '#B82936'
    },
    aluminum_aerospace: {
      wood: '#3E4652',
      plinth: '#2E343E',
      facing: '#E6ECF2',
      metal: '#B8C4D0',
      trim: '#2A303A',
      glass: '#9EE4FF',
      hairline: '#00C8F0',
      ink: '#182028',
      inkAccent: '#007EA8'
    },
    brass_steampunk: {
      wood: '#56341E',
      plinth: '#402514',
      facing: '#EFE1C0',
      metal: '#E2AC3E',
      trim: '#3A383C',
      glass: '#FFE5B4',
      hairline: '#FF8C24',
      ink: '#241B12',
      inkAccent: '#A63A14'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_mahogany;
  const hairlineHex = resolveHex(accentColor, pal.hairline);

  const S = scaleVal;
  const ruleW = ruleLength * S;
  const barH = 0.036 * S;
  const statorBarD = 0.064 * S;
  const slideD = 0.072 * S;
  const totalD = statorBarD * 2 + slideD;
  const zUpper = -(slideD * 0.5 + statorBarD * 0.5);
  const zLower = +(slideD * 0.5 + statorBarD * 0.5);
  const faceH = 0.008 * S;
  const braceW = 0.044 * S;
  const faceSpanW = ruleW - braceW * 2 - 0.012 * S;
  const maxSlideTravel = ruleW * 0.34;
  const cursorW = 0.138 * S;
  const cursorD = totalD + 0.022 * S;
  const maxCursorTravel = ruleW * 0.25;
  const cursorPreviewX = clamp(-slideOffset * maxCursorTravel * 0.42 + 0.06 * S, -maxCursorTravel * 0.72, maxCursorTravel * 0.72, 0.04 * S);
  const plinthH = 0.038 * S;
  const plinthW = ruleW * 0.82;
  const plinthD = 0.26 * S;
  const cradleX = ruleW * 0.32;
  const tiltRad = hasDisplayStand ? 0.34 : 0.0;
  const footH = 0.016 * S;
  const ruleCenterY = hasDisplayStand ? (plinthH + 0.090 * S) : (footH + barH * 0.5);
  const rScrew = 0.0065 * S;
  const rFoot = 0.016 * S;
  const rStylus = 0.0075 * S;
  const smooth = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, ruleW, barH, statorBarD, slideD, totalD, zUpper, zLower, faceH, braceW,
    faceSpanW, maxSlideTravel, cursorW, cursorD, maxCursorTravel, cursorPreviewX,
    plinthH, plinthW, plinthD, cradleX, tiltRad, footH, ruleCenterY,
    rScrew, rFoot, rStylus, smooth
  });

  const matWood = makeMat('mat_rule_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matPlinth = makeMat('mat_rule_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matFacing = makeMat('mat_rule_facing', 'primary_surface', {
    color: pal.facing, roughness: 0.44, metalness: 0.04
  });
  const matMetal = makeMat('mat_rule_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matTrim = makeMat('mat_rule_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.80,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_cursor_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matHairline = makeMat('mat_cursor_hairline', 'emissive_core', {
    color: hairlineHex, roughness: 0.16, metalness: 0.18,
    emissive: hairlineHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: hairlineHex, dayEmissiveIntensity: 0.16,
    nightEmissive: hairlineHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLamp = makeMat('mat_cursor_lamp', 'emissive_core', {
    color: '#FFF4DC', roughness: 0.14, metalness: 0.10,
    emissive: hairlineHex, emissiveIntensity: nightMode ? 1.35 : 0.04,
    dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.04,
    nightEmissive: hairlineHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_mahogany;
    const hHex = rHex(applied.accentColor, p.hairline);
    if (matByName.mat_rule_wood) matByName.mat_rule_wood.color.set(p.wood);
    if (matByName.mat_rule_plinth) matByName.mat_rule_plinth.color.set(p.plinth);
    if (matByName.mat_rule_facing) matByName.mat_rule_facing.color.set(p.facing);
    if (matByName.mat_rule_metal) matByName.mat_rule_metal.color.set(p.metal);
    if (matByName.mat_rule_trim) matByName.mat_rule_trim.color.set(p.trim);
    if (matByName.mat_cursor_glass) matByName.mat_cursor_glass.color.set(p.glass);
    if (matByName.mat_cursor_hairline) {
      matByName.mat_cursor_hairline.color.set(hHex);
      setDayEmissive(matByName.mat_cursor_hairline, hHex, 0.16);
      setNightEmissive(matByName.mat_cursor_hairline, hHex, 1.45);
    }
    if (matByName.mat_cursor_lamp) {
      setDayEmissive(matByName.mat_cursor_lamp, '#FFF4DC', 0.04);
      setNightEmissive(matByName.mat_cursor_lamp, hHex, 1.35);
    }
  });

  const drawLogScale = (ctx2d, w, h, topLabel, botLabel, isInverted) => {
    ctx2d.fillStyle = pal.facing;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);

    const padX = 46;
    const spanX = w - padX * 2;
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText(topLabel, 10, 28, 34);
    ctx2d.fillStyle = isInverted ? pal.inkAccent : pal.ink;
    ctx2d.fillText(botLabel, 10, h - 14, 34);

    for (let i = 1; i <= 10; i++) {
      const logPos = Math.log10(i);
      const x = padX + (isInverted ? (1 - logPos) : logPos) * spanX;
      ctx2d.strokeStyle = pal.ink;
      ctx2d.lineWidth = 2.4;
      ctx2d.beginPath();
      ctx2d.moveTo(x, 6);
      ctx2d.lineTo(x, 34);
      ctx2d.moveTo(x, h - 6);
      ctx2d.lineTo(x, h - 34);
      ctx2d.stroke();

      ctx2d.fillStyle = isInverted ? pal.inkAccent : pal.ink;
      ctx2d.font = 'bold 18px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(String(i === 10 ? 1 : i), x, h * 0.56, 22);

      if (i < 10) {
        const subSteps = i < 4 ? 10 : 5;
        for (let s = 1; s < subSteps; s++) {
          const val = i + s / subSteps;
          const sx = padX + (isInverted ? (1 - Math.log10(val)) : Math.log10(val)) * spanX;
          const tickH = s === Math.floor(subSteps / 2) ? 20 : 12;
          ctx2d.lineWidth = 1.2;
          ctx2d.beginPath();
          ctx2d.moveTo(sx, 6);
          ctx2d.lineTo(sx, 6 + tickH);
          ctx2d.moveTo(sx, h - 6);
          ctx2d.lineTo(sx, h - 6 - tickH);
          ctx2d.stroke();
        }
      }
    }

    const piX = padX + Math.log10(Math.PI) * spanX;
    ctx2d.strokeStyle = pal.inkAccent;
    ctx2d.lineWidth = 2.2;
    ctx2d.beginPath();
    ctx2d.moveTo(piX, 6);
    ctx2d.lineTo(piX, 38);
    ctx2d.stroke();
  };

  const matDecalUpper = makeCanvasDecal('mat_scale_upper', (ctx2d, w, h) => {
    drawLogScale(ctx2d, w, h, 'K', 'A', false);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.04, transparent: false });

  const matDecalSlide = makeCanvasDecal('mat_scale_slide', (ctx2d, w, h) => {
    drawLogScale(ctx2d, w, h, 'B', 'CI', true);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.04, transparent: false });

  const matDecalLower = makeCanvasDecal('mat_scale_lower', (ctx2d, w, h) => {
    drawLogScale(ctx2d, w, h, 'D', 'L', false);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.04, transparent: false });

  const matDecalBack = makeCanvasDecal('mat_scale_back', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.facing;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DUPLEX LOG-LOG TRIGONOMETRIC TABLE  ·  S  ·  T  ·  ST', w * 0.5, 36, w - 40);
    ctx2d.strokeStyle = pal.inkAccent;
    ctx2d.lineWidth = 1.6;
    ctx2d.beginPath();
    ctx2d.moveTo(20, 48);
    ctx2d.lineTo(w - 20, 48);
    ctx2d.stroke();
    ctx2d.font = '15px monospace';
    ctx2d.fillText('PI = 3.1416   E = 2.7183   1 IN = 25.4 MM   1 HP = 745.7 W', w * 0.5, 80, w - 40);
    ctx2d.fillText('SIN(30) = 0.500   COS(60) = 0.500   TAN(45) = 1.000', w * 0.5, 108, w - 40);
  }, { width: 512, height: 128, roughness: 0.46, metalness: 0.04, transparent: false });

  const ruleTiltFrame = makeGroup('rule_tilt_frame');
  ruleTiltFrame.position.set(0, L.ruleCenterY, hasDisplayStand ? -0.010 * S : 0);
  ruleTiltFrame.rotation.set(L.tiltRad, 0, 0);
  animGroup.add(ruleTiltFrame);

  const statorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ruleW, L.barH, L.statorBarD, 0.006 * S, 2, L.smooth));
  const statorUpper = markNamedPart(makeMesh('stator_upper_bar', statorGeo, matWood));
  statorUpper.position.set(0, 0, L.zUpper);
  ruleTiltFrame.add(statorUpper);

  const statorLower = markNamedPart(makeMesh('stator_lower_bar', statorGeo, matWood));
  statorLower.position.set(0, 0, L.zLower);
  ruleTiltFrame.add(statorLower);
  statorGeo.dispose();

  const statorFaceGeo = makeRoundedBox(L.faceSpanW, L.faceH, L.statorBarD - 0.008 * S, 0.002 * S, 1, 2.4);
  const statorUpperFace = markNamedPart(makeMesh('stator_upper_face', statorFaceGeo, matFacing));
  statorUpperFace.position.set(0, L.barH * 0.5 + L.faceH * 0.5 - 0.002 * S, L.zUpper);
  ruleTiltFrame.add(statorUpperFace);

  const statorLowerFace = markNamedPart(makeMesh('stator_lower_face', statorFaceGeo, matFacing));
  statorLowerFace.position.set(0, L.barH * 0.5 + L.faceH * 0.5 - 0.002 * S, L.zLower);
  ruleTiltFrame.add(statorLowerFace);

  const statorBackUpperFace = makeMesh('stator_back_upper_face', statorFaceGeo, matFacing);
  statorBackUpperFace.position.set(0, -(L.barH * 0.5 + L.faceH * 0.5 - 0.002 * S), L.zUpper);
  ruleTiltFrame.add(statorBackUpperFace);

  const statorBackLowerFace = makeMesh('stator_back_lower_face', statorFaceGeo, matFacing);
  statorBackLowerFace.position.set(0, -(L.barH * 0.5 + L.faceH * 0.5 - 0.002 * S), L.zLower);
  ruleTiltFrame.add(statorBackLowerFace);
  statorFaceGeo.dispose();

  mountSurfaceDecal('decal_scale_upper', statorUpperFace, matDecalUpper, [L.faceSpanW * 0.96, (L.statorBarD - 0.012 * S) * 0.92], {
    face: '+y', surfaceOffset: 0.0035 * S, parent: ruleTiltFrame
  });
  mountSurfaceDecal('decal_scale_lower', statorLowerFace, matDecalLower, [L.faceSpanW * 0.96, (L.statorBarD - 0.012 * S) * 0.92], {
    face: '+y', surfaceOffset: 0.0035 * S, parent: ruleTiltFrame
  });
  mountSurfaceDecal('decal_scale_back_u', statorBackUpperFace, matDecalBack, [L.faceSpanW * 0.94, (L.statorBarD - 0.014 * S) * 0.88], {
    face: '-y', surfaceOffset: 0.0035 * S, parent: ruleTiltFrame
  });

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.faceSpanW, 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.6));
  for (const [rTag, rz] of [['outer_u', L.zUpper - L.statorBarD * 0.5 - 0.002 * S], ['outer_l', L.zLower + L.statorBarD * 0.5 + 0.002 * S]]) {
    const rail = makeMesh(`stator_track_rail_${rTag}`, railGeo, matTrim);
    rail.position.set(0, 0, rz);
    ruleTiltFrame.add(rail);
  }
  railGeo.dispose();

  const braceCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.braceW, L.barH + 0.018 * S, L.statorBarD + 0.012 * S, 0.005 * S, 2, 2.6));
  const braceBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.braceW - 0.006 * S, 0.009 * S, L.totalD + 0.012 * S, 0.003 * S, 1, 2.5));
  const screwGeo = makeLatheProfile([
    [0, 0], [L.rScrew, 0], [L.rScrew, 0.003 * S], [L.rScrew * 0.65, 0.0055 * S], [0, 0.006 * S]
  ], 10);

  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const bx = sx * (L.ruleW * 0.5 - L.braceW * 0.5 + 0.003 * S);
    const capU = markNamedPart(makeMesh(`end_brace_${sideTag}_u`, braceCapGeo, matMetal));
    capU.position.set(bx, 0, L.zUpper);
    ruleTiltFrame.add(capU);

    const capL = makeMesh(`end_brace_${sideTag}_l`, braceCapGeo, matMetal);
    capL.position.set(bx, 0, L.zLower);
    ruleTiltFrame.add(capL);

    const bridgeTop = makeMesh(`end_brace_${sideTag}_bridge_top`, braceBridgeGeo, matMetal);
    bridgeTop.position.set(bx, L.barH * 0.5 + 0.012 * S, 0);
    ruleTiltFrame.add(bridgeTop);

    const bridgeBot = makeMesh(`end_brace_${sideTag}_bridge_bot`, braceBridgeGeo, matMetal);
    bridgeBot.position.set(bx, -(L.barH * 0.5 + 0.012 * S), 0);
    ruleTiltFrame.add(bridgeBot);

    for (const [zTag, sz] of [['u', L.zUpper], ['l', L.zLower]]) {
      const screwTop = makeMesh(`brace_screw_${sideTag}_${zTag}_top`, screwGeo, matTrim);
      screwTop.position.set(bx, L.barH * 0.5 + 0.016 * S, sz);
      ruleTiltFrame.add(screwTop);

      const screwBot = makeMesh(`brace_screw_${sideTag}_${zTag}_bot`, screwGeo, matTrim);
      screwBot.rotation.x = Math.PI;
      screwBot.position.set(bx, -(L.barH * 0.5 + 0.016 * S), sz);
      ruleTiltFrame.add(screwBot);
    }
  }
  braceCapGeo.dispose(); braceBridgeGeo.dispose();

  const slidePivot = markNamedPart(mountPivotAtLocal('drawer_slide_pivot', ruleTiltFrame, [0, 0, 0], {
    role: 'slide_tongue',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.maxSlideTravel, L.maxSlideTravel] },
    defaultOpenRatio: slideOffset
  }));
  const slideOffsetGroup = makeOffsetGroup(slidePivot, 'drawer_slide_offset', [0, 0, 0], [slideOffset * L.maxSlideTravel, 0, 0]);

  const slideBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ruleW * 0.98, L.barH * 0.86, L.slideD - 0.008 * S, 0.005 * S, 2, L.smooth));
  const slideCore = markNamedPart(makeMesh('slide_tongue_core', slideBarGeo, matWood));
  slideOffsetGroup.add(slideCore);
  slideBarGeo.dispose();

  const slideFaceGeo = makeRoundedBox(L.ruleW * 0.94, L.faceH * 0.88, L.slideD - 0.016 * S, 0.002 * S, 1, 2.4);
  const slideTopFace = markNamedPart(makeMesh('slide_top_face', slideFaceGeo, matFacing));
  slideTopFace.position.set(0, L.barH * 0.43 + L.faceH * 0.44 - 0.002 * S, 0);
  slideOffsetGroup.add(slideTopFace);

  const slideBackFace = makeMesh('slide_back_face', slideFaceGeo, matFacing);
  slideBackFace.position.set(0, -(L.barH * 0.43 + L.faceH * 0.44 - 0.002 * S), 0);
  slideOffsetGroup.add(slideBackFace);
  slideFaceGeo.dispose();

  mountSurfaceDecal('decal_scale_slide', slideTopFace, matDecalSlide, [L.ruleW * 0.90, (L.slideD - 0.020 * S) * 0.92], {
    face: '+y', surfaceOffset: 0.0035 * S, parent: slideOffsetGroup
  });

  const gripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.barH * 0.88, L.slideD - 0.012 * S, 0.004 * S, 1, 2.6));
  for (const [gTag, gx] of [['l', -1], ['r', 1]]) {
    const grip = makeMesh(`slide_end_grip_${gTag}`, gripCapGeo, matMetal);
    grip.position.set(gx * (L.ruleW * 0.49 + 0.004 * S), 0, 0);
    slideOffsetGroup.add(grip);
  }
  gripCapGeo.dispose();

  const cursorPivot = markNamedPart(mountPivotAtLocal('drawer_cursor_pivot', ruleTiltFrame, [0, 0, 0], {
    role: 'cursor_runner',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.maxCursorTravel, L.maxCursorTravel] },
    defaultOpenRatio: 0
  }));
  const cursorOffsetGroup = makeOffsetGroup(cursorPivot, 'drawer_cursor_offset', [0, 0, 0], [L.cursorPreviewX, 0, 0]);

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cursorW, L.barH + 0.032 * S, 0.022 * S, 0.005 * S, 2, 2.5));
  const cursorClampU = markNamedPart(makeMesh('cursor_clamp_upper', clampGeo, matMetal));
  cursorClampU.position.set(0, 0, -(L.totalD * 0.5 + 0.009 * S));
  cursorOffsetGroup.add(cursorClampU);

  const cursorClampL = markNamedPart(makeMesh('cursor_clamp_lower', clampGeo, matMetal));
  cursorClampL.position.set(0, 0, +(L.totalD * 0.5 + 0.009 * S));
  cursorOffsetGroup.add(cursorClampL);
  clampGeo.dispose();

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.010 * S, L.totalD + 0.016 * S, 0.003 * S, 1, 2.4));
  for (const [sTag, sx] of [['l', -1], ['r', 1]]) {
    const railTop = makeMesh(`cursor_side_rail_${sTag}_top`, sideRailGeo, matTrim);
    railTop.position.set(sx * (L.cursorW * 0.5 - 0.008 * S), L.barH * 0.5 + 0.015 * S, 0);
    cursorOffsetGroup.add(railTop);

    const railBot = makeMesh(`cursor_side_rail_${sTag}_bot`, sideRailGeo, matTrim);
    railBot.position.set(sx * (L.cursorW * 0.5 - 0.008 * S), -(L.barH * 0.5 + 0.015 * S), 0);
    cursorOffsetGroup.add(railBot);
  }
  sideRailGeo.dispose();

  const glassGeo = makeRoundedBox(L.cursorW - 0.022 * S, 0.008 * S, L.totalD + 0.002 * S, 0.002 * S, 1, 2.2);
  const cursorGlassTop = markNamedPart(makeMesh('cursor_glass_top', glassGeo, matGlass, false));
  cursorGlassTop.position.set(0, L.barH * 0.5 + 0.015 * S, 0);
  cursorOffsetGroup.add(cursorGlassTop);

  const cursorGlassBot = makeMesh('cursor_glass_bot', glassGeo, matGlass, false);
  cursorGlassBot.position.set(0, -(L.barH * 0.5 + 0.015 * S), 0);
  cursorOffsetGroup.add(cursorGlassBot);
  glassGeo.dispose();

  const hairlineGeo = makeRoundedBox(0.0036 * S, 0.0032 * S, L.totalD - 0.006 * S, 0.001 * S, 1, 2.2);
  const hairlineTop = markNamedPart(makeMesh('cursor_hairline_top', hairlineGeo, matHairline, false));
  hairlineTop.position.set(0, L.barH * 0.5 + 0.020 * S, 0);
  cursorOffsetGroup.add(hairlineTop);

  const hairlineBot = makeMesh('cursor_hairline_bot', hairlineGeo, matHairline, false);
  hairlineBot.position.set(0, -(L.barH * 0.5 + 0.020 * S), 0);
  cursorOffsetGroup.add(hairlineBot);
  hairlineGeo.dispose();

  const lampGeo = makeRoundedBox(0.044 * S, 0.006 * S, 0.007 * S, 0.002 * S, 1, 2.2);
  const lampU = makeMesh('cursor_edge_lamp_u', lampGeo, matLamp, false);
  lampU.position.set(0, L.barH * 0.5 + 0.014 * S, -(L.totalD * 0.5 - 0.002 * S));
  cursorOffsetGroup.add(lampU);

  const lampL = makeMesh('cursor_edge_lamp_l', lampGeo, matLamp, false);
  lampL.position.set(0, L.barH * 0.5 + 0.014 * S, +(L.totalD * 0.5 - 0.002 * S));
  cursorOffsetGroup.add(lampL);
  lampGeo.dispose();

  const indexPipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.011 * S, 0], [0.011 * S, 0], [0, 0.014 * S]],
    0.009 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  const indexPip = makeMesh('cursor_index_pip', indexPipGeo, matHairline, false);
  indexPip.position.set(0, L.barH * 0.5 + 0.022 * S, -(L.totalD * 0.5 + 0.008 * S));
  cursorOffsetGroup.add(indexPip);
  indexPipGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cScrew = makeMesh(`cursor_screw_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'l' : 'u'}`, screwGeo, matTrim);
      cScrew.position.set(sx * (L.cursorW * 0.34), L.barH * 0.5 + 0.016 * S, sz * (L.totalD * 0.5 + 0.009 * S));
      cursorOffsetGroup.add(cScrew);
    }
  }
  screwGeo.dispose();

  if (hasDisplayStand) {
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.008 * S, 2, L.smooth, 0.96));
    const plinthMesh = markNamedPart(makeMesh('stand_base_plinth', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.94, 0.008 * S, L.plinthD * 0.88, 0.003 * S, 1, 2.4));
    const inlayMesh = makeMesh('stand_brass_inlay', inlayGeo, matMetal);
    inlayMesh.position.set(0, L.plinthH + 0.001 * S, 0);
    animGroup.add(inlayMesh);
    inlayGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_stand_plaque', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B2118';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.metal;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = pal.metal;
      ctx2d.font = 'bold 24px serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('DUPLEX LOG-LOG SLIDE RULE', w * 0.5, h * 0.62, w - 32);
    }, { width: 256, height: 64, roughness: 0.30, metalness: 0.40, transparent: false });
    mountSurfaceDecal('stand_front_plaque', plinthMesh, matPlaque, [0.28 * S, 0.024 * S], {
      face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const cosT = Math.cos(L.tiltRad);
    const sinT = Math.sin(L.tiltRad);
    const ruleBotY = -L.barH * 0.5;
    const zRuleFront = L.totalD * 0.5;
    const zRuleBack = -L.totalD * 0.5;
    const zOff = -0.010 * S;
    const frontSeatY = L.ruleCenterY + (ruleBotY * cosT - zRuleFront * sinT);
    const frontSeatZ = zOff + (ruleBotY * sinT + zRuleFront * cosT);
    const backSeatY = L.ruleCenterY + (ruleBotY * cosT - zRuleBack * sinT);
    const backSeatZ = zOff + (ruleBotY * sinT + zRuleBack * cosT);
    const baseSeatY = L.plinthH - 0.006 * S;

    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [backSeatZ - 0.012 * S, baseSeatY],
      [frontSeatZ + 0.020 * S, baseSeatY],
      [frontSeatZ + 0.020 * S, frontSeatY + 0.024 * S],
      [frontSeatZ + 0.004 * S, frontSeatY + 0.024 * S],
      [frontSeatZ + 0.004 * S, frontSeatY + 0.002 * S],
      [backSeatZ - 0.006 * S, backSeatY + 0.002 * S],
      [backSeatZ - 0.012 * S, backSeatY - 0.008 * S]
    ], 0.032 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }));

    const pinGeo = makeLatheProfile([
      [0, 0], [0.008 * S, 0], [0.008 * S, 0.044 * S], [0, 0.046 * S]
    ], 10);

    for (const [cTag, cx] of [['l', -L.cradleX], ['r', L.cradleX]]) {
      const cradle = markNamedPart(makeMesh(`stand_cradle_${cTag}`, cradleGeo, matWood));
      cradle.position.set(cx, 0, 0);
      animGroup.add(cradle);

      const pin = makeMesh(`stand_cradle_pin_${cTag}`, pinGeo, matMetal);
      pin.rotation.z = -Math.PI * 0.5;
      pin.position.set(cx - 0.022 * S, frontSeatY + 0.008 * S, frontSeatZ + 0.011 * S);
      animGroup.add(pin);
    }
    cradleGeo.dispose(); pinGeo.dispose();

    const stylusLen = L.plinthW * 0.44;
    const stylusGeo = makeLatheProfile([
      [0, 0],
      [L.rStylus * 0.12, 0.004 * S],
      [L.rStylus, 0.034 * S],
      [L.rStylus, stylusLen - 0.016 * S],
      [L.rStylus * 0.82, stylusLen],
      [0, stylusLen]
    ], 10);
    const stylus = markNamedPart(makeMesh('stand_drafting_stylus', stylusGeo, matMetal));
    stylus.rotation.z = -Math.PI * 0.5;
    stylus.position.set(-stylusLen * 0.42 + 0.06 * S, L.plinthH + L.rStylus + 0.003 * S, L.plinthD * 0.36);
    animGroup.add(stylus);
    stylusGeo.dispose();
  } else {
    const footGeo = makeLatheProfile([
      [0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH], [0, L.footH]
    ], 12);
    for (const [fxTag, fx] of [['l', -(L.ruleW * 0.5 - L.braceW * 0.8)], ['r', +(L.ruleW * 0.5 - L.braceW * 0.8)]]) {
      for (const [fzTag, fz] of [['u', L.zUpper], ['l', L.zLower]]) {
        const foot = makeMesh(`rule_desk_foot_${fxTag}_${fzTag}`, footGeo, matTrim);
        foot.position.set(fx, 0, fz);
        animGroup.add(foot);
      }
    }
    footGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.ruleCenterY + L.barH * 0.5 + 0.032 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', cursorOffsetGroup, [0, L.barH * 0.5 + 0.028 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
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
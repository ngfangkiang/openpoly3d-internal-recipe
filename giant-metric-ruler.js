// Asset: giant_metric_ruler | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Sculpted beveled giant metric ruler with sliding brass vernier cursor, 1024px metric scale decal,
// optional tilted drafting cradle stand, brass end-caps, and localized nightMode laser edge bar.

export const meta = {
  id: 'giant_metric_ruler',
  name: 'Giant Metric Ruler',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'interactive_prop',
    'sliding_cursor',
    'scale_reference',
    'customizable_colorway'
  ],
  sceneTags: ['ruler', 'metric', 'giant', 'minigame', 'drafting', 'measurement', 'toy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the ruler deck for stacking figurines, dice, or small props',
    slot_1: 'Left measurement deck bay for placing objects to measure along the metric scale',
    slot_2: 'Sliding brass vernier cursor mount for indicator flags or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_maple',
      options: ['classic_maple', 'anodized_drafting', 'blueprint_atelier']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rulerLength: {
      type: 'number',
      group: 'proportion',
      default: 2.40,
      min: 1.60,
      max: 3.20,
      step: 0.20
    },
    hasCradleStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    cursorSlide: {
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Maple Giant Ruler',
      values: {
        colorway: 'classic_maple',
        accentColor: '',
        rulerLength: 2.40,
        hasCradleStand: true,
        cursorSlide: 0.35,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Flat Desk Ruler',
      values: {
        colorway: 'anodized_drafting',
        accentColor: '',
        rulerLength: 1.60,
        hasCradleStand: false,
        cursorSlide: 0.15,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Studio Meter Bridge',
      values: {
        colorway: 'classic_maple',
        accentColor: '',
        rulerLength: 3.20,
        hasCradleStand: true,
        cursorSlide: 0.65,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Laser-Lit Drafting Ruler',
      values: {
        colorway: 'blueprint_atelier',
        accentColor: '#00E5FF',
        rulerLength: 2.60,
        hasCradleStand: true,
        cursorSlide: 0.50,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Long Flat Anodized Scale',
      values: {
        colorway: 'anodized_drafting',
        accentColor: '#FF9E2C',
        rulerLength: 2.80,
        hasCradleStand: false,
        cursorSlide: 0.80,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'giant_drafting_compass',
    'oversized_yellow_pencil',
    'wooden_protractor_arch',
    'giant_pink_rubber_eraser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_maple', 'anodized_drafting', 'blueprint_atelier'], 'classic_maple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rulerLength = clamp(options.rulerLength, 1.60, 3.20, 2.40);
  const hasCradleStand = options.hasCradleStand !== undefined ? Boolean(options.hasCradleStand) : true;
  const cursorSlide = clamp(options.cursorSlide, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    rulerLength,
    hasCradleStand,
    cursorSlide,
    nightMode,
    scale: scaleVal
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
    classic_maple: {
      body: '#D8A96B',
      inlay: '#FFF5E0',
      stand: '#7A4E2B',
      trim: '#5A3A22',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      rubber: '#2E333B',
      glow: '#FF9E2C',
      ink: '#2A1D12',
      accentInk: '#C93B4B'
    },
    anodized_drafting: {
      body: '#C6CED8',
      inlay: '#EDF2F7',
      stand: '#3A414A',
      trim: '#525964',
      brass: '#D4A24C',
      steel: '#DCE4EC',
      rubber: '#252A30',
      glow: '#FF9E2C',
      ink: '#1E252E',
      accentInk: '#2F6FD6'
    },
    blueprint_atelier: {
      body: '#2F6FD6',
      inlay: '#EBF4FF',
      stand: '#283854',
      trim: '#1E2A40',
      brass: '#E2B45A',
      steel: '#C4D2E0',
      rubber: '#222831',
      glow: '#00E5FF',
      ink: '#13274A',
      accentInk: '#0088CC'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_maple;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const beamLen = rulerLength * S;
  const halfLen = beamLen * 0.5;
  const beamD = 0.44 * S;
  const halfD = beamD * 0.5;
  const beamH = 0.088 * S;
  const halfH = beamH * 0.5;
  const capW = 0.105 * S;
  const inlayLen = beamLen - capW * 2.0 - 0.024 * S;
  const inlayD = beamD * 0.62;
  const inlayH = 0.012 * S;
  const rubberFootH = 0.024 * S;
  const standBaseH = 0.036 * S;
  const standLiftY = 0.24 * S;
  const standSpanX = halfLen * 0.56;
  const tiltRad = hasCradleStand ? 0.30 : 0.0;
  const beamCenterY = hasCradleStand ? (standLiftY + halfH) : (rubberFootH + halfH);
  const slideHalfRange = Math.max(0.22 * S, halfLen - capW - 0.16 * S);
  const slideOffsetX = (cursorSlide * 2.0 - 1.0) * slideHalfRange;
  const cursorW = 0.21 * S;
  const cursorD = beamD + 0.044 * S;
  const cursorTopH = 0.034 * S;
  const rRivet = 0.011 * S;
  const rGrommet = 0.048 * S;
  const rKnob = 0.032 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S,
    beamLen,
    halfLen,
    beamD,
    halfD,
    beamH,
    halfH,
    capW,
    inlayLen,
    inlayD,
    inlayH,
    rubberFootH,
    standBaseH,
    standLiftY,
    standSpanX,
    tiltRad,
    beamCenterY,
    slideHalfRange,
    slideOffsetX,
    cursorW,
    cursorD,
    cursorTopH,
    rRivet,
    rGrommet,
    rKnob,
    smoothness,
    hasCradleStand
  });

  const isMetalBody = colorway === 'anodized_drafting';
  const matBody = makeMat('mat_ruler_body', isMetalBody ? 'primary_surface' : 'wood_natural', {
    color: pal.body,
    roughness: isMetalBody ? 0.36 : 0.70,
    metalness: isMetalBody ? 0.44 : 0.03,
    hdrMetalness: isMetalBody ? 0.78 : 0.04,
    microKind: isMetalBody ? 'metal' : 'wood',
    weathering: 'subtle'
  });
  const matInlay = makeMat('mat_ruler_inlay', 'primary_surface', {
    color: pal.inlay,
    roughness: 0.48,
    metalness: 0.02
  });
  const matStand = makeMat('mat_ruler_stand', 'wood_natural', {
    color: pal.stand,
    roughness: 0.74,
    metalness: 0.03,
    microKind: 'wood'
  });
  const matTrim = makeMat('mat_ruler_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.64,
    metalness: 0.06,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_ruler_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_ruler_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_ruler_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_ruler_lens', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matGlow = makeMat('mat_ruler_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_maple;
    const gHex = rHex(applied.accentColor, p.glow);
    const metalBody = applied.colorway === 'anodized_drafting';
    if (matByName.mat_ruler_body) {
      matByName.mat_ruler_body.color.set(p.body);
      setBasePbr(matByName.mat_ruler_body, {
        roughness: metalBody ? 0.36 : 0.70,
        metalness: metalBody ? 0.44 : 0.03,
        hdrMetalness: metalBody ? 0.78 : 0.04
      });
    }
    if (matByName.mat_ruler_inlay) matByName.mat_ruler_inlay.color.set(p.inlay);
    if (matByName.mat_ruler_stand) matByName.mat_ruler_stand.color.set(p.stand);
    if (matByName.mat_ruler_trim) matByName.mat_ruler_trim.color.set(p.trim);
    if (matByName.mat_ruler_brass) matByName.mat_ruler_brass.color.set(p.brass);
    if (matByName.mat_ruler_steel) matByName.mat_ruler_steel.color.set(p.steel);
    if (matByName.mat_ruler_rubber) matByName.mat_ruler_rubber.color.set(p.rubber);
    if (matByName.mat_ruler_glow) {
      matByName.mat_ruler_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ruler_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_ruler_glow, gHex, 1.35);
    }
  });

  const rulerTiltGroup = makeGroup('ruler_assembly');
  rulerTiltGroup.position.set(0, L.beamCenterY, 0);
  rulerTiltGroup.rotation.set(L.tiltRad, 0, 0);
  animGroup.add(rulerTiltGroup);

  const profilePts = [
    [-L.halfD, -L.halfH],
    [L.halfD, -L.halfH],
    [L.halfD, -L.halfH * 0.28],
    [L.halfD * 0.42, L.halfH],
    [-L.halfD, L.halfH]
  ];
  const bodyGeo = makeBeveledExtrude(profilePts, L.beamLen - L.capW * 0.4, 0.008 * S, {
    axis: 'x',
    cornerRadius: 0.010 * S,
    bevelSegments: 2
  });
  const bodyMesh = markNamedPart(makeMesh('ruler_body', bodyGeo, matBody));
  rulerTiltGroup.add(bodyMesh);
  bodyGeo.dispose();

  const topInlayGeo = makeRoundedBox(L.inlayLen, L.inlayH, L.inlayD, 0.005 * S, 1, L.smoothness);
  const topInlayMesh = markNamedPart(makeMesh('ruler_scale_inlay', topInlayGeo, matInlay));
  topInlayMesh.position.set(0, L.halfH + L.inlayH * 0.35, -L.halfD * 0.28);
  rulerTiltGroup.add(topInlayMesh);
  topInlayGeo.dispose();

  const grooveLen = L.inlayLen * 0.88;
  const grooveGeo = makeRecessedPanel(grooveLen, 0.022 * S, 0.068 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' });
  const grooveMesh = makeMesh('ruler_finger_groove', grooveGeo, matTrim);
  grooveMesh.position.set(-0.04 * S, L.halfH + 0.004 * S, -L.halfD * 0.72);
  rulerTiltGroup.add(grooveMesh);
  grooveGeo.dispose();

  const steelEdgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.inlayLen + 0.016 * S, 0.024 * S, 0.046 * S, 0.006 * S, 1, 2.8));
  const steelEdgeMesh = markNamedPart(makeMesh('ruler_steel_edge', steelEdgeGeo, matSteel));
  steelEdgeMesh.position.set(0, -L.halfH * 0.45, L.halfD - 0.012 * S);
  rulerTiltGroup.add(steelEdgeMesh);
  steelEdgeGeo.dispose();

  const glowBarGeo = makeRoundedBox(L.inlayLen * 0.94, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const glowBarMesh = markNamedPart(makeMesh('ruler_laser_edge_bar', glowBarGeo, matGlow, false));
  glowBarMesh.position.set(0, L.halfH * 0.42, L.halfD * 0.62);
  rulerTiltGroup.add(glowBarMesh);
  glowBarGeo.dispose();

  const totalCm = Math.round(rulerLength * 12.5);
  const matScaleDecal = makeCanvasDecal('mat_ruler_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.inlay;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    const padX = 48;
    const usableW = w - padX * 2;
    const mmCount = totalCm * 10;

    for (let i = 0; i <= mmCount; i++) {
      const x = padX + (i / mmCount) * usableW;
      const isCm = i % 10 === 0;
      const isHalfCm = i % 5 === 0 && !isCm;
      const tickLen = isCm ? h * 0.44 : (isHalfCm ? h * 0.30 : h * 0.18);
      ctx2d.strokeStyle = isCm ? pal.ink : (isHalfCm ? pal.accentInk : pal.ink);
      ctx2d.lineWidth = isCm ? 3.5 : (isHalfCm ? 2.4 : 1.5);
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 12);
      ctx2d.lineTo(x, h - 12 - tickLen);
      ctx2d.stroke();

      if (isCm) {
        const cmVal = i / 10;
        const showLabel = totalCm <= 32 ? (cmVal % 2 === 0 || cmVal === totalCm) : (cmVal % 5 === 0 || cmVal === totalCm);
        if (showLabel) {
          ctx2d.fillStyle = cmVal % 10 === 0 ? pal.accentInk : pal.ink;
          ctx2d.font = 'bold 28px sans-serif';
          ctx2d.textAlign = 'center';
          ctx2d.fillText(String(cmVal), x, h - 12 - tickLen - 12, 42);
        }
      }
    }

    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('METRIC · CM / MM', padX, 46, 260);
    ctx2d.fillStyle = pal.accentInk;
    ctx2d.textAlign = 'right';
    ctx2d.fillText(`0 – ${totalCm} CM`, w - padX, 46, 180);
  }, { width: 1024, height: 256, roughness: 0.44, metalness: 0.04, transparent: false });

  mountSurfaceDecal('ruler_metric_scale', topInlayMesh, matScaleDecal, [L.inlayLen * 0.96, L.inlayD * 0.88], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: rulerTiltGroup
  });

  const matBackDecal = makeCanvasDecal('mat_ruler_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF5E0';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('1 M = 100 CM = 1000 MM', w * 0.5, h * 0.46, w - 44);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('PRECISION STUDIO SCALE · CLASS I', w * 0.5, h * 0.78, w - 44);
  }, { width: 512, height: 128, roughness: 0.40, metalness: 0.12, transparent: false });

  mountSurfaceDecal('ruler_back_chart', bodyMesh, matBackDecal, [0.58 * S, L.beamH * 0.68], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: rulerTiltGroup
  });

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.beamH + 0.016 * S, L.beamD + 0.018 * S, 0.014 * S, 2, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const capX = sx * (L.halfLen - L.capW * 0.46);
    const cap = markNamedPart(makeMesh(`ruler_endcap_${tag}`, capGeo, matBrass));
    cap.position.set(capX, 0, 0);
    rulerTiltGroup.add(cap);

    for (const [rzIdx, rz] of [-L.halfD * 0.56, L.halfD * 0.34].entries()) {
      const topRiv = makeMesh(`ruler_rivet_${tag}_t_${rzIdx}`, rivetGeo, matSteel);
      topRiv.position.set(capX, L.halfH + 0.010 * S, rz);
      rulerTiltGroup.add(topRiv);
    }
    const rearRiv = makeMesh(`ruler_rivet_${tag}_b`, rivetGeo, matSteel);
    rearRiv.position.set(capX, 0, -L.halfD - 0.011 * S);
    rulerTiltGroup.add(rearRiv);
  }
  capGeo.dispose();

  const grommetX = L.halfLen - L.capW - 0.10 * S;
  const grommetZ = -L.halfD * 0.62;
  const grommetRingGeo = new THREE.TorusGeometry(L.rGrommet, 0.012 * S, lodSeg(8, 6), lodSeg(18, 12));
  const grommetTop = markNamedPart(makeMesh('ruler_hang_grommet', grommetRingGeo, matBrass));
  grommetTop.rotation.x = Math.PI * 0.5;
  grommetTop.position.set(grommetX, L.halfH + 0.006 * S, grommetZ);
  rulerTiltGroup.add(grommetTop);
  grommetRingGeo.dispose();

  const boreGeo = new THREE.CylinderGeometry(L.rGrommet * 0.78, L.rGrommet * 0.78, L.beamH + 0.014 * S, lodSeg(14, 10));
  const boreMesh = makeMesh('ruler_hang_bore', boreGeo, matRubber);
  boreMesh.position.set(grommetX, 0, grommetZ);
  rulerTiltGroup.add(boreMesh);
  boreGeo.dispose();

  const cursorSlidePivot = markNamedPart(mountPivotAtLocal('cursor_slide_pivot', rulerTiltGroup, [0, 0, 0], {
    role: 'cursor_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.slideHalfRange, L.slideHalfRange] },
    defaultOpenRatio: cursorSlide
  }));
  const cursorSlideOffset = makeOffsetGroup(cursorSlidePivot, 'cursor_slide_offset', {
    rot: [0, 0, 0],
    pos: [L.slideOffsetX, 0, 0]
  });

  const cursorFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.cursorW, L.cursorTopH, L.cursorD * 0.84, 0.032 * S, L.cursorTopH * 0.68, 0.008 * S, { upAxis: '+y' }
  ));
  const cursorTop = markNamedPart(makeMesh('cursor_carriage_top', cursorFrameGeo, matBrass));
  cursorTop.position.set(0, L.halfH + L.inlayH + L.cursorTopH * 0.42, -0.018 * S);
  cursorSlideOffset.add(cursorTop);
  cursorFrameGeo.dispose();

  const lensGeo = makeRoundedBox(L.cursorW - 0.068 * S, 0.016 * S, L.cursorD * 0.64, 0.007 * S, 2, 2.1);
  const lensMesh = markNamedPart(makeMesh('cursor_magnifier_lens', lensGeo, matGlass, false));
  lensMesh.position.set(0, L.halfH + L.inlayH + L.cursorTopH * 0.62, -0.018 * S);
  cursorSlideOffset.add(lensMesh);
  lensGeo.dispose();

  const reticleGeo = makeRoundedBox(0.010 * S, 0.012 * S, L.cursorD * 0.72, 0.002 * S, 1, 2.2);
  const reticleMesh = markNamedPart(makeMesh('cursor_reticle_glow', reticleGeo, matGlow, false));
  reticleMesh.position.set(0, L.halfH + L.inlayH + L.cursorTopH * 0.34, -0.012 * S);
  cursorSlideOffset.add(reticleMesh);
  reticleGeo.dispose();

  const rearClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cursorW + 0.012 * S, L.beamH + 0.044 * S, 0.044 * S, 0.010 * S, 1, 2.8));
  const rearClamp = makeMesh('cursor_rear_clamp', rearClampGeo, matBrass);
  rearClamp.position.set(0, 0.008 * S, -L.halfD - 0.016 * S);
  cursorSlideOffset.add(rearClamp);
  rearClampGeo.dispose();

  const underBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cursorW * 0.88, 0.024 * S, L.cursorD * 0.94, 0.008 * S, 1, 2.8));
  const underBridge = makeMesh('cursor_under_bridge', underBridgeGeo, matSteel);
  underBridge.position.set(0, -L.halfH - 0.016 * S, 0);
  cursorSlideOffset.add(underBridge);
  underBridgeGeo.dispose();

  const pointerPts = [
    [-0.042 * S, 0.024 * S],
    [0.042 * S, 0.024 * S],
    [0, -0.036 * S]
  ];
  const pointerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pointerPts, 0.036 * S, 0.005 * S, {
    axis: 'y',
    cornerRadius: 0.004 * S,
    bevelSegments: 1
  }));
  const pointerMesh = markNamedPart(makeMesh('cursor_edge_pointer', pointerGeo, matBrass));
  pointerMesh.position.set(0, -0.006 * S, L.halfD + 0.010 * S);
  cursorSlideOffset.add(pointerMesh);
  pointerGeo.dispose();

  const knobPts = [
    [0, 0],
    [L.rKnob * 0.42, 0],
    [L.rKnob * 0.42, 0.030 * S],
    [L.rKnob, 0.038 * S],
    [L.rKnob, 0.072 * S],
    [L.rKnob * 0.82, 0.084 * S],
    [0, 0.084 * S]
  ];
  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile(knobPts, lodSeg(14, 10)));
  const knobMesh = markNamedPart(makeMesh('cursor_lock_thumbscrew', knobGeo, matBrass));
  knobMesh.position.set(0, L.halfH + 0.024 * S, -L.halfD - 0.016 * S);
  cursorSlideOffset.add(knobMesh);
  knobGeo.dispose();

  const rearPlaqueGeo = makeRoundedBox(L.cursorW * 0.62, L.beamH * 0.46, 0.012 * S, 0.004 * S, 1, 2.5);
  const rearPlaque = makeMesh('cursor_serial_plaque', rearPlaqueGeo, matSteel);
  rearPlaque.position.set(0, 0.006 * S, -L.halfD - 0.038 * S);
  cursorSlideOffset.add(rearPlaque);
  rearPlaqueGeo.dispose();

  if (L.hasCradleStand) {
    const cradlePts = [
      [-0.26 * S, 0],
      [0.24 * S, 0],
      [0.22 * S, L.standLiftY - 0.03 * S],
      [0.14 * S, L.standLiftY + 0.012 * S],
      [-0.16 * S, L.standLiftY + 0.095 * S],
      [-0.26 * S, L.standLiftY + 0.125 * S]
    ];
    const cradleGeo = makeBeveledExtrude(cradlePts, 0.14 * S, 0.010 * S, {
      axis: 'x',
      cornerRadius: 0.012 * S,
      bevelSegments: 2
    });
    const footPadGeo = makeRoundedBox(0.18 * S, L.standBaseH, 0.56 * S, 0.010 * S, 1, L.smoothness);
    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.156 * S, 0.075 * S, 0.34 * S, 0.008 * S, 1, 2.8));

    for (const sx of [-1, 1]) {
      const tag = sx < 0 ? 'l' : 'r';
      const cx = sx * L.standSpanX;

      const footPad = makeMesh(`cradle_foot_${tag}`, footPadGeo, matRubber);
      footPad.position.set(cx, L.standBaseH * 0.5, -0.01 * S);
      animGroup.add(footPad);

      const cradle = markNamedPart(makeMesh(`cradle_riser_${tag}`, cradleGeo, matStand));
      cradle.position.set(cx, L.standBaseH - 0.006 * S, 0);
      animGroup.add(cradle);

      const plate = makeMesh(`cradle_tieplate_${tag}`, sidePlateGeo, matBrass);
      plate.position.set(cx, L.standBaseH + L.standLiftY * 0.42, -0.01 * S);
      animGroup.add(plate);

      for (const sz of [-0.11 * S, 0.11 * S]) {
        const riv = makeMesh(`cradle_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
        riv.position.set(cx + sx * 0.082 * S, L.standBaseH + L.standLiftY * 0.42, sz);
        animGroup.add(riv);
      }
    }
    cradleGeo.dispose();
    footPadGeo.dispose();
    sidePlateGeo.dispose();

    const stretcherY = L.standBaseH + L.standLiftY * 0.38;
    const stretcher = markNamedPart(makeStrutBetween(
      'cradle_stretcher_beam',
      [-L.standSpanX, stretcherY, -0.03 * S],
      [L.standSpanX, stretcherY, -0.03 * S],
      0.030 * S,
      matTrim,
      { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
    ));
    stretcher.castShadow = true;
  } else {
    const bumperGeo = makeRoundedBox(0.14 * S, L.rubberFootH + 0.010 * S, L.beamD * 0.78, 0.008 * S, 1, L.smoothness);
    for (const [bIdx, bx] of [-L.halfLen * 0.72, 0, L.halfLen * 0.72].entries()) {
      const bumper = markNamedPart(makeMesh(`ruler_floor_pad_${bIdx + 1}`, bumperGeo, matRubber));
      bumper.position.set(bx, (L.rubberFootH + 0.010 * S) * 0.5, 0);
      animGroup.add(bumper);
    }
    bumperGeo.dispose();
  }
  rivetGeo.dispose();

  addSocket('top_stack', rulerTiltGroup, [0, L.halfH + L.inlayH, -L.halfD * 0.25], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', rulerTiltGroup, [-L.halfLen * 0.42, L.halfH + L.inlayH, -L.halfD * 0.22], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', cursorSlideOffset, [0, L.halfH + L.inlayH + L.cursorTopH, -0.018 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_ruler_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(cursorSlideOffset, {
    name: 'col_ruler_cursor',
    type: 'box',
    parentNode: cursorSlideOffset,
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
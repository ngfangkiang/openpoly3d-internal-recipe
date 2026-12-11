// Asset: giant_ruler | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Oversized beveled drafting ruler with brass end-caps, hinged try-square stop,
// sliding vernier magnifier carriage, dual-sided 1024px/512px scale decals, and cradle stands.

export const meta = {
  id: 'giant_ruler',
  name: 'Giant Ruler',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.5,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'measuring_prop', 'customizable_colorway'],
  sceneTags: ['ruler', 'giant', 'minigame', 'drafting', 'school', 'measuring', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the ruler spine rail for stacking erasers, dice, or small props',
    slot_1: 'Right brass end-cap top ledge for mini trophies or pickups',
    slot_2: 'Sliding vernier carriage top mount for indicator flags or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_maple',
      options: ['classic_maple', 'architect_brass', 'neon_arcade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rulerLength: {
      type: 'number',
      group: 'proportion',
      default: 2.6,
      min: 1.8,
      max: 3.4,
      step: 0.2
    },
    hasCaliperCarriage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasEndStands: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    cursorSlide: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Classic Maple Giant Ruler',
      values: {
        colorway: 'classic_maple',
        accentColor: '',
        rulerLength: 2.6,
        hasCaliperCarriage: true,
        hasEndStands: true,
        cursorSlide: 0.25,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Desk Straightedge',
      values: {
        colorway: 'classic_maple',
        accentColor: '',
        rulerLength: 1.8,
        hasCaliperCarriage: false,
        hasEndStands: false,
        cursorSlide: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Architect Master Scale',
      values: {
        colorway: 'architect_brass',
        accentColor: '',
        rulerLength: 3.4,
        hasCaliperCarriage: true,
        hasEndStands: true,
        cursorSlide: -0.35,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Neon Arcade Night Gauge',
      values: {
        colorway: 'neon_arcade',
        accentColor: '#00E5FF',
        rulerLength: 2.8,
        hasCaliperCarriage: true,
        hasEndStands: true,
        cursorSlide: -0.45,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Low-Profile Drafting Caliper',
      values: {
        colorway: 'architect_brass',
        accentColor: '#FF9E2C',
        rulerLength: 2.4,
        hasCaliperCarriage: true,
        hasEndStands: false,
        cursorSlide: 0.65,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'giant_pencil',
    'oversized_pink_eraser',
    'drafting_compass_arch',
    'giant_protractor_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_maple', 'architect_brass', 'neon_arcade'], 'classic_maple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rulerLength = clamp(options.rulerLength, 1.8, 3.4, 2.6);
  const hasCaliperCarriage = options.hasCaliperCarriage !== undefined ? Boolean(options.hasCaliperCarriage) : true;
  const hasEndStands = options.hasEndStands !== undefined ? Boolean(options.hasEndStands) : true;
  const cursorSlide = clamp(options.cursorSlide, -1.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rulerLength, hasCaliperCarriage, hasEndStands, cursorSlide, nightMode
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
      wood: '#C89252',
      faceBg: '#F6E5C3',
      faceInk: '#2B2118',
      brass: '#D4A24C',
      iron: '#3A414A',
      rubber: '#2E333B',
      leather: '#6E4726',
      glow: '#FF9E2C'
    },
    architect_brass: {
      wood: '#6E4726',
      faceBg: '#EFE6D5',
      faceInk: '#1F252D',
      brass: '#E2B456',
      iron: '#2F3640',
      rubber: '#252A30',
      leather: '#4E311B',
      glow: '#FF9E2C'
    },
    neon_arcade: {
      wood: '#2F6FD6',
      faceBg: '#EEF5FB',
      faceInk: '#1C2738',
      brass: '#B8C4D0',
      iron: '#2B313B',
      rubber: '#242933',
      leather: '#C93B4B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_maple;
  const glowHex = resolveHex(accentColor, pal.glow);

  const len = rulerLength;
  const halfL = len * 0.5;
  const bladeH = 0.52;
  const bladeD = 0.14;
  const standH = hasEndStands ? 0.24 : 0.045;
  const bladeBotY = standH;
  const bladeCenterY = standH + bladeH * 0.5;
  const bladeTopY = standH + bladeH;
  const capW = 0.095;
  const capH = bladeH + 0.024;
  const capD = bladeD + 0.024;
  const faceW = len - capW * 1.65;
  const faceH = bladeH * 0.72;
  const faceD = 0.022;
  const slideLimit = Math.max(0.28, halfL - capW - 0.24);
  const standX = halfL * 0.62;
  const rRivet = 0.014;
  const rRing = 0.056;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    len, halfL, bladeH, bladeD, standH, bladeBotY, bladeCenterY, bladeTopY,
    capW, capH, capD, faceW, faceH, faceD, slideLimit, standX, rRivet, rRing, smoothness
  });

  const matWood = makeMat('mat_ruler_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matFace = makeMat('mat_ruler_face_plate', 'primary_surface', {
    color: pal.faceBg,
    roughness: 0.50,
    metalness: 0.02
  });
  const matBrass = makeMat('mat_ruler_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matIron = makeMat('mat_ruler_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.85,
    microTexture: true,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_ruler_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matLeather = makeMat('mat_ruler_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matGlass = makeMat('mat_ruler_glass', 'glass_clear', {
    color: '#AEE4FA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_ruler_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.16,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_maple;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ruler_wood) matByName.mat_ruler_wood.color.set(p.wood);
    if (matByName.mat_ruler_face_plate) matByName.mat_ruler_face_plate.color.set(p.faceBg);
    if (matByName.mat_ruler_brass) matByName.mat_ruler_brass.color.set(p.brass);
    if (matByName.mat_ruler_iron) matByName.mat_ruler_iron.color.set(p.iron);
    if (matByName.mat_ruler_rubber) matByName.mat_ruler_rubber.color.set(p.rubber);
    if (matByName.mat_ruler_leather) matByName.mat_ruler_leather.color.set(p.leather);
    if (matByName.mat_ruler_glow) {
      matByName.mat_ruler_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ruler_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_ruler_glow, gHex, 1.35);
    }
  });

  // Primary: Main ruler blade body + stepped front scale face plate + brass drafting edge + dorsal spine rail
  const bladeGeo = makeRoundedBox(L.len - L.capW * 0.85, L.bladeH, L.bladeD, 0.020, 2, L.smoothness);
  const bladeMesh = markNamedPart(makeMesh('ruler_blade', bladeGeo, matWood));
  bladeMesh.position.set(0, L.bladeCenterY, 0);
  animGroup.add(bladeMesh);
  bladeGeo.dispose();

  const facePlateGeo = makeRoundedBox(L.faceW, L.faceH, L.faceD, 0.007, 2, 2.45);
  const facePlate = markNamedPart(makeMesh('ruler_front_face_plate', facePlateGeo, matFace));
  facePlate.position.set(0, L.bladeCenterY + 0.014, L.bladeD * 0.5 + 0.002);
  animGroup.add(facePlate);
  facePlateGeo.dispose();

  const edgeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.faceW + 0.02, 0.036, 0.028, 0.007, 2, 2.5));
  const edgeBar = markNamedPart(makeMesh('ruler_brass_edge_bar', edgeBarGeo, matBrass));
  edgeBar.position.set(0, L.bladeTopY - 0.028, L.bladeD * 0.5 + 0.006);
  animGroup.add(edgeBar);
  edgeBarGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.faceW - 0.04, 0.020, 0.018, 0.005, 1, 2.5);
  const ledStrip = markNamedPart(makeMesh('ruler_led_strip', ledStripGeo, matGlow, false));
  ledStrip.position.set(0, L.bladeBotY + 0.038, L.bladeD * 0.5 + 0.004);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const spineRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.faceW + 0.02, 0.028, 0.056, 0.008, 2, 2.5));
  const spineRail = markNamedPart(makeMesh('ruler_spine_rail', spineRailGeo, matIron));
  spineRail.position.set(0, L.bladeTopY + 0.010, -0.006);
  animGroup.add(spineRail);
  spineRailGeo.dispose();

  // Dual-sided Canvas Decals: Front Metric Scale (1024x256) + Back Drafting Conversion Chart (512x128)
  const matFrontScaleDecal = makeCanvasDecal('mat_ruler_scale_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.faceBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    const padX = 44;
    const spanX = w - padX * 2;
    const majorCount = 10;
    const totalTicks = 100;

    ctx2d.strokeStyle = pal.faceInk;
    ctx2d.fillStyle = pal.faceInk;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'top';
    ctx2d.font = 'bold 26px sans-serif';

    for (let i = 0; i <= totalTicks; i++) {
      const tx = padX + (i / totalTicks) * spanX;
      const isMajor = i % 10 === 0;
      const isMid = i % 5 === 0 && !isMajor;
      const tickH = isMajor ? 58 : isMid ? 40 : 22;
      ctx2d.lineWidth = isMajor ? 4 : isMid ? 3 : 1.8;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 12);
      ctx2d.lineTo(tx, 12 + tickH);
      ctx2d.stroke();

      if (isMajor) {
        const label = String(i);
        ctx2d.fillText(label, tx, 76, 62);
      }
    }

    // Center drafting title badge
    ctx2d.fillStyle = pal.faceInk;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GIANT RULER  ·  100 CM  ·  CLASS I', w * 0.5, h * 0.62, w * 0.68);

    // Lower imperial reference ticks
    const inchTicks = 40;
    for (let j = 0; j <= inchTicks; j++) {
      const ix = padX + (j / inchTicks) * spanX;
      const isMajIn = j % 4 === 0;
      const th = isMajIn ? 36 : 18;
      ctx2d.lineWidth = isMajIn ? 3.5 : 1.8;
      ctx2d.beginPath();
      ctx2d.moveTo(ix, h - 12);
      ctx2d.lineTo(ix, h - 12 - th);
      ctx2d.stroke();
    }
  }, { width: 1024, height: 256, roughness: 0.44, metalness: 0.04 });

  mountSurfaceDecal('ruler_scale_front_decal', facePlate, matFrontScaleDecal, [L.faceW * 0.96, L.faceH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackScaleDecal = makeCanvasDecal('mat_ruler_scale_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.faceBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.faceInk;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = pal.faceInk;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DRAFTING REFERENCE  ·  1 IN = 2.54 CM  ·  1 FT = 30.48 CM', w * 0.5, h * 0.36, w - 40);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('SCALE RATIOS  1:10  |  1:20  |  1:50  |  1:100', w * 0.5, h * 0.68, w - 40);
  }, { width: 512, height: 128, roughness: 0.48, metalness: 0.04 });

  mountSurfaceDecal('ruler_scale_back_decal', bladeMesh, matBackScaleDecal, [L.faceW * 0.72, L.bladeH * 0.48], {
    face: '-z',
    surfaceOffset: 0.005,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Secondary: Left & Right Brass End-Caps + 1.5x Domed Rivets
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.016, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const capX = sx * (L.halfL - L.capW * 0.45);
    const cap = markNamedPart(makeMesh(`ruler_endcap_${sideTag}`, endCapGeo, matBrass));
    cap.position.set(capX, L.bladeCenterY, 0);
    animGroup.add(cap);

    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const rivet = makeMesh(`ruler_rivet_${sideTag}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
        rivet.position.set(capX, L.bladeCenterY + sy * (L.capH * 0.34), sz * (L.capD * 0.5 + 0.004));
        animGroup.add(rivet);
      }
    }
  }
  endCapGeo.dispose();
  rivetGeo.dispose();

  // Hero Asymmetry (+X End): Hanging Brass Grommet Ring + Leather Lanyard Loop
  const hangBaseX = L.halfL + 0.012;
  const collarGeo = makeLatheProfile([[0, -0.016], [0.026, -0.016], [0.032, 0], [0.026, 0.016], [0, 0.016]], 12);
  const hangCollar = makeMesh('ruler_hang_collar', collarGeo, matIron);
  hangCollar.rotation.z = -Math.PI * 0.5;
  hangCollar.position.set(hangBaseX, L.bladeCenterY + 0.02, 0);
  animGroup.add(hangCollar);
  collarGeo.dispose();

  const hangRingGeo = new THREE.TorusGeometry(L.rRing, 0.013, 8, 16);
  const hangRing = markNamedPart(makeMesh('ruler_hang_ring', hangRingGeo, matBrass));
  hangRing.position.set(hangBaseX + L.rRing * 0.72, L.bladeCenterY + 0.02, 0);
  animGroup.add(hangRing);
  hangRingGeo.dispose();

  const lanyardPts = [
    [hangBaseX + L.rRing * 1.15, L.bladeCenterY + 0.01, 0.010],
    [hangBaseX + L.rRing * 1.75, L.bladeCenterY - 0.09, 0.022],
    [hangBaseX + L.rRing * 1.55, L.bladeCenterY - 0.22, 0.0],
    [hangBaseX + L.rRing * 1.12, L.bladeCenterY - 0.14, -0.022],
    [hangBaseX + L.rRing * 1.15, L.bladeCenterY + 0.01, -0.010]
  ];
  const lanyardGeo = makeTaperedTube(lanyardPts, 0.012, 18, 8, { profile: 'strap', closed: true });
  const lanyardMesh = markNamedPart(makeMesh('ruler_lanyard_loop', lanyardGeo, matLeather));
  animGroup.add(lanyardMesh);
  lanyardGeo.dispose();

  // Mandatory Articulated Hinge (`lever_pivot` on -X End-Cap): Fold-Out 90° Brass Try-Square Stop
  const stopPivotX = -L.halfL + 0.024;
  const stopPivotZ = L.bladeD * 0.5 + 0.018;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [stopPivotX, L.bladeCenterY, stopPivotZ], {
    role: 'try_square_stop',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-90, 0] },
    defaultOpenRatio: Math.abs(cursorSlide)
  }));
  const leverOpenRad = -Math.abs(cursorSlide) * 1.15;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, leverOpenRad, 0] });

  const knuckleGeo = makeLatheProfile([[0, -0.09], [0.022, -0.09], [0.025, 0], [0.022, 0.09], [0, 0.09]], 10);
  const stopKnuckle = makeMesh('ruler_stop_knuckle', knuckleGeo, matIron);
  leverOffset.add(stopKnuckle);
  knuckleGeo.dispose();

  const stopArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.14], [0.16, -0.12], [0.18, 0.0], [0.16, 0.12], [0, 0.14]],
    0.022, 0.005, { axis: 'z', cornerRadius: 0.010, bevelSegments: 1 }
  ));
  const stopArm = markNamedPart(makeMesh('ruler_stop_arm', stopArmGeo, matBrass));
  stopArm.position.set(0.012, 0, 0.012);
  leverOffset.add(stopArm);
  stopArmGeo.dispose();

  const stopKnobGeo = new THREE.SphereGeometry(0.022, 10, 8);
  const stopKnob = makeMesh('ruler_stop_knob', stopKnobGeo, matGlow, false);
  stopKnob.position.set(0.145, 0, 0.028);
  leverOffset.add(stopKnob);
  stopKnobGeo.dispose();

  // Structure Knob 1: Heavy Drafting Cradle Stands vs Low-Profile Rubber Bumper Pads
  if (hasEndStands) {
    const footGeo = makeRoundedBox(0.24, 0.048, 0.44, 0.012, 2, 2.4);
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.18, 0], [0.18, 0], [0.11, L.standH + 0.03], [-0.11, L.standH + 0.03]],
      0.088, 0.008, { axis: 'x', cornerRadius: 0.012, bevelSegments: 1 }
    ));
    const clampJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.10, 0.026, 0.007, 1, 2.6));
    const thumbKnobGeo = makeLatheProfile([
      [0, 0], [0.012, 0], [0.012, 0.022], [0.028, 0.026], [0.028, 0.048], [0.020, 0.054], [0, 0.054]
    ], 12);

    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      const px = sx * L.standX;
      const foot = markNamedPart(makeMesh(`ruler_stand_foot_${sTag}`, footGeo, matRubber));
      foot.position.set(px, 0.024, 0);
      animGroup.add(foot);

      const cheek = markNamedPart(makeMesh(`ruler_stand_cradle_${sTag}`, cheekGeo, matIron));
      cheek.position.set(px, 0.036, 0);
      animGroup.add(cheek);

      for (const sz of [-1, 1]) {
        const jaw = makeMesh(`ruler_stand_jaw_${sTag}_${sz > 0 ? 'f' : 'b'}`, clampJawGeo, matBrass);
        jaw.position.set(px, L.bladeBotY + 0.042, sz * (L.bladeD * 0.5 + 0.015));
        animGroup.add(jaw);
      }

      const thumbKnob = makeMesh(`ruler_stand_knob_${sTag}`, thumbKnobGeo, matBrass);
      thumbKnob.rotation.x = -Math.PI * 0.5;
      thumbKnob.position.set(px, L.bladeBotY + 0.042, -(L.bladeD * 0.5 + 0.024));
      animGroup.add(thumbKnob);
    }
    footGeo.dispose();
    cheekGeo.dispose();
    clampJawGeo.dispose();
    thumbKnobGeo.dispose();

    const tieRod = markNamedPart(makeStrutBetween(
      'ruler_stand_tie_rod',
      [-L.standX, 0.095, 0],
      [L.standX, 0.095, 0],
      0.019,
      matIron,
      { embed: 0.03, radialSeg: 10, parent: animGroup }
    ));
    void tieRod;

    const tieCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.062, 0.062, 0.012, 1, 2.6));
    const tieCollar = makeMesh('ruler_tie_collar', tieCollarGeo, matBrass);
    tieCollar.position.set(0, 0.095, 0);
    animGroup.add(tieCollar);
    tieCollarGeo.dispose();
  } else {
    const padGeo = makeLatheProfile([[0, 0], [0.052, 0], [0.044, L.standH + 0.012], [0, L.standH + 0.012]], 12);
    const padOffsets = [-0.78, -0.26, 0.26, 0.78];
    for (const [idx, frac] of padOffsets.entries()) {
      const pad = makeMesh(`ruler_bumper_${idx + 1}`, padGeo, matRubber);
      pad.position.set(frac * L.halfL, 0, 0);
      animGroup.add(pad);
    }
    padGeo.dispose();
  }

  // Structure Knob 2: Sliding Brass Vernier Caliper Carriage (`drawer_cursor_pivot`)
  let cursorSocketParent = animGroup;
  let cursorSocketPos = [0, L.bladeTopY + 0.032, 0];

  if (hasCaliperCarriage) {
    const cursorPivot = markNamedPart(mountPivotAtLocal('drawer_cursor_pivot', animGroup, [0, L.bladeCenterY, 0], {
      role: 'vernier_cursor_slide',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: { x: [-L.slideLimit, L.slideLimit] },
      defaultOpenRatio: (cursorSlide + 1) * 0.5
    }));
    const cursorOffset = makeOffsetGroup(cursorPivot, 'cursor_slide_offset', [0, 0, 0], [cursorSlide * L.slideLimit, 0, 0]);
    const cW = 0.28;
    const cHalfH = L.bladeH * 0.5 + 0.032;
    const cD = L.bladeD + 0.072;

    const topBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(cW, 0.048, cD, 0.012, 2, 2.5));
    const topBridge = markNamedPart(makeMesh('cursor_top_bridge', topBridgeGeo, matBrass));
    topBridge.position.set(0, cHalfH, 0.006);
    cursorOffset.add(topBridge);
    topBridgeGeo.dispose();

    const botBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(cW, 0.044, cD, 0.012, 2, 2.5));
    const botBridge = markNamedPart(makeMesh('cursor_bottom_bridge', botBridgeGeo, matBrass));
    botBridge.position.set(0, -cHalfH, 0.006);
    cursorOffset.add(botBridge);
    botBridgeGeo.dispose();

    const cheekBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, L.bladeH + 0.052, 0.036, 0.008, 1, 2.5));
    for (const [cTag, cx] of [['l', 1], ['r', -1]]) {
      const frontCheek = makeMesh(`cursor_cheek_f_${cTag}`, cheekBarGeo, matIron);
      frontCheek.position.set(cx * (cW * 0.5 - 0.022), 0, L.bladeD * 0.5 + 0.028);
      cursorOffset.add(frontCheek);

      const backCheek = makeMesh(`cursor_cheek_b_${cTag}`, cheekBarGeo, matIron);
      backCheek.position.set(cx * (cW * 0.5 - 0.022), 0, -(L.bladeD * 0.5 + 0.022));
      cursorOffset.add(backCheek);
    }
    cheekBarGeo.dispose();

    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(cW - 0.06, L.bladeH * 0.56, 0.020, 0.006, 1, 2.5));
    const backPlate = makeMesh('cursor_back_plate', backPlateGeo, matBrass);
    backPlate.position.set(0, 0, -(L.bladeD * 0.5 + 0.024));
    cursorOffset.add(backPlate);
    backPlateGeo.dispose();

    const lensGeo = makeRoundedBox(cW - 0.088, L.bladeH * 0.78, 0.014, 0.005, 1, 2.4);
    const lensMesh = markNamedPart(makeMesh('cursor_magnifier_glass', lensGeo, matGlass, false));
    lensMesh.position.set(0, 0.006, L.bladeD * 0.5 + 0.030);
    cursorOffset.add(lensMesh);
    lensGeo.dispose();

    const reticleGeo = makeRoundedBox(0.010, L.bladeH * 0.72, 0.016, 0.003, 1, 2.6);
    const reticle = markNamedPart(makeMesh('cursor_reticle_needle', reticleGeo, matGlow, false));
    reticle.position.set(0, 0.006, L.bladeD * 0.5 + 0.038);
    cursorOffset.add(reticle);
    reticleGeo.dispose();

    const capGemBaseGeo = makeLatheProfile([[0, 0], [0.038, 0], [0.032, 0.024], [0, 0.024]], 10);
    const capGemBase = makeMesh('cursor_gem_bezel', capGemBaseGeo, matIron);
    capGemBase.position.set(0, cHalfH + 0.020, 0.006);
    cursorOffset.add(capGemBase);
    capGemBaseGeo.dispose();

    const statusGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030, 0)));
    const statusGem = markNamedPart(makeMesh('cursor_status_gem', statusGemGeo, matGlow, false));
    statusGem.position.set(0, cHalfH + 0.056, 0.006);
    cursorOffset.add(statusGem);
    statusGemGeo.dispose();

    const clampKnobGeo = makeLatheProfile([
      [0, 0], [0.016, 0], [0.016, 0.024], [0.036, 0.030], [0.036, 0.056], [0.026, 0.064], [0, 0.064]
    ], 12);
    const clampKnob = makeMesh('cursor_lock_thumbscrew', clampKnobGeo, matBrass);
    clampKnob.position.set(-0.085, cHalfH + 0.020, 0.006);
    cursorOffset.add(clampKnob);
    clampKnobGeo.dispose();

    cursorSocketParent = cursorOffset;
    cursorSocketPos = [0.085, cHalfH + 0.026, 0.006];
  }

  // Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.bladeTopY + 0.024, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.halfL - L.capW * 0.45, L.bladeTopY + 0.014, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', cursorSocketParent, cursorSocketPos, [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small', 'pickup']
  });

  addAutoCollider(bladeMesh, {
    name: 'col_ruler_blade',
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
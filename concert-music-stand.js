// Asset: concert_music_stand | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'concert_music_stand',
  name: 'Concert Music Stand',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'adjustable_desk',
    'sheet_music_holder',
    'stage_lighting',
    'customizable_colorway'
  ],
  sceneTags: ['music', 'stage', 'orchestra', 'stand', 'furniture', 'concert', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the tilting music desk for sheet music folders, tablets, or scores',
    slot_1: 'Bottom shelf ledge for conductor baton, pencils, or tuning fork',
    top_stack: 'Top desk rim for clip-on orchestral lamp or compact metronome'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orchestra_matte',
      options: ['orchestra_matte', 'walnut_brass', 'studio_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    hasClipLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSheetMusic: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Orchestra Stage Stand',
      values: {
        colorway: 'orchestra_matte',
        accentColor: '',
        standHeight: 1.05,
        hasClipLamp: true,
        hasSheetMusic: true,
        openAmount: 0.35,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Seated Practice Stand',
      values: {
        colorway: 'studio_chrome',
        accentColor: '',
        standHeight: 0.80,
        hasClipLamp: false,
        hasSheetMusic: false,
        openAmount: 0.25,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Tall Conductor Stand',
      values: {
        colorway: 'walnut_brass',
        accentColor: '',
        standHeight: 1.35,
        hasClipLamp: true,
        hasSheetMusic: true,
        openAmount: 0.50,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Pit Orchestra Night',
      values: {
        colorway: 'orchestra_matte',
        accentColor: '#FF9E2C',
        standHeight: 1.10,
        hasClipLamp: true,
        hasSheetMusic: true,
        openAmount: 0.40,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Flat Walnut Lectern',
      values: {
        colorway: 'walnut_brass',
        accentColor: '#00E5FF',
        standHeight: 0.95,
        hasClipLamp: false,
        hasSheetMusic: true,
        openAmount: 0.80,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'stage_conductor_podium',
    'orchestra_cello_stool',
    'acoustic_studio_mic_stand',
    'grand_concert_piano'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeCogPoints, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orchestra_matte', 'walnut_brass', 'studio_chrome'], 'orchestra_matte');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.80, 1.35, 1.05);
  const hasClipLamp = options.hasClipLamp !== undefined ? Boolean(options.hasClipLamp) : true;
  const hasSheetMusic = options.hasSheetMusic !== undefined ? Boolean(options.hasSheetMusic) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasClipLamp, hasSheetMusic, openAmount, nightMode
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
    orchestra_matte: {
      desk: '#2C313A', deskRough: 0.56, deskMetal: 0.24,
      frame: '#373E49', trim: '#D4A24C', rubber: '#1F2329',
      paper: '#F7F1E1', binding: '#263244', glow: '#FF9E2C'
    },
    walnut_brass: {
      desk: '#7B4E2D', deskRough: 0.72, deskMetal: 0.04,
      frame: '#3A322C', trim: '#E0B252', rubber: '#26211D',
      paper: '#FAF3E0', binding: '#5E242C', glow: '#FFB84D'
    },
    studio_chrome: {
      desk: '#C2CCD6', deskRough: 0.34, deskMetal: 0.52,
      frame: '#4E5663', trim: '#DCE4EC', rubber: '#22262E',
      paper: '#F4F7FA', binding: '#2F5597', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.orchestra_matte;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const hubBotY = 0.048 * S;
  const hubTopY = 0.165 * S;
  const tripodRadius = 0.285 * S;
  const footH = 0.028 * S;
  const clutchY = standHeight * 0.56;
  const hingeY = standHeight;
  const hingeZ = -0.012 * S;
  const deskW = 0.52 * S;
  const deskH = 0.35 * S;
  const deskThick = 0.018 * S;
  const ledgeD = 0.058 * S;
  const tiltRad = -(0.28 + openAmount * 0.96);

  const L = strictLayout({
    S,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45),
    hubBotY, hubTopY, tripodRadius, footH,
    clutchY, hingeY, hingeZ,
    deskW, deskH, deskThick, ledgeD, tiltRad,
    rHub: 0.036 * S,
    rLowerTube: 0.018 * S,
    rUpperRod: 0.012 * S,
    rFoot: 0.024 * S,
    rKnob: 0.026 * S
  });

  const matDesk = makeMat('mat_stand_desk', colorway === 'walnut_brass' ? 'wood_natural' : 'primary_surface', {
    color: pal.desk, roughness: pal.deskRough, metalness: pal.deskMetal,
    microKind: colorway === 'walnut_brass' ? 'wood' : 'metal'
  });
  const matFrame = makeMat('mat_stand_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal'
  });
  const matTrim = makeMat('mat_stand_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matKnurl = makeMat('mat_stand_knurl', 'secondary_trim', {
    color: pal.frame, roughness: 0.64, metalness: 0.28, microKind: 'knurled_grip'
  });
  const matPaper = makeMat('mat_stand_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.82, metalness: 0.0
  });
  const matBinding = makeMat('mat_stand_binding', 'secondary_trim', {
    color: pal.binding, roughness: 0.72, metalness: 0.04, microKind: 'leather'
  });
  const matCork = makeMat('mat_stand_cork', 'wood_natural', {
    color: '#C79B68', roughness: 0.84, metalness: 0.02, microKind: 'cork'
  });
  const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orchestra_matte;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_desk) {
      matByName.mat_stand_desk.color.set(p.desk);
      setBasePbr(matByName.mat_stand_desk, { roughness: p.deskRough, metalness: p.deskMetal });
    }
    if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
    if (matByName.mat_stand_knurl) matByName.mat_stand_knurl.color.set(p.frame);
    if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_stand_paper) matByName.mat_stand_paper.color.set(p.paper);
    if (matByName.mat_stand_binding) matByName.mat_stand_binding.color.set(p.binding);
    if (matByName.mat_stand_glow) {
      matByName.mat_stand_glow.color.set(g);
      setDayEmissive(matByName.mat_stand_glow, g, 0.18);
      setNightEmissive(matByName.mat_stand_glow, g, 1.65);
    }
  });

  // 1. Tripod Base & Central Hub
  const hubGeo = makeLatheProfile([
    [0, L.hubBotY],
    [L.rHub * 0.78, L.hubBotY],
    [L.rHub * 0.92, L.hubBotY + 0.016 * S],
    [L.rHub * 0.84, L.hubBotY + 0.042 * S],
    [L.rHub * 1.04, L.hubBotY + 0.068 * S],
    [L.rHub * 1.00, L.hubTopY - 0.016 * S],
    [L.rLowerTube * 1.35, L.hubTopY],
    [0, L.hubTopY]
  ], 14);
  const hubMesh = markNamedPart(makeMesh('stand_tripod_hub', hubGeo, matFrame));
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const hubCollarGeo = makeLatheProfile([
    [0, L.hubTopY - 0.008 * S],
    [L.rLowerTube * 1.48, L.hubTopY - 0.008 * S],
    [L.rLowerTube * 1.42, L.hubTopY + 0.016 * S],
    [L.rLowerTube * 1.15, L.hubTopY + 0.024 * S],
    [0, L.hubTopY + 0.024 * S]
  ], 14);
  animGroup.add(makeMesh('stand_hub_trim_collar', hubCollarGeo, matTrim));
  hubCollarGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 1.06, 0],
    [L.rFoot * 0.96, L.footH * 0.55],
    [L.rFoot * 0.72, L.footH],
    [0, L.footH]
  ], 12);
  const boltCapGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  const legAnglesDeg = [60, 180, 300];
  for (const [idx, deg] of legAnglesDeg.entries()) {
    const rad = (deg * Math.PI) / 180;
    const dx = Math.sin(rad);
    const dz = Math.cos(rad);
    const fx = dx * L.tripodRadius;
    const fz = dz * L.tripodRadius;
    const tag = idx === 0 ? 'fl' : (idx === 1 ? 'b' : 'fr');

    const foot = markNamedPart(makeMesh(`stand_foot_${tag}`, footGeo, matRubber));
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);

    makeStrutBetween(
      `stand_tripod_leg_${tag}`,
      [dx * L.rHub * 0.72, L.hubBotY + 0.072 * S, dz * L.rHub * 0.72],
      [fx, L.footH * 0.75, fz],
      [0.0135 * S, 0.0115 * S],
      matFrame,
      { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }
    );

    makeStrutBetween(
      `stand_tripod_brace_${tag}`,
      [dx * L.rHub * 0.65, L.hubBotY + 0.018 * S, dz * L.rHub * 0.65],
      [fx * 0.56, L.footH + 0.036 * S, fz * 0.56],
      0.0085 * S,
      matTrim,
      { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
    );

    const clevisBolt = makeMesh(`stand_hub_bolt_${tag}`, boltCapGeo, matTrim);
    clevisBolt.position.set(dx * (L.rHub + 0.004 * S), L.hubBotY + 0.074 * S, dz * (L.rHub + 0.004 * S));
    animGroup.add(clevisBolt);
  }
  footGeo.dispose();
  boltCapGeo.dispose();

  // 2. Telescoping Vertical Mast & Clutch Assembly
  const lowerTubeGeo = makeLatheProfile([
    [0, L.hubTopY - 0.015 * S],
    [L.rLowerTube, L.hubTopY - 0.015 * S],
    [L.rLowerTube, L.clutchY],
    [0, L.clutchY]
  ], 14);
  const lowerTube = markNamedPart(makeMesh('stand_mast_lower', lowerTubeGeo, matFrame));
  animGroup.add(lowerTube);
  lowerTubeGeo.dispose();

  const clutchGeo = makeLatheProfile([
    [0, L.clutchY - 0.028 * S],
    [L.rLowerTube * 1.48, L.clutchY - 0.028 * S],
    [L.rLowerTube * 1.56, L.clutchY - 0.012 * S],
    [L.rLowerTube * 1.56, L.clutchY + 0.018 * S],
    [L.rLowerTube * 1.38, L.clutchY + 0.032 * S],
    [L.rUpperRod * 1.32, L.clutchY + 0.042 * S],
    [0, L.clutchY + 0.042 * S]
  ], 14);
  const clutchMesh = markNamedPart(makeMesh('stand_height_clutch', clutchGeo, matKnurl));
  animGroup.add(clutchMesh);
  clutchGeo.dispose();

  const clutchBoss = makeMesh(
    'stand_clutch_boss',
    bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.034 * S, 0.030 * S, 0.007 * S, 2, L.smoothness)),
    matTrim
  );
  clutchBoss.position.set(L.rLowerTube * 1.52, L.clutchY, 0);
  animGroup.add(clutchBoss);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.rLowerTube * 2.15, L.clutchY, 0], {
    role: 'clamp_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-45, 10] }
  }));
  const leverArm = makeMesh(
    'stand_clutch_lever',
    bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.056 * S, 0.018 * S, 0.006 * S, 2, L.smoothness)),
    matTrim
  );
  leverArm.position.set(0.006 * S, -0.018 * S, 0);
  const leverTip = makeMesh('stand_clutch_lever_tip', new THREE.SphereGeometry(0.012 * S, 8, 6), matRubber);
  leverTip.position.set(0.006 * S, -0.048 * S, 0);
  leverPivot.add(leverArm, leverTip);

  const upperRodGeo = makeLatheProfile([
    [0, L.clutchY + 0.01 * S],
    [L.rUpperRod, L.clutchY + 0.01 * S],
    [L.rUpperRod, L.hingeY - 0.015 * S],
    [L.rUpperRod * 1.35, L.hingeY - 0.005 * S],
    [0, L.hingeY - 0.005 * S]
  ], 14);
  const upperRod = markNamedPart(makeMesh('stand_mast_upper', upperRodGeo, matTrim));
  animGroup.add(upperRod);
  upperRodGeo.dispose();

  // Asymmetric Bow / Tuning Fork Side Hook on Right (-X)
  const hookClamp = makeMesh(
    'stand_accessory_clamp',
    bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.036 * S, 0.006 * S, 2, L.smoothness)),
    matFrame
  );
  hookClamp.position.set(-0.008 * S, L.clutchY + 0.13 * S, 0);
  animGroup.add(hookClamp);

  const hookCurve = makeTaperedTube(
    [
      [-0.022 * S, L.clutchY + 0.13 * S, 0],
      [-0.062 * S, L.clutchY + 0.128 * S, 0.012 * S],
      [-0.072 * S, L.clutchY + 0.114 * S, 0.022 * S],
      [-0.066 * S, L.clutchY + 0.136 * S, 0.028 * S]
    ],
    [0.0055 * S, 0.005 * S, 0.0045 * S, 0.004 * S],
    12, 8
  );
  const sideHook = markNamedPart(makeMesh('stand_bow_hook', hookCurve, matTrim));
  animGroup.add(sideHook);
  hookCurve.dispose();

  // 3. Top Tilt Clevis & Tension Knob
  const clevisBase = makeMesh(
    'stand_clevis_base',
    bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.034 * S, 0.044 * S, 0.008 * S, 2, L.smoothness)),
    matFrame
  );
  clevisBase.position.set(0, L.hingeY - 0.018 * S, L.hingeZ);
  animGroup.add(clevisBase);

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.046 * S, 0.038 * S, 0.005 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`stand_clevis_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
    cheek.position.set(sx * 0.022 * S, L.hingeY + 0.002 * S, L.hingeZ);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.074 * S, 10);
  const hingePin = makeMesh('stand_hinge_pin', hingePinGeo, matTrim);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0.006 * S, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(6, L.rKnob, L.rKnob * 0.72, 0.45),
    0.020 * S,
    0.004 * S,
    { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }
  ));
  const tensionKnob = markNamedPart(makeMesh('stand_tilt_tension_knob', knobGeo, matKnurl));
  tensionKnob.position.set(0.046 * S, L.hingeY, L.hingeZ);
  animGroup.add(tensionKnob);
  knobGeo.dispose();

  // 4. Articulated Tilting Music Desk (lid_pivot -> lid_tilt_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 15] },
    defaultOpenRatio: openAmount
  }));
  const deskOffset = makeOffsetGroup(lidPivot, 'lid_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  const deskCenterY = 0.045 * S;
  const deskCenterZ = 0.030 * S;

  // Rear Mounting Flange & Stiffener Ribs (Back 3/4 Polish)
  const rearMount = makeMesh(
    'desk_rear_mount_block',
    bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.026 * S, 0.007 * S, 2, L.smoothness)),
    matFrame
  );
  rearMount.position.set(0, 0.006 * S, 0.012 * S);
  deskOffset.add(rearMount);

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `desk_rear_rib_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.022 * S, 0.012 * S, 0.016 * S],
      [sx * (L.deskW * 0.34), deskCenterY + L.deskH * 0.28, deskCenterZ - L.deskThick * 0.45],
      0.007 * S,
      matFrame,
      { parent: deskOffset, embed: 0.008 * S, radialSeg: 8 }
    );
  }

  // Main Sculpted Desk Backplate
  const deskPlateGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.deskW, L.deskH, L.deskThick, 0.012 * S, 2, L.smoothness)
  );
  const deskPlate = markNamedPart(makeMesh('desk_main_plate', deskPlateGeo, matDesk));
  deskPlate.position.set(0, deskCenterY, deskCenterZ);
  deskOffset.add(deskPlate);
  deskPlateGeo.dispose();

  // Front Recessed Acoustic Frame Trim
  const frontFrameGeo = makeRecessedPanel(
    L.deskW - 0.036 * S,
    L.deskH - 0.036 * S,
    0.014 * S,
    0.020 * S,
    0.008 * S,
    0.004 * S,
    { upAxis: '+z' }
  );
  const frontFrame = makeMesh('desk_front_frame', frontFrameGeo, matFrame);
  frontFrame.position.set(0, deskCenterY, deskCenterZ + L.deskThick * 0.5 + 0.004 * S);
  deskOffset.add(frontFrame);
  frontFrameGeo.dispose();

  // Rear Brand Medallion Decal (-Z Face)
  const matRearBadge = makeCanvasDecal('mat_stand_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SYMPHONIA', w * 0.5, h * 0.40, w - 40);
    ctx2d.fillStyle = '#C8D0DA';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CONCERT SERIES', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('desk_rear_emblem', deskPlate, matRearBadge, [0.15 * S, 0.072 * S], {
    face: '-z',
    offsetUV: [0, 0.065 * S],
    surfaceOffset: 0.0045 * S,
    parent: deskOffset
  });

  // Bottom Shelf Ledge & Pencil-Stop Lip
  const ledgeY = deskCenterY - L.deskH * 0.5 + 0.008 * S;
  const ledgeZ = deskCenterZ + L.deskThick * 0.5 + L.ledgeD * 0.5 - 0.004 * S;
  const shelfLedge = markNamedPart(makeMesh(
    'desk_bottom_ledge',
    bakeConvexEdgeHighlight(makeRoundedBox(L.deskW + 0.010 * S, 0.016 * S, L.ledgeD, 0.005 * S, 2, L.smoothness)),
    matDesk
  ));
  shelfLedge.position.set(0, ledgeY, ledgeZ);
  deskOffset.add(shelfLedge);

  const lipBead = makeMesh(
    'desk_ledge_front_lip',
    bakeConvexEdgeHighlight(makeRoundedBox(L.deskW + 0.008 * S, 0.014 * S, 0.010 * S, 0.004 * S, 1, L.smoothness)),
    matTrim
  );
  lipBead.position.set(0, ledgeY + 0.010 * S, ledgeZ + L.ledgeD * 0.5 - 0.005 * S);
  deskOffset.add(lipBead);

  // Twin Spring-Loaded Page Retainer Clips
  const clipBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, L.smoothness));
  const clipFingerGeo = makeTaperedTube(
    [[0, 0, 0], [0, 0.048 * S, -0.004 * S], [0, 0.082 * S, -0.002 * S]],
    [0.0045 * S, 0.0038 * S, 0.0035 * S],
    8, 8
  );
  for (const sx of [-1, 1]) {
    const cx = sx * (L.deskW * 0.36);
    const cz = ledgeZ + L.ledgeD * 0.24;
    const tag = sx > 0 ? 'l' : 'r';
    const clipBase = makeMesh(`desk_page_clip_base_${tag}`, clipBaseGeo, matTrim);
    clipBase.position.set(cx, ledgeY + 0.014 * S, cz);
    const clipFinger = markNamedPart(makeMesh(`desk_page_clip_${tag}`, clipFingerGeo, matTrim));
    clipFinger.position.set(cx, ledgeY + 0.020 * S, cz);
    deskOffset.add(clipBase, clipFinger);
  }
  clipBaseGeo.dispose();
  clipFingerGeo.dispose();

  // 5. Optional Sheet Music Score & Conductor Baton (Structure Knob #1)
  if (hasSheetMusic) {
    const scoreW = L.deskW * 0.80;
    const scoreH = L.deskH * 0.84;
    const pageW = scoreW * 0.485;
    const scoreY = ledgeY + 0.010 * S + scoreH * 0.5;
    const scoreZ = deskCenterZ + L.deskThick * 0.5 + 0.015 * S;

    const spineMesh = makeMesh(
      'score_spine',
      makeRoundedBox(0.018 * S, scoreH + 0.008 * S, 0.010 * S, 0.004 * S, 1, L.smoothness),
      matBinding
    );
    spineMesh.position.set(0, scoreY, scoreZ - 0.002 * S);
    deskOffset.add(spineMesh);

    const matScoreDecal = makeCanvasDecal('mat_sheet_music_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FAF3E0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D8CCB4';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#2A2520';
      ctx2d.font = 'bold 26px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('OPUS 10 · ALLEGRO', w * 0.5, 48, w - 48);
      ctx2d.strokeStyle = '#3B342D';
      ctx2d.lineWidth = 2;
      for (let s = 0; s < 5; s++) {
        const sy = 92 + s * 78;
        for (let ln = 0; ln < 5; ln++) {
          ctx2d.beginPath();
          ctx2d.moveTo(32, sy + ln * 9);
          ctx2d.lineTo(w - 32, sy + ln * 9);
          ctx2d.stroke();
        }
        ctx2d.fillStyle = '#1E1A16';
        for (let n = 0; n < 7; n++) {
          const nx = 64 + n * 56;
          const ny = sy + ((s * 3 + n * 2) % 5) * 9;
          ctx2d.beginPath();
          ctx2d.ellipse(nx, ny, 7, 5, -0.3, 0, Math.PI * 2);
          ctx2d.fill();
          ctx2d.fillRect(nx + 5, ny - 26, 2.5, 26);
        }
      }
    }, { width: 512, height: 512, roughness: 0.82, metalness: 0.0 });

    const pageGeo = makeRoundedBox(pageW, scoreH, 0.008 * S, 0.002 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const pageMesh = markNamedPart(makeMesh(`score_page_${tag}`, pageGeo, matPaper));
      pageMesh.position.set(sx * (pageW * 0.5 + 0.006 * S), scoreY, scoreZ);
      pageMesh.rotation.y = -sx * 0.035;
      deskOffset.add(pageMesh);

      mountSurfaceDecal(`score_notes_${tag}`, pageMesh, matScoreDecal, [pageW * 0.92, scoreH * 0.92], {
        face: '+z',
        surfaceOffset: 0.003 * S,
        parent: deskOffset
      });
    }
    pageGeo.dispose();

    // Conductor Baton resting on bottom shelf lip
    const batonGripGeo = makeLatheProfile([
      [0, 0],
      [0.0075 * S, 0.004 * S],
      [0.0085 * S, 0.022 * S],
      [0.0055 * S, 0.048 * S],
      [0, 0.050 * S]
    ], 10);
    const batonGrip = makeMesh('conductor_baton_grip', batonGripGeo, matCork);
    batonGrip.rotation.z = -Math.PI * 0.5;
    batonGrip.position.set(-0.14 * S, ledgeY + 0.015 * S, ledgeZ + 0.006 * S);
    deskOffset.add(batonGrip);
    batonGripGeo.dispose();

    const batonShaftGeo = makeLatheProfile([
      [0, 0],
      [0.0045 * S, 0],
      [0.0020 * S, 0.26 * S],
      [0, 0.262 * S]
    ], 8);
    const batonShaft = markNamedPart(makeMesh('conductor_baton_shaft', batonShaftGeo, matPaper));
    batonShaft.rotation.z = -Math.PI * 0.5;
    batonShaft.position.set(-0.095 * S, ledgeY + 0.015 * S, ledgeZ + 0.006 * S);
    deskOffset.add(batonShaft);
    batonShaftGeo.dispose();
  }

  // 6. Optional Clip-On Orchestral Stand Light (Structure Knob #2 & Night Focal)
  if (hasClipLamp) {
    const topRimY = deskCenterY + L.deskH * 0.5;
    const clampBody = markNamedPart(makeMesh(
      'clip_lamp_clamp',
      bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, 0.044 * S, 0.008 * S, 2, L.smoothness)),
      matFrame
    ));
    clampBody.position.set(0, topRimY + 0.004 * S, deskCenterZ);
    deskOffset.add(clampBody);

    const powerLed = makeMesh('clip_lamp_power_led', new THREE.SphereGeometry(0.0055 * S, 8, 6), matGlow, false);
    powerLed.position.set(0.018 * S, topRimY + 0.008 * S, deskCenterZ + 0.022 * S);
    deskOffset.add(powerLed);

    const neckGeo = makeTaperedTube(
      [
        [0, topRimY + 0.018 * S, deskCenterZ],
        [0, topRimY + 0.088 * S, deskCenterZ - 0.006 * S],
        [0, topRimY + 0.132 * S, deskCenterZ + 0.044 * S],
        [0, topRimY + 0.118 * S, deskCenterZ + 0.105 * S]
      ],
      [0.0085 * S, 0.0075 * S, 0.0072 * S, 0.0075 * S],
      16, 10
    );
    const gooseneck = markNamedPart(makeMesh('clip_lamp_gooseneck', neckGeo, matKnurl));
    deskOffset.add(gooseneck);
    neckGeo.dispose();

    const hoodGroup = makeOffsetGroup(deskOffset, 'clip_lamp_hood_offset', {
      rot: [0.38, 0, 0],
      pos: [0, topRimY + 0.116 * S, deskCenterZ + 0.112 * S]
    });
    const lampHood = markNamedPart(makeMesh(
      'clip_lamp_hood',
      bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.026 * S, 0.042 * S, 0.008 * S, 2, L.smoothness)),
      matFrame
    ));
    const lampTrim = makeMesh(
      'clip_lamp_hood_trim',
      bakeConvexEdgeHighlight(makeRoundedBox(0.226 * S, 0.008 * S, 0.046 * S, 0.003 * S, 1, L.smoothness)),
      matTrim
    );
    lampTrim.position.set(0, 0.012 * S, 0);
    const ledBar = makeMesh(
      'clip_lamp_led_bar',
      makeRoundedBox(0.19 * S, 0.010 * S, 0.024 * S, 0.004 * S, 1, 2.4),
      matGlow,
      false
    );
    ledBar.position.set(0, -0.012 * S, 0);
    hoodGroup.add(lampHood, lampTrim, ledBar);
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', deskOffset, [0, deskCenterY, deskCenterZ + L.deskThick * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });
  addSocket('slot_1', deskOffset, [0, ledgeY + 0.016 * S, ledgeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', deskOffset, [0, deskCenterY + L.deskH * 0.5, deskCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(deskOffset, {
    name: 'col_stand_desk',
    type: 'box',
    parentNode: deskOffset,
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
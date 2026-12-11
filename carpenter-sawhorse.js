// Asset: carpenter_sawhorse | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl-craft folding A-frame carpenter sawhorse with steel saddle brackets, quick-clamp lever, sliding under-beam tool tray, lower slatted shelf, clamped oak workpiece, and clip-on workshop LED task lamp.
// Rig: hinge_mechanism (lever_pivot + drawer_tray_pivot) | Sockets: top_stack, interior_socket, slot_1, slot_2

export const meta = {
  id: 'carpenter_sawhorse',
  name: 'Carpenter Sawhorse',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'crafting_station', 'surface_support', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['carpenter', 'sawhorse', 'woodworking', 'workshop', 'crafting', 'bench', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of sawhorse beam or workpiece for resting planks, toolboxes, or small props',
    interior_socket: 'Inside sliding under-beam tool tray for fasteners, nails, or small pickups',
    slot_1: 'Left top-beam rest point for lumber support or hand tools',
    slot_2: 'Right top-beam rest point for lumber support or hand tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'workshop_pine',
      options: ['workshop_pine', 'walnut_artisan', 'jobsite_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamLength: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    workshopKit: {
      type: 'select',
      group: 'structure',
      default: 'full_kit',
      options: ['full_kit', 'shelf_only', 'bare_frame']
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
      label: 'Workshop Pine Sawhorse',
      values: { colorway: 'workshop_pine', accentColor: '', beamLength: 1.05, workshopKit: 'full_kit', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Frame',
      values: { colorway: 'jobsite_steel', accentColor: '', beamLength: 0.80, workshopKit: 'bare_frame', openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Artisan Benchhorse',
      values: { colorway: 'walnut_artisan', accentColor: '', beamLength: 1.35, workshopKit: 'full_kit', openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Worklight',
      values: { colorway: 'jobsite_steel', accentColor: '#FF9E2C', beamLength: 1.10, workshopKit: 'full_kit', openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Artisan Shelf Sawhorse',
      values: { colorway: 'walnut_artisan', accentColor: '#3FB950', beamLength: 0.95, workshopKit: 'shelf_only', openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'carpenter_workbench',
    'wooden_tool_chest',
    'hand_saw_rack',
    'stacked_lumber_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['workshop_pine', 'walnut_artisan', 'jobsite_steel'], 'workshop_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamLength = clamp(options.beamLength, 0.80, 1.35, 1.05);
  const workshopKit = pick(options.workshopKit, ['full_kit', 'shelf_only', 'bare_frame'], 'full_kit');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamLength, workshopKit, openAmount, nightMode, scale: scaleVal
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
    workshop_pine:  { wood: '#B37D48', darkWood: '#7A4E29', plank: '#C9975E', steel: '#4B5563', brass: '#D4A24C', rubber: '#2D3138', accent: '#E05A2B', led: '#FF9E2C' },
    walnut_artisan: { wood: '#6E472B', darkWood: '#4A2E1A', plank: '#A87644', steel: '#3A414A', brass: '#DFB054', rubber: '#262A30', accent: '#2F6FD6', led: '#FFD27A' },
    jobsite_steel:  { wood: '#9E7346', darkWood: '#634529', plank: '#C49A68', steel: '#7D8996', brass: '#D9A74A', rubber: '#23272E', accent: '#E69B1E', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.workshop_pine;
  const accentHex = resolveHex(accentColor, pal.accent);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const hasToolShelf = workshopKit === 'shelf_only' || workshopKit === 'full_kit';
  const hasWorkpiece = workshopKit === 'full_kit';

  const totalH = 0.78 * S;
  const beamW = beamLength * S;
  const beamH = 0.105 * S;
  const beamD = 0.116 * S;
  const beamY = totalH - beamH * 0.5;
  const padH = 0.012 * S;
  const beamTopY = totalH + padH - 0.002 * S;

  const footH = 0.032 * S;
  const legTopXAbs = beamW * 0.5 - 0.125 * S;
  const legBotXAbs = beamW * 0.5 - 0.038 * S;
  const legTopY = totalH - beamH + 0.024 * S;
  const legBotY = footH * 0.62;
  const legTopZAbs = beamD * 0.27;
  const legBotZAbs = 0.285 * S;

  const gussetY = totalH * 0.62;
  const shelfY = totalH * 0.34;
  const trayW = Math.min(0.34 * S, beamW * 0.42);
  const trayH = 0.056 * S;
  const trayD = 0.145 * S;
  const trayY = beamY - beamH * 0.5 - trayH * 0.5 - 0.012 * S;
  const clampX = beamW * 0.24;

  const L = strictLayout({
    S, totalH, beamW, beamH, beamD, beamY, padH, beamTopY,
    footH, legTopXAbs, legBotXAbs, legTopY, legBotY, legTopZAbs, legBotZAbs,
    gussetY, shelfY, trayW, trayH, trayD, trayY, clampX
  });

  const evalLegXZ = (yVal) => {
    const t = (yVal - L.legBotY) / (L.legTopY - L.legBotY);
    return {
      xAbs: L.legBotXAbs + (L.legTopXAbs - L.legBotXAbs) * t,
      zAbs: L.legBotZAbs + (L.legTopZAbs - L.legBotZAbs) * t
    };
  };

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const matWood = makeMat('mat_sawhorse_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_sawhorse_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matPlank = makeMat('mat_sawhorse_plank', 'wood_natural', {
    color: pal.plank, roughness: 0.68, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matSteel = makeMat('mat_sawhorse_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_sawhorse_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_sawhorse_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_sawhorse_accent', 'primary_surface', {
    color: accentHex, roughness: 0.44, metalness: 0.06, surfaceFinish: 'satin'
  });
  const matLed = makeMat('mat_sawhorse_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.workshop_pine;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_sawhorse_wood) matByName.mat_sawhorse_wood.color.set(p.wood);
    if (matByName.mat_sawhorse_dark_wood) matByName.mat_sawhorse_dark_wood.color.set(p.darkWood);
    if (matByName.mat_sawhorse_plank) matByName.mat_sawhorse_plank.color.set(p.plank);
    if (matByName.mat_sawhorse_steel) matByName.mat_sawhorse_steel.color.set(p.steel);
    if (matByName.mat_sawhorse_brass) matByName.mat_sawhorse_brass.color.set(p.brass);
    if (matByName.mat_sawhorse_rubber) matByName.mat_sawhorse_rubber.color.set(p.rubber);
    if (matByName.mat_sawhorse_accent) matByName.mat_sawhorse_accent.color.set(aHex);
    if (matByName.mat_sawhorse_led) {
      matByName.mat_sawhorse_led.color.set(lHex);
      setDayEmissive(matByName.mat_sawhorse_led, lHex, 0.16);
      setNightEmissive(matByName.mat_sawhorse_led, lHex, 1.65);
    }
  });

  // 1. Top Timber Beam + Non-Slip Grip Pad + End Caps + Ruler/Badge Decals
  const beamGeo = makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.014 * S, 2, smooth);
  const beamMesh = markNamedPart(makeMesh('sawhorse_top_beam', beamGeo, matWood));
  beamMesh.position.set(0, L.beamY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const padGeo = makeRoundedBox(L.beamW - 0.09 * S, L.padH, L.beamD - 0.026 * S, 0.005 * S, 1, 2.5);
  const padMesh = markNamedPart(makeMesh('beam_grip_pad', padGeo, matRubber));
  padMesh.position.set(0, L.totalH + L.padH * 0.5 - 0.002 * S, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.beamH + 0.010 * S, L.beamD + 0.010 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`beam_end_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matSteel);
    cap.position.set(sx * (L.beamW * 0.5 + 0.002 * S), L.beamY, 0);
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_beam_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6C97A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2814';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#2B1D0E';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    for (let i = 0; i <= 20; i++) {
      const tx = 20 + ((w - 40) * i) / 20;
      const tickH = i % 5 === 0 ? 44 : (i % 2 === 0 ? 28 : 18);
      ctx2d.fillRect(tx - 2, 6, 4, tickH);
      if (i % 5 === 0) {
        ctx2d.fillText(`${i * 5}`, tx, h - 18, 44);
      }
    }
  }, { width: 512, height: 112, roughness: 0.42, metalness: 0.20 });

  mountSurfaceDecal('beam_front_ruler', beamMesh, matRulerDecal, [L.beamW * 0.62, L.beamH * 0.48], {
    face: '+z',
    offsetUV: [-L.beamW * 0.08, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBadgeDecal = makeCanvasDecal('mat_beam_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E343D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F3E5C8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('WORKSHOP NO.4', w * 0.5, h * 0.46, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('MAX LOAD 250 KG', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.35 });

  mountSurfaceDecal('beam_back_badge', beamMesh, matBadgeDecal, [0.24 * S, L.beamH * 0.56], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Splayed A-Frame Legs, Saddle Brackets, Rubber Feet, Gussets & Folding Stays
  const footGeo = makeRoundedBox(0.082 * S, L.footH, 0.092 * S, 0.012 * S, 2, smooth);
  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, L.beamH + 0.020 * S, L.beamD + 0.020 * S, 0.010 * S, 1, 2.6));
  const rBolt = 0.010 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.016 * S, 6);
  boltGeo.rotateX(Math.PI * 0.5);

  const gussetPos = evalLegXZ(L.gussetY);
  const shelfPos = evalLegXZ(L.shelfY);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';

    const saddle = markNamedPart(makeMesh(`saddle_bracket_${sideTag}`, saddleGeo, matSteel));
    saddle.position.set(sx * L.legTopXAbs, L.beamY - 0.004 * S, 0);
    animGroup.add(saddle);

    for (const sz of [-1, 1]) {
      const fbTag = sz > 0 ? 'f' : 'b';
      const pBot = [sx * L.legBotXAbs, L.legBotY, sz * L.legBotZAbs];
      const pTop = [sx * L.legTopXAbs, L.legTopY, sz * L.legTopZAbs];
      const legGeo = makeTaperedTube([pBot, pTop], [0.027 * S, 0.030 * S], 6, 8, {
        profile: 'rect', aspect: 1.45, squareness: 0.78, normalHint: [1, 0, 0]
      });
      const legMesh = markNamedPart(makeMesh(`sawhorse_leg_${sideTag}_${fbTag}`, legGeo, matWood));
      animGroup.add(legMesh);
      legGeo.dispose();

      const foot = makeMesh(`sawhorse_foot_${sideTag}_${fbTag}`, footGeo, matRubber);
      foot.position.set(sx * L.legBotXAbs, L.footH * 0.5, sz * L.legBotZAbs);
      animGroup.add(foot);

      for (const bx of [-0.032 * S, 0.032 * S]) {
        const bolt = makeMesh(`saddle_bolt_${sideTag}_${fbTag}_${bx > 0 ? '1' : '2'}`, boltGeo, matBrass);
        bolt.position.set(sx * L.legTopXAbs + bx, L.beamY - 0.014 * S, sz * (L.beamD * 0.5 + 0.014 * S));
        animGroup.add(bolt);
      }
    }

    // Upper A-Frame Steel Gusset Plate
    const gussetHalfZ = gussetPos.zAbs + 0.012 * S;
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-gussetHalfZ * 0.72, 0.044 * S],
        [gussetHalfZ * 0.72, 0.044 * S],
        [gussetHalfZ, -0.044 * S],
        [-gussetHalfZ, -0.044 * S]
      ],
      0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const gusset = markNamedPart(makeMesh(`aframe_gusset_${sideTag}`, gussetGeo, matSteel));
    gusset.position.set(sx * (gussetPos.xAbs + 0.026 * S), L.gussetY, 0);
    animGroup.add(gusset);
    gussetGeo.dispose();

    // Lower A-Frame Horizontal Spreader Bar
    const spreaderLen = shelfPos.zAbs * 2 + 0.04 * S;
    const spreaderGeo = makeRoundedBox(0.038 * S, 0.056 * S, spreaderLen, 0.008 * S, 1, 2.4);
    const spreader = markNamedPart(makeMesh(`aframe_spreader_${sideTag}`, spreaderGeo, matDarkWood));
    spreader.position.set(sx * shelfPos.xAbs, L.shelfY, 0);
    animGroup.add(spreader);
    spreaderGeo.dispose();

    // Diagonal Folding Stay Struts (Steel Lock Bar)
    const stayTopY = L.gussetY - 0.02 * S;
    const stayTopPos = evalLegXZ(stayTopY);
    makeStrutBetween(
      `folding_stay_${sideTag}`,
      [sx * (stayTopPos.xAbs - 0.012 * S), stayTopY, -stayTopPos.zAbs],
      [sx * (shelfPos.xAbs - 0.012 * S), L.shelfY + 0.015 * S, shelfPos.zAbs * 0.72],
      0.008 * S, matSteel, { embed: 0.016 * S, parent: animGroup }
    );
  }
  footGeo.dispose();
  saddleGeo.dispose();
  boltGeo.dispose();

  // Central Longitudinal Stretcher Rail connecting left & right A-frames
  const stretcherLen = shelfPos.xAbs * 2 + 0.02 * S;
  const stretcherGeo = makeRoundedBox(stretcherLen, 0.044 * S, 0.048 * S, 0.008 * S, 1, 2.4);
  const stretcher = markNamedPart(makeMesh('lower_stretcher_rail', stretcherGeo, matDarkWood));
  stretcher.position.set(0, L.shelfY - 0.010 * S, 0);
  animGroup.add(stretcher);
  stretcherGeo.dispose();

  // 3. Quick-Clamp Vise Assembly + Articulated lever_pivot
  const clampBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, L.beamH + 0.022 * S, L.beamD + 0.024 * S, 0.009 * S, 1, 2.5));
  const clampBody = markNamedPart(makeMesh('quick_clamp_housing', clampBodyGeo, matSteel));
  clampBody.position.set(L.clampX, L.beamY + 0.002 * S, 0);
  animGroup.add(clampBody);
  clampBodyGeo.dispose();

  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.048 * S, 0.024 * S, 0.006 * S, 1, 2.5));
  const jawRear = makeMesh('clamp_jaw_rear', jawGeo, matSteel);
  jawRear.position.set(L.clampX, L.beamTopY + 0.022 * S, -L.beamD * 0.42);
  animGroup.add(jawRear);
  const jawFront = makeMesh('clamp_jaw_front', jawGeo, matSteel);
  jawFront.position.set(L.clampX, L.beamTopY + 0.022 * S, L.beamD * 0.42 - openAmount * 0.018 * S);
  animGroup.add(jawFront);
  jawGeo.dispose();

  // Localized status LED pip on clamp housing
  const pipGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
  const clampPip = makeMesh('clamp_status_led', pipGeo, matLed, false);
  clampPip.position.set(L.clampX + 0.024 * S, L.beamY + 0.028 * S, L.beamD * 0.5 + 0.013 * S);
  animGroup.add(clampPip);
  pipGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.clampX, L.beamY - 0.006 * S, L.beamD * 0.5 + 0.016 * S], {
    role: 'clamp_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.88, 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.024 * S, 10);
  leverHubGeo.rotateZ(Math.PI * 0.5);
  const leverHub = makeMesh('clamp_lever_hub', leverHubGeo, matBrass);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  makeStrutBetween('clamp_lever_arm', [0, 0, 0], [0, -0.095 * S, 0.055 * S], 0.0085 * S, matSteel, {
    embed: 0.010 * S, parent: leverOffset
  });

  const gripGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0.006 * S], [0.018 * S, 0.028 * S], [0.016 * S, 0.068 * S], [0.011 * S, 0.082 * S], [0, 0.086 * S]
  ], 12);
  const leverGrip = markNamedPart(makeMesh('clamp_lever_grip', gripGeo, matAccent));
  leverGrip.position.set(0, -0.095 * S, 0.055 * S);
  leverGrip.rotation.x = Math.PI * 0.72;
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // 4. Under-Beam Sliding Tool Tray + Steel Slide Rails (drawer_tray_pivot)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.024 * S, L.trayD + 0.02 * S, 0.004 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`tray_slide_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matSteel);
    rail.position.set(sx * (L.trayW * 0.5 + 0.008 * S), L.trayY + L.trayH * 0.28, 0);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.trayY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, 0.18 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', [0, 0, 0], [0, 0, openAmount * 0.16 * S]);

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.014 * S, L.trayH * 0.74, 0.005 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('under_beam_tool_tray', trayGeo, matSteel));
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.014 * S, 0.020 * S, 0.005 * S, 1, 2.4));
  const trayPull = makeMesh('tray_front_pull', pullGeo, matBrass);
  trayPull.position.set(0, 0.004 * S, L.trayD * 0.5 + 0.010 * S);
  drawerOffset.add(trayPull);
  pullGeo.dispose();

  // Carpenter's Pencil & Brass Fasteners inside the hollow tray
  const pencilGeo = makeRoundedBox(0.14 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  const pencil = makeMesh('tray_carpenter_pencil', pencilGeo, matAccent);
  pencil.position.set(-0.04 * S, -0.008 * S, 0.012 * S);
  pencil.rotation.y = 0.14;
  drawerOffset.add(pencil);
  pencilGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(0.007 * S, 0.005 * S, 0.028 * S, 6);
  screwGeo.rotateZ(Math.PI * 0.5);
  for (let i = 0; i < 3; i++) {
    const sc = makeMesh(`tray_brass_screw_${i + 1}`, screwGeo, matBrass);
    sc.position.set(0.055 * S + (i - 1) * 0.018 * S, -0.010 * S, -0.016 * S + (i % 2) * 0.016 * S);
    sc.rotation.y = (rand() - 0.5) * 0.6;
    drawerOffset.add(sc);
  }
  screwGeo.dispose();

  // 5. Optional Lower Slatted Tool Shelf + Mallet + Tape Measure (shelf_only / full_kit)
  if (hasToolShelf) {
    const plankLen = shelfPos.xAbs * 2 - 0.03 * S;
    const slatW = 0.082 * S;
    const slatH = 0.022 * S;
    const slatY = L.shelfY + 0.028 * S + slatH * 0.5;
    const slatGeo = makeRoundedBox(plankLen, slatH, slatW, 0.005 * S, 1, 2.4);
    const zOffsets = [-0.105 * S, 0, 0.105 * S];
    for (let i = 0; i < zOffsets.length; i++) {
      const slat = markNamedPart(makeMesh(`lower_shelf_slat_${i + 1}`, slatGeo, matPlank));
      slat.position.set(0, slatY, zOffsets[i]);
      slat.rotation.z = (rand() - 0.5) * 0.012;
      animGroup.add(slat);
    }
    slatGeo.dispose();

    const shelfTopY = slatY + slatH * 0.5;

    // Wooden Carpenter's Mallet resting on left side of lower shelf
    const malletHeadGeo = makeRoundedBox(0.072 * S, 0.068 * S, 0.115 * S, 0.012 * S, 2, 2.35, 0.94);
    const malletHead = markNamedPart(makeMesh('shelf_wood_mallet_head', malletHeadGeo, matDarkWood));
    malletHead.position.set(-plankLen * 0.28, shelfTopY + 0.032 * S, 0.02 * S);
    malletHead.rotation.y = 0.32;
    animGroup.add(malletHead);
    malletHeadGeo.dispose();

    const malletHandleGeo = makeTaperedTube(
      [[-plankLen * 0.28, shelfTopY + 0.026 * S, 0.02 * S], [-plankLen * 0.06, shelfTopY + 0.016 * S, -0.05 * S]],
      [0.014 * S, 0.017 * S], 6, 8, { profile: 'round' }
    );
    const malletHandle = makeMesh('shelf_wood_mallet_handle', malletHandleGeo, matWood);
    animGroup.add(malletHandle);
    malletHandleGeo.dispose();

    // Coiled Tape Measure on right side of lower shelf
    const tapeGeo = makeRoundedBox(0.078 * S, 0.072 * S, 0.044 * S, 0.018 * S, 2, 2.2);
    const tapeBody = markNamedPart(makeMesh('shelf_tape_measure', tapeGeo, matAccent));
    tapeBody.position.set(plankLen * 0.26, shelfTopY + 0.034 * S, 0.035 * S);
    tapeBody.rotation.y = -0.45;
    animGroup.add(tapeBody);
    tapeGeo.dispose();

    const tapeHookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.008 * S, 0.002 * S, 1, 2.5));
    const tapeHook = makeMesh('shelf_tape_hook', tapeHookGeo, matBrass);
    tapeHook.position.set(plankLen * 0.26 + 0.042 * S, shelfTopY + 0.014 * S, 0.052 * S);
    tapeHook.rotation.y = -0.45;
    animGroup.add(tapeHook);
    tapeHookGeo.dispose();
  }

  // 6. Optional Clamped Oak Workpiece, Carpenter's L-Square & Clip-On LED Worklight (full_kit)
  if (hasWorkpiece) {
    const wpLen = L.beamW * 0.74;
    const wpH = 0.034 * S;
    const wpD = 0.165 * S;
    const wpY = L.beamTopY + wpH * 0.5 - 0.002 * S;
    const wpX = -L.beamW * 0.04;

    const wpGeo = makeRoundedBox(wpLen, wpH, wpD, 0.006 * S, 2, 2.45);
    const wpMesh = markNamedPart(makeMesh('clamped_oak_workpiece', wpGeo, matPlank));
    wpMesh.position.set(wpX, wpY, 0.014 * S);
    wpMesh.rotation.y = -0.04;
    animGroup.add(wpMesh);
    wpGeo.dispose();

    // Saw Kerf Cut Marker Strip on the right overhanging side of workpiece
    const kerfGeo = makeRoundedBox(0.008 * S, wpH + 0.004 * S, wpD * 0.42, 0.002 * S, 1, 2.6);
    const kerf = makeMesh('workpiece_saw_kerf', kerfGeo, matRubber);
    kerf.position.set(wpX - wpLen * 0.34, wpY + 0.001 * S, 0.014 * S + wpD * 0.30);
    kerf.rotation.y = -0.04;
    animGroup.add(kerf);
    kerfGeo.dispose();

    // Carpenter's Steel & Brass L-Square resting on top of the workpiece
    const sqY = wpY + wpH * 0.5 + 0.005 * S;
    const sqBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.006 * S, 0.036 * S, 0.002 * S, 1, 2.6));
    const sqBlade = markNamedPart(makeMesh('carpenter_square_blade', sqBladeGeo, matSteel));
    sqBlade.position.set(wpX - 0.05 * S, sqY, -0.018 * S);
    sqBlade.rotation.y = 0.16;
    animGroup.add(sqBlade);
    sqBladeGeo.dispose();

    const sqStockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.016 * S, 0.14 * S, 0.004 * S, 1, 2.5));
    const sqStock = makeMesh('carpenter_square_stock', sqStockGeo, matBrass);
    sqStock.position.set(wpX - 0.16 * S, sqY + 0.004 * S, 0.025 * S);
    sqStock.rotation.y = 0.16;
    animGroup.add(sqStock);
    sqStockGeo.dispose();

    // Clip-On Workshop LED Task Lamp on left end of top beam (Hero Asymmetry + Night Mode Focus)
    const lampBaseX = -L.beamW * 0.43;
    const lampClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.044 * S, L.beamD + 0.022 * S, 0.008 * S, 1, 2.5));
    const lampClip = markNamedPart(makeMesh('worklight_clip_base', lampClipGeo, matSteel));
    lampClip.position.set(lampBaseX, L.beamTopY + 0.010 * S, 0);
    animGroup.add(lampClip);
    lampClipGeo.dispose();

    const neckPts = [
      [lampBaseX, L.beamTopY + 0.024 * S, -0.01 * S],
      [lampBaseX - 0.03 * S, L.beamTopY + 0.15 * S, -0.03 * S],
      [lampBaseX + 0.02 * S, L.beamTopY + 0.25 * S, 0.01 * S]
    ];
    const neckGeo = makeTaperedTube(neckPts, [0.011 * S, 0.009 * S], 10, 8, { profile: 'round' });
    const lampNeck = makeMesh('worklight_gooseneck', neckGeo, matRubber);
    animGroup.add(lampNeck);
    neckGeo.dispose();

    const lampHeadGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0.006 * S], [0.042 * S, 0.042 * S], [0.046 * S, 0.064 * S], [0, 0.064 * S]
    ], 14);
    const lampHead = markNamedPart(makeMesh('worklight_lamp_head', lampHeadGeo, matAccent));
    lampHead.position.set(lampBaseX + 0.02 * S, L.beamTopY + 0.25 * S, 0.01 * S);
    lampHead.rotation.set(0.32, 0, -0.58);
    animGroup.add(lampHead);
    lampHeadGeo.dispose();

    const rLens = 0.038 * S;
    const lensGeo = new THREE.CylinderGeometry(rLens, rLens, 0.010 * S, 14);
    const lampLens = makeMesh('worklight_led_lens', lensGeo, matLed, false);
    lampLens.position.set(0, 0.062 * S, 0);
    lampHead.add(lampLens);
    lensGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  const topStackY = hasWorkpiece ? (L.beamTopY + 0.034 * S) : L.beamTopY;
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('interior_socket', drawerOffset, [0, 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.beamW * 0.34, L.beamTopY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.beamW * 0.34, L.beamTopY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_sawhorse_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(beamMesh, {
    name: 'col_sawhorse_beam',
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
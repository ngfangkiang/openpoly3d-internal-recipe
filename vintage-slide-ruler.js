// Asset: vintage_slide_ruler | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Duplex precision slide ruler with prismatic sliding tongue, glass hairline cursor, optional magnifier loupe & desk cradle.
// Rig: hinge_mechanism (drawer_slide_pivot + cursor_runner_pivot prismatic slides along X) | Zeroed Rest Pose.

export const meta = {
  id: 'vintage_slide_ruler',
  name: 'Vintage Slide Ruler',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'precision_instrument', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'slide_rule', 'ruler', 'engineering', 'calculator', 'instrument', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center reference rest on the ruler cradle for a drafting stylus or calibration marker',
    top_stack: 'Top center of the sliding glass cursor frame for mounting small props or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bamboo_brass',
      options: ['bamboo_brass', 'mahogany_ivory', 'aerospace_aluminum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rulerLength: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.18,
      step: 0.04
    },
    hasMagnifierAndTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    slideOffset: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: -0.8,
      max: 0.8,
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Bamboo & Brass Duplex',
      values: {
        colorway: 'bamboo_brass',
        accentColor: '',
        rulerLength: 0.92,
        hasMagnifierAndTray: true,
        slideOffset: 0.25,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Pocket Mahogany',
      values: {
        colorway: 'mahogany_ivory',
        accentColor: '',
        rulerLength: 0.72,
        hasMagnifierAndTray: false,
        slideOffset: 0.0,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Aerospace Desk Rule',
      values: {
        colorway: 'aerospace_aluminum',
        accentColor: '',
        rulerLength: 1.16,
        hasMagnifierAndTray: true,
        slideOffset: 0.55,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Illuminated Drafting Night',
      values: {
        colorway: 'aerospace_aluminum',
        accentColor: '#00E5FF',
        rulerLength: 0.96,
        hasMagnifierAndTray: true,
        slideOffset: -0.35,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Standalone Mahogany Rule',
      values: {
        colorway: 'mahogany_ivory',
        accentColor: '#FF9E2C',
        rulerLength: 1.04,
        hasMagnifierAndTray: false,
        slideOffset: -0.5,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'brass_drafting_compass',
    'mechanical_abacus_frame',
    'retro_oscilloscope_unit',
    'vintage_blueprint_tube'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bamboo_brass', 'mahogany_ivory', 'aerospace_aluminum'], 'bamboo_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rulerLength = clamp(options.rulerLength, 0.72, 1.18, 0.92);
  const hasMagnifierAndTray = options.hasMagnifierAndTray !== undefined ? Boolean(options.hasMagnifierAndTray) : true;
  const slideOffset = clamp(options.slideOffset, -0.8, 0.8, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, rulerLength, hasMagnifierAndTray, slideOffset, nightMode, scale: scaleVal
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
    bamboo_brass: {
      body: '#C59A5B',
      tray: '#8B5A32',
      ivory: '#FFF6E5',
      metal: '#D4A24C',
      steel: '#B8C4D0',
      rubber: '#3A414A',
      glass: '#AEE4FA',
      glow: '#FF3B3B'
    },
    mahogany_ivory: {
      body: '#6E3B26',
      tray: '#4E2A1B',
      ivory: '#FAF0DC',
      metal: '#C99642',
      steel: '#8E99A8',
      rubber: '#2B3038',
      glass: '#BCE8FA',
      glow: '#FF9E2C'
    },
    aerospace_aluminum: {
      body: '#D8C258',
      tray: '#4A525E',
      ivory: '#F4F7FA',
      metal: '#B8C4D0',
      steel: '#4E5866',
      rubber: '#262B33',
      glass: '#8FD3F4',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.bamboo_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const len = rulerLength * S;
  const halfL = len * 0.5;
  const railD = 0.072 * S;
  const slideD = 0.088 * S;
  const slideGapZ = 0.004 * S;
  const railOffsetZ = slideD * 0.5 + slideGapZ + railD * 0.5;
  const bodyD = railOffsetZ * 2 + railD;
  const railH = 0.044 * S;
  const slideH = 0.040 * S;
  const spineH = 0.014 * S;
  const plateH = 0.010 * S;
  const footH = 0.020 * S;
  const trayH = 0.032 * S;
  const riserH = 0.026 * S;
  const rulerBaseY = hasMagnifierAndTray ? (trayH + riserH - 0.006 * S) : footH;
  const rulerMidY = rulerBaseY + railH * 0.5;
  const plateTopY = rulerMidY + railH * 0.5 + plateH - 0.002 * S;
  const maxSlideX = len * 0.26;
  const maxCursorX = len * 0.36;
  const slidePreviewX = slideOffset * maxSlideX;
  const cursorPreviewX = clamp(-slideOffset * 0.45 * maxCursorX + 0.06 * S, -maxCursorX, maxCursorX, 0.06 * S);
  const cursorW = 0.135 * S;
  const cursorGlassThick = 0.014 * S;
  const cursorGlassY = plateTopY + 0.012 * S + cursorGlassThick * 0.5;
  const rScrew = 0.013 * S;
  const rRivet = 0.008 * S;
  const rLens = 0.042 * S;
  const rStylus = 0.011 * S;

  const L = strictLayout({
    S, smoothVal, len, halfL, railD, slideD, slideGapZ, railOffsetZ, bodyD,
    railH, slideH, spineH, plateH, footH, trayH, riserH, rulerBaseY, rulerMidY,
    plateTopY, maxSlideX, maxCursorX, slidePreviewX, cursorPreviewX,
    cursorW, cursorGlassThick, cursorGlassY, rScrew, rRivet, rLens, rStylus
  });

  const matBody = makeMat('mat_ruler_body', 'wood_natural', {
    color: pal.body,
    roughness: colorway === 'aerospace_aluminum' ? 0.36 : 0.72,
    metalness: colorway === 'aerospace_aluminum' ? 0.52 : 0.03,
    hdrMetalness: colorway === 'aerospace_aluminum' ? 0.84 : 0.04
  });
  const matTray = makeMat('mat_ruler_tray', 'wood_natural', {
    color: pal.tray,
    roughness: 0.76,
    metalness: 0.03
  });
  const matIvory = makeMat('mat_ruler_ivory', 'primary_surface', {
    color: pal.ivory,
    roughness: 0.44,
    metalness: 0.03
  });
  const matMetal = makeMat('mat_ruler_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_ruler_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_ruler_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_ruler_glass', 'glass_clear', {
    color: pal.glass,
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
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bamboo_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ruler_body) {
      matByName.mat_ruler_body.color.set(p.body);
      const isAlu = applied.colorway === 'aerospace_aluminum';
      setBasePbr(matByName.mat_ruler_body, {
        roughness: isAlu ? 0.36 : 0.72,
        metalness: isAlu ? 0.52 : 0.03,
        hdrMetalness: isAlu ? 0.84 : 0.04
      });
    }
    if (matByName.mat_ruler_tray) matByName.mat_ruler_tray.color.set(p.tray);
    if (matByName.mat_ruler_ivory) matByName.mat_ruler_ivory.color.set(p.ivory);
    if (matByName.mat_ruler_metal) matByName.mat_ruler_metal.color.set(p.metal);
    if (matByName.mat_ruler_steel) matByName.mat_ruler_steel.color.set(p.steel);
    if (matByName.mat_ruler_rubber) matByName.mat_ruler_rubber.color.set(p.rubber);
    if (matByName.mat_ruler_glass) matByName.mat_ruler_glass.color.set(p.glass);
    if (matByName.mat_ruler_glow) {
      matByName.mat_ruler_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ruler_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_ruler_glow, gHex, 1.40);
    }
  });

  // --- Scale Decals (Accurate Logarithmic Spacing) ---
  const drawLogTicks = (ctx2d, x0, x1, yBase, dir, majorH, minorH, color, showNums) => {
    ctx2d.strokeStyle = color;
    ctx2d.fillStyle = color;
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    const span = x1 - x0;
    for (let i = 1; i <= 10; i++) {
      const tx = x0 + Math.log10(i) * span;
      ctx2d.lineWidth = 2.6;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, yBase);
      ctx2d.lineTo(tx, yBase + dir * majorH);
      ctx2d.stroke();
      if (showNums) {
        const label = i === 10 ? '1' : String(i);
        ctx2d.fillText(label, tx, yBase + dir * (majorH + (dir > 0 ? 18 : 6)), 24);
      }
      if (i < 10) {
        const subSteps = i < 4 ? 10 : 5;
        for (let s = 1; s < subSteps; s++) {
          const val = i + s / subSteps;
          const sx = x0 + Math.log10(val) * span;
          ctx2d.lineWidth = 1.4;
          ctx2d.beginPath();
          ctx2d.moveTo(sx, yBase);
          ctx2d.lineTo(sx, yBase + dir * minorH);
          ctx2d.stroke();
        }
      }
    }
  };

  const matRearScaleDecal = makeCanvasDecal('mat_ruler_rear_scale', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.ivory;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C7B89E';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#B83232';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('K', 14, 34, 24);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillText('A', 14, h - 18, 24);
    drawLogTicks(ctx2d, 44, w - 28, 12, 1, 22, 12, '#1E242B', true);
    drawLogTicks(ctx2d, 44, w - 28, h - 12, -1, 22, 12, '#1E242B', true);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.04 });

  const matFrontScaleDecal = makeCanvasDecal('mat_ruler_front_scale', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.ivory;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C7B89E';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('D', 14, 34, 24);
    ctx2d.fillStyle = '#2B5EA8';
    ctx2d.fillText('L', 14, h - 18, 24);
    drawLogTicks(ctx2d, 44, w - 28, 12, 1, 22, 12, '#1E242B', true);
    ctx2d.strokeStyle = '#2B5EA8';
    ctx2d.fillStyle = '#2B5EA8';
    for (let i = 0; i <= 10; i++) {
      const tx = 44 + (i / 10) * (w - 72);
      ctx2d.lineWidth = 2.2;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, h - 12);
      ctx2d.lineTo(tx, h - 32);
      ctx2d.stroke();
      ctx2d.font = 'bold 16px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(`.${i}`, tx, h - 38, 26);
    }
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.04 });

  const matSlideScaleDecal = makeCanvasDecal('mat_ruler_slide_scale', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.ivory;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C7B89E';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('B', 14, 28, 22);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillText('CI', 10, h * 0.5 + 6, 28);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillText('C', 14, h - 14, 22);
    drawLogTicks(ctx2d, 44, w - 28, 10, 1, 18, 10, '#1E242B', true);
    drawLogTicks(ctx2d, w - 28, 44, h * 0.5, -1, 14, 8, '#C93B4B', false);
    drawLogTicks(ctx2d, 44, w - 28, h - 10, -1, 18, 10, '#1E242B', true);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.04 });

  const matPlaqueDecal = makeCanvasDecal('mat_ruler_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2418';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DUPLEX LOG · MK IV', w * 0.5, h * 0.62, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.32 });

  // --- Assembly 1: Fixed Stator Rails & Under-Spine ---
  const statorRailGeo = makeRoundedBox(L.len, L.railH, L.railD, 0.009 * S, 2, L.smoothVal);
  const rearRail = markNamedPart(makeMesh('stator_rail_rear', statorRailGeo, matBody));
  rearRail.position.set(0, L.rulerMidY, -L.railOffsetZ);
  animGroup.add(rearRail);

  const frontRail = markNamedPart(makeMesh('stator_rail_front', statorRailGeo, matBody));
  frontRail.position.set(0, L.rulerMidY, L.railOffsetZ);
  animGroup.add(frontRail);
  statorRailGeo.dispose();

  const spineGeo = makeRoundedBox(L.len - 0.024 * S, L.spineH, L.bodyD - 0.018 * S, 0.005 * S, 2, L.smoothVal);
  const spineMesh = markNamedPart(makeMesh('stator_spine_plate', spineGeo, matBody));
  spineMesh.position.set(0, L.rulerBaseY + L.spineH * 0.5, 0);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const statorPlateGeo = makeRoundedBox(L.len - 0.072 * S, L.plateH, L.railD - 0.012 * S, 0.003 * S, 1, 2.4);
  const rearPlate = markNamedPart(makeMesh('stator_scale_plate_rear', statorPlateGeo, matIvory));
  rearPlate.position.set(0, L.rulerMidY + L.railH * 0.5 + L.plateH * 0.5 - 0.002 * S, -L.railOffsetZ);
  animGroup.add(rearPlate);

  const frontPlate = markNamedPart(makeMesh('stator_scale_plate_front', statorPlateGeo, matIvory));
  frontPlate.position.set(0, L.rulerMidY + L.railH * 0.5 + L.plateH * 0.5 - 0.002 * S, L.railOffsetZ);
  animGroup.add(frontPlate);
  statorPlateGeo.dispose();

  mountSurfaceDecal('decal_scale_rear', rearPlate, matRearScaleDecal, [L.len - 0.088 * S, L.railD - 0.020 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('decal_scale_front', frontPlate, matFrontScaleDecal, [L.len - 0.088 * S, L.railD - 0.020 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear calibration plaque for back_34 visual interest
  const rearPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.024 * S, 0.008 * S, 0.002 * S, 1, 2.8));
  const rearPlaque = markNamedPart(makeMesh('stator_rear_plaque', rearPlaqueGeo, matMetal));
  rearPlaque.position.set(0, L.rulerMidY, -(L.railOffsetZ + L.railD * 0.5 + 0.002 * S));
  animGroup.add(rearPlaque);
  rearPlaqueGeo.dispose();

  mountSurfaceDecal('decal_rear_plaque', rearPlaque, matPlaqueDecal, [0.21 * S, 0.019 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Twin Slotted Brass End-Braces & Tension Thumbscrews ---
  const endBraceUnderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.spineH + 0.010 * S, L.bodyD + 0.014 * S, 0.006 * S, 2, 2.6));
  const endCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.railH + 0.012 * S, L.railD + 0.012 * S, 0.006 * S, 2, 2.6));
  const screwGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rScrew * 0.65, 0],
    [L.rScrew * 0.65, 0.008 * S],
    [L.rScrew, 0.010 * S],
    [L.rScrew, 0.018 * S],
    [L.rScrew * 0.85, 0.021 * S],
    [0, 0.021 * S]
  ], 12));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const ex = sx * (L.halfL - 0.016 * S);

    const underBridge = markNamedPart(makeMesh(`end_brace_bridge_${tag}`, endBraceUnderGeo, matMetal));
    underBridge.position.set(ex, L.rulerBaseY + L.spineH * 0.5 - 0.002 * S, 0);
    animGroup.add(underBridge);

    for (const sz of [-1, 1]) {
      const zTag = sz < 0 ? 'rear' : 'front';
      const cheek = makeMesh(`end_brace_cheek_${tag}_${zTag}`, endCheekGeo, matMetal);
      cheek.position.set(ex, L.rulerMidY + 0.002 * S, sz * L.railOffsetZ);
      animGroup.add(cheek);

      const screw = makeMesh(`end_tension_screw_${tag}_${zTag}`, screwGeo, matSteel);
      screw.position.set(ex, L.rulerMidY + L.railH * 0.5 + 0.004 * S, sz * L.railOffsetZ);
      animGroup.add(screw);

      const sideRivet = makeMesh(`end_side_rivet_${tag}_${zTag}`, rivetGeo, matSteel);
      sideRivet.position.set(ex, L.rulerMidY, sz * (L.railOffsetZ + L.railD * 0.5 + 0.005 * S));
      animGroup.add(sideRivet);
    }
  }
  endBraceUnderGeo.dispose();
  endCheekGeo.dispose();
  screwGeo.dispose();

  // --- Base Support: Optional Desk Cradle Tray + Stylus OR Low-Profile Rubber Feet ---
  if (hasMagnifierAndTray) {
    const trayD = L.bodyD + 0.13 * S;
    const trayGeo = makeRecessedPanel(L.len * 0.94, L.trayH, trayD, 0.024 * S, L.trayH * 0.52, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('desk_cradle_tray', trayGeo, matTray));
    trayMesh.position.set(0, L.trayH * 0.5, 0.032 * S);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    mountSurfaceDecal('decal_tray_plaque', trayMesh, matPlaqueDecal, [0.24 * S, 0.022 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.riserH + 0.012 * S, L.bodyD - 0.024 * S, 0.006 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      const riser = markNamedPart(makeMesh(`cradle_riser_${sx < 0 ? 'l' : 'r'}`, riserGeo, matMetal));
      riser.position.set(sx * (L.halfL * 0.62), L.trayH * 0.55 + L.riserH * 0.5, 0);
      animGroup.add(riser);
    }
    riserGeo.dispose();

    // Drafting stylus resting cleanly on twin brass pegs inside the front tray groove
    const stylusZ = L.bodyD * 0.5 + 0.044 * S;
    const stylusY = L.trayH * 0.48 + L.rStylus + 0.006 * S;
    const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.014 * S, 0.028 * S, 0.003 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const peg = makeMesh(`stylus_rest_peg_${sx < 0 ? 'l' : 'r'}`, pegGeo, matMetal);
      peg.position.set(sx * 0.14 * S, L.trayH * 0.48 + 0.005 * S, stylusZ);
      animGroup.add(peg);
    }
    pegGeo.dispose();

    const stylusLen = L.len * 0.54;
    const stylusGeo = makeLatheProfile([
      [0, -stylusLen * 0.5],
      [L.rStylus * 0.18, -stylusLen * 0.46],
      [L.rStylus * 0.95, -stylusLen * 0.34],
      [L.rStylus, stylusLen * 0.38],
      [L.rStylus * 0.72, stylusLen * 0.48],
      [0, stylusLen * 0.5]
    ], 12);
    const stylusMesh = markNamedPart(makeMesh('drafting_stylus', stylusGeo, matBody));
    stylusMesh.rotation.z = -Math.PI * 0.5;
    stylusMesh.position.set(0, stylusY, stylusZ);
    animGroup.add(stylusMesh);
    stylusGeo.dispose();

    const stylusBandGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rStylus * 1.12, L.rStylus * 1.12, 0.028 * S, 12));
    const stylusBand = makeMesh('drafting_stylus_ferrule', stylusBandGeo, matMetal);
    stylusBand.rotation.z = -Math.PI * 0.5;
    stylusBand.position.set(-stylusLen * 0.34, stylusY, stylusZ);
    animGroup.add(stylusBand);
    stylusBandGeo.dispose();
  } else {
    const footGeo = makeRoundedBox(0.068 * S, L.footH + 0.006 * S, 0.056 * S, 0.008 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`ruler_foot_${sx < 0 ? 'l' : 'r'}_${sz < 0 ? 'rear' : 'front'}`, footGeo, matRubber);
        foot.position.set(sx * (L.halfL - 0.08 * S), L.footH * 0.5, sz * L.railOffsetZ);
        animGroup.add(foot);
      }
    }
    footGeo.dispose();
  }

  // --- Assembly 2: Central Sliding Tongue (Prismatic Slide along X) ---
  const slidePivot = markNamedPart(mountPivotAtLocal('drawer_slide_pivot', animGroup, [0, L.rulerMidY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['x'],
    slideAxis: [1, 0, 0],
    limitsMeters: { x: [-L.maxSlideX, L.maxSlideX] },
    defaultOpenRatio: (slideOffset + 0.8) / 1.6
  }));
  const slideOffsetGroup = makeOffsetGroup(slidePivot, 'slide_tongue_offset', {
    rot: [0, 0, 0],
    pos: [L.slidePreviewX, 0, 0]
  });

  const slideBodyGeo = makeRoundedBox(L.len * 0.985, L.slideH, L.slideD, 0.007 * S, 2, L.smoothVal);
  const slideBodyMesh = markNamedPart(makeMesh('slide_tongue_body', slideBodyGeo, matBody));
  slideBodyMesh.position.set(0, 0.002 * S, 0);
  slideOffsetGroup.add(slideBodyMesh);
  slideBodyGeo.dispose();

  const slidePlateGeo = makeRoundedBox(L.len - 0.072 * S, L.plateH, L.slideD - 0.012 * S, 0.003 * S, 1, 2.4);
  const slidePlateMesh = markNamedPart(makeMesh('slide_scale_plate', slidePlateGeo, matIvory));
  slidePlateMesh.position.set(0, L.slideH * 0.5 + L.plateH * 0.5, 0);
  slideOffsetGroup.add(slidePlateMesh);
  slidePlateGeo.dispose();

  mountSurfaceDecal('decal_scale_slide', slidePlateMesh, matSlideScaleDecal, [L.len - 0.088 * S, L.slideD - 0.020 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: slideOffsetGroup
  });

  // Knurled brass pull tabs on left & right ends of sliding tongue
  const pullTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.slideH * 0.72, L.slideD * 0.76, 0.006 * S, 2, 2.6));
  for (const sx of [-1, 1]) {
    const pullTab = makeMesh(`slide_pull_tab_${sx < 0 ? 'l' : 'r'}`, pullTabGeo, matMetal);
    pullTab.position.set(sx * (L.len * 0.495 + 0.006 * S), 0.002 * S, 0);
    slideOffsetGroup.add(pullTab);
  }
  pullTabGeo.dispose();

  const indexPipGeo = makeRoundedBox(0.014 * S, 0.008 * S, 0.018 * S, 0.002 * S, 1, 2.5);
  const indexPip = makeMesh('slide_index_glow', indexPipGeo, matGlow, false);
  indexPip.position.set(-(L.len * 0.42), L.slideH * 0.5 + L.plateH + 0.002 * S, 0);
  slideOffsetGroup.add(indexPip);
  indexPipGeo.dispose();

  // --- Assembly 3: Sliding Glass Hairline Cursor / Runner (Prismatic Slide along X) ---
  const cursorPivot = markNamedPart(mountPivotAtLocal('cursor_runner_pivot', animGroup, [0, L.rulerMidY, 0], {
    role: 'cursor_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['x'],
    slideAxis: [1, 0, 0],
    limitsMeters: { x: [-L.maxCursorX, L.maxCursorX] },
    defaultOpenRatio: 0.5
  }));
  const cursorOffsetGroup = makeOffsetGroup(cursorPivot, 'cursor_runner_offset', {
    rot: [0, 0, 0],
    pos: [L.cursorPreviewX, 0, 0]
  });

  const cursorGlassLocalY = L.cursorGlassY - L.rulerMidY;
  const cursorBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cursorW, 0.024 * S, 0.026 * S, 0.005 * S, 2, 2.6));
  const cursorClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cursorW * 0.86, L.railH + 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const cursorGripGeo = makeRoundedBox(L.cursorW * 0.56, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.5);
  const pointerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.010 * S, 0.018 * S, 0.002 * S, 1, 2.6));

  for (const sz of [-1, 1]) {
    const zTag = sz < 0 ? 'rear' : 'front';
    const barZ = sz * (L.bodyD * 0.5 + 0.004 * S);

    const bar = markNamedPart(makeMesh(`cursor_frame_bar_${zTag}`, cursorBarGeo, matMetal));
    bar.position.set(0, cursorGlassLocalY, barZ);
    cursorOffsetGroup.add(bar);

    const clampCheek = makeMesh(`cursor_clamp_${zTag}`, cursorClampGeo, matSteel);
    clampCheek.position.set(0, 0.006 * S, sz * (L.bodyD * 0.5 + 0.012 * S));
    cursorOffsetGroup.add(clampCheek);

    const thumbGrip = makeMesh(`cursor_thumb_grip_${zTag}`, cursorGripGeo, matRubber);
    thumbGrip.position.set(0, 0.004 * S, sz * (L.bodyD * 0.5 + 0.020 * S));
    cursorOffsetGroup.add(thumbGrip);

    const pointer = makeMesh(`cursor_hairline_pointer_${zTag}`, pointerGeo, matGlow, false);
    pointer.position.set(0, cursorGlassLocalY + 0.010 * S, barZ - sz * 0.006 * S);
    cursorOffsetGroup.add(pointer);

    for (const sx of [-1, 1]) {
      const cScrew = makeMesh(`cursor_screw_${zTag}_${sx < 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
      cScrew.position.set(sx * (L.cursorW * 0.34), cursorGlassLocalY + 0.012 * S, barZ);
      cursorOffsetGroup.add(cScrew);
    }
  }
  cursorBarGeo.dispose();
  cursorClampGeo.dispose();
  cursorGripGeo.dispose();
  pointerGeo.dispose();
  rivetGeo.dispose();

  const glassGeo = makeRoundedBox(L.cursorW - 0.012 * S, L.cursorGlassThick, L.bodyD - 0.008 * S, 0.004 * S, 1, 2.5);
  const glassMesh = markNamedPart(makeMesh('cursor_glass_lens', glassGeo, matGlass, false));
  glassMesh.position.set(0, cursorGlassLocalY, 0);
  cursorOffsetGroup.add(glassMesh);
  glassGeo.dispose();

  const hairlineGeo = makeRoundedBox(0.0045 * S, 0.0045 * S, L.bodyD - 0.004 * S, 0.001 * S, 1, 2.5);
  const hairlineMesh = markNamedPart(makeMesh('cursor_hairline', hairlineGeo, matGlow, false));
  hairlineMesh.position.set(0, cursorGlassLocalY + L.cursorGlassThick * 0.5 + 0.002 * S, 0);
  cursorOffsetGroup.add(hairlineMesh);
  hairlineGeo.dispose();

  // Optional Asymmetric Brass Magnifier Loupe on Cursor
  if (hasMagnifierAndTray) {
    const loupePos = [0.022 * S, cursorGlassLocalY + 0.056 * S, -0.012 * S];
    const armAnchor = [L.cursorW * 0.28, cursorGlassLocalY + 0.006 * S, -(L.bodyD * 0.5 + 0.004 * S)];
    makeStrutBetween('cursor_loupe_arm', armAnchor, [loupePos[0] + L.rLens * 0.72, loupePos[1], loupePos[2] - L.rLens * 0.45], 0.0075 * S, matMetal, {
      embed: 0.008 * S,
      parent: cursorOffsetGroup
    });

    const bezelGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rLens, 0.0075 * S, 10, 20));
    const bezelMesh = markNamedPart(makeMesh('cursor_loupe_bezel', bezelGeo, matMetal));
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(loupePos[0], loupePos[1], loupePos[2]);
    cursorOffsetGroup.add(bezelMesh);
    bezelGeo.dispose();

    const loupeGlassGeo = makeLatheProfile([
      [0, -0.005 * S],
      [L.rLens * 0.65, -0.004 * S],
      [L.rLens * 0.94, 0],
      [L.rLens * 0.65, 0.008 * S],
      [0, 0.011 * S]
    ], 18);
    const loupeGlass = makeMesh('cursor_loupe_lens', loupeGlassGeo, matGlass, false);
    loupeGlass.position.set(loupePos[0], loupePos[1], loupePos[2]);
    cursorOffsetGroup.add(loupeGlass);
    loupeGlassGeo.dispose();
  }

  // --- Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.rulerBaseY + 0.012 * S, hasMagnifierAndTray ? (L.bodyD * 0.5 + 0.044 * S) : 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', cursorOffsetGroup, [0, cursorGlassLocalY + L.cursorGlassThick * 0.5 + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_slide_ruler_body',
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
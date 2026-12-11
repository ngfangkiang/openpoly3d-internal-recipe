// Asset: kitchen_scale_vintage | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'kitchen_scale_vintage',
  name: 'Vintage Kitchen Scale',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'weighing_mechanism', 'interactive_dial', 'customizable_colorway'],
  sceneTags: ['kitchen', 'vintage', 'retro', 'scale', 'analog', 'prop', 'culinary'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the spring-loaded weighing pan for placing ingredients, fruit, or small props',
    slot_1: 'Side plinth rest beside the scale housing for small accessories or spare weights'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_enamel',
      options: ['mint_enamel', 'cherry_diner', 'brass_apothecary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panStyle: {
      type: 'select',
      group: 'structure',
      default: 'scoop_bowl',
      options: ['scoop_bowl', 'flat_tray']
    },
    hasBrassWeights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    loadAmount: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mint Enamel Scoop Scale',
      values: { colorway: 'mint_enamel', accentColor: '', panStyle: 'scoop_bowl', hasBrassWeights: true, loadAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flat-Tray Scale',
      values: { colorway: 'cherry_diner', accentColor: '', panStyle: 'flat_tray', hasBrassWeights: false, loadAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Apothecary Scale',
      values: { colorway: 'brass_apothecary', accentColor: '', panStyle: 'scoop_bowl', hasBrassWeights: true, loadAmount: 0.85, nightMode: false, scale: 1.4 }
    },
    night_or_state: {
      label: 'Backlit Diner Counter Scale',
      values: { colorway: 'cherry_diner', accentColor: '#FF9E2C', panStyle: 'scoop_bowl', hasBrassWeights: false, loadAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Brass-Weighted Flat Scale',
      values: { colorway: 'brass_apothecary', accentColor: '#00E5FF', panStyle: 'flat_tray', hasBrassWeights: true, loadAmount: 0.45, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'vintage_kitchen_timer',
    'ceramic_mixing_bowl',
    'retro_bread_toaster',
    'brass_measuring_cups'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_enamel', 'cherry_diner', 'brass_apothecary'], 'mint_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panStyle = pick(options.panStyle, ['scoop_bowl', 'flat_tray'], 'scoop_bowl');
  const hasBrassWeights = options.hasBrassWeights !== undefined ? Boolean(options.hasBrassWeights) : true;
  const loadAmount = clamp(options.loadAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, panStyle, hasBrassWeights, loadAmount, nightMode, scale: scaleVal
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
    mint_enamel: {
      enamel: '#6BBFA8',
      baseCast: '#46545C',
      chrome: '#C4CFD9',
      brass: '#D4A24C',
      dialBg: '#FFF6E5',
      needle: '#D94343',
      glow: '#FF9E2C',
      rubber: '#343A44'
    },
    cherry_diner: {
      enamel: '#C93B4B',
      baseCast: '#3A414A',
      chrome: '#CBD5DF',
      brass: '#D8A94E',
      dialBg: '#FFF4DE',
      needle: '#253B6E',
      glow: '#FF9E2C',
      rubber: '#2E333B'
    },
    brass_apothecary: {
      enamel: '#E6DCC5',
      baseCast: '#3E3934',
      chrome: '#D4A24C',
      brass: '#C9953B',
      dialBg: '#F6E9C8',
      needle: '#B83232',
      glow: '#00E5FF',
      rubber: '#2C2A28'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_enamel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.018 * S;
  const plinthW = 0.245 * S;
  const plinthH = 0.036 * S;
  const plinthD = 0.215 * S;
  const plinthTopY = footH + plinthH;
  const bodyW = 0.210 * S;
  const bodyH = 0.195 * S;
  const bodyD = 0.178 * S;
  const bodyBaseY = plinthTopY - 0.008 * S;
  const bodyTopY = bodyBaseY + bodyH;
  const rDial = 0.074 * S;
  const rBezel = 0.084 * S;
  const dialCenterY = bodyBaseY + bodyH * 0.54;
  const dialFrontZ = bodyD * 0.45 + 0.032 * S;
  const panTravel = 0.024 * S;
  const stemRestY = bodyTopY + 0.044 * S;
  const caddyW = 0.064 * S;
  const caddyH = 0.022 * S;
  const caddyD = 0.176 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY,
    bodyW, bodyH, bodyD, bodyBaseY, bodyTopY,
    rDial, rBezel, dialCenterY, dialFrontZ,
    panTravel, stemRestY, caddyW, caddyH, caddyD
  });

  const matEnamel = makeMat('mat_scale_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.30,
    metalness: 0.06,
    clearcoat: 0.55,
    clearcoatRoughness: 0.18,
    weathering: roleProfile.weatheringPreset
  });
  const matBaseCast = makeMat('mat_scale_base', 'secondary_trim', {
    color: pal.baseCast,
    roughness: 0.78,
    metalness: 0.14,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_scale_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matChrome = makeMat('mat_scale_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_scale_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.55,
    hdrMetalness: 0.90
  });
  const matNeedle = makeMat('mat_scale_needle', 'secondary_trim', {
    color: pal.needle,
    roughness: 0.34,
    metalness: 0.16
  });
  const matDialBacking = makeMat('mat_scale_dial_bg', 'secondary_trim', {
    color: pal.dialBg,
    roughness: 0.62,
    metalness: 0.02
  });
  const matDialGlow = makeMat('mat_scale_dial_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.18,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.10,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_scale_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_enamel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scale_enamel) matByName.mat_scale_enamel.color.set(p.enamel);
    if (matByName.mat_scale_base) matByName.mat_scale_base.color.set(p.baseCast);
    if (matByName.mat_scale_rubber) matByName.mat_scale_rubber.color.set(p.rubber);
    if (matByName.mat_scale_chrome) matByName.mat_scale_chrome.color.set(p.chrome);
    if (matByName.mat_scale_brass) matByName.mat_scale_brass.color.set(p.brass);
    if (matByName.mat_scale_needle) matByName.mat_scale_needle.color.set(p.needle);
    if (matByName.mat_scale_dial_bg) matByName.mat_scale_dial_bg.color.set(p.dialBg);
    if (matByName.mat_scale_dial_glow) {
      matByName.mat_scale_dial_glow.color.set(gHex);
      setDayEmissive(matByName.mat_scale_dial_glow, gHex, 0.10);
      setNightEmissive(matByName.mat_scale_dial_glow, gHex, 1.35);
    }
  });

  // 1. Rubber Feet (y = 0 grounded)
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.021 * S, 0.005 * S],
    [0.017 * S, L.footH + 0.004 * S],
    [0, L.footH + 0.004 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`scale_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.37), 0, sz * (L.plinthD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Cast-Iron Flared Base Plinth & Brass Waist Molding
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, {
    segments: 2,
    smoothness: 2.35,
    taper: 0.91
  }));
  const plinthMesh = markNamedPart(makeMesh('scale_plinth', plinthGeo, matBaseCast));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW * 0.94, 0.010 * S, L.plinthD * 0.94, 0.004 * S, { segments: 1, smoothness: 2.4 }
  ));
  const plinthTrim = makeMesh('scale_plinth_trim', plinthTrimGeo, matBrass);
  plinthTrim.position.set(0, L.plinthTopY - 0.003 * S, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  // 3. Tapered Retro Enamel Main Housing
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.026 * S, {
    segments: 3,
    smoothness: 2.35,
    taper: 0.84
  }));
  const bodyMesh = markNamedPart(makeMesh('scale_body', bodyGeo, matEnamel));
  bodyMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Sculpted Chrome Side Trim Ribs
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.bodyH * 0.62, 0.026 * S, 0.005 * S, {
    segments: 1,
    smoothness: 2.4
  }));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`scale_side_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matChrome);
    rib.position.set(sx * (L.bodyW * 0.46), L.bodyBaseY + L.bodyH * 0.48, 0);
    rib.rotation.z = sx * 0.075;
    animGroup.add(rib);
  }
  sideRibGeo.dispose();

  // 4. Back-3/4 Polish: Recessed Access Panel, Brass Screws, Serial Plaque & Zero-Tare Thumbwheel
  const backPanelW = L.bodyW * 0.58;
  const backPanelH = L.bodyH * 0.48;
  const backPanelD = 0.016 * S;
  const backPanelGeo = makeRecessedPanel(backPanelW, backPanelH, backPanelD, 0.012 * S, 0.006 * S, 0.004 * S, {
    face: '-z'
  });
  const backPanel = markNamedPart(makeMesh('scale_back_plate', backPanelGeo, matBaseCast));
  backPanel.position.set(0, L.bodyBaseY + L.bodyH * 0.44, -L.bodyD * 0.46);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`scale_back_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matBrass);
      screw.scale.set(1, 1, 0.55);
      screw.position.set(
        sx * (backPanelW * 0.39),
        L.bodyBaseY + L.bodyH * 0.44 + sy * (backPanelH * 0.38),
        -L.bodyD * 0.46 - backPanelD * 0.5
      );
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  const matSerialDecal = makeCanvasDecal('mat_scale_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2418';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2CF7E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 1954-K', w * 0.5, h * 0.36, w - 32);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('CALIBRATED 5KG', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('scale_serial_plaque', backPanel, matSerialDecal, [backPanelW * 0.72, backPanelH * 0.56], {
    face: '-z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // Rear Zero-Tare Calibration Thumbwheel
  const tareWheelGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.012 * S, 0.018 * S],
    [0.022 * S, 0.020 * S],
    [0.023 * S, 0.032 * S],
    [0.019 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 18);
  const tareWheel = markNamedPart(makeMesh('scale_tare_knob', tareWheelGeo, matBrass));
  tareWheel.rotation.x = -Math.PI / 2;
  tareWheel.position.set(0, L.bodyBaseY + L.bodyH * 0.80, -L.bodyD * 0.40);
  animGroup.add(tareWheel);
  tareWheelGeo.dispose();

  // 5. Front Analog Dial Bezel, Recessed Dial Face, Backlight Ring, Glass Lens & Articulated Needle
  const bezelHousingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBezel * 0.98, 0],
    [L.rBezel, 0.016 * S],
    [L.rBezel * 1.03, 0.030 * S],
    [L.rBezel * 0.96, 0.040 * S],
    [L.rDial * 0.99, 0.040 * S],
    [L.rDial * 0.99, 0.024 * S],
    [0, 0.024 * S]
  ], 32));
  const bezelHousing = markNamedPart(makeMesh('scale_dial_bezel', bezelHousingGeo, matChrome));
  bezelHousing.rotation.x = Math.PI / 2;
  bezelHousing.position.set(0, L.dialCenterY, L.dialFrontZ - 0.036 * S);
  animGroup.add(bezelHousing);
  bezelHousingGeo.dispose();

  // Dial Backing Cap (Watertight cylinder cap seated inside bezel)
  const dialCapGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 0.97, 0],
    [L.rDial * 0.97, 0.008 * S],
    [0, 0.008 * S]
  ], 32);
  const dialCap = markNamedPart(makeMesh('scale_dial_plate', dialCapGeo, matDialBacking));
  dialCap.rotation.x = Math.PI / 2;
  dialCap.position.set(0, L.dialCenterY, L.dialFrontZ - 0.016 * S);
  animGroup.add(dialCap);
  dialCapGeo.dispose();

  // High-Res 512px Circular Analog Scale Dial Decal (clipCircle + shape: 'circle')
  const matDialDecal = makeCanvasDecal('mat_scale_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#363C45';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D94343';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.84, -Math.PI * 0.5, Math.PI * 0.15);
    ctx2d.stroke();

    const majorCount = 10;
    for (let i = 0; i < 50; i++) {
      const ang = -Math.PI * 0.5 + (i / 50) * Math.PI * 2;
      const isMajor = i % 5 === 0;
      const rOuter = r * 0.90;
      const rInner = isMajor ? r * 0.75 : r * 0.82;
      ctx2d.strokeStyle = isMajor ? '#242930' : '#6A717D';
      ctx2d.lineWidth = isMajor ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rInner, cy + Math.sin(ang) * rInner);
      ctx2d.lineTo(cx + Math.cos(ang) * rOuter, cy + Math.sin(ang) * rOuter);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#242930';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let n = 0; n < majorCount; n++) {
      const ang = -Math.PI * 0.5 + (n / majorCount) * Math.PI * 2;
      const nr = r * 0.61;
      const label = n === 0 ? '0' : `${(n * 0.5).toFixed(n % 2 === 0 ? 0 : 1)}`;
      ctx2d.fillText(label, cx + Math.cos(ang) * nr, cy + Math.sin(ang) * nr, 56);
    }

    ctx2d.fillStyle = '#5C6470';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('KITCHEN', cx, cy - r * 0.25, 140);
    ctx2d.fillStyle = '#B83232';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('MAX 5 KG', cx, cy + r * 0.28, 140);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.45, metalness: 0.04 });

  const dialDecalSize = L.rDial * 1.82;
  mountSurfaceDecal('scale_dial_face_decal', dialCap, matDialDecal, [dialDecalSize, dialDecalSize], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // Subtle Inner Perimeter Backlight Ring (Localized <= 10% Emissive)
  const glowRingGeo = new THREE.TorusGeometry(L.rDial * 0.94, 0.0032 * S, 8, 32);
  const glowRing = makeMesh('scale_dial_backlight_ring', glowRingGeo, matDialGlow, false);
  glowRing.position.set(0, L.dialCenterY, L.dialFrontZ - 0.004 * S);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  // Top Brass Jewel Indicator Stud above Bezel
  const jewelBezelGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.008 * S, 0.008 * S], [0, 0.008 * S]
  ], 12);
  const jewelBezel = makeMesh('scale_jewel_bezel', jewelBezelGeo, matBrass);
  jewelBezel.rotation.x = Math.PI / 2;
  jewelBezel.position.set(0, L.dialCenterY + L.rBezel + 0.009 * S, L.bodyD * 0.42);
  animGroup.add(jewelBezel);
  jewelBezelGeo.dispose();

  const jewelGeo = new THREE.SphereGeometry(0.006 * S, 10, 8);
  const jewel = makeMesh('scale_indicator_jewel', jewelGeo, matDialGlow, false);
  jewel.position.set(0, L.dialCenterY + L.rBezel + 0.009 * S, L.bodyD * 0.42 + 0.008 * S);
  animGroup.add(jewel);
  jewelGeo.dispose();

  // Articulated Analog Dial Needle Pivot (Zeroed Rest Pose + Offset Group)
  const needlePivot = markNamedPart(mountPivotAtLocal('needle_pivot', animGroup, [0, L.dialCenterY, L.dialFrontZ - 0.002 * S], {
    role: 'dial_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-320, 0] },
    defaultOpenRatio: loadAmount
  }));
  const needleOffset = makeOffsetGroup(needlePivot, 'needle_load_offset', {
    rot: [0, 0, -loadAmount * 4.85]
  });

  const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.0045 * S, -0.018 * S],
    [0.0045 * S, -0.018 * S],
    [0.0055 * S, 0.008 * S],
    [0.0016 * S, L.rDial * 0.84],
    [0, L.rDial * 0.88],
    [-0.0016 * S, L.rDial * 0.84],
    [-0.0055 * S, 0.008 * S]
  ], 0.003 * S, 0.0008 * S, { axis: 'z', bevelSegments: 1 }));
  const needleMesh = markNamedPart(makeMesh('scale_dial_needle', needleGeo, matNeedle));
  needleMesh.position.set(0, 0, 0.0015 * S);
  needleOffset.add(needleMesh);
  needleGeo.dispose();

  const capNutGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.0085 * S, 0.006 * S], [0.005 * S, 0.009 * S], [0, 0.009 * S]
  ], 14);
  const capNut = makeMesh('scale_needle_cap', capNutGeo, matBrass);
  capNut.rotation.x = Math.PI / 2;
  capNut.position.set(0, 0, 0);
  needleOffset.add(capNut);
  capNutGeo.dispose();

  // Clear Domed Glass Dial Cover
  const glassGeo = makeLatheProfile([
    [0, 0.010 * S],
    [L.rDial * 0.45, 0.009 * S],
    [L.rDial * 0.82, 0.0055 * S],
    [L.rDial * 0.98, 0.002 * S],
    [L.rDial * 0.98, 0],
    [L.rDial * 0.82, 0.0035 * S],
    [L.rDial * 0.45, 0.007 * S],
    [0, 0.008 * S]
  ], 28);
  const glassMesh = markNamedPart(makeMesh('scale_dial_glass', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI / 2;
  glassMesh.position.set(0, L.dialCenterY, L.dialFrontZ + 0.002 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 6. Side Tare / Lock Lever (hinge_mechanism standard lever_pivot)
  const leverX = -L.bodyW * 0.455;
  const leverY = L.dialCenterY - 0.018 * S;
  const leverZ = 0.012 * S;
  const leverBossGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.013 * S, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const leverBoss = makeMesh('scale_lever_boss', leverBossGeo, matBrass);
  leverBoss.rotation.z = Math.PI / 2;
  leverBoss.position.set(leverX + 0.008 * S, leverY, leverZ);
  animGroup.add(leverBoss);
  leverBossGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX - 0.008 * S, leverY, leverZ], {
    role: 'tare_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [-0.22, 0, 0] });

  makeStrutBetween('scale_lever_arm', [0, 0, 0], [-0.016 * S, 0.056 * S, 0.012 * S], [0.0045 * S, 0.0038 * S], matChrome, {
    embedA: 0.004 * S,
    embedB: 0.006 * S,
    parent: leverOffset
  });
  const leverKnobGeo = new THREE.SphereGeometry(0.011 * S, 12, 10);
  const leverKnob = makeMesh('scale_lever_knob', leverKnobGeo, matNeedle);
  leverKnob.position.set(-0.016 * S, 0.056 * S, 0.012 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 7. Top Plunger Collar (Static) + Articulated Spring-Loaded Weighing Pan (pan_slide_pivot)
  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.030 * S, 0.014 * S],
    [0.022 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 20);
  const collarMesh = markNamedPart(makeMesh('scale_plunger_collar', collarGeo, matChrome));
  collarMesh.position.set(0, L.bodyTopY - 0.006 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const panSlidePivot = markNamedPart(mountPivotAtLocal('pan_slide_pivot', animGroup, [0, L.stemRestY, 0], {
    role: 'pan_plunger',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-L.panTravel, 0] },
    defaultOpenRatio: loadAmount
  }));
  const panOffset = makeOffsetGroup(panSlidePivot, 'pan_load_offset', {
    pos: [0, -loadAmount * L.panTravel, 0]
  });

  // Plunger Shaft (extends deep into body so it never detaches at loadAmount = 0)
  const stemGeo = makeLatheProfile([
    [0, -0.072 * S],
    [0.013 * S, -0.072 * S],
    [0.013 * S, 0.006 * S],
    [0.024 * S, 0.010 * S],
    [0.024 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 18);
  const stemMesh = markNamedPart(makeMesh('scale_plunger_stem', stemGeo, matChrome));
  panOffset.add(stemMesh);
  stemGeo.dispose();

  // Sculpted Cross-Spider Pan Support Cradle
  const spiderArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.012 * S, 0.022 * S, 0.004 * S, {
    segments: 1,
    smoothness: 2.3
  }));
  const spiderX = makeMesh('scale_spider_x', spiderArmGeo, matBaseCast);
  spiderX.position.set(0, 0.018 * S, 0);
  panOffset.add(spiderX);
  const spiderZ = makeMesh('scale_spider_z', spiderArmGeo, matBaseCast);
  spiderZ.rotation.y = Math.PI / 2;
  spiderZ.position.set(0, 0.018 * S, 0);
  panOffset.add(spiderZ);
  spiderArmGeo.dispose();

  let panSocketY = 0.036 * S;
  if (panStyle === 'scoop_bowl') {
    const bowlY0 = 0.022 * S;
    const bowlH = 0.074 * S;
    const rBowlBot = 0.072 * S;
    const rBowlTop = 0.136 * S;
    const wallT = 0.006 * S;
    const bowlGeo = makeLatheProfile([
      [0, bowlY0],
      [rBowlBot, bowlY0],
      [rBowlBot + 0.018 * S, bowlY0 + 0.014 * S],
      [rBowlTop - 0.008 * S, bowlY0 + bowlH - 0.010 * S],
      [rBowlTop + 0.006 * S, bowlY0 + bowlH - 0.002 * S],
      [rBowlTop + 0.004 * S, bowlY0 + bowlH + 0.005 * S],
      [rBowlTop - 0.007 * S, bowlY0 + bowlH + 0.005 * S],
      [rBowlTop - 0.014 * S, bowlY0 + bowlH - 0.008 * S],
      [rBowlBot + 0.010 * S, bowlY0 + 0.016 * S],
      [rBowlBot - wallT, bowlY0 + 0.008 * S],
      [0, bowlY0 + 0.008 * S]
    ], 32);
    const bowlMesh = markNamedPart(makeMesh('scale_scoop_bowl', bowlGeo, matChrome));
    panOffset.add(bowlMesh);
    bowlGeo.dispose();

    const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.010 * S, -0.014 * S],
      [0.024 * S, -0.010 * S],
      [0.028 * S, 0.006 * S],
      [0.018 * S, 0.014 * S],
      [-0.010 * S, 0.010 * S]
    ], 0.008 * S, 0.0025 * S, { axis: 'z', bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
      const ear = makeMesh(`scale_bowl_handle_${sx > 0 ? 'l' : 'r'}`, earGeo, matBrass);
      ear.position.set(sx * (rBowlTop - 0.006 * S), bowlY0 + bowlH - 0.014 * S, 0);
      if (sx < 0) ear.rotation.y = Math.PI;
      panOffset.add(ear);
    }
    earGeo.dispose();
    panSocketY = bowlY0 + 0.009 * S;
  } else {
    const trayW = 0.235 * S;
    const trayD = 0.215 * S;
    const trayH = 0.028 * S;
    const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.018 * S, 0.014 * S, 0.007 * S, {
      upAxis: '+y'
    });
    const trayMesh = markNamedPart(makeMesh('scale_flat_tray', trayGeo, matChrome));
    trayMesh.position.set(0, 0.022 * S + trayH * 0.5, 0);
    panOffset.add(trayMesh);
    trayGeo.dispose();

    const centerRingGeo = new THREE.TorusGeometry(0.052 * S, 0.0028 * S, 8, 24);
    const centerRing = makeMesh('scale_tray_medallion', centerRingGeo, matBrass);
    centerRing.rotation.x = Math.PI / 2;
    centerRing.position.set(0, 0.022 * S + trayH - 0.012 * S, 0);
    panOffset.add(centerRing);
    centerRingGeo.dispose();

    const trayRivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const rv = makeMesh(`scale_tray_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, trayRivetGeo, matBrass);
        rv.position.set(sx * (trayW * 0.42), 0.022 * S + trayH + 0.001 * S, sz * (trayD * 0.41));
        panOffset.add(rv);
      }
    }
    trayRivetGeo.dispose();
    panSocketY = 0.022 * S + trayH - 0.012 * S;
  }

  // 8. Optional Side Brass Calibration Weight Caddy & 3 Graduated Brass Weights
  if (hasBrassWeights) {
    const caddyX = L.plinthW * 0.5 + L.caddyW * 0.40;
    const caddyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caddyW, L.caddyH, L.caddyD, 0.008 * S, {
      segments: 2,
      smoothness: 2.3
    }));
    const caddyMesh = markNamedPart(makeMesh('scale_weight_caddy', caddyGeo, matBaseCast));
    caddyMesh.position.set(caddyX, L.footH + L.caddyH * 0.5 + 0.004 * S, 0);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const caddyTopY = L.footH + L.caddyH + 0.003 * S;
    const weightSpecs = [
      { id: '500g', rBody: 0.022 * S, hBody: 0.044 * S, zPos: -0.052 * S },
      { id: '200g', rBody: 0.017 * S, hBody: 0.034 * S, zPos: 0.006 * S },
      { id: '100g', rBody: 0.013 * S, hBody: 0.026 * S, zPos: 0.052 * S }
    ];
    for (const ws of weightSpecs) {
      const wGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [ws.rBody, 0],
        [ws.rBody * 1.03, ws.hBody * 0.14],
        [ws.rBody * 0.94, ws.hBody * 0.72],
        [ws.rBody * 0.50, ws.hBody * 0.80],
        [ws.rBody * 0.72, ws.hBody * 0.94],
        [ws.rBody * 0.48, ws.hBody * 1.08],
        [0, ws.hBody * 1.12]
      ], 18));
      const wMesh = makeMesh(`scale_brass_weight_${ws.id}`, wGeo, matBrass);
      wMesh.position.set(caddyX + 0.003 * S, caddyTopY - 0.002 * S, ws.zPos);
      animGroup.add(wMesh);
      wGeo.dispose();
    }
  }

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', panOffset, [0, panSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.5 + 0.04 * S, L.plinthTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, bodyMesh, bezelHousing], {
    name: 'col_scale_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(panOffset, {
    name: 'col_scale_pan',
    type: 'box',
    parentNode: panOffset,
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
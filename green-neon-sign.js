// Asset: green_neon_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Freestanding stylized green neon marquee sign with 3D neon tubing, backlit display, rear transformer, and optional crown/blade.
export const meta = {
  id: 'green_neon_sign',
  name: 'Green Neon Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'customizable_colorway', 'night_glow'],
  sceneTags: ['neon', 'green', 'sign', 'signage', 'cyberpunk', 'street', 'lamp', 'billboard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of sign canopy or crown for mounting cameras, pigeons, or small beacons',
    front_entry: 'Ground-level front anchor in front of plinth for street props or cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_cyber',
      options: ['emerald_cyber', 'acid_arcade', 'mint_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.6,
      min: 2.1,
      max: 3.3,
      step: 0.1
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.1,
      max: 1.9,
      step: 0.05
    },
    hasTopCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideBlade: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Emerald Cyber Neon Sign',
      values: {
        colorway: 'emerald_cyber',
        accentColor: '',
        signHeight: 2.6,
        signWidth: 1.45,
        hasTopCrown: true,
        hasSideBlade: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Alley Neon Sign',
      values: {
        colorway: 'mint_retro',
        accentColor: '',
        signHeight: 2.1,
        signWidth: 1.15,
        hasTopCrown: false,
        hasSideBlade: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Arcade Marquee',
      values: {
        colorway: 'acid_arcade',
        accentColor: '',
        signHeight: 3.3,
        signWidth: 1.85,
        hasTopCrown: true,
        hasSideBlade: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Nighttime Neon Glow',
      values: {
        colorway: 'emerald_cyber',
        accentColor: '#00FF88',
        signHeight: 2.7,
        signWidth: 1.50,
        hasTopCrown: true,
        hasSideBlade: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide Street Blade Marquee',
      values: {
        colorway: 'acid_arcade',
        accentColor: '#39FF14',
        signHeight: 2.5,
        signWidth: 1.75,
        hasTopCrown: false,
        hasSideBlade: true,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'cyber_street_vending_machine',
    'neon_hanging_wall_sign',
    'urban_junction_power_box',
    'stylized_neon_street_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_cyber', 'acid_arcade', 'mint_retro'], 'emerald_cyber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.1, 3.3, 2.6);
  const signWidth = clamp(options.signWidth, 1.1, 1.9, 1.45);
  const hasTopCrown = options.hasTopCrown !== undefined ? Boolean(options.hasTopCrown) : true;
  const hasSideBlade = options.hasSideBlade !== undefined ? Boolean(options.hasSideBlade) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, signHeight, signWidth, hasTopCrown, hasSideBlade, nightMode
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
    emerald_cyber: {
      housing: '#2B323C',
      steel: '#687484',
      trim: '#3D4856',
      brass: '#C9A24B',
      concrete: '#767E89',
      neon: '#00FF88',
      neonSub: '#00E5FF',
      screenBg: '#091A14'
    },
    acid_arcade: {
      housing: '#252834',
      steel: '#768294',
      trim: '#3A3F52',
      brass: '#D4A84F',
      concrete: '#6E7580',
      neon: '#39FF14',
      neonSub: '#B4FF00',
      screenBg: '#0C1C0A'
    },
    mint_retro: {
      housing: '#314046',
      steel: '#8B9AA4',
      trim: '#465860',
      brass: '#D8B064',
      concrete: '#828A92',
      neon: '#00F5B8',
      neonSub: '#64FFDA',
      screenBg: '#0A1E1B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_cyber;
  const neonHex = resolveHex(accentColor, pal.neon);

  const plinthH = 0.24;
  const plinthW = signWidth * 0.96;
  const plinthD = 0.56;
  const collarH = 0.08;
  const boxH = clamp(signHeight * 0.36, 0.78, 1.18, 0.94);
  const boxW = signWidth;
  const boxD = 0.24;
  const recessBorder = 0.085;
  const recessDepth = 0.055;
  const boxTopY = signHeight - (hasTopCrown ? 0.28 : 0.08);
  const boxCenterY = boxTopY - boxH * 0.5;
  const boxBotY = boxTopY - boxH;
  const postSpanX = boxW * 0.36;
  const rPost = 0.046;
  const rTube = 0.015;
  const rConduit = 0.022;
  const rBolt = 0.014;
  const rStandoff = 0.008;
  const hoodH = 0.065;
  const hoodY = boxTopY + hoodH * 0.5 - 0.006;
  const crownTopY = hasTopCrown ? hoodY + hoodH * 0.5 + 0.24 : hoodY + hoodH * 0.5;

  const L = strictLayout({
    plinthH, plinthW, plinthD, collarH,
    boxH, boxW, boxD, recessBorder, recessDepth,
    boxTopY, boxCenterY, boxBotY, postSpanX,
    rPost, rTube, rConduit, rBolt, rStandoff,
    hoodH, hoodY, crownTopY,
    hasTopCrown, hasSideBlade,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matConcrete = makeMat('mat_neon_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matHousing = makeMat('mat_neon_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.64, metalness: 0.12, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_neon_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matTrim = makeMat('mat_neon_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.32
  });
  const matBrass = makeMat('mat_neon_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matNeon = makeMat('mat_neon_tube_green', 'emissive_core', {
    color: neonHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: neonHex,
    emissiveIntensity: nightMode ? 1.85 : 0.62,
    dayEmissive: neonHex,
    dayEmissiveIntensity: 0.62,
    nightEmissive: neonHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matNeonSub = makeMat('mat_neon_accent_led', 'emissive_core', {
    color: pal.neonSub,
    roughness: 0.16,
    metalness: 0.08,
    emissive: pal.neonSub,
    emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: pal.neonSub,
    dayEmissiveIntensity: 0.35,
    nightEmissive: pal.neonSub,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: false
  });
  const matGlass = makeMat('mat_neon_glass', 'glass_clear', {
    color: '#A8F5D4',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.18,
    depthWrite: false
  });

  const matMarqueeDecal = makeCanvasDecal('mat_neon_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(0, 255, 136, 0.22)';
    ctx2d.lineWidth = 2;
    for (let y = 20; y < h; y += 22) {
      ctx2d.beginPath();
      ctx2d.moveTo(16, y);
      ctx2d.lineTo(w - 16, y);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = neonHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = neonHex;
    ctx2d.font = 'bold 88px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NEON 24H', w * 0.5, h * 0.44, w - 84);

    ctx2d.fillStyle = pal.neonSub;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('OPEN · CYBER DISTRICT', w * 0.5, h * 0.74, w - 96);
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.32,
    metalness: 0.05,
    emissive: neonHex,
    emissiveIntensity: nightMode ? 0.55 : 0.16,
    dayEmissive: neonHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: neonHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_neon_rear_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242932';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B83B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5B83B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.38, w - 40);
    ctx2d.fillStyle = '#00FF88';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('NEON PWR 240V', w * 0.5, h * 0.72, w - 40);
  }, { width: 256, height: 128, transparent: false, roughness: 0.52, metalness: 0.1 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_cyber;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_neon_concrete) matByName.mat_neon_concrete.color.set(p.concrete);
    if (matByName.mat_neon_housing) matByName.mat_neon_housing.color.set(p.housing);
    if (matByName.mat_neon_steel) matByName.mat_neon_steel.color.set(p.steel);
    if (matByName.mat_neon_trim) matByName.mat_neon_trim.color.set(p.trim);
    if (matByName.mat_neon_brass) matByName.mat_neon_brass.color.set(p.brass);
    if (matByName.mat_neon_tube_green) {
      matByName.mat_neon_tube_green.color.set(nHex);
      setDayEmissive(matByName.mat_neon_tube_green, nHex, 0.62);
      setNightEmissive(matByName.mat_neon_tube_green, nHex, 1.85);
    }
    if (matByName.mat_neon_accent_led) {
      matByName.mat_neon_accent_led.color.set(p.neonSub);
      setDayEmissive(matByName.mat_neon_accent_led, p.neonSub, 0.35);
      setNightEmissive(matByName.mat_neon_accent_led, p.neonSub, 1.45);
    }
    if (matByName.mat_neon_marquee_decal) {
      setDayEmissive(matByName.mat_neon_marquee_decal, nHex, 0.16);
      setNightEmissive(matByName.mat_neon_marquee_decal, nHex, 0.55);
    }
  });

  // 1. Concrete Plinth & Steel Base Collar
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028, 2, L.smoothness, 0.94));
  const plinthMesh = markNamedPart(makeMesh('sign_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.14, L.collarH, L.plinthD - 0.14, 0.016, 2, L.smoothness));
  const collarMesh = markNamedPart(makeMesh('sign_base_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.008, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.028, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.12), L.plinthH + L.collarH - 0.002, sz * (L.plinthD * 0.5 - 0.12));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Twin Steel Stanchions, Flanges & Cross-Brace
  const postBaseY = L.plinthH + L.collarH - 0.02;
  const postTopY = L.boxBotY + 0.04;
  const flangeGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rPost * 1.65, L.rPost * 1.85, 0.045, 12));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postSpanX;
    makeStrutBetween(`sign_stanchion_${tag}`, [px, postBaseY, 0], [px, postTopY, 0], [L.rPost, L.rPost * 0.94], matSteel, {
      embed: 0.02, radialSeg: 12, parent: animGroup
    });

    const botFlange = makeMesh(`post_flange_bot_${tag}`, flangeGeo, matTrim);
    botFlange.position.set(px, L.plinthH + L.collarH + 0.014, 0);
    animGroup.add(botFlange);

    const topFlange = makeMesh(`post_flange_top_${tag}`, flangeGeo, matTrim);
    topFlange.position.set(px, L.boxBotY - 0.016, 0);
    animGroup.add(topFlange);
  }
  flangeGeo.dispose();

  const braceY = postBaseY + (postTopY - postBaseY) * 0.45;
  makeStrutBetween('stanchion_cross_brace', [-L.postSpanX, braceY, 0], [L.postSpanX, braceY, 0], 0.024, matTrim, {
    embed: 0.025, radialSeg: 8, parent: animGroup
  });

  // 3. Main Recessed Marquee Housing, Backlit Display & Protective Glass
  const boxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.recessBorder, L.recessDepth, 0.018, { upAxis: '+z' });
  const boxMesh = markNamedPart(makeMesh('sign_marquee_housing', boxGeo, matHousing));
  boxMesh.position.set(0, L.boxCenterY, 0);
  animGroup.add(boxMesh);
  boxGeo.dispose();

  const innerW = L.boxW - L.recessBorder * 2.15;
  const innerH = L.boxH - L.recessBorder * 2.15;
  mountSurfaceDecal('sign_marquee_display', boxMesh, matMarqueeDecal, [innerW, innerH], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.recessDepth,
    surfaceOffset: 0.005,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(innerW + 0.01, innerH + 0.01, 0.008, 0.003, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('sign_front_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.boxCenterY, L.boxD * 0.5 - 0.012);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Corner bumper guards on housing
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.075, L.boxD + 0.026, 0.014, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const guard = makeMesh(`housing_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerGuardGeo, matSteel);
      guard.position.set(sx * (L.boxW * 0.5 - 0.022), L.boxCenterY + sy * (L.boxH * 0.5 - 0.022), 0);
      animGroup.add(guard);
    }
  }
  cornerGuardGeo.dispose();

  // 4. Sculpted 3D Green Neon Tube Frame + Lightning Accent & Standoffs
  const tubeZ = L.boxD * 0.5 + 0.022;
  const tw = L.boxW * 0.5 - 0.048;
  const th = L.boxH * 0.5 - 0.048;
  const borderPts = [
    [-tw, L.boxCenterY - th, tubeZ],
    [tw, L.boxCenterY - th, tubeZ],
    [tw, L.boxCenterY + th, tubeZ],
    [-tw, L.boxCenterY + th, tubeZ]
  ];
  const borderTubeGeo = makeTaperedTube(borderPts, L.rTube, 36, 10, { closed: true, profile: 'round' });
  const borderTubeMesh = markNamedPart(makeMesh('neon_border_tube', borderTubeGeo, matNeon, false));
  animGroup.add(borderTubeMesh);
  borderTubeGeo.dispose();

  for (const [si, sx, sy] of [
    [1, -tw * 0.72, L.boxCenterY + th],
    [2, tw * 0.72, L.boxCenterY + th],
    [3, -tw * 0.72, L.boxCenterY - th],
    [4, tw * 0.72, L.boxCenterY - th],
    [5, -tw, L.boxCenterY],
    [6, tw, L.boxCenterY]
  ]) {
    makeStrutBetween(`neon_standoff_${si}`, [sx, sy, L.boxD * 0.5 - 0.012], [sx, sy, tubeZ], L.rStandoff, matBrass, {
      embed: 0.008, radialSeg: 6, parent: animGroup
    });
  }

  // Stylized bottom neon accent strip under the housing
  const underTubeGeo = makeTaperedTube([
    [-L.boxW * 0.34, L.boxBotY - 0.026, L.boxD * 0.25],
    [L.boxW * 0.34, L.boxBotY - 0.026, L.boxD * 0.25]
  ], L.rTube * 0.82, 12, 8, { profile: 'round' });
  const underTube = makeMesh('neon_under_glow_bar', underTubeGeo, matNeonSub, false);
  animGroup.add(underTube);
  underTubeGeo.dispose();
  for (const sx of [-1, 1]) {
    makeStrutBetween(`under_bar_clip_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.boxW * 0.28, L.boxBotY + 0.01, L.boxD * 0.25],
      [sx * L.boxW * 0.28, L.boxBotY - 0.026, L.boxD * 0.25],
      L.rStandoff, matSteel, { embed: 0.006, radialSeg: 6, parent: animGroup }
    );
  }

  // 5. Top Rain Hood Canopy
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.10, L.hoodH, L.boxD + 0.08, 0.016, 2, L.smoothness));
  const hoodMesh = markNamedPart(makeMesh('sign_rain_hood', hoodGeo, matTrim));
  hoodMesh.position.set(0, L.hoodY, 0.018);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  // 6. Optional Top Neon Crown (Structure Knob 1)
  if (L.hasTopCrown) {
    const crownBaseY = L.hoodY + L.hoodH * 0.5 - 0.008;
    const crownW = L.boxW * 0.48;
    const crownH = 0.21;
    const crownPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-crownW * 0.5, 0],
      [crownW * 0.5, 0],
      [crownW * 0.36, crownH],
      [-crownW * 0.36, crownH]
    ], 0.065, 0.010, { axis: 'z', cornerRadius: 0.018, bevelSegments: 2 }));
    const crownPlate = markNamedPart(makeMesh('sign_top_crown_frame', crownPlateGeo, matHousing));
    crownPlate.position.set(0, crownBaseY, 0);
    animGroup.add(crownPlate);
    crownPlateGeo.dispose();

    const crownArcPts = [
      [-crownW * 0.36, crownBaseY + 0.045, 0.048],
      [-crownW * 0.24, crownBaseY + crownH - 0.038, 0.048],
      [0, crownBaseY + crownH + 0.015, 0.048],
      [crownW * 0.24, crownBaseY + crownH - 0.038, 0.048],
      [crownW * 0.36, crownBaseY + 0.045, 0.048]
    ];
    const crownTubeGeo = makeTaperedTube(crownArcPts, L.rTube * 0.92, 22, 8, { profile: 'round' });
    const crownTube = markNamedPart(makeMesh('sign_top_crown_neon', crownTubeGeo, matNeon, false));
    animGroup.add(crownTube);
    crownTubeGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(`crown_standoff_${sx > 0 ? 'l' : 'r'}`,
        [sx * crownW * 0.30, crownBaseY + 0.08, 0.02],
        [sx * crownW * 0.30, crownBaseY + 0.08, 0.048],
        L.rStandoff, matBrass, { embed: 0.008, radialSeg: 6, parent: animGroup }
      );
      makeStrutBetween(`crown_tie_rod_${sx > 0 ? 'l' : 'r'}`,
        [sx * crownW * 0.34, crownBaseY + crownH * 0.65, -0.02],
        [sx * (L.boxW * 0.42), L.hoodY + 0.01, -0.04],
        0.012, matSteel, { embed: 0.016, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 7. Optional Asymmetric Side Vertical Neon Blade (Structure Knob 2)
  if (L.hasSideBlade) {
    const bladeW = 0.22;
    const bladeH = L.boxH * 0.86;
    const bladeD = 0.085;
    const bladeX = L.boxW * 0.5 + 0.11 + bladeW * 0.5;
    const bladeY = L.boxCenterY - 0.04;

    const bladeGeo = makeRecessedPanel(bladeW, bladeH, bladeD, 0.032, 0.022, 0.010, { upAxis: '+z' });
    const bladeMesh = markNamedPart(makeMesh('sign_side_blade', bladeGeo, matHousing));
    bladeMesh.position.set(bladeX, bladeY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    for (const [bi, byOff] of [[1, bladeH * 0.30], [2, -bladeH * 0.30]]) {
      makeStrutBetween(`side_blade_bracket_${bi}`,
        [L.boxW * 0.5 - 0.02, bladeY + byOff, 0],
        [bladeX - bladeW * 0.5 + 0.02, bladeY + byOff, 0],
        0.018, matSteel, { embed: 0.018, radialSeg: 8, parent: animGroup }
      );
    }

    const bladeTubePts = [
      [bladeX, bladeY - bladeH * 0.36, bladeD * 0.5 + 0.014],
      [bladeX, bladeY + bladeH * 0.36, bladeD * 0.5 + 0.014]
    ];
    const bladeTubeGeo = makeTaperedTube(bladeTubePts, L.rTube * 0.88, 12, 8, { profile: 'round' });
    const bladeTube = markNamedPart(makeMesh('sign_side_blade_neon', bladeTubeGeo, matNeon, false));
    animGroup.add(bladeTube);
    bladeTubeGeo.dispose();

    for (const sy of [-1, 1]) {
      makeStrutBetween(`blade_standoff_${sy > 0 ? 't' : 'b'}`,
        [bladeX, bladeY + sy * bladeH * 0.28, bladeD * 0.5 - 0.015],
        [bladeX, bladeY + sy * bladeH * 0.28, bladeD * 0.5 + 0.014],
        L.rStandoff, matBrass, { embed: 0.008, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 8. Rear Industrial Detail (Transformer Box, Service Panel, Hazard Stencil & Power Conduit)
  const rearBoxW = L.boxW * 0.44;
  const rearBoxH = L.boxH * 0.46;
  const rearBoxD = 0.11;
  const rearBoxZ = -L.boxD * 0.5 - rearBoxD * 0.5 + 0.016;
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearBoxW, rearBoxH, rearBoxD, 0.014, 2, L.smoothness));
  const rearBoxMesh = markNamedPart(makeMesh('sign_rear_transformer', rearBoxGeo, matTrim));
  rearBoxMesh.position.set(-L.boxW * 0.14, L.boxCenterY - 0.06, rearBoxZ);
  animGroup.add(rearBoxMesh);
  rearBoxGeo.dispose();

  mountSurfaceDecal('sign_rear_hazard_decal', rearBoxMesh, matHazardDecal, [rearBoxW * 0.72, rearBoxH * 0.52], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Cooling fins on transformer right side
  const finGeo = makeRoundedBox(0.012, rearBoxH * 0.72, rearBoxD * 0.72, 0.003, 1, 2.2);
  for (let fi = 0; fi < 4; fi++) {
    const fin = makeMesh(`transformer_fin_${fi + 1}`, finGeo, matSteel);
    fin.position.set(-L.boxW * 0.14 + rearBoxW * 0.5 + 0.018 + fi * 0.024, L.boxCenterY - 0.06, rearBoxZ);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Heavy power conduit running from concrete plinth up into rear transformer
  const conduitX = -L.boxW * 0.18;
  const conduitPts = [
    [conduitX, L.plinthH - 0.02, -0.14],
    [conduitX, L.plinthH + 0.24, -0.16],
    [conduitX, L.boxBotY - 0.12, -0.16],
    [conduitX, L.boxCenterY - rearBoxH * 0.48, rearBoxZ + 0.01]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, 20, 8, { profile: 'round' });
  const conduitMesh = markNamedPart(makeMesh('sign_power_conduit', conduitGeo, matSteel));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // Status indicator LED on rear transformer
  const ledGeo = new THREE.SphereGeometry(0.016, 8, 6);
  const rearLed = makeMesh('transformer_status_led', ledGeo, matNeonSub, false);
  rearLed.position.set(-L.boxW * 0.14 - rearBoxW * 0.34, L.boxCenterY - 0.06 + rearBoxH * 0.28, rearBoxZ - rearBoxD * 0.5 - 0.006);
  animGroup.add(rearLed);
  ledGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.12], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, collarMesh], {
    name: 'col_neon_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([boxMesh, hoodMesh, rearBoxMesh], {
    name: 'col_neon_sign_head',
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
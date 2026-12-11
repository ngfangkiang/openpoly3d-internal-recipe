// Asset: ramen_noren_curtain | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Traditional Japanese ramen-ya split fabric noren curtain with segmented bamboo rod,
// carved cedar lintel, articulated swaying panels, and optional tiled eave + glowing chochin lantern.

export const meta = {
  id: 'ramen_noren_curtain',
  name: 'Ramen Noren Curtain',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 1.10,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'signage_display', 'swaying_curtain', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['ramen', 'noren', 'curtain', 'japanese', 'izakaya', 'signage', 'shopfront', 'lantern'],
  region: ['east_asia', 'japan'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear center mounting anchor on the cedar lintel beam for snapping flush to shopfront walls',
    top_stack: 'Top center of the timber cornice or eave ridge for placing small shopfront charms or signage',
    slot_1: 'Side eave suspension hook for mounting an alternate lantern, wind chime, or hanging charm'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'indigo_ramen',
      options: ['indigo_ramen', 'crimson_tonkotsu', 'matcha_shio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    curtainWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.35,
      max: 2.25,
      step: 0.15
    },
    panelCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasLanternAndEave: {
      type: 'boolean',
      group: 'structure',
      default: true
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
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Indigo Noren',
      values: { colorway: 'indigo_ramen', accentColor: '', curtainWidth: 1.80, panelCount: 4, hasLanternAndEave: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Stall Noren',
      values: { colorway: 'matcha_shio', accentColor: '', curtainWidth: 1.35, panelCount: 3, hasLanternAndEave: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand 5-Panel Shopfront',
      values: { colorway: 'crimson_tonkotsu', accentColor: '', curtainWidth: 2.25, panelCount: 5, hasLanternAndEave: true, openAmount: 0.2, nightMode: false }
    },
    night_or_state: {
      label: 'Late-Night Izakaya Glow',
      values: { colorway: 'crimson_tonkotsu', accentColor: '#FF9E2C', curtainWidth: 1.95, panelCount: 4, hasLanternAndEave: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Breezy Minimal Noren',
      values: { colorway: 'indigo_ramen', accentColor: '#FF3B6B', curtainWidth: 1.65, panelCount: 5, hasLanternAndEave: false, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'izakaya_chochin_lantern',
    'ramen_shop_wooden_sign',
    'wooden_ramen_stool',
    'japanese_ramen_bowl'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['indigo_ramen', 'crimson_tonkotsu', 'matcha_shio'], 'indigo_ramen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const curtainWidth = clamp(options.curtainWidth, 1.35, 2.25, 1.80);
  const panelCount = clampInt(options.panelCount, 3, 5, 4);
  const hasLanternAndEave = options.hasLanternAndEave !== undefined ? Boolean(options.hasLanternAndEave) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, curtainWidth, panelCount, hasLanternAndEave, openAmount, nightMode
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
    indigo_ramen: {
      fabric: '#233B6E',
      trim: '#F5ECDA',
      cedar: '#6E4726',
      bamboo: '#C99E52',
      tile: '#3A414A',
      iron: '#2E333B',
      brass: '#D4A24C',
      lantern: '#E0463A',
      glow: '#FF9E2C',
      ink: '#1E2430'
    },
    crimson_tonkotsu: {
      fabric: '#A82932',
      trim: '#FFF5E1',
      cedar: '#5E381E',
      bamboo: '#C49448',
      tile: '#363C44',
      iron: '#2A2E35',
      brass: '#E0AE50',
      lantern: '#F05A3C',
      glow: '#FFAE38',
      ink: '#2B1618'
    },
    matcha_shio: {
      fabric: '#356648',
      trim: '#F7F0DF',
      cedar: '#7D5430',
      bamboo: '#D4AF62',
      tile: '#434B54',
      iron: '#343A42',
      brass: '#D4A24C',
      lantern: '#F2E5C6',
      glow: '#FFBE55',
      ink: '#1D2E23'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.indigo_ramen;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smoothVal = roleProfile.smoothness || 2.35;
  const curtainW = curtainWidth;
  const panelGap = 0.028;
  const panelW = (curtainW - (panelCount - 1) * panelGap) / panelCount;
  const panelH = 0.68;
  const panelThick = 0.014;
  const lintelW = curtainW + (hasLanternAndEave ? 0.56 : 0.24);
  const lintelH = 0.11;
  const lintelD = 0.085;
  const rodY = 0.86;
  const rodZ = 0.21;
  const rRod = 0.022;
  const rodLen = curtainW + 0.22;
  const bracketX = curtainW * 0.5 + 0.032;
  const lintelY = rodY + 0.055;
  const eaveTopY = lintelY + lintelH * 0.5 + 0.12;
  const lanternX = curtainW * 0.5 + 0.19;
  const lanternZ = rodZ + 0.05;
  const lanternTopY = lintelY - 0.04;
  const rLantern = 0.115;
  const lanternH = 0.34;
  const menuX = -(curtainW * 0.5 + 0.16);
  const menuY = rodY - 0.16;
  const menuZ = lintelD + 0.032;

  const L = strictLayout({
    curtainW, panelCount, hasLanternAndEave, panelGap, panelW, panelH, panelThick,
    lintelW, lintelH, lintelD, rodY, rodZ, rRod, rodLen, bracketX, lintelY, eaveTopY,
    lanternX, lanternZ, lanternTopY, rLantern, lanternH, menuX, menuY, menuZ
  });

  const matFabric = makeMat('mat_noren_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matTrim = makeMat('mat_noren_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'cloth'
  });
  const matCedar = makeMat('mat_cedar_wood', 'wood_natural', {
    color: pal.cedar, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matBamboo = makeMat('mat_bamboo_rod', 'wood_natural', {
    color: pal.bamboo, roughness: 0.50, metalness: 0.04, microTexture: true, microKind: 'wood'
  });
  const matTile = makeMat('mat_eave_tile', 'stone_mineral', {
    color: pal.tile, roughness: 0.64, metalness: 0.06, microTexture: true, microKind: 'roof_tiles'
  });
  const matIron = makeMat('mat_iron_bracket', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLantern = makeMat('mat_lantern_paper', 'emissive_core', {
    color: pal.lantern, roughness: 0.58, metalness: 0.02,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matEaveGlow = makeMat('mat_eave_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.indigo_ramen;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_noren_fabric) matByName.mat_noren_fabric.color.set(p.fabric);
    if (matByName.mat_noren_trim) matByName.mat_noren_trim.color.set(p.trim);
    if (matByName.mat_cedar_wood) matByName.mat_cedar_wood.color.set(p.cedar);
    if (matByName.mat_bamboo_rod) matByName.mat_bamboo_rod.color.set(p.bamboo);
    if (matByName.mat_eave_tile) matByName.mat_eave_tile.color.set(p.tile);
    if (matByName.mat_iron_bracket) matByName.mat_iron_bracket.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_lantern_paper) {
      matByName.mat_lantern_paper.color.set(p.lantern);
      setDayEmissive(matByName.mat_lantern_paper, gHex, 0.16);
      setNightEmissive(matByName.mat_lantern_paper, gHex, 1.35);
    }
    if (matByName.mat_eave_glow) {
      matByName.mat_eave_glow.color.set(gHex);
      setDayEmissive(matByName.mat_eave_glow, gHex, 0.08);
      setNightEmissive(matByName.mat_eave_glow, gHex, 1.40);
    }
  });

  // 1. Primary Wall-Mounted Cedar Lintel Beam & Forged Wall Brackets
  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lintelW, L.lintelH, L.lintelD, 0.014, 2, smoothVal));
  const lintelMesh = markNamedPart(makeMesh('lintel_beam', lintelGeo, matCedar));
  lintelMesh.position.set(0, L.lintelY, L.lintelD * 0.5);
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  const trimStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lintelW - 0.04, 0.022, 0.016, 0.005, 1, 2.4));
  const trimStrip = makeMesh('lintel_front_molding', trimStripGeo, matIron);
  trimStrip.position.set(0, L.lintelY + L.lintelH * 0.28, L.lintelD + 0.004);
  animGroup.add(trimStrip);
  trimStripGeo.dispose();

  const corbelPts = [
    [0, -0.095],
    [0.03, -0.095],
    [0.09, -0.055],
    [L.rodZ - 0.01, -0.042],
    [L.rodZ + 0.032, -0.018],
    [L.rodZ + 0.036, 0.026],
    [L.rodZ + 0.012, 0.026],
    [L.rodZ + 0.006, -0.008],
    [L.rodZ - 0.028, -0.008],
    [L.rodZ - 0.034, 0.026],
    [0, 0.034]
  ];
  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.042, 0.006, {
    axis: 'x', cornerRadius: 0.006, bevelSegments: 1
  }));
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.19, 0.016, 0.005, 1, 2.5));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.026, 0.072, 0.005, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.0095, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * L.bracketX;

    const backPlate = makeMesh(`bracket_backplate_${tag}`, backPlateGeo, matIron);
    backPlate.position.set(bx, L.lintelY - 0.02, 0.008);
    animGroup.add(backPlate);

    const corbel = markNamedPart(makeMesh(`rod_bracket_${tag}`, corbelGeo, matCedar));
    corbel.position.set(bx, L.rodY - 0.012, 0.035);
    animGroup.add(corbel);

    const strap = makeMesh(`bracket_strap_${tag}`, strapGeo, matIron);
    strap.position.set(bx, L.rodY - 0.038, L.rodZ - 0.015);
    animGroup.add(strap);

    for (const ry of [L.lintelY + 0.048, L.lintelY - 0.085]) {
      const rv = makeMesh(`bracket_rivet_${tag}_${ry > L.lintelY ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(bx, ry, L.lintelD + 0.006);
      animGroup.add(rv);
    }
  }
  corbelGeo.dispose(); backPlateGeo.dispose(); strapGeo.dispose(); rivetGeo.dispose();

  // 2. Segmented Bamboo Curtain Rod with Raised Nodes & Brass End Caps
  const rodPts = [[0, -L.rodLen * 0.5]];
  const segCount = 6;
  for (let s = 0; s <= segCount; s++) {
    const yPos = -L.rodLen * 0.5 + (s / segCount) * L.rodLen;
    if (s > 0 && s < segCount) {
      rodPts.push([L.rRod * 0.96, yPos - 0.018]);
      rodPts.push([L.rRod * 1.18, yPos - 0.005]);
      rodPts.push([L.rRod * 1.18, yPos + 0.005]);
      rodPts.push([L.rRod * 0.96, yPos + 0.018]);
    } else {
      rodPts.push([L.rRod, yPos]);
    }
  }
  rodPts.push([0, L.rodLen * 0.5]);

  const rodGeo = makeLatheProfile(rodPts, 14);
  const rodMesh = markNamedPart(makeMesh('bamboo_rod', rodGeo, matBamboo));
  rodMesh.rotation.z = -Math.PI * 0.5;
  rodMesh.position.set(0, L.rodY, L.rodZ);
  animGroup.add(rodMesh);
  rodGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, -0.024], [L.rRod * 1.12, -0.024], [L.rRod * 1.24, -0.004], [L.rRod * 1.16, 0.020], [L.rRod * 0.65, 0.032], [0, 0.036]
  ], 12);
  const ropeGeo = new THREE.TorusGeometry(L.rRod * 1.32, 0.009, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cap = makeMesh(`rod_endcap_${tag}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.rodLen * 0.5 + 0.006), L.rodY, L.rodZ);
    animGroup.add(cap);

    const rope = makeMesh(`rod_rope_tie_${tag}`, ropeGeo, matTrim);
    rope.rotation.y = Math.PI * 0.5;
    rope.position.set(sx * (L.bracketX - 0.024), L.rodY, L.rodZ);
    animGroup.add(rope);
  }
  capGeo.dispose(); ropeGeo.dispose();

  // 3. Articulated Noren Curtain Panels (hinge_mechanism: door_l_pivot / door_r_pivot / panel_center_pivot)
  const leftPivotX = L.curtainW * 0.25;
  const rightPivotX = -L.curtainW * 0.25;

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [leftPivotX, L.rodY, L.rodZ], {
    role: 'curtain_flap_left',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 35] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', {
    rot: [-openAmount * 0.68, 0, openAmount * 0.08]
  });

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [rightPivotX, L.rodY, L.rodZ], {
    role: 'curtain_flap_right',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 35] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', {
    rot: [-openAmount * 0.68, 0, -openAmount * 0.08]
  });

  let centerOffset = null;
  if (L.panelCount % 2 === 1) {
    const centerPivot = markNamedPart(mountPivotAtLocal('panel_center_pivot', animGroup, [0, L.rodY, L.rodZ], {
      role: 'curtain_flap_center',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-65, 35] },
      defaultOpenRatio: openAmount
    }));
    centerOffset = makeOffsetGroup(centerPivot, 'panel_center_offset', {
      rot: [-openAmount * 0.90, 0, 0]
    });
  }

  const loopPts = [
    [0, -L.rRod - 0.036, L.panelThick * 0.55],
    [0, -L.rRod * 0.1, L.rRod + 0.008],
    [0, L.rRod + 0.009, 0],
    [0, -L.rRod * 0.1, -(L.rRod + 0.008)],
    [0, -L.rRod - 0.036, -L.panelThick * 0.55]
  ];
  const loopGeo = makeTaperedTube(loopPts, 0.011, 14, 6, { profile: 'strap', aspect: 0.42, closed: false });
  const hemBarGeo = makeRoundedBox(L.panelW + 0.004, 0.024, L.panelThick + 0.005, 0.004, 1, 2.2);

  const PANEL_GLYPHS = ['ら', 'ー', 'め', 'ん', '麺'];
  const matBackSeal = makeCanvasDecal('mat_noren_back_seal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = pal.trim;
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('味', w * 0.5, h * 0.52, w - 48);
  }, { width: 128, height: 128, roughness: 0.84, metalness: 0.0 });

  for (let i = 0; i < L.panelCount; i++) {
    const px = -L.curtainW * 0.5 + L.panelW * 0.5 + i * (L.panelW + L.panelGap);
    let hostGroup = doorLOffset;
    let pivotX = leftPivotX;
    if (Math.abs(px) <= 0.002 && centerOffset) {
      hostGroup = centerOffset;
      pivotX = 0;
    } else if (px < 0) {
      hostGroup = doorROffset;
      pivotX = rightPivotX;
    }
    const localX = px - pivotX;

    const sheetGeo = makeSubdividedSheet(L.panelW, L.panelH, L.panelThick, {
      segX: 8,
      segY: 12,
      topWidthRatio: 0.99,
      bottomWidthRatio: 1.03,
      curveZ: 0.018 + (i % 2) * 0.005,
      slopeZ: 0.008,
      pleatAmp: 0.006,
      pleatCount: 2,
      centered: false
    });
    const panelMesh = markNamedPart(makeMesh(`noren_panel_${i + 1}`, sheetGeo, matFabric));
    panelMesh.position.set(localX, -L.rRod - 0.028, 0);
    panelMesh.rotation.z = (rand() - 0.5) * 0.025;
    hostGroup.add(panelMesh);
    sheetGeo.dispose();

    const hemBar = makeMesh(`noren_hem_${i + 1}`, hemBarGeo, matTrim);
    hemBar.position.set(localX, -L.rRod - 0.028 - L.panelH + 0.012, 0.008);
    hostGroup.add(hemBar);

    for (const [li, lx] of [[1, -L.panelW * 0.30], [2, L.panelW * 0.30]]) {
      const loopMesh = makeMesh(`noren_loop_${i + 1}_${li}`, loopGeo, matFabric);
      loopMesh.position.set(localX + lx, 0, 0);
      hostGroup.add(loopMesh);
    }

    const glyphChar = PANEL_GLYPHS[i % PANEL_GLYPHS.length];
    const isHeroPanel = i === Math.floor(L.panelCount / 2);
    const matPanelDecal = makeCanvasDecal(`mat_noren_decal_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.trim;
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.42, w * 0.34, 0, Math.PI * 2);
      ctx2d.stroke();

      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.42, w * 0.28, 0, Math.PI * 2);
      ctx2d.stroke();

      ctx2d.fillStyle = pal.trim;
      ctx2d.font = 'bold 96px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(glyphChar, w * 0.5, h * 0.44, w * 0.52);

      // Stylized wave & bowl emblem under crest
      ctx2d.strokeStyle = pal.trim;
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.22, h * 0.78);
      ctx2d.quadraticCurveTo(w * 0.5, h * 0.88, w * 0.78, h * 0.78);
      ctx2d.stroke();

      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText(isHeroPanel ? 'RAMEN' : 'NOODLE', w * 0.5, h * 0.90, w * 0.78);
    }, { width: 256, height: 384, roughness: 0.84, metalness: 0.0 });

    mountSurfaceDecal(`noren_front_art_${i + 1}`, panelMesh, matPanelDecal, [L.panelW * 0.82, L.panelH * 0.72], {
      face: '+z',
      surfaceOffset: 0.0045,
      conformToSurface: 'auto',
      parent: hostGroup
    });

    mountSurfaceDecal(`noren_back_seal_${i + 1}`, panelMesh, matBackSeal, [L.panelW * 0.34, L.panelW * 0.34], {
      face: '-z',
      offsetUV: [0, -L.panelH * 0.26],
      surfaceOffset: 0.0045,
      conformToSurface: 'auto',
      parent: hostGroup
    });
  }
  loopGeo.dispose(); hemBarGeo.dispose();

  // 4. Optional Cedar Mini-Eave, Tiled Roof, Hero Asymmetric Chochin Lantern & Wooden Menu Plaque
  if (L.hasLanternAndEave) {
    const eaveW = L.lintelW + 0.14;
    const eaveD = 0.38;
    const eaveSlopeRad = 0.24;
    const eaveCenterY = L.lintelY + L.lintelH * 0.5 + 0.075;
    const eaveCenterZ = eaveD * 0.5 - 0.01;

    const eaveDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(eaveW, 0.032, eaveD, 0.008, 1, 2.3));
    const eaveDeck = markNamedPart(makeMesh('noren_eave_roof', eaveDeckGeo, matTile));
    eaveDeck.position.set(0, eaveCenterY, eaveCenterZ);
    eaveDeck.rotation.x = eaveSlopeRad;
    animGroup.add(eaveDeck);
    eaveDeckGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(eaveW + 0.02, 0.044, 0.064, 0.010, 1, 2.4));
    const ridgeCap = makeMesh('eave_ridge_cap', ridgeGeo, matTile);
    ridgeCap.position.set(0, eaveCenterY + Math.sin(eaveSlopeRad) * (eaveD * 0.5) + 0.015, 0.034);
    animGroup.add(ridgeCap);
    ridgeGeo.dispose();

    const tileRibCount = Math.max(5, Math.round(eaveW / 0.28));
    const tileRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.026, eaveD + 0.012, 0.008, 1, 2.2));
    for (let t = 0; t < tileRibCount; t++) {
      const tx = -eaveW * 0.46 + (t / (tileRibCount - 1)) * (eaveW * 0.92);
      const rib = makeMesh(`eave_tile_rib_${t + 1}`, tileRibGeo, matTile);
      rib.position.set(tx, eaveCenterY + 0.022, eaveCenterZ);
      rib.rotation.x = eaveSlopeRad;
      animGroup.add(rib);
    }
    tileRibGeo.dispose();

    const rafterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.048, eaveD - 0.04, 0.006, 1, 2.2));
    for (const rx of [-eaveW * 0.36, 0, eaveW * 0.36]) {
      const rafter = makeMesh(`eave_rafter_${rx === 0 ? 'c' : rx > 0 ? 'l' : 'r'}`, rafterGeo, matCedar);
      rafter.position.set(rx, eaveCenterY - 0.028, eaveCenterZ - 0.01);
      rafter.rotation.x = eaveSlopeRad;
      animGroup.add(rafter);
    }
    rafterGeo.dispose();

    // Subtle localized under-eave warm night accent bar
    const lightBarGeo = makeRoundedBox(L.curtainW * 0.62, 0.014, 0.018, 0.004, 1, 2.0);
    const lightBar = makeMesh('eave_night_light_bar', lightBarGeo, matEaveGlow, false);
    lightBar.position.set(0, L.lintelY + L.lintelH * 0.5 + 0.006, L.lintelD + 0.012);
    animGroup.add(lightBar);
    lightBarGeo.dispose();

    // Asymmetric Hero Chochin Paper Lantern on +X side
    makeStrutBetween('lantern_arm_strut',
      [L.curtainW * 0.5 + 0.04, L.lintelY, L.lintelD * 0.5],
      [L.lanternX, L.lanternTopY + 0.045, L.lanternZ],
      0.011, matIron, { embed: 0.015, parent: animGroup }
    );
    makeStrutBetween('lantern_hang_rod',
      [L.lanternX, L.lanternTopY + 0.045, L.lanternZ],
      [L.lanternX, L.lanternTopY - 0.015, L.lanternZ],
      0.008, matBrass, { embed: 0.010, parent: animGroup }
    );

    const lanternPivot = markNamedPart(mountPivotAtLocal('chochin_lantern_pivot', animGroup, [L.lanternX, L.lanternTopY, L.lanternZ], {
      role: 'hanging_lantern',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-25, 25], z: [-25, 25] },
      idleMotion: { swayAmpDeg: 4.5, swayHz: 0.45 }
    }));
    const lanternOffset = makeOffsetGroup(lanternPivot, 'chochin_lantern_offset', {
      rot: [-openAmount * 0.14, 0, openAmount * 0.12]
    });

    const lanternPts = [[0, -L.lanternH]];
    const ribSteps = 18;
    for (let k = 0; k <= ribSteps; k++) {
      const u = k / ribSteps;
      const yVal = -L.lanternH + u * L.lanternH;
      const env = Math.sin(u * Math.PI);
      const ribWave = 1.0 + 0.065 * Math.sin(u * Math.PI * 10);
      const rad = Math.max(0.036, L.rLantern * (0.48 + 0.52 * Math.pow(env, 0.55)) * ribWave);
      lanternPts.push([rad, yVal]);
    }
    lanternPts.push([0, 0]);

    const lanternGeo = makeLatheProfile(lanternPts, 16);
    const lanternMesh = markNamedPart(makeMesh('chochin_lantern_body', lanternGeo, matLantern));
    lanternMesh.position.set(0, -0.025, 0);
    lanternOffset.add(lanternMesh);
    lanternGeo.dispose();

    const rimGeo = makeLatheProfile([
      [0, -0.018], [L.rLantern * 0.62, -0.018], [L.rLantern * 0.66, 0], [L.rLantern * 0.62, 0.018], [0, 0.018]
    ], 14);
    const topRim = makeMesh('lantern_top_rim', rimGeo, matIron);
    topRim.position.set(0, -0.025, 0);
    lanternOffset.add(topRim);

    const botRim = makeMesh('lantern_bot_rim', rimGeo, matIron);
    botRim.position.set(0, -0.025 - L.lanternH, 0);
    lanternOffset.add(botRim);
    rimGeo.dispose();

    const tasselGeo = makeLatheProfile([
      [0, -0.075], [0.020, -0.070], [0.012, -0.020], [0.015, 0], [0, 0]
    ], 10);
    const tassel = makeMesh('lantern_tassel', tasselGeo, matBrass);
    tassel.position.set(0, -0.025 - L.lanternH - 0.012, 0);
    lanternOffset.add(tassel);
    tasselGeo.dispose();

    const matLanternDecal = makeCanvasDecal('mat_lantern_calligraphy', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = pal.ink;
      ctx2d.font = 'bold 68px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('拉', w * 0.5, h * 0.30, w * 0.72);
      ctx2d.fillText('麺', w * 0.5, h * 0.70, w * 0.72);
    }, { width: 128, height: 256, roughness: 0.62, metalness: 0.0 });
    mountSurfaceDecal('lantern_front_kanji', lanternMesh, matLanternDecal, [L.rLantern * 0.95, L.lanternH * 0.66], {
      face: '+z',
      surfaceOffset: 0.005,
      conformToSurface: 'auto',
      parent: lanternOffset
    });

    // Asymmetric Wooden Ramen Menu Plaque on -X side
    makeStrutBetween('menu_hang_bar',
      [L.menuX - 0.06, L.lintelY - 0.015, L.lintelD * 0.5],
      [L.menuX + 0.06, L.lintelY - 0.015, L.menuZ],
      0.009, matIron, { embed: 0.012, parent: animGroup }
    );
    makeStrutBetween('menu_chain_l',
      [L.menuX + 0.045, L.lintelY - 0.015, L.menuZ],
      [L.menuX + 0.045, L.menuY + 0.145, L.menuZ],
      0.006, matBrass, { embed: 0.010, parent: animGroup }
    );
    makeStrutBetween('menu_chain_r',
      [L.menuX - 0.045, L.lintelY - 0.015, L.menuZ],
      [L.menuX - 0.045, L.menuY + 0.145, L.menuZ],
      0.006, matBrass, { embed: 0.010, parent: animGroup }
    );

    const menuGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.30, 0.024, 0.006, 1, 2.3));
    const menuMesh = markNamedPart(makeMesh('wooden_menu_plaque', menuGeo, matCedar));
    menuMesh.position.set(L.menuX, L.menuY, L.menuZ);
    menuMesh.rotation.z = (rand() - 0.5) * 0.05;
    animGroup.add(menuMesh);
    menuGeo.dispose();

    const matMenuDecal = makeCanvasDecal('mat_menu_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E8D5B0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#5E381E';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#2B1618';
      ctx2d.font = 'bold 34px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('醤油', w * 0.5, h * 0.24, w - 32);
      ctx2d.fillText('味噌', w * 0.5, h * 0.52, w - 32);
      ctx2d.fillText('豚骨', w * 0.5, h * 0.80, w - 32);
    }, { width: 128, height: 256, roughness: 0.72, metalness: 0.0 });
    mountSurfaceDecal('menu_plaque_text', menuMesh, matMenuDecal, [0.135, 0.265], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // 5. Standard Sockets & Colliders
  addSocket('wall_mount', animGroup, [0, L.lintelY, 0], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.hasLanternAndEave ? L.eaveTopY : L.lintelY + L.lintelH * 0.5, L.lintelD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.lanternX, L.lanternTopY, L.lanternZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(lintelMesh, {
    name: 'col_noren_lintel',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_noren_curtain',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}
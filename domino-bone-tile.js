// Asset: domino_bone_tile | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Two-ply carved bone & hardwood tabletop domino tile with brass lamination seam,
// turned spinner pin (core_pivot), 3D pip inlays, and optional velvet display plinth.

export const meta = {
  id: 'domino_bone_tile',
  name: 'Domino Bone Tile',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_piece', 'stackable_tile', 'customizable_colorway'],
  sceneTags: ['boardgame', 'domino', 'bone', 'tile', 'tabletop', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab point for hand pickup or tabletop placement',
    top_stack: 'Top edge anchor for stacking or domino chain alignment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_ivory',
      options: ['antique_ivory', 'ebony_gilded', 'jade_bone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tileHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    pipPair: {
      type: 'select',
      group: 'structure',
      default: 'double_six',
      options: ['double_six', 'five_three', 'four_two']
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Ivory Double-Six',
      values: { colorway: 'antique_ivory', accentColor: '', tileHeight: 0.44, pipPair: 'double_six', hasDisplayStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Four-Two',
      values: { colorway: 'antique_ivory', accentColor: '', tileHeight: 0.34, pipPair: 'four_two', hasDisplayStand: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Ebony Gilded Trophy',
      values: { colorway: 'ebony_gilded', accentColor: '', tileHeight: 0.56, pipPair: 'double_six', hasDisplayStand: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Luminous Jade Five-Three',
      values: { colorway: 'jade_bone', accentColor: '#00E5FF', tileHeight: 0.46, pipPair: 'five_three', hasDisplayStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standing Ebony Five-Three',
      values: { colorway: 'ebony_gilded', accentColor: '#FF9E2C', tileHeight: 0.48, pipPair: 'five_three', hasDisplayStand: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'carved_ivory_dice_set',
    'velvet_domino_tray',
    'brass_turn_hourglass',
    'wooden_mahjong_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_ivory', 'ebony_gilded', 'jade_bone'], 'antique_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tileHeight = clamp(options.tileHeight, 0.34, 0.56, 0.44);
  const pipPair = pick(options.pipPair, ['double_six', 'five_three', 'four_two'], 'double_six');
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tileHeight, pipPair, hasDisplayStand, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    antique_ivory: { bone: '#F2E6CF', wood: '#5A3A22', brass: '#D4A24C', pip: '#2A2523', velvet: '#8C2D38', glow: '#FF9E2C' },
    ebony_gilded:  { bone: '#2E333B', wood: '#6B4226', brass: '#E6B84C', pip: '#F4E2B0', velvet: '#245944', glow: '#FFAA33' },
    jade_bone:     { bone: '#DCE8DC', wood: '#4A2E28', brass: '#C99A49', pip: '#1E3F31', velvet: '#2B3F6B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_ivory;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const tileH = tileHeight * S;
  const tileW = tileH * 0.52;
  const boneD = 0.036 * S;
  const woodD = 0.032 * S;
  const seamD = 0.014 * S;
  const embedD = 0.005 * S;
  const standFootH = 0.018 * S;
  const standH = 0.064 * S;
  const standW = tileW * 1.42;
  const standD = (boneD + woodD + seamD) * 2.15;
  const tileBotY = hasDisplayStand ? (standFootH + standH * 0.42) : 0;
  const tileCenterY = tileBotY + tileH * 0.5;
  const tileTopY = tileBotY + tileH;
  const boneCenterZ = seamD * 0.5 + boneD * 0.5 - embedD;
  const woodCenterZ = -(seamD * 0.5 + woodD * 0.5 - embedD);
  const frontFaceZ = boneCenterZ + boneD * 0.5;
  const backFaceZ = woodCenterZ - woodD * 0.5;
  const rSpinner = 0.022 * S;
  const rPip = tileW * 0.088;
  const rPin = 0.009 * S;
  const rFoot = 0.022 * S;

  const L = strictLayout({
    S, tileH, tileW, boneD, woodD, seamD, embedD,
    standFootH, standH, standW, standD,
    tileBotY, tileCenterY, tileTopY,
    boneCenterZ, woodCenterZ, frontFaceZ, backFaceZ,
    rSpinner, rPip, rPin, rFoot
  });

  const matBone = makeMat('mat_domino_bone', 'primary_surface', {
    color: pal.bone, roughness: 0.42, metalness: 0.04,
    microKind: 'horn_bone', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_domino_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_domino_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matPip = makeMat('mat_domino_pip', 'secondary_trim', {
    color: pal.pip, roughness: 0.18, metalness: 0.14
  });
  const matVelvet = makeMat('mat_domino_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_domino_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_ivory;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_domino_bone) matByName.mat_domino_bone.color.set(p.bone);
    if (matByName.mat_domino_wood) matByName.mat_domino_wood.color.set(p.wood);
    if (matByName.mat_domino_brass) matByName.mat_domino_brass.color.set(p.brass);
    if (matByName.mat_domino_pip) matByName.mat_domino_pip.color.set(p.pip);
    if (matByName.mat_domino_velvet) matByName.mat_domino_velvet.color.set(p.velvet);
    if (matByName.mat_domino_core) {
      matByName.mat_domino_core.color.set(gHex);
      setDayEmissive(matByName.mat_domino_core, gHex, 0.18);
      setNightEmissive(matByName.mat_domino_core, gHex, 1.35);
    }
  });

  const tileNodes = [];

  const boneGeo = makeRoundedBox(L.tileW, L.tileH, L.boneD, 0.012 * S, 2, 2.35);
  const boneMesh = markNamedPart(makeMesh('domino_bone_face', boneGeo, matBone));
  boneMesh.position.set(0, L.tileCenterY, L.boneCenterZ);
  animGroup.add(boneMesh);
  tileNodes.push(boneMesh);
  boneGeo.dispose();

  const woodGeo = makeRoundedBox(L.tileW - 0.004 * S, L.tileH - 0.004 * S, L.woodD, 0.011 * S, 2, 2.35);
  const woodMesh = markNamedPart(makeMesh('domino_wood_back', woodGeo, matWood));
  woodMesh.position.set(0, L.tileCenterY, L.woodCenterZ);
  animGroup.add(woodMesh);
  tileNodes.push(woodMesh);
  woodGeo.dispose();

  const seamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW + 0.008 * S, L.tileH + 0.008 * S, L.seamD, 0.006 * S, 2, 2.5));
  const seamMesh = markNamedPart(makeMesh('domino_brass_seam', seamGeo, matBrass));
  seamMesh.position.set(0, L.tileCenterY, 0);
  animGroup.add(seamMesh);
  tileNodes.push(seamMesh);
  seamGeo.dispose();

  const divGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW * 0.84, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const divMesh = markNamedPart(makeMesh('domino_divider_bar', divGeo, matBrass));
  divMesh.position.set(0, L.tileCenterY, L.frontFaceZ + 0.002 * S);
  animGroup.add(divMesh);
  divGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tileCenterY, L.frontFaceZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const spinnerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S], [L.rSpinner, -0.006 * S], [L.rSpinner * 1.04, 0.005 * S],
    [L.rSpinner * 0.78, 0.013 * S], [0, 0.015 * S]
  ], 16));
  spinnerGeo.rotateX(Math.PI * 0.5);
  const spinnerMesh = markNamedPart(makeMesh('domino_spinner_pin', spinnerGeo, matBrass));
  corePivot.add(spinnerMesh);
  spinnerGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rSpinner * 0.44, 0)));
  const coreGem = markNamedPart(makeMesh('domino_spinner_core', coreGemGeo, matCore, false));
  coreGem.position.set(0, 0, 0.015 * S);
  coreGem.scale.set(1.0, 1.0, 0.55);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  const PIP_LAYOUTS = {
    2: [[-1, 1], [1, -1]],
    3: [[-1, 1], [0, 0], [1, -1]],
    4: [[-1, 1], [1, 1], [-1, -1], [1, -1]],
    5: [[-1, 1], [1, 1], [0, 0], [-1, -1], [1, -1]],
    6: [[-1, 1], [1, 1], [-1, 0], [1, 0], [-1, -1], [1, -1]]
  };
  const PAIR_COUNTS = {
    double_six: [6, 6],
    five_three: [5, 3],
    four_two: [4, 2]
  };
  const [topCount, botCount] = PAIR_COUNTS[pipPair] || [6, 6];

  const pipBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.005 * S], [L.rPip * 1.18, -0.005 * S], [L.rPip * 1.18, 0.003 * S],
    [L.rPip * 0.92, 0.005 * S], [0, 0.003 * S]
  ], 12));
  pipBezelGeo.rotateX(Math.PI * 0.5);

  const pipCoreGeo = makeLatheProfile([
    [0, -0.003 * S], [L.rPip * 0.86, -0.003 * S], [L.rPip * 0.82, 0.005 * S],
    [L.rPip * 0.48, 0.008 * S], [0, 0.009 * S]
  ], 12);
  pipCoreGeo.rotateX(Math.PI * 0.5);

  const dxStep = L.tileW * 0.25;
  const dyStep = L.tileH * 0.115;
  const halves = [
    { tag: 'top', cy: L.tileCenterY + L.tileH * 0.24, coords: PIP_LAYOUTS[topCount] },
    { tag: 'bot', cy: L.tileCenterY - L.tileH * 0.24, coords: PIP_LAYOUTS[botCount] }
  ];

  for (const half of halves) {
    for (let i = 0; i < half.coords.length; i++) {
      const [gx, gy] = half.coords[i];
      const px = gx * dxStep;
      const py = half.cy + gy * dyStep;
      const bezel = makeMesh(`domino_pip_bezel_${half.tag}_${i + 1}`, pipBezelGeo, matBrass);
      bezel.position.set(px, py, L.frontFaceZ + 0.001 * S);
      animGroup.add(bezel);

      const useGlowPip = nightMode && gx === 0 && gy === 0;
      const pip = makeMesh(`domino_pip_${half.tag}_${i + 1}`, pipCoreGeo, useGlowPip ? matCore : matPip, false);
      pip.position.set(px, py, L.frontFaceZ + 0.002 * S);
      animGroup.add(pip);
    }
  }
  pipBezelGeo.dispose();
  pipCoreGeo.dispose();

  const claspPts = [
    [-0.020 * S, -0.020 * S], [0.020 * S, -0.020 * S],
    [0.020 * S, -0.006 * S], [-0.006 * S, -0.006 * S],
    [-0.006 * S, 0.020 * S], [-0.020 * S, 0.020 * S]
  ];
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(claspPts, L.boneD + L.woodD + L.seamD - 0.004 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const cornerSpecs = [
    ['bl', -1, -1, 0],
    ['br', 1, -1, Math.PI * 0.5],
    ['tr', 1, 1, Math.PI],
    ['tl', -1, 1, -Math.PI * 0.5]
  ];
  for (const [cTag, sx, sy, rz] of cornerSpecs) {
    const clasp = makeMesh(`domino_corner_clasp_${cTag}`, claspGeo, matBrass);
    clasp.position.set(
      sx * (L.tileW * 0.5 - 0.011 * S),
      L.tileCenterY + sy * (L.tileH * 0.5 - 0.011 * S),
      (L.boneCenterZ + L.woodCenterZ) * 0.5
    );
    clasp.rotation.z = rz;
    animGroup.add(clasp);
  }
  claspGeo.dispose();

  const sidePinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.004 * S], [L.rPin, -0.004 * S], [L.rPin * 0.88, 0.006 * S], [0, 0.008 * S]
  ], 10));
  for (const [sTag, sx, rz] of [['l', 1, -Math.PI * 0.5], ['r', -1, Math.PI * 0.5]]) {
    const pin = makeMesh(`domino_side_pin_${sTag}`, sidePinGeo, matBrass);
    pin.position.set(sx * (L.tileW * 0.5 + 0.004 * S), L.tileCenterY, 0);
    pin.rotation.z = rz;
    animGroup.add(pin);
  }
  sidePinGeo.dispose();

  const topTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW * 0.42, 0.008 * S, L.seamD + 0.008 * S, 0.003 * S, 1, 2.6));
  const topTrim = makeMesh('domino_top_inlay_bar', topTrimGeo, matBrass);
  topTrim.position.set(0, L.tileTopY + 0.004 * S, 0);
  animGroup.add(topTrim);
  topTrimGeo.dispose();

  const backFramePts = [
    [0, L.tileH * 0.24], [L.tileW * 0.30, 0],
    [0, -L.tileH * 0.24], [-L.tileW * 0.30, 0]
  ];
  const backFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backFramePts, 0.009 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  const backFrame = markNamedPart(makeMesh('domino_back_medallion', backFrameGeo, matBrass));
  backFrame.position.set(0, L.tileCenterY, L.backFaceZ - 0.002 * S);
  animGroup.add(backFrame);
  backFrameGeo.dispose();

  const matBackDecal = makeCanvasDecal('mat_domino_back_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 18);
    ctx2d.lineTo(w - 18, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 18);
    ctx2d.lineTo(18, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2E6CF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 9, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('domino_back_crest_decal', backFrame, matBackDecal, [L.tileW * 0.44, L.tileH * 0.34], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  if (hasDisplayStand) {
    const standNodes = [];
    const plinthGeo = makeRecessedPanel(L.standW, L.standH, L.standD, 0.022 * S, L.standH * 0.52, 0.008 * S, { upAxis: '+y' });
    const plinthMesh = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matWood));
    plinthMesh.position.set(0, L.standFootH + L.standH * 0.5, 0);
    animGroup.add(plinthMesh);
    standNodes.push(plinthMesh);
    plinthGeo.dispose();

    const padGeo = makeRoundedBox(L.standW - 0.052 * S, 0.016 * S, L.standD - 0.052 * S, 0.005 * S, 2, 2.3);
    const padMesh = markNamedPart(makeMesh('stand_velvet_pad', padGeo, matVelvet));
    padMesh.position.set(0, L.standFootH + L.standH * 0.42, 0);
    animGroup.add(padMesh);
    padGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW + 0.028 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    const railZ = (L.boneD + L.woodD + L.seamD) * 0.5 + 0.010 * S;
    for (const [rTag, sz] of [['f', 1], ['b', -1]]) {
      const rail = makeMesh(`stand_cradle_rail_${rTag}`, railGeo, matBrass);
      rail.position.set(0, L.standFootH + L.standH + 0.006 * S, sz * railZ);
      animGroup.add(rail);
    }
    railGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rFoot * 0.72, 0], [L.rFoot, L.standFootH * 0.55],
      [L.rFoot * 0.84, L.standFootH + 0.004 * S], [0, L.standFootH + 0.004 * S]
    ], 12));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
        foot.position.set(sx * (L.standW * 0.5 - 0.028 * S), 0, sz * (L.standD * 0.5 - 0.026 * S));
        animGroup.add(foot);
        standNodes.push(foot);
      }
    }
    footGeo.dispose();

    const LABEL_TEXT = {
      double_six: 'BONE VI · VI',
      five_three: 'BONE V · III',
      four_two: 'BONE IV · II'
    };
    const plaqueText = LABEL_TEXT[pipPair] || 'BONE VI · VI';
    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#332418';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#F2DC9B';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(plaqueText, w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 80, roughness: 0.30, metalness: 0.35 });
    mountSurfaceDecal('stand_front_plaque', plinthMesh, matPlaqueDecal, [L.standW * 0.58, L.standH * 0.54], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    addAutoCollider(standNodes, {
      name: 'col_domino_stand',
      type: 'box',
      parentNode: animGroup,
      layer: 'pickup'
    });
  }

  addSocket('pickup_center', animGroup, [0, L.tileCenterY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.tileTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(tileNodes, {
    name: 'col_domino_tile',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}
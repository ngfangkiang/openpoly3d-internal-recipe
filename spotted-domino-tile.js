// Asset: spotted_domino_tile | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Tabletop spotted domino tile with inlaid 3D pips, brass spinner hardware, and optional wooden display plinth.

export const meta = {
  id: 'spotted_domino_tile',
  name: 'Spotted Domino Tile',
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
  affordances: ['collectible_pickup', 'tabletop_piece', 'customizable_colorway'],
  sceneTags: ['domino', 'tile', 'boardgame', 'tabletop', 'pips', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab anchor for tabletop pickup or player hand placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_ebony',
      options: ['ivory_ebony', 'mahogany_brass', 'obsidian_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pipPattern: {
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
    tileThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.072,
      min: 0.055,
      max: 0.095,
      step: 0.01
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
      label: 'Classic Ivory Double-Six',
      values: { colorway: 'ivory_ebony', accentColor: '', pipPattern: 'double_six', hasDisplayStand: true, tileThickness: 0.072, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Four-Two Tile',
      values: { colorway: 'mahogany_brass', accentColor: '', pipPattern: 'four_two', hasDisplayStand: false, tileThickness: 0.055, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Obsidian Double-Six',
      values: { colorway: 'obsidian_gold', accentColor: '', pipPattern: 'double_six', hasDisplayStand: true, tileThickness: 0.095, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Arcane Domino',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', pipPattern: 'five_three', hasDisplayStand: true, tileThickness: 0.075, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standing Mahogany Five-Three',
      values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', pipPattern: 'five_three', hasDisplayStand: false, tileThickness: 0.085, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'polyhedral_rpg_dice_set',
    'carved_wooden_chess_knight',
    'velvet_dice_rolling_tray',
    'brass_hourglass_timer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_ebony', 'mahogany_brass', 'obsidian_gold'], 'ivory_ebony');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pipPattern = pick(options.pipPattern, ['double_six', 'five_three', 'four_two'], 'double_six');
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const tileThickness = clamp(options.tileThickness, 0.055, 0.095, 0.072);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, pipPattern, hasDisplayStand, tileThickness, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    ivory_ebony:    { face: '#FFF6E5', back: '#3A312C', metal: '#D4A24C', pip: '#232830', felt: '#2E6F40', stand: '#6E4726' },
    mahogany_brass: { face: '#9C6B3F', back: '#4E2E1A', metal: '#E6B84C', pip: '#FFF6E5', felt: '#8C2D3B', stand: '#5A3A22' },
    obsidian_gold:  { face: '#2E333B', back: '#1E2229', metal: '#E6B84C', pip: '#FF9E2C', felt: '#2F4D7A', stand: '#3A414A' }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_ebony;
  const pipHex = resolveHex(accentColor, pal.pip);

  const S = scaleVal;
  const tileW = 0.24 * S;
  const tileH = 0.46 * S;
  const tileD = tileThickness * S;
  const frontD = tileD * 0.64;
  const backD = tileD * 0.44;
  const frontFaceZ = tileD * 0.5;
  const backFaceZ = -tileD * 0.5;
  const standFootH = 0.014 * S;
  const standH = 0.056 * S;
  const standW = tileW + 0.088 * S;
  const standD = tileD + 0.096 * S;
  const slotDepth = 0.024 * S;
  const slotFloorY = standFootH + standH - slotDepth;
  const tileBottomY = hasDisplayStand ? (slotFloorY + 0.002 * S) : 0;
  const tileCenterY = tileBottomY + tileH * 0.5;

  const L = strictLayout({
    S, tileW, tileH, tileD, frontD, backD, frontFaceZ, backFaceZ,
    standFootH, standH, standW, standD, slotDepth, slotFloorY,
    tileBottomY, tileCenterY,
    rPip: 0.019 * S,
    rSpinner: 0.016 * S,
    rPin: 0.0085 * S,
    rMedallion: 0.056 * S
  });

  const matFace = makeMat('mat_domino_face', 'primary_surface', {
    color: pal.face, roughness: 0.36, metalness: 0.04, clearcoat: 0.25, clearcoatRoughness: 0.28
  });
  const matBack = makeMat('mat_domino_back', 'wood_natural', {
    color: pal.back, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matStand = makeMat('mat_domino_stand', 'wood_natural', {
    color: pal.stand, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matFelt = makeMat('mat_domino_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_domino_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPip = makeMat('mat_domino_pip', 'emissive_core', {
    color: pipHex, roughness: 0.14, metalness: 0.18,
    emissive: pipHex, emissiveIntensity: nightMode ? 1.35 : 0.08,
    dayEmissive: pipHex, dayEmissiveIntensity: 0.08,
    nightEmissive: pipHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_ebony;
    const pHex = rHex(applied.accentColor, p.pip);
    if (matByName.mat_domino_face) matByName.mat_domino_face.color.set(p.face);
    if (matByName.mat_domino_back) matByName.mat_domino_back.color.set(p.back);
    if (matByName.mat_domino_stand) matByName.mat_domino_stand.color.set(p.stand);
    if (matByName.mat_domino_felt) matByName.mat_domino_felt.color.set(p.felt);
    if (matByName.mat_domino_metal) matByName.mat_domino_metal.color.set(p.metal);
    if (matByName.mat_domino_pip) {
      matByName.mat_domino_pip.color.set(pHex);
      setDayEmissive(matByName.mat_domino_pip, pHex, 0.08);
      setNightEmissive(matByName.mat_domino_pip, pHex, 1.35);
    }
  });

  const frontGeo = makeRoundedBox(L.tileW, L.tileH, L.frontD, 0.018 * S, { segments: 3, smoothness: 2.35 });
  const frontMesh = markNamedPart(makeMesh('domino_front_slab', frontGeo, matFace));
  frontMesh.position.set(0, L.tileCenterY, L.frontFaceZ - L.frontD * 0.5);
  animGroup.add(frontMesh);
  frontGeo.dispose();

  const backGeo = makeRoundedBox(L.tileW - 0.014 * S, L.tileH - 0.014 * S, L.backD, 0.014 * S, { segments: 2, smoothness: 2.4 });
  const backMesh = markNamedPart(makeMesh('domino_back_slab', backGeo, matBack));
  backMesh.position.set(0, L.tileCenterY, L.backFaceZ + L.backD * 0.5);
  animGroup.add(backMesh);
  backGeo.dispose();

  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW - 0.036 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const dividerMesh = markNamedPart(makeMesh('domino_divider_bar', dividerGeo, matMetal));
  dividerMesh.position.set(0, L.tileCenterY, L.frontFaceZ - 0.001 * S);
  animGroup.add(dividerMesh);
  dividerGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`domino_divider_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matMetal);
    cap.position.set(sx * (L.tileW * 0.5 - 0.016 * S), L.tileCenterY, L.frontFaceZ - 0.002 * S);
    animGroup.add(cap);
  }
  capGeo.dispose();

  const spinnerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rSpinner, 0], [L.rSpinner * 0.92, 0.008 * S], [L.rSpinner * 0.45, 0.013 * S], [0, 0.014 * S]
  ], 14));
  const spinnerMesh = markNamedPart(makeMesh('domino_spinner_rivet', spinnerGeo, matMetal));
  spinnerMesh.rotation.x = Math.PI * 0.5;
  spinnerMesh.position.set(0, L.tileCenterY, L.frontFaceZ + 0.001 * S);
  animGroup.add(spinnerMesh);
  spinnerGeo.dispose();

  const pinGeo = new THREE.SphereGeometry(L.rPin, 8, 6);
  for (const [sx, tx] of [[-1, 'r'], [1, 'l']]) {
    for (const [sy, ty] of [[-1, 'b'], [1, 't']]) {
      const pin = makeMesh(`domino_corner_pin_${tx}_${ty}`, pinGeo, matMetal);
      pin.scale.set(1, 1, 0.45);
      pin.position.set(sx * (L.tileW * 0.5 - 0.022 * S), L.tileCenterY + sy * (L.tileH * 0.5 - 0.022 * S), L.frontFaceZ);
      animGroup.add(pin);
    }
  }
  pinGeo.dispose();

  const topInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW * 0.48, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.8));
  const topInlay = makeMesh('domino_top_inlay', topInlayGeo, matMetal);
  topInlay.position.set(0, L.tileBottomY + L.tileH - 0.001 * S, 0);
  animGroup.add(topInlay);
  topInlayGeo.dispose();

  const sideStudGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.012 * S, 8);
  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const stud = makeMesh(`domino_side_stud_${tag}`, sideStudGeo, matMetal);
    stud.rotation.z = Math.PI * 0.5;
    stud.position.set(sx * (L.tileW * 0.5 - 0.002 * S), L.tileCenterY, 0);
    animGroup.add(stud);
  }
  sideStudGeo.dispose();

  const PIP_MAPS = {
    2: [[-1, 1], [1, -1]],
    3: [[-1, 1], [0, 0], [1, -1]],
    4: [[-1, 1], [1, 1], [-1, -1], [1, -1]],
    5: [[-1, 1], [1, 1], [0, 0], [-1, -1], [1, -1]],
    6: [[-1, 1], [1, 1], [-1, 0], [1, 0], [-1, -1], [1, -1]]
  };
  const PATTERN_PAIRS = {
    double_six: [6, 6],
    five_three: [5, 3],
    four_two: [4, 2]
  };
  const [topCount, botCount] = PATTERN_PAIRS[pipPattern] || [6, 6];
  const pipBezelGeo = new THREE.TorusGeometry(L.rPip, 0.0042 * S, 8, 14);
  const pipCoreGeo = new THREE.SphereGeometry(L.rPip * 0.88, 10, 8);
  const dxPip = L.tileW * 0.24;
  const dyPip = L.tileH * 0.135;

  const placeHalfPips = (count, halfTag, centerY) => {
    const coords = PIP_MAPS[count] || PIP_MAPS[6];
    coords.forEach(([u, v], idx) => {
      const px = u * dxPip;
      const py = centerY + v * dyPip;
      const bezel = makeMesh(`domino_pip_bezel_${halfTag}_${idx + 1}`, pipBezelGeo, matMetal);
      bezel.position.set(px, py, L.frontFaceZ + 0.0005 * S);
      animGroup.add(bezel);

      const core = makeMesh(`domino_pip_core_${halfTag}_${idx + 1}`, pipCoreGeo, matPip, false);
      core.scale.set(1, 1, 0.42);
      core.position.set(px, py, L.frontFaceZ + 0.0015 * S);
      animGroup.add(core);
    });
  };
  placeHalfPips(topCount, 'top', L.tileCenterY + L.tileH * 0.24);
  placeHalfPips(botCount, 'bot', L.tileCenterY - L.tileH * 0.24);
  pipBezelGeo.dispose();
  pipCoreGeo.dispose();

  const medallionRingGeo = new THREE.TorusGeometry(L.rMedallion, 0.0055 * S, 8, 18);
  const medallionRing = markNamedPart(makeMesh('domino_back_medallion_ring', medallionRingGeo, matMetal));
  medallionRing.position.set(0, L.tileCenterY, L.backFaceZ - 0.001 * S);
  animGroup.add(medallionRing);
  medallionRingGeo.dispose();

  const matBackCrest = makeCanvasDecal('mat_domino_back_crest', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#241D19';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.30);
    ctx2d.lineTo(cx + w * 0.30, cy);
    ctx2d.lineTo(cx, cy + w * 0.30);
    ctx2d.lineTo(cx - w * 0.30, cy);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.30 });

  mountSurfaceDecal('domino_back_crest', backMesh, matBackCrest, [L.rMedallion * 1.78, L.rMedallion * 1.78], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasDisplayStand) {
    const standGeo = makeRecessedPanel(L.standW, L.standH, L.standD, 0.024 * S, L.slotDepth, 0.010 * S, { upAxis: '+y' });
    const standMesh = markNamedPart(makeMesh('domino_stand_base', standGeo, matStand));
    standMesh.position.set(0, L.standFootH + L.standH * 0.5, 0);
    animGroup.add(standMesh);
    standGeo.dispose();

    const feltGeo = makeRoundedBox(L.standW - 0.056 * S, 0.006 * S, L.standD - 0.056 * S, 0.002 * S, 1, 2.4);
    const feltMesh = makeMesh('domino_stand_felt', feltGeo, matFelt);
    feltMesh.position.set(0, L.slotFloorY + 0.003 * S, 0);
    animGroup.add(feltMesh);
    feltGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.024 * S, L.standFootH * 0.55], [0.018 * S, L.standFootH + 0.004 * S], [0, L.standFootH + 0.004 * S]
    ], 12));
    for (const [sx, tx] of [[-1, 'r'], [1, 'l']]) {
      for (const [sz, tz] of [[-1, 'b'], [1, 'f']]) {
        const foot = makeMesh(`domino_stand_foot_${tx}_${tz}`, footGeo, matMetal);
        foot.position.set(sx * (L.standW * 0.5 - 0.032 * S), 0, sz * (L.standD * 0.5 - 0.032 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.standH * 0.72, 0.016 * S, 0.004 * S, 1, 2.8));
    for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
      const clasp = makeMesh(`domino_stand_clasp_${tag}`, claspGeo, matMetal);
      clasp.position.set(sx * (L.standW * 0.5 - 0.016 * S), L.standFootH + L.standH * 0.5, L.standD * 0.5 - 0.004 * S);
      animGroup.add(clasp);
    }
    claspGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_domino_stand_plaque', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2814';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#F7DF9C';
      ctx2d.font = 'bold 28px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DOMINO', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 64, roughness: 0.28, metalness: 0.35 });

    mountSurfaceDecal('domino_stand_plaque', standMesh, matPlaque, [L.standW * 0.46, L.standH * 0.56], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  addSocket('pickup_center', animGroup, [0, L.tileCenterY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_domino_main',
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
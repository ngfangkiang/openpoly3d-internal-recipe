// Asset: element_chart_board | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Freestanding classroom periodic table board with tiltable trunnion frame, sliding highlight cursor, and rear notes surface.

export const meta = {
  id: 'element_chart_board',
  name: 'Element Chart Board',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'educational_display', 'tiltable_board', 'sliding_cursor', 'customizable_colorway'],
  sceneTags: ['school', 'classroom', 'science', 'chemistry', 'periodic_table', 'board', 'easel', 'furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the front marker ledge for chalk, markers, or small lab tools',
    top_stack: 'Top center of the board frame for clip-on signs or small indicator props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_oak',
      options: ['classic_oak', 'lab_aluminum', 'academy_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.18,
      max: 1.78,
      step: 0.10
    },
    hasTopLightBar: {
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
      step: 0.2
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Oak Chemistry Board',
      values: { colorway: 'classic_oak', accentColor: '', boardWidth: 1.48, hasTopLightBar: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lab Easel',
      values: { colorway: 'lab_aluminum', accentColor: '', boardWidth: 1.18, hasTopLightBar: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Lecture Hall Board',
      values: { colorway: 'academy_slate', accentColor: '', boardWidth: 1.78, hasTopLightBar: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Study Illuminated Board',
      values: { colorway: 'academy_slate', accentColor: '#00E5FF', boardWidth: 1.58, hasTopLightBar: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tilted Seminar Chart',
      values: { colorway: 'classic_oak', accentColor: '#FF9E2C', boardWidth: 1.38, hasTopLightBar: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'chemistry_lab_bench',
    'classroom_teacher_lectern',
    'glass_beaker_rack',
    'rolling_science_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_oak', 'lab_aluminum', 'academy_slate'], 'classic_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.18, 1.78, 1.48);
  const hasTopLightBar = options.hasTopLightBar !== undefined ? Boolean(options.hasTopLightBar) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, boardWidth, hasTopLightBar, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_oak:  { frame: '#9A683D', stand: '#3A424D', hardware: '#D4A24C', boardBg: '#F6F2E6', accent: '#C93B4B', glow: '#FFF0B8' },
    lab_aluminum: { frame: '#B8C4D0', stand: '#4E5866', hardware: '#8FA2B8', boardBg: '#F4F8FB', accent: '#2F6FD6', glow: '#00E5FF' },
    academy_slate:{ frame: '#4A525E', stand: '#292E36', hardware: '#D9A74A', boardBg: '#EEF2F5', accent: '#3B8C5A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_oak;
  const glowHex = resolveHex(accentColor, pal.glow);
  const accentHex = resolveHex(accentColor, pal.accent);

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const boardW = boardWidth * S;
  const boardH = 0.96 * S;
  const boardD = 0.064 * S;
  const frameBorder = 0.058 * S;
  const innerW = boardW - frameBorder * 2;
  const innerH = boardH - frameBorder * 2;
  const rWheel = 0.036 * S;
  const footBarH = 0.044 * S;
  const footBarY = rWheel * 2 + 0.012 * S + footBarH * 0.5;
  const footLenZ = 0.62 * S;
  const postW = 0.052 * S;
  const postD = 0.056 * S;
  const postGapX = 0.034 * S;
  const postX = boardW * 0.5 + postGapX + postW * 0.5;
  const boardCenterY = 1.24 * S;
  const postTopY = boardCenterY + 0.14 * S;
  const stretcherY = 0.28 * S;
  const trayW = boardW * 0.72;
  const trayH = 0.044 * S;
  const trayD = 0.092 * S;
  const slideHalfX = innerW * 0.38;
  const tiltRad = openAmount * 0.34;
  const slideOffsetX = (openAmount - 0.5) * slideHalfX * 1.4;

  const L = strictLayout({
    S, smooth, boardW, boardH, boardD, frameBorder, innerW, innerH,
    rWheel, footBarH, footBarY, footLenZ, postW, postD, postX,
    boardCenterY, postTopY, stretcherY, trayW, trayH, trayD,
    slideHalfX, tiltRad, slideOffsetX
  });

  const matFrame = makeMat('mat_board_frame', 'wood_natural', {
    color: pal.frame, roughness: colorway === 'lab_aluminum' ? 0.34 : 0.72, metalness: colorway === 'lab_aluminum' ? 0.48 : 0.03
  });
  const matStand = makeMat('mat_board_stand', 'metal_hardware', {
    color: pal.stand, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_board_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_board_rubber', 'secondary_trim', {
    color: '#2A2F36', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBacking = makeMat('mat_board_backing', 'primary_surface', {
    color: pal.boardBg, roughness: 0.44, metalness: 0.03
  });
  const matChalkBack = makeMat('mat_board_chalkback', 'secondary_trim', {
    color: '#2E433B', roughness: 0.78, metalness: 0.02
  });
  const matAccent = makeMat('mat_board_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.38, metalness: 0.05
  });
  const matMarkerBlue = makeMat('mat_marker_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.36, metalness: 0.04 });
  const matMarkerGreen = makeMat('mat_marker_green', 'cloth_accent', { color: '#3B8C5A', roughness: 0.36, metalness: 0.04 });
  const matEraser = makeMat('mat_board_eraser', 'wood_natural', { color: '#8C6239', roughness: 0.76, metalness: 0.02 });
  const matGlow = makeMat('mat_board_light_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matChartFront = makeCanvasDecal('mat_periodic_table_front', (ctx, w, h) => {
    ctx.fillStyle = '#F7F4EA';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#253244';
    ctx.fillRect(14, 12, w - 28, 38);
    ctx.fillStyle = '#FFF7E6';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('PERIODIC TABLE OF ELEMENTS', w * 0.5, 31, w - 48);

    const cols = 18;
    const rows = 7;
    const marginX = 16;
    const startY = 62;
    const cellW = (w - marginX * 2) / cols;
    const cellH = 31;

    const familyColors = {
      alkali: '#E86A58',
      alkaline: '#F0A44B',
      transition: '#5B9BD5',
      postTrans: '#67B89B',
      metalloid: '#7BC47F',
      nonmetal: '#F2C94C',
      halogen: '#B983D6',
      noble: '#4ECDC4',
      lanth: '#F48FB1',
      actin: '#CE93D8'
    };

    const symbols = [
      ['H','','','','','','','','','','','','','','','','','He'],
      ['Li','Be','','','','','','','','','','','B','C','N','O','F','Ne'],
      ['Na','Mg','','','','','','','','','','','Al','Si','P','S','Cl','Ar'],
      ['K','Ca','Sc','Ti','V','Cr','Mn','Fe','Co','Ni','Cu','Zn','Ga','Ge','As','Se','Br','Kr'],
      ['Rb','Sr','Y','Zr','Nb','Mo','Tc','Ru','Rh','Pd','Ag','Cd','In','Sn','Sb','Te','I','Xe'],
      ['Cs','Ba','*','Hf','Ta','W','Re','Os','Ir','Pt','Au','Hg','Tl','Pb','Bi','Po','At','Rn'],
      ['Fr','Ra','**','Rf','Db','Sg','Bh','Hs','Mt','Ds','Rg','Cn','Nh','Fl','Mc','Lv','Ts','Og']
    ];

    let atomicNum = 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const sym = symbols[r][c];
        if (!sym) continue;
        let fill = familyColors.transition;
        if (r === 0 && c === 0) fill = familyColors.nonmetal;
        else if (c === 0) fill = familyColors.alkali;
        else if (c === 1) fill = familyColors.alkaline;
        else if (c === 17) fill = familyColors.noble;
        else if (c === 16) fill = familyColors.halogen;
        else if (c >= 12 && r <= 3 && c - r >= 12) fill = familyColors.nonmetal;
        else if ((r === 1 && c === 12) || (r === 2 && c === 13) || (r === 3 && (c === 13 || c === 14)) || (r === 4 && (c === 14 || c === 15))) fill = familyColors.metalloid;
        else if (c >= 12) fill = familyColors.postTrans;
        else if (sym === '*') fill = familyColors.lanth;
        else if (sym === '**') fill = familyColors.actin;

        const x = marginX + c * cellW;
        const y = startY + r * cellH;
        ctx.fillStyle = fill;
        ctx.fillRect(x + 1.5, y + 1.5, cellW - 3, cellH - 3);
        ctx.strokeStyle = '#253244';
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 1.5, y + 1.5, cellW - 3, cellH - 3);

        ctx.fillStyle = '#1C2430';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(sym, x + cellW * 0.5, y + cellH * 0.58, cellW - 4);

        if (sym !== '*' && sym !== '**') {
          ctx.font = '7px sans-serif';
          ctx.fillText(String(atomicNum), x + cellW * 0.5, y + 7, cellW - 4);
          atomicNum++;
        }
      }
    }

    const fBlockY = startY + rows * cellH + 14;
    const lanthSyms = ['La','Ce','Pr','Nd','Pm','Sm','Eu','Gd','Tb','Dy','Ho','Er','Tm','Yb','Lu'];
    const actinSyms = ['Ac','Th','Pa','U','Np','Pu','Am','Cm','Bk','Cf','Es','Fm','Md','No','Lr'];
    for (let i = 0; i < 15; i++) {
      const x = marginX + (i + 2) * cellW;
      ctx.fillStyle = familyColors.lanth;
      ctx.fillRect(x + 1.5, fBlockY, cellW - 3, 25);
      ctx.strokeStyle = '#253244';
      ctx.strokeRect(x + 1.5, fBlockY, cellW - 3, 25);
      ctx.fillStyle = '#1C2430';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText(lanthSyms[i], x + cellW * 0.5, fBlockY + 13, cellW - 4);

      ctx.fillStyle = familyColors.actin;
      ctx.fillRect(x + 1.5, fBlockY + 28, cellW - 3, 25);
      ctx.strokeRect(x + 1.5, fBlockY + 28, cellW - 3, 25);
      ctx.fillStyle = '#1C2430';
      ctx.fillText(actinSyms[i], x + cellW * 0.5, fBlockY + 41, cellW - 4);
    }

    const legendItems = [
      ['Alkali', familyColors.alkali],
      ['Transition', familyColors.transition],
      ['Nonmetal', familyColors.nonmetal],
      ['Halogen', familyColors.halogen],
      ['Noble Gas', familyColors.noble]
    ];
    for (let i = 0; i < legendItems.length; i++) {
      const lx = marginX + 12 + i * 94;
      const ly = h - 22;
      ctx.fillStyle = legendItems[i][1];
      ctx.fillRect(lx, ly - 6, 12, 12);
      ctx.strokeStyle = '#253244';
      ctx.strokeRect(lx, ly - 6, 12, 12);
      ctx.fillStyle = '#253244';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(legendItems[i][0], lx + 16, ly, 72);
    }
  }, { width: 512, height: 384, roughness: 0.42, metalness: 0.02, transparent: false });

  const matNotesBack = makeCanvasDecal('mat_periodic_notes_back', (ctx, w, h) => {
    ctx.fillStyle = '#2B4239';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(245, 240, 224, 0.28)';
    ctx.lineWidth = 3;
    ctx.strokeRect(12, 12, w - 24, h - 24);

    ctx.fillStyle = '#F5F0E0';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('LAB NOTES & ATOMIC MODELS', 28, 40, w - 56);

    ctx.strokeStyle = '#8FD3F4';
    ctx.lineWidth = 2.5;
    const cx = 132, cy = 195;
    for (const r of [34, 62, 88]) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = '#FF9E2C';
    ctx.beginPath();
    ctx.arc(cx, cy, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF7E6';
    for (const [ex, ey] of [[cx + 34, cy], [cx - 34, cy], [cx, cy - 62], [cx + 62, cy], [cx - 62, cy], [cx, cy + 88]]) {
      ctx.beginPath();
      ctx.arc(ex, ey, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#F5F0E0';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('2 H2 + O2  ->  2 H2O', 265, 118, 215);
    ctx.fillText('Na + Cl  ->  NaCl', 265, 162, 215);
    ctx.fillText('PV = nRT', 265, 206, 215);
    ctx.fillStyle = '#FFE082';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('Valence Shells: 2 - 8 - 8', 265, 258, 215);
    ctx.fillText('Avogadro: 6.022 x 10^23', 265, 294, 215);
  }, { width: 512, height: 384, roughness: 0.78, metalness: 0.02, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_board_frame) matByName.mat_board_frame.color.set(p.frame);
    if (matByName.mat_board_stand) matByName.mat_board_stand.color.set(p.stand);
    if (matByName.mat_board_hardware) matByName.mat_board_hardware.color.set(p.hardware);
    if (matByName.mat_board_backing) matByName.mat_board_backing.color.set(p.boardBg);
    if (matByName.mat_board_accent) matByName.mat_board_accent.color.set(aHex);
    if (matByName.mat_board_light_glow) {
      matByName.mat_board_light_glow.color.set(gHex);
      setDayEmissive(matByName.mat_board_light_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_board_light_glow, gHex, 1.55);
    }
  });

  // --- Primary Stand Structure (Floor-Anchored H-Frame with Locking Casters) ---
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.footBarH, L.footLenZ, 0.012 * S, 2, L.smooth));
  const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postTopY - L.footBarY, L.postD, 0.012 * S, 2, L.smooth));
  const wheelGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rWheel * 0.86, -0.014 * S], [L.rWheel, -0.008 * S],
    [L.rWheel, 0.008 * S], [L.rWheel * 0.86, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const wheelHubGeo = makeLatheProfile([
    [0, -0.017 * S], [L.rWheel * 0.42, -0.017 * S], [L.rWheel * 0.42, 0.017 * S], [0, 0.017 * S]
  ], 10);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.rWheel * 1.35, 0.042 * S, 0.007 * S, 1, 2.6));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.014 * S, 0.026 * S, L.postD + 0.014 * S, 0.008 * S, 2, L.smooth));
  const trunnionBossGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.036 * S], [0.024 * S, 0.044 * S], [0, 0.044 * S]
  ], 12);
  const handKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.018 * S], [0.044 * S, 0.022 * S],
    [0.046 * S, 0.042 * S], [0.036 * S, 0.050 * S], [0, 0.050 * S]
  ], 14));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.postX;

    const foot = markNamedPart(makeMesh(`stand_foot_${tag}`, footGeo, matStand));
    foot.position.set(px, L.footBarY, 0);
    animGroup.add(foot);

    const upright = markNamedPart(makeMesh(`stand_upright_${tag}`, uprightGeo, matStand));
    upright.position.set(px, L.footBarY + (L.postTopY - L.footBarY) * 0.5, 0);
    animGroup.add(upright);

    const cap = makeMesh(`stand_post_cap_${tag}`, capGeo, matBrass);
    cap.position.set(px, L.postTopY + 0.008 * S, 0);
    animGroup.add(cap);

    const boss = makeMesh(`stand_trunnion_boss_${tag}`, trunnionBossGeo, matBrass);
    boss.rotation.z = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    boss.position.set(px - sgn * (L.postW * 0.45), L.boardCenterY, 0);
    animGroup.add(boss);

    const knob = markNamedPart(makeMesh(`stand_lock_knob_${tag}`, handKnobGeo, matAccent));
    knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(px + sgn * (L.postW * 0.45), L.boardCenterY, 0);
    animGroup.add(knob);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const wz = sz * (L.footLenZ * 0.5 - 0.068 * S);

      const wheel = makeMesh(`stand_caster_${tag}_${zTag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(px, L.rWheel, wz);
      const hub = makeMesh(`stand_caster_hub_${tag}_${zTag}`, wheelHubGeo, matBrass);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(px, L.rWheel, wz);
      const fork = makeMesh(`stand_caster_fork_${tag}_${zTag}`, forkGeo, matStand);
      fork.position.set(px, L.rWheel + L.rWheel * 0.72, wz);
      animGroup.add(wheel, hub, fork);

      makeStrutBetween(
        `stand_gusset_${tag}_${zTag}`,
        [px, L.footBarY + 0.012 * S, sz * (L.footLenZ * 0.34)],
        [px, L.stretcherY + 0.16 * S, sz * 0.012 * S],
        0.014 * S,
        matStand,
        { parent: animGroup, embed: 0.016 * S }
      );
    }
  }
  footGeo.dispose(); uprightGeo.dispose(); wheelGeo.dispose(); wheelHubGeo.dispose();
  forkGeo.dispose(); capGeo.dispose(); trunnionBossGeo.dispose(); handKnobGeo.dispose();

  makeStrutBetween(
    'stand_lower_stretcher',
    [-L.postX, L.stretcherY, 0],
    [L.postX, L.stretcherY, 0],
    0.020 * S,
    matStand,
    { parent: animGroup, embed: 0.020 * S }
  );
  makeStrutBetween(
    'stand_upper_tie_bar',
    [-L.postX, L.stretcherY + 0.12 * S, -0.022 * S],
    [L.postX, L.stretcherY + 0.12 * S, -0.022 * S],
    0.013 * S,
    matBrass,
    { parent: animGroup, embed: 0.018 * S }
  );

  // --- Tiltable Main Periodic Table Board (Zeroed Pivot + Offset Group) ---
  const boardTiltPivot = markNamedPart(mountPivotAtLocal('board_tilt_pivot', animGroup, [0, L.boardCenterY, 0], {
    role: 'board_tilt_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: openAmount
  }));
  const boardTiltOffset = makeOffsetGroup(boardTiltPivot, 'board_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.boardW, L.boardH, L.boardD, L.frameBorder, 0.020 * S, 0.012 * S, { upAxis: '+z' }
  ));
  const boardFrame = markNamedPart(makeMesh('board_main_frame', frameGeo, matFrame));
  boardTiltOffset.add(boardFrame);
  frameGeo.dispose();

  const frontPanelGeo = makeRoundedBox(L.innerW - 0.008 * S, L.innerH - 0.008 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  const frontPanel = markNamedPart(makeMesh('board_front_surface', frontPanelGeo, matBacking));
  frontPanel.position.set(0, 0, L.boardD * 0.5 - 0.016 * S);
  boardTiltOffset.add(frontPanel);
  frontPanelGeo.dispose();

  mountSurfaceDecal('element_chart_front_decal', frontPanel, matChartFront, [L.innerW - 0.024 * S, L.innerH - 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: boardTiltOffset
  });

  const rearPanelGeo = makeRoundedBox(L.innerW - 0.012 * S, L.innerH - 0.012 * S, 0.016 * S, 0.005 * S, 1, 2.6);
  const rearPanel = markNamedPart(makeMesh('board_rear_surface', rearPanelGeo, matChalkBack));
  rearPanel.position.set(0, 0, -L.boardD * 0.5 - 0.004 * S);
  boardTiltOffset.add(rearPanel);
  rearPanelGeo.dispose();

  mountSurfaceDecal('element_chart_rear_decal', rearPanel, matNotesBack, [L.innerW - 0.028 * S, L.innerH - 0.028 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: boardTiltOffset
  });

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.072 * S, L.boardD + 0.014 * S, 0.010 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const bx = sx * (L.boardW * 0.5 - 0.026 * S);
      const by = sy * (L.boardH * 0.5 - 0.026 * S);
      const bracket = makeMesh(`board_corner_bracket_${cTag}`, cornerBracketGeo, matBrass);
      bracket.position.set(bx, by, 0);
      boardTiltOffset.add(bracket);

      const rivetF = makeMesh(`board_rivet_f_${cTag}`, rivetGeo, matStand);
      rivetF.position.set(bx, by, L.boardD * 0.5 + 0.008 * S);
      const rivetB = makeMesh(`board_rivet_b_${cTag}`, rivetGeo, matStand);
      rivetB.position.set(bx, by, -L.boardD * 0.5 - 0.008 * S);
      boardTiltOffset.add(rivetF, rivetB);
    }
  }
  cornerBracketGeo.dispose(); rivetGeo.dispose();

  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.14 * S, 0.032 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  for (const [bIdx, by] of [[1, L.boardH * 0.5 - 0.026 * S], [2, -L.boardH * 0.5 + 0.026 * S]]) {
    const batten = makeMesh(`board_rear_batten_${bIdx}`, battenGeo, matStand);
    batten.position.set(0, by, -L.boardD * 0.5 - 0.008 * S);
    boardTiltOffset.add(batten);
  }
  battenGeo.dispose();

  // --- Sliding Element Group Pointer (Prismatic Slide) ---
  makeStrutBetween(
    'board_pointer_rail',
    [-L.innerW * 0.48, L.boardH * 0.5 - 0.022 * S, L.boardD * 0.5 + 0.018 * S],
    [L.innerW * 0.48, L.boardH * 0.5 - 0.022 * S, L.boardD * 0.5 + 0.018 * S],
    0.008 * S,
    matBrass,
    { parent: boardTiltOffset, embed: 0.010 * S }
  );

  const pointerPivot = markNamedPart(mountPivotAtLocal('pointer_slide_pivot', boardTiltOffset, [0, L.boardH * 0.5 - 0.022 * S, L.boardD * 0.5 + 0.018 * S], {
    role: 'cursor_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.slideHalfX, L.slideHalfX] },
    defaultOpenRatio: openAmount
  }));
  const pointerOff = makeOffsetGroup(pointerPivot, 'pointer_slide_offset', { pos: [L.slideOffsetX, 0, 0] });

  const carriageGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.040 * S, 0.034 * S, 0.009 * S, 2, L.smooth));
  const carriage = markNamedPart(makeMesh('pointer_carriage', carriageGeo, matAccent));
  pointerOff.add(carriage);
  carriageGeo.dispose();

  const pointerStemGeo = makeRoundedBox(0.014 * S, 0.085 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const pointerStem = makeMesh('pointer_stem', pointerStemGeo, matBrass);
  pointerStem.position.set(0, -0.052 * S, 0.004 * S);
  pointerOff.add(pointerStem);
  pointerStemGeo.dispose();

  // --- Front Marker & Chalk Tray + Classroom Accessories ---
  const trayY = -L.boardH * 0.5 - L.trayH * 0.25;
  const trayZ = L.boardD * 0.5 + L.trayD * 0.42;
  const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.trayW, L.trayH, L.trayD, 0.012 * S, L.trayH * 0.62, 0.006 * S, { upAxis: '+y' }
  ));
  const trayMesh = markNamedPart(makeMesh('board_marker_tray', trayGeo, matStand));
  trayMesh.position.set(0, trayY, trayZ);
  boardTiltOffset.add(trayMesh);
  trayGeo.dispose();

  const markerGeo = makeLatheProfile([
    [0, -0.060 * S], [0.009 * S, -0.060 * S], [0.009 * S, 0.042 * S], [0.007 * S, 0.058 * S], [0, 0.058 * S]
  ], 10);
  const markerCapGeo = makeLatheProfile([
    [0, 0.036 * S], [0.0105 * S, 0.036 * S], [0.0105 * S, 0.064 * S], [0, 0.064 * S]
  ], 10);
  const markerSpecs = [
    ['red', -0.22 * S, matAccent],
    ['blue', -0.06 * S, matMarkerBlue],
    ['green', 0.10 * S, matMarkerGreen]
  ];
  for (const [mTag, mx, mMat] of markerSpecs) {
    const marker = makeMesh(`tray_marker_${mTag}`, markerGeo, matBacking);
    marker.rotation.z = -Math.PI * 0.5;
    marker.position.set(mx, trayY + 0.004 * S, trayZ);
    const cap = makeMesh(`tray_marker_cap_${mTag}`, markerCapGeo, mMat);
    cap.rotation.z = -Math.PI * 0.5;
    cap.position.set(mx, trayY + 0.004 * S, trayZ);
    boardTiltOffset.add(marker, cap);
  }
  markerGeo.dispose(); markerCapGeo.dispose();

  const eraserWoodGeo = makeRoundedBox(0.115 * S, 0.022 * S, 0.042 * S, 0.006 * S, 1, 2.6);
  const eraserPadGeo = makeRoundedBox(0.112 * S, 0.014 * S, 0.040 * S, 0.004 * S, 1, 2.6);
  const eraserWood = markNamedPart(makeMesh('tray_eraser_handle', eraserWoodGeo, matEraser));
  eraserWood.position.set(0.27 * S, trayY + 0.016 * S, trayZ);
  const eraserPad = makeMesh('tray_eraser_felt', eraserPadGeo, matRubber);
  eraserPad.position.set(0.27 * S, trayY + 0.002 * S, trayZ);
  boardTiltOffset.add(eraserWood, eraserPad);
  eraserWoodGeo.dispose(); eraserPadGeo.dispose();

  // --- Optional Top Gallery Light Bar (Structure Knob) ---
  if (hasTopLightBar) {
    const lightW = L.boardW * 0.54;
    const armSpanX = lightW * 0.36;
    const hoodY = L.boardH * 0.5 + 0.14 * S;
    const hoodZ = L.boardD * 0.5 + 0.13 * S;
    const flangeGeo = makeRoundedBox(0.042 * S, 0.022 * S, 0.042 * S, 0.006 * S, 1, 2.6);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const ax = sgn * armSpanX;
      const flange = makeMesh(`light_arm_flange_${tag}`, flangeGeo, matBrass);
      flange.position.set(ax, L.boardH * 0.5 + 0.004 * S, 0);
      boardTiltOffset.add(flange);

      const armGeo = makeTaperedTube([
        [ax, L.boardH * 0.5 - 0.008 * S, 0],
        [ax, L.boardH * 0.5 + 0.12 * S, 0.015 * S],
        [ax, hoodY + 0.022 * S, hoodZ * 0.65],
        [ax, hoodY, hoodZ]
      ], [0.010 * S, 0.009 * S, 0.008 * S, 0.008 * S], 12, 8);
      const arm = makeMesh(`light_gooseneck_${tag}`, armGeo, matBrass);
      boardTiltOffset.add(arm);
      armGeo.dispose();
    }
    flangeGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(lightW, 0.036 * S, 0.056 * S, 0.012 * S, 2, L.smooth));
    const hood = markNamedPart(makeMesh('board_light_hood', hoodGeo, matStand));
    hood.position.set(0, hoodY, hoodZ);
    hood.rotation.x = 0.28;
    boardTiltOffset.add(hood);
    hoodGeo.dispose();

    const diffuserGeo = makeRoundedBox(lightW - 0.048 * S, 0.014 * S, 0.032 * S, 0.005 * S, 1, 2.6);
    const diffuser = markNamedPart(makeMesh('board_light_diffuser', diffuserGeo, matGlow, false));
    diffuser.position.set(0, hoodY - 0.014 * S, hoodZ - 0.006 * S);
    diffuser.rotation.x = 0.28;
    boardTiltOffset.add(diffuser);
    diffuserGeo.dispose();
  }

  // --- Sockets & Analytical Colliders ---
  addSocket('tabletop_center', boardTiltOffset, [0, trayY + 0.008 * S, trayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', boardTiltOffset, [0, L.boardH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_element_chart_board',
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
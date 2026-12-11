// Asset: guzheng_zither | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Concert guzheng zither on twin A-frame rosewood stands with cambered paulownia soundboard,
// S-curved movable Yanzhu bridges, tensioned strings, and hinged Qintou tuning box cavity.

export const meta = {
  id: 'guzheng_zither',
  name: 'Guzheng Zither',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['musical_instrument', 'stage_performance', 'openable_tuning_box', 'customizable_colorway'],
  sceneTags: ['guzheng', 'zither', 'instrument', 'music', 'stage', 'chinese', 'strings', 'wood', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center playing surface above the arched paulownia soundboard and strings',
    interior_socket: 'Inside the hinged right-hand Qintou tuning box cavity for tuning wrench or picks',
    top_stack: 'Top center of the hinged tuning box lid for resting small sheet music or accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_rosewood',
      options: ['imperial_rosewood', 'golden_paulownia', 'jade_lacquer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 1.62,
      min: 1.35,
      max: 1.85,
      step: 0.05
    },
    bridgeCount: {
      type: 'number',
      group: 'structure',
      default: 13,
      min: 9,
      max: 17,
      step: 2
    },
    hasTasselAndDecor: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Imperial Rosewood Concert',
      values: { colorway: 'imperial_rosewood', accentColor: '', bodyLength: 1.62, bridgeCount: 13, hasTasselAndDecor: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Travel Guzheng',
      values: { colorway: 'golden_paulownia', accentColor: '', bodyLength: 1.35, bridgeCount: 9, hasTasselAndDecor: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Stage Masterwork',
      values: { colorway: 'imperial_rosewood', accentColor: '', bodyLength: 1.85, bridgeCount: 17, hasTasselAndDecor: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Moonlit Recital Zither',
      values: { colorway: 'jade_lacquer', accentColor: '#FF9E2C', bodyLength: 1.65, bridgeCount: 15, hasTasselAndDecor: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Minimalist Practice Zither',
      values: { colorway: 'golden_paulownia', accentColor: '#3FB950', bodyLength: 1.50, bridgeCount: 11, hasTasselAndDecor: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'guzheng_player_stool',
    'carved_music_stand',
    'pipa_lute_display',
    'chinese_stage_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_rosewood', 'golden_paulownia', 'jade_lacquer'], 'imperial_rosewood');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 1.35, 1.85, 1.62);
  const bridgeCount = clampInt(options.bridgeCount, 9, 17, 13);
  const hasTasselAndDecor = options.hasTasselAndDecor !== undefined ? Boolean(options.hasTasselAndDecor) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bodyLength, bridgeCount, hasTasselAndDecor, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    imperial_rosewood: {
      frame: '#5C261D', board: '#D6A66E', stand: '#4B1F18', velvet: '#8E222B',
      ivory: '#F5EAD6', brass: '#D4A24C', string: '#E2D8C4', tassel: '#C93B4B', glow: '#FF9E2C'
    },
    golden_paulownia: {
      frame: '#8A522C', board: '#E2BA82', stand: '#6E3E20', velvet: '#2E5947',
      ivory: '#FFF6E5', brass: '#DCAD52', string: '#EAE0CC', tassel: '#D98A2B', glow: '#FFF0A0'
    },
    jade_lacquer: {
      frame: '#233D3B', board: '#CCA472', stand: '#1B2F2E', velvet: '#5E2438',
      ivory: '#EEF5EC', brass: '#D4A24C', string: '#DCE6E2', tassel: '#2F8F6B', glow: '#4DE8B8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_rosewood;
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfLen = bodyLength * 0.5;
  const tuningBoxW = 0.22;
  const tailCapW = 0.095;
  const tailW = 0.355;
  const headW = 0.315;
  const boxH = 0.096;
  const archH = 0.024;
  const standH = 0.640;
  const boxBaseY = standH;
  const soundTopY = boxBaseY + boxH + archH;
  const tuningSplitX = halfLen - tuningBoxW;
  const tuningCenterX = halfLen - tuningBoxW * 0.5;
  const tailStartX = -halfLen + tailCapW;
  const frontBridgeX = tuningSplitX - 0.048;
  const tailBridgeX = tailStartX + 0.055;
  const standSpanX = halfLen * 0.58;
  const standFootZ = 0.235;
  const lidThick = 0.024;
  const lidHingeY = boxBaseY + boxH;
  const lidHingeZ = -headW * 0.5 + 0.012;

  const L = strictLayout({
    bodyLength, halfLen, tuningBoxW, tailCapW, tailW, headW,
    boxH, archH, standH, boxBaseY, soundTopY,
    tuningSplitX, tuningCenterX, tailStartX,
    frontBridgeX, tailBridgeX, standSpanX, standFootZ,
    lidThick, lidHingeY, lidHingeZ, bridgeCount
  });

  const matFrame = makeMat('mat_guzheng_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.46, metalness: 0.04, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matBoard = makeMat('mat_guzheng_board', 'wood_natural', {
    color: pal.board, roughness: 0.68, metalness: 0.02, microKind: 'wood'
  });
  const matStand = makeMat('mat_guzheng_stand', 'wood_natural', {
    color: pal.stand, roughness: 0.58, metalness: 0.03, microKind: 'wood'
  });
  const matVelvet = makeMat('mat_guzheng_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matIvory = makeMat('mat_guzheng_ivory', 'secondary_trim', {
    color: pal.ivory, roughness: 0.30, metalness: 0.04, microKind: 'horn_bone'
  });
  const matBrass = makeMat('mat_guzheng_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matString = makeMat('mat_guzheng_string', 'metal_hardware', {
    color: pal.string, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTassel = makeMat('mat_guzheng_tassel', 'cloth_accent', {
    color: pal.tassel, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_guzheng_inlay_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_rosewood;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_guzheng_frame) matByName.mat_guzheng_frame.color.set(p.frame);
    if (matByName.mat_guzheng_board) matByName.mat_guzheng_board.color.set(p.board);
    if (matByName.mat_guzheng_stand) matByName.mat_guzheng_stand.color.set(p.stand);
    if (matByName.mat_guzheng_velvet) matByName.mat_guzheng_velvet.color.set(p.velvet);
    if (matByName.mat_guzheng_ivory) matByName.mat_guzheng_ivory.color.set(p.ivory);
    if (matByName.mat_guzheng_brass) matByName.mat_guzheng_brass.color.set(p.brass);
    if (matByName.mat_guzheng_string) matByName.mat_guzheng_string.color.set(p.string);
    if (matByName.mat_guzheng_tassel) matByName.mat_guzheng_tassel.color.set(p.tassel);
    if (matByName.mat_guzheng_inlay_glow) {
      matByName.mat_guzheng_inlay_glow.color.set(gHex);
      setDayEmissive(matByName.mat_guzheng_inlay_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_guzheng_inlay_glow, gHex, 1.25);
    }
  });

  const evalHalfW = (x) => {
    const t = clamp((x - L.tailStartX) / Math.max(0.01, L.tuningSplitX - L.tailStartX), 0, 1, 0.5);
    return (L.tailW * (1 - t) + L.headW * t) * 0.5;
  };
  const evalBoardTopY = (x, z) => {
    const hw = evalHalfW(x);
    const nz = clamp(z / Math.max(0.01, hw), -1, 1, 0);
    return L.boxBaseY + L.boxH + L.archH * Math.cos(nz * Math.PI * 0.5);
  };

  // --- 1. Twin A-Frame Rosewood Stands ---
  const footGeo = makeLatheProfile([[0, 0], [0.026, 0], [0.028, 0.012], [0.020, 0.048], [0, 0.048]], 10);
  const standRuyiGeo = hasTasselAndDecor
    ? bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.085, 0.022], [-0.042, 0.046], [0, 0.032], [0.042, 0.046], [0.085, 0.022],
        [0.068, -0.022], [0.028, -0.010], [0, -0.032], [-0.028, -0.010], [-0.068, -0.022]],
      0.020, 0.005, { axis: 'x', cornerRadius: 0.008, bevelSegments: 1 }
    ))
    : null;

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const xPos = sx * L.standSpanX;
    const hw = evalHalfW(xPos);
    const cradleHalfZ = hw + 0.014;

    const cradleBeam = markNamedPart(makeMesh(
      `stand_cradle_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.042, cradleHalfZ * 2 + 0.036, 0.010, 2, 2.5)),
      matStand
    ));
    cradleBeam.position.set(xPos, L.standH - 0.012, 0);
    animGroup.add(cradleBeam);

    const velvetPad = makeMesh(
      `stand_pad_${tag}`,
      makeRoundedBox(0.052, 0.016, hw * 1.92, 0.005, 1, 2.5),
      matVelvet
    );
    velvetPad.position.set(xPos, L.standH + 0.008, 0);
    animGroup.add(velvetPad);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const footZ = sz * L.standFootZ;
      const topZ = sz * (cradleHalfZ - 0.018);

      const foot = makeMesh(`stand_foot_${tag}_${zTag}`, footGeo, matBrass);
      foot.position.set(xPos, 0, footZ);
      animGroup.add(foot);

      makeStrutBetween(
        `stand_leg_${tag}_${zTag}`,
        [xPos, 0.038, footZ],
        [xPos, L.standH - 0.018, topZ],
        [0.020, 0.024],
        matStand,
        { parent: animGroup, embed: 0.014, radialSeg: 8 }
      );

      const lip = makeMesh(
        `stand_lip_${tag}_${zTag}`,
        bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.046, 0.020, 0.006, 1, 2.6)),
        matStand
      );
      lip.position.set(xPos, L.standH + 0.016, sz * (hw + 0.012));
      animGroup.add(lip);
    }

    const lowZ = L.standFootZ * 0.84;
    const highZ = L.standFootZ * 0.72;
    makeStrutBetween(`stand_stretcher_low_${tag}`, [xPos, 0.16, -lowZ], [xPos, 0.16, lowZ], 0.016, matStand, { parent: animGroup, embed: 0.015, radialSeg: 8 });
    makeStrutBetween(`stand_stretcher_high_${tag}`, [xPos, 0.48, -highZ], [xPos, 0.48, highZ], 0.015, matStand, { parent: animGroup, embed: 0.015, radialSeg: 8 });

    if (standRuyiGeo) {
      const ruyi = makeMesh(`stand_ruyi_${tag}`, standRuyiGeo, matBrass);
      ruyi.position.set(xPos, 0.48, 0);
      animGroup.add(ruyi);
    }
  }
  footGeo.dispose();
  if (standRuyiGeo) standRuyiGeo.dispose();

  makeStrutBetween(
    'stand_tie_rail',
    [-L.standSpanX, 0.16, 0],
    [L.standSpanX, 0.16, 0],
    0.015,
    matStand,
    { parent: animGroup, embed: 0.016, radialSeg: 8 }
  );
  const tieCollarGeo = makeRoundedBox(0.09, 0.036, 0.036, 0.008, 1, 2.6);
  const tieCollar = makeMesh('stand_tie_collar', bakeConvexEdgeHighlight(tieCollarGeo), matBrass);
  tieCollar.position.set(0, 0.16, 0);
  animGroup.add(tieCollar);
  tieCollarGeo.dispose();

  // --- 2. Arched Guzheng Resonance Soundbox (Lofted Cambered Profile) ---
  const makeArchProfile = (halfW) => {
    const pts = [];
    const archSteps = 8;
    for (let i = 0; i <= archSteps; i++) {
      const nz = -1 + (2 * i) / archSteps;
      const u = L.boxH + L.archH * Math.cos(nz * Math.PI * 0.5);
      const v = nz * halfW;
      pts.push([u, v]);
    }
    pts.push([L.boxH * 0.25, halfW * 0.99]);
    pts.push([0.006, halfW * 0.94]);
    pts.push([0, halfW * 0.86]);
    pts.push([0, -halfW * 0.86]);
    pts.push([0.006, -halfW * 0.94]);
    pts.push([L.boxH * 0.25, -halfW * 0.99]);
    return pts;
  };

  const soundboxGeo = makeLoftSurface(
    [[L.tailStartX, L.boxBaseY, 0], [L.tuningSplitX, L.boxBaseY, 0]],
    [
      { t: 0, profile: makeArchProfile(L.tailW * 0.5) },
      { t: 1, profile: makeArchProfile(L.headW * 0.5) }
    ],
    { tubularSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
  );
  const soundboxMesh = markNamedPart(makeMesh('guzheng_soundbox', soundboxGeo, matBoard));
  animGroup.add(soundboxMesh);
  soundboxGeo.dispose();

  // Rosewood side frame rails (front +Z and back -Z) stepped proud of the paulownia board
  const sideSpan = L.tuningSplitX - L.tailStartX;
  const sideMidX = (L.tailStartX + L.tuningSplitX) * 0.5;
  const sideYaw = Math.atan2((L.tailW - L.headW) * 0.5, sideSpan);
  const railLen = Math.hypot(sideSpan, (L.tailW - L.headW) * 0.5) + 0.008;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railLen, L.boxH + 0.004, 0.022, 0.006, 2, 2.5));

  const matFriezeDecal = makeCanvasDecal('mat_guzheng_frieze', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B1610';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#F5EAD6';
    ctx2d.lineWidth = 2.5;
    for (let i = 0; i < 6; i++) {
      const cx = 54 + i * 80;
      ctx2d.beginPath();
      ctx2d.arc(cx, h * 0.5, 16, Math.PI * 0.15, Math.PI * 1.35);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(cx + 18, h * 0.5 + 4, 11, -Math.PI * 0.8, Math.PI * 0.5);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 20px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUZHENG', w * 0.5, h * 0.5, w - 40);
  }, { width: 512, height: 96, roughness: 0.34, metalness: 0.28 });

  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'front' : 'back';
    const midHalfW = (L.tailW + L.headW) * 0.25;
    const rail = markNamedPart(makeMesh(`guzheng_apron_${tag}`, sideRailGeo, matFrame));
    rail.position.set(sideMidX, L.boxBaseY + L.boxH * 0.5, sz * (midHalfW + 0.004));
    rail.rotation.y = sz * sideYaw;
    animGroup.add(rail);

    mountSurfaceDecal(`guzheng_frieze_${tag}`, rail, matFriezeDecal, [railLen * 0.78, L.boxH * 0.64], {
      face: sz > 0 ? '+z' : '-z',
      surfaceOffset: 0.0045,
      parent: rail
    });
  }
  sideRailGeo.dispose();

  // Underside acoustic soundholes (3 recessed dark ovals)
  const holeGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.008, 12);
  for (const [hi, hx] of [[1, -0.34], [2, 0.02], [3, 0.34]]) {
    const hole = makeMesh(`guzheng_soundhole_${hi}`, holeGeo, matVelvet, false);
    hole.scale.set(1.45, 1, 0.72);
    hole.position.set(hx, L.boxBaseY - 0.002, 0);
    animGroup.add(hole);
  }
  holeGeo.dispose();

  // --- 3. Sculpted Tail Cap (Qinwei at -X) & Silk Tassel ---
  const tailCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tailCapW + 0.016, L.boxH + 0.008, L.tailW + 0.024, 0.018, 2, 2.4));
  const tailCap = markNamedPart(makeMesh('guzheng_tail_cap', tailCapGeo, matFrame));
  tailCap.position.set(-L.halfLen + L.tailCapW * 0.5, L.boxBaseY + L.boxH * 0.5, 0);
  animGroup.add(tailCap);
  tailCapGeo.dispose();

  const tailArchTrim = makeMesh(
    'guzheng_tail_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(0.026, L.boxH + L.archH * 0.75, L.tailW + 0.032, 0.008, 2, 2.5)),
    matBrass
  );
  tailArchTrim.position.set(L.tailStartX, L.boxBaseY + (L.boxH + L.archH * 0.75) * 0.5, 0);
  animGroup.add(tailArchTrim);

  const tailMedallion = makeMesh(
    'guzheng_tail_medallion',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024, 0))),
    matGlow,
    false
  );
  tailMedallion.scale.set(0.55, 1.0, 1.35);
  tailMedallion.position.set(-L.halfLen - 0.006, L.boxBaseY + L.boxH * 0.54, 0);
  animGroup.add(tailMedallion);

  if (hasTasselAndDecor) {
    const cordGeo = makeTaperedTube(
      [[-L.halfLen - 0.004, L.boxBaseY + L.boxH * 0.48, 0],
       [-L.halfLen - 0.028, L.boxBaseY + L.boxH * 0.30, 0.006],
       [-L.halfLen - 0.036, L.boxBaseY - 0.06, 0.004],
       [-L.halfLen - 0.034, L.boxBaseY - 0.16, 0]],
      [0.005, 0.005, 0.005, 0.004],
      10, 6
    );
    const cordMesh = markNamedPart(makeMesh('guzheng_tassel_cord', cordGeo, matTassel));
    const knotMesh = makeMesh('guzheng_tassel_knot', bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.044, 0.044, 0.007, 1, 2.5)), matTassel);
    knotMesh.position.set(-L.halfLen - 0.034, L.boxBaseY - 0.04, 0.004);
    const tasselBellGeo = makeLatheProfile([[0, 0], [0.022, 0], [0.018, 0.075], [0.009, 0.115], [0.012, 0.125], [0, 0.130]], 10);
    const tasselBell = makeMesh('guzheng_tassel_fringe', tasselBellGeo, matTassel);
    tasselBell.position.set(-L.halfLen - 0.034, L.boxBaseY - 0.285, 0);
    const tasselBead = makeMesh('guzheng_tassel_bead', new THREE.SphereGeometry(0.013, 8, 6), matBrass);
    tasselBead.position.set(-L.halfLen - 0.034, L.boxBaseY - 0.155, 0);
    animGroup.add(cordMesh, knotMesh, tasselBell, tasselBead);
    cordGeo.dispose();
    tasselBellGeo.dispose();
  }

  // --- 4. Hollow Right-Hand Tuning Box (Qintou) & Hinged Lid ---
  const tuningBoxGeo = makeRecessedPanel(L.tuningBoxW + 0.012, L.boxH, L.headW + 0.018, 0.024, L.boxH * 0.72, 0.010, { upAxis: '+y' });
  const tuningBoxMesh = markNamedPart(makeMesh('guzheng_tuning_box', tuningBoxGeo, matFrame));
  tuningBoxMesh.position.set(L.tuningCenterX, L.boxBaseY + L.boxH * 0.5, 0);
  animGroup.add(tuningBoxMesh);
  tuningBoxGeo.dispose();

  const tuningLining = makeMesh(
    'guzheng_tuning_lining',
    makeRoundedBox(L.tuningBoxW - 0.044, 0.010, L.headW - 0.040, 0.003, 1, 2.5),
    matVelvet
  );
  tuningLining.position.set(L.tuningCenterX, L.boxBaseY + L.boxH * 0.30, 0);
  animGroup.add(tuningLining);

  // Brass tuning pins inside the hollow cavity (2 staggered rows)
  const pinGeo = new THREE.CylinderGeometry(0.0055, 0.0065, 0.042, 6);
  for (let i = 0; i < 10; i++) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const pz = -L.headW * 0.32 + (row / 4) * (L.headW * 0.64) + (col === 1 ? 0.014 : -0.014);
    const px = L.tuningCenterX - 0.036 + col * 0.038;
    const pin = makeMesh(`guzheng_tuning_pin_${i + 1}`, pinGeo, matBrass);
    pin.position.set(px, L.boxBaseY + L.boxH * 0.54, pz);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  // Small L-shaped tuning wrench resting inside cavity
  const wrenchHandle = makeMesh('guzheng_tuning_wrench_handle', makeRoundedBox(0.020, 0.018, 0.115, 0.006, 1, 2.5), matStand);
  wrenchHandle.position.set(L.tuningCenterX + 0.045, L.boxBaseY + L.boxH * 0.44, 0.01);
  wrenchHandle.rotation.y = 0.12;
  const wrenchTip = makeMesh('guzheng_tuning_wrench_tip', makeRoundedBox(0.014, 0.028, 0.014, 0.004, 1, 2.5), matBrass);
  wrenchTip.position.set(L.tuningCenterX + 0.038, L.boxBaseY + L.boxH * 0.42, -0.042);
  animGroup.add(wrenchHandle, wrenchTip);

  // Hinged Tuning Box Lid (Zeroed Rest Pose + makeOffsetGroup preview angle)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.tuningCenterX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidMesh = markNamedPart(makeMesh(
    'guzheng_tuning_lid',
    bakeConvexEdgeHighlight(makeRoundedBox(L.tuningBoxW + 0.014, L.lidThick, L.headW + 0.018, 0.008, 2, 2.4)),
    matFrame
  ));
  lidMesh.position.set(0, L.lidThick * 0.5, L.headW * 0.5 - 0.006);
  lidOffset.add(lidMesh);

  const matLidDecal = makeCanvasDecal('mat_guzheng_lid_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A1D15';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5EAD6';
    for (let k = 0; k < 6; k++) {
      const ang = (k / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5 + Math.cos(ang) * 26, h * 0.5 + Math.sin(ang) * 26, 18, 9, ang, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.25 });

  mountSurfaceDecal('guzheng_lid_inlay', lidMesh, matLidDecal, [L.tuningBoxW * 0.68, L.headW * 0.64], {
    face: '+y',
    surfaceOffset: 0.0045,
    parent: lidOffset
  });

  const lidClasp = makeMesh('guzheng_lid_clasp', bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.022, 0.018, 0.005, 1, 2.6)), matBrass);
  lidClasp.position.set(0, 0.002, L.headW + 0.008);
  const lidGem = makeMesh('guzheng_lid_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012, 0))), matGlow, false);
  lidGem.position.set(0, 0.002, L.headW + 0.018);
  lidOffset.add(lidClasp, lidGem);

  // Rear brass strap hinges on -Z edge
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.014, 0.020, 0.004, 1, 2.6));
  for (const [hi, hx] of [[1, -0.055], [2, 0.055]]) {
    const hinge = makeMesh(`guzheng_lid_hinge_${hi}`, hingeGeo, matBrass);
    hinge.position.set(L.tuningCenterX + hx, L.lidHingeY, -L.headW * 0.5 - 0.008);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // --- 5. Fixed Front/Tail Bridges (Yueshan), Movable Yanzhu Bridges & Strings ---
  const makeFixedBridge = (name, xPos, spanZ) => {
    const pts = [];
    const segs = 8;
    for (let i = 0; i <= segs; i++) {
      const z = -spanZ + (2 * spanZ * i) / segs;
      pts.push([xPos, evalBoardTopY(xPos, z) + 0.010, z]);
    }
    const barGeo = makeTaperedTube(pts, 0.011, 12, 6, { profile: 'd_trim', normalHint: [0, 1, 0], aspect: 1.25 });
    const bar = markNamedPart(makeMesh(name, barGeo, matFrame));
    animGroup.add(bar);
    barGeo.dispose();

    const bonePts = pts.map(([px, py, pz]) => [px, py + 0.011, pz]);
    const boneGeo = makeTaperedTube(bonePts, 0.0045, 12, 5);
    const bone = makeMesh(`${name}_saddle`, boneGeo, matIvory);
    animGroup.add(bone);
    boneGeo.dispose();
  };

  makeFixedBridge('guzheng_front_bridge', L.frontBridgeX, L.headW * 0.43);
  makeFixedBridge('guzheng_tail_bridge', L.tailBridgeX, L.tailW * 0.43);

  // Sculpted inverted-V Yanzhu bridge geometry (shared)
  const yanzhuGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016, 0], [-0.010, 0.036], [-0.005, 0.048], [0.005, 0.048], [0.010, 0.036], [0.016, 0],
      [0.008, 0], [0.004, 0.016], [-0.004, 0.016], [-0.008, 0]],
    0.013, 0.0025, { axis: 'x', cornerRadius: 0.002, bevelSegments: 1 }
  ));
  const yanzhuTipGeo = makeRoundedBox(0.015, 0.007, 0.012, 0.0025, 1, 2.5);

  const zHalfSpanHead = L.headW * 0.39;
  const zHalfSpanTail = L.tailW * 0.39;

  for (let i = 0; i < L.bridgeCount; i++) {
    const u = L.bridgeCount > 1 ? i / (L.bridgeCount - 1) : 0.5;
    const zTail = -zHalfSpanTail + u * (zHalfSpanTail * 2);
    const zHead = -zHalfSpanHead + u * (zHalfSpanHead * 2);

    // Classic sweeping S-curve bridge placement: bass (-Z) further left, treble (+Z) further right
    const sCurve = u + 0.14 * Math.sin(u * Math.PI * 2.0 - Math.PI * 0.25);
    const bx = L.tailBridgeX + 0.16 + clamp(sCurve, 0.05, 0.96, u) * (L.frontBridgeX - L.tailBridgeX - 0.30);
    const tBridge = (bx - L.tailBridgeX) / Math.max(0.01, L.frontBridgeX - L.tailBridgeX);
    const bz = zTail * (1 - tBridge) + zHead * tBridge;
    const by = evalBoardTopY(bx, bz) - 0.004;

    const bridge = makeMesh(`guzheng_bridge_${i + 1}`, yanzhuGeo, matFrame);
    bridge.position.set(bx, by, bz);
    animGroup.add(bridge);

    const tip = makeMesh(`guzheng_bridge_tip_${i + 1}`, yanzhuTipGeo, matIvory);
    tip.position.set(bx, by + 0.049, bz);
    animGroup.add(tip);

    const yFront = evalBoardTopY(L.frontBridgeX, zHead) + 0.024;
    const yTail = evalBoardTopY(L.tailBridgeX, zTail) + 0.024;
    const yPeak = by + 0.053;

    makeStrutBetween(
      `guzheng_string_r_${i + 1}`,
      [L.frontBridgeX, yFront, zHead],
      [bx, yPeak, bz],
      0.0022,
      matString,
      { parent: animGroup, embed: 0.003, radialSeg: 5, shadow: false }
    );
    makeStrutBetween(
      `guzheng_string_l_${i + 1}`,
      [bx, yPeak, bz],
      [L.tailBridgeX, yTail, zTail],
      0.0022,
      matString,
      { parent: animGroup, embed: 0.003, radialSeg: 5, shadow: false }
    );
  }
  yanzhuGeo.dispose();
  yanzhuTipGeo.dispose();

  // --- 6. Sockets & Analytical Colliders ---
  addSocket('tabletop_center', animGroup, [0, L.soundTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.tuningCenterX, L.boxBaseY + L.boxH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.headW * 0.5 - 0.006], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([soundboxMesh, tailCap, tuningBoxMesh], {
    name: 'col_guzheng_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_guzheng_bounds',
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
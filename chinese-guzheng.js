// Asset: chinese_guzheng | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Traditional 21-string-style concert Guzheng on A-frame stands with arched paulownia soundboard,
// diagonal S-curve zhengma bridges, hollow hinged tuning box, silk tassel, and optional music stand.

export const meta = {
  id: 'chinese_guzheng',
  name: 'Chinese Guzheng Zither',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.98,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['musical_instrument', 'openable_lid', 'stage_prop', 'customizable_colorway'],
  sceneTags: ['guzheng', 'zither', 'music', 'instrument', 'stage', 'chinese', 'wood', 'artisan'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center crest of the arched paulownia soundboard for plectra or small stage props',
    interior_socket: 'Inside the recessed tuning-peg chamber for tuning wrench or spare bridge pickups',
    top_stack: 'Top surface of the hinged tuning-box lid for small accessories when closed'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_rosewood',
      options: ['imperial_rosewood', 'jade_paulownia', 'obsidian_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.62,
      min: 1.45,
      max: 1.80,
      step: 0.05
    },
    hasMusicStand: {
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
      label: 'Imperial Rosewood Concert',
      values: { colorway: 'imperial_rosewood', accentColor: '', widthSpan: 1.62, hasMusicStand: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Jade Travel Zheng',
      values: { colorway: 'jade_paulownia', accentColor: '', widthSpan: 1.45, hasMusicStand: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Grand Gilded Stage Open',
      values: { colorway: 'obsidian_gilded', accentColor: '', widthSpan: 1.80, hasMusicStand: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Evening Recital Lamp',
      values: { colorway: 'obsidian_gilded', accentColor: '#FF9E2C', widthSpan: 1.65, hasMusicStand: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Solo Jade Paulownia',
      values: { colorway: 'jade_paulownia', accentColor: '#3FB950', widthSpan: 1.70, hasMusicStand: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'guzheng_playing_stool',
    'chinese_pipa_lute',
    'stage_lantern_stand',
    'traditional_erhu_fiddle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_rosewood', 'jade_paulownia', 'obsidian_gilded'], 'imperial_rosewood');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.45, 1.80, 1.62);
  const hasMusicStand = options.hasMusicStand !== undefined ? Boolean(options.hasMusicStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, widthSpan, hasMusicStand, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    imperial_rosewood: { frame: '#5B251E', board: '#C89B65', velvet: '#8E2430', brass: '#D8A648', ivory: '#F4ECDC', glow: '#FF9E2C' },
    jade_paulownia:    { frame: '#3C4D3E', board: '#D6B686', velvet: '#2E6F4E', brass: '#CFA452', ivory: '#F7F3E8', glow: '#3FB950' },
    obsidian_gilded:   { frame: '#262428', board: '#B88952', velvet: '#6A253A', brass: '#E6B94D', ivory: '#EFE8D8', glow: '#FFB84D' }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_rosewood;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bodyW = widthSpan * S;
  const bodyD = 0.34 * S;
  const standH = 0.64 * S;
  const boxH = 0.082 * S;
  const archRise = 0.044 * S;
  const boxBottomY = standH;
  const boxTopY = boxBottomY + boxH;
  const boardTopY = boxTopY + archRise;
  const tBoxW = 0.21 * S;
  const tBoxD = bodyD - 0.036 * S;
  const tBoxH = 0.068 * S;
  const tBoxX = bodyW * 0.5 - tBoxW * 0.5 - 0.045 * S;
  const tBoxTopY = boxTopY + 0.034 * S;
  const lidThick = 0.018 * S;
  const yueshanHeadX = tBoxX - tBoxW * 0.5 - 0.028 * S;
  const yueshanTailX = -bodyW * 0.5 + 0.145 * S;
  const standHeadX = bodyW * 0.27;
  const standTailX = -bodyW * 0.27;

  const L = strictLayout({
    S, bodyW, bodyD, standH, boxH, archRise, boxBottomY, boxTopY, boardTopY,
    tBoxW, tBoxD, tBoxH, tBoxX, tBoxTopY, lidThick,
    yueshanHeadX, yueshanTailX, standHeadX, standTailX,
    hasMusicStand: hasMusicStand ? 1 : 0
  });

  const matFrame = makeMat('mat_guzheng_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.54, metalness: 0.04, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matBoard = makeMat('mat_guzheng_board', 'wood_natural', {
    color: pal.board, roughness: 0.72, metalness: 0.02
  });
  const matVelvet = makeMat('mat_guzheng_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_guzheng_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIvory = makeMat('mat_guzheng_ivory', 'secondary_trim', {
    color: pal.ivory, roughness: 0.42, metalness: 0.02, microKind: 'horn_bone'
  });
  const matGlow = makeMat('mat_guzheng_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_rosewood;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_guzheng_frame) matByName.mat_guzheng_frame.color.set(p.frame);
    if (matByName.mat_guzheng_board) matByName.mat_guzheng_board.color.set(p.board);
    if (matByName.mat_guzheng_velvet) matByName.mat_guzheng_velvet.color.set(p.velvet);
    if (matByName.mat_guzheng_brass) matByName.mat_guzheng_brass.color.set(p.brass);
    if (matByName.mat_guzheng_ivory) matByName.mat_guzheng_ivory.color.set(p.ivory);
    if (matByName.mat_guzheng_glow) {
      matByName.mat_guzheng_glow.color.set(gHex);
      setDayEmissive(matByName.mat_guzheng_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_guzheng_glow, gHex, 1.45);
    }
  });

  const evalArchY = (zVal) => {
    const u = clamp(zVal / (L.bodyD * 0.5), -1, 1, 0);
    return L.boxTopY + L.archRise * (1 - u * u);
  };

  // --- 1. Lower Soundbox & Arched Paulownia Soundboard ---
  const soundbox = markNamedPart(makeMesh(
    'guzheng_soundbox',
    makeRoundedBox(L.bodyW - 0.08 * S, L.boxH, L.bodyD, 0.016 * S, 2, 2.5),
    matFrame
  ));
  soundbox.position.set(0, L.boxBottomY + L.boxH * 0.5, 0);
  animGroup.add(soundbox);

  // Subtle carved bottom resonator trim plates (visible from low angles)
  for (const [idx, sx] of [[-0.22, 'tail'], [0.0, 'mid'], [0.22, 'head']].entries()) {
    const ventFrame = makeMesh(
      `guzheng_bottom_vent_${idx + 1}`,
      makeRecessedPanel(0.14 * S, 0.014 * S, 0.09 * S, 0.016 * S, 0.008 * S, 0.003 * S, { upAxis: '-y' }),
      matFrame
    );
    ventFrame.position.set(sx[0] * L.bodyW, L.boxBottomY - 0.002 * S, 0);
    animGroup.add(ventFrame);
  }

  // Arched paulownia top lofted along X between tail yueshan and head yueshan
  const archProfile = [];
  const halfZ = L.bodyD * 0.46;
  const profSteps = 10;
  for (let i = 0; i <= profSteps; i++) {
    const frac = -1 + (2 * i) / profSteps;
    const zPos = frac * halfZ;
    const yPos = L.archRise * (1 - frac * frac);
    archProfile.push([yPos, zPos]);
  }
  archProfile.push([-0.012 * S, halfZ]);
  archProfile.push([-0.012 * S, -halfZ]);

  const boardStartX = L.yueshanTailX - 0.045 * S;
  const boardEndX = L.yueshanHeadX + 0.035 * S;
  const boardGeo = makeLoftSurface(
    [[boardStartX, L.boxTopY, 0], [0, L.boxTopY, 0], [boardEndX, L.boxTopY, 0]],
    [
      { t: 0, profile: archProfile, scaleX: 0.94, scaleY: 0.94 },
      { t: 0.5, profile: archProfile, scaleX: 1.0, scaleY: 1.0 },
      { t: 1, profile: archProfile, scaleX: 1.02, scaleY: 1.02 }
    ],
    { tubularSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );
  const soundboard = markNamedPart(makeMesh('guzheng_soundboard', boardGeo, matBoard));
  animGroup.add(soundboard);
  boardGeo.dispose();

  // Front & rear inlaid rosewood side rails with decorative decals
  const matRailDecal = makeCanvasDecal('mat_guzheng_rail_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B1813';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B94D';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#D8A648';
    ctx2d.lineWidth = 3;
    for (let cx = 56; cx < w - 40; cx += 88) {
      ctx2d.beginPath();
      ctx2d.arc(cx, h * 0.5, 16, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 32, h * 0.5);
      ctx2d.lineTo(cx - 16, h * 0.5);
      ctx2d.moveTo(cx + 16, h * 0.5);
      ctx2d.lineTo(cx + 32, h * 0.5);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F4ECDC';
    ctx2d.font = 'bold 20px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUZHENG CONCERT', w * 0.5, h * 0.5, w - 48);
  }, { width: 512, height: 64, roughness: 0.36, metalness: 0.25 });

  mountSurfaceDecal('guzheng_front_inlay', soundbox, matRailDecal, [L.bodyW * 0.56, L.boxH * 0.58], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('guzheng_back_inlay', soundbox, matRailDecal, [L.bodyW * 0.56, L.boxH * 0.58], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Head (+X) & Tail (-X) sculpted end-cap scroll boards
  const tailScrollPts = [
    [0.06 * S, 0.055 * S], [0.06 * S, -0.055 * S],
    [-0.04 * S, -0.068 * S], [-0.095 * S, -0.032 * S],
    [-0.088 * S, 0.015 * S], [-0.025 * S, 0.048 * S]
  ];
  const tailCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tailScrollPts, L.bodyD + 0.014 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const tailCap = markNamedPart(makeMesh('guzheng_tail_cap', tailCapGeo, matFrame));
  tailCap.position.set(-L.bodyW * 0.5 + 0.035 * S, L.boxBottomY + L.boxH * 0.56, 0);
  animGroup.add(tailCap);
  tailCapGeo.dispose();

  const headEndGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.boxH + 0.042 * S, L.bodyD + 0.016 * S, 0.014 * S, 2, 2.4));
  const headCap = markNamedPart(makeMesh('guzheng_head_cap', headEndGeo, matFrame));
  headCap.position.set(L.bodyW * 0.5 - 0.022 * S, L.boxBottomY + L.boxH * 0.5 + 0.014 * S, 0);
  animGroup.add(headCap);
  headEndGeo.dispose();

  // Jade/amber focal inlay medallions on head and tail end faces
  const medRimGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 16);
  const medGemGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  for (const [sgn, mx] of [[1, L.bodyW * 0.5 + 0.010 * S], [-1, -L.bodyW * 0.5 - 0.052 * S]]) {
    const tag = sgn > 0 ? 'head' : 'tail';
    const rim = makeMesh(`guzheng_medallion_rim_${tag}`, medRimGeo, matBrass);
    rim.rotation.y = Math.PI * 0.5;
    rim.position.set(mx, L.boxBottomY + L.boxH * 0.58, 0);
    const gem = makeMesh(`guzheng_medallion_gem_${tag}`, medGemGeo, matGlow, false);
    gem.scale.set(0.45, 1, 1);
    gem.position.set(mx + sgn * 0.002 * S, L.boxBottomY + L.boxH * 0.58, 0);
    animGroup.add(rim, gem);
  }
  medRimGeo.dispose(); medGemGeo.dispose();

  // --- 2. Curved Head & Tail Yueshan (Nut Bridges) ---
  const buildYueshan = (name, xPos) => {
    const pts = [];
    for (let i = 0; i <= 8; i++) {
      const zP = -L.bodyD * 0.43 + (L.bodyD * 0.86 * i) / 8;
      pts.push([xPos, evalArchY(zP) + 0.008 * S, zP]);
    }
    const barGeo = makeTaperedTube(pts, 0.011 * S, 12, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
    const bar = markNamedPart(makeMesh(name, barGeo, matFrame));
    const capPts = pts.map(([x, y, z]) => [x, y + 0.007 * S, z]);
    const ivoryGeo = makeTaperedTube(capPts, 0.0045 * S, 12, 6);
    const ivory = makeMesh(`${name}_ivory`, ivoryGeo, matIvory);
    animGroup.add(bar, ivory);
    barGeo.dispose(); ivoryGeo.dispose();
  };
  buildYueshan('guzheng_yueshan_head', L.yueshanHeadX);
  buildYueshan('guzheng_yueshan_tail', L.yueshanTailX);

  // --- 3. 15 Strings & S-Curve Movable Zhengma Bridges ---
  const strCount = 15;
  const rString = 0.0018 * S;
  const bridgeBodyPts = [
    [-0.015 * S, 0], [0.015 * S, 0],
    [0.009 * S, 0.042 * S], [-0.009 * S, 0.042 * S]
  ];
  const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bridgeBodyPts, 0.011 * S, 0.0025 * S, {
    axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const saddleGeo = makeRoundedBox(0.013 * S, 0.007 * S, 0.018 * S, 0.002 * S, 1, 2.4);

  for (let i = 0; i < strCount; i++) {
    const t = i / (strCount - 1);
    const zStr = -L.bodyD * 0.39 + t * (L.bodyD * 0.78);
    const baseArchY = evalArchY(zStr);
    // Iconic diagonal S-curve from tail (-X, bass -Z) toward head (+X, treble +Z)
    const sWave = Math.sin((t - 0.5) * Math.PI) * 0.06 * S;
    const bridgeX = L.yueshanTailX + 0.20 * S + t * (L.yueshanHeadX - L.yueshanTailX - 0.42 * S) + sWave;
    const bridgeH = (0.046 - t * 0.006) * S;
    const bridgeScaleY = bridgeH / (0.042 * S);

    const bMesh = makeMesh(`guzheng_bridge_${i + 1}`, bridgeGeo, matFrame);
    bMesh.scale.set(1, bridgeScaleY, 1);
    bMesh.position.set(bridgeX, baseArchY - 0.004 * S, zStr);
    const sMesh = makeMesh(`guzheng_bridge_saddle_${i + 1}`, saddleGeo, matIvory);
    sMesh.position.set(bridgeX, baseArchY + bridgeH - 0.003 * S, zStr);
    animGroup.add(bMesh, sMesh);

    const headNutPt = [L.yueshanHeadX, baseArchY + 0.016 * S, zStr];
    const apexPt = [bridgeX, baseArchY + bridgeH + 0.002 * S, zStr];
    const tailNutPt = [L.yueshanTailX, baseArchY + 0.016 * S, zStr];
    makeStrutBetween(`guzheng_str_h_${i + 1}`, headNutPt, apexPt, rString, matBrass, {
      radialSeg: 5, embed: 0.003 * S, shadow: false, parent: animGroup
    });
    makeStrutBetween(`guzheng_str_t_${i + 1}`, apexPt, tailNutPt, rString, matBrass, {
      radialSeg: 5, embed: 0.003 * S, shadow: false, parent: animGroup
    });
  }
  bridgeGeo.dispose(); saddleGeo.dispose();

  // --- 4. Recessed Hollow Tuning-Peg Box & Articulated Lid (lid_pivot) ---
  const tBoxMesh = markNamedPart(makeMesh(
    'guzheng_tuning_box',
    makeRecessedPanel(L.tBoxW, L.tBoxH, L.tBoxD, 0.020 * S, L.tBoxH * 0.72, 0.006 * S, { upAxis: '+y' }),
    matFrame
  ));
  tBoxMesh.position.set(L.tBoxX, L.tBoxTopY - L.tBoxH * 0.5, 0);
  animGroup.add(tBoxMesh);

  const rPeg = 0.0065 * S;
  const pegGeo = makeLatheProfile([
    [0, 0], [rPeg * 1.15, 0], [rPeg * 1.15, 0.010 * S],
    [rPeg * 0.78, 0.014 * S], [rPeg * 0.78, 0.030 * S],
    [rPeg * 0.95, 0.036 * S], [0, 0.038 * S]
  ], 8);
  const tFloorY = L.tBoxTopY - L.tBoxH * 0.72;
  for (let p = 0; p < 8; p++) {
    const col = p % 2;
    const row = Math.floor(p / 2);
    const px = L.tBoxX + (col === 0 ? -0.034 * S : 0.034 * S);
    const pz = -L.tBoxD * 0.30 + row * (L.tBoxD * 0.20);
    const peg = makeMesh(`guzheng_tuning_peg_${p + 1}`, pegGeo, matBrass);
    peg.position.set(px, tFloorY - 0.004 * S, pz);
    animGroup.add(peg);
  }
  pegGeo.dispose();

  // Tuning wrench nestled inside the recessed chamber
  const wrenchHandle = makeMesh('guzheng_tuning_wrench_handle', makeRoundedBox(0.022 * S, 0.014 * S, 0.088 * S, 0.005 * S, 1, 2.5), matFrame);
  wrenchHandle.position.set(L.tBoxX + 0.068 * S, tFloorY + 0.008 * S, 0.02 * S);
  const wrenchShaft = makeMesh('guzheng_tuning_wrench_shaft', makeRoundedBox(0.012 * S, 0.012 * S, 0.042 * S, 0.003 * S, 1, 2.4), matBrass);
  wrenchShaft.position.set(L.tBoxX + 0.068 * S, tFloorY + 0.008 * S, -0.035 * S);
  animGroup.add(wrenchHandle, wrenchShaft);

  // Zeroed Rest Pose lid_pivot at upper-rear rim (Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.tBoxX, L.tBoxTopY, -L.tBoxD * 0.5], {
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
    bakeConvexEdgeHighlight(makeRoundedBox(L.tBoxW + 0.008 * S, L.lidThick, L.tBoxD + 0.008 * S, 0.006 * S, 2, 2.5)),
    matFrame
  ));
  lidMesh.position.set(0, L.lidThick * 0.5, L.tBoxD * 0.5);
  lidOffset.add(lidMesh);

  const lidClasp = makeMesh('guzheng_lid_clasp', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.6)), matBrass);
  lidClasp.position.set(0, L.lidThick * 0.3, L.tBoxD + 0.006 * S);
  lidOffset.add(lidClasp);

  // Rear brass hinge knuckles bridging box rim and lid
  const knuckleGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.032 * S, 8);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [kIdx, kx] of [[-0.055 * S, 'l'], [0.055 * S, 'r']].entries()) {
    const kn = makeMesh(`guzheng_lid_hinge_${kIdx + 1}`, knuckleGeo, matBrass);
    kn.position.set(L.tBoxX + kx[0], L.tBoxTopY, -L.tBoxD * 0.5 - 0.003 * S);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const matLidDecal = makeCanvasDecal('mat_guzheng_lid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B1813';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B94D';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#D8A648';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F4ECDC';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ZHENG', w * 0.5, h * 0.5, w - 52);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('guzheng_lid_crest', lidMesh, matLidDecal, [L.tBoxW * 0.72, L.tBoxD * 0.72], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: lidOffset
  });

  // --- 5. Asymmetric Silk Cloud-Knot Tassel on Tail End ---
  const tasselX = -L.bodyW * 0.5 - 0.015 * S;
  const tasselTopY = L.boxBottomY + 0.025 * S;
  const tasselZ = L.bodyD * 0.28;
  const cordPts = [
    [tasselX, tasselTopY, tasselZ],
    [tasselX - 0.014 * S, tasselTopY - 0.065 * S, tasselZ + 0.012 * S],
    [tasselX - 0.008 * S, tasselTopY - 0.135 * S, tasselZ + 0.018 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0045 * S, 10, 6);
  const cordMesh = makeMesh('guzheng_tassel_cord', cordGeo, matVelvet);
  const knotMesh = makeMesh('guzheng_tassel_knot', makeRoundedBox(0.026 * S, 0.032 * S, 0.016 * S, 0.007 * S, 2, 2.2), matVelvet);
  knotMesh.position.set(tasselX - 0.012 * S, tasselTopY - 0.075 * S, tasselZ + 0.014 * S);
  const rTassel = 0.016 * S;
  const fringeGeo = makeLatheProfile([
    [0, -0.095 * S], [rTassel, -0.092 * S], [rTassel * 0.65, -0.012 * S], [0.007 * S, 0], [0, 0]
  ], 10);
  const fringeMesh = makeMesh('guzheng_tassel_fringe', fringeGeo, matVelvet);
  fringeMesh.position.set(tasselX - 0.008 * S, tasselTopY - 0.132 * S, tasselZ + 0.018 * S);
  const beadMesh = makeMesh('guzheng_tassel_bead', new THREE.SphereGeometry(0.010 * S, 8, 6), matBrass);
  beadMesh.position.set(tasselX - 0.008 * S, tasselTopY - 0.130 * S, tasselZ + 0.018 * S);
  animGroup.add(cordMesh, knotMesh, fringeMesh, beadMesh);
  cordGeo.dispose(); fringeGeo.dispose();

  // --- 6. Twin Carved A-Frame Trestle Stands ---
  const rLegFoot = 0.021 * S;
  const ferruleGeo = makeLatheProfile([
    [0, 0], [rLegFoot * 1.05, 0], [rLegFoot * 0.92, 0.052 * S], [0, 0.052 * S]
  ], 10);
  const standConfigs = [
    { tag: 'head', x: L.standHeadX },
    { tag: 'tail', x: L.standTailX }
  ];
  for (const st of standConfigs) {
    const cradleBar = markNamedPart(makeMesh(
      `guzheng_stand_cradle_${st.tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.044 * S, L.bodyD + 0.045 * S, 0.010 * S, 2, 2.5)),
      matFrame
    ));
    cradleBar.position.set(st.x, L.standH - 0.014 * S, 0);
    const padBar = makeMesh(
      `guzheng_stand_pad_${st.tag}`,
      makeRoundedBox(0.064 * S, 0.014 * S, L.bodyD + 0.015 * S, 0.005 * S, 1, 2.6),
      matVelvet
    );
    padBar.position.set(st.x, L.standH + 0.006 * S, 0);
    animGroup.add(cradleBar, padBar);

    const topZSpan = L.bodyD * 0.42;
    const botZSpan = L.bodyD * 0.66;
    const xFlare = 0.048 * S;
    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const topPt = [st.x, L.standH - 0.022 * S, sz * topZSpan];
      const botPt = [st.x + (st.x > 0 ? xFlare : -xFlare), 0.018 * S, sz * botZSpan];
      makeStrutBetween(`guzheng_stand_leg_${st.tag}_${fTag}`, botPt, topPt, [0.020 * S, 0.025 * S], matFrame, {
        radialSeg: 10, embedA: 0.014 * S, embedB: 0.018 * S, parent: animGroup
      });
      const fer = makeMesh(`guzheng_stand_ferrule_${st.tag}_${fTag}`, ferruleGeo, matBrass);
      fer.position.set(botPt[0], 0, botPt[2]);
      animGroup.add(fer);
    }

    // Stretcher bar & decorative lower cross-brace tying front and rear legs
    const midX = st.x + (st.x > 0 ? xFlare * 0.62 : -xFlare * 0.62);
    const stretchZ = botZSpan * 0.84;
    makeStrutBetween(
      `guzheng_stand_stretcher_${st.tag}`,
      [midX, 0.21 * S, -stretchZ],
      [midX, 0.21 * S, stretchZ],
      0.017 * S, matFrame, { radialSeg: 8, embed: 0.016 * S, parent: animGroup }
    );
    const upperBraceX = st.x + (st.x > 0 ? xFlare * 0.26 : -xFlare * 0.26);
    const upperBraceZ = topZSpan * 1.12;
    makeStrutBetween(
      `guzheng_stand_brace_${st.tag}`,
      [upperBraceX, 0.46 * S, -upperBraceZ],
      [upperBraceX, 0.46 * S, upperBraceZ],
      0.014 * S, matFrame, { radialSeg: 8, embed: 0.015 * S, parent: animGroup }
    );
  }
  ferruleGeo.dispose();

  // --- 7. Optional Carved Sheet-Music Stand & Reading Lamp (hasMusicStand) ---
  if (hasMusicStand) {
    const msX = -L.bodyW * 0.14;
    const msZ = -L.bodyD * 0.5 - 0.19 * S;
    const msPoleTopY = L.boardTopY + 0.30 * S;

    const msBaseGeo = makeLatheProfile([
      [0, 0], [0.145 * S, 0], [0.135 * S, 0.024 * S],
      [0.055 * S, 0.058 * S], [0.024 * S, 0.082 * S], [0, 0.082 * S]
    ], 14);
    const msBase = markNamedPart(makeMesh('music_stand_base', msBaseGeo, matFrame));
    msBase.position.set(msX, 0, msZ);
    animGroup.add(msBase);
    msBaseGeo.dispose();

    makeStrutBetween('music_stand_pole', [msX, 0.065 * S, msZ], [msX, msPoleTopY, msZ], [0.017 * S, 0.013 * S], matFrame, {
      radialSeg: 10, embed: 0.015 * S, parent: animGroup
    });
    const msCollar = makeMesh('music_stand_collar', makeRoundedBox(0.038 * S, 0.044 * S, 0.038 * S, 0.008 * S, 1, 2.4), matBrass);
    msCollar.position.set(msX, msPoleTopY - 0.22 * S, msZ);
    animGroup.add(msCollar);

    // Tilted music desk facing +Z player
    const deskGroup = makeOffsetGroup(animGroup, 'music_stand_desk_group', {
      rot: [-0.32, 0, 0],
      pos: [msX, msPoleTopY, msZ + 0.022 * S]
    });
    const deskBoard = markNamedPart(makeMesh(
      'music_stand_board',
      bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.29 * S, 0.020 * S, 0.008 * S, 2, 2.5)),
      matFrame
    ));
    const deskLedge = makeMesh(
      'music_stand_ledge',
      bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.018 * S, 0.048 * S, 0.005 * S, 1, 2.5)),
      matFrame
    );
    deskLedge.position.set(0, -0.136 * S, 0.026 * S);
    deskGroup.add(deskBoard, deskLedge);

    const matSheetDecal = makeCanvasDecal('mat_guzheng_sheet_music', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F0DF';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C9B58C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#2B221B';
      ctx2d.font = 'bold 26px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HIGH MOUNTAIN FLOWING WATER', w * 0.5, 44, w - 44);
      ctx2d.strokeStyle = '#52463A';
      ctx2d.lineWidth = 2;
      for (let r = 0; r < 4; r++) {
        const yBase = 92 + r * 52;
        ctx2d.beginPath();
        ctx2d.moveTo(30, yBase);
        ctx2d.lineTo(w - 30, yBase);
        ctx2d.stroke();
        ctx2d.fillStyle = '#2B221B';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('1  2  3  5  |  6  5  3  2  |  1  -  5  6', w * 0.5, yBase - 14, w - 64);
      }
    }, { width: 512, height: 320, roughness: 0.78, metalness: 0.0, transparent: false });
    mountSurfaceDecal('music_stand_sheet', deskBoard, matSheetDecal, [0.36 * S, 0.23 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: deskGroup
    });

    // Clip-on brass recital reading lamp at top of music desk
    const lampArm = makeMesh('music_stand_lamp_neck', makeRoundedBox(0.016 * S, 0.055 * S, 0.048 * S, 0.005 * S, 1, 2.4), matBrass);
    lampArm.position.set(0, 0.162 * S, 0.022 * S);
    const lampHood = makeMesh('music_stand_lamp_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.026 * S, 0.036 * S, 0.008 * S, 2, 2.4)), matBrass);
    lampHood.position.set(0, 0.184 * S, 0.048 * S);
    const lampLens = makeMesh('music_stand_lamp_bulb', makeRoundedBox(0.13 * S, 0.010 * S, 0.020 * S, 0.003 * S, 1, 2.4), matGlow, false);
    lampLens.position.set(0, 0.170 * S, 0.048 * S);
    deskGroup.add(lampArm, lampHood, lampLens);
  }

  // --- 8. Standard Sockets & Physics Collider ---
  addSocket('tabletop_center', animGroup, [0, L.boardTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.tBoxX, tFloorY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.tBoxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_guzheng_main',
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
// Asset: highway_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Twin-post stylized highway exit sign with recessed enamel board, rear Z-rails, overhead floodlights, and asymmetric EXIT tab.

export const meta = {
  id: 'highway_sign',
  name: 'Highway Exit Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'roadside_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['highway', 'sign', 'roadside', 'traffic', 'city', 'signage', 'billboard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center rim of the main sign board for mounting antennas, birds, or status markers',
    wall_mount: 'Front lower cross-brace mount for auxiliary speed-limit or mile-marker sub-signs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'interstate_green',
      options: ['interstate_green', 'expressway_blue', 'tollway_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.6,
      max: 2.8,
      step: 0.2
    },
    hasOverheadLights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasExitTab: {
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
      min: 0.8,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Interstate Exit Gantry',
      values: { colorway: 'interstate_green', accentColor: '', boardWidth: 2.2, hasOverheadLights: true, hasExitTab: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Roadside Sign',
      values: { colorway: 'expressway_blue', accentColor: '', boardWidth: 1.6, hasOverheadLights: false, hasExitTab: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Expressway Sign',
      values: { colorway: 'interstate_green', accentColor: '', boardWidth: 2.8, hasOverheadLights: true, hasExitTab: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Illuminated Highway Sign',
      values: { colorway: 'expressway_blue', accentColor: '#FF9E2C', boardWidth: 2.4, hasOverheadLights: true, hasExitTab: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tollway Lit Signboard',
      values: { colorway: 'tollway_amber', accentColor: '#00E5FF', boardWidth: 2.0, hasOverheadLights: true, hasExitTab: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'highway_speed_limit_sign',
    'roadside_guardrail_section',
    'street_cobra_lamp',
    'traffic_signal_gantry'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['interstate_green', 'expressway_blue', 'tollway_amber'], 'interstate_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.6, 2.8, 2.2);
  const hasOverheadLights = options.hasOverheadLights !== undefined ? Boolean(options.hasOverheadLights) : true;
  const hasExitTab = options.hasExitTab !== undefined ? Boolean(options.hasExitTab) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasOverheadLights, hasExitTab, nightMode, scale: scaleVal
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
    interstate_green: { board: '#1F6E43', decalBg: '#19613B', shield: '#2F6FD6', shieldTop: '#C93B4B', beacon: '#FF9E2C', lamp: '#FFF4D6' },
    expressway_blue:  { board: '#1F5699', decalBg: '#184A87', shield: '#2E8B57', shieldTop: '#D4A24C', beacon: '#FF9E2C', lamp: '#E6F7FF' },
    tollway_amber:    { board: '#C87A19', decalBg: '#B86E14', shield: '#2E333B', shieldTop: '#C93B4B', beacon: '#00E5FF', lamp: '#FFF2CC' }
  };
  const pal = PALETTES[colorway] || PALETTES.interstate_green;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const lampHex = pal.lamp;

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 1.18 * S;
  const boardD = 0.085 * S;
  const footW = 0.36 * S;
  const footH = 0.24 * S;
  const footD = 0.36 * S;
  const basePlateH = 0.032 * S;
  const rPost = 0.058 * S;
  const postSpanX = Math.max(boardW * 0.32, 0.46 * S);
  const boardCenterY = 2.48 * S;
  const boardBotY = boardCenterY - boardH * 0.5;
  const boardTopY = boardCenterY + boardH * 0.5;
  const postTopY = boardTopY - 0.08 * S;
  const railD = 0.044 * S;
  const boardCenterZ = rPost + railD + boardD * 0.5 - 0.012 * S;
  const railCenterZ = rPost + railD * 0.5 - 0.006 * S;
  const braceY = 0.92 * S;
  const exitTabW = 0.66 * S;
  const exitTabH = 0.28 * S;
  const exitTabX = -boardW * 0.5 + exitTabW * 0.5 + 0.06 * S;
  const exitTabY = boardTopY + exitTabH * 0.5 + 0.014 * S;
  const lightBarY = boardTopY + 0.22 * S;
  const lightBarZ = boardCenterZ + 0.48 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, boardW, boardH, boardD, footW, footH, footD, basePlateH,
    rPost, postSpanX, boardCenterY, boardBotY, boardTopY, postTopY,
    railD, boardCenterZ, railCenterZ, braceY,
    exitTabW, exitTabH, exitTabX, exitTabY, lightBarY, lightBarZ, smoothVal
  });

  const matConcrete = makeMat('mat_sign_concrete', 'stone_mineral', {
    color: '#8C929B', roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_sign_steel', 'metal_hardware', {
    color: '#B4C0CC', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
  });
  const matBoard = makeMat('mat_sign_board', 'primary_surface', {
    color: pal.board, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: '#EEF3F7', roughness: 0.44, metalness: 0.06
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#B8E4FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
  });
  const matLampCore = makeMat('mat_sign_lamp_core', 'emissive_core', {
    color: lampHex, roughness: 0.16, metalness: 0.08,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.14,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.55
  });
  const matBeaconCore = makeMat('mat_sign_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.interstate_green;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_sign_board) matByName.mat_sign_board.color.set(p.board);
    if (matByName.mat_sign_lamp_core) {
      matByName.mat_sign_lamp_core.color.set(p.lamp);
      setDayEmissive(matByName.mat_sign_lamp_core, p.lamp, 0.14);
      setNightEmissive(matByName.mat_sign_lamp_core, p.lamp, 1.55);
    }
    if (matByName.mat_sign_beacon_core) {
      matByName.mat_sign_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_sign_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_sign_beacon_core, bHex, 1.65);
    }
  });

  const postsGroup = makeGroup('sign_posts_group');
  const boardGroup = makeGroup('sign_board_group');
  animGroup.add(postsGroup);
  animGroup.add(boardGroup);

  const footGeo = makeRoundedBox(L.footW, L.footH, L.footD, 0.028 * S, { segments: 2, smoothness: L.smoothVal, taper: 0.88 });
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW * 0.72, L.basePlateH, L.footD * 0.72, 0.008 * S, 1, L.smoothVal));
  const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.024 * S, 6);
  const postHeight = L.postTopY - L.footH * 0.45;
  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.12, 0],
    [L.rPost * 1.12, 0.06 * S],
    [L.rPost, 0.09 * S],
    [L.rPost, postHeight - 0.02 * S],
    [L.rPost * 0.92, postHeight],
    [0, postHeight]
  ], 14);
  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.16, 0],
    [L.rPost * 1.16, 0.026 * S],
    [L.rPost * 0.82, 0.062 * S],
    [0, 0.072 * S]
  ], 14);
  const slipCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.55, 0.052 * S, L.rPost * 2.55, 0.012 * S, 1, L.smoothVal));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.095 * S, 0], [0, 0.14 * S]],
    0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));

  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postSpanX;

    const foot = markNamedPart(makeMesh(`sign_footing_${tag}`, footGeo, matConcrete));
    foot.position.set(px, L.footH * 0.5, 0);
    postsGroup.add(foot);

    const plate = makeMesh(`sign_baseplate_${tag}`, plateGeo, matIron);
    plate.position.set(px, L.footH + L.basePlateH * 0.5 - 0.006 * S, 0);
    postsGroup.add(plate);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`sign_anchor_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matSteel);
        bolt.position.set(px + bx * L.footW * 0.25, L.footH + L.basePlateH + 0.004 * S, bz * L.footD * 0.25);
        postsGroup.add(bolt);
      }
    }

    const post = markNamedPart(makeMesh(`sign_post_${tag}`, postGeo, matSteel));
    post.position.set(px, L.footH * 0.45, 0);
    postsGroup.add(post);

    const cap = makeMesh(`sign_post_cap_${tag}`, capGeo, matIron);
    cap.position.set(px, L.postTopY - 0.012 * S, 0);
    postsGroup.add(cap);

    const collar = makeMesh(`sign_slip_collar_${tag}`, slipCollarGeo, matIron);
    collar.position.set(px, L.footH + 0.26 * S, 0);
    postsGroup.add(collar);

    for (const gx of [-1, 1]) {
      const gusset = makeMesh(`sign_gusset_${tag}_${gx > 0 ? 'o' : 'i'}_${idx}`, gussetGeo, matIron);
      gusset.position.set(px + gx * (L.rPost - 0.008 * S), L.footH + L.basePlateH - 0.008 * S, 0);
      if (gx < 0) gusset.rotation.y = Math.PI;
      postsGroup.add(gusset);
    }
  }
  footGeo.dispose(); plateGeo.dispose(); boltGeo.dispose(); postGeo.dispose(); capGeo.dispose(); slipCollarGeo.dispose(); gussetGeo.dispose();

  const braceMesh = markNamedPart(makeStrutBetween(
    'sign_cross_brace',
    [-L.postSpanX, L.braceY, 0],
    [L.postSpanX, L.braceY, 0],
    0.032 * S,
    matSteel,
    { embed: 0.025 * S, radialSeg: 10, parent: postsGroup }
  ));
  braceMesh.name = 'sign_cross_brace';

  const braceCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.095 * S, L.rPost * 2.45, 0.012 * S, 1, L.smoothVal));
  for (const sx of [-1, 1]) {
    const bc = makeMesh(`sign_brace_collar_${sx > 0 ? 'l' : 'r'}`, braceCollarGeo, matIron);
    bc.position.set(sx * L.postSpanX, L.braceY, 0);
    postsGroup.add(bc);
  }
  braceCollarGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.90, 0.068 * S, L.railD, 0.008 * S, 1, L.smoothVal));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.55, 0.096 * S, L.rPost * 2.45 + L.railD * 0.7, 0.012 * S, 1, L.smoothVal));
  const railYs = [L.boardCenterY - L.boardH * 0.28, L.boardCenterY + L.boardH * 0.28];
  for (const [rIdx, ry] of railYs.entries()) {
    const rail = makeMesh(`sign_rear_rail_${rIdx + 1}`, railGeo, matSteel);
    rail.position.set(0, ry, L.railCenterZ);
    boardGroup.add(rail);

    for (const sx of [-1, 1]) {
      const clampMesh = makeMesh(`sign_rail_clamp_${rIdx + 1}_${sx > 0 ? 'l' : 'r'}`, clampGeo, matIron);
      clampMesh.position.set(sx * L.postSpanX, ry, L.railD * 0.22);
      boardGroup.add(clampMesh);
    }
  }
  railGeo.dispose(); clampGeo.dispose();

  const frameGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, 0.062 * S, 0.022 * S, 0.016 * S, { upAxis: '+z' });
  const boardFrame = markNamedPart(makeMesh('sign_board_frame', frameGeo, matTrim));
  boardFrame.position.set(0, L.boardCenterY, L.boardCenterZ);
  boardGroup.add(boardFrame);
  frameGeo.dispose();

  const innerW = L.boardW - 0.118 * S;
  const innerH = L.boardH - 0.118 * S;
  const facePlateD = 0.018 * S;
  const facePlateGeo = makeRoundedBox(innerW, innerH, facePlateD, 0.008 * S, 1, L.smoothVal);
  const facePlate = markNamedPart(makeMesh('sign_face_plate', facePlateGeo, matBoard));
  facePlate.position.set(0, L.boardCenterY, L.boardCenterZ + L.boardD * 0.5 - 0.022 * S + facePlateD * 0.5 - 0.004 * S);
  boardGroup.add(facePlate);
  facePlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const riv = makeMesh(`sign_frame_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
      riv.position.set(sx * (L.boardW * 0.5 - 0.032 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.032 * S), L.boardCenterZ + L.boardD * 0.5 + 0.002 * S);
      boardGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  const matFaceDecal = makeCanvasDecal('mat_sign_face_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#F4F8FB';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.fillStyle = pal.shield;
    ctx2d.beginPath();
    ctx2d.roundRect(38, 34, 78, 82, 14);
    ctx2d.fill();
    ctx2d.fillStyle = pal.shieldTop;
    ctx2d.fillRect(38, 34, 78, 22);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(40, 36, 74, 78);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('HWY', 77, 46, 66);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('88', 77, 86, 66);

    ctx2d.textAlign = 'left';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.fillText('CITY CENTER', 138, 66, w - 172);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillStyle = '#E8F2FA';
    ctx2d.fillText('METRO AIRPORT', 138, 114, w - 172);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(34, 146, w - 68, 4);

    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('NEXT EXIT  2 KM', 42, 198, 260);

    const drawArrow = (cx, cy, tiltX) => {
      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.moveTo(0, -30);
      ctx2d.lineTo(24, 0);
      ctx2d.lineTo(10, 0);
      ctx2d.lineTo(10 + tiltX, 30);
      ctx2d.lineTo(-10 + tiltX, 30);
      ctx2d.lineTo(-10, 0);
      ctx2d.lineTo(-24, 0);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    };
    drawArrow(w - 134, 198, 0);
    drawArrow(w - 68, 198, -10);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.05 });

  mountSurfaceDecal('sign_main_graphic', facePlate, matFaceDecal, [innerW * 0.94, innerH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: boardGroup
  });

  if (hasExitTab) {
    const tabFrameGeo = makeRecessedPanel(L.exitTabW, L.exitTabH, L.boardD * 0.84, 0.026 * S, 0.012 * S, 0.010 * S, { upAxis: '+z' });
    const tabFrame = markNamedPart(makeMesh('sign_exit_tab', tabFrameGeo, matTrim));
    tabFrame.position.set(L.exitTabX, L.exitTabY, L.boardCenterZ - 0.004 * S);
    boardGroup.add(tabFrame);
    tabFrameGeo.dispose();

    const tabInnerW = L.exitTabW - 0.056 * S;
    const tabInnerH = L.exitTabH - 0.056 * S;
    const tabFaceGeo = makeRoundedBox(tabInnerW, tabInnerH, 0.012 * S, 0.005 * S, 1, L.smoothVal);
    const tabFace = makeMesh('sign_exit_tab_face', tabFaceGeo, matBoard);
    tabFace.position.set(L.exitTabX, L.exitTabY, L.boardCenterZ - 0.004 * S + L.boardD * 0.42 - 0.012 * S + 0.004 * S);
    boardGroup.add(tabFace);
    tabFaceGeo.dispose();

    const spliceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.24 * S, 0.022 * S, 0.005 * S, 1, L.smoothVal));
    for (const ox of [-0.18 * S, 0.18 * S]) {
      const splice = makeMesh(`sign_tab_splice_${ox > 0 ? 'l' : 'r'}`, spliceGeo, matSteel);
      splice.position.set(L.exitTabX + ox, L.boardTopY + 0.01 * S, L.boardCenterZ - L.boardD * 0.5 - 0.006 * S);
      boardGroup.add(splice);
    }
    spliceGeo.dispose();

    const matTabDecal = makeCanvasDecal('mat_exit_tab_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.decalBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.fillText('EXIT 42', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.05 });

    mountSurfaceDecal('sign_exit_tab_graphic', tabFace, matTabDecal, [tabInnerW * 0.94, tabInnerH * 0.90], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: boardGroup
    });

    const beaconX = L.boardW * 0.5 + 0.14 * S;
    const beaconY = L.boardTopY - 0.18 * S;
    makeStrutBetween(
      'sign_beacon_arm',
      [L.boardW * 0.5 - 0.02 * S, beaconY - 0.06 * S, L.railCenterZ],
      [beaconX, beaconY - 0.04 * S, L.boardCenterZ],
      0.020 * S,
      matIron,
      { embed: 0.015 * S, radialSeg: 8, parent: boardGroup }
    );

    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.072 * S, 0.045 * S], [0.058 * S, 0.058 * S], [0, 0.058 * S]
    ], 12);
    const beaconBase = markNamedPart(makeMesh('sign_warning_beacon_base', beaconBaseGeo, matIron));
    beaconBase.position.set(beaconX, beaconY - 0.06 * S, L.boardCenterZ);
    boardGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const rBeacon = 0.042 * S;
    const beaconCoreGeo = new THREE.SphereGeometry(rBeacon, 12, 10);
    const beaconCore = makeMesh('sign_warning_beacon_core', beaconCoreGeo, matBeaconCore, false);
    beaconCore.position.set(beaconX, beaconY + 0.032 * S, L.boardCenterZ);
    boardGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [0.058 * S, 0], [0.062 * S, 0.055 * S], [0.048 * S, 0.105 * S], [0, 0.122 * S]
    ], 14);
    const beaconDome = makeMesh('sign_warning_beacon_dome', beaconDomeGeo, matGlass, false);
    beaconDome.position.set(beaconX, beaconY - 0.008 * S, L.boardCenterZ);
    boardGroup.add(beaconDome);
    beaconDomeGeo.dispose();
  }

  if (hasOverheadLights) {
    const barHalfW = Math.max(L.postSpanX, L.boardW * 0.38);
    const lightBar = markNamedPart(makeStrutBetween(
      'sign_light_gantry_bar',
      [-barHalfW, L.lightBarY, L.lightBarZ],
      [barHalfW, L.lightBarY, L.lightBarZ],
      0.026 * S,
      matIron,
      { embed: 0.015 * S, radialSeg: 10, parent: boardGroup }
    ));
    lightBar.name = 'sign_light_gantry_bar';

    for (const sx of [-1, 1]) {
      const px = sx * L.postSpanX;
      const armGeo = makeTaperedTube([
        [px, L.postTopY - 0.18 * S, 0],
        [px, L.lightBarY + 0.06 * S, 0.08 * S],
        [px, L.lightBarY + 0.04 * S, L.lightBarZ * 0.58],
        [px, L.lightBarY, L.lightBarZ]
      ], [0.032 * S, 0.028 * S, 0.026 * S, 0.024 * S], 14, 10);
      const armMesh = makeMesh(`sign_light_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matSteel);
      boardGroup.add(armMesh);
      armGeo.dispose();
    }

    const lampXs = boardWidth >= 2.4 ? [-L.boardW * 0.30, 0, L.boardW * 0.30] : [-L.boardW * 0.24, L.boardW * 0.24];
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.095 * S, 0.16 * S, 0.018 * S, 1, L.smoothVal));
    const coreGeo = makeRoundedBox(0.18 * S, 0.024 * S, 0.10 * S, 0.006 * S, 1, 2.4);
    const lensGeo = makeRoundedBox(0.20 * S, 0.018 * S, 0.12 * S, 0.005 * S, 1, 2.4);

    for (const [lIdx, lx] of lampXs.entries()) {
      const lampUnit = makeGroup(`sign_floodlight_${lIdx + 1}`);
      lampUnit.position.set(lx, L.lightBarY - 0.035 * S, L.lightBarZ);
      lampUnit.rotation.x = 0.52;
      boardGroup.add(lampUnit);

      const hood = makeMesh(`sign_lamp_hood_${lIdx + 1}`, hoodGeo, matIron);
      lampUnit.add(hood);

      const core = makeMesh(`sign_lamp_core_${lIdx + 1}`, coreGeo, matLampCore, false);
      core.position.set(0, -0.042 * S, 0);
      lampUnit.add(core);

      const lens = makeMesh(`sign_lamp_lens_${lIdx + 1}`, lensGeo, matGlass, false);
      lens.position.set(0, -0.054 * S, 0);
      lampUnit.add(lens);
    }
    hoodGeo.dispose(); coreGeo.dispose(); lensGeo.dispose();

    const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.28 * S, 0.12 * S, 0.016 * S, 1, L.smoothVal));
    const jbox = markNamedPart(makeMesh('sign_rear_junction_box', jboxGeo, matIron));
    jbox.position.set(-L.postSpanX, 1.38 * S, -L.rPost - 0.048 * S);
    postsGroup.add(jbox);
    jboxGeo.dispose();

    const conduitGeo = makeTaperedTube([
      [-L.postSpanX, 1.50 * S, -L.rPost - 0.028 * S],
      [-L.postSpanX + 0.04 * S, 1.92 * S, -L.rPost - 0.014 * S],
      [-L.postSpanX + 0.02 * S, L.postTopY - 0.18 * S, -L.rPost * 0.5]
    ], 0.016 * S, 12, 8);
    const conduit = makeMesh('sign_power_conduit', conduitGeo, matSteel);
    postsGroup.add(conduit);
    conduitGeo.dispose();

    const matRearLabel = makeCanvasDecal('mat_rear_label_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E6B84C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2E333B';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#2E333B';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText('240V AC', w * 0.5, h * 0.38, w - 32);
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('DOT-8842', w * 0.5, h * 0.72, w - 32);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

    mountSurfaceDecal('sign_rear_spec_plate', jbox, matRearLabel, [0.16 * S, 0.085 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: postsGroup
    });
  }

  addSocket('top_stack', boardGroup, [0, L.boardTopY, L.boardCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', postsGroup, [0, L.braceY, 0.036 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(postsGroup, {
    name: 'col_sign_posts',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(boardGroup, {
    name: 'col_sign_board',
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
// Asset: soccer_goal | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Stylized sports soccer goal with 3D braided net, corner target sheets, and optional LED scoreboard arch.

export const meta = {
  id: 'soccer_goal',
  name: 'Stylized Soccer Goal',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.2,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'goal_trigger', 'sports_prop', 'customizable_colorway'],
  sceneTags: ['soccer', 'football', 'goal', 'sports', 'stadium', 'minigame', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Goal-line center at turf level for ball entry detection or kickoff VFX',
    interior_socket: 'Center of goal mouth interior for goal celebration VFX or ball spawn',
    top_stack: 'Top center of crossbar or scoreboard arch for trophies, banners, or flags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stadium_classic',
      options: ['stadium_classic', 'street_turf', 'cyber_arena']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    goalWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.4,
      max: 4.6,
      step: 0.2
    },
    hasTargetSheets: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasScoreboardArch: {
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
      min: 0.7,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Stadium Match Goal',
      values: {
        colorway: 'stadium_classic',
        accentColor: '',
        goalWidth: 3.4,
        hasTargetSheets: true,
        hasScoreboardArch: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Street 5-a-Side Goal',
      values: {
        colorway: 'street_turf',
        accentColor: '',
        goalWidth: 2.4,
        hasTargetSheets: false,
        hasScoreboardArch: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Pro Arena Goal',
      values: {
        colorway: 'stadium_classic',
        accentColor: '#FF9E2C',
        goalWidth: 4.6,
        hasTargetSheets: true,
        hasScoreboardArch: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Floodlit Arena',
      values: {
        colorway: 'cyber_arena',
        accentColor: '#00E5FF',
        goalWidth: 3.6,
        hasTargetSheets: false,
        hasScoreboardArch: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Training Target Goal',
      values: {
        colorway: 'street_turf',
        accentColor: '#FF3B6B',
        goalWidth: 3.0,
        hasTargetSheets: true,
        hasScoreboardArch: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'stylized_soccer_ball',
    'corner_flag_post',
    'stadium_floodlight_tower',
    'training_agility_cone_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stadium_classic', 'street_turf', 'cyber_arena'], 'stadium_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const goalWidth = clamp(options.goalWidth, 2.4, 4.6, 3.4);
  const hasTargetSheets = options.hasTargetSheets !== undefined ? Boolean(options.hasTargetSheets) : true;
  const hasScoreboardArch = options.hasScoreboardArch !== undefined ? Boolean(options.hasScoreboardArch) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, goalWidth, hasTargetSheets, hasScoreboardArch, nightMode, scale: scaleVal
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
    stadium_classic: {
      frame: '#F2F5F8',
      trim: '#2F8F4E',
      net: '#EEF2F6',
      hardware: '#C4CDD8',
      dark: '#38404B',
      sandbag: '#8C7A60',
      emissive: '#00E5FF'
    },
    street_turf: {
      frame: '#EAE0D0',
      trim: '#E0533C',
      net: '#F5E4B8',
      hardware: '#D4A24C',
      dark: '#343A42',
      sandbag: '#6E5A44',
      emissive: '#FF9E2C'
    },
    cyber_arena: {
      frame: '#3E4656',
      trim: '#2F6FD6',
      net: '#CFE8F7',
      hardware: '#B8C4D0',
      dark: '#222832',
      sandbag: '#455060',
      emissive: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.stadium_classic;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const goalW = goalWidth * S;
  const halfW = goalW * 0.5;
  const goalH = 2.02 * S;
  const goalD = 1.24 * S;
  const zFront = goalD * 0.44;
  const zRear = -goalD * 0.56;
  const zTopRear = zRear + 0.34 * S;
  const rPost = 0.066 * S;
  const rSupport = 0.036 * S;
  const rNet = 0.011 * S;
  const rCorner = 0.14 * S;
  const footH = 0.044 * S;
  const topRearY = goalH - 0.04 * S;
  const crossbarTopY = goalH + rPost;
  const sbW = Math.min(goalW * 0.46, 1.38 * S);
  const sbH = 0.34 * S;
  const sbD = 0.18 * S;
  const rBall = 0.135 * S;
  const targetSize = Math.min(0.56 * S, goalW * 0.19);
  const L = strictLayout({
    S, goalW, halfW, goalH, goalD, zFront, zRear, zTopRear,
    rPost, rSupport, rNet, rCorner, footH, topRearY, crossbarTopY,
    sbW, sbH, sbD, rBall, targetSize
  });

  const matFrame = makeMat('mat_goal_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.36, metalness: 0.14, hdrMetalness: 0.32
  });
  const matTrim = makeMat('mat_goal_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.06
  });
  const matNet = makeMat('mat_goal_net', 'cloth_accent', {
    color: pal.net, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matHardware = makeMat('mat_goal_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matDark = makeMat('mat_goal_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.38, metalness: 0.46, hdrMetalness: 0.80
  });
  const matSandbag = makeMat('mat_goal_sandbag', 'cloth_accent', {
    color: pal.sandbag, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
  });
  const matEmissive = makeMat('mat_goal_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stadium_classic;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_goal_frame) matByName.mat_goal_frame.color.set(p.frame);
    if (matByName.mat_goal_trim) matByName.mat_goal_trim.color.set(p.trim);
    if (matByName.mat_goal_net) matByName.mat_goal_net.color.set(p.net);
    if (matByName.mat_goal_hardware) matByName.mat_goal_hardware.color.set(p.hardware);
    if (matByName.mat_goal_dark) matByName.mat_goal_dark.color.set(p.dark);
    if (matByName.mat_goal_sandbag) matByName.mat_goal_sandbag.color.set(p.sandbag);
    if (matByName.mat_goal_emissive) {
      matByName.mat_goal_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_goal_emissive, gHex, 0.16);
      setNightEmissive(matByName.mat_goal_emissive, gHex, 1.45);
    }
  });

  // 1. Primary U-Frame (Left Post -> Rounded Corner -> Crossbar -> Rounded Corner -> Right Post)
  const mainFramePts = [
    [-L.halfW, L.footH * 0.5, L.zFront],
    [-L.halfW, L.goalH - L.rCorner, L.zFront],
    [-L.halfW + L.rCorner * 0.28, L.goalH - L.rCorner * 0.28, L.zFront],
    [-L.halfW + L.rCorner, L.goalH, L.zFront],
    [0, L.goalH, L.zFront],
    [L.halfW - L.rCorner, L.goalH, L.zFront],
    [L.halfW - L.rCorner * 0.28, L.goalH - L.rCorner * 0.28, L.zFront],
    [L.halfW, L.goalH - L.rCorner, L.zFront],
    [L.halfW, L.footH * 0.5, L.zFront]
  ];
  const mainFrameGeo = makeTaperedTube(mainFramePts, L.rPost, 36, 12, { capEnds: true });
  const mainFrameMesh = markNamedPart(makeMesh('goal_main_frame', mainFrameGeo, matFrame));
  animGroup.add(mainFrameMesh);
  mainFrameGeo.dispose();

  // Heavy turf footplates, post collars, and lower accent sleeves
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.footH, 0.26 * S, 0.012 * S, 2, roleProfile.smoothness));
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.24, 0], [L.rPost * 1.28, 0.03 * S],
    [L.rPost * 1.18, 0.09 * S], [L.rPost * 1.06, 0.11 * S], [0, 0.11 * S]
  ], 12);
  const sleeveGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.12, 0], [L.rPost * 1.12, 0.16 * S], [0, 0.16 * S]
  ], 12);
  const boltGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.halfW;
    const foot = markNamedPart(makeMesh(`goal_front_foot_${tag}`, footGeo, matDark));
    foot.position.set(px, L.footH * 0.5, L.zFront);
    animGroup.add(foot);

    const collar = makeMesh(`goal_post_collar_${tag}`, collarGeo, matHardware);
    collar.position.set(px, L.footH - 0.006 * S, L.zFront);
    animGroup.add(collar);

    const sleeve = makeMesh(`goal_post_sleeve_${tag}`, sleeveGeo, matTrim);
    sleeve.position.set(px, L.footH + 0.18 * S, L.zFront);
    animGroup.add(sleeve);

    for (const bx of [-0.08 * S, 0.08 * S]) {
      for (const bz of [-0.08 * S, 0.08 * S]) {
        const bolt = makeMesh(`goal_foot_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matHardware);
        bolt.position.set(px + bx, L.footH + 0.004 * S, L.zFront + bz);
        animGroup.add(bolt);
      }
    }

    // Inner goal-line LED indicator bar on each post
    const ledBarGeo = makeRoundedBox(0.016 * S, 0.34 * S, 0.022 * S, 0.005 * S, 1, 2.4);
    const ledBar = makeMesh(`goal_post_led_${tag}`, ledBarGeo, matEmissive, false);
    ledBar.position.set(px - sx * (L.rPost + 0.002 * S), L.goalH * 0.52, L.zFront + 0.012 * S);
    animGroup.add(ledBar);
    ledBarGeo.dispose();
  }
  footGeo.dispose();
  collarGeo.dispose();
  sleeveGeo.dispose();
  boltGeo.dispose();

  // 2. Ground U-Rail, Rear Stanchions, Top Rear Bar & Diagonal Braces
  const baseRailPts = [
    [-L.halfW, L.rSupport, L.zFront - L.rPost * 0.6],
    [-L.halfW, L.rSupport, L.zRear + 0.12 * S],
    [-L.halfW + 0.10 * S, L.rSupport, L.zRear],
    [0, L.rSupport, L.zRear],
    [L.halfW - 0.10 * S, L.rSupport, L.zRear],
    [L.halfW, L.rSupport, L.zRear + 0.12 * S],
    [L.halfW, L.rSupport, L.zFront - L.rPost * 0.6]
  ];
  const baseRailGeo = makeTaperedTube(baseRailPts, L.rSupport, 28, 10, { capEnds: true });
  const baseRailMesh = markNamedPart(makeMesh('goal_base_rail', baseRailGeo, matDark));
  animGroup.add(baseRailMesh);
  baseRailGeo.dispose();

  const rearFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.footH * 0.85, 0.18 * S, 0.010 * S, 1, 2.5));
  for (const [fx, fTag] of [[-L.halfW, 'r'], [0, 'c'], [L.halfW, 'l']]) {
    const rFoot = makeMesh(`goal_rear_anchor_${fTag}`, rearFootGeo, matHardware);
    rFoot.position.set(fx, L.footH * 0.425, L.zRear);
    animGroup.add(rFoot);
  }
  rearFootGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.11 * S, 0.12 * S, 0.012 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.halfW;

    const stanchionPts = [
      [px, L.goalH - 0.02 * S, L.zFront - L.rPost * 0.5],
      [px, L.topRearY, L.zTopRear + 0.08 * S],
      [px, L.topRearY - 0.06 * S, L.zTopRear - 0.02 * S],
      [px, L.goalH * 0.48, (L.zTopRear + L.zRear) * 0.5 - 0.02 * S],
      [px, L.rSupport + 0.02 * S, L.zRear + 0.02 * S]
    ];
    const stanGeo = makeTaperedTube(stanchionPts, L.rSupport, 20, 8, { capEnds: true });
    const stanMesh = markNamedPart(makeMesh(`goal_stanchion_${tag}`, stanGeo, matFrame));
    animGroup.add(stanMesh);
    stanGeo.dispose();

    const topBracket = makeMesh(`goal_top_bracket_${tag}`, bracketGeo, matHardware);
    topBracket.position.set(px, L.goalH - 0.02 * S, L.zFront - L.rPost * 0.85);
    animGroup.add(topBracket);

    // Diagonal brace strut from mid-post to rear ground rail
    makeStrutBetween(
      `goal_side_brace_${tag}`,
      [px, L.goalH * 0.34, L.zFront - L.rPost * 0.4],
      [px, L.rSupport + 0.01 * S, (L.zFront + L.zRear) * 0.48],
      L.rSupport * 0.72,
      matDark,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }
  bracketGeo.dispose();

  // Top rear tension bar connecting left & right stanchions
  const topRearBar = markNamedPart(makeStrutBetween(
    'goal_top_rear_bar',
    [-L.halfW, L.topRearY, L.zTopRear],
    [L.halfW, L.topRearY, L.zTopRear],
    L.rSupport * 0.88,
    matHardware,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  ));
  animGroup.add(topRearBar);

  // Molded net clips along crossbar
  const clipCount = Math.max(5, Math.round(goalWidth * 2.2));
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.056 * S, 0.008 * S, 1, 2.4));
  for (let i = 0; i < clipCount; i++) {
    const t = (i + 0.5) / clipCount;
    const cx = -L.halfW + L.rCorner + t * (L.goalW - L.rCorner * 2);
    const clip = makeMesh(`goal_net_clip_${i + 1}`, clipGeo, matTrim);
    clip.position.set(cx, L.goalH, L.zFront - L.rPost * 0.86);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // 3. 3D Braided Net Mesh (Top, Back, Left & Right Sides — non-coplanar crossing offsets)
  const netCols = Math.max(7, Math.round(goalWidth * 2.4));
  const netBackRows = 5;
  const netTopRows = 3;
  const netOffset = 0.007 * S;

  // Vertical back net cords & longitudinal top net cords
  for (let i = 1; i < netCols; i++) {
    const t = i / netCols;
    const x = -L.halfW + t * L.goalW;
    makeStrutBetween(
      `net_top_z_${i}`,
      [x, L.goalH - 0.01 * S, L.zFront - L.rPost * 0.5],
      [x, L.topRearY, L.zTopRear],
      L.rNet,
      matNet,
      { embed: 0.012 * S, radialSeg: 5, shadow: false, parent: animGroup }
    );
    makeStrutBetween(
      `net_back_v_${i}`,
      [x, L.topRearY, L.zTopRear],
      [x, L.rSupport, L.zRear],
      L.rNet,
      matNet,
      { embed: 0.012 * S, radialSeg: 5, shadow: false, parent: animGroup }
    );
  }

  // Horizontal top net cords (offset +Y to prevent coplanar Z-fighting)
  for (let r = 1; r <= netTopRows; r++) {
    const u = r / (netTopRows + 1);
    const y = L.goalH - 0.01 * S + u * (L.topRearY - (L.goalH - 0.01 * S)) + netOffset;
    const z = (L.zFront - L.rPost * 0.5) + u * (L.zTopRear - (L.zFront - L.rPost * 0.5));
    makeStrutBetween(
      `net_top_x_${r}`,
      [-L.halfW, y, z],
      [L.halfW, y, z],
      L.rNet,
      matNet,
      { embed: 0.012 * S, radialSeg: 5, shadow: false, parent: animGroup }
    );
  }

  // Horizontal back net cords (offset -Z outward from vertical back cords)
  for (let r = 1; r <= netBackRows; r++) {
    const u = r / (netBackRows + 1);
    const y = L.topRearY + u * (L.rSupport - L.topRearY);
    const z = L.zTopRear + u * (L.zRear - L.zTopRear) - netOffset;
    makeStrutBetween(
      `net_back_h_${r}`,
      [-L.halfW, y, z],
      [L.halfW, y, z],
      L.rNet,
      matNet,
      { embed: 0.012 * S, radialSeg: 5, shadow: false, parent: animGroup }
    );
  }

  // Side net panels (Left & Right)
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xBase = sx * L.halfW;
    const sideCols = 3;
    for (let c = 1; c <= sideCols; c++) {
      const u = c / (sideCols + 1);
      const zTop = (L.zFront - L.rPost * 0.5) + u * (L.zTopRear - (L.zFront - L.rPost * 0.5));
      const yTop = L.goalH - 0.02 * S + u * (L.topRearY - (L.goalH - 0.02 * S));
      const zBot = (L.zFront - L.rPost * 0.5) + u * (L.zRear - (L.zFront - L.rPost * 0.5));
      makeStrutBetween(
        `net_side_v_${tag}_${c}`,
        [xBase, yTop, zTop],
        [xBase, L.rSupport, zBot],
        L.rNet,
        matNet,
        { embed: 0.012 * S, radialSeg: 5, shadow: false, parent: animGroup }
      );
    }
    for (let r = 1; r <= netBackRows; r++) {
      const u = r / (netBackRows + 1);
      const y = L.topRearY + u * (L.rSupport - L.topRearY);
      const zBack = L.zTopRear + u * (L.zRear - L.zTopRear);
      makeStrutBetween(
        `net_side_h_${tag}_${r}`,
        [xBase + sx * netOffset, y, L.zFront - L.rPost * 0.5],
        [xBase + sx * netOffset, y, zBack],
        L.rNet,
        matNet,
        { embed: 0.012 * S, radialSeg: 5, shadow: false, parent: animGroup }
      );
    }
  }

  // 4. Optional Overhead Digital Scoreboard Arch & Rear Sandbag Counterweights
  if (hasScoreboardArch) {
    const sbCenterY = L.crossbarTopY + L.sbH * 0.5 + 0.045 * S;
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.14 * S, 0.14 * S, 0.012 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const clampMesh = makeMesh(`goal_sb_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matHardware);
      clampMesh.position.set(sx * (L.sbW * 0.34), L.crossbarTopY + 0.012 * S, L.zFront);
      animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    const sbGeo = makeRecessedPanel(L.sbW, L.sbH, L.sbD, 0.042 * S, 0.036 * S, 0.016 * S, { upAxis: '+z' });
    const sbMesh = markNamedPart(makeMesh('goal_scoreboard_housing', sbGeo, matDark));
    sbMesh.position.set(0, sbCenterY, L.zFront);
    animGroup.add(sbMesh);
    sbGeo.dispose();

    // Recessed full-bleed LED scoreboard screen decal
    const matScoreDecal = makeCanvasDecal('mat_goal_scoreboard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0D131D';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2B3A4E';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#192434';
      ctx2d.fillRect(26, 26, w * 0.36, h - 52);
      ctx2d.fillRect(w - 26 - w * 0.36, 26, w * 0.36, h - 52);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 96px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('02', 26 + w * 0.18, h * 0.54, w * 0.30);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.fillText('01', w - 26 - w * 0.18, h * 0.54, w * 0.30);
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = 'bold 64px sans-serif';
      ctx2d.fillText(':', w * 0.5, h * 0.50, w * 0.12);
    }, {
      width: 512,
      height: 192,
      transparent: false,
      roughness: 0.18,
      metalness: 0.12,
      dayEmissive: '#FFFFFF',
      dayEmissiveIntensity: 0.25,
      nightEmissive: '#FFFFFF',
      nightEmissiveIntensity: 0.85
    });
    mountSurfaceDecal('goal_scoreboard_screen', sbMesh, matScoreDecal, [L.sbW - 0.10 * S, L.sbH - 0.095 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.036 * S,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Twin goal-flash beacon domes on scoreboard shoulders
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.044 * S, 0.028 * S], [0, 0.028 * S]
    ], 10);
    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.036 * S, 0.032 * S], [0.022 * S, 0.056 * S], [0, 0.064 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      const bx = sx * (L.sbW * 0.42);
      const bBase = makeMesh(`goal_beacon_base_${sx > 0 ? 'l' : 'r'}`, beaconBaseGeo, matHardware);
      bBase.position.set(bx, sbCenterY + L.sbH * 0.5 - 0.006 * S, L.zFront);
      animGroup.add(bBase);

      const bDome = makeMesh(`goal_beacon_dome_${sx > 0 ? 'l' : 'r'}`, beaconDomeGeo, matEmissive, false);
      bDome.position.set(bx, sbCenterY + L.sbH * 0.5 + 0.018 * S, L.zFront);
      animGroup.add(bDome);
    }
    beaconBaseGeo.dispose();
    beaconDomeGeo.dispose();

    // Rear service plate & cable conduit for back_34 polish
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sbW * 0.62, L.sbH * 0.58, 0.026 * S, 0.006 * S, 1, 2.5));
    const backPlate = makeMesh('goal_sb_rear_plate', backPlateGeo, matHardware);
    backPlate.position.set(0, sbCenterY, L.zFront - L.sbD * 0.5 - 0.008 * S);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    const conduitPts = [
      [L.sbW * 0.28, sbCenterY - 0.02 * S, L.zFront - L.sbD * 0.5],
      [L.sbW * 0.48, L.goalH + 0.02 * S, L.zFront - L.rPost * 1.15],
      [L.halfW - 0.06 * S, L.goalH - 0.04 * S, L.zFront - L.rPost * 1.15],
      [L.halfW - 0.04 * S, L.topRearY - 0.04 * S, L.zTopRear + 0.04 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.014 * S, 14, 6, { capEnds: true });
    const conduitMesh = makeMesh('goal_sb_conduit', conduitGeo, matDark);
    animGroup.add(conduitMesh);
    conduitGeo.dispose();

    // Rear sandbag counterweights anchored on the rear ground rail
    const bagGeo = makeSmoothBlob(0.14 * S, {
      wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 1.85, scaleY: 0.58, scaleZ: 0.95, seed: 19
    });
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.165 * S, 0.275 * S, 0.008 * S, 1, 2.4));
    for (const [bIdx, bx] of [[1, -L.halfW * 0.48], [2, L.halfW * 0.48]]) {
      const bag = markNamedPart(makeMesh(`goal_sandbag_${bIdx}`, bagGeo, matSandbag));
      bag.position.set(bx, 0.078 * S, L.zRear - 0.015 * S);
      animGroup.add(bag);

      const strap = makeMesh(`goal_sandbag_strap_${bIdx}`, strapGeo, matDark);
      strap.position.set(bx, 0.082 * S, L.zRear - 0.015 * S);
      animGroup.add(strap);
    }
    bagGeo.dispose();
    strapGeo.dispose();
  }

  // 5. Optional Corner Shooting Target Sheets & Asymmetric Soccer Ball
  if (hasTargetSheets) {
    const tW = L.targetSize;
    const tZ = L.zFront - L.rPost - 0.032 * S;
    const targetPts = [
      [-tW * 0.5, tW * 0.5],
      [tW * 0.5, tW * 0.5],
      [tW * 0.5, -tW * 0.36],
      [tW * 0.36, -tW * 0.5],
      [-tW * 0.36, -tW * 0.5],
      [-tW * 0.5, -tW * 0.36]
    ];
    const targetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(targetPts, 0.024 * S, 0.006 * S, {
      axis: 'z', cornerRadius: 0.025 * S, bevelSegments: 1
    }));

    const matBullseye = makeCanvasDecal('mat_goal_bullseye_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rMax = w * 0.46;
      const rings = [
        [1.0, '#E0533C'],
        [0.74, '#FFF6E5'],
        [0.48, '#E0533C'],
        [0.24, '#FFCA3A']
      ];
      for (const [frac, col] of rings) {
        ctx2d.fillStyle = col;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#222832';
      ctx2d.font = 'bold 44px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('100', cx, cy + 2, w * 0.36);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.44, metalness: 0.05 });

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const tx = sx * (L.halfW - L.rPost - tW * 0.56);
      const ty = L.goalH - L.rPost - tW * 0.56;
      const sheet = markNamedPart(makeMesh(`goal_target_sheet_${tag}`, targetGeo, matTrim));
      sheet.position.set(tx, ty, tZ);
      animGroup.add(sheet);

      mountSurfaceDecal(`goal_target_bullseye_${tag}`, sheet, matBullseye, [tW * 0.80, tW * 0.80], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });

      // Corner bungee straps attaching target sheet to crossbar & post
      makeStrutBetween(
        `goal_target_strap_top_${tag}`,
        [tx, ty + tW * 0.46, tZ],
        [tx, L.goalH, L.zFront - L.rPost * 0.5],
        0.011 * S,
        matDark,
        { embed: 0.012 * S, radialSeg: 5, parent: animGroup }
      );
      makeStrutBetween(
        `goal_target_strap_side_${tag}`,
        [tx + sx * tW * 0.46, ty, tZ],
        [sx * L.halfW, ty, L.zFront - L.rPost * 0.5],
        0.011 * S,
        matDark,
        { embed: 0.012 * S, radialSeg: 5, parent: animGroup }
      );
    }
    targetGeo.dispose();

    // Asymmetric pitch soccer ball tucked inside the right post
    const ballGeo = makeSmoothBlob(L.rBall, {
      wSeg: 16, hSeg: 12, amp: 0.008, freq: 4.0, seed: 11
    });
    const ballMesh = markNamedPart(makeMesh('goal_soccer_ball', ballGeo, matFrame));
    ballMesh.position.set(-L.halfW * 0.52, L.rBall, L.zFront - 0.34 * S);
    animGroup.add(ballMesh);
    ballGeo.dispose();

    const patchGeo = makeSmoothBlob(L.rBall * 0.36, {
      wSeg: 8, hSeg: 6, amp: 0.02, freq: 3.0, scaleZ: 0.35, seed: 5
    });
    for (const [pIdx, dir] of [
      [1, [0, 1, 0]],
      [2, [0.78, 0.42, 0.46]],
      [3, [-0.72, 0.44, 0.52]],
      [4, [0.04, 0.38, -0.92]]
    ]) {
      const patch = makeMesh(`goal_ball_patch_${pIdx}`, patchGeo, matDark);
      patch.position.set(
        ballMesh.position.x + dir[0] * L.rBall * 0.88,
        ballMesh.position.y + dir[1] * L.rBall * 0.88,
        ballMesh.position.z + dir[2] * L.rBall * 0.88
      );
      patch.lookAt(
        ballMesh.position.x + dir[0] * 2,
        ballMesh.position.y + dir[1] * 2,
        ballMesh.position.z + dir[2] * 2
      );
      animGroup.add(patch);
    }
    patchGeo.dispose();
  }

  // 6. Standard Sockets & Open-Mouth Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.zFront + 0.14 * S], [0, 0, 0], {
    accepts: ['projectile', 'vfx_impact']
  });
  addSocket('interior_socket', animGroup, [0, L.goalH * 0.46, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact', 'pickup']
  });
  addSocket(
    'top_stack',
    animGroup,
    [0, L.crossbarTopY + (hasScoreboardArch ? L.sbH + 0.045 * S : 0), L.zFront],
    [0, 0, 0],
    { accepts: ['prop_small', 'vfx_status'] }
  );

  // 4-part open-mouth colliders so projectiles pass cleanly into the net
  addCollider({
    name: 'col_post_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.halfW, L.goalH * 0.5, (L.zFront + L.zRear) * 0.5],
    halfExtents: [L.rPost * 1.6, L.goalH * 0.52, L.goalD * 0.54],
    layer: 'prop'
  });
  addCollider({
    name: 'col_post_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.halfW, L.goalH * 0.5, (L.zFront + L.zRear) * 0.5],
    halfExtents: [L.rPost * 1.6, L.goalH * 0.52, L.goalD * 0.54],
    layer: 'prop'
  });
  addCollider({
    name: 'col_crossbar_top',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.goalH + (hasScoreboardArch ? L.sbH * 0.45 : 0), (L.zFront + L.zTopRear) * 0.5],
    halfExtents: [L.halfW + L.rPost, L.rPost * 1.5 + (hasScoreboardArch ? L.sbH * 0.55 : 0), (L.zFront - L.zTopRear) * 0.55],
    layer: 'prop'
  });
  const backSlopeRad = Math.atan2(L.zTopRear - L.zRear, L.topRearY - L.rSupport);
  addCollider({
    name: 'col_net_back',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.topRearY + L.rSupport) * 0.5, (L.zTopRear + L.zRear) * 0.5],
    halfExtents: [L.halfW, Math.hypot(L.topRearY - L.rSupport, L.zTopRear - L.zRear) * 0.5, 0.05 * S],
    rot: [backSlopeRad, 0, 0],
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
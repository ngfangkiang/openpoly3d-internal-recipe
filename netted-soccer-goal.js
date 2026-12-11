// Asset: netted_soccer_goal | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'netted_soccer_goal',
  name: 'Netted Soccer Goal',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.1,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'goal_target', 'sports_prop', 'customizable_colorway'],
  sceneTags: ['soccer', 'football', 'goal', 'sports', 'stadium', 'minigame', 'net', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.74 },
  socketDescriptions: {
    front_entry: 'Goal line center on the turf facing the pitch (+Z)',
    interior_socket: 'Center of the goal cavity for goal-scored burst VFX or ball target anchor',
    top_stack: 'Top center of the crossbar for mounting a scoreboard, camera, or trophy'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stadium_classic',
      options: ['stadium_classic', 'street_turf', 'club_championship']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    goalWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.4,
      max: 4.2,
      step: 0.2
    },
    hasBackStanchions: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTrainingTargets: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Stadium Classic Goal',
      values: { colorway: 'stadium_classic', accentColor: '', goalWidth: 3.2, hasBackStanchions: true, hasTrainingTargets: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Street Pitch Goal',
      values: { colorway: 'street_turf', accentColor: '', goalWidth: 2.4, hasBackStanchions: false, hasTrainingTargets: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Championship Pro Goal',
      values: { colorway: 'club_championship', accentColor: '', goalWidth: 4.2, hasBackStanchions: true, hasTrainingTargets: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Match Goal-Line Tech',
      values: { colorway: 'club_championship', accentColor: '#00E5FF', goalWidth: 3.4, hasBackStanchions: true, hasTrainingTargets: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Training Target Practice Goal',
      values: { colorway: 'street_turf', accentColor: '#FF9E2C', goalWidth: 2.8, hasBackStanchions: false, hasTrainingTargets: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'classic_soccer_ball',
    'corner_pitch_flag',
    'training_agility_cones',
    'stadium_scoreboard_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeStrutBetween,
    makeLatheProfile, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stadium_classic', 'street_turf', 'club_championship'], 'stadium_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const goalWidth = clamp(options.goalWidth, 2.4, 4.2, 3.2);
  const hasBackStanchions = options.hasBackStanchions !== undefined ? Boolean(options.hasBackStanchions) : true;
  const hasTrainingTargets = options.hasTrainingTargets !== undefined ? Boolean(options.hasTrainingTargets) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, goalWidth, hasBackStanchions, hasTrainingTargets, nightMode, scale: scaleVal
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
    stadium_classic:   { frame: '#F2F5F8', trim: '#2F6FD6', steel: '#4A5563', net: '#EEF3F7', rubber: '#2B3038', target: '#FF4B4B', led: '#00E5FF' },
    street_turf:       { frame: '#EAECEF', trim: '#FF8A2B', steel: '#3B424C', net: '#F7F1E1', rubber: '#262A30', target: '#FF9E2C', led: '#FF9E2C' },
    club_championship: { frame: '#FAFBFD', trim: '#C93B4B', steel: '#343C47', net: '#F4F7FA', rubber: '#242830', target: '#E6B84C', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.stadium_classic;
  const trimHex = resolveHex(accentColor, pal.trim);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const w = goalWidth * S;
  const halfW = w * 0.5;
  const goalH = Math.min(2.35, Math.max(1.75, goalWidth * 0.62)) * S;
  const goalDepth = 1.32 * S;
  const topDepth = 0.62 * S;
  const zFront = goalDepth * 0.45;
  const zRear = -goalDepth * 0.55;
  const zTopBack = zFront - topDepth;
  const rPost = 0.056 * S;
  const rBase = 0.036 * S;
  const rArm = 0.032 * S;
  const rCord = 0.0085 * S;
  const rStanchion = 0.028 * S;
  const rTarget = 0.25 * S;
  const rBall = 0.125 * S;
  const shoeH = 0.048 * S;
  const topBackY = goalH - 0.03 * S;

  const L = strictLayout({
    S, w, halfW, goalH, goalDepth, topDepth,
    zFront, zRear, zTopBack,
    rPost, rBase, rArm, rCord, rStanchion, rTarget, rBall, shoeH, topBackY
  });

  const matFrame = makeMat('mat_goal_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.34, metalness: 0.16, hdrMetalness: 0.38
  });
  const matTrim = makeMat('mat_goal_trim', 'secondary_trim', {
    color: trimHex, roughness: 0.40, metalness: 0.12, hdrMetalness: 0.28
  });
  const matSteel = makeMat('mat_goal_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matNet = makeMat('mat_goal_net', 'cloth_accent', {
    color: pal.net, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matRubber = makeMat('mat_goal_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matTarget = makeMat('mat_goal_target', 'cloth_accent', {
    color: pal.target, roughness: 0.52, metalness: 0.05
  });
  const matGlass = makeMat('mat_goal_cam_lens', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.22, transparent: true, opacity: 0.78, depthWrite: false
  });
  const matLed = makeMat('mat_goal_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.12,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stadium_classic;
    const tHex = rHex(applied.accentColor, p.trim);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_goal_frame) matByName.mat_goal_frame.color.set(p.frame);
    if (matByName.mat_goal_trim) matByName.mat_goal_trim.color.set(tHex);
    if (matByName.mat_goal_steel) matByName.mat_goal_steel.color.set(p.steel);
    if (matByName.mat_goal_net) matByName.mat_goal_net.color.set(p.net);
    if (matByName.mat_goal_rubber) matByName.mat_goal_rubber.color.set(p.rubber);
    if (matByName.mat_goal_target) matByName.mat_goal_target.color.set(p.target);
    if (matByName.mat_goal_led) {
      matByName.mat_goal_led.color.set(lHex);
      setDayEmissive(matByName.mat_goal_led, lHex, 0.12);
      setNightEmissive(matByName.mat_goal_led, lHex, 1.45);
    }
  });

  // 1. Primary U-shaped front goalposts & crossbar with smooth rounded elbows
  const elbowR = 0.12 * S;
  const frontFramePts = [
    [-L.halfW, L.shoeH * 0.5, L.zFront],
    [-L.halfW, L.goalH - elbowR, L.zFront],
    [-L.halfW + elbowR * 0.28, L.goalH - elbowR * 0.28, L.zFront],
    [-L.halfW + elbowR, L.goalH, L.zFront],
    [L.halfW - elbowR, L.goalH, L.zFront],
    [L.halfW - elbowR * 0.28, L.goalH - elbowR * 0.28, L.zFront],
    [L.halfW, L.goalH - elbowR, L.zFront],
    [L.halfW, L.shoeH * 0.5, L.zFront]
  ];
  const frontFrameGeo = makeTaperedTube(frontFramePts, L.rPost, 36, 12, { capEnds: true });
  const frontFrameMesh = markNamedPart(makeMesh('goal_front_frame', frontFrameGeo, matFrame));
  animGroup.add(frontFrameMesh);
  frontFrameGeo.dispose();

  // 2. Ground U-frame resting cleanly at y = L.rBase
  const cornerR = 0.14 * S;
  const groundFramePts = [
    [-L.halfW, L.rBase, L.zFront - L.rPost * 0.4],
    [-L.halfW, L.rBase, L.zRear + cornerR],
    [-L.halfW + cornerR * 0.28, L.rBase, L.zRear + cornerR * 0.28],
    [-L.halfW + cornerR, L.rBase, L.zRear],
    [L.halfW - cornerR, L.rBase, L.zRear],
    [L.halfW - cornerR * 0.28, L.rBase, L.zRear + cornerR * 0.28],
    [L.halfW, L.rBase, L.zRear + cornerR],
    [L.halfW, L.rBase, L.zFront - L.rPost * 0.4]
  ];
  const groundFrameGeo = makeTaperedTube(groundFramePts, L.rBase, 32, 10, { capEnds: true });
  const groundFrameMesh = markNamedPart(makeMesh('goal_ground_frame', groundFrameGeo, matSteel));
  animGroup.add(groundFrameMesh);
  groundFrameGeo.dispose();

  // 3. Swept European D-shaped side support arms & rear top net bar
  for (const [sideIdx, sx] of [[-1, -1], [1, 1]]) {
    const tag = sx < 0 ? 'r' : 'l';
    const xPos = sx * L.halfW;
    const sideArmPts = [
      [xPos, L.goalH - 0.02 * S, L.zFront - L.rPost * 0.3],
      [xPos, L.topBackY + 0.01 * S, L.zFront - L.topDepth * 0.55],
      [xPos, L.topBackY, L.zTopBack],
      [xPos, L.goalH * 0.54, (L.zTopBack + L.zRear) * 0.5 - 0.05 * S],
      [xPos, L.rBase + 0.01 * S, L.zRear + 0.02 * S]
    ];
    const sideArmGeo = makeTaperedTube(sideArmPts, L.rArm, 20, 10, { capEnds: true });
    const sideArmMesh = markNamedPart(makeMesh(`goal_side_arm_${tag}`, sideArmGeo, matSteel));
    animGroup.add(sideArmMesh);
    sideArmGeo.dispose();

    // Diagonal internal brace strut
    const brace = makeStrutBetween(
      `goal_side_brace_${tag}`,
      [xPos, L.rBase, L.zFront - L.goalDepth * 0.46],
      [xPos, L.goalH * 0.54, (L.zTopBack + L.zRear) * 0.5 - 0.04 * S],
      0.018 * S, matSteel, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
    void brace;
    void sideIdx;
  }

  const rearTopBarGeo = makeTaperedTube(
    [[-L.halfW, L.topBackY, L.zTopBack], [L.halfW, L.topBackY, L.zTopBack]],
    L.rArm * 0.92, 12, 8, { capEnds: true }
  );
  const rearTopBar = markNamedPart(makeMesh('goal_rear_top_bar', rearTopBarGeo, matSteel));
  animGroup.add(rearTopBar);
  rearTopBarGeo.dispose();

  // 4. Secondary structural hardware: base shoes, elbow gussets, anchor bolts, rear counterweights
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.shoeH, 0.24 * S, 0.012 * S, 2, roleProfile.smoothness));
  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 6);
  const elbowBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, L.rPost * 2.25, 0.018 * S, 2, 2.4));

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'r' : 'l';
    const xPos = sx * L.halfW;

    const shoe = markNamedPart(makeMesh(`goal_post_shoe_${tag}`, shoeGeo, matSteel));
    shoe.position.set(xPos, L.shoeH * 0.5, L.zFront - 0.01 * S);
    animGroup.add(shoe);

    for (const bx of [-0.062 * S, 0.062 * S]) {
      for (const bz of [-0.075 * S, 0.075 * S]) {
        const bolt = makeMesh(`goal_shoe_bolt_${tag}_${bx > 0 ? 'o' : 'i'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
        bolt.position.set(xPos + bx, L.shoeH + 0.005 * S, L.zFront - 0.01 * S + bz);
        animGroup.add(bolt);
      }
    }

    const elbowBand = markNamedPart(makeMesh(`goal_elbow_gusset_${tag}`, elbowBandGeo, matTrim));
    elbowBand.position.set(xPos - sx * 0.03 * S, L.goalH - 0.03 * S, L.zFront);
    animGroup.add(elbowBand);

    // Lower side accent collar + sponsor plaque on outer side of ground rail
    const plaqueW = 0.52 * S;
    const plaqueH = 0.16 * S;
    const plaqueD = 0.026 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueD, plaqueH, plaqueW, 0.008 * S, 1, 2.5));
    const plaque = markNamedPart(makeMesh(`goal_sponsor_plaque_${tag}`, plaqueGeo, matTrim));
    plaque.position.set(xPos + sx * (L.rBase + plaqueD * 0.42), L.rBase + plaqueH * 0.42, (L.zFront + L.zRear) * 0.5 + 0.08 * S);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal(`mat_goal_sponsor_decal_${tag}`, (ctx2d, cw, ch) => {
      ctx2d.fillStyle = '#1E242D';
      ctx2d.fillRect(0, 0, cw, ch);
      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, cw - 20, ch - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PRO LEAGUE', cw * 0.5, ch * 0.5, cw - 48);
    }, { width: 256, height: 96, roughness: 0.36, metalness: 0.12 });

    mountSurfaceDecal(`goal_sponsor_graphic_${tag}`, plaque, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.78], {
      face: sx > 0 ? '+x' : '-x',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  shoeGeo.dispose();
  boltGeo.dispose();
  elbowBandGeo.dispose();

  // Weighted rubber counterweight blocks straddling rear ground bar
  const weightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.11 * S, 0.18 * S, 0.018 * S, 2, 2.3));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.122 * S, 0.194 * S, 0.006 * S, 1, 2.5));
  const weightOffsets = [-L.halfW * 0.58, 0, L.halfW * 0.58];
  for (const [wIdx, wx] of weightOffsets.entries()) {
    const wt = markNamedPart(makeMesh(`goal_counterweight_${wIdx + 1}`, weightGeo, matRubber));
    wt.position.set(wx, 0.055 * S, L.zRear);
    animGroup.add(wt);

    const strap = makeMesh(`goal_counterweight_strap_${wIdx + 1}`, strapGeo, matTrim);
    strap.position.set(wx, 0.056 * S, L.zRear);
    animGroup.add(strap);
  }
  weightGeo.dispose();
  strapGeo.dispose();

  // 5. Real 3D Catenary-Draped Soccer Net (zero alpha glitches, offset X/Y weave for zero Z-fighting)
  const netCols = Math.max(8, Math.round(goalWidth * 3.0));
  const backRows = 7;
  const roofRows = 3;
  const sideCols = 4;
  const weaveStep = 0.007 * S;

  // Perimeter net-clip collars along crossbar & posts
  const clipGeo = new THREE.TorusGeometry(L.rPost * 1.04, 0.009 * S, 6, 12);
  for (let i = 1; i < netCols; i++) {
    const u = i / netCols;
    const cx = -L.halfW + u * L.w;
    const clip = makeMesh(`goal_top_clip_${i}`, clipGeo, matTrim);
    clip.rotation.y = Math.PI * 0.5;
    clip.position.set(cx, L.goalH, L.zFront);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // Back & Roof longitudinal cords (continuous catenary drape from crossbar -> rear top bar -> rear ground bar)
  for (let i = 1; i < netCols; i++) {
    const u = i / netCols;
    const x = -L.halfW + u * L.w;
    const midSagRoof = 0.025 * S * Math.sin(u * Math.PI);
    const midSagBack = 0.055 * S * Math.sin(u * Math.PI);
    const pts = [
      [x, L.goalH - L.rPost * 0.5, L.zFront - L.rPost * 0.5],
      [x, L.topBackY - midSagRoof, (L.zFront + L.zTopBack) * 0.5],
      [x, L.topBackY - 0.01 * S, L.zTopBack],
      [x, L.goalH * 0.52, (L.zTopBack + L.zRear) * 0.5 - midSagBack],
      [x, L.rBase + 0.01 * S, L.zRear + 0.01 * S]
    ];
    const cordGeo = makeTaperedTube(pts, L.rCord, 12, 4, { capEnds: false });
    animGroup.add(makeMesh(`goal_net_spine_${i}`, cordGeo, matNet));
    cordGeo.dispose();
  }

  // Roof transverse cords (offset +weaveStep in Y so zero coplanar overlap)
  for (let r = 1; r <= roofRows; r++) {
    const v = r / (roofRows + 1);
    const z = L.zFront - L.rPost * 0.4 + v * (L.zTopBack - (L.zFront - L.rPost * 0.4));
    const yBase = L.goalH - L.rPost * 0.4 + v * (L.topBackY - (L.goalH - L.rPost * 0.4)) + weaveStep;
    const pts = [
      [-L.halfW + L.rArm * 0.4, yBase, z],
      [0, yBase - 0.022 * S, z],
      [L.halfW - L.rArm * 0.4, yBase, z]
    ];
    const cordGeo = makeTaperedTube(pts, L.rCord * 0.92, 8, 4, { capEnds: false });
    animGroup.add(makeMesh(`goal_net_roof_row_${r}`, cordGeo, matNet));
    cordGeo.dispose();
  }

  // Back horizontal cords (offset -weaveStep in Z so zero coplanar overlap)
  for (let r = 1; r <= backRows; r++) {
    const v = r / (backRows + 1);
    const y = L.rBase + 0.02 * S + v * (L.topBackY - L.rBase - 0.03 * S);
    const zLine = L.zRear + v * (L.zTopBack - L.zRear) - weaveStep;
    const bellySag = 0.052 * S * Math.sin(v * Math.PI);
    const pts = [
      [-L.halfW + L.rArm * 0.3, y, zLine],
      [0, y, zLine - bellySag],
      [L.halfW - L.rArm * 0.3, y, zLine]
    ];
    const cordGeo = makeTaperedTube(pts, L.rCord * 0.92, 8, 4, { capEnds: false });
    animGroup.add(makeMesh(`goal_net_back_row_${r}`, cordGeo, matNet));
    cordGeo.dispose();
  }

  // Left & Right trapezoidal side nets
  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'r' : 'l';
    const xBase = sx * L.halfW;

    // Vertical-sloped side cords
    for (let c = 1; c <= sideCols; c++) {
      const u = c / (sideCols + 1);
      const zTop = L.zFront - L.rPost * 0.4 + u * (L.zTopBack - (L.zFront - L.rPost * 0.4));
      const zBot = L.zFront - L.rPost * 0.4 + u * (L.zRear - (L.zFront - L.rPost * 0.4));
      const yTop = L.goalH - L.rPost * 0.4 + u * (L.topBackY - (L.goalH - L.rPost * 0.4));
      makeStrutBetween(
        `goal_net_side_v_${tag}_${c}`,
        [xBase, yTop, zTop],
        [xBase, L.rBase, zBot],
        L.rCord * 0.9, matNet, { embed: 0.008 * S, radialSeg: 4, parent: animGroup }
      );
    }

    // Horizontal side cords (offset outward by sx * weaveStep to prevent Z-fighting)
    for (let r = 1; r <= backRows; r++) {
      const v = r / (backRows + 1);
      const y = L.rBase + 0.02 * S + v * (L.topBackY - L.rBase - 0.03 * S);
      const zBackEdge = L.zRear + v * (L.zTopBack - L.zRear);
      makeStrutBetween(
        `goal_net_side_h_${tag}_${r}`,
        [xBase + sx * weaveStep, y, L.zFront - L.rPost * 0.5],
        [xBase + sx * weaveStep, y, zBackEdge],
        L.rCord * 0.88, matNet, { embed: 0.008 * S, radialSeg: 4, parent: animGroup }
      );
    }
  }

  // 6. Goal-line LED indicator strips under crossbar corners (localized nightMode accent)
  const ledStripGeo = makeRoundedBox(0.28 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'r' : 'l';
    const ledStrip = makeMesh(`goal_led_strip_${tag}`, ledStripGeo, matLed, false);
    ledStrip.position.set(sx * (L.halfW - 0.34 * S), L.goalH - L.rPost - 0.004 * S, L.zFront - 0.008 * S);
    animGroup.add(ledStrip);
  }
  ledStripGeo.dispose();

  // 7. Structure Knob A: Pro Stadium Rear Tension Stanchions + Asymmetric Broadcast Goal-Cam
  if (hasBackStanchions) {
    const stBaseGeo = makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.088 * S, 0.06 * S], [0.052 * S, 0.10 * S], [0, 0.10 * S]
    ], 12);
    const beaconGeo = new THREE.SphereGeometry(0.030 * S, 10, 8);

    for (const sx of [-1, 1]) {
      const tag = sx < 0 ? 'r' : 'l';
      const stX = sx * (L.halfW + 0.18 * S);
      const stZ = L.zRear - 0.14 * S;
      const stTopY = L.goalH + 0.18 * S;

      const stBase = markNamedPart(makeMesh(`goal_stanchion_base_${tag}`, stBaseGeo, matRubber));
      stBase.position.set(stX, 0, stZ);
      animGroup.add(stBase);

      const stPts = [
        [stX, 0.06 * S, stZ],
        [stX, L.goalH * 0.65, stZ - 0.04 * S],
        [stX - sx * 0.04 * S, stTopY, stZ + 0.12 * S]
      ];
      const stPoleGeo = makeTaperedTube(stPts, [L.rStanchion, L.rStanchion * 0.85, L.rStanchion * 0.72], 14, 8, { capEnds: true });
      const stPole = markNamedPart(makeMesh(`goal_stanchion_pole_${tag}`, stPoleGeo, matSteel));
      animGroup.add(stPole);
      stPoleGeo.dispose();

      // Anchor tie-bar connecting stanchion base to rear ground rail
      makeStrutBetween(
        `goal_stanchion_tie_${tag}`,
        [stX, 0.042 * S, stZ],
        [sx * (L.halfW - 0.08 * S), L.rBase, L.zRear],
        0.016 * S, matSteel, { embed: 0.016 * S, radialSeg: 6, parent: animGroup }
      );

      // Overhead tension cable lifting the rear top net corner
      makeStrutBetween(
        `goal_tension_cable_${tag}`,
        [stX - sx * 0.04 * S, stTopY - 0.02 * S, stZ + 0.12 * S],
        [sx * L.halfW, L.topBackY, L.zTopBack],
        0.007 * S, matTrim, { embed: 0.012 * S, radialSeg: 5, parent: animGroup }
      );

      // Top status beacon cap
      const beacon = makeMesh(`goal_stanchion_beacon_${tag}`, beaconGeo, matLed, false);
      beacon.position.set(stX - sx * 0.04 * S, stTopY + 0.016 * S, stZ + 0.12 * S);
      animGroup.add(beacon);
    }

    // Asymmetric hero focal detail: Broadcast Goal-Cam Pod on right rear stanchion
    const camX = -(L.halfW + 0.18 * S);
    const camY = L.goalH * 0.76;
    const camZ = L.zRear - 0.14 * S;
    const camBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.15 * S, 0.016 * S, 2, 2.4));
    const camBody = markNamedPart(makeMesh('goal_broadcast_cam', camBodyGeo, matRubber));
    camBody.position.set(camX + 0.08 * S, camY, camZ + 0.06 * S);
    camBody.rotation.y = 0.32;
    animGroup.add(camBody);
    camBodyGeo.dispose();

    makeStrutBetween(
      'goal_cam_mount_arm',
      [camX, camY, camZ - 0.03 * S],
      [camX + 0.07 * S, camY, camZ + 0.04 * S],
      0.015 * S, matSteel, { embed: 0.016 * S, radialSeg: 6, parent: animGroup }
    );

    const lensRimGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.036 * S, 0.034 * S], [0.028 * S, 0.038 * S], [0, 0.038 * S]
    ], 12);
    const lensRim = makeMesh('goal_cam_lens_rim', lensRimGeo, matSteel);
    lensRim.rotation.x = Math.PI * 0.5;
    lensRim.position.set(0, 0, 0.068 * S);
    camBody.add(lensRim);
    lensRimGeo.dispose();

    const lensGlass = makeMesh('goal_cam_lens_glass', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlass, false);
    lensGlass.scale.set(1, 1, 0.35);
    lensGlass.position.set(0, 0, 0.098 * S);
    camBody.add(lensGlass);

    stBaseGeo.dispose();
    beaconGeo.dispose();
  }

  // 8. Structure Knob B: Top-Corner Training Target Rings + Stylized Practice Soccer Ball
  if (hasTrainingTargets) {
    const ringGeo = new THREE.TorusGeometry(L.rTarget, 0.022 * S, 10, 24);
    const innerGlowGeo = new THREE.TorusGeometry(L.rTarget * 0.84, 0.008 * S, 6, 20);

    for (const sx of [-1, 1]) {
      const tag = sx < 0 ? 'r' : 'l';
      const tx = sx * (L.halfW - L.rTarget - 0.14 * S);
      const ty = L.goalH - L.rTarget - 0.14 * S;
      const tz = L.zFront - 0.02 * S;

      const targetRing = markNamedPart(makeMesh(`goal_target_ring_${tag}`, ringGeo, matTarget));
      targetRing.position.set(tx, ty, tz);
      animGroup.add(targetRing);

      const targetGlow = makeMesh(`goal_target_led_${tag}`, innerGlowGeo, matLed, false);
      targetGlow.position.set(tx, ty, tz + 0.006 * S);
      animGroup.add(targetGlow);

      // Top & side nylon attachment straps anchoring target ring to crossbar and post
      makeStrutBetween(
        `goal_target_strap_top_${tag}`,
        [tx, ty + L.rTarget - 0.01 * S, tz],
        [tx, L.goalH, L.zFront],
        0.010 * S, matRubber, { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
      );
      makeStrutBetween(
        `goal_target_strap_side_${tag}`,
        [tx + sx * (L.rTarget - 0.01 * S), ty, tz],
        [sx * L.halfW, ty, L.zFront],
        0.010 * S, matRubber, { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
      );
    }
    ringGeo.dispose();
    innerGlowGeo.dispose();

    // Stylized practice soccer ball resting cleanly on turf in front of goal line
    const ballX = -L.halfW * 0.24;
    const ballZ = L.zFront + 0.34 * S;
    const ballGeo = makeSmoothBlob(L.rBall, { wSeg: 16, hSeg: 12, amp: 0.004, freq: 2.0, seed: 11 });
    const ballMesh = markNamedPart(makeMesh('goal_practice_ball', ballGeo, matFrame));
    ballMesh.position.set(ballX, L.rBall, ballZ);
    animGroup.add(ballMesh);
    ballGeo.dispose();

    const patchGeo = new THREE.CylinderGeometry(L.rBall * 0.34, L.rBall * 0.38, 0.014 * S, 5);
    const patchDirs = [
      [0, 1, 0], [0.89, 0.45, 0], [-0.89, 0.45, 0], [0, 0.45, 0.89], [0, 0.45, -0.89], [0.55, -0.5, 0.65]
    ];
    for (const [pIdx, dir] of patchDirs.entries()) {
      const vDir = new THREE.Vector3(dir[0], dir[1], dir[2]).normalize();
      const patch = makeMesh(`goal_ball_patch_${pIdx + 1}`, patchGeo, matRubber, false);
      patch.position.copy(vDir).multiplyScalar(L.rBall * 0.94);
      patch.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vDir);
      ballMesh.add(patch);
    }
    patchGeo.dispose();
  }

  // 9. Sockets & Hollow-Mouth Analytical Physics Colliders
  addSocket('front_entry', animGroup, [0, 0, L.zFront], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_impact']
  });
  addSocket('interior_socket', animGroup, [0, L.goalH * 0.45, (L.zFront + L.zRear) * 0.5], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status', 'projectile']
  });
  addSocket('top_stack', animGroup, [0, L.goalH + L.rPost, L.zFront], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  const sideWallThick = 0.08 * S;
  addCollider({
    name: 'col_goal_side_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.halfW, L.goalH * 0.5, (L.zFront + L.zRear) * 0.5],
    halfExtents: [sideWallThick, L.goalH * 0.5, L.goalDepth * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_goal_side_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.halfW, L.goalH * 0.5, (L.zFront + L.zRear) * 0.5],
    halfExtents: [sideWallThick, L.goalH * 0.5, L.goalDepth * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_goal_roof',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.goalH, (L.zFront + L.zTopBack) * 0.5],
    halfExtents: [L.halfW + L.rPost, 0.07 * S, L.topDepth * 0.52],
    layer: 'prop'
  });

  const backSlopeDz = L.zTopBack - L.zRear;
  const backSlopeDy = L.topBackY - L.rBase;
  const backSlopeLen = Math.hypot(backSlopeDz, backSlopeDy);
  const backSlopePitch = Math.atan2(backSlopeDz, backSlopeDy);
  addCollider({
    name: 'col_goal_back_net',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.topBackY + L.rBase) * 0.5, (L.zTopBack + L.zRear) * 0.5],
    halfExtents: [L.halfW + L.rArm, backSlopeLen * 0.5, 0.06 * S],
    rot: [backSlopePitch, 0, 0],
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
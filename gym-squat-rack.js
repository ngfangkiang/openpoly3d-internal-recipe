// Asset: gym_squat_rack | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Industrial heavy-duty 4-post power squat rack with Olympic barbell, safeties, pull-up bar, and optional rear plate storage.
// Archetype: ergonomic_furniture | RigClass: hinge_mechanism (prismatic_slide barbell lift)

export const meta = {
  id: 'gym_squat_rack',
  name: 'Gym Power Squat Rack',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gym_equipment', 'articulated_barbell', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'squat_rack', 'power_cage', 'barbell', 'weights', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Center oak lifting platform bay for placing a flat or incline weight bench',
    tabletop_center: 'Center grip zone of the articulated Olympic barbell',
    top_stack: 'Top center of the overhead cage frame for mounting gym signage or ring straps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_crimson',
      options: ['pro_crimson', 'stealth_obsidian', 'olympic_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.18,
      min: 1.95,
      max: 2.40,
      step: 0.05
    },
    hasPlateStorage: {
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
      label: 'Pro Crimson Power Cage',
      values: { colorway: 'pro_crimson', accentColor: '', rackHeight: 2.18, hasPlateStorage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Home Rack',
      values: { colorway: 'stealth_obsidian', accentColor: '', rackHeight: 1.95, hasPlateStorage: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Competition Tall Cage',
      values: { colorway: 'olympic_cobalt', accentColor: '', rackHeight: 2.40, hasPlateStorage: true, openAmount: 0.7, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Late Night Lift Session',
      values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', rackHeight: 2.25, hasPlateStorage: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Bare Cage',
      values: { colorway: 'pro_crimson', accentColor: '#FF9E2C', rackHeight: 2.10, hasPlateStorage: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'adjustable_weight_bench',
    'dumbbell_storage_rack',
    'olympic_kettlebell_set',
    'gym_rowing_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_crimson', 'stealth_obsidian', 'olympic_cobalt'], 'pro_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackHeight = clamp(options.rackHeight, 1.95, 2.40, 2.18);
  const hasPlateStorage = options.hasPlateStorage !== undefined ? Boolean(options.hasPlateStorage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackHeight, hasPlateStorage, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    pro_crimson:      { frame: '#262B33', accent: '#C93B4B', wood: '#B48452', rubber: '#1E2126', plateA: '#C93B4B', plateB: '#2F6FD6', glow: '#FF9E2C' },
    stealth_obsidian: { frame: '#1F232A', accent: '#D4A24C', wood: '#8C6239', rubber: '#181A1E', plateA: '#3A414A', plateB: '#525964', glow: '#00E5FF' },
    olympic_cobalt:   { frame: '#29303B', accent: '#2F6FD6', wood: '#C89B66', rubber: '#1F2329', plateA: '#2F6FD6', plateB: '#3B8C5A', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const postW = 0.078 * S;
  const rackW = 1.24 * S;
  const rackD = 1.14 * S;
  const rackH = rackHeight * S;
  const halfW = rackW * 0.5;
  const halfD = rackD * 0.5;
  const platformH = 0.030 * S;
  const deckH = 0.012 * S;
  const platformTopY = platformH + deckH - 0.004 * S;
  const baseRailH = 0.072 * S;
  const baseRailY = platformH + baseRailH * 0.5 - 0.004 * S;
  const safetyY = 0.80 * S;
  const jcupY = 1.34 * S;
  const rBar = 0.016 * S;
  const rSleeve = 0.027 * S;
  const barZ = halfD + postW * 0.5 + 0.068 * S;
  const barRestY = jcupY + 0.022 * S;
  const barStroke = 0.34 * S;
  const barLen = 2.16 * S;
  const rPlate20 = 0.225 * S;
  const rPlate10 = 0.175 * S;
  const rHorn = 0.023 * S;
  const rGrip = 0.018 * S;

  const L = strictLayout({
    S, postW, rackW, rackD, rackH, halfW, halfD,
    platformW: rackW + 0.50 * S, platformD: rackD + 0.52 * S,
    platformH, deckH, platformTopY, baseRailH, baseRailY,
    safetyY, jcupY, rBar, rSleeve, barZ, barRestY, barStroke, barLen,
    rPlate20, rPlate10, rHorn, rGrip, hasPlateStorage
  });

  const smooth = roleProfile.smoothness || 2.55;
  const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82,
    microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matAccent = makeMat('mat_rack_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.34, metalness: 0.36, hdrMetalness: 0.68
  });
  const matChrome = makeMat('mat_rack_chrome', 'metal_hardware', {
    color: '#C2CDD8', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_rack_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02
  });
  const matPlateA = makeMat('mat_rack_plate_a', 'cloth_accent', {
    color: pal.plateA, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
  });
  const matPlateB = makeMat('mat_rack_plate_b', 'secondary_trim', {
    color: pal.plateB, roughness: 0.76, metalness: 0.04, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matTimerDecal = makeCanvasDecal('mat_rack_timer_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E1218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('00:45  5x5', w * 0.5, h * 0.44, w - 28);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('REST TIMER // POWER BAY', w * 0.5, h * 0.78, w - 28);
  }, {
    width: 256, height: 96, transparent: false, roughness: 0.18, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matScaleDecal = makeCanvasDecal('mat_rack_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#151920';
    for (let i = 0; i < 12; i++) {
      const cy = 14 + i * 20;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, cy, 5, 0, Math.PI * 2);
      ctx2d.fill();
      if (i % 2 === 0) {
        ctx2d.fillStyle = '#D8E0E8';
        ctx2d.font = 'bold 11px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(String(24 - i * 2), w * 0.66, cy, w * 0.30);
        ctx2d.fillStyle = '#151920';
      }
    }
  }, { width: 64, height: 256, roughness: 0.45, metalness: 0.20 });

  const matRearBadgeDecal = makeCanvasDecal('mat_rack_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C2CDD8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#EEF4FA';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEAVY DUTY 450 KG', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_crimson;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_accent) matByName.mat_rack_accent.color.set(p.accent);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_plate_a) matByName.mat_rack_plate_a.color.set(p.plateA);
    if (matByName.mat_rack_plate_b) matByName.mat_rack_plate_b.color.set(p.plateB);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(g);
      setDayEmissive(matByName.mat_rack_glow, g, 0.20);
      setNightEmissive(matByName.mat_rack_glow, g, 1.45);
    }
    if (matByName.mat_rack_timer_decal) {
      setDayEmissive(matByName.mat_rack_timer_decal, g, 0.22);
      setNightEmissive(matByName.mat_rack_timer_decal, g, 1.25);
    }
  });

  // 1. Primary Base Platform (Rubber Mat + Oak Lifting Deck)
  const rubberMat = markNamedPart(makeMesh(
    'rack_rubber_platform',
    makeRoundedBox(L.platformW, L.platformH, L.platformD, 0.010 * S, 2, smooth),
    matRubber
  ));
  rubberMat.position.set(0, L.platformH * 0.5, 0);
  animGroup.add(rubberMat);

  const oakDeck = markNamedPart(makeMesh(
    'rack_oak_deck',
    makeRoundedBox(L.rackW * 0.76, L.deckH, L.rackD + 0.34 * S, 0.005 * S, 1, 2.6),
    matWood
  ));
  oakDeck.position.set(0, L.platformH + L.deckH * 0.5 - 0.004 * S, 0);
  animGroup.add(oakDeck);

  // 2. Lower Base Rails, Rear Cross-Brace & 4 Heavy Uprights
  const baseRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.010 * S, L.baseRailH, L.rackD + 0.28 * S, 0.012 * S, 2, smooth));
  const footPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.016 * S, 0.145 * S, 0.006 * S, 1, smooth));
  const postH = L.rackH - L.platformH - L.baseRailH * 0.45;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.012 * S, 2, smooth));
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.022 * S, 6);
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.010 * S, 0.018 * S, L.postW + 0.010 * S, 0.006 * S, 1, smooth));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.16 * S, 0], [0, -0.16 * S]],
    0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));

  const leftColTargets = [];
  const rightColTargets = [];

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const px = sx * L.halfW;
    const colBucket = sx > 0 ? leftColTargets : rightColTargets;

    const rail = markNamedPart(makeMesh(`rack_base_rail_${sTag}`, baseRailGeo, matFrame));
    rail.position.set(px, L.baseRailY, 0);
    animGroup.add(rail);
    colBucket.push(rail);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const pz = sz * L.halfD;

      const foot = makeMesh(`rack_footplate_${sTag}_${zTag}`, footPlateGeo, matAccent);
      foot.position.set(px, L.platformH + 0.004 * S, pz);
      animGroup.add(foot);

      const post = markNamedPart(makeMesh(`rack_upright_${sTag}_${zTag}`, postGeo, matFrame));
      post.position.set(px, L.platformH + L.baseRailH * 0.45 + postH * 0.5, pz);
      animGroup.add(post);
      colBucket.push(post);

      const cap = makeMesh(`rack_top_cap_${sTag}_${zTag}`, topCapGeo, matRubber);
      cap.position.set(px, L.rackH + 0.004 * S, pz);
      animGroup.add(cap);

      const bolt = makeMesh(`rack_base_bolt_${sTag}_${zTag}`, boltGeo, matChrome);
      bolt.position.set(px + sx * 0.052 * S, L.platformH + 0.016 * S, pz + sz * 0.052 * S);
      animGroup.add(bolt);

      if (sz > 0) {
        mountSurfaceDecal(`rack_scale_${sTag}`, post, matScaleDecal, [L.postW * 0.62, postH * 0.68], {
          face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.004 * S, parent: animGroup
        });
      }
    }

    // Upper Side Tie-Beam & Bolted Gussets
    const sideTopBeam = markNamedPart(makeMesh(
      `rack_top_beam_${sTag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.postW - 0.012 * S, 0.072 * S, L.rackD - L.postW + 0.024 * S, 0.010 * S, 2, smooth)),
      matFrame
    ));
    sideTopBeam.position.set(px, L.rackH - 0.068 * S, 0);
    animGroup.add(sideTopBeam);

    const gussetF = makeMesh(`rack_gusset_${sTag}_f`, gussetGeo, matAccent);
    gussetF.rotation.y = Math.PI;
    gussetF.position.set(px, L.rackH - 0.098 * S, L.halfD - L.postW * 0.45);
    const gussetB = makeMesh(`rack_gusset_${sTag}_b`, gussetGeo, matAccent);
    gussetB.position.set(px, L.rackH - 0.098 * S, -L.halfD + L.postW * 0.45);
    animGroup.add(gussetF, gussetB);

    // Side Accent LED Indicator Strip (<= 10% emissive accent)
    const ledStrip = makeMesh(`rack_side_led_${sTag}`, makeRoundedBox(0.012 * S, 0.016 * S, L.rackD * 0.42, 0.004 * S, 1, 2.5), matGlow, false);
    ledStrip.position.set(px + sx * (L.postW * 0.5 - 0.002 * S), L.rackH - 0.068 * S, 0);
    animGroup.add(ledStrip);

    // Horizontal Safety Spotter Arm (between front and rear uprights)
    const safetyBar = markNamedPart(makeMesh(
      `rack_safety_arm_${sTag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, L.rackD - L.postW + 0.024 * S, 0.010 * S, 2, smooth)),
      matAccent
    ));
    safetyBar.position.set(px, L.safetyY, 0);
    const safetyPad = makeMesh(
      `rack_safety_pad_${sTag}`,
      makeRoundedBox(0.048 * S, 0.012 * S, L.rackD - L.postW - 0.08 * S, 0.004 * S, 1, 2.6),
      matRubber
    );
    safetyPad.position.set(px, L.safetyY + 0.030 * S, 0);
    animGroup.add(safetyBar, safetyPad);

    // Heavy-Duty J-Cup on Front Upright
    const jcupBack = markNamedPart(makeMesh(
      `rack_jcup_${sTag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.14 * S, L.postW + 0.024 * S, 0.010 * S, 1, smooth)),
      matAccent
    ));
    jcupBack.position.set(px, L.jcupY, L.halfD);
    const jcupCradle = makeMesh(
      `rack_jcup_cradle_${sTag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.014 * S, 0.028 * S, 0.115 * S, 0.007 * S, 1, smooth)),
      matAccent
    );
    jcupCradle.position.set(px, L.jcupY - 0.018 * S, L.halfD + L.postW * 0.5 + 0.048 * S);
    const jcupLip = makeMesh(
      `rack_jcup_lip_${sTag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.014 * S, 0.068 * S, 0.024 * S, 0.006 * S, 1, smooth)),
      matRubber
    );
    jcupLip.position.set(px, L.jcupY + 0.012 * S, L.halfD + L.postW * 0.5 + 0.098 * S);
    const jcupLiner = makeMesh(
      `rack_jcup_liner_${sTag}`,
      makeRoundedBox(L.postW + 0.006 * S, 0.012 * S, 0.072 * S, 0.004 * S, 1, 2.5),
      matRubber
    );
    jcupLiner.position.set(px, L.jcupY - 0.002 * S, L.barZ - 0.004 * S);
    animGroup.add(jcupBack, jcupCradle, jcupLip, jcupLiner);
  }
  baseRailGeo.dispose(); footPlateGeo.dispose(); postGeo.dispose(); boltGeo.dispose(); topCapGeo.dispose(); gussetGeo.dispose();

  // 3. Rear Lower & Upper Cross-Braces + Rear Branded Gusset Plate (Back 3/4 polish)
  const rearLowBrace = markNamedPart(makeMesh(
    'rack_rear_low_brace',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - L.postW + 0.024 * S, 0.064 * S, L.postW - 0.016 * S, 0.010 * S, 2, smooth)),
    matFrame
  ));
  rearLowBrace.position.set(0, L.baseRailY + 0.010 * S, -L.halfD);

  const rearTopBrace = markNamedPart(makeMesh(
    'rack_rear_top_brace',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - L.postW + 0.024 * S, 0.088 * S, L.postW - 0.014 * S, 0.010 * S, 2, smooth)),
    matFrame
  ));
  rearTopBrace.position.set(0, L.rackH - 0.076 * S, -L.halfD);

  const rearHeaderPlate = makeMesh(
    'rack_rear_nameplate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rackW * 0.56, 0.125 * S, 0.022 * S, 0.006 * S, 1, smooth)),
    matAccent
  );
  rearHeaderPlate.position.set(0, L.rackH - 0.155 * S, -L.halfD);
  animGroup.add(rearLowBrace, rearTopBrace, rearHeaderPlate);

  mountSurfaceDecal('rack_rear_badge_decal', rearHeaderPlate, matRearBadgeDecal, [L.rackW * 0.46, 0.086 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Front Multi-Grip Pull-Up Crossbar & Digital Timer Console
  const pullupBarGeo = makeLatheProfile([
    [0, -L.halfW], [L.rGrip, -L.halfW], [L.rGrip, L.halfW], [0, L.halfW]
  ], 12);
  const pullupBar = markNamedPart(makeMesh('rack_pullup_bar', pullupBarGeo, matChrome));
  pullupBar.rotation.z = -Math.PI * 0.5;
  pullupBar.position.set(0, L.rackH - 0.068 * S, L.halfD);
  animGroup.add(pullupBar);
  pullupBarGeo.dispose();

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `rack_neutral_grip_${sTag}`,
      [sx * 0.28 * S, L.rackH - 0.068 * S, L.halfD],
      [sx * 0.30 * S, L.rackH - 0.048 * S, L.halfD + 0.16 * S],
      L.rGrip * 0.95, matRubber, { parent: animGroup, embed: 0.012 * S }
    );
  }

  const timerFrame = markNamedPart(makeMesh(
    'rack_timer_console',
    makeRecessedPanel(0.36 * S, 0.135 * S, 0.062 * S, 0.018 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' }),
    matFrame
  ));
  timerFrame.position.set(0, L.rackH + 0.028 * S, L.halfD + 0.010 * S);
  animGroup.add(timerFrame);
  makeStrutBetween('rack_timer_mount_l', [-0.12 * S, L.rackH - 0.068 * S, L.halfD], [-0.12 * S, L.rackH - 0.010 * S, L.halfD + 0.010 * S], 0.012 * S, matFrame, { parent: animGroup });
  makeStrutBetween('rack_timer_mount_r', [0.12 * S, L.rackH - 0.068 * S, L.halfD], [0.12 * S, L.rackH - 0.010 * S, L.halfD + 0.010 * S], 0.012 * S, matFrame, { parent: animGroup });

  mountSurfaceDecal('rack_timer_screen', timerFrame, matTimerDecal, [0.305 * S, 0.095 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 5. Articulated Olympic Barbell + Bumper Plates (Prismatic Slide Lift)
  const barbellPivot = markNamedPart(mountPivotAtLocal('barbell_slide_pivot', animGroup, [0, L.barRestY, L.barZ], {
    role: 'barbell_lift',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.barStroke] },
    defaultOpenRatio: openAmount
  }));
  const barbellOff = makeOffsetGroup(barbellPivot, 'barbell_lift_offset', { pos: [0, openAmount * L.barStroke, 0] });

  const halfBar = L.barLen * 0.5;
  const sleeveStart = L.halfW + 0.08 * S;
  const barbellGeo = makeLatheProfile([
    [0, -halfBar],
    [L.rSleeve, -halfBar],
    [L.rSleeve, -sleeveStart - 0.025 * S],
    [L.rSleeve * 1.48, -sleeveStart - 0.025 * S],
    [L.rSleeve * 1.48, -sleeveStart],
    [L.rBar, -sleeveStart],
    [L.rBar, sleeveStart],
    [L.rSleeve * 1.48, sleeveStart],
    [L.rSleeve * 1.48, sleeveStart + 0.025 * S],
    [L.rSleeve, sleeveStart + 0.025 * S],
    [L.rSleeve, halfBar],
    [0, halfBar]
  ], 14);
  const barbellMesh = markNamedPart(makeMesh('olympic_barbell_shaft', barbellGeo, matChrome));
  barbellMesh.rotation.z = -Math.PI * 0.5;
  barbellOff.add(barbellMesh);
  barbellGeo.dispose();

  const makePlateGeo = (rOut, thick) => {
    const ht = thick * 0.5;
    const rRim = rOut * 0.80;
    const rHub = L.rSleeve + 0.024 * S;
    return makeLatheProfile([
      [0, -ht * 0.65],
      [rHub, -ht * 0.65],
      [rHub, -ht * 0.72],
      [rRim, -ht * 0.72],
      [rRim + 0.012 * S, -ht],
      [rOut - 0.008 * S, -ht],
      [rOut, -ht * 0.82],
      [rOut, ht * 0.82],
      [rOut - 0.008 * S, ht],
      [rRim + 0.012 * S, ht],
      [rRim, ht * 0.72],
      [rHub, ht * 0.72],
      [rHub, ht * 0.65],
      [0, ht * 0.65]
    ], 20);
  };

  const plate20Geo = makePlateGeo(L.rPlate20, 0.052 * S);
  const plate10Geo = makePlateGeo(L.rPlate10, 0.036 * S);
  const collarGeo = makeLatheProfile([
    [0, -0.020 * S], [L.rSleeve + 0.016 * S, -0.020 * S],
    [L.rSleeve + 0.016 * S, 0.020 * S], [0, 0.020 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const x20 = sx * (sleeveStart + 0.056 * S);
    const x10 = sx * (sleeveStart + 0.108 * S);
    const xCol = sx * (sleeveStart + 0.150 * S);

    const p20 = markNamedPart(makeMesh(`barbell_plate20_${sTag}`, plate20Geo, matPlateA));
    p20.rotation.z = -Math.PI * 0.5;
    p20.position.set(x20, 0, 0);

    const p10 = makeMesh(`barbell_plate10_${sTag}`, plate10Geo, matPlateB);
    p10.rotation.z = -Math.PI * 0.5;
    p10.position.set(x10, 0, 0);

    const collar = makeMesh(`barbell_collar_${sTag}`, collarGeo, matAccent);
    collar.rotation.z = -Math.PI * 0.5;
    collar.position.set(xCol, 0, 0);

    barbellOff.add(p20, p10, collar);
  }

  // 6. Optional Rear Weight-Plate Storage Horns, Spare Plates & Band Pegs
  if (L.hasPlateStorage) {
    const hornGeo = makeLatheProfile([
      [0, 0], [L.rHorn * 1.45, 0], [L.rHorn * 1.45, 0.022 * S],
      [L.rHorn, 0.022 * S], [L.rHorn, 0.26 * S], [0, 0.26 * S]
    ], 12);
    const pegGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.014 * S, 0.11 * S],
      [0.022 * S, 0.11 * S], [0.022 * S, 0.13 * S], [0, 0.13 * S]
    ], 10);

    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const px = sx * L.halfW;
      const rotZ = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;

      // Lower storage horn + 20kg spare plate
      const hornLow = markNamedPart(makeMesh(`rack_storage_horn_low_${sTag}`, hornGeo, matChrome));
      hornLow.rotation.z = rotZ;
      hornLow.position.set(px + sx * (L.postW * 0.45), 0.46 * S, -L.halfD);
      const spareLowA = makeMesh(`rack_spare_plate_low_a_${sTag}`, plate20Geo, matPlateA);
      spareLowA.rotation.z = -Math.PI * 0.5;
      spareLowA.position.set(px + sx * (L.postW * 0.5 + 0.056 * S), 0.46 * S, -L.halfD);
      const spareLowB = makeMesh(`rack_spare_plate_low_b_${sTag}`, plate20Geo, matRubber);
      spareLowB.rotation.z = -Math.PI * 0.5;
      spareLowB.position.set(px + sx * (L.postW * 0.5 + 0.116 * S), 0.46 * S, -L.halfD);
      animGroup.add(hornLow, spareLowA, spareLowB);

      // Upper storage horn + 10kg spare plates
      const hornHigh = makeMesh(`rack_storage_horn_high_${sTag}`, hornGeo, matChrome);
      hornHigh.rotation.z = rotZ;
      hornHigh.position.set(px + sx * (L.postW * 0.45), 1.04 * S, -L.halfD);
      const spareHigh = makeMesh(`rack_spare_plate_high_${sTag}`, plate10Geo, matPlateB);
      spareHigh.rotation.z = -Math.PI * 0.5;
      spareHigh.position.set(px + sx * (L.postW * 0.5 + 0.052 * S), 1.04 * S, -L.halfD);
      animGroup.add(hornHigh, spareHigh);

      // Resistance band pegs on lower side rails
      for (const [pi, pz] of [[1, -0.32 * S], [2, 0.32 * S]]) {
        const peg = makeMesh(`rack_band_peg_${sTag}_${pi}`, pegGeo, matChrome);
        peg.rotation.z = rotZ;
        peg.position.set(px + sx * (L.postW * 0.45), L.baseRailY, pz);
        animGroup.add(peg);
      }
    }

    // Asymmetric rear-right vertical barbell holder tube (back_34 focal accent)
    const holderGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.044 * S, 0.24 * S],
      [0.036 * S, 0.24 * S], [0.036 * S, 0.02 * S], [0, 0.02 * S]
    ], 14);
    const barHolder = markNamedPart(makeMesh('rack_rear_bar_holder', holderGeo, matFrame));
    barHolder.position.set(-L.halfW - 0.082 * S, L.platformH - 0.004 * S, -L.halfD - 0.055 * S);
    animGroup.add(barHolder);
    hornGeo.dispose(); pegGeo.dispose(); holderGeo.dispose();
  }

  plate20Geo.dispose(); plate10Geo.dispose(); collarGeo.dispose();

  // 7. Sockets & Analytical Colliders
  addSocket('seat_point', animGroup, [0, L.platformTopY, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tabletop_center', barbellOff, [0, L.rBar, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.rackH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(rubberMat, { name: 'col_rack_platform', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(leftColTargets, { name: 'col_rack_frame_l', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(rightColTargets, { name: 'col_rack_frame_r', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(barbellOff, { name: 'col_rack_barbell', type: 'box', parentNode: barbellOff, layer: 'prop' });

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
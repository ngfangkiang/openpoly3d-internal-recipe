// Asset: gym_pull_up_bar | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Blueprint: Freestanding Heavy-Duty Multi-Grip Pull-Up Power Tower with Telescoping Risers,
// Optional VKR/Dip Station, Smart LED Rep-Timer Console & Resistance Band Storage Peg.

export const meta = {
  id: 'gym_pull_up_bar',
  name: 'Gym Pull-Up Bar',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gym_equipment', 'calisthenics_station', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'pull_up_bar', 'power_tower', 'calisthenics', 'steel', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center of overhead pull-up bar for hanging gym rings, straps, or resistance bands',
    slot_2: 'Front right stabilizer skid deck for water bottle, chalk bag, or kettlebell',
    front_entry: 'Floor standing zone in front of the pull-up tower'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_obsidian',
      options: ['pro_obsidian', 'iron_crimson', 'titanium_volt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.12,
      min: 1.92,
      max: 2.32,
      step: 0.05
    },
    hasDipStation: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSmartTimer: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Obsidian Power Tower',
      values: {
        colorway: 'pro_obsidian', accentColor: '', barHeight: 2.12,
        hasDipStation: true, hasSmartTimer: true, nightMode: false, scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Calisthenics Stand',
      values: {
        colorway: 'titanium_volt', accentColor: '', barHeight: 1.92,
        hasDipStation: false, hasSmartTimer: false, nightMode: false, scale: 0.85
      }
    },
    grand_max: {
      label: 'Tall Iron Crimson Rig',
      values: {
        colorway: 'iron_crimson', accentColor: '', barHeight: 2.32,
        hasDipStation: true, hasSmartTimer: true, nightMode: false, scale: 1.15
      }
    },
    night_or_state: {
      label: 'Night Studio LED Tower',
      values: {
        colorway: 'pro_obsidian', accentColor: '#00E5FF', barHeight: 2.16,
        hasDipStation: true, hasSmartTimer: true, nightMode: true, scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Smart Pull-Up Frame',
      values: {
        colorway: 'iron_crimson', accentColor: '#FF9E2C', barHeight: 2.02,
        hasDipStation: false, hasSmartTimer: true, nightMode: false, scale: 1.0
      }
    }
  },
  relatedAssets: [
    'adjustable_weight_bench',
    'hex_dumbbell_rack',
    'squat_power_rack',
    'kettlebell_storage_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_obsidian', 'iron_crimson', 'titanium_volt'], 'pro_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barHeight = clamp(options.barHeight, 1.92, 2.32, 2.12);
  const hasDipStation = options.hasDipStation !== undefined ? Boolean(options.hasDipStation) : true;
  const hasSmartTimer = options.hasSmartTimer !== undefined ? Boolean(options.hasSmartTimer) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, barHeight, hasDipStation, hasSmartTimer, nightMode, scale: scaleVal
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
    pro_obsidian:  { frame: '#2B3038', chrome: '#B8C4D0', accent: '#E04F3E', pad: '#262930', rubber: '#1F2228', band: '#2F6FD6', glow: '#00E5FF' },
    iron_crimson:  { frame: '#343A44', chrome: '#C2CCD6', accent: '#C93B4B', pad: '#362628', rubber: '#222429', band: '#E08B2C', glow: '#FF9E2C' },
    titanium_volt: { frame: '#5B6470', chrome: '#CFD8E2', accent: '#9AD43B', pad: '#2B313A', rubber: '#23272E', band: '#2F6FD6', glow: '#9AD43B' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_obsidian;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = barHeight * S;
  const footH = 0.028 * S;
  const skidH = 0.064 * S;
  const skidW = 0.084 * S;
  const skidD = 1.06 * S;
  const colX = 0.40 * S;
  const colZ = -0.22 * S;
  const colW = 0.072 * S;
  const lowerColH = 1.46 * S;
  const riserW = 0.056 * S;
  const topY = totalH - 0.045 * S;
  const barY = totalH;
  const barZ = colZ + 0.14 * S;
  const dipY = 1.18 * S;
  const dipLen = 0.48 * S;
  const rBar = 0.019 * S;
  const rGrip = 0.024 * S;
  const rBolt = 0.0085 * S;
  const smoothness = roleProfile.smoothness || 2.55;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const L = strictLayout({
    S, totalH, footH, skidH, skidW, skidD,
    colX, colZ, colW, lowerColH, riserW,
    topY, barY, barZ, dipY, dipLen,
    rBar, rGrip, rBolt, smoothness
  });

  const matFrame = makeMat('mat_tower_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.64,
    microKind: 'panel_lines', weathering: weather
  });
  const matChrome = makeMat('mat_tower_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_tower_accent', 'metal_hardware', {
    color: accentHex, roughness: 0.28, metalness: 0.50, hdrMetalness: 0.82
  });
  const matPad = makeMat('mat_tower_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.72, metalness: 0.02, microKind: 'leather'
  });
  const matRubber = makeMat('mat_tower_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_tower_grip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matBand = makeMat('mat_assist_band', 'cloth_accent', {
    color: pal.band, roughness: 0.76, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBrandDecal = makeCanvasDecal('mat_tower_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(10, 10, 14, h - 20);
    ctx2d.fillRect(w - 24, 10, 14, h - 20);
    ctx2d.strokeStyle = '#6E7A8A';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#EEF3F8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APEX PRO', w * 0.5, h * 0.44, w - 68);
    ctx2d.fillStyle = '#A8B5C4';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('PULL-UP STATION · 250KG', w * 0.5, h * 0.78, w - 68);
  }, { width: 512, height: 128, roughness: 0.34, metalness: 0.22 });

  const matSpecDecal = makeCanvasDecal('mat_tower_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B5';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.fillRect(16, 16, w - 32, 24);
    ctx2d.fillStyle = '#1A1D22';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX LOAD 250 KG', w * 0.5, 28, w - 44);
    ctx2d.fillStyle = '#D5DEE8';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('CHECK LOCK PINS', w * 0.5, 68, w - 36);
    ctx2d.fillText('BEFORE WORKOUT', w * 0.5, 92, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });

  const matTimerDecal = makeCanvasDecal('mat_smart_timer_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#233548';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('00:45', w * 0.5, h * 0.44, w - 32);
    ctx2d.fillStyle = '#8FA8BF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SET 03  ·  12 REPS', w * 0.5, h * 0.80, w - 32);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_obsidian;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tower_frame) matByName.mat_tower_frame.color.set(p.frame);
    if (matByName.mat_tower_chrome) matByName.mat_tower_chrome.color.set(p.chrome);
    if (matByName.mat_tower_accent) matByName.mat_tower_accent.color.set(aHex);
    if (matByName.mat_tower_pad) matByName.mat_tower_pad.color.set(p.pad);
    if (matByName.mat_tower_rubber) matByName.mat_tower_rubber.color.set(p.rubber);
    if (matByName.mat_tower_grip) matByName.mat_tower_grip.color.set(p.rubber);
    if (matByName.mat_assist_band) matByName.mat_assist_band.color.set(p.band);
    if (matByName.mat_tower_glow) {
      matByName.mat_tower_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tower_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_tower_glow, gHex, 1.45);
    }
    if (matByName.mat_smart_timer_decal) {
      setDayEmissive(matByName.mat_smart_timer_decal, gHex, 0.35);
      setNightEmissive(matByName.mat_smart_timer_decal, gHex, 1.15);
    }
  });

  // 1. Base H-Frame Stabilizer Skids, Rubber Feet & Front Push-Up Handles
  const footGeo = makeRoundedBox(L.skidW + 0.028 * S, L.footH, 0.15 * S, 0.009 * S, 2, 2.35);
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.012 * S, 2, L.smoothness));
  const capGeo = makeRoundedBox(L.skidW + 0.008 * S, L.skidH + 0.008 * S, 0.026 * S, 0.008 * S, 1, 2.5);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);
  const pushUpGripGeo = makeTaperedTube(
    [[0, 0, -0.075 * S], [0, 0, 0.075 * S]], L.rGrip * 0.92, 6, 10, { capEnds: true }
  );

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * L.colX;

    const skid = markNamedPart(makeMesh(`base_skid_${tag}`, skidGeo, matFrame));
    skid.position.set(sx, L.footH + L.skidH * 0.5 - 0.004 * S, 0.02 * S);
    animGroup.add(skid);

    for (const [fzTag, fz] of [['f', 0.47 * S], ['b', -0.43 * S]]) {
      const foot = makeMesh(`rubber_foot_${tag}_${fzTag}`, footGeo, matRubber);
      foot.position.set(sx, L.footH * 0.5, fz);
      animGroup.add(foot);

      const cap = makeMesh(`skid_endcap_${tag}_${fzTag}`, capGeo, matRubber);
      cap.position.set(sx, L.footH + L.skidH * 0.5 - 0.004 * S, fzTag === 'f' ? 0.55 * S : -0.51 * S);
      animGroup.add(cap);
    }

    // Floor-level push-up handle near front of each skid
    const puY = L.footH + L.skidH + 0.068 * S;
    const puZ = 0.36 * S;
    makeStrutBetween(`pushup_post_f_${tag}`, [sx, L.footH + L.skidH * 0.6, puZ + 0.08 * S], [sx, puY, puZ + 0.08 * S], 0.014 * S, matChrome, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween(`pushup_post_b_${tag}`, [sx, L.footH + L.skidH * 0.6, puZ - 0.08 * S], [sx, puY, puZ - 0.08 * S], 0.014 * S, matChrome, { parent: animGroup, embed: 0.012 * S });
    const puGrip = markNamedPart(makeMesh(`pushup_handle_${tag}`, pushUpGripGeo, matGrip));
    puGrip.position.set(sx, puY, puZ);
    animGroup.add(puGrip);
  }
  footGeo.dispose(); skidGeo.dispose(); capGeo.dispose(); pushUpGripGeo.dispose();

  // Rear Base Cross-Beam + Mid Rear Cross-Brace + Rear Spec Plate (Back 3/4 Polish)
  const rearBeamW = L.colX * 2 - L.skidW + 0.024 * S;
  const rearBeam = markNamedPart(makeMesh(
    'base_rear_crossbeam',
    bakeConvexEdgeHighlight(makeRoundedBox(rearBeamW, L.skidH - 0.008 * S, 0.072 * S, 0.010 * S, 2, L.smoothness)),
    matFrame
  ));
  rearBeam.position.set(0, L.footH + L.skidH * 0.5 - 0.004 * S, -0.34 * S);
  animGroup.add(rearBeam);

  const midBrace = markNamedPart(makeMesh(
    'rear_mid_crossbrace',
    bakeConvexEdgeHighlight(makeRoundedBox(L.colX * 2 - L.colW + 0.024 * S, 0.056 * S, 0.048 * S, 0.009 * S, 2, L.smoothness)),
    matFrame
  ));
  midBrace.position.set(0, 0.78 * S, L.colZ);
  animGroup.add(midBrace);

  const rearPlate = markNamedPart(makeMesh(
    'rear_spec_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.125 * S, 0.016 * S, 0.005 * S, 1, 2.6)),
    matFrame
  ));
  rearPlate.position.set(0, 0.78 * S, L.colZ - 0.028 * S);
  animGroup.add(rearPlate);

  mountSurfaceDecal('rear_spec_decal', rearPlate, matSpecDecal, [0.21 * S, 0.105 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear resistance band anchor rings on rear base beam
  const anchorRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0065 * S, 8, 12);
  for (const sgn of [-1, 1]) {
    const ring = makeMesh(`rear_band_anchor_${sgn > 0 ? 'l' : 'r'}`, anchorRingGeo, matChrome);
    ring.position.set(sgn * 0.22 * S, L.footH + L.skidH * 0.5, -0.382 * S);
    ring.rotation.x = Math.PI * 0.5;
    animGroup.add(ring);
  }
  anchorRingGeo.dispose();

  // 2. Main Upright Steel Columns, Gusset Plates, Telescoping Risers & Locking Pop-Pins
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.lowerColH, L.colW, 0.011 * S, 2, L.smoothness));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.018 * S, 0.074 * S, L.colW + 0.018 * S, 0.010 * S, 2, 2.5));
  const riserLen = Math.max(0.32 * S, L.topY - (L.footH + L.skidH + L.lowerColH) + 0.16 * S);
  const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserW, riserLen, L.riserW, 0.009 * S, 2, L.smoothness));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.18 * S, 0], [0.18 * S, 0.03 * S], [0.03 * S, 0.19 * S], [0, 0.19 * S]],
    0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const pinKnobGeo = new THREE.SphereGeometry(0.019 * S, 10, 8);
  const pinHoleGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.008 * S, 8);

  const colStartY = L.footH + L.skidH - 0.012 * S;
  const collarY = colStartY + L.lowerColH;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * L.colX;

    const col = markNamedPart(makeMesh(`upright_lower_${tag}`, colGeo, matFrame));
    col.position.set(sx, colStartY + L.lowerColH * 0.5, L.colZ);
    animGroup.add(col);

    // Base bolted gusset plate on outer & forward face
    const gusF = makeMesh(`base_gusset_f_${tag}`, gussetGeo, matAccent);
    gusF.position.set(sx, L.footH + L.skidH - 0.006 * S, L.colZ + L.colW * 0.5 - 0.006 * S);
    animGroup.add(gusF);

    // Diagonal structural braces (front & rear)
    makeStrutBetween(
      `brace_front_${tag}`,
      [sx, L.footH + L.skidH * 0.7, 0.14 * S],
      [sx, 0.56 * S, L.colZ + L.colW * 0.25],
      0.018 * S, matFrame, { parent: animGroup, embed: 0.018 * S }
    );
    makeStrutBetween(
      `brace_rear_${tag}`,
      [sx, L.footH + L.skidH * 0.7, -0.42 * S],
      [sx, 0.54 * S, L.colZ - L.colW * 0.25],
      0.016 * S, matFrame, { parent: animGroup, embed: 0.018 * S }
    );

    // Telescoping height-lock collar & pop-pin knob
    const collar = markNamedPart(makeMesh(`height_collar_${tag}`, collarGeo, matAccent));
    collar.position.set(sx, collarY, L.colZ);
    animGroup.add(collar);

    const pinStem = makeStrutBetween(
      `lock_pin_stem_${tag}`,
      [sx + sgn * (L.colW * 0.5), collarY, L.colZ],
      [sx + sgn * (L.colW * 0.5 + 0.044 * S), collarY, L.colZ],
      0.008 * S, matChrome, { parent: animGroup, embed: 0.010 * S }
    );
    void pinStem;
    const pinKnob = makeMesh(`lock_pin_knob_${tag}`, pinKnobGeo, matRubber);
    pinKnob.position.set(sx + sgn * (L.colW * 0.5 + 0.048 * S), collarY, L.colZ);
    animGroup.add(pinKnob);

    // Telescoping upper chrome riser
    const riser = markNamedPart(makeMesh(`upright_riser_${tag}`, riserGeo, matChrome));
    riser.position.set(sx, L.topY - riserLen * 0.5, L.colZ);
    animGroup.add(riser);

    // Height index pin holes along front of riser
    for (let hIdx = 0; hIdx < 4; hIdx++) {
      const hy = collarY + 0.10 * S + hIdx * 0.068 * S;
      if (hy < L.topY - 0.10 * S) {
        const hole = makeMesh(`riser_hole_${tag}_${hIdx + 1}`, pinHoleGeo, matRubber);
        hole.rotation.x = Math.PI * 0.5;
        hole.position.set(sx, hy, L.colZ + L.riserW * 0.5 + 0.001 * S);
        animGroup.add(hole);
      }
    }

    // Hex bolts on base gusset
    for (const [bIdx, by, bz] of [[1, L.footH + L.skidH + 0.04 * S, L.colZ + 0.09 * S], [2, L.footH + L.skidH + 0.12 * S, L.colZ + 0.04 * S]]) {
      const bolt = makeMesh(`gusset_bolt_${tag}_${bIdx}`, boltGeo, matChrome);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(sx + sgn * 0.011 * S, by, bz);
      animGroup.add(bolt);
    }
  }
  colGeo.dispose(); collarGeo.dispose(); riserGeo.dispose(); gussetGeo.dispose();
  pinKnobGeo.dispose(); pinHoleGeo.dispose();

  // 3. Overhead Cross-Header, Brand Fascia, Multi-Grip Pull-Up Bar & Neutral Grips
  const topHeader = markNamedPart(makeMesh(
    'top_cross_header',
    bakeConvexEdgeHighlight(makeRoundedBox(L.colX * 2 + L.colW * 0.9, 0.088 * S, 0.072 * S, 0.012 * S, 2, L.smoothness)),
    matFrame
  ));
  topHeader.position.set(0, L.topY - 0.02 * S, L.colZ);
  animGroup.add(topHeader);

  const brandFascia = markNamedPart(makeMesh(
    'top_brand_fascia',
    bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.135 * S, 0.022 * S, 0.006 * S, 2, 2.5)),
    matFrame
  ));
  brandFascia.position.set(0, L.topY - 0.03 * S, L.colZ + 0.042 * S);
  animGroup.add(brandFascia);

  mountSurfaceDecal('top_brand_decal', brandFascia, matBrandDecal, [0.50 * S, 0.115 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Subtle localized under-header LED accent strip (active in nightMode, <= 5% area)
  const ledStrip = makeMesh(
    'top_led_accent_strip',
    makeRoundedBox(0.46 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4),
    matGlow, false
  );
  ledStrip.position.set(0, L.topY - 0.098 * S, L.colZ + 0.042 * S);
  animGroup.add(ledStrip);

  // Forward overhead pull-up bar mounting arms
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * L.colX;
    makeStrutBetween(
      `pullup_arm_${tag}`,
      [sx, L.topY - 0.01 * S, L.colZ + 0.02 * S],
      [sx, L.barY, L.barZ],
      0.024 * S, matFrame, { parent: animGroup, embed: 0.018 * S }
    );
    makeStrutBetween(
      `pullup_gusset_${tag}`,
      [sx, L.topY - 0.13 * S, L.colZ + 0.02 * S],
      [sx, L.barY - 0.015 * S, L.barZ - 0.03 * S],
      0.014 * S, matAccent, { parent: animGroup, embed: 0.016 * S }
    );
  }

  // Ergonomic curved wide-grip pull-up bar (spans X = -0.60 to +0.60m)
  const pullupBarPts = [
    [-0.60 * S, L.barY - 0.045 * S, L.barZ + 0.055 * S],
    [-0.46 * S, L.barY, L.barZ],
    [0, L.barY, L.barZ],
    [0.46 * S, L.barY, L.barZ],
    [0.60 * S, L.barY - 0.045 * S, L.barZ + 0.055 * S]
  ];
  const pullupBarMesh = markNamedPart(makeMesh(
    'pullup_main_bar',
    makeTaperedTube(pullupBarPts, L.rBar, 24, 12, { capEnds: true }),
    matChrome
  ));
  animGroup.add(pullupBarMesh);

  // Knurled rubber grip sleeves (wide angled ends + inner standard grips)
  const collarRingGeo = new THREE.TorusGeometry(L.rGrip * 1.02, 0.0045 * S, 6, 12);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const widePts = [
      [sgn * 0.48 * S, L.barY - 0.006 * S, L.barZ + 0.008 * S],
      [sgn * 0.59 * S, L.barY - 0.042 * S, L.barZ + 0.052 * S]
    ];
    const wideGrip = markNamedPart(makeMesh(
      `pullup_wide_grip_${tag}`,
      makeTaperedTube(widePts, L.rGrip, 8, 12, { capEnds: true }),
      matGrip
    ));
    animGroup.add(wideGrip);

    const stdPts = [
      [sgn * 0.14 * S, L.barY, L.barZ],
      [sgn * 0.34 * S, L.barY, L.barZ]
    ];
    const stdGrip = makeMesh(
      `pullup_std_grip_${tag}`,
      makeTaperedTube(stdPts, L.rGrip * 0.96, 8, 12, { capEnds: true }),
      matGrip
    );
    animGroup.add(stdGrip);

    const trimRing = makeMesh(`pullup_grip_ring_${tag}`, collarRingGeo, matAccent);
    trimRing.rotation.y = Math.PI * 0.5;
    trimRing.position.set(sgn * 0.135 * S, L.barY, L.barZ);
    animGroup.add(trimRing);

    // Parallel neutral-grip handles projecting forward (+Z)
    const neutralPts = [
      [sgn * 0.23 * S, L.barY, L.barZ - 0.01 * S],
      [sgn * 0.23 * S, L.barY - 0.005 * S, L.barZ + 0.15 * S]
    ];
    const neutralHandle = markNamedPart(makeMesh(
      `pullup_neutral_handle_${tag}`,
      makeTaperedTube(neutralPts, L.rBar * 0.92, 8, 10, { capEnds: true }),
      matChrome
    ));
    const neutralGrip = makeMesh(
      `pullup_neutral_grip_${tag}`,
      makeTaperedTube([
        [sgn * 0.23 * S, L.barY - 0.003 * S, L.barZ + 0.045 * S],
        [sgn * 0.23 * S, L.barY - 0.005 * S, L.barZ + 0.148 * S]
      ], L.rGrip * 0.92, 6, 10, { capEnds: true }),
      matGrip
    );
    animGroup.add(neutralHandle, neutralGrip);
  }
  collarRingGeo.dispose();

  // 4. Optional Structure Module A: Vertical Knee-Raise (VKR) & Dip Station
  if (hasDipStation) {
    // Lumbar backrest cushion + rear steel backing plate & bolts
    const backPlate = markNamedPart(makeMesh(
      'vkr_backrest_plate',
      bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.44 * S, 0.022 * S, 0.008 * S, 2, 2.5)),
      matFrame
    ));
    backPlate.position.set(0, L.dipY + 0.14 * S, L.colZ + 0.036 * S);
    animGroup.add(backPlate);

    const backPad = markNamedPart(makeMesh(
      'vkr_backrest_pad',
      makeRoundedBox(0.30 * S, 0.42 * S, 0.068 * S, 0.024 * S, 2, 2.2),
      matPad
    ));
    backPad.position.set(0, L.dipY + 0.14 * S, L.colZ + 0.072 * S);
    animGroup.add(backPad);

    // Horizontal cross-bar supporting the backrest plate
    const backSupportBar = makeMesh(
      'vkr_backrest_crossbar',
      bakeConvexEdgeHighlight(makeRoundedBox(L.colX * 2 - L.colW + 0.02 * S, 0.048 * S, 0.044 * S, 0.008 * S, 1, 2.5)),
      matFrame
    );
    backSupportBar.position.set(0, L.dipY + 0.14 * S, L.colZ);
    animGroup.add(backSupportBar);

    const forearmPadGeo = makeRoundedBox(0.115 * S, 0.056 * S, 0.30 * S, 0.020 * S, 2, 2.2);
    const dipArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.054 * S, L.dipLen, 0.009 * S, 2, L.smoothness));
    const stepPegGeo = makeTaperedTube([[0, 0, 0], [0, 0, 0.13 * S]], 0.018 * S, 6, 10, { capEnds: true });

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const sx = sgn * (L.colX - 0.06 * S);

      // Cantilevered dip arm + under-brace strut back to upright
      const dipArm = markNamedPart(makeMesh(`dip_arm_${tag}`, dipArmGeo, matFrame));
      dipArm.position.set(sx, L.dipY, L.colZ + L.dipLen * 0.5);
      animGroup.add(dipArm);

      makeStrutBetween(
        `dip_arm_mount_${tag}`,
        [sgn * L.colX, L.dipY, L.colZ],
        [sx, L.dipY, L.colZ + 0.02 * S],
        0.024 * S, matFrame, { parent: animGroup, embed: 0.015 * S }
      );
      makeStrutBetween(
        `dip_under_brace_${tag}`,
        [sgn * L.colX, L.dipY - 0.36 * S, L.colZ + 0.02 * S],
        [sx, L.dipY - 0.018 * S, L.colZ + L.dipLen * 0.72],
        0.016 * S, matAccent, { parent: animGroup, embed: 0.018 * S }
      );

      // Plump leather forearm pad
      const armPad = markNamedPart(makeMesh(`dip_forearm_pad_${tag}`, forearmPadGeo, matPad));
      armPad.position.set(sx, L.dipY + 0.048 * S, L.colZ + 0.22 * S);
      animGroup.add(armPad);

      // Front dip grip handle + vertical VKR grip
      const dipHandleZ = L.colZ + L.dipLen + 0.03 * S;
      const dipGrip = markNamedPart(makeMesh(
        `dip_front_grip_${tag}`,
        makeTaperedTube([
          [sx, L.dipY, dipHandleZ - 0.04 * S],
          [sx, L.dipY + 0.02 * S, dipHandleZ + 0.06 * S],
          [sx, L.dipY + 0.14 * S, dipHandleZ + 0.075 * S]
        ], L.rGrip * 0.88, 10, 10, { capEnds: true }),
        matGrip
      ));
      animGroup.add(dipGrip);

      // Step-up helper peg on lower upright
      const stepPeg = makeMesh(`step_up_peg_${tag}`, stepPegGeo, matGrip);
      stepPeg.position.set(sgn * L.colX, 0.42 * S, L.colZ + L.colW * 0.45);
      animGroup.add(stepPeg);
    }
    forearmPadGeo.dispose(); dipArmGeo.dispose(); stepPegGeo.dispose();
  }

  // 5. Optional Structure Module B: Asymmetric Smart LED Rep-Timer & Resistance Band Peg
  if (hasSmartTimer) {
    // Right upright: Smart LED Rep-Counter / Interval Timer Console
    const tx = L.colX + 0.125 * S;
    const ty = 1.62 * S;
    const tz = L.colZ + 0.04 * S;

    makeStrutBetween(
      'timer_mount_arm',
      [L.colX, ty, L.colZ],
      [tx - 0.05 * S, ty, tz],
      0.013 * S, matChrome, { parent: animGroup, embed: 0.014 * S }
    );

    const timerHousing = markNamedPart(makeMesh(
      'smart_timer_console',
      makeRecessedPanel(0.18 * S, 0.105 * S, 0.036 * S, 0.014 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }),
      matFrame
    ));
    timerHousing.position.set(tx, ty, tz);
    timerHousing.rotation.y = -0.22;
    animGroup.add(timerHousing);

    mountSurfaceDecal('smart_timer_screen', timerHousing, matTimerDecal, [0.146 * S, 0.074 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.003 * S, parent: timerHousing
    });

    const statusLed = makeMesh('timer_status_led', new THREE.SphereGeometry(0.007 * S, 8, 6), matGlow, false);
    statusLed.position.set(0.074 * S, 0.038 * S, 0.019 * S);
    timerHousing.add(statusLed);

    // Left upright: Steel storage peg + hanging looped pull-up assist band
    const pegX = -L.colX - 0.04 * S;
    const pegY = 0.96 * S;
    const pegMesh = markNamedPart(makeMesh(
      'assist_band_peg',
      makeTaperedTube([[0, 0, 0], [-0.11 * S, 0.018 * S, 0]], 0.013 * S, 6, 10, { capEnds: true }),
      matChrome
    ));
    pegMesh.position.set(-L.colX - L.colW * 0.42, pegY, L.colZ);
    animGroup.add(pegMesh);

    const bandPts = [
      [pegX - 0.06 * S, pegY + 0.016 * S, L.colZ - 0.012 * S],
      [pegX - 0.06 * S, pegY - 0.16 * S, L.colZ - 0.022 * S],
      [pegX - 0.06 * S, pegY - 0.34 * S, L.colZ],
      [pegX - 0.06 * S, pegY - 0.16 * S, L.colZ + 0.022 * S],
      [pegX - 0.06 * S, pegY + 0.016 * S, L.colZ + 0.012 * S]
    ];
    const bandMesh = markNamedPart(makeMesh(
      'pullup_assist_band',
      makeTaperedTube(bandPts, 0.011 * S, 18, 8, { closed: true, profile: 'strap', aspect: 0.42 }),
      matBand
    ));
    animGroup.add(bandMesh);
  }

  boltGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0, L.barY, L.barZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.colX, L.footH + L.skidH, 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, 0.36 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addCollider({
    name: 'col_pullup_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.footH + L.skidH) * 0.5, 0.02 * S],
    halfExtents: [L.colX + L.skidW * 0.65, (L.footH + L.skidH) * 0.55, L.skidD * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_pullup_tower',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.totalH * 0.52, L.colZ + (hasDipStation ? 0.14 * S : 0.04 * S)],
    halfExtents: [0.62 * S, L.totalH * 0.5, hasDipStation ? 0.32 * S : 0.16 * S],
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
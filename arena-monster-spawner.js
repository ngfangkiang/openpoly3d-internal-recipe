// Asset: arena_monster_spawner | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Role: Interactive Arena Monster Spawner with Hinged Iron Grate Hatch, Spinning Rune Ring & Arcane Rift Core
// Rig: hinge_mechanism (lid_pivot + lever_pivot + ring_inner_pivot + core_pivot, Zeroed Rest Pose)

export const meta = {
  id: 'arena_monster_spawner',
  name: 'Arena Monster Spawner',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'monster_spawner', 'openable_hatch', 'customizable_colorway'],
  sceneTags: ['arena', 'monster', 'spawner', 'dungeon', 'trigger', 'trap', 'arcane'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of summoning pit floor for monster spawn emergence or ground rift VFX',
    top_stack: 'Top center of closed iron-grate hatch for stacking arena props or wave markers',
    vfx_origin: 'Arcane energy core pivot inside pit for pulsing summoning beams or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_crimson',
      options: ['obsidian_crimson', 'arcane_cobalt', 'iron_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spawnerWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.05,
      max: 1.75,
      step: 0.05
    },
    hasCornerPylons: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Crimson Arena Spawner',
      values: { colorway: 'obsidian_crimson', accentColor: '', spawnerWidth: 1.35, hasCornerPylons: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Hazard Floor Hatch',
      values: { colorway: 'iron_hazard', accentColor: '', spawnerWidth: 1.05, hasCornerPylons: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cobalt Boss Gate',
      values: { colorway: 'arcane_cobalt', accentColor: '', spawnerWidth: 1.75, hasCornerPylons: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Night Rift Surge',
      values: { colorway: 'obsidian_crimson', accentColor: '#FF3B6B', spawnerWidth: 1.40, hasCornerPylons: true, openAmount: 0.90, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Low-Profile Summoner',
      values: { colorway: 'arcane_cobalt', accentColor: '#00E5FF', spawnerWidth: 1.55, hasCornerPylons: false, openAmount: 0.65, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arena_spike_trap_pad',
    'dungeon_iron_brazier',
    'wave_countdown_totem',
    'monster_cage_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_crimson', 'arcane_cobalt', 'iron_hazard'], 'obsidian_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spawnerWidth = clamp(options.spawnerWidth, 1.05, 1.75, 1.35);
  const hasCornerPylons = options.hasCornerPylons !== undefined ? Boolean(options.hasCornerPylons) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, spawnerWidth, hasCornerPylons, openAmount, nightMode, scale: scaleVal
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
    obsidian_crimson: {
      stone: '#5B616E',
      obsidian: '#2F343F',
      iron: '#3A414C',
      trim: '#C89648',
      glow: '#FF3B6B',
      hazard: '#D4A24C'
    },
    arcane_cobalt: {
      stone: '#6B7485',
      obsidian: '#2B3648',
      iron: '#455164',
      trim: '#B8C4D0',
      glow: '#00E5FF',
      hazard: '#8FD3F4'
    },
    iron_hazard: {
      stone: '#6D7175',
      obsidian: '#34383E',
      iron: '#424852',
      trim: '#D99B26',
      glow: '#FF9E2C',
      hazard: '#F2B83B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = spawnerWidth * S;
  const plinthD = spawnerWidth * S;
  const plinthBotH = 0.095 * S;
  const plinthTopH = 0.075 * S;
  const plinthH = plinthBotH + plinthTopH;
  const pitW = plinthW * 0.62;
  const pitD = plinthD * 0.62;
  const pitH = 0.24 * S;
  const pitWall = 0.082 * S;
  const pitRecess = pitH * 0.80;
  const pitBaseY = plinthH - 0.014 * S;
  const pitTopY = pitBaseY + pitH;
  const pitFloorY = pitTopY - pitRecess;
  const lidW = pitW + 0.032 * S;
  const lidD = pitD + 0.032 * S;
  const lidThick = 0.052 * S;
  const lidHingeY = pitTopY;
  const lidHingeZ = -pitD * 0.5;
  const rRingOuter = pitW * 0.30;
  const rRingInner = rRingOuter * 0.72;
  const rCore = pitW * 0.095;
  const pylonX = plinthW * 0.5 - 0.098 * S;
  const pylonZ = plinthD * 0.5 - 0.098 * S;
  const pylonH = 0.58 * S;
  const leverX = pitW * 0.5 + 0.115 * S;
  const leverY = plinthH + 0.105 * S;
  const leverZ = 0.04 * S;
  const L = strictLayout({
    S, plinthW, plinthD, plinthBotH, plinthTopH, plinthH,
    pitW, pitD, pitH, pitWall, pitRecess, pitBaseY, pitTopY, pitFloorY,
    lidW, lidD, lidThick, lidHingeY, lidHingeZ,
    rRingOuter, rRingInner, rCore,
    pylonX, pylonZ, pylonH,
    leverX, leverY, leverZ,
    hasCornerPylons: hasCornerPylons ? 1 : 0
  });

  const smooth = roleProfile.smoothness || 2.35;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matStone = makeMat('mat_spawner_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: weather, aoMode: 'warm'
  });
  const matObsidian = makeMat('mat_spawner_obsidian', 'primary_surface', {
    color: pal.obsidian, roughness: 0.72, metalness: 0.08,
    microTexture: true, microKind: 'stone', weathering: weather
  });
  const matIron = makeMat('mat_spawner_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: weather
  });
  const matTrim = makeMat('mat_spawner_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matEmissive = makeMat('mat_spawner_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  registerMaterialEffect(matEmissive, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.18] });

  const matRuneSeal = makeCanvasDecal('mat_spawner_rune_seal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#181C24';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.62, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.62, cy + Math.sin(a) * rad * 0.62);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }

    ctx2d.beginPath();
    for (let i = 0; i <= 6; i++) {
      const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
      const px = cx + Math.cos(a) * rad * 0.54;
      const py = cy + Math.sin(a) * rad * 0.54;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
  }, {
    size: 256, clipCircle: true, roughness: 0.25, metalness: 0.1,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matFrontPlaque = makeCanvasDecal('mat_spawner_front_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.hazard;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = pal.hazard;
    for (let i = 0; i < 6; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(18 + i * 38, h - 14);
      ctx2d.lineTo(34 + i * 38, h - 14);
      ctx2d.lineTo(44 + i * 38, h - 28);
      ctx2d.lineTo(28 + i * 38, h - 28);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPAWN GATE', w * 0.5, h * 0.40, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_spawner_stone) matByName.mat_spawner_stone.color.set(p.stone);
    if (matByName.mat_spawner_obsidian) matByName.mat_spawner_obsidian.color.set(p.obsidian);
    if (matByName.mat_spawner_iron) matByName.mat_spawner_iron.color.set(p.iron);
    if (matByName.mat_spawner_trim) matByName.mat_spawner_trim.color.set(p.trim);
    if (matByName.mat_spawner_glow) {
      matByName.mat_spawner_glow.color.set(gHex);
      setDayEmissive(matByName.mat_spawner_glow, gHex, 0.38);
      setNightEmissive(matByName.mat_spawner_glow, gHex, 1.65);
    }
    if (matByName.mat_spawner_rune_seal) {
      setDayEmissive(matByName.mat_spawner_rune_seal, gHex, 0.28);
      setNightEmissive(matByName.mat_spawner_rune_seal, gHex, 1.15);
    }
  });

  const makeOctPts = (halfW, cut) => [
    [-halfW + cut, halfW], [halfW - cut, halfW],
    [halfW, halfW - cut], [halfW, -halfW + cut],
    [halfW - cut, -halfW], [-halfW + cut, -halfW],
    [-halfW, -halfW + cut], [-halfW, halfW - cut]
  ];

  // 1. Primary Massing: Stepped Octagonal Arena Plinth + Hollow Summoning Pit
  const plinthBotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.plinthW * 0.5, L.plinthW * 0.14),
    L.plinthBotH, 0.014 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.012 * S }
  ));
  const plinthBotMesh = markNamedPart(makeMesh('spawner_plinth_lower', plinthBotGeo, matStone));
  plinthBotMesh.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBotMesh);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.plinthW * 0.46, L.plinthW * 0.13),
    L.plinthTopH + 0.012 * S, 0.012 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.010 * S }
  ));
  const plinthTopMesh = markNamedPart(makeMesh('spawner_plinth_upper', plinthTopGeo, matObsidian));
  plinthTopMesh.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthTopMesh);
  plinthTopGeo.dispose();

  const pitGeo = makeRecessedPanel(L.pitW, L.pitH, L.pitD, L.pitWall, L.pitRecess, 0.016 * S, { upAxis: '+y' });
  const pitMesh = markNamedPart(makeMesh('spawner_pit_housing', pitGeo, matIron));
  pitMesh.position.set(0, L.pitBaseY + L.pitH * 0.5, 0);
  animGroup.add(pitMesh);
  pitGeo.dispose();

  // Floor summoning rune pad inside hollow pit
  const sealPadGeo = makeLatheProfile(
    [[0, 0], [L.rRingOuter * 1.05, 0], [L.rRingOuter * 1.05, 0.016 * S], [L.rRingOuter * 0.98, 0.022 * S], [0, 0.022 * S]],
    24
  );
  const sealPadMesh = markNamedPart(makeMesh('spawner_rune_pad', sealPadGeo, matObsidian));
  sealPadMesh.position.set(0, L.pitFloorY - 0.004 * S, 0);
  animGroup.add(sealPadMesh);
  sealPadGeo.dispose();

  mountSurfaceDecal('spawner_floor_sigil', sealPadMesh, matRuneSeal, [L.rRingOuter * 1.78, L.rRingOuter * 1.78], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Front beveled monster egress ramp & warning plaque
  const rampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pitW * 0.72, L.plinthH * 0.78, 0.22 * S, 0.014 * S, {
    segments: 2, smoothness: smooth, taper: 0.86
  }));
  const rampMesh = markNamedPart(makeMesh('spawner_front_threshold', rampGeo, matStone));
  rampMesh.position.set(0, L.plinthH * 0.39, L.plinthD * 0.5 + 0.04 * S);
  animGroup.add(rampMesh);
  rampGeo.dispose();

  const plaqueHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pitW * 0.54, L.pitH * 0.58, 0.036 * S, 0.008 * S, {
    segments: 1, smoothness: 2.6
  }));
  const plaqueHost = markNamedPart(makeMesh('spawner_front_plaque_frame', plaqueHostGeo, matTrim));
  plaqueHost.position.set(0, L.pitBaseY + L.pitH * 0.44, L.pitD * 0.5 + 0.012 * S);
  animGroup.add(plaqueHost);
  plaqueHostGeo.dispose();

  mountSurfaceDecal('spawner_front_warning_decal', plaqueHost, matFrontPlaque, [L.pitW * 0.48, L.pitH * 0.44], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Front trigger latch gem (focal affordance)
  const triggerBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.034 * S, 0.008 * S, 1, 2.8));
  const triggerBezel = makeMesh('spawner_front_latch_bezel', triggerBezelGeo, matTrim);
  triggerBezel.position.set(0, L.pitTopY - 0.036 * S, L.pitD * 0.5 + 0.016 * S);
  animGroup.add(triggerBezel);
  triggerBezelGeo.dispose();

  const triggerGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const triggerGem = makeMesh('spawner_trigger_gem', triggerGemGeo, matEmissive, false);
  triggerGem.position.set(0, L.pitTopY - 0.036 * S, L.pitD * 0.5 + 0.034 * S);
  animGroup.add(triggerGem);
  triggerGemGeo.dispose();

  // Heavy iron corner armor brackets & rivets on pit housing
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.pitH + 0.016 * S, 0.068 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const brk = makeMesh(`spawner_pit_bracket_${tag}`, bracketGeo, matTrim);
      brk.position.set(sx * (L.pitW * 0.5 - 0.014 * S), L.pitBaseY + L.pitH * 0.5, sz * (L.pitD * 0.5 - 0.014 * S));
      animGroup.add(brk);

      const rv = makeMesh(`spawner_pit_rivet_${tag}`, rivetGeo, matTrim);
      rv.position.set(sx * (L.pitW * 0.5 - 0.010 * S), L.pitTopY - 0.032 * S, sz * (L.pitD * 0.5 + 0.020 * S));
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();

  // Rear Power Conduit Manifold & Twin Hinge Knuckles (Back-3/4 Polish, strictly below lidHingeY)
  const rearBoxGeo = makeRecessedPanel(L.pitW * 0.56, L.pitH * 0.72, 0.12 * S, 0.028 * S, 0.032 * S, 0.008 * S, { upAxis: '-z' });
  const rearBox = markNamedPart(makeMesh('spawner_rear_manifold', rearBoxGeo, matObsidian));
  rearBox.position.set(0, L.pitBaseY + L.pitH * 0.36, -L.pitD * 0.5 - 0.052 * S);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const rearStatusGeo = makeRoundedBox(L.pitW * 0.34, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const rearStatus = makeMesh('spawner_rear_status_bar', rearStatusGeo, matEmissive, false);
  rearStatus.position.set(0, L.pitBaseY + L.pitH * 0.38, -L.pitD * 0.5 - 0.088 * S);
  animGroup.add(rearStatus);
  rearStatusGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, -0.052 * S], [0.034 * S, -0.052 * S], [0.034 * S, 0.052 * S], [0, 0.052 * S]], 12
  ));
  for (const [kIdx, kx] of [[1, -L.pitW * 0.28], [2, L.pitW * 0.28]]) {
    const kn = makeMesh(`spawner_hinge_knuckle_${kIdx}`, knuckleGeo, matTrim);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(kx, L.lidHingeY - 0.008 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(kn);

    makeStrutBetween(
      `spawner_rear_conduit_${kIdx}`,
      [kx * 0.72, L.pitBaseY + L.pitH * 0.32, -L.pitD * 0.5 - 0.06 * S],
      [kx * 1.15, L.plinthH - 0.01 * S, -L.plinthD * 0.44],
      0.018 * S,
      matIron,
      { embed: 0.02 * S, parent: animGroup }
    );
  }
  knuckleGeo.dispose();

  // 2. Asymmetric Hero Accent: Side Override Lever Console (lever_pivot on +X plinth shoulder)
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.16 * S, 0.012 * S, 1, 2.6));
  const consoleMesh = markNamedPart(makeMesh('spawner_lever_console', consoleGeo, matIron));
  consoleMesh.position.set(L.leverX, L.plinthH + 0.058 * S, L.leverZ);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.leverZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [(0.5 - openAmount) * 0.72, 0, 0] });

  const leverShaftGeo = makeLatheProfile(
    [[0, 0], [0.016 * S, 0], [0.013 * S, 0.15 * S], [0, 0.15 * S]], 10
  );
  const leverShaft = makeMesh('spawner_lever_shaft', leverShaftGeo, matTrim);
  leverOffset.add(leverShaft);
  leverShaftGeo.dispose();

  const leverHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.4));
  const leverHandle = makeMesh('spawner_lever_grip', leverHandleGeo, matEmissive, false);
  leverHandle.position.set(0, 0.155 * S, 0);
  leverOffset.add(leverHandle);
  leverHandleGeo.dispose();

  // 3. Spinning Arcane Rune Ring (ring_inner_pivot) & Energy Core (core_pivot) inside Pit
  const ringPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.pitFloorY + 0.038 * S, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'y' }
  }));

  const ringOuterPts = makeOctPts(L.rRingOuter, L.rRingOuter * 0.29);
  const ringHolePts = makeOctPts(L.rRingInner, L.rRingInner * 0.29).reverse();
  const ringGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ringOuterPts, 0.026 * S, 0.005 * S, {
    axis: 'y', bevelSegments: 1, holes: [ringHolePts]
  }));
  const ringMesh = markNamedPart(makeMesh('spawner_rune_ring', ringGeo, matTrim));
  ringPivot.add(ringMesh);
  ringGeo.dispose();

  const nodeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const rn = makeMesh(`spawner_ring_rune_${i + 1}`, nodeGemGeo, matEmissive, false);
    rn.position.set(Math.cos(ang) * ((L.rRingOuter + L.rRingInner) * 0.5), 0.018 * S, Math.sin(ang) * ((L.rRingOuter + L.rRingInner) * 0.5));
    ringPivot.add(rn);
  }
  nodeGemGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.pitFloorY + 0.105 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 30, spinAxis: 'y', bobAmpMeters: 0.022, bobHz: 0.9 }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreMesh = markNamedPart(makeMesh('spawner_rift_crystal', coreGeo, matEmissive, false));
  coreMesh.scale.set(0.82, 1.35, 0.82);
  coreMesh.userData.allowFloat = true;
  corePivot.add(coreMesh);
  coreGeo.dispose();

  // 4. Hinged Armored Iron-Grate Monster Hatch (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidCenterZ = L.lidD * 0.5 - 0.008 * S;
  const hatchFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.lidW, L.lidThick, L.lidD, 0.072 * S, L.lidThick * 0.68, 0.010 * S, { upAxis: '+y', omitBack: true }
  ));
  const hatchFrame = markNamedPart(makeMesh('spawner_hatch_frame', hatchFrameGeo, matIron));
  hatchFrame.position.set(0, L.lidThick * 0.5, lidCenterZ);
  lidOffset.add(hatchFrame);
  hatchFrameGeo.dispose();

  // Forged iron grate bars (stepped in Y to prevent coplanar crossing Z-fighting)
  const barLenZ = L.lidD - 0.11 * S;
  const barLenX = L.lidW - 0.11 * S;
  const barGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, barLenZ, 0.005 * S, 1, 2.4));
  const barGeoX = bakeConvexEdgeHighlight(makeRoundedBox(barLenX, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  const barCount = 3;
  for (let i = 0; i < barCount; i++) {
    const t = barCount > 1 ? (i / (barCount - 1)) * 2 - 1 : 0;
    const bz = makeMesh(`spawner_grate_bar_z_${i + 1}`, barGeoZ, matIron);
    bz.position.set(t * (L.lidW * 0.26), L.lidThick * 0.52, lidCenterZ);
    lidOffset.add(bz);

    const bx = makeMesh(`spawner_grate_bar_x_${i + 1}`, barGeoX, matTrim);
    bx.position.set(0, L.lidThick * 0.34, lidCenterZ + t * (L.lidD * 0.26));
    lidOffset.add(bx);
  }
  barGeoZ.dispose();
  barGeoX.dispose();

  // Center armored boss medallion & front latch hasp on hatch
  const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(0.095 * S, 0.028 * S), 0.036 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const bossMesh = markNamedPart(makeMesh('spawner_hatch_medallion', bossGeo, matTrim));
  bossMesh.position.set(0, L.lidThick * 0.58, lidCenterZ);
  lidOffset.add(bossMesh);
  bossGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.088 * S, 0.026 * S, 0.007 * S, 1, 2.6));
  const haspMesh = makeMesh('spawner_hatch_hasp', haspGeo, matTrim);
  haspMesh.position.set(0, 0.004 * S, L.lidD - 0.006 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lrv = makeMesh(`spawner_hatch_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      lrv.position.set(sx * (L.lidW * 0.5 - 0.036 * S), L.lidThick + 0.004 * S, lidCenterZ + sz * (L.lidD * 0.5 - 0.036 * S));
      lidOffset.add(lrv);
    }
  }
  rivetGeo.dispose();

  // 5. Optional Structure Feature: 4 Corner Summoning Obelisk Pylons (strictly outside lid sweep width)
  if (hasCornerPylons) {
    const pylonGroup = makeGroup('spawner_corner_pylons');
    animGroup.add(pylonGroup);

    const pylonShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, L.pylonH, 0.135 * S, 0.016 * S, {
      segments: 2, smoothness: smooth, taper: 0.68
    }));
    const pylonCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.156 * S, 0.044 * S, 0.156 * S, 0.010 * S, 1, 2.8));
    const pylonCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeOctPts(0.068 * S, 0.020 * S), 0.042 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const pylonCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const px = sx * L.pylonX;
        const pz = sz * L.pylonZ;
        const microTilt = (rand() - 0.5) * 0.035;

        const shaft = makeMesh(`spawner_pylon_${pTag}`, pylonShaftGeo, matStone);
        shaft.position.set(px, L.plinthH + L.pylonH * 0.5 - 0.018 * S, pz);
        shaft.rotation.set(microTilt, Math.PI * 0.25, -microTilt);
        pylonGroup.add(shaft);

        const collar = makeMesh(`spawner_pylon_collar_${pTag}`, pylonCollarGeo, matIron);
        collar.position.set(px, L.plinthH + 0.028 * S, pz);
        collar.rotation.y = Math.PI * 0.25;
        pylonGroup.add(collar);

        const cap = makeMesh(`spawner_pylon_cap_${pTag}`, pylonCapGeo, matTrim);
        cap.position.set(px, L.plinthH + L.pylonH - 0.012 * S, pz);
        pylonGroup.add(cap);

        const cry = makeMesh(`spawner_pylon_crystal_${pTag}`, pylonCrystalGeo, matEmissive, false);
        cry.position.set(px, L.plinthH + L.pylonH + 0.046 * S, pz);
        cry.scale.set(0.76, 1.38, 0.76);
        pylonGroup.add(cry);

        // Diagonal anchor strut bridging pylon into pit corner
        makeStrutBetween(
          `spawner_pylon_strut_${pTag}`,
          [px, L.plinthH + 0.14 * S, pz],
          [sx * (L.pitW * 0.5 - 0.02 * S), L.pitBaseY + L.pitH * 0.65, sz * (L.pitD * 0.5 - 0.02 * S)],
          0.016 * S,
          matIron,
          { embed: 0.02 * S, parent: pylonGroup }
        );
      }
    }
    pylonShaftGeo.dispose();
    pylonCollarGeo.dispose();
    pylonCapGeo.dispose();
    pylonCrystalGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.pitFloorY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.036 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider([plinthBotMesh, plinthTopMesh, pitMesh], {
    name: 'col_spawner_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([hatchFrame, bossMesh], {
    name: 'col_spawner_hatch',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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
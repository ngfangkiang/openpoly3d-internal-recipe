// Asset: dungeon_pressure_plate | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Interactive arcane dungeon floor pressure plate with prismatic slab slide & side trip lever.
// Strictly zeroed pivots, hollow recessed stone pit, 4-view detail, day/night emissive runes.

export const meta = {
  id: 'dungeon_pressure_plate',
  name: 'Dungeon Pressure Plate',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'pressure_trigger', 'trap_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'pressure_plate', 'trigger', 'stone', 'arcane', 'mechanism'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of moving pressure slab for weighted crates, statues, or trigger VFX',
    interior_socket: 'Inside recessed stone pit for arcane burst VFX or hidden mechanism pickups',
    slot_1: 'Rear-right conduit port for linking pressure plate to wall darts or dungeon gates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_crypt',
      options: ['mossy_crypt', 'obsidian_vault', 'sunstone_tomb']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    hasCornerSpikes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggered: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mossy Crypt Plate',
      values: { colorway: 'mossy_crypt', accentColor: '', plateWidth: 1.10, hasCornerSpikes: true, triggered: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Smooth Trigger',
      values: { colorway: 'obsidian_vault', accentColor: '', plateWidth: 0.85, hasCornerSpikes: false, triggered: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Sunstone Trap',
      values: { colorway: 'sunstone_tomb', accentColor: '', plateWidth: 1.45, hasCornerSpikes: true, triggered: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Triggered Arcane Vault',
      values: { colorway: 'obsidian_vault', accentColor: '#FF3B6B', plateWidth: 1.15, hasCornerSpikes: true, triggered: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unspiked Dais',
      values: { colorway: 'sunstone_tomb', accentColor: '#00E5FF', plateWidth: 1.25, hasCornerSpikes: false, triggered: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_spike_trap',
    'wall_mounted_lever',
    'dungeon_dart_turret',
    'weighted_stone_cube'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_crypt', 'obsidian_vault', 'sunstone_tomb'], 'mossy_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateWidth = clamp(options.plateWidth, 0.85, 1.45, 1.10);
  const hasCornerSpikes = options.hasCornerSpikes !== undefined ? Boolean(options.hasCornerSpikes) : true;
  const triggered = clamp(options.triggered, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plateWidth, hasCornerSpikes, triggered, nightMode, scale: scaleVal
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
    mossy_crypt:    { stone: '#767E8A', stoneDark: '#4D5460', iron: '#3A414A', brass: '#D4A24C', rune: '#00E5FF', accent: '#4C8B48' },
    obsidian_vault: { stone: '#4E5360', stoneDark: '#2E323C', iron: '#2A2F38', brass: '#C98A3E', rune: '#FF3B6B', accent: '#6C4B7E' },
    sunstone_tomb:  { stone: '#B69A76', stoneDark: '#7C654B', iron: '#463D36', brass: '#E2B34B', rune: '#FF9E2C', accent: '#9A4A30' }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_crypt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const outerW = plateWidth * S;
  const outerD = plateWidth * S;
  const skirtH = 0.036 * S;
  const plinthH = 0.115 * S;
  const frameBorder = 0.135 * S;
  const recessDepth = 0.072 * S;
  const pitW = outerW - frameBorder * 2;
  const pitD = outerD - frameBorder * 2;
  const plinthBaseY = skirtH - 0.006 * S;
  const plinthTopY = plinthBaseY + plinthH;
  const pitFloorY = plinthTopY - recessDepth;
  const slabW = pitW - 0.026 * S;
  const slabD = pitD - 0.026 * S;
  const slabH = 0.068 * S;
  const maxDrop = 0.044 * S;
  const plateRestY = pitFloorY + 0.052 * S;
  const slabTopLocalY = slabH * 0.5;
  const rMedallion = Math.min(slabW, slabD) * 0.28;
  const rGem = 0.036 * S;
  const rSpring = 0.032 * S;
  const rRivet = 0.013 * S;
  const rSpike = 0.024 * S;
  const rLeverKnob = 0.028 * S;
  const leverBoxX = outerW * 0.5 + 0.032 * S;
  const leverBoxY = skirtH + plinthH * 0.44;
  const leverBoxZ = -outerD * 0.22;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const weathering = roleProfile.weatheringPreset || 'subtle';

  const L = strictLayout({
    S, outerW, outerD, skirtH, plinthH, frameBorder, recessDepth,
    pitW, pitD, plinthBaseY, plinthTopY, pitFloorY,
    slabW, slabD, slabH, maxDrop, plateRestY, slabTopLocalY,
    rMedallion, rGem, rSpring, rRivet, rSpike, rLeverKnob,
    leverBoxX, leverBoxY, leverBoxZ, smoothness, hasCornerSpikes
  });

  const dayGlow = triggered > 0.35 ? 0.65 : 0.22;
  const nightGlow = triggered > 0.35 ? 1.55 : 1.15;

  const matStone = makeMat('mat_plate_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering, microTexture: true, microKind: 'stone'
  });
  const matStoneDark = makeMat('mat_plate_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.86, metalness: 0.03, weathering, microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_plate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, weathering
  });
  const matBrass = makeMat('mat_plate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, weathering
  });
  const matAccent = makeMat('mat_plate_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.76, metalness: 0.04, microTexture: true, microKind: 'stone'
  });
  const matRune = makeMat('mat_plate_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.14,
    emissive: runeHex, emissiveIntensity: nightMode ? nightGlow : dayGlow,
    dayEmissive: runeHex, dayEmissiveIntensity: dayGlow,
    nightEmissive: runeHex, nightEmissiveIntensity: nightGlow,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_plate_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);

    ctx2d.fillStyle = '#2A2F38';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.33, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.18, cy + Math.sin(a) * h * 0.18);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.41, cy + Math.sin(a) * h * 0.41);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const px = cx + Math.cos(a) * w * 0.25;
      const py = cy + Math.sin(a) * h * 0.25;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.18,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.15 : 0.20,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_crypt;
    const gHex = rHex(applied.accentColor, p.rune);
    const trig = clamp(applied.triggered, 0.0, 1.0, 0.0);
    const dGlow = trig > 0.35 ? 0.65 : 0.22;
    const nGlow = trig > 0.35 ? 1.55 : 1.15;
    if (matByName.mat_plate_stone) matByName.mat_plate_stone.color.set(p.stone);
    if (matByName.mat_plate_stone_dark) matByName.mat_plate_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_plate_iron) matByName.mat_plate_iron.color.set(p.iron);
    if (matByName.mat_plate_brass) matByName.mat_plate_brass.color.set(p.brass);
    if (matByName.mat_plate_accent) matByName.mat_plate_accent.color.set(p.accent);
    if (matByName.mat_plate_rune) {
      matByName.mat_plate_rune.color.set(gHex);
      setDayEmissive(matByName.mat_plate_rune, gHex, dGlow);
      setNightEmissive(matByName.mat_plate_rune, gHex, nGlow);
    }
    if (matByName.mat_plate_rune_decal) {
      setDayEmissive(matByName.mat_plate_rune_decal, gHex, 0.20);
      setNightEmissive(matByName.mat_plate_rune_decal, gHex, 1.15);
    }
  });

  // 1. Primary Base Skirt & Recessed Stone Plinth
  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.outerW + 0.068 * S, L.skirtH, L.outerD + 0.068 * S, 0.015 * S,
    { segments: 2, smoothness: L.smoothness, taper: 0.96 }
  ));
  const skirtMesh = markNamedPart(makeMesh('plate_skirt_base', skirtGeo, matStoneDark));
  skirtMesh.position.set(0, L.skirtH * 0.5, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const plinthGeo = makeRecessedPanel(
    L.outerW, L.plinthH, L.outerD, L.frameBorder, L.recessDepth, 0.016 * S, { upAxis: '+y' }
  );
  const plinthMesh = markNamedPart(makeMesh('plate_plinth_frame', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthBaseY + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Inner Pit Mechanical Springs & Contact Ring
  const springGeo = makeLatheProfile([
    [0, 0],
    [L.rSpring * 1.15, 0],
    [L.rSpring * 1.15, 0.010 * S],
    [L.rSpring * 0.82, 0.014 * S],
    [L.rSpring * 1.05, 0.022 * S],
    [L.rSpring * 0.80, 0.030 * S],
    [L.rSpring * 1.05, 0.038 * S],
    [L.rSpring * 0.80, 0.046 * S],
    [L.rSpring * 0.96, 0.052 * S],
    [0, 0.052 * S]
  ], 12);
  const springOffX = L.pitW * 0.34;
  const springOffZ = L.pitD * 0.34;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const spring = makeMesh(`pit_spring_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, springGeo, matIron);
      spring.position.set(sx * springOffX, L.pitFloorY - 0.006 * S, sz * springOffZ);
      animGroup.add(spring);
    }
  }
  springGeo.dispose();

  const pitRingGeo = makeLatheProfile([
    [0, 0],
    [L.rMedallion * 0.86, 0],
    [L.rMedallion * 0.86, 0.012 * S],
    [L.rMedallion * 0.72, 0.016 * S],
    [0, 0.016 * S]
  ], 16);
  const pitRing = makeMesh('pit_contact_ring', pitRingGeo, matBrass);
  pitRing.position.set(0, L.pitFloorY - 0.004 * S, 0);
  animGroup.add(pitRing);
  pitRingGeo.dispose();

  // 3. Corner Iron Clamps, Brass Rivets & Perimeter Stone/Moss Accents
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.155 * S, L.plinthH + 0.016 * S, 0.155 * S, 0.014 * S,
    { segments: 2, smoothness: L.smoothness, taper: 0.94 }
  ));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const accentStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.11 * S, 0.026 * S, 0.065 * S, 0.009 * S, { segments: 1, smoothness: 2.4 }
  ));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.outerW * 0.5 - 0.062 * S);
      const cz = sz * (L.outerD * 0.5 - 0.062 * S);

      const bracket = makeMesh(`plinth_bracket_${tag}`, bracketGeo, matIron);
      bracket.position.set(cx, L.plinthBaseY + L.plinthH * 0.5 + 0.002 * S, cz);
      animGroup.add(bracket);

      const rivetTop = makeMesh(`plinth_rivet_top_${tag}`, rivetGeo, matBrass);
      rivetTop.position.set(sx * (L.outerW * 0.5 - 0.032 * S), L.plinthTopY + 0.010 * S, sz * (L.outerD * 0.5 - 0.032 * S));
      animGroup.add(rivetTop);

      const rivetSide = makeMesh(`plinth_rivet_side_${tag}`, rivetGeo, matBrass);
      rivetSide.position.set(sx * (L.outerW * 0.5 + 0.014 * S), L.plinthBaseY + L.plinthH * 0.52, sz * (L.outerD * 0.5 - 0.055 * S));
      animGroup.add(rivetSide);
    }
  }

  for (const [idx, ax, az, rotY] of [
    [1, 0, L.outerD * 0.5 + 0.018 * S, 0],
    [2, 0, -L.outerD * 0.5 - 0.018 * S, Math.PI],
    [3, -L.outerW * 0.5 - 0.018 * S, 0.06 * S, Math.PI * 0.5],
    [4, L.outerW * 0.5 + 0.018 * S, 0.16 * S, -Math.PI * 0.5]
  ]) {
    const chip = makeMesh(`plinth_accent_trim_${idx}`, accentStoneGeo, matAccent);
    chip.position.set(ax, L.skirtH + 0.008 * S, az);
    chip.rotation.set(0, rotY + (rand() - 0.5) * 0.08, 0);
    animGroup.add(chip);
  }
  bracketGeo.dispose();
  rivetGeo.dispose();
  accentStoneGeo.dispose();

  // 4. Optional Corner Trap Spike Turrets & Side Conduits (Structure Knob)
  if (L.hasCornerSpikes) {
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.052 * S, 0.022 * S],
      [0.038 * S, 0.036 * S],
      [0, 0.036 * S]
    ], 8));
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.rSpike, 0.088 * S, 4)));
    const pipGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));

    const cornerCoords = [];
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const tx = sx * (L.outerW * 0.5 - 0.072 * S);
        const tz = sz * (L.outerD * 0.5 - 0.072 * S);
        cornerCoords.push([sx, sz, tx, tz]);

        const cap = markNamedPart(makeMesh(`corner_trap_cap_${tag}`, capGeo, matBrass));
        cap.position.set(tx, L.plinthTopY + 0.004 * S, tz);
        animGroup.add(cap);

        const spike = makeMesh(`corner_trap_spike_${tag}`, spikeGeo, matIron);
        spike.position.set(tx, L.plinthTopY + 0.074 * S, tz);
        spike.rotation.y = Math.PI * 0.25;
        animGroup.add(spike);

        const pip = makeMesh(`corner_trap_rune_${tag}`, pipGeo, matRune, false);
        pip.position.set(tx + sx * 0.038 * S, L.plinthTopY + 0.024 * S, tz + sz * 0.038 * S);
        animGroup.add(pip);
      }
    }
    capGeo.dispose();
    spikeGeo.dispose();
    pipGeo.dispose();

    const pipeY = L.plinthTopY + 0.014 * S;
    const halfSpanX = L.outerW * 0.5 - 0.072 * S;
    const halfSpanZ = L.outerD * 0.5 - 0.072 * S;
    makeStrutBetween('conduit_pipe_rear', [-halfSpanX, pipeY, -halfSpanZ], [halfSpanX, pipeY, -halfSpanZ], 0.013 * S, matIron, { embed: 0.015 * S, parent: animGroup });
    makeStrutBetween('conduit_pipe_left', [-halfSpanX, pipeY, -halfSpanZ], [-halfSpanX, pipeY, halfSpanZ], 0.013 * S, matIron, { embed: 0.015 * S, parent: animGroup });
  }

  // 5. Moving Pressure Plate Assembly (Prismatic Slide Pivot)
  const platePivot = markNamedPart(mountPivotAtLocal('plate_pivot', animGroup, [0, L.plateRestY, 0], {
    role: 'pressure_plate_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-L.maxDrop, 0] },
    defaultOpenRatio: triggered
  }));
  const plateOffset = makeOffsetGroup(platePivot, 'plate_press_offset', {
    rot: [0, 0, 0],
    pos: [0, -triggered * L.maxDrop, 0]
  });

  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.slabW, L.slabH, L.slabD, 0.016 * S,
    { segments: 2, smoothness: L.smoothness, taper: 0.95 }
  ));
  const slabMesh = markNamedPart(makeMesh('pressure_plate_slab', slabGeo, matStone));
  slabMesh.position.set(0, 0, 0);
  plateOffset.add(slabMesh);
  slabGeo.dispose();

  // Underside plunger legs embedded into slab and extending into pit
  const plungerGeo = makeLatheProfile([
    [0, -0.048 * S],
    [0.022 * S, -0.048 * S],
    [0.024 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const plunger = makeMesh(`slab_plunger_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, plungerGeo, matIron);
      plunger.position.set(sx * springOffX, -L.slabH * 0.5, sz * springOffZ);
      plateOffset.add(plunger);
    }
  }
  plungerGeo.dispose();

  // Octagonal Brass Rune Medallion Bezel + Circular Rune Decal + Center Faceted Cabochon
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
  }
  const medallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.022 * S, 0.005 * S, {
    axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const medallionMesh = markNamedPart(makeMesh('plate_rune_medallion', medallionGeo, matBrass));
  medallionMesh.position.set(0, L.slabTopLocalY + 0.004 * S, 0);
  plateOffset.add(medallionMesh);
  medallionGeo.dispose();

  const decalDiam = L.rMedallion * 1.62;
  mountSurfaceDecal('plate_rune_decal', medallionMesh, matRuneDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: plateOffset
  });

  const gemCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rGem * 1.42, 0],
    [L.rGem * 1.24, 0.014 * S],
    [L.rGem * 0.92, 0.018 * S],
    [0, 0.018 * S]
  ], 10);
  const gemCollar = makeMesh('plate_gem_collar', gemCollarGeo, matIron);
  gemCollar.position.set(0, L.slabTopLocalY + 0.012 * S, 0);
  plateOffset.add(gemCollar);
  gemCollarGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const gemMesh = markNamedPart(makeMesh('plate_center_gem', gemGeo, matRune, false));
  gemMesh.scale.set(1.0, 0.58, 1.0);
  gemMesh.position.set(0, L.slabTopLocalY + 0.028 * S, 0);
  plateOffset.add(gemMesh);
  gemGeo.dispose();

  const slabStudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.068 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stud = makeMesh(`slab_corner_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, slabStudGeo, matBrass);
      stud.position.set(sx * (L.slabW * 0.36), L.slabTopLocalY + 0.003 * S, sz * (L.slabD * 0.36));
      plateOffset.add(stud);
    }
  }
  slabStudGeo.dispose();

  // 6. Asymmetric Rear-Right Mechanical Trip Lever Housing & Lever Pivot
  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.095 * S, 0.098 * S, 0.165 * S, 0.014 * S, { segments: 2, smoothness: L.smoothness }
  ));
  const housingMesh = markNamedPart(makeMesh('lever_gearbox_housing', housingGeo, matIron));
  housingMesh.position.set(L.leverBoxX, L.leverBoxY, L.leverBoxZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.025 * S],
    [0.032 * S, -0.025 * S],
    [0.032 * S, 0.025 * S],
    [0, 0.025 * S]
  ], 10);
  const leverCollar = makeMesh('lever_axle_collar', collarGeo, matBrass);
  leverCollar.rotation.z = -Math.PI * 0.5;
  leverCollar.position.set(L.leverBoxX + 0.042 * S, L.leverBoxY + 0.012 * S, L.leverBoxZ);
  animGroup.add(leverCollar);
  collarGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverBoxX + 0.056 * S, L.leverBoxY + 0.012 * S, L.leverBoxZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-15, 55] },
    defaultOpenRatio: triggered
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_trip_offset', { rot: [triggered * 0.72, 0, 0] });

  makeStrutBetween('lever_arm_shaft', [0, 0, 0], [0.014 * S, 0.145 * S, 0], [0.011 * S, 0.009 * S], matIron, {
    embedA: 0.012 * S, embedB: 0.012 * S, parent: leverOffset
  });

  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rLeverKnob * 0.65, 0],
    [L.rLeverKnob, 0.016 * S],
    [L.rLeverKnob * 0.92, 0.038 * S],
    [L.rLeverKnob * 0.45, 0.048 * S],
    [0, 0.048 * S]
  ], 12);
  const leverKnob = markNamedPart(makeMesh('lever_grip_knob', knobGeo, matBrass));
  leverKnob.position.set(0.014 * S, 0.135 * S, 0);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // 7. Sockets & Analytical Colliders
  addSocket('top_stack', plateOffset, [0, L.slabTopLocalY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.pitFloorY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.leverBoxX + 0.048 * S, L.leverBoxY, L.leverBoxZ - 0.082 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_pressure_plate_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(plateOffset, {
    name: 'col_pressure_plate_slab',
    type: 'box',
    parentNode: plateOffset,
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
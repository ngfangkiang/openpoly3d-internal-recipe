// Asset: dungeon_arrow_trap | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dungeon_arrow_trap',
  name: 'Dungeon Arrow Trap',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'trigger_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'arrow', 'hazard', 'fantasy', 'mechanism'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the hinged armored hood for candles, skulls, or small dungeon props',
    interior_socket: 'Inside the top tension chamber for arcane core crystals or status VFX',
    slot_1: 'Center arrow firing muzzle on the sliding bolt carriage for projectile or muzzle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_crypt',
      options: ['mossy_crypt', 'obsidian_forge', 'gilded_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trapWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.78,
      max: 1.18,
      step: 0.05
    },
    portCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 1
    },
    hasPressurePlate: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Mossy Crypt Volley Trap',
      values: { colorway: 'mossy_crypt', accentColor: '', trapWidth: 0.94, portCount: 3, hasPressurePlate: true, triggered: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Single-Bolt Pillar',
      values: { colorway: 'obsidian_forge', accentColor: '', trapWidth: 0.78, portCount: 1, hasPressurePlate: false, triggered: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Gilded Grand Volley Trap',
      values: { colorway: 'gilded_sanctum', accentColor: '', trapWidth: 1.18, portCount: 3, hasPressurePlate: true, triggered: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Armed Night Trap',
      values: { colorway: 'obsidian_forge', accentColor: '#00E5FF', trapWidth: 0.98, portCount: 3, hasPressurePlate: true, triggered: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Twin-Port Sanctum Turret',
      values: { colorway: 'gilded_sanctum', accentColor: '#FF9E2C', trapWidth: 1.06, portCount: 2, hasPressurePlate: false, triggered: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_floor_spike_trap',
    'wall_lever_switch',
    'dungeon_arrow_bundle',
    'iron_dungeon_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_crypt', 'obsidian_forge', 'gilded_sanctum'], 'mossy_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trapWidth = clamp(options.trapWidth, 0.78, 1.18, 0.94);
  const portCount = clampInt(options.portCount, 1, 3, 3);
  const hasPressurePlate = options.hasPressurePlate !== undefined ? Boolean(options.hasPressurePlate) : true;
  const triggered = clamp(options.triggered, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, trapWidth, portCount, hasPressurePlate, triggered, nightMode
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
    mossy_crypt:    { stone: '#6E777E', stoneDark: '#4D555C', iron: '#3A414A', brass: '#C99B49', wood: '#8B5A32', fletch: '#C93B4B', rune: '#FF9E2C' },
    obsidian_forge: { stone: '#4B505C', stoneDark: '#323640', iron: '#2A3038', brass: '#9AA6B5', wood: '#6A4428', fletch: '#2F6FD6', rune: '#00E5FF' },
    gilded_sanctum: { stone: '#8B857B', stoneDark: '#686259', iron: '#433D39', brass: '#E2B44F', wood: '#7D4E2A', fletch: '#3B8C5A', rune: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_crypt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = 1.0;
  const bodyW = trapWidth * S;
  const bodyH = 0.76 * S;
  const bodyD = 0.54 * S;
  const plinthW = bodyW + 0.16 * S;
  const plinthH = 0.11 * S;
  const plinthD = bodyD + 0.14 * S;
  const collarH = 0.055 * S;
  const bodyBaseY = plinthH + collarH - 0.010 * S;
  const bodyTopY = bodyBaseY + bodyH;
  const lidH = 0.12 * S;
  const archH = 0.085 * S;
  const lidHingeY = bodyTopY + 0.012 * S;
  const lidHingeZ = -bodyD * 0.44;
  const recessBorder = 0.085 * S;
  const recessDepth = 0.15 * S;
  const recessBackZ = bodyD * 0.5 - recessDepth;
  const portY = bodyBaseY + bodyH * 0.48;
  const plateW = Math.min(bodyW * 0.78, 0.74 * S);
  const plateH = 0.052 * S;
  const plateD = 0.42 * S;
  const plateZ = plinthD * 0.5 + plateD * 0.5 + 0.085 * S;
  const rMuzzle = 0.056 * S;
  const rShaft = 0.011 * S;
  const rRivet = 0.013 * S;
  const rCog = 0.115 * S;
  const rCore = 0.048 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, plinthW, plinthH, plinthD, collarH,
    bodyBaseY, bodyTopY, lidH, archH, lidHingeY, lidHingeZ,
    recessBorder, recessDepth, recessBackZ, portY,
    plateW, plateH, plateD, plateZ,
    rMuzzle, rShaft, rRivet, rCog, rCore,
    portCount, hasPressurePlate
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);
  const matStone = makeMat('mat_trap_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_trap_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_trap_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matFletch = makeMat('mat_trap_fletch', 'cloth_accent', {
    color: pal.fletch, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matRune = makeMat('mat_trap_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_crypt;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_trap_stone) matByName.mat_trap_stone.color.set(p.stone);
    if (matByName.mat_trap_stone_dark) matByName.mat_trap_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_wood) matByName.mat_trap_wood.color.set(p.wood);
    if (matByName.mat_trap_fletch) matByName.mat_trap_fletch.color.set(p.fletch);
    if (matByName.mat_trap_rune) {
      matByName.mat_trap_rune.color.set(rColor);
      setDayEmissive(matByName.mat_trap_rune, rColor, 0.22);
      setNightEmissive(matByName.mat_trap_rune, rColor, 1.45);
    }
  });

  const monolithGroup = makeGroup('trap_monolith_group');
  animGroup.add(monolithGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('trap_plinth', plinthGeo, matStoneDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  monolithGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.056 * S, L.collarH, L.bodyD + 0.056 * S, 0.014 * S, 2, smooth, 0.96));
  const collarMesh = makeMesh('trap_base_collar', collarGeo, matIron);
  collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.008 * S, 0);
  monolithGroup.add(collarMesh);
  collarGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.recessBorder, L.recessDepth, 0.018 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('trap_monolith_body', bodyGeo, matStone));
  bodyMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.5, 0);
  monolithGroup.add(bodyMesh);
  bodyGeo.dispose();

  const recessBackplateGeo = makeRoundedBox(L.bodyW - L.recessBorder * 2.08, L.bodyH - L.recessBorder * 2.08, 0.028 * S, 0.006 * S, 1, 2.8);
  const recessBackplate = makeMesh('trap_recess_backplate', recessBackplateGeo, matIron);
  recessBackplate.position.set(0, L.bodyBaseY + L.bodyH * 0.5, L.recessBackZ + 0.014 * S);
  monolithGroup.add(recessBackplate);
  recessBackplateGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.bodyH + 0.020 * S, 0.064 * S, 0.012 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const clampMesh = makeMesh(`trap_corner_clamp_${tag}`, clampGeo, matIron);
      clampMesh.position.set(sx * (L.bodyW * 0.5 - 0.012 * S), L.bodyBaseY + L.bodyH * 0.5, sz * (L.bodyD * 0.5 - 0.012 * S));
      monolithGroup.add(clampMesh);

      for (const [ryIdx, ryFrac] of [[1, 0.22], [2, 0.78]]) {
        const rivet = makeMesh(`trap_rivet_${tag}_${ryIdx}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.bodyW * 0.5 - 0.008 * S), L.bodyBaseY + L.bodyH * ryFrac, sz * (L.bodyD * 0.5 + 0.018 * S));
        monolithGroup.add(rivet);
      }
    }
  }
  clampGeo.dispose();
  rivetGeo.dispose();

  const topBayGeo = makeRecessedPanel(L.bodyW * 0.86, 0.065 * S, L.bodyD * 0.82, 0.045 * S, 0.042 * S, 0.008 * S, { upAxis: '+y' });
  const topBayMesh = makeMesh('trap_top_chamber', topBayGeo, matStoneDark);
  topBayMesh.position.set(0, L.bodyTopY + 0.022 * S, 0);
  monolithGroup.add(topBayMesh);
  topBayGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', monolithGroup, [0, L.bodyTopY + 0.055 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.85 }
  }));
  const coreCradleGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.068 * S, 0.018 * S], [0.050 * S, 0.032 * S], [0, 0.032 * S]
  ], 12);
  const coreCradle = makeMesh('trap_core_cradle', coreCradleGeo, matBrass);
  coreCradle.position.set(0, L.bodyTopY + 0.008 * S, 0);
  monolithGroup.add(coreCradle);
  coreCradleGeo.dispose();

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreCrystal = markNamedPart(makeMesh('trap_arcane_core', coreCrystalGeo, matRune, false));
  coreCrystal.scale.set(1.0, 1.35, 1.0);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const rearHatchGeo = makeRecessedPanel(L.bodyW * 0.54, L.bodyH * 0.46, 0.052 * S, 0.036 * S, 0.026 * S, 0.008 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('trap_rear_hatch', rearHatchGeo, matIron));
  rearHatch.position.set(0, L.bodyBaseY + L.bodyH * 0.52, -L.bodyD * 0.5 - 0.016 * S);
  monolithGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const cogPts = makeCogPoints(10, L.rCog, L.rCog * 0.76, 0.48);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.028 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
  const rearCog = markNamedPart(makeMesh('trap_rear_ratchet', cogGeo, matBrass));
  rearCog.position.set(0, L.bodyBaseY + L.bodyH * 0.52, -L.bodyD * 0.5 - 0.044 * S);
  monolithGroup.add(rearCog);
  cogGeo.dispose();

  const crankHubGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.024 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);
  const crankHub = makeMesh('trap_rear_crank_hub', crankHubGeo, matIron);
  crankHub.rotation.x = -Math.PI * 0.5;
  crankHub.position.set(0, L.bodyBaseY + L.bodyH * 0.52, -L.bodyD * 0.5 - 0.052 * S);
  monolithGroup.add(crankHub);
  crankHubGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `trap_rear_buttress_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.bodyW * 0.34, L.plinthH * 0.72, -L.plinthD * 0.46],
      [sx * L.bodyW * 0.34, L.bodyBaseY + L.bodyH * 0.42, -L.bodyD * 0.46],
      [0.028 * S, 0.022 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: monolithGroup }
    );
  }

  const matBrowDecal = makeCanvasDecal('mat_trap_brow_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HAZARD', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('trap_front_brow_decal', bodyMesh, matBrowDecal, [L.bodyW * 0.52, 0.058 * S], {
    face: '+z',
    offsetUV: [0, L.bodyH * 0.5 - L.recessBorder * 0.52],
    surfaceOffset: 0.0045 * S,
    parent: monolithGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', monolithGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: triggered * 0.55
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-triggered * 0.78, 0, 0] });

  const hoodGeo = makeVaultedChestBox(L.bodyW + 0.04 * S, L.bodyW * 0.96, L.lidH, L.bodyD + 0.02 * S, L.bodyD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.034 * S
  });
  const hoodMesh = markNamedPart(makeMesh('trap_armored_hood', hoodGeo, matStoneDark));
  hoodMesh.position.set(0, L.lidH * 0.5, -L.lidHingeZ);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068 * S, 0.072 * S, L.lidH + 0.016 * S, L.bodyD + 0.044 * S, L.bodyD + 0.016 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [sIdx, sx] of [[1, -L.bodyW * 0.30], [2, L.bodyW * 0.30]]) {
    const strap = makeMesh(`trap_hood_strap_${sIdx}`, strapGeo, matBrass);
    strap.position.set(sx, L.lidH * 0.5, -L.lidHingeZ);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.62, 0.048 * S, 0.042 * S, 0.010 * S, 1, 2.8));
  const visorMesh = makeMesh('trap_hood_visor', visorGeo, matIron);
  visorMesh.position.set(0, 0.018 * S, -L.lidHingeZ + L.bodyD * 0.5 + 0.016 * S);
  lidOffset.add(visorMesh);
  visorGeo.dispose();

  const matSigilDecal = makeCanvasDecal('mat_trap_top_sigil', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#323842';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.28);
    ctx2d.lineTo(cx + w * 0.22, cy + w * 0.16);
    ctx2d.lineTo(cx - w * 0.22, cy + w * 0.16);
    ctx2d.closePath();
    ctx2d.stroke();
  }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('trap_hood_sigil_decal', hoodMesh, matSigilDecal, [0.22 * S, 0.22 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', monolithGroup, [L.bodyW * 0.5 + 0.018 * S, L.bodyBaseY + L.bodyH * 0.54, 0], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: triggered
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [(-0.42 + triggered * 0.84), 0, 0] });

  const leverBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.14 * S, 0.14 * S, 0.014 * S, 1, 2.8));
  const leverBox = makeMesh('trap_lever_housing', leverBoxGeo, matIron);
  leverBox.position.set(L.bodyW * 0.5 + 0.008 * S, L.bodyBaseY + L.bodyH * 0.54, 0);
  monolithGroup.add(leverBox);
  leverBoxGeo.dispose();

  makeStrutBetween('trap_lever_arm', [0.008 * S, 0, 0], [0.055 * S, 0.24 * S, 0], [0.016 * S, 0.013 * S], matBrass, {
    embed: 0.015 * S, radialSeg: 8, parent: leverOffset
  });
  const gripGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0.010 * S], [0.028 * S, 0.060 * S], [0.022 * S, 0.110 * S], [0, 0.120 * S]
  ], 10);
  const leverGrip = markNamedPart(makeMesh('trap_lever_grip', gripGeo, matWood));
  leverGrip.position.set(0.055 * S, 0.22 * S, 0);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const leverGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const leverGem = makeMesh('trap_lever_gem', leverGemGeo, matRune, false);
  leverGem.position.set(0.055 * S, 0.352 * S, 0);
  leverOffset.add(leverGem);
  leverGemGeo.dispose();

  const portXs = portCount === 1
    ? [0]
    : portCount === 2
      ? [-L.bodyW * 0.20, L.bodyW * 0.20]
      : [-L.bodyW * 0.26, 0, L.bodyW * 0.26];

  const muzzleGeo = makeLatheProfile([
    [0, 0], [L.rMuzzle * 1.12, 0], [L.rMuzzle * 1.05, 0.055 * S], [L.rMuzzle * 0.88, 0.068 * S], [0, 0.068 * S]
  ], 12);
  const muzzleInnerGeo = new THREE.CylinderGeometry(L.rMuzzle * 0.56, L.rMuzzle * 0.56, 0.022 * S, 10);
  for (const [pIdx, px] of portXs.entries()) {
    const muzzle = makeMesh(`trap_muzzle_bezel_${pIdx + 1}`, muzzleGeo, matBrass);
    muzzle.rotation.x = Math.PI * 0.5;
    muzzle.position.set(px, L.portY, L.recessBackZ + 0.022 * S);
    monolithGroup.add(muzzle);

    const bore = makeMesh(`trap_muzzle_bore_${pIdx + 1}`, muzzleInnerGeo, matIron);
    bore.rotation.x = Math.PI * 0.5;
    bore.position.set(px, L.portY, L.recessBackZ + 0.084 * S);
    monolithGroup.add(bore);
  }
  muzzleGeo.dispose();
  muzzleInnerGeo.dispose();

  const boltRackPivot = markNamedPart(mountPivotAtLocal('bolt_rack_pivot', monolithGroup, [0, L.portY, L.recessBackZ + 0.036 * S], {
    role: 'bolt_carriage',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, 0.18 * S] },
    defaultOpenRatio: triggered
  }));
  const boltRackOffset = makeOffsetGroup(boltRackPivot, 'bolt_rack_offset', { rot: [0, 0, 0], pos: [0, 0, triggered * 0.16 * S] });

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.62, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const yokeMesh = makeMesh('trap_bolt_yoke', yokeGeo, matIron);
  yokeMesh.position.set(0, 0, 0.012 * S);
  boltRackOffset.add(yokeMesh);
  yokeGeo.dispose();

  const shaftGeo = new THREE.CylinderGeometry(L.rShaft, L.rShaft * 0.92, 0.24 * S, 8);
  const arrowHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.075 * S], [0.026 * S, 0.0], [0.010 * S, -0.014 * S], [-0.010 * S, -0.014 * S], [-0.026 * S, 0.0]],
    0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const fletchGeo = makeRoundedBox(0.034 * S, 0.006 * S, 0.058 * S, 0.002 * S, 1, 2.6);
  for (const [bIdx, px] of portXs.entries()) {
    const shaft = makeMesh(`trap_arrow_shaft_${bIdx + 1}`, shaftGeo, matWood);
    shaft.rotation.x = Math.PI * 0.5;
    shaft.position.set(px, 0, 0.13 * S);
    boltRackOffset.add(shaft);

    const head = makeMesh(`trap_arrow_head_${bIdx + 1}`, arrowHeadGeo, matBrass);
    head.rotation.x = Math.PI * 0.5;
    head.position.set(px, 0, 0.245 * S);
    boltRackOffset.add(head);

    for (const fSign of [-1, 1]) {
      const fletch = makeMesh(`trap_arrow_fletch_${bIdx + 1}_${fSign > 0 ? 'a' : 'b'}`, fletchGeo, matFletch);
      fletch.rotation.z = fSign * Math.PI * 0.25;
      fletch.position.set(px, 0, 0.058 * S);
      boltRackOffset.add(fletch);
    }
  }
  shaftGeo.dispose();
  arrowHeadGeo.dispose();
  fletchGeo.dispose();

  let plateGroup = null;
  if (hasPressurePlate) {
    plateGroup = makeGroup('trap_pressure_plate_group');
    animGroup.add(plateGroup);

    const frameGeo = makeRecessedPanel(L.plateW, L.plateH, L.plateD, 0.048 * S, 0.024 * S, 0.008 * S, { upAxis: '+y' });
    const frameMesh = markNamedPart(makeMesh('trap_plate_frame', frameGeo, matStoneDark));
    frameMesh.position.set(0, L.plateH * 0.5, L.plateZ);
    plateGroup.add(frameMesh);
    frameGeo.dispose();

    const tileDrop = triggered * 0.014 * S;
    const tileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW - 0.11 * S, 0.028 * S, L.plateD - 0.11 * S, 0.006 * S, 1, 2.6));
    const tileMesh = markNamedPart(makeMesh('trap_plate_tile', tileGeo, matStone));
    tileMesh.position.set(0, L.plateH * 0.5 + 0.016 * S - tileDrop, L.plateZ);
    plateGroup.add(tileMesh);
    tileGeo.dispose();

    const plateGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    const plateGem = makeMesh('trap_plate_rune_gem', plateGemGeo, matRune, false);
    plateGem.scale.set(1.2, 0.45, 1.2);
    plateGem.position.set(0, L.plateH + 0.016 * S - tileDrop, L.plateZ);
    plateGroup.add(plateGem);
    plateGemGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `trap_trip_conduit_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.plateW * 0.30, L.plateH * 0.48, L.plateZ - L.plateD * 0.46],
        [sx * L.plateW * 0.30, L.plinthH * 0.46, L.plinthD * 0.46],
        [0.014 * S, 0.014 * S],
        matIron,
        { embed: 0.020 * S, radialSeg: 8, parent: plateGroup }
      );
    }
  }

  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, -L.lidHingeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', monolithGroup, [0, L.bodyTopY + 0.055 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', boltRackOffset, [0, 0, 0.28 * S], [0, 0, 0], {
    accepts: ['projectile', 'vfx_muzzle']
  });

  addAutoCollider(monolithGroup, {
    name: 'col_trap_monolith',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  if (plateGroup) {
    addAutoCollider(plateGroup, {
      name: 'col_pressure_plate',
      type: 'box',
      parentNode: animGroup,
      layer: 'mechanism'
    });
  }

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
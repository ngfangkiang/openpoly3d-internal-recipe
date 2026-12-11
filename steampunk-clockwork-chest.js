// Asset: steampunk_clockwork_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'steampunk_clockwork_chest',
  name: 'Steampunk Clockwork Chest',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway', 'clockwork_mechanism'],
  sceneTags: ['steampunk', 'chest', 'clockwork', 'brass', 'victorian', 'treasure', 'prop', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of velvet-lined chest cavity for aether relics or treasure pickups',
    slot_1: 'Left interior compartment slot for small steampunk vials or instruments',
    slot_2: 'Right interior compartment slot for small steampunk vials or instruments',
    top_stack: 'Top center of vaulted brass-bound lid for stacking lanterns, goggles, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brass_mahogany',
      options: ['brass_mahogany', 'copper_obsidian', 'aether_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.74,
      max: 1.24,
      step: 0.05
    },
    hasSteamManifold: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brass Mahogany Vault',
      values: { colorway: 'brass_mahogany', accentColor: '', chestWidth: 0.96, hasSteamManifold: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Lockbox',
      values: { colorway: 'copper_obsidian', accentColor: '', chestWidth: 0.74, hasSteamManifold: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Aether Coffer',
      values: { colorway: 'aether_ivory', accentColor: '', chestWidth: 1.24, hasSteamManifold: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Aether-Lit Night Vault',
      values: { colorway: 'copper_obsidian', accentColor: '#00E5FF', chestWidth: 0.98, hasSteamManifold: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Travel Trunk',
      values: { colorway: 'aether_ivory', accentColor: '#FF9E2C', chestWidth: 1.12, hasSteamManifold: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_clockwork_key',
    'aether_pressure_lantern',
    'steampunk_workbench_vise',
    'copper_steam_boiler_keg'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brass_mahogany', 'copper_obsidian', 'aether_ivory'], 'brass_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.74, 1.24, 0.96);
  const hasSteamManifold = options.hasSteamManifold !== undefined ? Boolean(options.hasSteamManifold) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chestWidth, hasSteamManifold, openAmount, nightMode, scale: scaleVal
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
    brass_mahogany: {
      wood: '#6E3B23',
      brass: '#D4A24C',
      copper: '#B86B43',
      iron: '#3A414A',
      velvet: '#7E2432',
      gold: '#F2B83B',
      aether: '#00E5FF'
    },
    copper_obsidian: {
      wood: '#3E383C',
      brass: '#C99648',
      copper: '#C86D44',
      iron: '#282E36',
      velvet: '#2A3B6E',
      gold: '#E6B245',
      aether: '#FF9E2C'
    },
    aether_ivory: {
      wood: '#8A5D3B',
      brass: '#E2B659',
      copper: '#C77A52',
      iron: '#454C56',
      velvet: '#2E6150',
      gold: '#FFCA3A',
      aether: '#38E8FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brass_mahogany;
  const aetherHex = resolveHex(accentColor, pal.aether);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.58 * S;
  const footH = 0.044 * S;
  const wallT = 0.056 * S;
  const cavityDepth = baseH * 0.72;
  const cavityFloorY = footH + baseH - cavityDepth;
  const lidH = 0.145 * S;
  const archH = 0.135 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rGear = 0.070 * S;
  const rGauge = 0.058 * S;
  const rValve = 0.068 * S;
  const rTank = 0.052 * S;
  const tankH = baseH * 0.66;
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, cavityDepth, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ,
    rGear, rGauge, rValve, rTank, tankH
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_chest_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matCopper = makeMat('mat_chest_copper', 'metal_hardware', {
    color: pal.copper,
    roughness: 0.28,
    metalness: 0.55,
    hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_chest_glass', 'glass_clear', {
    color: '#D4F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matAether = makeMat('mat_chest_aether', 'emissive_core', {
    color: aetherHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: aetherHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: aetherHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: aetherHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brass_mahogany;
    const aeHex = rHex(applied.accentColor, p.aether);
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_brass) matByName.mat_chest_brass.color.set(p.brass);
    if (matByName.mat_chest_copper) matByName.mat_chest_copper.color.set(p.copper);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_aether) {
      matByName.mat_chest_aether.color.set(aeHex);
      setDayEmissive(matByName.mat_chest_aether, aeHex, 0.22);
      setNightEmissive(matByName.mat_chest_aether, aeHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const velvetGeo = makeRoundedBox(
    L.baseW - L.wallT * 2.16,
    0.024 * S,
    L.baseD - L.wallT * 2.16,
    0.008 * S,
    2,
    2.4
  );
  const velvetPad = makeMesh('chest_velvet_pad', velvetGeo, matVelvet);
  velvetPad.position.set(0, L.cavityFloorY + 0.012 * S, 0);
  animGroup.add(velvetPad);
  velvetGeo.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.024 * S, 0.036 * S, L.baseD + 0.024 * S, 0.009 * S, 2, 2.5));
  const skirtMesh = makeMesh('chest_lower_trim', skirtGeo, matIron);
  skirtMesh.position.set(0, L.footH + 0.026 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.008 * S, 0.115 * S, 0.014 * S, 2, 2.4, 0.88));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.014 * S, 0.056 * S, 0.012 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chest_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${tag}`, cornerGeo, matBrass);
      post.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(post);

      for (const [ri, ry] of [[1, 0.24], [2, 0.54], [3, 0.82]]) {
        const rivet = makeMesh(`chest_rivet_${tag}_${ri}`, rivetGeo, matCopper);
        rivet.position.set(
          sx * (L.baseW * 0.5 - 0.010 * S),
          L.footH + L.baseH * ry,
          sz * (L.baseD * 0.5 + 0.014 * S)
        );
        animGroup.add(rivet);
      }
    }

    const sideTag = sx > 0 ? 'l' : 'r';
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.088 * S, 0.135 * S, 0.006 * S, 1, 2.8));
    const handlePlate = makeMesh(`chest_handle_plate_${sideTag}`, plateGeo, matBrass);
    handlePlate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.50, 0);
    animGroup.add(handlePlate);
    plateGeo.dispose();

    const handleRing = makeMesh(`chest_handle_${sideTag}`, new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 16), matIron);
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.022 * S), L.footH + L.baseH * 0.44, 0);
    animGroup.add(handleRing);
  }
  footGeo.dispose();
  cornerGeo.dispose();

  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.105 * S, 0.072 * S],
      [0.105 * S, 0.072 * S],
      [0.092 * S, -0.055 * S],
      [0.0, -0.108 * S],
      [-0.092 * S, -0.055 * S]
    ],
    0.024 * S,
    0.007 * S,
    { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', escutcheonGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.068 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(lockPlate);
  escutcheonGeo.dispose();

  const gearLockPivot = markNamedPart(mountPivotAtLocal('gear_lock_pivot', animGroup, [0, L.lidHingeY - 0.068 * S, L.baseD * 0.5 + 0.028 * S], {
    role: 'clockwork_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const gearPts = makeCogPoints(10, L.rGear, L.rGear * 0.72, 0.46);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  const lockGearMesh = markNamedPart(makeMesh('chest_lock_gear', gearGeo, matCopper));
  gearLockPivot.add(lockGearMesh);
  gearGeo.dispose();

  const lockGem = markNamedPart(makeMesh(
    'chest_lock_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))),
    matAether,
    false
  ));
  lockGem.position.set(0, 0, 0.014 * S);
  gearLockPivot.add(lockGem);

  const matPlaqueDecal = makeCanvasDecal('mat_chest_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#B86B43';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AETHER VAULT', w * 0.5, h * 0.44, w - 64);
    ctx2d.fillStyle = '#C89B54';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('MK-IV CLOCKWORK', w * 0.5, h * 0.72, w - 64);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('chest_front_plaque', baseMesh, matPlaqueDecal, [0.24 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const hingePinGeo = makeLatheProfile(
    [[0, -0.048 * S], [0.018 * S, -0.048 * S], [0.018 * S, 0.048 * S], [0, 0.048 * S]],
    12
  );
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.18 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const [hi, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const strap = makeMesh(`chest_rear_hinge_strap_${hi}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.lidHingeY - 0.10 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(strap);

    const pin = makeMesh(`chest_rear_hinge_pin_${hi}`, hingePinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(pin);
  }
  hingePinGeo.dispose();
  hingeStrapGeo.dispose();

  const rearBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.10 * S, 0.016 * S, 0.006 * S, 1, 2.6));
  const rearBadge = makeMesh('chest_rear_plaque', rearBadgeGeo, matBrass);
  rearBadge.position.set(0, L.footH + L.baseH * 0.48, L.lidHingeZ - 0.007 * S);
  animGroup.add(rearBadge);
  rearBadgeGeo.dispose();

  if (hasSteamManifold) {
    const tankY = L.footH + L.baseH * 0.44;
    const tankZ = L.lidHingeZ - L.rTank - 0.012 * S;
    const tankHalfH = L.tankH * 0.5;
    const tankGeo = makeLatheProfile([
      [0, -tankHalfH],
      [L.rTank * 0.72, -tankHalfH],
      [L.rTank, -tankHalfH + 0.022 * S],
      [L.rTank, tankHalfH - 0.022 * S],
      [L.rTank * 0.72, tankHalfH],
      [0, tankHalfH]
    ], 16);
    const tankBandGeo = new THREE.TorusGeometry(L.rTank + 0.004 * S, 0.007 * S, 8, 16);

    for (const [ti, sx] of [[1, -1], [2, 1]]) {
      const tx = sx * (L.baseW * 0.24);
      const tank = markNamedPart(makeMesh(`steam_tank_${ti}`, tankGeo, matCopper));
      tank.position.set(tx, tankY, tankZ);
      animGroup.add(tank);

      const bTop = makeMesh(`steam_tank_band_top_${ti}`, tankBandGeo, matBrass);
      bTop.rotation.x = Math.PI * 0.5;
      bTop.position.set(tx, tankY + tankHalfH * 0.55, tankZ);
      animGroup.add(bTop);

      const bBot = makeMesh(`steam_tank_band_bot_${ti}`, tankBandGeo, matBrass);
      bBot.rotation.x = Math.PI * 0.5;
      bBot.position.set(tx, tankY - tankHalfH * 0.55, tankZ);
      animGroup.add(bBot);

      makeStrutBetween(
        `steam_tank_bracket_${ti}`,
        [tx, tankY, L.lidHingeZ + 0.018 * S],
        [tx, tankY, tankZ],
        0.016 * S,
        matIron,
        { parent: animGroup }
      );
    }
    tankGeo.dispose();
    tankBandGeo.dispose();

    const sightGlassCore = makeMesh(
      'steam_sight_aether_core',
      new THREE.CylinderGeometry(0.016 * S, 0.016 * S, L.tankH * 0.62, 10),
      matAether,
      false
    );
    sightGlassCore.position.set(0, tankY, tankZ);
    animGroup.add(sightGlassCore);

    const sightGlassTube = makeMesh(
      'steam_sight_glass',
      new THREE.CylinderGeometry(0.024 * S, 0.024 * S, L.tankH * 0.68, 12),
      matGlass,
      false
    );
    sightGlassTube.position.set(0, tankY, tankZ);
    animGroup.add(sightGlassTube);

    makeStrutBetween(
      'steam_rear_crossover_top',
      [-L.baseW * 0.24, tankY + tankHalfH * 0.45, tankZ],
      [L.baseW * 0.24, tankY + tankHalfH * 0.45, tankZ],
      0.013 * S,
      matBrass,
      { parent: animGroup }
    );
    makeStrutBetween(
      'steam_rear_crossover_bot',
      [-L.baseW * 0.24, tankY - tankHalfH * 0.45, tankZ],
      [L.baseW * 0.24, tankY - tankHalfH * 0.45, tankZ],
      0.013 * S,
      matBrass,
      { parent: animGroup }
    );

    const pipeX = L.baseW * 0.5 + 0.032 * S;
    const pipePts = [
      [L.baseW * 0.24, tankY + tankHalfH * 0.25, tankZ],
      [pipeX, tankY + tankHalfH * 0.25, L.lidHingeZ - 0.020 * S],
      [pipeX, L.footH + L.baseH * 0.74, -L.baseD * 0.16],
      [pipeX, L.footH + L.baseH * 0.74, L.baseD * 0.30]
    ];
    const pipeGeo = makeTaperedTube(pipePts, 0.015 * S, 20, 10);
    const sidePipe = markNamedPart(makeMesh('steam_side_pipe_l', pipeGeo, matCopper));
    animGroup.add(sidePipe);
    pipeGeo.dispose();

    makeStrutBetween(
      'steam_gauge_mount',
      [L.baseW * 0.5 - 0.015 * S, L.footH + L.baseH * 0.74, L.baseD * 0.30],
      [pipeX + 0.012 * S, L.footH + L.baseH * 0.74, L.baseD * 0.30],
      0.016 * S,
      matIron,
      { parent: animGroup }
    );

    const gaugeGeo = makeLatheProfile([
      [0, -0.022 * S],
      [L.rGauge * 0.88, -0.022 * S],
      [L.rGauge, -0.010 * S],
      [L.rGauge, 0.016 * S],
      [L.rGauge * 0.88, 0.022 * S],
      [0, 0.022 * S]
    ], 18);
    const gaugeBody = markNamedPart(makeMesh('steam_pressure_gauge', gaugeGeo, matBrass));
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(pipeX + 0.012 * S, L.footH + L.baseH * 0.74, L.baseD * 0.33);
    animGroup.add(gaugeBody);
    gaugeGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_pressure_dial_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rDial = w * 0.46;
      ctx2d.fillStyle = '#F7EED6';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rDial, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#3A2A1E';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      for (let i = 0; i <= 10; i++) {
        const ang = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
        ctx2d.strokeStyle = i >= 8 ? '#C93B4B' : '#2B2118';
        ctx2d.lineWidth = i % 2 === 0 ? 6 : 3;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(ang) * rDial * 0.72, cy + Math.sin(ang) * rDial * 0.72);
        ctx2d.lineTo(cx + Math.cos(ang) * rDial * 0.90, cy + Math.sin(ang) * rDial * 0.90);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#2B2118';
      ctx2d.font = 'bold 26px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PSI', cx, cy + rDial * 0.42, rDial * 1.1);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(-0.45) * rDial * 0.68, cy + Math.sin(-0.45) * rDial * 0.68);
      ctx2d.stroke();
      ctx2d.fillStyle = '#3A2A1E';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.05 });

    mountSurfaceDecal('steam_gauge_dial', gaugeBody, matDialDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const gaugeLens = makeMesh('steam_gauge_lens', new THREE.SphereGeometry(L.rGauge * 0.84, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.45), matGlass, false);
    gaugeLens.rotation.x = Math.PI * 0.5;
    gaugeLens.position.set(pipeX + 0.012 * S, L.footH + L.baseH * 0.74, L.baseD * 0.33 + 0.014 * S);
    animGroup.add(gaugeLens);

    const valveX = -L.baseW * 0.5 - 0.044 * S;
    const valveY = L.footH + L.baseH * 0.70;
    const valveZ = L.baseD * 0.16;
    makeStrutBetween(
      'steam_valve_stem',
      [-L.baseW * 0.5 + 0.016 * S, valveY, valveZ],
      [valveX, valveY, valveZ],
      0.014 * S,
      matCopper,
      { parent: animGroup }
    );

    const valvePivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [valveX, valveY, valveZ], {
      role: 'valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    const valveRim = makeMesh('steam_valve_rim', new THREE.TorusGeometry(L.rValve, 0.011 * S, 8, 18), matBrass);
    valveRim.rotation.y = Math.PI * 0.5;
    valvePivot.add(valveRim);

    const spokeGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, L.rValve * 1.92, 6);
    for (const [si, rotX] of [[1, 0], [2, Math.PI * 0.5]]) {
      const spoke = makeMesh(`steam_valve_spoke_${si}`, spokeGeo, matIron);
      spoke.rotation.x = rotX;
      valvePivot.add(spoke);
    }
    spokeGeo.dispose();

    const valveHub = makeMesh('steam_valve_hub', new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.024 * S, 8), matCopper);
    valveHub.rotation.z = Math.PI * 0.5;
    valvePivot.add(valveHub);
  }

  const moundGeo = makeSmoothBlob(L.baseW * 0.27, {
    wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.2, scaleX: 1.38, scaleY: 0.40, scaleZ: 0.78, seed: 19
  });
  const hoardMound = markNamedPart(makeMesh('chest_hoard_mound', moundGeo, matGold));
  hoardMound.position.set(0, L.cavityFloorY + 0.088 * S, 0);
  animGroup.add(hoardMound);
  moundGeo.dispose();

  const hoardCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(8, 0.058 * S, 0.040 * S, 0.45),
    0.014 * S,
    0.003 * S,
    { axis: 'y', bevelSegments: 1 }
  ));
  for (const [ci, cx, cy, cz, rx, rz] of [
    [1, -0.18, 0.125, 0.06, 0.28, 0.22],
    [2, 0.19, 0.130, -0.05, -0.24, -0.32],
    [3, -0.04, 0.145, -0.08, 0.35, -0.15]
  ]) {
    const cog = makeMesh(`chest_hoard_cog_${ci}`, hoardCogGeo, matBrass);
    cog.position.set(cx * S, L.cavityFloorY + cy * S, cz * S);
    cog.rotation.set(rx, ci * 0.8, rz);
    animGroup.add(cog);
  }
  hoardCogGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  for (const [gi, gx, gy, gz] of [[1, -0.12, 0.145, -0.02], [2, 0.11, 0.150, 0.04], [3, 0.01, 0.168, 0.01]]) {
    const crystal = makeMesh(`chest_aether_crystal_${gi}`, crystalGeo, matAether, false);
    crystal.position.set(gx * S, L.cavityFloorY + gy * S, gz * S);
    crystal.rotation.set(0.25 * gi, 0.65 * gi, 0.18 * gi);
    crystal.scale.set(0.85, 1.35, 0.85);
    animGroup.add(crystal);
  }
  crystalGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (Math.PI * 0.48), 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.02, L.lidH, L.baseD, L.baseD * 1.02, L.archH, {
    hollow: true,
    wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068 * S,
    0.072 * S,
    L.lidH + 0.016 * S,
    L.baseD + 0.026 * S,
    L.baseD + 0.030 * S,
    L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.31], [2, L.baseW * 0.31]]) {
    const band = makeMesh(`chest_lid_band_${bIdx}`, bandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    for (const [ri, rz] of [[1, 0.14], [2, 0.86]]) {
      const lr = makeMesh(`chest_lid_rivet_${bIdx}_${ri}`, rivetGeo, matCopper);
      lr.position.set(bx, L.lidH + L.archH * 0.52, L.baseD * rz);
      lidOffset.add(lr);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  const centerBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044 * S,
    0.048 * S,
    L.lidH + 0.012 * S,
    L.baseD + 0.020 * S,
    L.baseD + 0.024 * S,
    L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  const centerBand = makeMesh('chest_lid_center_band', centerBandGeo, matIron);
  centerBand.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(centerBand);
  centerBandGeo.dispose();

  const crownCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, 0.088 * S, 0.066 * S, 0.44),
    0.018 * S,
    0.004 * S,
    { axis: 'y', bevelSegments: 1 }
  ));
  const crownCrest = markNamedPart(makeMesh('chest_lid_crown_crest', crownCogGeo, matBrass));
  crownCrest.position.set(0, L.lidH + L.archH + 0.008 * S, L.baseD * 0.5);
  lidOffset.add(crownCrest);
  crownCogGeo.dispose();

  const crownCore = makeMesh('chest_lid_crown_core', new THREE.CylinderGeometry(0.032 * S, 0.036 * S, 0.022 * S, 12), matCopper);
  crownCore.position.set(0, L.lidH + L.archH + 0.014 * S, L.baseD * 0.5);
  lidOffset.add(crownCore);

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.098 * S, 0.024 * S, 0.008 * S, 2, 2.8));
  const hasp = makeMesh('chest_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.010 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.085 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.24, L.cavityFloorY + 0.075 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.24, L.cavityFloorY + 0.075 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.025 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_chest_body',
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
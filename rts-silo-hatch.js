// Asset: rts_silo_hatch | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (rts_base) | Rig: static_diorama + articulated blast doors & pistons
// Stylized diorama missile silo hatch with hollow launch bay, dual hydraulic blast doors & night beacons

export const meta = {
  id: 'rts_silo_hatch',
  name: 'RTS Missile Silo Hatch',
  pack: 'rts_base',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.9,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['building_exterior', 'openable_container', 'night_windows', 'equippable_sockets', 'customizable_colorway'],
  sceneTags: ['rts', 'silo', 'hatch', 'bunker', 'missile', 'military', 'base', 'structure', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front armored apron access point facing +Z for troops or service props',
    roof_mount: 'Top center launch axis above the silo hatch for missile or VFX launch anchors',
    interior_socket: 'Inside the recessed cylindrical launch shaft for ordnance or thruster FX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_olive',
      options: ['tactical_olive', 'steel_vanguard', 'crimson_dominion']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    footprintWidth: {
      type: 'number',
      group: 'proportion',
      default: 4.4,
      min: 3.8,
      max: 5.0,
      step: 0.2
    },
    hasCommsAndExhaust: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tactical Olive Silo',
      values: { colorway: 'tactical_olive', accentColor: '', footprintWidth: 4.4, hasCommsAndExhaust: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Forward Bunker',
      values: { colorway: 'steel_vanguard', accentColor: '', footprintWidth: 3.8, hasCommsAndExhaust: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Dominion Launch Complex',
      values: { colorway: 'crimson_dominion', accentColor: '', footprintWidth: 5.0, hasCommsAndExhaust: true, openAmount: 0.85, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Launch Readiness',
      values: { colorway: 'steel_vanguard', accentColor: '#00E5FF', footprintWidth: 4.2, hasCommsAndExhaust: true, openAmount: 0.70, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Bare Silo',
      values: { colorway: 'crimson_dominion', accentColor: '#FF9E2C', footprintWidth: 4.6, hasCommsAndExhaust: false, openAmount: 0.50, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'rts_radar_command_dish',
    'rts_fuel_storage_tank',
    'rts_perimeter_blast_wall',
    'rts_tactical_missile_turret'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_olive', 'steel_vanguard', 'crimson_dominion'], 'tactical_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
  const hasCommsAndExhaust = options.hasCommsAndExhaust !== undefined ? Boolean(options.hasCommsAndExhaust) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, footprintWidth, hasCommsAndExhaust, openAmount, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    tactical_olive:   { armor: '#556B4E', concrete: '#7A8089', steel: '#3B424C', hardware: '#B8C4D0', hazard: '#E8A825', warhead: '#C93B4B', glow: '#FF9E2C' },
    steel_vanguard:   { armor: '#466185', concrete: '#727B88', steel: '#333A45', hardware: '#C4D0DC', hazard: '#F0B62A', warhead: '#2F6FD6', glow: '#00E5FF' },
    crimson_dominion: { armor: '#7D353C', concrete: '#6A6E75', steel: '#2E323A', hardware: '#D4A24C', hazard: '#E59D24', warhead: '#D9434E', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthW = (footprintWidth + 0.86) * S;
  const plinthH = 0.24 * S;
  const plinthD = (footprintWidth + 0.86) * S;
  const bunkerW = footprintWidth * S;
  const bunkerH = 1.04 * S;
  const bunkerD = footprintWidth * 0.94 * S;
  const bunkerBaseY = plinthH - 0.02 * S;
  const bunkerTopY = bunkerBaseY + bunkerH;
  const bayBorder = 0.56 * S;
  const bayW = bunkerW - bayBorder * 2;
  const bayD = bunkerD - bayBorder * 2;
  const bayRecessDepth = bunkerH * 0.80;
  const bayFloorY = bunkerTopY - bayRecessDepth;
  const hingeX = bayW * 0.5 + 0.06 * S;
  const hingeY = bunkerTopY + 0.04 * S;
  const doorGap = 0.016 * S;
  const doorW = hingeX - doorGap;
  const doorH = 0.14 * S;
  const doorD = bayD + 0.14 * S;
  const rShaft = Math.min(bayW, bayD) * 0.44;
  const rMissile = rShaft * 0.46;
  const rBeacon = 0.085 * S;
  const rRivet = 0.032 * S;
  const rDish = 0.36 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD,
    bunkerW, bunkerH, bunkerD, bunkerBaseY, bunkerTopY,
    bayBorder, bayW, bayD, bayRecessDepth, bayFloorY,
    hingeX, hingeY, doorGap, doorW, doorH, doorD,
    rShaft, rMissile, rBeacon, rRivet, rDish,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matConcrete = makeMat('mat_silo_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matArmor = makeMat('mat_silo_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.46, metalness: 0.18, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_silo_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matHardware = makeMat('mat_silo_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWarhead = makeMat('mat_silo_warhead', 'cloth_accent', {
    color: pal.warhead, roughness: 0.38, metalness: 0.22
  });
  const matGlow = makeMat('mat_silo_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_silo_concrete) matByName.mat_silo_concrete.color.set(p.concrete);
    if (matByName.mat_silo_armor) matByName.mat_silo_armor.color.set(p.armor);
    if (matByName.mat_silo_steel) matByName.mat_silo_steel.color.set(p.steel);
    if (matByName.mat_silo_hardware) matByName.mat_silo_hardware.color.set(p.hardware);
    if (matByName.mat_silo_warhead) matByName.mat_silo_warhead.color.set(p.warhead);
    if (matByName.mat_silo_glow) {
      matByName.mat_silo_glow.color.set(g);
      setDayEmissive(matByName.mat_silo_glow, g, 0.24);
      setNightEmissive(matByName.mat_silo_glow, g, 1.55);
    }
  });

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45);
  const plinthMesh = markNamedPart(makeMesh('silo_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = makeRoundedBox(L.bunkerW + 0.26 * S, 0.18 * S, L.bunkerD + 0.26 * S, 0.05 * S, 2, 2.5);
  const collarMesh = markNamedPart(makeMesh('silo_base_collar', collarGeo, matSteel));
  collarMesh.position.set(0, L.bunkerBaseY + 0.09 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const bunkerGeo = makeRecessedPanel(L.bunkerW, L.bunkerH, L.bunkerD, L.bayBorder, L.bayRecessDepth, 0.045 * S, { upAxis: '+y' });
  const bunkerMesh = markNamedPart(makeMesh('silo_bunker_body', bunkerGeo, matArmor));
  bunkerMesh.position.set(0, L.bunkerBaseY + L.bunkerH * 0.5, 0);
  animGroup.add(bunkerMesh);
  bunkerGeo.dispose();

  const rimFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.bayW + 0.34 * S, 0.055 * S, L.bayD + 0.34 * S, 0.17 * S, 0.05 * S, 0.012 * S, { upAxis: '+y', omitBack: true }
  ));
  const rimFrame = markNamedPart(makeMesh('silo_hatch_rim', rimFrameGeo, matSteel));
  rimFrame.position.set(0, L.bunkerTopY + 0.018 * S, 0);
  animGroup.add(rimFrame);
  rimFrameGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.bunkerH * 0.90, 0.46 * S, 0.04 * S, 2, 2.5, 0.78));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const beaconBaseGeo = makeLatheProfile([[0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.05, 0.055 * S], [0, 0.055 * S]], 12);
  const beaconDomeGeo = makeLatheProfile([[0, 0], [L.rBeacon * 0.78, 0], [L.rBeacon * 0.74, 0.065 * S], [L.rBeacon * 0.48, 0.115 * S], [0, 0.125 * S]], 12);
  const beaconCageGeo = new THREE.TorusGeometry(L.rBeacon * 0.88, 0.014 * S, 6, 12);

  let beaconIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      beaconIdx++;
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bx = sx * (L.bunkerW * 0.5 - 0.10 * S);
      const bz = sz * (L.bunkerD * 0.5 - 0.10 * S);

      const buttress = makeMesh(`silo_buttress_${tag}`, buttressGeo, matConcrete);
      buttress.position.set(bx, L.bunkerBaseY + L.bunkerH * 0.45, bz);
      animGroup.add(buttress);

      const rivet = makeMesh(`silo_corner_rivet_${tag}`, rivetGeo, matHardware);
      rivet.position.set(sx * (L.bunkerW * 0.5 + 0.09 * S), L.bunkerBaseY + L.bunkerH * 0.72, sz * (L.bunkerD * 0.5 + 0.09 * S));
      animGroup.add(rivet);

      const bBaseX = sx * (L.bunkerW * 0.5 - 0.24 * S);
      const bBaseZ = sz * (L.bunkerD * 0.5 - 0.24 * S);
      const bBase = makeMesh(`silo_beacon_base_${beaconIdx}`, beaconBaseGeo, matSteel);
      bBase.position.set(bBaseX, L.bunkerTopY - 0.01 * S, bBaseZ);
      const bDome = makeMesh(`silo_beacon_dome_${beaconIdx}`, beaconDomeGeo, matGlow, false);
      bDome.position.set(bBaseX, L.bunkerTopY + 0.04 * S, bBaseZ);
      const bCage = makeMesh(`silo_beacon_cage_${beaconIdx}`, beaconCageGeo, matHardware);
      bCage.rotation.x = Math.PI * 0.5;
      bCage.position.set(bBaseX, L.bunkerTopY + 0.085 * S, bBaseZ);
      animGroup.add(bBase, bDome, bCage);
    }
  }
  buttressGeo.dispose(); beaconBaseGeo.dispose(); beaconDomeGeo.dispose(); beaconCageGeo.dispose();

  const shaftLinerGeo = makeLatheProfile([
    [0, 0], [L.rShaft + 0.14 * S, 0], [L.rShaft + 0.14 * S, 0.20 * S],
    [L.rShaft + 0.08 * S, 0.24 * S], [L.rShaft + 0.08 * S, 0.62 * S],
    [L.rShaft, 0.62 * S], [L.rShaft, 0.12 * S], [0, 0.12 * S]
  ], 20);
  const shaftLiner = markNamedPart(makeMesh('silo_launch_shaft', shaftLinerGeo, matSteel));
  shaftLiner.position.set(0, L.bayFloorY - 0.02 * S, 0);
  animGroup.add(shaftLiner);
  shaftLinerGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bayFloorY + 0.34 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const glowRingGeo = new THREE.TorusGeometry(L.rShaft * 0.94, 0.036 * S, 8, 24);
  const glowRing = markNamedPart(makeMesh('silo_ignition_ring', glowRingGeo, matGlow, false));
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(0, 0.14 * S, 0);
  corePivot.add(glowRing);
  glowRingGeo.dispose();

  const missileGeo = makeLatheProfile([
    [0, 0], [L.rMissile, 0], [L.rMissile, 0.20 * S],
    [L.rMissile * 0.94, 0.24 * S], [L.rMissile * 0.88, 0.32 * S],
    [L.rMissile * 0.56, 0.48 * S], [L.rMissile * 0.20, 0.58 * S], [0, 0.62 * S]
  ], 18);
  const missileBody = markNamedPart(makeMesh('silo_missile_payload', missileGeo, matHardware));
  missileBody.position.set(0, -0.26 * S, 0);
  corePivot.add(missileBody);
  missileGeo.dispose();

  const warheadBandGeo = makeLatheProfile([
    [0, 0.22 * S], [L.rMissile * 0.98, 0.22 * S], [L.rMissile * 0.92, 0.34 * S], [0, 0.34 * S]
  ], 18);
  const warheadBand = makeMesh('silo_warhead_band', warheadBandGeo, matWarhead);
  warheadBand.position.set(0, -0.26 * S, 0);
  corePivot.add(warheadBand);
  warheadBandGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.22 * S, 0], [0.14 * S, 0.22 * S], [0, 0.24 * S]],
    0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.01 * S, bevelSegments: 1 }
  ));
  for (let fi = 0; fi < 4; fi++) {
    const ang = fi * (Math.PI * 0.5) + Math.PI * 0.25;
    const fin = makeMesh(`silo_missile_fin_${fi + 1}`, finGeo, matSteel);
    fin.position.set(Math.cos(ang) * (L.rMissile * 0.82), -0.22 * S, Math.sin(ang) * (L.rMissile * 0.82));
    fin.rotation.y = -ang;
    corePivot.add(fin);
  }
  finGeo.dispose();

  const doorHazardDecalMat = makeCanvasDecal('mat_silo_door_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.hazard;
    const stripeW = 44;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripeW, 0);
      ctx2d.lineTo(x + stripeW - 72, 72);
      ctx2d.lineTo(x - 72, 72);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 72);
      ctx2d.lineTo(x + stripeW, h - 72);
      ctx2d.lineTo(x + stripeW - 72, h);
      ctx2d.lineTo(x - 72, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D8E0EA';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(24, 92, w - 48, h - 184);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SILO-04', w * 0.5, h * 0.44, w - 96);
    ctx2d.fillStyle = pal.hazard;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('BLAST ZONE', w * 0.5, h * 0.62, w - 96);
  }, { width: 512, height: 512, roughness: 0.44, metalness: 0.14 });

  const openRad = openAmount * 1.48;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.hingeY, 0], {
    role: 'blast_door_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, 0, -openRad] });

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.hingeX, L.hingeY, 0], {
    role: 'blast_door_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 102] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, 0, openRad] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorD, 0.024 * S, 2, 2.5));
  const doorRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.14 * S, 0.045 * S, 0.14 * S, 0.012 * S, 1, 2.6));
  const doorToothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.doorH * 0.56, 0.24 * S, 0.010 * S, 1, 2.6));
  const knuckleGeo = makeLatheProfile([[0, -0.14 * S], [0.068 * S, -0.14 * S], [0.068 * S, 0.14 * S], [0, 0.14 * S]], 12);

  for (const [side, sgn, host] of [['l', 1, doorLOffset], ['r', -1, doorROffset]]) {
    const cx = -sgn * (L.doorW * 0.5);
    const cy = L.doorH * 0.5 - 0.02 * S;
    const panel = markNamedPart(makeMesh(`silo_door_panel_${side}`, doorPanelGeo, matArmor));
    panel.position.set(cx, cy, 0);
    host.add(panel);

    for (const [ri, rz] of [[1, -L.doorD * 0.34], [2, L.doorD * 0.34]]) {
      const rib = makeMesh(`silo_door_rib_${side}_${ri}`, doorRibGeo, matSteel);
      rib.position.set(cx, cy + L.doorH * 0.5 + 0.012 * S, rz);
      host.add(rib);

      const knuckle = makeMesh(`silo_hinge_knuckle_${side}_${ri}`, knuckleGeo, matHardware);
      knuckle.rotation.x = Math.PI * 0.5;
      knuckle.position.set(sgn * (L.hingeX + 0.02 * S), L.hingeY, rz);
      animGroup.add(knuckle);
    }

    const toothZ = sgn > 0 ? 0.22 * S : -0.22 * S;
    const tooth = makeMesh(`silo_door_lock_tooth_${side}`, doorToothGeo, matHardware);
    tooth.position.set(-sgn * (L.doorW - 0.01 * S), cy, toothZ);
    host.add(tooth);

    mountSurfaceDecal(`silo_door_decal_${side}`, panel, doorHazardDecalMat, [L.doorW * 0.74, L.doorD * 0.44], {
      face: '+y',
      surfaceOffset: 0.005 * S,
      parent: host
    });

    buildTelescopingPiston(
      `door_piston_${side}`,
      animGroup,
      [sgn * (L.bayW * 0.45), L.bunkerTopY - 0.40 * S, L.doorD * 0.34],
      host,
      [-sgn * (0.34 * S), 0.01 * S, L.doorD * 0.34],
      [0.055 * S, 0.032 * S],
      { cylinder: matSteel, rod: matHardware },
      { embed: 0.02 * S, maxStrokeRatio: 1.85 }
    );
  }
  doorPanelGeo.dispose(); doorRibGeo.dispose(); doorToothGeo.dispose(); knuckleGeo.dispose();

  const consoleZ = L.bunkerD * 0.5 + 0.16 * S;
  const consoleX = -0.78 * S;
  const consoleHousing = markNamedPart(makeMesh('silo_control_console', makeRecessedPanel(
    0.86 * S, 0.72 * S, 0.36 * S, 0.08 * S, 0.12 * S, 0.02 * S, { upAxis: '+z' }
  ), matSteel));
  consoleHousing.position.set(consoleX, L.bunkerBaseY + 0.42 * S, consoleZ);
  animGroup.add(consoleHousing);

  const consoleScreenDecal = makeCanvasDecal('mat_silo_console_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E1C26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LAUNCH READY', w * 0.5, h * 0.36, w - 40);
    ctx2d.fillStyle = '#E8A825';
    ctx2d.fillRect(40, h * 0.58, w - 80, 22);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('PRESSURE: NOMINAL', w * 0.5, h * 0.82, w - 40);
  }, {
    width: 256, height: 192, roughness: 0.16, metalness: 0.08, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('silo_console_screen', consoleHousing, consoleScreenDecal, [0.64 * S, 0.48 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.12 * S, surfaceOffset: 0.005 * S, parent: animGroup
  });

  const apronRampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.75 * S, 0], [0.75 * S, 0], [0.58 * S, 0.22 * S], [-0.58 * S, 0.22 * S]],
    0.44 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 1 }
  ));
  const apronRamp = markNamedPart(makeMesh('silo_front_ramp', apronRampGeo, matConcrete));
  apronRamp.position.set(0.62 * S, L.plinthH - 0.02 * S, L.bunkerD * 0.5 + 0.18 * S);
  animGroup.add(apronRamp);
  apronRampGeo.dispose();

  const cableGeo = makeTaperedTube([
    [consoleX + 0.40 * S, L.bunkerBaseY + 0.22 * S, consoleZ - 0.04 * S],
    [consoleX + 0.62 * S, L.bunkerBaseY + 0.14 * S, consoleZ - 0.02 * S],
    [consoleX + 0.72 * S, L.bunkerBaseY + 0.22 * S, L.bunkerD * 0.5 - 0.04 * S]
  ], 0.042 * S, 10, 8, { profile: 'round' });
  const cableMesh = makeMesh('silo_console_conduit', cableGeo, matHardware);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  if (hasCommsAndExhaust) {
    const mastX = -(L.bunkerW * 0.5 - 0.34 * S);
    const mastZ = -(L.bunkerD * 0.5 + 0.14 * S);
    const mastBase = markNamedPart(makeMesh('silo_comms_base', makeRoundedBox(0.46 * S, 0.54 * S, 0.46 * S, 0.04 * S, 2, 2.5), matSteel));
    mastBase.position.set(mastX, L.bunkerBaseY + 0.27 * S, mastZ);
    animGroup.add(mastBase);

    makeStrutBetween('silo_comms_mast', [mastX, L.bunkerBaseY + 0.48 * S, mastZ], [mastX, L.bunkerTopY + 1.18 * S, mastZ], [0.068 * S, 0.042 * S], matHardware, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('silo_comms_brace', [mastX, L.bunkerTopY - 0.08 * S, -(L.bunkerD * 0.5 - 0.08 * S)], [mastX, L.bunkerTopY + 0.48 * S, mastZ], 0.032 * S, matSteel, { parent: animGroup, embed: 0.03 * S });

    const dishGeo = makeLatheProfile([
      [0, 0], [L.rDish * 0.28, 0.02 * S], [L.rDish * 0.72, 0.08 * S], [L.rDish, 0.17 * S],
      [L.rDish * 0.94, 0.19 * S], [L.rDish * 0.66, 0.11 * S], [0, 0.05 * S]
    ], 16);
    const dishMesh = markNamedPart(makeMesh('silo_comms_dish', dishGeo, matHardware));
    dishMesh.position.set(mastX, L.bunkerTopY + 0.94 * S, mastZ + 0.08 * S);
    dishMesh.rotation.set(0.62, 0.42, 0);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const mastBeacon = makeMesh('silo_comms_strobe', new THREE.SphereGeometry(0.055 * S, 10, 8), matGlow, false);
    mastBeacon.position.set(mastX, L.bunkerTopY + 1.22 * S, mastZ);
    animGroup.add(mastBeacon);

    const exhaustHousingGeo = makeRecessedPanel(0.92 * S, 0.58 * S, 0.34 * S, 0.09 * S, 0.16 * S, 0.022 * S, { upAxis: '-z' });
    const louverGeo = makeRoundedBox(0.70 * S, 0.045 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (const [ei, ex] of [[1, 0.78 * S], [2, -0.26 * S]]) {
      const exhaust = markNamedPart(makeMesh(`silo_exhaust_duct_${ei}`, exhaustHousingGeo, matSteel));
      exhaust.position.set(ex, L.bunkerBaseY + 0.46 * S, -(L.bunkerD * 0.5 + 0.14 * S));
      animGroup.add(exhaust);

      for (const dy of [-0.11 * S, 0, 0.11 * S]) {
        const louver = makeMesh(`silo_exhaust_louver_${ei}_${dy > 0 ? 't' : dy < 0 ? 'b' : 'm'}`, louverGeo, matHardware);
        louver.position.set(ex, L.bunkerBaseY + 0.46 * S + dy, -(L.bunkerD * 0.5 + 0.24 * S));
        louver.rotation.x = 0.35;
        animGroup.add(louver);
      }
    }
    exhaustHousingGeo.dispose(); louverGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('front_entry', animGroup, [0.62 * S, L.plinthH, L.bunkerD * 0.5 + 0.42 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.bunkerTopY + 0.18 * S, 0], [0, 0, 0], {
    accepts: ['projectile', 'vfx_thruster', 'vfx_status']
  });
  addSocket('interior_socket', corePivot, [0, 0.26 * S, 0], [0, 0, 0], {
    accepts: ['projectile', 'vfx_thruster']
  });

  addAutoCollider(plinthMesh, { name: 'col_silo_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(bunkerMesh, { name: 'col_silo_bunker', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
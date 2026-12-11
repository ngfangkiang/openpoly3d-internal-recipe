// Asset: steam_manhole_cover | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Interactive hinged cast-iron steam manhole cover with hollow utility shaft,
// side pressure-relief valve & dial gauge, and stylized diorama steam plume.

export const meta = {
  id: 'steam_manhole_cover',
  name: 'Steam Manhole Cover',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_hatch', 'hazard_vent', 'customizable_colorway'],
  sceneTags: ['street', 'manhole', 'steam', 'industrial', 'trigger', 'hazard', 'urban'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow utility shaft below the manhole cover for pickups or steam cores',
    top_stack: 'Top center of hinged cast-iron cover for stacking cones, crates, or props',
    slot_1: 'Center vent exhaust anchor for dynamic steam or pressure VFX emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'municipal_iron',
      options: ['municipal_iron', 'brass_steampunk', 'hazard_industrial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coverDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.90,
      max: 1.40,
      step: 0.05
    },
    hasSteamPlume: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasValveAssembly: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Municipal Steam Vent',
      values: { colorway: 'municipal_iron', accentColor: '', coverDiameter: 1.12, hasSteamPlume: true, hasValveAssembly: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Sealed Cover',
      values: { colorway: 'municipal_iron', accentColor: '', coverDiameter: 0.90, hasSteamPlume: false, hasValveAssembly: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Steampunk Hatch',
      values: { colorway: 'brass_steampunk', accentColor: '', coverDiameter: 1.40, hasSteamPlume: true, hasValveAssembly: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Overpressure Night Vent',
      values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', coverDiameter: 1.15, hasSteamPlume: true, hasValveAssembly: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Maintenance Access',
      values: { colorway: 'brass_steampunk', accentColor: '#00E5FF', coverDiameter: 1.25, hasSteamPlume: false, hasValveAssembly: true, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'street_fire_hydrant',
    'industrial_pressure_valve',
    'warning_traffic_cone',
    'steam_pipe_junction'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['municipal_iron', 'brass_steampunk', 'hazard_industrial'], 'municipal_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coverDiameter = clamp(options.coverDiameter, 0.90, 1.40, 1.12);
  const hasSteamPlume = options.hasSteamPlume !== undefined ? Boolean(options.hasSteamPlume) : true;
  const hasValveAssembly = options.hasValveAssembly !== undefined ? Boolean(options.hasValveAssembly) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, coverDiameter, hasSteamPlume, hasValveAssembly, openAmount, nightMode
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
    municipal_iron:    { asphalt: '#363C45', iron: '#48515D', ironDark: '#2E343D', brass: '#D4A24C', hazard: '#E5A93B', wheel: '#C93B4B', glow: '#FF9E2C', steam: '#EEF5FB' },
    brass_steampunk:   { asphalt: '#463F3A', iron: '#5B4636', ironDark: '#362A22', brass: '#E2AE4B', hazard: '#B86B35', wheel: '#9E3232', glow: '#00E5FF', steam: '#F5EFE6' },
    hazard_industrial: { asphalt: '#2E333B', iron: '#3E4652', ironDark: '#232830', brass: '#B8C4D0', hazard: '#F2B83B', wheel: '#D9383A', glow: '#FF5E2B', steam: '#E8F0F8' }
  };
  const pal = PALETTES[colorway] || PALETTES.municipal_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = coverDiameter / 1.12;
  const rOuter = 0.64 * S;
  const rCollarOuter = 0.54 * S;
  const rSeatOuter = 0.45 * S;
  const rShaftInner = 0.38 * S;
  const rLid = 0.435 * S;
  const apronH = 0.055 * S;
  const collarH = 0.145 * S;
  const seatY = 0.105 * S;
  const lidThick = 0.048 * S;
  const lidHingeY = seatY + lidThick * 0.55;
  const lidHingeZ = -(rLid + 0.026 * S);
  const valveBaseX = rCollarOuter * 0.90;
  const rValveWheel = 0.105 * S;
  const rGauge = 0.068 * S;
  const L = strictLayout({
    S, rOuter, rCollarOuter, rSeatOuter, rShaftInner, rLid,
    apronH, collarH, seatY, lidThick, lidHingeY, lidHingeZ,
    valveBaseX, rValveWheel, rGauge
  });

  const matAsphalt = makeMat('mat_manhole_asphalt', 'stone_mineral', {
    color: pal.asphalt, roughness: 0.88, metalness: 0.02,
    microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matShaftDark = makeMat('mat_manhole_shaft', 'stone_mineral', {
    color: '#1E2229', roughness: 0.92, metalness: 0.02, microKind: 'stone'
  });
  const matIron = makeMat('mat_manhole_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84,
    microKind: 'metal', weathering: 'subtle'
  });
  const matIronDark = makeMat('mat_manhole_iron_dark', 'secondary_trim', {
    color: pal.ironDark, roughness: 0.48, metalness: 0.48, hdrMetalness: 0.80,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_manhole_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHazard = makeMat('mat_manhole_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.46, metalness: 0.08, microKind: 'panel_lines'
  });
  const matWheel = makeMat('mat_manhole_wheel', 'cloth_accent', {
    color: pal.wheel, roughness: 0.38, metalness: 0.14
  });
  const matEmissive = makeMat('mat_manhole_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matSteam = makeMat('mat_manhole_steam', 'glass_clear', {
    color: pal.steam, roughness: 0.68, metalness: 0.0,
    transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.32 : 0.04,
    dayEmissive: pal.steam, dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.32,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.municipal_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_manhole_asphalt) matByName.mat_manhole_asphalt.color.set(p.asphalt);
    if (matByName.mat_manhole_iron) matByName.mat_manhole_iron.color.set(p.iron);
    if (matByName.mat_manhole_iron_dark) matByName.mat_manhole_iron_dark.color.set(p.ironDark);
    if (matByName.mat_manhole_brass) matByName.mat_manhole_brass.color.set(p.brass);
    if (matByName.mat_manhole_hazard) matByName.mat_manhole_hazard.color.set(p.hazard);
    if (matByName.mat_manhole_wheel) matByName.mat_manhole_wheel.color.set(p.wheel);
    if (matByName.mat_manhole_glow) {
      matByName.mat_manhole_glow.color.set(gHex);
      setDayEmissive(matByName.mat_manhole_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_manhole_glow, gHex, 1.45);
    }
    if (matByName.mat_manhole_steam) {
      matByName.mat_manhole_steam.color.set(p.steam);
      setDayEmissive(matByName.mat_manhole_steam, p.steam, 0.04);
      setNightEmissive(matByName.mat_manhole_steam, gHex, 0.32);
    }
  });

  const baseGroup = makeGroup('manhole_base_group');
  animGroup.add(baseGroup);

  // Hollow octagonal street collar with recessed circular lid seat
  const collarGeo = makeLatheProfile([
    [L.rShaftInner, 0],
    [L.rOuter, 0],
    [L.rOuter, L.apronH * 0.72],
    [L.rOuter - 0.022 * S, L.apronH],
    [L.rCollarOuter + 0.032 * S, L.apronH + 0.012 * S],
    [L.rCollarOuter, L.collarH - 0.014 * S],
    [L.rCollarOuter - 0.016 * S, L.collarH],
    [L.rSeatOuter, L.collarH],
    [L.rSeatOuter, L.seatY],
    [L.rShaftInner, L.seatY],
    [L.rShaftInner, 0]
  ], 24, null, 38);
  const collarMesh = markNamedPart(makeMesh('manhole_asphalt_collar', collarGeo, matAsphalt));
  baseGroup.add(collarMesh);
  collarGeo.dispose();

  // Raised cast-iron outer rim flange seated proud of collar
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rSeatOuter + 0.004 * S, L.collarH - 0.020 * S],
    [L.rCollarOuter - 0.008 * S, L.collarH - 0.020 * S],
    [L.rCollarOuter - 0.012 * S, L.collarH + 0.014 * S],
    [L.rSeatOuter + 0.012 * S, L.collarH + 0.014 * S],
    [L.rSeatOuter + 0.004 * S, L.collarH - 0.020 * S]
  ], 24, null, 35));
  const flangeMesh = markNamedPart(makeMesh('manhole_rim_flange', flangeGeo, matIronDark));
  baseGroup.add(flangeMesh);
  flangeGeo.dispose();

  // Hollow utility shaft floor, subterranean steam manifold, and ladder rungs
  const shaftFloorGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rShaftInner + 0.012 * S, 0.004 * S],
    [L.rShaftInner + 0.012 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 20, null, 40);
  const shaftFloor = makeMesh('manhole_shaft_floor', shaftFloorGeo, matShaftDark);
  baseGroup.add(shaftFloor);
  shaftFloorGeo.dispose();

  const subPipeGeo = makeTaperedTube(
    [[-L.rShaftInner * 0.96, 0.056 * S, -0.06 * S], [0, 0.062 * S, 0.02 * S], [L.rShaftInner * 0.96, 0.056 * S, -0.06 * S]],
    0.036 * S, 12, 10, { capEnds: true }
  );
  const subPipe = markNamedPart(makeMesh('manhole_sub_pipe', subPipeGeo, matBrass));
  baseGroup.add(subPipe);
  subPipeGeo.dispose();

  for (let ri = 0; ri < 2; ri++) {
    const ry = 0.044 * S + ri * 0.036 * S;
    const rung = makeStrutBetween(
      `manhole_ladder_rung_${ri + 1}`,
      [-0.11 * S, ry, -L.rShaftInner * 0.88],
      [0.11 * S, ry, -L.rShaftInner * 0.88],
      0.010 * S, matIron, { embed: 0.016 * S, radialSeg: 6, parent: baseGroup }
    );
    rung.userData.aoOccluder = false;
  }

  // Subterranean energy/pressure core pivot inside the shaft
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', baseGroup, [0, 0.064 * S, 0.02 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const coreRingGeo = new THREE.TorusGeometry(0.105 * S, 0.018 * S, 8, 18);
  const coreRing = makeMesh('manhole_pressure_core', coreRingGeo, matEmissive, false);
  coreRing.rotation.x = Math.PI * 0.5;
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  // 8 chunky perimeter anchor bolts around flange + 4 diagonal hazard curb bumpers
  const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.024 * S, 6);
  const boltRingR = (L.rSeatOuter + L.rCollarOuter) * 0.5;
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const bolt = makeMesh(`manhole_flange_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * boltRingR, L.collarH + 0.016 * S, Math.sin(ang) * boltRingR);
    baseGroup.add(bolt);
  }
  boltGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.044 * S, 0.065 * S, 0.010 * S, 1, 2.8));
  for (let bi = 0; bi < 4; bi++) {
    const bAng = (bi * Math.PI * 0.5) + Math.PI * 0.25;
    const bumper = makeMesh(`manhole_hazard_bumper_${bi + 1}`, bumperGeo, matHazard);
    const bRad = L.rOuter - 0.048 * S;
    bumper.position.set(Math.cos(bAng) * bRad, L.apronH + 0.012 * S, Math.sin(bAng) * bRad);
    bumper.rotation.y = -bAng + Math.PI * 0.5;
    baseGroup.add(bumper);
  }
  bumperGeo.dispose();

  // Twin rear hinge knuckles mounted to collar rim
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.058 * S, 0.068 * S, 0.012 * S, 1, 2.8));
  for (const [ki, sx] of [[1, -1], [2, 1]]) {
    const kn = makeMesh(`manhole_hinge_knuckle_${ki}`, knuckleGeo, matIronDark);
    kn.position.set(sx * 0.135 * S, L.lidHingeY - 0.008 * S, L.lidHingeZ - 0.012 * S);
    baseGroup.add(kn);
  }
  knuckleGeo.dispose();
  makeStrutBetween(
    'manhole_hinge_pin',
    [-0.175 * S, L.lidHingeY, L.lidHingeZ],
    [0.175 * S, L.lidHingeY, L.lidHingeZ],
    0.014 * S, matBrass, { embed: 0.012 * S, radialSeg: 8, parent: baseGroup }
  );

  // Hinged Cast-Iron Manhole Cover (Zeroed Rest Pose + makeOffsetGroup preview tilt)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidBaseLocalY = L.seatY - L.lidHingeY;

  const lidDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLid - 0.012 * S, 0],
    [L.rLid, 0.010 * S],
    [L.rLid, L.lidThick * 0.76],
    [L.rLid - 0.018 * S, L.lidThick],
    [0, L.lidThick]
  ], 28, null, 36));
  const lidMesh = markNamedPart(makeMesh('manhole_lid_disc', lidDiscGeo, matIron));
  lidMesh.position.set(0, lidBaseLocalY, lidCenterZ);
  lidOffset.add(lidMesh);
  lidDiscGeo.dispose();

  // Hinge straps bridging lidPivot to lidDisc
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.028 * S, 0.135 * S, 0.008 * S, 1, 2.8));
  for (const [si, sx] of [[1, -1], [2, 1]]) {
    const strap = makeMesh(`manhole_lid_strap_${si}`, strapGeo, matBrass);
    strap.position.set(sx * 0.088 * S, lidBaseLocalY + L.lidThick - 0.006 * S, 0.052 * S);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  // Concentric grip rings & 8 radial tread ribs on lid top
  const outerGripGeo = new THREE.TorusGeometry(L.rLid * 0.84, 0.012 * S, 8, 28);
  const outerGrip = makeMesh('manhole_lid_ring_outer', outerGripGeo, matIronDark);
  outerGrip.rotation.x = Math.PI * 0.5;
  outerGrip.position.set(0, lidBaseLocalY + L.lidThick + 0.002 * S, lidCenterZ);
  lidOffset.add(outerGrip);
  outerGripGeo.dispose();

  const innerGripGeo = new THREE.TorusGeometry(L.rLid * 0.44, 0.010 * S, 8, 24);
  const innerGrip = makeMesh('manhole_lid_ring_inner', innerGripGeo, matBrass);
  innerGrip.rotation.x = Math.PI * 0.5;
  innerGrip.position.set(0, lidBaseLocalY + L.lidThick + 0.004 * S, lidCenterZ);
  lidOffset.add(innerGrip);
  innerGripGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.016 * S, L.rLid * 0.34, 0.005 * S, 1, 2.8));
  for (let ri = 0; ri < 8; ri++) {
    const ang = (ri / 8) * Math.PI * 2;
    const rib = makeMesh(`manhole_lid_rib_${ri + 1}`, ribGeo, matIronDark);
    const rMid = L.rLid * 0.64;
    rib.position.set(Math.sin(ang) * rMid, lidBaseLocalY + L.lidThick + 0.004 * S, lidCenterZ + Math.cos(ang) * rMid);
    rib.rotation.y = ang;
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // 6 radial steam vent louvers on the cover disc
  const ventFrameGeo = makeRoundedBox(0.044 * S, 0.014 * S, 0.088 * S, 0.005 * S, 1, 2.6);
  const ventGlowGeo = makeRoundedBox(0.022 * S, 0.012 * S, 0.062 * S, 0.004 * S, 1, 2.4);
  for (let vi = 0; vi < 6; vi++) {
    const ang = (vi / 6) * Math.PI * 2 + Math.PI / 6;
    const vr = L.rLid * 0.64;
    const vx = Math.sin(ang) * vr;
    const vz = lidCenterZ + Math.cos(ang) * vr;
    const vf = makeMesh(`manhole_vent_slot_${vi + 1}`, ventFrameGeo, matShaftDark);
    vf.position.set(vx, lidBaseLocalY + L.lidThick + 0.004 * S, vz);
    vf.rotation.y = ang;
    lidOffset.add(vf);

    const vg = makeMesh(`manhole_vent_glow_${vi + 1}`, ventGlowGeo, matEmissive, false);
    vg.position.set(vx, lidBaseLocalY + L.lidThick + 0.008 * S, vz);
    vg.rotation.y = ang;
    lidOffset.add(vg);
  }
  ventFrameGeo.dispose();
  ventGlowGeo.dispose();

  // Front brass lift handle at +Z edge of cover
  const handleArchGeo = makeTaperedTube([
    [-0.065 * S, lidBaseLocalY + L.lidThick - 0.005 * S, lidCenterZ + L.rLid * 0.78],
    [-0.058 * S, lidBaseLocalY + L.lidThick + 0.044 * S, lidCenterZ + L.rLid * 0.80],
    [0.058 * S, lidBaseLocalY + L.lidThick + 0.044 * S, lidCenterZ + L.rLid * 0.80],
    [0.065 * S, lidBaseLocalY + L.lidThick - 0.005 * S, lidCenterZ + L.rLid * 0.78]
  ], 0.013 * S, 14, 8, { capEnds: true });
  const handleArch = markNamedPart(makeMesh('manhole_lid_handle', handleArchGeo, matBrass));
  lidOffset.add(handleArch);
  handleArchGeo.dispose();

  // Circular cast-iron medallion decal on top center of cover
  const matMedallionDecal = makeCanvasDecal('mat_manhole_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#363E49';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E5B85B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STEAM', cx, cy - 22, w * 0.56);
    ctx2d.fillStyle = '#D4DCE6';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('DEPT · 1894', cx, cy + 20, w * 0.58);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.38, clipCircle: true });
  const decalDiam = L.rLid * 0.76;
  mountSurfaceDecal('manhole_lid_medallion', lidMesh, matMedallionDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  // Asymmetric Side Pressure-Relief Valve & Dial Gauge Assembly (+X side)
  if (hasValveAssembly) {
    const valveGroup = makeGroup('manhole_valve_group');
    baseGroup.add(valveGroup);

    const riserGeo = makeTaperedTube([
      [L.rCollarOuter * 0.78, L.apronH + 0.02 * S, 0.04 * S],
      [L.valveBaseX + 0.05 * S, L.collarH + 0.04 * S, 0.04 * S],
      [L.valveBaseX + 0.06 * S, L.collarH + 0.24 * S, 0.04 * S]
    ], [0.042 * S, 0.036 * S, 0.034 * S], 14, 10, { capEnds: true });
    const riserMesh = markNamedPart(makeMesh('valve_riser_pipe', riserGeo, matBrass));
    valveGroup.add(riserMesh);
    riserGeo.dispose();

    const teeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.105 * S, 0.095 * S, 0.020 * S, 2, 2.4));
    const teeMesh = makeMesh('valve_manifold_body', teeGeo, matIronDark);
    teeMesh.position.set(L.valveBaseX + 0.06 * S, L.collarH + 0.24 * S, 0.04 * S);
    valveGroup.add(teeMesh);
    teeGeo.dispose();

    // Rotary handwheel on +Z face of valve tee
    const wheelPivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', valveGroup, [L.valveBaseX + 0.06 * S, L.collarH + 0.24 * S, 0.135 * S], {
      role: 'valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] }
    }));
    makeStrutBetween('valve_wheel_stem', [0, 0, -0.065 * S], [0, 0, 0.015 * S], 0.016 * S, matBrass, { embed: 0.01 * S, radialSeg: 8, parent: wheelPivot });
    const wheelRimGeo = new THREE.TorusGeometry(L.rValveWheel, 0.016 * S, 8, 20);
    const wheelRim = makeMesh('valve_handwheel_rim', wheelRimGeo, matWheel);
    wheelPivot.add(wheelRim);
    wheelRimGeo.dispose();
    for (let sp = 0; sp < 4; sp++) {
      const sa = (sp / 4) * Math.PI * 2;
      makeStrutBetween(
        `valve_wheel_spoke_${sp + 1}`,
        [0, 0, 0],
        [Math.cos(sa) * L.rValveWheel, Math.sin(sa) * L.rValveWheel, 0],
        0.010 * S, matWheel, { embed: 0.008 * S, radialSeg: 6, parent: wheelPivot }
      );
    }

    // Top pressure beacon lamp + side circular PSI dial gauge
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.032 * S, 0.024 * S], [0, 0.024 * S]
    ], 12, null, 35);
    const beaconBase = makeMesh('valve_beacon_base', beaconBaseGeo, matBrass);
    beaconBase.position.set(L.valveBaseX + 0.06 * S, L.collarH + 0.292 * S, 0.04 * S);
    valveGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconLensGeo = makeSmoothBlob(0.030 * S, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 1.5, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: 3 });
    const beaconLens = markNamedPart(makeMesh('valve_beacon_lamp', beaconLensGeo, matEmissive, false));
    beaconLens.position.set(L.valveBaseX + 0.06 * S, L.collarH + 0.335 * S, 0.04 * S);
    valveGroup.add(beaconLens);
    beaconLensGeo.dispose();

    // Dial gauge housing mounted to outer +X side of manifold
    makeStrutBetween(
      'valve_gauge_neck',
      [L.valveBaseX + 0.095 * S, L.collarH + 0.24 * S, 0.04 * S],
      [L.valveBaseX + 0.175 * S, L.collarH + 0.24 * S, 0.04 * S],
      0.015 * S, matBrass, { embed: 0.012 * S, radialSeg: 8, parent: valveGroup }
    );
    const gaugeBodyGeo = makeLatheProfile([
      [0, -0.024 * S],
      [L.rGauge, -0.024 * S],
      [L.rGauge, 0.024 * S],
      [0, 0.024 * S]
    ], 18, null, 35);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('valve_gauge_body', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(L.valveBaseX + 0.175 * S, L.collarH + 0.24 * S, 0.04 * S);
    valveGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_valve_gauge_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.36, -0.4, 0.85);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#2E343D';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + w * 0.28, cy - h * 0.14);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2E343D';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PSI', cx, cy + 44, w * 0.45);
    }, { width: 256, height: 256, roughness: 0.16, metalness: 0.05, clipCircle: true });
    const gDialSize = L.rGauge * 1.72;
    mountSurfaceDecal('valve_gauge_dial', gaugeBody, matGaugeDecal, [gDialSize, gDialSize], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: valveGroup
    });
  }

  // Stylized Diorama Rising Steam Plume VFX
  if (hasSteamPlume) {
    const steamGroup = makeGroup('manhole_steam_plume_group');
    animGroup.add(steamGroup);

    const puffSpecs = [
      { x: 0.00, y: L.collarH + 0.10 * S, z: 0.02, r: 0.11 * S, sx: 1.25, sy: 0.72, sz: 1.15, float: false },
      { x: -0.09, y: L.collarH + 0.24 * S, z: -0.04, r: 0.13 * S, sx: 1.12, sy: 0.92, sz: 1.08, float: true },
      { x: 0.08, y: L.collarH + 0.38 * S, z: 0.06, r: 0.15 * S, sx: 1.18, sy: 0.95, sz: 1.10, float: true },
      { x: -0.04, y: L.collarH + 0.56 * S, z: -0.02, r: 0.18 * S, sx: 1.26, sy: 0.88, sz: 1.16, float: true },
      { x: 0.06, y: L.collarH + 0.74 * S, z: 0.04, r: 0.14 * S, sx: 1.15, sy: 0.84, sz: 1.12, float: true }
    ];
    for (let pi = 0; pi < puffSpecs.length; pi++) {
      const ps = puffSpecs[pi];
      const pGeo = makeSmoothBlob(ps.r, {
        wSeg: 12, hSeg: 9, amp: 0.14, freq: 2.6,
        scaleX: ps.sx, scaleY: ps.sy, scaleZ: ps.sz, seed: 17 + pi * 5
      });
      const puff = markNamedPart(makeMesh(`manhole_steam_puff_${pi + 1}`, pGeo, matSteam, false));
      const tilt = (rand() - 0.5) * 0.12;
      puff.position.set(ps.x * S, ps.y, ps.z * S);
      puff.rotation.set(tilt, pi * 0.9, -tilt);
      if (ps.float) puff.userData.allowFloat = true;
      steamGroup.add(puff);
      pGeo.dispose();
    }
  }

  // Standard Hardware Interface Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.seatY * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidBaseLocalY + L.lidThick, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.collarH + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_thruster']
  });

  addAutoCollider(baseGroup, {
    name: 'col_manhole_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_manhole_lid',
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
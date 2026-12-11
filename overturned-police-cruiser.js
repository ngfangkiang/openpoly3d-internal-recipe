// Asset: overturned_police_cruiser | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Overturned patrol cruiser wreck with exposed undercarriage, ajar doors, crushed siren bar, and crash debris.
export const meta = {
  id: 'overturned_police_cruiser',
  name: 'Overturned Police Cruiser',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.5,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tactical_cover', 'destructible_debris', 'customizable_colorway'],
  sceneTags: ['police', 'cruiser', 'wreck', 'overturned', 'debris', 'urban', 'cover', 'emergency'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Exposed upturned undercarriage belly for small loot crates or smoke VFX',
    interior_socket: 'Inside the overturned cabin accessible via the ajar driver door',
    front_entry: 'Ground-level cover approach point ahead of the wrecked bumper'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_patrol',
      options: ['metro_patrol', 'sheriff_tan', 'state_trooper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisLength: {
      type: 'number',
      group: 'proportion',
      default: 3.92,
      min: 3.60,
      max: 4.24,
      step: 0.16
    },
    hasDebrisCluster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPushBumper: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Patrol Wreck',
      values: { colorway: 'metro_patrol', accentColor: '', chassisLength: 3.92, hasDebrisCluster: true, hasPushBumper: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sheriff Shell',
      values: { colorway: 'sheriff_tan', accentColor: '', chassisLength: 3.60, hasDebrisCluster: false, hasPushBumper: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Highway Trooper Pileup',
      values: { colorway: 'state_trooper', accentColor: '', chassisLength: 4.24, hasDebrisCluster: true, hasPushBumper: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Emergency Crash',
      values: { colorway: 'metro_patrol', accentColor: '#00E5FF', chassisLength: 3.76, hasDebrisCluster: true, hasPushBumper: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Desert Patrol Barricade',
      values: { colorway: 'sheriff_tan', accentColor: '#FF9E2C', chassisLength: 4.08, hasDebrisCluster: false, hasPushBumper: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'concrete_jersey_barrier',
    'burnt_street_lamp',
    'hazard_traffic_cone_cluster',
    'police_roadblock_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeWheelWellChassis,
    buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
    buildVehicleWheel, buildVehicleInterior,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_patrol', 'sheriff_tan', 'state_trooper'], 'metro_patrol');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisLength = clamp(options.chassisLength, 3.60, 4.24, 3.92);
  const hasDebrisCluster = options.hasDebrisCluster !== undefined ? Boolean(options.hasDebrisCluster) : true;
  const hasPushBumper = options.hasPushBumper !== undefined ? Boolean(options.hasPushBumper) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisLength, hasDebrisCluster, hasPushBumper, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    metro_patrol:  { body: '#232833', door: '#EEF3F8', trim: '#2A303A', rust: '#5E4234', sirenA: '#FF2A3C', sirenB: '#1E88FF', badge: '#D4A24C', cone: '#EE5A24' },
    sheriff_tan:   { body: '#B89B72', door: '#F2E8D5', trim: '#342E28', rust: '#6A4730', sirenA: '#FF3B30', sirenB: '#FF9E2C', badge: '#D4A24C', cone: '#EE5A24' },
    state_trooper: { body: '#273C56', door: '#DCE4EE', trim: '#232A34', rust: '#5A4438', sirenA: '#00B4FF', sirenB: '#FF2A3C', badge: '#C8D2DC', cone: '#F26419' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_patrol;
  const sirenBHex = resolveHex(accentColor, pal.sirenB);

  const tiltZ = 0.125;
  const rollZ = Math.PI - tiltZ;
  const pitchX = 0.032;
  const L = strictLayout({
    S,
    length: chassisLength * S,
    width: 1.92 * S,
    groundClearance: 0.22 * S,
    beltlineY: 0.88 * S,
    roofY: 1.54 * S,
    rWheel: 0.39 * S,
    tireW: 0.29 * S,
    frontAxleZ: chassisLength * 0.31 * S,
    rearAxleZ: -chassisLength * 0.31 * S,
    trackHalfW: 0.84 * S,
    doorFrontZ: 0.62 * S,
    doorRearZ: -0.26 * S,
    tiltZ,
    rollZ,
    pitchX,
    hasDebrisCluster,
    hasPushBumper
  });

  const matBody = makeMat('mat_cruiser_body', 'primary_surface', {
    color: pal.body, roughness: 0.32, metalness: 0.14, hdrClearcoat: 0.62, weathering: roleProfile.weatheringPreset
  });
  const matDoor = makeMat('mat_cruiser_door', 'primary_surface', {
    color: pal.door, roughness: 0.30, metalness: 0.10, hdrClearcoat: 0.64, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_cruiser_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.08, microKind: 'panel_lines'
  });
  const matUnderbody = makeMat('mat_cruiser_underbody', 'metal_hardware', {
    color: '#343A42', roughness: 0.66, metalness: 0.44, hdrMetalness: 0.72, weathering: 'subtle'
  });
  const matExhaust = makeMat('mat_cruiser_exhaust', 'metal_hardware', {
    color: pal.rust, roughness: 0.56, metalness: 0.48, hdrMetalness: 0.78
  });
  const matChrome = makeMat('mat_cruiser_chrome', 'metal_hardware', {
    color: '#C8D2DC', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTire = makeMat('mat_cruiser_tire', 'secondary_trim', {
    color: '#1E2228', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
  });
  const matRim = makeMat('mat_cruiser_rim', 'metal_hardware', {
    color: '#8E98A6', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
  });
  const matRotor = makeMat('mat_cruiser_rotor', 'metal_hardware', {
    color: '#6A727E', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_x'
  });
  const matCaliper = makeMat('mat_cruiser_caliper', 'primary_surface', {
    color: '#B8333A', roughness: 0.34, metalness: 0.18, aoAxis: 'radial_x'
  });
  const matGlass = makeMat('mat_cruiser_glass', 'glass_clear', {
    color: '#8BBBD4', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.52,
    side: THREE.FrontSide, depthWrite: false
  });
  const matSirenRed = makeMat('mat_siren_red', 'emissive_core', {
    color: pal.sirenA, roughness: 0.14, metalness: 0.08,
    emissive: pal.sirenA, emissiveIntensity: nightMode ? 1.65 : 0.25,
    dayEmissive: pal.sirenA, dayEmissiveIntensity: 0.25,
    nightEmissive: pal.sirenA, nightEmissiveIntensity: 1.65, nightUseAccent: false
  });
  const matSirenBlue = makeMat('mat_siren_blue', 'emissive_core', {
    color: sirenBHex, roughness: 0.14, metalness: 0.08,
    emissive: sirenBHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
    dayEmissive: sirenBHex, dayEmissiveIntensity: 0.25,
    nightEmissive: sirenBHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
  });
  const matHeadlight = makeMat('mat_cruiser_headlight', 'emissive_core', {
    color: '#FFF2CC', roughness: 0.12, metalness: 0.06,
    emissive: '#FFE4A3', emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: '#FFE4A3', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FFE4A3', nightEmissiveIntensity: 1.15, nightUseAccent: false
  });
  const matAsphalt = makeMat('mat_rubble_asphalt', 'stone_mineral', {
    color: '#3A3F47', roughness: 0.90, metalness: 0.02, microKind: 'stone'
  });
  const matCone = makeMat('mat_safety_cone', 'cloth_accent', {
    color: pal.cone, roughness: 0.46, metalness: 0.04
  });
  const matReflective = makeMat('mat_cone_reflective', 'secondary_trim', {
    color: '#F2F5F8', roughness: 0.26, metalness: 0.16
  });
  const matWood = makeMat('mat_barricade_wood', 'wood_natural', {
    color: '#9C6B3F', roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_patrol;
    const sb = rHex(applied.accentColor, p.sirenB);
    if (matByName.mat_cruiser_body) matByName.mat_cruiser_body.color.set(p.body);
    if (matByName.mat_cruiser_door) matByName.mat_cruiser_door.color.set(p.door);
    if (matByName.mat_cruiser_trim) matByName.mat_cruiser_trim.color.set(p.trim);
    if (matByName.mat_cruiser_exhaust) matByName.mat_cruiser_exhaust.color.set(p.rust);
    if (matByName.mat_safety_cone) matByName.mat_safety_cone.color.set(p.cone);
    if (matByName.mat_siren_red) {
      matByName.mat_siren_red.color.set(p.sirenA);
      setDayEmissive(matByName.mat_siren_red, p.sirenA, 0.25);
      setNightEmissive(matByName.mat_siren_red, p.sirenA, 1.65);
    }
    if (matByName.mat_siren_blue) {
      matByName.mat_siren_blue.color.set(sb);
      setDayEmissive(matByName.mat_siren_blue, sb, 0.25);
      setNightEmissive(matByName.mat_siren_blue, sb, 1.65);
    }
    if (matByName.mat_cruiser_headlight) {
      setDayEmissive(matByName.mat_cruiser_headlight, '#FFE4A3', 0.18);
      setNightEmissive(matByName.mat_cruiser_headlight, '#FFE4A3', 1.15);
    }
  });

  const carGroup = markNamedPart(makeGroup('cruiser_wreck_body'));
  const wreckEuler = new THREE.Euler(L.pitchX, 0, L.rollZ, 'XYZ');
  const contactPts = [
    [-0.52 * S, L.roofY + 0.095 * S, -0.14 * S],
    [0.52 * S, L.roofY + 0.095 * S, -0.14 * S],
    [-L.width * 0.37, L.roofY + 0.035 * S, 0.24 * S],
    [-L.width * 0.37, L.roofY + 0.035 * S, -0.82 * S]
  ];
  let minContactY = 0;
  for (const [cx, cy, cz] of contactPts) {
    const wy = new THREE.Vector3(cx, cy, cz).applyEuler(wreckEuler).y;
    if (wy < minContactY) minContactY = wy;
  }
  carGroup.rotation.copy(wreckEuler);
  carGroup.position.set(0, -minContactY, 0);
  animGroup.add(carGroup);

  const chassisGeo = makeWheelWellChassis({
    length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
    doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
    axles: [
      { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
      { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
    ]
  });
  const chassisMesh = markNamedPart(makeMesh('cruiser_lower_chassis', chassisGeo, matBody));
  carGroup.add(chassisMesh);
  chassisGeo.dispose();

  const frontBumper = makeMesh('cruiser_front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.99, 0.17 * S, 0.24 * S, 0.022 * S, 2, 2.5)), matTrim);
  frontBumper.position.set(0, L.groundClearance + 0.09 * S, L.length * 0.5 - 0.02 * S);
  const frontGrille = makeMesh('cruiser_front_grille', makeRecessedPanel(L.width * 0.54, 0.22 * S, 0.08 * S, 0.024 * S, 0.044 * S, 0.008 * S), matTrim);
  frontGrille.position.set(0, L.groundClearance + 0.30 * S, L.length * 0.5 - 0.01 * S);
  const rearBumper = makeMesh('cruiser_rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.18 * S, 0.20 * S, 0.022 * S, 2, 2.5)), matTrim);
  rearBumper.position.set(0, L.groundClearance + 0.10 * S, -L.length * 0.5 + 0.02 * S);
  carGroup.add(frontBumper, frontGrille, rearBumper);

  const gh = buildVehicleGreenhouse('cruiser_greenhouse', carGroup, {
    scale: S, beltlineY: L.beltlineY, roofY: L.roofY, cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.37,
    frontBotZ: L.doorFrontZ, frontTopZ: 0.24 * S, rearBotZ: -1.16 * S, rearTopZ: -0.82 * S,
    openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
  }, { body: matBody, trim: matTrim, glass: matGlass });

  const matDoorLivery = makeCanvasDecal('mat_police_door_livery', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, h * 0.16, w, h * 0.10);
    ctx2d.fillStyle = pal.badge;
    ctx2d.fillRect(0, h * 0.26, w, h * 0.04);
    ctx2d.font = '900 72px sans-serif';
    ctx2d.fillStyle = '#141B26';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POLICE', w * 0.54, h * 0.54, w * 0.72);
    ctx2d.font = '700 34px monospace';
    ctx2d.fillStyle = '#334155';
    ctx2d.fillText('UNIT 407 · 911', w * 0.54, h * 0.80, w * 0.72);
    ctx2d.fillStyle = pal.badge;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.14, h * 0.56, 32, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#1E293B';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.12 });

  const matPlateDecal = makeCanvasDecal('mat_police_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A8A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E3A8A';
    ctx2d.fillRect(14, 14, w - 28, 34);
    ctx2d.font = '800 22px sans-serif';
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MUNICIPAL', w * 0.5, 38, w - 40);
    ctx2d.font = '900 58px monospace';
    ctx2d.fillStyle = '#111827';
    ctx2d.fillText('PD-407', w * 0.5, 98, w - 36);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.18, transparent: false });

  for (const [side, doorOpen] of [['l', 0.42], ['r', 0.06]]) {
    const door = buildArticulatedVehicleDoor(side, carGroup, {
      scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
      doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount: doorOpen
    }, { body: matDoor, trim: matTrim, interior: matTrim, glass: matGlass });
    buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    mountSurfaceDecal(`police_door_decal_${side}`, door.outerPanel, matDoorLivery, [0.70 * S, 0.34 * S], {
      face: side === 'l' ? '+x' : '-x',
      surfaceOffset: 0.0045 * S,
      parent: door.doorHost
    });
  }

  mountSurfaceDecal('police_rear_plate', rearBumper, matPlateDecal, [0.34 * S, 0.16 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: carGroup
  });

  const interior = buildVehicleInterior(carGroup, {
    scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
    doorFrontZ: L.doorFrontZ, hudColor: sirenBHex,
    partitionCage: true, roofY: L.roofY, partitionZ: gh.bBotZ, cabinHalfW: gh.cabinHalfW, roofHalfW: gh.roofHalfW
  }, { trim: matTrim, hardware: matUnderbody });

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hlY = L.beltlineY - 0.19 * S;
    const hlBezel = makeMesh(`cruiser_hl_bezel_${tag}`, makeRecessedPanel(0.34 * S, 0.14 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
    hlBezel.position.set(sgn * 0.62 * S, hlY, L.length * 0.5 - 0.012 * S);
    const hlLens = makeMesh(`cruiser_hl_lens_${tag}`, makeRoundedBox(0.26 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.8), matHeadlight, false);
    hlLens.position.set(sgn * 0.62 * S, hlY, L.length * 0.5 + 0.016 * S);

    const tlBezel = makeMesh(`cruiser_tl_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.13 * S, 0.07 * S, 0.020 * S, 0.030 * S, 0.006 * S), matTrim);
    tlBezel.rotation.y = Math.PI;
    tlBezel.position.set(sgn * 0.60 * S, L.beltlineY - 0.15 * S, -L.length * 0.5 + 0.012 * S);
    const tlLens = makeMesh(`cruiser_tl_lens_${tag}`, makeRoundedBox(0.28 * S, 0.075 * S, 0.024 * S, 0.008 * S, 1, 2.8), matSirenRed, false);
    tlLens.position.set(sgn * 0.60 * S, L.beltlineY - 0.15 * S, -L.length * 0.5 - 0.016 * S);
    carGroup.add(hlBezel, hlLens, tlBezel, tlLens);
  }

  const lightbarGroup = markNamedPart(makeGroup('cruiser_roof_lightbar'));
  lightbarGroup.position.set(0, L.roofY + 0.052 * S, -0.14 * S);
  lightbarGroup.rotation.z = 0.05;
  const lbBase = makeMesh('lightbar_base', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.045 * S, 0.24 * S, 0.012 * S, 1, 2.6)), matTrim);
  const lbRed = makeMesh('lightbar_lens_red', makeRoundedBox(0.40 * S, 0.078 * S, 0.21 * S, 0.018 * S, 2, 2.4), matSirenRed, false);
  lbRed.position.set(0.28 * S, 0.042 * S, 0);
  const lbBlue = makeMesh('lightbar_lens_blue', makeRoundedBox(0.40 * S, 0.078 * S, 0.21 * S, 0.018 * S, 2, 2.4), matSirenBlue, false);
  lbBlue.position.set(-0.28 * S, 0.042 * S, 0);
  const lbCenter = makeMesh('lightbar_center_cap', makeRoundedBox(0.16 * S, 0.084 * S, 0.22 * S, 0.014 * S, 1, 2.6), matTrim);
  lbCenter.position.set(0, 0.044 * S, 0);
  lightbarGroup.add(lbBase, lbRed, lbBlue, lbCenter);
  carGroup.add(lightbarGroup);

  const whipGeo = makeTaperedTube(
    [[0.46 * S, L.beltlineY + 0.02 * S, -L.length * 0.40], [0.54 * S, L.beltlineY + 0.34 * S, -L.length * 0.46], [0.42 * S, L.beltlineY + 0.56 * S, -L.length * 0.55]],
    [0.014 * S, 0.008 * S, 0.005 * S], 10, 6
  );
  carGroup.add(makeMesh('cruiser_whip_antenna', whipGeo, matChrome));
  whipGeo.dispose();

  if (L.hasPushBumper) {
    const pbGroup = markNamedPart(makeGroup('police_push_bumper'));
    const pbZ = L.length * 0.5 + 0.14 * S;
    const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.50 * S, 0.14 * S, 0.012 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
      const up = makeMesh(`push_upright_${sgn > 0 ? 'l' : 'r'}`, uprightGeo, matTrim);
      up.position.set(sgn * 0.40 * S, L.groundClearance + 0.31 * S, pbZ);
      pbGroup.add(up);
      makeStrutBetween(`push_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.40 * S, L.groundClearance + 0.20 * S, pbZ], [sgn * 0.40 * S, L.groundClearance + 0.20 * S, L.length * 0.5 - 0.08 * S], 0.028 * S, matUnderbody, { parent: pbGroup });
    }
    uprightGeo.dispose();
    for (const [bIdx, by] of [[1, L.groundClearance + 0.22 * S], [2, L.groundClearance + 0.44 * S]]) {
      const bar = makeMesh(`push_bar_${bIdx}`, makeRoundedBox(1.16 * S, 0.052 * S, 0.056 * S, 0.016 * S, 1, 2.4), matUnderbody);
      bar.position.set(0, by, pbZ + 0.055 * S);
      pbGroup.add(bar);
    }
    const spotHousing = makeMesh('police_a_pillar_spotlight', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.074 * S, 0.06 * S], [0.048 * S, 0.11 * S], [0, 0.11 * S]], 10), matChrome);
    spotHousing.rotation.x = Math.PI * 0.5;
    spotHousing.position.set(L.width * 0.45, L.beltlineY + 0.16 * S, L.doorFrontZ - 0.02 * S);
    pbGroup.add(spotHousing);
    carGroup.add(pbGroup);
  }

  // ---- Detailed Exposed Undercarriage (Hero Top-Down & 3/4 Focus) ----
  const underGroup = markNamedPart(makeGroup('cruiser_undercarriage'));
  const underY = L.groundClearance + 0.015 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.09 * S, L.length * 0.78, 0.012 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const rail = makeMesh(`chassis_frame_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matUnderbody);
    rail.position.set(sgn * 0.48 * S, underY + 0.02 * S, 0);
    underGroup.add(rail);
  }
  railGeo.dispose();

  for (const [cIdx, cz] of [[1, 0.85 * S], [2, 0.0], [3, -0.78 * S]]) {
    const cross = makeMesh(`chassis_crossmember_${cIdx}`, makeRoundedBox(1.02 * S, 0.065 * S, 0.12 * S, 0.010 * S, 1, 2.6), matUnderbody);
    cross.position.set(0, underY + 0.02 * S, cz);
    underGroup.add(cross);
  }

  const oilPan = makeMesh('engine_oil_pan', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.14 * S, 0.64 * S, 0.024 * S, 2, 2.4)), matUnderbody);
  oilPan.position.set(0, underY + 0.01 * S, L.frontAxleZ - 0.08 * S);
  const diffCase = makeMesh('rear_differential', makeSmoothBlob(0.15 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.1 }), matUnderbody);
  diffCase.position.set(0, L.rWheel - 0.04 * S, L.rearAxleZ);
  const fuelTank = makeMesh('underbody_fuel_tank', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.14 * S, 0.56 * S, 0.022 * S, 2, 2.5)), matTrim);
  fuelTank.position.set(0.08 * S, underY + 0.02 * S, L.rearAxleZ + 0.54 * S);
  const muffler = makeMesh('exhaust_muffler', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.13 * S, 0.52 * S, 0.024 * S, 2, 2.4)), matExhaust);
  muffler.position.set(-0.34 * S, underY - 0.01 * S, L.rearAxleZ + 0.42 * S);
  underGroup.add(oilPan, diffCase, fuelTank, muffler);

  makeStrutBetween('central_driveshaft', [0, underY + 0.01 * S, L.frontAxleZ - 0.34 * S], [0, L.rWheel - 0.04 * S, L.rearAxleZ], 0.042 * S, matChrome, { parent: underGroup });

  const exhaustPipeGeo = makeTaperedTube([
    [-0.22 * S, underY, L.frontAxleZ - 0.25 * S],
    [-0.32 * S, underY - 0.02 * S, 0.12 * S],
    [-0.34 * S, underY - 0.02 * S, L.rearAxleZ + 0.42 * S],
    [-0.44 * S, underY - 0.01 * S, -L.length * 0.5 - 0.06 * S]
  ], 0.032 * S, 14, 8);
  underGroup.add(makeMesh('underbody_exhaust_pipe', exhaustPipeGeo, matExhaust));
  exhaustPipeGeo.dispose();

  carGroup.add(underGroup);

  const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.036 * S, 6, 14, Math.PI);
  flareGeo.rotateY(Math.PI * 0.5);
  for (const [axleTag, zPos, steerAngles] of [['f', L.frontAxleZ, [0.34, -0.26]], ['r', L.rearAxleZ, [0, 0]]]) {
    makeStrutBetween(`cruiser_axle_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.046 * S, matUnderbody, { parent: carGroup });
    for (const [sIdx, side] of ['l', 'r'].entries()) {
      const sgn = side === 'l' ? 1 : -1;
      const flare = makeMesh(`cruiser_fender_${axleTag}${side}`, flareGeo, matTrim);
      flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
      carGroup.add(flare);

      makeStrutBetween(`suspension_arm_${axleTag}${side}`, [sgn * 0.48 * S, underY + 0.02 * S, zPos], [sgn * (L.trackHalfW - 0.08 * S), L.rWheel, zPos], 0.032 * S, matUnderbody, { parent: carGroup });
      const wheelHolder = makeGroup(`wheel_mount_${axleTag}${side}`);
      wheelHolder.position.set(sgn * L.trackHalfW, L.rWheel, zPos);
      wheelHolder.rotation.y = steerAngles[sIdx];
      if (axleTag === 'f' && side === 'l') wheelHolder.rotation.z = 0.14;
      carGroup.add(wheelHolder);
      buildVehicleWheel(`cruiser_wheel_${axleTag}${side}`, wheelHolder, {
        scale: S, wheelR: L.rWheel, tireW: L.tireW, side
      }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }
  }
  flareGeo.dispose();

  // ---- Optional Ground-Level Crash Debris & Barricade Cluster ----
  if (L.hasDebrisCluster) {
    const debrisGroup = markNamedPart(makeGroup('crash_debris_cluster'));
    animGroup.add(debrisGroup);

    const chunkCoords = [
      [-1.38 * S, 0.045 * S, 0.92 * S, 0.36 * S, 0.09 * S, 0.28 * S, 0.42],
      [1.46 * S, 0.040 * S, -0.78 * S, 0.42 * S, 0.08 * S, 0.30 * S, -0.58],
      [-0.85 * S, 0.035 * S, -2.28 * S, 0.34 * S, 0.07 * S, 0.26 * S, 0.85],
      [1.18 * S, 0.038 * S, 1.88 * S, 0.32 * S, 0.075 * S, 0.24 * S, 0.24]
    ];
    for (const [i, [rx, ry, rz, rw, rh, rd, rotY]] of chunkCoords.entries()) {
      const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.5, {
        wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.8, scaleX: rw, scaleY: rh, scaleZ: rd, seed: 21 + i * 7
      })));
      const rock = makeMesh(`asphalt_chunk_${i + 1}`, rockGeo, matAsphalt);
      rock.position.set(rx, ry, rz);
      rock.rotation.y = rotY;
      debrisGroup.add(rock);
      rockGeo.dispose();
    }

    const rConeBase = 0.13 * S;
    const coneH = 0.56 * S;
    const coneLatheGeo = makeLatheProfile([
      [0, 0], [rConeBase, 0], [rConeBase * 0.92, 0.05 * S],
      [0.038 * S, coneH], [0, coneH]
    ], 12);
    const coneBandGeo = makeLatheProfile([
      [0.088 * S, coneH * 0.42], [0.092 * S, coneH * 0.42],
      [0.068 * S, coneH * 0.68], [0.064 * S, coneH * 0.68]
    ], 12);
    const coneFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.045 * S, 0.32 * S, 0.010 * S, 1, 2.8));

    const cone1 = makeGroup('traffic_cone_upright');
    cone1.position.set(1.58 * S, 0, 1.32 * S);
    cone1.rotation.y = 0.35;
    const c1Foot = makeMesh('cone_1_base', coneFootGeo, matTrim);
    c1Foot.position.y = 0.0225 * S;
    const c1Body = makeMesh('cone_1_body', coneLatheGeo, matCone);
    c1Body.position.y = 0.04 * S;
    const c1Band = makeMesh('cone_1_band', coneBandGeo, matReflective);
    c1Band.position.y = 0.04 * S;
    cone1.add(c1Foot, c1Body, c1Band);
    debrisGroup.add(cone1);

    const cone2 = makeGroup('traffic_cone_toppled');
    cone2.position.set(-1.54 * S, 0.155 * S, 1.62 * S);
    cone2.rotation.set(Math.PI * 0.5 - 0.16, 0.72, 0);
    const c2Foot = makeMesh('cone_2_base', coneFootGeo, matTrim);
    c2Foot.position.y = 0.0225 * S;
    const c2Body = makeMesh('cone_2_body', coneLatheGeo, matCone);
    c2Body.position.y = 0.04 * S;
    const c2Band = makeMesh('cone_2_band', coneBandGeo, matReflective);
    c2Band.position.y = 0.04 * S;
    cone2.add(c2Foot, c2Body, c2Band);
    debrisGroup.add(cone2);
    coneLatheGeo.dispose(); coneBandGeo.dispose(); coneFootGeo.dispose();

    const matBarricadeDecal = makeCanvasDecal('mat_barricade_stencil', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2B83B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1E232B';
      for (let x = -h; x < w + h; x += 64) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, 0);
        ctx2d.lineTo(x + 28, 0);
        ctx2d.lineTo(x - 16, h);
        ctx2d.lineTo(x - 44, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#F2F5F8';
      ctx2d.fillRect(w * 0.12, h * 0.22, w * 0.76, h * 0.56);
      ctx2d.font = '900 44px sans-serif';
      ctx2d.fillStyle = '#141B26';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('POLICE LINE', w * 0.5, h * 0.52, w * 0.70);
    }, { width: 512, height: 128, roughness: 0.62, metalness: 0.04, transparent: false });

    const barGroup = markNamedPart(makeGroup('police_sawhorse_barricade'));
    barGroup.position.set(-1.68 * S, 0, -1.18 * S);
    barGroup.rotation.y = 0.62;
    const boardMesh = makeMesh('barricade_plank', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.24 * S, 0.055 * S, 0.008 * S, 1, 2.8)), matWood);
    boardMesh.position.set(0, 0.72 * S, 0);
    barGroup.add(boardMesh);
    for (const sx of [-0.46 * S, 0.46 * S]) {
      for (const sz of [-1, 1]) {
        makeStrutBetween(`barricade_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [sx, 0, sz * 0.24 * S], [sx, 0.84 * S, sz * 0.02 * S], 0.026 * S, matTrim, { parent: barGroup, embedA: 0 });
      }
    }
    mountSurfaceDecal('barricade_sign_face', boardMesh, matBarricadeDecal, [1.10 * S, 0.20 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: barGroup
    });
    debrisGroup.add(barGroup);

    const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0));
    for (let si = 0; si < 5; si++) {
      const sh = makeMesh(`glass_shard_${si + 1}`, shardGeo, matGlass, false);
      sh.scale.set(1.4, 0.22, 1.0);
      sh.position.set((-0.75 + rand() * 1.5) * S, 0.012 * S, (0.65 + rand() * 0.75) * S);
      sh.rotation.y = rand() * Math.PI * 2;
      debrisGroup.add(sh);
    }
    shardGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, -minContactY - L.groundClearance + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', carGroup, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.42 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.length * 0.5 + 0.55 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(carGroup, {
    name: 'col_cruiser_wreck', type: 'box', parentNode: animGroup, layer: 'prop'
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
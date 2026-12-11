// Asset: barnacle_covered_cannon | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: rotary_mechanism (turret_yaw -> barrel_pitch -> recoil)
// Weathered maritime naval cannon on a timber carriage & coastal stone plinth, encrusted with barnacles & kelp.

export const meta = {
  id: 'barnacle_covered_cannon',
  name: 'Barnacle-Covered Cannon',
  pack: 'pirate_cove',
  archetype: 'nature_structure',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'defense_turret', 'articulated_cannon', 'customizable_colorway'],
  sceneTags: ['pirate', 'cannon', 'barnacle', 'nautical', 'turret', 'shipwreck', 'coastal', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Muzzle tip of the cannon barrel for blast, smoke, or cannonball VFX',
    top_stack: 'Rear gun carriage deck slot for powder kegs, lanterns, or small nautical props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunken_bronze',
      options: ['sunken_bronze', 'abyssal_iron', 'coral_galleon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 1.42,
      min: 1.15,
      max: 1.75,
      step: 0.05
    },
    barnacleDensity: {
      type: 'select',
      group: 'structure',
      default: 'heavy',
      options: ['none', 'light', 'heavy']
    },
    hasAmmoStack: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sunken Bronze Cannon',
      values: { colorway: 'sunken_bronze', accentColor: '', barrelLength: 1.42, barnacleDensity: 'heavy', hasAmmoStack: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Deck Swivel',
      values: { colorway: 'abyssal_iron', accentColor: '', barrelLength: 1.15, barnacleDensity: 'light', hasAmmoStack: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Reef Battery',
      values: { colorway: 'coral_galleon', accentColor: '', barrelLength: 1.75, barnacleDensity: 'heavy', hasAmmoStack: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Watch',
      values: { colorway: 'abyssal_iron', accentColor: '#00E5FF', barrelLength: 1.5, barnacleDensity: 'heavy', hasAmmoStack: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clean Galleon Gun',
      values: { colorway: 'coral_galleon', accentColor: '#FF9E2C', barrelLength: 1.6, barnacleDensity: 'none', hasAmmoStack: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pirate_powder_keg_cluster',
    'weathered_harbor_bollard',
    'sunken_anchor_monument',
    'pirate_cove_watchtower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferWorldTerrainRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunken_bronze', 'abyssal_iron', 'coral_galleon'], 'sunken_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 1.15, 1.75, 1.42);
  const barnacleDensity = pick(options.barnacleDensity, ['none', 'light', 'heavy'], 'heavy');
  const hasAmmoStack = options.hasAmmoStack !== undefined ? Boolean(options.hasAmmoStack) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelLength, barnacleDensity, hasAmmoStack, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    sunken_bronze: {
      barrel: '#4B6B62',
      brass: '#C99B49',
      iron: '#363E46',
      wood: '#7A5438',
      woodDark: '#563925',
      stone: '#6D767E',
      barnacle: '#D8CEBA',
      kelp: '#2E6A4F',
      rope: '#B89B6A',
      glow: '#FF9E2C'
    },
    abyssal_iron: {
      barrel: '#353F4A',
      brass: '#9AA8B4',
      iron: '#262D36',
      wood: '#5C4A3D',
      woodDark: '#3E3128',
      stone: '#58626B',
      barnacle: '#C9D2CE',
      kelp: '#235952',
      rope: '#9C8B6E',
      glow: '#00E5FF'
    },
    coral_galleon: {
      barrel: '#6B4E3B',
      brass: '#DDA94B',
      iron: '#3A3A40',
      wood: '#8D5B34',
      woodDark: '#633C1F',
      stone: '#7E7A72',
      barnacle: '#E6D6C3',
      kelp: '#3A7D56',
      rope: '#C4A570',
      glow: '#FF7B47'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunken_bronze;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bLen = barrelLength * S;
  const L = strictLayout({
    S,
    rPlinth: 1.04 * S,
    plinthH: 0.16 * S,
    slewH: 0.04 * S,
    yawPivotY: 0.20 * S,
    rWheel: 0.145 * S,
    wheelThick: 0.078 * S,
    axleY: 0.145 * S,
    bedY: 0.19 * S,
    bedH: 0.08 * S,
    bedTopY: 0.23 * S,
    carriageW: 0.64 * S,
    carriageD: 0.94 * S,
    cheekThick: 0.095 * S,
    cheekX: 0.235 * S,
    cheekH: 0.42 * S,
    trunnionLocalY: 0.60 * S,
    trunnionLocalZ: 0.10 * S,
    barrelLen: bLen,
    breechLen: bLen * 0.42,
    muzzleLen: bLen * 0.58,
    rBreech: 0.185 * S,
    rMid: 0.155 * S,
    rMuzzle: 0.132 * S,
    rMuzzleLip: 0.162 * S,
    rBore: 0.092 * S,
    rBall: 0.082 * S,
    recoilStroke: 0.22 * S
  });

  const matBarrel = makeMat('mat_cannon_barrel', 'metal_hardware', {
    color: pal.barrel, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_cannon_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_cannon_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matWood = makeMat('mat_cannon_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_cannon_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, microKind: 'wood'
  });
  const matStone = makeMat('mat_cannon_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone'
  });
  const matBarnacle = makeMat('mat_cannon_barnacle', 'stone_mineral', {
    color: pal.barnacle, roughness: 0.84, metalness: 0.02, microKind: 'horn_bone'
  });
  const matKelp = makeMat('mat_cannon_kelp', 'organic_skin', {
    color: pal.kelp, roughness: 0.46, metalness: 0.04
  });
  const matRope = makeMat('mat_cannon_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
  });
  const matGlow = makeMat('mat_cannon_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunken_bronze;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cannon_barrel) matByName.mat_cannon_barrel.color.set(p.barrel);
    if (matByName.mat_cannon_brass) matByName.mat_cannon_brass.color.set(p.brass);
    if (matByName.mat_cannon_iron) matByName.mat_cannon_iron.color.set(p.iron);
    if (matByName.mat_cannon_wood) matByName.mat_cannon_wood.color.set(p.wood);
    if (matByName.mat_cannon_wood_dark) matByName.mat_cannon_wood_dark.color.set(p.woodDark);
    if (matByName.mat_cannon_stone) matByName.mat_cannon_stone.color.set(p.stone);
    if (matByName.mat_cannon_barnacle) matByName.mat_cannon_barnacle.color.set(p.barnacle);
    if (matByName.mat_cannon_kelp) matByName.mat_cannon_kelp.color.set(p.kelp);
    if (matByName.mat_cannon_rope) matByName.mat_cannon_rope.color.set(p.rope);
    if (matByName.mat_cannon_glow) {
      matByName.mat_cannon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cannon_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cannon_glow, gHex, 1.45);
    }
  });

  // --- Shared Barnacle Geometry (Watertight Volcano Shell with Recessed Aperture) ---
  const barnacleGeo = makeLatheProfile([
    [0, 0],
    [0.046 * S, 0],
    [0.044 * S, 0.012 * S],
    [0.036 * S, 0.034 * S],
    [0.025 * S, 0.056 * S],
    [0.018 * S, 0.062 * S],
    [0.012 * S, 0.042 * S],
    [0, 0.036 * S]
  ], lodSeg(9, 6), null, 38);

  const spawnBarnacleCluster = (prefix, host, origin, normalVec, count, baseScale) => {
    const up = new THREE.Vector3(0, 1, 0);
    const nrm = new THREE.Vector3(normalVec[0], normalVec[1], normalVec[2]).normalize();
    const qBase = new THREE.Quaternion().setFromUnitVectors(up, nrm);
    const tangent = new THREE.Vector3(1, 0, 0);
    if (Math.abs(nrm.x) > 0.85) tangent.set(0, 0, 1);
    tangent.crossVectors(nrm, tangent).normalize();
    const bitangent = new THREE.Vector3().crossVectors(nrm, tangent).normalize();

    for (let i = 0; i < count; i++) {
      const ang = (i / Math.max(1, count)) * Math.PI * 2 + rand() * 0.65;
      const dist = i === 0 ? 0 : (0.026 + rand() * 0.024) * S * baseScale;
      const sc = (i === 0 ? 1.15 : 0.62 + rand() * 0.48) * baseScale;
      const m = makeMesh(`${prefix}_b${i}`, barnacleGeo, matBarnacle);
      m.position.set(
        origin[0] + tangent.x * Math.cos(ang) * dist + bitangent.x * Math.sin(ang) * dist - nrm.x * 0.012 * S,
        origin[1] + tangent.y * Math.cos(ang) * dist + bitangent.y * Math.sin(ang) * dist - nrm.y * 0.012 * S,
        origin[2] + tangent.z * Math.cos(ang) * dist + bitangent.z * Math.sin(ang) * dist - nrm.z * 0.012 * S
      );
      const qTilt = new THREE.Quaternion().setFromEuler(
        new THREE.Euler((rand() - 0.5) * 0.35, rand() * Math.PI * 2, (rand() - 0.5) * 0.35)
      );
      m.quaternion.copy(qBase).multiply(qTilt);
      m.scale.set(sc, sc * (0.85 + rand() * 0.38), sc);
      host.add(m);
    }
  };

  // --- 1. Static Coastal Stone & Timber Plinth (animGroup) ---
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 0.98, L.plinthH * 0.72],
    [L.rPlinth * 0.92, L.plinthH],
    [0, L.plinthH]
  ], lodSeg(16, 10), null, 35);
  const plinthMesh = markNamedPart(makeMesh('cannon_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const slewGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.78, 0],
    [L.rPlinth * 0.76, L.slewH],
    [0, L.slewH]
  ], lodSeg(16, 10), null, 30);
  const slewRing = markNamedPart(makeMesh('cannon_slew_ring', slewGeo, matWoodDark));
  slewRing.position.set(0, L.plinthH - 0.004 * S, 0);
  animGroup.add(slewRing);
  slewGeo.dispose();

  const traverseRail = makeMesh(
    'cannon_traverse_rail',
    new THREE.TorusGeometry(L.rPlinth * 0.64, 0.016 * S, 8, lodSeg(24, 14)),
    matIron
  );
  traverseRail.rotation.x = Math.PI * 0.5;
  traverseRail.position.set(0, L.plinthH + L.slewH - 0.006 * S, 0);
  animGroup.add(traverseRail);

  const stoneTrimGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.05, seed: 11 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.35;
    const rx = Math.cos(a) * L.rPlinth * 0.86;
    const rz = Math.sin(a) * L.rPlinth * 0.86;
    const rock = makeMesh(`plinth_cobble_${i}`, stoneTrimGeo, matStone);
    rock.position.set(rx, L.plinthH * 0.65, rz);
    rock.rotation.y = a + (rand() - 0.5) * 0.4;
    animGroup.add(rock);
  }
  stoneTrimGeo.dispose();

  if (barnacleDensity !== 'none') {
    const plinthClusterCount = barnacleDensity === 'heavy' ? 4 : 2;
    for (let i = 0; i < plinthClusterCount; i++) {
      const a = 0.55 + i * (Math.PI * 2 / plinthClusterCount);
      spawnBarnacleCluster(
        `plinth_barnacle_${i}`,
        animGroup,
        [Math.cos(a) * L.rPlinth * 0.94, L.plinthH * 0.55, Math.sin(a) * L.rPlinth * 0.94],
        [Math.cos(a) * 0.9, 0.45, Math.sin(a) * 0.9],
        barnacleDensity === 'heavy' ? 3 : 2,
        0.9
      );
    }
  }

  // --- 2. Rotary Turret Yaw Pivot (Gun Carriage + Deck Accessories) ---
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  // Carriage Bed & Plank Deck
  const bedGeo = makeRoundedBox(L.carriageW, L.bedH, L.carriageD, 0.018 * S, 2, 2.4, 0.96);
  const carriageBed = markNamedPart(makeMesh('carriage_bed', bedGeo, matWood));
  carriageBed.position.set(0, L.bedY, -0.02 * S);
  turretYawPivot.add(carriageBed);
  bedGeo.dispose();

  // Stepped Naval Carriage Side Cheeks (4-step classic profile along Z via axis: 'x')
  const cheekPts = [
    [-0.46 * S, 0],
    [0.44 * S, 0],
    [0.44 * S, 0.36 * S],
    [0.24 * S, 0.42 * S],
    [0.02 * S, 0.42 * S],
    [-0.08 * S, 0.34 * S],
    [-0.22 * S, 0.34 * S],
    [-0.26 * S, 0.24 * S],
    [-0.38 * S, 0.24 * S],
    [-0.46 * S, 0.14 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.014 * S, {
    axis: 'x',
    cornerRadius: 0.014 * S,
    bevelSegments: 2
  }));
  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  const ringGeo = new THREE.TorusGeometry(0.042 * S, 0.011 * S, 8, 12);

  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const cheek = markNamedPart(makeMesh(`carriage_cheek_${sideTag}`, cheekGeo, matWood));
    cheek.position.set(sgn * L.cheekX, L.bedTopY - 0.015 * S, -0.02 * S);
    turretYawPivot.add(cheek);

    // Chunky iron cheek strap & rivets
    const strap = makeMesh(`cheek_strap_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick + 0.016 * S, 0.34 * S, 0.052 * S, 0.008 * S, 1, 2.6)), matIron);
    strap.position.set(sgn * L.cheekX, L.bedTopY + 0.16 * S, 0.10 * S);
    turretYawPivot.add(strap);

    for (const [ri, rz, ry] of [[1, 0.34, 0.26], [2, -0.14, 0.22], [3, -0.34, 0.12]]) {
      const rv = makeMesh(`cheek_rivet_${sideTag}_${ri}`, rivetGeo, matBrass);
      rv.position.set(sgn * (L.cheekX + L.cheekThick * 0.5 + 0.006 * S), L.bedTopY + ry * S, rz * S);
      turretYawPivot.add(rv);
    }

    const ringBolt = makeMesh(`carriage_ringbolt_${sideTag}`, ringGeo, matIron);
    ringBolt.rotation.y = Math.PI * 0.5;
    ringBolt.position.set(sgn * (L.cheekX + L.cheekThick * 0.5 + 0.022 * S), L.bedTopY + 0.14 * S, -0.12 * S);
    turretYawPivot.add(ringBolt);
  }
  cheekGeo.dispose();
  rivetGeo.dispose();
  ringGeo.dispose();

  // Front Transom Beam & Rear Elevation Quoin Wedge
  const transomGeo = makeRoundedBox(L.carriageW - 0.12 * S, 0.20 * S, 0.11 * S, 0.016 * S, 2, 2.5);
  const frontTransom = markNamedPart(makeMesh('carriage_front_transom', transomGeo, matWoodDark));
  frontTransom.position.set(0, L.bedTopY + 0.095 * S, 0.34 * S);
  turretYawPivot.add(frontTransom);
  transomGeo.dispose();

  const crestMat = makeCanvasDecal('mat_cannon_maritime_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: pal.woodDark,
      primaryColor: pal.brass,
      accentColor: pal.barnacle
    });
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.18, clipCircle: true });
  mountSurfaceDecal('carriage_front_emblem', frontTransom, crestMat, [0.15 * S, 0.15 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: turretYawPivot
  });

  const quoinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0], [0.14 * S, 0], [0.14 * S, 0.14 * S], [-0.14 * S, 0.04 * S]],
    0.20 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S }
  ));
  const quoinMesh = makeMesh('carriage_elevation_quoin', quoinGeo, matWoodDark);
  quoinMesh.position.set(0, L.bedTopY - 0.006 * S, -0.26 * S);
  turretYawPivot.add(quoinMesh);
  quoinGeo.dispose();

  // Front & Rear Axle Trees + 4 Chunky Naval Truck Wheels
  const axleGeo = makeRoundedBox(L.carriageW + 0.26 * S, 0.10 * S, 0.11 * S, 0.016 * S, 2, 2.5);
  const wheelGeo = makeLatheProfile([
    [0, -L.wheelThick * 0.5],
    [L.rWheel * 0.94, -L.wheelThick * 0.5],
    [L.rWheel, -L.wheelThick * 0.34],
    [L.rWheel, L.wheelThick * 0.34],
    [L.rWheel * 0.94, L.wheelThick * 0.5],
    [0, L.wheelThick * 0.5]
  ], lodSeg(16, 10), null, 32);
  const hubGeo = makeLatheProfile([
    [0, 0],
    [0.055 * S, 0],
    [0.048 * S, 0.036 * S],
    [0, 0.042 * S]
  ], lodSeg(10, 8), null, 30);

  for (const [endTag, az] of [['f', 0.28 * S], ['r', -0.32 * S]]) {
    const axle = makeMesh(`carriage_axle_${endTag}`, axleGeo, matWoodDark);
    axle.position.set(0, L.axleY, az);
    turretYawPivot.add(axle);

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
      const wheel = markNamedPart(makeMesh(`carriage_truck_${endTag}${sideTag}`, wheelGeo, matWoodDark));
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(sgn * (L.carriageW * 0.5 + 0.055 * S), L.axleY, az);
      turretYawPivot.add(wheel);

      const hub = makeMesh(`truck_hub_${endTag}${sideTag}`, hubGeo, matIron);
      hub.rotation.z = -sgn * Math.PI * 0.5;
      hub.position.set(sgn * (L.carriageW * 0.5 + 0.092 * S), L.axleY, az);
      turretYawPivot.add(hub);
    }
  }
  axleGeo.dispose();
  wheelGeo.dispose();
  hubGeo.dispose();

  // Heavy Nautical Breeching Rope looped from left cheek around rear to right cheek
  const ropePts = [
    [L.cheekX + 0.06 * S, L.bedTopY + 0.14 * S, -0.12 * S],
    [L.cheekX + 0.12 * S, L.bedTopY + 0.08 * S, -0.34 * S],
    [0.18 * S, L.bedTopY + 0.12 * S, -0.52 * S],
    [0, L.bedTopY + 0.16 * S, -0.55 * S],
    [-0.18 * S, L.bedTopY + 0.12 * S, -0.52 * S],
    [-(L.cheekX + 0.12 * S), L.bedTopY + 0.08 * S, -0.34 * S],
    [-(L.cheekX + 0.06 * S), L.bedTopY + 0.14 * S, -0.12 * S]
  ];
  const ropeGeo = makeTaperedTube(ropePts, 0.024 * S, lodSeg(22, 14), lodSeg(8, 6));
  const breechingRope = markNamedPart(makeMesh('cannon_breeching_rope', ropeGeo, matRope));
  turretYawPivot.add(breechingRope);
  ropeGeo.dispose();

  // --- 3. Asymmetric Deck Props on turretYawPivot (Zero 360° Sweep Collision) ---
  if (hasAmmoStack) {
    const rackX = 0.54 * S;
    const rackZ = -0.34 * S;
    const rackGeo = makeRoundedBox(0.38 * S, 0.06 * S, 0.36 * S, 0.012 * S, 1, 2.5);
    const ammoRack = markNamedPart(makeMesh('cannon_ammo_rack', rackGeo, matWoodDark));
    ammoRack.position.set(rackX, 0.028 * S, rackZ);
    turretYawPivot.add(ammoRack);
    rackGeo.dispose();

    const ballGeo = new THREE.SphereGeometry(L.rBall, lodSeg(12, 8), lodSeg(10, 6));
    const triR = L.rBall * 1.18;
    const baseBallY = 0.052 * S + L.rBall;
    const ballOffsets = [
      [0, baseBallY, -triR],
      [-triR * 0.866, baseBallY, triR * 0.5],
      [triR * 0.866, baseBallY, triR * 0.5],
      [0, baseBallY + L.rBall * 1.633, 0]
    ];
    for (let bi = 0; bi < ballOffsets.length; bi++) {
      const [bx, by, bz] = ballOffsets[bi];
      const ball = makeMesh(`cannonball_${bi}`, ballGeo, matIron);
      ball.position.set(rackX + bx, by, rackZ + bz);
      turretYawPivot.add(ball);
    }
    ballGeo.dispose();

    // Asymmetric Wrought-Iron Harbor Lantern on Rear-Right Deck
    const postX = -0.54 * S;
    const postZ = -0.32 * S;
    const postBase = makeMesh('lantern_post_base', makeRoundedBox(0.14 * S, 0.06 * S, 0.14 * S, 0.012 * S, 1, 2.5), matIron);
    postBase.position.set(postX, 0.028 * S, postZ);
    turretYawPivot.add(postBase);

    makeStrutBetween('lantern_post_shaft', [postX, 0.04 * S, postZ], [postX, 0.68 * S, postZ], 0.020 * S, matIron, { parent: turretYawPivot, embed: 0.02 * S });
    makeStrutBetween('lantern_post_arm', [postX, 0.67 * S, postZ], [postX - 0.14 * S, 0.67 * S, postZ + 0.06 * S], 0.016 * S, matIron, { parent: turretYawPivot, embed: 0.02 * S });
    makeStrutBetween('lantern_chain', [postX - 0.13 * S, 0.67 * S, postZ + 0.055 * S], [postX - 0.13 * S, 0.56 * S, postZ + 0.055 * S], 0.008 * S, matIron, { parent: turretYawPivot, embed: 0.012 * S });

    const lanX = postX - 0.13 * S;
    const lanZ = postZ + 0.055 * S;
    const lanCapGeo = makeLatheProfile([
      [0, 0], [0.072 * S, 0], [0.058 * S, 0.032 * S], [0.022 * S, 0.055 * S], [0, 0.06 * S]
    ], lodSeg(8, 6), null, 35);
    const lanCap = markNamedPart(makeMesh('harbor_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, 0.51 * S, lanZ);
    turretYawPivot.add(lanCap);
    lanCapGeo.dispose();

    const lanCore = makeMesh('harbor_lantern_glow', makeRoundedBox(0.088 * S, 0.12 * S, 0.088 * S, 0.018 * S, 1, 2.5), matGlow, false);
    lanCore.position.set(lanX, 0.45 * S, lanZ);
    turretYawPivot.add(lanCore);

    const lanBot = makeMesh('harbor_lantern_base', makeRoundedBox(0.115 * S, 0.032 * S, 0.115 * S, 0.008 * S, 1, 2.5), matBrass);
    lanBot.position.set(lanX, 0.382 * S, lanZ);
    turretYawPivot.add(lanBot);
  }

  // --- 4. Barrel Pitch Pivot & Recoil Slide Pivot ---
  const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-26, 10] }
  }));

  // Trunnion Caps bridging cheeks to barrel pivot
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick + 0.022 * S, 0.062 * S, 0.13 * S, 0.012 * S, 1, 2.6));
  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`trunnion_cap_${sideTag}`, capGeo, matIron);
    cap.position.set(sgn * L.cheekX, 0.042 * S, 0);
    barrelPitchPivot.add(cap);
  }
  capGeo.dispose();

  const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
    role: 'recoil_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, -1],
    limitsMeters: { z: [-L.recoilStroke, 0] }
  }));

  // Trunnion Axle (moves with barrel recoil)
  const trunnionAxle = makeMesh(
    'cannon_trunnion_axle',
    makeLatheProfile([
      [0, -(L.cheekX + 0.055 * S)],
      [0.048 * S, -(L.cheekX + 0.055 * S)],
      [0.048 * S, L.cheekX + 0.055 * S],
      [0, L.cheekX + 0.055 * S]
    ], lodSeg(12, 8), null, 30),
    matBarrel
  );
  trunnionAxle.rotation.z = Math.PI * 0.5;
  recoilPivot.add(trunnionAxle);

  // Sculpted Multi-Reinforce Naval Cannon Barrel with Deep Watertight Bore
  const zB = -L.breechLen;
  const zM = L.muzzleLen;
  const barrelProfile = [
    [0, zB - 0.15 * S],
    [0.068 * S, zB - 0.13 * S],
    [0.072 * S, zB - 0.075 * S],
    [0.046 * S, zB - 0.04 * S],
    [L.rBreech * 0.92, zB],
    [L.rBreech * 1.08, zB + 0.04 * S],
    [L.rBreech, zB + 0.08 * S],
    [L.rBreech * 0.96, -0.08 * S],
    [L.rMid * 1.12, -0.05 * S],
    [L.rMid * 1.02, -0.01 * S],
    [L.rMid * 0.95, zM * 0.42],
    [L.rMid * 1.03, zM * 0.45],
    [L.rMid * 0.92, zM * 0.48],
    [L.rMuzzle, zM - 0.16 * S],
    [L.rMuzzleLip * 1.04, zM - 0.08 * S],
    [L.rMuzzleLip, zM - 0.02 * S],
    [L.rMuzzle * 0.92, zM],
    [L.rBore, zM],
    [L.rBore * 0.92, zM - 0.26 * S],
    [0, zM - 0.28 * S]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, lodSeg(24, 14), null, 36);
  const barrelMesh = markNamedPart(makeMesh('cannon_barrel', barrelGeo, matBarrel));
  barrelMesh.rotation.x = Math.PI * 0.5;
  recoilPivot.add(barrelMesh);
  barrelGeo.dispose();

  // Raised Brass Reinforcing Bands & Touchhole Fuse Ember
  for (const [bi, bz, br] of [[1, zB + 0.045 * S, L.rBreech * 1.07], [2, -0.045 * S, L.rMid * 1.10], [3, zM - 0.075 * S, L.rMuzzleLip * 1.03]]) {
    const band = makeMesh(`barrel_brass_band_${bi}`, new THREE.TorusGeometry(br, 0.013 * S, 8, lodSeg(20, 12)), matBrass);
    band.position.set(0, 0, bz);
    recoilPivot.add(band);
  }

  const ventBoss = makeMesh('barrel_vent_boss', makeRoundedBox(0.068 * S, 0.028 * S, 0.085 * S, 0.008 * S, 1, 2.5), matBrass);
  ventBoss.position.set(0, L.rBreech * 0.95, zB + 0.15 * S);
  recoilPivot.add(ventBoss);

  const fuseEmber = makeMesh('barrel_fuse_ember', new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
  fuseEmber.position.set(0, L.rBreech * 0.95 + 0.022 * S, zB + 0.15 * S);
  recoilPivot.add(fuseEmber);

  // --- 5. Signature Barnacle Clusters, Draped Kelp & Bioluminescent Pearls ---
  const evalBarrelRadius = (z) => {
    const t = clamp((z - zB) / Math.max(0.001, zM - zB), 0, 1, 0.5);
    return L.rBreech * (1 - t) + L.rMuzzle * t;
  };

  if (barnacleDensity !== 'none') {
    const barrelSites = barnacleDensity === 'heavy'
      ? [
        [zM - 0.14 * S, 0.45, 4, 1.12],
        [zM - 0.24 * S, -0.95, 3, 0.95],
        [zM * 0.36, 0.85, 4, 1.18],
        [zM * 0.22, -0.35, 3, 1.02],
        [-0.14 * S, -1.15, 4, 1.08],
        [zB + 0.22 * S, 0.62, 3, 1.05],
        [zM * 0.58, 2.35, 3, 0.92]
      ]
      : [
        [zM - 0.18 * S, 0.52, 3, 1.05],
        [zM * 0.34, -0.82, 3, 0.95],
        [zB + 0.24 * S, 0.70, 2, 0.92]
      ];

    for (let si = 0; si < barrelSites.length; si++) {
      const [bz, ang, cnt, bSc] = barrelSites[si];
      const br = evalBarrelRadius(bz);
      const nx = Math.sin(ang);
      const ny = Math.cos(ang);
      spawnBarnacleCluster(`barrel_barnacle_${si}`, recoilPivot, [nx * br, ny * br, bz], [nx, ny, 0], cnt, bSc);
    }

    // Cheek & wheel barnacles
    spawnBarnacleCluster('cheek_barnacle_l', turretYawPivot, [L.cheekX + L.cheekThick * 0.5, L.bedTopY + 0.24 * S, 0.24 * S], [1, 0.2, 0.1], barnacleDensity === 'heavy' ? 4 : 2, 1.0);
    spawnBarnacleCluster('cheek_barnacle_r', turretYawPivot, [-(L.cheekX + L.cheekThick * 0.5), L.bedTopY + 0.16 * S, -0.18 * S], [-1, 0.15, -0.1], barnacleDensity === 'heavy' ? 3 : 2, 0.95);

    if (barnacleDensity === 'heavy') {
      // Draped wet kelp ribbons hanging from barrel shoulder & muzzle
      const kelpA = makeTaperedTube([
        [0.04 * S, evalBarrelRadius(zM * 0.42) + 0.008 * S, zM * 0.42],
        [evalBarrelRadius(zM * 0.44) + 0.015 * S, 0.06 * S, zM * 0.44],
        [evalBarrelRadius(zM * 0.44) + 0.04 * S, -0.14 * S, zM * 0.42],
        [evalBarrelRadius(zM * 0.44) + 0.02 * S, -0.32 * S, zM * 0.38]
      ], [0.022 * S, 0.032 * S, 0.026 * S, 0.010 * S], lodSeg(14, 8), lodSeg(6, 5), {
        profile: 'ribbon', aspect: 0.28
      });
      recoilPivot.add(markNamedPart(makeMesh('barrel_kelp_drape_l', kelpA, matKelp)));
      kelpA.dispose();

      const kelpB = makeTaperedTube([
        [-0.03 * S, evalBarrelRadius(zM - 0.16 * S) + 0.008 * S, zM - 0.16 * S],
        [-(evalBarrelRadius(zM - 0.16 * S) + 0.014 * S), 0.04 * S, zM - 0.14 * S],
        [-(evalBarrelRadius(zM - 0.16 * S) + 0.035 * S), -0.18 * S, zM - 0.16 * S],
        [-(evalBarrelRadius(zM - 0.16 * S) + 0.018 * S), -0.34 * S, zM - 0.19 * S]
      ], [0.020 * S, 0.028 * S, 0.022 * S, 0.008 * S], lodSeg(14, 8), lodSeg(6, 5), {
        profile: 'ribbon', aspect: 0.28
      });
      recoilPivot.add(makeMesh('barrel_kelp_drape_r', kelpB, matKelp));
      kelpB.dispose();

      // Subtle Bioluminescent Sea-Pearls nestled inside hero barnacle clusters
      const pearlGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
      for (const [pi, pz, pang] of [[1, zM - 0.14 * S, 0.45], [2, zM * 0.36, 0.85], [3, -0.14 * S, -1.15]]) {
        const br = evalBarrelRadius(pz) + 0.028 * S;
        const pearl = makeMesh(`barnacle_pearl_${pi}`, pearlGeo, matGlow, false);
        pearl.position.set(Math.sin(pang) * br, Math.cos(pang) * br, pz);
        recoilPivot.add(pearl);
      }
      pearlGeo.dispose();
    }
  }

  barnacleGeo.dispose();

  // --- 6. Standard Sockets & Colliders ---
  addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleLen + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });
  addSocket('top_stack', turretYawPivot, [0, L.bedTopY, -L.carriageD * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_cannon_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(barrelMesh, {
    name: 'col_cannon_barrel',
    type: 'capsule',
    parentNode: recoilPivot,
    axis: 'z',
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
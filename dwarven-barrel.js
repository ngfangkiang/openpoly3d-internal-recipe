// Asset: dwarven_barrel | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stout rune-bound dwarven ale keg with forged iron hoops, hinged top hatch, and articulated brass tap spigot.

export const meta = {
  id: 'dwarven_barrel',
  name: 'Dwarven Rune-Bound Ale Barrel',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_tap', 'customizable_colorway'],
  sceneTags: ['dungeon', 'dwarven', 'barrel', 'keg', 'tavern', 'forge', 'rune', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside upper barrel basin for ale foam, ore nuggets, or glowing rune pickups',
    top_stack: 'Top center of hinged lid for stacking tankards, candles, or small dungeon props',
    slot_1: 'Front spigot pour zone for placing a tankard or catching ale pour VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ironforge_oak',
      options: ['ironforge_oak', 'deep_mithril', 'ember_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.74,
      max: 1.18,
      step: 0.04
    },
    hasTapSpigot: {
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
      label: 'Ironforge Oak Keg',
      values: { colorway: 'ironforge_oak', accentColor: '', barrelHeight: 0.94, hasTapSpigot: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mithril Cask',
      values: { colorway: 'deep_mithril', accentColor: '', barrelHeight: 0.74, hasTapSpigot: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Ember Tun',
      values: { colorway: 'ember_bronze', accentColor: '', barrelHeight: 1.18, hasTapSpigot: true, openAmount: 0.5, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Runeforged Night Keg',
      values: { colorway: 'deep_mithril', accentColor: '#00E5FF', barrelHeight: 0.98, hasTapSpigot: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Sealed Storage Cask',
      values: { colorway: 'ember_bronze', accentColor: '#FF9E2C', barrelHeight: 1.10, hasTapSpigot: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'dwarven_ale_tankard',
    'dwarven_forge_anvil',
    'runic_dungeon_brazier',
    'ironbound_ore_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ironforge_oak', 'deep_mithril', 'ember_bronze'], 'ironforge_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.74, 1.18, 0.94);
  const hasTapSpigot = options.hasTapSpigot !== undefined ? Boolean(options.hasTapSpigot) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hasTapSpigot, openAmount, nightMode, scale: scaleVal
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
    ironforge_oak: { wood: '#7D4E2B', woodDark: '#56331B', iron: '#3A414A', brass: '#D4A24C', ale: '#D9821E', rune: '#FF9E2C' },
    deep_mithril:  { wood: '#574336', woodDark: '#3A2C24', iron: '#5B6778', brass: '#B8C4D0', ale: '#48A9C5', rune: '#00E5FF' },
    ember_bronze:  { wood: '#6A3820', woodDark: '#472312', iron: '#433834', brass: '#C98A42', ale: '#E06D1F', rune: '#FF5A36' }
  };
  const pal = PALETTES[colorway] || PALETTES.ironforge_oak;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const footH = 0.044 * S;
  const bodyH = barrelHeight * S;
  const rBot = 0.285 * S;
  const rTop = 0.275 * S;
  const rBelly = 0.348 * S;
  const wallThick = 0.036 * S;
  const cavityFloorY = bodyH - 0.135 * S;
  const hoopH = 0.068 * S;
  const hoopThick = 0.015 * S;
  const lidThick = 0.044 * S;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -rTop;
  const tapU = 0.27;

  const L = strictLayout({
    S, footH, bodyH, rBot, rTop, rBelly, wallThick, cavityFloorY,
    hoopH, hoopThick, lidThick, lidHingeY, lidHingeZ, tapU
  });

  const evalBarrelR = (u) => {
    const t = Math.max(0, Math.min(1, u));
    const baseR = L.rBot * (1 - t) + L.rTop * t;
    const bulge = L.rBelly - (L.rBot + L.rTop) * 0.5;
    return baseR + bulge * Math.sin(Math.PI * t);
  };

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood,
    roughness: Math.max(0.72, roleProfile.roughnessLadder.fabricOrWood || 0.76),
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matAle = makeMat('mat_barrel_ale', 'glass_clear', {
    color: pal.ale,
    roughness: 0.14,
    metalness: 0.08,
    emissive: pal.ale,
    emissiveIntensity: nightMode ? 0.32 : 0.08,
    dayEmissive: pal.ale,
    dayEmissiveIntensity: 0.08,
    nightEmissive: pal.ale,
    nightEmissiveIntensity: 0.32
  });
  const matRune = makeMat('mat_barrel_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ironforge_oak;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_ale) {
      matByName.mat_barrel_ale.color.set(p.ale);
      setDayEmissive(matByName.mat_barrel_ale, p.ale, 0.08);
      setNightEmissive(matByName.mat_barrel_ale, p.ale, 0.32);
    }
    if (matByName.mat_barrel_rune) {
      matByName.mat_barrel_rune.color.set(rCol);
      setDayEmissive(matByName.mat_barrel_rune, rCol, 0.18);
      setNightEmissive(matByName.mat_barrel_rune, rCol, 1.35);
    }
  });

  // 1. Primary Sculpted Barrel Body (Watertight Hollow-Top Chime Lathe)
  const barrelPts = [[0, 0]];
  const staveSteps = 12;
  for (let i = 0; i <= staveSteps; i++) {
    const u = i / staveSteps;
    barrelPts.push([evalBarrelR(u), u * L.bodyH]);
  }
  const rInnerTop = L.rTop - L.wallThick;
  barrelPts.push([rInnerTop, L.bodyH]);
  barrelPts.push([rInnerTop * 0.96, L.cavityFloorY]);
  barrelPts.push([0, L.cavityFloorY]);

  const bodyGeo = makeLatheProfile(barrelPts, 16, null, 28);
  const bodyMesh = markNamedPart(makeMesh('barrel_body', bodyGeo, matWood));
  bodyMesh.position.set(0, L.footH, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Inner Golden Ale Pool inside Hollow Basin
  const alePts = [
    [0, 0],
    [rInnerTop * 0.93, 0],
    [rInnerTop * 0.95, 0.022 * S],
    [rInnerTop * 0.88, 0.032 * S],
    [0, 0.028 * S]
  ];
  const aleGeo = makeLatheProfile(alePts, 16);
  const aleMesh = markNamedPart(makeMesh('barrel_ale_pool', aleGeo, matAle));
  aleMesh.position.set(0, L.footH + L.cavityFloorY + 0.008 * S, 0);
  animGroup.add(aleMesh);
  aleGeo.dispose();

  // 2. Four Forged-Iron Dwarven Claw Feet
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.024 * S, 0.125 * S, 0.014 * S, 1, 2.8, 0.84));
  for (const [fIdx, angDeg] of [45, 135, 225, 315].entries()) {
    const ang = (angDeg * Math.PI) / 180;
    const rFoot = L.rBot - 0.032 * S;
    const foot = makeMesh(`barrel_foot_${fIdx + 1}`, footGeo, matIron);
    foot.position.set(Math.sin(ang) * rFoot, (L.footH + 0.024 * S) * 0.5, Math.cos(ang) * rFoot);
    foot.rotation.y = ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 3. Four Heavy Chamfered Forged-Iron Hoops & 1.5x Domed Brass Rivets
  const hoopFracs = [0.09, 0.36, 0.64, 0.91];
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const [hIdx, uHoop] of hoopFracs.entries()) {
    const y0 = Math.max(0.008 * S, uHoop * L.bodyH - L.hoopH * 0.5);
    const y1 = Math.min(L.bodyH - 0.008 * S, uHoop * L.bodyH + L.hoopH * 0.5);
    const rIn0 = evalBarrelR(y0 / L.bodyH) - 0.008 * S;
    const rIn1 = evalBarrelR(y1 / L.bodyH) - 0.008 * S;
    const rOut0 = evalBarrelR(y0 / L.bodyH) + L.hoopThick;
    const rOut1 = evalBarrelR(y1 / L.bodyH) + L.hoopThick;
    const rMid = (rOut0 + rOut1) * 0.5 + 0.004 * S;
    const bev = L.hoopH * 0.2;
    const hoopPts = [
      [rIn0, y0],
      [rOut0 - 0.004 * S, y0],
      [rOut0, y0 + bev],
      [rMid, (y0 + y1) * 0.5],
      [rOut1, y1 - bev],
      [rOut1 - 0.004 * S, y1],
      [rIn1, y1],
      [rIn0, y0]
    ];
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoopPts, 16, null, 32));
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${hIdx + 1}`, hoopGeo, matIron));
    hoopMesh.position.set(0, L.footH, 0);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rRiv = evalBarrelR(uHoop) + L.hoopThick + 0.003 * S;
    const yRiv = L.footH + uHoop * L.bodyH;
    for (let rIdx = 0; rIdx < 8; rIdx++) {
      const a = (rIdx * Math.PI * 2) / 8 + Math.PI / 8;
      const riv = makeMesh(`barrel_rivet_${hIdx + 1}_${rIdx + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.sin(a) * rRiv, yRiv, Math.cos(a) * rRiv);
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  // 4. Dwarven Vertical Armor Straps (±X sides & -Z rear) + Side Carry Rings
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.bodyH * 0.56, 0.026 * S, 0.008 * S, 1, 2.8));
  const bossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const ringMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const carryRingGeo = new THREE.TorusGeometry(0.054 * S, 0.012 * S, 8, 14);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const rMidSide = evalBarrelR(0.5);
    const strap = makeMesh(`barrel_side_strap_${sideTag}`, strapGeo, matBrass);
    strap.position.set(sx * (rMidSide + 0.008 * S), L.footH + L.bodyH * 0.5, 0);
    strap.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    animGroup.add(strap);

    const mount = makeMesh(`barrel_ring_mount_${sideTag}`, ringMountGeo, matIron);
    mount.position.set(sx * (rMidSide + 0.016 * S), L.footH + L.bodyH * 0.58, 0);
    animGroup.add(mount);

    const ring = markNamedPart(makeMesh(`barrel_carry_ring_${sideTag}`, carryRingGeo, matIron));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.x = 0.16;
    ring.position.set(sx * (rMidSide + 0.036 * S), L.footH + L.bodyH * 0.52, 0);
    animGroup.add(ring);

    const sideRune = makeMesh(`barrel_side_rune_${sideTag}`, bossGeo, matRune, false);
    sideRune.position.set(sx * (rMidSide + 0.022 * S), L.footH + L.bodyH * 0.38, 0);
    sideRune.scale.set(0.55, 1.0, 1.0);
    animGroup.add(sideRune);
  }

  // Rear Armor Spine & Forged Clasp (-Z back_34 polish)
  const rearStrap = makeMesh('barrel_rear_strap', strapGeo, matIron);
  rearStrap.position.set(0, L.footH + L.bodyH * 0.5, -(evalBarrelR(0.5) + 0.008 * S));
  animGroup.add(rearStrap);

  const rearBuckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.058 * S], [0.068 * S, 0.058 * S], [0.054 * S, -0.058 * S], [-0.054 * S, -0.058 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const rearBuckle = markNamedPart(makeMesh('barrel_rear_buckle', rearBuckleGeo, matBrass));
  rearBuckle.position.set(0, L.footH + L.bodyH * 0.5, -(evalBarrelR(0.5) + 0.020 * S));
  animGroup.add(rearBuckle);

  const rearRune = makeMesh('barrel_rear_rune', bossGeo, matRune, false);
  rearRune.position.set(0, L.footH + L.bodyH * 0.5, -(evalBarrelR(0.5) + 0.032 * S));
  rearRune.scale.set(1.0, 1.0, 0.55);
  animGroup.add(rearRune);

  strapGeo.dispose(); ringMountGeo.dispose(); carryRingGeo.dispose(); rearBuckleGeo.dispose();

  // 5. Front Hero Dwarven Clan Shield Plaque & Circular Rune Crest Decal (+Z)
  const uCrest = 0.64;
  const yCrest = L.footH + L.bodyH * uCrest;
  const zCrest = evalBarrelR(uCrest);
  const crestPts = [
    [-0.088 * S, 0.078 * S],
    [0.088 * S, 0.078 * S],
    [0.098 * S, 0.012 * S],
    [0.064 * S, -0.076 * S],
    [0, -0.104 * S],
    [-0.064 * S, -0.076 * S],
    [-0.098 * S, 0.012 * S]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.026 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const crestMesh = markNamedPart(makeMesh('barrel_front_crest_plate', crestGeo, matBrass));
  crestMesh.position.set(0, yCrest, zCrest + 0.006 * S);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const matClanDecal = makeCanvasDecal('mat_dwarven_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B44D';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h * 0.66);
    ctx2d.lineTo(w * 0.50, h * 0.24);
    ctx2d.lineTo(w * 0.70, h * 0.66);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#E5B44D';
    ctx2d.fillRect(w * 0.34, h * 0.54, w * 0.32, h * 0.10);
    ctx2d.fillStyle = '#FFF0C2';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('KHZ', w * 0.5, h * 0.82, w * 0.56);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.28 });

  mountSurfaceDecal('barrel_clan_crest_decal', crestMesh, matClanDecal, [0.132 * S, 0.132 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const frontRune = makeMesh('barrel_front_rune_gem', bossGeo, matRune, false);
  frontRune.position.set(0, yCrest - 0.076 * S, zCrest + 0.028 * S);
  frontRune.scale.set(0.72, 0.72, 0.55);
  animGroup.add(frontRune);

  // 6. Hinged Dwarven Top Hatch Lid (lid_pivot at upper-rear rim)
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.048 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`barrel_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matIron);
    knuckle.position.set(sx * 0.088 * S, L.lidHingeY - 0.010 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const rLid = L.rTop + 0.010 * S;
  const lidPts = [
    [0, -0.014 * S],
    [rInnerTop * 0.94, -0.014 * S],
    [rInnerTop * 0.94, 0],
    [rLid, 0],
    [rLid, L.lidThick * 0.65],
    [rLid - 0.018 * S, L.lidThick],
    [0, L.lidThick]
  ];
  const lidGeo = makeLatheProfile(lidPts, 16, null, 28);
  const lidMesh = markNamedPart(makeMesh('barrel_lid', lidGeo, matWoodDark));
  lidMesh.position.set(0, 0, L.rTop);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(rLid * 1.88, 0.018 * S, 0.054 * S, 0.006 * S, 1, 2.8));
  const lidBandX = makeMesh('barrel_lid_band_x', lidBandGeo, matIron);
  lidBandX.position.set(0, L.lidThick + 0.006 * S, L.rTop);
  lidOffset.add(lidBandX);

  const lidBandZ = makeMesh('barrel_lid_band_z', lidBandGeo, matIron);
  lidBandZ.position.set(0, L.lidThick + 0.010 * S, L.rTop);
  lidBandZ.rotation.y = Math.PI * 0.5;
  lidOffset.add(lidBandZ);
  lidBandGeo.dispose();

  const lidCenterCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.062 * S, 0.018 * S], [0.044 * S, 0.026 * S], [0, 0.026 * S]
  ], 8, null, 25));
  const lidCenterCap = makeMesh('barrel_lid_center_cap', lidCenterCapGeo, matBrass);
  lidCenterCap.position.set(0, L.lidThick + 0.012 * S, L.rTop);
  lidOffset.add(lidCenterCap);
  lidCenterCapGeo.dispose();

  const lidRune = makeMesh('barrel_lid_rune', bossGeo, matRune, false);
  lidRune.position.set(0, L.lidThick + 0.040 * S, L.rTop);
  lidRune.scale.set(0.85, 0.55, 0.85);
  lidOffset.add(lidRune);

  const lidPullGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 12);
  const lidPull = markNamedPart(makeMesh('barrel_lid_pull_ring', lidPullGeo, matBrass));
  lidPull.position.set(0, L.lidThick + 0.016 * S, L.rTop * 2 - 0.042 * S);
  lidPull.rotation.x = Math.PI * 0.35;
  lidOffset.add(lidPull);
  lidPullGeo.dispose();
  bossGeo.dispose();

  // 7. Optional Articulated Dwarven Brass Tap Spigot (structure knob)
  const yTap = L.footH + L.bodyH * L.tapU;
  const zTap = evalBarrelR(L.tapU);
  if (hasTapSpigot) {
    const escPts = [
      [-0.048 * S, 0.056 * S], [0.048 * S, 0.056 * S],
      [0.058 * S, 0], [0.048 * S, -0.056 * S],
      [-0.048 * S, -0.056 * S], [-0.058 * S, 0]
    ];
    const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(escPts, 0.022 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const escMesh = markNamedPart(makeMesh('tap_escutcheon', escGeo, matIron));
    escMesh.position.set(0, yTap, zTap + 0.005 * S);
    animGroup.add(escMesh);
    escGeo.dispose();

    const nozzlePts = [
      [0, -0.024 * S],
      [0.034 * S, -0.024 * S],
      [0.032 * S, 0.028 * S],
      [0.024 * S, 0.056 * S],
      [0.026 * S, 0.095 * S],
      [0.019 * S, 0.132 * S],
      [0, 0.132 * S]
    ];
    const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile(nozzlePts, 10, null, 28));
    const nozzleMesh = markNamedPart(makeMesh('tap_spigot_body', nozzleGeo, matBrass));
    nozzleMesh.position.set(0, yTap, zTap + 0.008 * S);
    nozzleMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(nozzleMesh);
    nozzleGeo.dispose();

    const spoutPts = [
      [0, 0], [0.015 * S, 0], [0.019 * S, 0.038 * S], [0.016 * S, 0.056 * S], [0, 0.056 * S]
    ];
    const spoutGeo = makeLatheProfile(spoutPts, 10, null, 28);
    const spoutMesh = makeMesh('tap_pour_spout', spoutGeo, matBrass);
    spoutMesh.position.set(0, yTap - 0.050 * S, zTap + 0.122 * S);
    animGroup.add(spoutMesh);
    spoutGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, yTap + 0.024 * S, zTap + 0.088 * S], {
      role: 'tap_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-40, 40] },
      defaultOpenRatio: openAmount
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 0.52, 0, 0] });

    const stemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.054 * S, 0.016 * S, 0.004 * S, 1, 2.6));
    const stemMesh = makeMesh('tap_lever_stem', stemGeo, matIron);
    stemMesh.position.set(0, 0.022 * S, 0);
    leverOffset.add(stemMesh);
    stemGeo.dispose();

    const tBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.020 * S, 0.020 * S, 0.006 * S, 1, 2.6));
    const tBarMesh = markNamedPart(makeMesh('tap_lever_handle', tBarGeo, matBrass));
    tBarMesh.position.set(0, 0.052 * S, 0);
    leverOffset.add(tBarMesh);
    tBarGeo.dispose();
  } else {
    // Sealed oak bung plug when tap spigot is omitted
    const bungGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.016 * S], [0.032 * S, -0.016 * S], [0.036 * S, 0.018 * S], [0.028 * S, 0.024 * S], [0, 0.024 * S]
    ], 10, null, 28));
    const bungMesh = markNamedPart(makeMesh('barrel_sealed_bung', bungGeo, matWoodDark));
    bungMesh.position.set(0, yTap, zTap + 0.004 * S);
    bungMesh.rotation.x = Math.PI * 0.5;
    bungMesh.rotation.z = (rand() - 0.5) * 0.08;
    animGroup.add(bungMesh);
    bungGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.cavityFloorY + 0.042 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.028 * S, L.rTop], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, Math.max(0.02 * S, yTap - 0.14 * S), zTap + 0.135 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_barrel_body',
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
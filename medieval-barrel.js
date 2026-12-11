// Asset: medieval_barrel | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'medieval_barrel',
  name: 'Medieval Oak Barrel',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['medieval', 'barrel', 'tavern', 'dungeon', 'keg', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow barrel cavity for stowed loot, brew VFX, or pickup drops',
    top_stack: 'Top center of the hinged lid for stacking tankards, candles, or small crates',
    slot_1: 'Front tap pour point below the brass spigot for mugs or liquid stream VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tavern_oak',
      options: ['tavern_oak', 'aged_cellar', 'royal_mead']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.75,
      max: 1.20,
      step: 0.05
    },
    hoopCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 2
    },
    hasSpigot: {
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
      label: 'Tavern Oak Barrel',
      values: { colorway: 'tavern_oak', accentColor: '', barrelHeight: 0.96, hoopCount: 4, hasSpigot: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Cellar Keg',
      values: { colorway: 'aged_cellar', accentColor: '', barrelHeight: 0.75, hoopCount: 2, hasSpigot: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Royal Tun',
      values: { colorway: 'royal_mead', accentColor: '', barrelHeight: 1.20, hoopCount: 6, hasSpigot: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Brew Cask',
      values: { colorway: 'aged_cellar', accentColor: '#FF9E2C', barrelHeight: 1.00, hoopCount: 4, hasSpigot: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Dry-Goods Cask',
      values: { colorway: 'royal_mead', accentColor: '#00E5FF', barrelHeight: 1.15, hoopCount: 4, hasSpigot: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'tavern_ale_mug',
    'wooden_dungeon_crate',
    'iron_wall_sconce',
    'wine_bottle_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tavern_oak', 'aged_cellar', 'royal_mead'], 'tavern_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.75, 1.20, 0.96);
  const rawHoopCount = clampInt(options.hoopCount, 2, 6, 4);
  const hoopCount = rawHoopCount <= 2 ? 2 : rawHoopCount >= 6 ? 6 : 4;
  const hasSpigot = options.hasSpigot !== undefined ? Boolean(options.hasSpigot) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hoopCount, hasSpigot, openAmount, nightMode, scale: scaleVal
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
    tavern_oak:  { wood: '#9C6B3F', darkWood: '#714A2A', iron: '#3A414A', brass: '#D4A24C', cork: '#C9A474', brew: '#FF9E2C' },
    aged_cellar: { wood: '#6E4E34', darkWood: '#4C3523', iron: '#2F353F', brass: '#B68F4A', cork: '#A78B63', brew: '#00E5FF' },
    royal_mead:  { wood: '#844E2D', darkWood: '#5A321C', iron: '#433D3C', brass: '#E6B84C', cork: '#D7B684', brew: '#FFCA3A' }
  };
  const pal = PALETTES[colorway] || PALETTES.tavern_oak;
  const brewHex = resolveHex(accentColor, pal.brew);

  const S = scaleVal;
  const h = barrelHeight * S;
  const rEnd = 0.275 * S;
  const rBelly = 0.355 * S;
  const wallThick = 0.036 * S;
  const cavityDepth = Math.min(0.28 * S, h * 0.38);
  const lidThick = 0.030 * S;
  const rLid = rEnd - 0.010 * S;
  const lidHingeY = h + 0.006 * S;
  const lidHingeZ = -(rEnd - 0.012 * S);
  const spigotU = 0.24;
  const spigotY = h * spigotU;
  const rSpigot = rEnd + (rBelly - rEnd) * Math.sin(Math.PI * spigotU);
  const L = strictLayout({
    S, h, rEnd, rBelly, wallThick, cavityDepth, lidThick, rLid,
    lidHingeY, lidHingeZ, spigotU, spigotY, rSpigot
  });

  const evalBarrelR = (u) => L.rEnd + (L.rBelly - L.rEnd) * Math.sin(Math.PI * u);
  const smoothFactor = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_barrel_stave_dark', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_barrel_cork', 'secondary_trim', {
    color: pal.cork, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cork'
  });
  const matBrew = makeMat('mat_barrel_brew', 'emissive_core', {
    color: brewHex, roughness: 0.14, metalness: 0.12,
    emissive: brewHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: brewHex, dayEmissiveIntensity: 0.16,
    nightEmissive: brewHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tavern_oak;
    const bHex = rHex(applied.accentColor, p.brew);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_stave_dark) matByName.mat_barrel_stave_dark.color.set(p.darkWood);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_cork) matByName.mat_barrel_cork.color.set(p.cork);
    if (matByName.mat_barrel_brew) {
      matByName.mat_barrel_brew.color.set(bHex);
      setDayEmissive(matByName.mat_barrel_brew, bHex, 0.16);
      setNightEmissive(matByName.mat_barrel_brew, bHex, 1.35);
    }
  });

  const bodyPts = [[0, 0], [L.rEnd * 0.96, 0]];
  const bodySteps = 8;
  for (let i = 0; i <= bodySteps; i++) {
    const u = i / bodySteps;
    bodyPts.push([evalBarrelR(u), u * L.h]);
  }
  bodyPts.push(
    [L.rEnd - L.wallThick * 0.45, L.h + 0.004 * S],
    [L.rEnd - L.wallThick, L.h - 0.008 * S],
    [L.rEnd - L.wallThick * 0.92, L.h - L.cavityDepth],
    [0, L.h - L.cavityDepth]
  );
  const bodyGeo = makeLatheProfile(bodyPts, lodSeg(20, 12), null, 38);
  const bodyMesh = markNamedPart(makeMesh('barrel_body', bodyGeo, matWood));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const staveCount = 12;
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2 + Math.PI / staveCount;
    const pts = [];
    const staveSteps = 6;
    for (let j = 0; j <= staveSteps; j++) {
      const u = 0.03 + (j / staveSteps) * 0.94;
      const rSurf = evalBarrelR(u) + 0.002 * S;
      pts.push([Math.sin(ang) * rSurf, u * L.h, Math.cos(ang) * rSurf]);
    }
    const staveGeo = makeTaperedTube(pts, 0.011 * S, lodSeg(7, 5), 4, {
      profile: 'd_trim',
      aspect: 0.45,
      normalHint: [Math.sin(ang), 0, Math.cos(ang)]
    });
    const staveMat = i % 2 === 0 ? matDarkWood : matWood;
    const staveMesh = makeMesh(`barrel_stave_${i + 1}`, staveGeo, staveMat);
    staveMesh.rotation.y = (rand() - 0.5) * 0.015;
    animGroup.add(staveMesh);
    staveGeo.dispose();
  }

  const hoopUList = hoopCount === 2
    ? [0.15, 0.85]
    : hoopCount === 6
      ? [0.09, 0.24, 0.39, 0.61, 0.76, 0.91]
      : [0.12, 0.34, 0.66, 0.88];
  const hoopHalfH = 0.025 * S;
  const rRivet = 0.0105 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const [idx, u] of hoopUList.entries()) {
    const yC = u * L.h;
    const uBot = Math.max(0.02, u - hoopHalfH / L.h);
    const uTop = Math.min(0.98, u + hoopHalfH / L.h);
    const rBot = evalBarrelR(uBot);
    const rTop = evalBarrelR(uTop);
    const rMid = evalBarrelR(u);
    const hoopPts = [
      [rBot - 0.006 * S, yC - hoopHalfH],
      [rBot + 0.009 * S, yC - hoopHalfH * 0.86],
      [rMid + 0.013 * S, yC],
      [rTop + 0.009 * S, yC + hoopHalfH * 0.86],
      [rTop - 0.006 * S, yC + hoopHalfH],
      [rBot - 0.006 * S, yC - hoopHalfH]
    ];
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoopPts, lodSeg(20, 12), null, 34));
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${idx + 1}`, hoopGeo, matIron));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rivetAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    for (const [rIdx, rAng] of rivetAngles.entries()) {
      const rPos = rMid + 0.012 * S;
      const rivet = makeMesh(`barrel_rivet_${idx + 1}_${rIdx + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.sin(rAng) * rPos, yC, Math.cos(rAng) * rPos);
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.085 * S, 0.068 * S, 0.007 * S, 1, smoothFactor));
  const handleRingGeo = new THREE.TorusGeometry(0.048 * S, 0.010 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const rSide = evalBarrelR(0.52);
    const tag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`barrel_handle_plate_${tag}`, handlePlateGeo, matIron);
    plate.position.set(sx * (rSide + 0.004 * S), L.h * 0.52, 0);
    animGroup.add(plate);

    const ring = markNamedPart(makeMesh(`barrel_handle_${tag}`, handleRingGeo, matIron));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.14;
    ring.position.set(sx * (rSide + 0.020 * S), L.h * 0.495, 0);
    animGroup.add(ring);
  }
  handlePlateGeo.dispose();
  handleRingGeo.dispose();

  const hingeBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.088 * S, 0.018 * S, 0.006 * S, 1, smoothFactor));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.048 * S, 8);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * 0.115 * S;
    const hBack = makeMesh(`barrel_hinge_back_${tag}`, hingeBackGeo, matIron);
    hBack.position.set(hx, L.h - 0.048 * S, -(L.rEnd + 0.004 * S));
    animGroup.add(hBack);

    const knuckle = makeMesh(`barrel_hinge_knuckle_${tag}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  hingeBackGeo.dispose();
  hingeKnuckleGeo.dispose();

  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.046 * S, 0.042 * S], [0.046 * S, 0.042 * S], [0.036 * S, -0.048 * S], [0, -0.068 * S], [-0.036 * S, -0.048 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('barrel_clasp_plate', claspPlateGeo, matBrass));
  claspPlate.position.set(0, L.h - 0.046 * S, L.rEnd + 0.006 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const runeGem = markNamedPart(makeMesh('barrel_clasp_gem', runeGemGeo, matBrew, false));
  runeGem.position.set(0, L.h - 0.046 * S, L.rEnd + 0.022 * S);
  animGroup.add(runeGem);
  runeGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_barrel_crest_decal', (ctx2d, w, hDec) => {
    ctx2d.fillStyle = '#3B2312';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, hDec * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#8F6229';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, hDec * 0.5, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F2C14E';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.38, hDec * 0.28);
    ctx2d.lineTo(w * 0.62, hDec * 0.28);
    ctx2d.lineTo(w * 0.57, hDec * 0.50);
    ctx2d.lineTo(w * 0.43, hDec * 0.50);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillRect(w * 0.47, hDec * 0.50, w * 0.06, hDec * 0.11);
    ctx2d.fillRect(w * 0.39, hDec * 0.60, w * 0.22, hDec * 0.05);

    ctx2d.fillStyle = '#FFF3D1';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RESERVE', w * 0.5, hDec * 0.76, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.44, metalness: 0.18 });
  mountSurfaceDecal('barrel_front_crest', bodyMesh, matCrestDecal, [0.17 * S, 0.17 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const brewY = L.h - L.cavityDepth * 0.42;
  const rBrew = L.rEnd - L.wallThick - 0.004 * S;
  const brewPts = [
    [0, brewY - 0.018 * S],
    [rBrew, brewY - 0.018 * S],
    [rBrew, brewY + 0.004 * S],
    [rBrew * 0.68, brewY + 0.009 * S],
    [rBrew * 0.34, brewY + 0.004 * S],
    [0, brewY + 0.008 * S]
  ];
  const brewGeo = makeLatheProfile(brewPts, lodSeg(16, 10), null, 45);
  const brewMesh = markNamedPart(makeMesh('barrel_brew_surface', brewGeo, matBrew, false));
  animGroup.add(brewMesh);
  brewGeo.dispose();

  const innerBungGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.028 * S, 0.044 * S], [0, 0.044 * S]
  ], 10);
  const innerBung = makeMesh('barrel_interior_bung', innerBungGeo, matCork);
  innerBung.position.set(0.08 * S, brewY + 0.002 * S, 0.04 * S);
  innerBung.rotation.set(0.24, 0.6, -0.32);
  animGroup.add(innerBung);
  innerBungGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidGeo = makeLatheProfile([
    [0, 0],
    [L.rLid * 0.94, 0],
    [L.rLid, L.lidThick * 0.35],
    [L.rLid, L.lidThick * 0.78],
    [L.rLid * 0.95, L.lidThick],
    [0, L.lidThick]
  ], lodSeg(20, 12), null, 36);
  const lidMesh = markNamedPart(makeMesh('barrel_lid', lidGeo, matWood));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.016 * S, L.rLid * 1.62, 0.005 * S, 1, smoothFactor));
  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, L.rLid * 1.72, 0.004 * S, 1, smoothFactor));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const batten = makeMesh(`barrel_lid_batten_${tag}`, battenGeo, matDarkWood);
    batten.position.set(sx * 0.115 * S, L.lidThick + 0.004 * S, lidCenterZ);
    lidOffset.add(batten);

    const strap = makeMesh(`barrel_lid_strap_${tag}`, lidStrapGeo, matIron);
    strap.position.set(sx * 0.115 * S, L.lidThick + 0.013 * S, lidCenterZ - 0.018 * S);
    lidOffset.add(strap);
  }
  battenGeo.dispose();
  lidStrapGeo.dispose();

  const lidBungGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.016 * S], [0.030 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const lidBung = markNamedPart(makeMesh('barrel_lid_bung', lidBungGeo, matCork));
  lidBung.position.set(-0.02 * S, L.lidThick - 0.002 * S, lidCenterZ - 0.03 * S);
  lidOffset.add(lidBung);
  lidBungGeo.dispose();

  const lidRingGeo = new THREE.TorusGeometry(0.034 * S, 0.008 * S, 8, 12);
  const lidRing = makeMesh('barrel_lid_pull_ring', lidRingGeo, matBrass);
  lidRing.rotation.x = Math.PI * 0.38;
  lidRing.position.set(0, L.lidThick + 0.016 * S, lidCenterZ + L.rLid * 0.66);
  lidOffset.add(lidRing);
  lidRingGeo.dispose();

  if (hasSpigot) {
    const escutcheonGeo = makeLatheProfile([
      [0, 0], [0.046 * S, 0], [0.044 * S, 0.014 * S], [0.028 * S, 0.022 * S], [0, 0.022 * S]
    ], 12);
    escutcheonGeo.rotateX(Math.PI * 0.5);
    const escutcheon = markNamedPart(makeMesh('spigot_plate', escutcheonGeo, matBrass));
    escutcheon.position.set(0, L.spigotY, L.rSpigot - 0.008 * S);
    animGroup.add(escutcheon);
    escutcheonGeo.dispose();

    const pipeGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.020 * S, 0.045 * S], [0.024 * S, 0.072 * S],
      [0.018 * S, 0.105 * S], [0.014 * S, 0.118 * S], [0, 0.118 * S]
    ], 12);
    pipeGeo.rotateX(Math.PI * 0.5);
    const pipeMesh = markNamedPart(makeMesh('spigot_pipe', pipeGeo, matBrass));
    pipeMesh.position.set(0, L.spigotY, L.rSpigot - 0.004 * S);
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const nozzleGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0], [0.014 * S, 0.034 * S], [0.018 * S, 0.048 * S], [0, 0.048 * S]
    ], 10);
    const nozzleMesh = makeMesh('spigot_nozzle', nozzleGeo, matBrass);
    nozzleMesh.position.set(0, L.spigotY - 0.044 * S, L.rSpigot + 0.098 * S);
    animGroup.add(nozzleMesh);
    nozzleGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.spigotY + 0.024 * S, L.rSpigot + 0.068 * S], {
      role: 'spigot_valve',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-90, 90] }
    }));
    const stemGeo = new THREE.CylinderGeometry(0.009 * S, 0.011 * S, 0.036 * S, 8);
    const stemMesh = makeMesh('spigot_valve_stem', stemGeo, matBrass);
    stemMesh.position.set(0, 0.012 * S, 0);
    leverPivot.add(stemMesh);
    stemGeo.dispose();

    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.016 * S, 0.016 * S, 0.006 * S, 1, smoothFactor));
    const handleMesh = markNamedPart(makeMesh('spigot_valve_handle', handleGeo, matIron));
    handleMesh.position.set(0, 0.030 * S, 0);
    leverPivot.add(handleMesh);
    handleGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.h - L.cavityDepth * 0.35, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.022 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.spigotY - 0.055 * S, L.rSpigot + 0.098 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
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
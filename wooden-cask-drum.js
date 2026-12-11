// Asset: wooden_cask_drum | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Coopered oak cask drum with hollow top cavity, hinged lid, forged hoops, brass spigot lever & cork bung.
// Rig: hinge_mechanism (lid_pivot, lever_pivot) | Sockets: interior_socket, top_stack, spigot_port

export const meta = {
  id: 'wooden_cask_drum',
  name: 'Wooden Cask Drum',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'tavern', 'barrel', 'cask', 'drum', 'wood', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside upper cask cavity for stored loot, brew glow, or small pickups',
    top_stack: 'Top center of hinged cask lid for stacking mugs, candles, or small props',
    spigot_port: 'Front brass tap nozzle for pour VFX or pipe connections'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'dark_cellar', 'gilded_mead']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caskHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.22,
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
    hasSpigotAndBung: {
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
      label: 'Aged Oak Tavern Cask',
      values: { colorway: 'aged_oak', accentColor: '', caskHeight: 0.94, hoopCount: 4, hasSpigotAndBung: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Small Storage Keg',
      values: { colorway: 'dark_cellar', accentColor: '', caskHeight: 0.72, hoopCount: 2, hasSpigotAndBung: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Mead Tun',
      values: { colorway: 'gilded_mead', accentColor: '', caskHeight: 1.22, hoopCount: 6, hasSpigotAndBung: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Brew Cask',
      values: { colorway: 'dark_cellar', accentColor: '#00E5FF', caskHeight: 0.96, hoopCount: 4, hasSpigotAndBung: true, openAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Reinforced Powder Drum',
      values: { colorway: 'aged_oak', accentColor: '#FF9E2C', caskHeight: 0.88, hoopCount: 6, hasSpigotAndBung: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_dungeon_crate',
    'tavern_oak_mug',
    'ironbound_wine_rack',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'dark_cellar', 'gilded_mead'], 'aged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caskHeight = clamp(options.caskHeight, 0.72, 1.22, 0.94);
  const rawHoops = clampInt(options.hoopCount, 2, 6, 4);
  const hoopCount = rawHoops <= 2 ? 2 : rawHoops >= 6 ? 6 : 4;
  const hasSpigotAndBung = options.hasSpigotAndBung !== undefined ? Boolean(options.hasSpigotAndBung) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, caskHeight, hoopCount, hasSpigotAndBung, openAmount, nightMode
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
    aged_oak:    { wood: '#9C6B3F', woodDark: '#734A28', hoop: '#3A414A', brass: '#D4A24C', cork: '#C8A27A', brew: '#FF9E2C' },
    dark_cellar: { wood: '#6B472B', woodDark: '#4D321E', hoop: '#2F3540', brass: '#B89352', cork: '#A98762', brew: '#3FB950' },
    gilded_mead: { wood: '#A87442', woodDark: '#7F522B', hoop: '#5A4A36', brass: '#E6B84C', cork: '#D2AE82', brew: '#FFCA3A' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak;
  const brewHex = resolveHex(accentColor, pal.brew);

  const S = caskHeight / 0.94;
  const caskH = caskHeight;
  const rHead = 0.285 * S;
  const rBelly = 0.355 * S;
  const wallThick = 0.036 * S;
  const cavityDepth = 0.165 * S;
  const lidThick = 0.034 * S;
  const rLid = rHead - 0.006 * S;
  const lidHingeY = caskH + 0.006 * S;
  const lidHingeZ = -(rHead - wallThick * 0.5);
  const tapY = caskH * 0.23;
  const bungY = caskH * 0.50;
  const handleY = caskH * 0.62;
  const L = strictLayout({
    S, caskH, rHead, rBelly, wallThick, cavityDepth, lidThick, rLid,
    lidHingeY, lidHingeZ, tapY, bungY, handleY, hoopCount
  });

  const evalCaskRadius = (t) => {
    const tc = Math.max(0, Math.min(1, t));
    return L.rHead + (L.rBelly - L.rHead) * Math.pow(Math.sin(tc * Math.PI), 0.86);
  };

  const matWood = makeMat('mat_cask_wood', 'wood_natural', {
    color: pal.wood,
    roughness: Math.max(0.70, roleProfile.roughnessLadder.fabricOrWood || 0.74),
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_cask_wood_dark', 'secondary_trim', {
    color: pal.woodDark,
    roughness: 0.79,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matHoop = makeMat('mat_cask_hoop', 'metal_hardware', {
    color: pal.hoop,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_cask_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_cask_cork', 'primary_surface', {
    color: pal.cork,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cork'
  });
  const matBrew = makeMat('mat_cask_brew', 'emissive_core', {
    color: brewHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: brewHex,
    emissiveIntensity: nightMode ? 1.30 : 0.16,
    dayEmissive: brewHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: brewHex,
    nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    const bHex = rHex(applied.accentColor, p.brew);
    if (matByName.mat_cask_wood) matByName.mat_cask_wood.color.set(p.wood);
    if (matByName.mat_cask_wood_dark) matByName.mat_cask_wood_dark.color.set(p.woodDark);
    if (matByName.mat_cask_hoop) matByName.mat_cask_hoop.color.set(p.hoop);
    if (matByName.mat_cask_brass) matByName.mat_cask_brass.color.set(p.brass);
    if (matByName.mat_cask_cork) matByName.mat_cask_cork.color.set(p.cork);
    if (matByName.mat_cask_brew) {
      matByName.mat_cask_brew.color.set(bHex);
      setDayEmissive(matByName.mat_cask_brew, bHex, 0.16);
      setNightEmissive(matByName.mat_cask_brew, bHex, 1.30);
    }
  });

  const caskProfile = [
    [0, 0.014 * S],
    [L.rHead - L.wallThick, 0.014 * S],
    [L.rHead - L.wallThick, 0.0],
    [L.rHead, 0.0]
  ];
  const outerSteps = 10;
  for (let i = 1; i < outerSteps; i++) {
    const t = i / outerSteps;
    caskProfile.push([evalCaskRadius(t), t * L.caskH]);
  }
  caskProfile.push(
    [L.rHead, L.caskH],
    [L.rHead - 0.008 * S, L.caskH + 0.006 * S],
    [L.rHead - L.wallThick + 0.008 * S, L.caskH + 0.006 * S],
    [L.rHead - L.wallThick, L.caskH - 0.004 * S],
    [L.rHead - L.wallThick, L.caskH - L.cavityDepth],
    [0, L.caskH - L.cavityDepth]
  );
  const bodyGeo = makeLatheProfile(caskProfile, lodSeg(24, 14), null, 38);
  const bodyMesh = markNamedPart(makeMesh('cask_body', bodyGeo, matWood));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const staveCount = 12;
  const stavePts = [];
  for (let i = 0; i <= 8; i++) {
    const t = 0.02 + (i / 8) * 0.96;
    stavePts.push([evalCaskRadius(t) - 0.002 * S, t * L.caskH, 0]);
  }
  const staveGeo = makeTaperedTube(stavePts, 0.012 * S, {
    tubularSeg: lodSeg(10, 6),
    radialSeg: 4,
    profile: 'rect',
    aspect: 2.8,
    normalHint: [0, 0, 1],
    capEnds: true
  });
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2 + Math.PI / staveCount;
    const staveMat = i % 3 === 0 ? matWoodDark : matWood;
    const stave = makeMesh(`cask_stave_${i + 1}`, staveGeo, staveMat);
    stave.rotation.y = ang + (rand() - 0.5) * 0.012;
    animGroup.add(stave);
  }
  staveGeo.dispose();

  const brewY = L.caskH - L.cavityDepth + 0.042 * S;
  const rBrew = L.rHead - L.wallThick - 0.006 * S;
  const brewGeo = makeLatheProfile([
    [0, 0],
    [rBrew, 0],
    [rBrew, 0.018 * S],
    [rBrew * 0.85, 0.024 * S],
    [0, 0.020 * S]
  ], lodSeg(18, 12));
  const brewMesh = markNamedPart(makeMesh('cask_brew_surface', brewGeo, matBrew, false));
  brewMesh.position.set(0, brewY, 0);
  animGroup.add(brewMesh);
  brewGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (const [bIdx, bx, bz, bScale] of [[1, -0.075, 0.045, 1.1], [2, 0.085, -0.035, 0.85], [3, 0.015, 0.085, 0.72]]) {
    const bub = makeMesh(`cask_brew_bubble_${bIdx}`, bubbleGeo, matBrew, false);
    bub.scale.set(bScale, bScale * 0.65, bScale);
    bub.position.set(bx * S, brewY + 0.021 * S, bz * S);
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  const hoopTList = hoopCount === 2
    ? [0.16, 0.84]
    : hoopCount === 6
      ? [0.08, 0.24, 0.41, 0.59, 0.76, 0.92]
      : [0.10, 0.34, 0.66, 0.90];
  const hoopHalfH = (hoopCount >= 6 ? 0.021 : 0.028) * S;
  const rivetGeo = new THREE.SphereGeometry(0.0105 * S, 8, 6);
  const lapStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, hoopHalfH * 2.15, 0.018 * S, 0.004 * S, 1, 2.6));

  hoopTList.forEach((tHoop, hIdx) => {
    const yMid = tHoop * L.caskH;
    const tBot = Math.max(0.01, tHoop - hoopHalfH / L.caskH);
    const tTop = Math.min(0.99, tHoop + hoopHalfH / L.caskH);
    const rBot = evalCaskRadius(tBot) + 0.013 * S;
    const rTop = evalCaskRadius(tTop) + 0.013 * S;
    const rIn = Math.min(rBot, rTop) - 0.018 * S;
    const bev = 0.0045 * S;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rIn, yMid - hoopHalfH],
      [rBot, yMid - hoopHalfH],
      [rBot + bev, yMid - hoopHalfH + bev],
      [rTop + bev, yMid + hoopHalfH - bev],
      [rTop, yMid + hoopHalfH],
      [rIn, yMid + hoopHalfH],
      [rIn, yMid - hoopHalfH]
    ], lodSeg(26, 16), null, 32));
    const hoopMat = (colorway === 'gilded_mead' && (hIdx === 0 || hIdx === hoopTList.length - 1)) ? matBrass : matHoop;
    const hoopMesh = markNamedPart(makeMesh(`cask_hoop_${hIdx + 1}`, hoopGeo, hoopMat));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rRiv = (rBot + rTop) * 0.5 + bev + 0.002 * S;
    const rivetsPerHoop = 6;
    for (let rIdx = 0; rIdx < rivetsPerHoop; rIdx++) {
      const a = (rIdx / rivetsPerHoop) * Math.PI * 2 + (hIdx % 2) * (Math.PI / 6);
      const riv = makeMesh(`cask_rivet_${hIdx + 1}_${rIdx + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.sin(a) * rRiv, yMid, Math.cos(a) * rRiv);
      animGroup.add(riv);
    }

    const lapAng = Math.PI + (hIdx % 2 === 0 ? 0.32 : -0.32);
    const lapStrap = makeMesh(`cask_hoop_lap_${hIdx + 1}`, lapStrapGeo, hoopMat);
    lapStrap.position.set(Math.sin(lapAng) * (rRiv - 0.002 * S), yMid, Math.cos(lapAng) * (rRiv - 0.002 * S));
    lapStrap.rotation.y = lapAng;
    animGroup.add(lapStrap);
  });
  rivetGeo.dispose();
  lapStrapGeo.dispose();

  const rAtHandle = evalCaskRadius(L.handleY / L.caskH);
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.072 * S, 0.072 * S, 0.006 * S, 1, 2.5));
  const handleRingGeo = new THREE.TorusGeometry(0.046 * S, 0.010 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`cask_handle_plate_${tag}`, handlePlateGeo, matHoop);
    plate.position.set(sx * (rAtHandle + 0.002 * S), L.handleY, 0);
    animGroup.add(plate);

    const ring = markNamedPart(makeMesh(`cask_handle_ring_${tag}`, handleRingGeo, matHoop));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.18;
    ring.position.set(sx * (rAtHandle + 0.024 * S), L.handleY - 0.028 * S, 0);
    animGroup.add(ring);
  }
  handlePlateGeo.dispose();
  handleRingGeo.dispose();

  const matFrontStencil = makeCanvasDecal('mat_cask_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2716';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OAK CASK', w * 0.5, h * 0.40, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('NO. 07 · RESERVE', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('cask_front_stencil', bodyMesh, matFrontStencil, [0.22 * S, 0.105 * S], {
    face: '+z',
    offsetUV: [0, 0.0],
    surfaceOffset: 0.011 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidGeo = makeLatheProfile([
    [0, 0],
    [L.rLid, 0],
    [L.rLid, L.lidThick - 0.008 * S],
    [L.rLid - 0.010 * S, L.lidThick],
    [0, L.lidThick]
  ], lodSeg(24, 14), null, 35);
  const lidMesh = markNamedPart(makeMesh('cask_lid', lidGeo, matWood));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rLid * 1.56, 0.022 * S, 0.056 * S, 0.006 * S, 1, 2.4));
  for (const [bIdx, bz] of [[1, -0.105 * S], [2, 0.105 * S]]) {
    const batten = makeMesh(`cask_lid_batten_${bIdx}`, battenGeo, matWoodDark);
    batten.position.set(0, L.lidThick + 0.005 * S, lidCenterZ + bz);
    lidOffset.add(batten);
  }
  battenGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.088 * S, 0.006 * S, 1, 2.6));
  for (const [hIdx, hx] of [[1, -0.095 * S], [2, 0.095 * S]]) {
    const knuckle = makeMesh(`cask_lid_hinge_${hIdx}`, hingeKnuckleGeo, matHoop);
    knuckle.position.set(hx, L.lidThick * 0.52, 0.018 * S);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const pullBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.018 * S, 0.052 * S, 0.005 * S, 1, 2.5));
  const pullBase = makeMesh('cask_lid_pull_base', pullBaseGeo, matBrass);
  pullBase.position.set(0, L.lidThick + 0.004 * S, lidCenterZ + L.rLid * 0.66);
  lidOffset.add(pullBase);
  pullBaseGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 14);
  const pullRing = markNamedPart(makeMesh('cask_lid_pull_ring', pullRingGeo, matBrass));
  pullRing.rotation.x = Math.PI * 0.38;
  pullRing.position.set(0, L.lidThick + 0.022 * S, lidCenterZ + L.rLid * 0.66 + 0.014 * S);
  lidOffset.add(pullRing);
  pullRingGeo.dispose();

  const matLidStamp = makeCanvasDecal('mat_cask_lid_stamp', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#4A311D';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUILD', cx, cy - 18, w * 0.68);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('COOPERAGE', cx, cy + 22, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.46, metalness: 0.14 });
  mountSurfaceDecal('cask_lid_guild_stamp', lidMesh, matLidStamp, [L.rLid * 0.62, L.rLid * 0.62], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  const rAtTap = evalCaskRadius(L.tapY / L.caskH);
  const spigotNozzleZ = rAtTap + 0.135 * S;

  if (hasSpigotAndBung) {
    const rosetteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.056 * S], [0.052 * S, 0], [0, -0.056 * S], [-0.052 * S, 0]],
      0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const rosette = markNamedPart(makeMesh('cask_spigot_plate', rosetteGeo, matBrass));
    rosette.position.set(0, L.tapY, rAtTap - 0.002 * S);
    animGroup.add(rosette);
    rosetteGeo.dispose();

    const barrelGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.022 * S, 0.055 * S],
      [0.028 * S, 0.068 * S],
      [0.028 * S, 0.095 * S],
      [0.018 * S, 0.118 * S],
      [0.016 * S, 0.132 * S],
      [0, 0.132 * S]
    ], lodSeg(14, 10));
    const spigotBarrel = markNamedPart(makeMesh('cask_spigot_barrel', barrelGeo, matBrass));
    spigotBarrel.rotation.x = Math.PI * 0.5;
    spigotBarrel.position.set(0, L.tapY, rAtTap - 0.008 * S);
    animGroup.add(spigotBarrel);
    barrelGeo.dispose();

    const spoutGeo = makeTaperedTube([
      [0, 0.004 * S, 0],
      [0, -0.022 * S, 0.014 * S],
      [0, -0.052 * S, 0.018 * S]
    ], [0.015 * S, 0.013 * S, 0.011 * S], { tubularSeg: 8, radialSeg: 8, capEnds: true });
    const spout = makeMesh('cask_spigot_spout', spoutGeo, matBrass);
    spout.position.set(0, L.tapY, rAtTap + 0.112 * S);
    animGroup.add(spout);
    spoutGeo.dispose();

    const dropGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const drop = makeMesh('cask_spigot_drop', dropGeo, matBrew, false);
    drop.scale.set(0.85, 1.25, 0.85);
    drop.position.set(0, L.tapY - 0.056 * S, rAtTap + 0.130 * S);
    animGroup.add(drop);
    dropGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.tapY + 0.024 * S, rAtTap + 0.072 * S], {
      role: 'tap_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-90, 90] }
    }));
    const leverStemGeo = makeLatheProfile([
      [0, 0],
      [0.012 * S, 0],
      [0.010 * S, 0.036 * S],
      [0.014 * S, 0.044 * S],
      [0, 0.044 * S]
    ], 10);
    const leverStem = makeMesh('cask_tap_stem', leverStemGeo, matBrass);
    leverPivot.add(leverStem);
    leverStemGeo.dispose();

    const leverBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.4));
    const leverBar = markNamedPart(makeMesh('cask_tap_handle', leverBarGeo, matBrass));
    leverBar.position.set(0, 0.042 * S, 0);
    leverPivot.add(leverBar);
    leverBarGeo.dispose();

    const rAtBung = evalCaskRadius(L.bungY / L.caskH);
    const bungCollarGeo = makeLatheProfile([
      [0.022 * S, 0],
      [0.042 * S, 0],
      [0.040 * S, 0.016 * S],
      [0.024 * S, 0.016 * S],
      [0.022 * S, 0]
    ], 14);
    const bungCollar = makeMesh('cask_bung_collar', bungCollarGeo, matHoop);
    bungCollar.rotation.z = -Math.PI * 0.5;
    bungCollar.position.set(rAtBung - 0.004 * S, L.bungY, 0.04 * S);
    animGroup.add(bungCollar);
    bungCollarGeo.dispose();

    const corkGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.030 * S, 0.044 * S],
      [0.027 * S, 0.048 * S],
      [0, 0.048 * S]
    ], 14);
    const corkPlug = markNamedPart(makeMesh('cask_cork_bung', corkGeo, matCork));
    corkPlug.rotation.z = -Math.PI * 0.5 + 0.04;
    corkPlug.position.set(rAtBung - 0.012 * S, L.bungY, 0.04 * S);
    animGroup.add(corkPlug);
    corkGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, brewY + 0.028 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.016 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('spigot_port', animGroup, [0, L.tapY - 0.056 * S, spigotNozzleZ], [0, 0, 0], {
    accepts: ['vfx_status', 'pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_cask_body',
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
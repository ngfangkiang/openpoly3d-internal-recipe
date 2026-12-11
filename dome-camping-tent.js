// Asset: dome_camping_tent | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dome_camping_tent',
  name: 'Dome Camping Tent',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_flap', 'camping_shelter', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'tent', 'dome', 'shelter', 'cozy', 'campground'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside tent vestibule floor for sleeping gear, lantern, or camp loot',
    slot_1: 'Front entryway doormat for hiking boots, camp mug, or portable stove',
    slot_2: 'Exterior side ground spot for backpack or trail gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_pine',
      options: ['ranger_pine', 'alpine_amber', 'nordic_sky']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tentSpan: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.70,
      max: 2.50,
      step: 0.10
    },
    hasRainflyAndAwning: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Dome Camp',
      values: { colorway: 'ranger_pine', accentColor: '', tentSpan: 2.10, hasRainflyAndAwning: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Bivy Dome',
      values: { colorway: 'nordic_sky', accentColor: '', tentSpan: 1.70, hasRainflyAndAwning: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition Base Dome',
      values: { colorway: 'alpine_amber', accentColor: '', tentSpan: 2.50, hasRainflyAndAwning: true, openAmount: 0.75, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Campfire Dusk Glow',
      values: { colorway: 'ranger_pine', accentColor: '#FF9E2C', tentSpan: 2.20, hasRainflyAndAwning: true, openAmount: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stargazer Mesh Dome',
      values: { colorway: 'alpine_amber', accentColor: '#FF8A4C', tentSpan: 2.00, hasRainflyAndAwning: false, openAmount: 0.50, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camp_tripod_lantern',
    'rolled_sleeping_bag',
    'folding_camp_chair',
    'stone_ring_campfire'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_pine', 'alpine_amber', 'nordic_sky'], 'ranger_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tentSpan = clamp(options.tentSpan, 1.70, 2.50, 2.10);
  const hasRainflyAndAwning = options.hasRainflyAndAwning !== undefined ? Boolean(options.hasRainflyAndAwning) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tentSpan, hasRainflyAndAwning, openAmount, nightMode, scale: scaleVal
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
    ranger_pine:  { canvas: '#46895E', rainfly: '#E6A83E', tub: '#363E47', trim: '#FFF4DC', quilt: '#C94B3B', glow: '#FF9E2C' },
    alpine_amber: { canvas: '#DF7A32', rainfly: '#2E5E7E', tub: '#383B42', trim: '#FFF2D6', quilt: '#3B7A57', glow: '#FFB347' },
    nordic_sky:   { canvas: '#3B7BBF', rainfly: '#E85A4F', tub: '#343C46', trim: '#F4F7FA', quilt: '#E2A83B', glow: '#FFE08A' }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_pine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const span = tentSpan * S;
  const rDome = span * 0.48;
  const domeZScale = 0.96;
  const domeFrontMaxZ = rDome * domeZScale;
  const tubH = 0.13 * S;
  const domeH = span * 0.60;
  const rPole = 0.017 * S;

  const vestW = Math.min(span * 0.54, 1.18 * S);
  const vestH = domeH * 0.68;
  const vestFrontZ = domeFrontMaxZ + 0.32 * S;
  const vestBackZ = domeFrontMaxZ * 0.68;
  const vestD = vestFrontZ - vestBackZ;
  const vestRecessD = 0.24 * S;
  const vestBorder = 0.075 * S;
  const doorInnerW = vestW - vestBorder * 2;
  const doorInnerH = vestH - vestBorder * 2;
  const doorHingeY = tubH + vestH * 0.5;
  const doorHingeZ = vestFrontZ + 0.014 * S;

  const L = strictLayout({
    S, span, rDome, domeZScale, domeFrontMaxZ, tubH, domeH, rPole,
    vestW, vestH, vestFrontZ, vestBackZ, vestD, vestRecessD, vestBorder,
    doorInnerW, doorInnerH, doorHingeY, doorHingeZ
  });

  const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', {
    color: pal.canvas, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matRainfly = makeMat('mat_tent_rainfly', 'cloth_accent', {
    color: pal.rainfly, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matTub = makeMat('mat_tent_tub', 'secondary_trim', {
    color: pal.tub, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matTrim = makeMat('mat_tent_trim', 'cloth_accent', {
    color: pal.trim, roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matQuilt = makeMat('mat_tent_quilt', 'cloth_accent', {
    color: pal.quilt, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matMeshScreen = makeMat('mat_tent_mesh', 'secondary_trim', {
    color: '#252B33', roughness: 0.88, metalness: 0.04, microTexture: true, microKind: 'carbon_weave'
  });
  const matLeather = makeMat('mat_tent_leather', 'secondary_trim', {
    color: '#6B4226', roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matWood = makeMat('mat_tent_wood', 'wood_natural', {
    color: '#9C6B3F', roughness: 0.74, metalness: 0.02
  });
  const matPole = makeMat('mat_tent_pole', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF4D8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_pine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
    if (matByName.mat_tent_rainfly) matByName.mat_tent_rainfly.color.set(p.rainfly);
    if (matByName.mat_tent_tub) matByName.mat_tent_tub.color.set(p.tub);
    if (matByName.mat_tent_trim) matByName.mat_tent_trim.color.set(p.trim);
    if (matByName.mat_tent_quilt) matByName.mat_tent_quilt.color.set(p.quilt);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Waterproof groundsheet tub + front porch welcome mat
  const tubGeo = makeRoundedBox(L.span * 1.02, L.tubH, L.span * 0.98, 0.055 * S, {
    segments: 2, smoothness: roleProfile.smoothness || 2.35, taper: 0.97
  });
  const tubMesh = markNamedPart(makeMesh('tent_groundsheet_tub', tubGeo, matTub));
  tubMesh.position.set(0, L.tubH * 0.5, 0);
  animGroup.add(tubMesh);
  tubGeo.dispose();

  const porchMatGeo = makeRoundedBox(L.vestW * 1.06, 0.024 * S, 0.40 * S, 0.010 * S, { segments: 1, smoothness: 2.3 });
  const porchMat = markNamedPart(makeMesh('tent_porch_mat', porchMatGeo, matTrim));
  porchMat.position.set(0, 0.012 * S, L.vestFrontZ + 0.22 * S);
  animGroup.add(porchMat);
  porchMatGeo.dispose();

  // 2. Main sculpted geodesic dome shell (watertight lathe)
  const domePts = [[0, L.tubH * 0.45], [L.rDome * 0.99, L.tubH * 0.45]];
  const domeSteps = 10;
  for (let i = 0; i <= domeSteps; i++) {
    const t = i / domeSteps;
    const ang = t * Math.PI * 0.5;
    const rr = L.rDome * Math.cos(ang);
    const yy = L.tubH * 0.65 + (L.domeH - L.tubH * 0.65) * Math.pow(Math.sin(ang), 0.88);
    domePts.push([Math.max(0, rr), yy]);
  }
  domePts.push([0, L.domeH]);
  const domeGeo = makeLatheProfile(domePts, lodSeg(18, 12), [1.0, 1.0, L.domeZScale], 28);
  const domeMesh = markNamedPart(makeMesh('tent_dome_shell', domeGeo, matCanvas));
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // Stargazer top mesh skylight crown (visible when rainfly is off)
  const skyRingPts = [[0, L.domeH * 0.82]];
  for (let i = 0; i <= 5; i++) {
    const t = i / 5;
    const ang = (0.58 + t * 0.42) * Math.PI * 0.5;
    const rr = (L.rDome + 0.009 * S) * Math.cos(ang);
    const yy = L.tubH * 0.65 + (L.domeH + 0.008 * S - L.tubH * 0.65) * Math.pow(Math.sin(ang), 0.88);
    skyRingPts.push([Math.max(0, rr), yy]);
  }
  skyRingPts.push([0, L.domeH + 0.008 * S]);
  const skyMeshGeo = makeLatheProfile(skyRingPts, lodSeg(16, 10), [1.0, 1.0, L.domeZScale], 24);
  const skyMesh = makeMesh('tent_stargazer_mesh', skyMeshGeo, matMeshScreen);
  animGroup.add(skyMesh);
  skyMeshGeo.dispose();

  // 3. Crossed exterior geodesic aluminum poles + apex hub + pole clips
  const poleDiag = L.rDome * 0.99;
  for (const [pIdx, signZ] of [[1, 1], [2, -1]]) {
    const archPts = [];
    const segs = 12;
    for (let i = 0; i <= segs; i++) {
      const u = (i / segs) * 2 - 1;
      const ang = u * Math.PI * 0.5;
      const radial = Math.sin(ang) * poleDiag;
      const px = radial * 0.7071;
      const pz = radial * 0.7071 * signZ * L.domeZScale;
      const py = L.tubH * 0.65 + (L.domeH + L.rPole * 1.15 - L.tubH * 0.65) * Math.pow(Math.cos(ang), 0.84);
      archPts.push([px, py, pz]);
    }
    const poleGeo = makeTaperedTube(archPts, L.rPole, lodSeg(20, 12), lodSeg(8, 6));
    const poleMesh = markNamedPart(makeMesh(`tent_pole_arch_${pIdx}`, poleGeo, matPole));
    animGroup.add(poleMesh);
    poleGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.042 * S, 0.052 * S, 0.010 * S, 1, 2.4));
    for (const cIdx of [2, 4, 8, 10]) {
      const pt = archPts[cIdx];
      const clip = makeMesh(`tent_pole_clip_${pIdx}_${cIdx}`, clipGeo, matBrass);
      clip.position.set(pt[0], pt[1], pt[2]);
      animGroup.add(clip);
    }
    clipGeo.dispose();
  }

  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.072 * S, 0.022 * S], [0.052 * S, 0.042 * S], [0, 0.046 * S]
  ], lodSeg(12, 8)));
  const apexHub = markNamedPart(makeMesh('tent_apex_hub', hubGeo, matBrass));
  apexHub.position.set(0, L.domeH + L.rPole * 0.55, 0);
  animGroup.add(apexHub);
  hubGeo.dispose();

  // Four corner anchor tabs + angled ground stakes
  const tabGeo = makeRoundedBox(0.08 * S, 0.028 * S, 0.08 * S, 0.008 * S, 1, 2.4);
  const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.14 * S, 0.022 * S, 0.005 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = sx * L.span * 0.49;
      const cz = sz * L.span * 0.47;
      const tab = makeMesh(`tent_corner_tab_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tabGeo, matLeather);
      tab.position.set(cx, 0.022 * S, cz);
      animGroup.add(tab);

      const stake = makeMesh(`tent_corner_stake_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stakeGeo, matBrass);
      stake.position.set(cx + sx * 0.048 * S, 0.068 * S, cz + sz * 0.048 * S);
      stake.rotation.set(sz * 0.24, 0, -sx * 0.24);
      animGroup.add(stake);
    }
  }
  tabGeo.dispose();
  stakeGeo.dispose();

  // 4. Sculpted Front Vestibule Housing (deep recessed alcove proud of dome)
  const vestGeo = makeRecessedPanel(L.vestW, L.vestH, L.vestD, L.vestBorder, L.vestRecessD, 0.022 * S, { upAxis: '+z' });
  const vestMesh = markNamedPart(makeMesh('tent_vestibule_frame', vestGeo, matCanvas));
  vestMesh.position.set(0, L.tubH + L.vestH * 0.5 - 0.012 * S, (L.vestFrontZ + L.vestBackZ) * 0.5);
  animGroup.add(vestMesh);
  vestGeo.dispose();

  // Vestibule brow pole arch framing the entrance
  const browPts = [];
  for (let i = 0; i <= 10; i++) {
    const u = (i / 10) * 2 - 1;
    const ang = u * Math.PI * 0.5;
    browPts.push([
      Math.sin(ang) * (L.vestW * 0.53),
      L.tubH * 0.5 + Math.cos(ang) * (L.vestH + 0.04 * S),
      L.vestFrontZ - 0.03 * S
    ]);
  }
  const browPoleGeo = makeTaperedTube(browPts, L.rPole * 0.92, lodSeg(16, 10), lodSeg(8, 6));
  const browPole = markNamedPart(makeMesh('tent_vestibule_brow_pole', browPoleGeo, matPole));
  animGroup.add(browPole);
  browPoleGeo.dispose();

  // Expedition crest header plaque + canvas decal (unobstructed flat +Z face)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.092 * S, 0.022 * S, 0.008 * S, 1, 2.4));
  const headerPlaque = markNamedPart(makeMesh('tent_crest_plaque', plaqueGeo, matLeather));
  headerPlaque.position.set(0, L.tubH + L.vestH - L.vestBorder * 0.52, L.vestFrontZ + 0.010 * S);
  animGroup.add(headerPlaque);
  plaqueGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_tent_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2618';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#4E9A65';
    ctx2d.beginPath();
    ctx2d.moveTo(28, h - 22);
    ctx2d.lineTo(54, 24);
    ctx2d.lineTo(80, h - 22);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF4DC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP 04', 94, h * 0.52, w - 112);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('tent_header_badge', headerPlaque, matBadgeDecal, [0.28 * S, 0.072 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior cozy details inside vestibule recess (quilted sleeping pad, pillow & interior camp glow)
  const innerFloorZ = L.vestFrontZ - L.vestRecessD * 0.52;
  const padGeo = makeRoundedBox(L.doorInnerW * 0.84, 0.055 * S, L.vestRecessD * 0.78, 0.022 * S, { segments: 2, smoothness: 2.3 });
  const sleepPad = markNamedPart(makeMesh('tent_sleeping_pad', padGeo, matQuilt));
  sleepPad.position.set(0, L.tubH + L.vestBorder + 0.026 * S, innerFloorZ);
  animGroup.add(sleepPad);
  padGeo.dispose();

  const pillowGeo = makeRoundedBox(L.doorInnerW * 0.46, 0.068 * S, 0.11 * S, 0.028 * S, { segments: 2, smoothness: 2.2 });
  const pillow = makeMesh('tent_camp_pillow', pillowGeo, matTrim);
  pillow.position.set(-L.doorInnerW * 0.12, L.tubH + L.vestBorder + 0.078 * S, innerFloorZ - 0.02 * S);
  pillow.rotation.y = (rand() - 0.5) * 0.14;
  animGroup.add(pillow);
  pillowGeo.dispose();

  const innerLampGeo = new THREE.SphereGeometry(0.042 * S, 10, 8);
  const innerLamp = markNamedPart(makeMesh('tent_interior_lamp_core', innerLampGeo, matGlow, false));
  innerLamp.position.set(0, L.tubH + L.vestH - L.vestBorder - 0.048 * S, innerFloorZ);
  animGroup.add(innerLamp);
  innerLampGeo.dispose();

  // 5. Articulated Twin Zippered Door Flaps (Zeroed Rest Pose + OffsetGroup)
  const flapW = L.doorInnerW * 0.5 - 0.008 * S;
  const flapH = L.doorInnerH - 0.012 * S;
  const flapD = 0.022 * S;
  const openRad = openAmount * 1.65;

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorInnerW * 0.5, L.doorHingeY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 115] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openRad, 0] });

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.doorInnerW * 0.5, L.doorHingeY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, -openRad, 0] });

  const flapGeo = makeRoundedBox(flapW, flapH, flapD, 0.008 * S, { segments: 1, smoothness: 2.4 });
  const zipTrackGeo = makeRoundedBox(0.014 * S, flapH * 0.96, flapD + 0.006 * S, 0.004 * S, 1, 2.5);
  const zipPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  const toggleGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.4);

  for (const [side, host, dir] of [['l', doorLOffset, -1], ['r', doorROffset, 1]]) {
    const flap = markNamedPart(makeMesh(`tent_door_flap_${side}`, flapGeo, matTrim));
    flap.position.set(dir * (flapW * 0.5 + 0.004 * S), 0, 0);
    host.add(flap);

    const zipTrack = makeMesh(`tent_door_zipper_${side}`, zipTrackGeo, matTub);
    zipTrack.position.set(dir * (flapW + 0.002 * S), 0, 0.002 * S);
    host.add(zipTrack);

    const zipPull = makeMesh(`tent_door_zip_pull_${side}`, zipPullGeo, matBrass);
    zipPull.position.set(dir * (flapW - 0.006 * S), -flapH * 0.12, flapD * 0.5 + 0.008 * S);
    host.add(zipPull);

    const toggle = makeMesh(`tent_door_toggle_${side}`, toggleGeo, matLeather);
    toggle.position.set(dir * 0.045 * S, flapH * 0.18, flapD * 0.5 + 0.008 * S);
    host.add(toggle);
  }
  flapGeo.dispose(); zipTrackGeo.dispose(); zipPullGeo.dispose(); toggleGeo.dispose();

  // 6. Side Mesh Windows (+X / -X) & Rear Ventilation Window (-Z back_34 polish)
  const sideWinGeo = makeRecessedPanel(0.08 * S, 0.28 * S, 0.36 * S, 0.036 * S, 0.038 * S, 0.012 * S, { upAxis: '+x' });
  const sideWinLGeo = makeRecessedPanel(0.08 * S, 0.28 * S, 0.36 * S, 0.036 * S, 0.038 * S, 0.012 * S, { upAxis: '-x' });
  const rollCurtainGeo = makeRoundedBox(0.055 * S, 0.055 * S, 0.38 * S, 0.022 * S, { segments: 2, smoothness: 2.2 });

  const sideWinY = L.tubH + L.domeH * 0.28;
  const sideWinX = L.rDome * 0.90;

  const winL = markNamedPart(makeMesh('tent_window_l', sideWinGeo, matTrim));
  winL.position.set(sideWinX, sideWinY, -0.04 * S);
  winL.rotation.z = 0.28;
  animGroup.add(winL);

  const winR = markNamedPart(makeMesh('tent_window_r', sideWinLGeo, matTrim));
  winR.position.set(-sideWinX, sideWinY, -0.04 * S);
  winR.rotation.z = -0.28;
  animGroup.add(winR);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const screen = makeMesh(`tent_window_screen_${side}`, makeRoundedBox(0.014 * S, 0.20 * S, 0.28 * S, 0.004 * S, 1, 2.4), matMeshScreen);
    screen.position.set(sx * (sideWinX + 0.018 * S), sideWinY + 0.005 * S, -0.04 * S);
    screen.rotation.z = sx * 0.28;
    animGroup.add(screen);

    const roll = makeMesh(`tent_window_roll_${side}`, rollCurtainGeo, matRainfly);
    roll.position.set(sx * (sideWinX - 0.024 * S), sideWinY + 0.155 * S, -0.04 * S);
    animGroup.add(roll);
  }
  sideWinGeo.dispose(); sideWinLGeo.dispose(); rollCurtainGeo.dispose();

  // Rear vent window (-Z)
  const rearWinZ = -L.domeFrontMaxZ * 0.90;
  const rearWinGeo = makeRecessedPanel(0.42 * S, 0.24 * S, 0.08 * S, 0.036 * S, 0.038 * S, 0.012 * S, { upAxis: '-z' });
  const rearWin = markNamedPart(makeMesh('tent_rear_vent_window', rearWinGeo, matTrim));
  rearWin.position.set(0, L.tubH + L.domeH * 0.30, rearWinZ);
  rearWin.rotation.x = 0.26;
  animGroup.add(rearWin);
  rearWinGeo.dispose();

  const rearScreen = makeMesh('tent_rear_vent_screen', makeRoundedBox(0.34 * S, 0.16 * S, 0.014 * S, 0.004 * S, 1, 2.4), matMeshScreen);
  rearScreen.position.set(0, L.tubH + L.domeH * 0.30 + 0.004 * S, rearWinZ - 0.018 * S);
  rearScreen.rotation.x = 0.26;
  animGroup.add(rearScreen);

  const rearHoodGeo = makeRoundedBox(0.48 * S, 0.028 * S, 0.14 * S, 0.010 * S, 1, 2.4);
  const rearHood = makeMesh('tent_rear_vent_hood', rearHoodGeo, matRainfly);
  rearHood.position.set(0, L.tubH + L.domeH * 0.30 + 0.135 * S, rearWinZ - 0.045 * S);
  rearHood.rotation.x = 0.42;
  animGroup.add(rearHood);
  rearHoodGeo.dispose();

  // 7. Structure Knob: Rainfly Cap, Front Awning Canopy, Guy-Lines & Hanging Brass Lantern
  if (hasRainflyAndAwning) {
    const flyR = L.rDome + 0.036 * S;
    const flyH = L.domeH + 0.055 * S;
    const flyPts = [[0, L.domeH * 0.56]];
    for (let i = 0; i <= 7; i++) {
      const t = i / 7;
      const ang = (0.36 + t * 0.64) * Math.PI * 0.5;
      const flare = i === 0 ? 0.045 * S : 0;
      const rr = flyR * Math.cos(ang) + flare;
      const yy = L.tubH * 0.65 + (flyH - L.tubH * 0.65) * Math.pow(Math.sin(ang), 0.86);
      flyPts.push([Math.max(0, rr), yy]);
    }
    flyPts.push([0, flyH]);
    const flyGeo = makeLatheProfile(flyPts, lodSeg(18, 12), [1.0, 1.0, L.domeZScale], 24);
    const flyMesh = markNamedPart(makeMesh('tent_rainfly_cap', flyGeo, matRainfly));
    animGroup.add(flyMesh);
    flyGeo.dispose();

    // Top vent cap mushroom over apex
    const ventCapGeo = makeLatheProfile([
      [0, 0], [0.16 * S, 0], [0.17 * S, 0.018 * S], [0.09 * S, 0.052 * S], [0, 0.062 * S]
    ], lodSeg(14, 10));
    const ventCap = makeMesh('tent_rainfly_vent_cap', ventCapGeo, matTrim);
    ventCap.position.set(0, flyH - 0.008 * S, 0);
    animGroup.add(ventCap);
    ventCapGeo.dispose();

    // Front vestibule awning roof extending forward over the porch
    const awningW = L.vestW + 0.28 * S;
    const awningD = 0.46 * S;
    const awningY = L.tubH + L.vestH + 0.075 * S;
    const awningZ = L.vestFrontZ + 0.14 * S;
    const awningGeo = makeRoundedBox(awningW, 0.032 * S, awningD, 0.014 * S, { segments: 2, smoothness: 2.3 });
    const awningMesh = markNamedPart(makeMesh('tent_front_awning', awningGeo, matRainfly));
    awningMesh.position.set(0, awningY, awningZ);
    awningMesh.rotation.x = 0.14;
    animGroup.add(awningMesh);
    awningGeo.dispose();

    // Twin front awning poles (placed outside door swing arc) + rear struts to rainfly
    const poleX = awningW * 0.46;
    const poleTopZ = awningZ + awningD * 0.40;
    const poleTopY = awningY - 0.03 * S;
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const pTop = [sx * poleX, poleTopY, poleTopZ];
      const pBot = [sx * (poleX + 0.06 * S), 0.012 * S, poleTopZ + 0.08 * S];
      makeStrutBetween(`tent_awning_pole_${side}`, pBot, pTop, L.rPole * 0.85, matPole, {
        embedA: 0.01 * S, embedB: 0.02 * S, radialSeg: 8, parent: animGroup
      });
      const footCap = makeMesh(`tent_awning_foot_${side}`, makeRoundedBox(0.055 * S, 0.024 * S, 0.055 * S, 0.008 * S, 1, 2.4), matTub);
      footCap.position.set(pBot[0], 0.012 * S, pBot[2]);
      animGroup.add(footCap);
    }

    // 4 tensioned guy-lines + outer ground stakes
    const guyStakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.12 * S, 0.020 * S, 0.005 * S, 1, 2.5));
    const flyRimR = flyR * Math.cos(0.36 * Math.PI * 0.5) + 0.02 * S;
    const flyRimY = L.tubH * 0.65 + (flyH - L.tubH * 0.65) * Math.pow(Math.sin(0.36 * Math.PI * 0.5), 0.86);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pFly = [sx * flyRimR * 0.7071, flyRimY, sz * flyRimR * 0.7071 * L.domeZScale];
        const pStake = [sx * (L.span * 0.66), 0.05 * S, sz * (L.span * 0.62)];
        makeStrutBetween(`tent_guyline_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pFly, pStake, 0.0045 * S, matTrim, {
          embedA: 0.015 * S, embedB: 0.012 * S, radialSeg: 6, shadow: false, parent: animGroup
        });
        const gStake = makeMesh(`tent_guystake_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, guyStakeGeo, matBrass);
        gStake.position.set(pStake[0], 0.056 * S, pStake[2]);
        gStake.rotation.set(sz * 0.28, 0, -sx * 0.28);
        animGroup.add(gStake);
      }
    }
    guyStakeGeo.dispose();

    // Hanging Brass Camp Lantern under right front awning corner (hero focal affordance)
    const lanternX = -poleX * 0.68;
    const lanternZ = poleTopZ - 0.03 * S;
    const lanternTopY = poleTopY - 0.01 * S;
    const lanternMidY = lanternTopY - 0.18 * S;
    makeStrutBetween('tent_lantern_hook', [lanternX, lanternTopY + 0.01 * S, lanternZ], [lanternX, lanternMidY + 0.08 * S, lanternZ], 0.006 * S, matBrass, {
      radialSeg: 6, parent: animGroup
    });

    const lCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.062 * S, 0.018 * S], [0.028 * S, 0.044 * S], [0, 0.048 * S]
    ], lodSeg(12, 8)));
    const lCap = markNamedPart(makeMesh('tent_lantern_cap', lCapGeo, matBrass));
    lCap.position.set(lanternX, lanternMidY + 0.048 * S, lanternZ);
    animGroup.add(lCap);
    lCapGeo.dispose();

    const lBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.058 * S, 0], [0.064 * S, 0.018 * S], [0.052 * S, 0.036 * S], [0, 0.036 * S]
    ], lodSeg(12, 8)));
    const lBase = makeMesh('tent_lantern_base', lBaseGeo, matBrass);
    lBase.position.set(lanternX, lanternMidY - 0.084 * S, lanternZ);
    animGroup.add(lBase);
    lBaseGeo.dispose();

    const lGlassGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.050 * S, 0.052 * S], [0.044 * S, 0.104 * S], [0, 0.104 * S]
    ], lodSeg(12, 8));
    const lGlass = makeMesh('tent_lantern_glass', lGlassGeo, matGlass, false);
    lGlass.position.set(lanternX, lanternMidY - 0.052 * S, lanternZ);
    animGroup.add(lGlass);
    lGlassGeo.dispose();

    const lCoreGeo = new THREE.OctahedronGeometry(0.024 * S, 1);
    const lCore = markNamedPart(makeMesh('tent_lantern_filament', lCoreGeo, matGlow, false));
    lCore.position.set(lanternX, lanternMidY, lanternZ);
    animGroup.add(lCore);
    lCoreGeo.dispose();
  }

  // 8. Hero Asymmetry Diorama Details (Rolled Sleeping Mat on -X, Wooden Trail Gear Pegs on +X)
  const rRoll = 0.088 * S;
  const rollLen = 0.56 * S;
  const rollX = -(L.span * 0.51 + rRoll + 0.022 * S);
  const rollZ = 0.18 * S;
  const rollGeo = makeLatheProfile([
    [0, -rollLen * 0.5], [rRoll, -rollLen * 0.5], [rRoll * 1.04, 0], [rRoll, rollLen * 0.5], [0, rollLen * 0.5]
  ], lodSeg(14, 10));
  const rolledMat = markNamedPart(makeMesh('tent_side_bedroll', rollGeo, matQuilt));
  rolledMat.rotation.x = Math.PI * 0.5;
  rolledMat.rotation.z = 0.12 + (rand() - 0.5) * 0.06;
  rolledMat.position.set(rollX, rRoll + 0.004 * S, rollZ);
  animGroup.add(rolledMat);
  rollGeo.dispose();

  const strapGeo = makeLatheProfile([
    [0, -0.016 * S], [rRoll + 0.008 * S, -0.016 * S], [rRoll + 0.008 * S, 0.016 * S], [0, 0.016 * S]
  ], lodSeg(12, 8));
  for (const [sIdx, szOff] of [[1, -0.15 * S], [2, 0.15 * S]]) {
    const strap = makeMesh(`tent_bedroll_strap_${sIdx}`, strapGeo, matLeather);
    strap.rotation.x = Math.PI * 0.5;
    strap.rotation.z = rolledMat.rotation.z;
    strap.position.set(rollX - Math.sin(rolledMat.rotation.z) * szOff, rRoll + 0.004 * S, rollZ + Math.cos(rolledMat.rotation.z) * szOff);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  // Wooden camp firewood log pair resting on +X side
  const rLog = 0.056 * S;
  const logLen = 0.42 * S;
  const logGeo = makeLatheProfile([
    [0, -logLen * 0.5], [rLog, -logLen * 0.5], [rLog * 0.96, 0], [rLog, logLen * 0.5], [0, logLen * 0.5]
  ], lodSeg(10, 8));
  const logBaseX = L.span * 0.51 + rLog + 0.03 * S;
  for (const [lIdx, lxOff, lyOff, lYaw] of [[1, 0, rLog + 0.003 * S, -0.08], [2, rLog * 2.08, rLog + 0.003 * S, 0.10], [3, rLog * 1.04, rLog * 2.68, -0.04]]) {
    const logMesh = makeMesh(`tent_side_firewood_${lIdx}`, logGeo, matWood);
    logMesh.rotation.x = Math.PI * 0.5;
    logMesh.rotation.z = lYaw;
    logMesh.position.set(logBaseX + lxOff, lyOff, 0.14 * S);
    animGroup.add(logMesh);
  }
  logGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.tubH + L.vestBorder + 0.055 * S, innerFloorZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, 0.026 * S, L.vestFrontZ + 0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.span * 0.56, 0.01 * S, -0.18 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([tubMesh, domeMesh, vestMesh], {
    name: 'col_tent_dome_body',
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
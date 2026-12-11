// Asset: arrow_pierced_dummy | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama (reactive dummy_sway_pivot)
// Stylized burlap archery training dummy with cross-base, bullseye target, optional armor/buckler, and through-piercing arrows.

export const meta = {
  id: 'arrow_pierced_dummy',
  name: 'Arrow Pierced Dummy',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_target', 'combat_dummy', 'customizable_colorway'],
  sceneTags: ['dungeon', 'archery', 'training_dummy', 'target', 'arrow', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.74 },
  socketDescriptions: {
    top_stack: 'Crown of the dummy head or kettle helm for hats, helmets, or status VFX',
    slot_1: 'Front chest bullseye center for lodged projectiles or impact VFX',
    slot_2: 'Right crossbar hanging hook for shields, lanterns, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'burlap_oak',
      options: ['burlap_oak', 'iron_armored', 'arcane_ward']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    arrowCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 2,
      max: 8,
      step: 1
    },
    hasArmorAndShield: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    dummyHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.72,
      min: 1.45,
      max: 1.95,
      step: 0.05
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
      label: 'Courtyard Archery Dummy',
      values: { colorway: 'burlap_oak', accentColor: '', arrowCount: 5, hasArmorAndShield: true, nightMode: false, dummyHeight: 1.72, scale: 1.0 }
    },
    compact_min: {
      label: 'Squire Practice Post',
      values: { colorway: 'burlap_oak', accentColor: '#2F6FD6', arrowCount: 2, hasArmorAndShield: false, nightMode: false, dummyHeight: 1.45, scale: 0.80 }
    },
    grand_max: {
      label: 'Pincushion Champion Dummy',
      values: { colorway: 'iron_armored', accentColor: '#C93B4B', arrowCount: 8, hasArmorAndShield: true, nightMode: false, dummyHeight: 1.95, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Range Ward',
      values: { colorway: 'arcane_ward', accentColor: '#00E5FF', arrowCount: 6, hasArmorAndShield: true, nightMode: true, dummyHeight: 1.75, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Straw Target',
      values: { colorway: 'iron_armored', accentColor: '#FF9E2C', arrowCount: 7, hasArmorAndShield: false, nightMode: false, dummyHeight: 1.65, scale: 1.05 }
    }
  },
  relatedAssets: [
    'archery_target_stand',
    'wooden_weapon_rack',
    'fletched_arrow_quiver',
    'medieval_training_sword'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeCurvedPatch, makeDiamondBlade, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['burlap_oak', 'iron_armored', 'arcane_ward'], 'burlap_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const arrowCount = clampInt(options.arrowCount, 2, 8, 5);
  const hasArmorAndShield = options.hasArmorAndShield !== undefined ? Boolean(options.hasArmorAndShield) : true;
  const nightMode = Boolean(options.nightMode);
  const dummyHeight = clamp(options.dummyHeight, 1.45, 1.95, 1.72);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, arrowCount, hasArmorAndShield, nightMode, dummyHeight, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    burlap_oak:   { burlap: '#C9AD82', straw: '#E2BD6B', wood: '#8C5B32', darkWood: '#5F3C1F', leather: '#5A3A22', iron: '#434B56', brass: '#D4A24C', fletch: '#C93B4B', glow: '#FF9E2C' },
    iron_armored: { burlap: '#A8967A', straw: '#D4AF5A', wood: '#6E4726', darkWood: '#4B2F18', leather: '#3F2A1D', iron: '#3A424E', brass: '#C89B42', fletch: '#2F6FD6', glow: '#FF9E2C' },
    arcane_ward:  { burlap: '#7E7A8C', straw: '#C7B882', wood: '#4D4559', darkWood: '#352E40', leather: '#3B2C45', iron: '#384152', brass: '#B8C4D0', fletch: '#00E5FF', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.burlap_oak;
  const fletchHex = resolveHex(accentColor, pal.fletch);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = dummyHeight * S;
  const baseBeamLen = 0.78 * S;
  const baseBeamW = 0.115 * S;
  const baseBeamH = 0.082 * S;
  const rCollar = 0.088 * S;
  const collarH = 0.13 * S;
  const postBaseY = baseBeamH + collarH * 0.65;
  const rPost = 0.048 * S;
  const torsoBotY = totalH * 0.34 - postBaseY;
  const torsoH = totalH * 0.40;
  const torsoTopY = torsoBotY + torsoH;
  const rTorsoWaist = 0.165 * S;
  const rTorsoChest = 0.235 * S;
  const crossbarY = torsoBotY + torsoH * 0.76;
  const crossbarLen = 0.96 * S;
  const crossbarThick = 0.068 * S;
  const neckY = torsoTopY + 0.045 * S;
  const rHead = 0.148 * S;
  const headH = 0.30 * S;
  const headBaseY = neckY + 0.01 * S;
  const rArrow = 0.0085 * S;
  const rBuckler = 0.185 * S;
  const rRivet = 0.011 * S;

  const L = strictLayout({
    S, totalH, baseBeamLen, baseBeamW, baseBeamH, rCollar, collarH, postBaseY, rPost,
    torsoBotY, torsoH, torsoTopY, rTorsoWaist, rTorsoChest,
    crossbarY, crossbarLen, crossbarThick, neckY, rHead, headH, headBaseY,
    rArrow, rBuckler, rRivet, arrowCount, hasArmorAndShield
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matBurlap = makeMat('mat_dummy_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matStraw = makeMat('mat_dummy_straw', 'wood_natural', {
    color: pal.straw, roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matOak = makeMat('mat_dummy_oak', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matDarkWood = makeMat('mat_dummy_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_dummy_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_dummy_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_dummy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFletch = makeMat('mat_dummy_fletch', 'cloth_accent', {
    color: fletchHex, roughness: 0.62, metalness: 0.02
  });
  const matGlow = makeMat('mat_dummy_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.burlap_oak;
    const fHex = rHex(applied.accentColor, p.fletch);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dummy_burlap) matByName.mat_dummy_burlap.color.set(p.burlap);
    if (matByName.mat_dummy_straw) matByName.mat_dummy_straw.color.set(p.straw);
    if (matByName.mat_dummy_oak) matByName.mat_dummy_oak.color.set(p.wood);
    if (matByName.mat_dummy_dark_wood) matByName.mat_dummy_dark_wood.color.set(p.darkWood);
    if (matByName.mat_dummy_leather) matByName.mat_dummy_leather.color.set(p.leather);
    if (matByName.mat_dummy_iron) matByName.mat_dummy_iron.color.set(p.iron);
    if (matByName.mat_dummy_brass) matByName.mat_dummy_brass.color.set(p.brass);
    if (matByName.mat_dummy_fletch) matByName.mat_dummy_fletch.color.set(fHex);
    if (matByName.mat_dummy_glow) {
      matByName.mat_dummy_glow.color.set(gHex);
      setDayEmissive(matByName.mat_dummy_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_dummy_glow, gHex, 1.45);
    }
  });

  // 1. Grounded Cruciform Timber Base & Iron Collar (y = 0)
  const baseGroup = markNamedPart(makeGroup('dummy_base_group'));
  animGroup.add(baseGroup);

  const beamXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseBeamLen, L.baseBeamH, L.baseBeamW, 0.014 * S, 2, smooth));
  const beamX = markNamedPart(makeMesh('base_beam_x', beamXGeo, matOak));
  beamX.position.set(0, L.baseBeamH * 0.5, 0);
  baseGroup.add(beamX);
  beamXGeo.dispose();

  const beamZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseBeamW * 0.94, L.baseBeamH * 0.92, L.baseBeamLen, 0.014 * S, 2, smooth));
  const beamZ = markNamedPart(makeMesh('base_beam_z', beamZGeo, matDarkWood));
  beamZ.position.set(0, L.baseBeamH * 0.46, 0);
  baseGroup.add(beamZ);
  beamZGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseBeamW + 0.018 * S, L.baseBeamH + 0.010 * S, 0.048 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const armDirs = [[1, 0, Math.PI / 2], [-1, 0, Math.PI / 2], [0, 1, 0], [0, -1, 0]];
  for (const [idx, [dx, dz, ry]] of armDirs.entries()) {
    const cap = makeMesh(`base_end_cap_${idx + 1}`, capGeo, matIron);
    cap.position.set(dx * (L.baseBeamLen * 0.5 - 0.022 * S), L.baseBeamH * 0.5, dz * (L.baseBeamLen * 0.5 - 0.022 * S));
    cap.rotation.y = ry;
    baseGroup.add(cap);

    const bolt = makeMesh(`base_bolt_${idx + 1}`, rivetGeo, matBrass);
    bolt.position.set(dx * (L.baseBeamLen * 0.5 - 0.026 * S), L.baseBeamH + 0.006 * S, dz * (L.baseBeamLen * 0.5 - 0.026 * S));
    baseGroup.add(bolt);

    makeStrutBetween(
      `base_brace_${idx + 1}`,
      [dx * (L.baseBeamLen * 0.38), L.baseBeamH * 0.72, dz * (L.baseBeamLen * 0.38)],
      [dx * (L.rCollar * 0.65), L.baseBeamH + L.collarH * 0.95, dz * (L.rCollar * 0.65)],
      [0.024 * S, 0.020 * S],
      matDarkWood,
      { embed: 0.022 * S, radialSeg: 8, parent: baseGroup }
    );
  }
  capGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.18, 0],
    [L.rCollar * 1.14, L.collarH * 0.25],
    [L.rCollar * 0.96, L.collarH * 0.82],
    [L.rCollar * 1.04, L.collarH],
    [0, L.collarH]
  ], 12));
  const collarMesh = markNamedPart(makeMesh('base_iron_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.baseBeamH - 0.008 * S, 0);
  baseGroup.add(collarMesh);
  collarGeo.dispose();

  const collarRingGeo = new THREE.TorusGeometry(L.rCollar * 1.02, 0.009 * S, 8, 16);
  const collarRing = makeMesh('base_rune_ring', collarRingGeo, matGlow, false);
  collarRing.rotation.x = Math.PI / 2;
  collarRing.position.set(0, L.baseBeamH + L.collarH * 0.52, 0);
  baseGroup.add(collarRing);
  collarRingGeo.dispose();

  // 2. Reactive Dummy Sway Pivot (Zeroed Rest Pose)
  const dummySwayPivot = markNamedPart(mountPivotAtLocal('dummy_sway_pivot', animGroup, [0, L.postBaseY, 0], {
    role: 'impact_recoil',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
  }));
  const dummyOffset = makeOffsetGroup(dummySwayPivot, 'dummy_sway_offset', { rot: [0, 0, 0] });

  // Central Timber Post
  const postTopY = L.headBaseY + L.headH * 0.42;
  const postGeo = makeLatheProfile([
    [0, -0.04 * S],
    [L.rPost * 1.08, -0.04 * S],
    [L.rPost * 1.02, L.torsoBotY * 0.5],
    [L.rPost * 0.94, L.torsoTopY],
    [L.rPost * 0.82, postTopY],
    [0, postTopY]
  ], 10);
  const postMesh = markNamedPart(makeMesh('dummy_central_post', postGeo, matOak));
  dummyOffset.add(postMesh);
  postGeo.dispose();

  // Crossbar Arms
  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crossbarLen, L.crossbarThick, L.crossbarThick, 0.012 * S, 2, smooth));
  const crossbarMesh = markNamedPart(makeMesh('dummy_crossbar', crossbarGeo, matOak));
  crossbarMesh.position.set(0, L.crossbarY, 0);
  dummyOffset.add(crossbarMesh);
  crossbarGeo.dispose();

  const armCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.crossbarThick * 0.62, 0],
    [L.crossbarThick * 0.68, 0.025 * S],
    [L.crossbarThick * 0.45, 0.055 * S],
    [0, 0.062 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    const endCap = makeMesh(`crossbar_cap_${sx > 0 ? 'l' : 'r'}`, armCapGeo, matIron);
    endCap.position.set(sx * (L.crossbarLen * 0.5 - 0.008 * S), L.crossbarY, 0);
    endCap.rotation.z = -sx * Math.PI / 2;
    dummyOffset.add(endCap);
  }
  armCapGeo.dispose();

  // 3. Stuffed Burlap Torso Sack
  const torsoPts = [
    [0, 0],
    [L.rTorsoWaist * 0.72, 0],
    [L.rTorsoWaist * 1.12, L.torsoH * 0.10],
    [L.rTorsoWaist * 0.96, L.torsoH * 0.28],
    [L.rTorsoChest * 0.94, L.torsoH * 0.52],
    [L.rTorsoChest * 1.02, L.torsoH * 0.72],
    [L.rTorsoChest * 0.86, L.torsoH * 0.90],
    [L.rPost * 1.45, L.torsoH],
    [0, L.torsoH]
  ];
  const torsoGeo = makeLatheProfile(torsoPts, 18, [1.06, 1.0, 0.88]);
  const torsoMesh = markNamedPart(makeMesh('dummy_torso_sack', torsoGeo, matBurlap));
  torsoMesh.position.set(0, L.torsoBotY, 0);
  dummyOffset.add(torsoMesh);
  torsoGeo.dispose();

  // Coiled Hemp Waist Rope
  const waistRopeGeo = wrapRibbonOnSurface(
    (y) => {
      const t = (y - (L.torsoBotY + L.torsoH * 0.16)) / (0.11 * S);
      return (L.rTorsoWaist * (1.02 - 0.05 * Math.sin(t * Math.PI))) * 1.01;
    },
    L.torsoBotY + L.torsoH * 0.16,
    L.torsoBotY + L.torsoH * 0.16 + 0.11 * S,
    { turns: 3.2, samples: 44, thickness: 0.016 * S, width: 0.022 * S, embed: 0.004 * S, profile: 'round' }
  );
  const waistRope = markNamedPart(makeMesh('dummy_waist_rope', waistRopeGeo, matStraw));
  waistRope.scale.set(1.06, 1.0, 0.88);
  dummyOffset.add(waistRope);
  waistRopeGeo.dispose();

  // Asymmetric Diagonal Leather Harness & Brass Buckle
  const strapPts = [
    [L.rTorsoChest * 0.78, L.torsoBotY + L.torsoH * 0.88, 0.02 * S],
    [L.rTorsoChest * 0.52, L.torsoBotY + L.torsoH * 0.70, L.rTorsoChest * 0.88],
    [0, L.torsoBotY + L.torsoH * 0.48, L.rTorsoChest * 0.92],
    [-L.rTorsoWaist * 0.78, L.torsoBotY + L.torsoH * 0.28, L.rTorsoWaist * 0.78],
    [-L.rTorsoWaist * 0.98, L.torsoBotY + L.torsoH * 0.25, 0],
    [-L.rTorsoWaist * 0.65, L.torsoBotY + L.torsoH * 0.34, -L.rTorsoWaist * 0.82],
    [L.rTorsoChest * 0.18, L.torsoBotY + L.torsoH * 0.64, -L.rTorsoChest * 0.90],
    [L.rTorsoChest * 0.78, L.torsoBotY + L.torsoH * 0.88, 0.02 * S]
  ];
  const strapGeo = makeTaperedTube(strapPts, 0.024 * S, { tubularSeg: 28, radialSeg: 8, profile: 'strap', aspect: 0.32, closed: true });
  const strapMesh = markNamedPart(makeMesh('dummy_chest_strap', strapGeo, matLeather));
  dummyOffset.add(strapMesh);
  strapGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const buckleMesh = makeMesh('dummy_strap_buckle', buckleGeo, matBrass);
  buckleMesh.position.set(-L.rTorsoWaist * 0.42, L.torsoBotY + L.torsoH * 0.38, L.rTorsoWaist * 0.96);
  buckleMesh.rotation.set(0.08, -0.35, -0.62);
  dummyOffset.add(buckleMesh);
  buckleGeo.dispose();

  // Bursting Golden Straw Tufts (bottom hem & collar)
  const strawGeo = makeTaperedTube([[0, 0, 0], [0, -0.055 * S, 0.018 * S], [0, -0.115 * S, 0.042 * S]], [0.013 * S, 0.009 * S, 0.003 * S], { tubularSeg: 6, radialSeg: 6 });
  for (let i = 0; i < 10; i++) {
    const ang = (i / 10) * Math.PI * 2 + (rand() - 0.5) * 0.22;
    const tuft = makeMesh(`straw_skirt_tuft_${i + 1}`, strawGeo, matStraw);
    tuft.position.set(Math.sin(ang) * L.rTorsoWaist * 0.82, L.torsoBotY + 0.03 * S, Math.cos(ang) * L.rTorsoWaist * 0.72);
    tuft.rotation.set(0.18 + rand() * 0.25, ang, (rand() - 0.5) * 0.3);
    dummyOffset.add(tuft);
  }
  strawGeo.dispose();

  // Front Bullseye Decal & Back Patch Decal
  const matBullseyeDecal = makeCanvasDecal('mat_dummy_bullseye_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = Math.min(w, h) * 0.48;
    const rings = [
      [1.0, '#FFF6E5'],
      [0.78, colorway === 'arcane_ward' ? '#2B3A67' : '#C93B4B'],
      [0.54, '#FFF6E5'],
      [0.32, colorway === 'arcane_ward' ? '#00E5FF' : '#C93B4B'],
      [0.14, '#F2B83B']
    ];
    for (const [frac, col] of rings) {
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#3E2B14';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.96, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 256, height: 256, roughness: 0.78, metalness: 0.0, clipCircle: true,
    dayEmissive: colorway === 'arcane_ward' ? glowHex : '#000000', dayEmissiveIntensity: colorway === 'arcane_ward' ? 0.14 : 0,
    nightEmissive: glowHex, nightEmissiveIntensity: colorway === 'arcane_ward' ? 0.55 : 0.18
  });
  mountSurfaceDecal('dummy_bullseye_decal', torsoMesh, matBullseyeDecal, [L.rTorsoChest * 1.48, L.rTorsoChest * 1.48], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: dummyOffset
  });

  const matPatchDecal = makeCanvasDecal('mat_dummy_back_patch', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#9C7E58';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#4A3420';
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([12, 8]);
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('||||', w * 0.5, h * 0.62, w - 44);
  }, { width: 128, height: 128, roughness: 0.86, metalness: 0.0 });
  mountSurfaceDecal('dummy_back_patch_decal', torsoMesh, matPatchDecal, [0.16 * S, 0.14 * S], {
    face: '-z',
    shape: 'rect',
    offsetUV: [-0.03 * S, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: dummyOffset
  });

  // 4. Tied Burlap Sack Head & Neck Collar
  const headGroup = markNamedPart(makeGroup('dummy_head_group'));
  headGroup.position.set(0, L.headBaseY, 0);
  headGroup.rotation.set(0.03, (rand() - 0.5) * 0.10, -0.05);
  dummyOffset.add(headGroup);

  const headGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.28, 0],
    [L.rHead * 0.92, L.headH * 0.22],
    [L.rHead * 1.04, L.headH * 0.50],
    [L.rHead * 0.88, L.headH * 0.78],
    [L.rHead * 0.34, L.headH * 0.92],
    [L.rHead * 0.46, L.headH * 1.02],
    [0, L.headH * 1.04]
  ], 16);
  const headMesh = markNamedPart(makeMesh('dummy_head_sack', headGeo, matBurlap));
  headGroup.add(headMesh);
  headGeo.dispose();

  const neckRopeGeo = new THREE.TorusGeometry(L.rPost * 1.38, 0.017 * S, 8, 16);
  const neckRope = makeMesh('dummy_neck_rope', neckRopeGeo, matStraw);
  neckRope.rotation.x = Math.PI / 2;
  neckRope.position.set(0, 0.012 * S, 0);
  headGroup.add(neckRope);
  neckRopeGeo.dispose();

  const matFaceDecal = makeCanvasDecal('mat_dummy_face_decal', (ctx2d, w, h) => {
    ctx2d.strokeStyle = '#3B2616';
    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    const drawX = (cx, cy, r) => {
      ctx2d.beginPath(); ctx2d.moveTo(cx - r, cy - r); ctx2d.lineTo(cx + r, cy + r); ctx2d.stroke();
      ctx2d.beginPath(); ctx2d.moveTo(cx + r, cy - r); ctx2d.lineTo(cx - r, cy + r); ctx2d.stroke();
    };
    drawX(w * 0.32, h * 0.42, 16);
    drawX(w * 0.68, h * 0.42, 16);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h * 0.74);
    ctx2d.quadraticCurveTo(w * 0.50, h * 0.84, w * 0.70, h * 0.72);
    ctx2d.stroke();
    for (let sx = 0.38; sx <= 0.63; sx += 0.08) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * sx, h * 0.71);
      ctx2d.lineTo(w * sx, h * 0.83);
      ctx2d.stroke();
    }
  }, { width: 128, height: 128, roughness: 0.86, metalness: 0.0 });
  mountSurfaceDecal('dummy_face_decal', headMesh, matFaceDecal, [L.rHead * 1.32, L.rHead * 1.10], {
    face: '+z',
    shape: 'rect',
    offsetUV: [0, -0.01 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: headGroup
  });

  // 5. Optional Iron Pauldron, Kettle Helm & Hanging Buckler Target
  if (hasArmorAndShield) {
    // Left Shoulder Iron Pauldron
    const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.24 * S, 0.21 * S, 0.022 * S, 0.32, 0.24, { segX: 8, segY: 6, oval: 0.85 }));
    const pauldronMesh = markNamedPart(makeMesh('dummy_pauldron_l', pauldronGeo, matIron));
    pauldronMesh.position.set(L.rTorsoChest * 1.15, L.crossbarY + 0.045 * S, 0);
    pauldronMesh.rotation.set(0, Math.PI / 2, -0.42);
    dummyOffset.add(pauldronMesh);
    pauldronGeo.dispose();

    for (const [ri, rz] of [[1, -0.055 * S], [2, 0.055 * S]]) {
      const pRiv = makeMesh(`pauldron_rivet_${ri}`, rivetGeo, matBrass);
      pRiv.position.set(L.rTorsoChest * 1.24, L.crossbarY + 0.068 * S, rz);
      dummyOffset.add(pRiv);
    }

    // Tilted Kettle Helm on Head
    const helmGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.headH * 0.42],
      [L.rHead * 1.48, L.headH * 0.40],
      [L.rHead * 1.52, L.headH * 0.48],
      [L.rHead * 1.16, L.headH * 0.56],
      [L.rHead * 1.08, L.headH * 0.86],
      [L.rHead * 0.62, L.headH * 1.08],
      [0, L.headH * 1.14]
    ], 16));
    const helmMesh = markNamedPart(makeMesh('dummy_kettle_helm', helmGeo, matIron));
    helmMesh.position.set(0, 0.015 * S, 0);
    helmMesh.rotation.set(-0.08, 0, 0.11);
    headGroup.add(helmMesh);
    helmGeo.dispose();

    const helmFinial = makeMesh('dummy_helm_finial', rivetGeo, matBrass);
    helmFinial.scale.set(1.4, 1.4, 1.4);
    helmFinial.position.set(-0.025 * S, L.headH * 1.16, -0.015 * S);
    headGroup.add(helmFinial);

    // Hanging Round Buckler Shield on Right Crossbar (-X)
    const bucklerX = -L.crossbarLen * 0.37;
    const bucklerY = L.crossbarY - L.rBuckler * 1.22;
    const bucklerZ = 0.055 * S;
    const bucklerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.018 * S],
      [L.rBuckler, -0.018 * S],
      [L.rBuckler * 1.02, 0.016 * S],
      [L.rBuckler * 0.90, 0.022 * S],
      [L.rBuckler * 0.26, 0.026 * S],
      [0, 0.032 * S]
    ], 18));
    const bucklerMesh = markNamedPart(makeMesh('dummy_buckler_shield', bucklerGeo, matDarkWood));
    bucklerMesh.rotation.x = Math.PI / 2;
    bucklerMesh.position.set(bucklerX, bucklerY, bucklerZ);
    dummyOffset.add(bucklerMesh);
    bucklerGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(L.rBuckler * 0.24, 10, 8));
    const bossMesh = makeMesh('dummy_buckler_boss', bossGeo, matBrass);
    bossMesh.scale.set(1.0, 1.0, 0.55);
    bossMesh.position.set(bucklerX, bucklerY, bucklerZ + 0.024 * S);
    dummyOffset.add(bossMesh);
    bossGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(L.rBuckler * 0.99, 0.013 * S, 8, 20);
    const rimMesh = makeMesh('dummy_buckler_rim', rimGeo, matIron);
    rimMesh.position.set(bucklerX, bucklerY, bucklerZ);
    dummyOffset.add(rimMesh);
    rimGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `buckler_strap_${sx > 0 ? 'l' : 'r'}`,
        [bucklerX + sx * 0.065 * S, L.crossbarY - 0.015 * S, 0.015 * S],
        [bucklerX + sx * 0.055 * S, bucklerY + L.rBuckler * 0.85, bucklerZ],
        0.012 * S,
        matLeather,
        { embed: 0.016 * S, radialSeg: 6, parent: dummyOffset }
      );
    }
  }

  // 6. Hanging Target Lantern Charm on Left Crossbar Tip (+X) for Night Affordance
  const lanternX = L.crossbarLen * 0.44;
  const lanternY = L.crossbarY - 0.14 * S;
  makeStrutBetween(
    'lantern_chain',
    [lanternX, L.crossbarY - 0.02 * S, 0],
    [lanternX, lanternY + 0.055 * S, 0],
    0.008 * S,
    matIron,
    { embed: 0.014 * S, radialSeg: 6, parent: dummyOffset }
  );
  const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.036 * S, 0.032 * S], [0, 0.044 * S]
  ], 8));
  const lanternCap = makeMesh('target_lantern_cap', lanternCapGeo, matIron);
  lanternCap.position.set(lanternX, lanternY + 0.028 * S, 0);
  dummyOffset.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const lanternCore = markNamedPart(makeMesh('target_lantern_core', lanternCoreGeo, matGlow, false));
  lanternCore.position.set(lanternX, lanternY, 0);
  dummyOffset.add(lanternCore);
  lanternCoreGeo.dispose();

  // 7. Pierced Arrows (arrowCount 2..8, with through-piercing steel broadheads exiting the back!)
  const arrowSpecs = [
    { x: 0.015 * S, y: L.torsoBotY + L.torsoH * 0.60, z: L.rTorsoChest * 0.86, pitch: -0.16, yaw: 0.08, outLen: 0.42 * S, embed: L.rTorsoChest * 2.18, pierceThrough: true },
    { x: -0.075 * S, y: L.torsoBotY + L.torsoH * 0.48, z: L.rTorsoChest * 0.82, pitch: -0.22, yaw: -0.18, outLen: 0.39 * S, embed: L.rTorsoChest * 2.12, pierceThrough: true },
    { x: 0.095 * S, y: L.torsoBotY + L.torsoH * 0.72, z: L.rTorsoChest * 0.78, pitch: -0.14, yaw: 0.24, outLen: 0.40 * S, embed: 0.22 * S, pierceThrough: false },
    { x: -0.025 * S, y: L.headBaseY + L.headH * 0.58, z: L.rHead * 0.88, pitch: -0.24, yaw: -0.12, outLen: 0.36 * S, embed: L.rHead * 2.15, pierceThrough: true },
    { x: 0.055 * S, y: L.torsoBotY + L.torsoH * 0.34, z: L.rTorsoWaist * 0.88, pitch: -0.19, yaw: 0.14, outLen: 0.38 * S, embed: 0.19 * S, pierceThrough: false },
    { x: -0.115 * S, y: L.torsoBotY + L.torsoH * 0.66, z: L.rTorsoChest * 0.72, pitch: -0.12, yaw: -0.28, outLen: 0.41 * S, embed: 0.20 * S, pierceThrough: false },
    { x: 0.075 * S, y: L.headBaseY + L.headH * 0.36, z: L.rHead * 0.76, pitch: -0.18, yaw: 0.32, outLen: 0.34 * S, embed: 0.16 * S, pierceThrough: false },
    { x: -0.045 * S, y: L.torsoBotY + L.torsoH * 0.78, z: L.rTorsoChest * 0.76, pitch: -0.26, yaw: -0.06, outLen: 0.43 * S, embed: 0.21 * S, pierceThrough: false }
  ];

  const vaneLen = 0.095 * S;
  const vaneH = 0.026 * S;
  const vaneGeo = makeBeveledExtrude(
    [[0, 0], [vaneLen, 0], [vaneLen * 0.84, vaneH], [vaneLen * 0.16, vaneH * 0.82]],
    0.004 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 }
  );
  const broadheadGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.072 * S, 0.012 * S, 0.032 * S, 0.008 * S, 0.34));
  const nockGeo = new THREE.SphereGeometry(L.rArrow * 1.25, 6, 6);

  for (let i = 0; i < L.arrowCount; i++) {
    const sp = arrowSpecs[i];
    const arrowGrp = makeGroup(`pierced_arrow_${i + 1}`);
    arrowGrp.position.set(sp.x, sp.y, sp.z);
    arrowGrp.rotation.set(sp.pitch, sp.yaw, i * 0.72);
    dummyOffset.add(arrowGrp);

    const shaftLen = sp.outLen + sp.embed;
    const shaftGeo = new THREE.CylinderGeometry(L.rArrow * 0.92, L.rArrow, shaftLen, 7);
    const shaftMesh = makeMesh(`arrow_shaft_${i + 1}`, shaftGeo, matOak);
    shaftMesh.rotation.x = Math.PI / 2;
    shaftMesh.position.set(0, 0, (sp.outLen - sp.embed) * 0.5);
    arrowGrp.add(shaftMesh);
    shaftGeo.dispose();

    const nockMesh = makeMesh(`arrow_nock_${i + 1}`, nockGeo, matBrass);
    nockMesh.position.set(0, 0, sp.outLen);
    arrowGrp.add(nockMesh);

    for (let v = 0; v < 3; v++) {
      const vHolder = makeGroup(`arrow_${i + 1}_vane_holder_${v + 1}`);
      vHolder.position.set(0, 0, sp.outLen - vaneLen - 0.022 * S);
      vHolder.rotation.z = (v * Math.PI * 2) / 3;
      arrowGrp.add(vHolder);

      const vaneMesh = makeMesh(`arrow_${i + 1}_vane_${v + 1}`, vaneGeo, matFletch, false);
      vaneMesh.rotation.y = -Math.PI / 2;
      vaneMesh.position.set(0, L.rArrow * 0.72, 0);
      vHolder.add(vaneMesh);
    }

    if (sp.pierceThrough) {
      const tipMesh = makeMesh(`arrow_broadhead_${i + 1}`, broadheadGeo, matIron);
      tipMesh.rotation.x = -Math.PI / 2;
      tipMesh.position.set(0, 0, -sp.embed + 0.012 * S);
      arrowGrp.add(tipMesh);
    }
  }
  vaneGeo.dispose();
  broadheadGeo.dispose();
  nockGeo.dispose();
  rivetGeo.dispose();

  // 8. Standard Sockets & Colliders
  addSocket('top_stack', dummyOffset, [0, L.headBaseY + L.headH * 1.08, 0], [0, 0, 0], {
    accepts: ['hat', 'helmet', 'vfx_status']
  });
  addSocket('slot_1', dummyOffset, [0, L.torsoBotY + L.torsoH * 0.56, L.rTorsoChest * 0.96], [0, 0, 0], {
    accepts: ['projectile', 'vfx_impact']
  });
  addSocket('slot_2', dummyOffset, [-L.crossbarLen * 0.37, L.crossbarY - 0.05 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['shield', 'prop_small']
  });

  addAutoCollider(baseGroup, {
    name: 'col_dummy_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(dummyOffset, {
    name: 'col_dummy_body',
    type: 'capsule',
    parentNode: dummySwayPivot,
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
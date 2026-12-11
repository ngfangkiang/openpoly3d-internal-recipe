// Asset: giant_duck_toy | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'giant_duck_toy',
  name: 'Giant Duck Toy',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'bouncy_obstacle', 'decorative_landmark', 'customizable_colorway'],
  sceneTags: ['duck', 'rubber_duck', 'toy', 'giant', 'pool', 'vinyl', 'casual', 'minigame', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of the duck head for hats, mini ducks, or party toppers',
    back_seat: 'Saddle perch on the duck back behind the neck for a rider or small prop',
    front_badge: 'Chest mount point for event medallions or buoyant tow rings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_yellow',
      options: ['classic_yellow', 'bubblegum_pink', 'mint_splash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyPlumpness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.22,
      step: 0.05
    },
    accessoryPack: {
      type: 'select',
      group: 'structure',
      default: 'swim_ring',
      options: ['none', 'swim_ring', 'party_crown', 'beach_shades']
    },
    wingFlap: {
      type: 'number',
      group: 'state',
      default: 0.15,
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
      min: 0.65,
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Harbor Duck',
      values: { colorway: 'classic_yellow', accentColor: '', bodyPlumpness: 1.0, accessoryPack: 'swim_ring', wingFlap: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bath Ducky',
      values: { colorway: 'classic_yellow', accentColor: '', bodyPlumpness: 0.85, accessoryPack: 'none', wingFlap: 0.0, nightMode: false, scale: 0.70 }
    },
    grand_max: {
      label: 'Royal Giant Duck',
      values: { colorway: 'bubblegum_pink', accentColor: '#FFD166', bodyPlumpness: 1.20, accessoryPack: 'party_crown', wingFlap: 0.6, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Neon Pool Party Duck',
      values: { colorway: 'mint_splash', accentColor: '#00E5FF', bodyPlumpness: 1.05, accessoryPack: 'beach_shades', wingFlap: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Plump Retro Shades Duck',
      values: { colorway: 'classic_yellow', accentColor: '#FF3B6B', bodyPlumpness: 1.15, accessoryPack: 'beach_shades', wingFlap: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'giant_beach_ball',
    'striped_pool_float_ring',
    'poolside_lifeguard_chair',
    'inflatable_flamingo_toy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    buildStylizedEye, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_yellow', 'bubblegum_pink', 'mint_splash'], 'classic_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyPlumpness = clamp(options.bodyPlumpness, 0.85, 1.22, 1.0);
  const accessoryPack = pick(options.accessoryPack, ['none', 'swim_ring', 'party_crown', 'beach_shades'], 'swim_ring');
  const wingFlap = clamp(options.wingFlap, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.65, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyPlumpness, accessoryPack, wingFlap, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_yellow: {
      body: '#FFD43B', belly: '#FFF2B2', bill: '#FF7A2F', blush: '#FF8A80',
      trim: '#2F6FD6', trimAlt: '#FFF6E5', rubber: '#323A46', brass: '#D4A24C', glow: '#FF9E2C'
    },
    bubblegum_pink: {
      body: '#FF7EB6', belly: '#FFD6E8', bill: '#FFB703', blush: '#FF4D79',
      trim: '#7B4DFF', trimAlt: '#FFF6E5', rubber: '#3A3248', brass: '#E2B659', glow: '#FF3B6B'
    },
    mint_splash: {
      body: '#4CD4B0', belly: '#CFFAEF', bill: '#FF8C42', blush: '#FF8A80',
      trim: '#FF5C77', trimAlt: '#FFF6E5', rubber: '#2D3C42', brass: '#D4A24C', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_yellow;
  const accentHex = resolveHex(accentColor, pal.trim);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyHalfW = 0.66 * bodyPlumpness * S;
  const bodyH = 0.88 * S;
  const bodyLen = 1.96 * S;
  const keelH = 0.065 * S;
  const bodyCenterY = keelH + 0.44 * S;
  const neckBaseY = keelH + 0.78 * S;
  const neckZ = 0.42 * S;
  const headPivotY = keelH + 1.18 * S;
  const headPivotZ = 0.44 * S;
  const rHead = 0.43 * (0.92 + 0.08 * bodyPlumpness) * S;
  const headCenterLocalY = rHead * 0.62;
  const wingAnchorX = bodyHalfW * 0.84;
  const wingAnchorY = keelH + 0.54 * S;
  const wingAnchorZ = 0.04 * S;
  const rRingMajor = bodyHalfW * 1.12;
  const rRingTube = 0.19 * S;

  const L = strictLayout({
    S, bodyHalfW, bodyH, bodyLen, keelH, bodyCenterY,
    neckBaseY, neckZ, headPivotY, headPivotZ, rHead, headCenterLocalY,
    wingAnchorX, wingAnchorY, wingAnchorZ, rRingMajor, rRingTube,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matVinyl = makeMat('mat_duck_vinyl', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.04,
    clearcoat: 0.32, clearcoatRoughness: 0.28, aoMode: 'warm'
  });
  const matBelly = makeMat('mat_duck_belly', 'organic_skin', {
    color: pal.belly, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
  });
  const matBill = makeMat('mat_duck_bill', 'secondary_trim', {
    color: pal.bill, roughness: 0.40, metalness: 0.02,
    clearcoat: 0.22, clearcoatRoughness: 0.32, aoMode: 'warm'
  });
  const matBlush = makeMat('mat_duck_blush', 'organic_skin', {
    color: pal.blush, roughness: 0.46, metalness: 0.02, aoMode: 'warm'
  });
  const matAccent = makeMat('mat_duck_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
  });
  const matCream = makeMat('mat_duck_cream', 'secondary_trim', {
    color: pal.trimAlt, roughness: 0.46, metalness: 0.02, aoMode: 'warm'
  });
  const matRubber = makeMat('mat_duck_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_duck_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_duck_glass', 'glass_clear', {
    color: '#1E2D3D', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.78, depthWrite: false
  });
  const matGlow = makeMat('mat_duck_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
    const aHex = rHex(applied.accentColor, p.trim);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_duck_vinyl) matByName.mat_duck_vinyl.color.set(p.body);
    if (matByName.mat_duck_belly) matByName.mat_duck_belly.color.set(p.belly);
    if (matByName.mat_duck_bill) matByName.mat_duck_bill.color.set(p.bill);
    if (matByName.mat_duck_blush) matByName.mat_duck_blush.color.set(p.blush);
    if (matByName.mat_duck_accent) matByName.mat_duck_accent.color.set(aHex);
    if (matByName.mat_duck_cream) matByName.mat_duck_cream.color.set(p.trimAlt);
    if (matByName.mat_duck_rubber) matByName.mat_duck_rubber.color.set(p.rubber);
    if (matByName.mat_duck_brass) matByName.mat_duck_brass.color.set(p.brass);
    if (matByName.mat_duck_glow) {
      matByName.mat_duck_glow.color.set(gHex);
      setDayEmissive(matByName.mat_duck_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_duck_glow, gHex, 1.45);
    }
  });

  // Helper profile: flat-bottom plump duck hull cross-section
  const hullProfile = [];
  const pSegs = 20;
  for (let i = 0; i < pSegs; i++) {
    const a = (i / pSegs) * Math.PI * 2;
    const cx = Math.cos(a);
    let cy = Math.sin(a);
    if (cy < -0.55) cy = -0.55 + (cy + 0.55) * 0.42;
    hullProfile.push([cx, cy]);
  }

  // 1. Primary Duck Hull (Lofted S-curve from upturned tail -Z to proud chest +Z)
  const hullPath = [
    [0, L.keelH + 0.72 * S, -1.04 * S],
    [0, L.keelH + 0.56 * S, -0.78 * S],
    [0, L.keelH + 0.43 * S, -0.40 * S],
    [0, L.keelH + 0.42 * S, 0.04 * S],
    [0, L.keelH + 0.49 * S, 0.46 * S],
    [0, L.keelH + 0.52 * S, 0.74 * S],
    [0, L.keelH + 0.48 * S, 0.88 * S]
  ];
  const hullStations = [
    { t: 0.00, profile: hullProfile, scaleX: 0.06 * S, scaleY: 0.05 * S },
    { t: 0.14, profile: hullProfile, scaleX: 0.28 * bodyPlumpness * S, scaleY: 0.24 * S },
    { t: 0.34, profile: hullProfile, scaleX: 0.58 * bodyPlumpness * S, scaleY: 0.44 * S },
    { t: 0.56, profile: hullProfile, scaleX: L.bodyHalfW, scaleY: 0.48 * S },
    { t: 0.78, profile: hullProfile, scaleX: 0.54 * bodyPlumpness * S, scaleY: 0.44 * S },
    { t: 0.92, profile: hullProfile, scaleX: 0.32 * bodyPlumpness * S, scaleY: 0.30 * S },
    { t: 1.00, profile: hullProfile, scaleX: 0.08 * S, scaleY: 0.08 * S }
  ];
  const bodyGeo = makeLoftSurface(hullPath, hullStations, {
    tubularSeg: 24, radialSeg: 20, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const bodyMesh = markNamedPart(makeMesh('duck_body', bodyGeo, matVinyl));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Weighted flat vinyl keel pad resting cleanly on y = 0
  const keelGeo = makeLatheProfile([
    [0, 0],
    [0.52 * bodyPlumpness * S, 0],
    [0.56 * bodyPlumpness * S, L.keelH * 0.45],
    [0.54 * bodyPlumpness * S, L.keelH * 1.15],
    [0.44 * bodyPlumpness * S, L.keelH * 1.45],
    [0, L.keelH * 1.45]
  ], 22, [1.0, 1.0, 1.32]);
  const keelMesh = markNamedPart(makeMesh('duck_base_keel', keelGeo, matRubber));
  keelMesh.position.set(0, 0, 0.02 * S);
  animGroup.add(keelMesh);
  keelGeo.dispose();

  // Cream belly breast patch on lower front chest
  const bellyGeo = makeSmoothBlob(0.38 * S, {
    wSeg: 14, hSeg: 10, amp: 0.02, freq: 2.0,
    scaleX: 0.98 * bodyPlumpness, scaleY: 0.78, scaleZ: 0.56, seed: 3
  });
  const bellyMesh = makeMesh('duck_chest_belly', bellyGeo, matBelly);
  bellyMesh.position.set(0, L.keelH + 0.44 * S, 0.64 * S);
  animGroup.add(bellyMesh);
  bellyGeo.dispose();

  // Sculpted upturned vinyl tail feather ridges (back_34 & top_down silhouette)
  for (const [ti, tx, tzOff, rScale] of [[1, 0, -0.02, 1.0], [2, -0.11, 0.06, 0.74], [3, 0.11, 0.06, 0.74]]) {
    const tailPts = [
      [tx * bodyPlumpness * S, L.keelH + 0.58 * S, (-0.72 + tzOff) * S],
      [tx * bodyPlumpness * S * 1.08, L.keelH + 0.70 * S, (-0.94 + tzOff) * S],
      [tx * bodyPlumpness * S * 0.95, L.keelH + 0.86 * S, (-1.10 + tzOff) * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.11 * rScale * S, 0.08 * rScale * S, 0.028 * rScale * S], 10, 10, {
      profile: 'round', capEnds: true
    });
    const tailMesh = makeMesh(`duck_tail_ridge_${ti}`, tailGeo, matVinyl);
    animGroup.add(tailMesh);
    tailGeo.dispose();
  }

  // Molded dorsal rotomold seam & saddle ridge (top_down & back_34 craft detail)
  const seamPts = [
    [0, L.keelH + 0.81 * S, -0.84 * S],
    [0, L.keelH + 0.79 * S, -0.45 * S],
    [0, L.keelH + 0.83 * S, -0.05 * S],
    [0, L.keelH + 0.88 * S, 0.25 * S]
  ];
  const seamGeo = makeTaperedTube(seamPts, [0.020 * S, 0.024 * S, 0.024 * S, 0.020 * S], 12, 8, { capEnds: true });
  const seamMesh = makeMesh('duck_back_seam', seamGeo, matBelly);
  animGroup.add(seamMesh);
  seamGeo.dispose();

  // Asymmetric rear inflation/squeaker brass valve on rear-right flank (-X, -Z)
  const valveGroup = makeMesh('duck_back_valve_collar', makeLatheProfile([
    [0, 0], [0.078 * S, 0], [0.082 * S, 0.028 * S], [0.058 * S, 0.044 * S], [0, 0.044 * S]
  ], 14), matRubber);
  valveGroup.position.set(-0.36 * bodyPlumpness * S, L.keelH + 0.56 * S, -0.68 * S);
  valveGroup.rotation.set(-0.95, -0.45, 0.35);
  animGroup.add(valveGroup);

  const valveCap = markNamedPart(makeMesh('duck_squeaker_valve', makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.052 * S, 0.036 * S], [0.036 * S, 0.052 * S], [0, 0.052 * S]
  ], 14), matBrass));
  valveCap.position.set(0, 0.026 * S, 0);
  valveGroup.add(valveCap);

  const valveGlowRing = makeMesh('duck_valve_glow', new THREE.TorusGeometry(0.062 * S, 0.012 * S, 8, 16), matGlow, false);
  valveGlowRing.rotation.x = Math.PI / 2;
  valveGlowRing.position.set(0, 0.032 * S, 0);
  valveGroup.add(valveGlowRing);

  // Chest medallion frame + crisp 256px circular canvas decal + night-glow bezel
  const chestBadgeBase = markNamedPart(makeMesh('duck_chest_medallion', makeLatheProfile([
    [0, 0], [0.165 * S, 0], [0.172 * S, 0.022 * S], [0.152 * S, 0.040 * S], [0, 0.040 * S]
  ], 20), matBrass));
  chestBadgeBase.position.set(0, L.keelH + 0.50 * S, 0.85 * S);
  chestBadgeBase.rotation.x = Math.PI * 0.5 - 0.16;
  animGroup.add(chestBadgeBase);

  const chestGlowRing = makeMesh('duck_chest_glow_ring', new THREE.TorusGeometry(0.156 * S, 0.015 * S, 8, 20), matGlow, false);
  chestGlowRing.rotation.x = Math.PI / 2;
  chestGlowRing.position.set(0, 0.032 * S, 0);
  chestBadgeBase.add(chestGlowRing);

  const matChestDecal = makeCanvasDecal('mat_duck_chest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FF7A2F';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('QUACK', w * 0.5, h * 0.42, w * 0.72);
    ctx2d.fillStyle = '#FF7A2F';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('#01', w * 0.5, h * 0.68, w * 0.55);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.08, clipCircle: true });
  mountSurfaceDecal('duck_chest_badge_art', chestBadgeBase, matChestDecal, [0.27 * S, 0.27 * S], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: chestBadgeBase
  });

  // Back maker's stamp medallion (back_34 detail)
  const backStampHost = makeMesh('duck_back_stamp_plate', makeLatheProfile([
    [0, 0], [0.11 * S, 0], [0.11 * S, 0.022 * S], [0.098 * S, 0.030 * S], [0, 0.030 * S]
  ], 18), matCream);
  backStampHost.position.set(0.24 * bodyPlumpness * S, L.keelH + 0.64 * S, -0.56 * S);
  backStampHost.rotation.set(-0.55, 0.32, -0.22);
  animGroup.add(backStampHost);

  const matStampDecal = makeCanvasDecal('mat_duck_stamp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOY CO.', w * 0.5, h * 0.5, w * 0.72);
  }, { width: 192, height: 192, roughness: 0.42, metalness: 0.05, clipCircle: true });
  mountSurfaceDecal('duck_back_stamp_art', backStampHost, matStampDecal, [0.175 * S, 0.175 * S], {
    face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: backStampHost
  });

  // 2. Sculpted Neck Bridge
  const neckGeo = makeLatheProfile([
    [0, 0],
    [0.34 * bodyPlumpness * S, 0],
    [0.30 * bodyPlumpness * S, 0.14 * S],
    [0.24 * S, 0.30 * S],
    [0.26 * S, 0.44 * S],
    [0, 0.44 * S]
  ], 20, [1.0, 1.0, 1.08]);
  const neckMesh = markNamedPart(makeMesh('duck_neck', neckGeo, matVinyl));
  neckMesh.position.set(0, L.neckBaseY, L.neckZ);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  // 3. Articulated Head Pivot (Zeroed Rest Pose, order: 'YXZ')
  const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', animGroup, [0, L.headPivotY, L.headPivotZ], {
    role: 'head_look',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-20, 22], y: [-40, 40], z: [-18, 18] }
  }));
  const headOffset = makeOffsetGroup(headPivot, 'head_pose_offset', { rot: [0.04, 0, 0] });

  const headGeo = makeSmoothBlob(L.rHead, {
    wSeg: 22, hSeg: 16, amp: 0.015, freq: 2.2,
    scaleX: 1.08, scaleY: 0.96, scaleZ: 1.04, seed: 11
  });
  const headMesh = markNamedPart(makeMesh('duck_head', headGeo, matVinyl));
  headMesh.position.set(0, L.headCenterLocalY, 0);
  headOffset.add(headMesh);
  headGeo.dispose();

  // Asymmetric 3-curl crown tuft (hero asymmetry)
  const tuftSpecs = [
    { id: 1, x: -0.02 * S, z: -0.02 * S, sweepX: -0.10 * S, sweepZ: -0.18 * S, h: 0.24 * S, r: 0.072 * S },
    { id: 2, x: 0.06 * S, z: 0.03 * S, sweepX: 0.04 * S, sweepZ: -0.12 * S, h: 0.19 * S, r: 0.056 * S },
    { id: 3, x: -0.08 * S, z: -0.07 * S, sweepX: -0.14 * S, sweepZ: -0.22 * S, h: 0.16 * S, r: 0.048 * S }
  ];
  for (const tf of tuftSpecs) {
    const tGeo = makeTaperedTube([
      [tf.x, L.headCenterLocalY + L.rHead * 0.84, tf.z],
      [tf.x + tf.sweepX * 0.5, L.headCenterLocalY + L.rHead * 0.84 + tf.h * 0.72, tf.z + tf.sweepZ * 0.45],
      [tf.x + tf.sweepX, L.headCenterLocalY + L.rHead * 0.84 + tf.h, tf.z + tf.sweepZ]
    ], [tf.r, tf.r * 0.72, tf.r * 0.22], 10, 10, { capEnds: true });
    const tMesh = makeMesh(`duck_head_tuft_${tf.id}`, tGeo, matVinyl);
    headOffset.add(tMesh);
    tGeo.dispose();
  }

  // Iconic Broad Sculpted Duck Bill (Upper + Lower smiling halves)
  const billProfile = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const bx = Math.cos(a);
    let by = Math.sin(a);
    if (by < 0) by *= 0.42;
    billProfile.push([bx, by]);
  }
  const upperBillGeo = makeLoftSurface([
    [0, L.headCenterLocalY - 0.06 * S, L.rHead * 0.68],
    [0, L.headCenterLocalY - 0.08 * S, L.rHead * 1.05],
    [0, L.headCenterLocalY - 0.075 * S, L.rHead * 1.48],
    [0, L.headCenterLocalY - 0.045 * S, L.rHead * 1.78]
  ], [
    { t: 0.0, profile: billProfile, scaleX: 0.24 * S, scaleY: 0.13 * S },
    { t: 0.36, profile: billProfile, scaleX: 0.26 * S, scaleY: 0.11 * S },
    { t: 0.76, profile: billProfile, scaleX: 0.23 * S, scaleY: 0.085 * S },
    { t: 1.0, profile: billProfile, scaleX: 0.11 * S, scaleY: 0.036 * S }
  ], { tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
  const upperBill = markNamedPart(makeMesh('duck_bill_upper', upperBillGeo, matBill));
  headOffset.add(upperBill);
  upperBillGeo.dispose();

  const lowerBillGeo = makeLoftSurface([
    [0, L.headCenterLocalY - 0.125 * S, L.rHead * 0.64],
    [0, L.headCenterLocalY - 0.145 * S, L.rHead * 1.06],
    [0, L.headCenterLocalY - 0.120 * S, L.rHead * 1.54]
  ], [
    { t: 0.0, profile: 'circle', scaleX: 0.20 * S, scaleY: 0.075 * S },
    { t: 0.55, profile: 'circle', scaleX: 0.20 * S, scaleY: 0.064 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.10 * S, scaleY: 0.028 * S }
  ], { tubularSeg: 12, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
  const lowerBill = markNamedPart(makeMesh('duck_bill_lower', lowerBillGeo, matBill));
  headOffset.add(lowerBill);
  lowerBillGeo.dispose();

  // Subtle bill nostrils
  const nostrilGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.8, scaleY: 0.6, scaleZ: 1.3 });
  for (const sx of [-1, 1]) {
    const nostril = makeMesh(`duck_nostril_${sx > 0 ? 'l' : 'r'}`, nostrilGeo, matRubber);
    nostril.position.set(sx * 0.068 * S, L.headCenterLocalY - 0.015 * S, L.rHead * 1.10);
    headOffset.add(nostril);
  }
  nostrilGeo.dispose();

  // Expressive Glossy Vinyl Eyes + Rosy Cheeks
  const rEye = 0.092 * S;
  const blushGeo = makeSmoothBlob(0.088 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.18, scaleY: 0.72, scaleZ: 0.42 });
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const eyeRes = buildStylizedEye(`duck_eye_${sideTag}`, {
      radius: rEye,
      irisColor: '#1B222E',
      scleraColor: '#FFFFFF',
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      showLash: true,
      skinMat: matVinyl
    });
    eyeRes.group.position.set(sx * L.rHead * 0.54, L.headCenterLocalY + L.rHead * 0.18, L.rHead * 0.80);
    eyeRes.group.rotation.set(-0.08, sx * 0.42, 0);
    headOffset.add(eyeRes.group);

    const blush = makeMesh(`duck_blush_${sideTag}`, blushGeo, matBlush);
    blush.position.set(sx * L.rHead * 0.72, L.headCenterLocalY - L.rHead * 0.08, L.rHead * 0.62);
    blush.rotation.set(0, sx * 0.68, 0);
    headOffset.add(blush);
  }
  blushGeo.dispose();

  // 4. Articulated Sculpted Wings (Zeroed Rest Pose + makeOffsetGroup for wingFlap)
  const wingProfile = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    wingProfile.push([Math.cos(a) * 0.45, Math.sin(a)]);
  }
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${sideTag}_pivot`, animGroup, [
      sx * L.wingAnchorX, L.wingAnchorY, L.wingAnchorZ
    ], {
      role: 'wing_flap',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z', 'y'],
      limitsDeg: sx > 0 ? { z: [-12, 48], y: [-24, 15] } : { z: [-48, 12], y: [-15, 24] }
    }));
    const wingOffset = makeOffsetGroup(wingPivot, `wing_${sideTag}_offset`, {
      rot: [0, -sx * wingFlap * 0.18, sx * wingFlap * 0.52]
    });

    const wGeo = makeLoftSurface([
      [-sx * 0.05 * S, 0, 0.24 * S],
      [sx * 0.08 * S, -0.02 * S, 0.0],
      [sx * 0.13 * S, 0.02 * S, -0.34 * S],
      [sx * 0.06 * S, 0.09 * S, -0.62 * S]
    ], [
      { t: 0.0, profile: wingProfile, scaleX: 0.10 * S, scaleY: 0.14 * S },
      { t: 0.36, profile: wingProfile, scaleX: 0.18 * S, scaleY: 0.26 * S },
      { t: 0.74, profile: wingProfile, scaleX: 0.16 * S, scaleY: 0.22 * S },
      { t: 1.0, profile: wingProfile, scaleX: 0.05 * S, scaleY: 0.08 * S }
    ], { tubularSeg: 16, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const wMesh = markNamedPart(makeMesh(`duck_wing_${sideTag}`, wGeo, matVinyl));
    wingOffset.add(wMesh);
    wGeo.dispose();

    // 2 molded vinyl feather ribs along each wing for rich side/top relief
    for (const [ri, yOff, zEnd] of [[1, 0.08, -0.54], [2, -0.07, -0.46]]) {
      const ribGeo = makeTaperedTube([
        [sx * 0.06 * S, yOff * S, 0.08 * S],
        [sx * 0.165 * S, (yOff + 0.02) * S, (zEnd * 0.5) * S],
        [sx * 0.11 * S, (yOff + 0.06) * S, zEnd * S]
      ], [0.028 * S, 0.036 * S, 0.016 * S], 10, 8, { capEnds: true });
      const ribMesh = makeMesh(`duck_wing_${sideTag}_rib_${ri}`, ribGeo, matBelly);
      wingOffset.add(ribMesh);
      ribGeo.dispose();
    }
  }

  // 5. Structure Knob: accessoryPack ('swim_ring' | 'party_crown' | 'beach_shades' | 'none')
  if (accessoryPack === 'swim_ring') {
    const ringY = L.rRingTube;
    const ringMainGeo = new THREE.TorusGeometry(L.rRingMajor, L.rRingTube, 14, 32);
    const ringMain = markNamedPart(makeMesh('duck_swim_ring', ringMainGeo, matCream));
    ringMain.rotation.x = Math.PI / 2;
    ringMain.position.set(0, ringY, -0.02 * S);
    ringMain.scale.set(1.0, 1.18, 1.0);
    animGroup.add(ringMain);
    ringMainGeo.dispose();

    // 6 raised colorful stripe bands around the inflatable float ring
    const stripeGeo = new THREE.TorusGeometry(L.rRingTube * 1.03, 0.032 * S, 8, 16);
    for (let si = 0; si < 6; si++) {
      const ang = (si / 6) * Math.PI * 2 + 0.25;
      const sxPos = Math.cos(ang) * L.rRingMajor;
      const szPos = -0.02 * S + Math.sin(ang) * L.rRingMajor * 1.18;
      const band = makeMesh(`duck_ring_stripe_${si + 1}`, stripeGeo, si % 2 === 0 ? matAccent : matBill);
      band.position.set(sxPos, ringY, szPos);
      band.rotation.y = -ang;
      animGroup.add(band);
    }
    stripeGeo.dispose();

    // Front brass tow cleat + glowing buoy ring on the swim ring
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.08 * S, 0.10 * S, 0.018 * S, 2, 2.5));
    const cleat = makeMesh('duck_ring_tow_cleat', cleatGeo, matRubber);
    cleat.position.set(0, ringY + L.rRingTube * 0.45, -0.02 * S + (L.rRingMajor * 1.18 + L.rRingTube * 0.72));
    animGroup.add(cleat);
    cleatGeo.dispose();

    const towRing = makeMesh('duck_ring_tow_loop', new THREE.TorusGeometry(0.065 * S, 0.016 * S, 8, 16), matBrass);
    towRing.position.set(0, ringY + L.rRingTube * 0.42, -0.02 * S + (L.rRingMajor * 1.18 + L.rRingTube * 0.96));
    animGroup.add(towRing);

    const floatValve = makeMesh('duck_ring_valve', makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.044 * S, 0.055 * S], [0.030 * S, 0.072 * S], [0, 0.072 * S]
    ], 12), matBrass);
    floatValve.position.set(L.rRingMajor * 0.76, ringY + L.rRingTube * 0.88, 0.48 * S);
    animGroup.add(floatValve);
  } else if (accessoryPack === 'party_crown') {
    const crownGroup = markNamedPart(makeMesh('duck_crown_band', makeLatheProfile([
      [0, 0], [0.22 * S, 0], [0.25 * S, 0.12 * S], [0.23 * S, 0.14 * S], [0, 0.14 * S]
    ], 20), matBrass));
    crownGroup.position.set(0.05 * S, L.headCenterLocalY + L.rHead * 0.86, 0.02 * S);
    crownGroup.rotation.set(0.06, 0.18, -0.16);
    headOffset.add(crownGroup);

    const prongGeo = makeLatheProfile([
      [0, 0], [0.058 * S, 0], [0.042 * S, 0.13 * S], [0.014 * S, 0.19 * S], [0, 0.19 * S]
    ], 10);
    const tipOrbGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.01 });
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    for (let ci = 0; ci < 5; ci++) {
      const a = (ci / 5) * Math.PI * 2;
      const px = Math.cos(a) * 0.21 * S;
      const pz = Math.sin(a) * 0.21 * S;
      const prong = makeMesh(`duck_crown_prong_${ci + 1}`, prongGeo, matBrass);
      prong.position.set(px, 0.10 * S, pz);
      crownGroup.add(prong);

      const orb = makeMesh(`duck_crown_orb_${ci + 1}`, tipOrbGeo, matBrass);
      orb.position.set(px, 0.29 * S, pz);
      crownGroup.add(orb);

      const gem = makeMesh(`duck_crown_gem_${ci + 1}`, gemGeo, matGlow, false);
      gem.position.set(Math.cos(a) * 0.245 * S, 0.075 * S, Math.sin(a) * 0.245 * S);
      crownGroup.add(gem);
    }
    prongGeo.dispose(); tipOrbGeo.dispose(); gemGeo.dispose();

    // Scalloped royal neck ruff around neck base
    const ruffGeo = new THREE.TorusGeometry(0.32 * S, 0.068 * S, 10, 22);
    const ruff = markNamedPart(makeMesh('duck_royal_ruff', ruffGeo, matAccent));
    ruff.rotation.x = Math.PI / 2;
    ruff.position.set(0, L.neckBaseY + 0.12 * S, L.neckZ);
    animGroup.add(ruff);
    ruffGeo.dispose();
  } else if (accessoryPack === 'beach_shades') {
    const shadesY = L.headCenterLocalY + L.rHead * 0.19;
    const shadesZ = L.rHead * 0.94;
    const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.17 * S, 0.048 * S, 0.032 * S, 2, 2.4));
    const lensGeo = makeRoundedBox(0.185 * S, 0.12 * S, 0.022 * S, 0.022 * S, 2, 2.4);
    const templeGeo = makeRoundedBox(0.032 * S, 0.044 * S, 0.42 * S, 0.010 * S, 1, 2.6);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const frame = markNamedPart(makeMesh(`duck_shades_frame_${sideTag}`, frameGeo, matAccent));
      frame.position.set(sx * 0.185 * S, shadesY, shadesZ);
      frame.rotation.y = sx * 0.22;
      headOffset.add(frame);

      const lens = makeMesh(`duck_shades_lens_${sideTag}`, lensGeo, matGlass, false);
      lens.position.set(0, 0, 0.018 * S);
      frame.add(lens);

      const temple = makeMesh(`duck_shades_temple_${sideTag}`, templeGeo, matAccent);
      temple.position.set(sx * 0.36 * S, shadesY + 0.02 * S, shadesZ - 0.24 * S);
      temple.rotation.y = sx * 0.16;
      headOffset.add(temple);
    }
    frameGeo.dispose(); lensGeo.dispose(); templeGeo.dispose();

    const bridgeGeo = makeRoundedBox(0.16 * S, 0.042 * S, 0.042 * S, 0.012 * S, 1, 2.6);
    const bridge = makeMesh('duck_shades_bridge', bridgeGeo, matAccent);
    bridge.position.set(0, shadesY + 0.035 * S, shadesZ + 0.02 * S);
    headOffset.add(bridge);
    bridgeGeo.dispose();

    // Chunky vinyl bow tie at front neck
    const bowY = L.neckBaseY + 0.10 * S;
    const bowZ = L.neckZ + 0.30 * S;
    const bowKnotGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.0, scaleY: 0.9, scaleZ: 0.72 });
    const bowKnot = markNamedPart(makeMesh('duck_bowtie_knot', bowKnotGeo, matAccent));
    bowKnot.position.set(0, bowY, bowZ);
    animGroup.add(bowKnot);
    bowKnotGeo.dispose();

    const bowWingGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.45 });
    for (const sx of [-1, 1]) {
      const bowWing = makeMesh(`duck_bowtie_${sx > 0 ? 'l' : 'r'}`, bowWingGeo, matAccent);
      bowWing.position.set(sx * 0.13 * S, bowY, bowZ - 0.02 * S);
      bowWing.rotation.set(0, -sx * 0.24, sx * 0.12);
      animGroup.add(bowWing);
    }
    bowWingGeo.dispose();
  }

  // Sockets & Analytical Colliders
  const crownTopY = accessoryPack === 'party_crown'
    ? L.headCenterLocalY + L.rHead * 1.18
    : L.headCenterLocalY + L.rHead * 0.96;
  addSocket('top_stack', headOffset, [0, crownTopY, 0], [0, 0, 0], {
    accepts: ['hat', 'prop_small', 'pickup']
  });
  addSocket('back_seat', animGroup, [0, L.keelH + 0.86 * S, -0.18 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('front_badge', animGroup, [0, L.keelH + 0.50 * S, 0.91 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_duck_body',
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
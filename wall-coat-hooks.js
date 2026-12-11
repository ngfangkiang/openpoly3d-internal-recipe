// Asset: wall_coat_hooks | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: wall-back

export const meta = {
  id: 'wall_coat_hooks',
  name: 'Wall Coat Hooks',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'hanging_storage', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['interior', 'entryway', 'coat_rack', 'hooks', 'wall_mount', 'wood', 'brass', 'furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the entryway display ledge for small decor, keys, or mail',
    slot_1: 'Hanging coat and bag hook cradle (indexed across active hooks)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'nordic_oak', 'slate_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    railWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 1.04,
      step: 0.08
    },
    hookCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasTopShelf: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut & Brass Entryway Rack',
      values: { colorway: 'walnut_brass', accentColor: '', railWidth: 0.72, hookCount: 4, hasTopShelf: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Hook Oak Rail',
      values: { colorway: 'nordic_oak', accentColor: '', railWidth: 0.56, hookCount: 3, hasTopShelf: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand 6-Hook Hallway Shelf',
      values: { colorway: 'walnut_brass', accentColor: '', railWidth: 1.04, hookCount: 6, hasTopShelf: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Warm Glow Slate Entryway',
      values: { colorway: 'slate_iron', accentColor: '#FF9E2C', railWidth: 0.80, hookCount: 5, hasTopShelf: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Slate Hook Bar',
      values: { colorway: 'slate_iron', accentColor: '#00E5FF', railWidth: 0.88, hookCount: 4, hasTopShelf: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'entryway_storage_bench',
    'wall_mounted_mirror',
    'ceramic_umbrella_stand',
    'hallway_console_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'slate_iron'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const railWidth = clamp(options.railWidth, 0.56, 1.04, 0.72);
  const hookCount = clampInt(options.hookCount, 3, 6, 4);
  const hasTopShelf = options.hasTopShelf !== undefined ? Boolean(options.hasTopShelf) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, railWidth, hookCount, hasTopShelf, nightMode, scale: S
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
    walnut_brass: { wood: '#7D4E2D', woodDark: '#56341C', metal: '#D4A24C', iron: '#3A414A', ceramic: '#FFF6E5', leather: '#5A3A22', glow: '#FF9E2C' },
    nordic_oak:   { wood: '#C89E6E', woodDark: '#9A744B', metal: '#B8C4D0', iron: '#4E5662', ceramic: '#EEF5FB', leather: '#8B5A32', glow: '#FFF2A6' },
    slate_iron:   { wood: '#434A56', woodDark: '#2E333B', metal: '#C6A15B', iron: '#282D36', ceramic: '#E8EDF2', leather: '#6E4726', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const boardW = railWidth * S;
  const boardH = (hasTopShelf ? 0.22 : 0.165) * S;
  const boardD = 0.028 * S;
  const trimD = 0.012 * S;
  const shelfW = boardW + 0.032 * S;
  const shelfH = 0.026 * S;
  const shelfD = 0.145 * S;
  const shelfY = boardH * 0.5 + shelfH * 0.5 - 0.004 * S;
  const shelfTopY = shelfY + shelfH * 0.5;
  const shelfCenterZ = boardD * 0.5 + shelfD * 0.5 - 0.012 * S;
  const frontFaceZ = boardD * 0.5 + trimD;
  const hookY = hasTopShelf ? -0.016 * S : 0.0;
  const rHookTube = 0.0082 * S;
  const rTipUpper = 0.0145 * S;
  const rTipLower = 0.0115 * S;
  const rScrew = 0.0065 * S;
  const rGalleryPost = 0.0058 * S;
  const smoothness = roleProfile ? roleProfile.smoothness : 2.35;

  const L = strictLayout({
    S, boardW, boardH, boardD, trimD, shelfW, shelfH, shelfD,
    shelfY, shelfTopY, shelfCenterZ, frontFaceZ, hookY,
    rHookTube, rTipUpper, rTipLower, rScrew, rGalleryPost, smoothness,
    hookCount, hasTopShelf
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood' });
  const matMetal = makeMat('mat_rack_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
  const matCeramic = makeMat('mat_rack_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.16, metalness: 0.04 });
  const matLeather = makeMat('mat_rack_leather', 'cloth_accent', { color: pal.leather, roughness: 0.72, metalness: 0.02, microKind: 'leather' });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', { color: '#262A30', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_ceramic) matByName.mat_rack_ceramic.color.set(p.ceramic);
    if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rack_glow, gHex, 0.08);
      setNightEmissive(matByName.mat_rack_glow, gHex, 1.35);
    }
  });

  const backplateGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.008 * S, 2, L.smoothness);
  const backplateMesh = markNamedPart(makeMesh('rack_backplate', backplateGeo, matWood));
  backplateMesh.position.set(0, 0, 0);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  const frontPanelGeo = makeRecessedPanel(
    L.boardW - 0.044 * S, L.boardH - 0.036 * S, L.trimD,
    0.016 * S, 0.005 * S, 0.004 * S, { upAxis: '+z' }
  );
  const frontPanelMesh = markNamedPart(makeMesh('rack_front_trim_panel', frontPanelGeo, matWoodDark));
  frontPanelMesh.position.set(0, 0, L.boardD * 0.5 + L.trimD * 0.5 - 0.002 * S);
  animGroup.add(frontPanelMesh);
  frontPanelGeo.dispose();

  const moldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.016 * S, 0.016 * S, L.boardD + 0.014 * S, 0.005 * S, 2, 2.5));
  const moldTop = makeMesh('rack_molding_top', moldGeo, matWoodDark);
  moldTop.position.set(0, L.boardH * 0.5 - 0.004 * S, 0.005 * S);
  const moldBot = makeMesh('rack_molding_bot', moldGeo, matWoodDark);
  moldBot.position.set(0, -L.boardH * 0.5 + 0.004 * S, 0.005 * S);
  animGroup.add(moldTop, moldBot);
  moldGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.boardH - 0.020 * S, L.boardD + 0.010 * S, 0.005 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`rack_endcap_${sgn > 0 ? 'l' : 'r'}`, endCapGeo, matWoodDark);
    cap.position.set(sgn * (L.boardW * 0.5 - 0.008 * S), 0, 0.003 * S);
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  const nameplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.024 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  const nameplateMesh = markNamedPart(makeMesh('rack_nameplate_frame', nameplateGeo, matMetal));
  mountOnBounds(nameplateMesh, frontPanelMesh, '+z', 0.001 * S, [0, L.boardH * 0.5 - 0.032 * S, 0], animGroup);
  nameplateGeo.dispose();

  const matNameplateDecal = makeCanvasDecal('mat_rack_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E4B85A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF2D6';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER NO.04', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('rack_nameplate_decal', nameplateMesh, matNameplateDecal, [0.080 * S, 0.018 * S], {
    face: '+z',
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  const cleatGeo = makeRoundedBox(L.boardW * 0.72, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.6);
  const rearCleat = markNamedPart(makeMesh('rack_rear_cleat', cleatGeo, matWoodDark));
  rearCleat.position.set(0, L.boardH * 0.16, -L.boardD * 0.5 - 0.003 * S);
  animGroup.add(rearCleat);
  cleatGeo.dispose();

  const keyholeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014 * S, 0.022 * S], [0.014 * S, 0.022 * S], [0.016 * S, -0.022 * S], [-0.016 * S, -0.022 * S]],
    0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const bumperGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.009 * S, 0.006 * S], [0, 0.006 * S]], 10);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const kx = sgn * (L.boardW * 0.38);
    const kh = makeMesh(`rack_keyhole_${tag}`, keyholeGeo, matIron);
    kh.position.set(kx, L.boardH * 0.16, -L.boardD * 0.5 - 0.003 * S);
    const bump = makeMesh(`rack_bumper_${tag}`, bumperGeo, matRubber);
    bump.rotation.x = -Math.PI * 0.5;
    bump.position.set(kx, -L.boardH * 0.32, -L.boardD * 0.5 - 0.001 * S);
    animGroup.add(kh, bump);
  }
  keyholeGeo.dispose();
  bumperGeo.dispose();

  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [0, 0.036 * S], [0.020 * S, 0.024 * S], [0.018 * S, -0.022 * S],
      [0, -0.034 * S], [-0.018 * S, -0.022 * S], [-0.020 * S, 0.024 * S]
    ],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const screwGeo = new THREE.SphereGeometry(L.rScrew, 8, 6);
  const upperTipGeo = makeLatheProfile([
    [0, -L.rTipUpper * 0.9], [L.rTipUpper * 0.68, -L.rTipUpper * 0.72],
    [L.rTipUpper, 0], [L.rTipUpper * 0.72, L.rTipUpper * 0.74], [0, L.rTipUpper * 0.96]
  ], 12);
  const lowerTipGeo = makeLatheProfile([
    [0, -L.rTipLower * 0.9], [L.rTipLower * 0.68, -L.rTipLower * 0.72],
    [L.rTipLower, 0], [L.rTipLower * 0.72, L.rTipLower * 0.74], [0, L.rTipLower * 0.96]
  ], 10);

  const upperHookGeo = makeTaperedTube([
    [0, 0.006 * S, -0.008 * S],
    [0, 0.008 * S, 0.024 * S],
    [0, -0.004 * S, 0.056 * S],
    [0, 0.018 * S, 0.088 * S],
    [0, 0.056 * S, 0.094 * S],
    [0, 0.072 * S, 0.084 * S]
  ], [L.rHookTube * 1.15, L.rHookTube, L.rHookTube * 0.92, L.rHookTube * 0.85, L.rHookTube * 0.78, L.rHookTube * 0.72], 14, 10, { capEnds: true });

  const lowerHookGeo = makeTaperedTube([
    [0, -0.014 * S, -0.008 * S],
    [0, -0.020 * S, 0.020 * S],
    [0, -0.036 * S, 0.046 * S],
    [0, -0.024 * S, 0.064 * S],
    [0, -0.006 * S, 0.066 * S]
  ], [L.rHookTube * 1.0, L.rHookTube * 0.88, L.rHookTube * 0.80, L.rHookTube * 0.72, L.rHookTube * 0.66], 12, 8, { capEnds: true });

  const spanInner = L.boardW - 0.14 * S;
  for (let i = 0; i < L.hookCount; i++) {
    const t = L.hookCount === 1 ? 0.5 : i / (L.hookCount - 1);
    const hx = -spanInner * 0.5 + t * spanInner;
    const hz = L.frontFaceZ - 0.002 * S;
    const idx = i + 1;

    const plate = markNamedPart(makeMesh(`hook_plate_${idx}`, escutcheonGeo, matMetal));
    plate.position.set(hx, L.hookY, hz + 0.002 * S);
    animGroup.add(plate);

    const screwTop = makeMesh(`hook_screw_top_${idx}`, screwGeo, matIron);
    screwTop.position.set(hx, L.hookY + 0.022 * S, hz + 0.008 * S);
    const screwBot = makeMesh(`hook_screw_bot_${idx}`, screwGeo, matIron);
    screwBot.position.set(hx, L.hookY - 0.022 * S, hz + 0.008 * S);
    animGroup.add(screwTop, screwBot);

    const upperProng = markNamedPart(makeMesh(`hook_upper_${idx}`, upperHookGeo, matMetal));
    upperProng.position.set(hx, L.hookY, hz + 0.004 * S);
    animGroup.add(upperProng);

    const upperTip = makeMesh(`hook_tip_upper_${idx}`, upperTipGeo, matCeramic);
    upperTip.position.set(hx, L.hookY + 0.074 * S, hz + 0.086 * S);
    animGroup.add(upperTip);

    const lowerProng = makeMesh(`hook_lower_${idx}`, lowerHookGeo, matMetal);
    lowerProng.position.set(hx, L.hookY, hz + 0.004 * S);
    animGroup.add(lowerProng);

    const lowerTip = makeMesh(`hook_tip_lower_${idx}`, lowerTipGeo, matCeramic);
    lowerTip.position.set(hx, L.hookY - 0.004 * S, hz + 0.068 * S);
    animGroup.add(lowerTip);

    addSocket(`slot_${idx}`, animGroup, [hx, L.hookY + 0.032 * S, hz + 0.072 * S], [0, 0, 0], {
      accepts: ['hat', 'backpack', 'cape_gear', 'prop_small']
    });
  }
  escutcheonGeo.dispose();
  screwGeo.dispose();
  upperTipGeo.dispose();
  lowerTipGeo.dispose();
  upperHookGeo.dispose();
  lowerHookGeo.dispose();

  if (L.hasTopShelf) {
    const shelfGeo = makeRoundedBox(L.shelfW, L.shelfH, L.shelfD, 0.008 * S, 2, L.smoothness);
    const shelfMesh = markNamedPart(makeMesh('rack_top_shelf', shelfGeo, matWood));
    shelfMesh.position.set(0, L.shelfY, L.shelfCenterZ);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [0, 0], [0.108 * S, 0], [0.098 * S, -0.022 * S],
        [0.048 * S, -0.046 * S], [0.024 * S, -0.098 * S], [0, -0.108 * S]
      ],
      0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    for (const sgn of [-1, 1]) {
      const corbel = markNamedPart(makeMesh(`rack_corbel_${sgn > 0 ? 'l' : 'r'}`, corbelGeo, matWoodDark));
      corbel.position.set(sgn * (L.boardW * 0.5 - 0.052 * S), L.shelfY - L.shelfH * 0.5 + 0.006 * S, L.boardD * 0.5 - 0.006 * S);
      animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const postGeo = makeLatheProfile([
      [0, 0], [L.rGalleryPost * 1.45, 0], [L.rGalleryPost * 1.15, 0.010 * S],
      [L.rGalleryPost * 0.88, 0.036 * S], [L.rGalleryPost * 1.35, 0.044 * S], [0, 0.050 * S]
    ], 10);
    const railZ = L.shelfCenterZ + L.shelfD * 0.5 - 0.018 * S;
    const postXs = [-L.shelfW * 0.44, 0, L.shelfW * 0.44];
    for (const [pIdx, px] of postXs.entries()) {
      const post = makeMesh(`rack_gallery_post_${pIdx + 1}`, postGeo, matMetal);
      post.position.set(px, L.shelfTopY - 0.003 * S, railZ);
      animGroup.add(post);
    }
    postGeo.dispose();

    makeStrutBetween(
      'rack_gallery_bar',
      [-L.shelfW * 0.44, L.shelfTopY + 0.036 * S, railZ],
      [L.shelfW * 0.44, L.shelfTopY + 0.036 * S, railZ],
      0.0046 * S, matMetal, { parent: animGroup, embed: 0.004 * S }
    );

    const bowlX = -L.shelfW * 0.25;
    const bowlGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.056 * S, 0.018 * S], [0.060 * S, 0.034 * S],
      [0.052 * S, 0.034 * S], [0.046 * S, 0.016 * S], [0.036 * S, 0.008 * S], [0, 0.008 * S]
    ], 16);
    const catchallBowl = markNamedPart(makeMesh('shelf_catchall_bowl', bowlGeo, matCeramic));
    catchallBowl.position.set(bowlX, L.shelfTopY - 0.002 * S, L.shelfCenterZ + 0.004 * S);
    animGroup.add(catchallBowl);
    bowlGeo.dispose();

    const keyRing = makeMesh('shelf_key_ring', new THREE.TorusGeometry(0.015 * S, 0.0032 * S, 8, 14), matMetal);
    keyRing.rotation.set(Math.PI * 0.44, 0.25, 0.15);
    keyRing.position.set(bowlX + 0.010 * S, L.shelfTopY + 0.014 * S, L.shelfCenterZ + 0.012 * S);
    animGroup.add(keyRing);

    const fobGeo = makeRoundedBox(0.032 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.5);
    const leatherFob = makeMesh('shelf_leather_fob', fobGeo, matLeather);
    leatherFob.position.set(bowlX - 0.012 * S, L.shelfTopY + 0.012 * S, L.shelfCenterZ - 0.004 * S);
    leatherFob.rotation.y = (rand() - 0.5) * 0.35 + 0.4;
    animGroup.add(leatherFob);
    fobGeo.dispose();

    const frameX = L.shelfW * 0.24;
    const frameTiltY = -0.18 + (rand() - 0.5) * 0.06;
    const miniFrameGeo = makeRecessedPanel(0.115 * S, 0.145 * S, 0.016 * S, 0.014 * S, 0.007 * S, 0.003 * S, { upAxis: '+z' });
    const miniFrame = markNamedPart(makeMesh('shelf_mini_frame', miniFrameGeo, matWoodDark));
    miniFrame.position.set(frameX, L.shelfTopY + 0.070 * S, L.shelfCenterZ - 0.018 * S);
    miniFrame.rotation.set(-0.14, frameTiltY, 0);
    animGroup.add(miniFrame);
    miniFrameGeo.dispose();

    const matArtDecal = makeCanvasDecal('mat_shelf_art_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F6EFE2';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#3B6E52';
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5, h * 0.52, w * 0.24, h * 0.30, -0.25, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#E8D8B8';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.38, h * 0.76);
      ctx2d.lineTo(w * 0.62, h * 0.28);
      ctx2d.stroke();
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.72, h * 0.24, w * 0.09, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 320, roughness: 0.42, metalness: 0.02, transparent: false });
    mountSurfaceDecal('shelf_mini_art', miniFrame, matArtDecal, [0.084 * S, 0.112 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.006 * S,
      surfaceOffset: 0.002 * S,
      parent: animGroup
    });

    const ledHousingGeo = makeRoundedBox(L.boardW * 0.68, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.6);
    const ledHousing = makeMesh('shelf_led_housing', ledHousingGeo, matIron);
    ledHousing.position.set(0, L.shelfY - L.shelfH * 0.5 - 0.004 * S, L.boardD * 0.5 + 0.032 * S);
    animGroup.add(ledHousing);
    ledHousingGeo.dispose();

    const ledStripGeo = makeRoundedBox(L.boardW * 0.64, 0.005 * S, 0.010 * S, 0.002 * S, 1, 2.6);
    const ledStrip = markNamedPart(makeMesh('shelf_led_strip', ledStripGeo, matGlow, false));
    ledStrip.position.set(0, L.shelfY - L.shelfH * 0.5 - 0.008 * S, L.boardD * 0.5 + 0.032 * S);
    animGroup.add(ledStrip);
    ledStripGeo.dispose();

    addSocket('top_stack', animGroup, [0, L.shelfTopY, L.shelfCenterZ], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_coat_rack_main',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}
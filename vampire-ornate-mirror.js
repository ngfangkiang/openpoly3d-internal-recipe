// Asset: vampire_ornate_mirror | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Gothic standing cheval mirror with tilting bat-crest arch, twin candle sconces, and secret relic drawer.
export const meta = {
  id: 'vampire_ornate_mirror',
  name: 'Vampire Ornate Mirror',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'reflective_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'vampire', 'gothic', 'mirror', 'ornate', 'haunted', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside secret plinth relic drawer for rings, vials, or cursed pickups',
    top_stack: 'Plinth front ledge for placing small candles, keys, or gothic trinkets',
    slot_1: 'Mirror surface focal anchor for cursed mist or reflection status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_gothic',
      options: ['crimson_gothic', 'obsidian_silver', 'gilded_coven']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mirrorHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.45,
      max: 2.25,
      step: 0.05
    },
    hasSideSconces: {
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
      label: 'Crimson Gothic Mirror',
      values: { colorway: 'crimson_gothic', accentColor: '', mirrorHeight: 1.85, hasSideSconces: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Crypt Dressing Mirror',
      values: { colorway: 'obsidian_silver', accentColor: '', mirrorHeight: 1.45, hasSideSconces: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Coven Cheval',
      values: { colorway: 'gilded_coven', accentColor: '', mirrorHeight: 2.25, hasSideSconces: true, openAmount: 0.6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Blood Moon Awakening',
      values: { colorway: 'crimson_gothic', accentColor: '#FF3B6B', mirrorHeight: 1.95, hasSideSconces: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stark Silvered Glass',
      values: { colorway: 'obsidian_silver', accentColor: '#00E5FF', mirrorHeight: 2.05, hasSideSconces: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vampire_candelabra_stand',
    'gothic_velvet_coffin',
    'cursed_blood_chalice',
    'ornate_gothic_bookshelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_gothic', 'obsidian_silver', 'gilded_coven'], 'crimson_gothic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mirrorHeight = clamp(options.mirrorHeight, 1.45, 2.25, 1.85);
  const hasSideSconces = options.hasSideSconces !== undefined ? Boolean(options.hasSideSconces) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, mirrorHeight, hasSideSconces, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    crimson_gothic:  { wood: '#3D1E26', velvet: '#6B182B', filigree: '#C99A49', iron: '#2B2D36', mirror: '#3A4654', wax: '#F2E8D5', gem: '#FF3B6B' },
    obsidian_silver: { wood: '#262830', velvet: '#3A2348', filigree: '#B8C4D4', iron: '#1E2129', mirror: '#364456', wax: '#EAE6F0', gem: '#00E5FF' },
    gilded_coven:    { wood: '#4A2B1D', velvet: '#7A1F2E', filigree: '#E2B44B', iron: '#352A26', mirror: '#424C56', wax: '#F7ECD5', gem: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_gothic;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const totalH = mirrorHeight * S;
  const footH = 0.085 * S;
  const plinthW = 0.94 * S;
  const plinthH = 0.24 * S;
  const plinthD = 0.44 * S;
  const plinthTopY = footH + plinthH;
  const postX = plinthW * 0.43;
  const frameOuterW = plinthW * 0.72;
  const frameBorder = 0.072 * S;
  const frameD = 0.078 * S;
  const frameBottomClear = 0.085 * S;
  const frameBottomY = plinthTopY + frameBottomClear;
  const crestReserve = 0.22 * S;
  const frameH = Math.max(0.76 * S, totalH - frameBottomY - crestReserve);
  const frameHalfH = frameH * 0.5;
  const tiltY = frameBottomY + frameHalfH;
  const postTopY = tiltY + frameHalfH * 0.42;
  const innerW = frameOuterW - frameBorder * 2;
  const innerH = frameH - frameBorder * 2;
  const drawerW = plinthW - 0.12 * S;
  const drawerH = plinthH - 0.085 * S;
  const drawerD = plinthD * 0.68;
  const drawerY = footH + plinthH * 0.5;
  const drawerZ = plinthD * 0.5 - drawerD * 0.5 - 0.012 * S;
  const drawerMaxSlide = drawerD * 0.72;
  const sconceY = tiltY + 0.08 * S;
  const rPost = 0.036 * S;

  const L = strictLayout({
    S, totalH, footH, plinthW, plinthH, plinthD, plinthTopY, postX,
    frameOuterW, frameBorder, frameD, frameBottomY, frameH, frameHalfH,
    tiltY, postTopY, innerW, innerH, drawerW, drawerH, drawerD,
    drawerY, drawerZ, drawerMaxSlide, sconceY, rPost
  });

  const matWood = makeMat('mat_mirror_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_mirror_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matFiligree = makeMat('mat_mirror_filigree', 'metal_hardware', {
    color: pal.filigree, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_mirror_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matMirrorBack = makeMat('mat_mirror_silver', 'primary_surface', {
    color: pal.mirror, roughness: 0.16, metalness: 0.52, hdrMetalness: 0.88
  });
  const matMirrorGlass = makeMat('mat_mirror_glass', 'glass_clear', {
    color: '#A9D6EE', roughness: 0.08, metalness: 0.24,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matWax = makeMat('mat_candle_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.46, metalness: 0.02
  });
  const matGem = makeMat('mat_vampire_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.42 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.42,
    nightUseAccent: true
  });

  const matMirrorDecal = makeCanvasDecal('mat_mirror_rune_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#1B2230');
    grad.addColorStop(0.45, '#3A4A60');
    grad.addColorStop(0.65, '#253042');
    grad.addColorStop(1, '#121620');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(210, 232, 255, 0.22)';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.moveTo(-20, h * 0.34);
    ctx2d.lineTo(w + 20, h * 0.10);
    ctx2d.moveTo(-20, h * 0.48);
    ctx2d.lineTo(w + 20, h * 0.24);
    ctx2d.stroke();

    ctx2d.strokeStyle = 'rgba(220, 175, 110, 0.45)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.strokeStyle = 'rgba(255, 92, 132, 0.58)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, w * 0.22, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(255, 92, 132, 0.42)';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, w * 0.14, 0.3, Math.PI * 1.65);
    ctx2d.fill();

    ctx2d.strokeStyle = 'rgba(255, 180, 195, 0.36)';
    ctx2d.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.23, h * 0.34 + Math.sin(a) * w * 0.23);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.29, h * 0.34 + Math.sin(a) * w * 0.29);
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 512, roughness: 0.14, metalness: 0.45,
    transparent: false,
    emissive: gemHex, emissiveIntensity: nightMode ? 0.52 : 0.04,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.04,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.52,
    nightUseAccent: true
  });

  const matBackCrestDecal = makeCanvasDecal('mat_back_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#521526';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.66, h * 0.48);
    ctx2d.lineTo(w * 0.5, h * 0.78);
    ctx2d.lineTo(w * 0.34, h * 0.48);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.38, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_gothic;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_mirror_wood) matByName.mat_mirror_wood.color.set(p.wood);
    if (matByName.mat_mirror_velvet) matByName.mat_mirror_velvet.color.set(p.velvet);
    if (matByName.mat_mirror_filigree) matByName.mat_mirror_filigree.color.set(p.filigree);
    if (matByName.mat_mirror_iron) matByName.mat_mirror_iron.color.set(p.iron);
    if (matByName.mat_mirror_silver) matByName.mat_mirror_silver.color.set(p.mirror);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_vampire_gem) {
      matByName.mat_vampire_gem.color.set(gHex);
      setDayEmissive(matByName.mat_vampire_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_vampire_gem, gHex, 1.42);
    }
    if (matByName.mat_mirror_rune_decal) {
      setDayEmissive(matByName.mat_mirror_rune_decal, gHex, 0.04);
      setNightEmissive(matByName.mat_mirror_rune_decal, gHex, 0.52);
    }
  });

  // ---- 1. Stepped Gothic Plinth & Claw Scroll Feet ----
  const plinthGroup = makeGroup('mirror_plinth_group');
  animGroup.add(plinthGroup);

  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, 0.048 * S, L.plinthD * 0.72, 0.014 * S, { face: '+z' });
  const plinthMesh = markNamedPart(makeMesh('mirror_plinth_body', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  plinthGroup.add(plinthMesh);
  plinthGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.042 * S, 0.036 * S, L.plinthD + 0.042 * S, 0.010 * S, 2, 2.5));
  const plinthCrown = makeMesh('plinth_top_molding', crownGeo, matWood);
  plinthCrown.position.set(0, L.plinthTopY - 0.008 * S, 0);
  plinthGroup.add(plinthCrown);
  crownGeo.dispose();

  const baseTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.036 * S, 0.032 * S, L.plinthD + 0.036 * S, 0.009 * S, 2, 2.5));
  const plinthBaseTrim = makeMesh('plinth_bottom_molding', baseTrimGeo, matFiligree);
  plinthBaseTrim.position.set(0, L.footH + 0.012 * S, 0);
  plinthGroup.add(plinthBaseTrim);
  baseTrimGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.058 * S, 0.022 * S], [0.042 * S, 0.050 * S],
    [0.054 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  const footBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`plinth_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.068 * S), 0, sz * (L.plinthD * 0.5 - 0.068 * S));
      plinthGroup.add(foot);

      const corner = makeMesh(`plinth_corner_${tag}`, footBracketGeo, matFiligree);
      corner.position.set(sx * (L.plinthW * 0.5 - 0.012 * S), L.footH + L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.012 * S));
      plinthGroup.add(corner);
    }
  }
  footGeo.dispose();
  footBracketGeo.dispose();

  // ---- 2. Secret Relic Drawer (Prismatic Slide Joint) ----
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_relic_pivot', animGroup, [0, L.drawerY, L.drawerZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerMaxSlide] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerMaxSlide]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.72, 0.008 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('relic_drawer_box', drawerBoxGeo, matWood));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, 2.5));
  const drawerFace = makeMesh('relic_drawer_front', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.006 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.028 * S], [0.048 * S, 0.028 * S], [0.036 * S, -0.028 * S], [0, -0.042 * S], [-0.036 * S, -0.028 * S]],
    0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const escMesh = makeMesh('drawer_escutcheon', escGeo, matFiligree);
  escMesh.position.set(0, 0, L.drawerD * 0.5 + 0.020 * S);
  drawerOffset.add(escMesh);
  escGeo.dispose();

  const pullRing = makeMesh('drawer_pull_ring', new THREE.TorusGeometry(0.028 * S, 0.006 * S, 8, 14), matFiligree);
  pullRing.position.set(0, -0.012 * S, L.drawerD * 0.5 + 0.034 * S);
  pullRing.rotation.x = 0.25;
  drawerOffset.add(pullRing);

  const velvetPadGeo = makeRoundedBox(L.drawerW - 0.056 * S, 0.016 * S, L.drawerD - 0.056 * S, 0.004 * S, 1, 2.4);
  const velvetPad = makeMesh('drawer_velvet_liner', velvetPadGeo, matVelvet);
  velvetPad.position.set(0, -L.drawerH * 0.20, 0);
  drawerOffset.add(velvetPad);
  velvetPadGeo.dispose();

  const vialGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.030 * S, 0.022 * S], [0.014 * S, 0.052 * S],
    [0.018 * S, 0.068 * S], [0, 0.068 * S]
  ], 10);
  const vialMesh = makeMesh('drawer_blood_vial', vialGeo, matGem, false);
  vialMesh.position.set(-0.08 * S, -L.drawerH * 0.14, 0.015 * S);
  drawerOffset.add(vialMesh);
  vialGeo.dispose();

  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const sealGem = makeMesh('drawer_signet_gem', sealGemGeo, matFiligree);
  sealGem.position.set(0.09 * S, -L.drawerH * 0.10, -0.010 * S);
  sealGem.rotation.set(0.4, 0.6, 0.2);
  drawerOffset.add(sealGem);
  sealGemGeo.dispose();

  // ---- 3. Twin Fluted Gothic Side Posts, Scroll Buttresses & Optional Sconces ----
  const postH = L.postTopY - L.plinthTopY;
  const postGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.45, 0], [L.rPost * 1.45, 0.04 * S], [L.rPost * 1.05, 0.09 * S],
    [L.rPost * 0.88, postH * 0.35], [L.rPost * 1.18, postH * 0.50], [L.rPost * 0.85, postH * 0.68],
    [L.rPost * 1.08, postH * 0.90], [L.rPost * 1.32, postH], [0, postH]
  ], 14);
  const finialGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.15, 0], [L.rPost * 0.65, 0.035 * S], [L.rPost * 0.98, 0.075 * S],
    [L.rPost * 0.38, 0.145 * S], [0.005 * S, 0.195 * S], [0, 0.205 * S]
  ], 12);
  const rosetteGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, 0.016 * S], [0.032 * S, 0.034 * S], [0, 0.040 * S]
  ], 12);

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const px = sgn * L.postX;

    const postMesh = markNamedPart(makeMesh(`mirror_post_${side}`, postGeo, matWood));
    postMesh.position.set(px, L.plinthTopY - 0.010 * S, 0);
    animGroup.add(postMesh);

    const finialMesh = makeMesh(`post_finial_${side}`, finialGeo, matFiligree);
    finialMesh.position.set(px, L.postTopY - 0.012 * S, 0);
    animGroup.add(finialMesh);

    const rosette = makeMesh(`trunnion_rosette_${side}`, rosetteGeo, matFiligree);
    rosette.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    rosette.position.set(px + sgn * (L.rPost * 0.92), L.tiltY, 0);
    animGroup.add(rosette);

    const buttressGeo = makeTaperedTube([
      [px, L.plinthTopY + 0.26 * S, 0],
      [px + sgn * 0.055 * S, L.plinthTopY + 0.14 * S, 0.015 * S],
      [px + sgn * 0.032 * S, L.plinthTopY - 0.010 * S, 0.025 * S]
    ], [0.016 * S, 0.018 * S, 0.020 * S], 10, 8, { profile: 'd_trim', normalHint: [0, 0, 1] });
    animGroup.add(makeMesh(`post_scroll_brace_${side}`, buttressGeo, matIron));
    buttressGeo.dispose();

    const rearButtressGeo = makeTaperedTube([
      [px, L.plinthTopY + 0.24 * S, 0],
      [px, L.plinthTopY + 0.11 * S, -0.11 * S],
      [px, L.plinthTopY - 0.010 * S, -0.15 * S]
    ], [0.015 * S, 0.017 * S, 0.019 * S], 10, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
    animGroup.add(makeMesh(`post_rear_brace_${side}`, rearButtressGeo, matIron));
    rearButtressGeo.dispose();

    if (hasSideSconces) {
      const armEndX = px + sgn * 0.165 * S;
      const armEndY = L.sconceY + 0.035 * S;
      const armEndZ = 0.065 * S;
      const sconceArmGeo = makeTaperedTube([
        [px, L.sconceY - 0.06 * S, 0],
        [px + sgn * 0.075 * S, L.sconceY - 0.08 * S, 0.032 * S],
        [px + sgn * 0.145 * S, L.sconceY - 0.02 * S, 0.055 * S],
        [armEndX, armEndY, armEndZ]
      ], [0.016 * S, 0.013 * S, 0.012 * S, 0.014 * S], 12, 8);
      animGroup.add(makeMesh(`sconce_arm_${side}`, sconceArmGeo, matIron));
      sconceArmGeo.dispose();

      const panGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.056 * S, 0.018 * S], [0.048 * S, 0.026 * S], [0, 0.022 * S]
      ], 12);
      const panMesh = makeMesh(`sconce_drip_pan_${side}`, panGeo, matFiligree);
      panMesh.position.set(armEndX, armEndY - 0.008 * S, armEndZ);
      animGroup.add(panMesh);
      panGeo.dispose();

      const candleGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.021 * S, 0.105 * S], [0.024 * S, 0.122 * S], [0.016 * S, 0.132 * S], [0, 0.132 * S]
      ], 10);
      const candleMesh = markNamedPart(makeMesh(`sconce_candle_${side}`, candleGeo, matWax));
      candleMesh.position.set(armEndX, armEndY + 0.010 * S, armEndZ);
      animGroup.add(candleMesh);
      candleGeo.dispose();

      const flameGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0.012 * S], [0.014 * S, 0.028 * S], [0.006 * S, 0.052 * S], [0, 0.064 * S]
      ], 10);
      const flameMesh = makeMesh(`sconce_flame_${side}`, flameGeo, matGem, false);
      flameMesh.position.set(armEndX, armEndY + 0.138 * S, armEndZ);
      animGroup.add(flameMesh);
      flameGeo.dispose();
    }
  }
  postGeo.dispose();
  finialGeo.dispose();
  rosetteGeo.dispose();

  // ---- 4. Tilting Ornate Gothic Arch Mirror Frame (Hinge Mechanism) ----
  const mirrorTiltPivot = markNamedPart(mountPivotAtLocal('mirror_tilt_pivot', animGroup, [0, L.tiltY, 0], {
    role: 'mirror_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-22, 22] },
    defaultOpenRatio: openAmount
  }));
  const mirrorOffset = makeOffsetGroup(mirrorTiltPivot, 'mirror_tilt_offset', {
    rot: [-openAmount * 0.26, 0, 0],
    pos: [0, 0, 0]
  });

  const makeGothicArchPoints = (w, h, reverse = false) => {
    const hw = w * 0.5;
    const hh = h * 0.5;
    const springY = hh - w * 0.42;
    const pts = [
      [-hw, -hh],
      [hw, -hh],
      [hw, springY]
    ];
    const archSteps = 6;
    for (let i = 1; i <= archSteps; i++) {
      const t = i / archSteps;
      const x = hw * (1 - Math.pow(t, 1.35));
      const y = springY + (hh - springY) * Math.sin(t * Math.PI * 0.5);
      pts.push([x, y]);
    }
    for (let i = archSteps - 1; i >= 1; i--) {
      const t = i / archSteps;
      const x = -hw * (1 - Math.pow(t, 1.35));
      const y = springY + (hh - springY) * Math.sin(t * Math.PI * 0.5);
      pts.push([x, y]);
    }
    pts.push([-hw, springY]);
    return reverse ? pts.reverse() : pts;
  };

  const outerArchPts = makeGothicArchPoints(L.frameOuterW, L.frameH, false);
  const innerArchPts = makeGothicArchPoints(L.innerW, L.innerH, true);
  const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerArchPts, L.frameD, 0.015 * S, {
    axis: 'z', bevelSegments: 2, holes: [innerArchPts]
  }));
  const frameMesh = markNamedPart(makeMesh('mirror_gothic_frame', frameGeo, matWood));
  mirrorOffset.add(frameMesh);
  frameGeo.dispose();

  const filigreeOuterPts = makeGothicArchPoints(L.innerW + 0.044 * S, L.innerH + 0.044 * S, false);
  const filigreeInnerPts = makeGothicArchPoints(L.innerW + 0.004 * S, L.innerH + 0.004 * S, true);
  const filigreeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(filigreeOuterPts, 0.020 * S, 0.006 * S, {
    axis: 'z', bevelSegments: 2, holes: [filigreeInnerPts]
  }));
  const filigreeMesh = markNamedPart(makeMesh('mirror_inner_filigree', filigreeGeo, matFiligree));
  filigreeMesh.position.set(0, 0, L.frameD * 0.5 + 0.006 * S);
  mirrorOffset.add(filigreeMesh);
  filigreeGeo.dispose();

  const backArchPts = makeGothicArchPoints(L.frameOuterW - 0.032 * S, L.frameH - 0.032 * S, false);
  const backSlabGeo = makeBeveledExtrude(backArchPts, 0.026 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 });
  const backSlab = markNamedPart(makeMesh('mirror_back_panel', backSlabGeo, matWood));
  backSlab.position.set(0, 0, -L.frameD * 0.5 + 0.010 * S);
  mirrorOffset.add(backSlab);
  backSlabGeo.dispose();

  const rearVelvetGeo = makeRoundedBox(L.innerW * 0.78, L.innerH * 0.62, 0.016 * S, 0.006 * S, 1, 2.4);
  const rearVelvet = makeMesh('mirror_rear_velvet', rearVelvetGeo, matVelvet);
  rearVelvet.position.set(0, -L.frameH * 0.06, -L.frameD * 0.5 - 0.006 * S);
  mirrorOffset.add(rearVelvet);
  rearVelvetGeo.dispose();

  mountSurfaceDecal('mirror_back_crest', rearVelvet, matBackCrestDecal, [0.22 * S, 0.22 * S], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: mirrorOffset
  });

  const mirrorSurfaceGeo = makeRoundedBox(L.innerW * 0.94, L.innerH * 0.64, 0.012 * S, 0.004 * S, 1, 2.4);
  const mirrorSurface = markNamedPart(makeMesh('mirror_silver_backing', mirrorSurfaceGeo, matMirrorBack));
  mirrorSurface.position.set(0, -L.frameH * 0.09, 0.004 * S);
  mirrorOffset.add(mirrorSurface);
  mirrorSurfaceGeo.dispose();

  mountSurfaceDecal('mirror_rune_surface', mirrorSurface, matMirrorDecal, [L.innerW * 0.88, L.innerH * 0.58], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: mirrorOffset
  });

  const glassArchPts = makeGothicArchPoints(L.innerW + 0.012 * S, L.innerH + 0.012 * S, false);
  const glassGeo = makeBeveledExtrude(glassArchPts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
  const glassMesh = markNamedPart(makeMesh('mirror_front_glass', glassGeo, matMirrorGlass, false));
  glassMesh.position.set(0, 0, 0.020 * S);
  mirrorOffset.add(glassMesh);
  glassGeo.dispose();

  // Trunnion axle pins bridging mirror frame into side posts
  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    makeStrutBetween(
      `trunnion_axle_${side}`,
      [sgn * (L.frameOuterW * 0.5 - 0.015 * S), 0, 0],
      [sgn * (L.postX + 0.010 * S), 0, 0],
      0.018 * S, matIron, { parent: mirrorOffset }
    );
  }

  // ---- 5. Ornate Bat-Wing Crown Crest, Corner Rosettes & Gothic Rivets ----
  const crestY = L.frameHalfH - 0.010 * S;
  const wingBasePts = [
    [0.015 * S, 0.0],
    [0.12 * S, 0.085 * S],
    [0.24 * S, 0.145 * S],
    [0.21 * S, 0.060 * S],
    [0.165 * S, 0.040 * S],
    [0.135 * S, -0.010 * S],
    [0.095 * S, 0.012 * S],
    [0.045 * S, -0.025 * S]
  ];
  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const pts = sgn > 0 ? wingBasePts : wingBasePts.map(([x, y]) => [-x, y]).reverse();
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, 0.024 * S, 0.006 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
    }));
    const wingMesh = markNamedPart(makeMesh(`crest_bat_wing_${side}`, wingGeo, matFiligree));
    wingMesh.position.set(0, crestY + 0.032 * S, L.frameD * 0.25);
    mirrorOffset.add(wingMesh);
    wingGeo.dispose();

    const lowerScrollGeo = makeTaperedTube([
      [sgn * (L.frameOuterW * 0.5 - 0.02 * S), -L.frameHalfH + 0.06 * S, L.frameD * 0.52],
      [sgn * (L.frameOuterW * 0.36), -L.frameHalfH - 0.035 * S, L.frameD * 0.52],
      [sgn * (L.frameOuterW * 0.16), -L.frameHalfH - 0.018 * S, L.frameD * 0.52]
    ], [0.014 * S, 0.012 * S, 0.009 * S], 10, 8);
    mirrorOffset.add(makeMesh(`frame_bottom_scroll_${side}`, lowerScrollGeo, matFiligree));
    lowerScrollGeo.dispose();
  }

  const bezelGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.062 * S, 0.018 * S], [0.046 * S, 0.030 * S], [0, 0.024 * S]
  ], 12);
  const crestBezel = makeMesh('crest_gem_bezel', bezelGeo, matFiligree);
  crestBezel.rotation.x = Math.PI * 0.5;
  crestBezel.position.set(0, crestY + 0.042 * S, L.frameD * 0.36);
  mirrorOffset.add(crestBezel);
  bezelGeo.dispose();

  const crestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  const crestGem = markNamedPart(makeMesh('crest_blood_ruby', crestGemGeo, matGem, false));
  crestGem.scale.set(0.88, 1.25, 0.72);
  crestGem.position.set(0, crestY + 0.042 * S, L.frameD * 0.52);
  mirrorOffset.add(crestGem);
  crestGemGeo.dispose();

  const spireGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.016 * S, 0.045 * S], [0.005 * S, 0.11 * S], [0, 0.125 * S]
  ], 10);
  const crestSpire = makeMesh('crest_center_spire', spireGeo, matFiligree);
  crestSpire.position.set(0, crestY + 0.088 * S, L.frameD * 0.25);
  mirrorOffset.add(crestSpire);
  spireGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const rivetPositions = [
    [-L.frameOuterW * 0.43, -L.frameHalfH + 0.05 * S],
    [L.frameOuterW * 0.43, -L.frameHalfH + 0.05 * S],
    [-L.frameOuterW * 0.43, 0],
    [L.frameOuterW * 0.43, 0],
    [-L.frameOuterW * 0.34, L.frameHalfH * 0.55],
    [L.frameOuterW * 0.34, L.frameHalfH * 0.55]
  ];
  for (const [idx, [rx, ry]] of rivetPositions.entries()) {
    const rev = makeMesh(`frame_gothic_rivet_${idx + 1}`, rivetGeo, matFiligree);
    rev.position.set(rx, ry, L.frameD * 0.5 + 0.010 * S);
    mirrorOffset.add(rev);
  }
  rivetGeo.dispose();

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('interior_socket', drawerOffset, [0, 0.010 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.plinthTopY + 0.010 * S, L.plinthD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', mirrorOffset, [0, 0, L.frameD * 0.5 + 0.025 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_mirror_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(mirrorOffset, {
    name: 'col_mirror_frame',
    type: 'box',
    parentNode: mirrorOffset,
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
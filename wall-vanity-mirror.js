// Asset: wall_vanity_mirror | Pack: interior | OpenPoly3D V1.0 Recipe
// Wall-mounted vanity mirror cabinet with hinged door, recessed shelves, optional brass sconces & lower shelf.

export const meta = {
  id: 'wall_vanity_mirror',
  name: 'Wall Vanity Mirror',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_container', 'reflective_mirror', 'light_source', 'customizable_colorway'],
  sceneTags: ['bathroom', 'vanity', 'mirror', 'cabinet', 'interior', 'sconce', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed vanity cabinet shelf for toiletries or small pickups',
    top_stack: 'Top crown ledge of the vanity cabinet for small decor or plants',
    shelf_slot_1: 'Lower vanity ledge center for soap, cosmetics, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'nordic_cream', 'atelier_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mirrorWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.56,
      max: 1.00,
      step: 0.04
    },
    fixtureKit: {
      type: 'select',
      group: 'structure',
      default: 'sconces_and_shelf',
      options: ['sconces_and_shelf', 'shelf_only', 'minimal_mirror']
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut & Brass Vanity',
      values: { colorway: 'walnut_brass', accentColor: '', mirrorWidth: 0.76, fixtureKit: 'sconces_and_shelf', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Nordic Mirror',
      values: { colorway: 'nordic_cream', accentColor: '', mirrorWidth: 0.56, fixtureKit: 'minimal_mirror', openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Slate Open Cabinet',
      values: { colorway: 'atelier_slate', accentColor: '', mirrorWidth: 1.00, fixtureKit: 'sconces_and_shelf', openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Warm Glow Vanity',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', mirrorWidth: 0.80, fixtureKit: 'sconces_and_shelf', openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Nordic Shelf Vanity',
      values: { colorway: 'nordic_cream', accentColor: '#00E5FF', mirrorWidth: 0.68, fixtureKit: 'shelf_only', openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_vanity_sink_cabinet',
    'brass_wall_towel_rack',
    'stylized_bathroom_stool',
    'artisan_perfume_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'nordic_cream', 'atelier_slate'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mirrorWidth = clamp(options.mirrorWidth, 0.56, 1.00, 0.76);
  const fixtureKit = pick(options.fixtureKit, ['sconces_and_shelf', 'shelf_only', 'minimal_mirror'], 'sconces_and_shelf');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, mirrorWidth, fixtureKit, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    walnut_brass:  { wood: '#7D4F2D', trim: '#F4EDE1', brass: '#D4A24C', ceramic: '#E8DFD1', cloth: '#3B8C5A', bottle: '#C97B36', glow: '#FF9E2C' },
    nordic_cream:  { wood: '#D9C29C', trim: '#FAF6EE', brass: '#C49A52', ceramic: '#F2EFE9', cloth: '#5B8FB9', bottle: '#E07A5F', glow: '#FFF0B8' },
    atelier_slate: { wood: '#3F4652', trim: '#D6DDE6', brass: '#B8C4D0', ceramic: '#C9D3DC', cloth: '#C93B4B', bottle: '#2F6FD6', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const hasShelf = fixtureKit !== 'minimal_mirror';
  const hasSconces = fixtureKit === 'sconces_and_shelf';
  const cabW = mirrorWidth * S;
  const cabH = 0.82 * S;
  const cabD = 0.14 * S;
  const wallT = 0.034 * S;
  const recessD = cabD - 0.024 * S;
  const shelfThick = 0.028 * S;
  const shelfGap = 0.17 * S;
  const shelfBaseY = hasShelf ? shelfThick * 0.5 : 0;
  const shelfTopY = hasShelf ? shelfThick : 0;
  const cabBotY = hasShelf ? (shelfTopY + shelfGap) : 0;
  const cabCenterY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const crownH = 0.032 * S;
  const doorW = cabW + 0.020 * S;
  const doorH = cabH + 0.016 * S;
  const doorD = 0.030 * S;
  const frameBorder = 0.052 * S;
  const glassW = doorW - frameBorder * 2 + 0.010 * S;
  const glassH = doorH - frameBorder * 2 + 0.010 * S;
  const innerW = cabW - wallT * 2 - 0.010 * S;
  const innerShelfD = recessD - 0.018 * S;
  const shelf1Y = cabBotY + cabH * 0.34;
  const shelf2Y = cabBotY + cabH * 0.66;
  const shelfD = 0.165 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);

  const L = strictLayout({
    S, hasShelf, hasSconces, cabW, cabH, cabD, wallT, recessD,
    shelfThick, shelfGap, shelfBaseY, shelfTopY, cabBotY, cabCenterY, cabTopY, crownH,
    doorW, doorH, doorD, frameBorder, glassW, glassH, innerW, innerShelfD,
    shelf1Y, shelf2Y, shelfD, smooth
  });

  const matWood = makeMat('mat_vanity_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
  const matInner = makeMat('mat_vanity_inner', 'secondary_trim', { color: pal.trim, roughness: 0.56, metalness: 0.02 });
  const matBrass = makeMat('mat_vanity_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matMirror = makeMat('mat_vanity_mirror', 'glass_clear', {
    color: '#DCEBF5', roughness: 0.08, metalness: 0.58, hdrMetalness: 0.94,
    clearcoat: 1.0, clearcoatRoughness: 0.06
  });
  const matGlass = makeMat('mat_vanity_glass', 'glass_clear', {
    color: '#CBE7F5', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matCeramic = makeMat('mat_vanity_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.42, metalness: 0.04 });
  const matBottle = makeMat('mat_vanity_bottle', 'secondary_trim', { color: pal.bottle, roughness: 0.26, metalness: 0.08 });
  const matCloth = makeMat('mat_vanity_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
  const matGlow = makeMat('mat_vanity_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vanity_wood) matByName.mat_vanity_wood.color.set(p.wood);
    if (matByName.mat_vanity_inner) matByName.mat_vanity_inner.color.set(p.trim);
    if (matByName.mat_vanity_brass) matByName.mat_vanity_brass.color.set(p.brass);
    if (matByName.mat_vanity_ceramic) matByName.mat_vanity_ceramic.color.set(p.ceramic);
    if (matByName.mat_vanity_bottle) matByName.mat_vanity_bottle.color.set(p.bottle);
    if (matByName.mat_vanity_cloth) matByName.mat_vanity_cloth.color.set(p.cloth);
    if (matByName.mat_vanity_glow) {
      matByName.mat_vanity_glow.color.set(g);
      setDayEmissive(matByName.mat_vanity_glow, g, 0.22);
      setNightEmissive(matByName.mat_vanity_glow, g, 1.50);
    }
  });

  // 1. Primary Wall Cabinet Body & Rear Mounting Detail
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.recessD, 0.010 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('vanity_cabinet_body', cabGeo, matWood));
  cabMesh.position.set(0, L.cabCenterY, L.cabD * 0.5);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const innerBackGeo = makeRoundedBox(L.innerW, L.cabH - L.wallT * 2 - 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  const innerBack = makeMesh('vanity_inner_liner', innerBackGeo, matInner);
  innerBack.position.set(0, L.cabCenterY, L.cabD - L.recessD + 0.005 * S);
  animGroup.add(innerBack);
  innerBackGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.028 * S, L.crownH, L.cabD + 0.018 * S, 0.008 * S, 2, L.smooth));
  const crownMesh = markNamedPart(makeMesh('vanity_crown_cap', crownGeo, matWood));
  crownMesh.position.set(0, L.cabTopY + L.crownH * 0.5 - 0.004 * S, (L.cabD + 0.018 * S) * 0.5);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const cleatGeo = makeRoundedBox(L.cabW * 0.72, 0.052 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const rearCleat = markNamedPart(makeMesh('vanity_rear_cleat', cleatGeo, matWood));
  rearCleat.position.set(0, L.cabTopY - 0.12 * S, 0.003 * S);
  const conduitBox = makeMesh('vanity_rear_junction_box', makeRoundedBox(0.085 * S, 0.085 * S, 0.016 * S, 0.006 * S, 1, 2.6), matBrass);
  conduitBox.position.set(0, L.cabCenterY - 0.08 * S, 0.002 * S);
  animGroup.add(rearCleat, conduitBox);
  cleatGeo.dispose();

  const keyholeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.062 * S, 0.010 * S, 0.004 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const kh = makeMesh(`vanity_rear_hanger_${sgn > 0 ? 'l' : 'r'}`, keyholeGeo, matBrass);
    kh.position.set(sgn * (L.cabW * 0.34), L.cabTopY - 0.12 * S, -0.001 * S);
    animGroup.add(kh);
  }
  keyholeGeo.dispose();

  // 2. Interior Shelves, Pins & Curated Toiletries
  const innerShelfGeo = makeRoundedBox(L.innerW, 0.012 * S, L.innerShelfD, 0.004 * S, 1, 2.6);
  const pinGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.018 * S, 8);
  const shelfZ = L.cabD - L.innerShelfD * 0.5 - 0.008 * S;
  for (const [idx, sy] of [L.shelf1Y, L.shelf2Y].entries()) {
    const sh = markNamedPart(makeMesh(`vanity_inner_shelf_${idx + 1}`, innerShelfGeo, matGlass));
    sh.position.set(0, sy, shelfZ);
    animGroup.add(sh);
    for (const sgn of [-1, 1]) {
      const pin = makeMesh(`vanity_shelf_pin_${idx + 1}_${sgn > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
      pin.rotation.z = Math.PI * 0.5;
      pin.position.set(sgn * (L.innerW * 0.5 - 0.002 * S), sy - 0.009 * S, shelfZ);
      animGroup.add(pin);
    }
  }
  innerShelfGeo.dispose();
  pinGeo.dispose();

  const serumGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.023 * S, 0.068 * S], [0.014 * S, 0.082 * S],
    [0.012 * S, 0.098 * S], [0.015 * S, 0.108 * S], [0, 0.114 * S]
  ], 10);
  const serum = makeMesh('vanity_inner_serum', serumGeo, matBottle);
  serum.position.set(-L.innerW * 0.24, L.shelf1Y + 0.004 * S, shelfZ);
  const jarGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.030 * S, 0.042 * S], [0.026 * S, 0.052 * S], [0, 0.052 * S]
  ], 10);
  const creamJar = makeMesh('vanity_inner_jar', jarGeo, matCeramic);
  creamJar.position.set(L.innerW * 0.18, L.shelf1Y + 0.004 * S, shelfZ);
  const jarLid = makeMesh('vanity_inner_jar_lid', new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.012 * S, 10), matBrass);
  jarLid.position.set(L.innerW * 0.18, L.shelf1Y + 0.056 * S, shelfZ);
  const towelGeo = makeRoundedBox(0.11 * S, 0.055 * S, 0.062 * S, 0.022 * S, 2, 2.2);
  const towel = makeMesh('vanity_inner_towel', towelGeo, matCloth);
  towel.position.set(0.02 * S, L.shelf2Y + 0.030 * S, shelfZ);
  towel.rotation.y = 0.06;
  animGroup.add(serum, creamJar, jarLid, towel);
  serumGeo.dispose();
  jarGeo.dispose();
  towelGeo.dispose();

  // 3. Articulated Hinged Mirror Door (Zeroed Pivot on +X Front Rim)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.cabW * 0.5 - 0.012 * S, L.cabCenterY, L.cabD + 0.006 * S], {
    role: 'cabinet_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 95] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openAmount * 1.42, 0] });

  const hingeGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.058 * S, 8);
  for (const [hIdx, hy] of [-L.cabH * 0.30, L.cabH * 0.30].entries()) {
    const hinge = makeMesh(`vanity_hinge_${hIdx + 1}`, hingeGeo, matBrass);
    hinge.position.set(0.006 * S, hy, 0);
    doorOff.add(hinge);
  }
  hingeGeo.dispose();

  const frameGeo = makeRecessedPanel(L.doorW, L.doorH, L.doorD, L.frameBorder, L.doorD * 0.48, 0.010 * S, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('vanity_mirror_frame', frameGeo, matWood));
  frameMesh.position.set(-L.doorW * 0.5, 0, L.doorD * 0.5);
  doorOff.add(frameMesh);
  frameGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.glassW + 0.018 * S, L.glassH + 0.018 * S, 0.014 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }
  ));
  const bezelMesh = makeMesh('vanity_mirror_bezel', bezelGeo, matBrass);
  bezelMesh.position.set(-L.doorW * 0.5, 0, L.doorD - 0.005 * S);
  doorOff.add(bezelMesh);
  bezelGeo.dispose();

  const mirrorGeo = makeRoundedBox(L.glassW, L.glassH, 0.008 * S, 0.003 * S, 1, 2.5);
  const mirrorMesh = markNamedPart(makeMesh('vanity_mirror_glass', mirrorGeo, matMirror));
  mirrorMesh.position.set(-L.doorW * 0.5, 0, L.doorD - 0.011 * S);
  doorOff.add(mirrorMesh);
  mirrorGeo.dispose();

  const matMirrorDecal = makeCanvasDecal('mat_vanity_mirror_sheen', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.save();
    ctx2d.fillStyle = 'rgba(255,255,255,0.20)';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.14, 0);
    ctx2d.lineTo(w * 0.34, 0);
    ctx2d.lineTo(0, h * 0.38);
    ctx2d.lineTo(0, h * 0.18);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = 'rgba(255,255,255,0.12)';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.42, 0);
    ctx2d.lineTo(w * 0.49, 0);
    ctx2d.lineTo(0, h * 0.54);
    ctx2d.lineTo(0, h * 0.46);
    ctx2d.closePath();
    ctx2d.fill();
    const cx = w * 0.5;
    const cy = h * 0.88;
    ctx2d.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 18, -Math.PI * 0.30, Math.PI * 1.30);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 22);
    ctx2d.lineTo(cx, cy - 4);
    ctx2d.stroke();
    ctx2d.restore();
  }, { width: 256, height: 256, roughness: 0.12, metalness: 0.10, transparent: true });
  mountSurfaceDecal('vanity_mirror_sheen_decal', mirrorMesh, matMirrorDecal, [L.glassW * 0.90, L.glassH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: doorOff
  });

  const haloGeo = makeRoundedBox(L.doorW * 0.78, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.5);
  for (const [hIdx, hy] of [L.doorH * 0.44, -L.doorH * 0.44].entries()) {
    const halo = makeMesh(`vanity_led_halo_${hIdx + 1}`, haloGeo, matGlow, false);
    halo.position.set(-L.doorW * 0.5, hy, -0.004 * S);
    doorOff.add(halo);
  }
  haloGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.12 * S, 0.024 * S, 0.007 * S, 1, 2.6));
  const doorPull = markNamedPart(makeMesh('vanity_door_pull', pullGeo, matBrass));
  doorPull.position.set(-L.doorW + 0.024 * S, -L.doorH * 0.12, L.doorD + 0.010 * S);
  doorOff.add(doorPull);
  pullGeo.dispose();

  // 4. Optional Lower Floating Vanity Shelf & Props (Safe Below Door Sweep)
  if (L.hasShelf) {
    const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.04 * S, L.shelfThick, L.shelfD, 0.009 * S, 2, L.smooth));
    const ledge = markNamedPart(makeMesh('vanity_lower_shelf', ledgeGeo, matWood));
    ledge.position.set(0, L.shelfBaseY, L.shelfD * 0.5);
    animGroup.add(ledge);
    ledgeGeo.dispose();

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const bx = sgn * (L.cabW * 0.36);
      makeStrutBetween(
        `vanity_shelf_strut_${tag}`,
        [bx, L.shelfTopY - 0.004 * S, 0.022 * S],
        [bx, L.cabBotY + 0.012 * S, 0.022 * S],
        0.011 * S, matBrass, { parent: animGroup, embed: 0.010 * S }
      );
      makeStrutBetween(
        `vanity_shelf_rail_post_${tag}`,
        [bx, L.shelfTopY - 0.004 * S, L.shelfD - 0.018 * S],
        [bx, L.shelfTopY + 0.044 * S, L.shelfD - 0.018 * S],
        0.006 * S, matBrass, { parent: animGroup, embed: 0.006 * S }
      );
    }
    makeStrutBetween(
      'vanity_shelf_front_rail',
      [-L.cabW * 0.36, L.shelfTopY + 0.040 * S, L.shelfD - 0.018 * S],
      [L.cabW * 0.36, L.shelfTopY + 0.040 * S, L.shelfD - 0.018 * S],
      0.006 * S, matBrass, { parent: animGroup, embed: 0.008 * S }
    );

    const soapGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.032 * S, 0.024 * S], [0.030 * S, 0.088 * S],
      [0.016 * S, 0.102 * S], [0.014 * S, 0.116 * S], [0, 0.116 * S]
    ], 12);
    const soapBody = markNamedPart(makeMesh('vanity_soap_dispenser', soapGeo, matCeramic));
    soapBody.position.set(-L.cabW * 0.22, L.shelfTopY - 0.002 * S, L.shelfD * 0.48);
    const soapNozzle = makeMesh('vanity_soap_nozzle', makeRoundedBox(0.014 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.5), matBrass);
    soapNozzle.position.set(-L.cabW * 0.22, L.shelfTopY + 0.118 * S, L.shelfD * 0.48 + 0.014 * S);

    const cupGeo = makeLatheProfile([
      [0, 0], [0.025 * S, 0], [0.031 * S, 0.086 * S], [0.025 * S, 0.086 * S], [0.021 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const cup = makeMesh('vanity_tumbler_cup', cupGeo, matCeramic);
    cup.position.set(L.cabW * 0.20, L.shelfTopY - 0.002 * S, L.shelfD * 0.48);

    const perfumeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.034 * S, 0.010 * S, 2, 2.4));
    const perfume = makeMesh('vanity_perfume_flacon', perfumeGeo, matBottle);
    perfume.position.set(0.01 * S, L.shelfTopY + 0.034 * S, L.shelfD * 0.46);
    perfume.rotation.y = -0.14;
    const perfumeCap = makeMesh('vanity_perfume_cap', new THREE.SphereGeometry(0.016 * S, 10, 8), matBrass);
    perfumeCap.position.set(0.01 * S, L.shelfTopY + 0.082 * S, L.shelfD * 0.46);

    animGroup.add(soapBody, soapNozzle, cup, perfume, perfumeCap);
    soapGeo.dispose();
    cupGeo.dispose();
    perfumeGeo.dispose();
  }

  // 5. Optional Twin Brass & Frosted-Globe Vanity Sconces
  if (L.hasSconces) {
    const rGlobe = 0.054 * S;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.16 * S, 0.022 * S, 0.012 * S, 2, 2.4));
    const collarGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.032 * S, 0.022 * S], [0.022 * S, 0.034 * S], [0, 0.034 * S]
    ], 10);
    const globeGeo = new THREE.SphereGeometry(rGlobe, 14, 12);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const sx = sgn * (L.cabW * 0.5 + 0.086 * S);
      const sy = L.cabCenterY + 0.06 * S;

      const plate = markNamedPart(makeMesh(`vanity_sconce_plate_${tag}`, plateGeo, matBrass));
      plate.position.set(sx, sy, 0.011 * S);
      animGroup.add(plate);

      makeStrutBetween(
        `vanity_sconce_bridge_${tag}`,
        [sgn * (L.cabW * 0.5 - 0.012 * S), sy, 0.022 * S],
        [sx, sy, 0.018 * S],
        0.010 * S, matBrass, { parent: animGroup, embed: 0.012 * S }
      );

      const armGeo = makeTaperedTube(
        [[sx, sy - 0.015 * S, 0.018 * S], [sx, sy - 0.015 * S, 0.088 * S], [sx, sy + 0.032 * S, 0.105 * S]],
        [0.010 * S, 0.009 * S, 0.008 * S], 10, 8
      );
      const arm = makeMesh(`vanity_sconce_arm_${tag}`, armGeo, matBrass);
      const collar = makeMesh(`vanity_sconce_collar_${tag}`, collarGeo, matBrass);
      collar.position.set(sx, sy + 0.022 * S, 0.105 * S);
      const globe = markNamedPart(makeMesh(`vanity_sconce_globe_${tag}`, globeGeo, matGlow, false));
      globe.position.set(sx, sy + 0.052 * S + rGlobe * 0.72, 0.105 * S);

      animGroup.add(arm, collar, globe);
      armGeo.dispose();
    }
    plateGeo.dispose();
    collarGeo.dispose();
    globeGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.shelf1Y + 0.012 * S, shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.cabTopY + L.crownH - 0.004 * S, L.cabD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (L.hasShelf) {
    addSocket('shelf_slot_1', animGroup, [0, L.shelfTopY, L.shelfD * 0.5], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_vanity_mirror',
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
// Asset: waterproof_dry_bag | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Roll-top waterproof dry bag with molded rubber base, RF-welded seams, hinged buckle-arch lid, TPU splash pocket, sling strap, and clip-on LED safety beacon.
// Rig: hinge_mechanism (lid_pivot at upper-rear collar) | Sockets: interior_socket, top_stack, slot_1

export const meta = {
  id: 'waterproof_dry_bag',
  name: 'Waterproof Roll-Top Dry Bag',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'waterproof_storage', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'kayak', 'drybag', 'waterproof', 'gear', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside waterproof collar cavity for stowing small camp gear or pickups',
    top_stack: 'Apex of the buckled roll-top arch for clipping carabiners or stacking light props',
    slot_1: 'Side Hypalon daisy-chain gear loop for clipping tools, whistles, or mini lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rescue_orange',
      options: ['rescue_orange', 'fjord_teal', 'alpine_olive', 'cobalt_marine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.74,
      step: 0.04
    },
    hasCarryStrap: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFrontPocket: {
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
      label: 'Rescue Orange 20L Dry Bag',
      values: { colorway: 'rescue_orange', accentColor: '', bagHeight: 0.56, hasCarryStrap: true, hasFrontPocket: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact 10L Kayak Sack',
      values: { colorway: 'cobalt_marine', accentColor: '', bagHeight: 0.42, hasCarryStrap: false, hasFrontPocket: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Expedition 40L Hauler',
      values: { colorway: 'fjord_teal', accentColor: '', bagHeight: 0.74, hasCarryStrap: true, hasFrontPocket: true, openAmount: 0.0, nightMode: false }
    },
    night_or_state: {
      label: 'Night Beacon Camp Bag',
      values: { colorway: 'alpine_olive', accentColor: '#FF9E2C', bagHeight: 0.56, hasCarryStrap: true, hasFrontPocket: false, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall River Runner Sack',
      values: { colorway: 'fjord_teal', accentColor: '#00E5FF', bagHeight: 0.64, hasCarryStrap: false, hasFrontPocket: true, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'camping_collapsible_lantern',
    'kayak_double_paddle',
    'insulated_camp_thermos',
    'waterproof_first_aid_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rescue_orange', 'fjord_teal', 'alpine_olive', 'cobalt_marine'], 'rescue_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagHeight = clamp(options.bagHeight, 0.42, 0.74, 0.56);
  const hasCarryStrap = options.hasCarryStrap !== undefined ? Boolean(options.hasCarryStrap) : true;
  const hasFrontPocket = options.hasFrontPocket !== undefined ? Boolean(options.hasFrontPocket) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bagHeight, hasCarryStrap, hasFrontPocket, openAmount, nightMode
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
    rescue_orange: { tarp: '#E85D2A', base: '#2D323A', webbing: '#363C45', hardware: '#B8C4D0', buckle: '#262B32', beacon: '#FF9E2C', mapPaper: '#F2E7CF' },
    fjord_teal:    { tarp: '#238B96', base: '#293138', webbing: '#34414B', hardware: '#C4CDD6', buckle: '#222830', beacon: '#00E5FF', mapPaper: '#EFE6D2' },
    alpine_olive:  { tarp: '#4E7346', base: '#302D28', webbing: '#3F3B33', hardware: '#D4A24C', buckle: '#2A2824', beacon: '#FF9E2C', mapPaper: '#F5EBD6' },
    cobalt_marine: { tarp: '#2B63C6', base: '#252B36', webbing: '#2E3644', hardware: '#B8C4D0', buckle: '#1F242E', beacon: '#00E5FF', mapPaper: '#F2E8D4' }
  };
  const pal = PALETTES[colorway] || PALETTES.rescue_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = bagHeight / 0.56;
  const rBody = 0.148 * (0.88 + 0.12 * S);
  const depthRatio = 0.86;
  const rBase = rBody + 0.008;
  const rNeck = rBody * 0.78;
  const baseH = 0.068 * S;
  const bodyTopY = bagHeight * 0.82;
  const bodyMidY = baseH + (bodyTopY - baseH) * 0.46;
  const rollW = rBody * 1.88;
  const rollH = 0.044 * S;
  const rollD = 0.056 * S;
  const archH = 0.088 * S;
  const hingeY = bodyTopY;
  const hingeZ = -rNeck * depthRatio * 0.72;
  const pocketW = rBody * 1.12;
  const pocketH = (bodyTopY - baseH) * 0.42;
  const pocketD = 0.036;
  const pocketY = baseH + (bodyTopY - baseH) * 0.38;
  const decalY = hasFrontPocket ? (pocketY + pocketH * 0.5 + 0.052 * S) : (bodyMidY + 0.03 * S);
  const decalOffsetY = decalY - (baseH + (bodyTopY - baseH) * 0.5);
  const literLabel = bagHeight >= 0.68 ? '40L' : (bagHeight <= 0.46 ? '10L' : '20L');

  const L = strictLayout({
    S, bagHeight, rBody, depthRatio, rBase, rNeck, baseH, bodyTopY, bodyMidY,
    rollW, rollH, rollD, archH, hingeY, hingeZ,
    pocketW, pocketH, pocketD, pocketY, decalY, decalOffsetY,
    hasCarryStrap, hasFrontPocket
  });

  const matTarp = makeMat('mat_bag_tarp', 'primary_surface', {
    color: pal.tarp, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.35,
    weathering: roleProfile.weatheringPreset
  });
  const matBase = makeMat('mat_bag_base', 'secondary_trim', {
    color: pal.base, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.55
  });
  const matWebbing = makeMat('mat_bag_webbing', 'cloth_accent', {
    color: pal.webbing, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.5
  });
  const matHardware = makeMat('mat_bag_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBuckle = makeMat('mat_bag_buckle', 'secondary_trim', {
    color: pal.buckle, roughness: 0.48, metalness: 0.05
  });
  const matWindow = makeMat('mat_bag_tpu_window', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.14, metalness: 0.08,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matMap = makeMat('mat_bag_pocket_map', 'cloth_accent', {
    color: pal.mapPaper, roughness: 0.82, metalness: 0.0
  });
  const matBeacon = makeMat('mat_bag_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_bag_tarp) matByName.mat_bag_tarp.color.set(p.tarp);
    if (matByName.mat_bag_base) matByName.mat_bag_base.color.set(p.base);
    if (matByName.mat_bag_webbing) matByName.mat_bag_webbing.color.set(p.webbing);
    if (matByName.mat_bag_hardware) matByName.mat_bag_hardware.color.set(p.hardware);
    if (matByName.mat_bag_buckle) matByName.mat_bag_buckle.color.set(p.buckle);
    if (matByName.mat_bag_pocket_map) matByName.mat_bag_pocket_map.color.set(p.mapPaper);
    if (matByName.mat_bag_beacon) {
      matByName.mat_bag_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_bag_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_bag_beacon, bHex, 1.45);
    }
  });

  // 1. Molded Waterproof Rubber Base Cup
  const baseGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.86, 0],
    [L.rBase * 0.96, 0.010],
    [L.rBase, L.baseH * 0.42],
    [L.rBase * 0.99, L.baseH * 0.86],
    [L.rBody * 0.98, L.baseH],
    [0, L.baseH]
  ], 24, [1, 1, L.depthRatio]);
  const baseMesh = markNamedPart(makeMesh('drybag_base_boot', baseGeo, matBase));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const ribGeo = makeRoundedBox(0.022, L.baseH * 0.62, 0.018, 0.005, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rib = makeMesh(`drybag_base_rib_${i + 1}`, ribGeo, matBase);
    rib.position.set(
      Math.cos(ang) * (L.rBase - 0.004),
      L.baseH * 0.45,
      Math.sin(ang) * (L.rBase * L.depthRatio - 0.004)
    );
    rib.rotation.y = -ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 2. Main Sculpted Tarpaulin Dry Bag Body
  const bodySpan = L.bodyTopY - (L.baseH - 0.012);
  const bodyGeo = makeLatheProfile([
    [0, L.baseH - 0.012],
    [L.rBody * 0.96, L.baseH - 0.012],
    [L.rBody * 1.02, L.baseH + bodySpan * 0.18],
    [L.rBody * 1.04, L.baseH + bodySpan * 0.44],
    [L.rBody * 0.99, L.baseH + bodySpan * 0.72],
    [L.rBody * 0.88, L.baseH + bodySpan * 0.90],
    [L.rNeck, L.bodyTopY],
    [0, L.bodyTopY]
  ], 28, [1, 1, L.depthRatio]);
  const bodyMesh = markNamedPart(makeMesh('drybag_body', bodyGeo, matTarp));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Recessed waterproof inner throat collar visible when openAmount > 0
  const collarGeo = makeLatheProfile([
    [0, L.bodyTopY - 0.016],
    [L.rNeck * 0.86, L.bodyTopY - 0.016],
    [L.rNeck * 0.94, L.bodyTopY + 0.006],
    [L.rNeck * 0.78, L.bodyTopY + 0.006],
    [L.rNeck * 0.72, L.bodyTopY - 0.006],
    [0, L.bodyTopY - 0.006]
  ], 22, [1, 1, L.depthRatio]);
  const collarMesh = markNamedPart(makeMesh('drybag_inner_collar', collarGeo, matBase));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // RF-welded side reinforcement seams
  for (const [sIdx, sx] of [[-1, -1], [1, 1]].entries()) {
    const sign = sx[0];
    const tag = sign > 0 ? 'l' : 'r';
    const seamPts = [
      [sign * L.rBody * 0.97, L.baseH - 0.004, 0],
      [sign * L.rBody * 1.03, L.baseH + bodySpan * 0.28, 0],
      [sign * L.rBody * 1.02, L.baseH + bodySpan * 0.58, 0],
      [sign * L.rBody * 0.91, L.baseH + bodySpan * 0.86, 0],
      [sign * L.rNeck * 0.99, L.bodyTopY - 0.004, 0]
    ];
    const seamGeo = makeTaperedTube(seamPts, 0.009, 14, 6, { profile: 'strap', aspect: 0.45, normalHint: [sign, 0, 0] });
    const seamMesh = makeMesh(`drybag_seam_${tag}`, seamGeo, matBase);
    animGroup.add(seamMesh);
    seamGeo.dispose();
  }

  // 3. Side Hypalon Anchor Patches, D-Rings, Daisy-Chain & Clip-On LED Safety Beacon
  const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, 0.044, 0.036, 0.005, 1, 2.5));
  const dRingGeo = new THREE.TorusGeometry(0.017, 0.0042, 8, 14);

  for (const sign of [-1, 1]) {
    const tag = sign > 0 ? 'l' : 'r';
    const anchorY = L.bodyTopY - 0.058 * L.S;
    const anchorX = sign * (L.rBody * 0.94);

    const patch = makeMesh(`drybag_patch_${tag}`, patchGeo, matBase);
    patch.position.set(anchorX, anchorY, 0);
    animGroup.add(patch);

    const dRing = makeMesh(`drybag_dring_${tag}`, dRingGeo, matHardware);
    dRing.position.set(anchorX + sign * 0.014, anchorY - 0.008, 0);
    dRing.rotation.y = Math.PI * 0.5;
    animGroup.add(dRing);
  }
  patchGeo.dispose();
  dRingGeo.dispose();

  // Left-flank (+X) asymmetric daisy-chain webbing strip + loops
  const daisyX = L.rBody * 1.01;
  const daisyStripGeo = makeRoundedBox(0.010, 0.145 * L.S, 0.026, 0.003, 1, 2.4);
  const daisyStrip = markNamedPart(makeMesh('drybag_daisy_strip', daisyStripGeo, matWebbing));
  daisyStrip.position.set(daisyX, L.bodyMidY, 0.016);
  animGroup.add(daisyStrip);
  daisyStripGeo.dispose();

  const loopGeo = makeRoundedBox(0.012, 0.010, 0.030, 0.003, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const loop = makeMesh(`drybag_daisy_loop_${i + 1}`, loopGeo, matBase);
    loop.position.set(daisyX + 0.004, L.bodyMidY + (i - 1) * 0.044 * L.S, 0.016);
    animGroup.add(loop);
  }
  loopGeo.dispose();

  // Clip-on waterproof LED safety beacon hanging from left upper D-ring (+X)
  const beaconAnchorX = L.rBody * 0.94 + 0.022;
  const beaconAnchorY = L.bodyTopY - 0.072 * L.S;
  const carabinerGeo = new THREE.TorusGeometry(0.018, 0.0045, 8, 14);
  const carabiner = markNamedPart(makeMesh('drybag_carabiner', carabinerGeo, matHardware));
  carabiner.position.set(beaconAnchorX, beaconAnchorY - 0.014, 0.006);
  carabiner.rotation.set(0.12, 0.35, -0.18);
  animGroup.add(carabiner);
  carabinerGeo.dispose();

  const beaconBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.048, 0.024, 0.008, 2, 2.35));
  const beaconBody = markNamedPart(makeMesh('drybag_beacon_body', beaconBodyGeo, matBuckle));
  beaconBody.position.set(beaconAnchorX + 0.004, beaconAnchorY - 0.048, 0.008);
  beaconBody.rotation.z = -0.14;
  animGroup.add(beaconBody);
  beaconBodyGeo.dispose();

  const beaconLensGeo = makeRoundedBox(0.018, 0.026, 0.014, 0.006, 2, 2.2);
  const beaconLens = markNamedPart(makeMesh('drybag_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(beaconAnchorX + 0.008, beaconAnchorY - 0.050, 0.016);
  beaconLens.rotation.z = -0.14;
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  const beaconRingGeo = new THREE.TorusGeometry(0.009, 0.003, 6, 12);
  const beaconRing = makeMesh('drybag_beacon_ring', beaconRingGeo, matHardware);
  beaconRing.position.set(beaconAnchorX + 0.001, beaconAnchorY - 0.026, 0.007);
  animGroup.add(beaconRing);
  beaconRingGeo.dispose();

  // 4. Front Translucent TPU Splash Pocket (Structure Knob: hasFrontPocket)
  if (L.hasFrontPocket) {
    const frontSurfaceZ = L.rBody * L.depthRatio;
    const pocketFrameGeo = makeRecessedPanel(L.pocketW, L.pocketH, L.pocketD, 0.016, L.pocketD * 0.62, 0.006, { upAxis: '+z' });
    const pocketFrame = markNamedPart(makeMesh('drybag_pocket_frame', pocketFrameGeo, matBase));
    pocketFrame.position.set(0, L.pocketY, frontSurfaceZ - 0.008);
    animGroup.add(pocketFrame);
    pocketFrameGeo.dispose();

    const mapGeo = makeRoundedBox(L.pocketW - 0.038, L.pocketH - 0.036, 0.008, 0.003, 1, 2.4);
    const mapMesh = makeMesh('drybag_pocket_map', mapGeo, matMap);
    mapMesh.position.set(-0.004, L.pocketY - 0.003, frontSurfaceZ - 0.002);
    mapMesh.rotation.z = 0.05;
    animGroup.add(mapMesh);
    mapGeo.dispose();

    const winGeo = makeRoundedBox(L.pocketW - 0.024, L.pocketH - 0.024, 0.006, 0.004, 1, 2.4);
    const winMesh = markNamedPart(makeMesh('drybag_pocket_window', winGeo, matWindow, false));
    winMesh.position.set(0, L.pocketY, frontSurfaceZ + 0.007);
    animGroup.add(winMesh);
    winGeo.dispose();

    const zipTrackGeo = makeRoundedBox(L.pocketW - 0.012, 0.012, 0.012, 0.004, 1, 2.4);
    const zipTrack = makeMesh('drybag_pocket_zip', zipTrackGeo, matBuckle);
    zipTrack.position.set(0, L.pocketY + L.pocketH * 0.5 - 0.004, frontSurfaceZ + 0.010);
    animGroup.add(zipTrack);
    zipTrackGeo.dispose();

    const zipPullGeo = makeRoundedBox(0.014, 0.026, 0.010, 0.004, 1, 2.3);
    const zipPull = makeMesh('drybag_zip_pull', zipPullGeo, matBeacon, false);
    zipPull.position.set(L.pocketW * 0.34, L.pocketY + L.pocketH * 0.5 - 0.014, frontSurfaceZ + 0.017);
    zipPull.rotation.z = -0.18;
    animGroup.add(zipPull);
    zipPullGeo.dispose();
  }

  // 5. Front Waterproof Spec Decal (IPX7 + Capacity Badge)
  const matSpecDecal = makeCanvasDecal('mat_drybag_spec_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(24, 28, 34, 0.88)';
    ctx2d.beginPath();
    ctx2d.roundRect(8, 8, w - 16, h - 16, 16);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 4;
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`IPX7 · ${literLabel}`, w * 0.5, h * 0.42, w - 36);

    ctx2d.strokeStyle = '#6CE5F8';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(40, h * 0.74);
    ctx2d.quadraticCurveTo(w * 0.30, h * 0.62, w * 0.50, h * 0.74);
    ctx2d.quadraticCurveTo(w * 0.70, h * 0.86, w - 40, h * 0.74);
    ctx2d.stroke();
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.08 });

  mountSurfaceDecal('drybag_spec_decal', bodyMesh, matSpecDecal, [0.115, 0.050], {
    face: '+z',
    offsetUV: [0, L.decalOffsetY],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Removable Back Shoulder Carry Strap (Structure Knob: hasCarryStrap)
  if (L.hasCarryStrap) {
    const backTopY = L.bodyTopY - 0.058 * L.S;
    const backBotY = L.baseH + 0.036 * L.S;
    const backTopZ = -L.rBody * L.depthRatio * 0.90;
    const backBotZ = -L.rBody * L.depthRatio * 0.98;

    const bPatchGeo = makeRoundedBox(0.044, 0.038, 0.016, 0.005, 1, 2.5);
    const bRingGeo = new THREE.TorusGeometry(0.016, 0.004, 8, 14);
    const snapGeo = makeRoundedBox(0.016, 0.028, 0.014, 0.004, 1, 2.4);

    for (const [tag, py, pz] of [['top', backTopY, backTopZ], ['bot', backBotY, backBotZ]]) {
      const bp = makeMesh(`drybag_back_patch_${tag}`, bPatchGeo, matBase);
      bp.position.set(0, py, pz);
      animGroup.add(bp);

      const br = makeMesh(`drybag_back_dring_${tag}`, bRingGeo, matHardware);
      br.position.set(0, py + (tag === 'top' ? -0.012 : 0.012), pz - 0.012);
      animGroup.add(br);

      const sn = makeMesh(`drybag_snap_${tag}`, snapGeo, matHardware);
      sn.position.set(0, py + (tag === 'top' ? -0.028 : 0.028), pz - 0.018);
      animGroup.add(sn);
    }
    bPatchGeo.dispose();
    bRingGeo.dispose();
    snapGeo.dispose();

    const strapPts = [
      [0, backTopY - 0.032, backTopZ - 0.020],
      [-0.022, L.bodyMidY + 0.08 * L.S, backBotZ - 0.052],
      [-0.030, L.bodyMidY, backBotZ - 0.068],
      [-0.018, L.bodyMidY - 0.08 * L.S, backBotZ - 0.050],
      [0, backBotY + 0.032, backBotZ - 0.020]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.017, 18, 6, { profile: 'strap', aspect: 0.26, normalHint: [0, 0, -1] });
    const strapMesh = markNamedPart(makeMesh('drybag_carry_strap', strapGeo, matWebbing));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const padGeo = makeRoundedBox(0.048, 0.14 * L.S, 0.020, 0.008, 2, 2.35);
    const padMesh = markNamedPart(makeMesh('drybag_strap_pad', padGeo, matBase));
    padMesh.position.set(-0.030, L.bodyMidY + 0.01 * L.S, backBotZ - 0.068);
    padMesh.rotation.z = 0.08;
    animGroup.add(padMesh);
    padGeo.dispose();

    const sliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.022, 0.014, 0.004, 1, 2.5));
    const sliderMesh = makeMesh('drybag_strap_slider', sliderGeo, matBuckle);
    sliderMesh.position.set(-0.016, backBotY + 0.068 * L.S, backBotZ - 0.042);
    animGroup.add(sliderMesh);
    sliderGeo.dispose();
  }

  // 7. Hinged Roll-Top Closure & Buckled Carry-Arch (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const centerZInLid = -L.hingeZ;
  const rollBarGeo = makeRoundedBox(L.rollW, L.rollH, L.rollD, 0.018 * L.S, 2, 2.25);
  const rollBar = markNamedPart(makeMesh('drybag_roll_bar', rollBarGeo, matTarp));
  rollBar.position.set(0, L.rollH * 0.44, centerZInLid);
  lidOffset.add(rollBar);
  rollBarGeo.dispose();

  const rollEndGeo = makeRoundedBox(0.024, L.rollH * 0.92, L.rollD * 0.94, 0.009, 1, 2.4);
  for (const sign of [-1, 1]) {
    const tag = sign > 0 ? 'l' : 'r';
    const rollEnd = makeMesh(`drybag_roll_end_${tag}`, rollEndGeo, matWebbing);
    rollEnd.position.set(sign * (L.rollW * 0.5 - 0.004), L.rollH * 0.44, centerZInLid);
    lidOffset.add(rollEnd);

    // Arched carry-handle strap curving from roll end up to the center quick-release buckle
    const archPts = [
      [sign * (L.rollW * 0.5 - 0.006), L.rollH * 0.58, centerZInLid],
      [sign * (L.rollW * 0.46), L.rollH + L.archH * 0.58, centerZInLid],
      [sign * (L.rollW * 0.24), L.rollH + L.archH * 0.96, centerZInLid],
      [sign * 0.026, L.rollH + L.archH, centerZInLid]
    ];
    const archGeo = makeTaperedTube(archPts, 0.016, 14, 6, { profile: 'strap', aspect: 0.34, normalHint: [0, 0, 1] });
    const archStrap = makeMesh(`drybag_arch_strap_${tag}`, archGeo, matWebbing);
    lidOffset.add(archStrap);
    archGeo.dispose();
  }
  rollEndGeo.dispose();

  // Iconic Quick-Release Center Buckle at Top of Carry-Arch
  const buckleY = L.rollH + L.archH;
  const buckleFemaleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.024, 0.034, 0.006, 1, 2.5));
  const buckleFemale = markNamedPart(makeMesh('drybag_buckle_female', buckleFemaleGeo, matBuckle));
  buckleFemale.position.set(-0.014, buckleY, centerZInLid);
  lidOffset.add(buckleFemale);
  buckleFemaleGeo.dispose();

  const buckleMaleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030, 0.022, 0.030, 0.005, 1, 2.5));
  const buckleMale = markNamedPart(makeMesh('drybag_buckle_male', buckleMaleGeo, matBuckle));
  buckleMale.position.set(0.016, buckleY, centerZInLid);
  lidOffset.add(buckleMale);
  buckleMaleGeo.dispose();

  const tabGeo = makeRoundedBox(0.014, 0.014, 0.010, 0.003, 1, 2.4);
  for (const sz of [-1, 1]) {
    const tab = makeMesh(`drybag_buckle_tab_${sz > 0 ? 'f' : 'b'}`, tabGeo, matHardware);
    tab.position.set(0.002, buckleY, centerZInLid + sz * 0.017);
    lidOffset.add(tab);
  }
  tabGeo.dispose();

  const latchGeo = makeRoundedBox(0.016, 0.008, 0.018, 0.002, 1, 2.4);
  const latch = makeMesh('drybag_buckle_latch', latchGeo, matBeacon, false);
  latch.position.set(-0.014, buckleY + 0.012, centerZInLid);
  lidOffset.add(latch);
  latchGeo.dispose();

  // 8. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.bodyTopY - 0.035, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, buckleY + 0.018, centerZInLid], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rBody + 0.018, L.bodyMidY, 0.016], [0, Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_drybag_body',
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
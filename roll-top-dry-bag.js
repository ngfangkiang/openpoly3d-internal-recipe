// Asset: roll_top_dry_bag | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized waterproof roll-top dry bag with articulated buckle closure, daisy-chain beacon & modular carry straps.

export const meta = {
  id: 'roll_top_dry_bag',
  name: 'Roll Top Dry Bag',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'outdoor_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'drybag', 'waterproof', 'kayak', 'hiking', 'gear', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside dry bag throat cavity for stowing small camp items or glowing pickups',
    top_stack: 'Top center of rolled buckle handle for attaching small tags or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rescue_orange',
      options: ['rescue_orange', 'alpine_teal', 'expedition_olive']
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
      max: 0.72,
      step: 0.05
    },
    strapConfig: {
      type: 'select',
      group: 'structure',
      default: 'backpack_straps',
      options: ['backpack_straps', 'sling_strap', 'minimal_handle']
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Expedition 25L Dry Pack',
      values: { colorway: 'rescue_orange', accentColor: '', bagHeight: 0.56, strapConfig: 'backpack_straps', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 10L Kayak Sack',
      values: { colorway: 'alpine_teal', accentColor: '', bagHeight: 0.42, strapConfig: 'minimal_handle', openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Tall 40L Expedition Pack',
      values: { colorway: 'expedition_olive', accentColor: '', bagHeight: 0.72, strapConfig: 'backpack_straps', openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Rescue Beacon Pack',
      values: { colorway: 'rescue_orange', accentColor: '#00E5FF', bagHeight: 0.58, strapConfig: 'backpack_straps', openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crossbody River Sling',
      values: { colorway: 'alpine_teal', accentColor: '#FF9E2C', bagHeight: 0.50, strapConfig: 'sling_strap', openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camping_insulated_thermos',
    'foldable_camp_lantern',
    'waterproof_first_aid_kit',
    'inflatable_kayak_paddle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rescue_orange', 'alpine_teal', 'expedition_olive'], 'rescue_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagHeight = clamp(options.bagHeight, 0.42, 0.72, 0.56);
  const strapConfig = pick(options.strapConfig, ['backpack_straps', 'sling_strap', 'minimal_handle'], 'backpack_straps');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagHeight, strapConfig, openAmount, nightMode, scale: scaleVal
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
    rescue_orange:    { tpu: '#E8612A', base: '#2D323A', webbing: '#39404A', buckle: '#232830', hardware: '#B8C4D0', trim: '#F4A63B', beacon: '#00E5FF' },
    alpine_teal:      { tpu: '#1E8A8A', base: '#28323B', webbing: '#34414D', buckle: '#20262E', hardware: '#C4CED8', trim: '#E8B84B', beacon: '#FF9E2C' },
    expedition_olive: { tpu: '#4F6D45', base: '#2F2C27', webbing: '#423E36', buckle: '#262420', hardware: '#D4A24C', trim: '#D98838', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.rescue_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const footH = 0.052 * S;
  const bagH = bagHeight * S;
  const rBagX = 0.165 * S;
  const rBagZ = 0.135 * S;
  const rThroatX = 0.158 * S;
  const rThroatZ = 0.072 * S;
  const collarY = footH + bagH;
  const rollW = rThroatX * 2.24;
  const rollH = 0.068 * S;
  const rollD = 0.088 * S;
  const archLift = 0.078 * S;
  const hingeZ = -rThroatZ * 0.92;
  const rPipe = 0.0085 * S;
  const rRing = 0.017 * S;

  const L = strictLayout({
    S, footH, bagH, rBagX, rBagZ, rThroatX, rThroatZ, collarY,
    rollW, rollH, rollD, archLift, hingeZ, rPipe, rRing
  });

  const smoothVal = roleProfile.smoothness || 2.3;

  const matTpu = makeMat('mat_bag_tpu', 'primary_surface', {
    color: pal.tpu, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matBase = makeMat('mat_bag_base', 'secondary_trim', {
    color: pal.base, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matWebbing = makeMat('mat_bag_webbing', 'cloth_accent', {
    color: pal.webbing, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBuckle = makeMat('mat_bag_buckle', 'secondary_trim', {
    color: pal.buckle, roughness: 0.52, metalness: 0.06
  });
  const matHardware = makeMat('mat_bag_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_bag_trim', 'cloth_accent', {
    color: pal.trim, roughness: 0.62, metalness: 0.04
  });
  const matLining = makeMat('mat_bag_lining', 'cloth_accent', {
    color: '#1E2329', roughness: 0.80, metalness: 0.0
  });
  const matBeacon = makeMat('mat_bag_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matReflective = makeMat('mat_bag_reflective', 'emissive_core', {
    color: '#D8E4EE', roughness: 0.28, metalness: 0.25,
    emissive: beaconHex, emissiveIntensity: nightMode ? 0.55 : 0.04,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.04,
    nightEmissive: beaconHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_bag_tpu) matByName.mat_bag_tpu.color.set(p.tpu);
    if (matByName.mat_bag_base) matByName.mat_bag_base.color.set(p.base);
    if (matByName.mat_bag_webbing) matByName.mat_bag_webbing.color.set(p.webbing);
    if (matByName.mat_bag_buckle) matByName.mat_bag_buckle.color.set(p.buckle);
    if (matByName.mat_bag_hardware) matByName.mat_bag_hardware.color.set(p.hardware);
    if (matByName.mat_bag_trim) matByName.mat_bag_trim.color.set(p.trim);
    if (matByName.mat_bag_beacon) {
      matByName.mat_bag_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_bag_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_bag_beacon, bHex, 1.45);
    }
    if (matByName.mat_bag_reflective) {
      setDayEmissive(matByName.mat_bag_reflective, '#FFFFFF', 0.04);
      setNightEmissive(matByName.mat_bag_reflective, bHex, 0.55);
    }
  });

  const makeSuperOval = (count, power) => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const x = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / power);
      const y = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / power);
      pts.push([x, y]);
    }
    return pts;
  };

  const sBase = makeSuperOval(18, 2.35);
  const sMid = makeSuperOval(18, 2.45);
  const sThroat = makeSuperOval(18, 2.8);

  const baseCupGeo = makeLoftSurface(
    [[0, 0, 0], [0, L.footH * 0.45, 0], [0, L.footH + 0.036 * S, 0]],
    [
      { t: 0.0, profile: sBase, scaleX: L.rBagX * 0.94, scaleY: L.rBagZ * 0.94 },
      { t: 0.35, profile: sBase, scaleX: L.rBagX * 1.03, scaleY: L.rBagZ * 1.03 },
      { t: 1.0, profile: sBase, scaleX: L.rBagX * 1.02, scaleY: L.rBagZ * 1.02 }
    ],
    { tubularSeg: lodSeg(8, 5), radialSeg: lodSeg(18, 12), normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );
  const baseCupMesh = markNamedPart(makeMesh('drybag_base_cup', baseCupGeo, matBase));
  animGroup.add(baseCupMesh);
  baseCupGeo.dispose();

  const treadLoopPts = sBase.map(([px, pz]) => [px * L.rBagX * 1.02, 0.012 * S, pz * L.rBagZ * 1.02]);
  const treadGeo = makeTaperedTube(treadLoopPts, 0.011 * S, { closed: true, profile: 'round', tubularSeg: lodSeg(24, 14), radialSeg: 7 });
  const treadMesh = makeMesh('drybag_base_tread', treadGeo, matBuckle);
  animGroup.add(treadMesh);
  treadGeo.dispose();

  const bodyGeo = makeLoftSurface(
    [
      [0, L.footH * 0.72, 0],
      [0, L.footH + L.bagH * 0.28, 0],
      [0, L.footH + L.bagH * 0.65, 0],
      [0, L.collarY, 0]
    ],
    [
      { t: 0.0, profile: sBase, scaleX: L.rBagX * 0.96, scaleY: L.rBagZ * 0.96 },
      { t: 0.24, profile: sMid, scaleX: L.rBagX * 1.045, scaleY: L.rBagZ * 1.045 },
      { t: 0.62, profile: sMid, scaleX: L.rBagX * 1.01, scaleY: L.rBagZ * 0.96 },
      { t: 0.86, profile: sThroat, scaleX: L.rThroatX * 1.02, scaleY: L.rThroatZ * 1.15 },
      { t: 1.0, profile: sThroat, scaleX: L.rThroatX, scaleY: L.rThroatZ }
    ],
    { tubularSeg: lodSeg(14, 9), radialSeg: lodSeg(18, 12), normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );
  const bodyMesh = markNamedPart(makeMesh('drybag_body', bodyGeo, matTpu));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const throatRimPts = sThroat.map(([px, pz]) => [px * L.rThroatX * 1.01, L.collarY - 0.004 * S, pz * L.rThroatZ * 1.01]);
  const throatRimGeo = makeTaperedTube(throatRimPts, 0.011 * S, { closed: true, profile: 'strap', aspect: 1.6, tubularSeg: lodSeg(22, 14), radialSeg: 8 });
  const throatRim = markNamedPart(makeMesh('drybag_throat_rim', throatRimGeo, matBase));
  animGroup.add(throatRim);
  throatRimGeo.dispose();

  const linerGeo = makeLoftSurface(
    [[0, L.collarY - 0.022 * S, 0], [0, L.collarY + 0.004 * S, 0]],
    [
      { t: 0.0, profile: sThroat, scaleX: L.rThroatX * 0.84, scaleY: L.rThroatZ * 0.78 },
      { t: 1.0, profile: sThroat, scaleX: L.rThroatX * 0.90, scaleY: L.rThroatZ * 0.82 }
    ],
    { tubularSeg: 4, radialSeg: lodSeg(14, 10), normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
  );
  const linerMesh = makeMesh('drybag_inner_lining', linerGeo, matLining, false);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const seamPts = [
      [sx * L.rBagX * 0.99, L.footH + 0.02 * S, 0],
      [sx * L.rBagX * 1.04, L.footH + L.bagH * 0.28, 0],
      [sx * L.rBagX * 1.01, L.footH + L.bagH * 0.62, 0],
      [sx * L.rThroatX * 1.01, L.collarY - 0.01 * S, 0]
    ];
    const seamGeo = makeTaperedTube(seamPts, L.rPipe, { profile: 'round', tubularSeg: lodSeg(12, 7), radialSeg: 7 });
    animGroup.add(makeMesh(`drybag_seam_${tag}`, seamGeo, matBase));
    seamGeo.dispose();

    for (const [tier, yFrac, rFrac] of [['top', 0.82, 1.00], ['bot', 0.18, 1.03]]) {
      const yPos = L.footH + L.bagH * yFrac;
      const xSurf = sx * L.rBagX * rFrac;
      const patchGeo = makeRoundedBox(0.016 * S, 0.044 * S, 0.046 * S, 0.005 * S, 1, smoothVal);
      const patch = makeMesh(`drybag_dring_patch_${tag}_${tier}`, patchGeo, matBase);
      patch.position.set(xSurf, yPos, 0);
      animGroup.add(patch);
      patchGeo.dispose();

      const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0042 * S, 7, 14);
      const ring = makeMesh(`drybag_dring_${tag}_${tier}`, ringGeo, matHardware);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(xSurf + sx * 0.014 * S, yPos, 0);
      animGroup.add(ring);
      ringGeo.dispose();
    }
  }

  const volLiters = Math.round(10 + ((bagHeight - 0.42) / 0.30) * 30);
  const matBadgeDecal = makeCanvasDecal('mat_bag_badge_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.beginPath();
    ctx2d.roundRect(10, 10, w - 20, h - 20, 18);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F4A63B';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(`${volLiters}L DRY`, w * 0.5, h * 0.44, w - 48);

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(42, h * 0.62);
    ctx2d.quadraticCurveTo(w * 0.35, h * 0.53, w * 0.5, h * 0.62);
    ctx2d.quadraticCurveTo(w * 0.65, h * 0.71, w - 42, h * 0.62);
    ctx2d.stroke();

    ctx2d.fillStyle = '#D0DBE5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('IPX7 SEALED', w * 0.5, h * 0.83, w - 48);
  }, { width: 256, height: 192, roughness: 0.42, metalness: 0.06 });

  mountSurfaceDecal('drybag_front_badge', bodyMesh, matBadgeDecal, [L.rBagX * 1.10, L.bagH * 0.24], {
    face: '+z',
    offsetUV: [0, L.bagH * 0.14],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const pocketW = L.rBagX * 1.18;
  const pocketH = L.bagH * 0.29;
  const pocketD = 0.036 * S;
  const pocketY = L.footH + L.bagH * 0.27;
  const pocketZ = L.rBagZ * 0.96;

  const pocketGeo = makeRoundedBox(pocketW, pocketH, pocketD, 0.014 * S, 2, smoothVal);
  const pocketMesh = markNamedPart(makeMesh('drybag_front_pocket', pocketGeo, matBase));
  pocketMesh.position.set(0, pocketY, pocketZ);
  animGroup.add(pocketMesh);
  pocketGeo.dispose();

  const zipTrackGeo = makeRoundedBox(pocketW * 0.86, 0.015 * S, 0.012 * S, 0.004 * S, 1, 2.8);
  const zipTrack = makeMesh('drybag_pocket_zipper', zipTrackGeo, matBuckle);
  zipTrack.position.set(0, pocketY + pocketH * 0.28, pocketZ + pocketD * 0.48);
  animGroup.add(zipTrack);
  zipTrackGeo.dispose();

  const zipPullGeo = makeRoundedBox(0.016 * S, 0.028 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const zipPull = makeMesh('drybag_zip_pull', zipPullGeo, matTrim);
  zipPull.position.set(pocketW * 0.34, pocketY + pocketH * 0.22, pocketZ + pocketD * 0.58);
  zipPull.rotation.z = -0.18;
  animGroup.add(zipPull);
  zipPullGeo.dispose();

  const reflectStripGeo = makeRoundedBox(pocketW * 0.78, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  const reflectStrip = makeMesh('drybag_reflective_strip', reflectStripGeo, matReflective, false);
  reflectStrip.position.set(0, pocketY - pocketH * 0.26, pocketZ + pocketD * 0.50);
  animGroup.add(reflectStrip);
  reflectStripGeo.dispose();

  const daisyX = L.rBagX * 0.62;
  const daisyZ = L.rBagZ * 0.86;
  const daisyBaseGeo = makeRoundedBox(0.028 * S, L.bagH * 0.42, 0.012 * S, 0.004 * S, 1, 2.6);
  const daisyBase = markNamedPart(makeMesh('drybag_daisy_chain', daisyBaseGeo, matWebbing));
  daisyBase.position.set(daisyX, L.footH + L.bagH * 0.56, daisyZ);
  daisyBase.rotation.y = 0.46;
  animGroup.add(daisyBase);
  daisyBaseGeo.dispose();

  const loopGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const ly = L.footH + L.bagH * (0.44 + i * 0.12);
    const lp = makeMesh(`drybag_daisy_loop_${i + 1}`, loopGeo, matTrim);
    lp.position.set(daisyX + 0.004 * S, ly, daisyZ + 0.006 * S);
    lp.rotation.y = 0.46;
    animGroup.add(lp);
  }
  loopGeo.dispose();

  const carabinerX = daisyX + 0.018 * S;
  const carabinerY = L.footH + L.bagH * 0.66;
  const carabinerZ = daisyZ + 0.024 * S;
  const carabinerGeo = new THREE.TorusGeometry(0.021 * S, 0.0048 * S, 7, 14);
  carabinerGeo.scale(0.75, 1.25, 1.0);
  const carabiner = markNamedPart(makeMesh('drybag_carabiner', carabinerGeo, matHardware));
  carabiner.position.set(carabinerX, carabinerY, carabinerZ);
  carabiner.rotation.set(0.15, 0.48, -0.12);
  animGroup.add(carabiner);
  carabinerGeo.dispose();

  const beaconBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.048 * S, 0.024 * S, 0.008 * S, 1, 2.4));
  const beaconBody = markNamedPart(makeMesh('drybag_safety_beacon', beaconBodyGeo, matBuckle));
  beaconBody.position.set(carabinerX + 0.006 * S, carabinerY - 0.042 * S, carabinerZ + 0.008 * S);
  beaconBody.rotation.set(0.08, 0.48, -0.06);
  animGroup.add(beaconBody);
  beaconBodyGeo.dispose();

  const beaconLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 1)));
  beaconLensGeo.scale(1.0, 1.2, 0.65);
  const beaconLens = makeMesh('drybag_beacon_lens', beaconLensGeo, matBeacon, false);
  beaconLens.position.set(carabinerX + 0.011 * S, carabinerY - 0.042 * S, carabinerZ + 0.018 * S);
  beaconLens.rotation.set(0.08, 0.48, -0.06);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  if (strapConfig === 'backpack_straps') {
    const padGeo = makeRoundedBox(L.rBagX * 1.16, L.bagH * 0.14, 0.026 * S, 0.009 * S, 1, smoothVal);
    for (let pi = 0; pi < 3; pi++) {
      const py = L.footH + L.bagH * (0.24 + pi * 0.22);
      const pad = makeMesh(`drybag_back_pad_${pi + 1}`, padGeo, matBase);
      pad.position.set(0, py, -L.rBagZ * 0.99);
      animGroup.add(pad);
    }
    padGeo.dispose();

    const adjGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const sPts = [
        [sx * L.rBagX * 0.42, L.footH + L.bagH * 0.86, -L.rBagZ * 0.92],
        [sx * L.rBagX * 0.72, L.footH + L.bagH * 0.76, -L.rBagZ * 1.32],
        [sx * L.rBagX * 0.86, L.footH + L.bagH * 0.48, -L.rBagZ * 1.38],
        [sx * L.rBagX * 0.98, L.footH + L.bagH * 0.20, -L.rBagZ * 0.85],
        [sx * L.rBagX * 1.01, L.footH + L.bagH * 0.18, -0.01 * S]
      ];
      const strapGeo = makeTaperedTube(sPts, [0.024 * S, 0.028 * S, 0.026 * S, 0.018 * S, 0.016 * S], {
        profile: 'strap', aspect: 0.42, tubularSeg: lodSeg(16, 10), radialSeg: 8, widthHint: [sx, 0, 0]
      });
      animGroup.add(markNamedPart(makeMesh(`drybag_shoulder_strap_${tag}`, strapGeo, matWebbing)));
      strapGeo.dispose();

      const adj = makeMesh(`drybag_strap_adjuster_${tag}`, adjGeo, matHardware);
      adj.position.set(sx * L.rBagX * 0.92, L.footH + L.bagH * 0.31, -L.rBagZ * 1.18);
      adj.rotation.y = sx * 0.35;
      animGroup.add(adj);
    }
    adjGeo.dispose();

    const sternPts = [
      [-L.rBagX * 0.76, L.footH + L.bagH * 0.62, -L.rBagZ * 1.34],
      [0, L.footH + L.bagH * 0.62, -L.rBagZ * 1.44],
      [L.rBagX * 0.76, L.footH + L.bagH * 0.62, -L.rBagZ * 1.34]
    ];
    const sternGeo = makeTaperedTube(sternPts, 0.011 * S, { profile: 'strap', aspect: 0.45, tubularSeg: 10, radialSeg: 6 });
    animGroup.add(makeMesh('drybag_sternum_strap', sternGeo, matTrim));
    sternGeo.dispose();

    const sternBuckleGeo = makeRoundedBox(0.034 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.6);
    const sternBuckle = makeMesh('drybag_sternum_buckle', sternBuckleGeo, matBuckle);
    sternBuckle.position.set(0, L.footH + L.bagH * 0.62, -L.rBagZ * 1.44);
    animGroup.add(sternBuckle);
    sternBuckleGeo.dispose();
  } else if (strapConfig === 'sling_strap') {
    const slingPts = [
      [L.rBagX * 1.04, L.footH + L.bagH * 0.82, 0],
      [L.rBagX * 0.75, L.footH + L.bagH * 0.76, -L.rBagZ * 1.28],
      [0, L.footH + L.bagH * 0.50, -L.rBagZ * 1.38],
      [-L.rBagX * 0.75, L.footH + L.bagH * 0.24, -L.rBagZ * 1.24],
      [-L.rBagX * 1.04, L.footH + L.bagH * 0.18, 0]
    ];
    const slingGeo = makeTaperedTube(slingPts, 0.018 * S, {
      profile: 'strap', aspect: 0.40, tubularSeg: lodSeg(18, 12), radialSeg: 8
    });
    animGroup.add(markNamedPart(makeMesh('drybag_sling_strap', slingGeo, matWebbing)));
    slingGeo.dispose();

    const padSleeveGeo = makeRoundedBox(0.056 * S, 0.15 * S, 0.028 * S, 0.010 * S, 2, smoothVal);
    const padSleeve = markNamedPart(makeMesh('drybag_sling_pad', padSleeveGeo, matBase));
    padSleeve.position.set(0, L.footH + L.bagH * 0.50, -L.rBagZ * 1.38);
    padSleeve.rotation.z = -0.58;
    animGroup.add(padSleeve);
    padSleeveGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.8));
    for (const [tag, cx, cy] of [['top', L.rBagX * 1.05, L.footH + L.bagH * 0.82], ['bot', -L.rBagX * 1.05, L.footH + L.bagH * 0.18]]) {
      const clip = makeMesh(`drybag_sling_clip_${tag}`, clipGeo, matHardware);
      clip.position.set(cx, cy, -0.012 * S);
      animGroup.add(clip);
    }
    clipGeo.dispose();
  } else {
    const grabPts = [
      [0, L.footH + L.bagH * 0.68, -L.rBagZ * 0.96],
      [0, L.footH + L.bagH * 0.58, -L.rBagZ * 1.24],
      [0, L.footH + L.bagH * 0.42, -L.rBagZ * 1.24],
      [0, L.footH + L.bagH * 0.32, -L.rBagZ * 0.96]
    ];
    const grabGeo = makeTaperedTube(grabPts, 0.016 * S, { profile: 'strap', aspect: 0.45, tubularSeg: 12, radialSeg: 7 });
    animGroup.add(markNamedPart(makeMesh('drybag_rear_handle', grabGeo, matWebbing)));
    grabGeo.dispose();

    const anchorGeo = makeRoundedBox(0.048 * S, 0.032 * S, 0.016 * S, 0.005 * S, 1, smoothVal);
    for (const [tag, ay] of [['top', 0.68], ['bot', 0.32]]) {
      const anc = makeMesh(`drybag_handle_anchor_${tag}`, anchorGeo, matBase);
      anc.position.set(0, L.footH + L.bagH * ay, -L.rBagZ * 0.96);
      animGroup.add(anc);
    }
    anchorGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.collarY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const localCenterZ = -L.hingeZ;

  const rollBarGeo = makeRoundedBox(L.rollW, L.rollH, L.rollD, L.rollH * 0.40, 2, 2.25);
  const rollBar = markNamedPart(makeMesh('drybag_roll_collar', rollBarGeo, matTpu));
  rollBar.position.set(0, L.rollH * 0.42, localCenterZ);
  lidOffset.add(rollBar);
  rollBarGeo.dispose();

  const weltGeo = makeRoundedBox(L.rollW * 0.98, 0.015 * S, L.rollD * 1.06, 0.006 * S, 1, 2.4);
  const weltFront = makeMesh('drybag_roll_welt_lower', weltGeo, matBase);
  weltFront.position.set(0, L.rollH * 0.16, localCenterZ);
  lidOffset.add(weltFront);

  const weltTop = makeMesh('drybag_roll_welt_upper', weltGeo, matTrim);
  weltTop.position.set(0, L.rollH * 0.68, localCenterZ);
  lidOffset.add(weltTop);
  weltGeo.dispose();

  const apexY = L.rollH + L.archLift;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const archPts = [
      [sx * L.rollW * 0.47, L.rollH * 0.42, localCenterZ],
      [sx * L.rollW * 0.52, L.rollH * 0.95, localCenterZ],
      [sx * L.rollW * 0.34, apexY - 0.004 * S, localCenterZ],
      [sx * 0.036 * S, apexY, localCenterZ]
    ];
    const archGeo = makeTaperedTube(archPts, 0.015 * S, {
      profile: 'strap', aspect: 0.44, tubularSeg: lodSeg(12, 8), radialSeg: 7, widthHint: [0, 0, 1]
    });
    lidOffset.add(makeMesh(`drybag_arch_strap_${tag}`, archGeo, matWebbing));
    archGeo.dispose();

    const keeperGeo = makeRoundedBox(0.014 * S, 0.024 * S, 0.034 * S, 0.004 * S, 1, 2.6);
    const keeper = makeMesh(`drybag_buckle_keeper_${tag}`, keeperGeo, matBuckle);
    keeper.position.set(sx * 0.052 * S, apexY, localCenterZ);
    lidOffset.add(keeper);
    keeperGeo.dispose();
  }

  const buckleBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.028 * S, 0.042 * S, 0.007 * S, 2, 2.6));
  const buckleBody = markNamedPart(makeMesh('drybag_top_buckle', buckleBodyGeo, matBuckle));
  buckleBody.position.set(0, apexY, localCenterZ);
  lidOffset.add(buckleBody);
  buckleBodyGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.054 * S, 0.005 * S, 1, 2.5));
  const releaseTabs = makeMesh('drybag_buckle_tabs', tabGeo, matTrim);
  releaseTabs.position.set(0.006 * S, apexY, localCenterZ);
  lidOffset.add(releaseTabs);
  tabGeo.dispose();

  const buckleCrownGeo = makeRoundedBox(0.038 * S, 0.008 * S, 0.016 * S, 0.002 * S, 1, 2.4);
  const buckleCrown = makeMesh('drybag_buckle_reflector', buckleCrownGeo, matReflective, false);
  buckleCrown.position.set(0, apexY + 0.015 * S, localCenterZ);
  lidOffset.add(buckleCrown);
  buckleCrownGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.collarY - 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, apexY + 0.022 * S, localCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_drybag_body',
    type: 'capsule',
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
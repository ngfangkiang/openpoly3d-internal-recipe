// Asset: mummy_sleeping_bag | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Style: vinyl_chibi Cozy Outdoor

export const meta = {
  id: 'mummy_sleeping_bag',
  name: 'Mummy Sleeping Bag',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'rest_spot', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'sleeping_bag', 'mummy_bag', 'camp', 'survival', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the fleece-lined chest and hood cavity for pillows, gear, or rest status VFX',
    top_stack: 'Top center of the quilted chest flap for folded blankets, maps, or small camp props',
    slot_1: 'Beside the contoured footbox for a camp lantern, canteen, or boots'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_amber',
      options: ['alpine_amber', 'forest_pine', 'glacier_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagLength: {
      type: 'number',
      group: 'proportion',
      default: 1.98,
      min: 1.75,
      max: 2.20,
      step: 0.05
    },
    baffleCount: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 5,
      max: 8,
      step: 1
    },
    hasSleepingPad: {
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
      label: 'Alpine Amber Camp Setup',
      values: { colorway: 'alpine_amber', accentColor: '', bagLength: 1.98, baffleCount: 6, hasSleepingPad: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Ultralight Solo Bag',
      values: { colorway: 'forest_pine', accentColor: '', bagLength: 1.75, baffleCount: 5, hasSleepingPad: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Expedition Tall Setup',
      values: { colorway: 'glacier_cobalt', accentColor: '', bagLength: 2.20, baffleCount: 8, hasSleepingPad: true, openAmount: 0.4, nightMode: false }
    },
    night_or_state: {
      label: 'Starlight Night Camp',
      values: { colorway: 'glacier_cobalt', accentColor: '#00E5FF', bagLength: 2.00, baffleCount: 6, hasSleepingPad: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Pine Bivouac',
      values: { colorway: 'forest_pine', accentColor: '#FF9E2C', bagLength: 1.85, baffleCount: 7, hasSleepingPad: false, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'dome_camping_tent',
    'brass_camp_lantern',
    'camp_stove_kettle',
    'hiking_backpack_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeTaperedTube,
    makeLatheProfile, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_amber', 'forest_pine', 'glacier_cobalt'], 'alpine_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagLength = clamp(options.bagLength, 1.75, 2.20, 1.98);
  const baffleCount = clampInt(options.baffleCount, 5, 8, 6);
  const hasSleepingPad = options.hasSleepingPad !== undefined ? Boolean(options.hasSleepingPad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bagLength, baffleCount, hasSleepingPad, openAmount, nightMode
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
    alpine_amber:   { shell: '#D96B27', trim: '#39424E', lining: '#F3E5C8', pad: '#4D5B66', strap: '#2E343D', hardware: '#C8A24A', glow: '#FF9E2C', sack: '#B84A24' },
    forest_pine:    { shell: '#3B7A57', trim: '#2E3A36', lining: '#E8C574', pad: '#58635A', strap: '#2A302C', hardware: '#B8C4D0', glow: '#7CFF6B', sack: '#2B5B42' },
    glacier_cobalt: { shell: '#2F6FD6', trim: '#263248', lining: '#F59B56', pad: '#485668', strap: '#252C38', hardware: '#C4CFD9', glow: '#00E5FF', sack: '#1F4E9E' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = bagLength / 1.98;
  const padH = hasSleepingPad ? 0.042 * S : 0;
  const shoulderW = 0.78 * S;
  const hipW = 0.66 * S;
  const footW = 0.38 * S;
  const bagH = 0.24 * S;
  const baseY = padH;
  const padW = shoulderW + 0.14 * S;
  const padLen = bagLength + 0.12 * S;
  const zFoot = -bagLength * 0.46;
  const zHoodTip = bagLength * 0.48;
  const zNeck = bagLength * 0.29;
  const hingeZ = -0.02 * bagLength;
  const hingeY = baseY + bagH * 0.62;
  const flapLen = zNeck - hingeZ;
  const rSack = 0.095 * S;
  const sackLen = 0.34 * S;

  const L = strictLayout({
    S, bagLength, baffleCount, hasSleepingPad: hasSleepingPad ? 1 : 0,
    padH, shoulderW, hipW, footW, bagH, baseY, padW, padLen,
    zFoot, zHoodTip, zNeck, hingeZ, hingeY, flapLen, rSack, sackLen
  });

  const evalBagHalfW = (zVal) => {
    const u = clamp((zVal - L.zFoot) / (L.zHoodTip - L.zFoot), 0, 1, 0.5);
    if (u < 0.45) {
      const t = u / 0.45;
      return (L.footW + (L.hipW - L.footW) * Math.pow(t, 0.85)) * 0.5;
    }
    if (u < 0.78) {
      const t = (u - 0.45) / 0.33;
      return (L.hipW + (L.shoulderW - L.hipW) * Math.sin(t * Math.PI * 0.5)) * 0.5;
    }
    const t = (u - 0.78) / 0.22;
    return (L.shoulderW * (1 - 0.36 * t * t)) * 0.5;
  };

  const smoothVal = roleProfile.smoothness || 2.35;
  const matShell = makeMat('mat_bag_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.54, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45
  });
  const matLining = makeMat('mat_bag_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth', normalScale: 0.55
  });
  const matTrim = makeMat('mat_bag_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.40
  });
  const matPad = makeMat('mat_sleeping_pad', 'secondary_trim', {
    color: pal.pad, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.50
  });
  const matStrap = makeMat('mat_bag_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth', normalScale: 0.35
  });
  const matSack = makeMat('mat_stuff_sack', 'primary_surface', {
    color: pal.sack, roughness: 0.58, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45
  });
  const matHardware = makeMat('mat_bag_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlowPull = makeMat('mat_bag_glow_pull', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bag_shell) matByName.mat_bag_shell.color.set(p.shell);
    if (matByName.mat_bag_lining) matByName.mat_bag_lining.color.set(p.lining);
    if (matByName.mat_bag_trim) matByName.mat_bag_trim.color.set(p.trim);
    if (matByName.mat_sleeping_pad) matByName.mat_sleeping_pad.color.set(p.pad);
    if (matByName.mat_bag_strap) matByName.mat_bag_strap.color.set(p.strap);
    if (matByName.mat_stuff_sack) matByName.mat_stuff_sack.color.set(p.sack);
    if (matByName.mat_bag_hardware) matByName.mat_bag_hardware.color.set(p.hardware);
    if (matByName.mat_bag_glow_pull) {
      matByName.mat_bag_glow_pull.color.set(gHex);
      setDayEmissive(matByName.mat_bag_glow_pull, gHex, 0.15);
      setNightEmissive(matByName.mat_bag_glow_pull, gHex, 1.45);
    }
  });

  if (hasSleepingPad) {
    const padBaseGeo = makeRoundedBox(L.padW, L.padH, L.padLen, 0.016 * S, { segments: 2, smoothness: 2.6 });
    const padBase = markNamedPart(makeMesh('sleeping_pad_base', padBaseGeo, matPad));
    padBase.position.set(0, L.padH * 0.5, 0.01 * S);
    animGroup.add(padBase);
    padBaseGeo.dispose();

    const ribCount = 7;
    const ribGeo = makeRoundedBox(L.padW - 0.04 * S, 0.014 * S, 0.055 * S, 0.006 * S, { segments: 1, smoothness: 2.5 });
    for (let i = 0; i < ribCount; i++) {
      const rz = -L.padLen * 0.42 + (i / (ribCount - 1)) * (L.padLen * 0.84);
      const rib = makeMesh(`pad_foam_rib_${i + 1}`, ribGeo, matTrim);
      rib.position.set(0, L.padH - 0.003 * S, rz);
      animGroup.add(rib);
    }
    ribGeo.dispose();

    const strapGeo = makeRoundedBox(L.padW + 0.016 * S, 0.014 * S, 0.036 * S, 0.005 * S, { segments: 1, smoothness: 2.6 });
    for (const [si, sz] of [[1, -L.padLen * 0.34], [2, L.padLen * 0.36]]) {
      const strap = makeMesh(`pad_retention_strap_${si}`, strapGeo, matStrap);
      strap.position.set(0, L.padH * 0.52, sz);
      animGroup.add(strap);
    }
    strapGeo.dispose();
  }

  const hullPath = [];
  const hullStations = [];
  const hullSteps = 9;
  for (let i = 0; i <= hullSteps; i++) {
    const t = i / hullSteps;
    const zVal = L.zFoot + t * (L.zHoodTip - L.zFoot);
    const hw = evalBagHalfW(zVal);
    const hh = L.bagH * (0.48 + 0.14 * Math.sin(t * Math.PI));
    hullPath.push([0, L.baseY + hh * 0.52, zVal]);
    hullStations.push({
      t,
      profile: 'd_trim',
      scaleX: hh * 0.56,
      scaleY: hw
    });
  }
  const lowerHullGeo = makeLoftSurface(hullPath, hullStations, {
    tubularSeg: 20, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true
  });
  const lowerHull = markNamedPart(makeMesh('sleeping_bag_lower_hull', lowerHullGeo, matTrim));
  animGroup.add(lowerHull);
  lowerHullGeo.dispose();

  const linerLen = (L.zHoodTip - L.hingeZ) * 0.86;
  const linerGeo = makeRoundedBox(L.shoulderW * 0.78, L.bagH * 0.36, linerLen, 0.035 * S, {
    segments: 2, smoothness: 2.25, taper: 0.94
  });
  const linerMesh = markNamedPart(makeMesh('sleeping_bag_fleece_liner', linerGeo, matLining));
  linerMesh.position.set(0, L.baseY + L.bagH * 0.44, L.hingeZ + linerLen * 0.5 + 0.02 * S);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const footBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW * 1.04, L.bagH * 0.86, 0.18 * S, 0.042 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.88
  }));
  const footBox = markNamedPart(makeMesh('mummy_footbox_cap', footBoxGeo, matTrim));
  footBox.position.set(0, L.baseY + L.bagH * 0.48, L.zFoot + 0.07 * S);
  animGroup.add(footBox);
  footBoxGeo.dispose();

  for (const [li, sx] of [[1, -1], [2, 1]]) {
    const loopPts = [
      [sx * (L.footW * 0.32), L.baseY + L.bagH * 0.38, L.zFoot + 0.02 * S],
      [sx * (L.footW * 0.34), L.baseY + L.bagH * 0.34, L.zFoot - 0.045 * S],
      [sx * (L.footW * 0.24), L.baseY + L.bagH * 0.28, L.zFoot - 0.055 * S],
      [sx * (L.footW * 0.22), L.baseY + L.bagH * 0.36, L.zFoot + 0.02 * S]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.011 * S, 10, 6, { profile: 'strap', aspect: 0.45 });
    const loopMesh = makeMesh(`footbox_hang_loop_${li}`, loopGeo, matStrap);
    animGroup.add(loopMesh);
    loopGeo.dispose();
  }

  const lowerStartZ = L.zFoot + 0.14 * S;
  const lowerSpanZ = L.hingeZ - lowerStartZ;
  const lowerBaffleCount = Math.max(3, L.baffleCount - 2);
  const flapBaffleCount = Math.max(2, L.baffleCount - lowerBaffleCount);
  const lowerStepZ = lowerSpanZ / lowerBaffleCount;

  for (let i = 0; i < lowerBaffleCount; i++) {
    const bz = lowerStartZ + (i + 0.5) * lowerStepZ;
    const bw = evalBagHalfW(bz) * 2.02;
    const bh = L.bagH * (0.86 + 0.12 * (i / lowerBaffleCount));
    const bGeo = makeRoundedBox(bw, bh, lowerStepZ * 0.94, 0.048 * S, {
      segments: 2, smoothness: smoothVal
    });
    const baffle = markNamedPart(makeMesh(`lower_down_baffle_${i + 1}`, bGeo, matShell));
    baffle.position.set(0, L.baseY + bh * 0.54, bz);
    baffle.rotation.z = (rand() - 0.5) * 0.018;
    animGroup.add(baffle);
    bGeo.dispose();

    const seamW = bw * 0.96;
    const seamGeo = makeRoundedBox(seamW, bh * 0.84, 0.016 * S, 0.006 * S, { segments: 1, smoothness: 2.6 });
    const seam = makeMesh(`baffle_seam_welt_${i + 1}`, seamGeo, matTrim);
    seam.position.set(0, L.baseY + bh * 0.48, bz + lowerStepZ * 0.48);
    animGroup.add(seam);
    seamGeo.dispose();
  }

  const hoodPts = [];
  const hoodRadii = [];
  const hoodSegs = 12;
  const hoodRx = L.shoulderW * 0.44;
  const hoodRz = (L.zHoodTip - L.zNeck) * 0.95;
  const hoodCenterZ = L.zNeck + 0.01 * S;
  for (let i = 0; i <= hoodSegs; i++) {
    const ang = -Math.PI * 0.06 + (i / hoodSegs) * Math.PI * 1.12;
    const hx = Math.cos(ang) * hoodRx;
    const hz = hoodCenterZ + Math.sin(ang) * hoodRz;
    const hy = L.baseY + L.bagH * (0.58 + 0.24 * Math.sin((i / hoodSegs) * Math.PI));
    hoodPts.push([hx, hy, hz]);
    hoodRadii.push(0.082 * S * (0.88 + 0.22 * Math.sin((i / hoodSegs) * Math.PI)));
  }
  const hoodArchGeo = makeTaperedTube(hoodPts, hoodRadii, 20, 12, { capEnds: true });
  const hoodArch = markNamedPart(makeMesh('mummy_hood_shell', hoodArchGeo, matShell));
  animGroup.add(hoodArch);
  hoodArchGeo.dispose();

  const collarPts = [];
  for (let i = 0; i <= 10; i++) {
    const ang = Math.PI * 0.08 + (i / 10) * Math.PI * 0.84;
    collarPts.push([
      Math.cos(ang) * (hoodRx * 0.78),
      L.baseY + L.bagH * (0.54 + 0.16 * Math.sin((i / 10) * Math.PI)),
      hoodCenterZ + Math.sin(ang) * (hoodRz * 0.74)
    ]);
  }
  const collarGeo = makeTaperedTube(collarPts, 0.044 * S, 16, 10, { capEnds: true });
  const draftCollar = markNamedPart(makeMesh('hood_draft_collar', collarGeo, matLining));
  animGroup.add(draftCollar);
  collarGeo.dispose();

  const rCord = 0.0085 * S;
  const cordPts = [];
  for (let i = 0; i <= 10; i++) {
    const ang = Math.PI * 0.04 + (i / 10) * Math.PI * 0.92;
    cordPts.push([
      Math.cos(ang) * (hoodRx * 0.88),
      L.baseY + L.bagH * (0.64 + 0.18 * Math.sin((i / 10) * Math.PI)),
      hoodCenterZ + Math.sin(ang) * (hoodRz * 0.88)
    ]);
  }
  cordPts.push([-hoodRx * 0.92, L.baseY + L.bagH * 0.56, hoodCenterZ - 0.05 * S]);
  const cordGeo = makeTaperedTube(cordPts, rCord, 18, 8, { capEnds: true });
  const drawcord = markNamedPart(makeMesh('hood_cinch_drawcord', cordGeo, matStrap));
  animGroup.add(drawcord);
  cordGeo.dispose();

  const rGrommet = 0.015 * S;
  const gromGeo = new THREE.TorusGeometry(rGrommet, 0.0045 * S, 8, 12);
  for (const [gi, gx] of [[1, -hoodRx * 0.86], [2, hoodRx * 0.86]]) {
    const grom = makeMesh(`hood_grommet_${gi}`, gromGeo, matHardware);
    grom.position.set(gx, L.baseY + L.bagH * 0.62, hoodCenterZ + 0.03 * S);
    grom.rotation.y = Math.PI * 0.5;
    animGroup.add(grom);
  }
  gromGeo.dispose();

  const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.038 * S, 0.024 * S, 0.008 * S, { segments: 1, smoothness: 2.6 }));
  const cordToggle = markNamedPart(makeMesh('hood_cord_lock_toggle', toggleGeo, matHardware));
  cordToggle.position.set(-hoodRx * 0.92, L.baseY + L.bagH * 0.56, hoodCenterZ - 0.05 * S);
  animGroup.add(cordToggle);
  toggleGeo.dispose();

  const rBead = 0.016 * S;
  const toggleBeadGeo = new THREE.SphereGeometry(rBead, 10, 8);
  const toggleBead = makeMesh('hood_glow_toggle_bead', toggleBeadGeo, matGlowPull, false);
  toggleBead.position.set(-hoodRx * 0.92, L.baseY + L.bagH * 0.56, hoodCenterZ - 0.082 * S);
  animGroup.add(toggleBead);
  toggleBeadGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.18, 0, 0] });

  const flapLinerGeo = makeRoundedBox(L.shoulderW * 0.86, 0.024 * S, L.flapLen * 0.92, 0.012 * S, {
    segments: 2, smoothness: 2.4
  });
  const flapLiner = markNamedPart(makeMesh('chest_flap_fleece_liner', flapLinerGeo, matLining));
  flapLiner.position.set(0, -0.016 * S, L.flapLen * 0.48);
  lidOffset.add(flapLiner);
  flapLinerGeo.dispose();

  const flapStepZ = L.flapLen / flapBaffleCount;
  let heroChestBaffle = null;
  for (let i = 0; i < flapBaffleCount; i++) {
    const localZ = (i + 0.5) * flapStepZ;
    const worldZ = L.hingeZ + localZ;
    const bw = evalBagHalfW(worldZ) * 2.0;
    const bh = L.bagH * 0.46;
    const fGeo = makeRoundedBox(bw, bh, flapStepZ * 0.94, 0.044 * S, {
      segments: 2, smoothness: smoothVal
    });
    const fBaffle = markNamedPart(makeMesh(`chest_flap_baffle_${i + 1}`, fGeo, matShell));
    fBaffle.position.set(0, bh * 0.46, localZ);
    lidOffset.add(fBaffle);
    if (i === flapBaffleCount - 1) heroChestBaffle = fBaffle;
    fGeo.dispose();
  }

  const pocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.028 * S, 0.14 * S, 0.010 * S, {
    segments: 1, smoothness: 2.5
  }));
  const stashPocket = markNamedPart(makeMesh('chest_stash_pocket', pocketGeo, matTrim));
  stashPocket.position.set(L.shoulderW * 0.25, L.bagH * 0.48, L.flapLen * 0.46);
  lidOffset.add(stashPocket);
  pocketGeo.dispose();

  const zipTrackLen = L.flapLen * 0.96;
  const zipX = L.shoulderW * 0.48;
  const zipTrackGeo = makeRoundedBox(0.030 * S, 0.026 * S, zipTrackLen, 0.008 * S, { segments: 1, smoothness: 2.6 });
  const zipTrack = markNamedPart(makeMesh('side_zipper_track', zipTrackGeo, matTrim));
  zipTrack.position.set(zipX, L.bagH * 0.24, L.flapLen * 0.50);
  lidOffset.add(zipTrack);
  zipTrackGeo.dispose();

  const zipTeethGeo = makeRoundedBox(0.016 * S, 0.014 * S, zipTrackLen * 0.94, 0.004 * S, { segments: 1, smoothness: 2.8 });
  const zipTeeth = makeMesh('side_zipper_teeth', zipTeethGeo, matHardware);
  zipTeeth.position.set(zipX + 0.011 * S, L.bagH * 0.25, L.flapLen * 0.50);
  lidOffset.add(zipTeeth);
  zipTeethGeo.dispose();

  const sliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.052 * S, 0.007 * S, { segments: 1, smoothness: 2.6 }));
  const zipSlider = markNamedPart(makeMesh('zipper_slider_car', sliderGeo, matHardware));
  zipSlider.position.set(zipX + 0.016 * S, L.bagH * 0.26, L.flapLen * 0.84);
  lidOffset.add(zipSlider);
  sliderGeo.dispose();

  const pullTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.020 * S, 0.068 * S, 0.007 * S, { segments: 1, smoothness: 2.4 }));
  const zipPullTab = markNamedPart(makeMesh('zipper_glow_pull_tab', pullTabGeo, matGlowPull, false));
  zipPullTab.position.set(zipX + 0.030 * S, L.bagH * 0.26, L.flapLen * 0.84 + 0.048 * S);
  zipPullTab.rotation.y = 0.24;
  lidOffset.add(zipPullTab);
  pullTabGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_alpine_spec_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242B35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8B04B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8B04B';
    ctx2d.beginPath();
    ctx2d.moveTo(42, h - 42);
    ctx2d.lineTo(82, 40);
    ctx2d.lineTo(118, h - 42);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('-15C ALPINE', 138, 92, w - 165);
    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('800FP DOWN', 138, 134, w - 165);
  }, {
    width: 512, height: 180, roughness: 0.42, metalness: 0.08,
    dayEmissive: '#000000', dayEmissiveIntensity: 0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.35
  });

  if (heroChestBaffle) {
    mountSurfaceDecal('alpine_spec_patch', heroChestBaffle, matSpecDecal, [0.22 * S, 0.078 * S], {
      face: '+y',
      offsetUV: [-0.14 * S, 0.0],
      surfaceOffset: 0.0045 * S,
      parent: lidOffset
    });
  }

  if (hasSleepingPad) {
    const pillowGeo = makeSmoothBlob(0.15 * S, {
      wSeg: 14, hSeg: 10, amp: 0.05, freq: 2.2, scaleX: 1.55, scaleY: 0.48, scaleZ: 0.95, seed: 19
    });
    const campPillow = markNamedPart(makeMesh('camp_hood_pillow', pillowGeo, matLining));
    campPillow.position.set(0, L.baseY + L.bagH * 0.62, L.zNeck + 0.14 * S);
    animGroup.add(campPillow);
    pillowGeo.dispose();

    const sackX = L.padW * 0.5 + L.rSack + 0.045 * S;
    const sackZ = -L.bagLength * 0.24;
    const sackProfile = [
      [0, -L.sackLen * 0.5],
      [L.rSack * 0.82, -L.sackLen * 0.48],
      [L.rSack * 0.98, -L.sackLen * 0.32],
      [L.rSack, 0],
      [L.rSack * 0.98, L.sackLen * 0.32],
      [L.rSack * 0.78, L.sackLen * 0.46],
      [L.rSack * 0.42, L.sackLen * 0.50],
      [0, L.sackLen * 0.50]
    ];
    const sackGeo = makeLatheProfile(sackProfile, 16);
    const stuffSack = markNamedPart(makeMesh('compression_stuff_sack', sackGeo, matSack));
    stuffSack.position.set(sackX, L.rSack, sackZ);
    stuffSack.rotation.set(Math.PI * 0.5, 0.12, 0);
    animGroup.add(stuffSack);
    sackGeo.dispose();

    const sackBandGeo = new THREE.TorusGeometry(L.rSack + 0.006 * S, 0.010 * S, 8, 16);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.018 * S, 0.036 * S, 0.005 * S, { segments: 1, smoothness: 2.6 }));
    for (const [bi, bzOff] of [[1, -L.sackLen * 0.22], [2, L.sackLen * 0.22]]) {
      const band = makeMesh(`stuff_sack_strap_${bi}`, sackBandGeo, matStrap);
      band.position.set(sackX + Math.sin(0.12) * bzOff, L.rSack, sackZ + Math.cos(0.12) * bzOff);
      band.rotation.y = 0.12;
      animGroup.add(band);

      const buckle = makeMesh(`stuff_sack_buckle_${bi}`, buckleGeo, matHardware);
      buckle.position.set(sackX + Math.sin(0.12) * bzOff, L.rSack * 2.02, sackZ + Math.cos(0.12) * bzOff);
      buckle.rotation.y = 0.12;
      animGroup.add(buckle);
    }
    sackBandGeo.dispose();
    buckleGeo.dispose();

    addAutoCollider(stuffSack, {
      name: 'col_stuff_sack',
      type: 'capsule',
      parentNode: animGroup,
      axis: 'z',
      layer: 'prop'
    });
  }

  addSocket('interior_socket', animGroup, [0, L.baseY + L.bagH * 0.58, L.zNeck * 0.55], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.bagH * 0.52, L.flapLen * 0.50], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.footW * 0.5 - 0.18 * S, L.baseY, L.zFoot + 0.15 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_sleeping_bag_body',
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
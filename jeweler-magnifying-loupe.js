// Asset: jeweler_magnifying_loupe | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Precision 10x folding triplet jeweler's magnifying loupe with articulated swing-out barrel,
// 6-LED inspection ring, engraved hallmark medallion, and removable velvet showcase plinth.

export const meta = {
  id: 'jeweler_magnifying_loupe',
  name: 'Jeweler Magnifying Loupe',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'optical_instrument', 'hinged_mechanism', 'customizable_colorway'],
  sceneTags: ['jeweler', 'loupe', 'magnifier', 'optics', 'luxury', 'product', 'showcase', 'ecommerce'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top floating product callout and magnification spec anchor above the loupe'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_brass',
      options: ['vintage_brass', 'satin_chrome', 'obsidian_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lensDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.50,
      step: 0.04
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.7,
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Brass 10x Showcase',
      values: { colorway: 'vintage_brass', accentColor: '', lensDiameter: 0.42, hasDisplayStand: true, openAmount: 0.7, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Folded Pocket Chrome Loupe',
      values: { colorway: 'satin_chrome', accentColor: '', lensDiameter: 0.34, hasDisplayStand: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obsidian Master Loupe',
      values: { colorway: 'obsidian_gold', accentColor: '', lensDiameter: 0.50, hasDisplayStand: true, openAmount: 0.9, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'LED Night Appraisal Mode',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', lensDiameter: 0.46, hasDisplayStand: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Fully Deployed Standalone Loupe',
      values: { colorway: 'satin_chrome', accentColor: '#FF9E2C', lensDiameter: 0.42, hasDisplayStand: false, openAmount: 1.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'velvet_ring_display_box',
    'precision_diamond_tweezers',
    'digital_carat_pocket_scale',
    'gemologist_polariscope_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_brass', 'satin_chrome', 'obsidian_gold'], 'vintage_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lensDiameter = clamp(options.lensDiameter, 0.34, 0.50, 0.42);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.7);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, lensDiameter, hasDisplayStand, openAmount, nightMode, scale: S
  });

  const PALETTES = {
    vintage_brass: {
      body: '#D4A24C',
      trim: '#8F6A2E',
      baffle: '#252930',
      plinth: '#3B281E',
      velvet: '#5B1F2B',
      glass: '#B8E8FA',
      glow: '#FFF2C2'
    },
    satin_chrome: {
      body: '#C6D1DC',
      trim: '#6D7885',
      baffle: '#1E232A',
      plinth: '#262C36',
      velvet: '#1E3554',
      glass: '#CBEFFF',
      glow: '#00E5FF'
    },
    obsidian_gold: {
      body: '#2C313B',
      trim: '#E0B24C',
      baffle: '#181B20',
      plinth: '#211F24',
      velvet: '#233B36',
      glass: '#B4E6F8',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const rLens = lensDiameter * 0.5 * S;
  const rBarrel = rLens + 0.048 * S;
  const barrelH = 0.165 * S;
  const shellThick = 0.028 * S;
  const shellGapH = barrelH + 0.036 * S;
  const shellTotalH = shellGapH + shellThick * 2;
  const rHinge = 0.058 * S;
  const armLen = rBarrel + 0.165 * S;
  const rShellBroad = rBarrel + 0.040 * S;
  const rShellTail = rHinge + 0.034 * S;
  const footH = 0.026 * S;
  const plinthH = 0.145 * S;
  const plinthW = Math.max(0.96 * S, (armLen + rShellBroad + rShellTail) * 1.32);
  const plinthD = Math.max(0.70 * S, rShellBroad * 2.65);
  const loupeCenterY = hasDisplayStand ? (footH + plinthH + 0.34 * S) : (shellTotalH * 0.5);
  const hingeX = -armLen * 0.48;
  const hingeZ = -0.04 * S;
  const rGem = 0.064 * S;

  const L = strictLayout({
    S, rLens, rBarrel, barrelH, shellThick, shellGapH, shellTotalH,
    rHinge, armLen, rShellBroad, rShellTail,
    footH, plinthH, plinthW, plinthD, loupeCenterY, hingeX, hingeZ, rGem
  });

  const matBody = makeMat('mat_loupe_body', 'primary_surface', {
    color: pal.body, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.45
  });
  const matTrim = makeMat('mat_loupe_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
  });
  const matBaffle = makeMat('mat_loupe_baffle', 'secondary_trim', {
    color: pal.baffle, roughness: 0.84, metalness: 0.06, microKind: 'knurled_grip'
  });
  const matPlinth = makeMat('mat_loupe_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
  });
  const matVelvet = makeMat('mat_loupe_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_loupe_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_loupe_led', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  const matPlaque = makeCanvasDecal('mat_loupe_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.body;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(78, h * 0.5, 34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(56, h * 0.5);
    ctx2d.lineTo(100, h * 0.5);
    ctx2d.moveTo(78, h * 0.5 - 22);
    ctx2d.lineTo(78, h * 0.5 + 22);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7F3E9';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('10X TRIPLET · 21mm', 132, h * 0.38, w - 160);
    ctx2d.fillStyle = pal.body;
    ctx2d.font = '600 24px sans-serif';
    ctx2d.fillText('ACHROMATIC OPTICAL LOUPE', 132, h * 0.72, w - 160);
  }, {
    width: 512, height: 160, roughness: 0.30, metalness: 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matHallmark = makeCanvasDecal('mat_loupe_hallmark_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1A1E26';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.body;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.37, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('10X', cx, cy - 18, w * 0.62);
    ctx2d.fillStyle = pal.body;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('TRIPLET 21mm', cx, cy + 34, w * 0.68);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.28
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_loupe_body) matByName.mat_loupe_body.color.set(p.body);
    if (matByName.mat_loupe_trim) matByName.mat_loupe_trim.color.set(p.trim);
    if (matByName.mat_loupe_baffle) matByName.mat_loupe_baffle.color.set(p.baffle);
    if (matByName.mat_loupe_plinth) matByName.mat_loupe_plinth.color.set(p.plinth);
    if (matByName.mat_loupe_velvet) matByName.mat_loupe_velvet.color.set(p.velvet);
    if (matByName.mat_loupe_glass) matByName.mat_loupe_glass.color.set(p.glass);
    if (matByName.mat_loupe_led) {
      matByName.mat_loupe_led.color.set(g);
      setDayEmissive(matByName.mat_loupe_led, g, 0.28);
      setNightEmissive(matByName.mat_loupe_led, g, 1.50);
    }
    if (matByName.mat_loupe_plaque_decal) {
      setDayEmissive(matByName.mat_loupe_plaque_decal, g, 0.14);
      setNightEmissive(matByName.mat_loupe_plaque_decal, g, 0.95);
    }
  });

  // ---- Teardrop Protective Outer Shell (Top & Bottom Plates + Curved Rear Spine) ----
  const phi = Math.asin(Math.min(0.85, (L.rShellBroad - L.rShellTail) / L.armLen));
  const teardropPts = [];
  const segBroad = 18;
  for (let i = 0; i <= segBroad; i++) {
    const a = -(Math.PI * 0.5 + phi) + (i / segBroad) * (Math.PI + 2 * phi);
    teardropPts.push([L.armLen + L.rShellBroad * Math.cos(a), L.rShellBroad * Math.sin(a)]);
  }
  const segTail = 12;
  for (let i = 0; i <= segTail; i++) {
    const a = (Math.PI * 0.5 + phi) + (i / segTail) * (Math.PI - 2 * phi);
    teardropPts.push([L.rShellTail * Math.cos(a), L.rShellTail * Math.sin(a)]);
  }

  const shellPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    teardropPts, L.shellThick, 0.008 * S, { axis: 'y', bevelSegments: 2, smoothBevel: true }
  ));
  const shellTopY = L.loupeCenterY + L.shellGapH * 0.5 + L.shellThick * 0.5;
  const shellBotY = L.loupeCenterY - L.shellGapH * 0.5 - L.shellThick * 0.5;

  const shellTop = markNamedPart(makeMesh('loupe_shell_top', shellPlateGeo, matBody));
  shellTop.position.set(L.hingeX, shellTopY, L.hingeZ);
  const shellBot = markNamedPart(makeMesh('loupe_shell_bot', shellPlateGeo, matBody));
  shellBot.position.set(L.hingeX, shellBotY, L.hingeZ);
  animGroup.add(shellTop, shellBot);
  shellPlateGeo.dispose();

  // Curved rear spine wall along -Z edge (leaves +Z front mouth completely clear for swing-out)
  const spinePts = [];
  const spineSegs = 12;
  for (let i = 0; i <= spineSegs; i++) {
    const t = i / spineSegs;
    const angTail = Math.PI + t * (Math.PI * 0.5 - phi);
    if (i <= 4) {
      const u = i / 4;
      const a = Math.PI + u * (Math.PI * 0.5 - phi);
      spinePts.push([
        L.hingeX + (L.rShellTail - 0.014 * S) * Math.cos(a),
        L.loupeCenterY,
        L.hingeZ - (L.rShellTail - 0.014 * S) * Math.sin(a)
      ]);
    } else {
      const u = (i - 4) / (spineSegs - 4);
      const a = -(Math.PI * 0.5 + phi) + u * (Math.PI * 0.62);
      const rSp = L.rShellBroad - 0.014 * S;
      spinePts.push([
        L.hingeX + L.armLen + rSp * Math.cos(a),
        L.loupeCenterY,
        L.hingeZ + rSp * Math.sin(a)
      ]);
    }
    void angTail;
  }
  const spineGeo = makeTaperedTube(spinePts, 0.016 * S, 18, 8, {
    profile: 'rect', aspect: (L.shellGapH + L.shellThick * 0.65) / (0.032 * S),
    normalHint: [0, 1, 0], capEnds: true
  });
  const spineMesh = markNamedPart(makeMesh('loupe_shell_spine', spineGeo, matTrim));
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // Rear spine tactile ribs for back_34 richness
  const ribGeo = makeRoundedBox(0.022 * S, L.shellGapH * 0.72, 0.024 * S, 0.006 * S, 2, roleProfile.smoothness);
  for (const [rIdx, frac] of [[1, 0.25], [2, 0.50], [3, 0.75]]) {
    const rx = L.hingeX + L.armLen * frac;
    const rz = L.hingeZ - (L.rShellTail + (L.rShellBroad - L.rShellTail) * frac) - 0.004 * S;
    const rib = makeMesh(`loupe_spine_rib_${rIdx}`, ribGeo, matBody);
    rib.position.set(rx, L.loupeCenterY, rz);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Top hallmark medallion + circular decal (top_down focal detail)
  const rMedallion = L.rBarrel * 0.62;
  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rMedallion, 0], [rMedallion * 0.96, 0.018 * S], [0, 0.018 * S]
  ], 24));
  const medMesh = markNamedPart(makeMesh('loupe_hallmark_bezel', medGeo, matTrim));
  medMesh.position.set(L.hingeX + L.armLen, shellTopY + L.shellThick * 0.5 - 0.004 * S, L.hingeZ);
  animGroup.add(medMesh);
  medGeo.dispose();
  mountSurfaceDecal('loupe_hallmark_face', medMesh, matHallmark, [rMedallion * 1.72, rMedallion * 1.72], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Hinge barrel, slotted screw caps, and lanyard bail ring on teardrop tail
  const hingePinGeo = makeLatheProfile([
    [0, -L.shellTotalH * 0.54],
    [L.rHinge * 0.78, -L.shellTotalH * 0.54],
    [L.rHinge * 0.92, -L.shellTotalH * 0.50],
    [L.rHinge * 0.76, -L.shellTotalH * 0.44],
    [L.rHinge * 0.76, L.shellTotalH * 0.44],
    [L.rHinge * 0.92, L.shellTotalH * 0.50],
    [L.rHinge * 0.78, L.shellTotalH * 0.54],
    [0, L.shellTotalH * 0.54]
  ], 20);
  const hingePin = markNamedPart(makeMesh('loupe_hinge_pin', hingePinGeo, matTrim));
  hingePin.position.set(L.hingeX, L.loupeCenterY, L.hingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const slotGeo = makeRoundedBox(L.rHinge * 1.15, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  for (const [sTag, sy] of [['top', 1], ['bot', -1]]) {
    const slot = makeMesh(`loupe_hinge_slot_${sTag}`, slotGeo, matBaffle);
    slot.position.set(L.hingeX, L.loupeCenterY + sy * (L.shellTotalH * 0.54 + 0.002 * S), L.hingeZ);
    animGroup.add(slot);
  }
  slotGeo.dispose();

  const lugGeo = makeRoundedBox(0.068 * S, 0.062 * S, 0.056 * S, 0.014 * S, 2, roleProfile.smoothness);
  const lanyardLug = markNamedPart(makeMesh('loupe_lanyard_lug', lugGeo, matTrim));
  lanyardLug.position.set(L.hingeX - L.rShellTail - 0.018 * S, L.loupeCenterY, L.hingeZ);
  animGroup.add(lanyardLug);
  lugGeo.dispose();

  const lanyardRingGeo = new THREE.TorusGeometry(0.056 * S, 0.013 * S, 10, 22);
  const lanyardRing = markNamedPart(makeMesh('loupe_lanyard_ring', lanyardRingGeo, matTrim));
  lanyardRing.position.set(L.hingeX - L.rShellTail - 0.072 * S, L.loupeCenterY, L.hingeZ);
  lanyardRing.rotation.x = Math.PI * 0.5;
  animGroup.add(lanyardRing);
  lanyardRingGeo.dispose();

  // ---- Articulated Swing-Out Triplet Optical Lens Assembly (Zeroed Rest Pose) ----
  const loupeSwingPivot = markNamedPart(mountPivotAtLocal('loupe_swing_pivot', animGroup, [L.hingeX, L.loupeCenterY, L.hingeZ], {
    role: 'loupe_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-155, 0] },
    defaultOpenRatio: openAmount
  }));
  const loupeSwingOffset = makeOffsetGroup(loupeSwingPivot, 'loupe_swing_offset', {
    rot: [0, -openAmount * 2.45, 0]
  });

  // Tapered swing arm connecting hinge collar to optical barrel
  const swingArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armLen, L.barrelH * 0.52, 0.088 * S, 0.018 * S, 2, roleProfile.smoothness));
  const swingArm = markNamedPart(makeMesh('loupe_swing_arm', swingArmGeo, matBody));
  swingArm.position.set(L.armLen * 0.45, 0, 0);
  loupeSwingOffset.add(swingArm);
  swingArmGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -L.barrelH * 0.42], [L.rHinge * 1.16, -L.barrelH * 0.42],
    [L.rHinge * 1.22, -L.barrelH * 0.34], [L.rHinge * 1.22, L.barrelH * 0.34],
    [L.rHinge * 1.16, L.barrelH * 0.42], [0, L.barrelH * 0.42]
  ], 20);
  const hingeCollar = makeMesh('loupe_swing_collar', collarGeo, matBody);
  loupeSwingOffset.add(hingeCollar);
  collarGeo.dispose();

  // Machined outer triplet lens barrel (hollow ring via lathe)
  const rOuter = L.rBarrel;
  const rInner = L.rLens * 0.96;
  const halfBH = L.barrelH * 0.5;
  const barrelOuterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rInner, -halfBH],
    [rOuter * 0.94, -halfBH],
    [rOuter, -halfBH * 0.78],
    [rOuter, halfBH * 0.78],
    [rOuter * 0.94, halfBH],
    [rInner, halfBH],
    [rInner, halfBH * 0.65],
    [rInner * 0.94, halfBH * 0.55],
    [rInner * 0.94, -halfBH * 0.55],
    [rInner, -halfBH * 0.65],
    [rInner, -halfBH]
  ], 28));
  const lensBarrel = markNamedPart(makeMesh('loupe_lens_barrel', barrelOuterGeo, matBody));
  lensBarrel.position.set(L.armLen, 0, 0);
  loupeSwingOffset.add(lensBarrel);
  barrelOuterGeo.dispose();

  // Matte-black anti-reflective inner optical baffle & stepped retaining ring
  const baffleGeo = makeLatheProfile([
    [rInner * 0.88, -halfBH * 0.72],
    [rInner * 0.96, -halfBH * 0.72],
    [rInner * 0.96, halfBH * 0.72],
    [rInner * 0.88, halfBH * 0.72],
    [rInner * 0.88, -halfBH * 0.72]
  ], 24);
  const lensBaffle = markNamedPart(makeMesh('loupe_lens_baffle', baffleGeo, matBaffle));
  lensBaffle.position.set(L.armLen, 0, 0);
  loupeSwingOffset.add(lensBaffle);
  baffleGeo.dispose();

  // Knurled grip band + 12 tactile flutes around outer barrel
  const knurlBandGeo = makeLatheProfile([
    [rOuter * 0.98, -halfBH * 0.44],
    [rOuter + 0.014 * S, -halfBH * 0.36],
    [rOuter + 0.014 * S, halfBH * 0.36],
    [rOuter * 0.98, halfBH * 0.44],
    [rOuter * 0.98, -halfBH * 0.44]
  ], 28);
  const knurlBand = markNamedPart(makeMesh('loupe_knurl_band', knurlBandGeo, matBaffle));
  knurlBand.position.set(L.armLen, 0, 0);
  loupeSwingOffset.add(knurlBand);
  knurlBandGeo.dispose();

  const fluteGeo = makeRoundedBox(0.018 * S, L.barrelH * 0.46, 0.016 * S, 0.004 * S, 1, 2.5);
  const fluteCount = 12;
  for (let i = 0; i < fluteCount; i++) {
    const a = (i / fluteCount) * Math.PI * 2;
    const flute = makeMesh(`loupe_grip_flute_${i + 1}`, fluteGeo, matTrim);
    flute.position.set(L.armLen + Math.cos(a) * (rOuter + 0.013 * S), 0, Math.sin(a) * (rOuter + 0.013 * S));
    flute.rotation.y = -a;
    loupeSwingOffset.add(flute);
  }
  fluteGeo.dispose();

  // Top & bottom biconvex optical crystal triplet lens domes
  const lensDomeGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rLens * 0.55, -0.019 * S],
    [L.rLens * 0.92, -0.006 * S],
    [L.rLens * 0.92, 0.006 * S],
    [L.rLens * 0.55, 0.026 * S],
    [0, 0.032 * S]
  ], 24);
  const lensGlassTop = markNamedPart(makeMesh('loupe_glass_lens_top', lensDomeGeo, matGlass, false));
  lensGlassTop.position.set(L.armLen, halfBH * 0.38, 0);
  const lensGlassBot = makeMesh('loupe_glass_lens_bot', lensDomeGeo, matGlass, false);
  lensGlassBot.position.set(L.armLen, -halfBH * 0.38, 0);
  lensGlassBot.rotation.x = Math.PI;
  loupeSwingOffset.add(lensGlassTop, lensGlassBot);
  lensDomeGeo.dispose();

  // 6-Diode LED inspection ring + side power switch on lens barrel
  const ledBezelGeo = makeLatheProfile([
    [rInner * 0.94, -halfBH - 0.014 * S],
    [rOuter * 0.90, -halfBH - 0.014 * S],
    [rOuter * 0.94, -halfBH + 0.006 * S],
    [rInner * 0.94, -halfBH + 0.006 * S],
    [rInner * 0.94, -halfBH - 0.014 * S]
  ], 24);
  const ledBezel = markNamedPart(makeMesh('loupe_led_ring_bezel', ledBezelGeo, matTrim));
  ledBezel.position.set(L.armLen, 0, 0);
  loupeSwingOffset.add(ledBezel);
  ledBezelGeo.dispose();

  const rDiodeRing = (rInner + rOuter) * 0.46;
  const diodeGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const diode = makeMesh(`loupe_led_diode_${i + 1}`, diodeGeo, matLed, false);
    diode.position.set(L.armLen + Math.cos(a) * rDiodeRing, -halfBH - 0.012 * S, Math.sin(a) * rDiodeRing);
    loupeSwingOffset.add(diode);
  }
  diodeGeo.dispose();

  const swHousing = makeMesh('loupe_led_switch_housing', makeRoundedBox(0.056 * S, 0.044 * S, 0.042 * S, 0.008 * S, 2, roleProfile.smoothness), matTrim);
  swHousing.position.set(L.armLen * 0.56, 0, 0.048 * S);
  const swButton = makeMesh('loupe_led_switch_btn', makeRoundedBox(0.026 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.4), matLed, false);
  swButton.position.set(L.armLen * 0.56, 0, 0.068 * S);
  loupeSwingOffset.add(swHousing, swButton);

  // ---- Optional Velvet Showcase Plinth, Cradle Posts, Spec Plaque & Rotating Gem Specimen ----
  if (hasDisplayStand) {
    const plinth = markNamedPart(makeMesh('loupe_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6), matPlinth));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTopY = L.footH + L.plinthH;
    const trimRim = makeMesh('loupe_plinth_trim_rim', makeRoundedBox(L.plinthW * 0.90, 0.022 * S, L.plinthD * 0.86, 0.014 * S, 2, 2.6), matTrim);
    trimRim.position.set(0, plinthTopY + 0.005 * S, 0);
    const velvetPad = markNamedPart(makeMesh('loupe_velvet_pad', makeRoundedBox(L.plinthW * 0.84, 0.026 * S, L.plinthD * 0.78, 0.016 * S, 2, 2.4), matVelvet));
    velvetPad.position.set(0, plinthTopY + 0.012 * S, 0);
    animGroup.add(trimRim, velvetPad);

    const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`loupe_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
        foot.position.set(sx * (L.plinthW * 0.41), L.footH * 0.5, sz * (L.plinthD * 0.39));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    // Front magnification spec plaque mounted strictly on plinth outer face
    const plaqueBezel = markNamedPart(makeMesh('loupe_plaque_bezel', makeRoundedBox(0.38 * S, 0.105 * S, 0.038 * S, 0.010 * S, 2, 2.6), matTrim));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('loupe_plaque_face', plaqueBezel, matPlaque, [0.33 * S, 0.076 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Twin precision cradle stanchions bridging plinth cleanly into bottom shell plate
    const postH = (shellBotY - plinthTopY) + 0.032 * S;
    const postGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.044 * S, 0.028 * S],
      [0.026 * S, 0.045 * S], [0.024 * S, postH - 0.030 * S],
      [0.042 * S, postH - 0.014 * S], [0.046 * S, postH], [0, postH]
    ], 16);
    for (const [pTag, px] of [['tail', L.hingeX + 0.02 * S], ['lobe', L.hingeX + L.armLen * 0.88]]) {
      const post = markNamedPart(makeMesh(`loupe_cradle_post_${pTag}`, postGeo, matTrim));
      post.position.set(px, plinthTopY - 0.012 * S, L.hingeZ);
      animGroup.add(post);
    }
    postGeo.dispose();

    // Faceted inspection gem specimen on velvet plinth beneath the swing-out optical path
    const gemX = 0.22 * S;
    const gemZ = 0.14 * S;
    const gemStandGeo = makeLatheProfile([
      [0, 0], [0.076 * S, 0], [0.068 * S, 0.018 * S],
      [0.038 * S, 0.036 * S], [0.048 * S, 0.052 * S], [0, 0.052 * S]
    ], 16);
    const gemStand = markNamedPart(makeMesh('loupe_gem_pedestal', gemStandGeo, matTrim));
    gemStand.position.set(gemX, plinthTopY + 0.014 * S, gemZ);
    animGroup.add(gemStand);
    gemStandGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [gemX, plinthTopY + 0.115 * S, gemZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.7 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const gemMesh = markNamedPart(makeMesh('loupe_specimen_gem', gemGeo, matLed, false));
    gemMesh.scale.set(1.0, 0.82, 1.0);
    corePivot.add(gemMesh);
    gemGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, shellTopY + L.shellThick * 0.5 + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_loupe_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}
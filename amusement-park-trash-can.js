// Asset: amusement_park_trash_can | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi amusement park hooded trash bin with hinged service hood, swinging push-flap,
// hollow liner cavity, carnival marquee crown, and asymmetric side cup-tray.

export const meta = {
  id: 'amusement_park_trash_can',
  name: 'Amusement Park Trash Can',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_flap', 'customizable_colorway'],
  sceneTags: ['amusement_park', 'theme_park', 'carnival', 'trash_can', 'bin', 'prop', 'street'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow bin liner cavity for litter props or pickup drops',
    top_stack: 'Top crown of hooded lid for stacking small props or signage',
    cup_slot: 'Side refreshment tray shelf for resting a drink cup or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carnival_red',
      options: ['carnival_red', 'wonderland_blue', 'emerald_midway', 'cotton_candy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.46,
      max: 0.68,
      step: 0.02
    },
    hasMarqueeCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideTray: {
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
      label: 'Classic Midway Red Bin',
      values: { colorway: 'carnival_red', accentColor: '', binWidth: 0.56, hasMarqueeCrown: true, hasSideTray: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Utility Park Bin',
      values: { colorway: 'emerald_midway', accentColor: '', binWidth: 0.46, hasMarqueeCrown: false, hasSideTray: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Boulevard Carnival Bin',
      values: { colorway: 'wonderland_blue', accentColor: '', binWidth: 0.68, hasMarqueeCrown: true, hasSideTray: true, openAmount: 0.4, nightMode: false }
    },
    night_or_state: {
      label: 'Night Parade Illuminated Bin',
      values: { colorway: 'cotton_candy', accentColor: '#00E5FF', binWidth: 0.58, hasMarqueeCrown: true, hasSideTray: false, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Service Tray Bin',
      values: { colorway: 'carnival_red', accentColor: '#FF9E2C', binWidth: 0.62, hasMarqueeCrown: false, hasSideTray: true, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'carnival_popcorn_cart',
    'theme_park_lamp_post',
    'midway_ticket_kiosk',
    'park_wayfinding_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carnival_red', 'wonderland_blue', 'emerald_midway', 'cotton_candy'], 'carnival_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 0.46, 0.68, 0.56);
  const hasMarqueeCrown = options.hasMarqueeCrown !== undefined ? Boolean(options.hasMarqueeCrown) : true;
  const hasSideTray = options.hasSideTray !== undefined ? Boolean(options.hasSideTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasMarqueeCrown, hasSideTray, openAmount, nightMode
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
    carnival_red:    { primary: '#C93B4B', trim: '#FFF6E5', stripe: '#F2B83B', plinth: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
    wonderland_blue: { primary: '#2F6FD6', trim: '#FFF6E5', stripe: '#56C2F6', plinth: '#353D4B', brass: '#E6B84C', glow: '#00E5FF' },
    emerald_midway:  { primary: '#3B8C5A', trim: '#F5E9D3', stripe: '#E8B84B', plinth: '#343A40', brass: '#D48E4C', glow: '#FFCA3A' },
    cotton_candy:    { primary: '#E26A8A', trim: '#EFFAF6', stripe: '#6FD6C8', plinth: '#463E4F', brass: '#E2B857', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.carnival_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const footH = 0.028 * S;
  const plinthH = 0.068 * S;
  const bodyW = binWidth * S;
  const bodyD = Math.max(0.46, binWidth * 0.94) * S;
  const bodyH = 0.68 * S;
  const bodyBaseY = footH + plinthH;
  const lidHingeY = bodyBaseY + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const hoodH = 0.20 * S;
  const hoodArchH = 0.14 * S;
  const chuteW = bodyW * 0.58;
  const chuteH = 0.165 * S;
  const chuteD = 0.15 * S;
  const chuteRecess = 0.125 * S;
  const chuteBorder = 0.022 * S;
  const chuteCenterY = hoodH * 0.62;
  const chuteCenterZ = bodyD + 0.056 * S;
  const flapW = chuteW - chuteBorder * 2 - 0.014 * S;
  const flapH = chuteH - chuteBorder * 2 - 0.012 * S;
  const flapThick = 0.016 * S;
  const trayW = 0.21 * S;
  const trayD = bodyD * 0.56;
  const trayY = bodyBaseY + bodyH * 0.72;

  const L = strictLayout({
    S, footH, plinthH, bodyW, bodyD, bodyH, bodyBaseY,
    lidHingeY, lidHingeZ, hoodH, hoodArchH,
    chuteW, chuteH, chuteD, chuteRecess, chuteBorder, chuteCenterY, chuteCenterZ,
    flapW, flapH, flapThick, trayW, trayD, trayY,
    hasMarqueeCrown, hasSideTray
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);

  const matPrimary = makeMat('mat_bin_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.44, metalness: 0.06, aoMode: 'warm'
  });
  const matTrim = makeMat('mat_bin_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.04, aoMode: 'warm'
  });
  const matStripe = makeMat('mat_bin_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.46, metalness: 0.08, aoMode: 'warm'
  });
  const matPlinth = makeMat('mat_bin_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matLiner = makeMat('mat_bin_liner', 'secondary_trim', {
    color: '#2B3038', roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_bin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matThroat = makeMat('mat_bin_throat', 'secondary_trim', {
    color: '#1E222A', roughness: 0.88, metalness: 0.02
  });
  const matGlow = makeMat('mat_bin_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carnival_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bin_primary) matByName.mat_bin_primary.color.set(p.primary);
    if (matByName.mat_bin_trim) matByName.mat_bin_trim.color.set(p.trim);
    if (matByName.mat_bin_stripe) matByName.mat_bin_stripe.color.set(p.stripe);
    if (matByName.mat_bin_plinth) matByName.mat_bin_plinth.color.set(p.plinth);
    if (matByName.mat_bin_brass) matByName.mat_bin_brass.color.set(p.brass);
    if (matByName.mat_bin_glow) {
      matByName.mat_bin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bin_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_bin_glow, gHex, 1.45);
    }
  });

  // 1. Weighted Cast-Iron Plinth & Rubber Leveling Feet
  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bodyW + 0.056 * S, L.plinthH, L.bodyD + 0.056 * S, 0.016 * S, 2, smoothVal, 0.94)
  );
  const plinthMesh = markNamedPart(makeMesh('bin_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rFoot = 0.044 * S;
  const footGeo = makeLatheProfile(
    [[0, 0], [rFoot, 0], [rFoot * 0.96, L.footH * 0.72], [rFoot * 0.78, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]],
    lodSeg(12, 8)
  );
  const boltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.bodyW * 0.5 - 0.022 * S);
      const fz = sz * (L.bodyD * 0.5 - 0.022 * S);
      const foot = makeMesh(`bin_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matPlinth);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const bolt = makeMesh(`bin_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.bodyW * 0.5 + 0.012 * S), L.footH + L.plinthH * 0.88, sz * (L.bodyD * 0.5 + 0.012 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();

  // 2. Main Hollow Bin Body (Upward Recessed Cavity for Liner & Open Service View)
  const wallT = 0.046 * S;
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, wallT, L.bodyH * 0.82, 0.018 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bin_body', bodyGeo, matPrimary));
  bodyMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Corner Carnival Pilasters, Bumper Collar & Waist Rim
  const pilasterGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.056 * S, L.bodyH - 0.02 * S, 0.056 * S, 0.014 * S, 2, smoothVal)
  );
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pil = makeMesh(`bin_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matTrim);
      pil.position.set(sx * (L.bodyW * 0.5 - 0.012 * S), L.bodyBaseY + L.bodyH * 0.5, sz * (L.bodyD * 0.5 - 0.012 * S));
      animGroup.add(pil);

      const rivet = makeMesh(`bin_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      rivet.position.set(sx * (L.bodyW * 0.5 + 0.010 * S), L.bodyBaseY + L.bodyH * 0.86, sz * (L.bodyD * 0.5 + 0.014 * S));
      animGroup.add(rivet);
    }
  }
  pilasterGeo.dispose();
  boltGeo.dispose();

  const lowerBandGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bodyW + 0.032 * S, 0.054 * S, L.bodyD + 0.032 * S, 0.014 * S, 2, smoothVal)
  );
  const lowerBand = makeMesh('bin_lower_bumper', lowerBandGeo, matStripe);
  lowerBand.position.set(0, L.bodyBaseY + 0.034 * S, 0);
  animGroup.add(lowerBand);
  lowerBandGeo.dispose();

  const upperCollarGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bodyW + 0.040 * S, 0.048 * S, L.bodyD + 0.040 * S, 0.014 * S, 2, smoothVal)
  );
  const upperCollar = markNamedPart(makeMesh('bin_upper_collar', upperCollarGeo, matTrim));
  upperCollar.position.set(0, L.lidHingeY - 0.022 * S, 0);
  animGroup.add(upperCollar);
  upperCollarGeo.dispose();

  // Side Decorative Carnival Stripes (Stepped proudly to prevent Z-fighting)
  const sideStripeGeo = makeRoundedBox(0.018 * S, L.bodyH * 0.62, 0.042 * S, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const [si, zOff] of [-0.10 * S, 0, 0.10 * S].entries()) {
      const stripe = makeMesh(`bin_side_stripe_${sx > 0 ? 'l' : 'r'}_${si + 1}`, sideStripeGeo, si === 1 ? matStripe : matTrim);
      stripe.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyBaseY + L.bodyH * 0.50, zOff);
      animGroup.add(stripe);
    }
  }
  sideStripeGeo.dispose();

  // Front Service Lock Latch & Rear Maintenance Push-Bar / Hinges
  const lockPlateGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(
      [[-0.046 * S, 0.036 * S], [0.046 * S, 0.036 * S], [0.038 * S, -0.042 * S], [0, -0.060 * S], [-0.038 * S, -0.042 * S]],
      0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    )
  );
  const lockPlate = markNamedPart(makeMesh('bin_front_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.bodyBaseY + L.bodyH * 0.80, L.bodyD * 0.5 + 0.010 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const keyholeMesh = makeMesh('bin_front_keyhole', new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.014 * S, 8), matPlinth);
  keyholeMesh.rotation.x = Math.PI * 0.5;
  keyholeMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.79, L.bodyD * 0.5 + 0.022 * S);
  animGroup.add(keyholeMesh);

  const rearHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.034 * S, 0.008 * S, 1, 2.5));
  for (const [hi, hx] of [-L.bodyW * 0.28, L.bodyW * 0.28].entries()) {
    const knuckle = makeMesh(`bin_rear_hinge_${hi + 1}`, rearHingeGeo, matBrass);
    knuckle.position.set(hx, L.lidHingeY - 0.006 * S, L.lidHingeZ - 0.016 * S);
    animGroup.add(knuckle);
  }
  rearHingeGeo.dispose();

  const handleY = L.bodyBaseY + L.bodyH * 0.74;
  const handleZ = -L.bodyD * 0.5 - 0.055 * S;
  const rearBar = markNamedPart(
    makeStrutBetween('bin_rear_handle_bar', [-0.13 * S, handleY, handleZ], [0.13 * S, handleY, handleZ], 0.013 * S, matBrass, {
      embed: 0.004 * S, radialSeg: 10, parent: animGroup
    })
  );
  for (const [si, sx] of [-1, 1].entries()) {
    makeStrutBetween(
      `bin_rear_handle_standoff_${si + 1}`,
      [sx * 0.115 * S, handleY, -L.bodyD * 0.5 + 0.012 * S],
      [sx * 0.115 * S, handleY, handleZ],
      0.011 * S, matBrass,
      { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );
  }
  void rearBar;

  // 3. Interior Trash Liner Bag & Playful Park Litter (Visible When Hood Opens)
  const linerRimGeo = makeRoundedBox(L.bodyW - wallT * 2.05, 0.034 * S, L.bodyD - wallT * 2.05, 0.012 * S, 1, 2.4);
  const linerRim = markNamedPart(makeMesh('bin_liner_rim', linerRimGeo, matLiner));
  linerRim.position.set(0, L.lidHingeY - 0.052 * S, 0);
  animGroup.add(linerRim);
  linerRimGeo.dispose();

  const linerBagGeo = makeSmoothBlob(Math.min(L.bodyW, L.bodyD) * 0.34, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.4, scaleX: 1.04, scaleY: 0.85, scaleZ: 0.96, seed: 19
  });
  const linerBag = makeMesh('bin_liner_bag', linerBagGeo, matLiner);
  linerBag.position.set(0, L.bodyBaseY + L.bodyH * 0.54, 0);
  animGroup.add(linerBag);
  linerBagGeo.dispose();

  const rCup = 0.036 * S;
  const cupGeo = makeLatheProfile(
    [[0, 0], [rCup * 0.72, 0], [rCup, 0.105 * S], [rCup * 1.08, 0.112 * S], [rCup * 0.88, 0.112 * S], [0, 0.092 * S]],
    10
  );
  const popcornCup = makeMesh('bin_interior_cup', cupGeo, matStripe);
  popcornCup.position.set(-0.06 * S, L.bodyBaseY + L.bodyH * 0.74, 0.04 * S);
  popcornCup.rotation.set(0.32, 0.45, -0.24);
  animGroup.add(popcornCup);
  cupGeo.dispose();

  // 4. Front & Back Park Graphics Decals
  const matFrontSign = makeCanvasDecal('mat_bin_front_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 78px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRASH', w * 0.5, h * 0.44, w - 88);

    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('KEEP OUR PARK CLEAN', w * 0.5, h * 0.74, w - 88);

    ctx2d.fillStyle = '#D4A24C';
    for (const sx of [72, w - 72]) {
      ctx2d.beginPath();
      ctx2d.arc(sx, h * 0.44, 14, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('bin_front_sign', bodyMesh, matFrontSign, [L.bodyW * 0.68, L.bodyH * 0.36], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackEmblem = makeCanvasDecal('mat_bin_back_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 16;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PARK', w * 0.5, h * 0.42, w * 0.58);
    ctx2d.fillText('CARE', w * 0.5, h * 0.60, w * 0.58);
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.10, clipCircle: true });

  mountSurfaceDecal('bin_back_emblem', bodyMesh, matBackEmblem, [L.bodyW * 0.38, L.bodyW * 0.38], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, -0.05 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Optional Asymmetric Side Refreshment Tray & Cup-Holder Ring
  if (L.hasSideTray) {
    const trayX = -(L.bodyW * 0.5 + L.trayW * 0.5 - 0.008 * S);
    const trayGeo = bakeConvexEdgeHighlight(
      makeRecessedPanel(L.trayW, 0.044 * S, L.trayD, 0.018 * S, 0.018 * S, 0.008 * S, { upAxis: '+y' })
    );
    const trayMesh = markNamedPart(makeMesh('bin_side_tray', trayGeo, matTrim));
    trayMesh.position.set(trayX, L.trayY, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    for (const [bi, bz] of [-L.trayD * 0.32, L.trayD * 0.32].entries()) {
      makeStrutBetween(
        `bin_tray_bracket_${bi + 1}`,
        [-L.bodyW * 0.5 + 0.012 * S, L.trayY - 0.11 * S, bz],
        [trayX - L.trayW * 0.24, L.trayY - 0.012 * S, bz],
        0.012 * S, matBrass,
        { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const rRing = 0.046 * S;
    const cupRing = makeMesh('bin_side_cup_ring', new THREE.TorusGeometry(rRing, 0.009 * S, 8, 16), matBrass);
    cupRing.rotation.x = Math.PI * 0.5;
    cupRing.position.set(trayX, L.trayY + 0.048 * S, 0);
    animGroup.add(cupRing);

    makeStrutBetween(
      'bin_cup_ring_post',
      [-L.bodyW * 0.5 + 0.010 * S, L.trayY + 0.048 * S, 0],
      [trayX + rRing, L.trayY + 0.048 * S, 0],
      0.009 * S, matBrass,
      { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 6. Hinged Domed Carnival Hood (lid_pivot at upper-rear rim, Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const hoodGeo = makeVaultedChestBox(L.bodyW * 1.01, L.bodyW * 0.96, L.hoodH, L.bodyD * 1.01, L.bodyD * 0.96, L.hoodArchH, {
    hollow: true, wallThickness: 0.032 * S
  });
  const hoodMesh = markNamedPart(makeMesh('bin_hood', hoodGeo, matPrimary));
  hoodMesh.position.set(0, L.hoodH * 0.5, L.bodyD * 0.5);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(
    makeVaultedChestBox(0.048 * S, 0.048 * S, L.hoodH + 0.014 * S, L.bodyD * 1.03, L.bodyD * 0.98, L.hoodArchH + 0.014 * S, {
      hollow: true, wallThickness: 0.024 * S
    })
  );
  for (const [ri, rx] of [-L.bodyW * 0.34, L.bodyW * 0.34].entries()) {
    const rib = makeMesh(`bin_hood_rib_${ri + 1}`, ribGeo, matTrim);
    rib.position.set(rx, L.hoodH * 0.5, L.bodyD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Front Protruding Push-Chute Bezel (Recessed Cavity + Swinging Push-Flap)
  const chuteGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.chuteW, L.chuteH, L.chuteD, L.chuteBorder, L.chuteRecess, 0.012 * S, { upAxis: '+z' })
  );
  const chuteMesh = markNamedPart(makeMesh('bin_chute_bezel', chuteGeo, matTrim));
  chuteMesh.position.set(0, L.chuteCenterY, L.chuteCenterZ);
  lidOffset.add(chuteMesh);
  chuteGeo.dispose();

  const throatBackGeo = makeRoundedBox(L.chuteW - L.chuteBorder * 2.1, L.chuteH - L.chuteBorder * 2.1, 0.014 * S, 0.004 * S, 1, 2.2);
  const throatBack = makeMesh('bin_chute_throat', throatBackGeo, matThroat, false);
  throatBack.position.set(0, L.chuteCenterY, L.chuteCenterZ + L.chuteD * 0.5 - L.chuteRecess + 0.010 * S);
  lidOffset.add(throatBack);
  throatBackGeo.dispose();

  const flapHingeY = L.chuteCenterY + L.chuteH * 0.5 - L.chuteBorder - 0.008 * S;
  const flapHingeZ = L.chuteCenterZ + L.chuteD * 0.5 - 0.016 * S;
  const flapPivot = markNamedPart(mountPivotAtLocal('flap_pivot', lidOffset, [0, flapHingeY, flapHingeZ], {
    role: 'push_flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 52] },
    defaultOpenRatio: openAmount * 0.45
  }));
  const flapOffset = makeOffsetGroup(flapPivot, 'flap_swing_offset', { rot: [openAmount * 0.42, 0, 0] });

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flapW, L.flapH, L.flapThick, 0.006 * S, 1, 2.5));
  const flapMesh = markNamedPart(makeMesh('bin_push_flap', flapGeo, matStripe));
  flapMesh.position.set(0, -L.flapH * 0.5, 0);
  flapOffset.add(flapMesh);
  flapGeo.dispose();

  const flapGripGeo = makeRoundedBox(L.flapW * 0.52, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  const flapGrip = makeMesh('bin_push_flap_grip', flapGripGeo, matBrass);
  flapGrip.position.set(0, -L.flapH * 0.78, L.flapThick * 0.5 + 0.006 * S);
  flapOffset.add(flapGrip);
  flapGripGeo.dispose();

  const matPushDecal = makeCanvasDecal('mat_bin_push_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 62px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PUSH', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.10 });

  mountSurfaceDecal('bin_push_decal', flapMesh, matPushDecal, [L.flapW * 0.74, L.flapH * 0.52], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.004 * S,
    parent: flapOffset
  });

  // 7. Hood Top Detail: Carnival Marquee Crown OR Sleek Brass Grab Handle
  const hoodTopY = L.hoodH + L.hoodArchH;
  if (L.hasMarqueeCrown) {
    const crownBaseGeo = makeLatheProfile(
      [[0, 0], [0.095 * S, 0], [0.088 * S, 0.032 * S], [0.056 * S, 0.058 * S], [0, 0.058 * S]],
      lodSeg(14, 10)
    );
    const crownBase = markNamedPart(makeMesh('bin_marquee_pedestal', crownBaseGeo, matBrass));
    crownBase.position.set(0, hoodTopY - 0.014 * S, L.bodyD * 0.5);
    lidOffset.add(crownBase);
    crownBaseGeo.dispose();

    const starPts = [];
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI) / 5 + Math.PI * 0.5;
      const rad = i % 2 === 0 ? 0.072 * S : 0.034 * S;
      starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    const starGeo = bakeConvexEdgeHighlight(
      makeBeveledExtrude(starPts, 0.026 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 })
    );
    const starMesh = markNamedPart(makeMesh('bin_marquee_star', starGeo, matGlow, false));
    starMesh.position.set(0, hoodTopY + 0.095 * S, L.bodyD * 0.5);
    lidOffset.add(starMesh);
    starGeo.dispose();

    const rBulb = 0.018 * S;
    const bulbGeo = new THREE.SphereGeometry(rBulb, 10, 8);
    const socketGeo = new THREE.CylinderGeometry(rBulb * 0.72, rBulb * 0.88, 0.018 * S, 8);
    for (const [bi, bx, bz] of [
      [1, -L.bodyW * 0.34, L.bodyD * 0.18],
      [2,  L.bodyW * 0.34, L.bodyD * 0.18],
      [3, -L.bodyW * 0.34, L.bodyD * 0.82],
      [4,  L.bodyW * 0.34, L.bodyD * 0.82]
    ]) {
      const sock = makeMesh(`bin_bulb_socket_${bi}`, socketGeo, matBrass);
      sock.position.set(bx, hoodTopY - 0.026 * S, bz);
      lidOffset.add(sock);

      const bulb = makeMesh(`bin_marquee_bulb_${bi}`, bulbGeo, matGlow, false);
      bulb.position.set(bx, hoodTopY - 0.006 * S, bz);
      lidOffset.add(bulb);
    }
    bulbGeo.dispose();
    socketGeo.dispose();
  } else {
    makeStrutBetween(
      'bin_hood_top_handle',
      [-0.09 * S, hoodTopY + 0.032 * S, L.bodyD * 0.5],
      [0.09 * S, hoodTopY + 0.032 * S, L.bodyD * 0.5],
      0.012 * S, matBrass,
      { embed: 0.004 * S, radialSeg: 10, parent: lidOffset }
    );
    for (const [si, sx] of [-1, 1].entries()) {
      makeStrutBetween(
        `bin_hood_handle_post_${si + 1}`,
        [sx * 0.078 * S, hoodTopY - 0.014 * S, L.bodyD * 0.5],
        [sx * 0.078 * S, hoodTopY + 0.032 * S, L.bodyD * 0.5],
        0.010 * S, matBrass,
        { embed: 0.008 * S, radialSeg: 8, parent: lidOffset }
      );
    }
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bodyBaseY + L.bodyH * 0.68, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, hoodTopY + (L.hasMarqueeCrown ? 0.165 * S : 0.044 * S), L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (L.hasSideTray) {
    addSocket('cup_slot', animGroup, [-(L.bodyW * 0.5 + L.trayW * 0.5 - 0.008 * S), L.trayY + 0.014 * S, 0], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }

  addAutoCollider(bodyMesh, {
    name: 'col_bin_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(hoodMesh, {
    name: 'col_bin_hood',
    type: 'box',
    parentNode: lidOffset,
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
// Asset: cardboard_shipping_tube | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial-grade spiral-wound cardboard shipping tube with hinged HDPE cap, rolled blueprint, and studio plinth.
export const meta = {
  id: 'cardboard_shipping_tube',
  name: 'Cardboard Shipping Tube',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'openable_container', 'customizable_colorway'],
  sceneTags: ['ecommerce', 'shipping', 'packaging', 'cardboard', 'tube', 'parcel', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top floating anchor for e-commerce status badges or shipping telemetry labels',
    interior_socket: 'Inside hollow cardboard tube cavity for rolled posters or pickup items',
    top_stack: 'Top center of hinged HDPE end cap for stacking small props when closed'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kraft_classic',
      options: ['kraft_classic', 'studio_white', 'express_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tubeHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasRolledPoster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Kraft Mailer',
      values: { colorway: 'kraft_classic', accentColor: '', tubeHeight: 0.88, hasRolledPoster: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sealed White Tube',
      values: { colorway: 'studio_white', accentColor: '', tubeHeight: 0.68, hasRolledPoster: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Express Blueprint Tube',
      values: { colorway: 'express_slate', accentColor: '', tubeHeight: 1.12, hasRolledPoster: true, openAmount: 0.85, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Smart RFID Night Parcel',
      values: { colorway: 'express_slate', accentColor: '#00E5FF', tubeHeight: 0.94, hasRolledPoster: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimal Studio Tube',
      values: { colorway: 'studio_white', accentColor: '#FF9E2C', tubeHeight: 0.80, hasRolledPoster: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'corrugated_parcel_box',
    'bubble_mailer_envelope',
    'packing_tape_dispenser',
    'fragile_shipping_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kraft_classic', 'studio_white', 'express_slate'], 'kraft_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tubeHeight = clamp(options.tubeHeight, 0.68, 1.12, 0.88);
  const hasRolledPoster = options.hasRolledPoster !== undefined ? Boolean(options.hasRolledPoster) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, tubeHeight, hasRolledPoster, openAmount, nightMode, scale: S });

  const PALETTES = {
    kraft_classic: {
      cardboard: '#C59A6B',
      inner: '#9A744B',
      cap: '#F2F4F7',
      metal: '#B8C4D0',
      plinth: '#262B34',
      poster: '#EEF5FB',
      accent: '#D9483B'
    },
    studio_white: {
      cardboard: '#EAE7E0',
      inner: '#C9C4BA',
      cap: '#2D3440',
      metal: '#D4A24C',
      plinth: '#2A2F38',
      poster: '#DCEEFF',
      accent: '#2F6FD6'
    },
    express_slate: {
      cardboard: '#555F6E',
      inner: '#3A414D',
      cap: '#E4E9F0',
      metal: '#A8B6C4',
      plinth: '#1E232B',
      poster: '#F4F1E6',
      accent: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.kraft_classic;
  const accentHex = resolveHex(accentColor, pal.accent);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.022 * S;
  const plinthW = 0.46 * S;
  const plinthH = 0.088 * S;
  const plinthD = 0.44 * S;
  const plinthTopY = footH + plinthH;
  const rTube = 0.118 * S;
  const wallThick = 0.015 * S;
  const rInner = rTube - wallThick;
  const rCap = rTube + 0.011 * S;
  const tubeBotY = plinthTopY + 0.014 * S;
  const tubeH = tubeHeight * S;
  const tubeTopY = tubeBotY + tubeH;
  const rPoster = rInner * 0.72;
  const openRad = openAmount * 1.75;
  const maxSafePeek = Math.max(0, (rCap - rPoster - 0.012 * S) * Math.sin(openRad) - 0.010 * S);
  const posterPeek = openAmount > 0.18 ? Math.min(0.115 * S, maxSafePeek) : -0.026 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY,
    rTube, wallThick, rInner, rCap, tubeBotY, tubeH, tubeTopY,
    rPoster, openRad, posterPeek
  });

  const matCardboard = makeMat('mat_tube_cardboard', 'primary_surface', {
    color: pal.cardboard, roughness: 0.84, metalness: 0.02, microKind: 'cork', weathering: 'subtle'
  });
  const matInner = makeMat('mat_tube_inner', 'secondary_trim', {
    color: pal.inner, roughness: 0.88, metalness: 0.0, microKind: 'cork'
  });
  const matCap = makeMat('mat_tube_cap', 'secondary_trim', {
    color: pal.cap, roughness: 0.34, metalness: 0.05, hdrClearcoat: 0.45
  });
  const matMetal = makeMat('mat_tube_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPlinth = makeMat('mat_tube_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matTape = makeMat('mat_tube_tape', 'cloth_accent', {
    color: accentHex, roughness: 0.42, metalness: 0.04
  });
  const matPoster = makeMat('mat_tube_poster', 'cloth_accent', {
    color: pal.poster, roughness: 0.68, metalness: 0.02
  });
  const matLed = makeMat('mat_tube_led', 'emissive_core', {
    color: accentHex, roughness: 0.12, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.25,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kraft_classic;
    const acc = rHex(applied.accentColor, p.accent);
    if (matByName.mat_tube_cardboard) matByName.mat_tube_cardboard.color.set(p.cardboard);
    if (matByName.mat_tube_inner) matByName.mat_tube_inner.color.set(p.inner);
    if (matByName.mat_tube_cap) matByName.mat_tube_cap.color.set(p.cap);
    if (matByName.mat_tube_metal) matByName.mat_tube_metal.color.set(p.metal);
    if (matByName.mat_tube_plinth) matByName.mat_tube_plinth.color.set(p.plinth);
    if (matByName.mat_tube_tape) matByName.mat_tube_tape.color.set(acc);
    if (matByName.mat_tube_poster) matByName.mat_tube_poster.color.set(p.poster);
    if (matByName.mat_tube_led) {
      matByName.mat_tube_led.color.set(acc);
      setDayEmissive(matByName.mat_tube_led, acc, 0.25);
      setNightEmissive(matByName.mat_tube_led, acc, 1.45);
    }
    if (matByName.mat_tube_plaque_decal) {
      setDayEmissive(matByName.mat_tube_plaque_decal, acc, 0.18);
      setNightEmissive(matByName.mat_tube_plaque_decal, acc, 1.15);
    }
  });

  // 1. Studio E-Commerce Plinth, Rubber Feet & Cradle Collar
  const plinth = markNamedPart(makeMesh(
    'tube_plinth',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
    matPlinth
  ));
  plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinth);

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.footH, 0.082 * S, 0.008 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tube_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.plinthW * 0.36), L.footH * 0.5, sz * (L.plinthD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const cradleGeo = makeLatheProfile([
    [0, 0],
    [L.rCap + 0.036 * S, 0],
    [L.rCap + 0.036 * S, 0.014 * S],
    [L.rCap + 0.022 * S, 0.036 * S],
    [L.rCap + 0.006 * S, 0.036 * S],
    [L.rCap + 0.004 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 28);
  const cradleRing = markNamedPart(makeMesh('tube_cradle_ring', cradleGeo, matMetal));
  cradleRing.position.set(0, L.plinthTopY - 0.006 * S, 0);
  animGroup.add(cradleRing);
  cradleGeo.dispose();

  const plaqueBezel = markNamedPart(makeMesh(
    'tube_plaque_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.064 * S, 0.032 * S, 0.009 * S, 2, 2.5)),
    matMetal
  ));
  mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

  const matPlaque = makeCanvasDecal('mat_tube_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(28, 30, 16, h - 60);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('EXPRESS TUBE · 100MM', 62, 68, w - 92);
    ctx2d.fillStyle = '#9AA6B8';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('SKU-OP3D-MAILER', 62, 108, w - 210);
    for (let i = 0; i < 14; i++) {
      ctx2d.fillStyle = i % 3 === 0 ? accentHex : '#E8EEF5';
      ctx2d.fillRect(w - 140 + i * 7, 84, (i % 2 === 0 ? 4 : 2), 34);
    }
  }, {
    width: 512, height: 144, roughness: 0.22, metalness: 0.12,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.18,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  mountSurfaceDecal('tube_plaque_face', plaqueBezel, matPlaque, [0.205 * S, 0.048 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Primary Hollow Spiral-Wound Cardboard Tube Body
  const tubeGeo = makeLatheProfile([
    [0, 0],
    [L.rTube, 0],
    [L.rTube, L.tubeH - 0.008 * S],
    [L.rTube - 0.004 * S, L.tubeH],
    [L.rInner + 0.004 * S, L.tubeH],
    [L.rInner, L.tubeH - 0.008 * S],
    [L.rInner, 0.045 * S],
    [0, 0.045 * S]
  ], 32);
  const tubeMesh = markNamedPart(makeMesh('tube_cardboard_body', tubeGeo, matCardboard));
  tubeMesh.position.set(0, L.tubeBotY, 0);
  animGroup.add(tubeMesh);
  tubeGeo.dispose();

  const innerSleeveGeo = makeLatheProfile([
    [L.rInner - 0.002 * S, 0.048 * S],
    [L.rInner - 0.002 * S, L.tubeH - 0.012 * S],
    [L.rInner - 0.006 * S, L.tubeH - 0.012 * S],
    [L.rInner - 0.006 * S, 0.048 * S]
  ], 24);
  const innerSleeve = makeMesh('tube_inner_liner', innerSleeveGeo, matInner, false);
  innerSleeve.position.set(0, L.tubeBotY, 0);
  animGroup.add(innerSleeve);
  innerSleeveGeo.dispose();

  const spiralGeo = wrapRibbonOnSurface(L.rTube, L.tubeBotY + 0.065 * S, L.tubeTopY - 0.065 * S, {
    turns: 2.5, samples: 44, thickness: 0.0042 * S, width: 0.011 * S, embed: 0.0018 * S, profile: 'strap'
  });
  const spiralMesh = makeMesh('tube_spiral_seam', spiralGeo, matInner, false);
  animGroup.add(spiralMesh);
  spiralGeo.dispose();

  // 3. Bottom Molded HDPE End Cap, Ribs & Metal Crimp Staples
  const botCapGeo = makeLatheProfile([
    [0, 0],
    [L.rCap - 0.008 * S, 0],
    [L.rCap, 0.008 * S],
    [L.rCap, 0.056 * S],
    [L.rCap - 0.006 * S, 0.064 * S],
    [L.rTube - 0.004 * S, 0.064 * S],
    [L.rTube - 0.004 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 28);
  const botCap = markNamedPart(makeMesh('tube_bottom_cap', botCapGeo, matCap));
  botCap.position.set(0, L.tubeBotY - 0.008 * S, 0);
  animGroup.add(botCap);
  botCapGeo.dispose();

  const ribGeo = makeRoundedBox(0.014 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const rib = makeMesh(`tube_bot_rib_${i + 1}`, ribGeo, matCap);
    rib.position.set(Math.sin(ang) * (L.rCap + 0.002 * S), L.tubeBotY + 0.024 * S, Math.cos(ang) * (L.rCap + 0.002 * S));
    rib.rotation.y = ang;
    animGroup.add(rib);

    const staple = makeMesh(`tube_bot_staple_${i + 1}`, stapleGeo, matMetal);
    staple.position.set(Math.sin(ang) * (L.rCap + 0.003 * S), L.tubeBotY + 0.044 * S, Math.cos(ang) * (L.rCap + 0.003 * S));
    staple.rotation.y = ang;
    animGroup.add(staple);
  }
  ribGeo.dispose();
  stapleGeo.dispose();

  // 4. Accent Packing Tape Bands, Shipping Label (+Z) & Handling Icons (-Z)
  const bandGeo = makeLatheProfile([
    [L.rTube - 0.002 * S, 0],
    [L.rTube + 0.0045 * S, 0.003 * S],
    [L.rTube + 0.0045 * S, 0.042 * S],
    [L.rTube - 0.002 * S, 0.045 * S]
  ], 28);
  const upperTapeBand = markNamedPart(makeMesh('tube_upper_tape_band', bandGeo, matTape));
  upperTapeBand.position.set(0, L.tubeTopY - 0.125 * S, 0);
  const lowerTapeBand = makeMesh('tube_lower_tape_band', bandGeo, matTape);
  lowerTapeBand.position.set(0, L.tubeBotY + 0.095 * S, 0);
  animGroup.add(upperTapeBand, lowerTapeBand);
  bandGeo.dispose();

  const matShipLabel = makeCanvasDecal('mat_tube_shipping_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAFAF7';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E242E';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(24, 24, w - 48, 84);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.fillText('PRIORITY MAIL', 42, 82, w - 84);
    ctx2d.fillStyle = '#1E242E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('FRAGILE · DO NOT BEND', 38, 152, w - 76);
    ctx2d.fillRect(32, 174, w - 64, 5);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('TO: OPENPOLY STUDIO', 38, 222, w - 76);
    ctx2d.font = '24px monospace';
    ctx2d.fillText('ZONE 09 · EXPRESS AIR', 38, 260, w - 76);
    ctx2d.fillRect(32, 286, w - 64, 4);
    for (let i = 0; i < 34; i++) {
      const bw = (i % 4 === 0) ? 9 : (i % 2 === 0 ? 5 : 3);
      ctx2d.fillRect(42 + i * 12.6, 312, bw, 132);
    }
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('OP3D-8842-0091-MY', 110, 478, w - 160);
  }, { width: 512, height: 512, roughness: 0.62, metalness: 0.0 });
  mountSurfaceDecal('tube_shipping_label', tubeMesh, matShipLabel, [0.165 * S, 0.20 * S], {
    face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_tube_rear_handling', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5F2EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#232830';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#232830';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('THIS SIDE UP', 36, 56, w - 72);
    for (const ax of [84, 172]) {
      ctx2d.beginPath();
      ctx2d.moveTo(ax, 84);
      ctx2d.lineTo(ax - 24, 124);
      ctx2d.lineTo(ax + 24, 124);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillRect(ax - 8, 122, 16, 46);
    }
    ctx2d.fillRect(44, 176, w - 88, 10);
    ctx2d.fillStyle = accentHex;
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('KEEP DRY · RECYCLE', 26, 224, w - 52);
  }, { width: 256, height: 256, roughness: 0.65, metalness: 0.0 });
  mountSurfaceDecal('tube_rear_handling_decal', tubeMesh, matRearDecal, [0.13 * S, 0.13 * S], {
    face: '-z', offsetUV: [0, 0.01 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });

  // 5. Smart RFID Tracking Pod (+X) & Asymmetric Carry Strap (-X)
  const rfidPod = markNamedPart(makeMesh(
    'tube_rfid_pod',
    bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.088 * S, 0.048 * S, 0.007 * S, 2, 2.5)),
    matPlinth
  ));
  rfidPod.position.set(L.rTube + 0.006 * S, L.tubeTopY - 0.102 * S, 0);
  animGroup.add(rfidPod);

  const rfidLed = markNamedPart(makeMesh(
    'tube_rfid_led',
    makeRoundedBox(0.010 * S, 0.052 * S, 0.014 * S, 0.003 * S, 1, 2.4),
    matLed,
    false
  ));
  rfidLed.position.set(L.rTube + 0.017 * S, L.tubeTopY - 0.102 * S, 0);
  animGroup.add(rfidLed);

  const eyeletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.030 * S, 0.007 * S, 2, 2.4));
  const strapTopY = L.tubeBotY + L.tubeH * 0.66;
  const strapBotY = L.tubeBotY + L.tubeH * 0.34;
  for (const [tag, sy] of [['top', strapTopY], ['bot', strapBotY]]) {
    const eyelet = makeMesh(`tube_strap_eyelet_${tag}`, eyeletGeo, matMetal);
    eyelet.position.set(-(L.rTube + 0.004 * S), sy, 0);
    animGroup.add(eyelet);
  }
  eyeletGeo.dispose();

  const strapPts = [
    [-(L.rTube + 0.004 * S), strapTopY, 0],
    [-(L.rTube + 0.044 * S), strapTopY - 0.03 * S, 0],
    [-(L.rTube + 0.052 * S), (strapTopY + strapBotY) * 0.5, 0],
    [-(L.rTube + 0.044 * S), strapBotY + 0.03 * S, 0],
    [-(L.rTube + 0.004 * S), strapBotY, 0]
  ];
  const strapGeo = makeTaperedTube(strapPts, 0.009 * S, 20, 8, {
    profile: 'strap', aspect: 2.2, widthHint: [0, 0, 1]
  });
  const carryStrap = markNamedPart(makeMesh('tube_carry_strap', strapGeo, matTape));
  animGroup.add(carryStrap);
  strapGeo.dispose();

  // 6. Top Collar Ring, Rear Hinge Knuckle & Articulated Flip-Top End Cap
  const topCollarGeo = makeLatheProfile([
    [L.rTube - 0.003 * S, 0],
    [L.rCap, 0.004 * S],
    [L.rCap, 0.030 * S],
    [L.rTube - 0.003 * S, 0.032 * S]
  ], 28);
  const topCollar = markNamedPart(makeMesh('tube_top_collar', topCollarGeo, matCap));
  topCollar.position.set(0, L.tubeTopY - 0.032 * S, 0);
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  const hingeKnuckle = makeMesh(
    'tube_hinge_knuckle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.024 * S, 0.006 * S, 2, 2.4)),
    matMetal
  );
  hingeKnuckle.position.set(0, L.tubeTopY - 0.008 * S, -(L.rCap + 0.002 * S));
  animGroup.add(hingeKnuckle);

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.tubeTopY, -L.rCap], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openRad, 0, 0] });

  const topCapGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rInner - 0.005 * S, -0.016 * S],
    [L.rInner - 0.003 * S, 0.0],
    [L.rCap, 0.0],
    [L.rCap, 0.028 * S],
    [L.rCap - 0.010 * S, 0.036 * S],
    [L.rCap * 0.68, 0.036 * S],
    [L.rCap * 0.62, 0.028 * S],
    [0, 0.028 * S]
  ], 28);
  const topCapMesh = markNamedPart(makeMesh('tube_top_cap', topCapGeo, matCap));
  topCapMesh.position.set(0, 0, L.rCap);
  lidOffset.add(topCapMesh);
  topCapGeo.dispose();

  const hingeLeaf = makeMesh(
    'tube_hinge_leaf',
    makeRoundedBox(0.044 * S, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.4),
    matMetal
  );
  hingeLeaf.position.set(0, 0.008 * S, 0.010 * S);
  lidOffset.add(hingeLeaf);

  const snapTab = markNamedPart(makeMesh(
    'tube_top_cap_tab',
    bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.4)),
    matTape
  ));
  snapTab.position.set(0, 0.008 * S, L.rCap * 2 + 0.006 * S);
  lidOffset.add(snapTab);

  const topRibGeo = makeRoundedBox(0.012 * S, 0.022 * S, 0.009 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const tRib = makeMesh(`tube_top_rib_${i + 1}`, topRibGeo, matCap);
    tRib.position.set(Math.sin(ang) * (L.rCap + 0.001 * S), 0.015 * S, L.rCap + Math.cos(ang) * (L.rCap + 0.001 * S));
    tRib.rotation.y = ang;
    lidOffset.add(tRib);
  }
  topRibGeo.dispose();

  const matTopSeal = makeCanvasDecal('mat_tube_top_seal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E242E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SEALED', cx, cy - 4, w * 0.62);
    ctx2d.fillStyle = accentHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('QC PASS', cx, cy + 38, w * 0.56);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.15 });
  const sealDiam = L.rCap * 1.12;
  mountSurfaceDecal('tube_top_cap_seal_decal', topCapMesh, matTopSeal, [sealDiam, sealDiam], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: lidOffset
  });

  // 7. Conditional Structure: Rolled Blueprint / Art Print Inside Tube
  if (hasRolledPoster) {
    const posterBotY = L.tubeBotY + 0.16 * S;
    const posterTopY = L.tubeTopY + L.posterPeek;
    const posterLen = Math.max(0.24 * S, posterTopY - posterBotY);
    const posterGeo = makeLatheProfile([
      [L.rPoster * 0.66, 0],
      [L.rPoster, 0],
      [L.rPoster, posterLen],
      [L.rPoster * 0.72, posterLen],
      [L.rPoster * 0.72, 0.015 * S],
      [L.rPoster * 0.66, 0.015 * S]
    ], 24);
    const posterOuter = markNamedPart(makeMesh('tube_rolled_poster', posterGeo, matPoster));
    posterOuter.position.set(0, posterBotY, 0);
    animGroup.add(posterOuter);
    posterGeo.dispose();

    const posterCoreGeo = makeLatheProfile([
      [0, 0],
      [L.rPoster * 0.54, 0],
      [L.rPoster * 0.54, posterLen - 0.010 * S],
      [L.rPoster * 0.32, posterLen - 0.010 * S],
      [L.rPoster * 0.32, 0.02 * S],
      [0, 0.02 * S]
    ], 18);
    const posterCore = makeMesh('tube_poster_inner_scroll', posterCoreGeo, matCap, false);
    posterCore.position.set(0, posterBotY, 0);
    animGroup.add(posterCore);
    posterCoreGeo.dispose();

    const tieGeo = makeLatheProfile([
      [L.rPoster - 0.002 * S, 0],
      [L.rPoster + 0.006 * S, 0.002 * S],
      [L.rPoster + 0.006 * S, 0.022 * S],
      [L.rPoster - 0.002 * S, 0.024 * S]
    ], 24);
    const posterTie = makeMesh('tube_poster_tie_band', tieGeo, matTape);
    posterTie.position.set(0, posterTopY - 0.056 * S, 0);
    animGroup.add(posterTie);
    tieGeo.dispose();

    const cushionGeo = makeLatheProfile([
      [L.rPoster, 0],
      [L.rInner - 0.004 * S, 0],
      [L.rInner - 0.004 * S, 0.026 * S],
      [L.rPoster, 0.026 * S]
    ], 20);
    const foamCollar = makeMesh('tube_foam_spacer', cushionGeo, matPlinth, false);
    foamCollar.position.set(0, L.tubeTopY - 0.075 * S, 0);
    animGroup.add(foamCollar);
    cushionGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('label_anchor', animGroup, [0, L.tubeTopY + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.tubeBotY + L.tubeH * 0.65, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.036 * S, L.rCap], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinth, {
    name: 'col_tube_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(tubeMesh, {
    name: 'col_tube_body',
    type: 'capsule',
    axis: 'y',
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
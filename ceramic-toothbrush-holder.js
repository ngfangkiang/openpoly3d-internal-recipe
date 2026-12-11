// Asset: ceramic_toothbrush_holder | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted glazed ceramic toothbrush holder with fluted ribs, brass divider, vanity tray & toothbrushes.
export const meta = {
  id: 'ceramic_toothbrush_holder',
  name: 'Ceramic Toothbrush Holder',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_tabletop', 'customizable_colorway'],
  sceneTags: ['bathroom', 'ceramic', 'toothbrush', 'holder', 'product', 'minimal', 'vanity'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating product callout anchor above the ceramic toothbrush holder',
    slot_1: 'Front-left ceramic divider quadrant for a toothbrush or grooming tool',
    slot_2: 'Front-right ceramic divider quadrant for a toothbrush or grooming tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sage_terracotta',
      options: ['sage_terracotta', 'nordic_ivory', 'cobalt_porcelain']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cupHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.68,
      step: 0.04
    },
    brushCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 0,
      max: 3,
      step: 1
    },
    hasPasteAndTray: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sage Ceramic Vanity Set',
      values: { colorway: 'sage_terracotta', accentColor: '', cupHeight: 0.56, brushCount: 2, hasPasteAndTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Empty Tumbler',
      values: { colorway: 'nordic_ivory', accentColor: '', cupHeight: 0.44, brushCount: 0, hasPasteAndTray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Family Porcelain Set',
      values: { colorway: 'cobalt_porcelain', accentColor: '', cupHeight: 0.68, brushCount: 3, hasPasteAndTray: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Ambient Nightlight Vanity',
      values: { colorway: 'nordic_ivory', accentColor: '#00E5FF', cupHeight: 0.60, brushCount: 3, hasPasteAndTray: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Solo Countertop Holder',
      values: { colorway: 'cobalt_porcelain', accentColor: '#FF9E2C', cupHeight: 0.52, brushCount: 1, hasPasteAndTray: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'ceramic_soap_dispenser',
    'bamboo_vanity_mirror',
    'folded_cotton_hand_towel',
    'ceramic_rinse_tumbler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeLoftSurface, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sage_terracotta', 'nordic_ivory', 'cobalt_porcelain'], 'sage_terracotta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cupHeight = clamp(options.cupHeight, 0.44, 0.68, 0.56);
  const brushCount = clampInt(options.brushCount, 0, 3, 2);
  const hasPasteAndTray = options.hasPasteAndTray !== undefined ? Boolean(options.hasPasteAndTray) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cupHeight, brushCount, hasPasteAndTray, nightMode, scale: S
  });

  const PALETTES = {
    sage_terracotta: {
      glaze: '#8FA89B', rawClay: '#B97654', metal: '#D4A24C', tray: '#8B5E3C',
      rubber: '#3C424A', brushA: '#4BA39B', brushB: '#E06D53', brushC: '#E5B852',
      paste: '#F4F7FA', soap: '#F2E7D8', glow: '#FF9E2C'
    },
    nordic_ivory: {
      glaze: '#EDE6DA', rawClay: '#C8B9A6', metal: '#B8C4D0', tray: '#3A414A',
      rubber: '#2E333B', brushA: '#4E8EC4', brushB: '#6DA37A', brushC: '#D48A6A',
      paste: '#EEF5FB', soap: '#E5DDD0', glow: '#00E5FF'
    },
    cobalt_porcelain: {
      glaze: '#2F5B9E', rawClay: '#DDD4C6', metal: '#D4A24C', tray: '#9C6B3F',
      rubber: '#2A313D', brushA: '#D95B5B', brushB: '#E0A840', brushC: '#5BA8A0',
      paste: '#F2F6FC', soap: '#F5EFE6', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sage_terracotta;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const trayFootH = 0.016 * S;
  const trayH = 0.056 * S;
  const trayRecess = 0.022 * S;
  const trayW = 0.92 * S;
  const trayD = 0.54 * S;
  const trayFloorY = trayFootH + trayH - trayRecess;
  const holderBaseY = hasPasteAndTray ? trayFloorY - 0.002 * S : 0;
  const holderX = hasPasteAndTray ? -0.14 * S : 0;
  const cupH = cupHeight * S;
  const rBase = 0.175 * S;
  const rFootTop = 0.198 * S;
  const rBelly = 0.232 * S;
  const rRim = 0.214 * S;
  const rInner = 0.180 * S;
  const innerFloorY = 0.092 * S;

  const L = strictLayout({
    S, trayFootH, trayH, trayRecess, trayW, trayD, trayFloorY,
    holderBaseY, holderX, cupH, rBase, rFootTop, rBelly, rRim, rInner, innerFloorY
  });

  const matGlaze = makeMat('mat_ceramic_glaze', 'primary_surface', {
    color: pal.glaze, roughness: 0.24, metalness: 0.04,
    hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.14
  });
  const matRawClay = makeMat('mat_ceramic_raw', 'stone_mineral', {
    color: pal.rawClay, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matMetal = makeMat('mat_holder_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matTray = makeMat('mat_vanity_tray', 'wood_natural', {
    color: pal.tray, roughness: 0.74, metalness: 0.03, microKind: 'wood'
  });
  const matRubber = makeMat('mat_silicone_grip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBrushA = makeMat('mat_brush_a', 'cloth_accent', {
    color: pal.brushA, roughness: 0.42, metalness: 0.04
  });
  const matBrushB = makeMat('mat_brush_b', 'cloth_accent', {
    color: pal.brushB, roughness: 0.42, metalness: 0.04
  });
  const matBrushC = makeMat('mat_brush_c', 'cloth_accent', {
    color: pal.brushC, roughness: 0.42, metalness: 0.04
  });
  const matBristle = makeMat('mat_bristle_white', 'secondary_trim', {
    color: '#F6F9FC', roughness: 0.78, metalness: 0.0
  });
  const matPaste = makeMat('mat_toothpaste_tube', 'primary_surface', {
    color: pal.paste, roughness: 0.36, metalness: 0.04
  });
  const matSoap = makeMat('mat_artisan_soap', 'organic_skin', {
    color: pal.soap, roughness: 0.62, metalness: 0.02
  });
  const matGlow = makeMat('mat_vanity_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sage_terracotta;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ceramic_glaze) matByName.mat_ceramic_glaze.color.set(p.glaze);
    if (matByName.mat_ceramic_raw) matByName.mat_ceramic_raw.color.set(p.rawClay);
    if (matByName.mat_holder_metal) matByName.mat_holder_metal.color.set(p.metal);
    if (matByName.mat_vanity_tray) matByName.mat_vanity_tray.color.set(p.tray);
    if (matByName.mat_silicone_grip) matByName.mat_silicone_grip.color.set(p.rubber);
    if (matByName.mat_brush_a) matByName.mat_brush_a.color.set(p.brushA);
    if (matByName.mat_brush_b) matByName.mat_brush_b.color.set(p.brushB);
    if (matByName.mat_brush_c) matByName.mat_brush_c.color.set(p.brushC);
    if (matByName.mat_toothpaste_tube) matByName.mat_toothpaste_tube.color.set(p.paste);
    if (matByName.mat_artisan_soap) matByName.mat_artisan_soap.color.set(p.soap);
    if (matByName.mat_vanity_led) {
      matByName.mat_vanity_led.color.set(gHex);
      setDayEmissive(matByName.mat_vanity_led, gHex, 0.16);
      setNightEmissive(matByName.mat_vanity_led, gHex, 1.45);
    }
  });

  // 1. Optional Vanity Tray, Toothpaste Tube & Artisan Soap Bar
  if (hasPasteAndTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.042 * S, L.trayRecess, 0.014 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('vanity_tray_base', trayGeo, matTray));
    trayMesh.position.set(0, L.trayFootH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayFootGeo = makeRoundedBox(0.085 * S, L.trayFootH, 0.085 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tf = makeMesh(`vanity_tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, trayFootGeo, matRubber);
        tf.position.set(sx * (L.trayW * 0.41), L.trayFootH * 0.5, sz * (L.trayD * 0.38));
        animGroup.add(tf);
      }
    }
    trayFootGeo.dispose();

    // Upright sculpted toothpaste tube (cap-down) on right-rear of tray
    const pasteX = 0.26 * S;
    const pasteZ = -0.08 * S;
    const rCap = 0.036 * S;
    const capH = 0.058 * S;
    const capGeo = makeLatheProfile([
      [0, 0], [rCap * 0.96, 0], [rCap, 0.008 * S], [rCap, capH - 0.006 * S],
      [rCap * 0.88, capH], [0, capH]
    ], 18);
    const pasteCap = markNamedPart(makeMesh('toothpaste_cap', capGeo, matMetal));
    pasteCap.position.set(pasteX, L.trayFloorY - 0.002 * S, pasteZ);
    animGroup.add(pasteCap);
    capGeo.dispose();

    const tubeH = 0.38 * S;
    const tubeGeo = makeLoftSurface(
      [[0, 0, 0], [0, tubeH * 0.14, 0], [0, tubeH * 0.55, 0], [0, tubeH, 0]],
      [
        { t: 0.0, profile: 'circle', scaleX: rCap * 0.92, scaleY: rCap * 0.92 },
        { t: 0.14, profile: 'circle', scaleX: 0.058 * S, scaleY: 0.056 * S },
        { t: 0.55, profile: 'circle', scaleX: 0.064 * S, scaleY: 0.044 * S },
        { t: 1.0, profile: 'rect', scaleX: 0.072 * S, scaleY: 0.011 * S }
      ],
      { tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const pasteBody = markNamedPart(makeMesh('toothpaste_tube_body', tubeGeo, matPaste));
    pasteBody.position.set(pasteX, L.trayFloorY + capH - 0.006 * S, pasteZ);
    animGroup.add(pasteBody);
    tubeGeo.dispose();

    const crimpGeo = makeRoundedBox(0.148 * S, 0.022 * S, 0.024 * S, 0.004 * S, 1, 2.5);
    const pasteCrimp = makeMesh('toothpaste_tube_crimp', crimpGeo, matBrushA);
    pasteCrimp.position.set(pasteX, L.trayFloorY + capH + tubeH - 0.002 * S, pasteZ);
    animGroup.add(pasteCrimp);
    crimpGeo.dispose();

    const matPasteDecal = makeCanvasDecal('mat_paste_label_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pal.brushA;
      ctx2d.fillRect(0, 0, w, h * 0.28);
      ctx2d.fillStyle = '#2B3A42';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('MINT', w * 0.5, h * 0.62, w - 24);
      ctx2d.fillStyle = pal.brushA;
      ctx2d.fillRect(w * 0.22, h * 0.76, w * 0.56, 10);
    }, { width: 256, height: 192, roughness: 0.34, metalness: 0.04 });
    mountSurfaceDecal('toothpaste_front_label', pasteBody, matPasteDecal, [0.095 * S, 0.14 * S], {
      face: '+z',
      offsetUV: [0, 0.01 * S],
      surfaceOffset: 0.004 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    // Sculpted artisan soap bar on right-front of tray
    const soapH = 0.072 * S;
    const soapGeo = makeRoundedBox(0.20 * S, soapH, 0.125 * S, 0.026 * S, 3, 2.3);
    const soapMesh = markNamedPart(makeMesh('vanity_artisan_soap', soapGeo, matSoap));
    soapMesh.position.set(0.25 * S, L.trayFloorY + soapH * 0.5 - 0.002 * S, 0.115 * S);
    soapMesh.rotation.y = -0.14;
    animGroup.add(soapMesh);
    soapGeo.dispose();
  }

  // 2. Primary Ceramic Toothbrush Holder Assembly
  const basePadH = 0.014 * S;
  const basePadGeo = makeLatheProfile([
    [0, 0], [L.rBase * 0.96, 0], [L.rBase, basePadH * 0.5], [L.rBase * 0.96, basePadH], [0, basePadH]
  ], 24);
  const basePad = markNamedPart(makeMesh('ceramic_base_pad', basePadGeo, matRubber));
  basePad.position.set(L.holderX, L.holderBaseY, 0);
  animGroup.add(basePad);
  basePadGeo.dispose();

  // Subtle recessed ambient LED nightlight ring under ceramic foot bevel
  const ledRingGeo = new THREE.TorusGeometry(L.rBase * 0.99, 0.008 * S, 8, 28);
  const ledRing = markNamedPart(makeMesh('ceramic_night_led_ring', ledRingGeo, matGlow, false));
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.position.set(L.holderX, L.holderBaseY + basePadH * 0.95, 0);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  // Unglazed stoneware/terracotta foot base
  const footTopY = 0.072 * S;
  const footGeo = makeLatheProfile([
    [0, basePadH - 0.002 * S],
    [L.rBase * 1.01, basePadH - 0.002 * S],
    [L.rFootTop, footTopY * 0.55],
    [L.rFootTop * 0.99, footTopY],
    [0, footTopY]
  ], 28);
  const footMesh = markNamedPart(makeMesh('ceramic_foot_ring', footGeo, matRawClay));
  footMesh.position.set(L.holderX, L.holderBaseY, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  // Hollow double-walled glazed ceramic tumbler body
  const glazeBotY = footTopY - 0.006 * S;
  const bodyGeo = makeLatheProfile([
    [0, glazeBotY],
    [L.rFootTop * 0.96, glazeBotY],
    [L.rFootTop * 1.05, glazeBotY + 0.024 * S],
    [L.rBelly, L.cupH * 0.40],
    [L.rBelly * 0.985, L.cupH * 0.62],
    [L.rRim, L.cupH * 0.88],
    [L.rRim * 1.015, L.cupH * 0.96],
    [L.rRim * 0.96, L.cupH],
    [L.rInner * 1.04, L.cupH],
    [L.rInner, L.cupH * 0.96],
    [L.rInner * 0.95, L.cupH * 0.50],
    [L.rInner * 0.88, L.innerFloorY],
    [0, L.innerFloorY]
  ], 32);
  const bodyMesh = markNamedPart(makeMesh('ceramic_holder_body', bodyGeo, matGlaze));
  bodyMesh.position.set(L.holderX, L.holderBaseY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Brushed metal upper rim accent collar
  const rimCollarGeo = new THREE.TorusGeometry(L.rRim * 0.99, 0.011 * S, 10, 32);
  const rimCollar = markNamedPart(makeMesh('ceramic_rim_collar', rimCollarGeo, matMetal));
  rimCollar.rotation.x = Math.PI * 0.5;
  rimCollar.position.set(L.holderX, L.holderBaseY + L.cupH - 0.005 * S, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  // 8 sculpted vertical pottery flutes around mid-belly (offset 22.5 deg to keep +Z emblem and -Z drain clear)
  const ribH = L.cupH * 0.56;
  const ribGeo = makeRoundedBox(0.022 * S, ribH, 0.024 * S, 0.009 * S, 2, 2.3);
  for (let i = 0; i < 8; i++) {
    const ang = (i + 0.5) * (Math.PI * 0.25);
    const rib = makeMesh(`ceramic_flute_rib_${i + 1}`, ribGeo, matGlaze);
    const rPlace = L.rBelly * 0.965;
    rib.position.set(L.holderX + Math.sin(ang) * rPlace, L.holderBaseY + L.cupH * 0.44, Math.cos(ang) * rPlace);
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Interior removable drainage coaster disc + 4 raised slats (for top-down inspection)
  const discH = 0.016 * S;
  const drainDiscGeo = makeLatheProfile([
    [0, 0], [L.rInner * 0.84, 0], [L.rInner * 0.84, discH], [0, discH]
  ], 20);
  const drainDisc = markNamedPart(makeMesh('ceramic_inner_drain_disc', drainDiscGeo, matTray));
  drainDisc.position.set(L.holderX, L.holderBaseY + L.innerFloorY - 0.002 * S, 0);
  animGroup.add(drainDisc);
  drainDiscGeo.dispose();

  const slatGeo = makeRoundedBox(L.rInner * 1.25, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.5);
  for (const [si, sz] of [[-0.084, 1], [-0.028, 2], [0.028, 3], [0.084, 4]]) {
    const slat = makeMesh(`ceramic_inner_drain_slat_${sz}`, slatGeo, matMetal);
    slat.position.set(L.holderX, L.holderBaseY + L.innerFloorY + discH + 0.002 * S, si * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Cross-shaped brushed metal upper slot divider + center lock finial
  const divY = L.holderBaseY + L.cupH * 0.88;
  const divSpan = L.rInner * 2.08;
  const divBarXGeo = bakeConvexEdgeHighlight(makeRoundedBox(divSpan, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const divBarX = markNamedPart(makeMesh('ceramic_divider_bar_x', divBarXGeo, matMetal));
  divBarX.position.set(L.holderX, divY, 0);
  animGroup.add(divBarX);
  divBarXGeo.dispose();

  const divBarZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, divSpan, 0.004 * S, 1, 2.6));
  const divBarZ = markNamedPart(makeMesh('ceramic_divider_bar_z', divBarZGeo, matMetal));
  divBarZ.position.set(L.holderX, divY - 0.007 * S, 0);
  animGroup.add(divBarZ);
  divBarZGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.014 * S], [0.018 * S, 0.026 * S], [0, 0.030 * S]
  ], 16);
  const divHub = markNamedPart(makeMesh('ceramic_divider_hub', hubGeo, matMetal));
  divHub.position.set(L.holderX, divY - 0.006 * S, 0);
  animGroup.add(divHub);
  hubGeo.dispose();

  // Front (+Z) Maker Medallion Bezel + 512px Hallmark Decal
  const emblemW = 0.135 * S;
  const emblemH = 0.072 * S;
  const emblemD = 0.022 * S;
  const emblemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-emblemW * 0.5, -emblemH * 0.5], [emblemW * 0.5, -emblemH * 0.5],
    [emblemW * 0.5, emblemH * 0.5], [-emblemW * 0.5, emblemH * 0.5]
  ], emblemD, 0.006 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }));
  const emblemBezel = markNamedPart(makeMesh('ceramic_emblem_bezel', emblemGeo, matMetal));
  emblemBezel.position.set(L.holderX, L.holderBaseY + L.cupH * 0.46, L.rBelly - 0.005 * S);
  animGroup.add(emblemBezel);
  emblemGeo.dispose();

  const matHallmark = makeCanvasDecal('mat_ceramic_hallmark_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F3EB';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#2B313B';
    ctx2d.font = 'bold 52px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.58, w - 48);
    ctx2d.fillStyle = pal.rawClay;
    ctx2d.font = '600 22px sans-serif';
    ctx2d.fillText('CERAMICS', w * 0.5, h * 0.82, w - 48);
  }, { width: 512, height: 256, roughness: 0.30, metalness: 0.12 });
  mountSurfaceDecal('ceramic_emblem_face', emblemBezel, matHallmark, [emblemW * 0.86, emblemH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear (-Z) Lower Drainage Vent Port + Brass Louver Bar (for back 3/4 craft detail)
  const drainW = 0.095 * S;
  const drainH = 0.044 * S;
  const drainD = 0.026 * S;
  const drainBezelGeo = makeRecessedPanel(drainW, drainH, drainD, 0.011 * S, 0.014 * S, 0.004 * S);
  const drainBezel = markNamedPart(makeMesh('ceramic_rear_drain_port', drainBezelGeo, matMetal));
  drainBezel.rotation.y = Math.PI;
  drainBezel.position.set(L.holderX, L.holderBaseY + 0.125 * S, -(L.rBelly * 0.90));
  animGroup.add(drainBezel);
  drainBezelGeo.dispose();

  const louverGeo = makeRoundedBox(drainW * 0.74, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.5);
  const drainLouver = makeMesh('ceramic_rear_drain_grille', louverGeo, matRubber);
  drainLouver.position.set(L.holderX, L.holderBaseY + 0.125 * S, -(L.rBelly * 0.90 + 0.006 * S));
  animGroup.add(drainLouver);
  louverGeo.dispose();

  // 3. Sculpted Toothbrushes (0..3 in dedicated quadrants of the divider)
  const brushMats = [matBrushA, matBrushB, matBrushC];
  const brushSlots = [
    { sx: -1, sz: 1, yaw: 0.35, tiltX: 0.10, tiltZ: 0.10 },
    { sx: 1, sz: 1, yaw: -0.45, tiltX: 0.09, tiltZ: -0.10 },
    { sx: -1, sz: -1, yaw: 2.35, tiltX: -0.09, tiltZ: 0.10 }
  ];

  const brushLen = L.cupH * 1.46;
  const brushHeadTopY = L.holderBaseY + L.innerFloorY + discH + brushLen;

  for (let bi = 0; bi < brushCount; bi++) {
    const slot = brushSlots[bi];
    const bMat = brushMats[bi % brushMats.length];
    const bGroup = new THREE.Group();
    bGroup.name = `toothbrush_group_${bi + 1}`;
    bGroup.position.set(
      L.holderX + slot.sx * 0.068 * S,
      L.holderBaseY + L.innerFloorY + discH + 0.004 * S,
      slot.sz * 0.068 * S
    );
    bGroup.rotation.set(slot.tiltX, slot.yaw, slot.tiltZ);
    animGroup.add(bGroup);

    const handleGeo = makeTaperedTube(
      [
        [0, 0, 0],
        [0, brushLen * 0.35, 0.006 * S],
        [0, brushLen * 0.68, 0.002 * S],
        [0, brushLen * 0.88, -0.012 * S],
        [0, brushLen, -0.016 * S]
      ],
      [0.017 * S, 0.023 * S, 0.019 * S, 0.011 * S, 0.012 * S],
      16, 12, { profile: 'strap', aspect: 0.65, widthHint: [1, 0, 0] }
    );
    const handleMesh = markNamedPart(makeMesh(`toothbrush_${bi + 1}_handle`, handleGeo, bMat));
    bGroup.add(handleMesh);
    handleGeo.dispose();

    const gripGeo = makeRoundedBox(0.036 * S, brushLen * 0.24, 0.028 * S, 0.010 * S, 2, 2.3);
    const gripMesh = makeMesh(`toothbrush_${bi + 1}_grip`, gripGeo, matRubber);
    gripMesh.position.set(0, brushLen * 0.42, 0.005 * S);
    bGroup.add(gripMesh);
    gripGeo.dispose();

    const neckCollarGeo = makeLatheProfile([
      [0, 0], [0.017 * S, 0], [0.018 * S, 0.014 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const neckCollar = makeMesh(`toothbrush_${bi + 1}_collar`, neckCollarGeo, matMetal);
    neckCollar.position.set(0, brushLen * 0.69, 0.001 * S);
    bGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const headW = 0.036 * S;
    const headH = 0.095 * S;
    const headD = 0.018 * S;
    const headGeo = makeRoundedBox(headW, headH, headD, 0.008 * S, 2, 2.4);
    const headMesh = makeMesh(`toothbrush_${bi + 1}_head`, headGeo, bMat);
    headMesh.position.set(0, brushLen - headH * 0.36, -0.016 * S);
    bGroup.add(headMesh);
    headGeo.dispose();

    const bristleGeo = makeRoundedBox(headW * 0.78, headH * 0.76, 0.030 * S, 0.005 * S, 1, 2.6);
    const bristleMesh = makeMesh(`toothbrush_${bi + 1}_bristles`, bristleGeo, matBristle);
    bristleMesh.position.set(0, brushLen - headH * 0.36, 0.004 * S);
    bGroup.add(bristleMesh);
    bristleGeo.dispose();
  }

  // 4. Standard Sockets & Physics Collider
  const labelY = (brushCount > 0 ? brushHeadTopY : L.holderBaseY + L.cupH) + 0.14 * S;
  addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [L.holderX - 0.072 * S, divY, 0.072 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('slot_2', animGroup, [L.holderX + 0.072 * S, divY, 0.072 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_ceramic_toothbrush_holder',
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
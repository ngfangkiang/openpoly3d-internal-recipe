// Asset: sponge_scrubber | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Dual-layer contoured cellulose & abrasive scouring sponge scrubber with sink drip caddy and soap suds.

export const meta = {
  id: 'sponge_scrubber',
  name: 'Dual-Layer Sponge Scrubber',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'product_display', 'customizable_colorway'],
  sceneTags: ['kitchen', 'cleaning', 'sponge', 'scrubber', 'household', 'ecommerce', 'product', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating e-commerce product badge and callout anchor above the sponge scrubber',
    soap_bubble_fx: 'Top center of the scouring pad for suds, sparkle, or cleaning particle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_lemon',
      options: ['classic_lemon', 'coral_mint', 'charcoal_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spongeThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    bubbleCount: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 0,
      max: 8,
      step: 1
    },
    hasDripCaddy: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Lemon Scrubber',
      values: { colorway: 'classic_lemon', accentColor: '', spongeThickness: 0.34, bubbleCount: 6, hasDripCaddy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Sponge',
      values: { colorway: 'coral_mint', accentColor: '', spongeThickness: 0.26, bubbleCount: 0, hasDripCaddy: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Jumbo Heavy-Duty Kit',
      values: { colorway: 'charcoal_pro', accentColor: '', spongeThickness: 0.44, bubbleCount: 8, hasDripCaddy: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'UV-Sanitize Dock Mode',
      values: { colorway: 'classic_lemon', accentColor: '#00E5FF', spongeThickness: 0.36, bubbleCount: 5, hasDripCaddy: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bubble Bath Edition',
      values: { colorway: 'coral_mint', accentColor: '#FF9E2C', spongeThickness: 0.40, bubbleCount: 8, hasDripCaddy: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dish_soap_dispenser',
    'bamboo_scrub_brush',
    'ceramic_sink_caddy',
    'microfiber_kitchen_cloth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_lemon', 'coral_mint', 'charcoal_pro'], 'classic_lemon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spongeThickness = clamp(options.spongeThickness, 0.26, 0.44, 0.34);
  const bubbleCount = clampInt(options.bubbleCount, 0, 8, 6);
  const hasDripCaddy = options.hasDripCaddy !== undefined ? Boolean(options.hasDripCaddy) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, spongeThickness, bubbleCount, hasDripCaddy, nightMode, scale: S
  });

  const PALETTES = {
    classic_lemon: {
      foam: '#F6C945',
      pore: '#D69F22',
      scour: '#2F7D4A',
      seam: '#C9B47C',
      tray: '#F3F1EC',
      metal: '#B8C4D0',
      rubber: '#343A44',
      glow: '#00E5FF',
      bubble: '#D8F5FF'
    },
    coral_mint: {
      foam: '#FF8A80',
      pore: '#D9645B',
      scour: '#2D9E87',
      seam: '#E8C5B8',
      tray: '#FFF6E5',
      metal: '#D4A24C',
      rubber: '#4A4248',
      glow: '#FF9E2C',
      bubble: '#FFE8F2'
    },
    charcoal_pro: {
      foam: '#5C6470',
      pore: '#3B414B',
      scour: '#9C5E35',
      seam: '#424750',
      tray: '#2B3038',
      metal: '#C2CCD6',
      rubber: '#1E2228',
      glow: '#38BDF8',
      bubble: '#CBE8FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_lemon;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const spongeW = 0.96 * S;
  const spongeD = 0.58 * S;
  const spongeH = spongeThickness * S;
  const seamH = 0.022 * S;
  const scourH = 0.115 * S;
  const footH = hasDripCaddy ? 0.032 * S : 0.0;
  const trayW = 1.18 * S;
  const trayH = hasDripCaddy ? 0.165 * S : 0.038 * S;
  const trayD = 0.78 * S;
  const ribH = hasDripCaddy ? 0.034 * S : 0.016 * S;
  const spongeBaseY = hasDripCaddy
    ? (footH + trayH * 0.44 + ribH - 0.006 * S)
    : (trayH + ribH - 0.006 * S);
  const seamY = spongeBaseY + spongeH + seamH * 0.5 - 0.008 * S;
  const scourBaseY = spongeBaseY + spongeH + seamH - 0.014 * S;
  const scourTopY = scourBaseY + scourH;

  const L = strictLayout({
    S, spongeW, spongeD, spongeH, seamH, scourH,
    footH, trayW, trayH, trayD, ribH,
    spongeBaseY, seamY, scourBaseY, scourTopY,
    smoothness: roleProfile.smoothness
  });

  const matFoam = makeMat('mat_sponge_foam', 'primary_surface', {
    color: pal.foam, roughness: 0.86, metalness: 0.02, microKind: 'cork', normalScale: 0.85
  });
  const matPore = makeMat('mat_sponge_pore', 'primary_surface', {
    color: pal.pore, roughness: 0.90, metalness: 0.0, microKind: 'cork', normalScale: 0.7
  });
  const matScour = makeMat('mat_scour_pad', 'cloth_accent', {
    color: pal.scour, roughness: 0.92, metalness: 0.0, microKind: 'woven_basket', normalScale: 1.0
  });
  const matSeam = makeMat('mat_sponge_seam', 'secondary_trim', {
    color: pal.seam, roughness: 0.72, metalness: 0.02
  });
  const matTray = makeMat('mat_caddy_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.34, metalness: 0.04, hdrClearcoat: 0.68, hdrClearcoatRoughness: 0.14
  });
  const matMetal = makeMat('mat_caddy_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_caddy_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matBubble = makeMat('mat_soap_bubble', 'glass_clear', {
    color: pal.bubble, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_uv_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_lemon;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sponge_foam) matByName.mat_sponge_foam.color.set(p.foam);
    if (matByName.mat_sponge_pore) matByName.mat_sponge_pore.color.set(p.pore);
    if (matByName.mat_scour_pad) matByName.mat_scour_pad.color.set(p.scour);
    if (matByName.mat_sponge_seam) matByName.mat_sponge_seam.color.set(p.seam);
    if (matByName.mat_caddy_tray) matByName.mat_caddy_tray.color.set(p.tray);
    if (matByName.mat_caddy_metal) matByName.mat_caddy_metal.color.set(p.metal);
    if (matByName.mat_caddy_rubber) matByName.mat_caddy_rubber.color.set(p.rubber);
    if (matByName.mat_soap_bubble) matByName.mat_soap_bubble.color.set(p.bubble);
    if (matByName.mat_uv_glow) {
      matByName.mat_uv_glow.color.set(g);
      setDayEmissive(matByName.mat_uv_glow, g, 0.28);
      setNightEmissive(matByName.mat_uv_glow, g, 1.45);
    }
  });

  const buildHourglassPts = (halfW, halfD, pinchRatio) => {
    const pts = [];
    const steps = 28;
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const x = Math.sign(ca) * Math.pow(Math.abs(ca), 0.72) * halfW;
      const waistPinch = 1.0 - pinchRatio * Math.exp(-Math.pow(ca * 2.35, 2));
      const z = Math.sign(sa) * Math.pow(Math.abs(sa), 0.78) * halfD * waistPinch;
      pts.push([x, z]);
    }
    return pts;
  };

  if (hasDripCaddy) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.058 * S, L.trayH * 0.56, 0.018 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('caddy_tray_base', trayGeo, matTray));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = makeRoundedBox(0.14 * S, L.footH, 0.14 * S, 0.014 * S, 2, L.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`caddy_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.trayW * 0.39), L.footH * 0.5, sz * (L.trayD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const drainRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.ribH, L.trayD * 0.72, 0.010 * S, 2, 2.5));
    for (let i = 0; i < 5; i++) {
      const rx = (-0.38 + i * 0.19) * S;
      const rib = makeMesh(`caddy_drain_rib_${i + 1}`, drainRibGeo, matMetal);
      rib.position.set(rx, L.footH + L.trayH * 0.44 + L.ribH * 0.5, 0);
      animGroup.add(rib);
    }
    drainRibGeo.dispose();

    const spoutGeo = makeRoundedBox(0.18 * S, 0.048 * S, 0.085 * S, 0.012 * S, 2, 2.5);
    const rearSpout = markNamedPart(makeMesh('caddy_rear_spout', spoutGeo, matTray));
    rearSpout.position.set(0, L.footH + L.trayH * 0.68, -L.trayD * 0.5 - 0.022 * S);
    rearSpout.rotation.x = 0.18;
    animGroup.add(rearSpout);
    spoutGeo.dispose();

    const railX = -L.trayW * 0.44;
    const railTopY = L.footH + L.trayH + 0.16 * S;
    const railZ1 = -L.trayD * 0.34;
    const railZ2 = L.trayD * 0.34;
    makeStrutBetween('caddy_rail_post_b', [railX, L.footH + L.trayH - 0.01 * S, railZ1], [railX, railTopY, railZ1], 0.016 * S, matMetal, { embed: 0.014 * S, parent: animGroup });
    makeStrutBetween('caddy_rail_post_f', [railX, L.footH + L.trayH - 0.01 * S, railZ2], [railX, railTopY, railZ2], 0.016 * S, matMetal, { embed: 0.014 * S, parent: animGroup });
    const sideRailGeo = makeTaperedTube(
      [[railX, railTopY, railZ1 - 0.01 * S], [railX - 0.028 * S, railTopY + 0.016 * S, 0], [railX, railTopY, railZ2 + 0.01 * S]],
      0.017 * S, 12, 10
    );
    const sideRail = markNamedPart(makeMesh('caddy_side_rail', sideRailGeo, matMetal));
    animGroup.add(sideRail);
    sideRailGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh('caddy_plaque_bezel', makeRoundedBox(0.36 * S, 0.095 * S, 0.038 * S, 0.012 * S, 2, 2.6), matMetal));
    mountOnBounds(plaqueHousing, trayMesh, '+z', 0.010 * S, [0, 0.008 * S, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_caddy_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141923';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SCRUB PRO', w * 0.5, h * 0.42, w - 64);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('DUAL-ACTION', w * 0.5, h * 0.74, w - 80);
    }, {
      width: 512, height: 144, transparent: false,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('caddy_plaque_face', plaqueHousing, matPlaque, [0.30 * S, 0.072 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const uvLedGeo = makeRoundedBox(0.24 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.4);
    const uvLed = markNamedPart(makeMesh('caddy_uv_led', uvLedGeo, matGlow, false));
    uvLed.position.set(0, L.footH + L.trayH * 0.22, L.trayD * 0.5 + 0.006 * S);
    animGroup.add(uvLed);
    uvLedGeo.dispose();
  } else {
    const matGeo = makeRoundedBox(L.spongeW * 1.08, L.trayH, L.spongeD * 1.12, 0.016 * S, 3, 2.6);
    const matBase = markNamedPart(makeMesh('silicone_mat_base', matGeo, matRubber));
    matBase.position.set(0, L.trayH * 0.5, 0);
    animGroup.add(matBase);
    matGeo.dispose();

    const ridgeGeo = makeRoundedBox(0.036 * S, L.ribH, L.spongeD * 0.86, 0.006 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
      const ridge = makeMesh(`silicone_mat_ridge_${i + 1}`, ridgeGeo, matTray);
      ridge.position.set((-0.26 + i * 0.26) * S, L.trayH + L.ribH * 0.5 - 0.003 * S, 0);
      animGroup.add(ridge);
    }
    ridgeGeo.dispose();
  }

  const foamPts = buildHourglassPts(L.spongeW * 0.5, L.spongeD * 0.5, 0.20);
  const foamGeo = makeBeveledExtrude(foamPts, L.spongeH, 0.036 * S, {
    axis: 'y', bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.04
  });
  const foamMesh = markNamedPart(makeMesh('sponge_foam_body', foamGeo, matFoam));
  foamMesh.position.set(0, L.spongeBaseY + L.spongeH * 0.5, 0);
  animGroup.add(foamMesh);
  foamGeo.dispose();

  const seamPts = buildHourglassPts(L.spongeW * 0.488, L.spongeD * 0.486, 0.20);
  const seamGeo = makeBeveledExtrude(seamPts, L.seamH, 0.006 * S, { axis: 'y', bevelSegments: 1 });
  const seamMesh = markNamedPart(makeMesh('sponge_bond_seam', seamGeo, matSeam));
  seamMesh.position.set(0, L.seamY, 0);
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const scourPts = buildHourglassPts(L.spongeW * 0.506, L.spongeD * 0.504, 0.19);
  const scourGeo = makeBeveledExtrude(scourPts, L.scourH, 0.022 * S, {
    axis: 'y', bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.05
  });
  const scourMesh = markNamedPart(makeMesh('sponge_scour_pad', scourGeo, matScour));
  scourMesh.position.set(0, L.scourBaseY + L.scourH * 0.5, 0);
  animGroup.add(scourMesh);
  scourGeo.dispose();

  const scourRibGeo = makeRoundedBox(0.056 * S, 0.022 * S, L.spongeD * 0.72, 0.009 * S, 2, 2.5);
  for (let i = 0; i < 5; i++) {
    const rx = (-0.30 + i * 0.15) * S;
    const rib = makeMesh(`scour_rib_${i + 1}`, scourRibGeo, matScour);
    rib.position.set(rx, L.scourTopY + 0.005 * S, 0);
    animGroup.add(rib);
  }
  scourRibGeo.dispose();

  const gripGeo = makeRoundedBox(0.16 * S, 0.032 * S, 0.038 * S, 0.012 * S, 2, 2.6);
  for (const sz of [-1, 1]) {
    for (const [gyIdx, gyFrac] of [[1, 0.34], [2, 0.66]]) {
      const grip = makeMesh(`sponge_grip_${sz > 0 ? 'f' : 'b'}_${gyIdx}`, gripGeo, matPore);
      grip.position.set(0, L.spongeBaseY + L.spongeH * gyFrac, sz * (L.spongeD * 0.405));
      animGroup.add(grip);
    }
  }
  gripGeo.dispose();

  const poreSpecs = [
    [-0.31, 0.32, 0.258, 0.036, 0, 0],
    [-0.18, 0.68, 0.238, 0.026, 0, 0],
    [0.19, 0.36, 0.240, 0.032, 0, 0],
    [0.32, 0.64, 0.256, 0.028, 0, 0],
    [-0.30, 0.62, -0.256, 0.034, 0, 0],
    [-0.17, 0.30, -0.238, 0.028, 0, 0],
    [0.20, 0.66, -0.240, 0.030, 0, 0],
    [0.33, 0.34, -0.256, 0.035, 0, 0],
    [0.468, 0.35, 0.09, 0.032, 0, Math.PI * 0.5],
    [0.468, 0.66, -0.09, 0.026, 0, Math.PI * 0.5],
    [-0.468, 0.40, -0.08, 0.034, 0, Math.PI * 0.5],
    [-0.468, 0.68, 0.09, 0.027, 0, Math.PI * 0.5]
  ];
  for (let i = 0; i < poreSpecs.length; i++) {
    const [px, pyFrac, pz, rPore, rotX, rotY] = poreSpecs[i];
    const pGeo = makeSmoothBlob(rPore * S, {
      wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.48, seed: 11 + i * 7
    });
    const pore = makeMesh(`sponge_pore_${i + 1}`, pGeo, matPore, false);
    pore.position.set(px * S, L.spongeBaseY + L.spongeH * pyFrac, pz * S);
    pore.rotation.set(rotX, rotY, 0);
    animGroup.add(pore);
    pGeo.dispose();
  }

  const grommetX = L.spongeW * 0.49;
  const grommetY = L.spongeBaseY + L.spongeH * 0.52;
  const grommetGeo = new THREE.TorusGeometry(0.044 * S, 0.014 * S, 8, 16);
  const grommet = markNamedPart(makeMesh('sponge_hang_grommet', grommetGeo, matMetal));
  grommet.position.set(grommetX, grommetY, 0);
  grommet.rotation.y = Math.PI * 0.5;
  animGroup.add(grommet);
  grommetGeo.dispose();

  const loopPts = [
    [grommetX + 0.01 * S, grommetY + 0.015 * S, -0.018 * S],
    [grommetX + 0.11 * S, grommetY + 0.035 * S, -0.055 * S],
    [grommetX + 0.16 * S, grommetY + 0.020 * S, 0],
    [grommetX + 0.11 * S, grommetY - 0.015 * S, 0.055 * S],
    [grommetX + 0.01 * S, grommetY - 0.015 * S, 0.018 * S]
  ];
  const loopGeo = makeTaperedTube(loopPts, 0.014 * S, 16, 8, { profile: 'strap', widthHint: [0, 1, 0] });
  const hangLoop = markNamedPart(makeMesh('sponge_hang_loop', loopGeo, matRubber));
  animGroup.add(hangLoop);
  loopGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.22 * S, L.scourTopY + 0.22 * S, 0.08 * S], {
    role: 'energy_core',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.85 }
  }));
  const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
  const starCore = makeMesh('clean_sparkle_core', starGeo, matGlow, false);
  starCore.scale.set(0.65, 1.35, 0.65);
  starCore.userData.allowFloat = true;
  const starCross = makeMesh('clean_sparkle_cross', starGeo, matGlow, false);
  starCross.scale.set(1.25, 0.45, 0.45);
  starCross.userData.allowFloat = true;
  corePivot.add(starCore, starCross);
  starGeo.dispose();

  if (bubbleCount > 0) {
    const bubbleSpecs = [
      { pos: [-0.26, 0.030, 0.14], rBubble: 0.056, floating: false },
      { pos: [-0.15, 0.026, 0.17], rBubble: 0.042, floating: false },
      { pos: [0.18, 0.032, -0.13], rBubble: 0.052, floating: false },
      { pos: [0.29, 0.024, -0.06], rBubble: 0.038, floating: false },
      { pos: [-0.22, 0.165, 0.06], rBubble: 0.048, floating: true },
      { pos: [0.04, 0.205, -0.08], rBubble: 0.036, floating: true },
      { pos: [-0.08, 0.145, -0.15], rBubble: 0.032, floating: true },
      { pos: [0.31, 0.150, 0.12], rBubble: 0.034, floating: true }
    ];

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.scourTopY, 0], {
      role: 'vfx_spinner',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.6 }
    }));

    for (let i = 0; i < bubbleCount; i++) {
      const b = bubbleSpecs[i];
      const bGeo = new THREE.SphereGeometry(b.rBubble * S, 14, 12);
      const bMesh = makeMesh(`soap_bubble_${i + 1}`, bGeo, matBubble, false);
      if (b.floating) {
        bMesh.position.set(b.pos[0] * S, b.pos[1] * S, b.pos[2] * S);
        bMesh.userData.allowFloat = true;
        ringPivot.add(bMesh);
      } else {
        bMesh.position.set(b.pos[0] * S, L.scourTopY + b.pos[1] * S, b.pos[2] * S);
        animGroup.add(bMesh);
      }
      bGeo.dispose();
    }
  }

  addSocket('label_anchor', animGroup, [0, L.scourTopY + 0.34 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('soap_bubble_fx', animGroup, [0, L.scourTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_sponge_scrubber_main',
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
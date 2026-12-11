// Asset: quilted_oven_mitt | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi quilted oven mitt with diamond puffs, silicone grip pad, and brass hanging loop.
export const meta = {
  id: 'quilted_oven_mitt',
  name: 'Quilted Oven Mitt',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'kitchen_tool', 'customizable_colorway'],
  sceneTags: ['kitchen', 'cooking', 'baking', 'oven_mitt', 'quilted', 'fabric', 'culinary', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for character pickup or kitchen rack display'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'berry_gingham',
      options: ['berry_gingham', 'sage_linen', 'terracotta_hearth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mittLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.30,
      max: 0.44,
      step: 0.02
    },
    hasSiliconeGrip: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHangingLoop: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Berry Quilted Hero',
      values: { colorway: 'berry_gingham', accentColor: '', mittLength: 0.36, hasSiliconeGrip: true, hasHangingLoop: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cotton Mitt',
      values: { colorway: 'sage_linen', accentColor: '', mittLength: 0.30, hasSiliconeGrip: false, hasHangingLoop: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Chef Extra-Long Mitt',
      values: { colorway: 'terracotta_hearth', accentColor: '', mittLength: 0.44, hasSiliconeGrip: true, hasHangingLoop: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Hearth Glow Kitchen Mitt',
      values: { colorway: 'terracotta_hearth', accentColor: '#FF9E2C', mittLength: 0.38, hasSiliconeGrip: true, hasHangingLoop: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Classic Loop-Only Mitt',
      values: { colorway: 'sage_linen', accentColor: '#D4A24C', mittLength: 0.34, hasSiliconeGrip: false, hasHangingLoop: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cast_iron_skillet',
    'ceramic_baking_dish',
    'wooden_rolling_pin',
    'folded_chef_apron'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['berry_gingham', 'sage_linen', 'terracotta_hearth'], 'berry_gingham');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mittLength = clamp(options.mittLength, 0.30, 0.44, 0.36);
  const hasSiliconeGrip = options.hasSiliconeGrip !== undefined ? Boolean(options.hasSiliconeGrip) : true;
  const hasHangingLoop = options.hasHangingLoop !== undefined ? Boolean(options.hasHangingLoop) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, mittLength, hasSiliconeGrip, hasHangingLoop, nightMode, scale: scaleVal
  });

  const PALETTES = {
    berry_gingham:     { fabric: '#C94454', puff: '#D85868', binding: '#FFF3E4', liner: '#EDE0CF', silicone: '#4A525E', stitch: '#F7DFC4', brass: '#D4A24C', glow: '#FF9E2C' },
    sage_linen:        { fabric: '#5E8C6A', puff: '#6FA07C', binding: '#F5ECDC', liner: '#E6DEC8', silicone: '#3C464D', stitch: '#E8DFC8', brass: '#D4A24C', glow: '#3FB950' },
    terracotta_hearth: { fabric: '#C4623F', puff: '#D47350', binding: '#F6E5D0', liner: '#E8D5BE', silicone: '#3B3634', stitch: '#F2D6B3', brass: '#E0AE52', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.berry_gingham;
  const bindHex = resolveHex(accentColor, pal.binding);
  const glowHex = resolveHex(accentColor, pal.glow);

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const S = scaleVal;
  const mittH = mittLength * S;
  const cuffH = mittH * 0.25;
  const palmH = mittH - cuffH;
  const bodyW = mittH * 0.44;
  const bodyD = mittH * 0.20;
  const cuffRx = bodyW * 0.46;
  const cuffRz = bodyD * 0.48;
  const rPiping = 0.0085 * S;
  const rThumbBase = bodyW * 0.23;
  const rThumbTip = bodyW * 0.175;
  const L = strictLayout({
    S, mittH, cuffH, palmH, bodyW, bodyD, cuffRx, cuffRz, rPiping, rThumbBase, rThumbTip
  });

  const matFabric = makeMat('mat_mitt_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matPuff = makeMat('mat_mitt_puff', 'cloth_accent', {
    color: pal.puff, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matBinding = makeMat('mat_mitt_binding', 'secondary_trim', {
    color: bindHex, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matLiner = makeMat('mat_mitt_liner', 'primary_surface', {
    color: pal.liner, roughness: 0.92, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
  });
  const matStitch = makeMat('mat_mitt_stitch', 'secondary_trim', {
    color: pal.stitch, roughness: 0.78, metalness: 0.02
  });
  const matSilicone = makeMat('mat_mitt_silicone', 'organic_skin', {
    color: pal.silicone, roughness: 0.34, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.28, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_mitt_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHeatPip = makeMat('mat_mitt_heat_pip', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.berry_gingham;
    const bHex = rHex(applied.accentColor, p.binding);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mitt_fabric) matByName.mat_mitt_fabric.color.set(p.fabric);
    if (matByName.mat_mitt_puff) matByName.mat_mitt_puff.color.set(p.puff);
    if (matByName.mat_mitt_binding) matByName.mat_mitt_binding.color.set(bHex);
    if (matByName.mat_mitt_liner) matByName.mat_mitt_liner.color.set(p.liner);
    if (matByName.mat_mitt_stitch) matByName.mat_mitt_stitch.color.set(p.stitch);
    if (matByName.mat_mitt_silicone) matByName.mat_mitt_silicone.color.set(p.silicone);
    if (matByName.mat_mitt_brass) matByName.mat_mitt_brass.color.set(p.brass);
    if (matByName.mat_mitt_heat_pip) {
      matByName.mat_mitt_heat_pip.color.set(gHex);
      setDayEmissive(matByName.mat_mitt_heat_pip, gHex, 0.15);
      setNightEmissive(matByName.mat_mitt_heat_pip, gHex, 1.45);
    }
  });

  const makeOvalLoopPts = (rx, rz, y, segs = 20) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([Math.cos(a) * rx, y, Math.sin(a) * rz]);
    }
    return pts;
  };

  // 1. Padded Cuff Collar, Inner Liner & Bias-Tape Hem Binding
  const cuffRatioZ = L.cuffRz / L.cuffRx;
  const cuffGeo = makeLatheProfile([
    [0, L.rPiping * 2.2],
    [L.cuffRx * 0.78, L.rPiping * 2.2],
    [L.cuffRx * 0.84, L.rPiping * 0.6],
    [L.cuffRx * 1.02, L.rPiping * 0.6],
    [L.cuffRx * 1.04, L.cuffH * 0.55],
    [L.cuffRx * 1.00, L.cuffH + 0.012 * S],
    [0, L.cuffH + 0.012 * S]
  ], 20, [1.0, 1.0, cuffRatioZ]);
  const cuffMesh = markNamedPart(makeMesh('mitt_cuff_collar', cuffGeo, matFabric));
  animGroup.add(cuffMesh);
  cuffGeo.dispose();

  const linerGeo = makeLatheProfile([
    [0, L.rPiping * 1.9],
    [L.cuffRx * 0.74, L.rPiping * 1.9],
    [L.cuffRx * 0.80, L.rPiping * 0.85],
    [L.cuffRx * 0.68, L.rPiping * 0.85],
    [0, L.rPiping * 1.6]
  ], 16, [1.0, 1.0, cuffRatioZ]);
  const linerMesh = markNamedPart(makeMesh('mitt_cuff_inner_liner', linerGeo, matLiner));
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const hemPipeGeo = makeTaperedTube(makeOvalLoopPts(L.cuffRx * 1.01, L.cuffRz * 1.01, L.rPiping, 22), L.rPiping, 22, 8, {
    closed: true, profile: 'round'
  });
  animGroup.add(markNamedPart(makeMesh('mitt_cuff_hem_binding', hemPipeGeo, matBinding)));
  hemPipeGeo.dispose();

  const cuffBandGeo = makeTaperedTube(makeOvalLoopPts(L.cuffRx * 1.02, L.cuffRz * 1.02, L.cuffH, 22), L.rPiping * 0.75, 22, 8, {
    closed: true, profile: 'round'
  });
  animGroup.add(markNamedPart(makeMesh('mitt_cuff_seam_band', cuffBandGeo, matBinding)));
  cuffBandGeo.dispose();

  // 2. Main Sculpted Quilted Mitten Body (Loft)
  const evalBodyHalfW = (u) => {
    if (u < 0.15) return L.cuffRx + (L.bodyW * 0.50 - L.cuffRx) * (u / 0.15);
    if (u < 0.65) return L.bodyW * (0.50 + 0.03 * Math.sin(((u - 0.15) / 0.50) * Math.PI));
    const t = (u - 0.65) / 0.35;
    return L.bodyW * 0.50 * Math.sqrt(Math.max(0.002, 1 - t * t));
  };
  const evalBodyHalfD = (u) => {
    if (u < 0.15) return L.cuffRz + (L.bodyD * 0.54 - L.cuffRz) * (u / 0.15);
    if (u < 0.68) return L.bodyD * (0.54 + 0.04 * Math.sin(((u - 0.15) / 0.53) * Math.PI));
    const t = (u - 0.68) / 0.32;
    return L.bodyD * 0.54 * Math.sqrt(Math.max(0.002, 1 - t * t));
  };

  const bodyPath = [];
  const bodyStations = [];
  const uSamples = [0.0, 0.14, 0.32, 0.52, 0.70, 0.84, 0.94, 1.0];
  for (const u of uSamples) {
    const y = L.cuffH - 0.006 * S + u * (L.palmH + 0.006 * S);
    const curveZ = -0.010 * S * Math.sin(u * Math.PI * 0.85);
    bodyPath.push([0, y, curveZ]);
    bodyStations.push({
      t: u,
      profile: 'circle',
      scaleX: u >= 0.999 ? 0.003 * S : evalBodyHalfW(u),
      scaleY: u >= 0.999 ? 0.003 * S : evalBodyHalfD(u)
    });
  }
  const bodyGeo = makeLoftSurface(bodyPath, bodyStations, {
    tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const bodyMesh = markNamedPart(makeMesh('mitt_body_main', bodyGeo, matFabric));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Sculpted Thumb Pocket (+X side, angled upward & slightly +Z)
  const thumbPath = [
    [L.bodyW * 0.24, L.cuffH + L.palmH * 0.14, L.bodyD * 0.04],
    [L.bodyW * 0.44, L.cuffH + L.palmH * 0.24, L.bodyD * 0.08],
    [L.bodyW * 0.62, L.cuffH + L.palmH * 0.39, L.bodyD * 0.13],
    [L.bodyW * 0.73, L.cuffH + L.palmH * 0.54, L.bodyD * 0.17],
    [L.bodyW * 0.76, L.cuffH + L.palmH * 0.61, L.bodyD * 0.18]
  ];
  const thumbStations = [
    { t: 0.0, profile: 'circle', scaleX: L.rThumbBase * 1.06, scaleY: L.bodyD * 0.42 },
    { t: 0.35, profile: 'circle', scaleX: L.rThumbBase * 0.98, scaleY: L.bodyD * 0.40 },
    { t: 0.72, profile: 'circle', scaleX: L.rThumbTip * 1.02, scaleY: L.bodyD * 0.36 },
    { t: 0.92, profile: 'circle', scaleX: L.rThumbTip * 0.72, scaleY: L.bodyD * 0.26 },
    { t: 1.0, profile: 'circle', scaleX: 0.003 * S, scaleY: 0.003 * S }
  ];
  const thumbGeo = makeLoftSurface(thumbPath, thumbStations, {
    tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const thumbMesh = markNamedPart(makeMesh('mitt_thumb_pocket', thumbGeo, matFabric));
  animGroup.add(thumbMesh);
  thumbGeo.dispose();

  const thumbSeamPts = [
    [L.bodyW * 0.42, L.cuffH + L.palmH * 0.08, L.bodyD * 0.30],
    [L.bodyW * 0.45, L.cuffH + L.palmH * 0.22, L.bodyD * 0.36],
    [L.bodyW * 0.49, L.cuffH + L.palmH * 0.36, L.bodyD * 0.24],
    [L.bodyW * 0.47, L.cuffH + L.palmH * 0.32, -L.bodyD * 0.26],
    [L.bodyW * 0.43, L.cuffH + L.palmH * 0.14, -L.bodyD * 0.28]
  ];
  const thumbSeamGeo = makeTaperedTube(thumbSeamPts, 0.0045 * S, 14, 6, { profile: 'round' });
  animGroup.add(makeMesh('mitt_thumb_seam_piping', thumbSeamGeo, matStitch));
  thumbSeamGeo.dispose();

  // 4. Perimeter Edge Welt Piping around Outer Silhouette
  const weltPts = [];
  for (let i = 0; i <= 14; i++) {
    const a = -Math.PI * 0.06 + (i / 14) * Math.PI * 1.12;
    const u = Math.min(0.99, Math.max(0.02, 0.05 + Math.sin(a) * 0.94));
    const x = -Math.cos(a) * evalBodyHalfW(u) * 1.01;
    const y = L.cuffH + u * L.palmH;
    const z = -0.010 * S * Math.sin(u * Math.PI * 0.85);
    weltPts.push([x, y, z]);
  }
  const weltGeo = makeTaperedTube(weltPts, 0.0055 * S, 20, 6, { profile: 'round' });
  animGroup.add(markNamedPart(makeMesh('mitt_perimeter_welt', weltGeo, matBinding)));
  weltGeo.dispose();

  // 5. Quilted Diamond Puffs on Both Front (+Z) & Back (-Z) for 4-View Polish
  const puffGeo = makeRoundedBox(L.bodyW * 0.22, L.bodyW * 0.22, 0.014 * S, 0.006 * S, 1, 2.3);
  const puffLayout = [
    [0.24, -0.22], [0.24, 0.22],
    [0.42, -0.30], [0.42, 0.0], [0.42, 0.30],
    [0.60, -0.24], [0.60, 0.24],
    [0.76, 0.0]
  ];
  for (const sz of [1, -1]) {
    const sideTag = sz > 0 ? 'f' : 'b';
    for (let idx = 0; idx < puffLayout.length; idx++) {
      const [u, xFrac] = puffLayout[idx];
      const hw = evalBodyHalfW(u);
      const hd = evalBodyHalfD(u);
      const px = xFrac * L.bodyW;
      const nx = Math.min(0.85, Math.abs(px) / Math.max(0.01, hw));
      const surfZ = hd * Math.sqrt(Math.max(0.15, 1 - nx * nx));
      const curveZ = -0.010 * S * Math.sin(u * Math.PI * 0.85);
      const puff = makeMesh(`mitt_quilt_puff_${sideTag}_${idx + 1}`, puffGeo, matPuff);
      puff.position.set(px, L.cuffH + u * L.palmH, curveZ + sz * (surfZ - 0.0025 * S));
      puff.rotation.set(sz * (u - 0.42) * 0.22, -sz * xFrac * 0.45, Math.PI * 0.25);
      animGroup.add(puff);
    }
  }
  puffGeo.dispose();

  // Diagonal Quilting Stitch Ribs (Back -Z always visible, Front +Z frames palm)
  for (const sz of [1, -1]) {
    const sideTag = sz > 0 ? 'f' : 'b';
    for (const dir of [-1, 1]) {
      const sPts = [];
      for (let k = 0; k <= 5; k++) {
        const f = k / 5;
        const u = 0.16 + f * 0.64;
        const xFrac = dir * (-0.32 + f * 0.64);
        const hw = evalBodyHalfW(u);
        const hd = evalBodyHalfD(u);
        const px = Math.max(-hw * 0.78, Math.min(hw * 0.78, xFrac * L.bodyW));
        const nx = Math.min(0.82, Math.abs(px) / Math.max(0.01, hw));
        const surfZ = hd * Math.sqrt(Math.max(0.2, 1 - nx * nx));
        const curveZ = -0.010 * S * Math.sin(u * Math.PI * 0.85);
        sPts.push([px, L.cuffH + u * L.palmH, curveZ + sz * (surfZ + 0.003 * S)]);
      }
      const sGeo = makeTaperedTube(sPts, 0.0026 * S, 10, 5, { profile: 'round' });
      animGroup.add(makeMesh(`mitt_quilt_stitch_${sideTag}_${dir > 0 ? 'a' : 'b'}`, sGeo, matStitch));
      sGeo.dispose();
    }
  }

  // 6. Optional Heat-Resistant Silicone Grip Pad & Tactile Ribs (Structure Knob 1)
  if (hasSiliconeGrip) {
    const padW = L.bodyW * 0.64;
    const padH = L.palmH * 0.46;
    const padY = L.cuffH + L.palmH * 0.46;
    const padBaseZ = evalBodyHalfD(0.46) - 0.006 * S;
    const padGeo = makeCurvedPatch(padW, padH, 0.007 * S, 1.35, 0.65, { segX: 8, segY: 8, oval: 0.35 });
    const padMesh = markNamedPart(makeMesh('mitt_silicone_palm_pad', padGeo, matSilicone));
    padMesh.position.set(-0.004 * S, padY, padBaseZ + 0.008 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    const ribGeo = makeRoundedBox(padW * 0.68, 0.0085 * S, 0.0075 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
      const f = (i - 1.5) / 1.5;
      const rib = makeMesh(`mitt_silicone_grip_rib_${i + 1}`, ribGeo, matSilicone);
      rib.position.set(-0.004 * S, padY + f * padH * 0.30, padBaseZ + 0.0125 * S - Math.abs(f) * 0.002 * S);
      animGroup.add(rib);
    }
    ribGeo.dispose();

    const thumbPadGeo = makeRoundedBox(L.rThumbTip * 1.10, L.rThumbTip * 1.45, 0.009 * S, 0.004 * S, 1, 2.3);
    const thumbPad = markNamedPart(makeMesh('mitt_silicone_thumb_pad', thumbPadGeo, matSilicone));
    thumbPad.position.set(L.bodyW * 0.63, L.cuffH + L.palmH * 0.43, L.bodyD * 0.45);
    thumbPad.rotation.set(-0.12, 0.25, -0.58);
    animGroup.add(thumbPad);
    thumbPadGeo.dispose();
  }

  // 7. Optional Woven Hanging Loop + Brass Grommet & Ring (Structure Knob 2)
  if (hasHangingLoop) {
    const loopPts = [
      [-L.cuffRx + 0.010 * S, L.cuffH * 0.66, 0],
      [-L.cuffRx - 0.024 * S, L.cuffH * 0.72, 0],
      [-L.cuffRx - 0.044 * S, L.cuffH * 0.50, 0],
      [-L.cuffRx - 0.024 * S, L.cuffH * 0.28, 0],
      [-L.cuffRx + 0.010 * S, L.cuffH * 0.34, 0]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.0065 * S, 14, 6, { profile: 'strap', aspect: 1.8, widthHint: [0, 0, 1] });
    animGroup.add(markNamedPart(makeMesh('mitt_hanging_loop', loopGeo, matBinding)));
    loopGeo.dispose();

    const tabGeo = makeRoundedBox(0.022 * S, 0.036 * S, 0.024 * S, 0.005 * S, 1, 2.4);
    const tabMesh = makeMesh('mitt_loop_anchor_tab', tabGeo, matBinding);
    tabMesh.position.set(-L.cuffRx - 0.002 * S, L.cuffH * 0.50, 0);
    animGroup.add(tabMesh);
    tabGeo.dispose();

    const grommetGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.010 * S, 0.0032 * S, 8, 14));
    const grommet = markNamedPart(makeMesh('mitt_brass_grommet', grommetGeo, matBrass));
    grommet.position.set(-L.cuffRx - 0.006 * S, L.cuffH * 0.50, 0.011 * S);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.016 * S, 0.0034 * S, 8, 16));
    const ring = markNamedPart(makeMesh('mitt_brass_hang_ring', ringGeo, matBrass));
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(-L.cuffRx - 0.052 * S, L.cuffH * 0.50, 0);
    animGroup.add(ring);
    ringGeo.dispose();
  }

  // 8. Front Woven Brand Patch Decal + Heat Indicator Pip & Back Care Tab
  const tagW = L.bodyW * 0.42;
  const tagH = L.cuffH * 0.42;
  const brandTagGeo = makeRoundedBox(tagW, tagH, 0.009 * S, 0.003 * S, 1, 2.4);
  const brandTag = markNamedPart(makeMesh('mitt_brand_tag', brandTagGeo, matBinding));
  brandTag.position.set(0, L.cuffH * 0.52, L.cuffRz + 0.002 * S);
  animGroup.add(brandTag);
  brandTagGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_mitt_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([12, 8]);
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#4A3121';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEARTH', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#C94454';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('450°F SAFE', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.0 });
  mountSurfaceDecal('mitt_brand_decal', brandTag, matBrandDecal, [tagW * 0.88, tagH * 0.84], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  const pipGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const heatPip = makeMesh('mitt_heat_indicator_pip', pipGeo, matHeatPip, false);
  heatPip.position.set(tagW * 0.38, L.cuffH * 0.52 + tagH * 0.24, L.cuffRz + 0.007 * S);
  animGroup.add(heatPip);
  pipGeo.dispose();

  const backTabGeo = makeRoundedBox(L.bodyW * 0.24, L.cuffH * 0.34, 0.008 * S, 0.003 * S, 1, 2.4);
  const backTab = makeMesh('mitt_back_care_tab', backTabGeo, matBinding);
  backTab.position.set(0, L.cuffH * 0.50, -L.cuffRz - 0.002 * S);
  animGroup.add(backTab);
  backTabGeo.dispose();

  // 9. Socket & Analytical Collider
  addSocket('pickup_center', animGroup, [0, L.mittH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
  addAutoCollider(animGroup, { name: 'col_oven_mitt_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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
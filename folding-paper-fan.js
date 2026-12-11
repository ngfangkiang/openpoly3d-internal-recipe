// Asset: folding_paper_fan | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center
// Articulated artisan folding paper fan on lacquered wood display stand with pleated washi canopy & skinned silk tassel.

export const meta = {
  id: 'folding_paper_fan',
  name: 'Artisan Folding Paper Fan',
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
  affordances: ['web3d_showcase', 'artisan_prop', 'customizable_colorway'],
  sceneTags: ['fan', 'folding_fan', 'paper_fan', 'artisan', 'craft', 'wood', 'showcase', 'ecommerce'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top arch of the folding fan for floating UI callouts or product tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_gold',
      options: ['crimson_gold', 'indigo_wave', 'jade_blossom']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fanSpanDeg: {
      type: 'number',
      group: 'proportion',
      default: 132,
      min: 76,
      max: 156,
      step: 4
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 13,
      min: 9,
      max: 17,
      step: 2
    },
    hasTassel: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Gold Hero Fan',
      values: { colorway: 'crimson_gold', accentColor: '', fanSpanDeg: 132, ribCount: 13, hasTassel: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Jade Travel Fan',
      values: { colorway: 'jade_blossom', accentColor: '', fanSpanDeg: 84, ribCount: 9, hasTassel: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Ceremonial Fan',
      values: { colorway: 'crimson_gold', accentColor: '', fanSpanDeg: 156, ribCount: 17, hasTassel: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Moonlit Indigo Fan',
      values: { colorway: 'indigo_wave', accentColor: '#00E5FF', fanSpanDeg: 136, ribCount: 13, hasTassel: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Indigo Display',
      values: { colorway: 'indigo_wave', accentColor: '#FF9E2C', fanSpanDeg: 112, ribCount: 11, hasTassel: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'lacquer_tea_caddy',
    'bamboo_calligraphy_brush_set',
    'ceramic_incense_burner',
    'silk_lantern_table_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    makeSkinnedTube, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_gold', 'indigo_wave', 'jade_blossom'], 'crimson_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fanSpanDeg = clamp(options.fanSpanDeg, 76, 156, 132);
  let ribCount = clampInt(options.ribCount, 9, 17, 13);
  if (ribCount % 2 === 0) ribCount += 1;
  const hasTassel = options.hasTassel !== undefined ? Boolean(options.hasTassel) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, fanSpanDeg, ribCount, hasTassel, nightMode, scale: S });

  const PALETTES = {
    crimson_gold: {
      paperBg: '#FFF4E0', paperBand: '#C93B4B', paperAccent: '#D4A24C', paperInk: '#3A231E',
      bamboo: '#C99A5B', lacquer: '#3B1E1A', brass: '#D4A24C', velvet: '#4A1F28',
      silk: '#C93B4B', gem: '#FF9E2C', title: 'CRIMSON SENSU'
    },
    indigo_wave: {
      paperBg: '#EEF5FB', paperBand: '#234C8A', paperAccent: '#7CB3E8', paperInk: '#1A2639',
      bamboo: '#B99262', lacquer: '#212A38', brass: '#C7CFD9', velvet: '#1D293B',
      silk: '#2F6FD6', gem: '#00E5FF', title: 'INDIGO WAVE'
    },
    jade_blossom: {
      paperBg: '#F6F4E8', paperBand: '#3B8C5A', paperAccent: '#E88DA0', paperInk: '#243B2E',
      bamboo: '#C69F63', lacquer: '#2D3A30', brass: '#D4A24C', velvet: '#243D30',
      silk: '#3B8C5A', gem: '#5CE6A0', title: 'JADE BLOSSOM'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_gold;
  const gemHex = resolveHex(accentColor, pal.gem);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.028 * S;
  const plinthW = 0.68 * S;
  const plinthH = 0.115 * S;
  const plinthD = 0.42 * S;
  const plinthTopY = footH + plinthH;
  const pivotY = plinthTopY + 0.175 * S;
  const pivotZ = -0.025 * S;
  const rPaperInner = 0.29 * S;
  const rPaperOuter = 0.72 * S;
  const ribLen = 0.705 * S;
  const guardLen = 0.735 * S;
  const halfSpanRad = (fanSpanDeg * Math.PI) / 360;
  const pleatDepth = 0.016 * S;
  const paperThick = 0.007 * S;
  const cradleSpanX = 0.21 * S;
  const cradleH = 0.22 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY,
    pivotY, pivotZ, rPaperInner, rPaperOuter, ribLen, guardLen,
    halfSpanRad, pleatDepth, paperThick, cradleSpanX, cradleH, ribCount
  });

  const matLacquer = makeMat('mat_fan_lacquer', 'wood_natural', {
    color: pal.lacquer, roughness: 0.46, metalness: 0.06, hdrClearcoat: 0.55
  });
  const matBamboo = makeMat('mat_fan_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.66, metalness: 0.02
  });
  const matBrass = makeMat('mat_fan_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matVelvet = makeMat('mat_fan_velvet', 'secondary_trim', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matSilk = makeMat('mat_fan_silk', 'cloth_accent', {
    color: pal.silk, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_fan_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.24,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.24,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matPaperArt = makeCanvasDecal('mat_fan_paper_art', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paperBg;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle horizontal washi paper fiber streaks
    ctx2d.strokeStyle = 'rgba(140, 110, 80, 0.12)';
    ctx2d.lineWidth = 2;
    for (let i = 0; i < 36; i++) {
      const y = (i / 36) * h;
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y + ((i % 3) - 1) * 4);
      ctx2d.stroke();
    }

    // Top decorative color band & gold trim line
    ctx2d.fillStyle = pal.paperBand;
    ctx2d.fillRect(0, 0, w, h * 0.17);
    ctx2d.fillStyle = pal.paperAccent;
    ctx2d.fillRect(0, h * 0.17, w, h * 0.035);
    ctx2d.fillRect(0, h * 0.91, w, h * 0.045);

    // Rising sun / moon focal medallion
    ctx2d.fillStyle = pal.paperBand;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.48, h * 0.20, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.paperAccent;
    ctx2d.lineWidth = 10;
    ctx2d.stroke();

    // Stylized layered wave / cloud arcs across the canopy
    for (let row = 0; row < 2; row++) {
      const baseY = h * (0.68 + row * 0.13);
      ctx2d.fillStyle = row === 0 ? pal.paperInk : pal.paperBand;
      ctx2d.beginPath();
      ctx2d.moveTo(0, h);
      for (let x = 0; x <= w; x += 32) {
        const wave = Math.sin((x / w) * Math.PI * 5 + row * 1.6) * (h * 0.045);
        ctx2d.lineTo(x, baseY + wave);
      }
      ctx2d.lineTo(w, h);
      ctx2d.closePath();
      ctx2d.fill();
    }

    // Gold leaf cloud flecks
    ctx2d.fillStyle = pal.paperAccent;
    const flecks = [
      [0.16, 0.36, 16], [0.24, 0.42, 11], [0.78, 0.34, 18], [0.85, 0.45, 12],
      [0.34, 0.30, 9], [0.66, 0.31, 10], [0.12, 0.56, 10], [0.88, 0.58, 12]
    ];
    for (const [fx, fy, fr] of flecks) {
      ctx2d.beginPath();
      ctx2d.arc(w * fx, h * fy, fr, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 512, height: 256, roughness: 0.82, metalness: 0.04, transparent: false });

  const matPlaque = makeCanvasDecal('mat_fan_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181414';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF4E0';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.44, w - 64);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = '600 24px sans-serif';
    ctx2d.fillText('HANDCRAFTED WASHI & BAMBOO', w * 0.5, h * 0.76, w - 64);
  }, {
    width: 512, height: 144, roughness: 0.28, metalness: 0.20, transparent: false,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.14,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_gold;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_fan_lacquer) matByName.mat_fan_lacquer.color.set(p.lacquer);
    if (matByName.mat_fan_bamboo) matByName.mat_fan_bamboo.color.set(p.bamboo);
    if (matByName.mat_fan_brass) matByName.mat_fan_brass.color.set(p.brass);
    if (matByName.mat_fan_velvet) matByName.mat_fan_velvet.color.set(p.velvet);
    if (matByName.mat_fan_silk) matByName.mat_fan_silk.color.set(p.silk);
    if (matByName.mat_fan_gem) {
      matByName.mat_fan_gem.color.set(gHex);
      setDayEmissive(matByName.mat_fan_gem, gHex, 0.24);
      setNightEmissive(matByName.mat_fan_gem, gHex, 1.40);
    }
    if (matByName.mat_fan_plaque_decal) {
      setDayEmissive(matByName.mat_fan_plaque_decal, gHex, 0.14);
      setNightEmissive(matByName.mat_fan_plaque_decal, gHex, 0.95);
    }
  });

  // ---- 1. Artisan Lacquered Wood Display Stand ----
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, roleProfile.smoothness);
  const plinth = markNamedPart(makeMesh('stand_plinth', plinthGeo, matLacquer));
  plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH + 0.012 * S, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.plinthW * 0.40), (L.footH + 0.012 * S) * 0.5, sz * (L.plinthD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const velvetGeo = makeRoundedBox(L.plinthW * 0.84, 0.022 * S, L.plinthD * 0.76, 0.008 * S, 2, 2.4);
  const velvetPad = markNamedPart(makeMesh('stand_velvet_pad', velvetGeo, matVelvet));
  velvetPad.position.set(0, L.plinthTopY + 0.004 * S, 0);
  animGroup.add(velvetPad);
  velvetGeo.dispose();

  // Twin curved cradle uprights + rear bracing crossbar
  const cradlePts = [
    [-0.036 * S, 0],
    [0.036 * S, 0],
    [0.030 * S, L.cradleH * 0.74],
    [0.044 * S, L.cradleH],
    [0.018 * S, L.cradleH],
    [0.014 * S, L.cradleH * 0.76],
    [-0.016 * S, L.cradleH * 0.76],
    [-0.022 * S, L.cradleH * 0.96],
    [-0.042 * S, L.cradleH * 0.94]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.056 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const cradleCapGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cradle = markNamedPart(makeMesh(`stand_cradle_${tag}`, cradleGeo, matLacquer));
    cradle.position.set(sx * L.cradleSpanX, L.plinthTopY - 0.012 * S, L.pivotZ - 0.012 * S);
    animGroup.add(cradle);

    const cap = makeMesh(`stand_cradle_cap_${tag}`, cradleCapGeo, matBrass);
    cap.position.set(sx * L.cradleSpanX, L.plinthTopY + L.cradleH - 0.010 * S, L.pivotZ - 0.012 * S);
    animGroup.add(cap);
  }
  cradleGeo.dispose();
  cradleCapGeo.dispose();

  // Crossbar bridging the two cradle uprights cleanly behind the pivot
  makeStrutBetween(
    'stand_cradle_crossbar',
    [-L.cradleSpanX, L.plinthTopY + 0.085 * S, L.pivotZ - 0.018 * S],
    [L.cradleSpanX, L.plinthTopY + 0.085 * S, L.pivotZ - 0.018 * S],
    0.014 * S, matBrass, { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
  );

  // Rear brass stand emblem bar for back_34 richness
  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.56, 0.036 * S, 0.024 * S, 0.008 * S, 2, 2.5));
  const rearBar = makeMesh('stand_rear_trim_bar', rearBarGeo, matBrass);
  mountOnBounds(rearBar, plinth, '-z', 0.008 * S, [0, 0, 0], animGroup);
  rearBarGeo.dispose();

  // Front spec plaque bezel mounted directly onto plinth front bounds
  const plaqueHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.086 * S, 0.036 * S, 0.010 * S, 2, 2.5));
  const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', plaqueHousingGeo, matBrass));
  mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
  plaqueHousingGeo.dispose();
  mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.256 * S, 0.064 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // ---- 2. Folding Fan Pivot Assembly (Zeroed Rest Pose + Offset Tilt) ----
  const fanPivot = markNamedPart(mountPivotAtLocal('fan_pivot', animGroup, [0, L.pivotY, L.pivotZ], {
    role: 'fan_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-22, 22] },
    idleMotion: { swayAmpDeg: 2.2, swayHz: 0.35 }
  }));
  const fanTiltOffset = makeOffsetGroup(fanPivot, 'fan_tilt_offset', { rot: [-0.14, 0, 0] });

  // Central brass pivot rivet hub (kaname) spanning Z cleanly
  const hubGeo = makeLatheProfile([
    [0, -0.034 * S],
    [0.024 * S, -0.034 * S],
    [0.030 * S, -0.026 * S],
    [0.022 * S, -0.018 * S],
    [0.022 * S, 0.018 * S],
    [0.030 * S, 0.026 * S],
    [0.024 * S, 0.034 * S],
    [0, 0.034 * S]
  ], 16);
  const fanHub = markNamedPart(makeMesh('fan_pivot_hub', hubGeo, matBrass));
  fanHub.rotation.x = Math.PI * 0.5;
  fanTiltOffset.add(fanHub);
  hubGeo.dispose();

  const pivotGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const pivotGem = markNamedPart(makeMesh('fan_pivot_gem', pivotGemGeo, matGem, false));
  pivotGem.position.set(0, 0, 0.036 * S);
  fanTiltOffset.add(pivotGem);
  pivotGemGeo.dispose();

  const bailGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 16);
  const tasselBail = makeMesh('fan_tassel_bail', bailGeo, matBrass);
  tasselBail.position.set(0, -0.034 * S, 0);
  fanTiltOffset.add(tasselBail);
  bailGeo.dispose();

  // ---- 3. Sculpted Outer Guard Sticks (Oya-bone) & Inner Bamboo Ribs ----
  const guardPts = [
    [-0.022 * S, -0.026 * S],
    [0.022 * S, -0.026 * S],
    [0.026 * S, L.guardLen * 0.35],
    [0.017 * S, L.guardLen * 0.94],
    [0.008 * S, L.guardLen],
    [-0.008 * S, L.guardLen],
    [-0.017 * S, L.guardLen * 0.94],
    [-0.026 * S, L.guardLen * 0.35]
  ];
  const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.016 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
  }));
  const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.guardLen * 0.24, 0.022 * S, 0.004 * S, 1, 2.6));
  const guardCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ang = sx * L.halfSpanRad;
    const guardGroup = makeOffsetGroup(fanTiltOffset, `fan_guard_holder_${tag}`, {
      rot: [0, 0, -ang],
      pos: [0, 0, sx > 0 ? 0.016 * S : -0.016 * S]
    });
    const guardMesh = markNamedPart(makeMesh(`fan_guard_${tag}`, guardGeo, matLacquer));
    guardGroup.add(guardMesh);

    const inlay = makeMesh(`fan_guard_inlay_${tag}`, inlayGeo, matBrass);
    inlay.position.set(0, L.guardLen * 0.20, 0);
    guardGroup.add(inlay);

    const tipCap = makeMesh(`fan_guard_cap_${tag}`, guardCapGeo, matBrass);
    tipCap.position.set(0, L.guardLen - 0.014 * S, 0);
    guardGroup.add(tipCap);

    for (const [rIdx, ry] of [[1, L.guardLen * 0.12], [2, L.guardLen * 0.34]]) {
      const rv = makeMesh(`fan_guard_rivet_${tag}_${rIdx}`, rivetGeo, matGem, false);
      rv.position.set(0, ry, 0.012 * S);
      guardGroup.add(rv);
    }
  }
  guardGeo.dispose();
  inlayGeo.dispose();
  guardCapGeo.dispose();
  rivetGeo.dispose();

  // Inner radial bamboo ribs running along the back of the paper pleats
  const innerRibCount = L.ribCount - 2;
  const innerRibGeo = makeRoundedBox(0.016 * S, L.ribLen, 0.007 * S, 0.0022 * S, 1, 2.3, 0.62);
  for (let i = 1; i <= innerRibCount; i++) {
    const u = i / (L.ribCount - 1);
    const ang = -L.halfSpanRad + u * (2 * L.halfSpanRad);
    const zOffset = -0.015 * S - (i % 2) * (0.003 * S);
    const rib = makeMesh(`fan_rib_${i}`, innerRibGeo, matBamboo);
    rib.position.set(Math.sin(ang) * (L.ribLen * 0.48), Math.cos(ang) * (L.ribLen * 0.48), zOffset);
    rib.rotation.z = -ang;
    fanTiltOffset.add(rib);
  }
  innerRibGeo.dispose();

  // ---- 4. Continuous Watertight Accordion-Pleated Washi Paper Canopy ----
  const segCount = (L.ribCount - 1) * 2;
  const posArr = [];
  const uvArr = [];
  const idxArr = [];
  let vCursor = 0;

  const pushQuad = (a, b, c, d, uva, uvb, uvc, uvd) => {
    const base = vCursor;
    posArr.push(...a, ...b, ...c, ...d);
    uvArr.push(...uva, ...uvb, ...uvc, ...uvd);
    idxArr.push(base, base + 1, base + 2, base, base + 2, base + 3);
    vCursor += 4;
  };

  const evalRidgePt = (idx, radius, zSide) => {
    const u = idx / segCount;
    const ang = -L.halfSpanRad + u * (2 * L.halfSpanRad);
    const zig = (idx % 2 === 1 ? 1 : -1) * L.pleatDepth;
    return [Math.sin(ang) * radius, Math.cos(ang) * radius, zig + zSide * (L.paperThick * 0.5)];
  };

  for (let i = 0; i < segCount; i++) {
    const u0 = i / segCount;
    const u1 = (i + 1) / segCount;

    const fIn0 = evalRidgePt(i, L.rPaperInner, 1);
    const fIn1 = evalRidgePt(i + 1, L.rPaperInner, 1);
    const fOut1 = evalRidgePt(i + 1, L.rPaperOuter, 1);
    const fOut0 = evalRidgePt(i, L.rPaperOuter, 1);

    const bIn0 = evalRidgePt(i, L.rPaperInner, -1);
    const bIn1 = evalRidgePt(i + 1, L.rPaperInner, -1);
    const bOut1 = evalRidgePt(i + 1, L.rPaperOuter, -1);
    const bOut0 = evalRidgePt(i, L.rPaperOuter, -1);

    // Front painted face (+Z)
    pushQuad(fIn0, fIn1, fOut1, fOut0, [u0, 0], [u1, 0], [u1, 1], [u0, 1]);
    // Back face (-Z)
    pushQuad(bIn1, bIn0, bOut0, bOut1, [u1, 0], [u0, 0], [u0, 1], [u1, 1]);
    // Outer top edge rim
    pushQuad(fOut0, fOut1, bOut1, bOut0, [u0, 1], [u1, 1], [u1, 0.96], [u0, 0.96]);
    // Inner bottom edge rim
    pushQuad(bIn0, bIn1, fIn1, fIn0, [u0, 0.04], [u1, 0.04], [u1, 0], [u0, 0]);

    if (i === 0) {
      pushQuad(bIn0, fIn0, fOut0, bOut0, [0, 0], [0.02, 0], [0.02, 1], [0, 1]);
    }
    if (i === segCount - 1) {
      pushQuad(fIn1, bIn1, bOut1, fOut1, [0.98, 0], [1, 0], [1, 1], [0.98, 1]);
    }
  }

  const paperGeo = new THREE.BufferGeometry();
  paperGeo.setAttribute('position', new THREE.Float32BufferAttribute(posArr, 3));
  paperGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvArr, 2));
  paperGeo.setIndex(idxArr);
  paperGeo.computeVertexNormals();
  const fanPaper = markNamedPart(makeMesh('fan_paper_canopy', paperGeo, matPaperArt));
  fanTiltOffset.add(fanPaper);
  paperGeo.dispose();

  // ---- 5. Optional Skinned Silk Tassel & Jade Bead ----
  if (hasTassel) {
    const tasselPivot = markNamedPart(mountPivotAtLocal('tassel_pivot', fanTiltOffset, [0, -0.052 * S, 0.012 * S], {
      role: 'tassel_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-30, 30], z: [-30, 30] }
    }));

    const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 1)));
    const jadeBead = markNamedPart(makeMesh('fan_tassel_bead', beadGeo, matGem, false));
    jadeBead.position.set(0, -0.012 * S, 0);
    tasselPivot.add(jadeBead);
    beadGeo.dispose();

    const bellCapGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.019 * S, -0.016 * S],
      [0.014 * S, -0.022 * S],
      [0, -0.022 * S]
    ], 12);
    const bellCap = makeMesh('fan_tassel_cap', bellCapGeo, matBrass);
    bellCap.position.set(0, -0.026 * S, 0);
    tasselPivot.add(bellCap);
    bellCapGeo.dispose();

    const tasselPts = [
      [0, -0.044 * S, 0],
      [0, -0.072 * S, 0.008 * S],
      [0, -0.104 * S, 0.018 * S],
      [0, -0.132 * S, 0.024 * S]
    ];
    const tasselRadii = [0.013 * S, 0.018 * S, 0.021 * S, 0.015 * S];
    makeSkinnedTube('fan_silk_tassel', tasselPts, tasselRadii, matSilk, {
      boneCount: 3,
      bonePrefix: 'tassel',
      parent: tasselPivot,
      tubularSeg: 12,
      radialSeg: 10
    });
  }

  // ---- 6. Sockets, Colliders & Finalize ----
  addSocket('label_anchor', animGroup, [0, L.pivotY + L.rPaperOuter + 0.12 * S, L.pivotZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_folding_fan_main',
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
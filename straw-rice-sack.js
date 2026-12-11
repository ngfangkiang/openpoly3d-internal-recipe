// Asset: straw_rice_sack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Traditional woven straw rice sack with braided hemp bindings, harvest stamp, wooden pallet, optional tawara bale or open masu scoop, and brass harvest lantern.

export const meta = {
  id: 'straw_rice_sack',
  name: 'Straw Rice Sack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'resource_storage', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['farm', 'harvest', 'rice', 'straw', 'sack', 'village', 'crafting', 'resource', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the hero rice sack for stacking small baskets, bowls, or props',
    front_entry: 'Front harvest interaction anchor facing +Z for scoops, status markers, or labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_harvest',
      options: ['golden_harvest', 'toasted_millet', 'imperial_tribute']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sackFullness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    bundleLayout: {
      type: 'select',
      group: 'structure',
      default: 'paired_stack',
      options: ['single_sack', 'paired_stack', 'open_scoop']
    },
    hasWoodenPallet: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Golden Harvest Pair',
      values: { colorway: 'golden_harvest', accentColor: '', sackFullness: 1.0, bundleLayout: 'paired_stack', hasWoodenPallet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Village Sack',
      values: { colorway: 'toasted_millet', accentColor: '', sackFullness: 0.85, bundleLayout: 'single_sack', hasWoodenPallet: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Imperial Granary Stack',
      values: { colorway: 'imperial_tribute', accentColor: '', sackFullness: 1.20, bundleLayout: 'paired_stack', hasWoodenPallet: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Market Open Sack',
      values: { colorway: 'golden_harvest', accentColor: '#FF9E2C', sackFullness: 1.05, bundleLayout: 'open_scoop', hasWoodenPallet: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Floor Scoop & Millet',
      values: { colorway: 'toasted_millet', accentColor: '#C93B4B', sackFullness: 1.10, bundleLayout: 'open_scoop', hasWoodenPallet: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_grain_barrel',
    'bamboo_winnowing_basket',
    'stone_rice_mortar',
    'rustic_market_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeRecessedPanel, makeSmoothBlob,
    makeCurvedPatch, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_harvest', 'toasted_millet', 'imperial_tribute'], 'golden_harvest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sackFullness = clamp(options.sackFullness, 0.80, 1.25, 1.0);
  const bundleLayout = pick(options.bundleLayout, ['single_sack', 'paired_stack', 'open_scoop'], 'paired_stack');
  const hasWoodenPallet = options.hasWoodenPallet !== undefined ? Boolean(options.hasWoodenPallet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, sackFullness, bundleLayout, hasWoodenPallet, nightMode, scale: scaleVal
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
    golden_harvest:   { straw: '#D6B16A', rope: '#8C6842', wood: '#8F5E38', patch: '#B89052', rice: '#FFF6E5', brass: '#D4A24C', stamp: '#C93B4B', glow: '#FF9E2C' },
    toasted_millet:   { straw: '#C29653', rope: '#6E4C2E', wood: '#73492A', patch: '#9E7744', rice: '#F7ECD5', brass: '#C49245', stamp: '#9E3232', glow: '#FFB347' },
    imperial_tribute: { straw: '#DFC385', rope: '#A63A3A', wood: '#6B3E26', patch: '#C8A86B', rice: '#FFFFFF', brass: '#E6B84C', stamp: '#B8293D', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_harvest;
  const glowHex = resolveHex(accentColor, pal.glow);
  const stampHex = resolveHex(accentColor, pal.stamp);

  const S = scaleVal;
  const palletH = hasWoodenPallet ? 0.088 * S : 0;
  const palletW = (bundleLayout === 'paired_stack' ? 1.12 : 0.82) * S;
  const palletD = 0.76 * S;
  const baseY = palletH;
  const rSack = 0.27 * sackFullness * S;
  const sackZScale = 0.86;
  const sackH = (bundleLayout === 'open_scoop' ? 0.62 : 0.78) * S;
  const rNeck = rSack * 0.44;
  const neckY = baseY + sackH * 0.75;
  const rBale = 0.19 * S;
  const baleLen = 0.52 * S;
  const rLantern = 0.068 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, palletH, palletW, palletD, baseY, rSack, sackZScale, sackH, rNeck, neckY,
    rBale, baleLen, rLantern, smoothness
  });

  const matStraw = makeMat('mat_sack_straw', 'primary_surface', {
    color: pal.straw, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', weathering: roleProfile.weatheringPreset
  });
  const matRope = makeMat('mat_rope_hemp', 'secondary_trim', {
    color: pal.rope, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matPatch = makeMat('mat_sack_patch', 'cloth_accent', {
    color: pal.patch, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matRice = makeMat('mat_rice_grain', 'organic_skin', {
    color: pal.rice, roughness: 0.44, metalness: 0.02
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF4DC', roughness: 0.14, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_harvest;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sack_straw) matByName.mat_sack_straw.color.set(p.straw);
    if (matByName.mat_rope_hemp) matByName.mat_rope_hemp.color.set(p.rope);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_sack_patch) matByName.mat_sack_patch.color.set(p.patch);
    if (matByName.mat_rice_grain) matByName.mat_rice_grain.color.set(p.rice);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.10);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.45);
    }
  });

  // 1. Optional Rustic Wooden Dunnage Pallet
  if (hasWoodenPallet) {
    const runnerH = L.palletH * 0.56;
    const slatH = L.palletH * 0.44;
    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palletW * 0.94, runnerH, 0.095 * S, 0.012 * S, 2, L.smoothness));
    for (const [idx, rz] of [[-L.palletD * 0.34], [L.palletD * 0.34]].map((v, i) => [i + 1, v[0]])) {
      const runner = makeMesh(`pallet_runner_${idx}`, runnerGeo, matWood);
      runner.position.set(bundleLayout === 'paired_stack' ? -0.10 * S : 0, runnerH * 0.5, rz);
      animGroup.add(runner);
    }
    runnerGeo.dispose();

    const slatCount = 4;
    const slatD = (L.palletD - 0.06 * S) / slatCount - 0.018 * S;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palletW, slatH, slatD, 0.010 * S, 2, L.smoothness));
    const nailGeo = new THREE.SphereGeometry(0.008 * S, 6, 5);
    const palletCenterX = bundleLayout === 'paired_stack' ? -0.10 * S : 0;

    for (let i = 0; i < slatCount; i++) {
      const sz = -L.palletD * 0.5 + 0.03 * S + slatD * 0.5 + i * (slatD + 0.018 * S);
      const slat = makeMesh(`pallet_slat_${i + 1}`, slatGeo, matWood);
      slat.position.set(palletCenterX, runnerH + slatH * 0.5, sz);
      slat.rotation.y = (rand() - 0.5) * 0.025;
      animGroup.add(slat);

      for (const sx of [-1, 1]) {
        const nail = makeMesh(`pallet_nail_${i + 1}_${sx > 0 ? 'l' : 'r'}`, nailGeo, matBrass);
        nail.position.set(palletCenterX + sx * (L.palletW * 0.42), L.palletH + 0.002 * S, sz);
        animGroup.add(nail);
      }
    }
    slatGeo.dispose();
    nailGeo.dispose();
  }

  // 2. Primary Hero Woven Straw Rice Sack
  const sackProfile = bundleLayout === 'open_scoop'
    ? [
        [0, 0],
        [L.rSack * 0.76, 0],
        [L.rSack * 0.94, L.sackH * 0.14],
        [L.rSack * 1.02, L.sackH * 0.36],
        [L.rSack * 0.96, L.sackH * 0.62],
        [L.rSack * 0.86, L.sackH * 0.80],
        [L.rSack * 0.98, L.sackH * 0.90],
        [L.rSack * 0.94, L.sackH * 0.98],
        [L.rSack * 0.80, L.sackH * 1.00],
        [L.rSack * 0.72, L.sackH * 0.90],
        [L.rSack * 0.68, L.sackH * 0.78],
        [0, L.sackH * 0.76]
      ]
    : [
        [0, 0],
        [L.rSack * 0.76, 0],
        [L.rSack * 0.95, L.sackH * 0.12],
        [L.rSack * 1.03, L.sackH * 0.32],
        [L.rSack * 0.94, L.sackH * 0.54],
        [L.rSack * 0.70, L.sackH * 0.68],
        [L.rNeck, L.sackH * 0.75],
        [L.rNeck * 1.08, L.sackH * 0.80],
        [L.rNeck * 1.48, L.sackH * 0.92],
        [L.rNeck * 1.38, L.sackH * 1.00],
        [L.rNeck * 0.85, L.sackH * 0.96],
        [0, L.sackH * 0.86]
      ];

  const sackGeo = makeLatheProfile(sackProfile, 24, [1.0, 1.0, L.sackZScale], 42);
  const sackMesh = markNamedPart(makeMesh('sack_body', sackGeo, matStraw));
  sackMesh.position.set(0, L.baseY, 0);
  animGroup.add(sackMesh);
  sackGeo.dispose();

  // Side-stitched woven seams on left and right silhouette
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const seamPts = [
      [sx * L.rSack * 0.78, L.baseY + L.sackH * 0.04, 0],
      [sx * L.rSack * 0.98, L.baseY + L.sackH * 0.18, 0],
      [sx * L.rSack * 1.03, L.baseY + L.sackH * 0.36, 0],
      [sx * L.rSack * 0.94, L.baseY + L.sackH * 0.56, 0],
      [sx * (bundleLayout === 'open_scoop' ? L.rSack * 0.88 : L.rSack * 0.70), L.baseY + L.sackH * 0.72, 0]
    ];
    const seamGeo = makeTaperedTube(seamPts, [0.015 * S, 0.018 * S, 0.018 * S, 0.016 * S, 0.013 * S], 14, 7, { profile: 'round' });
    const seamMesh = makeMesh(`sack_seam_${sideTag}`, seamGeo, matRope);
    animGroup.add(seamMesh);
    seamGeo.dispose();
  }

  // Lower braided straw/hemp reinforcement band hugging lower belly
  const buildEllipticalBand = (name, yWorld, rBase, rTube, mat) => {
    const pts = [];
    const segs = 20;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([
        (rBase + rTube * 0.42) * Math.cos(a),
        yWorld,
        (rBase * L.sackZScale + rTube * 0.42) * Math.sin(a)
      ]);
    }
    const geo = makeTaperedTube(pts, rTube, 22, 7, { closed: true, profile: 'round' });
    const mesh = makeMesh(name, geo, mat);
    animGroup.add(mesh);
    geo.dispose();
    return mesh;
  };

  buildEllipticalBand('sack_base_band', L.baseY + L.sackH * 0.22, L.rSack * 0.99, 0.016 * S, matRope);

  // Back-3/4 storytelling: stitched woven patch + cross ties on -Z belly
  const backPatchGeo = makeCurvedPatch(0.18 * S, 0.14 * S, 0.012 * S, 1.4 / S, 0.5 / S, { segX: 8, segY: 6, oval: 0.25 });
  const backPatch = makeMesh('sack_back_patch', backPatchGeo, matPatch);
  backPatch.position.set(0.03 * S, L.baseY + L.sackH * 0.40, -L.rSack * L.sackZScale - 0.002 * S);
  backPatch.rotation.set(0.08, Math.PI, -0.06);
  animGroup.add(backPatch);
  backPatchGeo.dispose();

  const stitchGeo = makeRoundedBox(0.036 * S, 0.009 * S, 0.009 * S, 0.003 * S, 1, 2.5);
  for (const [stIdx, sy, sr] of [[1, 0.055, 0.35], [2, -0.055, -0.35]]) {
    const stitch = makeMesh(`sack_back_stitch_${stIdx}`, stitchGeo, matRope);
    stitch.position.set(0.03 * S, L.baseY + L.sackH * 0.40 + sy * S, -L.rSack * L.sackZScale - 0.010 * S);
    stitch.rotation.z = sr;
    animGroup.add(stitch);
  }
  stitchGeo.dispose();

  // Front Harvest Rice Emblem Stamp (256x256 Canvas Decal)
  const matStampDecal = makeCanvasDecal('mat_sack_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = stampHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#3E2A1A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, 0, Math.PI * 2);
    ctx2d.stroke();

    // Stylized golden rice stalks icon
    ctx2d.strokeStyle = '#3E2A1A';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.48, h * 0.46, w * 0.36, h * 0.28);
    ctx2d.moveTo(w * 0.5, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.52, h * 0.46, w * 0.64, h * 0.28);
    ctx2d.stroke();

    ctx2d.fillStyle = stampHex;
    for (const [gx, gy] of [[0.40, 0.36], [0.44, 0.46], [0.60, 0.36], [0.56, 0.46], [0.50, 0.32]]) {
      ctx2d.beginPath();
      ctx2d.ellipse(w * gx, h * gy, 9, 5, gx < 0.5 ? -0.5 : 0.5, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#3E2A1A';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARVEST', w * 0.5, h * 0.78, w * 0.62);
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02, clipCircle: true });

  mountSurfaceDecal('sack_front_stamp', sackMesh, matStampDecal, [0.24 * S, 0.24 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Neck Binding, Pleated Collar & Tally Tag OR Open Rice Mound & Masu Scoop
  if (bundleLayout === 'open_scoop') {
    buildEllipticalBand('sack_collar_band', L.baseY + L.sackH * 0.78, L.rSack * 0.89, 0.017 * S, matRope);

    const moundGeo = makeSmoothBlob(L.rSack * 0.70, {
      wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.2, scaleX: 1.0, scaleY: 0.52, scaleZ: L.sackZScale, seed: 11
    });
    const riceMound = markNamedPart(makeMesh('rice_mound', moundGeo, matRice));
    riceMound.position.set(0, L.baseY + L.sackH * 0.88, 0);
    animGroup.add(riceMound);
    moundGeo.dispose();

    // Traditional wooden masu rice measuring scoop nestled into the mound
    const scoopGroup = makeGroup('rice_scoop_group');
    scoopGroup.position.set(0.05 * S, L.baseY + L.sackH * 1.02, 0.03 * S);
    scoopGroup.rotation.set(0.24, -0.45, -0.28);
    animGroup.add(scoopGroup);

    const scoopGeo = makeRecessedPanel(0.13 * S, 0.075 * S, 0.13 * S, 0.016 * S, 0.052 * S, 0.008 * S, { upAxis: '+y' });
    const scoopMesh = markNamedPart(makeMesh('rice_scoop_box', scoopGeo, matWood));
    scoopGroup.add(scoopMesh);
    scoopGeo.dispose();

    const scoopHeapGeo = makeSmoothBlob(0.050 * S, {
      wSeg: 10, hSeg: 8, amp: 0.07, freq: 3.5, scaleX: 1.05, scaleY: 0.62, scaleZ: 1.05, seed: 19
    });
    const scoopHeap = makeMesh('rice_scoop_heap', scoopHeapGeo, matRice);
    scoopHeap.position.set(0, 0.022 * S, 0);
    scoopGroup.add(scoopHeap);
    scoopHeapGeo.dispose();

    const scoopHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.018 * S, 0.11 * S, 0.005 * S, 1, 2.5));
    const scoopHandle = makeMesh('rice_scoop_handle', scoopHandleGeo, matWood);
    scoopHandle.position.set(0, 0.018 * S, -0.105 * S);
    scoopGroup.add(scoopHandle);
    scoopHandleGeo.dispose();

    // Spilled rice grain pile near front-right base
    const spillGeo = makeSmoothBlob(0.095 * S, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.8, scaleX: 1.15, scaleY: 0.34, scaleZ: 0.92, seed: 23
    });
    const spillMesh = makeMesh('rice_spill_pile', spillGeo, matRice);
    spillMesh.position.set(-L.rSack * 0.68, L.baseY + 0.018 * S, L.rSack * 0.76);
    animGroup.add(spillMesh);
    spillGeo.dispose();

    // Hanging tally tag clipped to the collar band
    const tagRing = makeMesh('sack_tally_ring', new THREE.TorusGeometry(0.016 * S, 0.004 * S, 6, 12), matBrass);
    tagRing.position.set(L.rSack * 0.68, L.baseY + L.sackH * 0.74, L.rSack * 0.56);
    tagRing.rotation.y = 0.6;
    animGroup.add(tagRing);

    const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.030 * S, 0.048 * S], [0.030 * S, 0.048 * S], [0.034 * S, -0.052 * S], [-0.034 * S, -0.052 * S]],
      0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const tagMesh = markNamedPart(makeMesh('sack_tally_tag', tagGeo, matWood));
    tagMesh.position.set(L.rSack * 0.72, L.baseY + L.sackH * 0.64, L.rSack * 0.60);
    tagMesh.rotation.set(-0.18, 0.68, 0.10);
    animGroup.add(tagMesh);
    tagGeo.dispose();
  } else {
    // Tightly cinched braided hemp neck coils
    buildEllipticalBand('sack_rope_band_1', L.neckY - 0.014 * S, L.rNeck * 1.02, 0.017 * S, matRope);
    buildEllipticalBand('sack_rope_band_2', L.neckY + 0.014 * S, L.rNeck * 1.04, 0.016 * S, matRope);

    // Sculpted ruffled straw collar pleats above neck
    const pleatGeo = makeRoundedBox(0.052 * S, 0.14 * S, 0.038 * S, 0.016 * S, 2, L.smoothness, 1.18);
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + 0.42;
      const pleat = makeMesh(`sack_collar_pleat_${i + 1}`, pleatGeo, matStraw);
      pleat.position.set(
        Math.cos(ang) * L.rNeck * 1.08,
        L.neckY + 0.095 * S,
        Math.sin(ang) * L.rNeck * L.sackZScale * 1.08
      );
      pleat.rotation.set(Math.sin(ang) * 0.28, -ang, -Math.cos(ang) * 0.28);
      animGroup.add(pleat);
    }
    pleatGeo.dispose();

    // Asymmetric braided rope knot + dangling rope tails on front-left shoulder (+X/+Z)
    const knotPos = [L.rNeck * 0.72, L.neckY, L.rNeck * L.sackZScale * 0.78];
    const knotGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 1.15, scaleY: 0.9, scaleZ: 1.0, seed: 5 });
    const knotMesh = markNamedPart(makeMesh('sack_rope_knot', knotGeo, matRope));
    knotMesh.position.set(knotPos[0], knotPos[1], knotPos[2]);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const tail1Pts = [
      knotPos,
      [knotPos[0] + 0.055 * S, knotPos[1] - 0.055 * S, knotPos[2] + 0.055 * S],
      [knotPos[0] + 0.105 * S, knotPos[1] - 0.135 * S, knotPos[2] + 0.075 * S]
    ];
    const tail2Pts = [
      knotPos,
      [knotPos[0] + 0.015 * S, knotPos[1] - 0.070 * S, knotPos[2] + 0.085 * S],
      [knotPos[0] + 0.035 * S, knotPos[1] - 0.165 * S, knotPos[2] + 0.115 * S]
    ];
    const tail1Geo = makeTaperedTube(tail1Pts, [0.015 * S, 0.013 * S, 0.010 * S], 10, 7, { profile: 'round' });
    const tail2Geo = makeTaperedTube(tail2Pts, [0.015 * S, 0.013 * S, 0.010 * S], 10, 7, { profile: 'round' });
    animGroup.add(makeMesh('sack_rope_tail_1', tail1Geo, matRope));
    animGroup.add(makeMesh('sack_rope_tail_2', tail2Geo, matRope));
    tail1Geo.dispose();
    tail2Geo.dispose();

    // Brass ring & beveled wooden harvest tally tag hanging from knot
    const tagRing = makeMesh('sack_tally_ring', new THREE.TorusGeometry(0.016 * S, 0.004 * S, 6, 12), matBrass);
    tagRing.position.set(knotPos[0] + 0.030 * S, knotPos[1] - 0.025 * S, knotPos[2] + 0.026 * S);
    tagRing.rotation.y = 0.65;
    animGroup.add(tagRing);

    const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.032 * S, 0.050 * S], [0.032 * S, 0.050 * S], [0.036 * S, -0.054 * S], [-0.036 * S, -0.054 * S]],
      0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const tagMesh = markNamedPart(makeMesh('sack_tally_tag', tagGeo, matWood));
    tagMesh.position.set(knotPos[0] + 0.068 * S, knotPos[1] - 0.095 * S, knotPos[2] + 0.052 * S);
    tagMesh.rotation.set(-0.22, 0.68, 0.12);
    animGroup.add(tagMesh);
    tagGeo.dispose();
  }

  // 4. Optional Paired Horizontal Tawara Straw Rice Bale (-X side, sum-of-radii spaced)
  if (bundleLayout === 'paired_stack') {
    const baleGroup = makeGroup('tawara_bale_group');
    const baleX = -(L.rSack + L.rBale + 0.018 * S);
    const baleY = L.baseY + (hasWoodenPallet ? L.rBale * 0.96 : L.rBale);
    baleGroup.position.set(baleX, baleY, -0.03 * S);
    baleGroup.rotation.set(Math.PI * 0.5, 0.14, 0);
    animGroup.add(baleGroup);

    const halfB = L.baleLen * 0.5;
    const baleProfile = [
      [0, -halfB],
      [L.rBale * 0.84, -halfB],
      [L.rBale * 0.96, -halfB * 0.65],
      [L.rBale * 1.02, 0],
      [L.rBale * 0.96, halfB * 0.65],
      [L.rBale * 0.84, halfB],
      [0, halfB]
    ];
    const baleGeo = makeLatheProfile(baleProfile, 22, null, 40);
    const baleMesh = markNamedPart(makeMesh('tawara_bale_body', baleGeo, matStraw));
    baleGroup.add(baleMesh);
    baleGeo.dispose();

    const capGeo = makeLatheProfile([[0, 0], [L.rBale * 0.78, 0], [L.rBale * 0.78, 0.016 * S], [0, 0.020 * S]], 18, null, 38);
    for (const [cTag, cy, rotX] of [['f', halfB - 0.006 * S, 0], ['b', -halfB + 0.006 * S, Math.PI]]) {
      const cap = makeMesh(`tawara_cap_${cTag}`, capGeo, matPatch);
      cap.position.set(0, cy, 0);
      cap.rotation.x = rotX;
      baleGroup.add(cap);
    }
    capGeo.dispose();

    for (const [hIdx, hy, hr] of [[1, -halfB * 0.58, L.rBale * 0.96], [2, 0, L.rBale * 1.02], [3, halfB * 0.58, L.rBale * 0.96]]) {
      const hoopPts = [];
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        hoopPts.push([(hr + 0.007 * S) * Math.cos(a), hy, (hr + 0.007 * S) * Math.sin(a)]);
      }
      const hoopGeo = makeTaperedTube(hoopPts, 0.014 * S, 20, 7, { closed: true, profile: 'round' });
      baleGroup.add(makeMesh(`tawara_rope_${hIdx}`, hoopGeo, matRope));
      hoopGeo.dispose();
    }
  }

  // 5. Mini Brass Harvest Lantern (+X/+Z front-left corner, sum-of-radii spaced)
  const lanternGroup = makeGroup('harvest_lantern_group');
  lanternGroup.position.set(L.rSack + L.rLantern + 0.028 * S, L.baseY, L.rSack * 0.54);
  animGroup.add(lanternGroup);

  const lBaseGeo = makeLatheProfile([
    [0, 0], [L.rLantern, 0], [L.rLantern * 0.96, 0.024 * S], [L.rLantern * 0.76, 0.042 * S], [0, 0.042 * S]
  ], 16, null, 36);
  lanternGroup.add(makeMesh('lantern_base', lBaseGeo, matBrass));
  lBaseGeo.dispose();

  const lGlassGeo = makeLatheProfile([
    [L.rLantern * 0.68, 0.038 * S], [L.rLantern * 0.78, 0.088 * S], [L.rLantern * 0.68, 0.138 * S]
  ], 16, null, 45);
  lanternGroup.add(makeMesh('lantern_glass', lGlassGeo, matGlass, false));
  lGlassGeo.dispose();

  const lCoreGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.8, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.9, seed: 3 });
  const lCore = markNamedPart(makeMesh('lantern_core', lCoreGeo, matCore, false));
  lCore.position.set(0, 0.088 * S, 0);
  lanternGroup.add(lCore);
  lCoreGeo.dispose();

  const lCapGeo = makeLatheProfile([
    [0, 0.132 * S], [L.rLantern * 0.96, 0.134 * S], [L.rLantern * 0.80, 0.156 * S], [L.rLantern * 0.34, 0.178 * S], [0, 0.186 * S]
  ], 16, null, 36);
  lanternGroup.add(makeMesh('lantern_cap', lCapGeo, matBrass));
  lCapGeo.dispose();

  const bailPts = [];
  for (let i = 0; i <= 10; i++) {
    const a = (i / 10) * Math.PI;
    bailPts.push([Math.cos(a) * L.rLantern * 0.72, 0.152 * S + Math.sin(a) * 0.068 * S, 0]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.006 * S, 12, 6, { profile: 'round' });
  lanternGroup.add(makeMesh('lantern_handle', bailGeo, matBrass));
  bailGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.baseY + L.sackH * 0.96, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, L.baseY + L.sackH * 0.36, L.rSack * L.sackZScale + 0.05 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_rice_sack_body',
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
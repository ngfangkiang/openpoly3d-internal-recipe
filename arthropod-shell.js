// Asset: arthropod_shell | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted segmented chitin carapace with overlapping tergite plates, rostrum horns, and optional harvest harness.

export const meta = {
  id: 'arthropod_shell',
  name: 'Arthropod Shell',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'collectible_pickup', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['arthropod', 'shell', 'carapace', 'chitin', 'crafting', 'resource', 'monster_drop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top dorsal crown of the carapace for stacking small props or vials',
    pickup_center: 'Center mass pickup anchor for character hand or inventory carry'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_scarab',
      options: ['obsidian_scarab', 'crimson_crawler', 'emerald_mantis']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shellLength: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.50,
      max: 0.90,
      step: 0.05
    },
    segmentCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasHarvestHarness: {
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
      label: 'Obsidian Scarab Shell',
      values: { colorway: 'obsidian_scarab', accentColor: '', shellLength: 0.68, segmentCount: 4, hasHarvestHarness: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Bare Mantis Shell',
      values: { colorway: 'emerald_mantis', accentColor: '', shellLength: 0.50, segmentCount: 3, hasHarvestHarness: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Carapace',
      values: { colorway: 'crimson_crawler', accentColor: '', shellLength: 0.90, segmentCount: 5, hasHarvestHarness: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Bioluminescent Night Shell',
      values: { colorway: 'obsidian_scarab', accentColor: '#00E5FF', shellLength: 0.72, segmentCount: 4, hasHarvestHarness: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wild Five-Plate Carapace',
      values: { colorway: 'crimson_crawler', accentColor: '#FF9E2C', shellLength: 0.80, segmentCount: 5, hasHarvestHarness: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'chitin_crafting_bundle',
    'glowing_amber_resin',
    'monstrous_claw_trophy',
    'forager_specimen_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLoftSurface, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_scarab', 'crimson_crawler', 'emerald_mantis'], 'obsidian_scarab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shellLength = clamp(options.shellLength, 0.50, 0.90, 0.68);
  const segmentCount = clampInt(options.segmentCount, 3, 5, 4);
  const hasHarvestHarness = options.hasHarvestHarness !== undefined ? Boolean(options.hasHarvestHarness) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shellLength, segmentCount, hasHarvestHarness, nightMode, scale: scaleVal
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
    obsidian_scarab: {
      chitin: '#2B3A4E',
      trim: '#4D6D82',
      underside: '#D8C9AA',
      leather: '#5A3A22',
      hardware: '#D4A24C',
      biolume: '#00E5FF'
    },
    crimson_crawler: {
      chitin: '#8A2E3A',
      trim: '#C8783A',
      underside: '#E4D3B6',
      leather: '#4E3120',
      hardware: '#636D7A',
      biolume: '#FF9E2C'
    },
    emerald_mantis: {
      chitin: '#2C6E4D',
      trim: '#7CA642',
      underside: '#DCD5B6',
      leather: '#6B4526',
      hardware: '#D4A24C',
      biolume: '#4CE068'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_scarab;
  const glowHex = resolveHex(accentColor, pal.biolume);

  const S = scaleVal;
  const len = shellLength * S;
  const halfL = len * 0.5;
  const halfW = len * 0.37;
  const domeH = len * 0.34;
  const L = strictLayout({ S, len, halfL, halfW, domeH, segmentCount });

  const matChitin = makeMat('mat_shell_chitin', 'primary_surface', {
    color: pal.chitin,
    roughness: 0.28,
    metalness: 0.14,
    hdrClearcoat: 0.65,
    hdrClearcoatRoughness: 0.18,
    microKind: 'scales',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_shell_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.36,
    metalness: 0.18,
    hdrClearcoat: 0.40,
    hdrClearcoatRoughness: 0.26,
    microKind: 'horn_bone'
  });
  const matUnderside = makeMat('mat_shell_underside', 'organic_skin', {
    color: pal.underside,
    roughness: 0.82,
    metalness: 0.02,
    aoMode: 'warm',
    microKind: 'horn_bone'
  });
  const matLeather = makeMat('mat_shell_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'leather'
  });
  const matHardware = makeMat('mat_shell_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBiolume = makeMat('mat_shell_biolume', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_scarab;
    const gHex = rHex(applied.accentColor, p.biolume);
    if (matByName.mat_shell_chitin) matByName.mat_shell_chitin.color.set(p.chitin);
    if (matByName.mat_shell_trim) matByName.mat_shell_trim.color.set(p.trim);
    if (matByName.mat_shell_underside) matByName.mat_shell_underside.color.set(p.underside);
    if (matByName.mat_shell_leather) matByName.mat_shell_leather.color.set(p.leather);
    if (matByName.mat_shell_hardware) matByName.mat_shell_hardware.color.set(p.hardware);
    if (matByName.mat_shell_biolume) {
      matByName.mat_shell_biolume.color.set(gHex);
      setDayEmissive(matByName.mat_shell_biolume, gHex, 0.22);
      setNightEmissive(matByName.mat_shell_biolume, gHex, 1.35);
    }
  });

  const evalShell = (u) => {
    const t = Math.max(0.01, Math.min(0.99, u));
    const wEnv = 0.22 + 0.78 * Math.sin(Math.pow(t, 0.88) * Math.PI);
    const hEnv = 0.20 + 0.80 * Math.sin(Math.pow(t, 0.82) * Math.PI);
    return {
      z: (u - 0.5) * L.len,
      w: L.halfW * wEnv,
      h: L.domeH * hEnv
    };
  };

  const carapaceProfile = [];
  for (let i = 0; i <= 8; i++) {
    const ang = (i / 8) * Math.PI;
    carapaceProfile.push([Math.cos(ang), 0.04 + 0.96 * Math.pow(Math.sin(ang), 0.76)]);
  }
  for (let i = 7; i >= 1; i--) {
    const ang = (i / 8) * Math.PI;
    carapaceProfile.push([Math.cos(ang) * 0.86, 0.02 + 0.16 * Math.sin(ang)]);
  }

  const sRear = evalShell(0.0);
  const sMid = evalShell(0.5);
  const sFront = evalShell(1.0);

  const mainPath = [];
  const mainStations = [];
  const mainSteps = 8;
  for (let i = 0; i <= mainSteps; i++) {
    const u = i / mainSteps;
    const ev = evalShell(u);
    mainPath.push([0, 0, ev.z]);
    mainStations.push({ t: u, profile: carapaceProfile, scaleX: ev.w, scaleY: ev.h });
  }
  const mainCarapaceGeo = bakeConvexEdgeHighlight(makeLoftSurface(mainPath, mainStations, {
    tubularSeg: 18,
    radialSeg: carapaceProfile.length,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  }), 0.14);
  const mainCarapace = markNamedPart(makeMesh('shell_carapace_main', mainCarapaceGeo, matChitin));
  animGroup.add(mainCarapace);
  mainCarapaceGeo.dispose();

  const ventralPath = [];
  const ventralStations = [];
  for (let i = 0; i <= 6; i++) {
    const u = 0.08 + (i / 6) * 0.84;
    const ev = evalShell(u);
    ventralPath.push([0, 0, ev.z]);
    ventralStations.push({
      t: i / 6,
      profile: carapaceProfile,
      scaleX: ev.w * 0.82,
      scaleY: Math.max(0.022 * S, ev.h * 0.42)
    });
  }
  const ventralGeo = makeLoftSurface(ventralPath, ventralStations, {
    tubularSeg: 10,
    radialSeg: carapaceProfile.length,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const ventralMesh = markNamedPart(makeMesh('shell_ventral_lining', ventralGeo, matUnderside));
  ventralMesh.position.y = 0.004 * S;
  animGroup.add(ventralMesh);
  ventralGeo.dispose();

  const tergiteSpanStart = 0.14;
  const tergiteSpanEnd = 0.78;
  const tergiteStep = (tergiteSpanEnd - tergiteSpanStart) / L.segmentCount;
  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.026 * S], [0.042 * S, 0.018 * S], [0.028 * S, -0.028 * S], [-0.036 * S, -0.020 * S]],
    0.018 * S,
    0.005 * S,
    { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));

  for (let i = 0; i < L.segmentCount; i++) {
    const u0 = tergiteSpanStart + i * tergiteStep;
    const uMid = u0 + tergiteStep * 0.52;
    const u1 = u0 + tergiteStep * 0.92;
    const ev0 = evalShell(u0);
    const evM = evalShell(uMid);
    const ev1 = evalShell(u1);

    const platePath = [[0, 0, ev0.z], [0, 0, evM.z], [0, 0, ev1.z]];
    const plateStations = [
      { t: 0.0, profile: carapaceProfile, scaleX: ev0.w + 0.020 * S, scaleY: ev0.h + 0.022 * S },
      { t: 0.55, profile: carapaceProfile, scaleX: evM.w + 0.015 * S, scaleY: evM.h + 0.017 * S },
      { t: 1.0, profile: carapaceProfile, scaleX: ev1.w + 0.008 * S, scaleY: ev1.h + 0.009 * S }
    ];
    const plateGeo = bakeConvexEdgeHighlight(makeLoftSurface(platePath, plateStations, {
      tubularSeg: 6,
      radialSeg: carapaceProfile.length,
      normalHint: [1, 0, 0],
      binormalHint: [0, 1, 0],
      smoothCapNormals: true
    }), 0.18);
    const plateMat = i % 2 === 0 ? matTrim : matChitin;
    animGroup.add(markNamedPart(makeMesh(`shell_tergite_${i + 1}`, plateGeo, plateMat)));
    plateGeo.dispose();

    const veinPts = [];
    for (let k = 0; k <= 6; k++) {
      const ang = (0.16 + (k / 6) * 0.68) * Math.PI;
      veinPts.push([
        Math.cos(ang) * (ev0.w + 0.012 * S),
        (0.04 + 0.96 * Math.pow(Math.sin(ang), 0.76)) * (ev0.h + 0.012 * S),
        ev0.z - 0.004 * S
      ]);
    }
    const veinGeo = makeTaperedTube(veinPts, [0.004 * S, 0.007 * S, 0.004 * S], 10, 6, { profile: 'round' });
    animGroup.add(makeMesh(`shell_biolume_seam_${i + 1}`, veinGeo, matBiolume, false));
    veinGeo.dispose();

    for (const sx of [-1, 1]) {
      const flange = makeMesh(`shell_flange_${sx > 0 ? 'l' : 'r'}_${i + 1}`, flangeGeo, matTrim);
      flange.position.set(sx * (evM.w + 0.008 * S), 0.036 * S, evM.z);
      flange.rotation.set(0.18, sx * (Math.PI * 0.5 - 0.22), sx * -0.34);
      animGroup.add(flange);
    }
  }
  flangeGeo.dispose();

  const pronotumEv0 = evalShell(0.76);
  const pronotumEv1 = evalShell(0.95);
  const pronotumGeo = bakeConvexEdgeHighlight(makeLoftSurface(
    [[0, 0, pronotumEv0.z], [0, 0, pronotumEv1.z]],
    [
      { t: 0, profile: carapaceProfile, scaleX: pronotumEv0.w + 0.018 * S, scaleY: pronotumEv0.h + 0.022 * S },
      { t: 1, profile: carapaceProfile, scaleX: pronotumEv1.w + 0.014 * S, scaleY: pronotumEv1.h + 0.018 * S }
    ],
    { tubularSeg: 6, radialSeg: carapaceProfile.length, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  ), 0.18);
  animGroup.add(markNamedPart(makeMesh('shell_pronotum_collar', pronotumGeo, matTrim)));
  pronotumGeo.dispose();

  for (const sx of [-1, 1]) {
    const hornPts = [
      [sx * pronotumEv1.w * 0.42, pronotumEv1.h * 0.52, pronotumEv1.z - 0.022 * S],
      [sx * (pronotumEv1.w * 0.62), pronotumEv1.h * 0.64, sFront.z + 0.032 * S],
      [sx * (pronotumEv1.w * 0.36), pronotumEv1.h * 0.92, sFront.z + 0.095 * S]
    ];
    const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [0.024 * S, 0.016 * S, 0.005 * S], 10, 8, { profile: 'round' }));
    animGroup.add(markNamedPart(makeMesh(`shell_rostrum_horn_${sx > 0 ? 'l' : 'r'}`, hornGeo, matTrim)));
    hornGeo.dispose();
  }

  const keelPts = [];
  for (let i = 0; i <= 7; i++) {
    const u = 0.12 + (i / 7) * 0.78;
    const ev = evalShell(u);
    keelPts.push([0, ev.h + 0.016 * S, ev.z]);
  }
  const keelGeo = bakeConvexEdgeHighlight(makeTaperedTube(keelPts, [0.012 * S, 0.020 * S, 0.014 * S], 14, 6, {
    profile: 'd_trim',
    normalHint: [0, 1, 0]
  }));
  animGroup.add(markNamedPart(makeMesh('shell_dorsal_keel', keelGeo, matTrim)));
  keelGeo.dispose();

  const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  for (const [idx, uPos] of [[1, 0.28], [2, 0.50], [3, 0.72]]) {
    const ev = evalShell(uPos);
    const node = makeMesh(`shell_amber_node_${idx}`, nodeGeo, matBiolume, false);
    node.position.set(0, ev.h + 0.030 * S, ev.z);
    node.scale.set(0.85, 0.75, 1.35);
    animGroup.add(node);
  }
  nodeGeo.dispose();

  const pygidEv = evalShell(0.06);
  const pygidiumGeo = bakeConvexEdgeHighlight(makeRoundedBox(pygidEv.w * 1.45, 0.044 * S, 0.072 * S, 0.014 * S, 1, 2.5));
  const pygidium = markNamedPart(makeMesh('shell_pygidium_crest', pygidiumGeo, matTrim));
  pygidium.position.set(0, pygidEv.h * 0.58, sRear.z + 0.024 * S);
  pygidium.rotation.x = 0.28;
  animGroup.add(pygidium);
  pygidiumGeo.dispose();

  const noduleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (0.20 + (i / 3) * 0.60) * Math.PI;
    const nod = makeMesh(`shell_pronotum_nodule_${i + 1}`, noduleGeo, matHardware);
    nod.position.set(
      Math.cos(ang) * (pronotumEv0.w + 0.016 * S),
      (0.04 + 0.96 * Math.pow(Math.sin(ang), 0.76)) * (pronotumEv0.h + 0.020 * S),
      pronotumEv0.z + 0.018 * S
    );
    animGroup.add(nod);
  }
  noduleGeo.dispose();

  if (hasHarvestHarness) {
    for (const [si, uStrap] of [[1, 0.34], [2, 0.64]]) {
      const ev = evalShell(uStrap);
      const strapPts = [];
      for (let k = 0; k <= 10; k++) {
        const ang = (k / 10) * Math.PI;
        strapPts.push([
          Math.cos(ang) * (ev.w + 0.024 * S),
          Math.max(0.016 * S, (0.04 + 0.96 * Math.pow(Math.sin(ang), 0.76)) * (ev.h + 0.026 * S)),
          ev.z
        ]);
      }
      const strapGeo = makeTaperedTube(strapPts, 0.015 * S, 14, 6, { profile: 'strap' });
      animGroup.add(markNamedPart(makeMesh(`shell_harvest_strap_${si}`, strapGeo, matLeather)));
      strapGeo.dispose();

      const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.044 * S, 0.006 * S, 1, 2.8));
      const buckle = makeMesh(`shell_strap_buckle_${si}`, buckleGeo, matHardware);
      buckle.position.set(ev.w + 0.024 * S, ev.h * 0.44, ev.z);
      buckle.rotation.z = -0.35;
      animGroup.add(buckle);
      buckleGeo.dispose();
    }

    const shardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.048 * S, 0.085 * S], [0.042 * S, 0.068 * S], [0.056 * S, -0.072 * S], [-0.038 * S, -0.082 * S]],
      0.024 * S,
      0.007 * S,
      { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1 }
    ));
    const shardX = -(sMid.w + 0.092 * S);
    for (const [idx, dy, dz, yaw] of [[1, 0.014, -0.03, 0.24], [2, 0.040, 0.01, -0.18]]) {
      const shard = makeMesh(`shell_spare_shard_${idx}`, shardGeo, idx === 1 ? matChitin : matTrim);
      shard.position.set(shardX, dy * S, dz * S);
      shard.rotation.set((rand() - 0.5) * 0.06, yaw, (rand() - 0.5) * 0.05);
      animGroup.add(shard);
    }
    shardGeo.dispose();

    const tagGeo = makeRoundedBox(0.095 * S, 0.014 * S, 0.062 * S, 0.004 * S, 1, 2.6);
    const tagMesh = markNamedPart(makeMesh('shell_harvest_tag', tagGeo, matUnderside));
    tagMesh.position.set(sMid.w + 0.088 * S, 0.009 * S, 0.06 * S);
    tagMesh.rotation.y = -0.32;
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_shell_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E6D6B8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#5A3A22';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#3E2B14';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CHITIN-IV', w * 0.5, h * 0.42, w - 32);
      ctx2d.fillStyle = '#8A2E3A';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('GRADE A', w * 0.5, h * 0.72, w - 32);
    }, { width: 256, height: 128, roughness: 0.65, metalness: 0.02, transparent: false });
    mountSurfaceDecal('shell_tag_label', tagMesh, matTagDecal, [0.082 * S, 0.048 * S], {
      face: '+y',
      surfaceOffset: 0.003 * S,
      parent: tagMesh
    });
  }

  addSocket('top_stack', animGroup, [0, L.domeH + 0.036 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pickup_center', animGroup, [0, L.domeH * 0.52, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_arthropod_shell_main',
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
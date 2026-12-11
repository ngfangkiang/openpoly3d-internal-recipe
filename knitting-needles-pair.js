// Asset: knitting_needles_pair | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Cozy vinyl-chibi pair of turned knitting needles crossed through a wound yarn ball on a wooden craft tray.
export const meta = {
  id: 'knitting_needles_pair',
  name: 'Knitting Needles Pair',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'crafting_tool', 'cozy_decor', 'customizable_colorway'],
  sceneTags: ['crafting', 'knitting', 'needles', 'yarn', 'cozy', 'artisan', 'tool', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of the wound yarn ball for pinning small charms or status markers',
    front_entry: 'Front rim of the wooden craft tray for pairing small sewing notions'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cozy_birch',
      options: ['cozy_birch', 'rosewood_berry', 'sage_bamboo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    needleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.02
    },
    hasKnittedSwatch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCraftNotions: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cozy Birch Knitting Set',
      values: { colorway: 'cozy_birch', accentColor: '', needleLength: 0.62, hasKnittedSwatch: true, hasCraftNotions: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bamboo Pair',
      values: { colorway: 'sage_bamboo', accentColor: '', needleLength: 0.48, hasKnittedSwatch: false, hasCraftNotions: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Rosewood Loom Set',
      values: { colorway: 'rosewood_berry', accentColor: '', needleLength: 0.78, hasKnittedSwatch: true, hasCraftNotions: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Fireside Glowing Needles',
      values: { colorway: 'rosewood_berry', accentColor: '#FF9E2C', needleLength: 0.64, hasKnittedSwatch: true, hasCraftNotions: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Sage Needles & Notions',
      values: { colorway: 'sage_bamboo', accentColor: '#00E5FF', needleLength: 0.70, hasKnittedSwatch: false, hasCraftNotions: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_yarn_bowl',
    'tailor_sewing_kit',
    'artisan_crochet_hook_set',
    'brass_fabric_shears'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
    makeSmoothBlob, makeTaperedTube, makeBeveledExtrude, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cozy_birch', 'rosewood_berry', 'sage_bamboo'], 'cozy_birch');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const needleLength = clamp(options.needleLength, 0.48, 0.78, 0.62);
  const hasKnittedSwatch = options.hasKnittedSwatch !== undefined ? Boolean(options.hasKnittedSwatch) : true;
  const hasCraftNotions = options.hasCraftNotions !== undefined ? Boolean(options.hasCraftNotions) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, needleLength, hasKnittedSwatch, hasCraftNotions, nightMode, scale: scaleVal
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
    cozy_birch: {
      wood: '#C89B6E',
      woodDark: '#7C5332',
      yarn: '#C94B56',
      yarnAlt: '#F3E5D0',
      knob: '#D95B66',
      metal: '#D4A24C',
      gem: '#FF9E2C'
    },
    rosewood_berry: {
      wood: '#7A3E36',
      woodDark: '#4B2420',
      yarn: '#7C4B8C',
      yarnAlt: '#EED8C4',
      knob: '#E07A5F',
      metal: '#E2B45A',
      gem: '#FF3B6B'
    },
    sage_bamboo: {
      wood: '#C5B076',
      woodDark: '#6A6542',
      yarn: '#4B8C6E',
      yarnAlt: '#F5EFE2',
      knob: '#2F6FD6',
      metal: '#B8C4D0',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cozy_birch;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rTray = 0.235 * S;
  const trayH = 0.044 * S;
  const trayFloorY = 0.026 * S;
  const rYarn = 0.142 * S;
  const yarnY = trayFloorY + rYarn * 0.84;
  const needleLen = needleLength * S;
  const rShaft = 0.0125 * S;
  const rKnob = 0.027 * S;
  const tipReach = Math.min(needleLen * 0.34, rYarn * 1.45);
  const knobReach = needleLen - tipReach;
  const rThimble = 0.024 * S;
  const rMarker = 0.018 * S;

  const L = strictLayout({
    S, rTray, trayH, trayFloorY, rYarn, yarnY,
    needleLen, rShaft, rKnob, tipReach, knobReach,
    rThimble, rMarker,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_needle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_tray_wood', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matYarn = makeMat('mat_yarn_primary', 'cloth_accent', {
    color: pal.yarn, roughness: 0.90, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matYarnAlt = makeMat('mat_yarn_secondary', 'primary_surface', {
    color: pal.yarnAlt, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matKnob = makeMat('mat_needle_knob', 'primary_surface', {
    color: pal.knob, roughness: 0.42, metalness: 0.05, surfaceFinish: 'satin'
  });
  const matMetal = makeMat('mat_craft_brass', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGem = makeMat('mat_finial_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cozy_birch;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_needle_wood) matByName.mat_needle_wood.color.set(p.wood);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.woodDark);
    if (matByName.mat_yarn_primary) matByName.mat_yarn_primary.color.set(p.yarn);
    if (matByName.mat_yarn_secondary) matByName.mat_yarn_secondary.color.set(p.yarnAlt);
    if (matByName.mat_needle_knob) matByName.mat_needle_knob.color.set(p.knob);
    if (matByName.mat_craft_brass) matByName.mat_craft_brass.color.set(p.metal);
    if (matByName.mat_finial_gem) {
      matByName.mat_finial_gem.color.set(gHex);
      setDayEmissive(matByName.mat_finial_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_finial_gem, gHex, 1.35);
    }
  });

  const trayGeo = makeLatheProfile([
    [0, 0],
    [L.rTray * 0.86, 0],
    [L.rTray * 0.94, L.trayH * 0.25],
    [L.rTray, L.trayH * 0.72],
    [L.rTray * 0.97, L.trayH],
    [L.rTray * 0.87, L.trayH],
    [L.rTray * 0.80, L.trayFloorY],
    [0, L.trayFloorY]
  ], lodSeg(24, 14));
  const trayMesh = markNamedPart(makeMesh('craft_tray_base', trayGeo, matWoodDark));
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry(L.rTray * 0.965, 0.0065 * S, 8, lodSeg(24, 14));
  const rimBand = markNamedPart(makeMesh('craft_tray_brass_rim', rimBandGeo, matMetal));
  rimBand.rotation.x = Math.PI * 0.5;
  rimBand.position.set(0, L.trayH * 0.72, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const yarnCoreGeo = makeSmoothBlob(L.rYarn * 0.92, {
    wSeg: lodSeg(16, 10), hSeg: lodSeg(12, 8),
    amp: 0.045, freq: 3.4, scaleX: 1.06, scaleY: 0.94, scaleZ: 1.02, seed: 19
  });
  const yarnCore = markNamedPart(makeMesh('yarn_ball_core', yarnCoreGeo, matYarn));
  yarnCore.position.set(0, L.yarnY, 0);
  animGroup.add(yarnCore);
  yarnCoreGeo.dispose();

  const wrapConfigs = [
    { rx: 0.28, ry: 0.15, rz: 0.42, rScale: 0.98, rad: 0.019 * S, alt: false },
    { rx: 1.15, ry: 0.62, rz: -0.35, rScale: 0.99, rad: 0.018 * S, alt: false },
    { rx: -0.78, ry: 1.24, rz: 0.54, rScale: 0.97, rad: 0.020 * S, alt: false },
    { rx: 0.64, ry: -0.95, rz: 1.08, rScale: 1.00, rad: 0.017 * S, alt: false },
    { rx: -1.32, ry: -0.44, rz: 0.18, rScale: 0.96, rad: 0.018 * S, alt: true },
    { rx: 0.12, ry: 1.72, rz: -0.88, rScale: 0.98, rad: 0.017 * S, alt: false }
  ];
  for (let i = 0; i < wrapConfigs.length; i++) {
    const cfg = wrapConfigs[i];
    const pts = [];
    const ringCount = 16;
    const rLoop = L.rYarn * cfg.rScale;
    for (let k = 0; k < ringCount; k++) {
      const a = (k / ringCount) * Math.PI * 2;
      const wobble = 1.0 + Math.sin(a * 3 + i) * 0.035;
      pts.push([Math.cos(a) * rLoop * wobble, Math.sin(a) * rLoop * 0.94 * wobble, Math.sin(a * 2) * 0.012 * S]);
    }
    const wrapGeo = makeTaperedTube(pts, cfg.rad, lodSeg(20, 12), lodSeg(8, 6), { closed: true, profile: 'round' });
    const wrapMesh = makeMesh(`yarn_wrap_band_${i + 1}`, wrapGeo, cfg.alt ? matYarnAlt : matYarn);
    wrapMesh.position.set(0, L.yarnY, 0);
    wrapMesh.rotation.set(cfg.rx, cfg.ry, cfg.rz);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();
  }

  const tailPts = [
    [-L.rYarn * 0.45, L.yarnY - L.rYarn * 0.45, L.rYarn * 0.68],
    [-L.rYarn * 0.72, L.trayFloorY + 0.026 * S, L.rYarn * 0.95],
    [-L.rYarn * 0.20, L.trayFloorY + 0.018 * S, L.rTray * 0.76],
    [L.rYarn * 0.38, L.trayFloorY + 0.020 * S, L.rTray * 0.64],
    [L.rYarn * 0.56, L.trayFloorY + 0.016 * S, L.rTray * 0.38]
  ];
  const tailGeo = makeTaperedTube(tailPts, [0.011 * S, 0.010 * S, 0.0095 * S, 0.009 * S, 0.007 * S], lodSeg(18, 12), lodSeg(7, 5), { capEnds: true });
  const tailMesh = markNamedPart(makeMesh('yarn_trailing_strand', tailGeo, matYarn));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const buildNeedleAssembly = (tag, anchorPos, rotXYZ, addStitches) => {
    const grp = makeGroup(`needle_${tag}_group`);
    grp.position.set(anchorPos[0], anchorPos[1], anchorPos[2]);
    grp.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);

    const yTip = -L.tipReach;
    const yTaperStart = yTip + 0.078 * S;
    const yFerruleStart = L.knobReach - 0.068 * S;
    const yFerruleEnd = L.knobReach - 0.044 * S;

    const shaftGeo = makeLatheProfile([
      [0, yTip],
      [L.rShaft * 0.24, yTip + 0.008 * S],
      [L.rShaft * 0.58, yTip + 0.028 * S],
      [L.rShaft * 0.94, yTaperStart],
      [L.rShaft, yTaperStart + 0.03 * S],
      [L.rShaft * 1.03, yFerruleStart],
      [0, yFerruleStart]
    ], lodSeg(16, 10));
    const shaftMesh = markNamedPart(makeMesh(`knitting_needle_${tag}_shaft`, shaftGeo, matWood));
    grp.add(shaftMesh);
    shaftGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, yFerruleStart - 0.004 * S],
      [L.rShaft * 1.18, yFerruleStart - 0.004 * S],
      [L.rShaft * 1.24, (yFerruleStart + yFerruleEnd) * 0.5],
      [L.rShaft * 1.16, yFerruleEnd + 0.004 * S],
      [0, yFerruleEnd + 0.004 * S]
    ], lodSeg(16, 10)));
    const ferruleMesh = markNamedPart(makeMesh(`knitting_needle_${tag}_ferrule`, ferruleGeo, matMetal));
    grp.add(ferruleMesh);
    ferruleGeo.dispose();

    const yKnobMid = yFerruleEnd + L.rKnob * 0.92;
    const yKnobTop = yFerruleEnd + L.rKnob * 1.88;
    const knobGeo = makeLatheProfile([
      [0, yFerruleEnd],
      [L.rShaft * 1.05, yFerruleEnd + 0.004 * S],
      [L.rKnob * 0.88, yFerruleEnd + L.rKnob * 0.45],
      [L.rKnob, yKnobMid],
      [L.rKnob * 0.86, yFerruleEnd + L.rKnob * 1.48],
      [L.rKnob * 0.45, yKnobTop - 0.004 * S],
      [0, yKnobTop]
    ], lodSeg(18, 12));
    const knobMesh = markNamedPart(makeMesh(`knitting_needle_${tag}_knob`, knobGeo, matKnob));
    grp.add(knobMesh);
    knobGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rKnob * 0.42, 0)));
    const gemMesh = makeMesh(`knitting_needle_${tag}_gem`, gemGeo, matGem, false);
    gemMesh.position.set(0, yKnobTop + L.rKnob * 0.14, 0);
    gemMesh.scale.set(1.0, 0.72, 1.0);
    grp.add(gemMesh);
    gemGeo.dispose();

    if (addStitches) {
      const stitchCount = 6;
      const stGeo = new THREE.TorusGeometry(L.rShaft * 1.38, 0.0068 * S, 8, 14);
      const stStart = L.rYarn * 0.95;
      const stStep = 0.0155 * S;
      for (let s = 0; s < stitchCount; s++) {
        const stMesh = makeMesh(`needle_${tag}_stitch_${s + 1}`, stGeo, s % 2 === 0 ? matYarn : matYarnAlt);
        stMesh.rotation.x = Math.PI * 0.5 + (rand() - 0.5) * 0.12;
        stMesh.rotation.y = (rand() - 0.5) * 0.14;
        stMesh.position.set(0, stStart + s * stStep, 0);
        grp.add(stMesh);
      }
      stGeo.dispose();

      if (hasKnittedSwatch) {
        const swatchW = stitchCount * stStep + 0.016 * S;
        const swatchH = 0.105 * S;
        const swatchD = 0.018 * S;
        const swatchCenterY = stStart + (stitchCount - 1) * stStep * 0.5;
        const swatchGeo = makeRoundedBox(swatchD, swatchW, swatchH, 0.006 * S, 2, L.smoothness);
        const swatchMesh = markNamedPart(makeMesh('knitted_swatch_body', swatchGeo, matYarnAlt));
        swatchMesh.position.set(0.014 * S, swatchCenterY, swatchH * 0.52);
        swatchMesh.rotation.y = 0.14;
        grp.add(swatchMesh);
        swatchGeo.dispose();

        for (let r = 0; r < 3; r++) {
          const zOff = (0.18 + r * 0.30) * swatchH;
          const ribPts = [
            [0.022 * S, swatchCenterY - swatchW * 0.44, zOff],
            [0.025 * S, swatchCenterY, zOff + 0.006 * S],
            [0.022 * S, swatchCenterY + swatchW * 0.44, zOff]
          ];
          const ribGeo = makeTaperedTube(ribPts, 0.0052 * S, 10, 6, { capEnds: true });
          const ribMesh = makeMesh(`knitted_swatch_rib_${r + 1}`, ribGeo, r === 1 ? matYarn : matYarnAlt);
          grp.add(ribMesh);
          ribGeo.dispose();
        }
      }
    }

    animGroup.add(grp);
    return grp;
  };

  buildNeedleAssembly('l', [0.008 * S, L.yarnY + 0.016 * S, L.rShaft * 1.48], [0.14, 0.20, 0.96], true);
  buildNeedleAssembly('r', [-0.008 * S, L.yarnY - 0.008 * S, -L.rShaft * 1.48], [0.16, -0.22, -0.94], false);

  if (hasCraftNotions) {
    const tagW = 0.105 * S;
    const tagH = 0.016 * S;
    const tagD = 0.056 * S;
    const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-tagW * 0.5, -tagD * 0.5], [tagW * 0.42, -tagD * 0.5], [tagW * 0.5, 0], [tagW * 0.42, tagD * 0.5], [-tagW * 0.5, tagD * 0.5]],
      tagH, 0.0035 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const tagMesh = markNamedPart(makeMesh('needle_gauge_tag', tagGeo, matWood));
    tagMesh.position.set(L.rTray * 0.50, L.trayFloorY + tagH * 0.46, L.rTray * 0.46);
    tagMesh.rotation.y = -0.52;
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_gauge_ruler_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F5E7CE';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      for (let t = 0; t < 7; t++) {
        const tx = 26 + t * 34;
        ctx2d.fillStyle = '#6E4726';
        ctx2d.fillRect(tx, 12, 4, t % 2 === 0 ? 28 : 18);
      }
      ctx2d.fillStyle = '#5A3A22';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('5.0 mm', w * 0.5, h * 0.68, w - 36);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.05 });

    mountSurfaceDecal('gauge_ruler_label', tagMesh, matGaugeDecal, [tagW * 0.78, tagD * 0.74], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const thimbleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rThimble, 0],
      [L.rThimble * 0.95, 0.008 * S],
      [L.rThimble * 0.86, 0.036 * S],
      [L.rThimble * 0.62, 0.048 * S],
      [0, 0.052 * S]
    ], lodSeg(16, 10)));
    const thimbleMesh = markNamedPart(makeMesh('brass_craft_thimble', thimbleGeo, matMetal));
    thimbleMesh.position.set(-L.rTray * 0.56, L.trayFloorY - 0.002 * S, L.rTray * 0.36);
    thimbleMesh.rotation.z = 0.06;
    animGroup.add(thimbleMesh);
    thimbleGeo.dispose();

    const markerGeo = new THREE.TorusGeometry(L.rMarker, 0.0042 * S, 8, 14);
    const beadGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const markerSpots = [
      { x: -L.rTray * 0.34, z: L.rTray * 0.62, ry: 0.35, mat: matKnob },
      { x: -L.rTray * 0.16, z: L.rTray * 0.68, ry: -0.45, mat: matMetal }
    ];
    for (let m = 0; m < markerSpots.length; m++) {
      const sp = markerSpots[m];
      const mk = makeMesh(`stitch_marker_${m + 1}`, markerGeo, sp.mat);
      mk.rotation.set(Math.PI * 0.5, 0, sp.ry);
      mk.position.set(sp.x, L.trayFloorY + 0.0045 * S, sp.z);
      animGroup.add(mk);

      const bd = makeMesh(`stitch_marker_bead_${m + 1}`, beadGeo, matMetal);
      bd.position.set(sp.x + Math.cos(sp.ry) * L.rMarker, L.trayFloorY + 0.0065 * S, sp.z + Math.sin(sp.ry) * L.rMarker);
      animGroup.add(bd);
    }
    markerGeo.dispose();
    beadGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.yarnY + L.rYarn, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, L.trayH * 0.5, L.rTray + 0.02 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_knitting_needles_set',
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
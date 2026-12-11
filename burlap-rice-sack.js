// Asset: burlap_rice_sack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi burlap rice sack with open grain mound or cinched rope top, wooden pallet, and scoop.
// Archetype: #11 interactive_prop | Rig: static_diorama | Align: bottom-only

export const meta = {
  id: 'burlap_rice_sack',
  name: 'Burlap Rice Sack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'resource_source', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['farm', 'market', 'rice', 'sack', 'grain', 'crafting', 'resource', 'burlap', 'southeast_asia'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the rice mound or cinched sack crown for stacking small props or lanterns',
    interior_socket: 'Center of the open grain rim for placing scoops, measuring cups, or harvest pickups',
    slot_1: 'Side deck anchor for pairing a small spice pouch, scale, or market sign'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_jute',
      options: ['natural_jute', 'royal_jasmine', 'harvest_spice']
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
      min: 0.78,
      max: 1.24,
      step: 0.02
    },
    sackState: {
      type: 'select',
      group: 'structure',
      default: 'open_cuff',
      options: ['open_cuff', 'tied_closed']
    },
    hasPalletAndSideBag: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Open Market Rice Sack',
      values: { colorway: 'natural_jute', accentColor: '', sackFullness: 1.0, sackState: 'open_cuff', hasPalletAndSideBag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tied Grain Bag',
      values: { colorway: 'harvest_spice', accentColor: '', sackFullness: 0.80, sackState: 'tied_closed', hasPalletAndSideBag: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Jasmine Harvest Sack',
      values: { colorway: 'royal_jasmine', accentColor: '', sackFullness: 1.22, sackState: 'open_cuff', hasPalletAndSideBag: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Market Lantern Sack',
      values: { colorway: 'royal_jasmine', accentColor: '#FF9E2C', sackFullness: 1.06, sackState: 'open_cuff', hasPalletAndSideBag: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sealed Mill Export Sack',
      values: { colorway: 'natural_jute', accentColor: '#C93B4B', sackFullness: 1.12, sackState: 'tied_closed', hasPalletAndSideBag: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_grain_scoop',
    'bamboo_rice_basket',
    'market_wooden_pallet',
    'woven_spice_pouch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeCurvedPatch,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_jute', 'royal_jasmine', 'harvest_spice'], 'natural_jute');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sackFullness = clamp(options.sackFullness, 0.78, 1.24, 1.0);
  const sackState = pick(options.sackState, ['open_cuff', 'tied_closed'], 'open_cuff');
  const hasPalletAndSideBag = options.hasPalletAndSideBag !== undefined ? Boolean(options.hasPalletAndSideBag) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, sackFullness, sackState, hasPalletAndSideBag, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    natural_jute:  { burlap: '#C8A474', patch: '#B58E5B', trim: '#8C4E32', rice: '#FFF6E5', rope: '#A6804E', wood: '#8F6038', woodDark: '#6A4424', brass: '#D4A24C', charm: '#FF9E2C' },
    royal_jasmine: { burlap: '#D8C094', patch: '#C4A876', trim: '#2E6F40', rice: '#FBF7EC', rope: '#B5905C', wood: '#9C6B3F', woodDark: '#704928', brass: '#E2B44F', charm: '#3FB950' },
    harvest_spice: { burlap: '#B88A58', patch: '#9E7245', trim: '#9E3434', rice: '#EEDAB8', rope: '#997243', wood: '#7D502D', woodDark: '#59361C', brass: '#D49A42', charm: '#FF5A36' }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_jute;
  const charmHex = resolveHex(accentColor, pal.charm);

  const S = scaleVal;
  const palletH = hasPalletAndSideBag ? 0.082 * S : 0;
  const palletW = 0.88 * S;
  const palletD = 0.72 * S;
  const deckY = palletH;
  const sackCenterX = hasPalletAndSideBag ? -0.10 * S : 0;
  const sackCenterZ = -0.02 * S;
  const rBelly = 0.255 * sackFullness * S;
  const depthRatio = 0.82;
  const rBellyZ = rBelly * depthRatio;
  const sackH = (sackState === 'open_cuff' ? 0.52 : 0.56) * (0.90 + 0.10 * sackFullness) * S;
  const rNeck = (sackState === 'open_cuff' ? 0.205 : 0.088) * sackFullness * S;
  const rMini = 0.115 * S;
  const miniTiltZ = -0.14;
  const miniX = sackCenterX + rBelly + rMini + 0.016 * S;
  const miniZ = sackCenterZ + 0.08 * S;
  const miniH = 0.25 * S;
  const L = strictLayout({
    S, palletH, palletW, palletD, deckY, sackCenterX, sackCenterZ,
    rBelly, depthRatio, rBellyZ, sackH, rNeck, rMini, miniTiltZ, miniX, miniZ, miniH
  });

  const matBurlap = makeMat('mat_sack_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'warm'
  });
  const matPatch = makeMat('mat_sack_patch', 'cloth_accent', {
    color: pal.patch, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matTrim = makeMat('mat_sack_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matRice = makeMat('mat_rice_grain', 'primary_surface', {
    color: pal.rice, roughness: 0.56, metalness: 0.02,
    microTexture: true, microKind: 'cork', aoMode: 'warm'
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'woven_basket'
  });
  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_pallet_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCharm = makeMat('mat_harvest_charm', 'emissive_core', {
    color: charmHex, roughness: 0.14, metalness: 0.18,
    emissive: charmHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: charmHex, dayEmissiveIntensity: 0.16,
    nightEmissive: charmHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_jute;
    const cHex = rHex(applied.accentColor, p.charm);
    if (matByName.mat_sack_burlap) matByName.mat_sack_burlap.color.set(p.burlap);
    if (matByName.mat_sack_patch) matByName.mat_sack_patch.color.set(p.patch);
    if (matByName.mat_sack_trim) matByName.mat_sack_trim.color.set(p.trim);
    if (matByName.mat_rice_grain) matByName.mat_rice_grain.color.set(p.rice);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_pallet_wood_dark) matByName.mat_pallet_wood_dark.color.set(p.woodDark);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_harvest_charm) {
      matByName.mat_harvest_charm.color.set(cHex);
      setDayEmissive(matByName.mat_harvest_charm, cHex, 0.16);
      setNightEmissive(matByName.mat_harvest_charm, cHex, 1.35);
    }
  });

  const evalSackR = (u) => {
    const belly = Math.sin(Math.pow(u, 0.72) * Math.PI);
    const slump = 1.0 + 0.14 * Math.sin((1 - u) * Math.PI);
    const baseR = L.rBelly * (0.72 + 0.30 * belly) * slump;
    if (sackState === 'open_cuff') {
      const topBlend = Math.max(0, (u - 0.65) / 0.35);
      return baseR * (1 - topBlend) + L.rNeck * topBlend;
    }
    const cinchBlend = Math.max(0, (u - 0.58) / 0.42);
    return baseR * (1 - cinchBlend * cinchBlend) + L.rNeck * (cinchBlend * cinchBlend);
  };

  if (hasPalletAndSideBag) {
    const palletGroup = markNamedPart(makeGroup('wooden_pallet'));
    animGroup.add(palletGroup);

    const beamH = 0.052 * S;
    const slatH = L.palletH - beamH;
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, beamH, L.palletD - 0.03 * S, 0.009 * S, 1, 2.4));
    for (const [bi, bx] of [[-L.palletW * 0.42], [0], [L.palletW * 0.42]].map((v, i) => [i + 1, v[0]])) {
      const beam = makeMesh(`pallet_stringer_${bi}`, beamGeo, matWoodDark);
      beam.position.set(bx, beamH * 0.5, 0);
      palletGroup.add(beam);
    }
    beamGeo.dispose();

    const slatW = L.palletW;
    const slatD = 0.112 * S;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, slatH, slatD, 0.008 * S, 1, 2.35));
    const nailGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const slatZs = [-0.285, -0.142, 0, 0.142, 0.285];
    for (let si = 0; si < slatZs.length; si++) {
      const sz = slatZs[si] * S;
      const slat = makeMesh(`pallet_slat_${si + 1}`, slatGeo, si % 2 === 0 ? matWood : matWoodDark);
      slat.position.set(0, beamH + slatH * 0.5, sz);
      slat.rotation.y = (rand() - 0.5) * 0.018;
      palletGroup.add(slat);
      if (si === 0 || si === slatZs.length - 1) {
        for (const sx of [-1, 1]) {
          const nail = makeMesh(`pallet_nail_${si + 1}_${sx > 0 ? 'l' : 'r'}`, nailGeo, matBrass);
          nail.position.set(sx * (L.palletW * 0.42), L.palletH + 0.0015 * S, sz);
          palletGroup.add(nail);
        }
      }
    }
    slatGeo.dispose();
    nailGeo.dispose();
  }

  const sackGroup = markNamedPart(makeGroup('main_rice_sack'));
  sackGroup.position.set(L.sackCenterX, L.deckY - (hasPalletAndSideBag ? 0.006 * S : 0), L.sackCenterZ);
  animGroup.add(sackGroup);

  const bodyPairs = [[0, 0]];
  const bodySteps = 14;
  for (let i = 0; i <= bodySteps; i++) {
    const u = i / bodySteps;
    const y = u * L.sackH;
    const r = i === 0 ? L.rBelly * 0.66 : evalSackR(u);
    bodyPairs.push([r, y]);
  }
  bodyPairs.push([0, L.sackH]);
  const sackBodyGeo = makeLatheProfile(bodyPairs, 26, [1.0, 1.0, L.depthRatio], 42);
  const sackBody = markNamedPart(makeMesh('rice_sack_body', sackBodyGeo, matBurlap));
  sackGroup.add(sackBody);
  sackBodyGeo.dispose();

  const earGeo = makeSmoothBlob(0.056 * S, {
    wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.85, seed: 11
  });
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`sack_corner_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matBurlap);
    ear.position.set(sx * (L.rBelly * 0.88), 0.052 * S, 0);
    ear.rotation.z = sx * -0.45;
    sackGroup.add(ear);

    const seamPts = [];
    for (let k = 0; k <= 8; k++) {
      const u = 0.08 + (k / 8) * 0.82;
      seamPts.push([sx * (evalSackR(u) + 0.004 * S), u * L.sackH, 0]);
    }
    const seamGeo = makeTaperedTube(seamPts, 0.009 * S, 12, 6, { profile: 'd_trim' });
    const seam = makeMesh(`sack_side_seam_${sx > 0 ? 'l' : 'r'}`, seamGeo, matTrim);
    sackGroup.add(seam);
    seamGeo.dispose();
  }
  earGeo.dispose();

  for (const [bIdx, uBand] of [[1, 0.30], [2, 0.64]]) {
    const rBand = evalSackR(uBand) + 0.006 * S;
    const bandPts = [];
    const segs = 24;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      bandPts.push([Math.cos(a) * rBand, uBand * L.sackH, Math.sin(a) * rBand * L.depthRatio]);
    }
    const bandGeo = makeTaperedTube(bandPts, 0.0085 * S, 24, 6, { closed: true, profile: 'strap', aspect: 1.6, normalHint: [0, 1, 0] });
    const band = makeMesh(`sack_stripe_band_${bIdx}`, bandGeo, matTrim);
    sackGroup.add(band);
    bandGeo.dispose();
  }

  const matStampDecal = makeCanvasDecal('mat_rice_stamp_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E3224';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#8C4E32';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#3B6E3A';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.38, 34, 16, -0.35, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.38, 34, 16, 0.35, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#6E3224';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RICE MILL', w * 0.5, h * 0.65, w - 68);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('GRADE A · 25KG', w * 0.5, h * 0.80, w - 68);
  }, { width: 256, height: 256, roughness: 0.85, metalness: 0.0, alphaTest: 0.25 });

  mountSurfaceDecal('sack_front_stamp', sackBody, matStampDecal, [L.rBelly * 0.92, L.sackH * 0.42], {
    face: '+z',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: sackGroup
  });

  const rearPatchY = L.sackH * 0.44;
  const rearPatchZ = -evalSackR(0.44) * L.depthRatio - 0.005 * S;
  const patchGeo = makeCurvedPatch(0.115 * S, 0.105 * S, 0.009 * S, -0.85, -0.45, { segX: 8, segY: 8, oval: 0.12 });
  const rearPatch = markNamedPart(makeMesh('sack_rear_patch', patchGeo, matPatch));
  rearPatch.position.set(0.03 * S, rearPatchY, rearPatchZ);
  rearPatch.rotation.y = Math.PI;
  rearPatch.rotation.z = 0.14;
  sackGroup.add(rearPatch);
  patchGeo.dispose();

  const stitchGeo = makeRoundedBox(0.022 * S, 0.0055 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  for (const [stIdx, sx, sy] of [[1, -0.048, 0.038], [2, 0.048, 0.038], [3, -0.048, -0.038], [4, 0.048, -0.038]]) {
    const stitch = makeMesh(`rear_patch_stitch_${stIdx}`, stitchGeo, matRope);
    stitch.position.set(0.03 * S + sx * S, rearPatchY + sy * S, rearPatchZ - 0.005 * S);
    stitch.rotation.z = sx * sy > 0 ? 0.65 : -0.65;
    sackGroup.add(stitch);
  }
  stitchGeo.dispose();

  let topStackY = L.deckY + L.sackH;

  if (sackState === 'open_cuff') {
    const rCuffOut = L.rNeck + 0.036 * S;
    const rCuffIn = L.rNeck - 0.028 * S;
    const cuffH = 0.088 * S;
    const cuffPairs = [
      [rCuffIn, -cuffH * 0.35],
      [rCuffIn, cuffH * 0.38],
      [L.rNeck, cuffH * 0.54],
      [rCuffOut, cuffH * 0.36],
      [rCuffOut + 0.008 * S, 0],
      [rCuffOut - 0.004 * S, -cuffH * 0.50],
      [L.rNeck + 0.006 * S, -cuffH * 0.52],
      [rCuffIn, -cuffH * 0.35]
    ];
    const cuffGeo = makeLatheProfile(cuffPairs, 26, [1.0, 1.0, L.depthRatio], 36);
    const cuffMesh = markNamedPart(makeMesh('sack_rolled_cuff', cuffGeo, matPatch));
    cuffMesh.position.set(0, L.sackH - 0.014 * S, 0);
    sackGroup.add(cuffMesh);
    cuffGeo.dispose();

    const riceMoundGeo = makeSmoothBlob(rCuffIn * 0.96, {
      wSeg: 16, hSeg: 12, amp: 0.055, freq: 5.5, scaleX: 1.0, scaleY: 0.62, scaleZ: L.depthRatio, seed: 23
    });
    const riceMound = markNamedPart(makeMesh('rice_grain_mound', riceMoundGeo, matRice));
    riceMound.position.set(0, L.sackH + 0.012 * S, 0);
    sackGroup.add(riceMound);
    riceMoundGeo.dispose();

    topStackY = L.deckY + L.sackH + rCuffIn * 0.58;

    const clusterGeo = makeSmoothBlob(0.022 * S, {
      wSeg: 8, hSeg: 6, amp: 0.10, freq: 4.0, scaleX: 1.3, scaleY: 0.58, scaleZ: 1.1, seed: 31
    });
    const moundClumps = [
      [-0.065, 0.048, 0.032], [0.058, 0.044, -0.025], [-0.015, 0.064, -0.042], [0.028, 0.058, 0.048]
    ];
    for (let ci = 0; ci < moundClumps.length; ci++) {
      const [cx, cy, cz] = moundClumps[ci];
      const clump = makeMesh(`rice_mound_clump_${ci + 1}`, clusterGeo, matRice);
      clump.position.set(cx * S, L.sackH + cy * S, cz * S);
      clump.rotation.y = rand() * Math.PI * 2;
      sackGroup.add(clump);
    }
    if (hasPalletAndSideBag) {
      const spill = makeMesh('rice_pallet_spill', clusterGeo, matRice);
      spill.position.set(0.11 * S, 0.014 * S, L.rBellyZ + 0.065 * S);
      spill.scale.set(1.35, 0.55, 1.2);
      sackGroup.add(spill);
    }
    clusterGeo.dispose();

    const scoopGroup = markNamedPart(makeGroup('wooden_rice_scoop'));
    scoopGroup.position.set(0.055 * S, L.sackH + 0.052 * S, 0.022 * S);
    scoopGroup.rotation.set(0.28, -0.55, -0.48);
    sackGroup.add(scoopGroup);

    const scoopBowlGeo = makeRecessedPanel(0.088 * S, 0.052 * S, 0.118 * S, 0.012 * S, 0.036 * S, 0.008 * S, { upAxis: '+y' });
    const scoopBowl = makeMesh('scoop_bowl', scoopBowlGeo, matWood);
    scoopGroup.add(scoopBowl);
    scoopBowlGeo.dispose();

    const scoopRiceGeo = makeSmoothBlob(0.034 * S, {
      wSeg: 8, hSeg: 6, amp: 0.07, freq: 4.0, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.25, seed: 41
    });
    const scoopRice = makeMesh('scoop_rice_fill', scoopRiceGeo, matRice);
    scoopRice.position.set(0, 0.012 * S, 0.006 * S);
    scoopGroup.add(scoopRice);
    scoopRiceGeo.dispose();

    const ferruleGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.013 * S, 0.018 * S], [0, 0.018 * S]], 12);
    const ferrule = makeMesh('scoop_ferrule', ferruleGeo, matBrass);
    ferrule.rotation.x = -Math.PI * 0.5;
    ferrule.position.set(0, 0.006 * S, -0.058 * S);
    scoopGroup.add(ferrule);
    ferruleGeo.dispose();

    const handleGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0], [0.011 * S, 0.045 * S], [0.015 * S, 0.095 * S], [0.013 * S, 0.125 * S], [0, 0.132 * S]
    ], 12);
    const handle = makeMesh('scoop_handle', handleGeo, matWoodDark);
    handle.rotation.x = -Math.PI * 0.5;
    handle.position.set(0, 0.006 * S, -0.072 * S);
    scoopGroup.add(handle);
    handleGeo.dispose();

    const charmX = -L.rNeck * 0.72;
    const charmZ = L.rNeck * L.depthRatio * 0.78 + 0.024 * S;
    const charmCordGeo = makeTaperedTube([
      [charmX, L.sackH + 0.01 * S, charmZ - 0.016 * S],
      [charmX - 0.012 * S, L.sackH - 0.038 * S, charmZ + 0.012 * S],
      [charmX - 0.010 * S, L.sackH - 0.092 * S, charmZ + 0.016 * S]
    ], 0.0045 * S, 10, 6);
    const charmCord = makeMesh('cuff_charm_cord', charmCordGeo, matRope);
    sackGroup.add(charmCord);
    charmCordGeo.dispose();

    const charmCapGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.020 * S, 0.014 * S], [0, 0.020 * S]], 12);
    const charmCap = makeMesh('harvest_charm_cap', charmCapGeo, matBrass);
    charmCap.position.set(charmX - 0.010 * S, L.sackH - 0.098 * S, charmZ + 0.016 * S);
    sackGroup.add(charmCap);
    charmCapGeo.dispose();

    const charmGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    const charmGem = markNamedPart(makeMesh('harvest_charm_gem', charmGemGeo, matCharm, false));
    charmGem.position.set(charmX - 0.010 * S, L.sackH - 0.114 * S, charmZ + 0.016 * S);
    sackGroup.add(charmGem);
    charmGemGeo.dispose();
  } else {
    const frillH = 0.135 * S;
    const frillPairs = [
      [0, -0.01 * S],
      [L.rNeck * 0.96, 0],
      [L.rNeck * 1.18, frillH * 0.42],
      [L.rNeck * 1.56, frillH * 0.92],
      [L.rNeck * 1.40, frillH],
      [L.rNeck * 0.85, frillH * 0.72],
      [L.rNeck * 0.35, frillH * 0.48],
      [0, frillH * 0.44]
    ];
    const frillGeo = makeLatheProfile(frillPairs, 20, [1.0, 1.0, 0.86], 34);
    const frillMesh = markNamedPart(makeMesh('sack_cinched_frill', frillGeo, matPatch));
    frillMesh.position.set(0, L.sackH - 0.012 * S, 0);
    sackGroup.add(frillMesh);
    frillGeo.dispose();

    topStackY = L.deckY + L.sackH + frillH * 0.94;

    for (let rIdx = 0; rIdx < 3; rIdx++) {
      const yLoop = L.sackH - 0.026 * S + rIdx * 0.016 * S;
      const rLoop = L.rNeck + 0.014 * S + (rIdx === 1 ? 0.004 * S : 0);
      const loopPts = [];
      for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        loopPts.push([Math.cos(a) * rLoop, yLoop, Math.sin(a) * rLoop * 0.86]);
      }
      const loopGeo = makeTaperedTube(loopPts, 0.0095 * S, 20, 7, { closed: true });
      const loopMesh = makeMesh(`cinch_rope_wrap_${rIdx + 1}`, loopGeo, matRope);
      sackGroup.add(loopMesh);
      loopGeo.dispose();
    }

    const knotPos = [0.025 * S, L.sackH - 0.010 * S, (L.rNeck + 0.018 * S) * 0.86];
    const knotGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 1.25, scaleY: 0.95, scaleZ: 0.95, seed: 53 });
    const knot = markNamedPart(makeMesh('cinch_rope_knot', knotGeo, matRope));
    knot.position.set(knotPos[0], knotPos[1], knotPos[2]);
    sackGroup.add(knot);
    knotGeo.dispose();

    const tail1Geo = makeTaperedTube([
      knotPos,
      [knotPos[0] + 0.042 * S, knotPos[1] - 0.065 * S, knotPos[2] + 0.038 * S],
      [knotPos[0] + 0.065 * S, knotPos[1] - 0.145 * S, knotPos[2] + 0.055 * S]
    ], [0.009 * S, 0.008 * S, 0.006 * S], 12, 6);
    const tail1 = makeMesh('cinch_rope_tail_l', tail1Geo, matRope);
    sackGroup.add(tail1);
    tail1Geo.dispose();

    const tail2Geo = makeTaperedTube([
      knotPos,
      [knotPos[0] - 0.036 * S, knotPos[1] - 0.072 * S, knotPos[2] + 0.042 * S],
      [knotPos[0] - 0.048 * S, knotPos[1] - 0.132 * S, knotPos[2] + 0.062 * S]
    ], [0.009 * S, 0.008 * S, 0.006 * S], 12, 6);
    const tail2 = makeMesh('cinch_rope_tail_r', tail2Geo, matRope);
    sackGroup.add(tail2);
    tail2Geo.dispose();

    const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.032 * S, 0.042 * S], [0.032 * S, 0.042 * S], [0.038 * S, -0.032 * S], [0, -0.052 * S], [-0.038 * S, -0.032 * S]
    ], 0.011 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const tagMesh = markNamedPart(makeMesh('mill_price_tag', tagGeo, matWood));
    tagMesh.position.set(knotPos[0] - 0.052 * S, knotPos[1] - 0.155 * S, knotPos[2] + 0.068 * S);
    tagMesh.rotation.set(-0.22, -0.18, 0.16);
    sackGroup.add(tagMesh);
    tagGeo.dispose();

    const grommetGeo = new THREE.TorusGeometry(0.008 * S, 0.0028 * S, 6, 12);
    const grommet = makeMesh('price_tag_grommet', grommetGeo, matBrass);
    grommet.position.set(0, 0.028 * S, 0.005 * S);
    tagMesh.add(grommet);
    grommetGeo.dispose();

    const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
    const seal = markNamedPart(makeMesh('harvest_wax_seal', sealGeo, matCharm, false));
    seal.position.set(0, -0.014 * S, 0.011 * S);
    seal.scale.set(1.0, 1.0, 0.55);
    tagMesh.add(seal);
    sealGeo.dispose();
  }

  if (hasPalletAndSideBag) {
    const miniLiftY = L.rMini * Math.sin(Math.abs(L.miniTiltZ));
    const miniGroup = markNamedPart(makeGroup('side_grain_pouch'));
    miniGroup.position.set(L.miniX, L.deckY + miniLiftY - 0.004 * S, L.miniZ);
    miniGroup.rotation.set(0.06, -0.35, L.miniTiltZ);
    animGroup.add(miniGroup);

    const miniPairs = [
      [0, 0], [L.rMini * 0.76, 0], [L.rMini * 1.04, L.miniH * 0.34],
      [L.rMini * 0.92, L.miniH * 0.66], [L.rMini * 0.42, L.miniH * 0.86],
      [L.rMini * 0.64, L.miniH * 1.06], [L.rMini * 0.48, L.miniH * 1.08], [0, L.miniH * 0.92]
    ];
    const miniBodyGeo = makeLatheProfile(miniPairs, 18, [1.0, 1.0, 0.90], 38);
    const miniBody = makeMesh('side_pouch_body', miniBodyGeo, matPatch);
    miniGroup.add(miniBody);
    miniBodyGeo.dispose();

    const miniRopePts = [];
    const rMiniNeck = L.rMini * 0.46;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      miniRopePts.push([Math.cos(a) * rMiniNeck, L.miniH * 0.85, Math.sin(a) * rMiniNeck * 0.90]);
    }
    const miniRopeGeo = makeTaperedTube(miniRopePts, 0.0065 * S, 16, 6, { closed: true });
    const miniRope = makeMesh('side_pouch_rope', miniRopeGeo, matRope);
    miniGroup.add(miniRope);
    miniRopeGeo.dispose();

    const miniStudGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const miniStud = makeMesh('side_pouch_clasp', miniStudGeo, matBrass);
    miniStud.position.set(0, L.miniH * 0.85, rMiniNeck * 0.92 + 0.005 * S);
    miniGroup.add(miniStud);
    miniStudGeo.dispose();
  }

  addSocket('top_stack', animGroup, [L.sackCenterX, topStackY, L.sackCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [L.sackCenterX, L.deckY + L.sackH + 0.02 * S, L.sackCenterZ], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.sackCenterX + L.rBelly + 0.12 * S, L.deckY, L.sackCenterZ - 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_rice_sack_prop',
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
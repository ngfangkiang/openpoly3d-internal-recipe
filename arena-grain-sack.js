// Asset: arena_grain_sack | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Primary: Plump lathe-sculpted burlap grain sacks + corner ears | Secondary: Timber dunnage pallet, spilled grain mound & scoop
// Tertiary: Twisted hemp rope lashings, stitched rear patch, brass arena ration seal & stenciled crest decal

export const meta = {
  id: 'arena_grain_sack',
  name: 'Arena Grain Sack',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_cover', 'supply_prop', 'customizable_colorway'],
  sceneTags: ['arena', 'gladiator', 'grain', 'sack', 'burlap', 'supply', 'debris', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of hero grain sack for stacking small rations, lanterns, or props',
    interior_socket: 'Open neck cavity of hero sack for grain FX or hidden loot drops',
    slot_1: 'Front-right ground/pallet slot for scoops, spilled supplies, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arena_burlap',
      options: ['arena_burlap', 'imperial_crimson', 'siege_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sackCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasPallet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGrainSpill: {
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
      label: 'Arena Ration Duo',
      values: { colorway: 'arena_burlap', accentColor: '', sackCount: 2, hasPallet: true, hasGrainSpill: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Field Sack',
      values: { colorway: 'arena_burlap', accentColor: '', sackCount: 1, hasPallet: false, hasGrainSpill: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Imperial Supply Stack',
      values: { colorway: 'imperial_crimson', accentColor: '', sackCount: 3, hasPallet: true, hasGrainSpill: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Ration',
      values: { colorway: 'siege_charcoal', accentColor: '#FF9E2C', sackCount: 2, hasPallet: true, hasGrainSpill: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Loose Spilled Trio',
      values: { colorway: 'imperial_crimson', accentColor: '#00E5FF', sackCount: 3, hasPallet: false, hasGrainSpill: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'arena_water_barrel',
    'arena_timber_barricade',
    'gladiator_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeCurvedPatch, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arena_burlap', 'imperial_crimson', 'siege_charcoal'], 'arena_burlap');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sackCount = clampInt(options.sackCount, 1, 3, 2);
  const hasPallet = options.hasPallet !== undefined ? Boolean(options.hasPallet) : true;
  const hasGrainSpill = options.hasGrainSpill !== undefined ? Boolean(options.hasGrainSpill) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, sackCount, hasPallet, hasGrainSpill, nightMode, scale: scaleVal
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
    arena_burlap:     { burlap: '#C69F6D', burlapAlt: '#B38956', patch: '#9A7247', rope: '#D9BC8C', wood: '#8B5E38', woodDark: '#674325', grain: '#E8BC52', brass: '#D4A24C', iron: '#3E4550', seal: '#C93B4B', glow: '#FF9E2C', crest: '#5C381E' },
    imperial_crimson: { burlap: '#B89062', burlapAlt: '#A33E44', patch: '#7D3036', rope: '#E2C692', wood: '#7E5030', woodDark: '#5A361E', grain: '#F0C454', brass: '#E2B454', iron: '#383E48', seal: '#B22A3A', glow: '#FF9E2C', crest: '#7A1F28' },
    siege_charcoal:   { burlap: '#8D8173', burlapAlt: '#6F665B', patch: '#575049', rope: '#B5A184', wood: '#66503D', woodDark: '#47372A', grain: '#DDBA56', brass: '#C49A4A', iron: '#323842', seal: '#9E3844', glow: '#00E5FF', crest: '#2F2B28' }
  };
  const pal = PALETTES[colorway] || PALETTES.arena_burlap;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const stringerH = 0.042 * S;
  const plankH = 0.028 * S;
  const palletH = stringerH + plankH - 0.004 * S;
  const palletW = (sackCount >= 2 ? 1.16 : 0.78) * S;
  const palletD = (sackCount >= 2 ? 0.86 : 0.74) * S;
  const baseY = hasPallet ? palletH : 0;
  const mainX = sackCount >= 2 ? -0.19 * S : 0;
  const mainZ = sackCount >= 2 ? -0.05 * S : 0;
  const rMain = 0.27 * S;
  const mainH = 0.68 * S;
  const neckY = 0.54 * S;
  const rNeck = 0.112 * S;
  const rSide = 0.215 * S;
  const sideLen = 0.56 * S;
  const sideX = mainX + 0.44 * S;
  const sideZ = mainZ + 0.07 * S;
  const rRope = 0.015 * S;
  const spillX = mainX + 0.20 * S;
  const spillZ = mainZ + rMain + 0.18 * S;

  const L = strictLayout({
    S, sackCount, hasPallet, hasGrainSpill,
    stringerH, plankH, palletH, palletW, palletD, baseY,
    mainX, mainZ, rMain, mainH, neckY, rNeck,
    rSide, sideLen, sideX, sideZ, rRope, spillX, spillZ
  });

  const matBurlap = makeMat('mat_sack_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matBurlapAlt = makeMat('mat_sack_burlap_alt', 'cloth_accent', {
    color: pal.burlapAlt, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matPatch = makeMat('mat_sack_patch', 'secondary_trim', {
    color: pal.patch, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matRope = makeMat('mat_sack_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.84, metalness: 0.02,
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
  const matGrain = makeMat('mat_golden_grain', 'primary_surface', {
    color: pal.grain, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'cork'
  });
  const matBrass = makeMat('mat_ration_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_pallet_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSealWax = makeMat('mat_ration_wax', 'secondary_trim', {
    color: pal.seal, roughness: 0.42, metalness: 0.05
  });
  const matSealGem = makeMat('mat_ration_gem', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matStencilDecal = makeCanvasDecal('mat_arena_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.crest;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(34, 34, w - 68, h - 68);
    ctx2d.fillStyle = pal.crest;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 52);
    ctx2d.lineTo(w * 0.68, h * 0.46);
    ctx2d.lineTo(w * 0.5, h * 0.64);
    ctx2d.lineTo(w * 0.32, h * 0.46);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8BC52';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 66);
    ctx2d.lineTo(w * 0.5, h * 0.58);
    ctx2d.stroke();
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = pal.crest;
    ctx2d.fillText('ARENA IV', w * 0.5, h * 0.78, w - 88);
  }, { width: 256, height: 256, roughness: 0.88, metalness: 0.02, transparent: true, alphaTest: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arena_burlap;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sack_burlap) matByName.mat_sack_burlap.color.set(p.burlap);
    if (matByName.mat_sack_burlap_alt) matByName.mat_sack_burlap_alt.color.set(p.burlapAlt);
    if (matByName.mat_sack_patch) matByName.mat_sack_patch.color.set(p.patch);
    if (matByName.mat_sack_rope) matByName.mat_sack_rope.color.set(p.rope);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_pallet_wood_dark) matByName.mat_pallet_wood_dark.color.set(p.woodDark);
    if (matByName.mat_golden_grain) matByName.mat_golden_grain.color.set(p.grain);
    if (matByName.mat_ration_brass) matByName.mat_ration_brass.color.set(p.brass);
    if (matByName.mat_pallet_iron) matByName.mat_pallet_iron.color.set(p.iron);
    if (matByName.mat_ration_wax) matByName.mat_ration_wax.color.set(p.seal);
    if (matByName.mat_ration_gem) {
      matByName.mat_ration_gem.color.set(gHex);
      setDayEmissive(matByName.mat_ration_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_ration_gem, gHex, 1.45);
    }
  });

  if (L.hasPallet) {
    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.stringerH, L.palletD * 0.90, 0.008 * S, 2, 2.5));
    for (const [si, sx] of [-L.palletW * 0.34, L.palletW * 0.34].entries()) {
      const st = makeMesh(`pallet_stringer_${si + 1}`, stringerGeo, matWoodDark);
      st.position.set(sx, L.stringerH * 0.5, 0);
      animGroup.add(st);
    }
    stringerGeo.dispose();

    const plankD = L.palletD * 0.195;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palletW, L.plankH, plankD, 0.007 * S, 2, 2.4));
    const nailGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.008 * S, 6);
    const plankYs = L.stringerH + L.plankH * 0.5 - 0.004 * S;
    for (let pi = 0; pi < 4; pi++) {
      const pz = (-0.36 + pi * 0.24) * L.palletD;
      const plank = makeMesh(`pallet_plank_${pi + 1}`, plankGeo, pi % 2 === 0 ? matWood : matWoodDark);
      plank.position.set(0, plankYs, pz);
      plank.rotation.y = (rand() - 0.5) * 0.024;
      animGroup.add(plank);
      for (const [ni, nx] of [-L.palletW * 0.34, L.palletW * 0.34].entries()) {
        const nail = makeMesh(`pallet_nail_${pi + 1}_${ni + 1}`, nailGeo, matIron);
        nail.position.set(nx, L.palletH + 0.002 * S, pz);
        animGroup.add(nail);
      }
    }
    plankGeo.dispose();
    nailGeo.dispose();
  }

  const mainSackY = L.hasPallet ? L.baseY - 0.004 * S : 0;
  const mainBodyGeo = makeLatheProfile([
    [0, 0],
    [L.rMain * 0.74, 0.010 * S],
    [L.rMain * 0.97, 0.068 * S],
    [L.rMain * 1.06, 0.165 * S],
    [L.rMain * 1.01, 0.295 * S],
    [L.rMain * 0.87, 0.415 * S],
    [L.rMain * 0.64, 0.495 * S],
    [L.rNeck, L.neckY],
    [L.rNeck * 1.10, L.mainH * 0.89],
    [L.rNeck * 0.92, L.mainH * 0.97],
    [0, L.mainH * 0.93]
  ], 24, [1.08, 1.0, 0.92]);
  const mainSackMesh = markNamedPart(makeMesh('sack_main_body', mainBodyGeo, matBurlap));
  mainSackMesh.position.set(L.mainX, mainSackY, L.mainZ);
  animGroup.add(mainSackMesh);
  mainBodyGeo.dispose();

  const frillGeo = makeLatheProfile([
    [0, L.neckY + 0.004 * S],
    [L.rNeck * 0.92, L.neckY + 0.012 * S],
    [L.rNeck * 1.38, L.mainH * 0.93],
    [L.rNeck * 1.54, L.mainH + 0.025 * S],
    [L.rNeck * 1.34, L.mainH + 0.036 * S],
    [L.rNeck * 1.04, L.mainH * 0.96],
    [0, L.mainH * 0.91]
  ], 20, [1.08, 1.0, 0.94]);
  const frillMesh = markNamedPart(makeMesh('sack_mouth_frill', frillGeo, matBurlap));
  frillMesh.position.set(L.mainX, mainSackY, L.mainZ);
  animGroup.add(frillMesh);
  frillGeo.dispose();

  const innerGrainGeo = makeSmoothBlob(L.rNeck * 1.02, {
    wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.6, scaleX: 1.04, scaleY: 0.54, scaleZ: 0.94, seed: 19
  });
  const innerGrain = markNamedPart(makeMesh('sack_inner_grain', innerGrainGeo, matGrain));
  innerGrain.position.set(L.mainX, mainSackY + L.mainH * 0.95, L.mainZ);
  animGroup.add(innerGrain);
  innerGrainGeo.dispose();

  const earGeo = makeSmoothBlob(0.068 * S, {
    wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.8, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.95, seed: 5
  });
  for (const [ei, ex, ez, rotY] of [
    [1, -L.rMain * 0.88, L.rMain * 0.56, 0.55],
    [2, L.rMain * 0.88, L.rMain * 0.56, -0.55],
    [3, -L.rMain * 0.84, -L.rMain * 0.58, -0.45],
    [4, L.rMain * 0.84, -L.rMain * 0.58, 0.45]
  ]) {
    const ear = makeMesh(`sack_ear_${ei}`, earGeo, matBurlap);
    ear.position.set(L.mainX + ex, mainSackY + 0.056 * S, L.mainZ + ez);
    ear.rotation.set(0.18, rotY, ex > 0 ? -0.25 : 0.25);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const ropeRingPts = [];
  for (let ri = 0; ri < 18; ri++) {
    const a = (ri / 18) * Math.PI * 2;
    ropeRingPts.push([
      Math.cos(a) * (L.rNeck * 1.08 + L.rRope * 0.55),
      0,
      Math.sin(a) * (L.rNeck * 0.92 + L.rRope * 0.55)
    ]);
  }
  const ropeRingGeo = makeTaperedTube(ropeRingPts, L.rRope, 22, 8, { closed: true, profile: 'round' });
  for (const [ci, dy] of [-L.rRope * 0.65, L.rRope * 0.65].entries()) {
    const cinch = markNamedPart(makeMesh(`sack_rope_cinch_${ci + 1}`, ropeRingGeo, matRope));
    cinch.position.set(L.mainX, mainSackY + L.neckY + dy, L.mainZ);
    animGroup.add(cinch);
  }
  ropeRingGeo.dispose();

  const knotGeo = makeSmoothBlob(L.rRope * 1.75, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.2, scaleY: 0.95, scaleZ: 0.95, seed: 11 });
  const knotMesh = markNamedPart(makeMesh('sack_rope_knot', knotGeo, matRope));
  knotMesh.position.set(L.mainX - 0.02 * S, mainSackY + L.neckY, L.mainZ + L.rNeck * 0.98 + L.rRope * 0.45);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  const tailLGeo = makeTaperedTube([
    [0, 0, 0],
    [-0.032 * S, -0.055 * S, 0.038 * S],
    [-0.058 * S, -0.118 * S, 0.055 * S],
    [-0.068 * S, -0.172 * S, 0.064 * S]
  ], [L.rRope * 0.92, L.rRope * 0.84, L.rRope * 0.78, L.rRope * 0.62], 10, 6);
  const tailL = makeMesh('sack_rope_tail_l', tailLGeo, matRope);
  tailL.position.set(L.mainX - 0.02 * S, mainSackY + L.neckY - 0.005 * S, L.mainZ + L.rNeck * 0.98 + L.rRope * 0.35);
  animGroup.add(tailL);
  tailLGeo.dispose();

  const tailRGeo = makeTaperedTube([
    [0, 0, 0],
    [0.028 * S, -0.048 * S, 0.036 * S],
    [0.052 * S, -0.105 * S, 0.050 * S],
    [0.048 * S, -0.148 * S, 0.056 * S]
  ], [L.rRope * 0.90, L.rRope * 0.80, L.rRope * 0.72, L.rRope * 0.58], 10, 6);
  const tailR = makeMesh('sack_rope_tail_r', tailRGeo, matRope);
  tailR.position.set(L.mainX - 0.01 * S, mainSackY + L.neckY - 0.005 * S, L.mainZ + L.rNeck * 0.98 + L.rRope * 0.35);
  animGroup.add(tailR);
  tailRGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, 0, 0],
    [-0.042 * S, -0.048 * S, 0.036 * S],
    [-0.062 * S, -0.095 * S, 0.058 * S]
  ], L.rRope * 0.42, 8, 6);
  const sealCord = makeMesh('ration_seal_cord', cordGeo, matRope);
  sealCord.position.set(L.mainX - 0.045 * S, mainSackY + L.neckY - 0.006 * S, L.mainZ + L.rNeck * 0.90);
  animGroup.add(sealCord);
  cordGeo.dispose();

  const tagPts = [
    [-0.034 * S, 0.046 * S],
    [0.034 * S, 0.046 * S],
    [0.042 * S, -0.022 * S],
    [0, -0.058 * S],
    [-0.042 * S, -0.022 * S]
  ];
  const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tagPts, 0.014 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const sealTag = markNamedPart(makeMesh('ration_seal_plate', tagGeo, matBrass));
  sealTag.position.set(L.mainX - 0.108 * S, mainSackY + L.neckY - 0.132 * S, L.mainZ + L.rMain * 0.76);
  sealTag.rotation.set(-0.22, -0.34, 0.08);
  animGroup.add(sealTag);
  tagGeo.dispose();

  const waxGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0.002 * S],
    [0.024 * S, 0.009 * S],
    [0.017 * S, 0.013 * S],
    [0, 0.011 * S]
  ], 12);
  const waxMesh = makeMesh('ration_seal_wax', waxGeo, matSealWax);
  waxMesh.rotation.x = Math.PI / 2;
  waxMesh.position.set(0, -0.006 * S, 0.006 * S);
  sealTag.add(waxMesh);
  waxGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  const gemMesh = markNamedPart(makeMesh('ration_seal_gem', gemGeo, matSealGem, false));
  gemMesh.position.set(0, -0.006 * S, 0.018 * S);
  sealTag.add(gemMesh);
  gemGeo.dispose();

  const patchGeo = makeCurvedPatch(0.16 * S, 0.14 * S, 0.012 * S, 1.55 / S, 0.45 / S, { segX: 8, segY: 8, oval: 0.18 });
  const patchMesh = markNamedPart(makeMesh('sack_patch_back', patchGeo, matPatch));
  patchMesh.position.set(L.mainX + 0.03 * S, mainSackY + 0.25 * S, L.mainZ - L.rMain * 0.92);
  patchMesh.rotation.set(0.08, Math.PI + 0.12, 0.06);
  animGroup.add(patchMesh);
  patchGeo.dispose();

  const stitchGeo = makeRoundedBox(0.026 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  for (const [si, sx, sy, rz] of [
    [1, -0.064 * S, 0.048 * S, 0.45],
    [2, 0.064 * S, 0.046 * S, -0.45],
    [3, -0.062 * S, -0.046 * S, -0.45],
    [4, 0.062 * S, -0.048 * S, 0.45]
  ]) {
    const st = makeMesh(`sack_patch_stitch_${si}`, stitchGeo, matRope);
    st.position.set(sx, sy, 0.008 * S);
    st.rotation.z = rz;
    patchMesh.add(st);
  }
  stitchGeo.dispose();

  mountSurfaceDecal('sack_front_stencil', mainSackMesh, matStencilDecal, [0.24 * S, 0.24 * S], {
    face: '+z',
    offsetUV: [0.015 * S, -0.085 * S],
    surfaceOffset: 0.0055 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (L.sackCount >= 2) {
    const sideSackGeo = makeLatheProfile([
      [0, -L.sideLen * 0.5],
      [L.rSide * 0.62, -L.sideLen * 0.46],
      [L.rSide * 0.96, -L.sideLen * 0.28],
      [L.rSide * 1.04, 0],
      [L.rSide * 0.92, L.sideLen * 0.26],
      [L.rSide * 0.52, L.sideLen * 0.40],
      [L.rSide * 0.34, L.sideLen * 0.45],
      [L.rSide * 0.48, L.sideLen * 0.52],
      [0, L.sideLen * 0.50]
    ], 20, [1.0, 1.0, 0.82]);
    const sideSack = markNamedPart(makeMesh('sack_side_body', sideSackGeo, matBurlapAlt));
    const sideCenterY = L.baseY + L.rSide * 0.80;
    sideSack.position.set(L.sideX, sideCenterY, L.sideZ);
    sideSack.rotation.set(Math.PI / 2, 0.34, 0.16);
    animGroup.add(sideSack);

    const sideRopePts = [];
    for (let ri = 0; ri < 14; ri++) {
      const a = (ri / 14) * Math.PI * 2;
      sideRopePts.push([
        Math.cos(a) * (L.rSide * 0.38),
        L.sideLen * 0.44,
        Math.sin(a) * (L.rSide * 0.32)
      ]);
    }
    const sideRopeGeo = makeTaperedTube(sideRopePts, L.rRope * 0.85, 16, 6, { closed: true, profile: 'round' });
    const sideRope = makeMesh('sack_side_rope', sideRopeGeo, matRope);
    sideSack.add(sideRope);
    sideRopeGeo.dispose();

    const sideEarGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 3.0, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.88, seed: 23 });
    for (const [sei, sx] of [-L.rSide * 0.65, L.rSide * 0.65].entries()) {
      const sEar = makeMesh(`sack_side_ear_${sei + 1}`, sideEarGeo, matBurlapAlt);
      sEar.position.set(sx, -L.sideLen * 0.44, 0);
      sideSack.add(sEar);
    }
    sideEarGeo.dispose();

    if (L.sackCount >= 3) {
      const topSack = markNamedPart(makeMesh('sack_top_body', sideSackGeo, matBurlap));
      topSack.position.set(L.mainX + 0.31 * S, L.baseY + L.rSide * 1.54, L.mainZ - 0.12 * S);
      topSack.rotation.set(Math.PI / 2 - 0.08, -0.48, -0.18);
      animGroup.add(topSack);

      const strapPts = [];
      for (let bi = 0; bi < 16; bi++) {
        const a = (bi / 16) * Math.PI * 2;
        strapPts.push([
          Math.cos(a) * (L.rSide * 1.05),
          0,
          Math.sin(a) * (L.rSide * 0.86)
        ]);
      }
      const strapGeo = makeTaperedTube(strapPts, L.rRope * 0.88, 18, 6, { closed: true, profile: 'strap', aspect: 0.45 });
      const topStrap = makeMesh('sack_top_strap', strapGeo, matRope);
      topSack.add(topStrap);
      strapGeo.dispose();
    }
    sideSackGeo.dispose();
  }

  if (L.hasGrainSpill) {
    const moundGeo = makeLatheProfile([
      [0, 0],
      [0.24 * S, 0.004 * S],
      [0.19 * S, 0.032 * S],
      [0.12 * S, 0.068 * S],
      [0.05 * S, 0.088 * S],
      [0, 0.092 * S]
    ], 18, [1.18, 1.0, 0.88]);
    const moundMesh = markNamedPart(makeMesh('grain_spill_mound', moundGeo, matGrain));
    moundMesh.position.set(L.spillX, 0, L.spillZ);
    animGroup.add(moundMesh);
    moundGeo.dispose();

    const scatterGeo = makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 3.5, scaleX: 1.4, scaleY: 0.32, scaleZ: 1.1, seed: 31 });
    for (const [gi, gx, gz] of [
      [1, -0.18 * S, 0.08 * S],
      [2, 0.19 * S, 0.05 * S],
      [3, 0.04 * S, 0.16 * S]
    ]) {
      const sc = makeMesh(`grain_spill_patch_${gi}`, scatterGeo, matGrain);
      sc.position.set(L.spillX + gx, 0.010 * S, L.spillZ + gz);
      animGroup.add(sc);
    }
    scatterGeo.dispose();

    const scoopBowlGeo = makeLatheProfile([
      [0, 0],
      [0.044 * S, 0.008 * S],
      [0.054 * S, 0.048 * S],
      [0.048 * S, 0.105 * S],
      [0.036 * S, 0.122 * S],
      [0, 0.112 * S]
    ], 14, [1.0, 1.0, 0.72]);
    const scoopBowl = markNamedPart(makeMesh('grain_scoop_bowl', scoopBowlGeo, matWood));
    scoopBowl.position.set(L.spillX + 0.05 * S, 0.068 * S, L.spillZ - 0.01 * S);
    scoopBowl.rotation.set(1.18, 0.45, -0.22);
    animGroup.add(scoopBowl);
    scoopBowlGeo.dispose();

    const handleGeo = makeTaperedTube([
      [0, 0, 0],
      [0, -0.065 * S, 0],
      [0, -0.125 * S, 0.006 * S]
    ], [0.016 * S, 0.014 * S, 0.018 * S], 8, 8);
    const scoopHandle = makeMesh('grain_scoop_handle', handleGeo, matWoodDark);
    scoopHandle.position.set(0, 0.008 * S, 0);
    scoopBowl.add(scoopHandle);
    handleGeo.dispose();

    for (let wi = 0; wi < 3; wi++) {
      const ang = -0.35 + wi * 0.34;
      const stalkGeo = makeTaperedTube([
        [0, 0, 0],
        [Math.sin(ang) * 0.05 * S, 0.11 * S, 0.02 * S],
        [Math.sin(ang) * 0.11 * S, 0.21 * S, 0.05 * S]
      ], [0.007 * S, 0.006 * S, 0.014 * S], 8, 6);
      const stalk = makeMesh(`wheat_stalk_${wi + 1}`, stalkGeo, matGrain);
      stalk.position.set(L.spillX - 0.13 * S + wi * 0.035 * S, 0.018 * S, L.spillZ - 0.05 * S);
      animGroup.add(stalk);
      stalkGeo.dispose();
    }
  }

  addSocket('top_stack', animGroup, [L.mainX, mainSackY + L.mainH + 0.032 * S, L.mainZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.mainX, mainSackY + L.mainH * 0.90, L.mainZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.spillX, L.hasGrainSpill ? 0.095 * S : L.baseY, L.spillZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_arena_grain_sack',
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
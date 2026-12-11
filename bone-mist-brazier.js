// Asset: bone_mist_brazier | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted crypt stone plinth, forged iron ribcage basin, stylized bone skulls,
// optional catenary censer chains, and swirling spectral mist core_pivot.

export const meta = {
  id: 'bone_mist_brazier',
  name: 'Bone Mist Brazier',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'arcane_emitter', 'customizable_colorway'],
  sceneTags: ['dungeon', 'brazier', 'bone', 'mist', 'arcane', 'crypt', 'lamp', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside brazier fire-bed for ritual offerings, skulls, or ember pickups',
    top_stack: 'Above spectral mist bowl for attaching custom flame or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_jade',
      options: ['crypt_jade', 'soul_violet', 'ashen_ember']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brazierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.90,
      max: 1.55,
      step: 0.05
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasHangingChains: {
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
      label: 'Crypt Jade Brazier',
      values: { colorway: 'crypt_jade', accentColor: '', brazierHeight: 1.20, ribCount: 6, hasHangingChains: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Ashen Censer',
      values: { colorway: 'ashen_ember', accentColor: '', brazierHeight: 0.90, ribCount: 4, hasHangingChains: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Soul-Violet Ossuary',
      values: { colorway: 'soul_violet', accentColor: '', brazierHeight: 1.55, ribCount: 8, hasHangingChains: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Spectral Conduit',
      values: { colorway: 'crypt_jade', accentColor: '#00E5FF', brazierHeight: 1.25, ribCount: 6, hasHangingChains: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Rib-Crowned Ember Basin',
      values: { colorway: 'ashen_ember', accentColor: '#FF9E2C', brazierHeight: 1.10, ribCount: 8, hasHangingChains: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'crypt_bone_lantern',
    'ritual_incense_urn',
    'obsidian_rune_pedestal',
    'iron_wall_sconce'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeErodedVortexGeo,
    makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_jade', 'soul_violet', 'ashen_ember'], 'crypt_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brazierHeight = clamp(options.brazierHeight, 0.90, 1.55, 1.20);
  const ribCount = clampInt(options.ribCount, 4, 8, 6);
  const hasHangingChains = options.hasHangingChains !== undefined ? Boolean(options.hasHangingChains) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, brazierHeight, ribCount, hasHangingChains, nightMode, scale: scaleVal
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
    crypt_jade:  { stone: '#5E6670', bone: '#E6DCC8', iron: '#343B44', brass: '#C49A48', ash: '#2B2E34', mist: '#2CE8B5', mistOuter: '#80FFDF' },
    soul_violet: { stone: '#575264', bone: '#E0D6CC', iron: '#2F2C3B', brass: '#B89154', ash: '#262330', mist: '#A855F7', mistOuter: '#E0B3FF' },
    ashen_ember: { stone: '#68605B', bone: '#DFD2BC', iron: '#3B3532', brass: '#D49A45', ash: '#2E2825', mist: '#FF7A2F', mistOuter: '#FFD08A' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_jade;
  const mistHex = resolveHex(accentColor, pal.mist);

  const S = scaleVal;
  const totalH = brazierHeight * S;
  const plinthH = 0.20 * S;
  const rPlinth = 0.38 * S;
  const rPlinthTop = 0.30 * S;
  const bowlH = 0.34 * S;
  const bowlBotY = totalH - bowlH;
  const bowlTopY = totalH;
  const bowlInnerY = bowlBotY + bowlH * 0.42;
  const colH = Math.max(0.24 * S, bowlBotY - plinthH + 0.06 * S);
  const rColBot = 0.14 * S;
  const rColMid = 0.105 * S;
  const rColTop = 0.16 * S;
  const collarLowY = plinthH + colH * 0.24;
  const collarHighY = bowlBotY - 0.02 * S;
  const rBowlBot = 0.19 * S;
  const rBowlBelly = 0.34 * S;
  const rBowlRim = 0.39 * S;
  const rBowlInner = 0.32 * S;
  const ribArcH = 0.26 * S;
  const rSkull = 0.056 * S;
  const rMist = 0.22 * S;
  const mistH = 0.46 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, rPlinthTop, bowlH, bowlBotY, bowlTopY, bowlInnerY,
    colH, rColBot, rColMid, rColTop, collarLowY, collarHighY,
    rBowlBot, rBowlBelly, rBowlRim, rBowlInner, ribArcH, rSkull, rMist, mistH,
    ribCount, hasHangingChains
  });

  const matStone = makeMat('mat_brazier_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matBone = makeMat('mat_brazier_bone', 'organic_skin', {
    color: pal.bone,
    roughness: 0.56,
    metalness: 0.02,
    microTexture: true,
    microKind: 'horn_bone',
    aoMode: 'warm'
  });
  const matIron = makeMat('mat_brazier_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_brazier_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matAsh = makeMat('mat_brazier_ash', 'primary_surface', {
    color: pal.ash,
    roughness: 0.92,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone'
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: mistHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: mistHex,
    emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: mistHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: mistHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const mistTex = makeVfxAlphaGradient('arcane_glyph_band', {
    size: 256,
    wrap: 'repeat',
    steps: 6,
    seed: 19,
    colorRamp: ['#FFFFFF', pal.mistOuter, mistHex, '#112228']
  });
  const matMistVortex = makeMat('mat_brazier_mist_vortex', 'emissive_core', {
    color: mistHex,
    map: mistTex,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    roughness: 0.22,
    metalness: 0.0,
    emissive: mistHex,
    emissiveIntensity: nightMode ? 1.35 : 0.28,
    dayEmissive: mistHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: mistHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true,
    vfxVertexFade: true
  });
  const matMistHalo = makeMat('mat_brazier_mist_halo', 'glass_clear', {
    color: pal.mistOuter,
    roughness: 0.18,
    metalness: 0.0,
    transparent: true,
    opacity: nightMode ? 0.34 : 0.22,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: mistHex,
    emissiveIntensity: nightMode ? 0.85 : 0.18,
    dayEmissive: mistHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: mistHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true,
    renderOrder: 6
  });

  const matRuneDecal = makeCanvasDecal('mat_brazier_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C49A48';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#80FFDF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.64, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.lineTo(w * 0.36, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, h * 0.14, 0, Math.PI * 2);
    ctx2d.stroke();
    for (const sx of [-1, 1]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + sx * w * 0.24, h * 0.28);
      ctx2d.lineTo(w * 0.5 + sx * w * 0.24, h * 0.72);
      ctx2d.moveTo(w * 0.5 + sx * w * 0.18, h * 0.42);
      ctx2d.lineTo(w * 0.5 + sx * w * 0.30, h * 0.58);
      ctx2d.stroke();
    }
  }, {
    width: 256,
    height: 128,
    roughness: 0.36,
    metalness: 0.22,
    emissive: mistHex,
    emissiveIntensity: nightMode ? 0.95 : 0.14,
    dayEmissive: mistHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: mistHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerMaterialEffect(matMistVortex, { scrollUV: [0.16, -0.32], pulseHz: 0.85, pulseAmpRange: [0.78, 1.32] });
  registerMaterialEffect(matEmber, { pulseHz: 1.15, pulseAmpRange: [0.85, 1.38] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_jade;
    const mHex = rHex(applied.accentColor, p.mist);
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_bone) matByName.mat_brazier_bone.color.set(p.bone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_brass) matByName.mat_brazier_brass.color.set(p.brass);
    if (matByName.mat_brazier_ash) matByName.mat_brazier_ash.color.set(p.ash);
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(mHex);
      setDayEmissive(matByName.mat_brazier_ember, mHex, 0.32);
      setNightEmissive(matByName.mat_brazier_ember, mHex, 1.65);
    }
    if (matByName.mat_brazier_mist_vortex) {
      matByName.mat_brazier_mist_vortex.color.set(mHex);
      setDayEmissive(matByName.mat_brazier_mist_vortex, mHex, 0.28);
      setNightEmissive(matByName.mat_brazier_mist_vortex, mHex, 1.35);
    }
    if (matByName.mat_brazier_mist_halo) {
      matByName.mat_brazier_mist_halo.color.set(p.mistOuter);
      matByName.mat_brazier_mist_halo.opacity = applied.nightMode ? 0.34 : 0.22;
      setDayEmissive(matByName.mat_brazier_mist_halo, mHex, 0.18);
      setNightEmissive(matByName.mat_brazier_mist_halo, mHex, 0.85);
    }
    if (matByName.mat_brazier_rune_decal) {
      setDayEmissive(matByName.mat_brazier_rune_decal, mHex, 0.14);
      setNightEmissive(matByName.mat_brazier_rune_decal, mHex, 0.95);
    }
  });

  // 1. Stepped Octagonal Crypt Plinth & Fluted Column
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.42],
    [L.rPlinth * 0.88, L.plinthH * 0.56],
    [L.rPlinthTop, L.plinthH * 0.62],
    [L.rPlinthTop, L.plinthH * 0.90],
    [L.rPlinthTop * 0.86, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('brazier_plinth_base', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const colGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH - 0.02 * S],
    [L.rColBot * 1.15, L.plinthH - 0.02 * S],
    [L.rColBot, L.plinthH + L.colH * 0.14],
    [L.rColMid, L.plinthH + L.colH * 0.50],
    [L.rColTop * 0.85, L.plinthH + L.colH * 0.84],
    [L.rColTop, L.bowlBotY + 0.04 * S],
    [0, L.bowlBotY + 0.04 * S]
  ], 8)));
  const colMesh = markNamedPart(makeMesh('brazier_column', colGeo, matStone));
  colMesh.rotation.y = Math.PI / 8;
  animGroup.add(colMesh);
  colGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S],
    [L.rColBot * 1.18, -0.028 * S],
    [L.rColBot * 1.28, 0],
    [L.rColBot * 1.18, 0.028 * S],
    [0, 0.028 * S]
  ], 12));
  const collarLow = markNamedPart(makeMesh('brazier_collar_low', collarGeo, matIron));
  collarLow.position.set(0, L.collarLowY, 0);
  animGroup.add(collarLow);

  const collarHigh = markNamedPart(makeMesh('brazier_collar_high', collarGeo, matIron));
  collarHigh.position.set(0, L.collarHighY, 0);
  collarHigh.scale.set(1.18, 1.0, 1.18);
  animGroup.add(collarHigh);
  collarGeo.dispose();

  // 2. Front & Rear Beveled Rune Tablets + Decals
  const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.11 * S, 0.036 * S, 0.008 * S, 2, 2.5));
  for (const [tag, sz, face] of [['f', 1, '+z'], ['b', -1, '-z']]) {
    const tablet = markNamedPart(makeMesh(`brazier_rune_tablet_${tag}`, tabletGeo, matIron));
    tablet.position.set(0, L.plinthH * 0.56, sz * (L.rPlinthTop * 0.90 + 0.006 * S));
    animGroup.add(tablet);
    mountSurfaceDecal(`brazier_rune_decal_${tag}`, tablet, matRuneDecal, [0.165 * S, 0.082 * S], {
      face,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  tabletGeo.dispose();

  // 3. Forged Iron Buttress Struts (4 Diagonal Legs)
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    const buttressPts = [
      [cx * (L.rPlinth * 0.80), L.plinthH * 0.68, cz * (L.rPlinth * 0.80)],
      [cx * (L.rPlinth * 0.72), L.plinthH + L.colH * 0.28, cz * (L.rPlinth * 0.72)],
      [cx * (L.rColMid * 1.65), L.plinthH + L.colH * 0.65, cz * (L.rColMid * 1.65)],
      [cx * (L.rBowlBelly * 0.90), L.bowlBotY + L.bowlH * 0.44, cz * (L.rBowlBelly * 0.90)]
    ];
    const bGeo = bakeConvexEdgeHighlight(makeTaperedTube(buttressPts, [0.036 * S, 0.028 * S, 0.026 * S, 0.032 * S], 10, 6, {
      profile: 'rect',
      aspect: 1.25
    }));
    const bMesh = markNamedPart(makeMesh(`brazier_buttress_${i + 1}`, bGeo, matIron));
    animGroup.add(bMesh);
    bGeo.dispose();

    const footClaw = makeMesh(`brazier_claw_rivet_${i + 1}`, rivetGeo, matBrass);
    footClaw.position.set(cx * (L.rPlinth * 0.84), L.plinthH * 0.78, cz * (L.rPlinth * 0.84));
    animGroup.add(footClaw);
  }

  // 4. Hollow-Cavity Brazier Cauldron Bowl
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bowlBotY],
    [L.rBowlBot, L.bowlBotY + 0.015 * S],
    [L.rBowlBelly * 0.92, L.bowlBotY + L.bowlH * 0.28],
    [L.rBowlBelly, L.bowlBotY + L.bowlH * 0.56],
    [L.rBowlRim, L.bowlTopY - 0.035 * S],
    [L.rBowlRim * 1.02, L.bowlTopY - 0.012 * S],
    [L.rBowlRim * 0.94, L.bowlTopY],
    [L.rBowlInner, L.bowlTopY - 0.015 * S],
    [L.rBowlInner * 0.84, L.bowlInnerY + 0.045 * S],
    [L.rBowlInner * 0.52, L.bowlInnerY + 0.008 * S],
    [0, L.bowlInnerY]
  ], 16));
  const bowlMesh = markNamedPart(makeMesh('brazier_bowl', bowlGeo, matIron));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Brass Rim Band
  const rimBandGeo = new THREE.TorusGeometry(L.rBowlRim * 0.98, 0.018 * S, 8, 24);
  const rimBand = markNamedPart(makeMesh('brazier_rim_band', rimBandGeo, matBrass));
  rimBand.rotation.x = Math.PI / 2;
  rimBand.position.set(0, L.bowlTopY - 0.022 * S, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  // 5. Bone Ribcage Prongs (Structure Knob: ribCount = 4 | 6 | 8)
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.068 * S, 0.046 * S, 0.010 * S, 2, 2.4));
  for (let i = 0; i < L.ribCount; i++) {
    const ang = (i * Math.PI * 2) / L.ribCount + Math.PI / L.ribCount;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    const tiltJitter = (rand() - 0.5) * 0.05;
    const r0 = L.rBowlBelly * 0.88;
    const r1 = L.rBowlRim * 1.12;
    const r2 = L.rBowlRim * 1.06;
    const r3 = L.rBowlInner * 0.80;
    const ribPts = [
      [cx * r0, L.bowlBotY + L.bowlH * 0.34, cz * r0],
      [cx * r1, L.bowlTopY - 0.02 * S, cz * r1],
      [cx * r2, L.bowlTopY + L.ribArcH * 0.56, cz * r2],
      [cx * r3, L.bowlTopY + L.ribArcH * (0.96 + tiltJitter), cz * r3]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.028 * S, 0.024 * S, 0.019 * S, 0.008 * S], 12, 8, {
      profile: 'round'
    });
    const ribMesh = markNamedPart(makeMesh(`brazier_rib_${i + 1}`, ribGeo, matBone));
    animGroup.add(ribMesh);
    ribGeo.dispose();

    const clasp = makeMesh(`brazier_rib_clasp_${i + 1}`, claspGeo, matBrass);
    clasp.position.set(cx * (L.rBowlBelly * 0.96), L.bowlBotY + L.bowlH * 0.46, cz * (L.rBowlBelly * 0.96));
    clasp.rotation.y = -ang + Math.PI / 2;
    animGroup.add(clasp);
  }
  claspGeo.dispose();

  // 6. Four Cardinal Stylized Vinyl Skulls on Bowl Rim
  const craniumGeo = makeSmoothBlob(L.rSkull, {
    wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 0.95, scaleY: 0.92, scaleZ: 1.02, seed: 31
  });
  const jawGeo = makeRoundedBox(L.rSkull * 1.02, L.rSkull * 0.58, L.rSkull * 0.72, 0.012 * S, 2, 2.4);
  const eyeSocketGeo = new THREE.SphereGeometry(L.rSkull * 0.28, 8, 6);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.115 * S, 0.055 * S, 0.012 * S, 2, 2.5));

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const cx = Math.sin(ang);
    const cz = Math.cos(ang);
    const skullMountY = L.bowlTopY - 0.065 * S;
    const mountR = L.rBowlRim * 0.96;

    const bracket = makeMesh(`brazier_skull_bracket_${i + 1}`, bracketGeo, matIron);
    bracket.position.set(cx * (mountR - 0.015 * S), skullMountY, cz * (mountR - 0.015 * S));
    bracket.rotation.y = ang;
    animGroup.add(bracket);

    const skullGroup = K.makeGroup(`brazier_skull_group_${i + 1}`);
    skullGroup.position.set(cx * (mountR + 0.022 * S), skullMountY + 0.012 * S, cz * (mountR + 0.022 * S));
    skullGroup.rotation.y = ang;
    animGroup.add(skullGroup);

    const cranium = markNamedPart(makeMesh(`brazier_skull_cranium_${i + 1}`, craniumGeo, matBone));
    cranium.position.set(0, L.rSkull * 0.18, 0);
    skullGroup.add(cranium);

    const jaw = makeMesh(`brazier_skull_jaw_${i + 1}`, jawGeo, matBone);
    jaw.position.set(0, -L.rSkull * 0.52, L.rSkull * 0.18);
    skullGroup.add(jaw);

    for (const [eTag, ex] of [['l', 1], ['r', -1]]) {
      const eye = makeMesh(`brazier_skull_eye_${i + 1}_${eTag}`, eyeSocketGeo, matEmber, false);
      eye.position.set(ex * L.rSkull * 0.38, L.rSkull * 0.08, L.rSkull * 0.78);
      eye.scale.set(1.0, 0.85, 0.45);
      skullGroup.add(eye);
    }
  }
  craniumGeo.dispose(); jawGeo.dispose(); eyeSocketGeo.dispose(); bracketGeo.dispose();

  // 7. Optional Catenary Hanging Chains & Censer Weights (Structure Knob: hasHangingChains)
  if (L.hasHangingChains) {
    const censerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.055 * S],
      [0.016 * S, -0.042 * S],
      [0.036 * S, -0.008 * S],
      [0.030 * S, 0.024 * S],
      [0.014 * S, 0.040 * S],
      [0, 0.044 * S]
    ], 10));
    const lugGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 12);

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2;
      const cx = Math.sin(ang);
      const cz = Math.cos(ang);
      const topR = L.rBowlRim * 0.94;
      const lowR = L.rColBot * 1.18;
      const topY = L.bowlTopY - 0.12 * S;
      const lowY = L.collarLowY;
      const midR = (topR + lowR) * 0.58;
      const sagY = lowY + (topY - lowY) * 0.24;

      const chainPts = [
        [cx * topR, topY, cz * topR],
        [cx * (topR * 0.92), topY - (topY - sagY) * 0.52, cz * (topR * 0.92)],
        [cx * midR, sagY, cz * midR],
        [cx * lowR, lowY, cz * lowR]
      ];
      const chainGeo = makeTaperedTube(chainPts, 0.011 * S, 12, 6, { profile: 'round' });
      const chainMesh = markNamedPart(makeMesh(`brazier_chain_${i + 1}`, chainGeo, matIron));
      animGroup.add(chainMesh);
      chainGeo.dispose();

      const censer = markNamedPart(makeMesh(`brazier_censer_${i + 1}`, censerGeo, matBrass));
      censer.position.set(cx * midR, sagY - 0.032 * S, cz * midR);
      animGroup.add(censer);

      const lug = makeMesh(`brazier_chain_lug_${i + 1}`, lugGeo, matBrass);
      lug.position.set(cx * (lowR + 0.012 * S), lowY, cz * (lowR + 0.012 * S));
      lug.rotation.y = ang + Math.PI / 2;
      animGroup.add(lug);
    }
    censerGeo.dispose(); lugGeo.dispose();
  }
  rivetGeo.dispose();

  // 8. Interior Ash Bed, Charred Femur Bones & Glowing Ember Shards
  const ashGeo = makeSmoothBlob(L.rBowlInner * 0.72, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 11
  });
  const ashMesh = markNamedPart(makeMesh('brazier_ash_bed', ashGeo, matAsh));
  ashMesh.position.set(0, L.bowlInnerY + 0.042 * S, 0);
  animGroup.add(ashMesh);
  ashGeo.dispose();

  const bonePts = [
    [-0.14 * S, 0, 0],
    [-0.05 * S, 0.008 * S, 0.004 * S],
    [0.05 * S, 0.006 * S, -0.004 * S],
    [0.14 * S, 0, 0]
  ];
  const femurGeo = makeTaperedTube(bonePts, [0.024 * S, 0.014 * S,0.024 * S], 10, 8, { profile: 'round' });
  for (const [bi, rotY, tiltZ, yOff] of [[1, 0.42, 0.14, 0.075], [2, -0.88, -0.11, 0.092]]) {
    const femur = markNamedPart(makeMesh(`brazier_femur_${bi}`, femurGeo, matBone));
    femur.position.set(0, L.bowlInnerY + yOff * S, 0);
    femur.rotation.set(0, rotY, tiltZ);
    animGroup.add(femur);
  }
  femurGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const emberCoords = [
    [0, 0.105, 0, 1.25],
    [-0.10, 0.088, 0.06, 0.85],
    [0.11, 0.092, -0.05, 0.90],
    [-0.06, 0.085, -0.10, 0.78],
    [0.07, 0.086, 0.09, 0.82]
  ];
  for (const [idx, [ex, ey, ez, es]] of emberCoords.entries()) {
    const ember = makeMesh(`brazier_ember_${idx + 1}`, emberGeo, matEmber, false);
    ember.position.set(ex * S, L.bowlInnerY + ey * S, ez * S);
    ember.scale.setScalar(es);
    ember.rotation.set(0.4 * idx, 0.9 * idx, 0.3 * idx);
    animGroup.add(ember);
  }
  emberGeo.dispose();

  // 9. Spectral Mist Energy Core (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bowlTopY - 0.04 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.65 }
  }));

  const coreOrbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.075 * S, 1)));
  const coreOrb = markNamedPart(makeMesh('brazier_mist_core', coreOrbGeo, matEmber, false));
  coreOrb.position.set(0, 0.11 * S, 0);
  coreOrb.scale.set(0.88, 1.35, 0.88);
  coreOrb.userData.allowFloat = true;
  corePivot.add(coreOrb);
  coreOrbGeo.dispose();

  const vortexGeo = makeErodedVortexGeo(L.rMist * 0.54, L.rMist * 1.02, L.mistH, {
    radialSeg: 16,
    heightSeg: 10,
    twistTurns: 0.85,
    waistPinch: 0.30,
    vfxFadeEnds: true
  });
  const vortexMesh = markNamedPart(makeMesh('brazier_mist_vortex', vortexGeo, matMistVortex, false));
  vortexMesh.position.set(0, 0.02 * S, 0);
  vortexMesh.receiveShadow = false;
  vortexMesh.userData.allowFloat = true;
  corePivot.add(vortexMesh);
  vortexGeo.dispose();

  const haloGeo = makeSmoothBlob(L.rMist * 0.72, {
    wSeg: 12, hSeg: 10, amp: 0.08, freq: 2.5, scaleX: 0.92, scaleY: 1.48, scaleZ: 0.92, seed: 47
  });
  const haloMesh = makeMesh('brazier_mist_halo', haloGeo, matMistHalo, false);
  haloMesh.position.set(0, L.mistH * 0.44, 0);
  haloMesh.receiveShadow = false;
  haloMesh.userData.allowFloat = true;
  corePivot.add(haloMesh);
  haloGeo.dispose();

  for (let wIdx = 0; wIdx < 3; wIdx++) {
    const baseAng = (wIdx * Math.PI * 2) / 3;
    const wPts = [];
    for (let s = 0; s <= 4; s++) {
      const t = s / 4;
      const a = baseAng + t * 2.1;
      const rad = L.rMist * (0.45 + 0.45 * Math.sin(t * Math.PI));
      wPts.push([Math.cos(a) * rad, (0.04 + t * 0.94) * L.mistH, Math.sin(a) * rad]);
    }
    const wGeo = makeTaperedTube(wPts, [0.008 * S, 0.022 * S, 0.020 * S, 0.012 * S, 0.004 * S], 12, 6, {
      profile: 'ribbon',
      aspect: 1.6,
      vfxFadeEnds: true
    });
    const wMesh = makeMesh(`brazier_mist_wisp_${wIdx + 1}`, wGeo, matMistVortex, false);
    wMesh.receiveShadow = false;
    wMesh.userData.allowFloat = true;
    corePivot.add(wMesh);
    wGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bowlInnerY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.bowlTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([plinthMesh, colMesh], {
    name: 'col_brazier_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bowlMesh, {
    name: 'col_brazier_basin',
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
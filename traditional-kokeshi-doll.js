// Asset: traditional_kokeshi_doll | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Traditional Japanese turned-wood Kokeshi doll showcase figurine with rotating head, painted floral kimono, obi bow, kanzashi ornament, and lacquered plinth.

export const meta = {
  id: 'traditional_kokeshi_doll',
  name: 'Traditional Kokeshi Doll',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'customizable_colorway', 'articulated_head'],
  sceneTags: ['kokeshi', 'doll', 'japan', 'craft', 'wood', 'collectible', 'figurine', 'vinyl_chibi'],
  region: ['jp'],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above crown for floating showcase label or collector display tag'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sakura_crimson',
      options: ['sakura_crimson', 'indigo_tsugaru', 'emerald_naruko']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodySlenderness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    hasPlinth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasKanzashi: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sakura Crimson Kokeshi',
      values: { colorway: 'sakura_crimson', accentColor: '', bodySlenderness: 1.0, hasPlinth: true, hasKanzashi: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Tsugaru Doll',
      values: { colorway: 'indigo_tsugaru', accentColor: '', bodySlenderness: 0.85, hasPlinth: false, hasKanzashi: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Naruko Collector Edition',
      values: { colorway: 'emerald_naruko', accentColor: '', bodySlenderness: 1.20, hasPlinth: true, hasKanzashi: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Lantern-Lit Gallery Kokeshi',
      values: { colorway: 'sakura_crimson', accentColor: '#FF9E2C', bodySlenderness: 1.05, hasPlinth: true, hasKanzashi: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Plump Indigo Sosaku',
      values: { colorway: 'indigo_tsugaru', accentColor: '#D4A24C', bodySlenderness: 1.15, hasPlinth: false, hasKanzashi: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'lacquered_tea_caddy',
    'daruma_luck_figurine',
    'japanese_folding_fan',
    'origami_crane_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sakura_crimson', 'indigo_tsugaru', 'emerald_naruko'], 'sakura_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodySlenderness = clamp(options.bodySlenderness, 0.85, 1.20, 1.0);
  const hasPlinth = options.hasPlinth !== undefined ? Boolean(options.hasPlinth) : true;
  const hasKanzashi = options.hasKanzashi !== undefined ? Boolean(options.hasKanzashi) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodySlenderness, hasPlinth, hasKanzashi, nightMode, scale: S
  });

  const PALETTES = {
    sakura_crimson: {
      wood: '#F2D7B6',
      kimono: '#C93B4B',
      obi: '#26334D',
      petal: '#FFB3C1',
      plinth: '#3A2318',
      velvet: '#7A1F2B',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    indigo_tsugaru: {
      wood: '#EFE0C6',
      kimono: '#284B8C',
      obi: '#B83B3B',
      petal: '#F5E6CC',
      plinth: '#2A2220',
      velvet: '#1E3152',
      brass: '#D8B05A',
      glow: '#00E5FF'
    },
    emerald_naruko: {
      wood: '#F3DAB8',
      kimono: '#2E6F4E',
      obi: '#B64638',
      petal: '#FFD166',
      plinth: '#3E271A',
      velvet: '#1F4B35',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sakura_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const plinthFootH = hasPlinth ? 0.024 * S : 0;
  const plinthSlabH = hasPlinth ? 0.088 * S : 0;
  const padH = hasPlinth ? 0.018 * S : 0;
  const dollBaseY = hasPlinth ? (plinthFootH + plinthSlabH + padH - 0.006 * S) : 0;
  const bodyH = 0.64 * S;
  const rBodyBase = 0.148 * bodySlenderness * S;
  const rBodyBelly = 0.178 * bodySlenderness * S;
  const rBodyShoulder = 0.168 * bodySlenderness * S;
  const rNeck = 0.072 * S;
  const rHead = 0.210 * S;
  const headH = 0.375 * S;
  const headPivotY = dollBaseY + bodyH - 0.012 * S;
  const obiY = dollBaseY + bodyH * 0.56;
  const rObi = rBodyBelly + 0.012 * S;

  const L = strictLayout({
    S,
    plinthW: 0.60 * S,
    plinthD: 0.52 * S,
    plinthFootH,
    plinthSlabH,
    padH,
    dollBaseY,
    bodyH,
    rBodyBase,
    rBodyBelly,
    rBodyShoulder,
    rNeck,
    rHead,
    headH,
    headPivotY,
    obiY,
    rObi
  });

  const matWoodSkin = makeMat('mat_kokeshi_wood_skin', 'organic_skin', {
    color: pal.wood, roughness: 0.44, metalness: 0.02, hdrClearcoat: 0.32, aoMode: 'warm'
  });
  const matKimono = makeMat('mat_kokeshi_kimono', 'primary_surface', {
    color: pal.kimono, roughness: 0.36, metalness: 0.04, hdrClearcoat: 0.55
  });
  const matObi = makeMat('mat_kokeshi_obi', 'cloth_accent', {
    color: pal.obi, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matHair = makeMat('mat_kokeshi_hair', 'secondary_trim', {
    color: '#1E1D22', roughness: 0.22, metalness: 0.06, hdrClearcoat: 0.80
  });
  const matCollarWhite = makeMat('mat_kokeshi_collar_white', 'cloth_accent', {
    color: '#FFF6E8', roughness: 0.78, metalness: 0.01, microKind: 'cloth'
  });
  const matPetal = makeMat('mat_kokeshi_petal', 'cloth_accent', {
    color: pal.petal, roughness: 0.48, metalness: 0.03
  });
  const matPlinth = makeMat('mat_kokeshi_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matVelvet = makeMat('mat_kokeshi_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth'
  });
  const matBrass = makeMat('mat_kokeshi_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_kokeshi_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sakura_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_kokeshi_wood_skin) matByName.mat_kokeshi_wood_skin.color.set(p.wood);
    if (matByName.mat_kokeshi_kimono) matByName.mat_kokeshi_kimono.color.set(p.kimono);
    if (matByName.mat_kokeshi_obi) matByName.mat_kokeshi_obi.color.set(p.obi);
    if (matByName.mat_kokeshi_petal) matByName.mat_kokeshi_petal.color.set(p.petal);
    if (matByName.mat_kokeshi_plinth) matByName.mat_kokeshi_plinth.color.set(p.plinth);
    if (matByName.mat_kokeshi_velvet) matByName.mat_kokeshi_velvet.color.set(p.velvet);
    if (matByName.mat_kokeshi_brass) matByName.mat_kokeshi_brass.color.set(p.brass);
    if (matByName.mat_kokeshi_glow) {
      matByName.mat_kokeshi_glow.color.set(gHex);
      setDayEmissive(matByName.mat_kokeshi_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_kokeshi_glow, gHex, 1.35);
    }
  });

  // 1. Optional Lacquered Display Plinth & Collector Plaque
  if (hasPlinth) {
    const plinthSlab = markNamedPart(makeMesh(
      'kokeshi_plinth',
      makeRoundedBox(L.plinthW, L.plinthSlabH, L.plinthD, 0.020 * S, 3, roleProfile.smoothness),
      matPlinth
    ));
    plinthSlab.position.set(0, L.plinthFootH + L.plinthSlabH * 0.5, 0);
    animGroup.add(plinthSlab);

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.plinthFootH + 0.008 * S, 0.088 * S, 0.010 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`kokeshi_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matPlinth);
        foot.position.set(sx * (L.plinthW * 0.39), (L.plinthFootH + 0.008 * S) * 0.5, sz * (L.plinthD * 0.37));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const velvetPad = markNamedPart(makeMesh(
      'kokeshi_velvet_pad',
      makeRoundedBox(L.plinthW * 0.84, L.padH + 0.006 * S, L.plinthD * 0.82, 0.008 * S, 2, 2.4),
      matVelvet
    ));
    velvetPad.position.set(0, L.plinthFootH + L.plinthSlabH + L.padH * 0.5 - 0.002 * S, 0);
    animGroup.add(velvetPad);

    const plaqueHousing = markNamedPart(makeMesh(
      'kokeshi_plaque_bezel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.056 * S, 0.026 * S, 0.007 * S, 2, 2.6)),
      matBrass
    ));
    mountOnBounds(plaqueHousing, plinthSlab, '+z', 0.008 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_kokeshi_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#241812';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF5E1';
      ctx2d.font = 'bold 40px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('KOKESHI · MIYAGI', w * 0.5, h * 0.52, w - 48);
    }, {
      width: 512, height: 128, roughness: 0.30, metalness: 0.20,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.45,
      nightUseAccent: true
    });
    mountSurfaceDecal('kokeshi_plaque_face', plaqueHousing, matPlaqueDecal, [0.205 * S, 0.040 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const matSealDecal = makeCanvasDecal('mat_kokeshi_hanko_seal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#B8292F';
      ctx2d.fillRect(16, 16, w - 32, h - 32);
      ctx2d.strokeStyle = '#F7E7CE';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(28, 28, w - 56, h - 56);
      ctx2d.fillStyle = '#F7E7CE';
      ctx2d.font = 'bold 76px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('木', w * 0.5, h * 0.53, w - 84);
    }, { width: 256, height: 256, roughness: 0.65, metalness: 0.02 });
    mountSurfaceDecal('kokeshi_rear_hanko', plinthSlab, matSealDecal, [0.052 * S, 0.052 * S], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 2. Turned Wooden Kokeshi Body (Watertight Lathe Profile)
  const bodyProfile = [
    [0, 0],
    [L.rBodyBase * 0.92, 0],
    [L.rBodyBase * 0.98, 0.018 * L.bodyH],
    [L.rBodyBase * 0.94, 0.042 * L.bodyH],
    [L.rBodyBase * 1.02, 0.14 * L.bodyH],
    [L.rBodyBelly * 0.96, 0.34 * L.bodyH],
    [L.rBodyBelly, 0.56 * L.bodyH],
    [L.rBodyShoulder * 1.01, 0.78 * L.bodyH],
    [L.rBodyShoulder * 0.94, 0.89 * L.bodyH],
    [L.rBodyShoulder * 0.70, 0.96 * L.bodyH],
    [L.rNeck * 1.08, 0.99 * L.bodyH],
    [L.rNeck * 0.98, L.bodyH],
    [0, L.bodyH]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, 28, null, 38);
  const bodyMesh = markNamedPart(makeMesh('kokeshi_body', bodyGeo, matKimono));
  bodyMesh.position.set(0, L.dollBaseY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Turned wooden lower hem ring (rokuro-moyo lathe accent)
  const hemRingGeo = makeLatheProfile([
    [0, 0],
    [L.rBodyBase * 1.04, 0],
    [L.rBodyBase * 1.06, 0.022 * S],
    [L.rBodyBase * 1.02, 0.036 * S],
    [0, 0.036 * S]
  ], 24, null, 35);
  const hemRing = makeMesh('kokeshi_hem_wood_ring', hemRingGeo, matWoodSkin);
  hemRing.position.set(0, L.dollBaseY + 0.002 * S, 0);
  animGroup.add(hemRing);
  hemRingGeo.dispose();

  // Hand-painted traditional floral kimono pattern decal (Front & Back)
  const matFloralDecal = makeCanvasDecal('mat_kokeshi_floral_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    // Horizontal rokuro lathe stripes
    ctx2d.fillStyle = pal.brass;
    ctx2d.fillRect(0, h * 0.08, w, 14);
    ctx2d.fillRect(0, h * 0.86, w, 14);
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.fillRect(0, h * 0.13, w, 6);
    ctx2d.fillRect(0, h * 0.83, w, 6);

    // Central chrysanthemum / sakura blossom
    const drawBlossom = (cx, cy, rad, petalCol, centerCol) => {
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        ctx2d.save();
        ctx2d.translate(cx + Math.cos(ang) * rad * 0.56, cy + Math.sin(ang) * rad * 0.56);
        ctx2d.rotate(ang);
        ctx2d.fillStyle = petalCol;
        ctx2d.beginPath();
        ctx2d.ellipse(0, 0, rad * 0.48, rad * 0.24, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.restore();
      }
      ctx2d.fillStyle = centerCol;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.24, 0, Math.PI * 2);
      ctx2d.fill();
    };
    drawBlossom(w * 0.5, h * 0.48, 86, pal.petal, pal.brass);
    drawBlossom(w * 0.24, h * 0.64, 44, '#FFF5E1', pal.brass);
    drawBlossom(w * 0.76, h * 0.34, 40, '#FFF5E1', pal.brass);
  }, { width: 512, height: 512, roughness: 0.40, metalness: 0.06 });

  mountSurfaceDecal('kokeshi_kimono_front_floral', bodyMesh, matFloralDecal, [L.rBodyBelly * 1.48, L.bodyH * 0.42], {
    face: '+z', offsetUV: [0, -0.105 * S], surfaceOffset: 0.0045 * S, conformToSurface: true, parent: animGroup
  });
  mountSurfaceDecal('kokeshi_kimono_back_floral', bodyMesh, matFloralDecal, [L.rBodyBelly * 1.38, L.bodyH * 0.38], {
    face: '-z', offsetUV: [0, -0.115 * S], surfaceOffset: 0.0045 * S, conformToSurface: true, parent: animGroup
  });

  // 3. Sculpted Obi Sash, Brass Trim, Obi-jime Cord, Front Obi-dome & Back Bow
  const obiBandH = 0.135 * S;
  const obiGeo = makeLatheProfile([
    [0, -obiBandH * 0.5],
    [L.rObi * 0.96, -obiBandH * 0.5],
    [L.rObi, -obiBandH * 0.38],
    [L.rObi * 1.01, 0],
    [L.rObi, obiBandH * 0.38],
    [L.rObi * 0.96, obiBandH * 0.5],
    [0, obiBandH * 0.5]
  ], 28, null, 35);
  const obiMesh = markNamedPart(makeMesh('kokeshi_obi_sash', obiGeo, matObi));
  obiMesh.position.set(0, L.obiY, 0);
  animGroup.add(obiMesh);
  obiGeo.dispose();

  const trimRingGeo = new THREE.TorusGeometry(L.rObi + 0.003 * S, 0.008 * S, 8, 28);
  for (const [ti, dy] of [[1, obiBandH * 0.44], [2, -obiBandH * 0.44]]) {
    const ring = makeMesh(`kokeshi_obi_trim_${ti}`, trimRingGeo, matBrass);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, L.obiY + dy, 0);
    animGroup.add(ring);
  }
  trimRingGeo.dispose();

  const cordGeo = new THREE.TorusGeometry(L.rObi + 0.009 * S, 0.011 * S, 8, 28);
  const obiCord = markNamedPart(makeMesh('kokeshi_obijime_cord', cordGeo, matPetal));
  obiCord.rotation.x = Math.PI / 2;
  obiCord.position.set(0, L.obiY, 0);
  animGroup.add(obiCord);
  cordGeo.dispose();

  // Front Obi-dome clasp + subtle glowing collector gem (core_pivot)
  const obidomeFrame = markNamedPart(makeMesh(
    'kokeshi_obidome_clasp',
    bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.026 * S, 0.008 * S, 2, 2.6)),
    matBrass
  ));
  obidomeFrame.position.set(0, L.obiY, L.rObi + 0.012 * S);
  animGroup.add(obidomeFrame);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.obiY, L.rObi + 0.026 * S], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
    idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const obidomeGem = makeMesh('kokeshi_obidome_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matGlow, false);
  obidomeGem.scale.set(1.15, 0.85, 0.65);
  corePivot.add(obidomeGem);

  // Back Obi Musubi Bow (rich back_34 silhouette)
  const bowZ = -(L.rObi + 0.028 * S);
  const bowKnot = markNamedPart(makeMesh(
    'kokeshi_obi_bow_knot',
    makeRoundedBox(0.056 * S, 0.066 * S, 0.052 * S, 0.016 * S, 2, 2.5),
    matObi
  ));
  bowKnot.position.set(0, L.obiY, bowZ);
  animGroup.add(bowKnot);

  const bowLoopGeo = makeRoundedBox(0.115 * S, 0.092 * S, 0.044 * S, 0.020 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    const loop = makeMesh(`kokeshi_obi_bow_loop_${sx > 0 ? 'l' : 'r'}`, bowLoopGeo, matObi);
    loop.position.set(sx * 0.078 * S, L.obiY + 0.012 * S, bowZ - 0.008 * S);
    loop.rotation.set(0.08, sx * -0.28, sx * 0.16);
    animGroup.add(loop);

    const tail = makeMesh(
      `kokeshi_obi_bow_tail_${sx > 0 ? 'l' : 'r'}`,
      makeTaperedTube(
        [
          [sx * 0.016 * S, L.obiY - 0.012 * S, bowZ],
          [sx * 0.044 * S, L.obiY - 0.085 * S, bowZ - 0.016 * S],
          [sx * 0.062 * S, L.obiY - 0.165 * S, bowZ - 0.010 * S]
        ],
        [0.022 * S, 0.028 * S, 0.032 * S],
        10, 8, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, -1] }
      ),
      matObi
    );
    animGroup.add(tail);
  }
  bowLoopGeo.dispose();

  // Layered Kimono Collar (Eri) at upper chest
  const collarY = L.dollBaseY + L.bodyH * 0.90;
  for (const [ci, sx, matC, rOff] of [
    [1, 1, matCollarWhite, 0.004 * S],
    [2, -1, matCollarWhite, 0.006 * S]
  ]) {
    const collarGeo = makeTaperedTube(
      [
        [sx * 0.092 * S, collarY + 0.026 * S, 0.012 * S],
        [sx * 0.068 * S, collarY - 0.004 * S, L.rBodyShoulder * 0.72 + rOff],
        [-sx * 0.018 * S, collarY - 0.056 * S, L.rBodyShoulder * 0.96 + rOff]
      ],
      [0.016 * S, 0.018 * S, 0.015 * S],
      12, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1] }
    );
    animGroup.add(makeMesh(`kokeshi_collar_${ci}`, collarGeo, matC));
    collarGeo.dispose();
  }

  // 4. Articulated Rotating Head (Naruko Kokeshi Neck Pivot -> Zeroed Rest Pose)
  const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', animGroup, [0, L.headPivotY, 0], {
    role: 'kokeshi_head_turn',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y', 'x'],
    limitsDeg: { y: [-35, 35], x: [-12, 12] },
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const headOffset = makeOffsetGroup(headPivot, 'head_pose_offset', { rot: [0.02, 0.06, 0] });

  // Turned wooden neck peg embedded in both body & head
  const neckPegGeo = makeLatheProfile([
    [0, -0.045 * S],
    [L.rNeck * 0.92, -0.045 * S],
    [L.rNeck * 0.88, 0.025 * S],
    [L.rNeck * 0.94, 0.075 * S],
    [0, 0.075 * S]
  ], 18, null, 35);
  headOffset.add(makeMesh('kokeshi_neck_peg', neckPegGeo, matWoodSkin));
  neckPegGeo.dispose();

  // Turned wood head cranium (chibi oblate profile)
  const headCenterY = L.headH * 0.52;
  const headPairs = [[0, 0.018 * S]];
  const headSteps = 14;
  for (let i = 0; i <= headSteps; i++) {
    const t = i / headSteps;
    const ang = -Math.PI * 0.48 + t * Math.PI * 0.96;
    const rx = Math.max(0.004 * S, Math.cos(ang) * L.rHead * (t < 0.35 ? 0.96 : 1.0));
    const py = headCenterY + Math.sin(ang) * (L.headH * 0.50);
    headPairs.push([rx, py]);
  }
  headPairs.push([0, headCenterY + L.headH * 0.50]);
  const headGeo = makeLatheProfile(headPairs, 32, null, 40);
  const headMesh = markNamedPart(makeMesh('kokeshi_head', headGeo, matWoodSkin));
  headOffset.add(headMesh);
  headGeo.dispose();

  // Hand-painted serene Kokeshi face decal on +Z
  const matFaceDecal = makeCanvasDecal('mat_kokeshi_face_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    // Rosy watercolor cheek blushes
    for (const cx of [w * 0.25, w * 0.75]) {
      const grad = ctx2d.createRadialGradient(cx, h * 0.58, 4, cx, h * 0.58, 54);
      grad.addColorStop(0, 'rgba(255, 118, 122, 0.52)');
      grad.addColorStop(1, 'rgba(255, 118, 122, 0.0)');
      ctx2d.fillStyle = grad;
      ctx2d.beginPath();
      ctx2d.arc(cx, h * 0.58, 54, 0, Math.PI * 2);
      ctx2d.fill();
    }
    // Delicate arched eyebrows
    ctx2d.strokeStyle = '#231F20';
    ctx2d.lineWidth = 7;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.31, h * 0.43, 44, Math.PI * 1.18, Math.PI * 1.78);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.69, h * 0.43, 44, Math.PI * 1.22, Math.PI * 1.82);
    ctx2d.stroke();

    // Traditional serene brush-painted crescent eyes
    ctx2d.lineWidth = 11;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.31, h * 0.56, 38, Math.PI * 1.14, Math.PI * 1.84);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.69, h * 0.56, 38, Math.PI * 1.16, Math.PI * 1.86);
    ctx2d.stroke();

    // Subtle tiny nose stroke
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, h * 0.56);
    ctx2d.lineTo(w * 0.49, h * 0.61);
    ctx2d.stroke();

    // Dainty crimson rosebud mouth (ochobo-guchi)
    ctx2d.fillStyle = '#D93848';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.50, h * 0.72, 19, 12, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FF99A4';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.47, h * 0.70, 5, 3, -0.2, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 512, roughness: 0.40, metalness: 0.02 });

  mountSurfaceDecal('kokeshi_face_painting', headMesh, matFaceDecal, [L.rHead * 1.34, L.headH * 0.64], {
    face: '+z', offsetUV: [0, -0.015 * S], surfaceOffset: 0.0045 * S, conformToSurface: true, parent: headOffset
  });

  // Traditional Lacquered Okappa Bob Hair Cap, Fringe Bangs, Side Locks & Top Chignon Bun
  const hairCapGeo = new THREE.SphereGeometry(L.rHead * 1.045, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.64);
  const hairCap = markNamedPart(makeMesh('kokeshi_hair_cap', hairCapGeo, matHair));
  hairCap.position.set(0, headCenterY + 0.008 * S, -0.012 * S);
  hairCap.rotation.x = -0.34;
  headOffset.add(hairCap);
  hairCapGeo.dispose();

  // Rear bob skirt wrapping back of head (-Z)
  const hairBackGeo = new THREE.SphereGeometry(L.rHead * 1.055, 24, 16, Math.PI * 0.85, Math.PI * 1.30, Math.PI * 0.28, Math.PI * 0.56);
  const hairBack = makeMesh('kokeshi_hair_back_bob', hairBackGeo, matHair);
  hairBack.position.set(0, headCenterY - 0.004 * S, -0.008 * S);
  headOffset.add(hairBack);
  hairBackGeo.dispose();

  // Asymmetric 3:7 parted fringe bangs
  for (const [bi, bx, by, bz, bw, bh, rz] of [
    [1, -0.056 * S, headCenterY + 0.118 * S, L.rHead * 0.88, 0.115 * S, 0.072 * S, 0.18],
    [2, 0.036 * S, headCenterY + 0.122 * S, L.rHead * 0.90, 0.095 * S, 0.068 * S, -0.10],
    [3, 0.105 * S, headCenterY + 0.102 * S, L.rHead * 0.80, 0.078 * S, 0.064 * S, -0.34]
  ]) {
    const bangGeo = makeRoundedBox(bw, bh, 0.036 * S, 0.014 * S, 2, 2.4);
    const bang = makeMesh(`kokeshi_hair_bang_${bi}`, bangGeo, matHair);
    bang.position.set(bx, by, bz);
    bang.rotation.set(-0.26, bx * 2.2, rz);
    headOffset.add(bang);
    bangGeo.dispose();
  }

  // Side cheek-framing hair locks
  for (const sx of [-1, 1]) {
    const lockGeo = makeTaperedTube(
      [
        [sx * L.rHead * 0.94, headCenterY + 0.06 * S, 0.04 * S],
        [sx * L.rHead * 1.00, headCenterY - 0.05 * S, 0.065 * S],
        [sx * L.rHead * 0.84, headCenterY - 0.145 * S, 0.072 * S]
      ],
      [0.034 * S, 0.038 * S, 0.022 * S],
      10, 8, { profile: 'round' }
    );
    headOffset.add(makeMesh(`kokeshi_hair_sidelock_${sx > 0 ? 'l' : 'r'}`, lockGeo, matHair));
    lockGeo.dispose();
  }

  // Top-back chignon bun + crimson silk mizuhiki band + rear bow
  const bunY = headCenterY + L.headH * 0.49;
  const bunZ = -0.055 * S;
  const bunGeo = makeSmoothBlob(0.088 * S, { wSeg: 14, hSeg: 10, amp: 0.03, freq: 2.5, scaleX: 1.08, scaleY: 0.82, scaleZ: 1.02, seed: 3 });
  const bunMesh = markNamedPart(makeMesh('kokeshi_hair_bun', bunGeo, matHair));
  bunMesh.position.set(0, bunY, bunZ);
  headOffset.add(bunMesh);
  bunGeo.dispose();

  const bunBand = makeMesh('kokeshi_bun_band', new THREE.TorusGeometry(0.074 * S, 0.013 * S, 8, 20), matKimono);
  bunBand.rotation.x = Math.PI / 2 - 0.24;
  bunBand.position.set(0, bunY - 0.036 * S, bunZ + 0.008 * S);
  headOffset.add(bunBand);

  const bunGoldRing = makeMesh('kokeshi_bun_gold_ring', new THREE.TorusGeometry(0.076 * S, 0.006 * S, 8, 20), matBrass);
  bunGoldRing.rotation.x = Math.PI / 2 - 0.24;
  bunGoldRing.position.set(0, bunY - 0.022 * S, bunZ + 0.006 * S);
  headOffset.add(bunGoldRing);

  // 5. Optional Asymmetric Floral Kanzashi Hair Ornament (Hero Asymmetry on +X)
  if (hasKanzashi) {
    const kBaseX = L.rHead * 0.84;
    const kBaseY = headCenterY + 0.095 * S;
    const kBaseZ = 0.082 * S;

    const pinShaftGeo = makeTaperedTube(
      [
        [0.015 * S, bunY - 0.01 * S, bunZ],
        [kBaseX * 0.72, kBaseY + 0.025 * S, kBaseZ * 0.45],
        [kBaseX + 0.028 * S, kBaseY + 0.010 * S, kBaseZ + 0.018 * S]
      ],
      [0.008 * S, 0.007 * S, 0.006 * S],
      8, 6, { profile: 'round' }
    );
    headOffset.add(makeMesh('kokeshi_kanzashi_pin', pinShaftGeo, matBrass));
    pinShaftGeo.dispose();

    const petalGeo = makeRoundedBox(0.038 * S, 0.026 * S, 0.014 * S, 0.009 * S, 2, 2.4);
    for (let pi = 0; pi < 5; pi++) {
      const ang = (pi / 5) * Math.PI * 2;
      const petal = makeMesh(`kokeshi_kanzashi_petal_${pi + 1}`, petalGeo, matPetal);
      petal.position.set(
        kBaseX + 0.022 * S + Math.cos(ang) * 0.008 * S,
        kBaseY + Math.sin(ang) * 0.026 * S,
        kBaseZ + Math.cos(ang) * 0.024 * S
      );
      petal.rotation.set(0, 0.85, ang);
      headOffset.add(petal);
    }
    petalGeo.dispose();

    const stamen = markNamedPart(makeMesh(
      'kokeshi_kanzashi_core',
      bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0))),
      matGlow,
      false
    ));
    stamen.position.set(kBaseX + 0.032 * S, kBaseY, kBaseZ + 0.010 * S);
    headOffset.add(stamen);

    const beadGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const [si, dz, len] of [[1, -0.018 * S, 0.11 * S], [2, 0.0, 0.14 * S], [3, 0.018 * S, 0.10 * S]]) {
      const strandGeo = makeTaperedTube(
        [
          [kBaseX + 0.022 * S, kBaseY - 0.018 * S, kBaseZ + dz],
          [kBaseX + 0.028 * S, kBaseY - len * 0.55, kBaseZ + dz + 0.004 * S],
          [kBaseX + 0.024 * S, kBaseY - len, kBaseZ + dz]
        ],
        [0.005 * S, 0.0045 * S, 0.004 * S],
        8, 6, { profile: 'round' }
      );
      headOffset.add(makeMesh(`kokeshi_kanzashi_strand_${si}`, strandGeo, matPetal));
      strandGeo.dispose();

      const bead = makeMesh(`kokeshi_kanzashi_bead_${si}`, beadGeo, matBrass);
      bead.position.set(kBaseX + 0.024 * S, kBaseY - len - 0.006 * S, kBaseZ + dz);
      headOffset.add(bead);
    }
    beadGeo.dispose();
  }

  // 6. Standard Showcase Socket & Analytical Colliders
  const crownTopY = L.headPivotY + headCenterY + L.headH * 0.50 + 0.14 * S;
  addSocket('label_anchor', animGroup, [0, crownTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_kokeshi_main',
    type: 'capsule',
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
// Asset: kokeshi_wooden_doll | Pack: holiday | OpenPoly3D V1.0 Recipe
// Traditional Japanese lathe-turned Kokeshi wooden doll with swivel head, obi bow, kanzashi floral hairpin, and optional lacquered display plinth.
// Rig: static_diorama + swivel head_pivot (Zeroed Rest Pose) | PBR: wood_natural / cloth_accent / metal_hardware / emissive_core

export const meta = {
  id: 'kokeshi_wooden_doll',
  name: 'Kokeshi Wooden Doll',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'placeable_tabletop', 'decorative_collectible', 'customizable_colorway'],
  sceneTags: ['kokeshi', 'japan', 'folk_art', 'wooden_doll', 'holiday', 'collectible', 'artisan_wood'],
  region: ['jp'],
  cameraPreset: { fov: 34, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.74 },
  socketDescriptions: {
    top_stack: 'Crown of the Kokeshi head for miniature hats or floating status icons',
    slot_1: 'Front-left corner of the display plinth for pairing small charms or tea cups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'naruko_crimson',
      options: ['naruko_crimson', 'tsugaru_indigo', 'sakura_blossom']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dollHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.72,
      step: 0.02
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasKanzashi: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    headTurnDeg: {
      type: 'number',
      group: 'state',
      default: 0,
      min: -30,
      max: 30,
      step: 5
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Naruko Crimson Kokeshi',
      values: { colorway: 'naruko_crimson', accentColor: '', dollHeight: 0.56, hasDisplayStand: true, hasKanzashi: true, headTurnDeg: 0, nightMode: false }
    },
    compact_min: {
      label: 'Minimalist Indigo Doll',
      values: { colorway: 'tsugaru_indigo', accentColor: '', dollHeight: 0.42, hasDisplayStand: false, hasKanzashi: false, headTurnDeg: 0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Sakura Display Doll',
      values: { colorway: 'sakura_blossom', accentColor: '', dollHeight: 0.72, hasDisplayStand: true, hasKanzashi: true, headTurnDeg: 15, nightMode: false }
    },
    night_or_state: {
      label: 'Moonlit Indigo Kokeshi',
      values: { colorway: 'tsugaru_indigo', accentColor: '#00E5FF', dollHeight: 0.58, hasDisplayStand: true, hasKanzashi: true, headTurnDeg: -15, nightMode: true }
    },
    alt_silhouette: {
      label: 'Standalone Sakura Figurine',
      values: { colorway: 'sakura_blossom', accentColor: '#FF9E2C', dollHeight: 0.62, hasDisplayStand: false, hasKanzashi: true, headTurnDeg: 20, nightMode: false }
    }
  },
  relatedAssets: [
    'daruma_lucky_doll',
    'japanese_paper_lantern',
    'lacquered_tea_tray',
    'maneki_neko_figurine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['naruko_crimson', 'tsugaru_indigo', 'sakura_blossom'], 'naruko_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dollHeight = clamp(options.dollHeight, 0.42, 0.72, 0.56);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const hasKanzashi = options.hasKanzashi !== undefined ? Boolean(options.hasKanzashi) : true;
  const headTurnDeg = clamp(options.headTurnDeg, -30, 30, 0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, dollHeight, hasDisplayStand, hasKanzashi, headTurnDeg, nightMode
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
    naruko_crimson: {
      wood: '#E8C99B',
      kimono: '#C93B4B',
      obi: '#9E2634',
      lacquer: '#231D20',
      standWood: '#4A261E',
      felt: '#B8333D',
      brass: '#D4A24C',
      petal: '#FFF3E4',
      gem: '#FF9E2C'
    },
    tsugaru_indigo: {
      wood: '#DCBA88',
      kimono: '#2F5FA8',
      obi: '#203E73',
      lacquer: '#1F1E26',
      standWood: '#2F2521',
      felt: '#274C82',
      brass: '#D8BD82',
      petal: '#E8F3FF',
      gem: '#00E5FF'
    },
    sakura_blossom: {
      wood: '#F0D9BC',
      kimono: '#DF6E84',
      obi: '#B3435E',
      lacquer: '#2A1F28',
      standWood: '#522C34',
      felt: '#C8536D',
      brass: '#E2AC72',
      petal: '#FFDCE5',
      gem: '#FF4F8B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.naruko_crimson;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = dollHeight / 0.56;
  const standW = 0.255 * S;
  const standD = 0.215 * S;
  const standFootH = 0.020 * S;
  const standSlabH = 0.036 * S;
  const standTopY = standFootH + standSlabH;
  const dollBaseY = hasDisplayStand ? standTopY - 0.006 * S : 0;

  const bodyH = 0.340 * S;
  const rFoot = 0.066 * S;
  const rLower = 0.074 * S;
  const rWaist = 0.061 * S;
  const rShoulder = 0.075 * S;
  const rNeck = 0.031 * S;

  const headH = 0.176 * S;
  const rHead = 0.098 * S;
  const neckY = dollBaseY + bodyH + 0.006 * S;
  const headTurnRad = (headTurnDeg * Math.PI) / 180;

  const L = strictLayout({
    S, standW, standD, standFootH, standSlabH, standTopY, dollBaseY,
    bodyH, rFoot, rLower, rWaist, rShoulder, rNeck, headH, rHead, neckY, headTurnRad
  });

  const matWood = makeMat('mat_kokeshi_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matKimono = makeMat('mat_kokeshi_kimono', 'primary_surface', {
    color: pal.kimono,
    roughness: 0.52,
    metalness: 0.03,
    aoMode: 'warm'
  });
  const matObi = makeMat('mat_kokeshi_obi', 'cloth_accent', {
    color: pal.obi,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matLacquer = makeMat('mat_kokeshi_lacquer', 'secondary_trim', {
    color: pal.lacquer,
    roughness: 0.32,
    metalness: 0.05
  });
  const matStandWood = makeMat('mat_kokeshi_stand', 'wood_natural', {
    color: pal.standWood,
    roughness: 0.42,
    metalness: 0.04
  });
  const matFelt = makeMat('mat_kokeshi_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_kokeshi_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matPetal = makeMat('mat_kokeshi_petal', 'cloth_accent', {
    color: pal.petal,
    roughness: 0.64,
    metalness: 0.02
  });
  const matGem = makeMat('mat_kokeshi_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.naruko_crimson;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_kokeshi_wood) matByName.mat_kokeshi_wood.color.set(p.wood);
    if (matByName.mat_kokeshi_kimono) matByName.mat_kokeshi_kimono.color.set(p.kimono);
    if (matByName.mat_kokeshi_obi) matByName.mat_kokeshi_obi.color.set(p.obi);
    if (matByName.mat_kokeshi_lacquer) matByName.mat_kokeshi_lacquer.color.set(p.lacquer);
    if (matByName.mat_kokeshi_stand) matByName.mat_kokeshi_stand.color.set(p.standWood);
    if (matByName.mat_kokeshi_felt) matByName.mat_kokeshi_felt.color.set(p.felt);
    if (matByName.mat_kokeshi_brass) matByName.mat_kokeshi_brass.color.set(p.brass);
    if (matByName.mat_kokeshi_petal) matByName.mat_kokeshi_petal.color.set(p.petal);
    if (matByName.mat_kokeshi_gem) {
      matByName.mat_kokeshi_gem.color.set(gHex);
      setDayEmissive(matByName.mat_kokeshi_gem, gHex, 0.14);
      setNightEmissive(matByName.mat_kokeshi_gem, gHex, 1.35);
    }
  });

  // ---- 1. Optional Lacquered Display Plinth (Kazaridai) ----
  if (hasDisplayStand) {
    const plinthGeo = makeRecessedPanel(L.standW, L.standSlabH, L.standD, 0.024 * S, 0.008 * S, 0.006 * S, { upAxis: '+y' });
    const plinthMesh = markNamedPart(makeMesh('kokeshi_display_plinth', plinthGeo, matStandWood));
    plinthMesh.position.set(0, L.standFootH + L.standSlabH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const feltGeo = makeRoundedBox(L.standW - 0.052 * S, 0.004 * S, L.standD - 0.052 * S, 0.002 * S, 1, roleProfile.smoothness);
    const feltMesh = makeMesh('plinth_felt_inlay', feltGeo, matFelt);
    feltMesh.position.set(0, L.standTopY - 0.006 * S, 0);
    animGroup.add(feltMesh);
    feltGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.standFootH + 0.004 * S, 0.044 * S, 0.007 * S, 1, 2.5));
    const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.012 * S, 0.026 * S, 0.003 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matLacquer);
        foot.position.set(sx * (L.standW * 0.5 - 0.032 * S), L.standFootH * 0.5, sz * (L.standD * 0.5 - 0.032 * S));
        animGroup.add(foot);

        const cornerTrim = makeMesh(`plinth_trim_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, trimGeo, matBrass);
        cornerTrim.position.set(sx * (L.standW * 0.5 - 0.010 * S), L.standFootH + L.standSlabH * 0.5, sz * (L.standD * 0.5 - 0.010 * S));
        animGroup.add(cornerTrim);
      }
    }
    footGeo.dispose();
    trimGeo.dispose();

    // Wooden Kifuda Nameplate resting on front-right plinth edge
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.068 * S, 0.012 * S, 0.003 * S, 1, 2.6));
    const plaqueMesh = markNamedPart(makeMesh('plinth_kifuda_plaque', plaqueGeo, matWood));
    plaqueMesh.position.set(-L.standW * 0.34, L.standTopY + 0.028 * S, L.standD * 0.30);
    plaqueMesh.rotation.set(-0.22, 0.28, 0);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const plaqueBaseGeo = makeRoundedBox(0.052 * S, 0.012 * S, 0.026 * S, 0.003 * S, 1, 2.5);
    const plaqueBase = makeMesh('plinth_kifuda_holder', plaqueBaseGeo, matLacquer);
    plaqueBase.position.set(-L.standW * 0.34, L.standTopY + 0.002 * S, L.standD * 0.30);
    plaqueBase.rotation.y = 0.28;
    animGroup.add(plaqueBase);
    plaqueBaseGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_kokeshi_plaque_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E3F24';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#241B18';
      ctx2d.font = 'bold 46px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('KOKESHI', w * 0.5, h * 0.34, w - 36);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(w * 0.34, h * 0.58, w * 0.32, h * 0.24);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px serif';
      ctx2d.fillText('JP', w * 0.5, h * 0.70, w * 0.28);
    }, { width: 256, height: 384, roughness: 0.62, metalness: 0.02 });
    mountSurfaceDecal('kifuda_front_label', plaqueMesh, matPlaqueDecal, [0.038 * S, 0.058 * S], {
      face: '+z',
      surfaceOffset: 0.0025 * S,
      parent: animGroup
    });

    addSocket('slot_1', animGroup, [L.standW * 0.32, L.standTopY - 0.004 * S, L.standD * 0.26], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  // ---- 2. Lathe-Turned Wooden Body & Kimono Layers ----
  const bodyProfile = [
    [0, 0],
    [L.rFoot * 0.94, 0],
    [L.rFoot, 0.014 * S],
    [L.rLower, 0.075 * S],
    [L.rLower * 0.96, 0.145 * S],
    [L.rWaist, 0.205 * S],
    [L.rShoulder * 0.96, 0.275 * S],
    [L.rShoulder, 0.305 * S],
    [L.rShoulder * 0.78, 0.328 * S],
    [L.rNeck, L.bodyH],
    [0, L.bodyH]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, 28);
  const bodyMesh = markNamedPart(makeMesh('kokeshi_wood_body', bodyGeo, matWood));
  bodyMesh.position.set(0, L.dollBaseY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Painted Lower Kimono Hem Band (stepped proud >= 0.006*S)
  const hemProfile = [
    [0, 0.012 * S],
    [L.rFoot + 0.006 * S, 0.014 * S],
    [L.rLower + 0.006 * S, 0.076 * S],
    [L.rLower * 0.98 + 0.006 * S, 0.135 * S],
    [0, 0.138 * S]
  ];
  const hemGeo = makeLatheProfile(hemProfile, 28);
  const hemMesh = markNamedPart(makeMesh('kokeshi_kimono_skirt', hemGeo, matKimono));
  hemMesh.position.set(0, L.dollBaseY, 0);
  animGroup.add(hemMesh);
  hemGeo.dispose();

  // Rokuro-sen Lathe-Turned Decorative Rings (Hem & Shoulder)
  const hemRingGeo = new THREE.TorusGeometry(L.rFoot + 0.004 * S, 0.0055 * S, 8, 28);
  const hemRing = makeMesh('kokeshi_hem_ring', hemRingGeo, matBrass);
  hemRing.rotation.x = Math.PI / 2;
  hemRing.position.set(0, L.dollBaseY + 0.020 * S, 0);
  animGroup.add(hemRing);
  hemRingGeo.dispose();

  const shoulderRingGeo = new THREE.TorusGeometry(L.rShoulder * 0.90, 0.0065 * S, 8, 28);
  const shoulderRing = makeMesh('kokeshi_collar_ring', shoulderRingGeo, matKimono);
  shoulderRing.rotation.x = Math.PI / 2;
  shoulderRing.position.set(0, L.dollBaseY + 0.314 * S, 0);
  animGroup.add(shoulderRing);
  shoulderRingGeo.dispose();

  // Painted Floral Kimono Motif Decal on Front Skirt
  const matFloralDecal = makeCanvasDecal('mat_kokeshi_floral_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const drawBlossom = (cx, cy, rad, petalCol, coreCol) => {
      ctx2d.fillStyle = petalCol;
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
        ctx2d.beginPath();
        ctx2d.ellipse(cx + Math.cos(a) * rad * 0.56, cy + Math.sin(a) * rad * 0.56, rad * 0.34, rad * 0.24, a, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.fillStyle = coreCol;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.24, 0, Math.PI * 2);
      ctx2d.fill();
    };
    ctx2d.strokeStyle = '#E8C99B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.18, h * 0.84);
    ctx2d.quadraticCurveTo(w * 0.48, h * 0.52, w * 0.80, h * 0.22);
    ctx2d.stroke();
    drawBlossom(w * 0.50, h * 0.48, w * 0.20, '#FFF4E6', '#F2B83B');
    drawBlossom(w * 0.28, h * 0.68, w * 0.13, '#FFD4DC', '#D4A24C');
    drawBlossom(w * 0.72, h * 0.30, w * 0.12, '#FFF4E6', '#D4A24C');
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.04 });
  mountSurfaceDecal('kokeshi_kimono_floral', hemMesh, matFloralDecal, [0.092 * S, 0.092 * S], {
    face: '+z',
    offsetUV: [0, 0.002 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Obi Sash Around Waist (proud >= 0.010*S over trunk)
  const obiY0 = 0.148 * S;
  const obiY1 = 0.232 * S;
  const obiProfile = [
    [0, obiY0],
    [L.rLower * 0.94 + 0.010 * S, obiY0 + 0.006 * S],
    [L.rWaist + 0.013 * S, (obiY0 + obiY1) * 0.5],
    [L.rWaist + 0.012 * S, obiY1 - 0.006 * S],
    [0, obiY1]
  ];
  const obiGeo = makeLatheProfile(obiProfile, 28);
  const obiMesh = markNamedPart(makeMesh('kokeshi_obi_sash', obiGeo, matObi));
  obiMesh.position.set(0, L.dollBaseY, 0);
  animGroup.add(obiMesh);
  obiGeo.dispose();

  // Obi-jime Cord & Front Obidome Clasp + Glowing Accent Gem
  const cordGeo = new THREE.TorusGeometry(L.rWaist + 0.015 * S, 0.0055 * S, 8, 28);
  const cordMesh = makeMesh('kokeshi_obi_cord', cordGeo, matBrass);
  cordMesh.rotation.x = Math.PI / 2;
  cordMesh.position.set(0, L.dollBaseY + 0.190 * S, 0);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.014 * S, 0.005 * S, 1, 2.4));
  const claspMesh = markNamedPart(makeMesh('kokeshi_obidome_clasp', claspGeo, matBrass));
  claspMesh.position.set(0, L.dollBaseY + 0.190 * S, L.rWaist + 0.018 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const obiGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
  const obiGem = makeMesh('kokeshi_obidome_gem', obiGemGeo, matGem, false);
  obiGem.position.set(0, L.dollBaseY + 0.190 * S, L.rWaist + 0.026 * S);
  animGroup.add(obiGem);
  obiGemGeo.dispose();

  // Back-3/4 Detail: Sculpted Otaiko Obi Bow & Trailing Ribbon Tails
  const bowCushionGeo = makeRoundedBox(0.088 * S, 0.068 * S, 0.034 * S, 0.012 * S, 2, 2.3);
  const bowCushion = markNamedPart(makeMesh('kokeshi_obi_bow', bowCushionGeo, matObi));
  bowCushion.position.set(0, L.dollBaseY + 0.190 * S, -(L.rWaist + 0.022 * S));
  animGroup.add(bowCushion);
  bowCushionGeo.dispose();

  const bowKnotGeo = makeRoundedBox(0.024 * S, 0.036 * S, 0.022 * S, 0.007 * S, 1, 2.4);
  const bowKnot = makeMesh('kokeshi_obi_bow_knot', bowKnotGeo, matBrass);
  bowKnot.position.set(0, L.dollBaseY + 0.190 * S, -(L.rWaist + 0.034 * S));
  animGroup.add(bowKnot);
  bowKnotGeo.dispose();

  const tailGeo = makeRoundedBox(0.028 * S, 0.095 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (const [tIdx, sx] of [-1, 1].entries()) {
    const tail = makeMesh(`kokeshi_obi_tail_${tIdx === 0 ? 'r' : 'l'}`, tailGeo, matObi);
    tail.position.set(sx * 0.024 * S, L.dollBaseY + 0.130 * S, -(L.rLower + 0.016 * S));
    tail.rotation.set(-0.10, 0, sx * 0.18);
    animGroup.add(tail);
  }
  tailGeo.dispose();

  // ---- 3. Swivel Head Pivot (Naruko Tenon Joint, Zeroed Rest Pose) ----
  const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', animGroup, [0, L.neckY, 0], {
    role: 'head_look',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y', 'x'],
    limitsDeg: { y: [-45, 45], x: [-8, 8] }
  }));
  const headOffset = makeOffsetGroup(headPivot, 'head_turn_offset', { rot: [0, L.headTurnRad, 0] });

  // Turned Wood Neck Tenon Bridge (embedded into both body and head)
  const tenonGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rNeck * 0.92, -0.022 * S],
    [L.rNeck * 0.86, 0.024 * S],
    [0, 0.024 * S]
  ], 18);
  const tenonMesh = makeMesh('kokeshi_neck_tenon', tenonGeo, matWood);
  headOffset.add(tenonMesh);
  tenonGeo.dispose();

  // Lathe-Turned Oblate Wooden Head
  const headProfile = [
    [0, 0.002 * S],
    [L.rHead * 0.42, 0.004 * S],
    [L.rHead * 0.78, 0.024 * S],
    [L.rHead * 0.97, 0.056 * S],
    [L.rHead, 0.090 * S],
    [L.rHead * 0.94, 0.128 * S],
    [L.rHead * 0.72, 0.158 * S],
    [L.rHead * 0.36, 0.173 * S],
    [0, L.headH]
  ];
  const headGeo = makeLatheProfile(headProfile, 30);
  const headMesh = markNamedPart(makeMesh('kokeshi_wood_head', headGeo, matWood));
  headOffset.add(headMesh);
  headGeo.dispose();

  // Traditional Painted Kokeshi Face Decal (512x512 RGBA)
  const matFaceDecal = makeCanvasDecal('mat_kokeshi_face_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    // Soft peach blush circles
    ctx2d.fillStyle = 'rgba(242, 118, 108, 0.46)';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.25, h * 0.62, w * 0.11, h * 0.075, 0, 0, Math.PI * 2);
    ctx2d.ellipse(w * 0.75, h * 0.62, w * 0.11, h * 0.075, 0, 0, Math.PI * 2);
    ctx2d.fill();

    // Fine arched eyebrows
    ctx2d.strokeStyle = '#241B18';
    ctx2d.lineWidth = 7;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.32);
    ctx2d.quadraticCurveTo(w * 0.33, h * 0.25, w * 0.42, h * 0.31);
    ctx2d.moveTo(w * 0.58, h * 0.31);
    ctx2d.quadraticCurveTo(w * 0.67, h * 0.25, w * 0.78, h * 0.32);
    ctx2d.stroke();

    // Gentle smiling crescent Kokeshi eyes
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.23, h * 0.47);
    ctx2d.quadraticCurveTo(w * 0.33, h * 0.39, w * 0.42, h * 0.47);
    ctx2d.moveTo(w * 0.58, h * 0.47);
    ctx2d.quadraticCurveTo(w * 0.67, h * 0.39, w * 0.77, h * 0.47);
    ctx2d.stroke();

    // Tiny vermilion rosebud mouth
    ctx2d.fillStyle = '#D43844';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.50, h * 0.72, w * 0.052, h * 0.036, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.38)';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.485, h * 0.708, w * 0.018, h * 0.010, 0, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 512, roughness: 0.44, metalness: 0.02 });
  mountSurfaceDecal('kokeshi_face_paint', headMesh, matFaceDecal, [0.132 * S, 0.104 * S], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: headOffset
  });

  // Lacquered Black Hair Cap, Scalloped Bangs, Side Locks & Rear Chignon Bun
  const hairCapProfile = [
    [0, 0.048 * S],
    [L.rHead * 1.045, 0.056 * S],
    [L.rHead * 1.075, 0.094 * S],
    [L.rHead * 1.015, 0.136 * S],
    [L.rHead * 0.78, 0.168 * S],
    [L.rHead * 0.38, 0.183 * S],
    [0, L.headH + 0.010 * S]
  ];
  const hairCapGeo = makeLatheProfile(hairCapProfile, 28);
  const hairCapMesh = markNamedPart(makeMesh('kokeshi_hair_cap', hairCapGeo, matLacquer));
  hairCapMesh.position.set(0, 0.006 * S, -0.010 * S);
  hairCapMesh.rotation.x = -0.26;
  headOffset.add(hairCapMesh);
  hairCapGeo.dispose();

  const bangGeo = makeRoundedBox(0.034 * S, 0.036 * S, 0.018 * S, 0.007 * S, 1, 2.3);
  for (const [bIdx, bx, by, bz, ry] of [
    [1, -0.034 * S, 0.138 * S, 0.076 * S, -0.34],
    [2, 0, 0.142 * S, 0.083 * S, 0],
    [3, 0.034 * S, 0.138 * S, 0.076 * S, 0.34]
  ]) {
    const bang = makeMesh(`kokeshi_hair_bang_${bIdx}`, bangGeo, matLacquer);
    bang.position.set(bx, by, bz);
    bang.rotation.set(-0.28, ry, 0);
    headOffset.add(bang);
  }
  bangGeo.dispose();

  const sideLockGeo = makeRoundedBox(0.022 * S, 0.096 * S, 0.038 * S, 0.009 * S, 1, 2.3);
  for (const sx of [-1, 1]) {
    const lock = makeMesh(`kokeshi_hair_lock_${sx > 0 ? 'l' : 'r'}`, sideLockGeo, matLacquer);
    lock.position.set(sx * (L.rHead * 0.96), 0.086 * S, 0.012 * S);
    lock.rotation.set(0.06, sx * 0.12, sx * -0.08);
    headOffset.add(lock);
  }
  sideLockGeo.dispose();

  // Rear Topknot Chignon Bun & Red/Gold Hair Tie (Back-3/4 & Top-Down Polish)
  const bunGeo = makeSmoothBlob(0.044 * S, { wSeg: 14, hSeg: 10, amp: 0.03, freq: 2.0, scaleX: 1.05, scaleY: 0.92, scaleZ: 0.85, seed: 11 });
  const bunMesh = markNamedPart(makeMesh('kokeshi_hair_bun', bunGeo, matLacquer));
  bunMesh.position.set(0, 0.132 * S, -(L.rHead * 0.92));
  headOffset.add(bunMesh);
  bunGeo.dispose();

  const bunTieGeo = new THREE.TorusGeometry(0.034 * S, 0.0065 * S, 8, 20);
  const bunTie = makeMesh('kokeshi_bun_tie', bunTieGeo, matKimono);
  bunTie.position.set(0, 0.128 * S, -(L.rHead * 0.78));
  bunTie.rotation.x = 0.36;
  headOffset.add(bunTie);
  bunTieGeo.dispose();

  // ---- 4. Optional Asymmetric Tsumami Kanzashi Floral Hairpin ----
  if (hasKanzashi) {
    const kAnchorX = L.rHead * 0.74;
    const kAnchorY = 0.144 * S;
    const kAnchorZ = 0.026 * S;

    makeStrutBetween(
      'kokeshi_kanzashi_pin',
      [kAnchorX - 0.038 * S, kAnchorY - 0.018 * S, kAnchorZ - 0.016 * S],
      [kAnchorX + 0.044 * S, kAnchorY + 0.032 * S, kAnchorZ + 0.012 * S],
      [0.0045 * S, 0.0032 * S],
      matBrass,
      { parent: headOffset }
    );

    const petalGeo = makeRoundedBox(0.022 * S, 0.028 * S, 0.009 * S, 0.004 * S, 1, 2.2);
    for (let pi = 0; pi < 5; pi++) {
      const ang = (pi * Math.PI * 2) / 5;
      const petal = makeMesh(`kokeshi_kanzashi_petal_${pi + 1}`, petalGeo, matPetal);
      petal.position.set(
        kAnchorX + 0.012 * S + Math.cos(ang) * 0.004 * S,
        kAnchorY + Math.sin(ang) * 0.016 * S,
        kAnchorZ + Math.cos(ang) * 0.016 * S
      );
      petal.rotation.set(ang, 1.05, 0.25);
      headOffset.add(petal);
    }
    petalGeo.dispose();

    const stamenGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    const stamen = markNamedPart(makeMesh('kokeshi_kanzashi_stamen', stamenGeo, matGem, false));
    stamen.position.set(kAnchorX + 0.018 * S, kAnchorY, kAnchorZ + 0.004 * S);
    headOffset.add(stamen);
    stamenGeo.dispose();

    for (const [ti, dz, len] of [[1, -0.006 * S, 0.068 * S], [2, 0.010 * S, 0.052 * S]]) {
      const tasselPts = [
        [kAnchorX + 0.014 * S, kAnchorY - 0.010 * S, kAnchorZ + dz],
        [kAnchorX + 0.020 * S, kAnchorY - len * 0.52, kAnchorZ + dz + 0.004 * S],
        [kAnchorX + 0.022 * S, kAnchorY - len, kAnchorZ + dz + 0.006 * S]
      ];
      const tasselGeo = makeTaperedTube(tasselPts, [0.0045 * S, 0.0055 * S, 0.003 * S], 8, 8, { profile: 'round' });
      const tassel = makeMesh(`kokeshi_kanzashi_tassel_${ti}`, tasselGeo, ti === 1 ? matKimono : matBrass);
      headOffset.add(tassel);
      tasselGeo.dispose();
    }
  }

  // ---- 5. Standard Sockets & Physics Collider ----
  addSocket('top_stack', headOffset, [0, L.headH + 0.014 * S, 0], [0, 0, 0], {
    accepts: ['hat', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_kokeshi_doll',
    type: hasDisplayStand ? 'box' : 'capsule',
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
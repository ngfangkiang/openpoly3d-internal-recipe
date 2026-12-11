// Asset: cobweb_corner_drape | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted 90-degree dungeon corner cobweb drape with catenary silk rings, gossamer veils,
// chamfered stone/timber corner mount, silk cocoon, dewdrops, and optional cave spider resident.

export const meta = {
  id: 'cobweb_corner_drape',
  name: 'Cobweb Corner Drape',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'corner_drape', 'atmospheric_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'cobweb', 'spiderweb', 'corner', 'drape', 'gothic', 'crypt', 'spooky'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    corner_apex: 'Upper 90-degree corner keystone mount for hanging lanterns or spore VFX',
    web_perch: 'Front-center web face for attaching small trapped props or glowing wisps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'dusty_crypt',
      options: ['dusty_crypt', 'moonlit_silk', 'cursed_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drapeSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.55,
      step: 0.05
    },
    ringCount: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    hasSpiderResident: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCornerMasonry: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Dusty Crypt Corner',
      values: {
        colorway: 'dusty_crypt',
        accentColor: '',
        drapeSpan: 1.15,
        ringCount: 6,
        hasSpiderResident: true,
        hasCornerMasonry: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Bare Wall Small Web',
      values: {
        colorway: 'dusty_crypt',
        accentColor: '',
        drapeSpan: 0.85,
        ringCount: 4,
        hasSpiderResident: false,
        hasCornerMasonry: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Ancient Brood Canopy',
      values: {
        colorway: 'cursed_amber',
        accentColor: '',
        drapeSpan: 1.55,
        ringCount: 8,
        hasSpiderResident: true,
        hasCornerMasonry: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Moonlit Glow Web',
      values: {
        colorway: 'moonlit_silk',
        accentColor: '#00E5FF',
        drapeSpan: 1.25,
        ringCount: 7,
        hasSpiderResident: true,
        hasCornerMasonry: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Abandoned Masonry Drape',
      values: {
        colorway: 'cursed_amber',
        accentColor: '#FF9E2C',
        drapeSpan: 1.35,
        ringCount: 5,
        hasSpiderResident: false,
        hasCornerMasonry: true,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'dungeon_iron_shackles',
    'mossy_stone_column',
    'spider_egg_sac_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeSubdividedSheet,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['dusty_crypt', 'moonlit_silk', 'cursed_amber'], 'dusty_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drapeSpan = clamp(options.drapeSpan, 0.85, 1.55, 1.15);
  const ringCount = clampInt(options.ringCount, 4, 8, 6);
  const hasSpiderResident = options.hasSpiderResident !== undefined ? Boolean(options.hasSpiderResident) : true;
  const hasCornerMasonry = options.hasCornerMasonry !== undefined ? Boolean(options.hasCornerMasonry) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    accentColor,
    drapeSpan,
    ringCount,
    hasSpiderResident,
    hasCornerMasonry,
    nightMode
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
    dusty_crypt: {
      silk: '#E7E4DC',
      veil: '#D6D2C6',
      stone: '#6B727E',
      wood: '#5C402B',
      iron: '#39404A',
      spider: '#2F2B38',
      cocoon: '#CFC8B8',
      glow: '#8EF7FF'
    },
    moonlit_silk: {
      silk: '#E8F3FA',
      veil: '#C6DFEE',
      stone: '#5B677B',
      wood: '#453B4D',
      iron: '#364354',
      spider: '#283148',
      cocoon: '#D3E1EC',
      glow: '#00E5FF'
    },
    cursed_amber: {
      silk: '#EFE3CE',
      veil: '#DECBA8',
      stone: '#6E665E',
      wood: '#5A3722',
      iron: '#433832',
      spider: '#3B2328',
      cocoon: '#D8C29F',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.dusty_crypt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = drapeSpan / 1.15;
  const armLen = drapeSpan * 0.86;
  const drapeH = drapeSpan * 0.96;
  const topY = drapeH + 0.08 * S;
  const wallThick = 0.088 * S;
  const beamH = 0.082 * S;
  const beamThick = 0.094 * S;
  const spineHalfW = 0.062 * S;
  const rStrand = 0.0082 * S;
  const rRing = 0.0052 * S;
  const rDew = 0.013 * S;
  const L = strictLayout({
    S,
    armLen,
    drapeH,
    topY,
    wallThick,
    beamH,
    beamThick,
    spineHalfW,
    rStrand,
    rRing,
    rDew,
    ringCount,
    hasSpiderResident,
    hasCornerMasonry
  });

  const matSilk = makeMat('mat_cobweb_silk', 'cloth_accent', {
    color: pal.silk,
    roughness: 0.62,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matVeil = makeMat('mat_cobweb_veil', 'cloth_accent', {
    color: pal.veil,
    roughness: 0.48,
    metalness: 0.02,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const matStone = makeMat('mat_corner_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWood = makeMat('mat_corner_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_iron_anchor', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matSpider = makeMat('mat_spider_body', 'organic_skin', {
    color: pal.spider,
    roughness: 0.36,
    metalness: 0.08,
    microTexture: true,
    microKind: 'scales'
  });
  const matCocoon = makeMat('mat_silk_cocoon', 'cloth_accent', {
    color: pal.cocoon,
    roughness: 0.78,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matDew = makeMat('mat_dew_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.10,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.dusty_crypt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cobweb_silk) matByName.mat_cobweb_silk.color.set(p.silk);
    if (matByName.mat_cobweb_veil) matByName.mat_cobweb_veil.color.set(p.veil);
    if (matByName.mat_corner_stone) matByName.mat_corner_stone.color.set(p.stone);
    if (matByName.mat_corner_wood) matByName.mat_corner_wood.color.set(p.wood);
    if (matByName.mat_iron_anchor) matByName.mat_iron_anchor.color.set(p.iron);
    if (matByName.mat_spider_body) matByName.mat_spider_body.color.set(p.spider);
    if (matByName.mat_silk_cocoon) matByName.mat_silk_cocoon.color.set(p.cocoon);
    if (matByName.mat_dew_glow) {
      matByName.mat_dew_glow.color.set(gHex);
      setDayEmissive(matByName.mat_dew_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_dew_glow, gHex, 1.45);
    }
  });

  const INV_SQRT2 = Math.SQRT1_2;
  const evalWallPt = (sideSign, distAlongWall, yPos, inwardOffset = 0) => {
    const ux = sideSign * INV_SQRT2;
    const uz = INV_SQRT2;
    const nx = -sideSign * INV_SQRT2;
    const nz = INV_SQRT2;
    return [
      ux * distAlongWall + nx * inwardOffset,
      yPos,
      uz * distAlongWall + nz * inwardOffset
    ];
  };

  // --- Primary Corner Anchor Hardware & Optional Carved Stone/Timber Corner ---
  const cornerSpineH = L.drapeH + 0.08 * S;
  const spineGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.spineHalfW * 2, cornerSpineH, L.spineHalfW * 2, 0.016 * S, 2, 2.35)
  );
  const spineMesh = markNamedPart(
    makeMesh('corner_anchor_spine', spineGeo, L.hasCornerMasonry ? matStone : matIron)
  );
  spineMesh.rotation.y = Math.PI * 0.25;
  spineMesh.position.set(0, L.topY - cornerSpineH * 0.5 + 0.02 * S, 0);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const ironCapGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.spineHalfW * 2.35, 0.095 * S, L.spineHalfW * 2.35, 0.014 * S, 2, 2.4)
  );
  const ironCap = markNamedPart(makeMesh('corner_iron_keystone', ironCapGeo, matIron));
  ironCap.rotation.y = Math.PI * 0.25;
  ironCap.position.set(0, L.topY + 0.015 * S, 0.008 * S);
  animGroup.add(ironCap);
  ironCapGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const [ri, rx, ry, rz] of [
    [1, -0.045, 0.018, 0.068],
    [2, 0.045, 0.018, 0.068],
    [3, 0, -0.025, 0.085]
  ]) {
    const rv = makeMesh(`keystone_rivet_${ri}`, rivetGeo, matIron);
    rv.position.set(rx * S, L.topY + ry * S, rz * S);
    animGroup.add(rv);
  }

  for (const [sideIdx, sideSign] of [-1, 1].entries()) {
    const tag = sideSign < 0 ? 'l' : 'r';
    const rotY = sideSign < 0 ? Math.PI * 0.25 : -Math.PI * 0.25;
    const beamLen = L.armLen - L.spineHalfW * 0.65;
    const beamMidDist = L.spineHalfW * 0.65 + beamLen * 0.5;

    const beamGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(
        beamLen,
        L.hasCornerMasonry ? L.beamH : 0.036 * S,
        L.hasCornerMasonry ? L.beamThick : 0.036 * S,
        0.010 * S,
        2,
        2.35
      )
    );
    const beamPos = evalWallPt(sideSign, beamMidDist, L.topY + 0.005 * S, 0);
    const beamMesh = markNamedPart(
      makeMesh(`corner_rafter_${tag}`, beamGeo, L.hasCornerMasonry ? matWood : matIron)
    );
    beamMesh.position.set(beamPos[0], beamPos[1], beamPos[2]);
    beamMesh.rotation.y = rotY;
    beamMesh.rotation.z = sideSign * (0.012 + rand() * 0.015);
    animGroup.add(beamMesh);
    beamGeo.dispose();

    const endCapPos = evalWallPt(sideSign, L.armLen + 0.005 * S, L.topY + 0.005 * S, 0);
    const capGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.055 * S, L.hasCornerMasonry ? L.beamH + 0.016 * S : 0.048 * S, L.hasCornerMasonry ? L.beamThick + 0.016 * S : 0.048 * S, 0.010 * S, 1, 2.4)
    );
    const capMesh = makeMesh(`rafter_iron_cap_${tag}`, capGeo, matIron);
    capMesh.position.set(endCapPos[0], endCapPos[1], endCapPos[2]);
    capMesh.rotation.y = rotY;
    animGroup.add(capMesh);
    capGeo.dispose();

    if (L.hasCornerMasonry) {
      const stoneRows = [
        { dist: L.armLen * 0.42, len: L.armLen * 0.62, y: L.topY - 0.14 * S, h: 0.14 * S },
        { dist: L.armLen * 0.30, len: L.armLen * 0.44, y: L.topY - 0.32 * S, h: 0.15 * S },
        { dist: L.armLen * 0.21, len: L.armLen * 0.28, y: L.topY - 0.51 * S, h: 0.16 * S },
        { dist: L.armLen * 0.15, len: L.armLen * 0.18, y: L.topY - 0.72 * S, h: 0.17 * S }
      ];
      for (const [rowIdx, row] of stoneRows.entries()) {
        const stW = row.len;
        const stD = L.wallThick - rowIdx * 0.004 * S;
        const stGeo = bakeConvexEdgeHighlight(
          makeRoundedBox(stW, row.h, stD, 0.015 * S, 2, 2.45)
        );
        const stPos = evalWallPt(sideSign, L.spineHalfW * 0.55 + row.dist * 0.85, row.y, -0.018 * S);
        const stMesh = makeMesh(`corner_quoin_${tag}_${rowIdx + 1}`, stGeo, matStone);
        stMesh.position.set(stPos[0], stPos[1], stPos[2]);
        stMesh.rotation.y = rotY;
        stMesh.rotation.x = (rand() - 0.5) * 0.035;
        stMesh.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(stMesh);
        stGeo.dispose();
      }
    } else {
      const pinOffsets = [
        [L.armLen * 0.76, L.topY - L.drapeH * 0.34],
        [L.armLen * 0.46, L.topY - L.drapeH * 0.66]
      ];
      const strutGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(0.028 * S, 0.028 * S, 0.055 * S, 0.006 * S, 1, 2.4)
      );
      for (const [pIdx, [pDist, pY]] of pinOffsets.entries()) {
        const pPos = evalWallPt(sideSign, pDist, pY, 0.008 * S);
        const pin = makeMesh(`wall_anchor_pin_${tag}_${pIdx + 1}`, strutGeo, matIron);
        pin.position.set(pPos[0], pPos[1], pPos[2]);
        pin.rotation.y = rotY;
        animGroup.add(pin);

        const wireTie = makeTaperedTube(
          [
            evalWallPt(sideSign, pDist, L.topY - 0.01 * S, 0.005 * S),
            evalWallPt(sideSign, pDist * 0.96, (L.topY + pY) * 0.5, 0.015 * S),
            pPos
          ],
          [L.rStrand * 0.85, L.rStrand * 0.75, L.rStrand * 0.85],
          8,
          5
        );
        animGroup.add(makeMesh(`wall_anchor_stay_${tag}_${pIdx + 1}`, wireTie, matSilk, false));
        wireTie.dispose();
      }
      strutGeo.dispose();
    }
    void sideIdx;
  }

  if (L.hasCornerMasonry) {
    const matRuneDecal = makeCanvasDecal('mat_corner_rune_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C9B38C';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.12);
      ctx2d.lineTo(w * 0.84, h * 0.5);
      ctx2d.lineTo(w * 0.5, h * 0.88);
      ctx2d.lineTo(w * 0.16, h * 0.5);
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.22);
      ctx2d.lineTo(w * 0.5, h * 0.78);
      ctx2d.moveTo(w * 0.28, h * 0.5);
      ctx2d.lineTo(w * 0.72, h * 0.5);
      ctx2d.stroke();
    }, { width: 128, height: 128, roughness: 0.65, metalness: 0.15 });
    mountSurfaceDecal('corner_keystone_rune', ironCap, matRuneDecal, [0.068 * S, 0.068 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  rivetGeo.dispose();

  // --- Hero Cobweb Radial Strands (7-spoke corner fan with natural catenary sag) ---
  const hubPt = [0, L.topY - 0.045 * S, 0.065 * S];
  const radialSpecs = [
    { end: evalWallPt(-1, L.armLen * 0.92, L.topY - 0.015 * S, 0.025 * S), sagY: 0.045 * S, bulgeZ: 0.03 * S },
    { end: evalWallPt(-1, L.armLen * 0.76, L.topY - L.drapeH * 0.34, 0.022 * S), sagY: 0.058 * S, bulgeZ: 0.065 * S },
    { end: evalWallPt(-1, L.armLen * 0.46, L.topY - L.drapeH * 0.66, 0.022 * S), sagY: 0.052 * S, bulgeZ: 0.085 * S },
    { end: [0, L.topY - L.drapeH * 0.90, 0.068 * S], sagY: 0.025 * S, bulgeZ: 0.115 * S },
    { end: evalWallPt(1, L.armLen * 0.46, L.topY - L.drapeH * 0.66, 0.022 * S), sagY: 0.052 * S, bulgeZ: 0.085 * S },
    { end: evalWallPt(1, L.armLen * 0.76, L.topY - L.drapeH * 0.34, 0.022 * S), sagY: 0.058 * S, bulgeZ: 0.065 * S },
    { end: evalWallPt(1, L.armLen * 0.92, L.topY - 0.015 * S, 0.025 * S), sagY: 0.045 * S, bulgeZ: 0.03 * S }
  ];

  const evalRadialPt = (specIdx, u) => {
    const spec = radialSpecs[specIdx];
    const x = hubPt[0] + (spec.end[0] - hubPt[0]) * u;
    const yBase = hubPt[1] + (spec.end[1] - hubPt[1]) * u;
    const zBase = hubPt[2] + (spec.end[2] - hubPt[2]) * u;
    const arch = Math.sin(u * Math.PI);
    return [x, yBase - spec.sagY * arch, zBase + spec.bulgeZ * arch];
  };

  for (const [rIdx, spec] of radialSpecs.entries()) {
    const pts = [];
    for (let k = 0; k <= 5; k++) {
      pts.push(evalRadialPt(rIdx, k / 5));
    }
    const strandGeo = makeTaperedTube(
      pts,
      [L.rStrand * 1.25, L.rStrand * 0.92, L.rStrand * 0.82, L.rStrand * 0.88, L.rStrand * 1.15],
      10,
      5
    );
    const strandMesh = markNamedPart(makeMesh(`web_radial_strand_${rIdx + 1}`, strandGeo, matSilk));
    animGroup.add(strandMesh);
    strandGeo.dispose();
    void spec;
  }

  // --- Upper Horizontal Corner Bridge Cable (visible from front and top-down) ---
  const bridgeLeft = evalWallPt(-1, L.armLen * 0.88, L.topY - 0.012 * S, 0.02 * S);
  const bridgeRight = evalWallPt(1, L.armLen * 0.88, L.topY - 0.012 * S, 0.02 * S);
  const bridgeMidZ = (bridgeLeft[2] + bridgeRight[2]) * 0.5 - 0.14 * S;
  const bridgePts = [
    bridgeLeft,
    [bridgeLeft[0] * 0.5, L.topY - 0.065 * S, bridgeMidZ + 0.05 * S],
    [0, L.topY - 0.095 * S, bridgeMidZ],
    [bridgeRight[0] * 0.5, L.topY - 0.065 * S, bridgeMidZ + 0.05 * S],
    bridgeRight
  ];
  const bridgeGeo = makeTaperedTube(
    bridgePts,
    [L.rStrand * 1.35, L.rStrand * 1.0, L.rStrand * 0.9, L.rStrand * 1.0, L.rStrand * 1.35],
    14,
    5
  );
  animGroup.add(markNamedPart(makeMesh('web_upper_bridge_cable', bridgeGeo, matSilk)));
  bridgeGeo.dispose();

  // --- Concentric Scalloped Catenary Spiral Rings ---
  const dewAnchorPts = [];
  for (let ringIdx = 0; ringIdx < L.ringCount; ringIdx++) {
    const u = 0.18 + ((ringIdx + 1) / (L.ringCount + 0.35)) * 0.78;
    const ringPts = [];
    for (let s = 0; s < radialSpecs.length; s++) {
      const pA = evalRadialPt(s, u);
      ringPts.push(pA);
      if (s < radialSpecs.length - 1) {
        const pB = evalRadialPt(s + 1, u);
        const sagDrop = (0.024 + 0.042 * u) * S;
        const midPt = [
          (pA[0] + pB[0]) * 0.5,
          (pA[1] + pB[1]) * 0.5 - sagDrop,
          (pA[2] + pB[2]) * 0.5 + 0.014 * u * S
        ];
        ringPts.push(midPt);
        if (ringIdx === L.ringCount - 2 && (s === 0 || s === 2 || s === 4 || s === 5)) {
          dewAnchorPts.push(midPt);
        }
      }
    }
    const rScale = 0.78 + 0.38 * u;
    const ringGeo = makeTaperedTube(ringPts, L.rRing * rScale, 26, 5);
    const ringMesh = markNamedPart(makeMesh(`web_spiral_ring_${ringIdx + 1}`, ringGeo, matSilk));
    animGroup.add(ringMesh);
    ringGeo.dispose();
  }

  // --- Secondary Upper Canopy Cross-Strands (Top-Down Detail) ---
  for (const [cIdx, frac] of [0.35, 0.62, 0.85].entries()) {
    const pL = evalWallPt(-1, L.armLen * frac, L.topY - 0.018 * S, 0.02 * S);
    const pR = evalWallPt(1, L.armLen * frac, L.topY - 0.018 * S, 0.02 * S);
    const mid = [
      0,
      L.topY - (0.04 + 0.055 * frac) * S,
      (pL[2] + pR[2]) * 0.5 - 0.08 * frac * S
    ];
    const canopyGeo = makeTaperedTube([pL, mid, pR], L.rRing * 0.95, 10, 5);
    animGroup.add(makeMesh(`web_canopy_strand_${cIdx + 1}`, canopyGeo, matSilk, false));
    canopyGeo.dispose();
  }

  // --- Translucent Layered Gossamer Drape Veils ---
  const veilSpecs = [
    {
      name: 'web_gossamer_veil_main',
      w: drapeSpan * 0.78,
      h: L.drapeH * 0.64,
      pos: [0, L.topY - L.drapeH * 0.38, L.armLen * 0.32],
      rot: [0.16, 0, 0],
      wrap: 1.45,
      pleat: 0.026 * S
    },
    {
      name: 'web_gossamer_veil_left',
      w: drapeSpan * 0.44,
      h: L.drapeH * 0.56,
      pos: [-drapeSpan * 0.24, L.topY - L.drapeH * 0.34, L.armLen * 0.42],
      rot: [0.12, 0.58, 0.14],
      wrap: 1.15,
      pleat: 0.020 * S
    },
    {
      name: 'web_gossamer_veil_right',
      w: drapeSpan * 0.44,
      h: L.drapeH * 0.52,
      pos: [drapeSpan * 0.24, L.topY - L.drapeH * 0.32, L.armLen * 0.42],
      rot: [0.12, -0.58, -0.14],
      wrap: 1.15,
      pleat: 0.020 * S
    }
  ];
  for (const vs of veilSpecs) {
    const veilGeo = makeSubdividedSheet(vs.w, vs.h, 0.004 * S, {
      segX: 10,
      segY: 8,
      topWidthRatio: 1.08,
      bottomWidthRatio: 0.42,
      curveZ: 0.055 * S,
      wrapCurvX: vs.wrap,
      pleatAmp: vs.pleat,
      pleatCount: 4,
      centered: true
    });
    const veilMesh = markNamedPart(makeMesh(vs.name, veilGeo, matVeil, false));
    veilMesh.receiveShadow = false;
    veilMesh.position.set(vs.pos[0], vs.pos[1], vs.pos[2]);
    veilMesh.rotation.set(vs.rot[0], vs.rot[1], vs.rot[2]);
    animGroup.add(veilMesh);
    veilGeo.dispose();
  }

  // --- Hanging Tattered Silk Festoons / Tendrils & Glistening Dewdrops ---
  const tendrilSpecs = [
    { radial: 1, u: 0.88, len: 0.22 * S, swayX: -0.025 * S },
    { radial: 2, u: 0.84, len: 0.28 * S, swayX: 0.018 * S },
    { radial: 3, u: 0.82, len: 0.18 * S, swayX: -0.012 * S },
    { radial: 4, u: 0.86, len: 0.26 * S, swayX: 0.022 * S },
    { radial: 5, u: 0.88, len: 0.20 * S, swayX: -0.018 * S }
  ];
  const dewGeo = new THREE.SphereGeometry(L.rDew, 8, 6);
  for (const [tIdx, ts] of tendrilSpecs.entries()) {
    const startPt = evalRadialPt(ts.radial, ts.u);
    const midPt = [
      startPt[0] + ts.swayX,
      startPt[1] - ts.len * 0.52,
      startPt[2] + 0.012 * S
    ];
    const tipPt = [
      startPt[0] + ts.swayX * 0.4,
      startPt[1] - ts.len,
      startPt[2] + 0.005 * S
    ];
    const tGeo = makeTaperedTube([startPt, midPt, tipPt], [L.rRing * 1.15, L.rRing * 0.72, L.rRing * 0.35], 8, 5);
    animGroup.add(makeMesh(`web_hanging_tendril_${tIdx + 1}`, tGeo, matSilk, false));
    tGeo.dispose();

    const tipDew = makeMesh(`web_tendril_dew_${tIdx + 1}`, dewGeo, matDew, false);
    tipDew.position.set(tipPt[0], tipPt[1] - L.rDew * 0.35, tipPt[2]);
    animGroup.add(tipDew);
  }

  for (const [dIdx, pt] of dewAnchorPts.entries()) {
    const dew = makeMesh(`web_ring_dew_${dIdx + 1}`, dewGeo, matDew, false);
    dew.position.set(pt[0], pt[1], pt[2]);
    dew.scale.setScalar(0.85);
    animGroup.add(dew);
  }
  dewGeo.dispose();

  // --- Asymmetric Silk-Wrapped Cocoon Parcel (Left Quadrant) ---
  const cocoonAnchor = evalRadialPt(1, 0.56);
  const cocoonPos = [cocoonAnchor[0] + 0.02 * S, cocoonAnchor[1] - 0.11 * S, cocoonAnchor[2] + 0.015 * S];
  const cocoonTether = makeTaperedTube([cocoonAnchor, cocoonPos], [L.rStrand * 0.9, L.rStrand * 0.8], 6, 5);
  animGroup.add(makeMesh('cocoon_silk_tether', cocoonTether, matSilk, false));
  cocoonTether.dispose();

  const cocoonGeo = makeSmoothBlob(0.056 * S, {
    wSeg: 10,
    hSeg: 8,
    amp: 0.09,
    freq: 3.4,
    scaleX: 0.72,
    scaleY: 1.48,
    scaleZ: 0.68,
    seed: 19
  });
  const cocoonMesh = markNamedPart(makeMesh('web_silk_cocoon', cocoonGeo, matCocoon));
  cocoonMesh.position.set(cocoonPos[0], cocoonPos[1] - 0.045 * S, cocoonPos[2]);
  cocoonMesh.rotation.set(0.08, 0.22, -0.14);
  animGroup.add(cocoonMesh);
  cocoonGeo.dispose();

  // --- Optional Stylized Cave Spider Resident (Right-Center Quadrant) ---
  if (L.hasSpiderResident) {
    const spAnchor = evalRadialPt(4, 0.52);
    const spCenter = [spAnchor[0], spAnchor[1] + 0.02 * S, spAnchor[2] + 0.028 * S];

    const abdGeo = makeSmoothBlob(0.058 * S, {
      wSeg: 12,
      hSeg: 10,
      amp: 0.04,
      freq: 2.2,
      scaleX: 0.92,
      scaleY: 1.12,
      scaleZ: 0.86,
      seed: 31
    });
    const abdMesh = markNamedPart(makeMesh('spider_abdomen', abdGeo, matSpider));
    abdMesh.position.set(spCenter[0] + 0.015 * S, spCenter[1] + 0.042 * S, spCenter[2] - 0.008 * S);
    abdMesh.rotation.set(0.28, -0.22, -0.18);
    animGroup.add(abdMesh);
    abdGeo.dispose();

    const cephGeo = makeSmoothBlob(0.036 * S, {
      wSeg: 10,
      hSeg: 8,
      amp: 0.03,
      freq: 2.0,
      scaleX: 0.96,
      scaleY: 0.92,
      scaleZ: 0.88,
      seed: 37
    });
    const cephMesh = markNamedPart(makeMesh('spider_cephalothorax', cephGeo, matSpider));
    cephMesh.position.set(spCenter[0] - 0.004 * S, spCenter[1] - 0.016 * S, spCenter[2] + 0.008 * S);
    animGroup.add(cephMesh);
    cephGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
    const eyeOffsets = [
      [-0.012, -0.026, 0.036, 1.05],
      [0.010, -0.026, 0.036, 1.05],
      [-0.022, -0.018, 0.028, 0.72],
      [0.020, -0.018, 0.028, 0.72]
    ];
    for (const [eIdx, [ex, ey, ez, eSc]] of eyeOffsets.entries()) {
      const eyeMesh = makeMesh(`spider_eye_${eIdx + 1}`, eyeGeo, matDew, false);
      eyeMesh.position.set(spCenter[0] + ex * S, spCenter[1] + ey * S, spCenter[2] + ez * S);
      eyeMesh.scale.setScalar(eSc);
      animGroup.add(eyeMesh);
    }
    eyeGeo.dispose();

    const legAngles = [0.55, 0.18, -0.22, -0.62];
    for (const side of [-1, 1]) {
      for (const [lIdx, ang] of legAngles.entries()) {
        const rootPt = [
          spCenter[0] + side * 0.018 * S,
          spCenter[1] - 0.008 * S + (lIdx - 1.5) * 0.012 * S,
          spCenter[2] + 0.004 * S
        ];
        const kneePt = [
          spCenter[0] + side * (0.088 + 0.018 * Math.cos(ang)) * S,
          spCenter[1] + Math.sin(ang) * 0.085 * S + 0.022 * S,
          spCenter[2] + 0.036 * S
        ];
        const footPt = [
          spCenter[0] + side * (0.125 + 0.015 * Math.cos(ang)) * S,
          spCenter[1] + Math.sin(ang) * 0.135 * S - 0.015 * S,
          spCenter[2] - 0.028 * S
        ];
        const legGeo = makeTaperedTube(
          [rootPt, kneePt, footPt],
          [0.009 * S, 0.007 * S, 0.004 * S],
          8,
          5
        );
        animGroup.add(makeMesh(`spider_leg_${side < 0 ? 'r' : 'l'}_${lIdx + 1}`, legGeo, matSpider));
        legGeo.dispose();
      }
    }
  }

  addSocket('corner_apex', animGroup, [0, L.topY - 0.06 * S, 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('web_perch', animGroup, [0, L.topY - L.drapeH * 0.45, L.armLen * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_cobweb_corner_envelope',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}
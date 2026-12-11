// Asset: paper_fan | Pack: holiday | OpenPoly3D V1.0 Recipe
// Traditional folding paper fan with 3D accordion pleats, radial bamboo ribs, skinned silk tassel, and optional lacquered stand.

export const meta = {
  id: 'paper_fan',
  name: 'Traditional Folding Paper Fan',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foldable_prop', 'decorative_display', 'customizable_colorway'],
  sceneTags: ['holiday', 'festival', 'paper_fan', 'fan', 'east_asian', 'cultural', 'prop', 'craft'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
  socketDescriptions: {
    top_stack: 'Top center rim of the unfolded fan for lightweight ribbon or charm attachments',
    interior_socket: 'Front lacquer tray recess for placing festival tokens or incense cones',
    slot_1: 'Bottom brass pivot bail for hanging silk tassels or lucky charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_blossom',
      options: ['crimson_blossom', 'indigo_wave', 'jade_bamboo', 'gilded_sakura']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fanRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 11,
      min: 7,
      max: 15,
      step: 2
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
      min: 0.25,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Blossom Fan',
      values: {
        colorway: 'crimson_blossom',
        accentColor: '',
        fanRadius: 0.36,
        ribCount: 11,
        hasDisplayStand: true,
        openAmount: 0.85,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Folded Bamboo Fan',
      values: {
        colorway: 'jade_bamboo',
        accentColor: '',
        fanRadius: 0.28,
        ribCount: 7,
        hasDisplayStand: false,
        openAmount: 0.35,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Gilded Sakura Fan',
      values: {
        colorway: 'gilded_sakura',
        accentColor: '',
        fanRadius: 0.46,
        ribCount: 15,
        hasDisplayStand: true,
        openAmount: 1.0,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Lantern Night Wave Fan',
      values: {
        colorway: 'indigo_wave',
        accentColor: '#FF9E2C',
        fanRadius: 0.38,
        ribCount: 13,
        hasDisplayStand: true,
        openAmount: 0.80,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Handheld Festival Fan',
      values: {
        colorway: 'crimson_blossom',
        accentColor: '#00E5FF',
        fanRadius: 0.40,
        ribCount: 9,
        hasDisplayStand: false,
        openAmount: 0.90,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'paper_lantern',
    'wooden_tea_tray',
    'lacquered_incense_burner',
    'festival_wind_chime'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSkinnedTube, makeFaceted,
    bakeConvexEdgeHighlight, applyWarmVinylAO,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_blossom', 'indigo_wave', 'jade_bamboo', 'gilded_sakura'], 'crimson_blossom');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fanRadius = clamp(options.fanRadius, 0.28, 0.46, 0.36);
  const rawRibs = clampInt(options.ribCount, 7, 15, 11);
  const ribCount = rawRibs % 2 === 1 ? rawRibs : clampInt(rawRibs + 1, 7, 15, 11);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const openAmount = clamp(options.openAmount, 0.25, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, fanRadius, ribCount, hasDisplayStand, openAmount, nightMode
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
    crimson_blossom: {
      paper: '#FFF6E5',
      paperTint: '#F7E7CE',
      motifPrimary: '#C93B4B',
      motifSecondary: '#E07A5F',
      bamboo: '#B8844A',
      lacquer: '#4A1E24',
      brass: '#D4A24C',
      silk: '#C93B4B',
      jade: '#3B9C74',
      glow: '#FF9E2C',
      sealText: 'FESTIVAL'
    },
    indigo_wave: {
      paper: '#F4F7FB',
      paperTint: '#DCE6F2',
      motifPrimary: '#244C8A',
      motifSecondary: '#4E82C4',
      bamboo: '#8C6239',
      lacquer: '#1F2C3D',
      brass: '#C9B06B',
      silk: '#2F6FD6',
      jade: '#4DB6AC',
      glow: '#00E5FF',
      sealText: 'SEIGAIHA'
    },
    jade_bamboo: {
      paper: '#F7F5E8',
      paperTint: '#E5E8D5',
      motifPrimary: '#2E6F40',
      motifSecondary: '#56A846',
      bamboo: '#A67C46',
      lacquer: '#2D3A2E',
      brass: '#D4A24C',
      silk: '#3B8C5A',
      jade: '#52B788',
      glow: '#90EE90',
      sealText: 'BAMBOO'
    },
    gilded_sakura: {
      paper: '#FFF2D6',
      paperTint: '#F5DFB0',
      motifPrimary: '#D4627E',
      motifSecondary: '#D4A24C',
      bamboo: '#6E4726',
      lacquer: '#2B1F24',
      brass: '#E8B84B',
      silk: '#D95B7A',
      jade: '#E07A8C',
      glow: '#FFCA3A',
      sealText: 'SAKURA'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.crimson_blossom;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = fanRadius / 0.36;
  const rOuter = fanRadius;
  const rInner = fanRadius * 0.42;
  const halfBays = (ribCount - 1) / 2;
  const fullSpreadRad = THREE.MathUtils.degToRad(38 + openAmount * 112);
  const halfSpreadRad = fullSpreadRad * 0.5;
  const pleatDepth = (0.011 + (1.0 - openAmount) * 0.008) * S;
  const paperThick = 0.0028 * S;
  const rPivot = 0.018 * S;
  const standH = hasDisplayStand ? 0.105 * S : 0.0;
  const standBaseW = 0.28 * S;
  const standBaseD = 0.14 * S;
  const standFootH = 0.018 * S;
  const standPlinthH = 0.036 * S;
  const pivotY = hasDisplayStand ? (standFootH + standPlinthH + 0.072 * S) : (0.078 * S);
  const bailY = pivotY - 0.026 * S;
  const standTrayY = hasDisplayStand ? (standFootH + standPlinthH + 0.004 * S) : 0.012 * S;
  const standFrontZ = hasDisplayStand ? (standBaseD * 0.24) : 0.04 * S;
  const rBead = 0.013 * S;
  const rBail = 0.011 * S;
  const guardThick = 0.013 * S;
  const guardWidthBase = 0.018 * S;
  const guardWidthTip = 0.024 * S;

  const L = strictLayout({
    S, rOuter, rInner, halfBays, fullSpreadRad, halfSpreadRad,
    pleatDepth, paperThick, rPivot, standH, standBaseW, standBaseD,
    standFootH, standPlinthH, pivotY, bailY, standTrayY, standFrontZ,
    rBead, rBail, guardThick, guardWidthBase, guardWidthTip,
    hasDisplayStand: hasDisplayStand ? 1 : 0,
    ribCount
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matPaperRim = makeMat('mat_fan_paper_rim', 'primary_surface', {
    color: pal.paperTint,
    roughness: 0.85,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBamboo = makeMat('mat_fan_bamboo', 'wood_natural', {
    color: pal.bamboo,
    roughness: 0.68,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matLacquer = makeMat('mat_fan_lacquer', 'secondary_trim', {
    color: pal.lacquer,
    roughness: 0.42,
    metalness: 0.06,
    clearcoat: 0.35,
    clearcoatRoughness: 0.28
  });
  const matBrass = makeMat('mat_fan_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSilk = makeMat('mat_fan_silk', 'cloth_accent', {
    color: pal.silk,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matJade = makeMat('mat_fan_jade', 'glass_clear', {
    color: pal.jade,
    roughness: 0.14,
    metalness: 0.12
  });
  const matGlow = makeMat('mat_fan_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matPaperArt = makeCanvasDecal('mat_fan_paper_art', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, pal.paperTint);
    grad.addColorStop(0.22, pal.paper);
    grad.addColorStop(0.84, pal.paper);
    grad.addColorStop(1.0, pal.paperTint);
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle horizontal gold-leaf wash band near top rim
    ctx2d.fillStyle = pal.brass;
    ctx2d.globalAlpha = 0.22;
    ctx2d.fillRect(0, 0, w, h * 0.16);
    ctx2d.fillRect(0, h * 0.88, w, h * 0.12);
    ctx2d.globalAlpha = 1.0;

    // Gold border trim lines
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.06);
    ctx2d.lineTo(w, h * 0.06);
    ctx2d.moveTo(0, h * 0.92);
    ctx2d.lineTo(w, h * 0.92);
    ctx2d.stroke();

    // Central sun / moon disk
    ctx2d.fillStyle = pal.motifPrimary;
    ctx2d.globalAlpha = 0.88;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.44, h * 0.20, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.globalAlpha = 1.0;

    // Decorative curved mountain / wave bands
    ctx2d.fillStyle = pal.motifSecondary;
    ctx2d.globalAlpha = 0.65;
    for (let i = 0; i < 6; i++) {
      const cx = (i + 0.5) * (w / 6);
      ctx2d.beginPath();
      ctx2d.arc(cx, h * 0.86, w * 0.13, Math.PI, 0);
      ctx2d.fill();
    }
    ctx2d.globalAlpha = 1.0;

    // Blossom branch sweeping from left to right
    ctx2d.strokeStyle = pal.lacquer;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.08, h * 0.70);
    ctx2d.quadraticCurveTo(w * 0.36, h * 0.48, w * 0.74, h * 0.34);
    ctx2d.stroke();

    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.42, h * 0.50);
    ctx2d.quadraticCurveTo(w * 0.58, h * 0.60, w * 0.86, h * 0.52);
    ctx2d.stroke();

    // Stylized 5-petal blossoms along branch
    const blossoms = [
      [0.24, 0.56, 18], [0.38, 0.44, 22], [0.56, 0.36, 19],
      [0.72, 0.33, 16], [0.64, 0.55, 17], [0.80, 0.51, 15]
    ];
    for (const [bx, by, br] of blossoms) {
      for (let p = 0; p < 5; p++) {
        const ang = (p / 5) * Math.PI * 2;
        ctx2d.fillStyle = p % 2 === 0 ? pal.paper : pal.motifPrimary;
        ctx2d.beginPath();
        ctx2d.arc(w * bx + Math.cos(ang) * br * 0.58, h * by + Math.sin(ang) * br * 0.58, br * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.fillStyle = pal.brass;
      ctx2d.beginPath();
      ctx2d.arc(w * bx, h * by, br * 0.28, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // Gold-leaf flecks
    ctx2d.fillStyle = pal.brass;
    const flecks = [
      [0.14, 0.24, 6], [0.22, 0.32, 4], [0.82, 0.24, 7],
      [0.88, 0.34, 5], [0.18, 0.78, 5], [0.76, 0.76, 6]
    ];
    for (const [fx, fy, fs] of flecks) {
      ctx2d.fillRect(w * fx, h * fy, fs, fs);
    }

    // Red artist hanko seal on right side
    ctx2d.fillStyle = '#B8293D';
    ctx2d.fillRect(w * 0.84, h * 0.62, 28, 36);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(w * 0.84 + 4, h * 0.62 + 4, 20, 28);
  }, {
    width: 512,
    height: 256,
    roughness: 0.84,
    metalness: 0.0,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_blossom;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fan_paper_rim) matByName.mat_fan_paper_rim.color.set(p.paperTint);
    if (matByName.mat_fan_bamboo) matByName.mat_fan_bamboo.color.set(p.bamboo);
    if (matByName.mat_fan_lacquer) matByName.mat_fan_lacquer.color.set(p.lacquer);
    if (matByName.mat_fan_brass) matByName.mat_fan_brass.color.set(p.brass);
    if (matByName.mat_fan_silk) matByName.mat_fan_silk.color.set(p.silk);
    if (matByName.mat_fan_jade) matByName.mat_fan_jade.color.set(p.jade);
    if (matByName.mat_fan_glow) {
      matByName.mat_fan_glow.color.set(gHex);
      setDayEmissive(matByName.mat_fan_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_fan_glow, gHex, 1.35);
    }
  });

  // Helper inside buildAsset: constructs a watertight 3D pleated fan leaf half (left or right of center rib)
  function buildPleatedLeafHalfGeo(sideSign) {
    const bays = L.halfBays;
    const subPerBay = 2;
    const totalFacets = bays * subPerBay;
    const dAng = L.halfSpreadRad / totalFacets;
    const positions = [];
    const uvs = [];
    const indices = [];

    const pushQuad = (a, b, c, d, ua, ub, uc, ud) => {
      const base = positions.length / 3;
      positions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2], d[0], d[1], d[2]);
      uvs.push(ua[0], ua[1], ub[0], ub[1], uc[0], uc[1], ud[0], ud[1]);
      indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
    };

    const evalPoint = (facetIdx, rVal, zShift) => {
      const ang = sideSign * facetIdx * dAng;
      const isPeak = facetIdx % 2 === 0;
      const zFold = (isPeak ? 0.5 : -0.5) * L.pleatDepth;
      const x = Math.sin(ang) * rVal;
      const y = Math.cos(ang) * rVal;
      return [x, y, zFold + zShift];
    };

    const evalU = (facetIdx) => {
      const ang = sideSign * facetIdx * dAng;
      return 0.5 + (ang / L.fullSpreadRad);
    };

    for (let i = 0; i < totalFacets; i++) {
      const i0 = sideSign < 0 ? i + 1 : i;
      const i1 = sideSign < 0 ? i : i + 1;
      const u0 = evalU(i0);
      const u1 = evalU(i1);

      const fIn0 = evalPoint(i0, L.rInner, L.paperThick * 0.5);
      const fIn1 = evalPoint(i1, L.rInner, L.paperThick * 0.5);
      const fOut1 = evalPoint(i1, L.rOuter, L.paperThick * 0.5);
      const fOut0 = evalPoint(i0, L.rOuter, L.paperThick * 0.5);

      const bIn0 = evalPoint(i0, L.rInner, -L.paperThick * 0.5);
      const bIn1 = evalPoint(i1, L.rInner, -L.paperThick * 0.5);
      const bOut1 = evalPoint(i1, L.rOuter, -L.paperThick * 0.5);
      const bOut0 = evalPoint(i0, L.rOuter, -L.paperThick * 0.5);

      // Front face (+Z)
      pushQuad(fIn0, fIn1, fOut1, fOut0, [u0, 0.0], [u1, 0.0], [u1, 1.0], [u0, 1.0]);
      // Back face (-Z)
      pushQuad(bIn1, bIn0, bOut0, bOut1, [u1, 0.0], [u0, 0.0], [u0, 1.0], [u1, 1.0]);
      // Top outer edge
      pushQuad(fOut0, fOut1, bOut1, bOut0, [u0, 0.98], [u1, 0.98], [u1, 1.0], [u0, 1.0]);
      // Bottom inner edge
      pushQuad(bIn0, bIn1, fIn1, fIn0, [u0, 0.0], [u1, 0.0], [u1, 0.02], [u0, 0.02]);

      if (i === totalFacets - 1) {
        const capIdx = totalFacets;
        const cU = evalU(capIdx);
        const cfIn = evalPoint(capIdx, L.rInner, L.paperThick * 0.5);
        const cfOut = evalPoint(capIdx, L.rOuter, L.paperThick * 0.5);
        const cbIn = evalPoint(capIdx, L.rInner, -L.paperThick * 0.5);
        const cbOut = evalPoint(capIdx, L.rOuter, -L.paperThick * 0.5);
        if (sideSign > 0) {
          pushQuad(cfIn, cbIn, cbOut, cfOut, [cU, 0.0], [cU, 0.0], [cU, 1.0], [cU, 1.0]);
        } else {
          pushQuad(cbIn, cfIn, cfOut, cbOut, [cU, 0.0], [cU, 0.0], [cU, 1.0], [cU, 1.0]);
        }
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return applyWarmVinylAO(geo, 0.88, 1.02);
  }

  // Articulated left and right fan wing pivots centered at the brass rivet [0, L.pivotY, 0]
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [0, L.pivotY, 0], {
    role: 'fan_wing_left',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-45, 22] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, 0, 0] });

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [0, L.pivotY, 0], {
    role: 'fan_wing_right',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-22, 45] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, 0, 0] });

  // Pleated 3D paper leaves (left & right halves meeting seamlessly at center rib)
  const leafLGeo = buildPleatedLeafHalfGeo(1);
  const leafLMesh = markNamedPart(makeMesh('paper_leaf_l', leafLGeo, matPaperArt));
  doorLOffset.add(leafLMesh);
  leafLGeo.dispose();

  const leafRGeo = buildPleatedLeafHalfGeo(-1);
  const leafRMesh = markNamedPart(makeMesh('paper_leaf_r', leafRGeo, matPaperArt));
  doorROffset.add(leafRMesh);
  leafRGeo.dispose();

  // Top edge protective paper trim tape following the fan arc on both halves
  for (const [tag, sgn, host] of [['l', 1, doorLOffset], ['r', -1, doorROffset]]) {
    const rimPts = [];
    const rimSteps = L.halfBays * 2;
    for (let i = 0; i <= rimSteps; i++) {
      const ang = sgn * (i / rimSteps) * L.halfSpreadRad;
      const zFold = (i % 2 === 0 ? 0.5 : -0.5) * L.pleatDepth;
      rimPts.push([Math.sin(ang) * (L.rOuter + 0.0015 * S), Math.cos(ang) * (L.rOuter + 0.0015 * S), zFold]);
    }
    const rimGeo = makeTaperedTube(rimPts, 0.0038 * S, rimSteps * 2, 6, { profile: 'round' });
    const rimMesh = makeMesh(`paper_top_rim_${tag}`, rimGeo, matPaperRim);
    host.add(rimMesh);
    rimGeo.dispose();
  }

  // Carved outer guard sticks (oyabone) on left (+X) and right (-X) edges
  const guardPts = [
    [-L.guardWidthBase * 0.48, -0.014 * S],
    [L.guardWidthBase * 0.48, -0.014 * S],
    [L.guardWidthTip * 0.50, L.rInner * 0.92],
    [L.guardWidthTip * 0.42, L.rOuter * 0.98],
    [0, L.rOuter + 0.008 * S],
    [-L.guardWidthTip * 0.42, L.rOuter * 0.98],
    [-L.guardWidthTip * 0.50, L.rInner * 0.92]
  ];
  const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.guardThick, 0.003 * S, {
    axis: 'z',
    cornerRadius: 0.004 * S,
    bevelSegments: 2
  }));
  const guardInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.0075 * S, L.rInner * 0.58, L.guardThick + 0.004 * S, 0.0022 * S, 1, smoothVal));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.009 * S, 0.002 * S],
    [0.011 * S, 0.010 * S],
    [0.007 * S, 0.018 * S],
    [0, 0.022 * S]
  ], 10));
  const rivetGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);

  for (const [tag, sgn, host] of [['l', 1, doorLOffset], ['r', -1, doorROffset]]) {
    const stickAngle = -sgn * (L.halfSpreadRad + 0.024);
    const guardGroup = makeOffsetGroup(host, `guard_stick_group_${tag}`, {
      rot: [0, 0, stickAngle],
      pos: [0, 0, sgn * 0.002 * S]
    });

    const guardMesh = markNamedPart(makeMesh(`guard_stick_${tag}`, guardGeo, matLacquer));
    guardGroup.add(guardMesh);

    const inlayMesh = makeMesh(`guard_inlay_${tag}`, guardInlayGeo, matBrass);
    inlayMesh.position.set(0, L.rInner * 0.48, 0);
    guardGroup.add(inlayMesh);

    const finialMesh = makeMesh(`guard_finial_${tag}`, finialGeo, matBrass);
    finialMesh.position.set(0, L.rOuter - 0.004 * S, 0);
    guardGroup.add(finialMesh);

    for (const [rIdx, ry] of [[1, L.rInner * 0.22], [2, L.rInner * 0.78]]) {
      const riv = makeMesh(`guard_rivet_${tag}_${rIdx}`, rivetGeo, matBrass);
      riv.position.set(0, ry, L.guardThick * 0.5 + 0.0025 * S);
      guardGroup.add(riv);
    }
  }
  guardGeo.dispose();
  guardInlayGeo.dispose();
  finialGeo.dispose();
  rivetGeo.dispose();

  // Radial inner bamboo ribs (lower exposed spines + upper rear paper-backing struts)
  const lowerRibGeo = makeRoundedBox(0.0085 * S, L.rInner + 0.022 * S, 0.0048 * S, 0.0018 * S, {
    segments: 1, smoothness: smoothVal, taper: 1.35, taperAnchor: 'bottom'
  });
  const upperRibGeo = makeRoundedBox(0.0052 * S, (L.rOuter - L.rInner) * 0.94, 0.0034 * S, 0.0012 * S, {
    segments: 1, smoothness: smoothVal, taper: 0.65, taperAnchor: 'bottom'
  });

  const bayStepRad = L.fullSpreadRad / (L.ribCount - 1);
  for (let i = 0; i < L.ribCount; i++) {
    const idxFromCenter = i - L.halfBays;
    const ang = idxFromCenter * bayStepRad;
    const host = idxFromCenter >= 0 ? doorLOffset : doorROffset;
    const zStagger = ((i % 2 === 0 ? 1 : -1) * 0.0012 * S);

    const ribLow = makeMesh(`bamboo_rib_lower_${i + 1}`, lowerRibGeo, matBamboo);
    ribLow.rotation.z = -ang;
    ribLow.position.set(Math.sin(ang) * (L.rInner * 0.5), Math.cos(ang) * (L.rInner * 0.5), zStagger);
    host.add(ribLow);

    // Rear backing strut sits cleanly behind the paper fold (-Z) for authentic back-3/4 detail
    const rMidUp = L.rInner + (L.rOuter - L.rInner) * 0.47;
    const ribUp = makeMesh(`bamboo_rib_upper_${i + 1}`, upperRibGeo, matBamboo);
    ribUp.rotation.z = -ang;
    ribUp.position.set(
      Math.sin(ang) * rMidUp,
      Math.cos(ang) * rMidUp,
      -(L.pleatDepth * 0.5 + L.paperThick * 0.5 + 0.0022 * S)
    );
    host.add(ribUp);
  }
  lowerRibGeo.dispose();
  upperRibGeo.dispose();

  // Brass pivot rivet (kaname) + collar + hanging bail at [0, L.pivotY, 0]
  const pivotCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPivot * 0.95, 0],
    [L.rPivot * 1.02, 0.004 * S],
    [L.rPivot * 0.72, 0.009 * S],
    [0, 0.011 * S]
  ], 14));
  const pivotFront = markNamedPart(makeMesh('pivot_rivet_front', pivotCapGeo, matBrass));
  pivotFront.rotation.x = Math.PI * 0.5;
  pivotFront.position.set(0, L.pivotY, L.guardThick * 0.5 + 0.004 * S);
  animGroup.add(pivotFront);

  const pivotBack = makeMesh('pivot_rivet_back', pivotCapGeo, matBrass);
  pivotBack.rotation.x = -Math.PI * 0.5;
  pivotBack.position.set(0, L.pivotY, -(L.guardThick * 0.5 + 0.004 * S));
  animGroup.add(pivotBack);
  pivotCapGeo.dispose();

  const pivotPinGeo = new THREE.CylinderGeometry(L.rPivot * 0.58, L.rPivot * 0.58, L.guardThick + 0.014 * S, 12);
  const pivotPin = makeMesh('pivot_axle_pin', pivotPinGeo, matBrass);
  pivotPin.rotation.x = Math.PI * 0.5;
  pivotPin.position.set(0, L.pivotY, 0);
  animGroup.add(pivotPin);
  pivotPinGeo.dispose();

  const pivotCollarGeo = makeRoundedBox(0.036 * S, 0.030 * S, L.guardThick + 0.008 * S, 0.008 * S, 1, smoothVal);
  const pivotCollar = makeMesh('pivot_collar', pivotCollarGeo, matLacquer);
  pivotCollar.position.set(0, L.pivotY - 0.004 * S, 0);
  animGroup.add(pivotCollar);
  pivotCollarGeo.dispose();

  const bailGeo = new THREE.TorusGeometry(L.rBail, 0.0032 * S, 8, 16);
  const bailMesh = markNamedPart(makeMesh('pivot_brass_bail', bailGeo, matBrass));
  bailMesh.position.set(0, L.bailY, 0);
  animGroup.add(bailMesh);
  bailGeo.dispose();

  // Silk cord, glossy jade bead, glowing festival charm core & skinned silk tassel
  const cordPts = hasDisplayStand
    ? [
      [0, L.bailY - L.rBail * 0.6, 0.002 * S],
      [0.022 * S, L.bailY - 0.020 * S, 0.020 * S],
      [0.048 * S, L.bailY - 0.034 * S, 0.036 * S]
    ]
    : [
      [0, L.bailY - L.rBail * 0.6, 0.002 * S],
      [0.028 * S, L.bailY - 0.014 * S, 0.018 * S],
      [0.056 * S, L.bailY - 0.018 * S, 0.030 * S]
    ];
  const cordGeo = makeTaperedTube(cordPts, 0.0034 * S, 10, 6, { profile: 'round' });
  const cordMesh = makeMesh('tassel_silk_cord', cordGeo, matSilk);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const beadEnd = cordPts[2];
  const beadGeo = makeLatheProfile([
    [0, -L.rBead * 0.85],
    [L.rBead * 0.72, -L.rBead * 0.65],
    [L.rBead, 0],
    [L.rBead * 0.72, L.rBead * 0.65],
    [0, L.rBead * 0.85]
  ], 14);
  const beadMesh = markNamedPart(makeMesh('tassel_jade_bead', beadGeo, matJade));
  beadMesh.position.set(beadEnd[0], beadEnd[1], beadEnd[2]);
  animGroup.add(beadMesh);
  beadGeo.dispose();

  const charmCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));
  const charmCore = makeMesh('tassel_charm_glow', charmCoreGeo, matGlow, false);
  charmCore.position.set(beadEnd[0], beadEnd[1], beadEnd[2] + L.rBead * 0.88);
  animGroup.add(charmCore);
  charmCoreGeo.dispose();

  const tasselCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.008 * S, 0.002 * S],
    [0.010 * S, 0.012 * S],
    [0.005 * S, 0.016 * S],
    [0, 0.017 * S]
  ], 10));
  const tasselCap = makeMesh('tassel_brass_cap', tasselCapGeo, matBrass);
  tasselCap.position.set(beadEnd[0] + 0.006 * S, beadEnd[1] - 0.022 * S, beadEnd[2] + 0.004 * S);
  animGroup.add(tasselCap);
  tasselCapGeo.dispose();

  const tasselPts = hasDisplayStand
    ? [
      [beadEnd[0] + 0.006 * S, beadEnd[1] - 0.016 * S, beadEnd[2] + 0.004 * S],
      [beadEnd[0] + 0.014 * S, beadEnd[1] - 0.042 * S, beadEnd[2] + 0.010 * S],
      [beadEnd[0] + 0.024 * S, beadEnd[1] - 0.068 * S, beadEnd[2] + 0.016 * S],
      [beadEnd[0] + 0.032 * S, Math.max(0.022 * S, beadEnd[1] - 0.090 * S), beadEnd[2] + 0.020 * S]
    ]
    : [
      [beadEnd[0] + 0.006 * S, beadEnd[1] - 0.012 * S, beadEnd[2] + 0.004 * S],
      [beadEnd[0] + 0.026 * S, Math.max(0.024 * S, beadEnd[1] - 0.020 * S), beadEnd[2] + 0.012 * S],
      [beadEnd[0] + 0.052 * S, Math.max(0.022 * S, beadEnd[1] - 0.024 * S), beadEnd[2] + 0.018 * S],
      [beadEnd[0] + 0.074 * S, Math.max(0.020 * S, beadEnd[1] - 0.026 * S), beadEnd[2] + 0.022 * S]
    ];
  makeSkinnedTube('silk_tassel_tail', tasselPts, [0.0085 * S, 0.0125 * S, 0.014 * S, 0.009 * S], matSilk, {
    boneCount: 3,
    bonePrefix: 'tassel',
    parent: animGroup,
    pinRoot: true,
    tubularSeg: 12,
    radialSeg: 8
  });

  // Optional lacquered wooden display stand (or compact standless resting plinth collar)
  if (hasDisplayStand) {
    const plinthGeo = makeRecessedPanel(L.standBaseW, L.standPlinthH, L.standBaseD, 0.018 * S, 0.010 * S, 0.006 * S, { upAxis: '+y' });
    const plinthMesh = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matLacquer));
    plinthMesh.position.set(0, L.standFootH + L.standPlinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.standFootH, 0.036 * S, 0.006 * S, 1, smoothVal));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
        foot.position.set(sx * (L.standBaseW * 0.5 - 0.026 * S), L.standFootH * 0.5, sz * (L.standBaseD * 0.5 - 0.026 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    // Central curved cradle saddle supporting the fan's pivot collar
    const saddlePts = [
      [-0.036 * S, 0],
      [0.036 * S, 0],
      [0.028 * S, 0.072 * S],
      [0.016 * S, 0.068 * S],
      [0, 0.056 * S],
      [-0.016 * S, 0.068 * S],
      [-0.028 * S, 0.072 * S]
    ];
    const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddlePts, 0.032 * S, 0.004 * S, {
      axis: 'z',
      cornerRadius: 0.005 * S,
      bevelSegments: 2
    }));
    const saddleMesh = markNamedPart(makeMesh('stand_center_saddle', saddleGeo, matLacquer));
    saddleMesh.position.set(0, L.standFootH + L.standPlinthH - 0.006 * S, -0.018 * S);
    animGroup.add(saddleMesh);
    saddleGeo.dispose();

    // Twin sculpted rear scroll arms stabilizing the fan from behind (-Z)
    const armPts = [
      [-0.018 * S, 0],
      [0.018 * S, 0],
      [0.024 * S, 0.065 * S],
      [0.014 * S, 0.118 * S],
      [-0.006 * S, 0.124 * S],
      [-0.016 * S, 0.088 * S]
    ];
    const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.018 * S, 0.0035 * S, {
      axis: 'z',
      cornerRadius: 0.004 * S,
      bevelSegments: 2
    }));
    const padGeo = makeRoundedBox(0.024 * S, 0.018 * S, 0.010 * S, 0.004 * S, 1, smoothVal);

    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const arm = makeMesh(`stand_rear_arm_${tag}`, armGeo, matLacquer);
      arm.position.set(sx * 0.072 * S, L.standFootH + L.standPlinthH - 0.006 * S, -0.036 * S);
      arm.rotation.z = -sx * 0.14;
      animGroup.add(arm);

      const pad = makeMesh(`stand_bumper_pad_${tag}`, padGeo, matSilk);
      pad.position.set(sx * 0.082 * S, L.standFootH + L.standPlinthH + 0.105 * S, -0.024 * S);
      animGroup.add(pad);
    }
    armGeo.dispose();
    padGeo.dispose();

    // Front brass nameplate with painted calligraphy decal
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.8));
    const plaqueMesh = markNamedPart(makeMesh('stand_nameplate', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, L.standFootH + L.standPlinthH * 0.5, L.standBaseD * 0.5 + 0.003 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.lacquer;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(5, 5, w - 10, h - 10);
      ctx2d.fillStyle = pal.paper;
      ctx2d.font = 'bold 24px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(pal.sealText, w * 0.5, h * 0.52, w - 24);
    }, { width: 256, height: 64, roughness: 0.36, metalness: 0.25, transparent: false });

    mountSurfaceDecal('stand_nameplate_decal', plaqueMesh, matPlaqueDecal, [0.102 * S, 0.017 * S], {
      face: '+z',
      surfaceOffset: 0.0025 * S,
      parent: animGroup
    });
  } else {
    // Standless mode: sculpted weighted brass-and-lacquer resting foot cradling the pivot collar cleanly on y = 0
    const restBaseGeo = makeLatheProfile([
      [0, 0],
      [0.044 * S, 0],
      [0.040 * S, 0.012 * S],
      [0.026 * S, 0.024 * S],
      [0.022 * S, 0.056 * S],
      [0, 0.058 * S]
    ], 16);
    const restBase = markNamedPart(makeMesh('fan_rest_pedestal', restBaseGeo, matLacquer));
    restBase.position.set(0, 0, 0);
    animGroup.add(restBase);
    restBaseGeo.dispose();

    const restRingGeo = new THREE.TorusGeometry(0.036 * S, 0.0045 * S, 8, 18);
    const restRing = makeMesh('fan_rest_brass_ring', restRingGeo, matBrass);
    restRing.rotation.x = Math.PI * 0.5;
    restRing.position.set(0, 0.012 * S, 0);
    animGroup.add(restRing);
    restRingGeo.dispose();
  }

  // Standard sockets & analytical collider
  addSocket('top_stack', animGroup, [0, L.pivotY + L.rOuter + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.standTrayY, L.standFrontZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.bailY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_paper_fan',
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
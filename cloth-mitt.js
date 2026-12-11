// Asset: cloth_mitt | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Quilted vinyl-chibi cloth oven mitt with bias-tape piping, diamond quilting, optional palm grip pad & hanging hearth charm.
// Archetype: loot_pickup | RigClass: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'cloth_mitt',
  name: 'Quilted Cloth Mitt',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.26,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'kitchen_tool', 'customizable_colorway'],
  sceneTags: ['mitt', 'oven_mitt', 'cloth', 'kitchen', 'bakery', 'culinary', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup grip anchor for equipping or countertop placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hearth_crimson',
      options: ['hearth_crimson', 'sage_bakery', 'cobalt_gingham']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mittHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasGripPad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHangLoop: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hearth Crimson Mitt',
      values: { colorway: 'hearth_crimson', accentColor: '', mittHeight: 0.36, hasGripPad: true, hasHangLoop: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bakery Mitt',
      values: { colorway: 'sage_bakery', accentColor: '', mittHeight: 0.28, hasGripPad: false, hasHangLoop: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Chef Gauntlet Mitt',
      values: { colorway: 'cobalt_gingham', accentColor: '', mittHeight: 0.46, hasGripPad: true, hasHangLoop: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Warm Hearth Glow Mitt',
      values: { colorway: 'hearth_crimson', accentColor: '#FF9E2C', mittHeight: 0.38, hasGripPad: true, hasHangLoop: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Classic Quilted Sage Mitt',
      values: { colorway: 'sage_bakery', accentColor: '#3B8C5A', mittHeight: 0.34, hasGripPad: false, hasHangLoop: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cast_iron_skillet',
    'artisan_sourdough_loaf',
    'wooden_rolling_pin',
    'ceramic_mixing_bowl'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hearth_crimson', 'sage_bakery', 'cobalt_gingham'], 'hearth_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mittHeight = clamp(options.mittHeight, 0.28, 0.46, 0.36);
  const hasGripPad = options.hasGripPad !== undefined ? Boolean(options.hasGripPad) : true;
  const hasHangLoop = options.hasHangLoop !== undefined ? Boolean(options.hasHangLoop) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, mittHeight, hasGripPad, hasHangLoop, nightMode, scale: S
  });

  const PALETTES = {
    hearth_crimson: { cloth: '#C93B4B', trim: '#FFF6E5', lining: '#7A2430', grip: '#4A372D', brass: '#D4A24C', wood: '#9C6B3F', ember: '#FF9E2C' },
    sage_bakery:    { cloth: '#4C8B64', trim: '#F7EFE0', lining: '#2E593F', grip: '#5A4535', brass: '#D4A24C', wood: '#8B5A32', ember: '#FFD166' },
    cobalt_gingham: { cloth: '#2F6FD6', trim: '#EEF5FB', lining: '#1E468A', grip: '#3A414A', brass: '#B8C4D0', wood: '#9C6B3F', ember: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hearth_crimson;
  const emberHex = resolveHex(accentColor, pal.ember);

  const totalH = mittHeight * S;
  const cuffH = totalH * 0.26;
  const bodyH = totalH - cuffH;
  const rCuffX = 0.088 * S;
  const rCuffZ = 0.052 * S;
  const rPalmX = 0.098 * S;
  const rPalmZ = 0.054 * S;
  const rThumb = 0.036 * S;
  const rPiping = 0.0085 * S;
  const L = strictLayout({
    S, totalH, cuffH, bodyH, rCuffX, rCuffZ, rPalmX, rPalmZ, rThumb, rPiping
  });

  const matCloth = makeMat('mat_mitt_cloth', 'primary_surface', {
    color: pal.cloth, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matTrim = makeMat('mat_mitt_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
  });
  const matLining = makeMat('mat_mitt_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matGrip = makeMat('mat_mitt_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.44, metalness: 0.04, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_mitt_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_mitt_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matEmber = makeMat('mat_mitt_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.18,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hearth_crimson;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_mitt_cloth) matByName.mat_mitt_cloth.color.set(p.cloth);
    if (matByName.mat_mitt_trim) matByName.mat_mitt_trim.color.set(p.trim);
    if (matByName.mat_mitt_lining) matByName.mat_mitt_lining.color.set(p.lining);
    if (matByName.mat_mitt_grip) matByName.mat_mitt_grip.color.set(p.grip);
    if (matByName.mat_mitt_brass) matByName.mat_mitt_brass.color.set(p.brass);
    if (matByName.mat_mitt_wood) matByName.mat_mitt_wood.color.set(p.wood);
    if (matByName.mat_mitt_ember) {
      matByName.mat_mitt_ember.color.set(eHex);
      setDayEmissive(matByName.mat_mitt_ember, eHex, 0.18);
      setNightEmissive(matByName.mat_mitt_ember, eHex, 1.35);
    }
  });

  const evalPalmHalfX = (u) => {
    if (u < 0.25) return L.rCuffX + (L.rPalmX - L.rCuffX) * (u / 0.25);
    if (u < 0.68) return L.rPalmX * (1.0 + 0.05 * Math.sin(((u - 0.25) / 0.43) * Math.PI));
    const t = (u - 0.68) / 0.32;
    return L.rPalmX * Math.sqrt(Math.max(0.015, 1.0 - t * t));
  };

  const evalPalmHalfZ = (u) => {
    if (u < 0.25) return L.rCuffZ + (L.rPalmZ - L.rCuffZ) * (u / 0.25);
    if (u < 0.72) return L.rPalmZ * (1.0 + 0.08 * Math.sin(((u - 0.25) / 0.47) * Math.PI));
    const t = (u - 0.72) / 0.28;
    return L.rPalmZ * Math.max(0.18, Math.sqrt(Math.max(0.03, 1.0 - t * t * 0.92)));
  };

  const cuffGeo = makeLatheProfile([
    [0, 0.010 * S],
    [L.rCuffX * 0.80, 0.010 * S],
    [L.rCuffX * 0.94, 0],
    [L.rCuffX * 1.02, 0.008 * S],
    [L.rCuffX * 1.04, L.cuffH * 0.50],
    [L.rCuffX * 1.00, L.cuffH + 0.012 * S],
    [0, L.cuffH + 0.012 * S]
  ], 24, [1.0, 1.0, L.rCuffZ / L.rCuffX]);
  const cuffMesh = markNamedPart(makeMesh('mitt_cuff_collar', cuffGeo, matCloth));
  animGroup.add(cuffMesh);
  cuffGeo.dispose();

  const liningGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rCuffX * 0.82, 0.004 * S],
    [L.rCuffX * 0.82, L.cuffH * 0.42],
    [0, L.cuffH * 0.42]
  ], 18, [1.0, 1.0, (L.rCuffZ * 0.86) / (L.rCuffX * 0.82)]);
  animGroup.add(makeMesh('mitt_cuff_lining', liningGeo, matLining));
  liningGeo.dispose();

  const makeOvalLoopPts = (rx, rz, yPos, count = 24) => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      pts.push([Math.cos(a) * rx, yPos, Math.sin(a) * rz]);
    }
    return pts;
  };

  const botPipingGeo = makeTaperedTube(
    makeOvalLoopPts(L.rCuffX * 1.02, L.rCuffZ * 1.04, 0.012 * S),
    L.rPiping * 1.15, 28, 8, { closed: true, profile: 'round' }
  );
  animGroup.add(markNamedPart(makeMesh('mitt_cuff_piping_bot', botPipingGeo, matTrim)));
  botPipingGeo.dispose();

  const topPipingGeo = makeTaperedTube(
    makeOvalLoopPts(L.rCuffX * 1.02, L.rCuffZ * 1.05, L.cuffH),
    L.rPiping * 0.92, 28, 8, { closed: true, profile: 'round' }
  );
  animGroup.add(markNamedPart(makeMesh('mitt_cuff_piping_top', topPipingGeo, matTrim)));
  topPipingGeo.dispose();

  const palmPath = [];
  const palmStations = [];
  const palmSteps = 10;
  const yStart = L.cuffH - 0.012 * S;
  const yEnd = L.totalH;
  for (let i = 0; i <= palmSteps; i++) {
    const u = i / palmSteps;
    const y = yStart + (yEnd - yStart) * u;
    const xShift = u > 0.65 ? -0.008 * S * ((u - 0.65) / 0.35) : 0;
    palmPath.push([xShift, y, 0]);
    palmStations.push({
      t: u,
      profile: 'circle',
      scaleX: evalPalmHalfX(u),
      scaleY: evalPalmHalfZ(u)
    });
  }
  const palmGeo = makeLoftSurface(palmPath, palmStations, {
    tubularSeg: 22, radialSeg: 22, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const palmMesh = markNamedPart(makeMesh('mitt_palm_body', palmGeo, matCloth));
  animGroup.add(palmMesh);
  palmGeo.dispose();

  const edgePts = [];
  const edgeSteps = 18;
  for (let i = 0; i <= edgeSteps; i++) {
    const u = i / edgeSteps;
    const y = L.cuffH + L.bodyH * u;
    const xShift = u > 0.65 ? -0.008 * S * ((u - 0.65) / 0.35) : 0;
    edgePts.push([xShift - evalPalmHalfX(u) - 0.001 * S, y, 0]);
  }
  for (let i = edgeSteps - 1; i >= 0; i--) {
    const u = i / edgeSteps;
    const y = L.cuffH + L.bodyH * u;
    const xShift = u > 0.65 ? -0.008 * S * ((u - 0.65) / 0.35) : 0;
    edgePts.push([xShift + evalPalmHalfX(u) + 0.001 * S, y, 0]);
  }
  const edgePipingGeo = makeTaperedTube(edgePts, L.rPiping * 0.88, 36, 8, { profile: 'round', capEnds: true });
  animGroup.add(markNamedPart(makeMesh('mitt_edge_piping', edgePipingGeo, matTrim)));
  edgePipingGeo.dispose();

  const thumbBaseY = L.cuffH + L.bodyH * 0.16;
  const thumbPts = [
    [L.rPalmX * 0.58, thumbBaseY, 0.006 * S],
    [L.rPalmX * 1.02, thumbBaseY + L.bodyH * 0.11, 0.010 * S],
    [L.rPalmX * 1.38, thumbBaseY + L.bodyH * 0.25, 0.012 * S],
    [L.rPalmX * 1.50, thumbBaseY + L.bodyH * 0.42, 0.008 * S],
    [L.rPalmX * 1.44, thumbBaseY + L.bodyH * 0.54, 0.002 * S]
  ];
  const thumbRadii = [L.rThumb * 1.18, L.rThumb * 1.08, L.rThumb * 0.98, L.rThumb * 0.86, L.rThumb * 0.52];
  const thumbGeo = makeTaperedTube(thumbPts, thumbRadii, 16, 14, {
    profile: 'round', aspect: 0.78, capEnds: true, normalHint: [0, 0, 1]
  });
  const thumbMesh = markNamedPart(makeMesh('mitt_thumb_body', thumbGeo, matCloth));
  animGroup.add(thumbMesh);
  thumbGeo.dispose();

  const thumbRidgePts = [
    [L.rPalmX * 0.96, thumbBaseY - 0.016 * S, 0.008 * S],
    [L.rPalmX * 1.34, thumbBaseY + L.bodyH * 0.14, 0.010 * S],
    [L.rPalmX * 1.66, thumbBaseY + L.bodyH * 0.34, 0.008 * S],
    [L.rPalmX * 1.62, thumbBaseY + L.bodyH * 0.53, 0.002 * S],
    [L.rPalmX * 1.42, thumbBaseY + L.bodyH * 0.60, 0.002 * S],
    [L.rPalmX * 1.24, thumbBaseY + L.bodyH * 0.48, 0.004 * S]
  ];
  const thumbPipingGeo = makeTaperedTube(thumbRidgePts, L.rPiping * 0.72, 18, 6, { profile: 'round', capEnds: true });
  animGroup.add(makeMesh('mitt_thumb_piping', thumbPipingGeo, matTrim));
  thumbPipingGeo.dispose();

  const gussetGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.042 * S, 0.012 * S, 2, 2.4);
  const gussetMesh = makeMesh('mitt_thumb_gusset', gussetGeo, matTrim);
  gussetMesh.position.set(L.rPalmX * 1.02, thumbBaseY + L.bodyH * 0.28, 0.008 * S);
  gussetMesh.rotation.z = -0.35;
  animGroup.add(gussetMesh);
  gussetGeo.dispose();

  const buildQuiltLine = (name, sideSign, u0, xFrac0, u1, xFrac1) => {
    const pts = [];
    const segs = 7;
    for (let k = 0; k <= segs; k++) {
      const f = k / segs;
      const u = u0 + (u1 - u0) * f;
      const xFrac = xFrac0 + (xFrac1 - xFrac0) * f;
      const rx = evalPalmHalfX(u);
      const rz = evalPalmHalfZ(u);
      const xShift = u > 0.65 ? -0.008 * S * ((u - 0.65) / 0.35) : 0;
      const clampedX = Math.max(-0.84, Math.min(0.84, xFrac));
      const zSurf = rz * Math.sqrt(Math.max(0.08, 1.0 - clampedX * clampedX));
      pts.push([xShift + clampedX * rx, L.cuffH + L.bodyH * u, sideSign * (zSurf + 0.0018 * S)]);
    }
    const qGeo = makeTaperedTube(pts, 0.0034 * S, 10, 6, { profile: 'round', capEnds: true });
    animGroup.add(makeMesh(name, qGeo, matTrim, false));
    qGeo.dispose();
  };

  buildQuiltLine('mitt_quilt_back_1', -1, 0.08, -0.68, 0.56, 0.62);
  buildQuiltLine('mitt_quilt_back_2', -1, 0.24, -0.74, 0.78, 0.44);
  buildQuiltLine('mitt_quilt_back_3', -1, 0.48, -0.64, 0.88, 0.08);
  buildQuiltLine('mitt_quilt_back_4', -1, 0.08, 0.68, 0.56, -0.62);
  buildQuiltLine('mitt_quilt_back_5', -1, 0.24, 0.74, 0.78, -0.44);
  buildQuiltLine('mitt_quilt_back_6', -1, 0.48, 0.64, 0.88, -0.08);

  buildQuiltLine('mitt_quilt_front_1', 1, 0.54, -0.66, 0.88, 0.22);
  buildQuiltLine('mitt_quilt_front_2', 1, 0.54, 0.66, 0.88, -0.22);
  buildQuiltLine('mitt_quilt_front_3', 1, 0.10, -0.62, 0.42, 0.58);
  buildQuiltLine('mitt_quilt_front_4', 1, 0.10, 0.62, 0.42, -0.58);

  if (hasGripPad) {
    const padGeo = makeCurvedPatch(L.rPalmX * 1.28, L.bodyH * 0.46, 0.012 * S, 0.22, 0.14, { segX: 10, segY: 10, oval: 0.35 });
    const padMesh = markNamedPart(makeMesh('mitt_palm_grip_pad', padGeo, matGrip));
    padMesh.position.set(0.004 * S, L.cuffH + L.bodyH * 0.42, L.rPalmZ + 0.004 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    const ribGeo = makeRoundedBox(L.rPalmX * 0.92, 0.011 * S, 0.009 * S, 0.004 * S, 1, 2.3);
    for (let i = 0; i < 4; i++) {
      const ry = L.cuffH + L.bodyH * (0.28 + i * 0.095);
      const rib = makeMesh(`mitt_grip_rib_${i + 1}`, ribGeo, matTrim);
      rib.position.set(0.004 * S, ry, L.rPalmZ + 0.010 * S);
      animGroup.add(rib);
    }
    ribGeo.dispose();

    const thumbPadGeo = makeRoundedBox(0.036 * S, 0.056 * S, 0.010 * S, 0.004 * S, 1, 2.3);
    const thumbPad = makeMesh('mitt_thumb_grip_pad', thumbPadGeo, matGrip);
    thumbPad.position.set(L.rPalmX * 1.38, thumbBaseY + L.bodyH * 0.34, L.rThumb * 0.68 + 0.010 * S);
    thumbPad.rotation.set(0, 0.18, -0.28);
    animGroup.add(thumbPad);
    thumbPadGeo.dispose();
  }

  const snapBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.016 * S, 0.006 * S], [0.012 * S, 0.008 * S], [0, 0.008 * S]
  ], 14));
  const snapBase = makeMesh('mitt_cuff_snap_base', snapBaseGeo, matBrass);
  snapBase.rotation.x = Math.PI / 2;
  snapBase.position.set(-L.rCuffX * 0.56, L.cuffH * 0.52, L.rCuffZ * 0.86);
  animGroup.add(snapBase);
  snapBaseGeo.dispose();

  const heatPipGeo = new THREE.SphereGeometry(0.008 * S, 10, 8);
  const heatPip = markNamedPart(makeMesh('mitt_heat_pip', heatPipGeo, matEmber, false));
  heatPip.position.set(-L.rCuffX * 0.56, L.cuffH * 0.52, L.rCuffZ * 0.86 + 0.009 * S);
  animGroup.add(heatPip);
  heatPipGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const [ri, rx] of [[1, -L.rCuffX * 0.45], [2, L.rCuffX * 0.45]]) {
    const rev = makeMesh(`mitt_cuff_rivet_${ri}`, rivetGeo, matBrass);
    rev.position.set(rx, L.cuffH * 0.52, -L.rCuffZ * 0.94);
    animGroup.add(rev);
  }
  rivetGeo.dispose();

  const patchW = 0.072 * S;
  const patchH = 0.036 * S;
  const patchGeo = makeRoundedBox(patchW, patchH, 0.009 * S, 0.003 * S, 1, 2.4);
  const patchBase = markNamedPart(makeMesh('mitt_brand_patch_base', patchGeo, matTrim));
  patchBase.position.set(0.014 * S, L.cuffH * 0.52, L.rCuffZ + 0.003 * S);
  animGroup.add(patchBase);
  patchGeo.dispose();

  const matPatchDecal = makeCanvasDecal('mat_mitt_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(38, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#3E2B14';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEARTH', 66, h * 0.40, w - 82);
    ctx2d.fillStyle = '#9C6B3F';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('240°C SAFE', 66, h * 0.70, w - 82);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('mitt_brand_decal', patchBase, matPatchDecal, [patchW * 0.90, patchH * 0.86], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  if (hasHangLoop) {
    const grommetGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.015 * S, 0.005 * S, 8, 16));
    const grommet = markNamedPart(makeMesh('mitt_grommet_ring', grommetGeo, matBrass));
    grommet.rotation.y = Math.PI / 2;
    grommet.position.set(-L.rCuffX - 0.003 * S, L.cuffH * 0.56, 0);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const loopPts = [
      [-L.rCuffX + 0.002 * S, L.cuffH * 0.60, 0],
      [-L.rCuffX - 0.032 * S, L.cuffH * 0.66, 0.006 * S],
      [-L.rCuffX - 0.056 * S, L.cuffH * 0.46, 0.008 * S],
      [-L.rCuffX - 0.044 * S, L.cuffH * 0.24, 0.002 * S],
      [-L.rCuffX + 0.002 * S, L.cuffH * 0.48, -0.004 * S]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.0065 * S, 16, 6, { profile: 'strap', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('mitt_hang_loop', loopGeo, matTrim)));
    loopGeo.dispose();

    const jumpRingGeo = new THREE.TorusGeometry(0.010 * S, 0.003 * S, 6, 12);
    const jumpRing = makeMesh('mitt_charm_ring', jumpRingGeo, matBrass);
    jumpRing.position.set(-L.rCuffX - 0.052 * S, L.cuffH * 0.36, 0.006 * S);
    animGroup.add(jumpRing);
    jumpRingGeo.dispose();

    const charmPts = [
      [-0.016 * S, 0.022 * S], [0.016 * S, 0.022 * S],
      [0.020 * S, -0.012 * S], [0, -0.026 * S], [-0.020 * S, -0.012 * S]
    ];
    const charmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(charmPts, 0.010 * S, 0.003 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
    }));
    const charmMesh = markNamedPart(makeMesh('mitt_charm_tag', charmGeo, matWood));
    charmMesh.position.set(-L.rCuffX - 0.054 * S, L.cuffH * 0.24, 0.006 * S);
    charmMesh.rotation.set(0.08, 0.32, 0.14);
    animGroup.add(charmMesh);
    charmGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.totalH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
  addAutoCollider(animGroup, { name: 'col_cloth_mitt', type: 'box', parentNode: animGroup, layer: 'pickup' });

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
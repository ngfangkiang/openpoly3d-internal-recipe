// Asset: rolled_flying_carpet | Pack: arabian_bazaar | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi rolled Arabian flying carpet with pinched strap waists, spiral cores,
// braided tassels, optional carved bazaar display cradle, and glowing arcane flight-rod finial.

export const meta = {
  id: 'rolled_flying_carpet',
  name: 'Rolled Flying Carpet',
  pack: 'arabian_bazaar',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'bazaar_prop', 'magical_relic', 'customizable_colorway'],
  sceneTags: ['arabian', 'bazaar', 'carpet', 'flying_carpet', 'magic', 'rug', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the rolled carpet for stacking small bazaar trinkets or lanterns',
    pickup_center: 'Geometric center of the rolled carpet for carry or mount pickup interaction'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sultan_crimson',
      options: ['sultan_crimson', 'midnight_sapphire', 'oasis_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    carpetLength: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasDisplayCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    strapCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 3,
      step: 1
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: "Sultan's Crimson Carpet",
      values: { colorway: 'sultan_crimson', accentColor: '', carpetLength: 1.05, hasDisplayCradle: true, strapCount: 2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: "Traveler's Floor Roll",
      values: { colorway: 'oasis_emerald', accentColor: '', carpetLength: 0.75, hasDisplayCradle: false, strapCount: 2, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: "Grand Vizier's Relic",
      values: { colorway: 'midnight_sapphire', accentColor: '', carpetLength: 1.35, hasDisplayCradle: true, strapCount: 3, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Starlight Enchanted Roll',
      values: { colorway: 'midnight_sapphire', accentColor: '#00E5FF', carpetLength: 1.10, hasDisplayCradle: true, strapCount: 3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unmounted Caravan Carpet',
      values: { colorway: 'sultan_crimson', accentColor: '#FF9E2C', carpetLength: 1.20, hasDisplayCradle: false, strapCount: 3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arabian_brass_lantern',
    'bazaar_spice_basket',
    'enchanted_genie_lamp',
    'carved_sandstone_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferWorldTerrainRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sultan_crimson', 'midnight_sapphire', 'oasis_emerald'], 'sultan_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const carpetLength = clamp(options.carpetLength, 0.75, 1.35, 1.05);
  const hasDisplayCradle = options.hasDisplayCradle !== undefined ? Boolean(options.hasDisplayCradle) : true;
  const strapCount = clampInt(options.strapCount, 2, 3, 2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, carpetLength, hasDisplayCradle, strapCount, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    sultan_crimson:    { fabric: '#B52B3B', trim: '#E6B84C', inner: '#7A1D2B', leather: '#5A3620', wood: '#6E4526', brass: '#D9A54A', gem: '#00E5FF' },
    midnight_sapphire: { fabric: '#23498C', trim: '#E8C15A', inner: '#162D5A', leather: '#472C1E', wood: '#593A24', brass: '#E0B254', gem: '#FF9E2C' },
    oasis_emerald:     { fabric: '#257554', trim: '#E5B952', inner: '#184D38', leather: '#5E3A24', wood: '#7D512D', brass: '#D4A24C', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.sultan_crimson;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rollLen = carpetLength * S;
  const halfLen = rollLen * 0.5;
  const rOuter = 0.135 * S;
  const rPinch = rOuter - 0.009 * S;
  const strapX = halfLen * 0.46;
  const cradleX = halfLen * 0.72;
  const cradleH = hasDisplayCradle ? 0.155 * S : 0;
  const carpetY = hasDisplayCradle ? (cradleH + rOuter - 0.008 * S) : rOuter;
  const smooth = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, rollLen, halfLen, rOuter, rPinch, strapX, cradleX, cradleH, carpetY, smooth, hasDisplayCradle, strapCount
  });

  const matFabric = makeMat('mat_carpet_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_carpet_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.10, microKind: 'cloth_fold'
  });
  const matInner = makeMat('mat_carpet_inner', 'cloth_accent', {
    color: pal.inner, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_carpet_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matWood = makeMat('mat_cradle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matBrass = makeMat('mat_carpet_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGem = makeMat('mat_arcane_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.24,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matWeaveDecal = makeCanvasDecal('mat_carpet_weave_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.inner;
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.trim;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 68);
    ctx2d.lineTo(cx + 115, cy);
    ctx2d.lineTo(cx, cy + 68);
    ctx2d.lineTo(cx - 115, cy);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.fabric;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 48);
    ctx2d.lineTo(cx + 84, cy);
    ctx2d.lineTo(cx, cy + 48);
    ctx2d.lineTo(cx - 84, cy);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.strokeStyle = gemHex;
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * 14, cy + Math.sin(a) * 14);
      ctx2d.lineTo(cx + Math.cos(a) * 34, cy + Math.sin(a) * 34);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = gemHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 11, 0, Math.PI * 2);
    ctx2d.fill();

    for (const sx of [-1, 1]) {
      const dx = cx + sx * 165;
      ctx2d.strokeStyle = pal.trim;
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(dx, cy - 36);
      ctx2d.lineTo(dx + 32, cy);
      ctx2d.lineTo(dx, cy + 36);
      ctx2d.lineTo(dx - 32, cy);
      ctx2d.closePath();
      ctx2d.stroke();
    }
  }, {
    width: 512, height: 256, roughness: 0.78, metalness: 0.12,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sultan_crimson;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_carpet_fabric) matByName.mat_carpet_fabric.color.set(p.fabric);
    if (matByName.mat_carpet_trim) matByName.mat_carpet_trim.color.set(p.trim);
    if (matByName.mat_carpet_inner) matByName.mat_carpet_inner.color.set(p.inner);
    if (matByName.mat_carpet_leather) matByName.mat_carpet_leather.color.set(p.leather);
    if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.wood);
    if (matByName.mat_carpet_brass) matByName.mat_carpet_brass.color.set(p.brass);
    if (matByName.mat_arcane_gem) {
      matByName.mat_arcane_gem.color.set(gHex);
      setDayEmissive(matByName.mat_arcane_gem, gHex, 0.24);
      setNightEmissive(matByName.mat_arcane_gem, gHex, 1.45);
    }
    if (matByName.mat_carpet_weave_decal) {
      setDayEmissive(matByName.mat_carpet_weave_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_carpet_weave_decal, gHex, 0.85);
    }
  });

  const strapXs = L.strapCount === 3 ? [-L.strapX, 0, L.strapX] : [-L.strapX, L.strapX];

  const evalRollRadius = (xPos) => {
    let r = L.rOuter;
    for (const sx of strapXs) {
      const dist = Math.abs(xPos - sx);
      if (dist < 0.075 * S) {
        const u = dist / (0.075 * S);
        r -= (L.rOuter - L.rPinch) * 0.5 * (1 + Math.cos(u * Math.PI));
      }
    }
    const endDist = L.halfLen - Math.abs(xPos);
    if (endDist < 0.025 * S) {
      const e = Math.max(0, endDist / (0.025 * S));
      r -= 0.008 * S * (1 - e);
    }
    return r;
  };

  const rollPairs = [[0, -L.halfLen + 0.018 * S], [L.rOuter * 0.34, -L.halfLen + 0.018 * S], [L.rOuter * 0.42, -L.halfLen + 0.004 * S], [L.rOuter * 0.72, -L.halfLen + 0.004 * S], [L.rOuter * 0.88, -L.halfLen]];
  const rollSamples = 24;
  for (let i = 0; i <= rollSamples; i++) {
    const xPos = -L.halfLen + (i / rollSamples) * L.rollLen;
    rollPairs.push([evalRollRadius(xPos), xPos]);
  }
  rollPairs.push([L.rOuter * 0.88, L.halfLen], [L.rOuter * 0.72, L.halfLen - 0.004 * S], [L.rOuter * 0.42, L.halfLen - 0.004 * S], [L.rOuter * 0.34, L.halfLen - 0.018 * S], [0, L.halfLen - 0.018 * S]);

  const rollGeo = makeLatheProfile(rollPairs, 26);
  const rollMesh = markNamedPart(makeMesh('carpet_roll_body', rollGeo, matFabric));
  rollMesh.rotation.z = -Math.PI * 0.5;
  rollMesh.position.set(0, L.carpetY, 0);
  animGroup.add(rollMesh);
  rollGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const borderX = sx * (L.halfLen - 0.075 * S);
    const rBand = evalRollRadius(borderX) + 0.005 * S;
    const bandGeo = makeLatheProfile([
      [rBand - 0.007 * S, -0.028 * S], [rBand, -0.022 * S],
      [rBand, 0.022 * S], [rBand - 0.007 * S, 0.028 * S]
    ], 22);
    const bandMesh = makeMesh(`carpet_gold_border_${tag}`, bandGeo, matTrim);
    bandMesh.rotation.z = -Math.PI * 0.5;
    bandMesh.position.set(borderX, L.carpetY, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    const spiralPts = [];
    for (let k = 0; k <= 18; k++) {
      const t = k / 18;
      const ang = t * Math.PI * 4.4;
      const rad = (0.026 + t * 0.088) * S;
      spiralPts.push([sx * (L.halfLen - 0.003 * S + t * 0.004 * S), L.carpetY + Math.sin(ang) * rad, Math.cos(ang) * rad]);
    }
    const spiralGeo = makeTaperedTube(spiralPts, 0.0075 * S, 24, 6, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh(`carpet_spiral_coil_${tag}`, spiralGeo, matTrim)));
    spiralGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, -0.016 * S], [0.032 * S, -0.016 * S], [0.034 * S, 0.006 * S], [0, 0.006 * S]
    ], 12);
    const coreMesh = makeMesh(`carpet_inner_core_${tag}`, coreGeo, matInner);
    coreMesh.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    coreMesh.position.set(sx * (L.halfLen - 0.012 * S), L.carpetY, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();
  }

  mountSurfaceDecal('carpet_top_medallion', rollMesh, matWeaveDecal, [L.rollLen * 0.42, L.rOuter * 1.15], {
    face: '+y', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
  });
  mountSurfaceDecal('carpet_back_medallion', rollMesh, matWeaveDecal, [L.rollLen * 0.42, L.rOuter * 1.05], {
    face: '-z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
  });

  const lipY = Math.max(0.032 * S, L.carpetY - L.rOuter * 0.46);
  const lipZ = L.rOuter * 0.88;
  const lipGeo = makeRoundedBox(L.rollLen - 0.02 * S, 0.026 * S, 0.068 * S, 0.009 * S, 2, L.smooth);
  const lipMesh = markNamedPart(makeMesh('carpet_unfurl_lip', lipGeo, matFabric));
  lipMesh.position.set(0, lipY, lipZ);
  lipMesh.rotation.x = 0.28;
  animGroup.add(lipMesh);
  lipGeo.dispose();

  const lipTrimGeo = makeRoundedBox(L.rollLen - 0.012 * S, 0.016 * S, 0.022 * S, 0.006 * S, 1, L.smooth);
  const lipTrim = makeMesh('carpet_lip_gold_trim', lipTrimGeo, matTrim);
  lipTrim.position.set(0, lipY - 0.006 * S, lipZ + 0.030 * S);
  lipTrim.rotation.x = 0.28;
  animGroup.add(lipTrim);
  lipTrimGeo.dispose();

  const fringeGeo = makeLatheProfile([
    [0, -0.022 * S], [0.009 * S, -0.018 * S], [0.006 * S, 0.004 * S], [0.009 * S, 0.010 * S], [0, 0.012 * S]
  ], 8);
  const fringeCount = 7;
  for (let i = 0; i < fringeCount; i++) {
    const fx = -L.halfLen * 0.78 + (i / (fringeCount - 1)) * L.rollLen * 0.78;
    const fr = makeMesh(`carpet_fringe_${i + 1}`, fringeGeo, matTrim);
    fr.position.set(fx, Math.max(0.024 * S, lipY - 0.014 * S), lipZ + 0.042 * S);
    fr.rotation.set(0.35 + (rand() - 0.5) * 0.12, 0, (rand() - 0.5) * 0.14);
    animGroup.add(fr);
  }
  fringeGeo.dispose();

  const tasselBeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.016 * S, 0.005 * S], [0.018 * S, 0.018 * S], [0.012 * S, 0.028 * S], [0, 0.030 * S]
  ], 10));
  const tasselSkirtGeo = makeLatheProfile([
    [0, -0.068 * S], [0.024 * S, -0.064 * S], [0.019 * S, -0.026 * S], [0.011 * S, 0.004 * S], [0, 0.006 * S]
  ], 10);

  for (const [ti, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
    const tx = sx * (L.halfLen - 0.024 * S);
    const tz = sz > 0 ? (lipZ + 0.036 * S) : -(L.rOuter * 0.88);
    const ty = L.hasDisplayCradle ? (L.carpetY - L.rOuter * 0.42) : Math.max(0.068 * S, L.carpetY - L.rOuter * 0.35);
    const tiltX = sz > 0 ? 0.28 : -0.26;
    const tiltZ = sx * (0.18 + (rand() - 0.5) * 0.08);

    const bead = makeMesh(`carpet_tassel_bead_${ti}`, tasselBeadGeo, matBrass);
    bead.position.set(tx, ty, tz);
    bead.rotation.set(tiltX, 0, tiltZ);
    animGroup.add(bead);

    const skirt = markNamedPart(makeMesh(`carpet_tassel_skirt_${ti}`, tasselSkirtGeo, matTrim));
    skirt.position.set(tx + sx * 0.005 * S, ty - 0.004 * S, tz + sz * 0.006 * S);
    skirt.rotation.set(tiltX, 0, tiltZ);
    animGroup.add(skirt);
  }
  tasselBeadGeo.dispose();
  tasselSkirtGeo.dispose();

  const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.044 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const bucklePinGeo = makeRoundedBox(0.009 * S, 0.034 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const [idx, sx] of strapXs.entries()) {
    const rStrap = L.rPinch + 0.007 * S;
    const strapPts = [];
    for (let k = 0; k < 18; k++) {
      const a = (k / 18) * Math.PI * 2;
      strapPts.push([sx, L.carpetY + Math.sin(a) * rStrap, Math.cos(a) * rStrap]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.022 * S, 24, 6, {
      closed: true, profile: 'strap', aspect: 0.36, widthHint: [1, 0, 0]
    });
    animGroup.add(markNamedPart(makeMesh(`carpet_strap_${idx + 1}`, strapGeo, matLeather)));
    strapGeo.dispose();

    const buckAng = 0.58;
    const buckY = L.carpetY + Math.sin(buckAng) * (rStrap + 0.006 * S);
    const buckZ = Math.cos(buckAng) * (rStrap + 0.006 * S);

    const buckle = makeMesh(`carpet_buckle_${idx + 1}`, buckleFrameGeo, matBrass);
    buckle.position.set(sx, buckY, buckZ);
    buckle.rotation.x = -buckAng;
    animGroup.add(buckle);

    const pin = makeMesh(`carpet_buckle_pin_${idx + 1}`, bucklePinGeo, matBrass);
    pin.position.set(sx, buckY, buckZ + 0.006 * S);
    pin.rotation.x = -buckAng;
    animGroup.add(pin);

    for (const rz of [-1, 1]) {
      const rivAng = rz > 0 ? 0.95 : 2.25;
      const riv = makeMesh(`carpet_strap_rivet_${idx + 1}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx, L.carpetY + Math.sin(rivAng) * (rStrap + 0.006 * S), Math.cos(rivAng) * (rStrap + 0.006 * S));
      animGroup.add(riv);
    }

    if (idx === 1 && L.strapCount === 3) {
      const centerGem = makeMesh('carpet_center_clasp_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matGem, false);
      centerGem.position.set(0, buckY + 0.006 * S, buckZ + 0.012 * S);
      animGroup.add(centerGem);
    }
  }
  buckleFrameGeo.dispose();
  bucklePinGeo.dispose();

  const handleBaseY = L.carpetY + L.rPinch + 0.012 * S;
  const dRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 14);
  const dBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, 0.036 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const dBase = makeMesh(`handle_mount_${tag}`, dBaseGeo, matBrass);
    dBase.position.set(sx * L.strapX, handleBaseY, 0);
    animGroup.add(dBase);

    const dRing = makeMesh(`handle_ring_${tag}`, dRingGeo, matBrass);
    dRing.position.set(sx * L.strapX, handleBaseY + 0.018 * S, 0);
    dRing.rotation.y = Math.PI * 0.5;
    animGroup.add(dRing);
  }
  dRingGeo.dispose();
  dBaseGeo.dispose();

  const handlePts = [
    [-L.strapX, handleBaseY + 0.024 * S, 0],
    [-L.strapX * 0.62, handleBaseY + 0.072 * S, 0],
    [0, handleBaseY + 0.088 * S, 0],
    [L.strapX * 0.62, handleBaseY + 0.072 * S, 0],
    [L.strapX, handleBaseY + 0.024 * S, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.015 * S, 18, 8, { profile: 'strap', aspect: 0.65, widthHint: [0, 0, 1] });
  animGroup.add(markNamedPart(makeMesh('carpet_carry_handle', handleGeo, matLeather)));
  handleGeo.dispose();

  const gripWrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.032 * S, 0.034 * S, 0.009 * S, 2, 2.6));
  const gripWrap = makeMesh('handle_brass_grip', gripWrapGeo, matBrass);
  gripWrap.position.set(0, handleBaseY + 0.088 * S, 0);
  animGroup.add(gripWrap);
  gripWrapGeo.dispose();

  const rodAnchorX = L.halfLen - 0.018 * S;
  const rodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.028 * S, 0.025 * S], [0.018 * S, 0.042 * S],
    [0.030 * S, 0.056 * S], [0.016 * S, 0.074 * S], [0, 0.078 * S]
  ], 14));
  const rodMesh = markNamedPart(makeMesh('arcane_flight_rod_finial', rodGeo, matBrass));
  rodMesh.rotation.z = -Math.PI * 0.5;
  rodMesh.position.set(rodAnchorX, L.carpetY, 0);
  animGroup.add(rodMesh);
  rodGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [rodAnchorX + 0.086 * S, L.carpetY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'x' }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const coreGem = markNamedPart(makeMesh('arcane_rod_crystal', coreGemGeo, matGem, false));
  coreGem.scale.set(1.25, 0.92, 0.92);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  const charmTop = [-L.strapX, L.carpetY + 0.012 * S, L.rPinch + 0.016 * S];
  const charmBot = [-L.strapX - 0.012 * S, Math.max(0.048 * S, L.carpetY - 0.055 * S), L.rPinch + 0.030 * S];
  makeStrutBetween('wax_charm_chain', charmTop, charmBot, 0.005 * S, matBrass, { embed: 0.008 * S, parent: animGroup });
  const charmGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S], [0.026 * S, -0.008 * S], [0.030 * S, 0], [0.026 * S, 0.008 * S], [0, 0.008 * S]
  ], 10));
  const charmMesh = markNamedPart(makeMesh('bazaar_seal_charm', charmGeo, matBrass));
  charmMesh.rotation.x = Math.PI * 0.5;
  charmMesh.position.set(charmBot[0], charmBot[1], charmBot[2]);
  animGroup.add(charmMesh);
  charmGeo.dispose();

  const charmGem = makeMesh('bazaar_seal_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0))), matGem, false);
  charmGem.position.set(charmBot[0], charmBot[1], charmBot[2] + 0.009 * S);
  animGroup.add(charmGem);

  if (L.hasDisplayCradle) {
    const cradlePts = [
      [-0.185 * S, 0], [-0.115 * S, 0], [-0.070 * S, 0.052 * S], [0, 0.068 * S],
      [0.070 * S, 0.052 * S], [0.115 * S, 0], [0.185 * S, 0],
      [0.168 * S, L.cradleH + 0.078 * S], [0.132 * S, L.cradleH + 0.092 * S],
      [0.098 * S, L.cradleH + 0.036 * S], [0.048 * S, L.cradleH + 0.006 * S],
      [0, L.cradleH], [-0.048 * S, L.cradleH + 0.006 * S],
      [-0.098 * S, L.cradleH + 0.036 * S], [-0.132 * S, L.cradleH + 0.092 * S],
      [-0.168 * S, L.cradleH + 0.078 * S]
    ];
    const cradleGeo = makeBeveledExtrude(cradlePts, 0.044 * S, 0.008 * S, {
      axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
    });
    const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.078 * S, 0.006 * S, 1, 2.8));
    const hornCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.028 * S, 0.044 * S, 0.007 * S, 1, 2.6));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const frame = markNamedPart(makeMesh(`bazaar_cradle_frame_${tag}`, cradleGeo, matWood));
      frame.position.set(sx * L.cradleX, 0, 0);
      animGroup.add(frame);

      for (const sz of [-1, 1]) {
        const fTag = sz > 0 ? 'f' : 'b';
        const fCap = makeMesh(`cradle_foot_cap_${tag}_${fTag}`, footCapGeo, matBrass);
        fCap.position.set(sx * L.cradleX, 0.012 * S, sz * 0.150 * S);
        animGroup.add(fCap);

        const hCap = makeMesh(`cradle_horn_cap_${tag}_${fTag}`, hornCapGeo, matBrass);
        hCap.position.set(sx * L.cradleX, L.cradleH + 0.088 * S, sz * 0.150 * S);
        hCap.rotation.x = -sz * 0.25;
        animGroup.add(hCap);
      }
    }
    cradleGeo.dispose();
    footCapGeo.dispose();
    hornCapGeo.dispose();

    const beamGeo = makeRoundedBox(L.cradleX * 2 + 0.11 * S, 0.040 * S, 0.046 * S, 0.008 * S, 1, L.smooth);
    const beamMesh = markNamedPart(makeMesh('cradle_stretcher_beam', beamGeo, matWood));
    beamMesh.position.set(0, 0.095 * S, 0);
    animGroup.add(beamMesh);
    beamGeo.dispose();

    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.050 * S, 0.056 * S, 0.007 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const eCap = makeMesh(`cradle_beam_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
      eCap.position.set(sx * (L.cradleX + 0.052 * S), 0.095 * S, 0);
      animGroup.add(eCap);

      const bRiv = makeMesh(`cradle_beam_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      bRiv.position.set(sx * (L.cradleX + 0.066 * S), 0.095 * S, 0);
      animGroup.add(bRiv);
    }
    endCapGeo.dispose();
  }
  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.carpetY + L.rOuter, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pickup_center', animGroup, [0, L.carpetY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_rolled_carpet',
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
// Asset: butter_cookie_tin | Pack: holiday | OpenPoly3D V1.0 Recipe
// Royal embossed round butter cookie tin with hinged hollow lid, pleated paper cups, and assorted cookies.
// Rig: hinge_mechanism (lid_pivot at rear rim) | Sockets: interior_socket, top_stack

export const meta = {
  id: 'butter_cookie_tin',
  name: 'Royal Butter Cookie Tin',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['holiday', 'cookie', 'tin', 'bakery', 'gift', 'container', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cookie tin cavity for bonus treats, keepsakes, or gift pickups',
    top_stack: 'Top center of closed tin lid for stacking mugs, cards, or smaller gift tins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_blue',
      options: ['royal_blue', 'crimson_holiday', 'mint_bakery']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tinDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.82,
      step: 0.02
    },
    hasCookies: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Royal Blue Cookie Tin',
      values: { colorway: 'royal_blue', accentColor: '', tinDiameter: 0.62, hasCookies: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Empty Keepsake Tin',
      values: { colorway: 'mint_bakery', accentColor: '', tinDiameter: 0.48, hasCookies: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Gift Tin',
      values: { colorway: 'crimson_holiday', accentColor: '', tinDiameter: 0.80, hasCookies: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Hearth Holiday Tin',
      values: { colorway: 'royal_blue', accentColor: '#FF9E2C', tinDiameter: 0.66, hasCookies: true, openAmount: 0.50, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Bakery Tin',
      values: { colorway: 'crimson_holiday', accentColor: '#FFD166', tinDiameter: 0.72, hasCookies: false, openAmount: 0.40, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'holiday_cocoa_mug',
    'festive_gift_box',
    'gingerbread_house_diorama',
    'brass_tea_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_blue', 'crimson_holiday', 'mint_bakery'], 'royal_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tinDiameter = clamp(options.tinDiameter, 0.48, 0.82, 0.62);
  const hasCookies = options.hasCookies !== undefined ? Boolean(options.hasCookies) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, tinDiameter, hasCookies, openAmount, nightMode, scale: scaleVal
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
    royal_blue:      { primary: '#1E4D8C', trim: '#D9A84E', ribbon: '#C93B4B', accent: '#FF9E2C', decalBg: '#163868', decalGold: '#F2C96B' },
    crimson_holiday: { primary: '#B8293D', trim: '#E5B85B', ribbon: '#2E6F40', accent: '#FFD166', decalBg: '#8A1C2C', decalGold: '#F7D77E' },
    mint_bakery:     { primary: '#3E9B84', trim: '#D4A24C', ribbon: '#D9536F', accent: '#FF9E2C', decalBg: '#2C7564', decalGold: '#F4CE74' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_blue;
  const sealHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const rTin = tinDiameter * 0.5 * S;
  const tinH = 0.24 * S;
  const footH = 0.014 * S;
  const wallThick = 0.018 * S;
  const rInner = rTin - wallThick;
  const lidH = 0.056 * S;
  const rLid = rTin + 0.012 * S;
  const lidHingeY = footH + tinH;
  const lidHingeZ = -(rLid + 0.010 * S);
  const rCup = rInner * 0.272;
  const rRing = rInner * 0.605;
  const rMedallion = (rLid - 0.052 * S) * 0.90;
  const L = strictLayout({
    S, rTin, tinH, footH, wallThick, rInner, lidH, rLid, lidHingeY, lidHingeZ, rCup, rRing, rMedallion
  });

  const matTinPrimary = makeMat('mat_tin_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.34,
    metalness: 0.38,
    hdrMetalness: 0.62,
    clearcoat: 0.35,
    clearcoatRoughness: 0.22,
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matBrassTrim = makeMat('mat_tin_brass', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matTinInner = makeMat('mat_tin_inner', 'secondary_trim', {
    color: '#C6CED6',
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matPaperLiner = makeMat('mat_paper_liner', 'cloth_accent', {
    color: '#FFF6E5',
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matCookieDough = makeMat('mat_cookie_dough', 'organic_skin', {
    color: '#DFA152',
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matCookieChoc = makeMat('mat_cookie_choc', 'wood_natural', {
    color: '#4A2C1D',
    roughness: 0.42,
    metalness: 0.04
  });
  const matRibbon = makeMat('mat_tin_ribbon', 'cloth_accent', {
    color: pal.ribbon,
    roughness: 0.56,
    metalness: 0.04,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matSealGem = makeMat('mat_tin_seal_gem', 'emissive_core', {
    color: sealHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: sealHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: sealHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: sealHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_blue;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_tin_primary) matByName.mat_tin_primary.color.set(p.primary);
    if (matByName.mat_tin_brass) matByName.mat_tin_brass.color.set(p.trim);
    if (matByName.mat_tin_ribbon) matByName.mat_tin_ribbon.color.set(p.ribbon);
    if (matByName.mat_tin_seal_gem) {
      matByName.mat_tin_seal_gem.color.set(gHex);
      setDayEmissive(matByName.mat_tin_seal_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_tin_seal_gem, gHex, 1.35);
    }
  });

  const radialSeg = lodSeg(32, 18);

  const baseProfile = [
    [0, 0],
    [L.rTin - 0.016 * S, 0],
    [L.rTin - 0.004 * S, 0.006 * S],
    [L.rTin + 0.005 * S, 0.014 * S],
    [L.rTin, 0.026 * S],
    [L.rTin, L.tinH - 0.024 * S],
    [L.rTin - 0.005 * S, L.tinH - 0.014 * S],
    [L.rTin - 0.003 * S, L.tinH],
    [L.rInner, L.tinH],
    [L.rInner, 0.020 * S],
    [0, 0.020 * S]
  ];
  const baseGeo = makeLatheProfile(baseProfile, radialSeg);
  const tinBase = markNamedPart(makeMesh('tin_base', baseGeo, matTinPrimary));
  tinBase.position.set(0, L.footH, 0);
  tinBase.userData.aoOccluder = false;
  animGroup.add(tinBase);
  baseGeo.dispose();

  const innerFloorGeo = makeLatheProfile([
    [0, 0],
    [L.rInner - 0.004 * S, 0],
    [L.rInner - 0.004 * S, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(24, 14));
  const innerFloor = makeMesh('tin_inner_floor', innerFloorGeo, matTinInner);
  innerFloor.position.set(0, L.footH + 0.020 * S, 0);
  animGroup.add(innerFloor);
  innerFloorGeo.dispose();

  const paperDoilyGeo = makeLatheProfile([
    [0, 0],
    [L.rInner - 0.014 * S, 0],
    [L.rInner - 0.012 * S, 0.004 * S],
    [0, 0.004 * S]
  ], lodSeg(24, 14));
  const paperDoily = makeMesh('tin_paper_doily', paperDoilyGeo, matPaperLiner);
  paperDoily.position.set(0, L.footH + 0.028 * S, 0);
  animGroup.add(paperDoily);
  paperDoilyGeo.dispose();

  const beadHeights = [
    ['tin_bead_bottom', L.footH + 0.015 * S, L.rTin + 0.006 * S, 0.009 * S],
    ['tin_bead_mid', L.footH + L.tinH * 0.46, L.rTin + 0.003 * S, 0.006 * S],
    ['tin_bead_top', L.footH + L.tinH - 0.024 * S, L.rTin + 0.004 * S, 0.007 * S]
  ];
  for (const [bName, by, br, tubeR] of beadHeights) {
    const beadGeo = new THREE.TorusGeometry(br, tubeR, 8, radialSeg);
    const beadMesh = makeMesh(bName, beadGeo, matBrassTrim);
    beadMesh.rotation.x = Math.PI * 0.5;
    beadMesh.position.set(0, by, 0);
    animGroup.add(beadMesh);
    beadGeo.dispose();
  }

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.028 * S, L.footH * 0.55],
    [0.022 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const foot = makeMesh(`tin_foot_${i + 1}`, footGeo, matBrassTrim);
    foot.position.set(Math.cos(ang) * L.rTin * 0.76, 0, Math.sin(ang) * L.rTin * 0.76);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.036 * S], [0.044 * S, 0.036 * S], [0.036 * S, -0.040 * S], [0, -0.056 * S], [-0.036 * S, -0.040 * S]],
    0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('tin_clasp_plate', claspPlateGeo, matBrassTrim));
  claspPlate.position.set(0, L.lidHingeY - 0.048 * S, L.rTin + 0.004 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const sealGem = markNamedPart(makeMesh('tin_clasp_gem', sealGemGeo, matSealGem, false));
  sealGem.position.set(0, L.lidHingeY - 0.046 * S, L.rTin + 0.018 * S);
  animGroup.add(sealGem);
  sealGemGeo.dispose();

  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.042 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const hingeBase = makeMesh('tin_hinge_base', hingeBaseGeo, matBrassTrim);
  hingeBase.position.set(0, L.lidHingeY - 0.022 * S, -(L.rTin + 0.003 * S));
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.132 * S, 10);
  const hingePin = makeMesh('tin_hinge_pin', hingePinGeo, matBrassTrim);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const [rIdx, rx] of [[1, -0.040 * S], [2, 0.040 * S]]) {
    const revBack = makeMesh(`tin_hinge_rivet_${rIdx}`, rivetGeo, matBrassTrim);
    revBack.position.set(rx, L.lidHingeY - 0.022 * S, -(L.rTin + 0.013 * S));
    animGroup.add(revBack);
  }
  rivetGeo.dispose();

  const matBannerDecal = makeCanvasDecal('mat_tin_banner_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalGold;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = pal.decalGold;
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL BUTTER', w * 0.5, h * 0.38, w - 44);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 16px Georgia, serif';
    ctx2d.fillText('EST. 1933 · BAKERY', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.18 });
  mountSurfaceDecal('tin_front_banner', tinBase, matBannerDecal, [L.rTin * 0.72, 0.068 * S], {
    face: '+z',
    offsetUV: [0, -0.056 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasCookies) {
    const cupH = 0.056 * S;
    const cupGeo = makeLatheProfile([
      [0, 0],
      [L.rCup * 0.76, 0],
      [L.rCup, cupH],
      [L.rCup - 0.005 * S, cupH],
      [L.rCup * 0.72, 0.005 * S],
      [0, 0.005 * S]
    ], 16);

    const rCookie = L.rCup * 0.76;
    const cookieDiscGeo = makeLatheProfile([
      [0, 0],
      [rCookie * 0.88, 0],
      [rCookie, 0.008 * S],
      [rCookie * 0.96, 0.017 * S],
      [rCookie * 0.65, 0.020 * S],
      [0, 0.021 * S]
    ], 14);
    const cookieRingGeo = new THREE.TorusGeometry(rCookie * 0.64, rCookie * 0.26, 8, 16);
    const cookieChocCapGeo = makeLatheProfile([
      [0, 0],
      [rCookie * 0.62, 0],
      [rCookie * 0.58, 0.007 * S],
      [0, 0.009 * S]
    ], 12);

    const cupPositions = [[0, 0]];
    for (let k = 0; k < 5; k++) {
      const a = (k * Math.PI * 2) / 5 + Math.PI * 0.1;
      cupPositions.push([Math.cos(a) * L.rRing, Math.sin(a) * L.rRing]);
    }

    const baseFloorY = L.footH + 0.032 * S;
    for (let idx = 0; idx < cupPositions.length; idx++) {
      const [cx, cz] = cupPositions[idx];
      const cup = makeMesh(`cookie_cup_${idx + 1}`, cupGeo, matPaperLiner);
      cup.position.set(cx, baseFloorY, cz);
      cup.rotation.y = rand() * Math.PI * 2;
      animGroup.add(cup);

      const stackCount = idx === 0 ? 3 : 2;
      for (let st = 0; st < stackCount; st++) {
        const cy = baseFloorY + 0.006 * S + st * 0.021 * S;
        const tiltX = (rand() - 0.5) * 0.08;
        const tiltZ = (rand() - 0.5) * 0.08;
        const isRing = (idx + st) % 2 === 1;
        if (isRing) {
          const ringCookie = makeMesh(`butter_ring_${idx + 1}_${st + 1}`, cookieRingGeo, matCookieDough);
          ringCookie.position.set(cx, cy + rCookie * 0.24, cz);
          ringCookie.rotation.set(Math.PI * 0.5 + tiltX, rand() * Math.PI, tiltZ);
          animGroup.add(ringCookie);
        } else {
          const discCookie = makeMesh(`butter_disc_${idx + 1}_${st + 1}`, cookieDiscGeo, matCookieDough);
          discCookie.position.set(cx, cy, cz);
          discCookie.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);
          animGroup.add(discCookie);
          if (st === stackCount - 1) {
            const chocCap = makeMesh(`cookie_choc_${idx + 1}_${st + 1}`, cookieChocCapGeo, matCookieChoc);
            chocCap.position.set(cx, cy + 0.019 * S, cz);
            chocCap.rotation.set(tiltX, 0, tiltZ);
            animGroup.add(chocCap);
          }
        }
      }
    }

    cupGeo.dispose();
    cookieDiscGeo.dispose();
    cookieRingGeo.dispose();
    cookieChocCapGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidProfile = [
    [L.rLid - 0.010 * S, -0.018 * S],
    [L.rLid + 0.004 * S, -0.018 * S],
    [L.rLid + 0.006 * S, -0.006 * S],
    [L.rLid, L.lidH * 0.64],
    [L.rLid - 0.016 * S, L.lidH * 0.86],
    [L.rLid - 0.044 * S, L.lidH],
    [0, L.lidH],
    [0, L.lidH - 0.014 * S],
    [L.rLid - 0.022 * S, L.lidH - 0.014 * S],
    [L.rLid - 0.010 * S, -0.018 * S]
  ];
  const lidGeo = makeLatheProfile(lidProfile, radialSeg);
  const lidMesh = markNamedPart(makeMesh('tin_lid', lidGeo, matTinPrimary));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimGeo = new THREE.TorusGeometry(L.rLid + 0.005 * S, 0.0075 * S, 8, radialSeg);
  const lidRim = makeMesh('tin_lid_rim', lidRimGeo, matBrassTrim);
  lidRim.rotation.x = Math.PI * 0.5;
  lidRim.position.set(0, -0.014 * S, lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const lidBezelGeo = new THREE.TorusGeometry(L.rMedallion + 0.010 * S, 0.0085 * S, 8, radialSeg);
  const lidBezel = markNamedPart(makeMesh('tin_lid_bezel', lidBezelGeo, matBrassTrim));
  lidBezel.rotation.x = Math.PI * 0.5;
  lidBezel.position.set(0, L.lidH + 0.002 * S, lidCenterZ);
  lidOffset.add(lidBezel);
  lidBezelGeo.dispose();

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.042 * S, 0.004 * S, 1, 2.5));
  for (const [hIdx, hx] of [[1, -0.036 * S], [2, 0.036 * S]]) {
    const leaf = makeMesh(`tin_lid_hinge_leaf_${hIdx}`, hingeLeafGeo, matBrassTrim);
    leaf.position.set(hx, 0.004 * S, 0.016 * S);
    lidOffset.add(leaf);
  }
  hingeLeafGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.042 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const lidLatch = makeMesh('tin_lid_latch', latchGeo, matBrassTrim);
  lidLatch.position.set(0, -0.020 * S, lidCenterZ + L.rLid + 0.004 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  const matLidDecal = makeCanvasDecal('mat_tin_lid_medallion', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;
    const grad = ctx2d.createRadialGradient(cx, cy, w * 0.06, cx, cy, rOuter);
    grad.addColorStop(0, pal.primary);
    grad.addColorStop(1, pal.decalBg);
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.decalGold;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 3;
    ctx2d.setLineDash([10, 8]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.81, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.fillStyle = '#DFA152';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.25, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.09, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.decalGold;
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL BUTTER', cx, cy - rOuter * 0.44, rOuter * 1.32);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.fillText('COOKIES', cx, cy + rOuter * 0.48, rOuter * 1.18);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.30, metalness: 0.20 });

  const dMedallion = L.rMedallion * 1.92;
  mountSurfaceDecal('tin_lid_medallion', lidMesh, matLidDecal, [dMedallion, dMedallion], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const bowAnchorX = L.rLid * 0.42;
  const bowAnchorZ = lidCenterZ + L.rLid * 0.42;
  const bowBaseY = L.lidH + 0.004 * S;

  const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.034 * S, 0.008 * S, 1, 2.4));
  const bowKnot = markNamedPart(makeMesh('tin_bow_knot', knotGeo, matRibbon));
  bowKnot.position.set(bowAnchorX, bowBaseY + 0.009 * S, bowAnchorZ);
  bowKnot.rotation.y = Math.PI * 0.25;
  lidOffset.add(bowKnot);
  knotGeo.dispose();

  for (const [sideIdx, sgn] of [[1, -1], [2, 1]]) {
    const loopPts = [
      [0, 0.004 * S, 0],
      [sgn * 0.042 * S, 0.034 * S, -0.022 * S],
      [sgn * 0.072 * S, 0.020 * S, 0.004 * S],
      [sgn * 0.042 * S, 0.006 * S, 0.024 * S],
      [0, 0.004 * S, 0]
    ];
    const loopGeo = makeTaperedTube(loopPts, [0.008 * S, 0.015 * S, 0.018 * S, 0.014 * S, 0.008 * S], 14, 8, {
      profile: 'ribbon',
      aspect: 0.42,
      normalHint: [0, 1, 0]
    });
    const loopMesh = makeMesh(`tin_bow_loop_${sideIdx}`, loopGeo, matRibbon);
    loopMesh.position.set(bowAnchorX, bowBaseY + 0.004 * S, bowAnchorZ);
    loopMesh.rotation.y = Math.PI * 0.25;
    lidOffset.add(loopMesh);
    loopGeo.dispose();

    const tailPts = [
      [0, 0.006 * S, 0],
      [sgn * 0.030 * S, 0.005 * S, 0.045 * S],
      [sgn * 0.056 * S, 0.002 * S, 0.088 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.009 * S, 0.014 * S, 0.012 * S], 10, 6, {
      profile: 'ribbon',
      aspect: 0.28,
      normalHint: [0, 1, 0]
    });
    const tailMesh = makeMesh(`tin_bow_tail_${sideIdx}`, tailGeo, matRibbon);
    tailMesh.position.set(bowAnchorX, bowBaseY + 0.002 * S, bowAnchorZ);
    tailMesh.rotation.y = Math.PI * 0.25;
    lidOffset.add(tailMesh);
    tailGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.footH + L.tinH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.004 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cookie_tin_body',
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
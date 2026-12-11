// Asset: breakable_wooden_stool | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Stylized breakable wooden tavern/dungeon stool with split-plank fracture seam, turned splayed legs, and iron/rope hardware.
// Supports 3/4-leg silhouettes, iron mending bands vs rustic hemp lashing, and progressive damage states.

export const meta = {
  id: 'breakable_wooden_stool',
  name: 'Breakable Wooden Stool',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_prop', 'seat_surface', 'customizable_colorway'],
  sceneTags: ['destructible', 'debris', 'stool', 'wooden', 'tavern', 'dungeon', 'breakable', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Top center of stool seat for character sitting or small prop placement',
    top_stack: 'Stacking surface on top of the stool for mugs, lanterns, or loot pickups',
    impact_core: 'Fracture impact center for hit sparks, splinter bursts, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tavern_oak',
      options: ['tavern_oak', 'dungeon_charred', 'pine_workshop']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    seatHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.02
    },
    legCount: {
      type: 'select',
      group: 'structure',
      default: '4',
      options: ['3', '4']
    },
    hasIronBands: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    damageLevel: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.25
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Tavern Oak Stool',
      values: { colorway: 'tavern_oak', accentColor: '', seatHeight: 0.48, legCount: '4', hasIronBands: true, damageLevel: 0.25, nightMode: false }
    },
    compact_min: {
      label: 'Low Cobbler Stool',
      values: { colorway: 'pine_workshop', accentColor: '', seatHeight: 0.38, legCount: '3', hasIronBands: false, damageLevel: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Reinforced Bar Stool',
      values: { colorway: 'tavern_oak', accentColor: '', seatHeight: 0.62, legCount: '4', hasIronBands: true, damageLevel: 0.0, nightMode: false }
    },
    night_or_state: {
      label: 'Splintered Dungeon Stool',
      values: { colorway: 'dungeon_charred', accentColor: '#FF9E2C', seatHeight: 0.50, legCount: '4', hasIronBands: true, damageLevel: 0.85, nightMode: true }
    },
    alt_silhouette: {
      label: 'Cracked Three-Legged Stool',
      values: { colorway: 'pine_workshop', accentColor: '#00E5FF', seatHeight: 0.46, legCount: '3', hasIronBands: true, damageLevel: 0.60, nightMode: false }
    }
  },
  relatedAssets: [
    'breakable_wooden_crate',
    'splintered_tavern_table',
    'cracked_oak_barrel',
    'wooden_debris_pile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tavern_oak', 'dungeon_charred', 'pine_workshop'], 'tavern_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const seatHeight = clamp(options.seatHeight, 0.38, 0.62, 0.48);
  const legCountStr = pick(String(options.legCount ?? '4'), ['3', '4'], '4');
  const legCountNum = legCountStr === '3' ? 3 : 4;
  const hasIronBands = options.hasIronBands !== undefined ? Boolean(options.hasIronBands) : true;
  const damageLevel = clamp(options.damageLevel, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, seatHeight, legCount: legCountStr, hasIronBands, damageLevel, nightMode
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
    tavern_oak:      { wood: '#9C6B3F', darkWood: '#6B4425', coreWood: '#D9B182', iron: '#3A414A', brass: '#D4A24C', rope: '#C2A06B', rune: '#FF9E2C' },
    dungeon_charred: { wood: '#5E4636', darkWood: '#3B2B22', coreWood: '#B89268', iron: '#2F3640', brass: '#B8893D', rope: '#8C7A5B', rune: '#00E5FF' },
    pine_workshop:   { wood: '#B88652', darkWood: '#825A34', coreWood: '#E5C697', iron: '#4B5460', brass: '#DEB158', rope: '#D1B380', rune: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.tavern_oak;
  const runeHex = resolveHex(accentColor, pal.rune);

  const rSeat = 0.195 + (seatHeight - 0.48) * 0.06;
  const seatThick = 0.044;
  const seatTopY = seatHeight;
  const seatCenterY = seatTopY - seatThick * 0.5;
  const bolsterH = 0.046;
  const rBolster = rSeat * 0.72;
  const bolsterY = seatTopY - seatThick - bolsterH * 0.5 + 0.010;
  const legTopRingR = rSeat * 0.56;
  const legBotRingR = rSeat * (0.94 + (seatHeight - 0.48) * 0.35);
  const legTopY = bolsterY + 0.008;
  const shoeH = 0.024;
  const rShoe = 0.025;
  const rLegTop = 0.024;
  const rLegBot = 0.017;
  const rRung = 0.014;
  const rRivet = 0.0075;
  const stretcherY = seatHeight * 0.34;
  const upperStretcherY = seatHeight * 0.72;
  const hasUpperStretcher = seatHeight >= 0.54;
  const splitGap = damageLevel * 0.018;
  const splitTilt = damageLevel * 0.12;

  const L = strictLayout({
    seatHeight, legCountNum, hasIronBands, damageLevel,
    rSeat, seatThick, seatTopY, seatCenterY,
    bolsterH, rBolster, bolsterY,
    legTopRingR, legBotRingR, legTopY,
    shoeH, rShoe, rLegTop, rLegBot, rRung, rRivet,
    stretcherY, upperStretcherY, hasUpperStretcher,
    splitGap, splitTilt
  });

  const matWood = makeMat('mat_stool_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03, weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWoodDark = makeMat('mat_stool_wood_dark', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodCore = makeMat('mat_stool_wood_core', 'wood_natural', {
    color: pal.coreWood, roughness: 0.85, metalness: 0.0
  });
  const matIron = makeMat('mat_stool_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_stool_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_stool_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matRune = makeMat('mat_stool_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tavern_oak;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_stool_wood) matByName.mat_stool_wood.color.set(p.wood);
    if (matByName.mat_stool_wood_dark) matByName.mat_stool_wood_dark.color.set(p.darkWood);
    if (matByName.mat_stool_wood_core) matByName.mat_stool_wood_core.color.set(p.coreWood);
    if (matByName.mat_stool_iron) matByName.mat_stool_iron.color.set(p.iron);
    if (matByName.mat_stool_brass) matByName.mat_stool_brass.color.set(p.brass);
    if (matByName.mat_stool_rope) matByName.mat_stool_rope.color.set(p.rope);
    if (matByName.mat_stool_rune) {
      matByName.mat_stool_rune.color.set(rCol);
      setDayEmissive(matByName.mat_stool_rune, rCol, 0.16);
      setNightEmissive(matByName.mat_stool_rune, rCol, 1.35);
    }
  });

  // Under-seat octagonal bolster hub (supports legs & seat halves)
  const bolsterPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    bolsterPts.push([Math.cos(a) * L.rBolster, Math.sin(a) * L.rBolster]);
  }
  const bolsterGeo = makeBeveledExtrude(bolsterPts, L.bolsterH, 0.008, {
    axis: 'y', cornerRadius: 0.014, bevelSegments: 2
  });
  const bolsterMesh = markNamedPart(makeMesh('stool_bolster', bolsterGeo, matWoodDark));
  bolsterMesh.position.set(0, L.bolsterY, 0);
  animGroup.add(bolsterMesh);
  bolsterGeo.dispose();

  // Build left and right split-plank seat halves with notched center fracture seam
  const buildSeatHalfPts = (sideSign) => {
    const pts = [];
    const arcSegs = 12;
    const startAng = sideSign > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    const endAng = sideSign > 0 ? Math.PI * 0.5 : Math.PI * 1.5;
    for (let i = 0; i <= arcSegs; i++) {
      const t = i / arcSegs;
      const a = startAng + (endAng - startAng) * t;
      pts.push([Math.cos(a) * L.rSeat, Math.sin(a) * L.rSeat]);
    }
    const seamInset = sideSign * 0.004;
    if (sideSign > 0) {
      pts.push([seamInset + 0.009, L.rSeat * 0.42]);
      pts.push([seamInset - 0.007, 0.0]);
      pts.push([seamInset + 0.008, -L.rSeat * 0.46]);
    } else {
      pts.push([seamInset - 0.008, -L.rSeat * 0.46]);
      pts.push([seamInset + 0.007, 0.0]);
      pts.push([seamInset - 0.009, L.rSeat * 0.42]);
    }
    return pts;
  };

  const seatLPivot = markNamedPart(mountPivotAtLocal('seat_l_pivot', animGroup, [0.02, L.seatCenterY, 0], {
    role: 'fracture_half_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-28, 4] }
  }));
  const seatLOffset = makeOffsetGroup(seatLPivot, 'seat_l_offset', {
    rot: [L.splitTilt * 0.18, 0, -L.splitTilt],
    pos: [L.splitGap, -L.splitGap * 0.25, 0]
  });

  const seatRPivot = markNamedPart(mountPivotAtLocal('seat_r_pivot', animGroup, [-0.02, L.seatCenterY, 0], {
    role: 'fracture_half_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-4, 28] }
  }));
  const seatROffset = makeOffsetGroup(seatRPivot, 'seat_r_offset', {
    rot: [-L.splitTilt * 0.14, 0, L.splitTilt * 0.85],
    pos: [-L.splitGap, -L.splitGap * 0.18, 0]
  });

  const seatLGeo = makeBeveledExtrude(buildSeatHalfPts(1), L.seatThick, 0.009, {
    axis: 'y', cornerRadius: 0.006, bevelSegments: 2
  });
  const seatLMesh = markNamedPart(makeMesh('seat_plank_l', seatLGeo, matWood));
  seatLMesh.position.set(-0.02, 0, 0);
  seatLOffset.add(seatLMesh);
  seatLGeo.dispose();

  const seatRGeo = makeBeveledExtrude(buildSeatHalfPts(-1), L.seatThick, 0.009, {
    axis: 'y', cornerRadius: 0.006, bevelSegments: 2
  });
  const seatRMesh = markNamedPart(makeMesh('seat_plank_r', seatRGeo, matWood));
  seatRMesh.position.set(0.02, 0, 0);
  seatROffset.add(seatRMesh);
  seatRGeo.dispose();

  // Top wood-ring & tavern maker stamp decal mounted on primary seat plank
  const matSeatDecal = makeCanvasDecal('mat_stool_seat_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(58, 34, 16, 0.42)';
    for (let r = 24; r <= 116; r += 18) {
      ctx2d.lineWidth = r % 36 === 0 ? 3.5 : 2;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(72, 42, 18, 0.65)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(64, 36, 16, 0.72)';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TAVERN', cx, cy - 8, 68);
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('NO. 07', cx, cy + 12, 68);
  }, { width: 256, height: 256, roughness: 0.74, metalness: 0.02, clipCircle: true });

  const decalHostGeo = makeLatheProfile([
    [0, -0.003], [L.rSeat * 0.80, -0.003], [L.rSeat * 0.80, 0.003], [0, 0.003]
  ], 16);
  const decalHost = makeMesh('seat_center_medallion_pad', decalHostGeo, matWoodDark, false);
  decalHost.position.set(0, L.seatTopY - 0.004, 0);
  decalHost.visible = false;
  animGroup.add(decalHost);
  decalHostGeo.dispose();

  mountSurfaceDecal('stool_seat_brand', seatLMesh, matSeatDecal, [L.rSeat * 0.76, L.rSeat * 0.76], {
    face: '+y',
    shape: 'circle',
    offsetUV: [L.rSeat * 0.44, 0],
    surfaceOffset: 0.0045,
    parent: seatLOffset
  });

  // Exposed pale heartwood splinters + localized fracture-affordance glow inside split seam
  const splinterGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.016, 0.018, 0.068, 0.003, 1, 2.4)));
  for (let i = 0; i < 3; i++) {
    const sz = (i - 1) * L.rSeat * 0.48;
    const sp = makeMesh(`seat_splinter_${i + 1}`, splinterGeo, matWoodCore);
    sp.position.set((i % 2 === 0 ? 1 : -1) * (0.003 + L.splitGap * 0.35), L.seatCenterY - 0.002, sz);
    sp.rotation.set(0.08 * (i - 1), (i - 1) * 0.22, (i % 2 === 0 ? -0.18 : 0.18));
    animGroup.add(sp);
  }
  splinterGeo.dispose();

  const fractureCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.010 + L.splitGap * 0.45, 0.014, L.rSeat * 1.12, 0.002, 1, 2.2)));
  const fractureCore = markNamedPart(makeMesh('seat_fracture_core', fractureCoreGeo, matRune, false));
  fractureCore.position.set(0, L.seatCenterY + 0.003, 0);
  animGroup.add(fractureCore);
  fractureCoreGeo.dispose();

  // Hardware on seat: forged iron mending straps + rivets OR wooden butterfly keys
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  if (L.hasIronBands) {
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.012, 0.036, 0.003, 2, 2.6));
    for (const [idx, sz] of [[1, L.rSeat * 0.56], [2, -L.rSeat * 0.56]]) {
      const strapHost = L.damageLevel >= 0.7 && idx === 1 ? seatLOffset : animGroup;
      const strap = markNamedPart(makeMesh(`seat_iron_strap_${idx}`, strapGeo, matIron));
      if (strapHost === seatLOffset) {
        strap.position.set(0.032, L.seatThick * 0.5 + 0.003, sz);
        strap.rotation.set(0, 0.14, 0.08);
      } else {
        strap.position.set(0, L.seatTopY + 0.002, sz);
      }
      strapHost.add(strap);

      for (const sx of [-0.038, 0.038]) {
        const rv = makeMesh(`seat_strap_rivet_${idx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        if (strapHost === seatLOffset) {
          rv.position.set(0.032 + sx, L.seatThick * 0.5 + 0.009, sz);
        } else {
          rv.position.set(sx, L.seatTopY + 0.008, sz);
        }
        strapHost.add(rv);
      }
    }
    strapGeo.dispose();

    // Rim iron clamp brackets on left and right outer edges
    const rimClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, L.seatThick + 0.008, 0.088, 0.004, 2, 2.5));
    const rimL = makeMesh('seat_rim_clamp_l', rimClampGeo, matIron);
    rimL.position.set(L.rSeat - 0.022, 0, 0);
    seatLOffset.add(rimL);
    const rimR = makeMesh('seat_rim_clamp_r', rimClampGeo, matIron);
    rimR.position.set(-L.rSeat + 0.022, 0, 0);
    seatROffset.add(rimR);
    rimClampGeo.dispose();

    for (const [sideTag, host, sx] of [['l', seatLOffset, L.rSeat - 0.013], ['r', seatROffset, -L.rSeat + 0.013]]) {
      for (const [ri, rz] of [[1, -0.026], [2, 0.026]]) {
        const rv = makeMesh(`seat_rim_rivet_${sideTag}_${ri}`, rivetGeo, matBrass);
        rv.position.set(sx, 0, rz);
        host.add(rv);
      }
    }
  } else {
    // Rustic wooden dovetail bowtie keys across top joinery
    const keyPts = [[-0.042, 0.018], [0.042, 0.018], [0.024, 0.007], [0.042, -0.018], [-0.042, -0.018], [-0.024, -0.007]];
    const keyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keyPts, 0.010, 0.0025, { axis: 'y', cornerRadius: 0.003, bevelSegments: 1 }));
    for (const [idx, sz] of [[1, L.rSeat * 0.52], [2, -L.rSeat * 0.52]]) {
      const key = makeMesh(`seat_bowtie_key_${idx}`, keyGeo, matWoodDark);
      key.position.set(0, L.seatTopY + 0.001, sz);
      animGroup.add(key);
    }
    keyGeo.dispose();
  }

  // Turned splayed wooden legs + flat-bottomed floor shoes + mortise collars
  const legAnchors = [];
  const baseStartAng = L.legCountNum === 3 ? -Math.PI * 0.5 : Math.PI * 0.25;
  for (let i = 0; i < L.legCountNum; i++) {
    const ang = baseStartAng + (i / L.legCountNum) * Math.PI * 2;
    const topPos = new THREE.Vector3(Math.cos(ang) * L.legTopRingR, L.legTopY, Math.sin(ang) * L.legTopRingR);
    const botPos = new THREE.Vector3(Math.cos(ang) * L.legBotRingR, L.shoeH * 0.55, Math.sin(ang) * L.legBotRingR);
    const axisVec = new THREE.Vector3().subVectors(topPos, botPos);
    const legLen = axisVec.length();
    const axisDir = axisVec.clone().normalize();

    legAnchors.push({ i, ang, topPos, botPos, legLen, axisDir });

    // Flat-bottomed floor shoe / ferrule sitting flush on y = 0
    const shoeGeo = makeLatheProfile([
      [0, 0],
      [L.rShoe, 0],
      [L.rShoe * 1.04, L.shoeH * 0.42],
      [L.rLegBot * 1.08, L.shoeH],
      [0, L.shoeH]
    ], 12);
    const shoeMat = L.hasIronBands ? matIron : matWoodDark;
    const shoe = makeMesh(`leg_shoe_${i + 1}`, shoeGeo, shoeMat);
    shoe.position.set(botPos.x, 0, botPos.z);
    animGroup.add(shoe);
    shoeGeo.dispose();

    // Turned tapered wooden leg lathe (watertight)
    const legGeo = makeLatheProfile([
      [0, 0],
      [L.rLegBot, 0],
      [L.rLegBot * 1.18, legLen * 0.28],
      [L.rLegBot * 1.38, legLen * 0.34],
      [L.rLegBot * 1.16, legLen * 0.40],
      [L.rLegTop * 0.96, legLen * 0.80],
      [L.rLegTop * 1.12, legLen * 0.86],
      [L.rLegTop, legLen],
      [0, legLen]
    ], 12);
    const legMesh = markNamedPart(makeMesh(`stool_leg_${i + 1}`, legGeo, matWood));
    legMesh.position.copy(botPos);
    const qLeg = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), axisDir);
    if (i === 0 && L.damageLevel >= 0.5) {
      const wobbleQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.03 * L.damageLevel, 0, -0.04 * L.damageLevel));
      qLeg.multiply(wobbleQ);
    }
    legMesh.quaternion.copy(qLeg);
    animGroup.add(legMesh);
    legGeo.dispose();

    // Mortise socket collar under bolster
    const collarGeo = makeLatheProfile([
      [0, 0],
      [L.rLegTop * 1.34, 0],
      [L.rLegTop * 1.42, 0.022],
      [L.rLegTop * 1.24, 0.032],
      [0, 0.032]
    ], 10);
    const collarMesh = makeMesh(`leg_collar_${i + 1}`, collarGeo, L.hasIronBands ? matIron : matWoodDark);
    collarMesh.position.set(topPos.x, L.bolsterY - L.bolsterH * 0.5 - 0.008, topPos.z);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // Decorative fracture chip on leg #1 when damaged
    if (i === 0 && L.damageLevel >= 0.5) {
      const midPt = new THREE.Vector3().lerpVectors(botPos, topPos, 0.56);
      const crackWedgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.024, 0.056, 0.022, 0.003, 1, 2.2)));
      const crackWedge = makeMesh('leg_1_fracture_chip', crackWedgeGeo, matWoodCore);
      crackWedge.position.set(midPt.x + Math.cos(ang) * 0.010, midPt.y, midPt.z + Math.sin(ang) * 0.010);
      crackWedge.rotation.set(0.22, ang, -0.28);
      animGroup.add(crackWedge);
      crackWedgeGeo.dispose();
    }
  }

  // Horizontal stretcher rungs bridging adjacent legs
  const evalLegAtY = (anc, targetY) => {
    const t = clamp((targetY - anc.botPos.y) / Math.max(0.01, anc.topPos.y - anc.botPos.y), 0.1, 0.9, 0.35);
    return [
      anc.botPos.x + (anc.topPos.x - anc.botPos.x) * t,
      anc.botPos.y + (anc.topPos.y - anc.botPos.y) * t,
      anc.botPos.z + (anc.topPos.z - anc.botPos.z) * t
    ];
  };

  for (let i = 0; i < L.legCountNum; i++) {
    const a = legAnchors[i];
    const b = legAnchors[(i + 1) % L.legCountNum];
    const jitterY = (rand() - 0.5) * 0.008;
    const pA = evalLegAtY(a, L.stretcherY + jitterY);
    const pB = evalLegAtY(b, L.stretcherY - jitterY);

    // Slight drop on front stretcher when heavily damaged
    if (i === 0 && L.damageLevel >= 0.75) {
      pB[1] -= 0.024 * L.damageLevel;
    }

    makeStrutBetween(`stool_stretcher_${i + 1}`, pA, pB, [L.rRung, L.rRung * 0.94], matWoodDark, {
      embed: 0.018, radialSeg: 10, parent: animGroup
    });

    if (L.hasUpperStretcher) {
      const uA = evalLegAtY(a, L.upperStretcherY);
      const uB = evalLegAtY(b, L.upperStretcherY);
      makeStrutBetween(`stool_upper_stretcher_${i + 1}`, uA, uB, [L.rRung * 0.88, L.rRung * 0.88], matWoodDark, {
        embed: 0.018, radialSeg: 10, parent: animGroup
      });
    }

    // Joint reinforcement: iron ring collar + brass rivet OR hemp rope lashing
    const jointPt = evalLegAtY(a, L.stretcherY);
    if (L.hasIronBands) {
      const bandGeo = new THREE.TorusGeometry(L.rLegBot * 1.24, 0.0065, 8, 12);
      const band = makeMesh(`leg_iron_band_${i + 1}`, bandGeo, matIron);
      band.position.set(jointPt[0], jointPt[1], jointPt[2]);
      band.rotation.x = Math.PI * 0.5;
      animGroup.add(band);
      bandGeo.dispose();

      const rv = makeMesh(`leg_band_rivet_${i + 1}`, rivetGeo, matBrass);
      rv.position.set(jointPt[0] + Math.cos(a.ang) * (L.rLegBot * 1.35), jointPt[1], jointPt[2] + Math.sin(a.ang) * (L.rLegBot * 1.35));
      animGroup.add(rv);
    } else {
      const ropeGeo = new THREE.TorusGeometry(L.rLegBot * 1.28, 0.0085, 8, 12);
      for (const dy of [-0.008, 0.008]) {
        const lash = makeMesh(`leg_rope_lash_${i + 1}_${dy > 0 ? 'u' : 'd'}`, ropeGeo, matRope);
        lash.position.set(jointPt[0], jointPt[1] + dy, jointPt[2]);
        lash.rotation.set(Math.PI * 0.5 + dy * 4, 0, 0.12);
        animGroup.add(lash);
      }
      ropeGeo.dispose();
    }
  }

  // Cross-brace tie for 4-leg stools
  if (L.legCountNum === 4) {
    const mid01 = [
      (evalLegAtY(legAnchors[0], L.stretcherY)[0] + evalLegAtY(legAnchors[1], L.stretcherY)[0]) * 0.5,
      L.stretcherY + 0.014,
      (evalLegAtY(legAnchors[0], L.stretcherY)[2] + evalLegAtY(legAnchors[1], L.stretcherY)[2]) * 0.5
    ];
    const mid23 = [
      (evalLegAtY(legAnchors[2], L.stretcherY)[0] + evalLegAtY(legAnchors[3], L.stretcherY)[0]) * 0.5,
      L.stretcherY + 0.014,
      (evalLegAtY(legAnchors[2], L.stretcherY)[2] + evalLegAtY(legAnchors[3], L.stretcherY)[2]) * 0.5
    ];
    makeStrutBetween('stool_center_cross_rung', mid01, mid23, [L.rRung * 0.85, L.rRung * 0.85], matWoodDark, {
      embed: 0.014, radialSeg: 10, parent: animGroup
    });
  }

  // Fallen floor splinters & popped nail when damaged (resting flat on y = 0, outside leg footprint)
  if (L.damageLevel >= 0.4) {
    const debrisConfigs = [
      { id: 1, ang: 0.65, dist: L.legBotRingR + 0.075, w: 0.095, h: 0.012, d: 0.022, yaw: 0.45, mat: matWoodCore },
      { id: 2, ang: -1.15, dist: L.legBotRingR + 0.068, w: 0.072, h: 0.010, d: 0.018, yaw: -0.82, mat: matWood },
      { id: 3, ang: 2.35, dist: L.legBotRingR + 0.082, w: 0.058, h: 0.011, d: 0.016, yaw: 1.25, mat: matWoodCore }
    ];
    for (const dc of debrisConfigs) {
      const dg = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(dc.w, dc.h, dc.d, 0.0025, 1, 2.2)));
      const dm = makeMesh(`debris_splinter_${dc.id}`, dg, dc.mat);
      dm.position.set(Math.cos(dc.ang) * dc.dist, dc.h * 0.5, Math.sin(dc.ang) * dc.dist);
      dm.rotation.y = dc.yaw;
      animGroup.add(dm);
      dg.dispose();
    }

    if (L.hasIronBands) {
      const nailGeo = makeLatheProfile([
        [0, 0], [0.008, 0], [0.008, 0.004], [0.003, 0.005], [0.0025, 0.036], [0, 0.042]
      ], 8);
      const nail = makeMesh('debris_popped_nail', nailGeo, matIron);
      const nAng = 0.28;
      const nDist = L.legBotRingR + 0.062;
      nail.position.set(Math.cos(nAng) * nDist, 0.008, Math.sin(nAng) * nDist);
      nail.rotation.set(Math.PI * 0.5, 0, 0.55);
      animGroup.add(nail);
      nailGeo.dispose();
    }
  }
  rivetGeo.dispose();

  // Hardware Interface Sockets & Analytical Colliders
  addSocket('seat_point', animGroup, [0, L.seatTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.seatTopY + 0.002, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('impact_core', animGroup, [0, L.seatCenterY, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addCollider({
    name: 'col_stool_seat',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.seatCenterY, 0],
    halfExtents: [L.rSeat + L.splitGap, L.seatThick * 0.5 + 0.006, L.rSeat],
    layer: 'prop'
  });
  addCollider({
    name: 'col_stool_frame',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.seatTopY - L.seatThick) * 0.5, 0],
    halfExtents: [L.legBotRingR + L.rShoe, (L.seatTopY - L.seatThick) * 0.5, L.legBotRingR + L.rShoe],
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
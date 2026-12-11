// Asset: striped_mega_barrel_bomb | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Striped mega barrel bomb with 12 sculpted staves, forged hoops, hinged primer hatch, skinned fuse, and optional side boosters.

export const meta = {
  id: 'striped_mega_barrel_bomb',
  name: 'Striped Mega Barrel Bomb',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_explosive', 'openable_hatch', 'customizable_colorway'],
  sceneTags: ['barrel', 'bomb', 'explosive', 'striped', 'hazard', 'destructible', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed top priming well for igniter cores or powder charges',
    top_stack: 'Top center of closed priming hatch for stacking small props or detonators',
    fuse_fx: 'Mounted at the braided fuse tip spark core for ember or smoke VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_classic',
      options: ['crimson_classic', 'hazard_gold', 'arcane_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bandCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSideBoosters: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Mega Barrel Bomb',
      values: { colorway: 'crimson_classic', accentColor: '', bandCount: 3, hasSideBoosters: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hazard Keg',
      values: { colorway: 'hazard_gold', accentColor: '', bandCount: 2, hasSideBoosters: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Overcharged Siege Barrel',
      values: { colorway: 'crimson_classic', accentColor: '#FF9E2C', bandCount: 4, hasSideBoosters: true, openAmount: 0.5, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Arcane Night Powder Bomb',
      values: { colorway: 'arcane_cobalt', accentColor: '#00E5FF', bandCount: 3, hasSideBoosters: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Armored Four-Band Keg',
      values: { colorway: 'hazard_gold', accentColor: '#FF3B6B', bandCount: 4, hasSideBoosters: false, openAmount: 0.8, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'plunger_detonator_box',
    'wooden_powder_crate',
    'mini_barrel_bomb_bundle',
    'caution_blast_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeSkinnedTube,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_classic', 'hazard_gold', 'arcane_cobalt'], 'crimson_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bandCount = clampInt(options.bandCount, 2, 4, 3);
  const hasSideBoosters = options.hasSideBoosters !== undefined ? Boolean(options.hasSideBoosters) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bandCount, hasSideBoosters, openAmount, nightMode, scale: scaleVal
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
    crimson_classic: {
      stripeA: '#C93B4B',
      stripeB: '#FFF2DC',
      woodDark: '#6A4426',
      iron: '#3A414A',
      brass: '#D4A24C',
      leather: '#5A3A22',
      rope: '#D7B98A',
      spark: '#FF9E2C',
      badgeBg: '#262B33'
    },
    hazard_gold: {
      stripeA: '#E8A825',
      stripeB: '#2E343D',
      woodDark: '#524031',
      iron: '#323842',
      brass: '#C9963B',
      leather: '#4B3322',
      rope: '#CBB084',
      spark: '#FF5E2B',
      badgeBg: '#1F2329'
    },
    arcane_cobalt: {
      stripeA: '#2F6FD6',
      stripeB: '#EEF5FB',
      woodDark: '#473D4A',
      iron: '#363E4D',
      brass: '#B8C4D0',
      leather: '#453548',
      rope: '#D2C4AE',
      spark: '#00E5FF',
      badgeBg: '#1E2738'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_classic;
  const sparkHex = resolveHex(accentColor, pal.spark);

  const S = scaleVal;
  const bodyH = 0.94 * S;
  const rTop = 0.31 * S;
  const rBelly = 0.39 * S;
  const chimeH = 0.044 * S;
  const topDeckY = bodyH - chimeH;
  const hatchW = 0.24 * S;
  const hatchH = 0.064 * S;
  const hatchZ = -0.03 * S;
  const hatchHingeY = topDeckY + hatchH * 0.85;
  const hatchHingeZ = hatchZ - hatchW * 0.5;
  const fuseBaseX = 0.145 * S;
  const fuseBaseZ = 0.135 * S;
  const leverBaseX = -0.155 * S;
  const leverBaseZ = 0.13 * S;
  const rMini = 0.092 * S;
  const hMini = 0.34 * S;

  const L = strictLayout({
    S, bodyH, rTop, rBelly, chimeH, topDeckY,
    hatchW, hatchH, hatchZ, hatchHingeY, hatchHingeZ,
    fuseBaseX, fuseBaseZ, leverBaseX, leverBaseZ,
    rMini, hMini, bandCount, hasSideBoosters
  });

  const evalBellyR = (t) => L.rTop + (L.rBelly - L.rTop) * Math.sin(Math.PI * t);

  const matStripeA = makeMat('mat_barrel_stripe_a', 'primary_surface', {
    color: pal.stripeA,
    roughness: 0.70,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStripeB = makeMat('mat_barrel_stripe_b', 'primary_surface', {
    color: pal.stripeB,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_barrel_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.68,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matRope = makeMat('mat_barrel_fuse_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matPowder = makeMat('mat_barrel_powder', 'stone_mineral', {
    color: '#2A2D34',
    roughness: 0.90,
    metalness: 0.02
  });
  const matEmber = makeMat('mat_barrel_spark_ember', 'emissive_core', {
    color: sparkHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: sparkHex,
    emissiveIntensity: nightMode ? 1.85 : 0.45,
    dayEmissive: sparkHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: sparkHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_classic;
    const sHex = rHex(applied.accentColor, p.spark);
    if (matByName.mat_barrel_stripe_a) matByName.mat_barrel_stripe_a.color.set(p.stripeA);
    if (matByName.mat_barrel_stripe_b) matByName.mat_barrel_stripe_b.color.set(p.stripeB);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_leather) matByName.mat_barrel_leather.color.set(p.leather);
    if (matByName.mat_barrel_fuse_rope) matByName.mat_barrel_fuse_rope.color.set(p.rope);
    if (matByName.mat_barrel_spark_ember) {
      matByName.mat_barrel_spark_ember.color.set(sHex);
      setDayEmissive(matByName.mat_barrel_spark_ember, sHex, 0.45);
      setNightEmissive(matByName.mat_barrel_spark_ember, sHex, 1.85);
    }
  });

  // 1. Watertight inner timber drum with recessed top deck and grounded bottom chime
  const drumPts = [
    [0, 0],
    [L.rTop - 0.018 * S, 0],
    [L.rTop - 0.008 * S, 0.02 * S]
  ];
  for (let i = 1; i <= 7; i++) {
    const t = i / 8;
    drumPts.push([evalBellyR(t) - 0.011 * S, t * L.bodyH]);
  }
  drumPts.push(
    [L.rTop - 0.006 * S, L.bodyH - 0.008 * S],
    [L.rTop - 0.028 * S, L.bodyH],
    [L.rTop - 0.036 * S, L.topDeckY],
    [0, L.topDeckY]
  );
  const drumGeo = makeLatheProfile(drumPts, 24, null, 38);
  const drumMesh = markNamedPart(makeMesh('barrel_core_drum', drumGeo, matWoodDark));
  animGroup.add(drumMesh);
  drumGeo.dispose();

  // 2. Twelve alternating sculpted vertical barrel staves (high-contrast striped silhouette)
  const staveCount = 12;
  const stavePath = [];
  const staveStations = [];
  for (let sIdx = 0; sIdx <= 8; sIdx++) {
    const t = sIdx / 8;
    const y = 0.008 * S + t * (L.bodyH - 0.016 * S);
    const r = evalBellyR(t);
    const halfArcW = r * Math.sin(Math.PI / staveCount) * 0.91;
    stavePath.push([0, y, r]);
    staveStations.push({
      t,
      profile: 'rect',
      scaleX: 0.015 * S,
      scaleY: halfArcW
    });
  }
  const staveGeo = bakeConvexEdgeHighlight(
    makeLoftSurface(stavePath, staveStations, {
      tubularSeg: 10,
      radialSeg: 6,
      normalHint: [0, 0, 1],
      binormalHint: [1, 0, 0],
      smoothCapNormals: false
    }),
    0.10
  );
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2;
    const isAlt = i % 2 === 1;
    const stave = makeMesh(`barrel_stave_${i + 1}`, staveGeo, isAlt ? matStripeB : matStripeA);
    stave.rotation.y = ang;
    animGroup.add(stave);
  }
  staveGeo.dispose();

  // Top & bottom iron chime rims for crisp silhouette framing
  const rimPts = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    rimPts.push([Math.sin(a) * (L.rTop + 0.012 * S), 0, Math.cos(a) * (L.rTop + 0.012 * S)]);
  }
  const chimeRimGeo = bakeConvexEdgeHighlight(
    makeTaperedTube(rimPts, 0.016 * S, {
      closed: true,
      profile: 'strap',
      aspect: 2.2,
      normalHint: [0, 1, 0],
      tubularSeg: 24,
      radialSeg: 8
    })
  );
  const botRim = markNamedPart(makeMesh('barrel_bottom_chime', chimeRimGeo, matIron));
  botRim.position.set(0, 0.022 * S, 0);
  animGroup.add(botRim);
  const topRim = markNamedPart(makeMesh('barrel_top_chime', chimeRimGeo, matIron));
  topRim.position.set(0, L.bodyH - 0.020 * S, 0);
  animGroup.add(topRim);
  chimeRimGeo.dispose();

  // 3. Configurable forged iron hoops + 1.5x domed brass rivets + rear bolted hoop clasps
  const hoopFracsMap = {
    2: [0.22, 0.78],
    3: [0.18, 0.50, 0.82],
    4: [0.15, 0.38, 0.62, 0.85]
  };
  const hoopFracs = hoopFracsMap[L.bandCount] || hoopFracsMap[3];
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.036 * S, 0.009 * S, 2, 2.5));
  const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.088 * S, 6);
  boltGeo.rotateZ(Math.PI / 2);

  for (let hIdx = 0; hIdx < hoopFracs.length; hIdx++) {
    const tf = hoopFracs[hIdx];
    const yHoop = tf * L.bodyH;
    const rHoop = evalBellyR(tf) + 0.016 * S;
    const loopPts = [];
    for (let k = 0; k < 28; k++) {
      const a = (k / 28) * Math.PI * 2;
      loopPts.push([Math.sin(a) * rHoop, yHoop, Math.cos(a) * rHoop]);
    }
    const hoopGeo = bakeConvexEdgeHighlight(
      makeTaperedTube(loopPts, 0.015 * S, {
        closed: true,
        profile: 'strap',
        aspect: 3.1,
        normalHint: [0, 1, 0],
        tubularSeg: 28,
        radialSeg: 8
      })
    );
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${hIdx + 1}`, hoopGeo, matIron));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rivetCount = 8;
    for (let rIdx = 0; rIdx < rivetCount; rIdx++) {
      const a = ((rIdx + 0.5) / rivetCount) * Math.PI * 2;
      const rivet = makeMesh(`hoop_${hIdx + 1}_rivet_${rIdx + 1}`, rivetGeo, matBrass);
      rivet.position.set(
        Math.sin(a) * (rHoop + 0.011 * S),
        yHoop + (rand() - 0.5) * 0.003 * S,
        Math.cos(a) * (rHoop + 0.011 * S)
      );
      animGroup.add(rivet);
    }

    const clasp = makeMesh(`hoop_${hIdx + 1}_rear_clasp`, claspGeo, matIron);
    clasp.position.set(0, yHoop, -(rHoop + 0.008 * S));
    animGroup.add(clasp);

    const bolt = makeMesh(`hoop_${hIdx + 1}_rear_bolt`, boltGeo, matBrass);
    bolt.position.set(0, yHoop, -(rHoop + 0.016 * S));
    animGroup.add(bolt);
  }
  rivetGeo.dispose();
  claspGeo.dispose();
  boltGeo.dispose();

  // 4. Front octagonal hazard medallion plate + 256px circular canvas decal
  const rMidFront = evalBellyR(0.50);
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * 0.135 * S, Math.sin(a) * 0.135 * S]);
  }
  const badgePlateGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(octPts, 0.032 * S, 0.008 * S, {
      axis: 'z',
      cornerRadius: 0.012 * S,
      bevelSegments: 2
    })
  );
  const badgePlate = markNamedPart(makeMesh('bomb_front_medallion', badgePlateGeo, matBrass));
  badgePlate.position.set(0, L.bodyH * 0.50, rMidFront + 0.016 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_bomb_badge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FF5E2B';
    ctx2d.beginPath();
    const spikes = 10;
    for (let i = 0; i < spikes * 2; i++) {
      const rr = i % 2 === 0 ? w * 0.31 : w * 0.20;
      const aa = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2;
      const px = cx + Math.cos(aa) * rr;
      const py = cy - 10 + Math.sin(aa) * rr;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#181C22';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - 4, w * 0.145, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx - 10, cy - 14, 9, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = '900 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MEGA', cx, h * 0.77, w * 0.62);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.36,
    metalness: 0.12
  });

  mountSurfaceDecal('bomb_front_emblem', badgePlate, matBadgeDecal, [0.225 * S, 0.225 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Twin forged side carry handles at ±X mid-belly
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.092 * S, 0.072 * S, 0.008 * S, 2, 2.4));
  const handleRingGeo = new THREE.TorusGeometry(0.056 * S, 0.013 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const mount = makeMesh(`carry_handle_plate_${tag}`, handleMountGeo, matIron);
    mount.position.set(sx * (rMidFront + 0.014 * S), L.bodyH * 0.56, 0);
    animGroup.add(mount);

    const ring = markNamedPart(makeMesh(`carry_handle_ring_${tag}`, handleRingGeo, matBrass));
    ring.rotation.y = Math.PI / 2;
    ring.rotation.x = 0.18;
    ring.position.set(sx * (rMidFront + 0.034 * S), L.bodyH * 0.51, 0);
    animGroup.add(ring);
  }
  handleMountGeo.dispose();
  handleRingGeo.dispose();

  // 6. Top recessed priming well + powder mound + zeroed hinged priming hatch (lid_pivot)
  const wellGeo = makeRecessedPanel(L.hatchW, L.hatchH, L.hatchW, 0.036 * S, L.hatchH * 0.74, 0.010 * S, { upAxis: '+y' });
  const wellMesh = markNamedPart(makeMesh('primer_well_collar', wellGeo, matIron));
  wellMesh.position.set(0, L.topDeckY + L.hatchH * 0.36, L.hatchZ);
  animGroup.add(wellMesh);
  wellGeo.dispose();

  const powderGeo = makeSmoothBlob(L.hatchW * 0.34, {
    wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 19
  });
  const powderMesh = markNamedPart(makeMesh('primer_powder_charge', powderGeo, matPowder));
  powderMesh.position.set(0, L.topDeckY + L.hatchH * 0.32, L.hatchZ);
  animGroup.add(powderMesh);
  powderGeo.dispose();

  const primerGem = makeMesh('primer_igniter_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))), matEmber, false);
  primerGem.position.set(0, L.topDeckY + L.hatchH * 0.52, L.hatchZ);
  animGroup.add(primerGem);

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hatchHingeY, L.hatchHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const hatchCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW + 0.022 * S, 0.034 * S, L.hatchW + 0.022 * S, 0.010 * S, 2, 2.3));
  const hatchCap = markNamedPart(makeMesh('primer_hatch_lid', hatchCapGeo, matIron));
  hatchCap.position.set(0, 0.016 * S, L.hatchW * 0.5);
  lidOffset.add(hatchCap);
  hatchCapGeo.dispose();

  const hatchBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW * 0.56, 0.020 * S, L.hatchW * 0.56, 0.008 * S, 2, 2.4));
  const hatchBoss = makeMesh('primer_hatch_boss', hatchBossGeo, matBrass);
  hatchBoss.position.set(0, 0.036 * S, L.hatchW * 0.5);
  lidOffset.add(hatchBoss);
  hatchBossGeo.dispose();

  const hatchPull = makeMesh('primer_hatch_pull', new THREE.TorusGeometry(0.030 * S, 0.008 * S, 8, 12), matBrass);
  hatchPull.rotation.x = Math.PI / 2;
  hatchPull.position.set(0, 0.052 * S, L.hatchW * 0.68);
  lidOffset.add(hatchPull);

  const knuckleGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.038 * S, 8);
  knuckleGeo.rotateZ(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`hatch_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matBrass);
    kn.position.set(sx * 0.072 * S, 0.002 * S, 0);
    lidOffset.add(kn);
  }
  knuckleGeo.dispose();

  // 7. Front-left brass arming striker lever (lever_pivot, zeroed rest pose)
  const leverBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.052 * S, 0.064 * S, 0.009 * S, 2, 2.4));
  const leverBracket = makeMesh('arming_lever_bracket', leverBracketGeo, matIron);
  leverBracket.position.set(L.leverBaseX, L.topDeckY + 0.020 * S, L.leverBaseZ);
  animGroup.add(leverBracket);
  leverBracketGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverBaseX, L.topDeckY + 0.038 * S, L.leverBaseZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-50, 12] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-openAmount * 0.72, 0, 0] });
  const leverShaft = makeStrutBetween('arming_lever_shaft', [0, 0, 0], [0, 0.145 * S, 0.035 * S], [0.011 * S, 0.010 * S], matBrass, {
    embed: 0.008 * S, radialSeg: 8, parent: leverOffset
  });
  markNamedPart(leverShaft);
  const leverKnob = makeMesh('arming_lever_knob', new THREE.SphereGeometry(0.026 * S, 10, 8), matStripeA);
  leverKnob.position.set(0, 0.150 * S, 0.038 * S);
  leverOffset.add(leverKnob);

  // 8. Front-right brass fuse gland + skinned braided hemp fuse + spinning ember core (core_pivot)
  const glandPts = [
    [0, 0],
    [0.052 * S, 0],
    [0.052 * S, 0.024 * S],
    [0.038 * S, 0.034 * S],
    [0.042 * S, 0.068 * S],
    [0.032 * S, 0.076 * S],
    [0, 0.076 * S]
  ];
  const glandGeo = bakeConvexEdgeHighlight(makeLatheProfile(glandPts, 14, null, 34));
  const glandMesh = markNamedPart(makeMesh('fuse_brass_gland', glandGeo, matBrass));
  glandMesh.position.set(L.fuseBaseX, L.topDeckY - 0.008 * S, L.fuseBaseZ);
  animGroup.add(glandMesh);
  glandGeo.dispose();

  const fusePts = [
    [L.fuseBaseX, L.topDeckY + 0.054 * S, L.fuseBaseZ],
    [L.fuseBaseX + 0.028 * S, L.topDeckY + 0.165 * S, L.fuseBaseZ + 0.024 * S],
    [L.fuseBaseX + 0.088 * S, L.topDeckY + 0.255 * S, L.fuseBaseZ + 0.062 * S],
    [L.fuseBaseX + 0.145 * S, L.topDeckY + 0.285 * S, L.fuseBaseZ + 0.088 * S]
  ];
  const fuseRig = makeSkinnedTube('barrel_braided_fuse', fusePts, [0.020 * S, 0.018 * S, 0.016 * S, 0.014 * S], matRope, {
    boneCount: 3,
    bonePrefix: 'fuse',
    parent: animGroup,
    tubularSeg: 18,
    radialSeg: 8
  });
  markNamedPart(fuseRig.mesh);
  for (let bIdx = 0; bIdx < fuseRig.bones.length; bIdx++) {
    registerJoint(fuseRig.bones[bIdx], {
      role: 'fuse_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-24, 24], z: [-24, 24] }
    });
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', fuseRig.tipBone, fuseRig.tipLocalPos, {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 42, spinAxis: 'y' }
  }));
  const sparkCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  const sparkCore = markNamedPart(makeMesh('fuse_spark_core', sparkCoreGeo, matEmber, false));
  corePivot.add(sparkCore);
  sparkCoreGeo.dispose();

  const spikeGeo = makeFaceted(new THREE.ConeGeometry(0.014 * S, 0.072 * S, 5));
  for (const [si, rx, rz] of [[1, 0.8, 0.6], [2, -0.7, 0.9], [3, 0.5, -0.85]]) {
    const sp = makeMesh(`fuse_spark_flare_${si}`, spikeGeo, matEmber, false);
    sp.rotation.set(rx, si * 1.1, rz);
    sp.position.set(0, 0.012 * S, 0);
    corePivot.add(sp);
  }
  spikeGeo.dispose();

  // 9. Optional strapped side booster powder canisters (structure knob: hasSideBoosters)
  const boosterColliders = [];
  if (L.hasSideBoosters) {
    const miniPts = [
      [0, 0],
      [L.rMini * 0.88, 0],
      [L.rMini, L.hMini * 0.14],
      [L.rMini * 1.05, L.hMini * 0.50],
      [L.rMini, L.hMini * 0.86],
      [L.rMini * 0.88, L.hMini],
      [0, L.hMini]
    ];
    const miniGeo = bakeConvexEdgeHighlight(makeLatheProfile(miniPts, 14, null, 36));
    const strapPts = [];
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      strapPts.push([Math.sin(a) * (L.rMini * 1.09), 0, Math.cos(a) * (L.rMini * 1.09)]);
    }
    const miniStrapGeo = makeTaperedTube(strapPts, 0.010 * S, {
      closed: true,
      profile: 'strap',
      aspect: 2.6,
      normalHint: [0, 1, 0],
      tubularSeg: 16,
      radialSeg: 6
    });
    const miniCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.068 * S, 0.008 * S, 2, 2.4));

    const yMiniBase = L.bodyH * 0.24;
    const rAnchor = evalBellyR(0.42);
    const distCenter = rAnchor + L.rMini + 0.038 * S;

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const ang = sx * (122 * Math.PI / 180);
      const bx = Math.sin(ang) * distCenter;
      const bz = Math.cos(ang) * distCenter;

      const miniBody = markNamedPart(makeMesh(`side_booster_keg_${tag}`, miniGeo, matStripeA));
      miniBody.position.set(bx, yMiniBase, bz);
      animGroup.add(miniBody);
      boosterColliders.push(miniBody);

      const miniCap = makeMesh(`side_booster_cap_${tag}`, miniCapGeo, matBrass);
      miniCap.position.set(bx, yMiniBase + L.hMini + 0.010 * S, bz);
      animGroup.add(miniCap);

      for (const [stIdx, frac] of [[1, 0.26], [2, 0.74]]) {
        const ySt = yMiniBase + L.hMini * frac;
        const strap = makeMesh(`side_booster_strap_${tag}_${stIdx}`, miniStrapGeo, matLeather);
        strap.position.set(bx, ySt, bz);
        animGroup.add(strap);

        makeStrutBetween(
          `side_booster_cradle_${tag}_${stIdx}`,
          [Math.sin(ang) * (rAnchor - 0.01 * S), ySt, Math.cos(ang) * (rAnchor - 0.01 * S)],
          [bx, ySt, bz],
          [0.014 * S, 0.012 * S],
          matIron,
          { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }
    miniGeo.dispose();
    miniStrapGeo.dispose();
    miniCapGeo.dispose();
  }

  // 10. Strongly-bound sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, L.topDeckY + L.hatchH * 0.45, L.hatchZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.056 * S, L.hatchW * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('fuse_fx', corePivot, [0, 0.025 * S, 0], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(drumMesh, {
    name: 'col_barrel_body',
    type: 'capsule',
    parentNode: animGroup,
    pad: 0.024 * S,
    axis: 'y',
    layer: 'prop'
  });
  for (let i = 0; i < boosterColliders.length; i++) {
    addAutoCollider(boosterColliders[i], {
      name: `col_side_booster_${i + 1}`,
      type: 'capsule',
      parentNode: animGroup,
      pad: 0.010 * S,
      axis: 'y',
      layer: 'prop'
    });
  }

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
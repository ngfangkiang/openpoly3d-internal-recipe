// Asset: bubble_wrap_roll | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized industrial bubble wrap roll with 3D air-cushion domes, kraft core, unrolled sheet, optional steel dispenser stand, and companion packing kit.

export const meta = {
  id: 'bubble_wrap_roll',
  name: 'Bubble Wrap Roll',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'crafting_material', 'packing_station', 'customizable_colorway'],
  sceneTags: ['bubble_wrap', 'packing', 'shipping', 'warehouse', 'crafting', 'prop', 'logistics'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the bubble wrap roll for stacking small shipping labels or light parcels',
    slot_1: 'Front unrolled packing surface for placing small tools, tape, or parcel items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clear_classic',
      options: ['clear_classic', 'antistatic_pink', 'eco_kraft_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rollWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.45,
      max: 1.05,
      step: 0.05
    },
    hasDispenserStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPackingKit: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warehouse Dispenser Roll',
      values: {
        colorway: 'clear_classic',
        accentColor: '',
        rollWidth: 0.72,
        hasDispenserStand: true,
        hasPackingKit: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Floor Roll',
      values: {
        colorway: 'eco_kraft_green',
        accentColor: '',
        rollWidth: 0.45,
        hasDispenserStand: false,
        hasPackingKit: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Jumbo Packing Station',
      values: {
        colorway: 'clear_classic',
        accentColor: '',
        rollWidth: 1.05,
        hasDispenserStand: true,
        hasPackingKit: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Anti-Static Night Shift',
      values: {
        colorway: 'antistatic_pink',
        accentColor: '#FF3B6B',
        rollWidth: 0.75,
        hasDispenserStand: true,
        hasPackingKit: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Standalone Roll + Tape Kit',
      values: {
        colorway: 'eco_kraft_green',
        accentColor: '#FF9E2C',
        rollWidth: 0.85,
        hasDispenserStand: false,
        hasPackingKit: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'cardboard_shipping_box',
    'packing_tape_dispenser',
    'warehouse_pallet_jack',
    'shipping_label_printer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight, applyStylizedAO,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clear_classic', 'antistatic_pink', 'eco_kraft_green'], 'clear_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rollWidth = clamp(options.rollWidth, 0.45, 1.05, 0.72);
  const hasDispenserStand = options.hasDispenserStand !== undefined ? Boolean(options.hasDispenserStand) : true;
  const hasPackingKit = options.hasPackingKit !== undefined ? Boolean(options.hasPackingKit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rollWidth, hasDispenserStand, hasPackingKit, nightMode, scale: scaleVal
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
    clear_classic: {
      wrapInner: '#DCECF5',
      wrapFilm: '#E8F6FF',
      kraft: '#B88754',
      coreDark: '#593E25',
      steel: '#3E4652',
      accent: '#F28C28',
      rubber: '#2B3038',
      led: '#00E5FF',
      labelBg: '#FFF6E5'
    },
    antistatic_pink: {
      wrapInner: '#F2C4D4',
      wrapFilm: '#FFD9E6',
      kraft: '#9E7658',
      coreDark: '#4D382B',
      steel: '#687484',
      accent: '#E6396B',
      rubber: '#282B33',
      led: '#FF9E2C',
      labelBg: '#FFF2F6'
    },
    eco_kraft_green: {
      wrapInner: '#C6E6D2',
      wrapFilm: '#DDF5E6',
      kraft: '#C49A6C',
      coreDark: '#5C4428',
      steel: '#2F5241',
      accent: '#D4A24C',
      rubber: '#2B332E',
      led: '#00E5FF',
      labelBg: '#F6F2E4'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clear_classic;
  const ledHex = resolveHex(accentColor, pal.led);
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const rollW = rollWidth * S;
  const rRoll = 0.195 * S;
  const rInner = 0.184 * S;
  const rCoreOuter = 0.062 * S;
  const rCoreInner = 0.048 * S;
  const coreOverhang = 0.020 * S;
  const standLift = hasDispenserStand ? 0.125 * S : 0.0;
  const rollCenterY = rRoll + standLift;
  const rollCenterZ = -0.09 * S;
  const footH = 0.024 * S;
  const runnerH = 0.028 * S;
  const xSide = rollW * 0.5 + coreOverhang + 0.032 * S;
  const barZ = rollCenterZ + rRoll + 0.078 * S;
  const barY = rollCenterY - rRoll * 0.34;
  const sheetThick = 0.009 * S;
  const sheetLen = (hasDispenserStand ? 0.24 : 0.38) * S;
  const rBubble = 0.0145 * S;
  const bubbleH = 0.0095 * S;
  const bandW = Math.min(rollW * 0.26, 0.18 * S);
  const bandCenterX = -rollW * 0.16;
  const rTape = 0.072 * S;
  const tapeW = 0.052 * S;

  const L = strictLayout({
    S, rollW, rRoll, rInner, rCoreOuter, rCoreInner, coreOverhang,
    standLift, rollCenterY, rollCenterZ, footH, runnerH, xSide,
    barZ, barY, sheetThick, sheetLen, rBubble, bubbleH,
    bandW, bandCenterX, rTape, tapeW
  });

  const matWrapInner = makeMat('mat_wrap_inner', 'primary_surface', {
    color: pal.wrapInner,
    roughness: 0.40,
    metalness: 0.04,
    surfaceFinish: 'satin'
  });
  const matWrapFilm = makeMat('mat_wrap_film', 'glass_clear', {
    color: pal.wrapFilm,
    roughness: 0.12,
    metalness: 0.08,
    transparent: true,
    opacity: 0.72,
    side: THREE.FrontSide,
    depthWrite: false,
    renderOrder: 4
  });
  const matKraft = makeMat('mat_kraft_core', 'wood_natural', {
    color: pal.kraft,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matCoreDark = makeMat('mat_core_dark', 'secondary_trim', {
    color: pal.coreDark,
    roughness: 0.90,
    metalness: 0.02
  });
  const matSteel = makeMat('mat_stand_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matAccent = makeMat('mat_accent_trim', 'cloth_accent', {
    color: accentHex,
    roughness: 0.44,
    metalness: 0.06
  });
  const matRubber = makeMat('mat_rubber_foot', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clear_classic;
    const lHex = rHex(applied.accentColor, p.led);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_wrap_inner) matByName.mat_wrap_inner.color.set(p.wrapInner);
    if (matByName.mat_wrap_film) matByName.mat_wrap_film.color.set(p.wrapFilm);
    if (matByName.mat_kraft_core) matByName.mat_kraft_core.color.set(p.kraft);
    if (matByName.mat_core_dark) matByName.mat_core_dark.color.set(p.coreDark);
    if (matByName.mat_stand_steel) matByName.mat_stand_steel.color.set(p.steel);
    if (matByName.mat_accent_trim) matByName.mat_accent_trim.color.set(aHex);
    if (matByName.mat_rubber_foot) matByName.mat_rubber_foot.color.set(p.rubber);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.18);
      setNightEmissive(matByName.mat_status_led, lHex, 1.45);
    }
  });

  // Helper to build a single merged BufferGeometry of low-poly 3D hemispherical air-bubble domes
  const buildDomeClusterGeo = (instances, radius, height) => {
    const seg = 6;
    const vertsPerDome = 1 + seg * 2;
    const trisPerDome = seg * 3;
    const totalVerts = instances.length * vertsPerDome;
    const totalIdx = instances.length * trisPerDome * 3;
    const positions = new Float32Array(totalVerts * 3);
    const normals = new Float32Array(totalVerts * 3);
    const uvs = new Float32Array(totalVerts * 2);
    const indices = new Uint32Array(totalIdx);

    const up = new THREE.Vector3();
    const tA = new THREE.Vector3();
    const tB = new THREE.Vector3();
    const tmpP = new THREE.Vector3();
    const tmpN = new THREE.Vector3();
    const fallbackAxis = new THREE.Vector3(1, 0, 0);
    const altAxis = new THREE.Vector3(0, 1, 0);

    let vCursor = 0;
    let iCursor = 0;

    for (let k = 0; k < instances.length; k++) {
      const inst = instances[k];
      up.set(inst.nx, inst.ny, inst.nz).normalize();
      if (Math.abs(up.x) < 0.85) {
        tA.crossVectors(fallbackAxis, up).normalize();
      } else {
        tA.crossVectors(altAxis, up).normalize();
      }
      tB.crossVectors(up, tA).normalize();

      const baseV = vCursor;
      // Apex
      tmpP.set(inst.px, inst.py, inst.pz).addScaledVector(up, height);
      positions[vCursor * 3] = tmpP.x;
      positions[vCursor * 3 + 1] = tmpP.y;
      positions[vCursor * 3 + 2] = tmpP.z;
      normals[vCursor * 3] = up.x;
      normals[vCursor * 3 + 1] = up.y;
      normals[vCursor * 3 + 2] = up.z;
      uvs[vCursor * 2] = 0.5;
      uvs[vCursor * 2 + 1] = 0.5;
      vCursor++;

      // Two rings: mid (r * 0.68, h * 0.62) and base (r * 1.0, -0.0018 * S embed)
      const rings = [
        { rr: radius * 0.68, hh: height * 0.64, ny: 0.72 },
        { rr: radius, hh: -0.0018 * S, ny: 0.25 }
      ];
      for (let rIdx = 0; rIdx < 2; rIdx++) {
        const ring = rings[rIdx];
        for (let s = 0; s < seg; s++) {
          const ang = (s / seg) * Math.PI * 2;
          const ca = Math.cos(ang);
          const sa = Math.sin(ang);
          tmpP.set(inst.px, inst.py, inst.pz)
            .addScaledVector(tA, ca * ring.rr)
            .addScaledVector(tB, sa * ring.rr)
            .addScaledVector(up, ring.hh);
          tmpN.set(0, 0, 0)
            .addScaledVector(tA, ca * (1 - ring.ny))
            .addScaledVector(tB, sa * (1 - ring.ny))
            .addScaledVector(up, ring.ny)
            .normalize();
          positions[vCursor * 3] = tmpP.x;
          positions[vCursor * 3 + 1] = tmpP.y;
          positions[vCursor * 3 + 2] = tmpP.z;
          normals[vCursor * 3] = tmpN.x;
          normals[vCursor * 3 + 1] = tmpN.y;
          normals[vCursor * 3 + 2] = tmpN.z;
          uvs[vCursor * 2] = 0.5 + ca * (rIdx === 0 ? 0.3 : 0.5);
          uvs[vCursor * 2 + 1] = 0.5 + sa * (rIdx === 0 ? 0.3 : 0.5);
          vCursor++;
        }
      }

      // Cap triangles (apex -> ring 0)
      for (let s = 0; s < seg; s++) {
        const sNext = (s + 1) % seg;
        indices[iCursor++] = baseV;
        indices[iCursor++] = baseV + 1 + s;
        indices[iCursor++] = baseV + 1 + sNext;
      }
      // Side quads (ring 0 -> ring 1)
      for (let s = 0; s < seg; s++) {
        const sNext = (s + 1) % seg;
        const a0 = baseV + 1 + s;
        const a1 = baseV + 1 + sNext;
        const b0 = baseV + 1 + seg + s;
        const b1 = baseV + 1 + seg + sNext;
        indices[iCursor++] = a0;
        indices[iCursor++] = b0;
        indices[iCursor++] = b1;
        indices[iCursor++] = a0;
        indices[iCursor++] = b1;
        indices[iCursor++] = a1;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(new THREE.BufferAttribute(indices, 1));
    return applyStylizedAO(geo, 0.86, 1.0, false, 'y', false);
  };

  // Helper to build a smooth curved slab along a 2D (z, y) centerline extruded across [-halfW, +halfW]
  const buildCurvedSheetGeo = (ptsZY, halfW, thick) => {
    const nPts = ptsZY.length;
    const topPts = [];
    const botPts = [];
    for (let i = 0; i < nPts; i++) {
      const pPrev = ptsZY[Math.max(0, i - 1)];
      const pNext = ptsZY[Math.min(nPts - 1, i + 1)];
      const dz = pNext[0] - pPrev[0];
      const dy = pNext[1] - pPrev[1];
      const len = Math.hypot(dz, dy) || 1;
      // Normal pointing "up/outward" from curve moving toward +Z
      const nz = -dy / len;
      const ny = dz / len;
      topPts.push([ptsZY[i][0] + nz * thick * 0.5, ptsZY[i][1] + ny * thick * 0.5, nz, ny]);
      botPts.push([ptsZY[i][0] - nz * thick * 0.5, ptsZY[i][1] - ny * thick * 0.5, -nz, -ny]);
    }

    const pos = [];
    const nrm = [];
    const uv = [];
    const idx = [];
    const pushQuad = (a, b, c, d, nx, ny, nz) => {
      const base = pos.length / 3;
      pos.push(...a, ...b, ...c, ...d);
      nrm.push(nx, ny, nz, nx, ny, nz, nx, ny, nz, nx, ny, nz);
      uv.push(0, 0, 1, 0, 1, 1, 0, 1);
      idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    };

    for (let i = 0; i < nPts - 1; i++) {
      const t0 = topPts[i];
      const t1 = topPts[i + 1];
      const b0 = botPts[i];
      const b1 = botPts[i + 1];
      // Top surface
      pushQuad(
        [-halfW, t0[1], t0[0]], [-halfW, t1[1], t1[0]],
        [halfW, t1[1], t1[0]], [halfW, t0[1], t0[0]],
        0, (t0[3] + t1[3]) * 0.5, (t0[2] + t1[2]) * 0.5
      );
      // Bottom surface
      pushQuad(
        [halfW, b0[1], b0[0]], [halfW, b1[1], b1[0]],
        [-halfW, b1[1], b1[0]], [-halfW, b0[1], b0[0]],
        0, (b0[3] + b1[3]) * 0.5, (b0[2] + b1[2]) * 0.5
      );
      // Left edge (+X)
      pushQuad(
        [halfW, t0[1], t0[0]], [halfW, t1[1], t1[0]],
        [halfW, b1[1], b1[0]], [halfW, b0[1], b0[0]],
        1, 0, 0
      );
      // Right edge (-X)
      pushQuad(
        [-halfW, b0[1], b0[0]], [-halfW, b1[1], b1[0]],
        [-halfW, t1[1], t1[0]], [-halfW, t0[1], t0[0]],
        -1, 0, 0
      );
    }
    // Leading cap (last point)
    const tl = topPts[nPts - 1];
    const bl = botPts[nPts - 1];
    pushQuad(
      [-halfW, bl[1], bl[0]], [halfW, bl[1], bl[0]],
      [halfW, tl[1], tl[0]], [-halfW, tl[1], tl[0]],
      0, 0, 1
    );

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    return applyStylizedAO(geo, 0.84, 1.0, false, 'y', false);
  };

  // 1. PRIMARY: Heavy Spiral Kraft Cardboard Core Tube (watertight hollow lathe along X)
  const coreHalfL = L.rollW * 0.5 + L.coreOverhang;
  const coreGeo = makeLatheProfile([
    [L.rCoreInner, -coreHalfL],
    [L.rCoreOuter, -coreHalfL],
    [L.rCoreOuter, coreHalfL],
    [L.rCoreInner, coreHalfL],
    [L.rCoreInner, -coreHalfL]
  ], 24);
  const coreMesh = markNamedPart(makeMesh('kraft_core_tube', coreGeo, matKraft));
  coreMesh.rotation.z = -Math.PI * 0.5;
  coreMesh.position.set(0, L.rollCenterY, L.rollCenterZ);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // Inner dark shadow plug inside cardboard core so cavity reads deep without hollow leaks
  const coreLinerGeo = makeLatheProfile([
    [0, -coreHalfL * 0.72],
    [L.rCoreInner - 0.002 * S, -coreHalfL * 0.72],
    [L.rCoreInner - 0.002 * S, coreHalfL * 0.72],
    [0, coreHalfL * 0.72]
  ], 16);
  const coreLiner = makeMesh('core_cavity_liner', coreLinerGeo, matCoreDark, false);
  coreLiner.rotation.z = -Math.PI * 0.5;
  coreLiner.position.set(0, L.rollCenterY, L.rollCenterZ);
  animGroup.add(coreLiner);
  coreLinerGeo.dispose();

  // 2. PRIMARY: Opaque Coiled Inner Mass + Translucent Outer Bubble Wrap Shell
  const halfRoll = L.rollW * 0.5;
  const bevelRoll = 0.012 * S;
  const innerMassGeo = makeLatheProfile([
    [L.rCoreOuter + 0.002 * S, -halfRoll + 0.004 * S],
    [L.rInner - bevelRoll, -halfRoll + 0.004 * S],
    [L.rInner, -halfRoll + bevelRoll + 0.004 * S],
    [L.rInner, halfRoll - bevelRoll - 0.004 * S],
    [L.rInner - bevelRoll, halfRoll - 0.004 * S],
    [L.rCoreOuter + 0.002 * S, halfRoll - 0.004 * S],
    [L.rCoreOuter + 0.002 * S, -halfRoll + 0.004 * S]
  ], 28);
  const innerMassMesh = markNamedPart(makeMesh('wrap_inner_core_mass', innerMassGeo, matWrapInner));
  innerMassMesh.rotation.z = -Math.PI * 0.5;
  innerMassMesh.position.set(0, L.rollCenterY, L.rollCenterZ);
  animGroup.add(innerMassMesh);
  innerMassGeo.dispose();

  const outerFilmGeo = makeLatheProfile([
    [L.rCoreOuter + 0.004 * S, -halfRoll],
    [L.rRoll - bevelRoll, -halfRoll],
    [L.rRoll, -halfRoll + bevelRoll],
    [L.rRoll, halfRoll - bevelRoll],
    [L.rRoll - bevelRoll, halfRoll],
    [L.rCoreOuter + 0.004 * S, halfRoll],
    [L.rCoreOuter + 0.004 * S, -halfRoll]
  ], 28);
  const outerFilmMesh = markNamedPart(makeMesh('wrap_outer_film', outerFilmGeo, matWrapFilm, false));
  outerFilmMesh.rotation.z = -Math.PI * 0.5;
  outerFilmMesh.position.set(0, L.rollCenterY, L.rollCenterZ);
  animGroup.add(outerFilmMesh);
  outerFilmGeo.dispose();

  // Concentric spiral layer ridges on both +-X roll end-faces (shows coiled layers!)
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const [rIdx, frac] of [[1, 0.44], [2, 0.65], [3, 0.85]]) {
      const rRing = L.rCoreOuter + (L.rRoll - L.rCoreOuter) * frac;
      const ringGeo = new THREE.TorusGeometry(rRing, 0.0052 * S, 6, 22);
      const ringMesh = makeMesh(`roll_spiral_ring_${tag}_${rIdx}`, ringGeo, matWrapInner, false);
      ringMesh.rotation.y = Math.PI * 0.5;
      ringMesh.position.set(sx * (halfRoll + 0.0025 * S), L.rollCenterY, L.rollCenterZ);
      animGroup.add(ringMesh);
      ringGeo.dispose();
    }
  }

  // 3. SECONDARY: Packaging Paper Belly-Band + Accent Edge Trims + Shipping Label Decal
  const rBand = L.rRoll + 0.010 * S;
  const bandGeo = makeLatheProfile([
    [L.rRoll - 0.004 * S, -L.bandW * 0.5],
    [rBand, -L.bandW * 0.5],
    [rBand, L.bandW * 0.5],
    [L.rRoll - 0.004 * S, L.bandW * 0.5],
    [L.rRoll - 0.004 * S, -L.bandW * 0.5]
  ], 28);
  const bellyBand = markNamedPart(makeMesh('paper_belly_band', bandGeo, matKraft));
  bellyBand.rotation.z = -Math.PI * 0.5;
  bellyBand.position.set(L.bandCenterX, L.rollCenterY, L.rollCenterZ);
  animGroup.add(bellyBand);
  bandGeo.dispose();

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const trimRingGeo = new THREE.TorusGeometry(rBand + 0.0015 * S, 0.0042 * S, 6, 24);
    const trimRing = makeMesh(`belly_band_trim_${sideTag}`, trimRingGeo, matAccent, false);
    trimRing.rotation.y = Math.PI * 0.5;
    trimRing.position.set(L.bandCenterX + sx * (L.bandW * 0.5 - 0.006 * S), L.rollCenterY, L.rollCenterZ);
    animGroup.add(trimRing);
    trimRingGeo.dispose();
  }

  // Crisp 256x128 shipping & product spec decal mounted on the front face of the belly band
  const matShippingDecal = makeCanvasDecal('mat_shipping_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3E4652';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(12, 12, w - 24, 34);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AIR CUSHION', w * 0.5, 29, w - 36);
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 17px sans-serif';
    ctx2d.fillText('BUBBLE WRAP', w * 0.5, 68, w - 36);
    ctx2d.fillStyle = '#593E25';
    ctx2d.font = '13px monospace';
    ctx2d.fillText(`${Math.round(rollWidth * 1000)}mm x 10m`, w * 0.5, 92, w - 36);
    // Mini barcode bars along bottom
    ctx2d.fillStyle = '#2B3038';
    for (let bx = 28; bx < w - 28; bx += 7) {
      const bw = (bx % 14 === 0) ? 4 : 2;
      ctx2d.fillRect(bx, 104, bw, 14);
    }
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.04 });

  mountSurfaceDecal('shipping_label_decal', bellyBand, matShippingDecal, [L.bandW * 0.86, 0.115 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. TERTIARY HERO DETAIL: 3D Raised Staggered Air-Bubble Domes Around Roll Circumference
  const rollBubbleInstances = [];
  const xMargin = 0.028 * S;
  const xStep = L.rBubble * 2.35;
  const angCount = 16;
  const colCount = Math.max(4, Math.floor((L.rollW - xMargin * 2) / xStep));
  const actualXStep = (L.rollW - xMargin * 2) / Math.max(1, colCount - 1);
  const bandMinX = L.bandCenterX - L.bandW * 0.5 - L.rBubble * 1.15;
  const bandMaxX = L.bandCenterX + L.bandW * 0.5 + L.rBubble * 1.15;

  for (let c = 0; c < colCount; c++) {
    const bx = -halfRoll + xMargin + c * actualXStep;
    if (bx >= bandMinX && bx <= bandMaxX) continue;
    const angOffset = (c % 2 === 0) ? 0 : Math.PI / angCount;
    for (let a = 0; a < angCount; a++) {
      const theta = (a / angCount) * Math.PI * 2 + angOffset;
      const ny = Math.sin(theta);
      const nz = Math.cos(theta);
      // Skip very bottom contact patch when resting directly on floor
      if (!hasDispenserStand && ny < -0.92) continue;
      rollBubbleInstances.push({
        px: bx,
        py: L.rollCenterY + ny * L.rRoll,
        pz: L.rollCenterZ + nz * L.rRoll,
        nx: 0,
        ny,
        nz
      });
    }
  }
  const rollBubblesGeo = buildDomeClusterGeo(rollBubbleInstances, L.rBubble, L.bubbleH);
  const rollBubblesMesh = markNamedPart(makeMesh('roll_bubble_grid', rollBubblesGeo, matWrapFilm, false));
  animGroup.add(rollBubblesMesh);
  rollBubblesGeo.dispose();

  // 5. SECONDARY: Flowing Unrolled Bubble Wrap Sheet + 3D Sheet Bubbles + Perforation Line
  const sheetPtsZY = [];
  if (hasDispenserStand) {
    // Drapes from upper-front of roll over the front guide roller bar and hangs forward cleanly
    const p0 = [L.rollCenterZ + L.rRoll * 0.78, L.rollCenterY + L.rRoll * 0.55];
    const p1 = [L.barZ - 0.015 * S, L.barY + 0.022 * S];
    const p2 = [L.barZ + 0.055 * S, L.barY + 0.012 * S];
    const p3 = [L.barZ + L.sheetLen * 0.48, Math.max(L.footH + 0.022 * S, L.barY - 0.14 * S)];
    const steps = 12;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const it = 1 - t;
      const z = it * it * it * p0[0] + 3 * it * it * t * p1[0] + 3 * it * t * t * p2[0] + t * t * t * p3[0];
      const y = it * it * it * p0[1] + 3 * it * it * t * p1[1] + 3 * it * t * t * p2[1] + t * t * t * p3[1];
      sheetPtsZY.push([z, y]);
    }
  } else {
    // Peels smoothly from bottom-front of floor roll and lies along floor with gentle leading-edge curl
    const startZ = L.rollCenterZ + L.rRoll * 0.25;
    const endZ = L.rollCenterZ + L.rRoll + L.sheetLen;
    const steps = 12;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const z = startZ + (endZ - startZ) * t;
      const curlUp = t > 0.78 ? Math.pow((t - 0.78) / 0.22, 2) * 0.024 * S : 0;
      const y = L.sheetThick * 0.5 + curlUp;
      sheetPtsZY.push([z, y]);
    }
  }

  const sheetHalfW = halfRoll - 0.008 * S;
  const sheetBaseGeo = buildCurvedSheetGeo(sheetPtsZY, sheetHalfW, L.sheetThick);
  const sheetBaseMesh = markNamedPart(makeMesh('unrolled_sheet_base', sheetBaseGeo, matWrapInner));
  animGroup.add(sheetBaseMesh);
  sheetBaseGeo.dispose();

  // 3D bubbles riding on the outer surface of the unrolled sheet
  const sheetBubbleInstances = [];
  const sheetCols = Math.max(4, Math.floor((sheetHalfW * 2 - 0.04 * S) / (L.rBubble * 2.4)));
  const sheetXStep = (sheetHalfW * 2 - 0.04 * S) / Math.max(1, sheetCols - 1);
  for (let i = 2; i < sheetPtsZY.length - 1; i += 2) {
    const pPrev = sheetPtsZY[i - 1];
    const pNext = sheetPtsZY[i + 1];
    const dz = pNext[0] - pPrev[0];
    const dy = pNext[1] - pPrev[1];
    const len = Math.hypot(dz, dy) || 1;
    const nz = -dy / len;
    const ny = dz / len;
    const pz = sheetPtsZY[i][0] + nz * L.sheetThick * 0.5;
    const py = sheetPtsZY[i][1] + ny * L.sheetThick * 0.5;
    const stagger = ((i / 2) % 2 === 0) ? 0 : sheetXStep * 0.35;
    for (let c = 0; c < sheetCols; c++) {
      const bx = -sheetHalfW + 0.02 * S + c * sheetXStep + stagger;
      if (Math.abs(bx) > sheetHalfW - L.rBubble * 1.2) continue;
      sheetBubbleInstances.push({ px: bx, py, pz, nx: 0, ny, nz });
    }
  }
  const sheetBubblesGeo = buildDomeClusterGeo(sheetBubbleInstances, L.rBubble * 0.94, L.bubbleH * 0.92);
  const sheetBubblesMesh = markNamedPart(makeMesh('sheet_bubble_grid', sheetBubblesGeo, matWrapFilm, false));
  animGroup.add(sheetBubblesMesh);
  sheetBubblesGeo.dispose();

  // Perforation tear-line strip & leading corner tape tab on the unrolled sheet
  const perfIdx = Math.floor(sheetPtsZY.length * 0.58);
  const perfPt = sheetPtsZY[perfIdx];
  const perfGeo = makeRoundedBox(sheetHalfW * 1.96, 0.004 * S, 0.008 * S, 0.0015 * S, 1, 2.5);
  const perfMesh = makeMesh('sheet_perf_strip', perfGeo, matAccent, false);
  perfMesh.position.set(0, perfPt[1] + L.sheetThick * 0.65, perfPt[0]);
  animGroup.add(perfMesh);
  perfGeo.dispose();

  const leadPt = sheetPtsZY[sheetPtsZY.length - 2];
  const tabGeo = makeRoundedBox(0.068 * S, 0.006 * S, 0.036 * S, 0.002 * S, 1, 2.5);
  const tabMesh = makeMesh('sheet_tape_tab', tabGeo, matAccent, false);
  tabMesh.position.set(sheetHalfW * 0.62, leadPt[1] + L.sheetThick * 0.65, leadPt[0]);
  tabMesh.rotation.y = -0.18;
  animGroup.add(tabMesh);
  tabGeo.dispose();

  // 6. STRUCTURE KNOB 1: Optional Industrial Steel Dispenser Stand OR Standalone Floor Chocks
  if (hasDispenserStand) {
    const standDepth = L.rRoll * 2.15 + 0.14 * S;
    const standFrontZ = L.barZ + 0.02 * S;
    const standRearZ = standFrontZ - standDepth;
    const standMidZ = (standFrontZ + standRearZ) * 0.5;
    const runnerY = L.footH + L.runnerH * 0.5;

    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.runnerH, standDepth, 0.007 * S, 1, 2.8));
    const footGeo = makeRoundedBox(0.048 * S, L.footH, 0.064 * S, 0.008 * S, 1, 2.4);
    const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.068 * S, 0.072 * S, 0.012 * S, 1, 2.6));
    const knobGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.032 * S, 0.008 * S],
      [0.032 * S, 0.028 * S],
      [0.024 * S, 0.034 * S],
      [0, 0.034 * S]
    ], 16);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const legX = sx * L.xSide;

      const runner = markNamedPart(makeMesh(`stand_runner_${sideTag}`, runnerGeo, matSteel));
      runner.position.set(legX, runnerY, standMidZ);
      animGroup.add(runner);

      for (const [fTag, fz] of [['f', standFrontZ - 0.042 * S], ['b', standRearZ + 0.042 * S]]) {
        const foot = makeMesh(`stand_foot_${sideTag}_${fTag}`, footGeo, matRubber);
        foot.position.set(legX, L.footH * 0.5, fz);
        animGroup.add(foot);
      }

      // A-frame front & rear struts connecting runner to axle hub
      makeStrutBetween(
        `stand_strut_front_${sideTag}`,
        [legX, runnerY, standFrontZ - 0.03 * S],
        [legX, L.rollCenterY, L.rollCenterZ],
        0.014 * S, matSteel, { embed: 0.014 * S, parent: animGroup }
      );
      makeStrutBetween(
        `stand_strut_rear_${sideTag}`,
        [legX, runnerY, standRearZ + 0.03 * S],
        [legX, L.rollCenterY, L.rollCenterZ],
        0.014 * S, matSteel, { embed: 0.014 * S, parent: animGroup }
      );

      // Front cutter-bar upright arm
      makeStrutBetween(
        `stand_cutter_arm_${sideTag}`,
        [legX, runnerY, standFrontZ - 0.02 * S],
        [legX, L.barY, L.barZ],
        0.012 * S, matSteel, { embed: 0.014 * S, parent: animGroup }
      );

      const hub = makeMesh(`stand_axle_hub_${sideTag}`, hubGeo, matSteel);
      hub.position.set(legX, L.rollCenterY, L.rollCenterZ);
      animGroup.add(hub);

      const knob = makeMesh(`stand_knob_${sideTag}`, knobGeo, matAccent);
      knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      knob.position.set(legX + sx * 0.020 * S, L.rollCenterY, L.rollCenterZ);
      animGroup.add(knob);
    }
    runnerGeo.dispose();
    footGeo.dispose();
    hubGeo.dispose();
    knobGeo.dispose();

    // Central axle spindle passing through the hollow kraft cardboard core
    makeStrutBetween(
      'stand_axle_rod',
      [-L.xSide, L.rollCenterY, L.rollCenterZ],
      [L.xSide, L.rollCenterY, L.rollCenterZ],
      0.016 * S, matSteel, { embed: 0.012 * S, parent: animGroup }
    );

    // Rear stabilizing crossbar (adds back_34 structural polish!)
    makeStrutBetween(
      'stand_rear_crossbar',
      [-L.xSide, runnerY + 0.09 * S, standRearZ + 0.065 * S],
      [L.xSide, runnerY + 0.09 * S, standRearZ + 0.065 * S],
      0.012 * S, matSteel, { embed: 0.014 * S, parent: animGroup }
    );

    // Front guide roller bar + serrated cutter rail + safety accent trim
    makeStrutBetween(
      'stand_guide_roller',
      [-L.xSide, L.barY, L.barZ],
      [L.xSide, L.barY, L.barZ],
      0.014 * S, matSteel, { embed: 0.012 * S, parent: animGroup }
    );

    const cutterBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.xSide * 1.92, 0.024 * S, 0.020 * S, 0.005 * S, 1, 2.8));
    const cutterBar = markNamedPart(makeMesh('stand_cutter_bar', cutterBarGeo, matAccent));
    cutterBar.position.set(0, L.barY - 0.024 * S, L.barZ + 0.014 * S);
    cutterBar.rotation.x = 0.25;
    animGroup.add(cutterBar);
    cutterBarGeo.dispose();

    // Localized LED status indicator housing on the +X front cutter bracket
    const ledHousingGeo = makeRoundedBox(0.028 * S, 0.026 * S, 0.028 * S, 0.006 * S, 1, 2.6);
    const ledHousing = makeMesh('stand_status_housing', ledHousingGeo, matRubber);
    ledHousing.position.set(L.xSide, L.barY + 0.018 * S, L.barZ + 0.012 * S);
    animGroup.add(ledHousing);
    ledHousingGeo.dispose();

    const ledBulbGeo = new THREE.SphereGeometry(0.0095 * S, 10, 8);
    const ledBulb = markNamedPart(makeMesh('spec_tag_led', ledBulbGeo, matLed, false));
    ledBulb.position.set(L.xSide, L.barY + 0.022 * S, L.barZ + 0.026 * S);
    animGroup.add(ledBulb);
    ledBulbGeo.dispose();
  } else {
    // Standalone floor mode: twin rubber stabilizer chock wedges behind the roll + clip-on tag LED
    const chockGeo = makeBeveledExtrude(
      [[-0.036 * S, 0], [0.036 * S, 0], [0.036 * S, 0.052 * S], [-0.028 * S, 0.012 * S]],
      0.068 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
    );
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const chock = markNamedPart(makeMesh(`floor_chock_${sideTag}`, chockGeo, matRubber));
      chock.position.set(sx * L.rollW * 0.32, 0.001 * S, L.rollCenterZ - L.rRoll * 0.78);
      animGroup.add(chock);
    }
    chockGeo.dispose();

    const clipGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.5);
    const clip = makeMesh('roll_tag_clip', clipGeo, matSteel);
    clip.position.set(L.bandCenterX + L.bandW * 0.42, L.rollCenterY + L.rRoll * 0.72, L.rollCenterZ + L.rRoll * 0.72);
    animGroup.add(clip);
    clipGeo.dispose();

    const ledBulbGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
    const ledBulb = markNamedPart(makeMesh('spec_tag_led', ledBulbGeo, matLed, false));
    ledBulb.position.set(L.bandCenterX + L.bandW * 0.42, L.rollCenterY + L.rRoll * 0.74, L.rollCenterZ + L.rRoll * 0.78);
    animGroup.add(ledBulb);
    ledBulbGeo.dispose();
  }

  // 7. STRUCTURE KNOB 2: Optional Companion Packing Tape Roll & Safety Box Cutter (Sum-of-Radii Spaced!)
  if (hasPackingKit) {
    const outerRollHalfX = hasDispenserStand ? L.xSide + 0.056 * S : halfRoll + L.coreOverhang + 0.016 * S;
    const tapeX = outerRollHalfX + L.rTape + 0.042 * S;
    const tapeZ = L.rollCenterZ + L.rRoll * 0.42;

    // Hollow kraft core of packing tape
    const tapeCoreGeo = makeLatheProfile([
      [L.rTape * 0.50, 0],
      [L.rTape * 0.62, 0],
      [L.rTape * 0.62, L.tapeW],
      [L.rTape * 0.50, L.tapeW],
      [L.rTape * 0.50, 0]
    ], 20);
    const tapeCore = markNamedPart(makeMesh('packing_tape_core', tapeCoreGeo, matKraft));
    tapeCore.position.set(tapeX, 0, tapeZ);
    animGroup.add(tapeCore);
    tapeCoreGeo.dispose();

    // Outer glossy adhesive tape ring
    const tapeRingGeo = makeLatheProfile([
      [L.rTape * 0.62, 0.002 * S],
      [L.rTape, 0.002 * S],
      [L.rTape, L.tapeW - 0.002 * S],
      [L.rTape * 0.62, L.tapeW - 0.002 * S],
      [L.rTape * 0.62, 0.002 * S]
    ], 22);
    const tapeRing = markNamedPart(makeMesh('packing_tape_roll', tapeRingGeo, matAccent));
    tapeRing.position.set(tapeX, 0, tapeZ);
    animGroup.add(tapeRing);
    tapeRingGeo.dispose();

    // Pulled tape starter tab
    const starterTabGeo = makeRoundedBox(0.036 * S, L.tapeW * 0.84, 0.005 * S, 0.0015 * S, 1, 2.4);
    const starterTab = makeMesh('packing_tape_tab', starterTabGeo, matWrapFilm, false);
    starterTab.position.set(tapeX + L.rTape * 0.94, L.tapeW * 0.5, tapeZ + L.rTape * 0.48);
    starterTab.rotation.y = 0.52;
    animGroup.add(starterTab);
    starterTabGeo.dispose();

    // Ergonomic safety box cutter resting cleanly in front of the tape roll
    const cutterX = tapeX - 0.012 * S;
    const cutterZ = tapeZ + L.rTape + 0.056 * S;
    const cutterH = 0.022 * S;
    const cutterBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, cutterH, 0.034 * S, 0.007 * S, 1, 2.6));
    const cutterBody = markNamedPart(makeMesh('utility_cutter_body', cutterBodyGeo, matAccent));
    cutterBody.position.set(cutterX, cutterH * 0.5, cutterZ);
    cutterBody.rotation.y = -0.32;
    animGroup.add(cutterBody);
    cutterBodyGeo.dispose();

    const cutterSliderGeo = makeRoundedBox(0.032 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.4);
    const cutterSlider = makeMesh('utility_cutter_slider', cutterSliderGeo, matRubber);
    cutterSlider.position.set(cutterX + 0.010 * S, cutterH + 0.003 * S, cutterZ + 0.004 * S);
    cutterSlider.rotation.y = -0.32;
    animGroup.add(cutterSlider);
    cutterSliderGeo.dispose();

    const bladeGeo = makeRoundedBox(0.030 * S, 0.004 * S, 0.018 * S, 0.001 * S, 1, 2.2);
    const bladeMesh = makeMesh('utility_cutter_blade', bladeGeo, matSteel);
    bladeMesh.position.set(cutterX + 0.072 * S, cutterH * 0.5, cutterZ + 0.024 * S);
    bladeMesh.rotation.y = -0.32;
    animGroup.add(bladeMesh);
    bladeGeo.dispose();
  }

  // 8. SOCKETS & ANALYTICAL COLLIDERS
  addSocket('top_stack', animGroup, [0, L.rollCenterY + L.rRoll + 0.012 * S, L.rollCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, hasDispenserStand ? L.barY + 0.025 * S : L.sheetThick + 0.012 * S, L.rollCenterZ + L.rRoll + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_bubble_wrap_roll',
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
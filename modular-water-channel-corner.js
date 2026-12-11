// Asset: modular_water_channel_corner | Pack: water_river | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked 90-degree curved stone canal corner (-X to +Z) with scrolling caustic water,
// submerged pebble bed, segmented coping stones, optional parapet/railing, corner lantern, and spillway grate.

export const meta = {
    id: 'modular_water_channel_corner',
    name: 'Modular Water Channel Corner',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'water_channel_corner', 'tiling_floor'],
    sceneTags: ['water', 'channel', 'canal', 'corner', 'modular', 'river', 'stone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'canal_slate', options: ['canal_slate', 'venetian_sandstone', 'mossy_aqueduct'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        channelWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.84, max: 1.16, step: 0.08 },
        edgeGuardStyle: { type: 'select', group: 'structure', default: 'stone_parapet', options: ['low_curb', 'stone_parapet', 'iron_railing'] },
        hasCornerLantern: { type: 'boolean', group: 'structure', default: true },
        hasDrainageGrate: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Slate Parapet Canal',
            values: { colorway: 'canal_slate', accentColor: '', channelWidth: 1.0, edgeGuardStyle: 'stone_parapet', hasCornerLantern: true, hasDrainageGrate: true, nightMode: false }
        },
        compact_min: {
            label: 'Narrow Open Quay',
            values: { colorway: 'canal_slate', accentColor: '', channelWidth: 0.84, edgeGuardStyle: 'low_curb', hasCornerLantern: false, hasDrainageGrate: false, nightMode: false }
        },
        grand_max: {
            label: 'Wide Sandstone Railing',
            values: { colorway: 'venetian_sandstone', accentColor: '', channelWidth: 1.16, edgeGuardStyle: 'iron_railing', hasCornerLantern: true, hasDrainageGrate: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Night Canal',
            values: { colorway: 'canal_slate', accentColor: '#FF9E2C', channelWidth: 1.0, edgeGuardStyle: 'iron_railing', hasCornerLantern: true, hasDrainageGrate: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Aqueduct Bend',
            values: { colorway: 'mossy_aqueduct', accentColor: '#3FB950', channelWidth: 0.92, edgeGuardStyle: 'stone_parapet', hasCornerLantern: false, hasDrainageGrate: true, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_water_channel_straight',
        'modular_water_channel_t_junction',
        'modular_water_channel_sluice_gate',
        'modular_stone_footbridge'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeLatheProfile,
        makeGroundFoliageClump, makeVfxAlphaGradient,
        makeCanvasDecal, mountSurfaceDecal,
        applyTexelUV, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['canal_slate', 'venetian_sandstone', 'mossy_aqueduct'], 'canal_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const channelWidth = clamp(options.channelWidth, 0.84, 1.16, 1.0);
    const edgeGuardStyle = pick(options.edgeGuardStyle, ['low_curb', 'stone_parapet', 'iron_railing'], 'stone_parapet');
    const hasCornerLantern = options.hasCornerLantern !== undefined ? Boolean(options.hasCornerLantern) : true;
    const hasDrainageGrate = options.hasDrainageGrate !== undefined ? Boolean(options.hasDrainageGrate) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, channelWidth, edgeGuardStyle, hasCornerLantern, hasDrainageGrate, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        canal_slate: {
            stone: '#76808C', trim: '#565F6B', bed: '#424C54', iron: '#353C45',
            brass: '#CFA04E', moss: '#4C7A46', waterTint: '#46B3CC',
            waterDeep: '#1E6078', waterMid: '#3EA8C2', waterFoam: '#B8EEF8', glow: '#FF9E2C'
        },
        venetian_sandstone: {
            stone: '#C5AC88', trim: '#9B8260', bed: '#6B5C48', iron: '#3B3F46',
            brass: '#D8A84E', moss: '#5C8244', waterTint: '#3AB5B0',
            waterDeep: '#1C6E6E', waterMid: '#37ADA8', waterFoam: '#C4F4EC', glow: '#FFB140'
        },
        mossy_aqueduct: {
            stone: '#6D786F', trim: '#4F5A51', bed: '#3B473E', iron: '#2F363B',
            brass: '#B89448', moss: '#498A42', waterTint: '#3FA69A',
            waterDeep: '#1D5E59', waterMid: '#3D9C90', waterFoam: '#B4ECE0', glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.canal_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfW = channelWidth * 0.5;
    const L = strictLayout({
        tileSize: 2.0,
        halfTile: 1.0,
        channelW: channelWidth,
        channelHalfW: halfW,
        rInner: 1.0 - halfW,
        rOuter: 1.0 + halfW,
        channelDepth: 0.46,
        baseDepth: 0.62,
        waterDrop: 0.14,
        copingH: 0.055,
        parapetH: 0.34,
        railingH: 0.52,
        lanternBaseX: 0.72,
        lanternBaseZ: -0.72
    });

    const aoRange = [-L.baseDepth, 0.92];
    const matStone = makeMat('mat_canal_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: aoRange,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_canal_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, aoYRange: aoRange,
        microTexture: true, microKind: 'stone'
    });
    const matBed = makeMat('mat_canal_bed', 'stone_mineral', {
        color: pal.bed, roughness: 0.90, metalness: 0.02, aoYRange: [-L.baseDepth, -0.05]
    });
    const matIron = makeMat('mat_canal_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_canal_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_canal_moss', 'secondary_trim', {
        color: pal.moss, roughness: 0.85, metalness: 0.0
    });
    const matGlow = makeMat('mat_canal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: seed + 17,
        colorRamp: [pal.waterDeep, pal.waterMid, pal.waterFoam, '#FFFFFF']
    });
    const matWater = makeMat('mat_canal_water', 'glass_clear', {
        color: pal.waterTint, map: causticsTex,
        roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.80, depthWrite: false, side: THREE.FrontSide,
        renderOrder: 4,
        dayEmissive: pal.waterDeep, dayEmissiveIntensity: 0.10,
        nightEmissive: pal.waterMid, nightEmissiveIntensity: 0.22
    });
    registerMaterialEffect(matWater, { scrollUV: [0, -0.22] });

    const matFoam = makeMat('mat_canal_foam', 'glass_clear', {
        color: pal.waterFoam, roughness: 0.22, metalness: 0.04,
        transparent: true, opacity: 0.55, depthWrite: false, side: THREE.FrontSide,
        renderOrder: 5
    });

    const matPlaque = makeCanvasDecal('mat_canal_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B352C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2E5C6';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CANAL 04', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('DEPTH 0.5M', w * 0.5, h * 0.72, w - 48);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.canal_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_canal_stone) matByName.mat_canal_stone.color.set(p.stone);
        if (matByName.mat_canal_trim) matByName.mat_canal_trim.color.set(p.trim);
        if (matByName.mat_canal_bed) matByName.mat_canal_bed.color.set(p.bed);
        if (matByName.mat_canal_iron) matByName.mat_canal_iron.color.set(p.iron);
        if (matByName.mat_canal_brass) matByName.mat_canal_brass.color.set(p.brass);
        if (matByName.mat_canal_moss) matByName.mat_canal_moss.color.set(p.moss);
        if (matByName.mat_canal_water) {
            matByName.mat_canal_water.color.set(p.waterTint);
            setDayEmissive(matByName.mat_canal_water, p.waterDeep, 0.10);
            setNightEmissive(matByName.mat_canal_water, p.waterMid, 0.22);
        }
        if (matByName.mat_canal_foam) matByName.mat_canal_foam.color.set(p.waterFoam);
        if (matByName.mat_canal_glow) {
            matByName.mat_canal_glow.color.set(g);
            setDayEmissive(matByName.mat_canal_glow, g, 0.28);
            setNightEmissive(matByName.mat_canal_glow, g, 1.55);
        }
    });

    // 1. Foundation slab (exact 2.000m x 2.000m, flat vertical mating faces)
    const bedThick = L.baseDepth - L.channelDepth;
    const bedGeo = new THREE.BoxGeometry(L.tileSize, bedThick, L.tileSize);
    applyTexelUV(bedGeo, 1.0, 0, 'tiling');
    const bedSlab = markNamedPart(makeMesh('channel_bed_slab', bedGeo, matBed));
    bedSlab.position.set(0, -L.channelDepth - bedThick * 0.5, 0);
    animGroup.add(bedSlab);

    const curveSegs = lodSeg(18, 10);

    // 2. Inner corner stone pier (quarter-sector at x=-1, z=+1, flush mating edges)
    const innerShape = new THREE.Shape();
    innerShape.moveTo(-1.0, -1.0);
    innerShape.lineTo(-1.0 + L.rInner, -1.0);
    innerShape.absarc(-1.0, -1.0, L.rInner, 0, Math.PI * 0.5, false);
    innerShape.closePath();
    const innerGeo = new THREE.ExtrudeGeometry(innerShape, { depth: L.channelDepth, bevelEnabled: false, curveSegments: curveSegs });
    innerGeo.rotateX(-Math.PI * 0.5);
    innerGeo.translate(0, -L.channelDepth, 0);
    applyTexelUV(innerGeo, 1.0, 0, 'tiling');
    const bankInner = markNamedPart(makeMesh('bank_inner_body', innerGeo, matStone));
    animGroup.add(bankInner);

    // 3. Outer L-shaped quay mass (flush at x=+1.000 and z=-1.000, curved concave canal wall)
    const outerShape = new THREE.Shape();
    outerShape.moveTo(-1.0 + L.rOuter, -1.0);
    outerShape.lineTo(1.0, -1.0);
    outerShape.lineTo(1.0, 1.0);
    outerShape.lineTo(-1.0, 1.0);
    outerShape.lineTo(-1.0, -1.0 + L.rOuter);
    outerShape.absarc(-1.0, -1.0, L.rOuter, Math.PI * 0.5, 0, true);
    outerShape.closePath();
    const outerGeo = new THREE.ExtrudeGeometry(outerShape, { depth: L.channelDepth, bevelEnabled: false, curveSegments: curveSegs });
    outerGeo.rotateX(-Math.PI * 0.5);
    outerGeo.translate(0, -L.channelDepth, 0);
    applyTexelUV(outerGeo, 1.0, 0, 'tiling');
    const bankOuter = markNamedPart(makeMesh('bank_outer_body', outerGeo, matStone));
    animGroup.add(bankOuter);

    // 4. Curved scrolling caustic water surface with exact arc-aligned UVs
    const buildArcRibbonGeo = (r0, r1, yBase, arcS, radS, rippleAmp) => {
        const positions = [];
        const normals = [];
        const uvs = [];
        const indices = [];
        for (let i = 0; i <= arcS; i++) {
            const t = i / arcS;
            const phi = -Math.PI * 0.5 + t * (Math.PI * 0.5);
            const c = Math.cos(phi);
            const s = Math.sin(phi);
            const endFade = Math.sin(t * Math.PI);
            for (let j = 0; j <= radS; j++) {
                const u = j / radS;
                const r = r0 + u * (r1 - r0);
                const x = -1.0 + r * c;
                const z = 1.0 + r * s;
                const y = yBase + Math.sin(t * Math.PI * 4.0) * rippleAmp * endFade * Math.sin(u * Math.PI);
                positions.push(x, y, z);
                normals.push(0, 1, 0);
                uvs.push(u, t * (Math.PI * 0.5));
            }
        }
        const stride = radS + 1;
        for (let i = 0; i < arcS; i++) {
            for (let j = 0; j < radS; j++) {
                const a = i * stride + j;
                const b = (i + 1) * stride + j;
                const cIdx = (i + 1) * stride + (j + 1);
                const dIdx = i * stride + (j + 1);
                indices.push(a, cIdx, b, a, dIdx, cIdx);
            }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        g.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
        g.setIndex(indices);
        return g;
    };

    const waterGeo = buildArcRibbonGeo(L.rInner - 0.015, L.rOuter + 0.015, -L.waterDrop, lodSeg(20, 10), 6, 0.004);
    const waterSurface = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterSurface.receiveShadow = true;
    animGroup.add(waterSurface);

    const foamOuter = makeMesh('water_foam_outer', buildArcRibbonGeo(L.rOuter - 0.065, L.rOuter + 0.008, -L.waterDrop + 0.004, lodSeg(18, 10), 2, 0.0), matFoam, false);
    const foamInner = makeMesh('water_foam_inner', buildArcRibbonGeo(L.rInner - 0.008, L.rInner + 0.055, -L.waterDrop + 0.004, lodSeg(16, 8), 2, 0.0), matFoam, false);
    animGroup.add(foamOuter, foamInner);

    // 5. Segmented stone coping blocks along inner and outer curved edges (strictly inset from ±1.000)
    const buildCopingArc = (prefix, rEdge, radialW, count, insetRad, isOuter) => {
        const span = Math.PI * 0.5 - insetRad * 2.0;
        const step = span / count;
        const rMid = isOuter ? (rEdge + radialW * 0.5 - 0.025) : (rEdge - radialW * 0.5 + 0.025);
        for (let i = 0; i < count; i++) {
            const phi = -Math.PI * 0.5 + insetRad + (i + 0.5) * step;
            const segLen = Math.max(0.12, rMid * step - 0.014);
            const stoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(radialW, L.copingH, segLen, 0.012, 1, 2.5));
            const stone = makeMesh(`${prefix}_${i + 1}`, stoneGeo, matTrim);
            stone.position.set(-1.0 + rMid * Math.cos(phi), L.copingH * 0.5 - 0.008, 1.0 + rMid * Math.sin(phi));
            stone.rotation.y = -phi;
            animGroup.add(stone);
        }
    };
    buildCopingArc('coping_outer', L.rOuter, 0.16, 7, 0.045, true);
    buildCopingArc('coping_inner', L.rInner, 0.14, 4, 0.10, false);

    // 6. Submerged stone wall toe-plinth blocks along curved channel bottom
    const submergedCount = 6;
    for (let i = 0; i < submergedCount; i++) {
        const phi = -Math.PI * 0.5 + 0.08 + ((i + 0.5) / submergedCount) * (Math.PI * 0.5 - 0.16);
        const rToe = L.rOuter - 0.035;
        const toe = makeMesh(`submerged_toe_${i + 1}`, makeRoundedBox(0.09, 0.09, 0.30, 0.014, 1, 2.4), matTrim);
        toe.position.set(-1.0 + rToe * Math.cos(phi), -L.channelDepth + 0.04, 1.0 + rToe * Math.sin(phi));
        toe.rotation.y = -phi;
        animGroup.add(toe);
    }

    // 7. Decorative flagstone paving slabs on outer quay & inner corner (inset <= 0.94)
    const outerPavers = [
        [0.64, -0.18, 0.36, 0.34, 0.04],
        [0.24, -0.68, 0.38, 0.32, -0.05],
        [-0.24, -0.78, 0.34, 0.28, 0.03],
        [0.72, 0.34, 0.32, 0.34, -0.03],
        [0.66, -0.66, 0.42, 0.42, 0.0]
    ];
    for (let i = 0; i < outerPavers.length; i++) {
        const [px, pz, pw, pd, rotY] = outerPavers[i];
        const distFromCenter = Math.hypot(px + 1.0, pz - 1.0);
        if (distFromCenter > L.rOuter + 0.16 && Math.abs(px) + pw * 0.5 < 0.96 && Math.abs(pz) + pd * 0.5 < 0.96) {
            const slab = makeMesh(`quay_flagstone_${i + 1}`, makeRoundedBox(pw, 0.024, pd, 0.008, 1, 2.5), matTrim);
            slab.position.set(px, 0.008, pz);
            slab.rotation.y = rotY;
            animGroup.add(slab);
        }
    }
    const innerPaver = makeMesh('inner_quay_slab', makeRoundedBox(0.24, 0.024, 0.24, 0.008, 1, 2.5), matTrim);
    innerPaver.position.set(-0.78, 0.008, 0.78);
    animGroup.add(innerPaver);

    // 8. Submerged river pebbles & sunken stepping stones under the water surface
    const pebbleCount = 9;
    for (let i = 0; i < pebbleCount; i++) {
        const t = (i + 0.5) / pebbleCount;
        const phi = -Math.PI * 0.5 + 0.08 + t * (Math.PI * 0.5 - 0.16);
        const rOffset = (rand() - 0.5) * (L.channelW * 0.55);
        const rPeb = 1.0 + rOffset;
        const rSize = 0.065 + rand() * 0.055;
        const pebGeo = makeSmoothBlob(rSize, {
            wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.2,
            scaleX: 1.25, scaleY: 0.48, scaleZ: 0.95, seed: seed + i * 19
        });
        const peb = makeMesh(`riverbed_pebble_${i + 1}`, pebGeo, i % 3 === 0 ? matTrim : matBed);
        peb.position.set(-1.0 + rPeb * Math.cos(phi), -L.channelDepth + rSize * 0.34, 1.0 + rPeb * Math.sin(phi));
        peb.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(peb);
    }

    // 9. Moss / reed tufts tucked along damp inner and outer canal seams
    const mossSpots = [
        [-1.0 + (L.rInner - 0.06) * Math.cos(-Math.PI * 0.25), 0.015, 1.0 + (L.rInner - 0.06) * Math.sin(-Math.PI * 0.25)],
        [-1.0 + (L.rOuter + 0.16) * Math.cos(-Math.PI * 0.38), 0.012, 1.0 + (L.rOuter + 0.16) * Math.sin(-Math.PI * 0.38)],
        [-1.0 + (L.rOuter + 0.15) * Math.cos(-Math.PI * 0.12), 0.012, 1.0 + (L.rOuter + 0.15) * Math.sin(-Math.PI * 0.12)]
    ];
    for (let i = 0; i < mossSpots.length; i++) {
        const tuft = makeGroundFoliageClump(`canal_reed_tuft_${i + 1}`, matMoss, {
            blades: 6, width: 0.045, height: 0.16 + i * 0.02, tiltDeg: 22
        });
        tuft.position.set(mossSpots[i][0], mossSpots[i][1], mossSpots[i][2]);
        tuft.rotation.y = i * 1.15;
        animGroup.add(tuft);
    }

    // 10. Conditional Structure: Edge Guard (low_curb bollards | stone_parapet | iron_railing)
    let plaqueHost = null;
    if (edgeGuardStyle === 'stone_parapet') {
        const wallThick = 0.16;
        const cornerPillar = markNamedPart(makeMesh(
            'parapet_corner_pillar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24, L.parapetH + 0.08, 0.24, 0.016, 1, 2.5)),
            matTrim
        ));
        cornerPillar.position.set(0.84, (L.parapetH + 0.08) * 0.5 - 0.01, -0.84);
        animGroup.add(cornerPillar);

        const capCorner = makeMesh('parapet_corner_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.27, 0.055, 0.27, 0.012, 1, 2.5)), matStone);
        capCorner.position.set(0.84, L.parapetH + 0.08, -0.84);
        animGroup.add(capCorner);

        const wallXLen = 1.48;
        const wallZLen = 1.48;
        const parapetZ = markNamedPart(makeMesh('parapet_wall_z', makeRoundedBox(wallXLen, L.parapetH, wallThick, 0.012, 1, 2.5), matStone));
        parapetZ.position.set(-0.02, L.parapetH * 0.5 - 0.01, -0.84);
        const capZ = makeMesh('parapet_cap_z', bakeConvexEdgeHighlight(makeRoundedBox(wallXLen + 0.02, 0.048, wallThick + 0.04, 0.012, 1, 2.5)), matTrim);
        capZ.position.set(-0.02, L.parapetH + 0.01, -0.84);

        const parapetX = markNamedPart(makeMesh('parapet_wall_x', makeRoundedBox(wallThick, L.parapetH, wallZLen, 0.012, 1, 2.5), matStone));
        parapetX.position.set(0.84, L.parapetH * 0.5 - 0.01, 0.02);
        const capX = makeMesh('parapet_cap_x', bakeConvexEdgeHighlight(makeRoundedBox(wallThick + 0.04, 0.048, wallZLen + 0.02, 0.012, 1, 2.5)), matTrim);
        capX.position.set(0.84, L.parapetH + 0.01, 0.02);

        const endPostZ = makeMesh('parapet_end_post_z', bakeConvexEdgeHighlight(makeRoundedBox(0.20, L.parapetH + 0.05, 0.20, 0.014, 1, 2.5)), matTrim);
        endPostZ.position.set(-0.82, (L.parapetH + 0.05) * 0.5 - 0.01, -0.84);
        const endPostX = makeMesh('parapet_end_post_x', bakeConvexEdgeHighlight(makeRoundedBox(0.20, L.parapetH + 0.05, 0.20, 0.014, 1, 2.5)), matTrim);
        endPostX.position.set(0.84, (L.parapetH + 0.05) * 0.5 - 0.01, 0.82);

        animGroup.add(parapetZ, capZ, parapetX, capX, endPostZ, endPostX);
        plaqueHost = parapetZ;
    } else if (edgeGuardStyle === 'iron_railing') {
        const postCoords = [
            [-0.84, -0.84], [-0.04, -0.84], [0.84, -0.84], [0.84, 0.04], [0.84, 0.84]
        ];
        const postGeo = makeLatheProfile([
            [0, 0], [0.055, 0], [0.055, 0.04], [0.032, 0.07],
            [0.026, L.railingH - 0.05], [0.042, L.railingH - 0.02], [0.024, L.railingH + 0.03], [0, L.railingH + 0.05]
        ], 10);
        for (let i = 0; i < postCoords.length; i++) {
            const [px, pz] = postCoords[i];
            const post = makeMesh(`railing_post_${i + 1}`, postGeo, matIron);
            post.position.set(px, -0.01, pz);
            animGroup.add(post);
        }
        postGeo.dispose();

        for (let i = 0; i < postCoords.length - 1; i++) {
            const [xA, zA] = postCoords[i];
            const [xB, zB] = postCoords[i + 1];
            makeStrutBetween(`railing_top_${i + 1}`, [xA, L.railingH - 0.03, zA], [xB, L.railingH - 0.03, zB], 0.018, matIron, { embed: 0.015, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`railing_mid_${i + 1}`, [xA, L.railingH * 0.52, zA], [xB, L.railingH * 0.52, zB], 0.013, matIron, { embed: 0.015, radialSeg: 8, parent: animGroup });
        }
        const curbCorner = markNamedPart(makeMesh('railing_plinth_corner', makeRoundedBox(0.32, 0.14, 0.16, 0.012, 1, 2.5), matTrim));
        curbCorner.position.set(0.38, 0.06, -0.84);
        animGroup.add(curbCorner);
        plaqueHost = curbCorner;
    } else {
        // low_curb: mooring bollards on the outer quay
        const bollardGeo = makeLatheProfile([
            [0, 0], [0.095, 0], [0.095, 0.04], [0.068, 0.06],
            [0.062, 0.22], [0.088, 0.26], [0.078, 0.30], [0, 0.315]
        ], 12);
        const bollardSpots = [[0.72, -0.22], [-0.22, -0.72]];
        for (let i = 0; i < bollardSpots.length; i++) {
            const bollard = markNamedPart(makeMesh(`mooring_bollard_${i + 1}`, bollardGeo, matIron));
            bollard.position.set(bollardSpots[i][0], -0.01, bollardSpots[i][1]);
            const ring = makeMesh(`bollard_collar_${i + 1}`, new THREE.TorusGeometry(0.068, 0.012, 6, 12), matBrass);
            ring.rotation.x = Math.PI * 0.5;
            ring.position.set(bollardSpots[i][0], 0.21, bollardSpots[i][1]);
            animGroup.add(bollard, ring);
        }
        bollardGeo.dispose();
        const lowMarker = markNamedPart(makeMesh('quay_marker_stone', makeRoundedBox(0.32, 0.16, 0.16, 0.012, 1, 2.5), matTrim));
        lowMarker.position.set(0.68, 0.07, -0.68);
        lowMarker.rotation.y = -Math.PI * 0.25;
        animGroup.add(lowMarker);
        plaqueHost = lowMarker;
    }

    if (plaqueHost) {
        mountSurfaceDecal('canal_sector_plaque', plaqueHost, matPlaque, [0.22, 0.11], {
            face: '+z', surfaceOffset: 0.005, conformToSurface: false
        });
    }

    // 11. Conditional Structure: Corner Canal Lantern Post on outer quay
    if (hasCornerLantern) {
        const lx = L.lanternBaseX;
        const lz = L.lanternBaseZ;
        const baseY = edgeGuardStyle === 'stone_parapet' ? L.parapetH + 0.02 : 0.0;
        const lxPos = edgeGuardStyle === 'stone_parapet' ? 0.84 : lx;
        const lzPos = edgeGuardStyle === 'stone_parapet' ? -0.84 : lz;

        const plinth = markNamedPart(makeMesh('lantern_plinth', makeRoundedBox(0.20, 0.12, 0.20, 0.014, 1, 2.5), matTrim));
        plinth.position.set(lxPos, baseY + 0.05, lzPos);
        animGroup.add(plinth);

        const poleH = 0.62;
        const poleGeo = makeLatheProfile([
            [0, 0], [0.052, 0], [0.044, 0.08], [0.026, 0.14],
            [0.022, poleH - 0.06], [0.045, poleH], [0, poleH + 0.02]
        ], 10);
        const pole = markNamedPart(makeMesh('lantern_post', poleGeo, matIron));
        pole.position.set(lxPos, baseY + 0.09, lzPos);
        animGroup.add(pole);
        poleGeo.dispose();

        const headY = baseY + 0.09 + poleH;
        const lanternCore = markNamedPart(makeMesh('lantern_glow_core', makeRoundedBox(0.11, 0.15, 0.11, 0.016, 1, 2.4), matGlow, false));
        lanternCore.position.set(lxPos, headY + 0.09, lzPos);
        const lanternBaseCap = makeMesh('lantern_base_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.032, 0.15, 0.008, 1, 2.6)), matBrass);
        lanternBaseCap.position.set(lxPos, headY + 0.01, lzPos);
        const lanternRoof = makeMesh('lantern_roof_cap', makeLatheProfile([
            [0, 0], [0.115, 0], [0.082, 0.055], [0.028, 0.095], [0.018, 0.125], [0, 0.14]
        ], 8), matIron);
        lanternRoof.position.set(lxPos, headY + 0.16, lzPos);
        animGroup.add(lanternCore, lanternBaseCap, lanternRoof);
    }

    // 12. Conditional Structure: Recessed Iron Spillway / Drainage Grate on outer canal wall apex
    if (hasDrainageGrate) {
        const apexPhi = -Math.PI * 0.25;
        const gx = -1.0 + (L.rOuter + 0.02) * Math.cos(apexPhi);
        const gz = 1.0 + (L.rOuter + 0.02) * Math.sin(apexPhi);
        const gy = -L.waterDrop + 0.04;

        const grateGroup = new THREE.Group();
        grateGroup.name = 'spillway_grate_group';
        grateGroup.position.set(gx, gy, gz);
        grateGroup.rotation.y = -Math.PI * 0.25;

        const frame = markNamedPart(makeMesh('spillway_frame', makeRecessedPanel(0.30, 0.22, 0.10, 0.04, 0.06, 0.008), matTrim));
        grateGroup.add(frame);

        const barGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.16, 6);
        for (const bx of [-0.075, -0.025, 0.025, 0.075]) {
            const bar = makeMesh(`spillway_bar_${Math.round((bx + 0.1) * 100)}`, barGeo, matIron);
            bar.position.set(bx, 0, 0.015);
            grateGroup.add(bar);
        }
        barGeo.dispose();

        const crossBar = makeMesh('spillway_crossbar', makeRoundedBox(0.22, 0.022, 0.024, 0.004, 1, 2.6), matIron);
        crossBar.position.set(0, 0.0, 0.022);
        grateGroup.add(crossBar);

        animGroup.add(grateGroup);
    }

    // 13. Standard Modular Sockets & Analytical Walkable Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('exit_port', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('tile_center', animGroup, [0.58, 0, -0.58], [0, -Math.PI * 0.25, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_channel_bed', type: 'box', parentNode: animGroup,
        center: [0, -L.channelDepth - bedThick * 0.5, 0],
        halfExtents: [1.0, bedThick * 0.5, 1.0], layer: 'terrain'
    });
    const bankOuterBand = Math.max(0.22, (1.0 - L.channelHalfW) * 0.5);
    addCollider({
        name: 'col_bank_outer_x', type: 'box', parentNode: animGroup,
        center: [1.0 - bankOuterBand, -L.channelDepth * 0.5, 0],
        halfExtents: [bankOuterBand, L.channelDepth * 0.5, 1.0], layer: 'architecture'
    });
    addCollider({
        name: 'col_bank_outer_z', type: 'box', parentNode: animGroup,
        center: [0, -L.channelDepth * 0.5, -1.0 + bankOuterBand],
        halfExtents: [1.0, L.channelDepth * 0.5, bankOuterBand], layer: 'architecture'
    });
    const innerHalf = L.rInner * 0.36;
    addCollider({
        name: 'col_bank_inner', type: 'box', parentNode: animGroup,
        center: [-1.0 + innerHalf, -L.channelDepth * 0.5, 1.0 - innerHalf],
        halfExtents: [innerHalf, L.channelDepth * 0.5, innerHalf], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}
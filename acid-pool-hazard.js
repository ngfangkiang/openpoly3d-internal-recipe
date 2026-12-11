// Asset: acid_pool_hazard | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Ground corrosive hazard pool with sculpted crater rim, dripping rusted pipe, biohazard sign,
// counter-rotating MASK swirl/fume rings, flipbook vortex, and single-shell volumetric vapor core.

export const meta = {
    id: 'acid_pool_hazard',
    name: 'Acid Pool Hazard',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'hazard_zone', 'rotary_rune', 'night_beacon'],
    sceneTags: ['vfx', 'acid', 'hazard', 'poison', 'toxic', 'pool', 'dungeon', 'trap'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 38, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'toxic_lime', options: ['toxic_lime', 'plague_violet', 'corrosive_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.40, step: 0.15 },
        bubbleCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasFumeVortex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Toxic Acid Pool', values: { colorway: 'toxic_lime', accentColor: '', radius: 1.05, bubbleCount: 6, hasFumeVortex: true, nightMode: false } },
        compact_min: { label: 'Compact Spill Puddle', values: { colorway: 'toxic_lime', accentColor: '', radius: 0.75, bubbleCount: 4, hasFumeVortex: false, nightMode: false } },
        grand_max: { label: 'Grand Plague Cauldron', values: { colorway: 'plague_violet', accentColor: '', radius: 1.40, bubbleCount: 8, hasFumeVortex: true, nightMode: false } },
        night_or_state: { label: 'Night Biohazard Glow', values: { colorway: 'toxic_lime', accentColor: '#9CFF2E', radius: 1.10, bubbleCount: 6, hasFumeVortex: true, nightMode: true } },
        alt_silhouette: { label: 'Corrosive Amber Pit', values: { colorway: 'corrosive_amber', accentColor: '#FFB020', radius: 1.25, bubbleCount: 8, hasFumeVortex: false, nightMode: false } }
    },
    relatedAssets: ['corrosive_slime_barrel', 'biohazard_warning_pylon', 'poison_gas_vent', 'toxic_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['toxic_lime', 'plague_violet', 'corrosive_amber'], 'toxic_lime');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.40, 1.05);
    const bubbleCount = clampInt(options.bubbleCount, 4, 8, 6);
    const hasFumeVortex = options.hasFumeVortex !== undefined ? Boolean(options.hasFumeVortex) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, bubbleCount, hasFumeVortex, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        toxic_lime: {
            ramp: ['#F6FFE0', '#B6FF3B', '#3CC92E', '#0F3B18'],
            glow: '#8BFF2A',
            pool: '#42B829',
            stone: '#3D4249',
            metal: '#5A4A3E',
            signBg: '#E6B82E'
        },
        plague_violet: {
            ramp: ['#FCE8FF', '#E170FF', '#8A2BE2', '#260A42'],
            glow: '#D452FF',
            pool: '#7D28C9',
            stone: '#383444',
            metal: '#4B4454',
            signBg: '#D8A82C'
        },
        corrosive_amber: {
            ramp: ['#FFF8DC', '#FFD24C', '#F07C14', '#4A1906'],
            glow: '#FF9E2C',
            pool: '#D97218',
            stone: '#473E37',
            metal: '#5E4938',
            signBg: '#E8BC34'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.toxic_lime;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: radius,
        rBacking: radius * 1.08,
        rRim: radius * 1.00,
        rPool: radius * 0.80,
        rInner: radius * 0.48,
        rimH: 0.11 * radius,
        poolY: 0.042 * radius,
        vortexH: 1.28 * radius,
        coreY: 0.56 * radius,
        rCore: 0.19 * radius,
        rPipe: 0.105 * radius,
        pipeLen: 0.44 * radius,
        signW: 0.28 * radius,
        signH: 0.24 * radius,
        signPostH: 0.46 * radius,
        bubbleCount,
        hasFumeVortex
    });

    const texPoolCaustic = makeVfxAlphaGradient('voronoi_caustics', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirl = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texFumeArc = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFumeFlipbook = makeVfxFlipbookTexture('stylized_flame', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', {
        color: '#171C22', roughness: 0.92, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_crater_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.05, microTexture: true, microKind: 'stone',
        aoMode: 'cool', aoBottom: 0.72, aoTop: 1.04
    });
    const matMetal = makeMat('mat_corroded_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.42, metalness: 0.54, hdrMetalness: 0.82,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matSignPlate = makeMat('mat_hazard_sign_plate', 'secondary_trim', {
        color: pal.signBg, roughness: 0.52, metalness: 0.14
    });
    const matAcidPool = makeMat('mat_acid_pool', 'emissive_core', {
        color: pal.pool, map: texPoolCaustic, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matAcidBubble = makeMat('mat_acid_bubble', 'emissive_core', {
        color: pal.ramp[1], roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matSwirlMask = makeMat('mat_acid_swirl_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSwirl, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matFumeArcMask = makeMat('mat_fume_arc_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFumeArc, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.70,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.70,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matFumeVortex = makeMat('mat_fume_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFumeFlipbook, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_hazard_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E6B82E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1C1E22';
        ctx.lineWidth = w * 0.06;
        ctx.strokeRect(w * 0.05, h * 0.05, w * 0.90, h * 0.90);
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.16);
        ctx.lineTo(w * 0.80, h * 0.66);
        ctx.lineTo(w * 0.20, h * 0.66);
        ctx.closePath();
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = '#1C1E22';
        ctx.fillRect(w * 0.465, h * 0.32, w * 0.07, h * 0.17);
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.56, w * 0.04, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `bold ${Math.round(h * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ACID', w * 0.50, h * 0.82, w * 0.78);
    }, { width: 256, height: 256, roughness: 0.48, metalness: 0.05, transparent: false });

    registerMaterialEffect(matAcidPool, { scrollUV: [0.08, 0.06], pulseHz: 0.9, pulseAmpRange: [0.82, 1.18] });
    registerMaterialEffect(matSwirlMask, { scrollUV: [0.22, 0], pulseHz: roleProfile.materialEffects.pulseHz || 1.4, pulseAmpRange: [0.75, 1.28] });
    registerMaterialEffect(matFumeArcMask, { scrollUV: [0.30, -0.55], pulseHz: 1.6, pulseAmpRange: [0.72, 1.32] });
    registerMaterialEffect(matFumeVortex, { flipbookGrid: [4, 4], flipbookFps: roleProfile.materialEffects.flipbookFps || 16, pulseHz: 1.5, pulseAmpRange: [0.75, 1.30] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.toxic_lime;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crater_stone) matByName.mat_crater_stone.color.set(p.stone);
        if (matByName.mat_corroded_metal) matByName.mat_corroded_metal.color.set(p.metal);
        if (matByName.mat_acid_pool) matByName.mat_acid_pool.color.set(p.pool);
        if (matByName.mat_acid_bubble) matByName.mat_acid_bubble.color.set(p.ramp[1]);
        if (matByName.mat_hazard_sign_plate) matByName.mat_hazard_sign_plate.color.set(p.signBg);
        for (const [mName, dInt, nInt] of [
            ['mat_acid_pool', 0.48, 1.15],
            ['mat_acid_bubble', 0.60, 1.35],
            ['mat_acid_swirl_mask', 0.75, 1.55],
            ['mat_fume_arc_mask', 0.70, 1.45],
            ['mat_fume_vortex_mask', 0.72, 1.50],
            ['mat_vfx_core_solid', 0.90, 1.75],
            ['mat_vfx_halo_blend', 0.62, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const segRadial = lodSeg(28, 16);

    // 1. Daylight dark-backing scorched crater plinth (solid ground contrast)
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking * 0.98, 0.016 * L.S],
        [L.rPool * 0.50, 0.018 * L.S],
        [0, 0.014 * L.S]
    ], segRadial);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    // 2. Sculpted corroded stone crater rim basin
    const rimGeo = makeLatheProfile([
        [0, 0.008 * L.S],
        [L.rRim * 1.01, 0.008 * L.S],
        [L.rRim * 0.98, L.rimH * 0.68],
        [L.rRim * 0.90, L.rimH],
        [L.rPool * 1.03, L.rimH * 0.84],
        [L.rPool * 0.95, L.poolY * 0.55],
        [0, L.poolY * 0.45]
    ], segRadial);
    const rimMesh = markNamedPart(makeMesh('acid_crater_rim', rimGeo, matStone));
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // 3. Opaque glossy acid liquid pool surface
    const poolGeo = makeLatheProfile([
        [0, 0.016 * L.S],
        [L.rPool * 0.99, 0.016 * L.S],
        [L.rPool * 0.97, L.poolY],
        [L.rPool * 0.45, L.poolY + 0.008 * L.S],
        [0, L.poolY + 0.012 * L.S]
    ], segRadial);
    const poolMesh = markNamedPart(makeMesh('acid_pool_base', poolGeo, matAcidPool));
    animGroup.add(poolMesh);
    poolGeo.dispose();

    // 4. Chunky corroded perimeter boulders around the crater rim (organic silhouette)
    const rockAngles = [0.28, 1.18, 2.08, 3.05, 4.18, 5.25];
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.14 * L.S, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.2, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 19 })));
    for (let i = 0; i < rockAngles.length; i++) {
        const ang = rockAngles[i];
        const rDist = L.rRim * (0.88 + (i % 2) * 0.05);
        const sc = 0.82 + (i % 3) * 0.22;
        const rock = makeMesh(`crater_rock_${i + 1}`, rockGeo, matStone);
        rock.scale.set(sc, sc * (0.85 + rand() * 0.25), sc);
        rock.position.set(Math.cos(ang) * rDist, L.rimH * 0.48, Math.sin(ang) * rDist);
        rock.rotation.set((rand() - 0.5) * 0.14, ang + 0.4, (rand() - 0.5) * 0.14);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    // 5. Asymmetric Focal Accent A: Corroded drainage pipe stub pouring glowing acid into pool (-X / +Z)
    const pipeAngle = 2.42;
    const pipeDirX = Math.cos(pipeAngle);
    const pipeDirZ = Math.sin(pipeAngle);
    const pipeOuter = [pipeDirX * (L.rRim * 1.04), L.rimH * 1.48, pipeDirZ * (L.rRim * 1.04)];
    const pipeMouth = [pipeDirX * (L.rPool * 0.86), L.rimH * 1.32, pipeDirZ * (L.rPool * 0.86)];

    const pipeBodyGeo = makeTaperedTube([
        [pipeDirX * (L.rRim * 1.06), L.rimH * 0.35, pipeDirZ * (L.rRim * 1.06)],
        pipeOuter,
        pipeMouth
    ], [L.rPipe * 1.18, L.rPipe * 1.08, L.rPipe * 0.96], lodSeg(12, 8), lodSeg(14, 10));
    const pipeStub = markNamedPart(makeMesh('acid_pipe_stub', pipeBodyGeo, matMetal));
    animGroup.add(pipeStub);
    pipeBodyGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, -0.025 * L.S],
        [L.rPipe * 1.36, -0.025 * L.S],
        [L.rPipe * 1.36, 0.025 * L.S],
        [0, 0.025 * L.S]
    ], lodSeg(14, 10));
    const pipeFlange = makeMesh('acid_pipe_flange', flangeGeo, matMetal);
    pipeFlange.position.set(pipeMouth[0], pipeMouth[1], pipeMouth[2]);
    pipeFlange.rotation.set(0, -pipeAngle + Math.PI * 0.5, Math.PI * 0.5);
    animGroup.add(pipeFlange);
    flangeGeo.dispose();

    const pourGeo = makeTaperedTube([
        [pipeMouth[0], pipeMouth[1] - L.rPipe * 0.25, pipeMouth[2]],
        [pipeDirX * (L.rPool * 0.72), L.rimH * 0.85, pipeDirZ * (L.rPool * 0.72)],
        [pipeDirX * (L.rPool * 0.64), L.poolY * 0.55, pipeDirZ * (L.rPool * 0.64)]
    ], [L.rPipe * 0.52, L.rPipe * 0.42, L.rPipe * 0.66], lodSeg(10, 6), lodSeg(10, 8));
    const pipePour = markNamedPart(makeMesh('acid_pipe_pour', pourGeo, matAcidBubble));
    animGroup.add(pipePour);
    pourGeo.dispose();

    // 6. Asymmetric Focal Accent B: Corroded biohazard warning sign post (+X / -Z for back-3/4 interest)
    const signAng = -0.68;
    const signX = Math.cos(signAng) * L.rRim * 0.94;
    const signZ = Math.sin(signAng) * L.rRim * 0.94;
    const postGeo = makeRoundedBox(0.052 * L.S, L.signPostH, 0.052 * L.S, 0.012 * L.S, { segments: 2, smoothness: 2.2 });
    const hazardPost = markNamedPart(makeMesh('hazard_post', postGeo, matMetal));
    hazardPost.position.set(signX, L.signPostH * 0.50, signZ);
    hazardPost.rotation.set(0.06, -signAng + Math.PI * 0.5, -0.08);
    animGroup.add(hazardPost);
    postGeo.dispose();

    const plateGeo = makeRoundedBox(L.signW, L.signH, 0.028 * L.S, 0.010 * L.S, { segments: 2, smoothness: 2.2 });
    const hazardPlate = markNamedPart(makeMesh('hazard_plate', plateGeo, matSignPlate));
    hazardPlate.position.set(0, L.signPostH * 0.36, 0.032 * L.S);
    hazardPost.add(hazardPlate);
    plateGeo.dispose();

    mountSurfaceDecal('hazard_sign_decal', hazardPlate, matHazardDecal, [L.signW * 0.86, L.signH * 0.86], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: hazardPlate
    });

    // 7. Outer Rotary Pivot: Swirling acid caustic ring + bubbling blisters
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.poolY + 0.014 * L.S, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const swirlDiscGeo = new THREE.RingGeometry(L.rInner * 0.36, L.rPool * 0.95, segRadial);
    swirlDiscGeo.rotateX(-Math.PI * 0.5);
    const swirlDisc = makeMesh('vfx_acid_swirl_disc', swirlDiscGeo, matSwirlMask, false);
    swirlDisc.userData.allowFloat = true;
    ringOuterPivot.add(swirlDisc);
    swirlDiscGeo.dispose();

    const bubbleGeo = makeSmoothBlob(0.085 * L.S, { wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.0, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 31 });
    for (let b = 0; b < L.bubbleCount; b++) {
        const bAng = (b / L.bubbleCount) * Math.PI * 2 + 0.24;
        const rOrb = L.rPool * (b % 2 === 0 ? 0.64 : 0.38);
        const bScale = 0.68 + (b % 3) * 0.28;
        const bub = makeMesh(`vfx_acid_bubble_${b + 1}`, bubbleGeo, matAcidBubble, false);
        bub.scale.setScalar(bScale);
        bub.position.set(Math.cos(bAng) * rOrb, (b % 3 === 0 ? 0.065 : 0.022) * L.S, Math.sin(bAng) * rOrb);
        bub.userData.allowFloat = true;
        ringOuterPivot.add(bub);
    }
    bubbleGeo.dispose();

    // 8. Inner Counter-Rotating Pivot: 3 Sector-Split Fume Arcs + Conditional Flipbook Acid Vortex
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.poolY + 0.08 * L.S, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.85 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.72, L.rInner * 1.18, 0.14 * L.S, {
            arcDeg: 104,
            startDeg: a * 120 + 12,
            waveCount: 3,
            waveAmp: 0.028 * L.S
        });
        const arcMesh = makeMesh(`vfx_fume_arc_${a + 1}`, arcGeo, matFumeArcMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    if (L.hasFumeVortex) {
        const vortexGeo = makeErodedVortexGeo(0.24 * L.S, 0.66 * L.S, L.vortexH, {
            radialSeg: lodSeg(20, 12),
            heightSeg: 8,
            twistTurns: 1.15,
            waistPinch: 0.26
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_acid_fume_vortex', vortexGeo, matFumeVortex, false));
        vortexMesh.position.set(0, 0.02 * L.S, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();
    }

    // 9. Float Pivot: Single-Shell Volumetric Vapor Core + Rising Corrosive Droplets
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 0.9 }
    }));

    const coreGeo = makeSmoothBlob(L.rCore, { wSeg: 12, hSeg: 10, amp: 0.10, freq: 2.4, seed: 47 });
    const shellPair = makeVolumetricShellPair('vfx_vapor_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    coreGeo.dispose();

    const dropGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * L.S, 0)));
    for (let d = 0; d < 4; d++) {
        const dAng = (d / 4) * Math.PI * 2 + 0.42;
        const drop = makeMesh(`vfx_acid_droplet_${d + 1}`, dropGeo, matCoreSolid, false);
        drop.position.set(
            Math.cos(dAng) * 0.34 * L.S,
            (d % 2 === 0 ? 0.14 : -0.12) * L.S,
            Math.sin(dAng) * 0.34 * L.S
        );
        drop.rotation.set(0.22, dAng, 0.18);
        drop.userData.allowFloat = true;
        floatPivot.add(drop);
    }
    dropGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_acid_pool_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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
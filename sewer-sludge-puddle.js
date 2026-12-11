// Asset: sewer_sludge_puddle | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: static_diorama | Style: vinyl_chibi
// Primary: organic concrete apron + multi-tier sludge pool | Secondary: drain grate, culvert pipe, canister | Tertiary: bubbles, cobbles, decals

export const meta = {
    id: 'sewer_sludge_puddle',
    name: 'Sewer Sludge Puddle',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_hazard', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['sewer', 'sludge', 'puddle', 'toxic', 'hazard', 'scatter', 'urban', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'toxic_lime', options: ['toxic_lime', 'oil_violet', 'rust_ooze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        puddleRadius: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 1.02, step: 0.06 },
        bubbleCount: { type: 'integer', group: 'structure', default: 6, min: 0, max: 9, step: 1 },
        hasDrainAndDebris: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Toxic Sewer Spill',
            values: { colorway: 'toxic_lime', accentColor: '', puddleRadius: 0.78, bubbleCount: 6, hasDrainAndDebris: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Small Seepage Pool',
            values: { colorway: 'rust_ooze', accentColor: '', puddleRadius: 0.58, bubbleCount: 3, hasDrainAndDebris: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Overflowing Drain Basin',
            values: { colorway: 'toxic_lime', accentColor: '', puddleRadius: 1.02, bubbleCount: 9, hasDrainAndDebris: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bio-Luminescent Ooze',
            values: { colorway: 'oil_violet', accentColor: '#7CFF3B', puddleRadius: 0.78, bubbleCount: 7, hasDrainAndDebris: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Open Sludge Slick',
            values: { colorway: 'rust_ooze', accentColor: '#FF9E2C', puddleRadius: 0.90, bubbleCount: 4, hasDrainAndDebris: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rusted_sewer_grate', 'corroded_hazard_drum', 'broken_drain_pipe', 'mossy_cobble_curb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['toxic_lime', 'oil_violet', 'rust_ooze'], 'toxic_lime');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const puddleRadius = clamp(options.puddleRadius, 0.58, 1.02, 0.78);
    const bubbleCount = clampInt(options.bubbleCount, 0, 9, 6);
    const hasDrainAndDebris = options.hasDrainAndDebris !== undefined ? Boolean(options.hasDrainAndDebris) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, puddleRadius, bubbleCount, hasDrainAndDebris, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        toxic_lime: {
            concrete: '#6E747C',
            brick: '#8A5644',
            iron: '#3A414A',
            rust: '#7A462C',
            sludgeBase: '#2A6B39',
            sludgeSwirl: '#469C45',
            sludgeGlow: '#84F536'
        },
        oil_violet: {
            concrete: '#636A75',
            brick: '#6D5266',
            iron: '#343945',
            rust: '#5F3F52',
            sludgeBase: '#3A255E',
            sludgeSwirl: '#6B3FA0',
            sludgeGlow: '#C95BFF'
        },
        rust_ooze: {
            concrete: '#767067',
            brick: '#8F543A',
            iron: '#403B37',
            rust: '#8C4825',
            sludgeBase: '#5C431D',
            sludgeSwirl: '#966A26',
            sludgeGlow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.toxic_lime;
    const glowHex = resolveHex(accentColor, pal.sludgeGlow);

    const rPool = puddleRadius * S;
    const L = strictLayout({
        S,
        rPool,
        rApron: rPool * 1.14,
        rInner: rPool * 0.58,
        apronH: 0.022 * S,
        poolH: 0.034 * S,
        poolBotY: 0.008 * S,
        poolTopY: 0.042 * S,
        innerH: 0.022 * S,
        innerTopY: 0.054 * S,
        grateW: 0.34 * S,
        grateH: 0.064 * S,
        culvertW: 0.36 * S,
        culvertH: 0.28 * S,
        culvertD: 0.20 * S,
        rPipeOuter: 0.115 * S,
        rPipeInner: 0.082 * S,
        rCan: 0.072 * S,
        canH: 0.22 * S,
        bubbleCount,
        hasDrainAndDebris: hasDrainAndDebris ? 1 : 0
    });

    const matConcrete = makeMat('mat_sewer_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBrick = makeMat('mat_sewer_brick', 'stone_mineral', {
        color: pal.brick,
        roughness: 0.84,
        metalness: 0.02,
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_sewer_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matRust = makeMat('mat_sewer_rust', 'secondary_trim', {
        color: pal.rust,
        roughness: 0.72,
        metalness: 0.16,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matSumpDark = makeMat('mat_sewer_sump', 'secondary_trim', {
        color: '#1E2228',
        roughness: 0.90,
        metalness: 0.04
    });
    const matSludge = makeMat('mat_sludge_pool', 'primary_surface', {
        color: pal.sludgeBase,
        roughness: 0.14,
        metalness: 0.08,
        clearcoat: 0.82,
        clearcoatRoughness: 0.10,
        emissive: pal.sludgeBase,
        emissiveIntensity: nightMode ? 0.18 : 0.05,
        dayEmissive: pal.sludgeBase,
        dayEmissiveIntensity: 0.05,
        nightEmissive: pal.sludgeBase,
        nightEmissiveIntensity: 0.18
    });
    const matSludgeSwirl = makeMat('mat_sludge_swirl', 'primary_surface', {
        color: pal.sludgeSwirl,
        roughness: 0.12,
        metalness: 0.06,
        clearcoat: 0.88,
        clearcoatRoughness: 0.08,
        emissive: pal.sludgeSwirl,
        emissiveIntensity: nightMode ? 0.24 : 0.08,
        dayEmissive: pal.sludgeSwirl,
        dayEmissiveIntensity: 0.08,
        nightEmissive: pal.sludgeSwirl,
        nightEmissiveIntensity: 0.24
    });
    const matGlow = makeMat('mat_sludge_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.10,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.24] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.toxic_lime;
        const g = rHex(applied.accentColor, p.sludgeGlow);
        if (matByName.mat_sewer_concrete) matByName.mat_sewer_concrete.color.set(p.concrete);
        if (matByName.mat_sewer_brick) matByName.mat_sewer_brick.color.set(p.brick);
        if (matByName.mat_sewer_iron) matByName.mat_sewer_iron.color.set(p.iron);
        if (matByName.mat_sewer_rust) matByName.mat_sewer_rust.color.set(p.rust);
        if (matByName.mat_sludge_pool) {
            matByName.mat_sludge_pool.color.set(p.sludgeBase);
            setDayEmissive(matByName.mat_sludge_pool, p.sludgeBase, 0.05);
            setNightEmissive(matByName.mat_sludge_pool, p.sludgeBase, 0.18);
        }
        if (matByName.mat_sludge_swirl) {
            matByName.mat_sludge_swirl.color.set(p.sludgeSwirl);
            setDayEmissive(matByName.mat_sludge_swirl, p.sludgeSwirl, 0.08);
            setNightEmissive(matByName.mat_sludge_swirl, p.sludgeSwirl, 0.24);
        }
        if (matByName.mat_sludge_glow) {
            matByName.mat_sludge_glow.color.set(g);
            setDayEmissive(matByName.mat_sludge_glow, g, 0.28);
            setNightEmissive(matByName.mat_sludge_glow, g, 1.55);
        }
    });

    const makeOrganicContour = (radiusBase, lobeFreqA, lobeAmpA, lobeFreqB, lobeAmpB, phaseA, phaseB, ptsCount) => {
        const pts = [];
        for (let i = 0; i < ptsCount; i++) {
            const a = (i / ptsCount) * Math.PI * 2;
            const r = radiusBase * (1 + lobeAmpA * Math.sin(a * lobeFreqA + phaseA) + lobeAmpB * Math.cos(a * lobeFreqB + phaseB));
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const apronPts = makeOrganicContour(L.rApron, 3, 0.11, 2, 0.08, 0.4, 1.1, 28);
    const apronMesh = markNamedPart(makeMesh(
        'sewer_concrete_apron',
        makeBeveledExtrude(apronPts, L.apronH, 0.008 * S, { axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2 }),
        matConcrete
    ));
    apronMesh.position.set(0, L.apronH * 0.5 + 0.008 * S, 0);
    animGroup.add(apronMesh);

    const poolPts = makeOrganicContour(L.rPool, 3, 0.14, 5, 0.06, 0.5, 0.2, 32);
    const poolMesh = markNamedPart(makeMesh(
        'sludge_pool_main',
        makeBeveledExtrude(poolPts, L.poolH, 0.009 * S, { axis: 'y', cornerRadius: 0.04 * S, bevelSegments: 2 }),
        matSludge
    ));
    poolMesh.position.set(0, L.poolBotY + L.poolH * 0.5, 0);
    animGroup.add(poolMesh);

    const innerPts = makeOrganicContour(L.rInner, 3, 0.16, 4, 0.07, 1.6, 0.8, 24);
    const innerSwirlMesh = markNamedPart(makeMesh(
        'sludge_pool_swirl',
        makeBeveledExtrude(innerPts, L.innerH, 0.007 * S, { axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2 }),
        matSludgeSwirl
    ));
    innerSwirlMesh.position.set(0.06 * L.rPool, L.innerTopY - L.innerH * 0.5, 0.05 * L.rPool);
    animGroup.add(innerSwirlMesh);

    const slickDecalMat = makeCanvasDecal('mat_sludge_slick_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.globalAlpha = 0.72;
        for (let ring = 0; ring < 3; ring++) {
            const rad = w * (0.14 + ring * 0.12);
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad, ring * 1.1, ring * 1.1 + Math.PI * 1.35);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = pal.sludgeSwirl;
        ctx2d.globalAlpha = 0.55;
        for (let d = 0; d < 7; d++) {
            const ang = (d / 7) * Math.PI * 2 + 0.4;
            const dist = w * (0.20 + (d % 3) * 0.09);
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(ang) * dist, cy + Math.sin(ang) * dist, 10 + (d % 3) * 6, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 512,
        height: 512,
        roughness: 0.12,
        metalness: 0.06,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.42
    });
    mountSurfaceDecal('sludge_slick_decal', innerSwirlMesh, slickDecalMat, [L.rInner * 1.55, L.rInner * 1.55], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0.06 * L.rPool, L.innerTopY, 0.05 * L.rPool], {
        role: 'energy_core',
        axes: ['y'],
        idleMotion: { bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    });

    const bubbleSlots = [
        [0.0, 0.0, 0.078, true],
        [0.24, 0.16, 0.056, true],
        [-0.18, 0.34, 0.064, false],
        [0.36, -0.10, 0.048, false],
        [-0.42, 0.18, 0.052, false],
        [0.14, 0.46, 0.044, false],
        [-0.08, -0.42, 0.050, false],
        [0.44, 0.32, 0.040, false],
        [-0.36, -0.24, 0.042, false]
    ];
    const craterProfile = [
        [0, 0],
        [0.072 * S, 0],
        [0.076 * S, 0.012 * S],
        [0.054 * S, 0.020 * S],
        [0.036 * S, 0.010 * S],
        [0, 0.008 * S]
    ];
    const craterGeo = makeLatheProfile(craterProfile, 16);
    for (let i = 0; i < L.bubbleCount; i++) {
        const [bxFrac, bzFrac, rFactor, isHeroGlow] = bubbleSlots[i];
        const rBubble = rFactor * S;
        const bx = bxFrac * L.rPool;
        const bz = bzFrac * L.rPool;
        const inCore = i < 2;
        const hostNode = inCore ? corePivot : animGroup;
        const localX = inCore ? bx - 0.06 * L.rPool : bx;
        const localZ = inCore ? bz - 0.05 * L.rPool : bz;
        const baseY = inCore ? 0 : L.poolTopY;

        const bGeo = makeSmoothBlob(rBubble, { wSeg: 12, hSeg: 10, amp: 0.06, scaleX: 1.06, scaleY: 0.82, scaleZ: 1.04, seed: 101 + i * 17 });
        const bMat = isHeroGlow ? matGlow : matSludgeSwirl;
        const bMesh = makeMesh(`sludge_bubble_${i + 1}`, bGeo, bMat);
        bMesh.position.set(localX, baseY + rBubble * 0.42, localZ);
        hostNode.add(bMesh);
        if (i === 0) markNamedPart(bMesh);

        if (isHeroGlow) {
            const cMesh = makeMesh(`sludge_crater_ring_${i + 1}`, craterGeo, matSludge);
            const cScale = rBubble / (0.065 * S);
            cMesh.scale.set(cScale, 1, cScale);
            cMesh.position.set(localX, baseY - 0.004 * S, localZ);
            hostNode.add(cMesh);
        }
    }
    craterGeo.dispose();

    const brickSpecs = [
        [-0.86, 0.42, 0.16, 0.062, 0.095, 0.35],
        [-0.64, 0.78, 0.14, 0.054, 0.088, -0.48],
        [0.24, 0.86, 0.17, 0.058, 0.092, 0.18],
        [0.82, 0.56, 0.15, 0.060, 0.090, -0.62],
        [-0.88, -0.36, 0.16, 0.058, 0.094, 0.74],
        [0.08, -0.88, 0.18, 0.062, 0.096, -0.22]
    ];
    for (let i = 0; i < brickSpecs.length; i++) {
        const [fx, fz, bw, bh, bd, rotY] = brickSpecs[i];
        const bMat = i % 2 === 0 ? matBrick : matConcrete;
        const bMesh = makeMesh(
            `sewer_cobble_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(bw * S, bh * S, bd * S, 0.014 * S, 2, 2.4)),
            bMat
        );
        const tiltX = (rand() - 0.5) * 0.08;
        const tiltZ = (rand() - 0.5) * 0.08;
        bMesh.position.set(fx * L.rPool, 0.012 * S + bh * S * 0.5, fz * L.rPool);
        bMesh.rotation.set(tiltX, rotY, tiltZ);
        animGroup.add(bMesh);
    }

    for (const [si, sx, sz, sr] of [[1, -0.74, 0.62, 0.12], [2, 0.74, -0.26, 0.10]]) {
        const satMesh = makeMesh(
            `sludge_droplet_${si}`,
            makeSmoothBlob(sr * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.24, scaleZ: 1.05, seed: 33 + si * 19 }),
            matSludge
        );
        satMesh.position.set(sx * L.rPool, L.apronH + 0.010 * S, sz * L.rPool);
        animGroup.add(satMesh);
    }

    let culvertGroup = null;
    if (L.hasDrainAndDebris) {
        const grateX = -0.34 * L.rPool;
        const grateZ = -0.28 * L.rPool;
        const grateFrame = markNamedPart(makeMesh(
            'sewer_drain_grate_frame',
            bakeConvexEdgeHighlight(makeRecessedPanel(L.grateW, L.grateH, L.grateW, 0.052 * S, 0.034 * S, 0.012 * S, { upAxis: '+y' })),
            matIron
        ));
        grateFrame.position.set(grateX, 0.016 * S + L.grateH * 0.5, grateZ);
        grateFrame.rotation.y = 0.24;
        animGroup.add(grateFrame);

        const sumpFloor = makeMesh(
            'sewer_drain_sump_floor',
            makeRoundedBox(L.grateW - 0.095 * S, 0.016 * S, L.grateW - 0.095 * S, 0.004 * S, 1, 2.5),
            matSumpDark
        );
        sumpFloor.position.set(0, -0.004 * S, 0);
        grateFrame.add(sumpFloor);

        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateW - 0.075 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5));
        for (let b = 0; b < 4; b++) {
            const zOff = (-0.36 + (b / 3) * 0.72) * (L.grateW - 0.08 * S);
            const bar = makeMesh(`sewer_grate_bar_${b + 1}`, barGeo, matIron);
            bar.position.set(0, L.grateH * 0.5 - 0.014 * S, zOff);
            grateFrame.add(bar);
        }
        barGeo.dispose();

        const rivetGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.0, scaleX: 1, scaleY: 0.65, scaleZ: 1 });
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const rv = makeMesh(`grate_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matRust);
                rv.position.set(sx * (L.grateW * 0.42), L.grateH * 0.5 + 0.002 * S, sz * (L.grateW * 0.42));
                grateFrame.add(rv);
            }
        }
        rivetGeo.dispose();

        culvertGroup = makeGroup('sewer_culvert_assembly');
        const culvX = 0.46 * L.rPool;
        const culvZ = -0.48 * L.rPool;
        culvertGroup.position.set(culvX, 0.010 * S, culvZ);
        culvertGroup.rotation.y = -0.62;
        animGroup.add(culvertGroup);

        const headwall = markNamedPart(makeMesh(
            'sewer_culvert_headwall',
            bakeConvexEdgeHighlight(makeRoundedBox(L.culvertW, L.culvertH, L.culvertD, 0.028 * S, 2, 2.4, 0.92)),
            matConcrete
        ));
        headwall.position.set(0, L.culvertH * 0.5, 0);
        culvertGroup.add(headwall);

        const pipeProfile = [
            [0, -0.04 * S],
            [L.rPipeOuter, -0.04 * S],
            [L.rPipeOuter, 0.14 * S],
            [L.rPipeOuter * 1.18, 0.145 * S],
            [L.rPipeOuter * 1.18, 0.19 * S],
            [L.rPipeInner, 0.19 * S],
            [L.rPipeInner, 0.06 * S],
            [0, 0.06 * S]
        ];
        const pipeMesh = markNamedPart(makeMesh('sewer_outflow_pipe', makeLatheProfile(pipeProfile, 20), matIron));
        pipeMesh.rotation.x = Math.PI * 0.5;
        pipeMesh.position.set(0, L.culvertH * 0.46, L.culvertD * 0.34);
        culvertGroup.add(pipeMesh);

        const pipeBore = makeMesh(
            'sewer_pipe_dark_bore',
            makeSmoothBlob(L.rPipeInner * 0.96, { wSeg: 10, hSeg: 8, amp: 0, scaleX: 1, scaleY: 1, scaleZ: 0.25 }),
            matSumpDark
        );
        pipeBore.position.set(0, L.culvertH * 0.46, L.culvertD * 0.34 + 0.075 * S);
        culvertGroup.add(pipeBore);

        const pourPts = [
            [0, L.culvertH * 0.34, L.culvertD * 0.34 + 0.08 * S],
            [0, L.culvertH * 0.30, L.culvertD * 0.34 + 0.20 * S],
            [0, L.culvertH * 0.14, L.culvertD * 0.34 + 0.28 * S],
            [0, 0.018 * S, L.culvertD * 0.34 + 0.35 * S]
        ];
        const pourMesh = markNamedPart(makeMesh(
            'sewer_sludge_pour',
            makeTaperedTube(pourPts, [0.056 * S, 0.048 * S, 0.044 * S, 0.066 * S], 14, 12, { profile: 'd_trim', normalHint: [0, 1, 0], aspect: 0.72 }),
            matSludgeSwirl
        ));
        culvertGroup.add(pourMesh);

        const dripGlow = makeMesh(
            'sewer_pour_glow_tip',
            makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15 }),
            matGlow
        );
        dripGlow.position.set(0, 0.032 * S, L.culvertD * 0.34 + 0.34 * S);
        culvertGroup.add(dripGlow);

        const sectorDecalMat = makeCanvasDecal('mat_sewer_sector_stencil', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#262B32';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#E5B23A';
            for (let s = -2; s < 10; s++) {
                ctx2d.beginPath();
                ctx2d.moveTo(s * 64, 0);
                ctx2d.lineTo(s * 64 + 30, 0);
                ctx2d.lineTo(s * 64 - 18, 64);
                ctx2d.lineTo(s * 64 - 48, 64);
                ctx2d.closePath();
                ctx2d.fill();
            }
            ctx2d.fillStyle = '#F2EFE6';
            ctx2d.font = 'bold 112px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('S-04', w * 0.5, h * 0.64, w * 0.82);
        }, { width: 512, height: 256, roughness: 0.62, metalness: 0.08, transparent: false });
        mountSurfaceDecal('culvert_sector_plaque', headwall, sectorDecalMat, [0.22 * S, 0.10 * S], {
            face: '+z',
            offsetUV: [0, 0.082 * S],
            surfaceOffset: 0.005 * S,
            parent: culvertGroup
        });

        const canProfile = [
            [0, -L.canH * 0.5],
            [L.rCan * 0.96, -L.canH * 0.5],
            [L.rCan * 1.04, -L.canH * 0.45],
            [L.rCan * 0.98, -L.canH * 0.38],
            [L.rCan * 0.98, L.canH * 0.38],
            [L.rCan * 1.04, L.canH * 0.45],
            [L.rCan * 0.96, L.canH * 0.5],
            [0, L.canH * 0.5]
        ];
        const canMesh = markNamedPart(makeMesh('sewer_hazard_canister', makeLatheProfile(canProfile, 18), matRust));
        const canTiltZ = 0.62;
        const canLiftY = L.rCan * Math.sin(Math.abs(canTiltZ)) + L.canH * 0.5 * Math.cos(canTiltZ);
        canMesh.position.set(0.54 * L.rPool, 0.018 * S + canLiftY * 0.68, 0.28 * L.rPool);
        canMesh.rotation.set(0.24, -0.52, canTiltZ);
        animGroup.add(canMesh);

        const canLid = makeMesh(
            'sewer_canister_cap',
            makeRoundedBox(L.rCan * 0.72, 0.022 * S, L.rCan * 0.72, 0.008 * S, 1, 2.4),
            matIron
        );
        canLid.position.set(0.015 * S, L.canH * 0.5 + 0.006 * S, 0);
        canMesh.add(canLid);
    }

    addSocket('tile_center', animGroup, [0, L.innerTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('front_entry', animGroup, [0, L.apronH + 0.008 * S, L.rPool * 1.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_impact'] });

    addAutoCollider(animGroup, { name: 'col_sewer_sludge_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (culvertGroup) {
        addAutoCollider(culvertGroup, { name: 'col_sewer_culvert', type: 'box', parentNode: animGroup, layer: 'prop' });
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
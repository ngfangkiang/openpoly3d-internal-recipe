// Asset: mossy_stone_steps | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi mossy stone stairway diorama with stepped ashlar treads, cheek walls, rear root embankment, cloud-puff moss, ferns, and optional stone lantern + cairn.

export const meta = {
    id: 'mossy_stone_steps',
    name: 'Mossy Stone Steps',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['walkable_steps', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['nature', 'stone', 'steps', 'stairs', 'moss', 'forest', 'shrine', 'ruins', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_glade', options: ['emerald_glade', 'autumn_shrine', 'twilight_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stepCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        stepWidth: { type: 'number', group: 'proportion', default: 1.9, min: 1.5, max: 2.4, step: 0.15 },
        hasSideLanternAndCairn: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Glade Steps', values: { colorway: 'emerald_glade', accentColor: '', stepCount: 4, stepWidth: 1.9, hasSideLanternAndCairn: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Trail Steps', values: { colorway: 'emerald_glade', accentColor: '', stepCount: 3, stepWidth: 1.5, hasSideLanternAndCairn: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Shrine Ascent', values: { colorway: 'autumn_shrine', accentColor: '', stepCount: 5, stepWidth: 2.4, hasSideLanternAndCairn: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Ruin', values: { colorway: 'twilight_ruin', accentColor: '#FF9E2C', stepCount: 4, stepWidth: 2.05, hasSideLanternAndCairn: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Narrow Ascent', values: { colorway: 'autumn_shrine', accentColor: '#48E5C2', stepCount: 5, stepWidth: 1.65, hasSideLanternAndCairn: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mossy_stone_lantern', 'ancient_forest_arch', 'weathered_stone_bench', 'mossy_creek_footbridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeFlaredRoof, makeSmoothBlob,
        makeTaperedTube, makeGroundFoliageClump, makeFoliageAlphaTexture, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_glade', 'autumn_shrine', 'twilight_ruin'], 'emerald_glade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stepCount = clampInt(options.stepCount, 3, 5, 4);
    const stepWidth = clamp(options.stepWidth, 1.5, 2.4, 1.9);
    const hasSideLanternAndCairn = options.hasSideLanternAndCairn !== undefined ? Boolean(options.hasSideLanternAndCairn) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stepCount, stepWidth, hasSideLanternAndCairn, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        emerald_glade: {
            stone: '#7C858E',
            stoneDark: '#5B636D',
            soil: '#6A533E',
            moss: '#4F9A46',
            foliage: '#63B34E',
            wood: '#7A5434',
            brass: '#C99B49',
            glow: '#FF9E2C'
        },
        autumn_shrine: {
            stone: '#87817A',
            stoneDark: '#635E58',
            soil: '#735038',
            moss: '#7E8E3B',
            foliage: '#C97236',
            wood: '#6E4527',
            brass: '#D4A24C',
            glow: '#FFB347'
        },
        twilight_ruin: {
            stone: '#6B7482',
            stoneDark: '#4D5563',
            soil: '#524844',
            moss: '#3B7D5C',
            foliage: '#4E9A74',
            wood: '#584438',
            brass: '#B89658',
            glow: '#48E5C2'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_glade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stepRiseRaw = 0.24;
    const stepRunRaw = 0.36;
    const landingDepthRaw = 0.78;
    const cheekWraw = 0.32;
    const totalStairRunRaw = stepCount * stepRunRaw;
    const totalDepthRaw = totalStairRunRaw + landingDepthRaw + 0.62;
    const totalWidthRaw = stepWidth + cheekWraw * 2 + 0.56;

    const L = strictLayout({
        S,
        stepCount,
        plinthW: totalWidthRaw * S,
        plinthH: 0.16 * S,
        plinthD: totalDepthRaw * S,
        stepW: stepWidth * S,
        stepRise: stepRiseRaw * S,
        stepRun: stepRunRaw * S,
        treadThick: 0.085 * S,
        riserInset: 0.032 * S,
        landingD: landingDepthRaw * S,
        cheekW: cheekWraw * S,
        stairFrontZ: (totalDepthRaw * 0.5 - 0.34) * S,
        totalRise: stepCount * stepRiseRaw * S,
        totalRun: totalStairRunRaw * S,
        topLandingY: (0.16 + stepCount * stepRiseRaw) * S,
        topLandingZ: (totalDepthRaw * 0.5 - 0.34 - totalStairRunRaw - landingDepthRaw * 0.5) * S,
        frontApproachZ: (totalDepthRaw * 0.5 - 0.14) * S,
        smoothness: Math.min(2.6, Math.max(2.25, roleProfile.smoothness || 2.4))
    });

    const matStone = makeMat('mat_steps_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_steps_stone_dark', 'secondary_trim', {
        color: pal.stoneDark,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matSoil = makeMat('mat_steps_soil', 'stone_mineral', {
        color: pal.soil,
        roughness: 0.92,
        metalness: 0.0,
        microKind: 'stone'
    });
    const matMoss = makeMat('mat_steps_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.84,
        metalness: 0.02
    });
    const matWood = makeMat('mat_steps_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'bark'
    });
    const matBrass = makeMat('mat_steps_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256,
        seed: 41,
        baseColor: pal.moss,
        tipColor: pal.foliage
    });
    const matFern = makeMat('mat_steps_fern', 'primary_surface', {
        color: '#FFFFFF',
        map: fernTex,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.78,
        metalness: 0.02,
        aoBottom: 0.48
    });
    const matLanternGlow = makeMat('mat_steps_lantern_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_glade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_steps_stone) matByName.mat_steps_stone.color.set(p.stone);
        if (matByName.mat_steps_stone_dark) matByName.mat_steps_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_steps_soil) matByName.mat_steps_soil.color.set(p.soil);
        if (matByName.mat_steps_moss) matByName.mat_steps_moss.color.set(p.moss);
        if (matByName.mat_steps_wood) matByName.mat_steps_wood.color.set(p.wood);
        if (matByName.mat_steps_brass) matByName.mat_steps_brass.color.set(p.brass);
        if (matByName.mat_steps_lantern_glow) {
            matByName.mat_steps_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_steps_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_steps_lantern_glow, g, 1.45);
        }
    });

    // 1. Grounded Earthen Plinth & Turf Lip
    const plinth = markNamedPart(makeMesh(
        'steps_earth_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.065 * S, 2, L.smoothness, 0.96),
        matSoil
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turfCapH = 0.045 * S;
    const turfCap = makeMesh(
        'steps_plinth_turf_lip',
        makeRoundedBox(L.plinthW - 0.08 * S, turfCapH, L.plinthD - 0.08 * S, 0.02 * S, 2, 2.35),
        matMoss
    );
    turfCap.position.set(0, L.plinthH - 0.012 * S, 0);
    animGroup.add(turfCap);

    // 2. Solid Tapered Rear Earth Embankment (anchors upper steps & enriches back_34)
    const bankW = L.stepW + L.cheekW * 2 - 0.06 * S;
    const bankH = Math.max(0.32 * S, L.totalRise - 0.04 * S);
    const bankD = L.landingD + 0.28 * S;
    const bankMesh = markNamedPart(makeMesh(
        'steps_rear_embankment',
        makeRoundedBox(bankW, bankH, bankD, 0.09 * S, 2, 2.35, 0.92),
        matSoil
    ));
    bankMesh.position.set(0, L.plinthH + bankH * 0.5 - 0.02 * S, L.topLandingZ - 0.06 * S);
    animGroup.add(bankMesh);

    // 3. Stepped Chiseled Ashlar Risers & Overhanging Treads
    const baseStepY = L.plinthH;
    for (let i = 0; i < L.stepCount; i++) {
        const stepTopY = baseStepY + (i + 1) * L.stepRise;
        const riserH = Math.max(0.08 * S, L.stepRise - L.treadThick + 0.025 * S);
        const stepCenterZ = L.stairFrontZ - (i + 0.5) * L.stepRun;
        const riserDepth = L.stepRun + (L.stepCount - 1 - i) * L.stepRun * 0.35 + 0.14 * S;
        const riserCenterZ = stepCenterZ - (riserDepth - L.stepRun) * 0.5 + L.riserInset;

        const riser = makeMesh(
            `step_riser_${i + 1}`,
            makeRoundedBox(L.stepW - L.riserInset * 2, riserH, riserDepth, 0.022 * S, 1, 2.5),
            matStoneDark
        );
        riser.position.set(0, baseStepY + i * L.stepRise + riserH * 0.5 - 0.012 * S, riserCenterZ);
        animGroup.add(riser);

        const jitterX = (rand() - 0.5) * 0.026 * S;
        const tiltZ = (rand() - 0.5) * 0.032;
        const tiltX = (rand() - 0.5) * 0.024;
        const treadGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(L.stepW + (i % 2 === 0 ? 0.02 : -0.015) * S, L.treadThick, L.stepRun + 0.055 * S, 0.028 * S, 2, 2.35)
        );
        const tread = markNamedPart(makeMesh(`step_tread_${i + 1}`, treadGeo, matStone));
        tread.position.set(jitterX, stepTopY - L.treadThick * 0.5, stepCenterZ + 0.012 * S);
        tread.rotation.set(tiltX, (rand() - 0.5) * 0.02, tiltZ);
        animGroup.add(tread);
    }

    // 4. Top Landing Flagstone Platform + Carved Circular Stone Seal Decal
    const landingThick = 0.11 * S;
    const landingGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.stepW + 0.08 * S, landingThick, L.landingD, 0.032 * S, 2, 2.4)
    );
    const topLanding = markNamedPart(makeMesh('steps_top_landing', landingGeo, matStone));
    topLanding.position.set(0, L.topLandingY - landingThick * 0.5 + 0.008 * S, L.topLandingZ);
    animGroup.add(topLanding);

    const sealDecalMat = makeCanvasDecal('mat_steps_landing_seal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.stone,
            primaryColor: '#D6D9DE',
            accentColor: pal.moss
        });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.72, metalness: 0.06 });
    const sealDia = Math.min(L.stepW * 0.34, L.landingD * 0.62);
    mountSurfaceDecal('steps_landing_medallion', topLanding, sealDecalMat, [sealDia, sealDia], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // 5. Approach Stepping Stones in Front of Step 1
    const approachStoneSpecs = [
        { x: -0.26 * S, z: L.frontApproachZ + 0.01 * S, w: 0.56 * S, d: 0.24 * S, ry: 0.09 },
        { x: 0.34 * S, z: L.frontApproachZ - 0.02 * S, w: 0.46 * S, d: 0.22 * S, ry: -0.12 }
    ];
    approachStoneSpecs.forEach((st, idx) => {
        const flag = makeMesh(
            `approach_flagstone_${idx + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(st.w, 0.055 * S, st.d, 0.018 * S, 2, 2.3)),
            matStone
        );
        flag.position.set(st.x, L.plinthH + 0.02 * S, st.z);
        flag.rotation.y = st.ry;
        animGroup.add(flag);
    });

    // 6. Stepped Stone Cheek Walls (Left +X & Right -X)
    const cheekHalfX = L.stepW * 0.5 + L.cheekW * 0.5 + 0.025 * S;
    const cheekTiers = Math.max(3, Math.min(4, L.stepCount));
    const cheekSpanD = L.totalRun + L.landingD;
    const cheekSegD = cheekSpanD / cheekTiers;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        for (let t = 0; t < cheekTiers; t++) {
            const frac = (t + 1) / cheekTiers;
            const segH = L.totalRise * (0.34 + 0.72 * frac) + 0.08 * S;
            const segZ = L.stairFrontZ - (t + 0.5) * cheekSegD;
            const segW = L.cheekW - (t % 2) * 0.016 * S;
            const blk = markNamedPart(makeMesh(
                `cheek_wall_${sideTag}_${t + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(segW, segH, cheekSegD - 0.02 * S, 0.032 * S, 2, 2.4, 0.94)),
                t % 2 === 0 ? matStoneDark : matStone
            ));
            blk.position.set(sgn * cheekHalfX, baseStepY + segH * 0.5 - 0.02 * S, segZ);
            blk.rotation.z = sgn * ((rand() - 0.5) * 0.025);
            animGroup.add(blk);

            const cap = makeMesh(
                `cheek_cap_${sideTag}_${t + 1}`,
                makeRoundedBox(segW + 0.04 * S, 0.065 * S, cheekSegD - 0.03 * S, 0.02 * S, 2, 2.4),
                matStone
            );
            cap.position.set(sgn * cheekHalfX, baseStepY + segH + 0.008 * S, segZ);
            animGroup.add(cap);
        }
    }

    // 7. Back-3/4 Retaining Boulders & Gnarled Roots
    const rearZ = L.topLandingZ - L.landingD * 0.5 - 0.10 * S;
    const rearBoulders = [
        { x: -L.stepW * 0.34, y: L.plinthH + 0.24 * S, z: rearZ, r: 0.30 * S, sx: 1.25, sy: 0.85, sz: 1.05, seed: 11 },
        { x: 0.08 * S, y: L.plinthH + 0.30 * S, z: rearZ - 0.04 * S, r: 0.34 * S, sx: 1.35, sy: 0.92, sz: 0.95, seed: 23 },
        { x: L.stepW * 0.38, y: L.plinthH + 0.20 * S, z: rearZ + 0.02 * S, r: 0.26 * S, sx: 1.15, sy: 0.82, sz: 1.1, seed: 37 }
    ];
    rearBoulders.forEach((b, idx) => {
        const boulder = makeMesh(
            `rear_retaining_boulder_${idx + 1}`,
            makeSmoothBlob(b.r, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: b.seed }),
            idx === 1 ? matStone : matStoneDark
        );
        boulder.position.set(b.x, b.y, b.z);
        animGroup.add(boulder);
    });

    const rootPaths = [
        [
            [-L.stepW * 0.42, L.topLandingY - 0.18 * S, rearZ + 0.16 * S],
            [-L.stepW * 0.48, L.plinthH + bankH * 0.42, rearZ - 0.05 * S],
            [-L.stepW * 0.36, L.plinthH + 0.05 * S, rearZ - 0.12 * S]
        ],
        [
            [L.stepW * 0.34, L.topLandingY - 0.24 * S, rearZ + 0.14 * S],
            [L.stepW * 0.46, L.plinthH + bankH * 0.34, rearZ - 0.04 * S],
            [L.stepW * 0.52, L.plinthH + 0.04 * S, rearZ + 0.04 * S]
        ]
    ];
    rootPaths.forEach((pts, idx) => {
        const rootMesh = makeMesh(
            `embankment_root_${idx + 1}`,
            makeTaperedTube(pts, [0.068 * S, 0.046 * S, 0.024 * S], 10, 7),
            matWood
        );
        animGroup.add(rootMesh);
    });

    // 8. Plump Cloud-Puff Moss Cushions Hugging Step Corners & Cheek Walls
    const mossSpots = [
        { x: L.stepW * 0.44, y: baseStepY + L.stepRise + 0.015 * S, z: L.stairFrontZ - L.stepRun * 0.55, r: 0.15 * S, sx: 1.35, sy: 0.48, sz: 1.15, seed: 51 },
        { x: -L.stepW * 0.42, y: baseStepY + L.stepRise * 2 + 0.015 * S, z: L.stairFrontZ - L.stepRun * 1.52, r: 0.16 * S, sx: 1.4, sy: 0.46, sz: 1.1, seed: 57 },
        { x: L.stepW * 0.40, y: baseStepY + L.stepRise * Math.min(3, L.stepCount) + 0.015 * S, z: L.stairFrontZ - L.stepRun * (Math.min(3, L.stepCount) - 0.45), r: 0.14 * S, sx: 1.25, sy: 0.45, sz: 1.2, seed: 63 },
        { x: -L.stepW * 0.38, y: L.topLandingY + 0.018 * S, z: L.topLandingZ + L.landingD * 0.26, r: 0.17 * S, sx: 1.38, sy: 0.44, sz: 1.15, seed: 71 },
        { x: L.stepW * 0.36, y: L.topLandingY + 0.016 * S, z: L.topLandingZ - L.landingD * 0.24, r: 0.18 * S, sx: 1.45, sy: 0.46, sz: 1.2, seed: 79 },
        { x: cheekHalfX, y: baseStepY + L.totalRise * 0.62 + 0.09 * S, z: L.stairFrontZ - cheekSpanD * 0.42, r: 0.15 * S, sx: 1.15, sy: 0.45, sz: 1.4, seed: 83 },
        { x: -cheekHalfX, y: baseStepY + L.totalRise * 0.45 + 0.09 * S, z: L.stairFrontZ - cheekSpanD * 0.24, r: 0.14 * S, sx: 1.1, sy: 0.44, sz: 1.35, seed: 89 },
        { x: 0.06 * S, y: L.plinthH + 0.44 * S, z: rearZ - 0.02 * S, r: 0.19 * S, sx: 1.5, sy: 0.52, sz: 1.1, seed: 97 }
    ];
    mossSpots.forEach((m, idx) => {
        const mossBlob = makeMesh(
            `moss_cushion_${idx + 1}`,
            makeSmoothBlob(m.r, { wSeg: 9, hSeg: 7, amp: 0.12, scaleX: m.sx, scaleY: m.sy, scaleZ: m.sz, seed: m.seed }),
            matMoss
        );
        mossBlob.position.set(m.x, m.y, m.z);
        animGroup.add(mossBlob);
    });

    // 9. Grounded Understory Fern Clumps (strictly clamped inside plinth footprint)
    const maxPlinthX = L.plinthW * 0.5 - 0.22 * S;
    const maxPlinthZ = L.plinthD * 0.5 - 0.22 * S;
    const fernSpots = [
        [Math.min(maxPlinthX, cheekHalfX + 0.16 * S), L.plinthH - 0.01 * S, Math.min(maxPlinthZ, L.stairFrontZ - 0.06 * S), 0.24 * S],
        [-Math.min(maxPlinthX, cheekHalfX + 0.16 * S), L.plinthH - 0.01 * S, Math.min(maxPlinthZ, L.stairFrontZ - 0.28 * S), 0.22 * S],
        [Math.min(maxPlinthX, cheekHalfX + 0.14 * S), L.plinthH - 0.01 * S, Math.max(-maxPlinthZ, rearZ + 0.08 * S), 0.26 * S],
        [-Math.min(maxPlinthX, cheekHalfX + 0.14 * S), L.plinthH - 0.01 * S, Math.max(-maxPlinthZ, rearZ + 0.06 * S), 0.24 * S]
    ];
    fernSpots.forEach(([fx, fy, fz, fh], idx) => {
        const clump = makeGroundFoliageClump(`steps_fern_clump_${idx + 1}`, matFern, {
            blades: 6,
            width: fh * 0.92,
            height: fh,
            tiltDeg: 32
        });
        clump.position.set(fx, fy, fz);
        clump.rotation.y = idx * 1.15;
        animGroup.add(clump);
    });

    // 10. Hero Asymmetry (Structure Knob): Left Toro Stone Lantern + Right Cairn & Trail Post
    if (hasSideLanternAndCairn) {
        const lanternX = cheekHalfX;
        const lanternZ = L.topLandingZ + 0.04 * S;
        const lanternBaseY = baseStepY + L.totalRise * 1.06 + 0.09 * S;

        const lanternPedestal = makeMesh(
            'lantern_pedestal',
            makeRoundedBox(0.32 * S, 0.08 * S, 0.32 * S, 0.02 * S, 2, 2.4),
            matStoneDark
        );
        lanternPedestal.position.set(lanternX, lanternBaseY + 0.03 * S, lanternZ);
        animGroup.add(lanternPedestal);

        const shaftProfile = [
            [0, 0],
            [0.11 * S, 0],
            [0.095 * S, 0.05 * S],
            [0.068 * S, 0.14 * S],
            [0.072 * S, 0.24 * S],
            [0.125 * S, 0.29 * S],
            [0.135 * S, 0.33 * S],
            [0, 0.33 * S]
        ];
        const lanternShaft = markNamedPart(makeMesh(
            'stone_lantern_shaft',
            makeLatheProfile(shaftProfile, 12),
            matStone
        ));
        lanternShaft.position.set(lanternX, lanternBaseY + 0.06 * S, lanternZ);
        animGroup.add(lanternShaft);

        const fireboxY = lanternBaseY + 0.48 * S;
        const lanternCore = markNamedPart(makeMesh(
            'stone_lantern_core',
            makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.02 * S, 1, 2.5),
            matLanternGlow,
            false
        ));
        lanternCore.position.set(lanternX, fireboxY, lanternZ);
        animGroup.add(lanternCore);

        const postGeo = makeRoundedBox(0.036 * S, 0.20 * S, 0.036 * S, 0.008 * S, 1, 2.5);
        for (const px of [-0.075 * S, 0.075 * S]) {
            for (const pz of [-0.075 * S, 0.075 * S]) {
                const post = makeMesh(`lantern_post_${px > 0 ? 'l' : 'r'}_${pz > 0 ? 'f' : 'b'}`, postGeo, matStoneDark);
                post.position.set(lanternX + px, fireboxY, lanternZ + pz);
                animGroup.add(post);
            }
        }
        postGeo.dispose();

        const lanternRoof = markNamedPart(makeMesh(
            'stone_lantern_roof',
            makeFlaredRoof(0.40 * S, 0.16 * S, 0.40 * S, 0.045 * S, 0.03 * S, { ridgeAxis: 'x' }),
            matStone
        ));
        lanternRoof.position.set(lanternX, fireboxY + 0.095 * S, lanternZ);
        animGroup.add(lanternRoof);

        const finialProfile = [
            [0, 0],
            [0.048 * S, 0],
            [0.036 * S, 0.035 * S],
            [0.052 * S, 0.068 * S],
            [0.018 * S, 0.105 * S],
            [0, 0.12 * S]
        ];
        const lanternFinial = makeMesh('stone_lantern_finial', makeLatheProfile(finialProfile, 10), matBrass);
        lanternFinial.position.set(lanternX, fireboxY + 0.24 * S, lanternZ);
        animGroup.add(lanternFinial);

        const lanternMoss = makeMesh(
            'stone_lantern_moss_cap',
            makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.35, scaleY: 0.45, scaleZ: 1.1, seed: 109 }),
            matMoss
        );
        lanternMoss.position.set(lanternX - 0.07 * S, fireboxY + 0.18 * S, lanternZ + 0.06 * S);
        animGroup.add(lanternMoss);

        // Right Flank Asymmetric Counter-Accent: 3-Tier River Stone Cairn + Cedar Trail Post
        const cairnX = -cheekHalfX;
        const cairnZ = L.stairFrontZ - cheekSegD * 0.5;
        const cairnBaseY = baseStepY + L.totalRise * 0.34 + 0.08 * S + (L.totalRise * 0.72) / cheekTiers;
        const cairnTiers = [
            { r: 0.115 * S, yOff: 0.045 * S, sx: 1.25, sy: 0.56, sz: 1.15, seed: 121 },
            { r: 0.085 * S, yOff: 0.135 * S, sx: 1.18, sy: 0.58, sz: 1.12, seed: 127 },
            { r: 0.058 * S, yOff: 0.205 * S, sx: 1.12, sy: 0.62, sz: 1.05, seed: 131 }
        ];
        cairnTiers.forEach((ct, idx) => {
            const stone = makeMesh(
                `cairn_stone_${idx + 1}`,
                makeSmoothBlob(ct.r, { wSeg: 9, hSeg: 7, amp: 0.1, scaleX: ct.sx, scaleY: ct.sy, scaleZ: ct.sz, seed: ct.seed }),
                idx === 1 ? matStone : matStoneDark
            );
            stone.position.set(cairnX + (idx - 1) * 0.008 * S, cairnBaseY + ct.yOff, cairnZ);
            animGroup.add(stone);
        });

        const postX = -Math.min(maxPlinthX, cheekHalfX + 0.10 * S);
        const postZ = Math.min(maxPlinthZ, L.stairFrontZ + 0.06 * S);
        const trailPost = markNamedPart(makeMesh(
            'cedar_trail_post',
            makeRoundedBox(0.11 * S, 0.54 * S, 0.11 * S, 0.025 * S, 2, 2.4, 0.92),
            matWood
        ));
        trailPost.position.set(postX, L.plinthH + 0.24 * S, postZ);
        trailPost.rotation.set(0.05, 0.18, -0.07);
        animGroup.add(trailPost);

        const postRing = makeMesh(
            'trail_post_brass_band',
            makeRoundedBox(0.125 * S, 0.05 * S, 0.125 * S, 0.014 * S, 1, 2.5),
            matBrass
        );
        postRing.position.set(postX - 0.012 * S, L.plinthH + 0.40 * S, postZ + 0.008 * S);
        postRing.rotation.set(0.05, 0.18, -0.07);
        animGroup.add(postRing);
    }

    // 11. Standard Sockets & Analytical Colliders (including OBB sloped stair ramp)
    addSocket('front_entry', animGroup, [0, L.plinthH, L.frontApproachZ], [0, 0, 0], {
        accepts: ['character_npc', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, L.topLandingY, L.topLandingZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_steps_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
        layer: 'terrain'
    });

    const slopeRad = Math.atan2(L.totalRise, L.totalRun);
    const rampLen = Math.hypot(L.totalRun, L.totalRise);
    addCollider({
        name: 'col_steps_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH + L.totalRise * 0.5 - 0.06 * S, L.stairFrontZ - L.totalRun * 0.5],
        rot: [slopeRad, 0, 0],
        halfExtents: [(L.stepW + L.cheekW * 2) * 0.5, 0.12 * S, rampLen * 0.5],
        layer: 'architecture'
    });

    addCollider({
        name: 'col_steps_landing',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH + L.totalRise * 0.5, L.topLandingZ],
        halfExtents: [(L.stepW + L.cheekW * 2) * 0.5, L.totalRise * 0.5, L.landingD * 0.5],
        layer: 'architecture'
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
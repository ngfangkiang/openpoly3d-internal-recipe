// Asset: wooden_boardwalk_bench | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Coastal weathered timber boardwalk bench with forged marine iron hardware, brass plaque, and optional pier lantern post.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'wooden_boardwalk_bench',
    name: 'Wooden Boardwalk Bench',
    pack: 'fishing_cozy',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'boardwalk_fixture', 'surface_placement', 'ambient_lantern'],
    sceneTags: ['bench', 'boardwalk', 'wooden', 'coastal', 'pier', 'fishing', 'seating', 'outdoor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'driftwood_brass', options: ['driftwood_brass', 'cedar_harbor', 'sunbleached_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        benchWidth: { type: 'number', group: 'proportion', default: 1.56, min: 1.20, max: 1.92, step: 0.12 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Harbor Driftwood Bench',
            values: { colorway: 'driftwood_brass', accentColor: '', benchWidth: 1.56, hasBackrest: true, hasLanternPost: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Backless Pier Bench',
            values: { colorway: 'sunbleached_pine', accentColor: '', benchWidth: 1.20, hasBackrest: false, hasLanternPost: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Promenade Bench',
            values: { colorway: 'cedar_harbor', accentColor: '', benchWidth: 1.92, hasBackrest: true, hasLanternPost: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Harbor Lantern',
            values: { colorway: 'driftwood_brass', accentColor: '#FF9E2C', benchWidth: 1.68, hasBackrest: true, hasLanternPost: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Boardwalk Bench',
            values: { colorway: 'cedar_harbor', accentColor: '#00E5FF', benchWidth: 1.44, hasBackrest: true, hasLanternPost: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['coastal_pier_lantern', 'wooden_tackle_crate', 'boardwalk_life_ring_post', 'weathered_dock_bollard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['driftwood_brass', 'cedar_harbor', 'sunbleached_pine'], 'driftwood_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const benchWidth = clamp(options.benchWidth, 1.20, 1.92, 1.56);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, benchWidth, hasBackrest, hasLanternPost, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        driftwood_brass: {
            plank: '#9C7B5B',
            timber: '#6B4E35',
            iron: '#343C46',
            brass: '#D4A24C',
            rope: '#C9B182',
            glass: '#A8DCFA',
            glow: '#FF9E2C',
            plaqueBg: '#3D2B1A',
            plaqueInk: '#F4D28A'
        },
        cedar_harbor: {
            plank: '#9B5B38',
            timber: '#643720',
            iron: '#2E343E',
            brass: '#DCA84E',
            rope: '#D2BC8E',
            glass: '#9BD5F5',
            glow: '#FFB142',
            plaqueBg: '#3B2314',
            plaqueInk: '#FFE09E'
        },
        sunbleached_pine: {
            plank: '#C8B294',
            timber: '#8A735A',
            iron: '#3E4854',
            brass: '#C89B4C',
            rope: '#DDD0B4',
            glass: '#BCE6FF',
            glow: '#FFE082',
            plaqueBg: '#463A2E',
            plaqueInk: '#FFF0C4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.driftwood_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        benchW: benchWidth * S,
        seatD: 0.50 * S,
        seatY: 0.45 * S,
        plankThick: 0.040 * S,
        plankGap: 0.014 * S,
        footH: 0.068 * S,
        footW: 0.095 * S,
        footD: 0.56 * S,
        legW: 0.072 * S,
        legD: 0.078 * S,
        bolsterH: 0.068 * S,
        frameInsetX: 0.14 * S,
        apronH: 0.065 * S,
        backH: 0.48 * S,
        backTiltRad: -0.21,
        armH: 0.21 * S,
        armW: 0.082 * S,
        armD: 0.50 * S,
        rBolt: 0.011 * S,
        rPostBase: 0.082 * S,
        rPostTop: 0.068 * S,
        postH: 1.56 * S,
        postOffsetX: benchWidth * 0.5 * S + 0.125 * S,
        postZ: -0.11 * S,
        rLantern: 0.086 * S,
        lanternH: 0.23 * S,
        smooth: roleProfile.smoothness || 2.35,
        hasCenterSupport: benchWidth >= 1.68,
        hasBackrest,
        hasLanternPost
    });

    const matPlank = makeMat('mat_bench_plank', 'wood_natural', {
        color: pal.plank,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matTimber = makeMat('mat_bench_timber', 'wood_natural', {
        color: pal.timber,
        roughness: 0.80,
        metalness: 0.02,
        microKind: 'bark',
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRope = makeMat('mat_bench_rope', 'cloth_accent', {
        color: pal.rope,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_bench_plaque', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.plaqueInk;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        for (const cx of [44, w - 44]) {
            for (const cy of [44, h - 44]) {
                ctx.beginPath();
                ctx.arc(cx, cy, 7, 0, Math.PI * 2);
                ctx.fillStyle = pal.plaqueInk;
                ctx.fill();
            }
        }

        ctx.fillStyle = pal.plaqueInk;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 44px Georgia, serif';
        ctx.fillText('HARBOR WALK', w * 0.5, h * 0.40, w - 120);
        ctx.font = '600 26px Georgia, serif';
        ctx.fillText('PIER 04 · EST. 1928', w * 0.5, h * 0.68, w - 140);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.driftwood_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_plank) matByName.mat_bench_plank.color.set(p.plank);
        if (matByName.mat_bench_timber) matByName.mat_bench_timber.color.set(p.timber);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_rope) matByName.mat_bench_rope.color.set(p.rope);
        if (matByName.mat_bench_glass) matByName.mat_bench_glass.color.set(p.glass);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.25);
            setNightEmissive(matByName.mat_bench_glow, g, 1.65);
        }
    });

    const benchGroup = markNamedPart(makeGroup('bench_assembly'));
    animGroup.add(benchGroup);

    const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
    const hexBoltGeo = new THREE.CylinderGeometry(L.rBolt * 1.15, L.rBolt * 1.15, 0.012 * S, 6);
    const legClearH = L.seatY - L.plankThick - L.bolsterH - L.footH + 0.036 * S;
    const bolsterY = L.seatY - L.plankThick - L.bolsterH * 0.5 + 0.008 * S;
    const frameXs = L.hasCenterSupport
        ? [-L.benchW * 0.5 + L.frameInsetX, 0, L.benchW * 0.5 - L.frameInsetX]
        : [-L.benchW * 0.5 + L.frameInsetX, L.benchW * 0.5 - L.frameInsetX];

    const footGeo = makeRoundedBox(L.footW, L.footH, L.footD, 0.014 * S, 2, L.smooth);
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW + 0.014 * S, L.footH * 0.58, 0.075 * S, 0.008 * S, 2, 2.5));
    const legGeo = makeRoundedBox(L.legW, legClearH, L.legD, 0.012 * S, 2, L.smooth, 0.94);
    const bolsterGeo = makeRoundedBox(L.footW * 0.94, L.bolsterH, L.seatD + 0.02 * S, 0.012 * S, 2, L.smooth);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW + 0.016 * S, 0.044 * S, 0.088 * S, 0.006 * S, 2, 2.5));

    const legFrontZ = L.seatD * 0.34;
    const legRearZ = -L.seatD * 0.34;
    const legCenterY = L.footH + legClearH * 0.5 - 0.018 * S;

    for (let i = 0; i < frameXs.length; i++) {
        const fx = frameXs[i];
        const tag = frameXs.length === 3 ? (i === 0 ? 'r' : i === 1 ? 'c' : 'l') : (i === 0 ? 'r' : 'l');

        const foot = markNamedPart(makeMesh(`bench_foot_${tag}`, footGeo, matTimber));
        foot.position.set(fx, L.footH * 0.5, 0);
        benchGroup.add(foot);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const shoe = makeMesh(`bench_foot_shoe_${tag}_${zTag}`, shoeGeo, matIron);
            shoe.position.set(fx, L.footH * 0.29, sz * (L.footD * 0.5 - 0.032 * S));
            benchGroup.add(shoe);

            const anchorBolt = makeMesh(`bench_foot_bolt_${tag}_${zTag}`, hexBoltGeo, matBrass);
            anchorBolt.position.set(fx, L.footH * 0.62, sz * (L.footD * 0.5 - 0.032 * S));
            benchGroup.add(anchorBolt);
        }

        const legF = markNamedPart(makeMesh(`bench_leg_${tag}_f`, legGeo, matTimber));
        legF.position.set(fx, legCenterY, legFrontZ);
        legF.rotation.x = 0.06;
        const legB = markNamedPart(makeMesh(`bench_leg_${tag}_b`, legGeo, matTimber));
        legB.position.set(fx, legCenterY, legRearZ);
        legB.rotation.x = -0.06;

        const bolster = markNamedPart(makeMesh(`bench_bolster_${tag}`, bolsterGeo, matTimber));
        bolster.position.set(fx, bolsterY, 0);

        const brkF = makeMesh(`bench_bracket_${tag}_f`, bracketGeo, matIron);
        brkF.position.set(fx, bolsterY - L.bolsterH * 0.35, legFrontZ);
        const brkB = makeMesh(`bench_bracket_${tag}_b`, bracketGeo, matIron);
        brkB.position.set(fx, bolsterY - L.bolsterH * 0.35, legRearZ);
        benchGroup.add(legF, legB, bolster, brkF, brkB);

        makeStrutBetween(
            `bench_brace_${tag}_a`,
            [fx, L.footH + 0.05 * S, legFrontZ],
            [fx, bolsterY - 0.02 * S, legRearZ],
            0.015 * S,
            matIron,
            { parent: benchGroup, embed: 0.018 * S }
        );
        makeStrutBetween(
            `bench_brace_${tag}_b`,
            [fx, L.footH + 0.05 * S, legRearZ],
            [fx, bolsterY - 0.02 * S, legFrontZ],
            0.015 * S,
            matIron,
            { parent: benchGroup, embed: 0.018 * S }
        );
    }
    footGeo.dispose(); shoeGeo.dispose(); legGeo.dispose(); bolsterGeo.dispose(); bracketGeo.dispose();

    const stretcherSpan = L.benchW - L.frameInsetX * 2 + 0.04 * S;
    const stretcherY = L.footH + 0.11 * S;
    const stretcherMain = markNamedPart(makeMesh(
        'bench_stretcher_main',
        makeRoundedBox(stretcherSpan, 0.052 * S, 0.068 * S, 0.010 * S, 2, L.smooth),
        matTimber
    ));
    stretcherMain.position.set(0, stretcherY, 0);
    benchGroup.add(stretcherMain);

    const apronFront = markNamedPart(makeMesh(
        'bench_apron_front',
        makeRoundedBox(stretcherSpan, L.apronH, 0.036 * S, 0.008 * S, 2, L.smooth),
        matTimber
    ));
    apronFront.position.set(0, bolsterY - 0.014 * S, legFrontZ - 0.048 * S);
    const apronRear = makeMesh(
        'bench_apron_rear',
        makeRoundedBox(stretcherSpan, L.apronH, 0.036 * S, 0.008 * S, 2, L.smooth),
        matTimber
    );
    apronRear.position.set(0, bolsterY - 0.014 * S, legRearZ + 0.048 * S);
    benchGroup.add(apronFront, apronRear);

    const seatPlankCount = 4;
    const seatPlankD = (L.seatD - L.plankGap * (seatPlankCount - 1)) / seatPlankCount;
    const seatPlankGeo = makeRoundedBox(L.benchW, L.plankThick, seatPlankD, 0.012 * S, 2, L.smooth);
    const seatPlankY = L.seatY - L.plankThick * 0.5;

    for (let i = 0; i < seatPlankCount; i++) {
        const pz = -L.seatD * 0.5 + seatPlankD * 0.5 + i * (seatPlankD + L.plankGap);
        const plank = markNamedPart(makeMesh(`bench_seat_plank_${i + 1}`, seatPlankGeo, matPlank));
        const tilt = i === seatPlankCount - 1 ? 0.065 : (rand() - 0.5) * 0.022;
        plank.position.set(0, seatPlankY - (i === seatPlankCount - 1 ? 0.004 * S : 0), pz);
        plank.rotation.set(tilt, (rand() - 0.5) * 0.006, (rand() - 0.5) * 0.008);
        benchGroup.add(plank);

        for (let fi = 0; fi < frameXs.length; fi++) {
            const bolt = makeMesh(`bench_seat_bolt_${i + 1}_${fi + 1}`, boltGeo, matBrass);
            bolt.scale.set(1.0, 0.58, 1.0);
            bolt.position.set(frameXs[fi], L.seatY + 0.002 * S - (i === seatPlankCount - 1 ? 0.004 * S : 0), pz);
            benchGroup.add(bolt);
        }
    }
    seatPlankGeo.dispose();

    const plaqueW = 0.28 * S;
    const plaqueH = 0.105 * S;
    const plaqueD = 0.014 * S;

    if (L.hasBackrest) {
        const backrestGroup = markNamedPart(makeGroup('bench_backrest_group'));
        backrestGroup.position.set(0, L.seatY - 0.02 * S, -L.seatD * 0.44);
        backrestGroup.rotation.x = L.backTiltRad;
        benchGroup.add(backrestGroup);

        const stanchionH = L.backH + 0.14 * S;
        const stanchionGeo = makeRoundedBox(0.066 * S, stanchionH, 0.062 * S, 0.011 * S, 2, L.smooth);
        const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.backH * 0.86, 0.014 * S, 0.004 * S, 1, 2.5));

        for (let fi = 0; fi < frameXs.length; fi++) {
            const fx = frameXs[fi];
            const tag = frameXs.length === 3 ? (fi === 0 ? 'r' : fi === 1 ? 'c' : 'l') : (fi === 0 ? 'r' : 'l');
            const post = markNamedPart(makeMesh(`bench_back_stanchion_${tag}`, stanchionGeo, matTimber));
            post.position.set(fx, L.backH * 0.5 - 0.04 * S, -0.022 * S);
            const strap = makeMesh(`bench_back_strap_${tag}`, rearStrapGeo, matIron);
            strap.position.set(fx, L.backH * 0.52, -0.056 * S);
            backrestGroup.add(post, strap);
        }
        stanchionGeo.dispose(); rearStrapGeo.dispose();

        const backPlankCount = 3;
        const backPlankH = 0.112 * S;
        const backPlankGap = 0.028 * S;
        const backPlankGeo = makeRoundedBox(L.benchW, backPlankH, L.plankThick * 0.90, 0.011 * S, 2, L.smooth);
        const backStartY = 0.11 * S;
        let topBackY = backStartY;

        for (let i = 0; i < backPlankCount; i++) {
            const py = backStartY + i * (backPlankH + backPlankGap);
            topBackY = py;
            const bPlank = markNamedPart(makeMesh(`bench_back_plank_${i + 1}`, backPlankGeo, matPlank));
            bPlank.position.set(0, py, 0.018 * S);
            bPlank.rotation.set((rand() - 0.5) * 0.015, 0, (rand() - 0.5) * 0.008);
            backrestGroup.add(bPlank);

            for (let fi = 0; fi < frameXs.length; fi++) {
                const fBolt = makeMesh(`bench_back_bolt_f_${i + 1}_${fi + 1}`, boltGeo, matBrass);
                fBolt.scale.set(1.0, 1.0, 0.58);
                fBolt.position.set(frameXs[fi], py, 0.018 * S + L.plankThick * 0.45 + 0.002 * S);
                const rBoltMesh = makeMesh(`bench_back_bolt_r_${i + 1}_${fi + 1}`, hexBoltGeo, matBrass);
                rBoltMesh.rotation.x = Math.PI * 0.5;
                rBoltMesh.position.set(frameXs[fi], py, -0.064 * S);
                backrestGroup.add(fBolt, rBoltMesh);
            }
        }
        backPlankGeo.dispose();

        const plaqueFrame = markNamedPart(makeMesh(
            'bench_memorial_plaque_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.005 * S, 2, 2.5)),
            matBrass
        ));
        plaqueFrame.position.set(0, topBackY, 0.018 * S + L.plankThick * 0.45 + plaqueD * 0.5 - 0.002 * S);
        backrestGroup.add(plaqueFrame);
        mountSurfaceDecal('bench_plaque_decal', plaqueFrame, matPlaque, [plaqueW * 0.88, plaqueH * 0.82], {
            face: '+z',
            surfaceOffset: 0.0045,
            parent: backrestGroup
        });

        const armPostGeo = makeRoundedBox(0.056 * S, L.armH, 0.058 * S, 0.010 * S, 2, L.smooth);
        const armCapGeo = makeRoundedBox(L.armW, 0.044 * S, L.armD, 0.014 * S, 2, L.smooth);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ax = sgn * (L.benchW * 0.5 - L.frameInsetX);
            const armPost = markNamedPart(makeMesh(`bench_arm_post_${tag}`, armPostGeo, matTimber));
            armPost.position.set(ax, L.seatY + L.armH * 0.5 - 0.025 * S, legFrontZ);
            const armCap = markNamedPart(makeMesh(`bench_armrest_${tag}`, armCapGeo, matPlank));
            armCap.position.set(ax, L.seatY + L.armH - 0.012 * S, 0.01 * S);
            armCap.rotation.x = 0.025;
            const armBolt = makeMesh(`bench_arm_bolt_${tag}`, boltGeo, matBrass);
            armBolt.scale.set(1.0, 0.55, 1.0);
            armBolt.position.set(ax, L.seatY + L.armH + 0.012 * S, legFrontZ);
            benchGroup.add(armPost, armCap, armBolt);
        }
        armPostGeo.dispose(); armCapGeo.dispose();
    } else {
        const plaqueFrame = markNamedPart(makeMesh(
            'bench_memorial_plaque_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(plaqueW * 0.84, L.apronH * 0.82, plaqueD, 0.004 * S, 2, 2.5)),
            matBrass
        ));
        plaqueFrame.position.set(0, bolsterY - 0.014 * S, legFrontZ - 0.048 * S + 0.018 * S + plaqueD * 0.5 - 0.002 * S);
        benchGroup.add(plaqueFrame);
        mountSurfaceDecal('bench_plaque_decal', plaqueFrame, matPlaque, [plaqueW * 0.74, L.apronH * 0.68], {
            face: '+z',
            surfaceOffset: 0.0045,
            parent: benchGroup
        });
    }

    let postGroup = null;
    if (L.hasLanternPost) {
        postGroup = markNamedPart(makeGroup('boardwalk_lantern_post_group'));
        postGroup.position.set(L.postOffsetX, 0, L.postZ);
        animGroup.add(postGroup);

        const pilingGeo = makeLatheProfile([
            [0, 0],
            [L.rPostBase * 1.06, 0],
            [L.rPostBase, 0.14 * S],
            [L.rPostTop * 1.02, L.postH * 0.72],
            [L.rPostTop, L.postH - 0.04 * S],
            [L.rPostTop * 0.82, L.postH],
            [0, L.postH]
        ], 12);
        const piling = markNamedPart(makeMesh('pier_piling_post', pilingGeo, matTimber));
        postGroup.add(piling);
        pilingGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, L.postH - 0.03 * S],
            [L.rPostTop * 1.14, L.postH - 0.03 * S],
            [L.rPostTop * 1.16, L.postH + 0.012 * S],
            [L.rPostTop * 0.78, L.postH + 0.046 * S],
            [0.022 * S, L.postH + 0.072 * S],
            [0, L.postH + 0.082 * S]
        ], 12);
        const pilingCap = makeMesh('pier_piling_cap', capGeo, matBrass);
        postGroup.add(pilingCap);
        capGeo.dispose();

        const baseCollarGeo = makeLatheProfile([
            [0, 0],
            [L.rPostBase * 1.24, 0],
            [L.rPostBase * 1.20, 0.055 * S],
            [L.rPostBase * 1.02, 0.085 * S],
            [0, 0.085 * S]
        ], 12);
        const baseCollar = makeMesh('pier_piling_base_collar', baseCollarGeo, matIron);
        postGroup.add(baseCollar);
        baseCollarGeo.dispose();

        const ropeGeo = wrapRibbonOnSurface(
            (y) => L.rPostBase - (y / L.postH) * (L.rPostBase - L.rPostTop) + 0.004 * S,
            L.postH * 0.44,
            L.postH * 0.60,
            { turns: 3.5, samples: 48, thickness: 0.015 * S, width: 0.020 * S, embed: 0.003 * S, profile: 'round' }
        );
        const ropeCoil = markNamedPart(makeMesh('pier_mooring_rope', ropeGeo, matRope));
        postGroup.add(ropeCoil);
        ropeGeo.dispose();

        const leftFrameX = L.benchW * 0.5 - L.frameInsetX;
        makeStrutBetween(
            'pier_tie_strap_low',
            [leftFrameX, L.footH * 0.5, L.postZ],
            [L.postOffsetX, L.footH * 0.5, L.postZ],
            0.018 * S,
            matIron,
            { parent: animGroup, embed: 0.02 * S }
        );
        makeStrutBetween(
            'pier_tie_strap_mid',
            [leftFrameX, bolsterY, L.postZ],
            [L.postOffsetX, bolsterY, L.postZ],
            0.018 * S,
            matIron,
            { parent: animGroup, embed: 0.02 * S }
        );

        const armBaseY = L.postH - 0.14 * S;
        const armTipZ = 0.28 * S;
        const armTipY = L.postH - 0.06 * S;
        const armGeo = makeTaperedTube([
            [0, armBaseY, 0],
            [0, armBaseY + 0.06 * S, 0.10 * S],
            [0, armTipY + 0.03 * S, armTipZ * 0.72],
            [0, armTipY, armTipZ]
        ], [0.018 * S, 0.016 * S, 0.014 * S, 0.012 * S], 14, 8, { capEnds: true });
        const lanternArm = markNamedPart(makeMesh('lantern_bracket_arm', armGeo, matIron));
        postGroup.add(lanternArm);
        armGeo.dispose();

        makeStrutBetween(
            'lantern_bracket_brace',
            [0, armBaseY - 0.14 * S, L.rPostTop * 0.7],
            [0, armBaseY + 0.04 * S, armTipZ * 0.52],
            0.011 * S,
            matIron,
            { parent: postGroup, embed: 0.015 * S }
        );

        const lanternTopY = armTipY - 0.03 * S;
        const lanternMidY = lanternTopY - L.lanternH * 0.52;
        const lanternBotY = lanternTopY - L.lanternH;

        const hookLink = makeMesh('lantern_hook_ring', new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12), matBrass);
        hookLink.position.set(0, armTipY - 0.015 * S, armTipZ);
        hookLink.rotation.y = Math.PI * 0.5;
        postGroup.add(hookLink);

        const hoodGeo = makeLatheProfile([
            [0, lanternTopY + 0.018 * S],
            [0.026 * S, lanternTopY + 0.008 * S],
            [L.rLantern * 0.74, lanternTopY - 0.026 * S],
            [L.rLantern * 1.18, lanternTopY - 0.056 * S],
            [L.rLantern * 0.96, lanternTopY - 0.068 * S],
            [0, lanternTopY - 0.068 * S]
        ], 12);
        const lanternHood = markNamedPart(makeMesh('harbor_lantern_hood', hoodGeo, matBrass));
        lanternHood.position.set(0, 0, armTipZ);
        postGroup.add(lanternHood);
        hoodGeo.dispose();

        const baseDishGeo = makeLatheProfile([
            [0, lanternBotY - 0.026 * S],
            [0.022 * S, lanternBotY - 0.014 * S],
            [L.rLantern * 0.92, lanternBotY + 0.012 * S],
            [L.rLantern * 0.98, lanternBotY + 0.036 * S],
            [0, lanternBotY + 0.036 * S]
        ], 12);
        const lanternBase = makeMesh('harbor_lantern_base', baseDishGeo, matBrass);
        lanternBase.position.set(0, 0, armTipZ);
        postGroup.add(lanternBase);
        baseDishGeo.dispose();

        const globeGeo = makeLatheProfile([
            [0, lanternBotY + 0.034 * S],
            [L.rLantern * 0.72, lanternBotY + 0.034 * S],
            [L.rLantern * 0.88, lanternMidY],
            [L.rLantern * 0.70, lanternTopY - 0.066 * S],
            [0, lanternTopY - 0.066 * S]
        ], 12);
        const lanternGlobe = markNamedPart(makeMesh('harbor_lantern_glass', globeGeo, matGlass, false));
        lanternGlobe.position.set(0, 0, armTipZ);
        postGroup.add(lanternGlobe);
        globeGeo.dispose();

        const coreMesh = markNamedPart(makeMesh('harbor_lantern_core', new THREE.SphereGeometry(L.rLantern * 0.36, 10, 8), matGlow, false));
        coreMesh.scale.set(0.85, 1.35, 0.85);
        coreMesh.position.set(0, lanternMidY, armTipZ);
        postGroup.add(coreMesh);

        for (let k = 0; k < 4; k++) {
            const ang = (k * Math.PI * 0.5) + Math.PI * 0.25;
            const rx = Math.cos(ang) * L.rLantern * 0.92;
            const rz = armTipZ + Math.sin(ang) * L.rLantern * 0.92;
            makeStrutBetween(
                `lantern_cage_rib_${k + 1}`,
                [rx, lanternBotY + 0.028 * S, rz],
                [rx, lanternTopY - 0.060 * S, rz],
                0.006 * S,
                matIron,
                { parent: postGroup, embed: 0.010 * S }
            );
        }
    }

    boltGeo.dispose();
    hexBoltGeo.dispose();

    addSocket('seat_point_1', animGroup, [-L.benchW * 0.24, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [L.benchW * 0.24, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('top_stack', animGroup, [0, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(benchGroup, { name: 'col_bench_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (postGroup) {
        addAutoCollider(postGroup, { name: 'col_lantern_post', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'prop' });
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
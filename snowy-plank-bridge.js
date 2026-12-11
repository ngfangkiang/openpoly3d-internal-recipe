// Asset: snowy_plank_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m arched timber plank bridge with stone abutments, snow drifts, hemp railings, and hanging trail lanterns.

export const meta = {
    id: 'snowy_plank_bridge',
    name: 'Snowy Plank Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'walkable_deck', 'tiling_surface'],
    sceneTags: ['bridge', 'snow', 'winter', 'wooden', 'plank', 'modular', 'arctic'],
    region: ['nordic', 'alpine'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frost_pine', options: ['frost_pine', 'nordic_cedar', 'glacier_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.16, max: 0.68, step: 0.04 },
        plankCount: { type: 'number', group: 'structure', default: 12, min: 8, max: 16, step: 2 },
        hasRopeRailing: { type: 'boolean', group: 'structure', default: true },
        hasLanternPosts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Alpine Timber Span',
            values: { colorway: 'frost_pine', accentColor: '', archHeight: 0.42, plankCount: 12, hasRopeRailing: true, hasLanternPosts: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Open Footbridge',
            values: { colorway: 'frost_pine', accentColor: '', archHeight: 0.16, plankCount: 8, hasRopeRailing: false, hasLanternPosts: false, nightMode: false }
        },
        grand_max: {
            label: 'High Arch Lantern Bridge',
            values: { colorway: 'nordic_cedar', accentColor: '', archHeight: 0.68, plankCount: 16, hasRopeRailing: true, hasLanternPosts: true, nightMode: false }
        },
        night_or_state: {
            label: 'Winter Night Crossing',
            values: { colorway: 'glacier_birch', accentColor: '#FF9E2C', archHeight: 0.46, plankCount: 12, hasRopeRailing: true, hasLanternPosts: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Rope Span',
            values: { colorway: 'nordic_cedar', accentColor: '#00E5FF', archHeight: 0.32, plankCount: 10, hasRopeRailing: true, hasLanternPosts: false, nightMode: false }
        }
    },
    relatedAssets: ['frozen_stone_arch_bridge', 'nordic_trail_lantern', 'snowy_alpine_pine', 'icy_river_channel_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeSmoothBlob,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frost_pine', 'nordic_cedar', 'glacier_birch'], 'frost_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.16, 0.68, 0.42);
    const plankCount = clampInt(options.plankCount, 8, 16, 12);
    const hasRopeRailing = options.hasRopeRailing !== undefined ? Boolean(options.hasRopeRailing) : true;
    const hasLanternPosts = options.hasLanternPosts !== undefined ? Boolean(options.hasLanternPosts) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, plankCount, hasRopeRailing, hasLanternPosts, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway,
        season: 'winter'
    });

    const PALETTES = {
        frost_pine: { wood: '#9C6B3F', woodDark: '#6E4726', stone: '#7A828E', snow: '#EEF5FB', rope: '#C8B088', iron: '#3A414A', brass: '#D4A24C', ice: '#9EE4FF', glow: '#FF9E2C' },
        nordic_cedar: { wood: '#875132', woodDark: '#57331E', stone: '#68717D', snow: '#F3F7FC', rope: '#BFA378', iron: '#323842', brass: '#DCAA4E', ice: '#A8E8FF', glow: '#FF9E2C' },
        glacier_birch: { wood: '#A9967D', woodDark: '#706252', stone: '#8391A1', snow: '#E7F3FB', rope: '#D1C4AC', iron: '#3E4754', brass: '#C9B17A', ice: '#8EDBFF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.frost_pine;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        bridgeW: 3.24,
        deckW: 2.58,
        baseDeckY: 0.34,
        archH: archHeight,
        abutmentD: 0.66,
        abutmentW: 3.24,
        stringerW: 0.22,
        stringerH: 0.24,
        stringerX: 1.06,
        plankThick: 0.085,
        plankGapZ: 0.04,
        railX: 1.38,
        postH: 0.96,
        lanternPostH: 1.82
    });

    const evalArchY = (z) => {
        const u = clamp(z / L.halfSnap, -1, 1, 0);
        return L.baseDeckY + L.archH * Math.cos(u * Math.PI * 0.5);
    };

    const evalArchSlope = (z) => {
        const u = clamp(z / L.halfSnap, -1, 1, 0);
        const dyDz = -L.archH * (Math.PI * 0.5 / L.halfSnap) * Math.sin(u * Math.PI * 0.5);
        return -Math.atan2(dyDz, 1);
    };

    const matSnow = makeMat('mat_bridge_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.88, metalness: 0.02, aoMode: 'cool', weathering: 'none'
    });
    const matWood = makeMat('mat_bridge_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_bridge_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matRope = makeMat('mat_bridge_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIce = makeMat('mat_bridge_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.74, depthWrite: false
    });
    const matGlow = makeMat('mat_bridge_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_trail_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#5B3A21';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#DCEAF7';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.moveTo(48, h * 0.5);
        ctx.lineTo(106, h * 0.28);
        ctx.lineTo(106, h * 0.42);
        ctx.lineTo(176, h * 0.42);
        ctx.lineTo(176, h * 0.58);
        ctx.lineTo(106, h * 0.58);
        ctx.lineTo(106, h * 0.72);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PASS', w * 0.74, h * 0.5, w * 0.38);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frost_pine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_snow) matByName.mat_bridge_snow.color.set(p.snow);
        if (matByName.mat_bridge_wood) matByName.mat_bridge_wood.color.set(p.wood);
        if (matByName.mat_bridge_wood_dark) matByName.mat_bridge_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_rope) matByName.mat_bridge_rope.color.set(p.rope);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_ice) matByName.mat_bridge_ice.color.set(p.ice);
        if (matByName.mat_bridge_lantern_glow) {
            matByName.mat_bridge_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_bridge_lantern_glow, g, 1.65);
        }
    });

    // 1. Stone Abutments & Flush Modular Entry/Exit Thresholds (strictly z in [-3.0, +3.0])
    const abutBodyH = L.baseDeckY - 0.05;
    const abutGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.abutmentW, abutBodyH, L.abutmentD, 0.022, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.abutmentW + 0.08, 0.11, L.abutmentD - 0.03, 0.018, { segments: 1, smoothness: smoothVal }));
    const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.14, 0.09, 0.26, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const sideRecessGeoL = makeRecessedPanel(0.06, abutBodyH * 0.62, L.abutmentD * 0.56, 0.04, 0.035, 0.006, { upAxis: '+x' });
    const sideRecessGeoR = makeRecessedPanel(0.06, abutBodyH * 0.62, L.abutmentD * 0.56, 0.04, 0.035, 0.006, { upAxis: '-x' });

    for (const endSgn of [-1, 1]) {
        const endTag = endSgn > 0 ? 'exit' : 'entry';
        const az = endSgn * (L.halfSnap - L.abutmentD * 0.5);
        const abut = markNamedPart(makeMesh(`stone_abutment_${endTag}`, abutGeo, matStone));
        abut.position.set(0, abutBodyH * 0.5, az);
        animGroup.add(abut);

        const footing = makeMesh(`stone_footing_${endTag}`, footingGeo, matStone);
        footing.position.set(0, 0.055, az - endSgn * 0.015);
        animGroup.add(footing);

        const thresh = markNamedPart(makeMesh(`timber_threshold_${endTag}`, threshGeo, matWoodDark));
        thresh.position.set(0, L.baseDeckY - 0.045, endSgn * (L.halfSnap - 0.13));
        animGroup.add(thresh);

        const recL = makeMesh(`abutment_recess_${endTag}_l`, sideRecessGeoL, matStone);
        recL.position.set(L.abutmentW * 0.5 - 0.01, abutBodyH * 0.52, az);
        animGroup.add(recL);

        const recR = makeMesh(`abutment_recess_${endTag}_r`, sideRecessGeoR, matStone);
        recR.position.set(-L.abutmentW * 0.5 + 0.01, abutBodyH * 0.52, az);
        animGroup.add(recR);
    }
    abutGeo.dispose(); footingGeo.dispose(); threshGeo.dispose(); sideRecessGeoL.dispose(); sideRecessGeoR.dispose();

    // 2. Arched Timber Stringer Girders (Left, Center, Right) + Knee Braces
    const archSteps = 16;
    const archSpanZ = L.halfSnap - 0.14;
    const archPts = [];
    for (let i = 0; i <= archSteps; i++) {
        const z = -archSpanZ + (2 * archSpanZ * i) / archSteps;
        archPts.push([z, evalArchY(z) - L.plankThick * 0.65]);
    }
    for (let i = archSteps; i >= 0; i--) {
        const z = -archSpanZ + (2 * archSpanZ * i) / archSteps;
        const bellyDip = Math.cos((z / L.halfSnap) * Math.PI * 0.5) * 0.04;
        archPts.push([z, Math.max(0.06, evalArchY(z) - L.plankThick * 0.65 - L.stringerH - bellyDip)]);
    }
    const sideStringerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.stringerW, 0.014, { axis: 'x', bevelSegments: 2 }));
    const centerStringerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.stringerW * 0.82, 0.012, { axis: 'x', bevelSegments: 2 }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const girder = markNamedPart(makeMesh(`arch_stringer_${tag}`, sideStringerGeo, matWoodDark));
        girder.position.set(sgn * L.stringerX, 0, 0);
        animGroup.add(girder);

        for (const endSgn of [-1, 1]) {
            const zFoot = endSgn * (L.halfSnap - L.abutmentD + 0.06);
            const zKnee = endSgn * 1.48;
            const yKnee = evalArchY(zKnee) - L.stringerH * 0.85;
            makeStrutBetween(
                `arch_knee_brace_${tag}_${endSgn > 0 ? 'exit' : 'entry'}`,
                [sgn * L.stringerX, 0.14, zFoot],
                [sgn * L.stringerX, yKnee, zKnee],
                0.068,
                matWoodDark,
                { embed: 0.04, radialSeg: 6, parent: animGroup }
            );
        }
    }
    const centerGirder = markNamedPart(makeMesh('arch_stringer_center', centerStringerGeo, matWoodDark));
    centerGirder.position.set(0, 0, 0);
    animGroup.add(centerGirder);
    sideStringerGeo.dispose(); centerStringerGeo.dispose();

    // 3. Individual Arched Timber Deck Planks & Iron Fasteners
    const usableSpanZ = L.snap - 0.56;
    const pitchZ = usableSpanZ / plankCount;
    const basePlankD = Math.max(0.18, pitchZ - L.plankGapZ);
    const boltGeo = makeRoundedBox(0.055, 0.026, 0.055, 0.008, 1, 2.4);

    for (let i = 0; i < plankCount; i++) {
        const pz = -usableSpanZ * 0.5 + (i + 0.5) * pitchZ;
        const py = evalArchY(pz);
        const slopeX = evalArchSlope(pz);
        const wJitter = (rand() - 0.5) * 0.09;
        const pW = L.deckW + wJitter;
        const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(pW, L.plankThick, basePlankD, 0.012, 1, smoothVal));
        const pMat = (i % 3 === 1) ? matWoodDark : matWood;
        const plank = makeMesh(`deck_plank_${i + 1}`, pGeo, pMat);
        plank.position.set((rand() - 0.5) * 0.025, py - L.plankThick * 0.35, pz);
        plank.rotation.set(slopeX + (rand() - 0.5) * 0.022, (rand() - 0.5) * 0.026, (rand() - 0.5) * 0.018);
        animGroup.add(plank);
        pGeo.dispose();

        if (i % 2 === 0) {
            for (const sgn of [-1, 1]) {
                const bolt = makeMesh(`plank_bolt_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matIron, false);
                bolt.position.set(sgn * L.stringerX, py + 0.006, pz);
                bolt.rotation.x = slopeX;
                animGroup.add(bolt);
            }
        }
    }
    boltGeo.dispose();

    // 4. Sculpted Snow Drifts (Curb Cushions, Abutment Ledges & Partial Deck Patches)
    const driftSpots = [
        { x: 1.18, z: -2.42, r: 0.32, sx: 0.95, sy: 0.34, sz: 1.25 },
        { x: -1.16, z: -2.35, r: 0.30, sx: 0.90, sy: 0.32, sz: 1.15 },
        { x: 1.16, z: 2.38, r: 0.31, sx: 0.92, sy: 0.34, sz: 1.20 },
        { x: -1.18, z: 2.40, r: 0.33, sx: 0.96, sy: 0.35, sz: 1.28 },
        { x: 1.14, z: -1.12, r: 0.28, sx: 0.85, sy: 0.28, sz: 1.45 },
        { x: -1.15, z: -0.95, r: 0.26, sx: 0.80, sy: 0.26, sz: 1.35 },
        { x: 1.15, z: 0.88, r: 0.27, sx: 0.82, sy: 0.27, sz: 1.40 },
        { x: -1.14, z: 1.18, r: 0.29, sx: 0.86, sy: 0.29, sz: 1.42 },
        { x: 1.12, z: -0.05, r: 0.25, sx: 0.80, sy: 0.25, sz: 1.30 },
        { x: -1.12, z: 0.08, r: 0.24, sx: 0.78, sy: 0.24, sz: 1.25 },
        { x: 0.62, z: -1.62, r: 0.22, sx: 1.15, sy: 0.16, sz: 0.78 },
        { x: -0.58, z: 1.44, r: 0.21, sx: 1.10, sy: 0.15, sz: 0.74 }
    ];
    for (let i = 0; i < driftSpots.length; i++) {
        const d = driftSpots[i];
        const driftGeo = makeSmoothBlob(d.r, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.2, scaleX: d.sx, scaleY: d.sy, scaleZ: d.sz, seed: 31 + i * 17 });
        const drift = makeMesh(`snow_drift_${i + 1}`, driftGeo, matSnow);
        drift.position.set(d.x, evalArchY(d.z) + d.r * d.sy * 0.25, d.z);
        drift.rotation.x = evalArchSlope(d.z);
        animGroup.add(drift);
        driftGeo.dispose();
    }

    // Asymmetric Icicle Cluster on Right (-X) Mid-Span Curb
    const icicleProfile = [[0, 0], [0.008, 0.04], [0.024, 0.14], [0.042, 0.26], [0.048, 0.30], [0, 0.31]];
    const icicleGeo = makeLatheProfile(icicleProfile, 7);
    for (const [idx, iz] of [-0.62, -0.34, -0.04, 0.30].entries()) {
        const icicle = makeMesh(`curb_icicle_${idx + 1}`, icicleGeo, matIce, false);
        const sLen = 0.72 + (idx % 3) * 0.22;
        icicle.scale.set(0.85, sLen, 0.85);
        icicle.position.set(-L.deckW * 0.5 + 0.04, evalArchY(iz) - L.plankThick - 0.28 * sLen, iz);
        animGroup.add(icicle);
    }
    icicleGeo.dispose();

    // 5. Timber Stanchions, Handrails & Sagging Hemp Guide Ropes (structure knob: hasRopeRailing)
    const postZs = [-2.22, -0.74, 0.74, 2.22];
    if (hasRopeRailing) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, L.postH, 0.15, 0.018, 1, smoothVal));
        const collarGeo = makeRoundedBox(0.175, 0.06, 0.175, 0.010, 1, 2.4);
        const postSnowCapGeo = makeSmoothBlob(0.11, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.0, scaleX: 1.05, scaleY: 0.48, scaleZ: 1.05, seed: 88 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.railX;
            const postTops = [];

            for (let i = 0; i < postZs.length; i++) {
                const pz = postZs[i];
                const baseY = evalArchY(pz) - 0.08;
                const isTallLanternCorner = hasLanternPosts && ((sgn === 1 && i === 3) || (sgn === -1 && i === 0));
                const hUse = isTallLanternCorner ? L.lanternPostH : L.postH;

                const pMesh = markNamedPart(makeMesh(
                    `rail_post_${tag}_${i + 1}`,
                    isTallLanternCorner ? bakeConvexEdgeHighlight(makeRoundedBox(0.16, hUse, 0.16, 0.020, 1, smoothVal)) : postGeo,
                    matWoodDark
                ));
                pMesh.position.set(px, baseY + hUse * 0.5, pz);
                animGroup.add(pMesh);

                const collar = makeMesh(`rail_collar_${tag}_${i + 1}`, collarGeo, matIron, false);
                collar.position.set(px, baseY + 0.18, pz);
                animGroup.add(collar);

                const cap = makeMesh(`rail_snow_cap_${tag}_${i + 1}`, postSnowCapGeo, matSnow);
                cap.position.set(px, baseY + hUse + 0.022, pz);
                animGroup.add(cap);

                postTops.push([px, baseY + L.postH - 0.12, pz]);
            }

            // Connect adjacent posts with upper timber handrail + sagging lower hemp rope
            for (let i = 0; i < postTops.length - 1; i++) {
                const pA = postTops[i];
                const pB = postTops[i + 1];
                makeStrutBetween(`handrail_beam_${tag}_${i + 1}`, pA, pB, 0.048, matWood, { embed: 0.04, radialSeg: 6, parent: animGroup });

                const midZ = (pA[2] + pB[2]) * 0.5;
                const midY = (pA[1] + pB[1]) * 0.5 - 0.36;
                const ropePts = [
                    [pA[0], pA[1] - 0.28, pA[2]],
                    [pA[0], (pA[1] - 0.28 + midY) * 0.5 - 0.04, (pA[2] + midZ) * 0.5],
                    [pA[0], midY, midZ],
                    [pB[0], (pB[1] - 0.28 + midY) * 0.5 - 0.04, (pB[2] + midZ) * 0.5],
                    [pB[0], pB[1] - 0.28, pB[2]]
                ];
                const ropeGeo = makeTaperedTube(ropePts, 0.028, 10, 6);
                const rope = makeMesh(`guide_rope_${tag}_${i + 1}`, ropeGeo, matRope);
                animGroup.add(rope);
                ropeGeo.dispose();
            }
        }
        postGeo.dispose(); collarGeo.dispose(); postSnowCapGeo.dispose();
    }

    // 6. Asymmetric Hanging Iron Trail Lanterns & Trailhead Marker Sign (structure knob: hasLanternPosts)
    if (hasLanternPosts) {
        const lanternCorners = [
            { sgn: 1, z: 2.22, tag: 'exit_l' },
            { sgn: -1, z: -2.22, tag: 'entry_r' }
        ];
        const hoodProfile = [[0, 0], [0.145, 0.01], [0.115, 0.075], [0.055, 0.13], [0.022, 0.175], [0, 0.185]];
        const hoodGeo = makeLatheProfile(hoodProfile, 8);
        const lanternSnowGeo = makeSmoothBlob(0.115, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.0, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 55 });
        const glassGeo = makeRoundedBox(0.16, 0.21, 0.16, 0.018, 1, 2.4);
        const coreGeo = makeRoundedBox(0.085, 0.12, 0.085, 0.020, 1, 2.2);
        const baseCapGeo = makeRoundedBox(0.19, 0.045, 0.19, 0.010, 1, 2.4);

        for (const c of lanternCorners) {
            const px = c.sgn * L.railX;
            const baseY = evalArchY(c.z) - 0.08;
            const topY = baseY + L.lanternPostH;

            if (!hasRopeRailing) {
                const soloPost = markNamedPart(makeMesh(`lantern_post_${c.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16, L.lanternPostH, 0.16, 0.020, 1, smoothVal)), matWoodDark));
                soloPost.position.set(px, baseY + L.lanternPostH * 0.5, c.z);
                animGroup.add(soloPost);
            }

            const armEndX = px - c.sgn * 0.42;
            const armY = topY - 0.12;
            makeStrutBetween(`lantern_arm_${c.tag}`, [px, armY, c.z], [armEndX, armY, c.z], 0.028, matIron, { embed: 0.03, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`lantern_brace_${c.tag}`, [px, armY - 0.28, c.z], [armEndX + c.sgn * 0.14, armY, c.z], 0.022, matIron, { embed: 0.03, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`lantern_chain_${c.tag}`, [armEndX, armY, c.z], [armEndX, armY - 0.16, c.z], 0.014, matBrass, { embed: 0.02, radialSeg: 6, parent: animGroup });

            const lanY = armY - 0.28;
            const hood = markNamedPart(makeMesh(`lantern_hood_${c.tag}`, hoodGeo, matIron));
            hood.position.set(armEndX, lanY + 0.095, c.z);
            animGroup.add(hood);

            const lSnow = makeMesh(`lantern_snow_${c.tag}`, lanternSnowGeo, matSnow);
            lSnow.position.set(armEndX, lanY + 0.24, c.z);
            animGroup.add(lSnow);

            const glass = makeMesh(`lantern_glass_${c.tag}`, glassGeo, matIce, false);
            glass.position.set(armEndX, lanY, c.z);
            animGroup.add(glass);

            const core = markNamedPart(makeMesh(`lantern_core_${c.tag}`, coreGeo, matGlow, false));
            core.position.set(armEndX, lanY - 0.01, c.z);
            animGroup.add(core);

            const baseCap = makeMesh(`lantern_base_${c.tag}`, baseCapGeo, matBrass);
            baseCap.position.set(armEndX, lanY - 0.11, c.z);
            animGroup.add(baseCap);
        }
        hoodGeo.dispose(); lanternSnowGeo.dispose(); glassGeo.dispose(); coreGeo.dispose(); baseCapGeo.dispose();

        // Asymmetric Trailhead Signpost Plaque on Front-Left (+X, -Z) Corner
        const signPostX = L.railX;
        const signPostZ = -2.22;
        const signBaseY = evalArchY(signPostZ) - 0.08;
        if (!hasRopeRailing) {
            const signPost = makeMesh('trail_sign_post', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 1.08, 0.14, 0.016, 1, smoothVal)), matWoodDark);
            signPost.position.set(signPostX, signBaseY + 0.54, signPostZ);
            animGroup.add(signPost);
        }
        const signBoard = markNamedPart(makeMesh('trail_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.26, 0.06, 0.010, 1, smoothVal)), matWood));
        signBoard.position.set(signPostX - 0.08, signBaseY + 0.72, signPostZ - 0.11);
        animGroup.add(signBoard);
        mountSurfaceDecal('trail_sign_graphic', signBoard, matSignDecal, [0.46, 0.21], { face: '-z', surfaceOffset: 0.0045 });
    }

    // 7. Standard Modular Bridge Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.baseDeckY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.baseDeckY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.baseDeckY + L.archH * 0.5) * 0.5, 0],
        halfExtents: [L.deckW * 0.52, (L.baseDeckY + L.archH * 0.5) * 0.5, L.halfSnap],
        layer: 'terrain'
    });
    if (hasRopeRailing) {
        for (const sgn of [-1, 1]) {
            addCollider({
                name: `col_bridge_rail_${sgn > 0 ? 'l' : 'r'}`,
                type: 'box',
                parentNode: animGroup,
                center: [sgn * L.railX, L.baseDeckY + L.archH * 0.5 + L.postH * 0.45, 0],
                halfExtents: [0.12, L.postH * 0.5, 2.32],
                layer: 'architecture'
            });
        }
    } else {
        addAutoCollider(animGroup, { name: 'col_bridge_bounds', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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
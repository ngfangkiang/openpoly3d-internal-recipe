// Asset: isometric_wood_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m arched timber bridge with stone abutments, plank deck, truss railings, and corner lanterns.
export const meta = {
    id: 'isometric_wood_bridge',
    name: 'Isometric Wood Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_span', 'tiling_surface'],
    sceneTags: ['bridge', 'wood', 'isometric', 'timber', 'arch', 'modular', 'village', 'diorama'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'weathered_pine', 'cedar_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.24, max: 0.64, step: 0.04 },
        plankCount: { type: 'number', group: 'structure', default: 14, min: 10, max: 18, step: 2 },
        hasLanternPosts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Warm Oak Arch Bridge',
            values: { colorway: 'warm_oak', accentColor: '', archHeight: 0.42, plankCount: 14, hasLanternPosts: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Timber Footbridge',
            values: { colorway: 'weathered_pine', accentColor: '', archHeight: 0.24, plankCount: 10, hasLanternPosts: false, nightMode: false }
        },
        grand_max: {
            label: 'High-Arch Lantern Bridge',
            values: { colorway: 'cedar_crimson', accentColor: '#FF9E2C', archHeight: 0.64, plankCount: 18, hasLanternPosts: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Night Crossing',
            values: { colorway: 'warm_oak', accentColor: '#FF9E2C', archHeight: 0.46, plankCount: 14, hasLanternPosts: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Rail Pine Crossing',
            values: { colorway: 'weathered_pine', accentColor: '#56A846', archHeight: 0.36, plankCount: 12, hasLanternPosts: false, nightMode: false }
        }
    },
    relatedAssets: [
        'isometric_stone_arch_bridge',
        'cobblestone_river_ford',
        'timber_river_pier_dock',
        'village_stone_well_plaza'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'weathered_pine', 'cedar_crimson'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.24, 0.64, 0.42);
    const plankCount = clampInt(options.plankCount, 10, 18, 14);
    const hasLanternPosts = options.hasLanternPosts !== undefined ? Boolean(options.hasLanternPosts) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, plankCount, hasLanternPosts, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_oak: {
            woodMain: '#9C6B3F',
            woodDark: '#6E4726',
            woodTrim: '#B58352',
            stone: '#7A828E',
            stoneDark: '#59616D',
            iron: '#3A414A',
            brass: '#D4A24C',
            moss: '#56A846',
            rope: '#C9A875',
            glow: '#FF9E2C'
        },
        weathered_pine: {
            woodMain: '#8A7966',
            woodDark: '#5E5144',
            woodTrim: '#A4927D',
            stone: '#6F7782',
            stoneDark: '#4E555F',
            iron: '#363C45',
            brass: '#BFA054',
            moss: '#4D9649',
            rope: '#B8A07E',
            glow: '#FFB84D'
        },
        cedar_crimson: {
            woodMain: '#9E4B3B',
            woodDark: '#632B24',
            woodTrim: '#BC6752',
            stone: '#7E7B78',
            stoneDark: '#575553',
            iron: '#333840',
            brass: '#DFAF4E',
            moss: '#4A8E45',
            rope: '#D2B484',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        deckW: 3.24,
        abutW: 3.76,
        abutD: 0.62,
        deckBaseY: 0.24,
        archH: archHeight,
        plankThick: 0.085,
        beamW: 0.20,
        beamDepth: 0.24,
        railX: 1.56,
        railH: 0.86,
        postSize: 0.14,
        rPostCap: 0.095,
        rBolt: 0.022,
        rLantern: 0.11,
        rBracket: 0.022,
        rRope: 0.032,
        plankCount,
        hasLanternPosts: hasLanternPosts ? 1 : 0,
        smoothness: roleProfile.smoothness || 2.35
    });

    const evalArchRise = (z) => {
        const u = Math.max(-1, Math.min(1, z / (L.halfSnap - L.abutD * 0.55)));
        return L.archH * Math.max(0, 1 - u * u);
    };
    const evalDeckY = (z) => L.deckBaseY + evalArchRise(z);
    const evalPitchX = (z) => {
        const spanHalf = L.halfSnap - L.abutD * 0.55;
        if (Math.abs(z) >= spanHalf) return 0;
        const dydz = (-2 * L.archH * z) / (spanHalf * spanHalf);
        return -Math.atan(dydz);
    };

    const matWoodMain = makeMat('mat_bridge_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle', aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_bridge_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.70, metalness: 0.04,
        microTexture: true, microKind: 'wood', weathering: 'subtle', aoMode: 'warm'
    });
    const matWoodTrim = makeMat('mat_bridge_wood_trim', 'secondary_trim', {
        color: pal.woodTrim, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoMode: 'warm'
    });
    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoMode: 'warm'
    });
    const matStoneDark = makeMat('mat_bridge_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoMode: 'cool'
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_bridge_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.01, aoMode: 'warm'
    });
    const matRope = makeMat('mat_bridge_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'woven_basket'
    });
    const matGlow = makeMat('mat_bridge_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bridge_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#5A3A22';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.48, w * 0.22, Math.PI, 0);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.50);
        ctx.lineTo(w * 0.78, h * 0.50);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('RIVER SPAN', w * 0.5, h * 0.76, w - 48);
    }, { width: 256, height: 192, roughness: 0.70, metalness: 0.04, transparent: true, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_wood_main) matByName.mat_bridge_wood_main.color.set(p.woodMain);
        if (matByName.mat_bridge_wood_dark) matByName.mat_bridge_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bridge_wood_trim) matByName.mat_bridge_wood_trim.color.set(p.woodTrim);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_stone_dark) matByName.mat_bridge_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_moss) matByName.mat_bridge_moss.color.set(p.moss);
        if (matByName.mat_bridge_lantern_glow) {
            matByName.mat_bridge_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_bridge_lantern_glow, g, 1.55);
        }
    });

    // 1. Stone Abutments (flush flatAxes: ['z'] at z = ±3.000m for seamless 6m grid lock)
    const abutBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.abutW, L.deckBaseY, L.abutD, 0.025, {
        segments: 2, smoothness: L.smoothness, flatAxes: ['z']
    }));
    const abutCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.abutW - 0.16, 0.045, L.abutD - 0.08, 0.012, {
        segments: 1, smoothness: 2.5
    }));
    const abutBlockGeo = makeRoundedBox(0.54, 0.16, 0.24, 0.018, 1, 2.4);
    const recessGeoL = makeRecessedPanel(0.10, 0.14, 0.34, 0.028, 0.032, 0.005, { upAxis: '+x' });
    const recessGeoR = makeRecessedPanel(0.10, 0.14, 0.34, 0.028, 0.032, 0.005, { upAxis: '-x' });

    for (const endSgn of [-1, 1]) {
        const endTag = endSgn > 0 ? 's' : 'n';
        const abutZ = endSgn * (L.halfSnap - L.abutD * 0.5);
        const abut = markNamedPart(makeMesh(`bridge_abutment_${endTag}`, abutBaseGeo, matStone));
        abut.position.set(0, L.deckBaseY * 0.5, abutZ);
        animGroup.add(abut);

        const cap = makeMesh(`bridge_abutment_cap_${endTag}`, abutCapGeo, matStoneDark);
        cap.position.set(0, L.deckBaseY - 0.012, abutZ - endSgn * 0.04);
        animGroup.add(cap);

        for (const sideSgn of [-1, 1]) {
            const sideTag = sideSgn > 0 ? 'l' : 'r';
            const wingBlock = makeMesh(`bridge_abutment_wing_${endTag}_${sideTag}`, abutBlockGeo, matStoneDark);
            wingBlock.position.set(sideSgn * (L.abutW * 0.5 - 0.24), L.deckBaseY + 0.06, abutZ - endSgn * 0.04);
            animGroup.add(wingBlock);

            const rec = makeMesh(`bridge_abutment_recess_${endTag}_${sideTag}`, sideSgn > 0 ? recessGeoL : recessGeoR, matStoneDark);
            rec.position.set(sideSgn * (L.abutW * 0.5 + 0.036), L.deckBaseY * 0.48, abutZ);
            animGroup.add(rec);
        }
    }
    abutBaseGeo.dispose();
    abutCapGeo.dispose();
    abutBlockGeo.dispose();
    recessGeoL.dispose();
    recessGeoR.dispose();

    // 2. Arched Timber Main Stringers (Left, Center, Right) via makeBeveledExtrude (axis: 'x')
    const archSteps = 16;
    const archSpanHalf = L.halfSnap - 0.22;
    const archProfile = [];
    for (let i = 0; i <= archSteps; i++) {
        const z = -archSpanHalf + (2 * archSpanHalf * i) / archSteps;
        archProfile.push([z, evalDeckY(z) - 0.035]);
    }
    for (let i = archSteps; i >= 0; i--) {
        const z = -archSpanHalf + (2 * archSpanHalf * i) / archSteps;
        const botY = Math.max(0.05, evalDeckY(z) - L.beamDepth);
        archProfile.push([z, botY]);
    }
    const stringerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archProfile, L.beamW, 0.014, {
        axis: 'x', bevelSegments: 2, smoothBevel: true
    }));

    const stringerXs = [-L.deckW * 0.42, 0, L.deckW * 0.42];
    const stringerNames = ['bridge_arch_beam_r', 'bridge_arch_beam_c', 'bridge_arch_beam_l'];
    for (let i = 0; i < stringerXs.length; i++) {
        const beam = markNamedPart(makeMesh(stringerNames[i], stringerGeo, matWoodDark));
        beam.position.set(stringerXs[i], 0, 0);
        animGroup.add(beam);
    }
    stringerGeo.dispose();

    // Under-arch knee braces connecting stone abutments to mid-span beams
    for (const sideSgn of [-1, 1]) {
        const tag = sideSgn > 0 ? 'l' : 'r';
        const bx = sideSgn * L.deckW * 0.42;
        for (const endSgn of [-1, 1]) {
            const endTag = endSgn > 0 ? 's' : 'n';
            const zA = endSgn * (L.halfSnap - L.abutD + 0.08);
            const zB = endSgn * 1.35;
            const yB = Math.max(0.14, evalDeckY(zB) - L.beamDepth * 0.72);
            makeStrutBetween(
                `bridge_knee_brace_${tag}_${endTag}`,
                [bx, 0.08, zA],
                [bx, yB, zB],
                0.055,
                matWoodDark,
                { embed: 0.03, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // 3. Sculpted Cross-Plank Deck + Carriage Bolts
    const plankSpan = L.snap - L.abutD * 1.12;
    const plankStepZ = plankSpan / plankCount;
    const plankD = Math.max(0.18, plankStepZ * 0.84);
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.plankThick, plankD, 0.014, 1, L.smoothness));
    const boltGeo = makeRoundedBox(L.rBolt * 2, 0.022, L.rBolt * 2, 0.005, 1, 2.4);

    for (let i = 0; i < plankCount; i++) {
        const pz = -plankSpan * 0.5 + (i + 0.5) * plankStepZ;
        const py = evalDeckY(pz);
        const pitchX = evalPitchX(pz);
        const tiltZ = (rand() - 0.5) * 0.018;
        const widthJitter = (rand() - 0.5) * 0.04;
        const matP = i % 3 === 0 ? matWoodTrim : matWoodMain;
        const plank = makeMesh(`bridge_plank_${i + 1}`, plankGeo, matP);
        plank.position.set(widthJitter, py, pz);
        plank.rotation.set(pitchX, 0, tiltZ);
        animGroup.add(plank);

        if (i % 2 === 0) {
            for (const sgn of [-1, 1]) {
                const bolt = makeMesh(`bridge_bolt_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matIron, false);
                bolt.position.set(sgn * (L.deckW * 0.42), py + L.plankThick * 0.5 + 0.004, pz);
                bolt.rotation.x = pitchX;
                animGroup.add(bolt);
            }
        }
    }
    plankGeo.dispose();
    boltGeo.dispose();

    // 4. Curved Side Curb Timbers, Handrails, Mid-Rails, Stanchions & X-Bracing
    const postZs = [-2.42, -1.22, 0, 1.22, 2.42];
    const curbPts = [];
    const midRailPts = [];
    const topRailPts = [];
    for (let i = 0; i <= 12; i++) {
        const z = -2.56 + (5.12 * i) / 12;
        const dy = evalDeckY(z);
        curbPts.push([0, dy + 0.055, z]);
        midRailPts.push([0, dy + L.railH * 0.48, z]);
        topRailPts.push([0, dy + L.railH, z]);
    }
    const curbGeo = bakeConvexEdgeHighlight(makeTaperedTube(curbPts, 0.068, 16, 6, {
        profile: 'rect', aspect: 0.78, normalHint: [0, 1, 0]
    }));
    const midRailGeo = bakeConvexEdgeHighlight(makeTaperedTube(midRailPts, 0.042, 16, 6, {
        profile: 'rect', aspect: 0.85, normalHint: [0, 1, 0]
    }));
    const topRailGeo = bakeConvexEdgeHighlight(makeTaperedTube(topRailPts, 0.062, 18, 6, {
        profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0]
    }));
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, L.railH + 0.24, L.postSize, 0.016, 1, L.smoothness));
    const tallPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize * 1.12, L.railH + 0.78, L.postSize * 1.12, 0.018, 1, L.smoothness));
    const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPostCap * 2, 0.055, L.rPostCap * 2, 0.012, 1, 2.4));
    const collarGeo = makeRoundedBox(L.postSize + 0.024, 0.05, L.postSize + 0.024, 0.008, 1, 2.4);

    // Lantern geometries (used when hasLanternPosts is true)
    const lanternCapGeo = makeLatheProfile([
        [0, 0.0], [L.rLantern * 1.15, 0.015], [L.rLantern * 0.92, 0.06],
        [L.rLantern * 0.45, 0.11], [0.018, 0.14], [0, 0.155]
    ], 8);
    const lanternBaseGeo = makeLatheProfile([
        [0, 0.0], [L.rLantern * 0.55, 0.01], [L.rLantern * 0.88, 0.045], [0, 0.05]
    ], 8);
    const lanternCoreGeo = makeRoundedBox(L.rLantern * 1.05, 0.15, L.rLantern * 1.05, 0.024, 1, 2.2);
    const finialGeo = makeLatheProfile([
        [0, 0.0], [0.032, 0.018], [0.018, 0.055], [0.036, 0.088], [0, 0.12]
    ], 8);

    let plaqueHostPost = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const curb = markNamedPart(makeMesh(`bridge_curb_${tag}`, curbGeo, matWoodDark));
        curb.position.set(sgn * (L.deckW * 0.5 - 0.12), 0, 0);
        animGroup.add(curb);

        const midRail = makeMesh(`bridge_midrail_${tag}`, midRailGeo, matWoodMain);
        midRail.position.set(sgn * L.railX, 0, 0);
        animGroup.add(midRail);

        const topRail = markNamedPart(makeMesh(`bridge_handrail_${tag}`, topRailGeo, matWoodTrim));
        topRail.position.set(sgn * L.railX, 0, 0);
        animGroup.add(topRail);

        for (let i = 0; i < postZs.length; i++) {
            const pz = postZs[i];
            const py = evalDeckY(pz);
            const isCorner = i === 0 || i === postZs.length - 1;
            const useTall = isCorner && hasLanternPosts;
            const postH = useTall ? L.railH + 0.78 : L.railH + 0.24;
            const postTopY = py - 0.14 + postH;

            const post = markNamedPart(makeMesh(
                `bridge_post_${tag}_${i + 1}`,
                useTall ? tallPostGeo : postGeo,
                isCorner ? matWoodDark : matWoodMain
            ));
            post.position.set(sgn * L.railX, py - 0.14 + postH * 0.5, pz);
            animGroup.add(post);

            if (sgn > 0 && i === postZs.length - 1) plaqueHostPost = post;

            const cap = makeMesh(`bridge_post_cap_${tag}_${i + 1}`, postCapGeo, matWoodDark);
            cap.position.set(sgn * L.railX, postTopY + 0.02, pz);
            animGroup.add(cap);

            const collar = makeMesh(`bridge_post_collar_${tag}_${i + 1}`, collarGeo, matIron);
            collar.position.set(sgn * L.railX, py + 0.08, pz);
            animGroup.add(collar);

            if (i === 2) {
                const finial = makeMesh(`bridge_center_finial_${tag}`, finialGeo, matBrass);
                finial.position.set(sgn * L.railX, postTopY + 0.042, pz);
                animGroup.add(finial);
            }

            if (useTall) {
                const inward = -sgn;
                const brPts = [
                    [sgn * L.railX, postTopY - 0.06, pz],
                    [sgn * L.railX + inward * 0.16, postTopY + 0.08, pz],
                    [sgn * L.railX + inward * 0.28, postTopY + 0.04, pz],
                    [sgn * L.railX + inward * 0.28, postTopY - 0.05, pz]
                ];
                const brGeo = makeTaperedTube(brPts, L.rBracket, 10, 6);
                animGroup.add(makeMesh(`bridge_lantern_bracket_${tag}_${i + 1}`, brGeo, matIron));
                brGeo.dispose();

                const lx = sgn * L.railX + inward * 0.28;
                const ly = postTopY - 0.18;
                const lCap = makeMesh(`bridge_lantern_cap_${tag}_${i + 1}`, lanternCapGeo, matIron);
                lCap.position.set(lx, ly + 0.065, pz);
                animGroup.add(lCap);

                const lCore = markNamedPart(makeMesh(`bridge_lantern_glow_${tag}_${i + 1}`, lanternCoreGeo, matGlow, false));
                lCore.position.set(lx, ly, pz);
                animGroup.add(lCore);

                const lBase = makeMesh(`bridge_lantern_base_${tag}_${i + 1}`, lanternBaseGeo, matBrass);
                lBase.position.set(lx, ly - 0.105, pz);
                animGroup.add(lBase);
            }

            // Diagonal truss X-braces between adjacent posts
            if (i < postZs.length - 1) {
                const zNext = postZs[i + 1];
                const yNext = evalDeckY(zNext);
                const xR = sgn * L.railX;
                makeStrutBetween(
                    `bridge_truss_a_${tag}_${i + 1}`,
                    [xR, py + 0.12, pz],
                    [xR, yNext + L.railH * 0.82, zNext],
                    0.026,
                    matWoodDark,
                    { embed: 0.025, radialSeg: 6, parent: animGroup }
                );
                makeStrutBetween(
                    `bridge_truss_b_${tag}_${i + 1}`,
                    [xR, py + L.railH * 0.82, pz],
                    [xR, yNext + 0.12, zNext],
                    0.024,
                    matWoodDark,
                    { embed: 0.025, radialSeg: 6, parent: animGroup }
                );
            }
        }
    }
    curbGeo.dispose();
    midRailGeo.dispose();
    topRailGeo.dispose();
    postGeo.dispose();
    tallPostGeo.dispose();
    postCapGeo.dispose();
    collarGeo.dispose();
    lanternCapGeo.dispose();
    lanternBaseGeo.dispose();
    lanternCoreGeo.dispose();
    finialGeo.dispose();

    // 5. Asymmetric Hero Diorama Accents (Carved Sign Plaque, Coiled Mooring Rope, Moss Tufts)
    if (plaqueHostPost) {
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.26, 0.045, 0.010, 1, 2.4));
        const plaque = markNamedPart(makeMesh('bridge_river_plaque', plaqueGeo, matWoodDark));
        plaque.position.set(L.railX + 0.02, evalDeckY(2.42) + 0.56, 2.51);
        animGroup.add(plaque);
        mountSurfaceDecal('bridge_river_plaque_decal', plaque, matPlaqueDecal, [0.31, 0.21], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
        plaqueGeo.dispose();
    }

    // Coiled mooring rope on rear-right abutment wing
    const ropeCoilPts = [];
    for (let i = 0; i <= 18; i++) {
        const a = (i / 18) * Math.PI * 3.6;
        const rad = 0.06 + (i / 18) * 0.075;
        ropeCoilPts.push([-L.abutW * 0.5 + 0.24 + Math.cos(a) * rad, L.deckBaseY + 0.155 + (i / 18) * 0.025, -L.halfSnap + 0.34 + Math.sin(a) * rad]);
    }
    const ropeGeo = makeTaperedTube(ropeCoilPts, L.rRope, 20, 6);
    animGroup.add(markNamedPart(makeMesh('bridge_mooring_rope', ropeGeo, matRope)));
    ropeGeo.dispose();

    // Sculpted moss tufts tucked at abutment stone corners
    const mossSpots = [
        [L.abutW * 0.5 - 0.14, L.deckBaseY + 0.01, -L.halfSnap + 0.22, 0.12],
        [-L.abutW * 0.5 + 0.16, L.deckBaseY + 0.01, L.halfSnap - 0.24, 0.14],
        [L.abutW * 0.5 - 0.28, L.deckBaseY + 0.12, L.halfSnap - 0.38, 0.09]
    ];
    for (let i = 0; i < mossSpots.length; i++) {
        const [mx, my, mz, mr] = mossSpots[i];
        const mossGeo = makeSmoothBlob(mr, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.25, scaleY: 0.55, scaleZ: 1.15, seed: 101 + i });
        const moss = makeMesh(`bridge_moss_tuft_${i + 1}`, mossGeo, matMoss);
        moss.position.set(mx, my, mz);
        animGroup.add(moss);
        mossGeo.dispose();
    }

    // 6. Standard Modular Road/Bridge Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckBaseY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckBaseY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(animGroup, { name: 'col_bridge_span', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
// Asset: wooden_dock | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi weathered maritime wooden pier on a rounded water & shore diorama plinth
// with tapered timber pilings, cross-bracing, individual planks, boarding ladder, rope rail & harbor lantern.

export const meta = {
    id: 'wooden_dock',
    name: 'Wooden Dock',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['dock', 'pier', 'wooden', 'harbor', 'maritime', 'pirate', 'waterfront', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_oak', options: ['weathered_oak', 'driftwood_slate', 'tropical_teak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pierLength: { type: 'number', group: 'proportion', default: 5.2, min: 4.2, max: 6.4, step: 0.2 },
        hasHarborGear: { type: 'boolean', group: 'structure', default: true },
        hasSideRail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Weathered Harbor Pier', values: { colorway: 'weathered_oak', accentColor: '', pierLength: 5.2, hasHarborGear: true, hasSideRail: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Fishing Jetty', values: { colorway: 'driftwood_slate', accentColor: '', pierLength: 4.2, hasHarborGear: false, hasSideRail: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Tropical Wharf', values: { colorway: 'tropical_teak', accentColor: '', pierLength: 6.4, hasHarborGear: true, hasSideRail: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Night Pier', values: { colorway: 'weathered_oak', accentColor: '#FF9E2C', pierLength: 5.2, hasHarborGear: true, hasSideRail: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Long Driftwood Walkway', values: { colorway: 'driftwood_slate', accentColor: '#00E5FF', pierLength: 5.8, hasHarborGear: false, hasSideRail: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pirate_rowboat', 'harbor_lighthouse', 'wooden_cargo_crate', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_oak', 'driftwood_slate', 'tropical_teak'], 'weathered_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pierLength = clamp(options.pierLength, 4.2, 6.4, 5.2);
    const hasHarborGear = options.hasHarborGear !== undefined ? Boolean(options.hasHarborGear) : true;
    const hasSideRail = options.hasSideRail !== undefined ? Boolean(options.hasSideRail) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pierLength, hasHarborGear, hasSideRail, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_oak: { plank: '#9C6B3F', plankAlt: '#8B5D35', timber: '#634022', water: '#2A8FA8', shore: '#DFC086', stone: '#76808C', rope: '#C9B082', glow: '#FF9E2C' },
        driftwood_slate: { plank: '#8F8476', plankAlt: '#7D7468', timber: '#544E47', water: '#2C6F8C', shore: '#C7B89E', stone: '#68717D', rope: '#BDB19A', glow: '#FFBE42' },
        tropical_teak: { plank: '#B3743B', plankAlt: '#9C602D', timber: '#6E3F1E', water: '#24B0B8', shore: '#EAD096', stone: '#838A92', rope: '#D6BE8E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pierLen = pierLength * S;
    const deckW = 2.55 * S;
    const baseRimH = 0.10 * S;
    const waterH = 0.20 * S;
    const waterTopY = baseRimH + waterH - 0.02 * S;
    const deckTopY = waterTopY + 0.72 * S;
    const plankH = 0.11 * S;
    const deckBotY = deckTopY - plankH;

    const L = strictLayout({
        S,
        pierLen,
        deckW,
        plinthW: deckW + 1.55 * S,
        plinthD: pierLen + 1.35 * S,
        baseRimH,
        waterH,
        waterTopY,
        deckTopY,
        deckBotY,
        plankH,
        stringerH: 0.18 * S,
        stringerW: 0.18 * S,
        rPiling: 0.145 * S,
        pilingX: deckW * 0.5 - 0.14 * S,
        bentCount: pierLength >= 5.5 ? 4 : 3,
        bollardTopY: deckTopY + 0.54 * S,
        railTopY: deckTopY + 0.88 * S,
        lanternPostTopY: deckTopY + 2.22 * S,
        shoreD: 1.15 * S,
        shoreH: 0.48 * S,
        hasHarborGear,
        hasSideRail
    });

    const wth = roleProfile.weatheringPreset || 'subtle';
    const matPlank = makeMat('mat_dock_plank', 'wood_natural', { color: pal.plank, roughness: 0.74, metalness: 0.02, weathering: wth });
    const matPlankAlt = makeMat('mat_dock_plank_alt', 'wood_natural', { color: pal.plankAlt, roughness: 0.76, metalness: 0.02, weathering: wth });
    const matTimber = makeMat('mat_dock_timber', 'wood_natural', { color: pal.timber, roughness: 0.78, metalness: 0.03, weathering: wth });
    const matWater = makeMat('mat_dock_water', 'primary_surface', { color: pal.water, roughness: 0.14, metalness: 0.12 });
    const matFoam = makeMat('mat_dock_foam', 'secondary_trim', { color: '#EEF5FB', roughness: 0.52, metalness: 0.02 });
    const matShore = makeMat('mat_dock_shore', 'stone_mineral', { color: pal.shore, roughness: 0.89, metalness: 0.02 });
    const matStone = makeMat('mat_dock_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRope = makeMat('mat_dock_rope', 'cloth_accent', { color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matIron = makeMat('mat_dock_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_dock_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matLanternGlow = makeMat('mat_dock_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_plank) matByName.mat_dock_plank.color.set(p.plank);
        if (matByName.mat_dock_plank_alt) matByName.mat_dock_plank_alt.color.set(p.plankAlt);
        if (matByName.mat_dock_timber) matByName.mat_dock_timber.color.set(p.timber);
        if (matByName.mat_dock_water) matByName.mat_dock_water.color.set(p.water);
        if (matByName.mat_dock_shore) matByName.mat_dock_shore.color.set(p.shore);
        if (matByName.mat_dock_stone) matByName.mat_dock_stone.color.set(p.stone);
        if (matByName.mat_dock_rope) matByName.mat_dock_rope.color.set(p.rope);
        if (matByName.mat_dock_lantern_glow) {
            matByName.mat_dock_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_dock_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_dock_lantern_glow, g, 1.65);
        }
    });

    // 1. Miniature Diorama Base Rim & Water Plinth (stepped to prevent coplanar Z-fighting)
    const baseRim = markNamedPart(makeMesh(
        'dock_base_rim',
        makeRoundedBox(L.plinthW + 0.06 * S, L.baseRimH, L.plinthD + 0.06 * S, 0.05 * S, 2, 2.4),
        matShore
    ));
    baseRim.position.set(0, L.baseRimH * 0.5, 0);
    animGroup.add(baseRim);

    const waterPlinth = markNamedPart(makeMesh(
        'dock_water_plinth',
        makeRoundedBox(L.plinthW - 0.04 * S, L.waterH, L.plinthD - 0.04 * S, 0.06 * S, 2, 2.35),
        matWater
    ));
    waterPlinth.position.set(0, L.baseRimH - 0.02 * S + L.waterH * 0.5, 0);
    animGroup.add(waterPlinth);

    // 2. Shoreline Bank, Rocks & Approach Steps at rear (-Z)
    const shoreZ = -L.plinthD * 0.5 + L.shoreD * 0.5 + 0.04 * S;
    const shoreBank = markNamedPart(makeMesh(
        'dock_shore_bank',
        makeRoundedBox(L.plinthW - 0.14 * S, L.shoreH, L.shoreD, 0.14 * S, 2, 2.25, 0.90),
        matShore
    ));
    shoreBank.position.set(0, L.baseRimH + L.shoreH * 0.5 - 0.01 * S, shoreZ);
    animGroup.add(shoreBank);

    const shoreFoam = makeMesh(
        'dock_shore_foam',
        makeRoundedBox(L.plinthW - 0.24 * S, 0.04 * S, 0.22 * S, 0.02 * S, 1, 2.4),
        matFoam, false
    );
    shoreFoam.position.set(0, L.waterTopY + 0.004 * S, shoreZ + L.shoreD * 0.5 + 0.02 * S);
    animGroup.add(shoreFoam);

    const rockGeoA = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.05, seed: 11 });
    const rockGeoB = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.15, scaleY: 0.80, scaleZ: 1.22, seed: 23 });
    const rockL = makeMesh('dock_shore_rock_l', rockGeoA, matStone);
    rockL.position.set(L.deckW * 0.5 + 0.34 * S, L.baseRimH + L.shoreH * 0.72, shoreZ + 0.10 * S);
    rockL.rotation.y = 0.42;
    const rockR = makeMesh('dock_shore_rock_r', rockGeoB, matStone);
    rockR.position.set(-(L.deckW * 0.5 + 0.30 * S), L.baseRimH + L.shoreH * 0.68, shoreZ + 0.18 * S);
    rockR.rotation.y = -0.58;
    animGroup.add(rockL, rockR);
    rockGeoA.dispose(); rockGeoB.dispose();

    const stepW = L.deckW * 0.72;
    const stepD = 0.30 * S;
    const stepH = 0.12 * S;
    for (let si = 0; si < 2; si++) {
        const stepMesh = makeMesh(
            `dock_entry_step_${si + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(stepW - si * 0.06 * S, stepH, stepD, 0.025 * S, 1, 2.5)),
            si === 0 ? matTimber : matPlank
        );
        stepMesh.position.set(
            0,
            L.baseRimH + L.shoreH + (si === 0 ? 0.06 * S : 0.22 * S),
            -L.pierLen * 0.5 - 0.26 * S + si * 0.18 * S
        );
        animGroup.add(stepMesh);
    }

    // 3. Structural Pilings, Iron Collars, Foam Rings & Diagonal X-Bracing
    const rPiling = L.rPiling;
    const zFirstBent = -L.pierLen * 0.5 + 0.42 * S;
    const zLastBent = L.pierLen * 0.5 - 0.36 * S;
    const bentZs = [];
    for (let b = 0; b < L.bentCount; b++) {
        const u = L.bentCount > 1 ? b / (L.bentCount - 1) : 0.5;
        bentZs.push(zFirstBent + u * (zLastBent - zFirstBent));
    }

    const pilingBaseY = L.baseRimH * 0.5;
    const makePilingGeo = (topY) => {
        const h = topY - pilingBaseY;
        const rBot = rPiling * 1.12;
        const rTop = rPiling * 0.94;
        return makeLatheProfile([
            [0, 0],
            [rBot, 0],
            [rBot * 0.98, h * 0.22],
            [rPiling, h * 0.62],
            [rTop, h - 0.06 * S],
            [rTop * 0.84, h - 0.015 * S],
            [rTop * 0.45, h],
            [0, h]
        ], lodSeg(12, 8));
    };

    const stdPilingGeo = makePilingGeo(L.bollardTopY);
    const railPilingGeo = makePilingGeo(L.railTopY + 0.10 * S);
    const lanternPilingGeo = makePilingGeo(L.lanternPostTopY);

    const collarGeo = makeLatheProfile([
        [0, 0],
        [rPiling * 1.07, 0],
        [rPiling * 1.10, 0.03 * S],
        [rPiling * 1.10, 0.09 * S],
        [rPiling * 1.07, 0.12 * S],
        [0, 0.12 * S]
    ], lodSeg(12, 8));

    const foamRingGeo = makeLatheProfile([
        [0, 0],
        [rPiling * 1.65, 0],
        [rPiling * 1.58, 0.025 * S],
        [rPiling * 1.12, 0.03 * S],
        [0, 0.03 * S]
    ], lodSeg(12, 8));

    const ropeWrapGeo = makeLatheProfile([
        [0, 0],
        [rPiling * 1.14, 0],
        [rPiling * 1.24, 0.045 * S],
        [rPiling * 1.20, 0.09 * S],
        [rPiling * 1.24, 0.135 * S],
        [rPiling * 1.14, 0.18 * S],
        [0, 0.18 * S]
    ], lodSeg(12, 8));

    for (let bi = 0; bi < bentZs.length; bi++) {
        const bz = bentZs[bi];
        const isFrontBent = bi === bentZs.length - 1;

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const px = sx * L.pilingX;
            const isLanternPost = L.hasHarborGear && isFrontBent && sx > 0;
            const isRailPost = L.hasSideRail && sx < 0;

            const chosenGeo = isLanternPost ? lanternPilingGeo : (isRailPost ? railPilingGeo : stdPilingGeo);
            const piling = markNamedPart(makeMesh(`dock_piling_${bi + 1}_${sideTag}`, chosenGeo, matTimber));
            piling.position.set(px, pilingBaseY, bz);
            piling.rotation.set((rand() - 0.5) * 0.03, rand() * Math.PI * 2, (rand() - 0.5) * 0.03);
            animGroup.add(piling);

            const collar = makeMesh(`dock_piling_collar_${bi + 1}_${sideTag}`, collarGeo, matIron);
            collar.position.set(px, (isRailPost ? L.railTopY - 0.06 * S : L.bollardTopY - 0.18 * S), bz);
            animGroup.add(collar);

            if (bz > shoreZ + L.shoreD * 0.45) {
                const foam = makeMesh(`dock_piling_foam_${bi + 1}_${sideTag}`, foamRingGeo, matFoam, false);
                foam.position.set(px, L.waterTopY - 0.008 * S, bz);
                animGroup.add(foam);
            }

            if ((isFrontBent && sx < 0) || (bi === 1 && sx > 0)) {
                const ropeWrap = makeMesh(`dock_piling_rope_${bi + 1}_${sideTag}`, ropeWrapGeo, matRope);
                ropeWrap.position.set(px, L.deckTopY + 0.12 * S, bz);
                animGroup.add(ropeWrap);
            }
        }

        // Transverse crossbeam under stringers (offset slightly in Y to prevent Z-fighting)
        const beamY = L.deckBotY - L.stringerH - 0.06 * S;
        const crossBeam = makeMesh(
            `dock_crossbeam_${bi + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.16 * S, 0.15 * S, 0.16 * S, 0.025 * S, 1, 2.5)),
            matTimber
        );
        crossBeam.position.set(0, beamY, bz);
        animGroup.add(crossBeam);

        // Diagonal structural X-bracing between left & right pilings
        if (bz > shoreZ + L.shoreD * 0.45) {
            const braceBotY = L.waterTopY + 0.06 * S;
            const braceTopY = beamY - 0.02 * S;
            makeStrutBetween(`dock_xbrace_${bi + 1}_a`, [-L.pilingX, braceBotY, bz - 0.04 * S], [L.pilingX, braceTopY, bz - 0.04 * S], 0.042 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
            makeStrutBetween(`dock_xbrace_${bi + 1}_b`, [L.pilingX, braceBotY, bz + 0.04 * S], [-L.pilingX, braceTopY, bz + 0.04 * S], 0.042 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        }
    }
    stdPilingGeo.dispose(); railPilingGeo.dispose(); lanternPilingGeo.dispose();
    collarGeo.dispose(); foamRingGeo.dispose(); ropeWrapGeo.dispose();

    // 4. Longitudinal Stringer Beams
    const stringerY = L.deckBotY - L.stringerH * 0.5 + 0.015 * S;
    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stringerW, L.stringerH, L.pierLen - 0.08 * S, 0.025 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const stringer = markNamedPart(makeMesh(`dock_stringer_${sx > 0 ? 'l' : 'r'}`, stringerGeo, matTimber));
        stringer.position.set(sx * (L.deckW * 0.34), stringerY, 0);
        animGroup.add(stringer);
    }
    stringerGeo.dispose();

    // 5. Individual Chunky Wooden Deck Planks & Iron Nail Heads
    const plankPitch = 0.32 * S;
    const plankCount = Math.max(12, Math.round(L.pierLen / plankPitch));
    const actualPitch = L.pierLen / plankCount;
    const plankD = actualPitch - 0.028 * S;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.plankH, plankD, 0.024 * S, 1, 2.45));
    const nailGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]], 6);

    for (let pi = 0; pi < plankCount; pi++) {
        const pz = -L.pierLen * 0.5 + (pi + 0.5) * actualPitch;
        const pMat = (pi % 3 === 1) ? matPlankAlt : matPlank;
        const plank = makeMesh(`dock_plank_${pi + 1}`, plankGeo, pMat);
        const jitterX = (rand() - 0.5) * 0.045 * S;
        const jitterY = (rand() - 0.5) * 0.012 * S;
        plank.position.set(jitterX, L.deckTopY - L.plankH * 0.5 + jitterY, pz);
        plank.rotation.set((rand() - 0.5) * 0.022, (rand() - 0.5) * 0.016, (rand() - 0.5) * 0.022);
        animGroup.add(plank);

        if (pi % 2 === 0) {
            for (const sx of [-1, 1]) {
                const nail = makeMesh(`dock_nail_${pi + 1}_${sx > 0 ? 'l' : 'r'}`, nailGeo, matIron, false);
                nail.position.set(sx * (L.deckW * 0.34) + jitterX, L.deckTopY - 0.004 * S + jitterY, pz);
                animGroup.add(nail);
            }
        }
    }
    plankGeo.dispose(); nailGeo.dispose();

    // Front (+Z) Bumper Beam & Rope Boat Fender
    const frontBumper = markNamedPart(makeMesh(
        'dock_front_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.14 * S, 0.16 * S, 0.14 * S, 0.03 * S, 2, 2.4)),
        matTimber
    ));
    frontBumper.position.set(0, L.deckTopY - 0.09 * S, L.pierLen * 0.5 + 0.05 * S);
    animGroup.add(frontBumper);

    const fenderGeo = makeLatheProfile([
        [0, 0], [0.07 * S, 0], [0.11 * S, 0.08 * S], [0.11 * S, 0.28 * S], [0.07 * S, 0.36 * S], [0, 0.36 * S]
    ], lodSeg(10, 8));
    for (const fx of [-0.52 * S, 0.52 * S]) {
        const fender = makeMesh(`dock_fender_${fx > 0 ? 'l' : 'r'}`, fenderGeo, matRope);
        fender.position.set(fx, L.deckTopY - 0.42 * S, L.pierLen * 0.5 + 0.12 * S);
        animGroup.add(fender);
        makeStrutBetween(`dock_fender_cord_${fx > 0 ? 'l' : 'r'}`, [fx, L.deckTopY - 0.08 * S, L.pierLen * 0.5 + 0.08 * S], [fx, L.deckTopY - 0.10 * S, L.pierLen * 0.5 + 0.12 * S], 0.016 * S, matRope, { parent: animGroup, embed: 0.02 * S });
    }
    fenderGeo.dispose();

    // 6. Side Boarding Ladder on +X Mooring Side
    const ladderX = L.deckW * 0.5 + 0.06 * S;
    const ladderZMid = 0.25 * S;
    const ladderHalfSpan = 0.26 * S;
    const ladderBotY = L.baseRimH + 0.04 * S;
    const ladderTopY = L.deckTopY + 0.24 * S;
    for (const dz of [-ladderHalfSpan, ladderHalfSpan]) {
        makeStrutBetween(
            `dock_ladder_stile_${dz > 0 ? 'f' : 'b'}`,
            [ladderX, ladderBotY, ladderZMid + dz],
            [ladderX, ladderTopY, ladderZMid + dz],
            0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S }
        );
        makeStrutBetween(
            `dock_ladder_bracket_${dz > 0 ? 'f' : 'b'}`,
            [L.deckW * 0.5 - 0.04 * S, L.deckTopY - 0.06 * S, ladderZMid + dz],
            [ladderX, L.deckTopY - 0.06 * S, ladderZMid + dz],
            0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S }
        );
    }
    for (let ri = 0; ri < 4; ri++) {
        const ry = L.waterTopY + 0.08 * S + ri * 0.22 * S;
        makeStrutBetween(
            `dock_ladder_rung_${ri + 1}`,
            [ladderX, ry, ladderZMid - ladderHalfSpan],
            [ladderX, ry, ladderZMid + ladderHalfSpan],
            0.026 * S, matPlank, { parent: animGroup, embed: 0.02 * S }
        );
    }

    // 7. Structure Knob A: Side Safety Rail & Sagging Maritime Rope (-X side)
    if (L.hasSideRail) {
        const railX = -L.pilingX;
        const topRailLen = zLastBent - zFirstBent + 0.16 * S;
        const topRail = markNamedPart(makeMesh(
            'dock_side_top_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.10 * S, topRailLen, 0.022 * S, 1, 2.5)),
            matTimber
        ));
        topRail.position.set(railX, L.railTopY, (zFirstBent + zLastBent) * 0.5);
        animGroup.add(topRail);

        for (let bi = 0; bi < bentZs.length - 1; bi++) {
            const z0 = bentZs[bi];
            const z1 = bentZs[bi + 1];
            const zMid = (z0 + z1) * 0.5;
            const rPts = [];
            for (let k = 0; k <= 6; k++) {
                const u = k / 6;
                const sag = Math.sin(u * Math.PI) * 0.14 * S;
                rPts.push([railX, L.deckTopY + 0.48 * S - sag, z0 + u * (z1 - z0)]);
            }
            const ropeSwag = makeMesh(`dock_rail_rope_${bi + 1}`, makeTaperedTube(rPts, 0.032 * S, 14, 7), matRope);
            animGroup.add(ropeSwag);

            // Intermediate vertical baluster bridging top rail to deck
            makeStrutBetween(
                `dock_rail_baluster_${bi + 1}`,
                [railX, L.deckTopY - 0.02 * S, zMid],
                [railX, L.railTopY, zMid],
                0.038 * S, matTimber, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }

    // 8. Structure Knob B: Hero Asymmetric Harbor Lantern Post, Hanging Compass Sign, Crate, Barrel & Rope Coil
    if (L.hasHarborGear) {
        const postX = L.pilingX;
        const postZ = zLastBent;

        // Iron Lantern Arm & Hanging Harbor Lantern (extending inward/forward clear of piling)
        const armY = L.lanternPostTopY - 0.18 * S;
        const lanternX = postX - 0.46 * S;
        const lanternZ = postZ + 0.10 * S;
        makeStrutBetween('dock_lantern_arm', [postX, armY, postZ], [lanternX - 0.06 * S, armY + 0.06 * S, lanternZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('dock_lantern_brace', [postX, armY - 0.34 * S, postZ], [postX - 0.24 * S, armY + 0.02 * S, postZ + 0.05 * S], 0.020 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('dock_lantern_hook', [lanternX, armY + 0.05 * S, lanternZ], [lanternX, armY - 0.14 * S, lanternZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanternCapY = armY - 0.14 * S;
        const lanternCap = markNamedPart(makeMesh(
            'dock_lantern_cap',
            makeLatheProfile([[0, 0], [0.16 * S, 0], [0.12 * S, 0.06 * S], [0.05 * S, 0.12 * S], [0, 0.14 * S]], 8),
            matIron
        ));
        lanternCap.position.set(lanternX, lanternCapY - 0.10 * S, lanternZ);
        animGroup.add(lanternCap);

        const lanternCore = markNamedPart(makeMesh(
            'dock_lantern_core',
            makeLatheProfile([[0, 0], [0.095 * S, 0], [0.11 * S, 0.12 * S], [0.095 * S, 0.24 * S], [0, 0.24 * S]], 8),
            matLanternGlow, false
        ));
        lanternCore.position.set(lanternX, lanternCapY - 0.34 * S, lanternZ);
        animGroup.add(lanternCore);

        const lanternBase = makeMesh(
            'dock_lantern_base',
            makeLatheProfile([[0, 0], [0.04 * S, 0], [0.13 * S, 0.04 * S], [0.14 * S, 0.07 * S], [0, 0.07 * S]], 8),
            matIron
        );
        lanternBase.position.set(lanternX, lanternCapY - 0.40 * S, lanternZ);
        animGroup.add(lanternBase);

        // Twin-Chain Hanging Maritime Compass Signboard on outer +X bracket of lantern post
        const signArmY = L.lanternPostTopY - 0.62 * S;
        const signX = postX + 0.40 * S;
        makeStrutBetween('dock_sign_bracket', [postX, signArmY, postZ], [postX + 0.72 * S, signArmY, postZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh(
            'dock_harbor_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.44 * S, 0.08 * S, 0.02 * S, 2, 2.45)),
            matPlank
        ));
        signBoard.position.set(signX, signArmY - 0.36 * S, postZ);
        animGroup.add(signBoard);
        for (const dx of [-0.17 * S, 0.17 * S]) {
            makeStrutBetween(`dock_sign_chain_${dx > 0 ? 'o' : 'i'}`, [signX + dx, signArmY, postZ], [signX + dx, signArmY - 0.16 * S, postZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        const compassDecalMat = makeCanvasDecal('mat_dock_compass_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.timber, primaryColor: '#E8C26A', accentColor: pal.water });
        }, { width: 512, height: 512, roughness: 0.40, metalness: 0.16 });
        mountSurfaceDecal('dock_sign_compass_f', signBoard, compassDecalMat, [0.38 * S, 0.36 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });
        mountSurfaceDecal('dock_sign_compass_b', signBoard, compassDecalMat, [0.38 * S, 0.36 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: animGroup });

        // Cargo Crate & Sea Barrel seated on rear-left (-X, -Z) deck
        const crateS = 0.62 * S;
        const crateX = -L.deckW * 0.24;
        const crateZ = -L.pierLen * 0.24;
        const crateBody = markNamedPart(makeMesh(
            'dock_cargo_crate',
            bakeConvexEdgeHighlight(makeRoundedBox(crateS, crateS, crateS, 0.03 * S, 2, 2.5)),
            matPlankAlt
        ));
        crateBody.position.set(crateX, L.deckTopY + crateS * 0.5 - 0.01 * S, crateZ);
        crateBody.rotation.y = 0.18;
        animGroup.add(crateBody);

        const crateBand = makeMesh(
            'dock_crate_band',
            makeRoundedBox(crateS + 0.03 * S, 0.09 * S, crateS + 0.03 * S, 0.015 * S, 1, 2.5),
            matIron
        );
        crateBand.position.set(crateX, L.deckTopY + crateS * 0.5 - 0.01 * S, crateZ);
        crateBand.rotation.y = 0.18;
        animGroup.add(crateBand);

        const rBarrel = 0.24 * S;
        const barrelH = 0.68 * S;
        const barrelX = crateX + 0.56 * S;
        const barrelZ = crateZ - 0.20 * S;
        const barrel = markNamedPart(makeMesh(
            'dock_sea_barrel',
            makeLatheProfile([
                [0, 0], [rBarrel * 0.84, 0], [rBarrel * 1.04, barrelH * 0.35],
                [rBarrel * 1.06, barrelH * 0.52], [rBarrel * 1.02, barrelH * 0.72],
                [rBarrel * 0.84, barrelH], [0, barrelH]
            ], lodSeg(14, 10)),
            matTimber
        ));
        barrel.position.set(barrelX, L.deckTopY - 0.01 * S, barrelZ);
        animGroup.add(barrel);

        const hoopGeo = makeLatheProfile([[0, 0], [rBarrel * 1.06, 0], [rBarrel * 1.08, 0.045 * S], [0, 0.045 * S]], lodSeg(14, 10));
        for (const hy of [barrelH * 0.22, barrelH * 0.74]) {
            const hoop = makeMesh(`dock_barrel_hoop_${hy > barrelH * 0.5 ? 't' : 'b'}`, hoopGeo, matBrass);
            hoop.position.set(barrelX, L.deckTopY + hy, barrelZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        // Coiled Mooring Rope seated near front-left mooring piling
        const coilX = -L.deckW * 0.26;
        const coilZ = zLastBent - 0.18 * S;
        const coilGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.26 * S, 0.04 * S], [0.23 * S, 0.08 * S],
            [0.24 * S, 0.12 * S], [0.18 * S, 0.15 * S], [0.07 * S, 0.15 * S], [0, 0.11 * S]
        ], lodSeg(14, 10));
        const ropeCoil = markNamedPart(makeMesh('dock_rope_coil', coilGeo, matRope));
        ropeCoil.position.set(coilX, L.deckTopY - 0.008 * S, coilZ);
        animGroup.add(ropeCoil);
        coilGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.deckTopY, L.pierLen * 0.5], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('cargo_slot_1', animGroup, [L.deckW * 0.20, L.deckTopY, -L.pierLen * 0.12], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_dock_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.waterTopY * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.waterTopY * 0.5, L.plinthD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_dock_deck', type: 'box', parentNode: animGroup,
        center: [0, (L.waterTopY + L.deckTopY) * 0.5, 0],
        halfExtents: [L.deckW * 0.5 + 0.08 * S, (L.deckTopY - L.waterTopY) * 0.5, L.pierLen * 0.5 + 0.06 * S],
        layer: 'architecture'
    });
    if (L.hasSideRail) {
        addCollider({
            name: 'col_dock_rail', type: 'box', parentNode: animGroup,
            center: [-L.pilingX, (L.deckTopY + L.railTopY) * 0.5, (zFirstBent + zLastBent) * 0.5],
            halfExtents: [0.14 * S, (L.railTopY - L.deckTopY) * 0.5, (zLastBent - zFirstBent) * 0.5 + 0.12 * S],
            layer: 'architecture'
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
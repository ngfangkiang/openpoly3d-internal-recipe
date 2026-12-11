// Asset: swamp_wooden_boardwalk | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
// Weathered vinyl_chibi swamp marsh wooden boardwalk diorama with timber pilings,
// tilted planks, rope handrails, hanging harbor lantern, trail sign, lily pads & cattails.

export const meta = {
    id: 'swamp_wooden_boardwalk',
    name: 'Swamp Wooden Boardwalk',
    pack: 'swamp_marsh',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['walkable_boardwalk', 'modular_crossing', 'night_lantern', 'swamp_diorama'],
    sceneTags: ['swamp', 'marsh', 'boardwalk', 'pier', 'wooden', 'bridge', 'bayou', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bayou_moss', options: ['bayou_moss', 'cypress_amber', 'misty_bog'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boardwalkWidth: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.4, step: 0.2 },
        plankCount: { type: 'number', group: 'structure', default: 10, min: 8, max: 14, step: 2 },
        hasLanternAndRailings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Bayou Lantern Walk',
            values: { colorway: 'bayou_moss', accentColor: '', boardwalkWidth: 2.0, plankCount: 10, hasLanternAndRailings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Narrow Marsh Footbridge',
            values: { colorway: 'bayou_moss', accentColor: '', boardwalkWidth: 1.6, plankCount: 8, hasLanternAndRailings: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Cypress Causeway',
            values: { colorway: 'cypress_amber', accentColor: '', boardwalkWidth: 2.4, plankCount: 14, hasLanternAndRailings: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Firefly Bog Crossing',
            values: { colorway: 'misty_bog', accentColor: '#7CFFB2', boardwalkWidth: 2.0, plankCount: 12, hasLanternAndRailings: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Weathered Pier',
            values: { colorway: 'cypress_amber', accentColor: '#FF9E2C', boardwalkWidth: 2.2, plankCount: 10, hasLanternAndRailings: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['swamp_stilt_hut', 'bayou_wooden_rowboat', 'swamp_cypress_tree', 'marsh_firefly_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bayou_moss', 'cypress_amber', 'misty_bog'], 'bayou_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boardwalkWidth = clamp(options.boardwalkWidth, 1.6, 2.4, 2.0);
    const plankCount = clampInt(options.plankCount, 8, 14, 10);
    const hasLanternAndRailings = options.hasLanternAndRailings !== undefined ? Boolean(options.hasLanternAndRailings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boardwalkWidth, plankCount, hasLanternAndRailings, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bayou_moss: {
            woodLight: '#9A6F46', woodDark: '#5E4229', mud: '#4F4639', water: '#3B6E5C',
            moss: '#4F8F45', reed: '#3D783B', cattail: '#5B3A24', rope: '#C9B182',
            iron: '#3B424A', lotus: '#F29CB0', glow: '#FF9E2C'
        },
        cypress_amber: {
            woodLight: '#AD7442', woodDark: '#6A4022', mud: '#5A4A38', water: '#466A56',
            moss: '#6A9943', reed: '#4E7D38', cattail: '#663C22', rope: '#D6BE8E',
            iron: '#45484E', lotus: '#FFD19C', glow: '#FFB347'
        },
        misty_bog: {
            woodLight: '#7D7265', woodDark: '#48453E', mud: '#3D423E', water: '#2F5C5B',
            moss: '#3F8259', reed: '#356E52', cattail: '#4E392B', rope: '#ABA089',
            iron: '#323A44', lotus: '#B8E8D4', glow: '#7CFFB2'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bayou_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smoothness: clamp(roleProfile.smoothness, 2.25, 2.6, 2.45),
        baseW: (boardwalkWidth + 1.55) * S,
        baseD: 4.55 * S,
        bedH: 0.16 * S,
        waterH: 0.14 * S,
        waterTopY: 0.30 * S,
        deckW: boardwalkWidth * S,
        deckL: 4.20 * S,
        deckY: 0.72 * S,
        plankH: 0.085 * S,
        plankCount,
        hasLanternAndRailings,
        stringerH: 0.13 * S,
        stringerW: 0.12 * S,
        rPiling: 0.095 * S,
        rPost: 0.075 * S,
        rRope: 0.026 * S,
        railH: 0.88 * S
    });

    const deckTopY = L.deckY + L.plankH * 0.5;
    const stringerY = L.deckY - L.plankH * 0.5 - L.stringerH * 0.5 + 0.012 * S;
    const pilingX = L.deckW * 0.5 - 0.14 * S;
    const pilingZs = [-1.62 * S, 0, 1.62 * S];

    const matWoodLight = makeMat('mat_swamp_wood_light', 'wood_natural', { color: pal.woodLight, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_swamp_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.82, metalness: 0.02, microKind: 'bark', weathering: 'subtle' });
    const matMud = makeMat('mat_swamp_mud', 'stone_mineral', { color: pal.mud, roughness: 0.92, metalness: 0.02 });
    const matWater = makeMat('mat_swamp_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.78, depthWrite: false, renderOrder: 2
    });
    const matMoss = makeMat('mat_swamp_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.02 });
    const matReed = makeMat('mat_swamp_reed', 'primary_surface', { color: pal.reed, roughness: 0.80, metalness: 0.02 });
    const matCattail = makeMat('mat_swamp_cattail', 'secondary_trim', { color: pal.cattail, roughness: 0.88, metalness: 0.02 });
    const matRope = makeMat('mat_swamp_rope', 'cloth_accent', { color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matIron = makeMat('mat_swamp_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matLotus = makeMat('mat_swamp_lotus', 'secondary_trim', { color: pal.lotus, roughness: 0.44, metalness: 0.02 });
    const matGlass = makeMat('mat_swamp_lantern_glass', 'glass_clear', {
        color: '#DCEEF5', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.48, depthWrite: false, renderOrder: 3
    });
    const matGlow = makeMat('mat_swamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bayou_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_swamp_wood_light) matByName.mat_swamp_wood_light.color.set(p.woodLight);
        if (matByName.mat_swamp_wood_dark) matByName.mat_swamp_wood_dark.color.set(p.woodDark);
        if (matByName.mat_swamp_mud) matByName.mat_swamp_mud.color.set(p.mud);
        if (matByName.mat_swamp_water) matByName.mat_swamp_water.color.set(p.water);
        if (matByName.mat_swamp_moss) matByName.mat_swamp_moss.color.set(p.moss);
        if (matByName.mat_swamp_reed) matByName.mat_swamp_reed.color.set(p.reed);
        if (matByName.mat_swamp_cattail) matByName.mat_swamp_cattail.color.set(p.cattail);
        if (matByName.mat_swamp_rope) matByName.mat_swamp_rope.color.set(p.rope);
        if (matByName.mat_swamp_iron) matByName.mat_swamp_iron.color.set(p.iron);
        if (matByName.mat_swamp_lotus) matByName.mat_swamp_lotus.color.set(p.lotus);
        if (matByName.mat_swamp_glow) {
            matByName.mat_swamp_glow.color.set(g);
            setDayEmissive(matByName.mat_swamp_glow, g, 0.28);
            setNightEmissive(matByName.mat_swamp_glow, g, 1.55);
        }
    });

    // 1. Swamp Diorama Plinth: Muddy Bed, Murky Water & Marsh Banks
    const mudBed = markNamedPart(makeMesh(
        'swamp_mud_bed',
        makeRoundedBox(L.baseW, L.bedH, L.baseD, 0.08 * S, 2, L.smoothness),
        matMud
    ));
    mudBed.position.set(0, L.bedH * 0.5, 0);
    animGroup.add(mudBed);

    const waterRimH = L.waterTopY - 0.02 * S;
    const waterRim = makeMesh(
        'swamp_mud_rim',
        makeRoundedBox(L.baseW - 0.04 * S, waterRimH, L.baseD - 0.04 * S, 0.09 * S, 2, L.smoothness),
        matMud
    );
    waterRim.position.set(0, waterRimH * 0.5, 0);
    animGroup.add(waterRim);

    const waterSlab = markNamedPart(makeMesh(
        'swamp_water_surface',
        makeRoundedBox(L.baseW - 0.22 * S, L.waterH, L.baseD - 0.22 * S, 0.06 * S, 2, L.smoothness),
        matWater,
        false
    ));
    waterSlab.position.set(0, L.bedH + L.waterH * 0.5 + 0.014 * S, 0);
    animGroup.add(waterSlab);

    const bankGeo = makeSmoothBlob(0.46 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.45, scaleY: 0.42, scaleZ: 0.92, seed: 11 });
    for (const [bi, bx, bz, ry, sc] of [
        [1, -(L.baseW * 0.34), L.baseD * 0.34, 0.4, 1.05],
        [2, L.baseW * 0.35, -(L.baseD * 0.32), -0.5, 0.95],
        [3, -(L.baseW * 0.36), -(L.baseD * 0.18), 0.9, 0.82]
    ]) {
        const bank = makeMesh(`swamp_mud_hummock_${bi}`, bankGeo, matMud);
        bank.position.set(bx, L.waterTopY - 0.02 * S, bz);
        bank.rotation.y = ry;
        bank.scale.setScalar(sc);
        animGroup.add(bank);

        const mossCap = makeMesh(`swamp_bank_moss_${bi}`, bankGeo, matMoss);
        mossCap.position.set(bx, L.waterTopY + 0.065 * S * sc, bz);
        mossCap.rotation.y = ry + 0.2;
        mossCap.scale.set(sc * 0.78, sc * 0.48, sc * 0.76);
        animGroup.add(mossCap);
    }
    bankGeo.dispose();

    // 2. Submerged Timber Pilings, Cross-Bearers, Stringers & Under-Deck Bracing
    const pilingH = L.deckY + 0.06 * S;
    const pilingGeo = makeLatheProfile([
        [0, 0],
        [L.rPiling * 1.18, 0.02 * S],
        [L.rPiling * 1.08, pilingH * 0.25],
        [L.rPiling * 0.96, pilingH * 0.65],
        [L.rPiling * 1.02, pilingH * 0.96],
        [L.rPiling * 0.88, pilingH],
        [0, pilingH]
    ], 10);
    const bandGeo = makeLatheProfile([
        [0, -0.022 * S],
        [L.rPiling * 1.12, -0.022 * S],
        [L.rPiling * 1.14, 0],
        [L.rPiling * 1.12, 0.022 * S],
        [0, 0.022 * S]
    ], 10);

    for (let zi = 0; zi < pilingZs.length; zi++) {
        const pz = pilingZs[zi];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * pilingX;
            const piling = makeMesh(`swamp_piling_${tag}_${zi + 1}`, pilingGeo, matWoodDark);
            piling.position.set(px, 0.02 * S, pz);
            piling.rotation.set((rand() - 0.5) * 0.04, rand() * Math.PI, (rand() - 0.5) * 0.04);
            animGroup.add(piling);

            const band = makeMesh(`swamp_piling_band_${tag}_${zi + 1}`, bandGeo, matIron);
            band.position.set(px, stringerY - 0.04 * S, pz);
            animGroup.add(band);
        }

        const bearer = makeMesh(
            `swamp_cross_bearer_${zi + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.06 * S, L.stringerH * 0.92, L.stringerW * 0.95, 0.018 * S, 1, L.smoothness)),
            matWoodDark
        );
        bearer.position.set(0, stringerY - L.stringerH * 0.55, pz);
        animGroup.add(bearer);
    }
    pilingGeo.dispose();
    bandGeo.dispose();

    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stringerW, L.stringerH, L.deckL - 0.08 * S, 0.02 * S, 1, L.smoothness));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stringer = markNamedPart(makeMesh(`swamp_stringer_${tag}`, stringerGeo, matWoodDark));
        stringer.position.set(sgn * (pilingX - 0.08 * S), stringerY, 0);
        animGroup.add(stringer);
    }
    stringerGeo.dispose();

    // Cross-bracing struts under front and rear bays
    for (const bz of [pilingZs[0], pilingZs[2]]) {
        makeStrutBetween(
            `swamp_brace_a_${bz > 0 ? 'f' : 'b'}`,
            [-pilingX, L.waterTopY - 0.06 * S, bz],
            [pilingX, stringerY - 0.06 * S, bz],
            0.036 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S, radialSeg: 7 }
        );
        makeStrutBetween(
            `swamp_brace_b_${bz > 0 ? 'f' : 'b'}`,
            [pilingX, L.waterTopY - 0.06 * S, bz],
            [-pilingX, stringerY - 0.06 * S, bz],
            0.036 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S, radialSeg: 7 }
        );
    }

    // 3. Individual Weathered Boardwalk Planks with Subtle Organic Micro-Tilts & Iron Bolts
    const plankPitch = L.deckL / L.plankCount;
    const plankD = plankPitch * 0.84;
    const nailGeo = makeRoundedBox(0.034 * S, 0.022 * S, 0.034 * S, 0.006 * S, 1, 2.5);
    const plankMossGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 1.35, scaleY: 0.28, scaleZ: 0.9, seed: 23 });

    for (let i = 0; i < L.plankCount; i++) {
        const pz = -L.deckL * 0.5 + (i + 0.5) * plankPitch;
        const wJitter = (rand() - 0.5) * 0.09 * S;
        const pW = L.deckW + wJitter;
        const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(pW, L.plankH, plankD, 0.016 * S, 1, L.smoothness));
        const pMat = (i % 3 === 1) ? matWoodDark : matWoodLight;
        const plank = makeMesh(`boardwalk_plank_${i + 1}`, plankGeo, pMat);
        const tiltZ = (rand() - 0.5) * 0.042;
        const tiltY = (rand() - 0.5) * 0.035;
        const yOff = (rand() - 0.5) * 0.010 * S;
        plank.position.set((rand() - 0.5) * 0.035 * S, L.deckY + yOff, pz);
        plank.rotation.set(0, tiltY, tiltZ);
        if (i === 0 || i === L.plankCount - 1) markNamedPart(plank);
        animGroup.add(plank);
        plankGeo.dispose();

        for (const sgn of [-1, 1]) {
            const nail = makeMesh(`plank_bolt_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, nailGeo, matIron);
            nail.position.set(sgn * (pilingX - 0.08 * S), L.deckY + yOff + L.plankH * 0.5 + 0.004 * S, pz);
            animGroup.add(nail);
        }

        if (i === 1 || i === Math.floor(L.plankCount * 0.5) || i === L.plankCount - 2) {
            const mSide = i % 2 === 0 ? 1 : -1;
            const mPad = makeMesh(`plank_moss_${i + 1}`, plankMossGeo, matMoss);
            mPad.position.set(mSide * (L.deckW * 0.42), deckTopY + 0.006 * S, pz);
            mPad.rotation.y = rand() * Math.PI;
            animGroup.add(mPad);
        }
    }
    nailGeo.dispose();
    plankMossGeo.dispose();

    // 4. Optional Rope Handrails, Lantern Gallows & Bayou Trail Signpost
    if (L.hasLanternAndRailings) {
        const postH = L.railH;
        const postGeo = makeLatheProfile([
            [0, 0],
            [L.rPost * 1.10, 0.02 * S],
            [L.rPost * 0.98, postH * 0.55],
            [L.rPost * 1.04, postH * 0.90],
            [L.rPost * 0.78, postH],
            [0, postH]
        ], 10);
        const lashingGeo = makeLatheProfile([
            [0, -0.032 * S],
            [L.rPost * 1.24, -0.024 * S],
            [L.rPost * 1.28, 0],
            [L.rPost * 1.24, 0.024 * S],
            [0, 0.032 * S]
        ], 10);
        const curbRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.085 * S, L.deckL - 0.24 * S, 0.016 * S, 1, L.smoothness));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * (L.deckW * 0.5 - 0.07 * S);

            const curbRail = makeMesh(`boardwalk_curb_rail_${tag}`, curbRailGeo, matWoodDark);
            curbRail.position.set(rx, deckTopY + 0.036 * S, 0);
            animGroup.add(curbRail);

            for (let zi = 0; zi < pilingZs.length; zi++) {
                const pz = pilingZs[zi];
                const post = makeMesh(`railing_post_${tag}_${zi + 1}`, postGeo, matWoodDark);
                post.position.set(rx, deckTopY - 0.04 * S, pz);
                post.rotation.z = sgn * (0.02 + (rand() - 0.5) * 0.04);
                if (zi === 1) markNamedPart(post);
                animGroup.add(post);

                const lash = makeMesh(`railing_lashing_${tag}_${zi + 1}`, lashingGeo, matRope);
                lash.position.set(rx, deckTopY + postH * 0.76, pz);
                animGroup.add(lash);
            }

            // Catenary hemp rope swags between consecutive posts
            for (let seg = 0; seg < 2; seg++) {
                const z0 = pilingZs[seg];
                const z1 = pilingZs[seg + 1];
                const ropeY = deckTopY + postH * 0.76;
                const sag = 0.14 * S;
                const pts = [];
                for (let k = 0; k <= 6; k++) {
                    const t = k / 6;
                    const z = z0 + (z1 - z0) * t;
                    const y = ropeY - Math.sin(t * Math.PI) * sag;
                    pts.push([rx, y, z]);
                }
                const rope = makeMesh(
                    `railing_rope_${tag}_${seg + 1}`,
                    makeTaperedTube(pts, L.rRope, 10, 6, { capEnds: true }),
                    matRope
                );
                animGroup.add(rope);
            }
        }
        postGeo.dispose();
        lashingGeo.dispose();
        curbRailGeo.dispose();

        // Hero Asymmetric Focal #1: Crooked Swamp Lantern Gallows (+X front-left)
        const galX = L.deckW * 0.5 - 0.05 * S;
        const galZ = pilingZs[2];
        const galH = 1.62 * S;
        const galPost = markNamedPart(makeMesh(
            'lantern_gallows_post',
            bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, galH, 0.13 * S, 0.024 * S, 1, L.smoothness, 0.90)),
            matWoodDark
        ));
        galPost.position.set(galX, deckTopY + galH * 0.5 - 0.04 * S, galZ);
        animGroup.add(galPost);

        const armLen = 0.54 * S;
        const armY = deckTopY + galH - 0.14 * S;
        const galArm = makeMesh(
            'lantern_gallows_arm',
            bakeConvexEdgeHighlight(makeRoundedBox(armLen, 0.095 * S, 0.095 * S, 0.018 * S, 1, L.smoothness)),
            matWoodDark
        );
        galArm.position.set(galX - armLen * 0.5 + 0.04 * S, armY, galZ);
        animGroup.add(galArm);

        makeStrutBetween(
            'lantern_gallows_brace',
            [galX - 0.03 * S, armY - 0.34 * S, galZ],
            [galX - 0.34 * S, armY - 0.02 * S, galZ],
            0.032 * S, matWoodDark, { parent: animGroup, embed: 0.025 * S, radialSeg: 7 }
        );

        const lanX = galX - armLen + 0.12 * S;
        const lanTopY = armY - 0.22 * S;
        makeStrutBetween(
            'lantern_hang_chain',
            [lanX, armY - 0.03 * S, galZ],
            [lanX, lanTopY + 0.02 * S, galZ],
            0.014 * S, matIron, { parent: animGroup, embed: 0.018 * S, radialSeg: 6 }
        );

        const rLantern = 0.13 * S;
        const lanCap = markNamedPart(makeMesh(
            'swamp_lantern_cap',
            makeLatheProfile([
                [0, 0],
                [rLantern * 1.18, 0],
                [rLantern * 0.78, 0.08 * S],
                [rLantern * 0.32, 0.13 * S],
                [0, 0.15 * S]
            ], 10),
            matIron
        ));
        lanCap.position.set(lanX, lanTopY - 0.11 * S, galZ);
        animGroup.add(lanCap);

        const lanBase = makeMesh(
            'swamp_lantern_base',
            makeLatheProfile([
                [0, -0.05 * S],
                [rLantern * 0.55, -0.04 * S],
                [rLantern * 0.96, 0],
                [rLantern * 0.92, 0.03 * S],
                [0, 0.03 * S]
            ], 10),
            matIron
        );
        lanBase.position.set(lanX, lanTopY - 0.36 * S, galZ);
        animGroup.add(lanBase);

        const lanGlass = makeMesh(
            'swamp_lantern_glass',
            makeLatheProfile([
                [0, 0],
                [rLantern * 0.76, 0.01 * S],
                [rLantern * 0.84, 0.12 * S],
                [rLantern * 0.76, 0.23 * S],
                [0, 0.24 * S]
            ], 10),
            matGlass,
            false
        );
        lanGlass.position.set(lanX, lanTopY - 0.34 * S, galZ);
        animGroup.add(lanGlass);

        const lanCore = makeMesh(
            'swamp_lantern_core',
            makeSmoothBlob(rLantern * 0.42, { wSeg: 8, hSeg: 8, amp: 0.08, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85, seed: 7 }),
            matGlow,
            false
        );
        lanCore.position.set(lanX, lanTopY - 0.23 * S, galZ);
        animGroup.add(lanCore);

        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cx = lanX + Math.cos(ang) * rLantern * 0.86;
            const cz = galZ + Math.sin(ang) * rLantern * 0.86;
            makeStrutBetween(
                `lantern_cage_bar_${ci + 1}`,
                [cx, lanTopY - 0.34 * S, cz],
                [cx, lanTopY - 0.10 * S, cz],
                0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
            );
        }

        // Hero Asymmetric Focal #2: Bayou Trail Signpost (-X rear-right)
        const signX = -(L.deckW * 0.5 - 0.06 * S);
        const signZ = pilingZs[0];
        const signPostH = 1.44 * S;
        const signPost = markNamedPart(makeMesh(
            'bayou_sign_post',
            bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, signPostH, 0.115 * S, 0.02 * S, 1, L.smoothness, 0.92)),
            matWoodDark
        ));
        signPost.position.set(signX, deckTopY + signPostH * 0.5 - 0.04 * S, signZ);
        animGroup.add(signPost);

        const signArmY = deckTopY + signPostH - 0.14 * S;
        const signArmEndX = signX + 0.62 * S;
        makeStrutBetween(
            'bayou_sign_arm',
            [signX - 0.02 * S, signArmY, signZ],
            [signArmEndX, signArmY, signZ],
            0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S, radialSeg: 6 }
        );

        const signBoardX = signX + 0.34 * S;
        const signBoardY = signArmY - 0.24 * S;
        const signBoard = markNamedPart(makeMesh(
            'bayou_sign_board',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.30 * S, 0.065 * S, 0.014 * S, 1, L.smoothness)),
            matWoodLight
        ));
        signBoard.position.set(signBoardX, signBoardY, signZ);
        animGroup.add(signBoard);

        for (const dx of [-0.16 * S, 0.16 * S]) {
            makeStrutBetween(
                `bayou_sign_chain_${dx > 0 ? 'l' : 'r'}`,
                [signBoardX + dx, signArmY, signZ],
                [signBoardX + dx, signBoardY + 0.14 * S, signZ],
                0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
            );
        }

        const signDecalMat = makeCanvasDecal('mat_bayou_sign_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
                bgColor: pal.woodDark, primaryColor: '#E8C47A', accentColor: pal.moss
            });
            ctx2d.fillStyle = '#FFF3D6';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAYOU', w * 0.5, h * 0.86, w * 0.82);
        }, { width: 512, height: 256, roughness: 0.48, metalness: 0.10 });
        mountSurfaceDecal('bayou_sign_face_f', signBoard, signDecalMat, [0.48 * S, 0.24 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });
        mountSurfaceDecal('bayou_sign_face_b', signBoard, signDecalMat, [0.48 * S, 0.24 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: animGroup });
    }

    // 5. Swamp Flora & Storytelling Details: Lily Pads, Lotus Blossoms, Cattails & Glowing Mushrooms
    const padPts = [];
    const rPad = 0.20 * S;
    for (let k = 0; k <= 12; k++) {
        const ang = 0.35 + (k / 12) * (Math.PI * 2 - 0.70);
        padPts.push([Math.cos(ang) * rPad, Math.sin(ang) * rPad]);
    }
    padPts.push([0, 0]);
    const lilyPadGeo = makeBeveledExtrude(padPts, 0.024 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.01 * S });
    const petalGeo = makeSmoothBlob(0.055 * S, { wSeg: 6, hSeg: 6, amp: 0.06, scaleX: 0.7, scaleY: 1.1, scaleZ: 0.55, seed: 31 });

    const padPlacements = [
        [L.deckW * 0.5 + 0.36 * S, 0.78 * S, 0.5, 1.05, true],
        [L.deckW * 0.5 + 0.48 * S, 0.32 * S, 2.1, 0.78, false],
        [-(L.deckW * 0.5 + 0.38 * S), 0.92 * S, -1.1, 0.96, false],
        [-(L.deckW * 0.5 + 0.42 * S), -0.68 * S, 1.4, 1.12, true],
        [L.deckW * 0.5 + 0.34 * S, -0.95 * S, -2.2, 0.88, false]
    ];
    for (let pi = 0; pi < padPlacements.length; pi++) {
        const [px, pz, ry, sc, hasLotus] = padPlacements[pi];
        const clampedX = clamp(px, -(L.baseW * 0.5 - 0.30 * S), L.baseW * 0.5 - 0.30 * S, px);
        const clampedZ = clamp(pz, -(L.baseD * 0.5 - 0.30 * S), L.baseD * 0.5 - 0.30 * S, pz);
        const pad = makeMesh(`swamp_lily_pad_${pi + 1}`, lilyPadGeo, matMoss);
        pad.position.set(clampedX, L.waterTopY + 0.010 * S, clampedZ);
        pad.rotation.y = ry;
        pad.scale.set(sc, 1, sc);
        animGroup.add(pad);

        if (hasLotus) {
            for (let li = 0; li < 5; li++) {
                const la = (li / 5) * Math.PI * 2;
                const petal = makeMesh(`swamp_lotus_petal_${pi + 1}_${li + 1}`, petalGeo, matLotus);
                petal.position.set(clampedX + Math.cos(la) * 0.036 * S, L.waterTopY + 0.042 * S, clampedZ + Math.sin(la) * 0.036 * S);
                petal.rotation.set(0.45, -la, 0);
                animGroup.add(petal);
            }
        }
    }
    lilyPadGeo.dispose();
    petalGeo.dispose();

    // Cattail / Bulrush Clumps tucked near marsh banks
    const cattailHeadGeo = makeLatheProfile([
        [0, 0],
        [0.032 * S, 0.02 * S],
        [0.038 * S, 0.11 * S],
        [0.032 * S, 0.20 * S],
        [0, 0.22 * S]
    ], 8);
    const reedClusters = [
        [-(L.baseW * 0.38), L.baseD * 0.34, 3],
        [L.baseW * 0.38, -(L.baseD * 0.32), 3],
        [-(L.baseW * 0.39), -(L.baseD * 0.16), 2]
    ];
    for (let ci = 0; ci < reedClusters.length; ci++) {
        const [cx, cz, count] = reedClusters[ci];
        for (let ri = 0; ri < count; ri++) {
            const ox = cx + (rand() - 0.5) * 0.24 * S;
            const oz = cz + (rand() - 0.5) * 0.24 * S;
            const rh = (0.72 + rand() * 0.34) * S;
            const leanX = (rand() - 0.5) * 0.16 * S;
            const leanZ = (rand() - 0.5) * 0.16 * S;
            const stalk = makeMesh(
                `swamp_reed_stalk_${ci + 1}_${ri + 1}`,
                makeTaperedTube([
                    [ox, L.bedH, oz],
                    [ox + leanX * 0.45, L.bedH + rh * 0.55, oz + leanZ * 0.45],
                    [ox + leanX, L.bedH + rh, oz + leanZ]
                ], [0.018 * S, 0.014 * S, 0.009 * S], 6, 6, { capEnds: true }),
                matReed
            );
            animGroup.add(stalk);

            const head = makeMesh(`swamp_cattail_head_${ci + 1}_${ri + 1}`, cattailHeadGeo, matCattail);
            head.position.set(ox + leanX * 0.82, L.bedH + rh * 0.72, oz + leanZ * 0.82);
            head.rotation.set(leanZ * 0.35, 0, -leanX * 0.35);
            animGroup.add(head);
        }
    }
    cattailHeadGeo.dispose();

    // Small Glowing Marsh Mushrooms on front-right piling bank (localized accent glow)
    const rMushroom = 0.068 * S;
    const mushCapGeo = makeLatheProfile([
        [0, 0],
        [rMushroom * 1.0, 0.008 * S],
        [rMushroom * 0.85, 0.042 * S],
        [rMushroom * 0.42, 0.064 * S],
        [0, 0.072 * S]
    ], 10);
    const mushStemGeo = makeLatheProfile([
        [0, 0],
        [rMushroom * 0.34, 0.01 * S],
        [rMushroom * 0.24, 0.075 * S],
        [0, 0.08 * S]
    ], 8);
    const mushAnchors = [
        [-(L.baseW * 0.31), L.baseD * 0.28, 1.0],
        [-(L.baseW * 0.26), L.baseD * 0.34, 0.72],
        [L.baseW * 0.32, -(L.baseD * 0.28), 0.85]
    ];
    for (let mi = 0; mi < mushAnchors.length; mi++) {
        const [mx, mz, ms] = mushAnchors[mi];
        const stem = makeMesh(`swamp_mushroom_stem_${mi + 1}`, mushStemGeo, matRope);
        stem.position.set(mx, L.waterTopY + 0.04 * S, mz);
        stem.scale.setScalar(ms);
        const cap = makeMesh(`swamp_mushroom_cap_${mi + 1}`, mushCapGeo, matGlow, false);
        cap.position.set(mx, L.waterTopY + 0.04 * S + 0.065 * S * ms, mz);
        cap.scale.setScalar(ms);
        animGroup.add(stem, cap);
    }
    mushCapGeo.dispose();
    mushStemGeo.dispose();

    // Coiled mooring rope on rear-left corner of deck for back_34 / top_down storytelling
    const coilPts = [];
    for (let k = 0; k <= 16; k++) {
        const t = k / 16;
        const ang = t * Math.PI * 4;
        const rad = (0.055 + t * 0.095) * S;
        coilPts.push([
            (L.deckW * 0.5 - 0.36 * S) + Math.cos(ang) * rad,
            deckTopY + 0.018 * S,
            (-L.deckL * 0.5 + 0.42 * S) + Math.sin(ang) * rad
        ]);
    }
    const ropeCoil = makeMesh('boardwalk_rope_coil', makeTaperedTube(coilPts, 0.018 * S, 16, 6, { capEnds: true }), matRope);
    animGroup.add(ropeCoil);

    // 6. Standard Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, deckTopY, -L.deckL * 0.5], [0, Math.PI, 0], { accepts: ['prop_small', 'character_npc'] });
    addSocket('exit_port', animGroup, [0, deckTopY, L.deckL * 0.5], [0, 0, 0], { accepts: ['prop_small', 'character_npc'] });
    addSocket('front_entry', animGroup, [0, deckTopY, L.deckL * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['character_npc'] });

    addCollider({
        name: 'col_swamp_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.waterTopY * 0.5, 0],
        halfExtents: [L.baseW * 0.5, L.waterTopY * 0.5, L.baseD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_boardwalk_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckY, 0],
        halfExtents: [L.deckW * 0.5, L.plankH * 0.5 + L.stringerH * 0.5, L.deckL * 0.5],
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
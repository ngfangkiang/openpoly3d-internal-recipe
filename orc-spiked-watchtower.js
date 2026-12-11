// Asset: orc_spiked_watchtower | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tapered stone-and-timber orc watchtower with cantilevered spiked deck, flared hide roof,
// recessed iron-bound hatch, skinned clan war banner, hanging brazier, and tribal shield emblems.

export const meta = {
    id: 'orc_spiked_watchtower',
    name: 'Orc Spiked Watchtower',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.7, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_tower', 'night_beacon', 'equippable_sockets', 'skinned_banner'],
    sceneTags: ['orc', 'watchtower', 'fortification', 'spiked', 'rts', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_horde', options: ['crimson_horde', 'iron_ash', 'swamp_clan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 6.0, step: 0.4 },
        spikeDensity: { type: 'select', group: 'structure', default: 'heavy', options: ['light', 'heavy'] },
        hasWarBannerAndBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Horde Tower',
            values: { colorway: 'crimson_horde', accentColor: '', towerHeight: 4.8, spikeDensity: 'heavy', hasWarBannerAndBrazier: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Scout Post',
            values: { colorway: 'iron_ash', accentColor: '', towerHeight: 3.8, spikeDensity: 'light', hasWarBannerAndBrazier: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Warchief Spire',
            values: { colorway: 'crimson_horde', accentColor: '', towerHeight: 6.0, spikeDensity: 'heavy', hasWarBannerAndBrazier: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Signal Beacon',
            values: { colorway: 'iron_ash', accentColor: '#FF6B1A', towerHeight: 5.2, spikeDensity: 'heavy', hasWarBannerAndBrazier: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Swamp Clan Lookout',
            values: { colorway: 'swamp_clan', accentColor: '#7DFF3B', towerHeight: 4.4, spikeDensity: 'light', hasWarBannerAndBrazier: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orc_spiked_barricade', 'orc_war_barracks', 'orc_raider_grunt', 'orc_catapult_siege'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSubdividedSheet, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_horde', 'iron_ash', 'swamp_clan'], 'crimson_horde');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.8, 6.0, 4.8);
    const spikeDensity = pick(options.spikeDensity, ['light', 'heavy'], 'heavy');
    const hasWarBannerAndBrazier = options.hasWarBannerAndBrazier !== undefined ? Boolean(options.hasWarBannerAndBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, spikeDensity, hasWarBannerAndBrazier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_horde: {
            plinth: '#5A5550', stone: '#6E737D', timber: '#865834', timberDark: '#59371E',
            hide: '#A83238', iron: '#3A404A', bone: '#E8DEC8', glow: '#FF8C24', bannerTrim: '#E2B24A'
        },
        iron_ash: {
            plinth: '#4C4F54', stone: '#636A75', timber: '#6E533B', timberDark: '#473322',
            hide: '#4E5866', iron: '#2F353E', bone: '#DDD5C4', glow: '#FF6B1A', bannerTrim: '#C98A3A'
        },
        swamp_clan: {
            plinth: '#525949', stone: '#667068', timber: '#7A5B36', timberDark: '#4D381F',
            hide: '#3C6E47', iron: '#38413D', bone: '#E4DFC8', glow: '#7DFF3B', bannerTrim: '#D6B652'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_horde;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const terraceH = 0.14 * S;
    const baseH = 1.62 * S;
    const shaftH = (towerHeight - 2.35) * S;
    const deckH = 0.24 * S;
    const parapetH = 0.88 * S;
    const roofPostH = 1.48 * S;

    const L = strictLayout({
        S,
        plinthW: 4.15 * S, plinthH, plinthD: 4.15 * S,
        terraceW: 3.65 * S, terraceH, terraceD: 3.65 * S,
        baseW: 2.55 * S, baseH, baseD: 2.55 * S, baseTaper: 0.88,
        shaftW: 1.72 * S, shaftH, shaftD: 1.72 * S, shaftTaper: 0.90,
        deckW: 2.86 * S, deckH, deckD: 2.86 * S,
        parapetH, parapetThick: 0.16 * S,
        roofPostH,
        roofW: 3.55 * S, roofD: 3.45 * S, pitchH: 1.42 * S, roofThick: 0.16 * S, roofSag: 0.11 * S,
        wallBaseY: plinthH + terraceH - 0.03 * S,
        shaftBaseY: plinthH + terraceH + baseH - 0.12 * S,
        deckBaseY: plinthH + terraceH + baseH + shaftH - 0.18 * S,
        isHeavySpikes: spikeDensity === 'heavy' ? 1 : 0,
        hasBannerAndBrazier: hasWarBannerAndBrazier ? 1 : 0
    });

    const matPlinth = makeMat('mat_orc_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_orc_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.87, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTimber = makeMat('mat_orc_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matTimberDark = makeMat('mat_orc_timber_dark', 'wood_natural', {
        color: pal.timberDark, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matHide = makeMat('mat_orc_hide', 'cloth_accent', {
        color: pal.hide, roughness: 0.68, metalness: 0.03, microKind: 'leather'
    });
    const matIron = makeMat('mat_orc_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBone = makeMat('mat_orc_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.46, metalness: 0.02, microKind: 'horn_bone'
    });
    const matEmber = makeMat('mat_orc_ember', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_horde;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_orc_plinth) matByName.mat_orc_plinth.color.set(p.plinth);
        if (matByName.mat_orc_stone) matByName.mat_orc_stone.color.set(p.stone);
        if (matByName.mat_orc_timber) matByName.mat_orc_timber.color.set(p.timber);
        if (matByName.mat_orc_timber_dark) matByName.mat_orc_timber_dark.color.set(p.timberDark);
        if (matByName.mat_orc_hide) matByName.mat_orc_hide.color.set(p.hide);
        if (matByName.mat_orc_iron) matByName.mat_orc_iron.color.set(p.iron);
        if (matByName.mat_orc_bone) matByName.mat_orc_bone.color.set(p.bone);
        if (matByName.mat_orc_ember) {
            matByName.mat_orc_ember.color.set(g);
            setDayEmissive(matByName.mat_orc_ember, g, 0.26);
            setNightEmissive(matByName.mat_orc_ember, g, 1.55);
        }
    });

    // 1. Stepped Miniature Stone Plinth & Grounded Boulders
    const plinth = markNamedPart(makeMesh('tower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.4), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const terrace = markNamedPart(makeMesh('tower_terrace', makeRoundedBox(L.terraceW, L.terraceH, L.terraceD, 0.06 * S, 2, 2.45, 0.94), matStone));
    terrace.position.set(0, L.plinthH + L.terraceH * 0.5 - 0.015 * S, 0);
    animGroup.add(terrace);

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.1, seed: 17 })));
    const rockSpots = [
        [-1.58 * S, 1.50 * S, 0.4, 1.0],
        [1.56 * S, 1.48 * S, 1.9, 0.92],
        [-1.54 * S, -1.52 * S, 2.6, 1.05],
        [1.52 * S, -1.50 * S, 0.8, 0.88]
    ];
    for (let i = 0; i < rockSpots.length; i++) {
        const [rx, rz, ry, rScale] = rockSpots[i];
        const rock = makeMesh(`plinth_boulder_${i + 1}`, rockGeo, matStone);
        rock.position.set(rx, L.plinthH + 0.08 * S, rz);
        rock.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
        rock.scale.setScalar(rScale);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    // 2. Fortified Tapered Stone Base, Corner Buttresses & Recessed Entry Hatch
    const baseFort = markNamedPart(makeMesh('tower_base_fort', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.08 * S, 2, 2.45, L.baseTaper), matStone));
    baseFort.position.set(0, L.wallBaseY + L.baseH * 0.5, 0);
    animGroup.add(baseFort);

    const baseCap = makeMesh('tower_base_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.92, 0.16 * S, L.baseD * 0.92, 0.04 * S, 2, 2.5)), matIron);
    baseCap.position.set(0, L.wallBaseY + L.baseH + 0.02 * S, 0);
    animGroup.add(baseCap);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, L.baseH * 0.94, 0.42 * S, 0.05 * S, 2, 2.5, 0.78));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`base_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matStone);
            b.position.set(sx * (L.baseW * 0.46), L.wallBaseY + L.baseH * 0.46, sz * (L.baseD * 0.46));
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    const entryHatch = markNamedPart(makeMesh('tower_entry_hatch', makeRecessedPanel(0.96 * S, 1.24 * S, 0.24 * S, 0.11 * S, 0.14 * S, 0.022 * S), matTimberDark));
    mountOnBounds(entryHatch, baseFort, '+z', 0.025 * S, [0, -0.14 * S, 0], animGroup);

    const entryBandGeo = makeRoundedBox(0.86 * S, 0.09 * S, 0.08 * S, 0.015 * S, 1, 2.6);
    for (const [bi, dy] of [[-0.28 * S], [0.24 * S]].entries()) {
        const band = makeMesh(`entry_iron_strap_${bi + 1}`, entryBandGeo, matIron);
        band.position.set(entryHatch.position.x, entryHatch.position.y + dy[0], entryHatch.position.z + 0.09 * S);
        animGroup.add(band);
    }
    entryBandGeo.dispose();

    const hatchDecalMat = makeCanvasDecal('mat_orc_hatch_glyph', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.timberDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hide;
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.18);
        ctx2d.lineTo(w * 0.50, h * 0.84);
        ctx2d.lineTo(w * 0.78, h * 0.18);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.bannerTrim;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.26, h * 0.46);
        ctx2d.lineTo(w * 0.74, h * 0.46);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.bone;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.50, h * 0.30, 34, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.08, transparent: false });
    mountSurfaceDecal('entry_hatch_glyph', entryHatch, hatchDecalMat, [0.58 * S, 0.72 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.14 * S, surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Entry flanking curved bone tusks
    for (const sx of [-1, 1]) {
        const tuskPts = [
            [sx * 0.54 * S, L.wallBaseY + 0.16 * S, L.baseD * 0.48],
            [sx * 0.76 * S, L.wallBaseY + 0.52 * S, L.baseD * 0.56],
            [sx * 0.84 * S, L.wallBaseY + 1.02 * S, L.baseD * 0.60],
            [sx * 0.68 * S, L.wallBaseY + 1.38 * S, L.baseD * 0.56]
        ];
        const tusk = makeMesh(`entry_tusk_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(tuskPts, [0.11 * S, 0.095 * S, 0.062 * S, 0.016 * S], 12, 8), matBone);
        animGroup.add(tusk);
    }

    // Defensive Palisade Spikes Ring (clamped strictly inside plinth footprint)
    const palisadeStakeGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.085 * S, 0.68 * S],
        [0.055 * S, 0.96 * S],
        [0, 1.18 * S]
    ], 8);
    const ironTipGeo = makeLatheProfile([
        [0, 0],
        [0.058 * S, 0],
        [0.036 * S, 0.16 * S],
        [0, 0.30 * S]
    ], 8);
    const stakeCoords = L.isHeavySpikes ? [
        [-1.34, 1.18, 0.34, -0.34], [1.34, 1.18, 0.34, 0.34],
        [-1.34, -1.18, -0.34, -0.34], [1.34, -1.18, -0.34, 0.34],
        [-1.44, 0.42, 0.06, -0.38], [-1.44, -0.42, -0.06, -0.38],
        [1.44, 0.42, 0.06, 0.38], [1.44, -0.42, -0.06, 0.38],
        [-0.58, -1.42, -0.38, -0.08], [0.58, -1.42, -0.38, 0.08],
        [-0.98, 1.32, 0.36, -0.16], [0.98, 1.32, 0.36, 0.16]
    ] : [
        [-1.34, 1.18, 0.34, -0.34], [1.34, 1.18, 0.34, 0.34],
        [-1.34, -1.18, -0.34, -0.34], [1.34, -1.18, -0.34, 0.34],
        [-1.42, 0, 0, -0.36], [1.42, 0, 0, 0.36],
        [0, -1.42, -0.36, 0]
    ];
    for (let i = 0; i < stakeCoords.length; i++) {
        const [sx, sz, rx, rz] = stakeCoords[i];
        const px = clamp(sx * S, -L.plinthW * 0.44, L.plinthW * 0.44, sx * S);
        const pz = clamp(sz * S, -L.plinthD * 0.44, L.plinthD * 0.44, sz * S);
        const stake = makeMesh(`palisade_stake_${i + 1}`, palisadeStakeGeo, matTimber);
        stake.position.set(px, L.plinthH + 0.02 * S, pz);
        stake.rotation.set(rx + (rand() - 0.5) * 0.05, 0, rz + (rand() - 0.5) * 0.05);
        animGroup.add(stake);
        if (L.isHeavySpikes && i % 2 === 0) {
            const tip = makeMesh(`palisade_tip_${i + 1}`, ironTipGeo, matIron);
            tip.position.set(0, 0.92 * S, 0);
            stake.add(tip);
        }
    }
    palisadeStakeGeo.dispose();

    // 3. Tapered Timber Core Shaft, Canted Corner Logs, X-Braces & Rear Access Ladder
    const towerShaft = markNamedPart(makeMesh('tower_timber_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.07 * S, 2, 2.45, L.shaftTaper), matTimber));
    towerShaft.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(towerShaft);

    // Arrow-slit embrasures on front (+Z) and back (-Z) of timber shaft
    const slitFrameGeo = makeRecessedPanel(0.38 * S, 0.68 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S);
    const slitGlowGeo = makeRoundedBox(0.16 * S, 0.44 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const slitY = L.shaftBaseY + L.shaftH * 0.52;
    const shaftTaperAtSlit = 1 - (1 - L.shaftTaper) * 0.52;
    const slitWallZ = L.shaftD * 0.5 * shaftTaperAtSlit;
    for (const [si, sz, ry] of [[1, 1, 0], [2, -1, Math.PI]]) {
        const sf = makeMesh(`shaft_slit_frame_${si}`, slitFrameGeo, matIron);
        sf.position.set(0, slitY, sz * (slitWallZ + 0.045 * S));
        sf.rotation.y = ry;
        const sg = makeMesh(`shaft_slit_glow_${si}`, slitGlowGeo, matEmber, false);
        sg.position.set(0, slitY, sz * (slitWallZ + 0.06 * S));
        animGroup.add(sf, sg);
    }
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();

    // 4 massive canted corner timber logs + cross X-bracing (offset radially so bars never Z-fight)
    const rCornerLog = 0.115 * S;
    const botCornerOff = L.baseW * 0.40;
    const topCornerOff = L.shaftW * 0.48;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `tower_corner_log_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * botCornerOff, L.wallBaseY + L.baseH * 0.72, sz * botCornerOff],
                [sx * topCornerOff, L.deckBaseY + 0.08 * S, sz * topCornerOff],
                [rCornerLog * 1.12, rCornerLog * 0.92], matTimberDark, { parent: animGroup, embed: 0.06 * S, radialSeg: 8 }
            );
        }
    }

    const braceY0 = L.shaftBaseY + 0.16 * S;
    const braceY1 = L.deckBaseY - 0.16 * S;
    const braceSpanX = L.shaftW * 0.46;
    const braceOut = L.shaftD * 0.50 + 0.04 * S;
    for (const side of ['+x', '-x']) {
        const sgn = side === '+x' ? 1 : -1;
        makeStrutBetween(`shaft_xbrace_${sgn > 0 ? 'l' : 'r'}_a`, [sgn * braceOut, braceY0, -braceSpanX], [sgn * braceOut, braceY1, braceSpanX], 0.052 * S, matTimberDark, { parent: animGroup, embed: 0.04 * S, radialSeg: 7 });
        makeStrutBetween(`shaft_xbrace_${sgn > 0 ? 'l' : 'r'}_b`, [sgn * (braceOut + 0.055 * S), braceY0, braceSpanX], [sgn * (braceOut + 0.055 * S), braceY1, -braceSpanX], 0.052 * S, matTimberDark, { parent: animGroup, embed: 0.04 * S, radialSeg: 7 });
    }

    // Heavy iron binding collar around shaft mid-height + spiked studs
    const collarY = L.shaftBaseY + L.shaftH * 0.50;
    const collarW = L.shaftW * shaftTaperAtSlit + 0.16 * S;
    const collarD = L.shaftD * shaftTaperAtSlit + 0.16 * S;
    const ironCollar = markNamedPart(makeMesh('shaft_iron_collar', bakeConvexEdgeHighlight(makeRoundedBox(collarW, 0.24 * S, collarD, 0.03 * S, 2, 2.5)), matIron));
    ironCollar.position.set(0, collarY, 0);
    animGroup.add(ironCollar);

    if (L.isHeavySpikes) {
        const spikeAngles = [
            [1, 1, Math.PI * 0.25], [-1, 1, -Math.PI * 0.25],
            [1, -1, Math.PI * 0.75], [-1, -1, -Math.PI * 0.75]
        ];
        for (let i = 0; i < spikeAngles.length; i++) {
            const [sx, sz, ang] = spikeAngles[i];
            const sp = makeMesh(`collar_spike_${i + 1}`, ironTipGeo, matIron);
            sp.position.set(sx * (collarW * 0.48), collarY, sz * (collarD * 0.48));
            sp.rotation.set(0, ang, -Math.PI * 0.42);
            animGroup.add(sp);
        }
    }

    // Rear (-Z) Timber Access Ladder (Back-3/4 Polish)
    const ladderBotZ = -(L.baseD * 0.48 + 0.22 * S);
    const ladderTopZ = -(L.deckD * 0.42);
    const ladderBotY = L.wallBaseY + 0.10 * S;
    const ladderTopY = L.deckBaseY + 0.06 * S;
    const ladderHalfW = 0.28 * S;
    for (const sx of [-1, 1]) {
        makeStrutBetween(`ladder_rail_${sx > 0 ? 'l' : 'r'}`, [sx * ladderHalfW, ladderBotY, ladderBotZ], [sx * ladderHalfW, ladderTopY, ladderTopZ], 0.042 * S, matTimberDark, { parent: animGroup, embed: 0.04 * S, radialSeg: 7 });
    }
    const rungCount = 6;
    for (let r = 0; r < rungCount; r++) {
        const t = (r + 0.5) / rungCount;
        const ry = ladderBotY + (ladderTopY - ladderBotY) * t;
        const rz = ladderBotZ + (ladderTopZ - ladderBotZ) * t;
        makeStrutBetween(`ladder_rung_${r + 1}`, [-ladderHalfW, ry, rz], [ladderHalfW, ry, rz], 0.028 * S, matTimber, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
    }

    // 4. Cantilevered Watch Deck, Corbel Struts, Spiked Parapet & Tribal Shields
    const watchDeck = markNamedPart(makeMesh('watch_deck_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.45)), matTimber));
    watchDeck.position.set(0, L.deckBaseY + L.deckH * 0.5, 0);
    animGroup.add(watchDeck);

    const deckTrim = makeMesh('watch_deck_iron_rim', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.08 * S, 0.12 * S, L.deckD + 0.08 * S, 0.025 * S, 1, 2.6)), matIron);
    deckTrim.position.set(0, L.deckBaseY + L.deckH * 0.5, 0);
    animGroup.add(deckTrim);

    // 8 diagonal timber corbels under the cantilevered watch deck
    const corbelBotY = L.deckBaseY - 0.72 * S;
    const corbelTopY = L.deckBaseY + 0.04 * S;
    const shaftTopHalf = L.shaftW * L.shaftTaper * 0.46;
    const deckCorbelOff = L.deckW * 0.43;
    for (const sgn of [-1, 1]) {
        for (const off of [-0.58 * S, 0.58 * S]) {
            makeStrutBetween(`deck_corbel_z_${sgn > 0 ? 'f' : 'b'}_${off > 0 ? 'l' : 'r'}`, [off, corbelBotY, sgn * shaftTopHalf], [off, corbelTopY, sgn * deckCorbelOff], 0.058 * S, matTimberDark, { parent: animGroup, embed: 0.05 * S, radialSeg: 7 });
            makeStrutBetween(`deck_corbel_x_${sgn > 0 ? 'l' : 'r'}_${off > 0 ? 'f' : 'b'}`, [sgn * shaftTopHalf, corbelBotY, off], [sgn * deckCorbelOff, corbelTopY, off], 0.058 * S, matTimberDark, { parent: animGroup, embed: 0.05 * S, radialSeg: 7 });
        }
    }

    // Parapet Walls & Full-Height Corner Roof Posts (no duplicate corner newels)
    const deckTopY = L.deckBaseY + L.deckH - 0.02 * S;
    const postHalfW = L.deckW * 0.44;
    const postHalfD = L.deckD * 0.44;
    const roofPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.parapetH + L.roofPostH, 0.22 * S, 0.035 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`deck_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, roofPostGeo, matTimberDark);
            p.position.set(sx * postHalfW, deckTopY + (L.parapetH + L.roofPostH) * 0.5, sz * postHalfD);
            animGroup.add(p);
        }
    }
    roofPostGeo.dispose();

    const parapetSpanX = L.deckW * 0.78;
    const parapetSpanZ = L.deckD * 0.78;
    const parapetWallXGeo = makeRoundedBox(parapetSpanX, L.parapetH, L.parapetThick, 0.03 * S, 2, 2.45);
    const parapetWallZGeo = makeRoundedBox(L.parapetThick, L.parapetH, parapetSpanZ, 0.03 * S, 2, 2.45);
    for (const sz of [-1, 1]) {
        const pw = makeMesh(`parapet_wall_${sz > 0 ? 'f' : 'b'}`, parapetWallXGeo, matTimber);
        pw.position.set(0, deckTopY + L.parapetH * 0.5, sz * postHalfD);
        animGroup.add(pw);
    }
    for (const sx of [-1, 1]) {
        const pw = makeMesh(`parapet_wall_${sx > 0 ? 'l' : 'r'}`, parapetWallZGeo, matTimber);
        pw.position.set(sx * postHalfW, deckTopY + L.parapetH * 0.5, 0);
        animGroup.add(pw);
    }
    parapetWallXGeo.dispose();
    parapetWallZGeo.dispose();

    // Outward parapet spikes along all 4 sides
    const parapetSpikeSlots = L.isHeavySpikes ? [-0.62 * S, 0, 0.62 * S] : [-0.46 * S, 0.46 * S];
    for (const sz of [-1, 1]) {
        for (let i = 0; i < parapetSpikeSlots.length; i++) {
            const sp = makeMesh(`parapet_spike_z_${sz > 0 ? 'f' : 'b'}_${i + 1}`, ironTipGeo, matIron);
            sp.position.set(parapetSpikeSlots[i], deckTopY + L.parapetH * 0.78, sz * (postHalfD + 0.06 * S));
            sp.rotation.x = sz * 1.15;
            animGroup.add(sp);
        }
    }
    for (const sx of [-1, 1]) {
        for (let i = 0; i < parapetSpikeSlots.length; i++) {
            const sp = makeMesh(`parapet_spike_x_${sx > 0 ? 'l' : 'r'}_${i + 1}`, ironTipGeo, matIron);
            sp.position.set(sx * (postHalfW + 0.06 * S), deckTopY + L.parapetH * 0.78, parapetSpikeSlots[i]);
            sp.rotation.z = -sx * 1.15;
            animGroup.add(sp);
        }
    }

    // Tribal War Shields on front (+Z) and back (-Z) parapets with circular 512px clan emblems
    const rShield = 0.42 * S;
    const shieldGeo = makeLatheProfile([
        [0, -0.04 * S],
        [rShield, -0.04 * S],
        [rShield, 0.03 * S],
        [rShield * 0.86, 0.06 * S],
        [0, 0.08 * S]
    ], 18);
    const shieldDecalMat = makeCanvasDecal('mat_orc_shield_emblem', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.fillStyle = pal.hide;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.iron;
        ctx2d.lineWidth = 34;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.bone;
        ctx2d.lineWidth = 26;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.26, Math.PI * 0.15, Math.PI * 0.85);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(cx - 72, cy - 84);
        ctx2d.lineTo(cx, cy + 12);
        ctx2d.lineTo(cx + 72, cy - 84);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.bannerTrim;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy - 28, 36, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.16, clipCircle: true });

    for (const [si, sz] of [[1, 1], [2, -1]]) {
        const sh = markNamedPart(makeMesh(`parapet_shield_${si}`, shieldGeo, matIron));
        sh.position.set(0, deckTopY + L.parapetH * 0.46, sz * (postHalfD + 0.12 * S));
        sh.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(sh);
        mountSurfaceDecal(`parapet_shield_decal_${si}`, sh, shieldDecalMat, [rShield * 1.72, rShield * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: sh
        });
    }
    shieldGeo.dispose();

    // Top-Down Deck Interior Props: Central Signal Fire-Cauldron & Arrow Quiver Barrel
    const cauldronGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.36 * S, 0.24 * S],
        [0.42 * S, 0.44 * S],
        [0.34 * S, 0.44 * S],
        [0.26 * S, 0.22 * S],
        [0, 0.22 * S]
    ], 14);
    const signalCauldron = markNamedPart(makeMesh('deck_signal_cauldron', cauldronGeo, matIron));
    signalCauldron.position.set(-0.34 * S, deckTopY + 0.02 * S, -0.24 * S);
    animGroup.add(signalCauldron);
    cauldronGeo.dispose();

    const cauldronEmber = makeMesh('deck_signal_embers', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.12, scaleY: 0.65, scaleZ: 1.12, seed: 31 }), matEmber, false);
    cauldronEmber.position.set(-0.34 * S, deckTopY + 0.40 * S, -0.24 * S);
    animGroup.add(cauldronEmber);

    const barrelGeo = makeLatheProfile([
        [0, 0],
        [0.20 * S, 0],
        [0.24 * S, 0.28 * S],
        [0.20 * S, 0.56 * S],
        [0, 0.56 * S]
    ], 12);
    const arrowBarrel = makeMesh('deck_arrow_barrel', barrelGeo, matTimberDark);
    arrowBarrel.position.set(0.58 * S, deckTopY + 0.02 * S, -0.44 * S);
    animGroup.add(arrowBarrel);
    barrelGeo.dispose();

    // 5. Flared Beast-Hide Roof Canopy, Gables, Ridge Log & Tusk-Horns
    const roofBaseY = deckTopY + L.parapetH + L.roofPostH - 0.08 * S;
    const roofMesh = markNamedPart(makeMesh('tower_hide_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matHide));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeLog = makeMesh('tower_ridge_log', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.36 * S, 0.24 * S, 0.24 * S, 0.05 * S, 2, 2.5)), matTimberDark);
    ridgeLog.position.set(0, roofBaseY + L.pitchH + 0.08 * S, 0);
    animGroup.add(ridgeLog);

    const gHalfD = L.deckD * 0.44;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.deckW * 0.44, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`tower_roof_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
        g.position.set(sgn * (L.deckW * 0.43), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Crown Iron Finial Spike + Twin Gable Tusk-Horns
    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.10 * S, 0.22 * S],
        [0.05 * S, 0.56 * S],
        [0, 0.96 * S]
    ], 10);
    const roofFinial = markNamedPart(makeMesh('roof_crown_spike', finialGeo, matIron));
    roofFinial.position.set(0, roofBaseY + L.pitchH + 0.14 * S, 0);
    animGroup.add(roofFinial);
    finialGeo.dispose();

    for (const sx of [-1, 1]) {
        const hornPts = [
            [sx * (L.roofW * 0.46), roofBaseY + L.pitchH + 0.06 * S, 0],
            [sx * (L.roofW * 0.62), roofBaseY + L.pitchH + 0.34 * S, 0.06 * S],
            [sx * (L.roofW * 0.68), roofBaseY + L.pitchH + 0.78 * S, 0.08 * S]
        ];
        const horn = makeMesh(`roof_gable_horn_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(hornPts, [0.11 * S, 0.075 * S, 0.018 * S], 10, 8), matBone);
        animGroup.add(horn);
    }

    // 6. Hero Asymmetric Accents: Skinned Orc War Banner & Hanging Iron Brazier
    if (L.hasBannerAndBrazier) {
        // Skinned Orc War Banner on +X, +Z corner
        const mastX = postHalfW + 0.14 * S;
        const mastZ = postHalfD * 0.35;
        const mastBotY = deckTopY + 0.10 * S;
        const mastTopY = roofBaseY + L.pitchH + 0.62 * S;
        makeStrutBetween('war_banner_mast', [mastX, mastBotY, mastZ], [mastX + 0.26 * S, mastTopY, mastZ], 0.055 * S, matIron, { parent: animGroup, embed: 0.05 * S, radialSeg: 8 });
        makeStrutBetween('war_banner_crossbar', [mastX + 0.14 * S, mastTopY - 0.18 * S, mastZ], [mastX + 1.06 * S, mastTopY - 0.18 * S, mastZ], 0.036 * S, matTimberDark, { parent: animGroup, embed: 0.04 * S, radialSeg: 7 });

        const bannerMat = makeCanvasDecal('mat_orc_war_banner', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.hide;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = pal.iron;
            ctx2d.fillRect(0, 0, w, 34);
            ctx2d.fillRect(0, h - 38, w, 38);
            ctx2d.strokeStyle = pal.bannerTrim;
            ctx2d.lineWidth = 18;
            ctx2d.strokeRect(24, 52, w - 48, h - 108);
            ctx2d.fillStyle = pal.bone;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.42, 68, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = pal.hide;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.39, h * 0.40, 14, 0, Math.PI * 2);
            ctx2d.arc(w * 0.61, h * 0.40, 14, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = pal.bone;
            ctx2d.lineWidth = 22;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.28, h * 0.72);
            ctx2d.lineTo(w * 0.50, h * 0.58);
            ctx2d.lineTo(w * 0.72, h * 0.72);
            ctx2d.stroke();
        }, { width: 256, height: 512, roughness: 0.72, metalness: 0.04, doubleSide: true, transparent: false });

        const bannerGeo = makeSubdividedSheet(0.76 * S, 1.56 * S, 0.018 * S, {
            segX: 6, segY: 12, topWidthRatio: 1.0, bottomWidthRatio: 0.68, curveZ: 0.10 * S, pleatAmp: 0.028 * S, pleatCount: 2, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('war_banner_cloth', bannerGeo, bannerMat, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: animGroup, shadow: true
        });
        bannerRig.group.position.set(mastX + 0.62 * S, mastTopY - 0.20 * S, mastZ);
        if (bannerRig.mesh) bannerRig.mesh.receiveShadow = false;
        markNamedPart(bannerRig.group);

        // Hanging Iron Brazier on -X, +Z corner (physically bridged by iron crane + twin chains)
        const craneY = deckTopY + L.parapetH + 0.52 * S;
        const craneStart = [-postHalfW, craneY, postHalfD];
        const craneEnd = [-(postHalfW + 0.62 * S), craneY + 0.14 * S, postHalfD + 0.36 * S];
        makeStrutBetween('brazier_crane_arm', craneStart, craneEnd, 0.042 * S, matIron, { parent: animGroup, embed: 0.05 * S, radialSeg: 7 });
        makeStrutBetween('brazier_crane_brace', [-postHalfW, craneY - 0.42 * S, postHalfD], [-(postHalfW + 0.38 * S), craneY + 0.06 * S, postHalfD + 0.22 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 });

        const brazierY = craneY - 0.56 * S;
        const brazierX = craneEnd[0] + 0.04 * S;
        const brazierZ = craneEnd[2] - 0.04 * S;
        for (const [ci, dx] of [[-0.14 * S], [0.14 * S]].entries()) {
            makeStrutBetween(`brazier_chain_${ci + 1}`, [brazierX, craneEnd[1], brazierZ], [brazierX + dx[0], brazierY + 0.18 * S, brazierZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        }

        const hangBowlGeo = makeLatheProfile([
            [0, -0.14 * S],
            [0.14 * S, -0.06 * S],
            [0.24 * S, 0.16 * S],
            [0.18 * S, 0.18 * S],
            [0, 0.06 * S]
        ], 10);
        const hangBrazier = markNamedPart(makeMesh('hanging_iron_brazier', hangBowlGeo, matIron));
        hangBrazier.position.set(brazierX, brazierY, brazierZ);
        animGroup.add(hangBrazier);
        hangBowlGeo.dispose();

        const hangEmber = makeMesh('hanging_brazier_embers', makeSmoothBlob(0.15 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 47 }), matEmber, false);
        hangEmber.position.set(brazierX, brazierY + 0.18 * S, brazierZ);
        animGroup.add(hangEmber);
    }

    ironTipGeo.dispose();

    // Sockets (Building Bounded-Autonomy Protocol: 4 semantic sockets)
    addSocket('front_entry', animGroup, [0, L.plinthH + L.terraceH, L.baseD * 0.5 + 0.34 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 1.08 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0.32 * S, deckTopY + 0.04 * S, 0.32 * S], [0, 0, 0], { accepts: ['character_rider', 'weapon_ranged'] });
    addSocket('vfx_emitter', animGroup, [-0.34 * S, deckTopY + 0.52 * S, -0.24 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });

    // Analytical Colliders (3 low-poly boxes covering base, shaft, and upper deck/roof)
    addAutoCollider([plinth, terrace, baseFort], { name: 'col_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerShaft, ironCollar], { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([watchDeck, roofMesh, roofFinial], { name: 'col_tower_upper', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
// Asset: arena_stone_pillar | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Monumental vinyl-chibi Greco-Roman arena stone pillar with fluted entasis shaft, brazier/crest/ruined variants, and heraldic shield.

export const meta = {
    id: 'arena_stone_pillar',
    name: 'Arena Stone Pillar',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cover_obstacle', 'arena_landmark', 'night_brazier', 'equippable_sockets'],
    sceneTags: ['arena', 'colosseum', 'pillar', 'column', 'stone', 'greco_roman', 'ruins', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_gold', options: ['travertine_gold', 'basalt_crimson', 'marble_azure'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 3.6, min: 2.6, max: 4.8, step: 0.2 },
        pillarStyle: { type: 'select', group: 'structure', default: 'intact_brazier', options: ['intact_brazier', 'monolith_crest', 'ruined_broken'] },
        hasShieldAndChains: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Travertine Brazier',
            values: { colorway: 'travertine_gold', accentColor: '', pillarHeight: 3.6, pillarStyle: 'intact_brazier', hasShieldAndChains: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Ruined Arena Stub',
            values: { colorway: 'travertine_gold', accentColor: '', pillarHeight: 2.6, pillarStyle: 'ruined_broken', hasShieldAndChains: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Colosseum Column',
            values: { colorway: 'marble_azure', accentColor: '', pillarHeight: 4.8, pillarStyle: 'intact_brazier', hasShieldAndChains: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Arena Torch',
            values: { colorway: 'basalt_crimson', accentColor: '#FF9E2C', pillarHeight: 3.8, pillarStyle: 'intact_brazier', hasShieldAndChains: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Basalt Victory Monolith',
            values: { colorway: 'basalt_crimson', accentColor: '#FF3B6B', pillarHeight: 3.4, pillarStyle: 'monolith_crest', hasShieldAndChains: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arena_brazier_stand', 'colosseum_stone_arch', 'gladiator_weapon_rack', 'roman_laurel_statue'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_gold', 'basalt_crimson', 'marble_azure'], 'travertine_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 2.6, 4.8, 3.6);
    const pillarStyle = pick(options.pillarStyle, ['intact_brazier', 'monolith_crest', 'ruined_broken'], 'intact_brazier');
    const hasShieldAndChains = options.hasShieldAndChains !== undefined ? Boolean(options.hasShieldAndChains) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, pillarStyle, hasShieldAndChains, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_gold: { stone: '#CFC4AE', trim: '#E5DAC4', dark: '#8C8375', bronze: '#D4A24C', iron: '#3A414A', banner: '#B8343E', moss: '#4F8F45', glow: '#FF9E2C' },
        basalt_crimson: { stone: '#5F6672', trim: '#7A828E', dark: '#3F454F', bronze: '#C79348', iron: '#2C313A', banner: '#C93B4B', moss: '#3B7A4A', glow: '#FF7A2E' },
        marble_azure: { stone: '#E4E8EE', trim: '#F4F6FA', dark: '#9CA6B4', bronze: '#DFB158', iron: '#434C59', banner: '#2F6FD6', moss: '#56A846', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isRuined = pillarStyle === 'ruined_broken';
    const shaftBaseH = (pillarHeight - 1.18) * (isRuined ? 0.66 : 1.0);

    const L = strictLayout({
        S,
        plinthW1: 1.72 * S, plinthH1: 0.28 * S,
        plinthW2: 1.34 * S, plinthH2: 0.30 * S,
        atticH: 0.24 * S,
        rShaftBase: 0.44 * S, rShaftMid: 0.46 * S, rShaftTop: 0.39 * S,
        shaftH: Math.max(1.1, shaftBaseH) * S,
        rFlute: 0.068 * S,
        echinusH: 0.26 * S, abacusW: 1.18 * S, abacusH: 0.16 * S,
        rBrazier: 0.44 * S, brazierH: 0.36 * S,
        rShield: 0.36 * S,
        wallTaper: roleProfile.wallTaper || 0.94
    });

    const plinth2BotY = L.plinthH1 - 0.015 * S;
    const atticBotY = plinth2BotY + L.plinthH2 - 0.015 * S;
    const shaftBotY = atticBotY + L.atticH - 0.02 * S;
    const shaftTopY = shaftBotY + L.shaftH;

    const matStoneMain = makeMat('mat_pillar_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matStoneTrim = makeMat('mat_pillar_trim', 'secondary_trim', { color: pal.trim, roughness: 0.84, metalness: 0.03, microKind: 'stone' });
    const matStoneDark = makeMat('mat_pillar_dark', 'stone_mineral', { color: pal.dark, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matBronze = makeMat('mat_pillar_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_pillar_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matBanner = makeMat('mat_pillar_banner', 'cloth_accent', { color: pal.banner, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matMoss = makeMat('mat_pillar_moss', 'primary_surface', { color: pal.moss, roughness: 0.82, metalness: 0.02 });
    const matEmber = makeMat('mat_pillar_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
        if (matByName.mat_pillar_trim) matByName.mat_pillar_trim.color.set(p.trim);
        if (matByName.mat_pillar_dark) matByName.mat_pillar_dark.color.set(p.dark);
        if (matByName.mat_pillar_bronze) matByName.mat_pillar_bronze.color.set(p.bronze);
        if (matByName.mat_pillar_iron) matByName.mat_pillar_iron.color.set(p.iron);
        if (matByName.mat_pillar_banner) matByName.mat_pillar_banner.color.set(p.banner);
        if (matByName.mat_pillar_moss) matByName.mat_pillar_moss.color.set(p.moss);
        if (matByName.mat_pillar_ember) {
            matByName.mat_pillar_ember.color.set(g);
            setDayEmissive(matByName.mat_pillar_ember, g, 0.28);
            setNightEmissive(matByName.mat_pillar_ember, g, 1.55);
        }
    });

    // Primary Base: 2-tier stepped plinth + Attic lathe collar
    const plinthBase = markNamedPart(makeMesh('pillar_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW1, L.plinthH1, L.plinthW1, 0.055 * S, 2, 2.45, 0.95)), matStoneDark));
    plinthBase.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthMid = markNamedPart(makeMesh('pillar_plinth_mid', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW2, L.plinthH2, L.plinthW2, 0.045 * S, 2, 2.45, 0.94)), matStoneMain));
    plinthMid.position.set(0, plinth2BotY + L.plinthH2 * 0.5, 0);
    animGroup.add(plinthMid);

    // 4 corner bronze anchor cleats seated cleanly inside Tier 1 plinth shoulder
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.08 * S, 0.16 * S, 0.02 * S, 1, 2.5));
    const cleatOff = L.plinthW1 * 0.5 - 0.14 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cleat = makeMesh(`plinth_cleat_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cleatGeo, matBronze);
            cleat.position.set(sx * cleatOff, L.plinthH1 + 0.025 * S, sz * cleatOff);
            animGroup.add(cleat);
        }
    }
    cleatGeo.dispose();

    // Recessed stone inscription tablet on front podium face (+Z)
    const tabletMesh = markNamedPart(makeMesh('pillar_podium_tablet', makeRecessedPanel(0.76 * S, 0.20 * S, 0.10 * S, 0.036 * S, 0.042 * S, 0.012 * S), matStoneTrim));
    tabletMesh.position.set(0, plinth2BotY + L.plinthH2 * 0.52, L.plinthW2 * 0.5 + 0.012 * S);
    animGroup.add(tabletMesh);

    const tabletDecalMat = makeCanvasDecal('mat_podium_inscription', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 74px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARENA IV', w * 0.5, h * 0.52, w - 72);
    }, { width: 512, height: 192, roughness: 0.72, metalness: 0.08 });
    mountSurfaceDecal('podium_inscription_decal', tabletMesh, tabletDecalMat, [0.64 * S, 0.13 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup });

    // Attic double-torus base (watertight lathe)
    const atticPts = [
        [0, 0], [0.58 * S, 0], [0.60 * S, 0.04 * S], [0.56 * S, 0.09 * S],
        [0.49 * S, 0.13 * S], [0.53 * S, 0.18 * S], [0.48 * S, L.atticH], [0, L.atticH]
    ];
    const atticBase = markNamedPart(makeMesh('pillar_attic_base', makeLatheProfile(atticPts, 20), matStoneTrim));
    atticBase.position.set(0, atticBotY, 0);
    animGroup.add(atticBase);

    // Primary Column Shaft with classical entasis
    const shaftPts = [
        [0, 0],
        [L.rShaftBase, 0],
        [L.rShaftMid, L.shaftH * 0.34],
        [(L.rShaftMid + L.rShaftTop) * 0.505, L.shaftH * 0.72],
        [L.rShaftTop, L.shaftH],
        [0, L.shaftH]
    ];
    const shaftCore = markNamedPart(makeMesh('pillar_shaft_core', makeLatheProfile(shaftPts, 20), matStoneMain));
    shaftCore.position.set(0, shaftBotY, 0);
    animGroup.add(shaftCore);

    // 8 chunky fluted stone ribs embedded along the shaft perimeter
    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rFlute * 1.9, L.shaftH * 0.94, L.rFlute * 1.5, 0.022 * S, 1, 2.4, 0.88));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rPlace = (L.rShaftBase + L.rShaftTop) * 0.5 - 0.018 * S;
        const flute = makeMesh(`pillar_flute_${i + 1}`, fluteGeo, matStoneTrim);
        flute.position.set(Math.sin(ang) * rPlace, shaftBotY + L.shaftH * 0.5, Math.cos(ang) * rPlace);
        flute.rotation.y = ang;
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    // Mid-shaft bronze structural band + 4 chunky rivets (visible from all 4 views)
    const bandY = shaftBotY + L.shaftH * 0.46;
    const rBand = L.rShaftMid + 0.048 * S;
    const bandPts = [
        [0, 0], [rBand - 0.03 * S, 0], [rBand, 0.03 * S],
        [rBand, 0.13 * S], [rBand - 0.03 * S, 0.16 * S], [0, 0.16 * S]
    ];
    const midBand = markNamedPart(makeMesh('pillar_bronze_collar', makeLatheProfile(bandPts, 20), matBronze));
    midBand.position.set(0, bandY - 0.08 * S, 0);
    animGroup.add(midBand);

    const rivetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.065 * S, 0.045 * S, 0.016 * S, 1, 2.4));
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const riv = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matIron);
        riv.position.set(Math.sin(ang) * (rBand + 0.008 * S), bandY, Math.cos(ang) * (rBand + 0.008 * S));
        riv.rotation.y = ang;
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    let topMountY = shaftTopY;

    if (!isRuined) {
        // Capital: Necking, Echinus, Abacus, and 4 Corner Volute Scrolls
        const capBotY = shaftTopY - 0.02 * S;
        const echPts = [
            [0, 0], [L.rShaftTop + 0.03 * S, 0], [L.rShaftTop + 0.05 * S, 0.05 * S],
            [L.rShaftTop + 0.03 * S, 0.09 * S], [L.rShaftTop + 0.14 * S, 0.18 * S],
            [L.rShaftTop + 0.21 * S, L.echinusH], [0, L.echinusH]
        ];
        const echinus = markNamedPart(makeMesh('pillar_capital_echinus', makeLatheProfile(echPts, 20), matStoneTrim));
        echinus.position.set(0, capBotY, 0);
        animGroup.add(echinus);

        const abacusY = capBotY + L.echinusH + L.abacusH * 0.5 - 0.015 * S;
        const abacus = markNamedPart(makeMesh('pillar_capital_abacus', bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, L.abacusH, L.abacusW, 0.035 * S, 2, 2.45)), matStoneMain));
        abacus.position.set(0, abacusY, 0);
        animGroup.add(abacus);

        const volutePts = [[0, -0.11 * S], [0.105 * S, -0.11 * S], [0.12 * S, 0], [0.105 * S, 0.11 * S], [0, 0.11 * S]];
        const voluteGeo = makeLatheProfile(volutePts, 14);
        const volOff = L.abacusW * 0.37;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const vol = makeMesh(`capital_volute_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, voluteGeo, matStoneTrim);
                vol.position.set(sx * volOff, capBotY + L.echinusH - 0.055 * S, sz * volOff);
                vol.rotation.set(0, Math.atan2(sx, sz), Math.PI * 0.5);
                animGroup.add(vol);
            }
        }
        voluteGeo.dispose();

        const abacusTopY = abacusY + L.abacusH * 0.5;
        topMountY = abacusTopY;

        if (pillarStyle === 'intact_brazier') {
            // Sculpted Iron Arena Brazier with glowing ember core
            const brazBase = makeMesh('brazier_pedestal_ring', makeRoundedBox(0.64 * S, 0.09 * S, 0.64 * S, 0.025 * S, 2, 2.5), matIron);
            brazBase.position.set(0, abacusTopY + 0.03 * S, 0);
            animGroup.add(brazBase);

            const bowlBotY = abacusTopY + 0.06 * S;
            const bowlPts = [
                [0, 0], [0.24 * S, 0], [0.28 * S, 0.08 * S], [L.rBrazier * 0.92, 0.22 * S],
                [L.rBrazier, L.brazierH - 0.05 * S], [L.rBrazier + 0.04 * S, L.brazierH],
                [L.rBrazier - 0.06 * S, L.brazierH], [L.rBrazier - 0.10 * S, 0.14 * S], [0, 0.12 * S]
            ];
            const bowl = markNamedPart(makeMesh('pillar_brazier_bowl', makeLatheProfile(bowlPts, 20), matIron));
            bowl.position.set(0, bowlBotY, 0);
            animGroup.add(bowl);

            const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.08 * S, 0.02 * S, 1, 2.4));
            for (let i = 0; i < 4; i++) {
                const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
                const lug = makeMesh(`brazier_lug_${i + 1}`, lugGeo, matBronze);
                lug.position.set(Math.sin(ang) * (L.rBrazier + 0.01 * S), bowlBotY + L.brazierH * 0.72, Math.cos(ang) * (L.rBrazier + 0.01 * S));
                lug.rotation.y = ang;
                animGroup.add(lug);
            }
            lugGeo.dispose();

            const emberCore = markNamedPart(makeMesh('pillar_ember_core', makeSmoothBlob(0.24 * S, { wSeg: 12, hSeg: 10, amp: 0.14, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15, seed: 17 }), matEmber, false));
            emberCore.position.set(0, bowlBotY + L.brazierH * 0.82, 0);
            animGroup.add(emberCore);

            const coalGeo = makeFaceted(makeSmoothBlob(0.085 * S, { wSeg: 6, hSeg: 5, amp: 0.18, seed: 31 }));
            for (const [ci, cx, cy, cz] of [[1, 0.12 * S, 0.03 * S, 0.08 * S], [2, -0.11 * S, 0.04 * S, 0.07 * S], [3, 0.02 * S, 0.05 * S, -0.12 * S]]) {
                const coal = makeMesh(`brazier_coal_${ci}`, coalGeo, matIron);
                coal.position.set(cx, bowlBotY + L.brazierH * 0.84 + cy, cz);
                coal.rotation.set(rand() * 0.5, rand() * 3.1, rand() * 0.5);
                animGroup.add(coal);
            }
            coalGeo.dispose();

            topMountY = bowlBotY + L.brazierH + 0.14 * S;
        } else {
            // monolith_crest: Stepped victory pedestal + faceted obelisk crystal + twin bronze laurel arcs
            const finBase = makeMesh('crest_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.16 * S, 0.68 * S, 0.03 * S, 2, 2.5, 0.90)), matStoneTrim);
            finBase.position.set(0, abacusTopY + 0.065 * S, 0);
            animGroup.add(finBase);

            const crystalPts = [[0, 0], [0.16 * S, 0.02 * S], [0.22 * S, 0.26 * S], [0.14 * S, 0.56 * S], [0, 0.74 * S]];
            const crystal = markNamedPart(makeMesh('pillar_victory_crystal', makeFaceted(makeLatheProfile(crystalPts, 6)), matEmber, false));
            crystal.position.set(0, abacusTopY + 0.12 * S, 0);
            animGroup.add(crystal);

            for (const sgn of [-1, 1]) {
                const arcPts = [
                    [sgn * 0.18 * S, abacusTopY + 0.12 * S, 0],
                    [sgn * 0.36 * S, abacusTopY + 0.34 * S, 0],
                    [sgn * 0.32 * S, abacusTopY + 0.60 * S, 0],
                    [sgn * 0.14 * S, abacusTopY + 0.76 * S, 0]
                ];
                const arc = makeMesh(`crest_laurel_arc_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(arcPts, [0.042 * S, 0.036 * S, 0.028 * S, 0.018 * S], 12, 8), matBronze);
                animGroup.add(arc);
            }

            topMountY = abacusTopY + 0.88 * S;
        }
    } else {
        // ruined_broken: Chiseled fracture crown + fallen broken column drum inside plinth bounds
        const fracData = [
            [1, -0.14 * S, 0.12 * S, 0.08 * S, 0.25 * S, 1.15, 0.92, 1.05],
            [2, 0.16 * S, 0.04 * S, -0.06 * S, 0.22 * S, 1.05, 0.78, 1.12],
            [3, -0.02 * S, 0.07 * S, -0.15 * S, 0.19 * S, 1.10, 0.85, 0.95]
        ];
        for (const [fi, fx, fy, fz, rF, sx, sy, sz] of fracData) {
            const frac = makeMesh(`pillar_fracture_${fi}`, makeFaceted(makeSmoothBlob(rF, { wSeg: 7, hSeg: 6, amp: 0.20, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 40 + fi })), matStoneMain);
            frac.position.set(fx, shaftTopY + fy - 0.04 * S, fz);
            frac.rotation.set((rand() - 0.5) * 0.3, rand() * 3.1, (rand() - 0.5) * 0.3);
            animGroup.add(frac);
        }

        const drumPts = [[0, 0], [0.22 * S, 0], [0.23 * S, 0.24 * S], [0.21 * S, 0.44 * S], [0, 0.44 * S]];
        const fallenDrum = markNamedPart(makeMesh('pillar_fallen_drum', makeLatheProfile(drumPts, 14), matStoneTrim));
        fallenDrum.position.set(0.56 * S, L.plinthH1 + 0.17 * S, 0.48 * S);
        fallenDrum.rotation.set(0.18, 0.65, Math.PI * 0.5 - 0.08);
        animGroup.add(fallenDrum);

        topMountY = shaftTopY + 0.28 * S;
    }

    // Hero Asymmetry & Optional Arena Gear: Front Heraldic Shield, Side Pennant (+X), Back Mooring Ring (-Z)
    if (hasShieldAndChains) {
        const shieldY = shaftBotY + L.shaftH * 0.58;
        const shieldZ = L.rShaftMid + 0.05 * S;

        const shieldMount = makeMesh('pillar_shield_mount', makeRoundedBox(0.32 * S, 0.32 * S, 0.16 * S, 0.03 * S, 1, 2.5), matIron);
        shieldMount.position.set(0, shieldY, shieldZ - 0.04 * S);
        animGroup.add(shieldMount);

        const shieldPts = [[0, 0], [L.rShield, 0], [L.rShield, 0.045 * S], [L.rShield * 0.72, 0.085 * S], [0, 0.10 * S]];
        const shieldMesh = markNamedPart(makeMesh('pillar_arena_shield', makeLatheProfile(shieldPts, 24), matBronze));
        shieldMesh.position.set(0, shieldY, shieldZ);
        shieldMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(shieldMesh);

        const bossMesh = makeMesh('pillar_shield_boss', makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1, scaleY: 1, scaleZ: 0.65 }), matIron);
        bossMesh.position.set(0, shieldY, shieldZ + 0.095 * S);
        animGroup.add(bossMesh);

        const shieldDecalMat = makeCanvasDecal('mat_arena_shield_emblem', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.banner, primaryColor: pal.bronze, accentColor: pal.trim });
        }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.22 });
        mountSurfaceDecal('arena_shield_emblem', shieldMesh, shieldDecalMat, [L.rShield * 1.62, L.rShield * 1.62], { face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup });

        // Asymmetric Draped Arena Pennant on +X side
        const armY = shaftBotY + L.shaftH * 0.76;
        const armStartX = L.rShaftTop - 0.04 * S;
        const armEndX = L.rShaftMid + 0.62 * S;
        makeStrutBetween('banner_bracket_arm', [armStartX, armY, 0], [armEndX, armY, 0], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('banner_bracket_brace', [armStartX, armY - 0.28 * S, 0], [armEndX - 0.18 * S, armY, 0], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });

        const bannerW = 0.42 * S;
        const bannerH = Math.min(1.08 * S, L.shaftH * 0.56);
        const bannerCenterX = armStartX + (armEndX - armStartX) * 0.58;
        const bannerMesh = markNamedPart(makeMesh('pillar_side_banner', makeSubdividedSheet(bannerW, bannerH, 0.024 * S, {
            segX: 8, segY: 12, topWidthRatio: 1.0, bottomWidthRatio: 0.78, curveZ: 0.06 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
        }), matBanner));
        bannerMesh.position.set(bannerCenterX, armY - 0.06 * S, 0);
        animGroup.add(bannerMesh);

        for (const dx of [-bannerW * 0.34, bannerW * 0.34]) {
            makeStrutBetween(`banner_ring_${dx > 0 ? 'o' : 'i'}`, [bannerCenterX + dx, armY, 0], [bannerCenterX + dx, armY - 0.08 * S, 0], 0.014 * S, matBronze, { parent: animGroup, embed: 0.012 * S });
        }

        // Back-3/4 Iron Mooring Bracket & Draped Chain (-Z)
        const backY = shaftBotY + L.shaftH * 0.42;
        const backZ = -(L.rShaftMid + 0.02 * S);
        const moorBlock = makeMesh('pillar_mooring_bracket', makeRoundedBox(0.18 * S, 0.22 * S, 0.12 * S, 0.025 * S, 1, 2.5), matIron);
        moorBlock.position.set(0, backY, backZ);
        animGroup.add(moorBlock);

        const ringPts = [];
        for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2;
            ringPts.push([Math.cos(a) * 0.10 * S, backY - 0.10 * S + Math.sin(a) * 0.10 * S, backZ - 0.06 * S]);
        }
        const moorRing = markNamedPart(makeMesh('pillar_mooring_ring', makeTaperedTube(ringPts, 0.022 * S, 16, 8, { closed: true }), matIron));
        animGroup.add(moorRing);

        const chainPts = [
            [0, backY - 0.18 * S, backZ - 0.06 * S],
            [-0.14 * S, backY * 0.62, backZ - 0.14 * S],
            [-0.36 * S, L.plinthH1 + 0.18 * S, -L.plinthW2 * 0.48],
            [-cleatOff, L.plinthH1 + 0.04 * S, -cleatOff]
        ];
        const chainMesh = makeMesh('pillar_back_chain', makeTaperedTube(chainPts, 0.026 * S, 14, 8), matIron);
        animGroup.add(chainMesh);
    }

    // Grounded Diorama Base Scatter (strictly clamped inside Tier 1 plinth)
    const rubbleGeo = makeFaceted(makeSmoothBlob(0.12 * S, { wSeg: 6, hSeg: 5, amp: 0.22, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 88 }));
    for (const [ri, rx, rz, sc] of [
        [1, -0.62 * S, 0.58 * S, 1.0],
        [2, -0.46 * S, 0.68 * S, 0.68],
        [3, 0.60 * S, -0.58 * S, 0.85]
    ]) {
        const rock = makeMesh(`plinth_rubble_${ri}`, rubbleGeo, matStoneMain);
        rock.position.set(rx, L.plinthH1 + 0.055 * S * sc, rz);
        rock.scale.setScalar(sc);
        rock.rotation.set(0.12 * (rand() - 0.5), rand() * 3.14, 0.12 * (rand() - 0.5));
        animGroup.add(rock);
    }
    rubbleGeo.dispose();

    const mossGeo = makeSmoothBlob(0.15 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.15, seed: 52 });
    for (const [mi, mx, mz, sc] of [
        [1, -0.56 * S, -0.56 * S, 1.05],
        [2, 0.58 * S, 0.56 * S, 0.88],
        [3, 0.64 * S, -0.34 * S, 0.74]
    ]) {
        const tuft = makeMesh(`plinth_moss_tuft_${mi}`, mossGeo, matMoss);
        tuft.position.set(mx, L.plinthH1 + 0.05 * S * sc, mz);
        tuft.scale.setScalar(sc);
        tuft.rotation.y = rand() * 3.14;
        animGroup.add(tuft);
    }
    mossGeo.dispose();

    // Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH1, L.plinthW1 * 0.5 + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, topMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, shaftBotY + L.shaftH * 0.58, L.rShaftMid + 0.12 * S], [0, 0, 0], { accepts: ['shield', 'prop_small'] });

    addAutoCollider([plinthBase, plinthMid], { name: 'col_pillar_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftCore, { name: 'col_pillar_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
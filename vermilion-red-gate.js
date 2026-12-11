// Asset: vermilion_red_gate | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Traditional vinyl_chibi vermilion Torii shrine gate with sweeping upturned kasagi,
// 512px wadang lintel plaque, asymmetric ema prayer rack, bonsai accent, and night lanterns.

export const meta = {
    id: 'vermilion_red_gate',
    name: 'Vermilion Red Gate',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['gate', 'torii', 'red_gate', 'shrine', 'feudal_japan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vermilion_classic', options: ['vermilion_classic', 'imperial_crimson', 'weathered_lacquer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gateWidth: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.2, step: 0.2 },
        hasLanternsAndRope: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vermilion Shrine Gate', values: { colorway: 'vermilion_classic', accentColor: '', gateWidth: 3.4, hasLanternsAndRope: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Trailhead Torii', values: { colorway: 'vermilion_classic', accentColor: '', gateWidth: 2.8, hasLanternsAndRope: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Imperial Gate', values: { colorway: 'imperial_crimson', accentColor: '', gateWidth: 4.2, hasLanternsAndRope: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Gate', values: { colorway: 'vermilion_classic', accentColor: '#FF9E2C', gateWidth: 3.6, hasLanternsAndRope: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Weathered Wide Arch', values: { colorway: 'weathered_lacquer', accentColor: '#FFBE42', gateWidth: 3.8, hasLanternsAndRope: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stone_shrine_lantern', 'feudal_shrine_pavilion', 'bamboo_garden_fence', 'koi_pond_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vermilion_classic', 'imperial_crimson', 'weathered_lacquer'], 'vermilion_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gateWidth = clamp(options.gateWidth, 2.8, 4.2, 3.4);
    const hasLanternsAndRope = options.hasLanternsAndRope !== undefined ? Boolean(options.hasLanternsAndRope) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, gateWidth, hasLanternsAndRope, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vermilion_classic: { vermilion: '#D6382C', charcoal: '#2C313A', stone: '#7C848F', wood: '#9C6B3F', brass: '#D8A84E', foliage: '#C94238', glow: '#FF9E2C' },
        imperial_crimson: { vermilion: '#B8252E', charcoal: '#242830', stone: '#6E7580', wood: '#875934', brass: '#E2B652', foliage: '#2E6F40', glow: '#FFAD3B' },
        weathered_lacquer: { vermilion: '#C0483B', charcoal: '#3B3E46', stone: '#868A8E', wood: '#7E5A3C', brass: '#C4984A', foliage: '#56A846', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.vermilion_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = (gateWidth + 1.8) * S;
    const plinthD = 2.8 * S;
    const plinthH = 0.22 * S;
    const pillarSpanHalf = gateWidth * 0.44 * S;
    const pillarBaseY = plinthH - 0.02 * S;
    const pillarH = 3.55 * S;
    const nukiY = pillarBaseY + pillarH * 0.74;
    const shimakiY = pillarBaseY + pillarH - 0.04 * S;
    const shimakiHalfW = pillarSpanHalf + 0.86 * S;
    const kasagiHalfW = shimakiHalfW + 0.16 * S;

    const L = strictLayout({
        S,
        plinthW, plinthH, plinthD,
        pillarSpanHalf, pillarBaseY, pillarH,
        rPillarBot: 0.21 * S, rPillarTop: 0.17 * S, rBase: 0.30 * S,
        nukiY, nukiW: (pillarSpanHalf + 0.62 * S) * 2, nukiH: 0.24 * S, nukiD: 0.17 * S,
        shimakiY, shimakiHalfW, shimakiD: 0.30 * S,
        kasagiHalfW, kasagiD: 0.44 * S,
        buttressZ: 0.56 * S, buttressH: 1.48 * S,
        rRope: 0.085 * S,
        lanternX: Math.min(pillarSpanHalf + 0.64 * S, plinthW * 0.5 - 0.38 * S),
        lanternZ: Math.min(0.86 * S, plinthD * 0.5 - 0.38 * S),
        rackX: Math.min(pillarSpanHalf + 0.56 * S, plinthW * 0.5 - 0.46 * S),
        rackZ: -0.68 * S,
        bonsaiX: -Math.min(pillarSpanHalf + 0.58 * S, plinthW * 0.5 - 0.46 * S),
        bonsaiZ: -0.66 * S
    });

    const matVermilion = makeMat('mat_gate_vermilion', 'primary_surface', {
        color: pal.vermilion, roughness: 0.44, metalness: 0.05, weathering: roleProfile.weatheringPreset
    });
    const matCharcoal = makeMat('mat_gate_charcoal', 'secondary_trim', {
        color: pal.charcoal, roughness: 0.68, metalness: 0.04, microKind: 'wood'
    });
    const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02
    });
    const matWood = makeMat('mat_gate_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFoliage = makeMat('mat_gate_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.82, metalness: 0.02
    });
    const matRope = makeMat('mat_gate_rope', 'cloth_accent', {
        color: '#D8BC84', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matPaper = makeMat('mat_gate_paper', 'cloth_accent', {
        color: '#F8F4EC', roughness: 0.72, metalness: 0.02
    });
    const matGlow = makeMat('mat_gate_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueMotifMat = makeCanvasDecal('mat_gate_plaque_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.charcoal, primaryColor: pal.brass, accentColor: pal.vermilion
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vermilion_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gate_vermilion) matByName.mat_gate_vermilion.color.set(p.vermilion);
        if (matByName.mat_gate_charcoal) matByName.mat_gate_charcoal.color.set(p.charcoal);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_wood) matByName.mat_gate_wood.color.set(p.wood);
        if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
        if (matByName.mat_gate_foliage) matByName.mat_gate_foliage.color.set(p.foliage);
        if (matByName.mat_gate_lantern_glow) {
            matByName.mat_gate_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_gate_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_gate_lantern_glow, g, 1.55);
        }
    });

    // 1. Diorama stone plinth & stepping cobbles
    const plinth = markNamedPart(makeMesh('gate_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const stepSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.07 * S, 0.58 * S, 0.025 * S, 2, 2.5));
    for (const [si, sz] of [-0.82 * S, 0, 0.82 * S].entries()) {
        const slab = makeMesh(`gate_step_slab_${si + 1}`, stepSlabGeo, matStone);
        slab.position.set((rand() - 0.5) * 0.05 * S, L.plinthH + 0.018 * S, sz);
        slab.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(slab);
    }
    stepSlabGeo.dispose();

    // 2. Twin tapered vermilion pillars, dark nemaki bases, brass bands, and Ryobu buttresses
    const stoneBaseGeo = makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase * 0.96, 0.18 * S], [L.rPillarBot * 1.18, 0.28 * S], [0, 0.28 * S]
    ], 12);
    const nemakiGeo = makeLatheProfile([
        [0, 0], [L.rPillarBot * 1.12, 0], [L.rPillarBot * 1.12, 0.44 * S], [L.rPillarBot * 1.04, 0.52 * S], [0, 0.52 * S]
    ], 14);
    const pillarGeo = makeLatheProfile([
        [0, 0], [L.rPillarBot, 0], [L.rPillarBot * 0.95, L.pillarH * 0.45], [L.rPillarTop, L.pillarH], [0, L.pillarH]
    ], 16);
    const bandBotGeo = makeLatheProfile([
        [0, 0], [L.rPillarBot * 1.15, 0], [L.rPillarBot * 1.15, 0.09 * S], [0, 0.09 * S]
    ], 14);
    const daiwaGeo = makeLatheProfile([
        [0, 0], [L.rPillarTop * 1.24, 0], [L.rPillarTop * 1.32, 0.08 * S], [L.rPillarTop * 1.22, 0.16 * S], [0, 0.16 * S]
    ], 14);
    const buttressBaseGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.14 * S, 0.16 * S], [0, 0.16 * S]
    ], 10);
    const buttressPostGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.092 * S, L.buttressH], [0.115 * S, L.buttressH + 0.06 * S], [0, L.buttressH + 0.09 * S]
    ], 12);

    let pillarL = null;
    let pillarR = null;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pillarSpanHalf;

        const sb = makeMesh(`gate_pillar_stone_${sideTag}`, stoneBaseGeo, matStone);
        sb.position.set(px, L.pillarBaseY, 0);
        const nm = makeMesh(`gate_pillar_nemaki_${sideTag}`, nemakiGeo, matCharcoal);
        nm.position.set(px, L.pillarBaseY + 0.24 * S, 0);
        const pil = markNamedPart(makeMesh(`gate_pillar_${sideTag}`, pillarGeo, matVermilion));
        pil.position.set(px, L.pillarBaseY + 0.06 * S, 0);
        if (sgn > 0) pillarL = pil; else pillarR = pil;

        const bandBot = makeMesh(`gate_pillar_band_${sideTag}`, bandBotGeo, matBrass);
        bandBot.position.set(px, L.pillarBaseY + 0.72 * S, 0);
        const daiwa = makeMesh(`gate_pillar_daiwa_${sideTag}`, daiwaGeo, matCharcoal);
        daiwa.position.set(px, L.shimakiY - 0.12 * S, 0);
        animGroup.add(sb, nm, pil, bandBot, daiwa);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const bz = sz * L.buttressZ;
            const bb = makeMesh(`gate_buttress_base_${sideTag}_${zTag}`, buttressBaseGeo, matStone);
            bb.position.set(px, L.pillarBaseY, bz);
            const bp = makeMesh(`gate_buttress_post_${sideTag}_${zTag}`, buttressPostGeo, matVermilion);
            bp.position.set(px, L.pillarBaseY + 0.12 * S, bz);
            animGroup.add(bb, bp);
            makeStrutBetween(
                `gate_buttress_tie_${sideTag}_${zTag}`,
                [px, L.pillarBaseY + L.buttressH * 0.72, 0],
                [px, L.pillarBaseY + L.buttressH * 0.72, bz],
                0.055 * S, matCharcoal, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }
    stoneBaseGeo.dispose(); nemakiGeo.dispose(); pillarGeo.dispose();
    bandBotGeo.dispose(); daiwaGeo.dispose(); buttressBaseGeo.dispose(); buttressPostGeo.dispose();

    // 3. Lower crossbeam (nuki), end caps, wedges (kusabi), and central gakuzuka strut
    const nukiMesh = markNamedPart(makeMesh('gate_nuki_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.nukiW, L.nukiH, L.nukiD, 0.035 * S, 2, 2.5)), matVermilion));
    nukiMesh.position.set(0, L.nukiY, 0);
    animGroup.add(nukiMesh);

    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.nukiH + 0.03 * S, L.nukiD + 0.03 * S, 0.025 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`gate_nuki_cap_${sgn > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
        cap.position.set(sgn * (L.nukiW * 0.5 - 0.04 * S), L.nukiY, 0);
        animGroup.add(cap);
    }
    endCapGeo.dispose();

    const wedgeGeo = makeRoundedBox(0.14 * S, L.nukiH + 0.12 * S, L.nukiD + 0.10 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        for (const ds of [-1, 1]) {
            const wMesh = makeMesh(`gate_kusabi_${sideTag}_${ds > 0 ? 'o' : 'i'}`, wedgeGeo, matCharcoal);
            wMesh.position.set(sgn * L.pillarSpanHalf + ds * (L.rPillarTop + 0.06 * S), L.nukiY, 0);
            animGroup.add(wMesh);
        }
    }
    wedgeGeo.dispose();

    const gakuzukaH = (L.shimakiY - L.nukiY) + 0.10 * S;
    const gakuzuka = makeMesh('gate_gakuzuka_strut', makeRoundedBox(0.24 * S, gakuzukaH, 0.18 * S, 0.03 * S, 2, 2.5), matVermilion);
    gakuzuka.position.set(0, (L.nukiY + L.shimakiY) * 0.5, 0);
    animGroup.add(gakuzuka);

    const bracketGeo = makeRoundedBox(0.30 * S, 0.16 * S, 0.24 * S, 0.025 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const br = makeMesh(`gate_bracket_block_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matBrass);
        br.position.set(sgn * L.pillarSpanHalf, L.shimakiY - 0.24 * S, 0);
        animGroup.add(br);
    }
    bracketGeo.dispose();

    // 4. Sweeping upturned shimaki lintel, dark kasagi roof cap, ridge crest, and brass finials
    const shimakiPts = [];
    const segK = 10;
    for (let k = -segK; k <= segK; k++) {
        const u = k / segK;
        const x = u * L.shimakiHalfW;
        const yBot = 0.22 * S * Math.pow(Math.abs(u), 2.15);
        shimakiPts.push([x, yBot]);
    }
    for (let k = segK; k >= -segK; k--) {
        const u = k / segK;
        const x = u * L.shimakiHalfW;
        const yTop = 0.22 * S + 0.26 * S * Math.pow(Math.abs(u), 2.15);
        shimakiPts.push([x, yTop]);
    }
    const shimakiGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shimakiPts, L.shimakiD, 0.028 * S, { axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2 }));
    const shimakiMesh = markNamedPart(makeMesh('gate_shimaki_lintel', shimakiGeo, matVermilion));
    shimakiMesh.position.set(0, L.shimakiY, 0);
    animGroup.add(shimakiMesh);

    const kasagiPts = [];
    for (let k = -segK; k <= segK; k++) {
        const u = k / segK;
        const x = u * L.kasagiHalfW;
        const yBot = 0.19 * S + 0.27 * S * Math.pow(Math.abs(u), 2.1);
        kasagiPts.push([x, yBot]);
    }
    for (let k = segK; k >= -segK; k--) {
        const u = k / segK;
        const x = u * L.kasagiHalfW;
        const yTop = 0.44 * S + 0.36 * S * Math.pow(Math.abs(u), 2.05);
        kasagiPts.push([x, yTop]);
    }
    const kasagiGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(kasagiPts, L.kasagiD, 0.035 * S, { axis: 'z', cornerRadius: 0.025 * S, bevelSegments: 2 }));
    const kasagiMesh = markNamedPart(makeMesh('gate_kasagi_cap', kasagiGeo, matCharcoal));
    kasagiMesh.position.set(0, L.shimakiY, 0);
    animGroup.add(kasagiMesh);

    const ridgeCrest = makeMesh('gate_ridge_crest', bakeConvexEdgeHighlight(makeRoundedBox(L.pillarSpanHalf * 1.45, 0.12 * S, 0.16 * S, 0.03 * S, 2, 2.5)), matBrass);
    ridgeCrest.position.set(0, L.shimakiY + 0.47 * S, 0);
    animGroup.add(ridgeCrest);

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, L.kasagiD + 0.04 * S, 0.03 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`gate_kasagi_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sgn * (L.kasagiHalfW - 0.05 * S), L.shimakiY + 0.62 * S, 0);
        fin.rotation.z = sgn * 0.24;
        animGroup.add(fin);
    }
    finialGeo.dispose();

    // 5. Central shrine plaque (gaku) with 512px wadang motif decal & backplate
    const plaqueY = (L.nukiY + L.shimakiY) * 0.5 + 0.02 * S;
    const plaqueFrame = markNamedPart(makeMesh('gate_shrine_plaque', makeRecessedPanel(0.54 * S, 0.70 * S, 0.12 * S, 0.06 * S, 0.05 * S, 0.014 * S), matCharcoal));
    plaqueFrame.position.set(0, plaqueY, 0.09 * S + 0.05 * S);
    animGroup.add(plaqueFrame);

    mountSurfaceDecal('gate_plaque_motif', plaqueFrame, plaqueMotifMat, [0.38 * S, 0.52 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const plaqueBack = makeMesh('gate_plaque_backplate', makeRoundedBox(0.46 * S, 0.60 * S, 0.06 * S, 0.02 * S, 2, 2.5), matBrass);
    plaqueBack.position.set(0, plaqueY, -(0.09 * S + 0.02 * S));
    animGroup.add(plaqueBack);

    // 6. Hero Asymmetry A: Right-side (+X) wooden ema prayer plaque rack
    const rackW = 0.64 * S;
    const rackH = 1.08 * S;
    const rackPostGeo = makeRoundedBox(0.075 * S, rackH, 0.075 * S, 0.018 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const rp = makeMesh(`ema_rack_post_${sgn > 0 ? 'l' : 'r'}`, rackPostGeo, matWood);
        rp.position.set(L.rackX + sgn * (rackW * 0.42), L.pillarBaseY + rackH * 0.5, L.rackZ);
        animGroup.add(rp);
    }
    rackPostGeo.dispose();

    const rackBar = makeMesh('ema_rack_crossbar', makeRoundedBox(rackW, 0.06 * S, 0.06 * S, 0.015 * S, 1, 2.5), matWood);
    rackBar.position.set(L.rackX, L.pillarBaseY + rackH * 0.72, L.rackZ);
    const rackRoof = markNamedPart(makeMesh('ema_rack_roof', makeFlaredRoof(rackW + 0.18 * S, 0.20 * S, 0.44 * S, 0.05 * S, 0.025 * S, { ridgeAxis: 'x' }), matCharcoal));
    rackRoof.position.set(L.rackX, L.pillarBaseY + rackH - 0.04 * S, L.rackZ);
    animGroup.add(rackBar, rackRoof);

    const emaGeo = makeRoundedBox(0.13 * S, 0.16 * S, 0.03 * S, 0.012 * S, 1, 2.5);
    for (const [ei, dx] of [-0.16 * S, 0, 0.16 * S].entries()) {
        const ema = makeMesh(`ema_tablet_${ei + 1}`, emaGeo, ei === 1 ? matVermilion : matPaper);
        ema.position.set(L.rackX + dx, L.pillarBaseY + rackH * 0.60, L.rackZ + 0.035 * S);
        ema.rotation.z = (rand() - 0.5) * 0.10;
        animGroup.add(ema);
    }
    emaGeo.dispose();

    // 7. Hero Asymmetry B: Left-side (-X) bonsai maple shrub & garden stones
    const trunkGeo = makeTaperedTube([
        [L.bonsaiX, L.pillarBaseY, L.bonsaiZ],
        [L.bonsaiX - 0.08 * S, L.pillarBaseY + 0.34 * S, L.bonsaiZ + 0.04 * S],
        [L.bonsaiX + 0.06 * S, L.pillarBaseY + 0.68 * S, L.bonsaiZ - 0.03 * S]
    ], [0.085 * S, 0.062 * S, 0.042 * S], 10, 8);
    const bonsaiTrunk = markNamedPart(makeMesh('gate_bonsai_trunk', trunkGeo, matWood));
    animGroup.add(bonsaiTrunk);

    for (const [ci, ox, oy, oz, rad] of [
        [1, 0.04 * S, 0.78 * S, 0.0, 0.28 * S],
        [2, -0.18 * S, 0.62 * S, 0.08 * S, 0.22 * S],
        [3, 0.20 * S, 0.60 * S, -0.06 * S, 0.20 * S]
    ]) {
        const puff = makeMesh(`gate_bonsai_puff_${ci}`, makeSmoothBlob(rad, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15, seed: ci * 17 }), matFoliage);
        puff.position.set(L.bonsaiX + ox, L.pillarBaseY + oy, L.bonsaiZ + oz);
        animGroup.add(puff);
    }

    for (const [ri, rx, rz, rad] of [
        [1, L.bonsaiX + 0.22 * S, L.bonsaiZ + 0.24 * S, 0.16 * S],
        [2, L.bonsaiX - 0.16 * S, L.bonsaiZ + 0.28 * S, 0.12 * S]
    ]) {
        const rock = makeMesh(`gate_garden_rock_${ri}`, makeSmoothBlob(rad, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.75, scaleZ: 1.1, seed: ri * 29 }), matStone);
        rock.position.set(rx, L.plinthH + rad * 0.42, rz);
        rock.rotation.y = rand() * Math.PI;
        animGroup.add(rock);
    }

    // 8. Optional Structure: Shimenawa sacred rope, shide paper charms, and twin stone lanterns
    if (hasLanternsAndRope) {
        const ropeSpan = L.pillarSpanHalf - L.rPillarTop * 0.85;
        const ropePts = [];
        const ropeRadii = [];
        for (let i = 0; i <= 10; i++) {
            const t = i / 10;
            const u = t * 2 - 1;
            ropePts.push([u * ropeSpan, L.nukiY - 0.14 * S - (1 - u * u) * 0.20 * S, L.nukiD * 0.5 + 0.05 * S]);
            ropeRadii.push(L.rRope * (0.45 + 0.65 * Math.sin(t * Math.PI)));
        }
        const ropeMesh = markNamedPart(makeMesh('gate_shimenawa_rope', makeTaperedTube(ropePts, ropeRadii, 16, 10), matRope));
        animGroup.add(ropeMesh);

        const shidePts = [
            [-0.035 * S, 0], [0.035 * S, 0], [0.055 * S, -0.09 * S], [0.015 * S, -0.10 * S],
            [0.048 * S, -0.20 * S], [-0.012 * S, -0.22 * S], [-0.048 * S, -0.13 * S], [-0.012 * S, -0.11 * S]
        ];
        const shideGeo = makeBeveledExtrude(shidePts, 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S });
        for (const [si, u] of [-0.60, -0.22, 0.22, 0.60].entries()) {
            const sx = u * ropeSpan;
            const sy = L.nukiY - 0.14 * S - (1 - u * u) * 0.20 * S - 0.02 * S;
            const sh = makeMesh(`gate_shide_charm_${si + 1}`, shideGeo, matPaper);
            sh.position.set(sx, sy, L.nukiD * 0.5 + 0.08 * S);
            sh.rotation.z = (rand() - 0.5) * 0.08;
            animGroup.add(sh);
        }
        shideGeo.dispose();

        const lBaseGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.18 * S, 0.14 * S], [0, 0.14 * S]], 8);
        const lShaftGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.082 * S, 0.54 * S], [0, 0.54 * S]], 10);
        const lPlatGeo = makeLatheProfile([[0, 0], [0.12 * S, 0], [0.21 * S, 0.10 * S], [0.19 * S, 0.14 * S], [0, 0.14 * S]], 8);
        const lBoxGeo = makeRoundedBox(0.20 * S, 0.26 * S, 0.20 * S, 0.02 * S, 1, 2.5);
        const lRoofGeo = makeLatheProfile([
            [0, 0], [0.27 * S, 0], [0.25 * S, 0.06 * S], [0.12 * S, 0.19 * S], [0.045 * S, 0.23 * S], [0, 0.23 * S]
        ], 8);
        const lFinGeo = makeLatheProfile([[0, 0], [0.048 * S, 0.03 * S], [0.032 * S, 0.08 * S], [0, 0.12 * S]], 8);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * L.lanternX;
            const lz = L.lanternZ;
            const lb = makeMesh(`lantern_base_${sideTag}`, lBaseGeo, matStone);
            lb.position.set(lx, L.pillarBaseY, lz);
            const ls = makeMesh(`lantern_shaft_${sideTag}`, lShaftGeo, matStone);
            ls.position.set(lx, L.pillarBaseY + 0.12 * S, lz);
            const lp = makeMesh(`lantern_platform_${sideTag}`, lPlatGeo, matStone);
            lp.position.set(lx, L.pillarBaseY + 0.64 * S, lz);
            const lf = markNamedPart(makeMesh(`lantern_firebox_${sideTag}`, lBoxGeo, matGlow, false));
            lf.position.set(lx, L.pillarBaseY + 0.89 * S, lz);
            const lr = makeMesh(`lantern_roof_${sideTag}`, lRoofGeo, matStone);
            lr.position.set(lx, L.pillarBaseY + 1.00 * S, lz);
            const ln = makeMesh(`lantern_finial_${sideTag}`, lFinGeo, matBrass);
            ln.position.set(lx, L.pillarBaseY + 1.21 * S, lz);
            animGroup.add(lb, ls, lp, lf, lr, ln);
        }
        lBaseGeo.dispose(); lShaftGeo.dispose(); lPlatGeo.dispose();
        lBoxGeo.dispose(); lRoofGeo.dispose(); lFinGeo.dispose();
    }

    // 9. Standard Sockets & Walkthrough-Safe Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.shimakiY + 0.54 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_gate_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pillarL, { name: 'col_gate_pillar_l', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pillarR, { name: 'col_gate_pillar_r', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(kasagiMesh, { name: 'col_gate_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
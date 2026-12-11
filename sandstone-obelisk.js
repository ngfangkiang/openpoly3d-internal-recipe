// Asset: sandstone_obelisk | Pack: ancient_egypt | OpenPoly3D V1.0 Recipe
// Monumental battered sandstone obelisk on a stepped desert plinth with 512px hieroglyphic stelae,
// gilded pyramidion, sacred flanking braziers, and asymmetric temple relics.

export const meta = {
    id: 'sandstone_obelisk',
    name: 'Sandstone Obelisk',
    pack: 'ancient_egypt',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['monument_landmark', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['obelisk', 'monument', 'sandstone', 'egypt', 'ancient_egypt', 'desert', 'ruins', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunbaked_gold', options: ['sunbaked_gold', 'lapis_temple', 'crimson_pharaoh'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftHeight: { type: 'number', group: 'proportion', default: 6.2, min: 5.2, max: 7.4, step: 0.2 },
        hasBraziersAndRelics: { type: 'boolean', group: 'structure', default: true },
        hasGoldCapBands: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sunbaked Gold Obelisk',
            values: { colorway: 'sunbaked_gold', accentColor: '', shaftHeight: 6.2, hasBraziersAndRelics: true, hasGoldCapBands: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Desert Pillar',
            values: { colorway: 'sunbaked_gold', accentColor: '', shaftHeight: 5.2, hasBraziersAndRelics: false, hasGoldCapBands: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Pharaoh Spire',
            values: { colorway: 'crimson_pharaoh', accentColor: '', shaftHeight: 7.4, hasBraziersAndRelics: true, hasGoldCapBands: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Lapis Sanctum',
            values: { colorway: 'lapis_temple', accentColor: '#00E5FF', shaftHeight: 6.4, hasBraziersAndRelics: true, hasGoldCapBands: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gilded Ceremonial Spire',
            values: { colorway: 'lapis_temple', accentColor: '#FF9E2C', shaftHeight: 6.8, hasBraziersAndRelics: false, hasGoldCapBands: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['egyptian_sandstone_temple', 'pharaoh_sarcophagus_altar', 'desert_oasis_palm', 'anubis_guardian_statue'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        placeOnPlinth, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunbaked_gold', 'lapis_temple', 'crimson_pharaoh'], 'sunbaked_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftHeight = clamp(options.shaftHeight, 5.2, 7.4, 6.2);
    const hasBraziersAndRelics = options.hasBraziersAndRelics !== undefined ? Boolean(options.hasBraziersAndRelics) : true;
    const hasGoldCapBands = options.hasGoldCapBands !== undefined ? Boolean(options.hasGoldCapBands) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, shaftHeight, hasBraziersAndRelics, hasGoldCapBands, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunbaked_gold: { stone: '#DFC191', darkStone: '#866949', sand: '#E6CA93', gold: '#D8A848', inlay: '#2B6EA8', clay: '#B85F3C', glow: '#FF9E2C' },
        lapis_temple: { stone: '#D8C8AE', darkStone: '#5B5962', sand: '#DFC89D', gold: '#DFB658', inlay: '#1F5FA8', clay: '#9E5840', glow: '#00E5FF' },
        crimson_pharaoh: { stone: '#D5AE84', darkStone: '#6E4638', sand: '#DEBD8B', gold: '#E0AE42', inlay: '#9E2F36', clay: '#A84832', glow: '#FF8A2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.sunbaked_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 4.65 * S, plinthH: 0.28 * S, plinthD: 4.65 * S,
        step1W: 3.50 * S, step1H: 0.34 * S,
        pedW: 2.40 * S, pedH: 0.96 * S, pedTaper: 0.88, pedCapW: 2.38 * S, pedCapH: 0.22 * S,
        shaftBaseW: 1.46 * S, shaftH: shaftHeight * S, shaftTaper: 0.58,
        capH: 1.38 * S,
        rFinial: 0.14 * S
    });

    const matStone = makeMat('mat_ob_sandstone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matDarkStone = makeMat('mat_ob_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matSand = makeMat('mat_ob_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.92, metalness: 0.0, aoBottom: 0.72
    });
    const matGold = makeMat('mat_ob_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matInlay = makeMat('mat_ob_lapis', 'secondary_trim', {
        color: pal.inlay, roughness: 0.34, metalness: 0.14, clearcoat: 0.32
    });
    const matClay = makeMat('mat_ob_terracotta', 'primary_surface', {
        color: pal.clay, roughness: 0.76, metalness: 0.02
    });
    const matFoliage = makeMat('mat_ob_scrub', 'primary_surface', {
        color: '#5F8A47', roughness: 0.80, metalness: 0.02
    });
    const matGlow = makeMat('mat_ob_ember_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHieroglyph = makeCanvasDecal('mat_ob_hieroglyph_stele', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.stone, primaryColor: pal.darkStone, accentColor: pal.gold
        });
        ctx2d.strokeStyle = pal.inlay;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
    }, {
        width: 512, height: 512, roughness: 0.82, metalness: 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.28, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunbaked_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ob_sandstone) matByName.mat_ob_sandstone.color.set(p.stone);
        if (matByName.mat_ob_dark_stone) matByName.mat_ob_dark_stone.color.set(p.darkStone);
        if (matByName.mat_ob_sand) matByName.mat_ob_sand.color.set(p.sand);
        if (matByName.mat_ob_gold) matByName.mat_ob_gold.color.set(p.gold);
        if (matByName.mat_ob_lapis) matByName.mat_ob_lapis.color.set(p.inlay);
        if (matByName.mat_ob_terracotta) matByName.mat_ob_terracotta.color.set(p.clay);
        if (matByName.mat_ob_ember_glow) {
            matByName.mat_ob_ember_glow.color.set(g);
            setDayEmissive(matByName.mat_ob_ember_glow, g, 0.28);
            setNightEmissive(matByName.mat_ob_ember_glow, g, 1.55);
        }
        if (matByName.mat_ob_hieroglyph_stele) {
            setDayEmissive(matByName.mat_ob_hieroglyph_stele, g, 0.0);
            setNightEmissive(matByName.mat_ob_hieroglyph_stele, g, 0.28);
        }
    });

    const plinth = markNamedPart(makeMesh('obelisk_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.45), matSand));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const driftGeo = makeSmoothBlob(0.42 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.55, scaleY: 0.36, scaleZ: 1.25, seed: 11 });
    for (const [di, dx, dz, dry] of [
        [1, 1.52 * S, -1.48 * S, 0.45],
        [2, -1.58 * S, -1.42 * S, -0.62],
        [3, -1.62 * S, 1.46 * S, 0.28]
    ]) {
        const drift = makeMesh(`obelisk_sand_drift_${di}`, driftGeo, matSand);
        drift.position.set(dx, L.plinthH + 0.04 * S, dz);
        drift.rotation.y = dry;
        animGroup.add(drift);
    }
    driftGeo.dispose();

    const step1BaseY = L.plinthH - 0.02 * S;
    const step1 = markNamedPart(makeMesh('obelisk_step_tier1', bakeConvexEdgeHighlight(makeRoundedBox(L.step1W, L.step1H, L.step1W, 0.07 * S, 2, 2.5, 0.94)), matStone));
    step1.position.set(0, step1BaseY + L.step1H * 0.5, 0);
    animGroup.add(step1);

    const pedBaseY = step1BaseY + L.step1H - 0.02 * S;
    const pedestal = markNamedPart(makeMesh('obelisk_pedestal_tier2', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedW, 0.08 * S, 2, 2.48, L.pedTaper)), matStone));
    pedestal.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedestal);

    const pedTopY = pedBaseY + L.pedH;
    const pedCornice = markNamedPart(makeMesh('obelisk_pedestal_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.pedCapW, L.pedCapH, L.pedCapW, 0.05 * S, 2, 2.5)), matDarkStone));
    pedCornice.position.set(0, pedTopY + L.pedCapH * 0.5 - 0.02 * S, 0);
    animGroup.add(pedCornice);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.44 * S, 0.36 * S, 0.05 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const q = makeMesh(`obelisk_corner_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matDarkStone);
            q.position.set(sx * (L.step1W * 0.43), step1BaseY + L.step1H + 0.16 * S, sz * (L.step1W * 0.43));
            animGroup.add(q);
        }
    }
    quoinGeo.dispose();

    for (let si = 0; si < 3; si++) {
        const sw = (1.36 - si * 0.10) * S;
        const sh = 0.13 * S;
        const sd = 0.24 * S;
        const stair = makeMesh(`obelisk_stair_${si + 1}`, makeRoundedBox(sw, sh, sd, 0.025 * S, 1, 2.5), matStone);
        stair.position.set(0, L.plinthH + sh * 0.5 + si * (sh - 0.008 * S) - 0.015 * S, L.step1W * 0.5 + (0.48 - si * 0.20) * S);
        animGroup.add(stair);
    }
    const cheekGeo = makeRoundedBox(0.16 * S, 0.42 * S, 0.68 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`obelisk_stair_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matDarkStone);
        cheek.position.set(sx * 0.76 * S, L.plinthH + 0.19 * S, L.step1W * 0.5 + 0.24 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const shaftBaseY = pedTopY + L.pedCapH - 0.06 * S;
    const baseCollar = markNamedPart(makeMesh('obelisk_shaft_base_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftBaseW + 0.20 * S, 0.24 * S, L.shaftBaseW + 0.20 * S, 0.05 * S, 2, 2.5)), matDarkStone));
    baseCollar.position.set(0, shaftBaseY + 0.10 * S, 0);
    animGroup.add(baseCollar);

    const shaft = markNamedPart(makeMesh('obelisk_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftBaseW, L.shaftH, L.shaftBaseW, 0.08 * S, 2, 2.45, L.shaftTaper)), matStone));
    shaft.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const shaftSlopeRad = Math.atan2(L.shaftBaseW * 0.5 * (1 - L.shaftTaper), L.shaftH);
    const steleYFrac = 0.42;
    const steleCenterY = shaftBaseY + L.shaftH * steleYFrac;
    const wallHalfAtStele = L.shaftBaseW * 0.5 * (1 - (1 - L.shaftTaper) * steleYFrac);
    const steleW = 0.72 * S;
    const steleH = L.shaftH * 0.44;
    const steleD = 0.12 * S;
    const steleFrameGeo = makeRecessedPanel(steleW, steleH, steleD, 0.07 * S, 0.045 * S, 0.015 * S);
    for (const [tag, ry] of [['f', 0], ['b', Math.PI], ['l', Math.PI * 0.5], ['r', -Math.PI * 0.5]]) {
        const steleDist = wallHalfAtStele + steleD * 0.5 - 0.02 * S;
        const stele = makeMesh(`obelisk_stele_frame_${tag}`, steleFrameGeo, matDarkStone);
        stele.position.set(Math.sin(ry) * steleDist, steleCenterY, Math.cos(ry) * steleDist);
        stele.rotation.set(0, ry, 0);
        stele.rotateX(-shaftSlopeRad);
        animGroup.add(stele);
        mountSurfaceDecal(`obelisk_stele_decal_${tag}`, stele, matHieroglyph, [steleW - 0.16 * S, steleH - 0.16 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.045 * S, surfaceOffset: 0.008 * S, parent: stele
        });
    }
    steleFrameGeo.dispose();

    const shaftTopY = shaftBaseY + L.shaftH;
    const shaftTopW = L.shaftBaseW * L.shaftTaper;
    const capCollar = markNamedPart(makeMesh('obelisk_cap_collar', bakeConvexEdgeHighlight(makeRoundedBox(shaftTopW + 0.16 * S, 0.22 * S, shaftTopW + 0.16 * S, 0.04 * S, 2, 2.5)), hasGoldCapBands ? matGold : matDarkStone));
    capCollar.position.set(0, shaftTopY - 0.04 * S, 0);
    animGroup.add(capCollar);

    const rCap = shaftTopW * 0.72;
    const capGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(rCap, L.capH, 4)));
    capGeo.rotateY(Math.PI * 0.25);
    const pyramidion = markNamedPart(makeMesh('obelisk_pyramidion', capGeo, hasGoldCapBands ? matGold : matDarkStone));
    pyramidion.position.set(0, shaftTopY + L.capH * 0.5 + 0.02 * S, 0);
    animGroup.add(pyramidion);
    capGeo.dispose();

    const apexY = shaftTopY + L.capH + 0.02 * S;
    const sunFinial = markNamedPart(makeMesh('obelisk_sun_finial', new THREE.SphereGeometry(L.rFinial, 10, 8), hasGoldCapBands ? matGold : matInlay));
    sunFinial.position.set(0, apexY + L.rFinial * 0.65, 0);
    animGroup.add(sunFinial);

    const rockGeo = makeFaceted(makeSmoothBlob(0.28 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.15, seed: 23 }));
    for (const [ri, rx, rz, rs] of [
        [1, 1.72 * S, -1.58 * S, 1.0],
        [2, -1.78 * S, 1.52 * S, 0.78]
    ]) {
        const rock = makeMesh(`obelisk_desert_rock_${ri}`, rockGeo, matDarkStone);
        rock.scale.setScalar(rs);
        rock.position.set(rx, L.plinthH + 0.12 * S * rs, rz);
        rock.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    if (hasGoldCapBands) {
        const bandGeo = makeRoundedBox(1, 0.14 * S, 1, 0.03 * S, 1, 2.5);
        const inlayGeo = makeRoundedBox(1, 0.06 * S, 1, 0.015 * S, 1, 2.5);
        for (const [bi, frac] of [[1, 0.20], [2, 0.68], [3, 0.88]]) {
            const bw = L.shaftBaseW * (1 - (1 - L.shaftTaper) * frac) + 0.10 * S;
            const by = shaftBaseY + L.shaftH * frac;
            const band = makeMesh(`obelisk_gold_band_${bi}`, bandGeo, matGold);
            band.scale.set(bw, 1, bw);
            band.position.set(0, by, 0);
            const inlay = makeMesh(`obelisk_lapis_inlay_${bi}`, inlayGeo, matInlay);
            inlay.scale.set(bw + 0.025 * S, 1, bw + 0.025 * S);
            inlay.position.set(0, by, 0);
            animGroup.add(band, inlay);
        }
        bandGeo.dispose(); inlayGeo.dispose();

        const wingPts = [[0, 0], [0.58 * S, 0.09 * S], [0.76 * S, 0.03 * S], [0.54 * S, -0.07 * S], [0, -0.05 * S]];
        const wingGeo = makeBeveledExtrude(wingPts, 0.06 * S, 0.014 * S, { cornerRadius: 0.015 * S });
        const discGeo = new THREE.SphereGeometry(0.11 * S, 10, 8);
        for (const [tag, sz] of [['f', 1], ['b', -1]]) {
            const dz = sz * (L.pedCapW * 0.5 + 0.02 * S);
            const dy = pedTopY + L.pedCapH * 0.5 - 0.02 * S;
            const disc = makeMesh(`obelisk_sun_disc_${tag}`, discGeo, matGold);
            disc.position.set(0, dy, dz);
            animGroup.add(disc);
            if (tag === 'f') {
                for (const sx of [-1, 1]) {
                    const wing = makeMesh(`obelisk_sun_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matInlay);
                    wing.position.set(sx * 0.06 * S, dy, dz - 0.02 * S);
                    if (sx < 0) wing.rotation.y = Math.PI;
                    animGroup.add(wing);
                }
            }
        }
        wingGeo.dispose(); discGeo.dispose();
    }

    if (hasBraziersAndRelics) {
        const brazPedGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.22 * S, 0.14 * S], [0.15 * S, 0.42 * S], [0.20 * S, 0.58 * S], [0, 0.58 * S]
        ], 10);
        const brazBowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.02 * S], [0.28 * S, 0.14 * S], [0.30 * S, 0.24 * S], [0.22 * S, 0.24 * S], [0.16 * S, 0.10 * S], [0, 0.10 * S]
        ], 12);
        const flameGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0.06 * S], [0.12 * S, 0.22 * S], [0.05 * S, 0.36 * S], [0, 0.44 * S]
        ], 10);

        for (const [tag, xRat] of [['l', 0.76], ['r', -0.76]]) {
            const bPed = markNamedPart(makeMesh(`brazier_pedestal_${tag}`, brazPedGeo, matDarkStone));
            placeOnPlinth(bPed, plinth, { xRatio: xRat, zRatio: 0.72, margin: 0.22 * S, embed: 0.03 * S });
            animGroup.add(bPed);
            const bBowl = makeMesh(`brazier_bowl_${tag}`, brazBowlGeo, matGold);
            bBowl.position.set(bPed.position.x, bPed.position.y + 0.54 * S, bPed.position.z);
            const bFlame = makeMesh(`brazier_flame_${tag}`, flameGeo, matGlow, false);
            bFlame.position.set(bPed.position.x, bPed.position.y + 0.66 * S, bPed.position.z);
            animGroup.add(bBowl, bFlame);
        }
        brazPedGeo.dispose(); brazBowlGeo.dispose(); flameGeo.dispose();

        const altar = markNamedPart(makeMesh('obelisk_offering_altar', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.52 * S, 0.48 * S, 0.04 * S, 2, 2.5, 0.90)), matStone));
        placeOnPlinth(altar, plinth, { xRatio: -0.78, zRatio: 0.08, margin: 0.20 * S, embed: 0.03 * S });
        altar.rotation.y = Math.PI * 0.5;
        animGroup.add(altar);

        const bowlGeo = makeLatheProfile([
            [0, 0], [0.12 * S, 0], [0.18 * S, 0.09 * S], [0.16 * S, 0.13 * S], [0.10 * S, 0.06 * S], [0, 0.06 * S]
        ], 10);
        const offBowl = makeMesh('obelisk_offering_bowl', bowlGeo, matInlay);
        offBowl.position.set(altar.position.x, altar.position.y + 0.25 * S, altar.position.z);
        animGroup.add(offBowl);
        bowlGeo.dispose();

        const amphoraGeo = makeLatheProfile([
            [0, 0], [0.09 * S, 0], [0.18 * S, 0.18 * S], [0.16 * S, 0.34 * S], [0.08 * S, 0.44 * S], [0.11 * S, 0.50 * S], [0, 0.50 * S]
        ], 10);
        for (const [ai, axRat, azRat, aScale] of [[1, 0.78, -0.22, 1.0], [2, 0.68, -0.52, 0.78]]) {
            const jar = makeMesh(`obelisk_amphora_${ai}`, amphoraGeo, matClay);
            jar.scale.setScalar(aScale);
            placeOnPlinth(jar, plinth, { xRatio: axRat, zRatio: azRat, margin: 0.18 * S, embed: 0.04 * S });
            jar.rotation.z = (rand() - 0.5) * 0.09;
            animGroup.add(jar);
        }
        amphoraGeo.dispose();

        const ruinBlock = makeMesh('obelisk_ruin_block', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.28 * S, 0.44 * S, 0.04 * S, 1, 2.4)), matStone);
        placeOnPlinth(ruinBlock, plinth, { xRatio: -0.72, zRatio: -0.72, margin: 0.20 * S, embed: 0.04 * S });
        ruinBlock.rotation.set(0.04, 0.52, -0.05);
        animGroup.add(ruinBlock);

        const bladePts = [[0, 0], [0.07 * S, 0.14 * S], [0.02 * S, 0.42 * S], [-0.02 * S, 0.42 * S], [-0.07 * S, 0.14 * S]];
        const bladeGeo = makeBeveledExtrude(bladePts, 0.03 * S, 0.008 * S, { cornerRadius: 0.01 * S });
        for (let bi = 0; bi < 4; bi++) {
            const ang = (bi / 4) * Math.PI * 2 + 0.35;
            const blade = makeMesh(`obelisk_agave_blade_${bi + 1}`, bladeGeo, matFoliage);
            blade.position.set(1.66 * S, L.plinthH - 0.02 * S, -1.44 * S);
            blade.rotation.set(0.42, ang, 0);
            animGroup.add(blade);
        }
        bladeGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.step1W * 0.5 + 0.62 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, apexY + L.rFinial * 1.65, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([plinth, step1, pedestal, pedCornice], { name: 'col_obelisk_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaft, pyramidion], { name: 'col_obelisk_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
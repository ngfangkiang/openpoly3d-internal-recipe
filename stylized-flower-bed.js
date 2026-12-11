// Asset: stylized_flower_bed | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi miniature diorama raised flower bed with 3 border styles, dual sculpted botanical species, and asymmetric lantern & botanical plaque.
export const meta = {
    id: 'stylized_flower_bed',
    name: 'Stylized Garden Flower Bed',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['garden_decor', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['flower_bed', 'garden', 'nature', 'flowers', 'planter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spring_meadow', options: ['spring_meadow', 'sunset_tulip', 'moonlight_lavender'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.0, step: 0.2 },
        borderStyle: { type: 'select', group: 'structure', default: 'stone_curb', options: ['stone_curb', 'timber_raised', 'wrought_iron'] },
        hasLanternAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spring Stone Bed',
            values: { colorway: 'spring_meadow', accentColor: '', bedLength: 1.6, borderStyle: 'stone_curb', hasLanternAndSign: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Timber Box',
            values: { colorway: 'sunset_tulip', accentColor: '', bedLength: 1.2, borderStyle: 'timber_raised', hasLanternAndSign: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Iron Parterre',
            values: { colorway: 'spring_meadow', accentColor: '', bedLength: 2.0, borderStyle: 'wrought_iron', hasLanternAndSign: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlight Lantern Bed',
            values: { colorway: 'moonlight_lavender', accentColor: '#FFBE42', bedLength: 1.6, borderStyle: 'wrought_iron', hasLanternAndSign: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sunset Raised Planter',
            values: { colorway: 'sunset_tulip', accentColor: '#FF9E2C', bedLength: 1.8, borderStyle: 'timber_raised', hasLanternAndSign: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['garden_stone_bench', 'wooden_garden_arch', 'terracotta_potted_shrub', 'vintage_garden_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferWorldTerrainRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spring_meadow', 'sunset_tulip', 'moonlight_lavender'], 'spring_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 1.2, 2.0, 1.6);
    const borderStyle = pick(options.borderStyle, ['stone_curb', 'timber_raised', 'wrought_iron'], 'stone_curb');
    const hasLanternAndSign = options.hasLanternAndSign !== undefined ? Boolean(options.hasLanternAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, borderStyle, hasLanternAndSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        spring_meadow: {
            stone: '#8D959E', wood: '#9C6B3F', foliage: '#52A846', foliageDark: '#2E6F40',
            petalMain: '#E85D75', petalAlt: '#FFD15C', pollen: '#F59E2D', glow: '#FFAE38'
        },
        sunset_tulip: {
            stone: '#9C8E82', wood: '#875731', foliage: '#4E9E44', foliageDark: '#2B643A',
            petalMain: '#EB5E3C', petalAlt: '#FFCA4B', pollen: '#D94E28', glow: '#FF9E2C'
        },
        moonlight_lavender: {
            stone: '#7C8696', wood: '#6E4C36', foliage: '#3D8C62', foliageDark: '#235946',
            petalMain: '#8A6AE6', petalAlt: '#72C4FF', pollen: '#FFE07D', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.spring_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedW = bedLength * S;
    const bedD = 1.02 * S;
    const plinthH = 0.08 * S;
    const borderH = (borderStyle === 'timber_raised' ? 0.34 : borderStyle === 'wrought_iron' ? 0.22 : 0.28) * S;
    const soilTopY = plinthH + borderH - 0.02 * S;

    const L = strictLayout({
        S,
        bedW,
        bedD,
        plinthW: bedW + 0.34 * S,
        plinthD: bedD + 0.34 * S,
        plinthH,
        borderH,
        borderThick: 0.12 * S,
        innerW: bedW - 0.18 * S,
        innerD: bedD - 0.18 * S,
        soilTopY,
        fenceH: 0.26 * S,
        smoothness: clamp(roleProfile.smoothness, 2.25, 2.6, 2.45)
    });

    const matGrassPad = makeMat('mat_bed_grass_pad', 'primary_surface', { color: '#56A846', roughness: 0.86, metalness: 0.02 });
    const matSoil = makeMat('mat_bed_soil', 'stone_mineral', { color: '#5A3E2B', roughness: 0.92, metalness: 0.0, microKind: 'stone' });
    const matStone = makeMat('mat_bed_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone' });
    const matWood = makeMat('mat_bed_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matFoliage = makeMat('mat_bed_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.56, metalness: 0.02 });
    const matFoliageDark = makeMat('mat_bed_foliage_dark', 'secondary_trim', { color: pal.foliageDark, roughness: 0.62, metalness: 0.02 });
    const matPetalMain = makeMat('mat_bed_petal_main', 'cloth_accent', { color: pal.petalMain, roughness: 0.44, metalness: 0.03 });
    const matPetalAlt = makeMat('mat_bed_petal_alt', 'cloth_accent', { color: pal.petalAlt, roughness: 0.44, metalness: 0.03 });
    const matPollen = makeMat('mat_bed_pollen', 'primary_surface', { color: pal.pollen, roughness: 0.48, metalness: 0.02 });
    const matTerracotta = makeMat('mat_bed_terracotta', 'secondary_trim', { color: '#C46845', roughness: 0.78, metalness: 0.02 });
    const matIron = makeMat('mat_bed_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_bed_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_bed_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spring_meadow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_stone) matByName.mat_bed_stone.color.set(p.stone);
        if (matByName.mat_bed_wood) matByName.mat_bed_wood.color.set(p.wood);
        if (matByName.mat_bed_foliage) matByName.mat_bed_foliage.color.set(p.foliage);
        if (matByName.mat_bed_foliage_dark) matByName.mat_bed_foliage_dark.color.set(p.foliageDark);
        if (matByName.mat_bed_petal_main) matByName.mat_bed_petal_main.color.set(p.petalMain);
        if (matByName.mat_bed_petal_alt) matByName.mat_bed_petal_alt.color.set(p.petalAlt);
        if (matByName.mat_bed_pollen) matByName.mat_bed_pollen.color.set(p.pollen);
        if (matByName.mat_bed_lantern_glow) {
            matByName.mat_bed_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_bed_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_bed_lantern_glow, g, 1.45);
        }
    });

    // 1. Grounded Miniature Grass Plinth
    const plinth = markNamedPart(makeMesh(
        'flower_bed_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.035 * S, 2, L.smoothness),
        matGrassPad
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const baseY = L.plinthH - 0.015 * S;

    // 2. Raised Border Structure (3 distinct structural styles)
    if (borderStyle === 'stone_curb') {
        const countX = Math.max(4, Math.round(bedLength / 0.34));
        const countZ = 3;
        const blockLenX = (L.bedW - 0.24 * S) / countX;
        const blockLenZ = (L.bedD - 0.24 * S) / countZ;
        const stoneGeoX = bakeConvexEdgeHighlight(makeRoundedBox(blockLenX * 0.94, L.borderH, L.borderThick, 0.028 * S, 2, 2.45, 0.94));
        const stoneGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(L.borderThick, L.borderH, blockLenZ * 0.94, 0.028 * S, 2, 2.45, 0.94));

        for (const sz of [-1, 1]) {
            for (let i = 0; i < countX; i++) {
                const bx = -L.bedW * 0.5 + 0.12 * S + (i + 0.5) * blockLenX;
                const hJitter = (rand() - 0.5) * 0.016 * S;
                const stone = makeMesh(`curb_stone_x_${sz > 0 ? 'f' : 'b'}_${i}`, stoneGeoX, matStone);
                stone.position.set(bx, baseY + L.borderH * 0.5 + hJitter, sz * (L.bedD * 0.5 - L.borderThick * 0.5));
                stone.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.04);
                animGroup.add(stone);
            }
        }
        for (const sx of [-1, 1]) {
            for (let j = 0; j < countZ; j++) {
                const bz = -L.bedD * 0.5 + 0.12 * S + (j + 0.5) * blockLenZ;
                const hJitter = (rand() - 0.5) * 0.016 * S;
                const stone = makeMesh(`curb_stone_z_${sx > 0 ? 'l' : 'r'}_${j}`, stoneGeoZ, matStone);
                stone.position.set(sx * (L.bedW * 0.5 - L.borderThick * 0.5), baseY + L.borderH * 0.5 + hJitter, bz);
                stone.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.04);
                animGroup.add(stone);
            }
        }
        stoneGeoX.dispose();
        stoneGeoZ.dispose();

        const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.borderH + 0.06 * S, 0.18 * S, 0.03 * S, 2, 2.45, 0.92));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.065 * S, 0.22 * S, 0.022 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const px = sx * (L.bedW * 0.5 - 0.06 * S);
                const pz = sz * (L.bedD * 0.5 - 0.06 * S);
                const pillar = makeMesh(`corner_stone_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matStone);
                pillar.position.set(px, baseY + (L.borderH + 0.06 * S) * 0.5, pz);
                const cap = makeMesh(`corner_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capGeo, matStone);
                cap.position.set(px, baseY + L.borderH + 0.075 * S, pz);
                animGroup.add(pillar, cap);
            }
        }
        pillarGeo.dispose();
        capGeo.dispose();
    } else if (borderStyle === 'timber_raised') {
        const tierH = L.borderH * 0.52;
        const plankXBot = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.06 * S, tierH, L.borderThick, 0.022 * S, 2, 2.45));
        const plankXTop = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.08 * S, tierH, L.borderThick - 0.014 * S, 0.022 * S, 2, 2.45));
        const plankZBot = bakeConvexEdgeHighlight(makeRoundedBox(L.borderThick, tierH, L.bedD - 0.06 * S, 0.022 * S, 2, 2.45));
        const plankZTop = bakeConvexEdgeHighlight(makeRoundedBox(L.borderThick - 0.014 * S, tierH, L.bedD - 0.08 * S, 0.022 * S, 2, 2.45));

        for (const sz of [-1, 1]) {
            const zPos = sz * (L.bedD * 0.5 - L.borderThick * 0.5);
            const pBot = makeMesh(`timber_plank_x_bot_${sz > 0 ? 'f' : 'b'}`, plankXBot, matWood);
            pBot.position.set(0, baseY + tierH * 0.5, zPos);
            const pTop = makeMesh(`timber_plank_x_top_${sz > 0 ? 'f' : 'b'}`, plankXTop, matWood);
            pTop.position.set(0, baseY + tierH * 1.46, zPos);
            animGroup.add(pBot, pTop);
        }
        for (const sx of [-1, 1]) {
            const xPos = sx * (L.bedW * 0.5 - L.borderThick * 0.5);
            const pBot = makeMesh(`timber_plank_z_bot_${sx > 0 ? 'l' : 'r'}`, plankZBot, matWood);
            pBot.position.set(xPos, baseY + tierH * 0.5, 0);
            const pTop = makeMesh(`timber_plank_z_top_${sx > 0 ? 'l' : 'r'}`, plankZTop, matWood);
            pTop.position.set(xPos, baseY + tierH * 1.46, 0);
            animGroup.add(pBot, pTop);
        }
        plankXBot.dispose(); plankXTop.dispose(); plankZBot.dispose(); plankZTop.dispose();

        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.borderH + 0.08 * S, 0.15 * S, 0.025 * S, 2, 2.5));
        const strapGeo = makeRoundedBox(0.175 * S, 0.055 * S, 0.175 * S, 0.012 * S, 1, 2.6);
        const rivetGeo = new THREE.SphereGeometry(0.016 * S, 6, 5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const px = sx * (L.bedW * 0.5 - 0.05 * S);
                const pz = sz * (L.bedD * 0.5 - 0.05 * S);
                const post = makeMesh(`timber_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matWood);
                post.position.set(px, baseY + (L.borderH + 0.08 * S) * 0.5, pz);
                const strap = makeMesh(`timber_strap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, strapGeo, matIron);
                strap.position.set(px, baseY + L.borderH * 0.55, pz);
                const rivet = makeMesh(`timber_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                rivet.position.set(px + sx * 0.085 * S, baseY + L.borderH * 0.55, pz + sz * 0.085 * S);
                animGroup.add(post, strap, rivet);
            }
        }
        postGeo.dispose(); strapGeo.dispose(); rivetGeo.dispose();
    } else {
        // 'wrought_iron': molded stone curb + sculpted iron hoop arches & finials
        const curbX = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.borderH, L.borderThick, 0.025 * S, 2, 2.45));
        const curbZ = bakeConvexEdgeHighlight(makeRoundedBox(L.borderThick, L.borderH, L.bedD - L.borderThick * 1.6, 0.025 * S, 2, 2.45));
        for (const sz of [-1, 1]) {
            const c = makeMesh(`iron_curb_x_${sz > 0 ? 'f' : 'b'}`, curbX, matStone);
            c.position.set(0, baseY + L.borderH * 0.5, sz * (L.bedD * 0.5 - L.borderThick * 0.5));
            animGroup.add(c);
        }
        for (const sx of [-1, 1]) {
            const c = makeMesh(`iron_curb_z_${sx > 0 ? 'l' : 'r'}`, curbZ, matStone);
            c.position.set(sx * (L.bedW * 0.5 - L.borderThick * 0.5), baseY + L.borderH * 0.5, 0);
            animGroup.add(c);
        }
        curbX.dispose(); curbZ.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.026 * S, L.fenceH * 0.72],
            [0.042 * S, L.fenceH * 0.84], [0.024 * S, L.fenceH * 0.96],
            [0.010 * S, L.fenceH * 1.12], [0, L.fenceH * 1.18]
        ], lodSeg(10, 8));
        const curbTopY = baseY + L.borderH - 0.02 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const fin = makeMesh(`iron_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finialGeo, matIron);
                fin.position.set(sx * (L.bedW * 0.5 - L.borderThick * 0.5), curbTopY, sz * (L.bedD * 0.5 - L.borderThick * 0.5));
                animGroup.add(fin);
            }
        }
        finialGeo.dispose();

        const hoopsX = Math.max(3, Math.round(bedLength / 0.42));
        const spanX = (L.bedW - L.borderThick) / hoopsX;
        for (const sz of [-1, 1]) {
            const zRail = sz * (L.bedD * 0.5 - L.borderThick * 0.5);
            for (let i = 0; i < hoopsX; i++) {
                const x0 = -(L.bedW - L.borderThick) * 0.5 + i * spanX + 0.03 * S;
                const x1 = -(L.bedW - L.borderThick) * 0.5 + (i + 1) * spanX - 0.03 * S;
                const xm = (x0 + x1) * 0.5;
                const hoopPts = [
                    [x0, curbTopY, zRail],
                    [x0 + (x1 - x0) * 0.14, curbTopY + L.fenceH * 0.86, zRail],
                    [xm, curbTopY + L.fenceH, zRail],
                    [x1 - (x1 - x0) * 0.14, curbTopY + L.fenceH * 0.86, zRail],
                    [x1, curbTopY, zRail]
                ];
                const hoop = makeMesh(`iron_hoop_x_${sz > 0 ? 'f' : 'b'}_${i}`, makeTaperedTube(hoopPts, 0.015 * S, lodSeg(12, 8), lodSeg(6, 5)), matIron);
                animGroup.add(hoop);
            }
        }
        const hoopsZ = 2;
        const spanZ = (L.bedD - L.borderThick) / hoopsZ;
        for (const sx of [-1, 1]) {
            const xRail = sx * (L.bedW * 0.5 - L.borderThick * 0.5);
            for (let j = 0; j < hoopsZ; j++) {
                const z0 = -(L.bedD - L.borderThick) * 0.5 + j * spanZ + 0.03 * S;
                const z1 = -(L.bedD - L.borderThick) * 0.5 + (j + 1) * spanZ - 0.03 * S;
                const zm = (z0 + z1) * 0.5;
                const hoopPts = [
                    [xRail, curbTopY, z0],
                    [xRail, curbTopY + L.fenceH * 0.86, z0 + (z1 - z0) * 0.14],
                    [xRail, curbTopY + L.fenceH, zm],
                    [xRail, curbTopY + L.fenceH * 0.86, z1 - (z1 - z0) * 0.14],
                    [xRail, curbTopY, z1]
                ];
                const hoop = makeMesh(`iron_hoop_z_${sx > 0 ? 'l' : 'r'}_${j}`, makeTaperedTube(hoopPts, 0.015 * S, lodSeg(12, 8), lodSeg(6, 5)), matIron);
                animGroup.add(hoop);
            }
        }
    }

    // 3. Sculpted Soil Core & Organic Mound
    const soilCoreH = L.borderH * 0.86;
    const soilCore = markNamedPart(makeMesh(
        'flower_bed_soil_core',
        makeRoundedBox(L.innerW, soilCoreH, L.innerD, 0.04 * S, 2, 2.4),
        matSoil
    ));
    soilCore.position.set(0, baseY + soilCoreH * 0.5, 0);
    animGroup.add(soilCore);

    const soilMound = makeMesh(
        'flower_bed_soil_mound',
        makeSmoothBlob(0.5 * S, {
            wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.06, freq: 2.2,
            scaleX: (L.innerW * 0.96) / S, scaleY: 0.22, scaleZ: (L.innerD * 0.94) / S, seed: 11
        }),
        matSoil
    );
    soilMound.position.set(0, L.soilTopY - 0.04 * S, 0);
    animGroup.add(soilMound);

    // 4. Plump Vinyl-Chibi Foliage Cushions (Front, Center & Back coverage)
    const bushLayout = [
        [-0.36, -0.18, 0.22, 1.25, 0.68, 1.12, true],
        [0.02, -0.22, 0.24, 1.32, 0.72, 1.15, false],
        [0.34, -0.16, 0.21, 1.18, 0.66, 1.08, true],
        [-0.24, 0.18, 0.20, 1.20, 0.64, 1.05, false],
        [0.18, 0.20, 0.21, 1.22, 0.66, 1.10, true],
        [0.0, 0.02, 0.23, 1.30, 0.74, 1.12, false]
    ];
    for (let bi = 0; bi < bushLayout.length; bi++) {
        const [rx, rz, rBush, sx, sy, sz, isDark] = bushLayout[bi];
        const bush = makeMesh(
            `foliage_cushion_${bi + 1}`,
            makeSmoothBlob(rBush * S, {
                wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.12, freq: 2.8,
                scaleX: sx, scaleY: sy, scaleZ: sz, seed: 30 + bi * 7
            }),
            isDark ? matFoliageDark : matFoliage
        );
        bush.position.set(rx * L.innerW, L.soilTopY + 0.05 * S, rz * L.innerD);
        animGroup.add(bush);
    }

    // 5. Sculpted Hero Flowers — Dual Species (Vinyl Daisies & Cupped Tulips)
    const rDaisyCenter = 0.048 * S;
    const daisyPetalGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.68, scaleY: 0.34, scaleZ: 1.35, seed: 71 });
    const daisyCenterGeo = makeSmoothBlob(rDaisyCenter, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0, seed: 72 });
    const tulipCupGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.008 * S], [0.064 * S, 0.048 * S],
        [0.072 * S, 0.105 * S], [0.056 * S, 0.155 * S], [0.036 * S, 0.140 * S], [0, 0.088 * S]
    ], lodSeg(10, 8));
    const leafBladeGeo = makeSmoothBlob(0.056 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.58, scaleY: 0.24, scaleZ: 1.45, seed: 79 });

    const flowerCols = Math.max(4, Math.round(bedLength * 3.1));
    let flowerIdx = 0;
    for (let c = 0; c < flowerCols; c++) {
        const uX = flowerCols === 1 ? 0 : (c / (flowerCols - 1)) * 2 - 1;
        const rows = c % 2 === 0 ? [-0.26, 0.22] : [-0.04, 0.26];
        for (const uZ of rows) {
            flowerIdx++;
            const fx = uX * (L.innerW * 0.40) + (rand() - 0.5) * 0.07 * S;
            const fz = uZ * (L.innerD * 0.92) + (rand() - 0.5) * 0.06 * S;
            // Keep clear of the asymmetric lantern/sign corners if enabled
            if (hasLanternAndSign && fx > L.innerW * 0.28 && fz < -L.innerD * 0.18) continue;
            if (hasLanternAndSign && fx < -L.innerW * 0.26 && fz > L.innerD * 0.16) continue;

            const isTulip = (flowerIdx % 2 === 0);
            const stemH = (isTulip ? 0.29 + rand() * 0.09 : 0.22 + rand() * 0.08) * S;
            const leanX = (rand() - 0.5) * 0.07 * S;
            const leanZ = (rand() - 0.5) * 0.07 * S;
            const stemBaseY = L.soilTopY - 0.04 * S;
            const stemTop = [fx + leanX, stemBaseY + stemH, fz + leanZ];

            const stemPts = [
                [fx, stemBaseY, fz],
                [fx + leanX * 0.35, stemBaseY + stemH * 0.52, fz + leanZ * 0.35],
                stemTop
            ];
            const stem = makeMesh(
                `flower_stem_${flowerIdx}`,
                makeTaperedTube(stemPts, [0.018 * S, 0.015 * S, 0.013 * S], lodSeg(6, 5), lodSeg(6, 5)),
                matFoliageDark
            );
            animGroup.add(stem);

            // Pair of stem leaves
            const leafAng = rand() * Math.PI * 2;
            const leaf = makeMesh(`flower_leaf_${flowerIdx}`, leafBladeGeo, matFoliage);
            leaf.position.set(fx + leanX * 0.35 + Math.cos(leafAng) * 0.04 * S, stemBaseY + stemH * 0.46, fz + leanZ * 0.35 + Math.sin(leafAng) * 0.04 * S);
            leaf.rotation.set(0.35, -leafAng + Math.PI * 0.5, 0.18);
            animGroup.add(leaf);

            const petalMat = (flowerIdx % 3 === 0) ? matPetalAlt : matPetalMain;
            if (isTulip) {
                const tulip = makeMesh(`flower_tulip_${flowerIdx}`, tulipCupGeo, petalMat);
                tulip.position.set(stemTop[0], stemTop[1] - 0.012 * S, stemTop[2]);
                tulip.rotation.set((rand() - 0.5) * 0.24, rand() * Math.PI * 2, (rand() - 0.5) * 0.24);
                animGroup.add(tulip);
            } else {
                const headGroup = new THREE.Group();
                headGroup.name = `flower_daisy_head_${flowerIdx}`;
                headGroup.position.set(stemTop[0], stemTop[1], stemTop[2]);
                headGroup.rotation.set(0.28 + (rand() - 0.5) * 0.3, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);

                const centerMesh = makeMesh(`daisy_center_${flowerIdx}`, daisyCenterGeo, matPollen);
                headGroup.add(centerMesh);
                const petalCount = 6;
                for (let p = 0; p < petalCount; p++) {
                    const ang = (p / petalCount) * Math.PI * 2;
                    const pet = makeMesh(`daisy_petal_${flowerIdx}_${p}`, daisyPetalGeo, petalMat);
                    pet.position.set(Math.sin(ang) * 0.068 * S, -0.004 * S, Math.cos(ang) * 0.068 * S);
                    pet.rotation.set(0.16, ang, 0);
                    headGroup.add(pet);
                }
                animGroup.add(headGroup);
            }
        }
    }
    daisyPetalGeo.dispose();
    daisyCenterGeo.dispose();
    tulipCupGeo.dispose();
    leafBladeGeo.dispose();

    // 6. Clamped Perimeter Garden Pebbles (front & back detail)
    const pebbleGeo = makeSmoothBlob(0.052 * S, { wSeg: 7, hSeg: 6, amp: 0.10, scaleX: 1.25, scaleY: 0.56, scaleZ: 1.05, seed: 91 });
    const pebbleCoords = [
        [-L.bedW * 0.36, L.bedD * 0.5 + 0.08 * S],
        [L.bedW * 0.14, L.bedD * 0.5 + 0.09 * S],
        [-L.bedW * 0.18, -(L.bedD * 0.5 + 0.08 * S)],
        [L.bedW * 0.34, -(L.bedD * 0.5 + 0.08 * S)]
    ];
    for (let pi = 0; pi < pebbleCoords.length; pi++) {
        const px = clamp(pebbleCoords[pi][0], -(L.plinthW * 0.5 - 0.09 * S), L.plinthW * 0.5 - 0.09 * S, 0);
        const pz = clamp(pebbleCoords[pi][1], -(L.plinthD * 0.5 - 0.09 * S), L.plinthD * 0.5 - 0.09 * S, 0);
        const peb = makeMesh(`garden_pebble_${pi + 1}`, pebbleGeo, matStone);
        peb.position.set(px, L.plinthH + 0.012 * S, pz);
        peb.rotation.y = rand() * Math.PI;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // 7. Hero Asymmetric Accents: Garden Stake Lantern + Botanical Plaque + Mini Terracotta Pot
    if (hasLanternAndSign) {
        // A. Shepherd's Crook Garden Lantern (Right-Rear inside bed)
        const lanX = L.innerW * 0.36;
        const lanZ = -L.innerD * 0.24;
        const lanBaseY = L.soilTopY - 0.06 * S;
        const crookPts = [
            [lanX, lanBaseY, lanZ],
            [lanX, lanBaseY + 0.44 * S, lanZ],
            [lanX, lanBaseY + 0.72 * S, lanZ],
            [lanX - 0.06 * S, lanBaseY + 0.84 * S, lanZ + 0.04 * S],
            [lanX - 0.16 * S, lanBaseY + 0.80 * S, lanZ + 0.09 * S],
            [lanX - 0.18 * S, lanBaseY + 0.72 * S, lanZ + 0.10 * S]
        ];
        const lanternPost = markNamedPart(makeMesh(
            'garden_lantern_post',
            makeTaperedTube(crookPts, [0.022 * S, 0.018 * S, 0.016 * S, 0.015 * S, 0.014 * S, 0.013 * S], lodSeg(16, 10), lodSeg(8, 6)),
            matIron
        ));
        animGroup.add(lanternPost);

        const lx = lanX - 0.18 * S;
        const lz = lanZ + 0.10 * S;
        const lanTopY = lanBaseY + 0.72 * S;

        const lanCap = makeMesh('garden_lantern_cap', makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.072 * S, 0.036 * S], [0.028 * S, 0.068 * S], [0, 0.082 * S]
        ], lodSeg(10, 8)), matBrass);
        lanCap.position.set(lx, lanTopY - 0.065 * S, lz);

        const lanGlass = markNamedPart(makeMesh('garden_lantern_glass', makeLatheProfile([
            [0, 0], [0.048 * S, 0.008 * S], [0.062 * S, 0.062 * S], [0.056 * S, 0.118 * S], [0, 0.125 * S]
        ], lodSeg(10, 8)), matGlow, false));
        lanGlass.position.set(lx, lanTopY - 0.182 * S, lz);

        const lanBase = makeMesh('garden_lantern_base', makeLatheProfile([
            [0, 0], [0.032 * S, 0.012 * S], [0.066 * S, 0.034 * S], [0.056 * S, 0.046 * S], [0, 0.046 * S]
        ], lodSeg(10, 8)), matIron);
        lanBase.position.set(lx, lanTopY - 0.215 * S, lz);
        animGroup.add(lanCap, lanGlass, lanBase);

        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            makeStrutBetween(
                `lantern_cage_rib_${k + 1}`,
                [lx + Math.cos(ang) * 0.064 * S, lanTopY - 0.062 * S, lz + Math.sin(ang) * 0.064 * S],
                [lx + Math.cos(ang) * 0.058 * S, lanTopY - 0.178 * S, lz + Math.sin(ang) * 0.058 * S],
                0.008 * S, matIron, { parent: animGroup, embed: 0.008 * S }
            );
        }

        // B. Botanical Wooden Sign Plaque (Front-Left inside bed)
        const signX = -L.innerW * 0.34;
        const signZ = L.innerD * 0.26;
        const signStake = makeMesh(
            'botanical_sign_stake',
            bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.34 * S, 0.052 * S, 0.012 * S, 1, 2.5)),
            matWood
        );
        signStake.position.set(signX, L.soilTopY + 0.10 * S, signZ);
        signStake.rotation.y = 0.24;
        animGroup.add(signStake);

        const signBoard = markNamedPart(makeMesh(
            'botanical_sign_board',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.19 * S, 0.042 * S, 0.014 * S, 2, 2.45)),
            matWood
        ));
        signBoard.position.set(signX, L.soilTopY + 0.26 * S, signZ + 0.02 * S);
        signBoard.rotation.set(-0.18, 0.24, 0);
        animGroup.add(signBoard);

        const plaqueDecalMat = makeCanvasDecal('mat_botanical_plaque', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F6ECD8';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6E4726';
            ctx2d.lineWidth = 18;
            ctx2d.strokeRect(20, 20, w - 40, h - 40);
            ctx2d.fillStyle = '#3B8C5A';
            ctx2d.beginPath();
            ctx2d.ellipse(106, h * 0.5, 42, 24, -0.5, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#E85D75';
            ctx2d.beginPath();
            ctx2d.arc(124, h * 0.42, 18, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#4A2F1B';
            ctx2d.font = 'bold 74px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('FLORA', 176, h * 0.52, w - 216);
        }, { width: 512, height: 256, roughness: 0.42, metalness: 0.04 });
        mountSurfaceDecal('botanical_sign_decal', signBoard, plaqueDecalMat, [0.27 * S, 0.145 * S], {
            face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: signBoard
        });

        // C. Miniature Terracotta Accent Pot (Front-Right on plinth, strictly clamped)
        const potX = clamp(L.bedW * 0.38, -(L.plinthW * 0.5 - 0.11 * S), L.plinthW * 0.5 - 0.11 * S, 0.45 * S);
        const potZ = clamp(L.bedD * 0.5 + 0.06 * S, -(L.plinthD * 0.5 - 0.11 * S), L.plinthD * 0.5 - 0.11 * S, 0.55 * S);
        const miniPot = markNamedPart(makeMesh('terracotta_mini_pot', makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.072 * S, 0.115 * S], [0.084 * S, 0.125 * S],
            [0.084 * S, 0.156 * S], [0.064 * S, 0.156 * S], [0.052 * S, 0.105 * S], [0, 0.105 * S]
        ], lodSeg(12, 8)), matTerracotta));
        miniPot.position.set(potX, L.plinthH - 0.01 * S, potZ);
        const potSprout = makeMesh('terracotta_pot_sprout', makeSmoothBlob(0.054 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1, seed: 104 }), matFoliage);
        potSprout.position.set(potX, L.plinthH + 0.135 * S, potZ);
        animGroup.add(miniPot, potSprout);

        // D. Two Tiny Firefly Dew-Buds (Localized <= 10% night accent)
        const budGeo = new THREE.SphereGeometry(0.022 * S, 7, 6);
        for (const [di, dx, dz] of [[1, -0.08 * L.innerW, -0.10 * L.innerD], [2, 0.14 * L.innerW, 0.12 * L.innerD]]) {
            const bud = makeMesh(`dew_bud_glow_${di}`, budGeo, matGlow, false);
            bud.position.set(dx, L.soilTopY + 0.19 * S, dz);
            animGroup.add(bud);
        }
        budGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('tile_center', animGroup, [0, L.soilTopY + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_flower_bed_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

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
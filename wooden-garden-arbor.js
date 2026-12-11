// Asset: wooden_garden_arbor | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi garden arbor on rounded flagstone plinth, tapered timber posts, lapped diamond lattice trellises,
// curved pergola or gabled roof option, climbing vines, cloud-puff foliage & blossoms, optional planters, lantern & birdhouse.

export const meta = {
    id: 'wooden_garden_arbor',
    name: 'Wooden Garden Arbor',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['garden_walkway', 'climbing_foliage', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['arbor', 'pergola', 'garden', 'trellis', 'wood', 'vines', 'flowers', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_rose', options: ['cedar_rose', 'whitewash_wisteria', 'weathered_ivy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archWidth: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.7, step: 0.15 },
        archStyle: { type: 'select', group: 'structure', default: 'curved_pergola', options: ['curved_pergola', 'gabled_trellis'] },
        hasLanternAndPlanters: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cedar Rose Pergola',
            values: { colorway: 'cedar_rose', accentColor: '', archWidth: 2.2, archStyle: 'curved_pergola', hasLanternAndPlanters: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Ivy Arch',
            values: { colorway: 'weathered_ivy', accentColor: '', archWidth: 1.8, archStyle: 'curved_pergola', hasLanternAndPlanters: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Wisteria Arbor',
            values: { colorway: 'whitewash_wisteria', accentColor: '', archWidth: 2.7, archStyle: 'curved_pergola', hasLanternAndPlanters: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Gabled Arbor',
            values: { colorway: 'cedar_rose', accentColor: '#FFAE42', archWidth: 2.2, archStyle: 'gabled_trellis', hasLanternAndPlanters: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimal Gabled Trellis',
            values: { colorway: 'whitewash_wisteria', accentColor: '#9B72E8', archWidth: 2.4, archStyle: 'gabled_trellis', hasLanternAndPlanters: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['garden_stone_bench', 'wooden_picket_fence', 'flower_planter_box', 'garden_iron_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_rose', 'whitewash_wisteria', 'weathered_ivy'], 'cedar_rose');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archWidth = clamp(options.archWidth, 1.8, 2.7, 2.2);
    const archStyle = pick(options.archStyle, ['curved_pergola', 'gabled_trellis'], 'curved_pergola');
    const hasLanternAndPlanters = options.hasLanternAndPlanters !== undefined ? Boolean(options.hasLanternAndPlanters) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archWidth, archStyle, hasLanternAndPlanters, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_rose: {
            timber: '#9C663B', timberDark: '#6B4223', stone: '#868D96', grass: '#56A846',
            foliage: '#3B8449', foliageLight: '#68B458', blossom: '#E85D75',
            iron: '#3A414A', glow: '#FF9E2C', decalBg: '#6B4223', decalPrimary: '#F3D082'
        },
        whitewash_wisteria: {
            timber: '#EAE1D2', timberDark: '#C4B6A1', stone: '#949AA3', grass: '#61B052',
            foliage: '#448D52', foliageLight: '#72BC64', blossom: '#A87CE8',
            iron: '#454C56', glow: '#FFD06B', decalBg: '#7C6E5D', decalPrimary: '#EAE1D2'
        },
        weathered_ivy: {
            timber: '#7E6D5A', timberDark: '#56493C', stone: '#737B84', grass: '#4D9640',
            foliage: '#2F6F42', foliageLight: '#549E52', blossom: '#F0B642',
            iron: '#363C44', glow: '#FFAE42', decalBg: '#56493C', decalPrimary: '#E8C468'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_rose;
    const blossomHex = resolveHex(accentColor, pal.blossom);
    const glowHex = resolveHex(accentColor, pal.glow);

    const postSpanX = archWidth * S;
    const planterExtraW = hasLanternAndPlanters ? 1.18 * S : 0.62 * S;
    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.4,
        plinthW: postSpanX + planterExtraW,
        plinthH: 0.16 * S,
        plinthD: 2.35 * S,
        halfSpanX: postSpanX * 0.5,
        halfDepthZ: 0.62 * S,
        postW: 0.16 * S,
        postH: 2.18 * S,
        baseBlockW: 0.25 * S,
        baseBlockH: 0.18 * S,
        archRise: 0.68 * S,
        gableRise: 0.78 * S,
        ribThickZ: 0.12 * S,
        ribDepthY: 0.15 * S,
        overhangX: 0.34 * S,
        overhangZ: 0.30 * S,
        planterW: 0.44 * S,
        planterH: 0.42 * S,
        planterD: 1.06 * S
    });

    const matTimber = makeMat('mat_arbor_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matTimberDark = makeMat('mat_arbor_timber_dark', 'secondary_trim', { color: pal.timberDark, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matStone = makeMat('mat_arbor_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matSoil = makeMat('mat_arbor_soil', 'stone_mineral', { color: '#5A4332', roughness: 0.90, metalness: 0.0 });
    const matGrass = makeMat('mat_arbor_grass', 'primary_surface', { color: pal.grass, roughness: 0.84, metalness: 0.02 });
    const matVine = makeMat('mat_arbor_vine', 'wood_natural', { color: '#4E6B38', roughness: 0.78, metalness: 0.02, microKind: 'bark' });
    const matFoliage = makeMat('mat_arbor_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.68, metalness: 0.02 });
    const matFoliageLight = makeMat('mat_arbor_foliage_light', 'primary_surface', { color: pal.foliageLight, roughness: 0.64, metalness: 0.02 });
    const matBlossom = makeMat('mat_arbor_blossom', 'cloth_accent', { color: blossomHex, roughness: 0.44, metalness: 0.04 });
    const matIron = makeMat('mat_arbor_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_arbor_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_arbor_lantern_glass', 'glass_clear', {
        color: '#FFF2CC', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.40, depthWrite: false
    });
    const matGlow = makeMat('mat_arbor_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_rose;
        const bHex = rHex(applied.accentColor, p.blossom);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arbor_timber) matByName.mat_arbor_timber.color.set(p.timber);
        if (matByName.mat_arbor_timber_dark) matByName.mat_arbor_timber_dark.color.set(p.timberDark);
        if (matByName.mat_arbor_stone) matByName.mat_arbor_stone.color.set(p.stone);
        if (matByName.mat_arbor_grass) matByName.mat_arbor_grass.color.set(p.grass);
        if (matByName.mat_arbor_foliage) matByName.mat_arbor_foliage.color.set(p.foliage);
        if (matByName.mat_arbor_foliage_light) matByName.mat_arbor_foliage_light.color.set(p.foliageLight);
        if (matByName.mat_arbor_blossom) matByName.mat_arbor_blossom.color.set(bHex);
        if (matByName.mat_arbor_iron) matByName.mat_arbor_iron.color.set(p.iron);
        if (matByName.mat_arbor_lantern_glow) {
            matByName.mat_arbor_lantern_glow.color.set(gHex);
            setDayEmissive(matByName.mat_arbor_lantern_glow, gHex, 0.24);
            setNightEmissive(matByName.mat_arbor_lantern_glow, gHex, 1.55);
        }
    });

    // 1. Miniature Garden Plinth & Stepping Flagstones
    const plinth = markNamedPart(makeMesh('arbor_garden_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, L.smooth), matGrass));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthBorder = makeMesh('arbor_plinth_curb', makeRoundedBox(L.plinthW + 0.06 * S, L.plinthH * 0.55, L.plinthD + 0.06 * S, 0.05 * S, 2, L.smooth), matStone);
    plinthBorder.position.set(0, L.plinthH * 0.275, 0);
    animGroup.add(plinthBorder);

    const plinthTopY = L.plinthH;
    const stoneSpecs = [
        { x: -0.06 * S, z: 0.78 * S, w: 0.72 * S, d: 0.42 * S, ry: 0.07 },
        { x: 0.05 * S, z: 0.02 * S, w: 0.80 * S, d: 0.48 * S, ry: -0.05 },
        { x: -0.04 * S, z: -0.74 * S, w: 0.70 * S, d: 0.42 * S, ry: 0.06 }
    ];
    for (let i = 0; i < stoneSpecs.length; i++) {
        const st = stoneSpecs[i];
        const slab = makeMesh(`arbor_flagstone_${i + 1}`, makeRoundedBox(st.w, 0.07 * S, st.d, 0.024 * S, 2, 2.3), matStone);
        slab.position.set(st.x, plinthTopY + 0.015 * S, st.z);
        slab.rotation.set((rand() - 0.5) * 0.03, st.ry, (rand() - 0.5) * 0.03);
        animGroup.add(slab);
    }

    // 2. Four Tapered Timber Posts & Stone Footing Plinths
    const postBaseY = plinthTopY + L.baseBlockH - 0.04 * S;
    const postTopY = postBaseY + L.postH;
    const baseBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseBlockW, L.baseBlockH, L.baseBlockW, 0.03 * S, 2, 2.45, 0.92));
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.026 * S, 2, 2.5, 0.96));
    const collarGeo = makeRoundedBox(L.postW + 0.05 * S, 0.08 * S, L.postW + 0.05 * S, 0.018 * S, 2, 2.5);
    const rivetGeo = new THREE.SphereGeometry(0.016 * S, 7, 5);

    const postMeshes = {};
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * L.halfSpanX;
            const pz = sz * L.halfDepthZ;

            const footing = makeMesh(`arbor_post_footing_${tag}`, baseBlockGeo, matStone);
            footing.position.set(px, plinthTopY + L.baseBlockH * 0.5 - 0.02 * S, pz);
            animGroup.add(footing);

            const post = markNamedPart(makeMesh(`arbor_post_${tag}`, postGeo, matTimber));
            post.position.set(px, postBaseY + L.postH * 0.5, pz);
            animGroup.add(post);
            postMeshes[tag] = post;

            const collar = makeMesh(`arbor_post_collar_${tag}`, collarGeo, matTimberDark);
            collar.position.set(px, postTopY - 0.06 * S, pz);
            animGroup.add(collar);

            const bracket = makeMesh(`arbor_iron_strap_${tag}`, makeRoundedBox(L.postW + 0.024 * S, 0.09 * S, L.postW + 0.024 * S, 0.012 * S, 1, 2.6), matIron);
            bracket.position.set(px, postBaseY + 0.14 * S, pz);
            animGroup.add(bracket);

            const rivet = makeMesh(`arbor_post_rivet_${tag}`, rivetGeo, matBrass, false);
            rivet.position.set(px, postBaseY + 0.14 * S, pz + sz * (L.postW * 0.5 + 0.014 * S));
            animGroup.add(rivet);
        }
    }
    baseBlockGeo.dispose();
    postGeo.dispose();
    collarGeo.dispose();
    rivetGeo.dispose();

    // 3. Side Trellis Rails & Lapped Diamond Lattice Slats (Zero Coplanar Z-Fighting)
    const railSpanZ = L.halfDepthZ * 2 - L.postW * 0.72;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 0.68, 0.09 * S, railSpanZ, 0.016 * S, 1, 2.5));
    const railBotY = postBaseY + 0.24 * S;
    const railMidY = postBaseY + 1.08 * S;
    const railTopY = postTopY - 0.14 * S;

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const px = sx * L.halfSpanX;
        for (const [rName, ry] of [['bot', railBotY], ['mid', railMidY], ['top', railTopY]]) {
            const rail = makeMesh(`arbor_side_rail_${rName}_${sideTag}`, railGeo, matTimberDark);
            rail.position.set(px, ry, 0);
            animGroup.add(rail);
        }

        const innerZ = L.halfDepthZ - L.postW * 0.42;
        const tiers = [[railBotY, railMidY], [railMidY, railTopY]];
        for (let t = 0; t < tiers.length; t++) {
            const [y0, y1] = tiers[t];
            const yMid = (y0 + y1) * 0.5;
            const xFwd = px - 0.014 * S;
            const xBack = px + 0.014 * S;
            const rSlat = 0.018 * S;

            makeStrutBetween(`lattice_a_${sideTag}_${t}_1`, [xFwd, y0, -innerZ], [xFwd, y1, innerZ], rSlat, matTimber, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
            makeStrutBetween(`lattice_a_${sideTag}_${t}_2`, [xFwd, yMid, -innerZ], [xFwd, y1, 0], rSlat, matTimber, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
            makeStrutBetween(`lattice_a_${sideTag}_${t}_3`, [xFwd, y0, 0], [xFwd, yMid, innerZ], rSlat, matTimber, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });

            makeStrutBetween(`lattice_b_${sideTag}_${t}_1`, [xBack, y0, innerZ], [xBack, y1, -innerZ], rSlat, matTimber, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
            makeStrutBetween(`lattice_b_${sideTag}_${t}_2`, [xBack, yMid, innerZ], [xBack, y1, 0], rSlat, matTimber, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
            makeStrutBetween(`lattice_b_${sideTag}_${t}_3`, [xBack, y0, 0], [xBack, yMid, -innerZ], rSlat, matTimber, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        }
    }
    railGeo.dispose();

    // 4. Overhead Arch / Gabled Roof Structure
    let peakTopY = postTopY + L.archRise + L.ribDepthY;
    let lanternAnchorY = postTopY + L.archRise - 0.02 * S;
    const evalArchTopY = (x) => {
        const u = clamp(x / (L.halfSpanX + L.overhangX), -1, 1, 0);
        if (archStyle === 'gabled_trellis') {
            return postTopY + L.gableRise * (1 - Math.abs(u));
        }
        return postTopY + L.archRise * Math.cos(u * Math.PI * 0.5);
    };

    if (archStyle === 'curved_pergola') {
        const outerHalfX = L.halfSpanX + L.overhangX;
        const steps = 16;
        const archPts = [];
        for (let i = 0; i <= steps; i++) {
            const x = -outerHalfX + (i / steps) * (outerHalfX * 2);
            const u = x / outerHalfX;
            const yTop = L.archRise * Math.cos(u * Math.PI * 0.5) + L.ribDepthY;
            archPts.push([x, yTop]);
        }
        for (let i = steps; i >= 0; i--) {
            const x = -outerHalfX + (i / steps) * (outerHalfX * 2);
            const u = x / outerHalfX;
            const yBot = L.archRise * Math.cos(u * Math.PI * 0.5);
            archPts.push([x, yBot]);
        }
        const archRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.ribThickZ, 0.018 * S, { axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2 }));
        for (const sz of [-1, 1]) {
            const rib = markNamedPart(makeMesh(`arbor_arch_rib_${sz > 0 ? 'f' : 'b'}`, archRibGeo, matTimber));
            rib.position.set(0, postTopY - 0.04 * S, sz * L.halfDepthZ);
            animGroup.add(rib);
        }
        archRibGeo.dispose();

        // Pergola purlins spanning Z across both curved ribs
        const purlinLenZ = L.halfDepthZ * 2 + L.overhangZ * 2;
        const purlinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.085 * S, purlinLenZ, 0.018 * S, 2, 2.45));
        const purlinCount = 7;
        for (let i = 0; i < purlinCount; i++) {
            const frac = -0.82 + (i / (purlinCount - 1)) * 1.64;
            const px = frac * L.halfSpanX;
            const u = px / outerHalfX;
            const py = postTopY - 0.04 * S + L.archRise * Math.cos(u * Math.PI * 0.5) + L.ribDepthY + 0.02 * S;
            const slope = -(L.archRise * (Math.PI * 0.5 / outerHalfX)) * Math.sin(u * Math.PI * 0.5);
            const purlin = makeMesh(`arbor_pergola_purlin_${i + 1}`, purlinGeo, matTimberDark);
            purlin.position.set(px, py, 0);
            purlin.rotation.z = Math.atan(slope);
            animGroup.add(purlin);
        }
        purlinGeo.dispose();

        // Sculpted corner knee braces
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const xPost = sx * L.halfSpanX;
                const xInner = sx * (L.halfSpanX - 0.44 * S);
                const yInner = evalArchTopY(xInner);
                makeStrutBetween(`arbor_knee_brace_${tag}`, [xPost, postTopY - 0.46 * S, sz * L.halfDepthZ], [xInner, yInner + 0.02 * S, sz * L.halfDepthZ], 0.036 * S, matTimberDark, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
            }
        }
        peakTopY = postTopY + L.archRise + L.ribDepthY + 0.07 * S;
        lanternAnchorY = postTopY - 0.02 * S + L.archRise;
    } else {
        // Gabled Trellis Roof Structure
        const eaveX = L.halfSpanX + L.overhangX * 0.85;
        const peakY = postTopY + L.gableRise;
        const eaveY = postTopY + 0.04 * S;

        for (const sz of [-1, 1]) {
            const fTag = sz > 0 ? 'f' : 'b';
            const pz = sz * L.halfDepthZ;
            const tieBeam = markNamedPart(makeMesh(`arbor_gable_tie_${fTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.halfSpanX * 2 + L.postW * 1.4, 0.13 * S, 0.12 * S, 0.02 * S, 2, 2.5)), matTimber));
            tieBeam.position.set(0, postTopY + 0.04 * S, pz);
            animGroup.add(tieBeam);

            for (const sx of [-1, 1]) {
                makeStrutBetween(`arbor_rafter_${fTag}_${sx > 0 ? 'l' : 'r'}`, [sx * eaveX, eaveY - 0.08 * S, pz], [0, peakY, pz], 0.058 * S, matTimber, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 });
                makeStrutBetween(`arbor_gable_brace_${fTag}_${sx > 0 ? 'l' : 'r'}`, [sx * L.halfSpanX, postTopY - 0.42 * S, pz], [sx * (L.halfSpanX - 0.36 * S), postTopY + 0.04 * S, pz], 0.035 * S, matTimberDark, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
            }
            makeStrutBetween(`arbor_king_post_${fTag}`, [0, postTopY + 0.06 * S, pz], [0, peakY - 0.02 * S, pz], 0.046 * S, matTimberDark, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        }

        const ridgeLenZ = L.halfDepthZ * 2 + L.overhangZ * 2.2;
        const ridgeBeam = markNamedPart(makeMesh('arbor_gable_ridge', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, ridgeLenZ, 0.025 * S, 2, 2.45)), matTimberDark));
        ridgeBeam.position.set(0, peakY + 0.03 * S, 0);
        animGroup.add(ridgeBeam);

        const slopeAng = Math.atan2(peakY - (eaveY - 0.08 * S), eaveX);
        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.07 * S, ridgeLenZ - 0.06 * S, 0.015 * S, 1, 2.5));
        for (const sx of [-1, 1]) {
            for (const frac of [0.28, 0.56, 0.84]) {
                const px = sx * eaveX * frac;
                const py = peakY - (peakY - (eaveY - 0.08 * S)) * frac + 0.055 * S;
                const slat = makeMesh(`arbor_gable_purlin_${sx > 0 ? 'l' : 'r'}_${Math.round(frac * 10)}`, slatGeo, matTimber);
                slat.position.set(px, py, 0);
                slat.rotation.z = -sx * slopeAng;
                animGroup.add(slat);
            }
        }
        slatGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0], [0.065 * S, 0.01 * S], [0.072 * S, 0.07 * S],
            [0.042 * S, 0.13 * S], [0.055 * S, 0.19 * S], [0.024 * S, 0.25 * S], [0, 0.28 * S]
        ], 10);
        for (const sz of [-1, 1]) {
            const finial = makeMesh(`arbor_gable_finial_${sz > 0 ? 'f' : 'b'}`, finialGeo, matTimberDark);
            finial.position.set(0, peakY + 0.08 * S, sz * (L.halfDepthZ + 0.02 * S));
            animGroup.add(finial);
        }
        finialGeo.dispose();

        peakTopY = peakY + 0.34 * S;
        lanternAnchorY = postTopY + 0.02 * S;
    }

    // 5. Climbing Vines, Cloud-Puff Vinyl Foliage & Blossoms (Hero Asymmetric Sweep)
    const vineLPath = [
        [L.halfSpanX + 0.04 * S, plinthTopY + 0.06 * S, L.halfDepthZ + 0.08 * S],
        [L.halfSpanX + 0.09 * S, postBaseY + 0.55 * S, L.halfDepthZ - 0.08 * S],
        [L.halfSpanX - 0.06 * S, postBaseY + 1.15 * S, L.halfDepthZ + 0.09 * S],
        [L.halfSpanX + 0.06 * S, postBaseY + 1.78 * S, L.halfDepthZ - 0.06 * S],
        [L.halfSpanX * 0.72, evalArchTopY(L.halfSpanX * 0.72) + 0.06 * S, L.halfDepthZ + 0.06 * S],
        [L.halfSpanX * 0.18, evalArchTopY(L.halfSpanX * 0.18) + 0.12 * S, L.halfDepthZ * 0.45],
        [-L.halfSpanX * 0.32, evalArchTopY(-L.halfSpanX * 0.32) + 0.10 * S, -L.halfDepthZ * 0.25]
    ];
    const vineL = markNamedPart(makeMesh('arbor_climbing_vine_l', makeTaperedTube(vineLPath, [0.048 * S, 0.042 * S, 0.036 * S, 0.032 * S, 0.028 * S, 0.024 * S, 0.018 * S], 18, 7), matVine));
    animGroup.add(vineL);

    const vineRPath = [
        [-L.halfSpanX - 0.04 * S, plinthTopY + 0.06 * S, -L.halfDepthZ - 0.08 * S],
        [-L.halfSpanX - 0.08 * S, postBaseY + 0.62 * S, -L.halfDepthZ + 0.07 * S],
        [-L.halfSpanX + 0.06 * S, postBaseY + 1.28 * S, -L.halfDepthZ - 0.07 * S],
        [-L.halfSpanX - 0.05 * S, postBaseY + 1.88 * S, -L.halfDepthZ + 0.05 * S],
        [-L.halfSpanX * 0.68, evalArchTopY(-L.halfSpanX * 0.68) + 0.07 * S, -L.halfDepthZ - 0.05 * S],
        [-L.halfSpanX * 0.16, evalArchTopY(-L.halfSpanX * 0.16) + 0.12 * S, -L.halfDepthZ * 0.40]
    ];
    const vineR = markNamedPart(makeMesh('arbor_climbing_vine_r', makeTaperedTube(vineRPath, [0.044 * S, 0.038 * S, 0.034 * S, 0.028 * S, 0.024 * S, 0.016 * S], 16, 7), matVine));
    animGroup.add(vineR);

    const leafPuffGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.22, scaleY: 0.84, scaleZ: 1.12, seed: 19 });
    const leafSmallGeo = makeSmoothBlob(0.16 * S, { wSeg: 9, hSeg: 7, amp: 0.13, scaleX: 1.15, scaleY: 0.86, scaleZ: 1.08, seed: 37 });
    const blossomGeo = makeSmoothBlob(0.078 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.1, scaleY: 0.9, scaleZ: 1.1, seed: 73 });

    const foliageClusters = [
        { x: L.halfSpanX * 0.88, y: evalArchTopY(L.halfSpanX * 0.88) + 0.12 * S, z: L.halfDepthZ + 0.05 * S, sc: 1.18, light: false },
        { x: L.halfSpanX * 0.56, y: evalArchTopY(L.halfSpanX * 0.56) + 0.18 * S, z: L.halfDepthZ * 0.68, sc: 1.06, light: true },
        { x: L.halfSpanX * 0.16, y: evalArchTopY(L.halfSpanX * 0.16) + 0.20 * S, z: L.halfDepthZ * 0.25, sc: 0.95, light: false },
        { x: -L.halfSpanX * 0.22, y: evalArchTopY(-L.halfSpanX * 0.22) + 0.18 * S, z: -L.halfDepthZ * 0.32, sc: 1.02, light: true },
        { x: -L.halfSpanX * 0.72, y: evalArchTopY(-L.halfSpanX * 0.72) + 0.14 * S, z: -L.halfDepthZ - 0.04 * S, sc: 1.12, light: false },
        { x: L.halfSpanX + 0.06 * S, y: postBaseY + 1.56 * S, z: L.halfDepthZ * 0.45, sc: 0.86, light: true },
        { x: L.halfSpanX - 0.04 * S, y: postBaseY + 0.94 * S, z: L.halfDepthZ + 0.08 * S, sc: 0.78, light: false },
        { x: -L.halfSpanX - 0.05 * S, y: postBaseY + 1.48 * S, z: -L.halfDepthZ * 0.40, sc: 0.84, light: true },
        { x: -L.halfSpanX + 0.04 * S, y: postBaseY + 0.86 * S, z: -L.halfDepthZ - 0.06 * S, sc: 0.76, light: false }
    ];
    for (let i = 0; i < foliageClusters.length; i++) {
        const fc = foliageClusters[i];
        const puff = makeMesh(`arbor_foliage_puff_${i + 1}`, fc.sc > 0.9 ? leafPuffGeo : leafSmallGeo, fc.light ? matFoliageLight : matFoliage);
        puff.position.set(fc.x, fc.y, fc.z);
        puff.scale.setScalar(fc.sc);
        puff.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI, (rand() - 0.5) * 0.2);
        animGroup.add(puff);

        const b1 = makeMesh(`arbor_blossom_${i + 1}_a`, blossomGeo, matBlossom);
        b1.position.set(fc.x + 0.11 * S * (i % 2 === 0 ? 1 : -1), fc.y + 0.08 * S, fc.z + 0.14 * S * (fc.z >= 0 ? 1 : -1));
        animGroup.add(b1);

        if (i < 6) {
            const b2 = makeMesh(`arbor_blossom_${i + 1}_b`, blossomGeo, matBlossom);
            b2.position.set(fc.x - 0.10 * S, fc.y + 0.12 * S, fc.z - 0.08 * S);
            b2.scale.setScalar(0.84);
            animGroup.add(b2);
        }
    }

    // 6. Optional Structure Kit: Flanking Planter Boxes, Hanging Iron Lantern, Plaque & Birdhouse
    if (hasLanternAndPlanters) {
        const planterX = Math.min(L.halfSpanX + L.postW * 0.5 + L.planterW * 0.5 + 0.04 * S, L.plinthW * 0.5 - L.planterW * 0.5 - 0.05 * S);
        const planterGeo = makeRecessedPanel(L.planterW, L.planterH, L.planterD, 0.055 * S, 0.12 * S, 0.02 * S, { face: '+y' });
        const soilGeo = makeRoundedBox(L.planterW - 0.10 * S, 0.08 * S, L.planterD - 0.10 * S, 0.02 * S, 1, 2.4);

        for (const sx of [-1, 1]) {
            const pTag = sx > 0 ? 'l' : 'r';
            const px = sx * planterX;
            const planter = markNamedPart(makeMesh(`arbor_planter_box_${pTag}`, planterGeo, matTimber));
            planter.position.set(px, plinthTopY + L.planterH * 0.5 - 0.02 * S, 0);
            animGroup.add(planter);

            const soil = makeMesh(`arbor_planter_soil_${pTag}`, soilGeo, matSoil);
            soil.position.set(px, plinthTopY + L.planterH - 0.09 * S, 0);
            animGroup.add(soil);

            for (const dz of [-0.26 * S, 0.04 * S, 0.28 * S]) {
                const shrub = makeMesh(`arbor_planter_shrub_${pTag}_${dz > 0 ? 'f' : dz < 0 ? 'b' : 'm'}`, leafSmallGeo, dz === 0.04 * S ? matFoliageLight : matFoliage);
                shrub.position.set(px, plinthTopY + L.planterH + 0.05 * S, dz);
                shrub.scale.set(0.95, 0.85, 0.95);
                animGroup.add(shrub);

                const fl = makeMesh(`arbor_planter_flower_${pTag}_${dz > 0 ? 'f' : dz < 0 ? 'b' : 'm'}`, blossomGeo, matBlossom);
                fl.position.set(px + sx * 0.04 * S, plinthTopY + L.planterH + 0.17 * S, dz + 0.04 * S);
                animGroup.add(fl);
            }
        }
        planterGeo.dispose();
        soilGeo.dispose();

        // Hanging Forged-Iron Garden Lantern suspended from center arch/tie
        const lanternTopY = lanternAnchorY - 0.24 * S;
        const lanternBotY = lanternTopY - 0.34 * S;
        const lanternMidY = (lanternTopY + lanternBotY) * 0.5;
        makeStrutBetween('arbor_lantern_chain', [0, lanternAnchorY + 0.03 * S, 0], [0, lanternTopY + 0.04 * S, 0], 0.015 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });

        const capGeo = makeLatheProfile([
            [0, 0], [0.13 * S, 0.01 * S], [0.11 * S, 0.05 * S], [0.05 * S, 0.10 * S], [0.028 * S, 0.13 * S], [0, 0.14 * S]
        ], 10);
        const lanternCap = markNamedPart(makeMesh('arbor_lantern_cap', capGeo, matIron));
        lanternCap.position.set(0, lanternTopY - 0.03 * S, 0);
        animGroup.add(lanternCap);
        capGeo.dispose();

        const baseGeo = makeLatheProfile([
            [0, 0], [0.03 * S, 0.02 * S], [0.095 * S, 0.05 * S], [0.105 * S, 0.08 * S], [0, 0.09 * S]
        ], 10);
        const lanternBase = makeMesh('arbor_lantern_base', baseGeo, matIron);
        lanternBase.position.set(0, lanternBotY - 0.05 * S, 0);
        animGroup.add(lanternBase);
        baseGeo.dispose();

        const glassGeo = makeRoundedBox(0.155 * S, 0.24 * S, 0.155 * S, 0.03 * S, 2, 2.3);
        const lanternGlass = makeMesh('arbor_lantern_glass', glassGeo, matGlass, false);
        lanternGlass.position.set(0, lanternMidY, 0);
        animGroup.add(lanternGlass);
        glassGeo.dispose();

        const coreGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85 });
        const lanternCore = markNamedPart(makeMesh('arbor_lantern_core', coreGeo, matGlow, false));
        lanternCore.position.set(0, lanternMidY - 0.01 * S, 0);
        animGroup.add(lanternCore);
        coreGeo.dispose();

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(`arbor_lantern_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [sx * 0.082 * S, lanternBotY + 0.02 * S, sz * 0.082 * S], [sx * 0.092 * S, lanternTopY - 0.02 * S, sz * 0.092 * S], 0.010 * S, matIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 5 });
            }
        }

        // Asymmetric Garden Crest Plaque on Right-Front Post
        const plaqueY = postBaseY + 1.54 * S;
        const plaqueHost = markNamedPart(makeMesh('arbor_garden_plaque', makeRoundedBox(0.28 * S, 0.34 * S, 0.045 * S, 0.014 * S, 2, 2.5), matTimberDark));
        plaqueHost.position.set(-L.halfSpanX, plaqueY, L.halfDepthZ + L.postW * 0.5 + 0.018 * S);
        animGroup.add(plaqueHost);

        const plaqueDecalMat = makeCanvasDecal('mat_arbor_plaque_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.decalBg, primaryColor: pal.decalPrimary, accentColor: blossomHex });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });
        mountSurfaceDecal('arbor_plaque_crest', plaqueHost, plaqueDecalMat, [0.22 * S, 0.28 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        // Asymmetric Cozy Birdhouse on Left-Rear Post (Back-3/4 Diorama Storytelling)
        const bhX = L.halfSpanX + L.postW * 0.5 + 0.13 * S;
        const bhY = postBaseY + 1.68 * S;
        const bhZ = -L.halfDepthZ;
        makeStrutBetween('arbor_birdhouse_bracket', [L.halfSpanX, bhY - 0.14 * S, bhZ], [bhX + 0.04 * S, bhY - 0.10 * S, bhZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S, radialSeg: 6 });
        const bhBody = markNamedPart(makeMesh('arbor_birdhouse_body', makeRoundedBox(0.22 * S, 0.24 * S, 0.22 * S, 0.02 * S, 2, 2.4, 0.94), matTimber));
        bhBody.position.set(bhX, bhY, bhZ);
        animGroup.add(bhBody);

        const bhRoof = makeMesh('arbor_birdhouse_roof', makeRoundedBox(0.29 * S, 0.06 * S, 0.28 * S, 0.016 * S, 2, 2.4), matTimberDark);
        bhRoof.position.set(bhX, bhY + 0.13 * S, bhZ);
        bhRoof.rotation.z = -0.18;
        animGroup.add(bhRoof);

        const bhHole = makeMesh('arbor_birdhouse_entry', new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.025 * S, 10), matIron, false);
        bhHole.rotation.x = Math.PI * 0.5;
        bhHole.position.set(bhX, bhY + 0.01 * S, bhZ - 0.105 * S);
        animGroup.add(bhHole);
    }

    leafPuffGeo.dispose();
    leafSmallGeo.dispose();
    blossomGeo.dispose();

    // 7. Standard Sockets & Walkthrough-Safe Analytical Colliders
    addSocket('front_entry', animGroup, [0, plinthTopY, L.plinthD * 0.5 - 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, peakTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, plinthTopY + 0.03 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'character_rider'] });

    const sideColW = hasLanternAndPlanters ? (L.postW + L.planterW + 0.08 * S) : (L.postW + 0.14 * S);
    const sideColCenterX = hasLanternAndPlanters ? (L.halfSpanX + L.planterW * 0.45) : L.halfSpanX;
    addCollider({ name: 'col_arbor_plinth', type: 'box', parentNode: animGroup, center: [0, L.plinthH * 0.5, 0], halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5], layer: 'terrain' });
    addCollider({ name: 'col_arbor_side_l', type: 'box', parentNode: animGroup, center: [sideColCenterX, postBaseY + L.postH * 0.5, 0], halfExtents: [sideColW * 0.5, L.postH * 0.5, L.halfDepthZ + L.postW * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_arbor_side_r', type: 'box', parentNode: animGroup, center: [-sideColCenterX, postBaseY + L.postH * 0.5, 0], halfExtents: [sideColW * 0.5, L.postH * 0.5, L.halfDepthZ + L.postW * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_arbor_arch_top', type: 'box', parentNode: animGroup, center: [0, (postTopY + peakTopY) * 0.5, 0], halfExtents: [L.halfSpanX + L.overhangX, (peakTopY - postTopY) * 0.5, L.halfDepthZ + L.overhangZ], layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
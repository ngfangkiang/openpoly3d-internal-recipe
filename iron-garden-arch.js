// Asset: iron_garden_arch | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Wrought-iron double-ribbed garden trellis arch on stepped stone plinths with keystone crest, climbing roses, hanging lantern, and asymmetric planter.
// Rig: static_diorama | 3 walkway-safe architectural colliders | 3 standard sockets (front_entry, roof_mount, wall_mount).

export const meta = {
    id: 'iron_garden_arch',
    name: 'Iron Garden Arch',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['garden_walkway', 'climbing_foliage', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['garden', 'arch', 'iron', 'trellis', 'roses', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'wrought_rose', options: ['wrought_rose', 'verdigris_ivy', 'ivory_estate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 2.1, min: 1.7, max: 2.5, step: 0.2 },
        hasVinesAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Wrought Rose Arch', values: { colorway: 'wrought_rose', accentColor: '', archSpan: 2.1, hasVinesAndLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Trellis Gate', values: { colorway: 'verdigris_ivy', accentColor: '', archSpan: 1.7, hasVinesAndLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Ivory Arbor', values: { colorway: 'ivory_estate', accentColor: '', archSpan: 2.5, hasVinesAndLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Garden', values: { colorway: 'wrought_rose', accentColor: '#FF9E2C', archSpan: 2.1, hasVinesAndLantern: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Bare Iron Arch', values: { colorway: 'ivory_estate', accentColor: '#FF6B8A', archSpan: 2.3, hasVinesAndLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wrought_iron_garden_bench', 'stone_garden_fountain', 'garden_lantern_post', 'terracotta_flower_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['wrought_rose', 'verdigris_ivy', 'ivory_estate'], 'wrought_rose');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 1.7, 2.5, 2.1);
    const hasVinesAndLantern = options.hasVinesAndLantern !== undefined ? Boolean(options.hasVinesAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, hasVinesAndLantern, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        wrought_rose: {
            iron: '#343B44', brass: '#D4A24C', stone: '#868D96', stoneDark: '#6A717B',
            foliage: '#468E42', foliageLight: '#62AF50', vine: '#5E4229',
            blossom: '#D94B64', terracotta: '#B96444', glow: '#FF9E2C'
        },
        verdigris_ivy: {
            iron: '#3B5E58', brass: '#C9A45A', stone: '#7F8A86', stoneDark: '#626D69',
            foliage: '#387D44', foliageLight: '#56A454', vine: '#533B25',
            blossom: '#F2C14E', terracotta: '#A85F43', glow: '#FFD066'
        },
        ivory_estate: {
            iron: '#E5E0D5', brass: '#D8AB52', stone: '#9B968D', stoneDark: '#7C776F',
            foliage: '#4E9949', foliageLight: '#6DB95E', vine: '#684A2F',
            blossom: '#E86A82', terracotta: '#C47252', glow: '#FFB14A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.wrought_rose;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = (archSpan * 0.5) * S;
    const archDepth = 0.72 * S;
    const halfDepth = archDepth * 0.5;
    const plinthBaseH = 0.16 * S;
    const plinthCapH = 0.10 * S;
    const plinthTopY = plinthBaseH + plinthCapH - 0.01 * S;
    const pillarH = 1.98 * S;
    const springY = plinthTopY + pillarH;
    const archRise = Math.max(0.74 * S, halfSpan * 0.86);
    const crownY = springY + archRise;

    const L = strictLayout({
        S,
        halfSpan,
        archDepth,
        halfDepth,
        plinthW: 0.48 * S,
        plinthD: archDepth + 0.30 * S,
        plinthBaseH,
        plinthCapH,
        plinthTopY,
        pillarH,
        springY,
        archRise,
        crownY,
        archBand: 0.16 * S,
        rPost: 0.036 * S,
        rInnerRib: 0.024 * S,
        rRail: 0.020 * S,
        rScroll: 0.017 * S,
        rVine: 0.026 * S,
        hasVinesAndLantern
    });

    const matIron = makeMat('mat_arch_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_arch_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_arch_flagstone', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.02
    });
    const matVine = makeMat('mat_arch_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matFoliage = makeMat('mat_arch_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.82, metalness: 0.02
    });
    const matFoliageLight = makeMat('mat_arch_foliage_light', 'primary_surface', {
        color: pal.foliageLight, roughness: 0.80, metalness: 0.02
    });
    const matBlossom = makeMat('mat_arch_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.46, metalness: 0.04
    });
    const matTerracotta = makeMat('mat_arch_terracotta', 'stone_mineral', {
        color: pal.terracotta, roughness: 0.80, metalness: 0.02
    });
    const matLanternGlow = makeMat('mat_arch_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.wrought_rose;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_iron) matByName.mat_arch_iron.color.set(p.iron);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_flagstone) matByName.mat_arch_flagstone.color.set(p.stoneDark);
        if (matByName.mat_arch_vine) matByName.mat_arch_vine.color.set(p.vine);
        if (matByName.mat_arch_foliage) matByName.mat_arch_foliage.color.set(p.foliage);
        if (matByName.mat_arch_foliage_light) matByName.mat_arch_foliage_light.color.set(p.foliageLight);
        if (matByName.mat_arch_blossom) matByName.mat_arch_blossom.color.set(p.blossom);
        if (matByName.mat_arch_terracotta) matByName.mat_arch_terracotta.color.set(p.terracotta);
        if (matByName.mat_arch_lantern_glow) {
            matByName.mat_arch_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_arch_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_arch_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Stone Footing Plinths & Garden Stepping Stones
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.036 * S, 2, 2.4));
    const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.08 * S, L.plinthCapH, L.plinthD - 0.08 * S, 0.028 * S, 2, 2.45));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.055 * S, 0.14 * S, 0.016 * S, 1, 2.5));

    for (const sgn of [-1, 1]) {
        const side = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.halfSpan;
        const pBase = markNamedPart(makeMesh(`plinth_base_${side}`, plinthBaseGeo, matStone));
        pBase.position.set(px, L.plinthBaseH * 0.5, 0);
        const pCap = markNamedPart(makeMesh(`plinth_cap_${side}`, plinthCapGeo, matStoneDark));
        pCap.position.set(px, L.plinthBaseH + L.plinthCapH * 0.5 - 0.01 * S, 0);
        animGroup.add(pBase, pCap);

        for (const sz of [-1, 1]) {
            const shoe = makeMesh(`iron_shoe_${side}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matIron);
            shoe.position.set(px, L.plinthTopY + 0.020 * S, sz * L.halfDepth);
            animGroup.add(shoe);
        }
    }
    plinthBaseGeo.dispose();
    plinthCapGeo.dispose();
    shoeGeo.dispose();

    const flagSpecs = [
        [0, -0.04 * S, -0.34 * S, 0.62 * S, 0.34 * S],
        [1, 0.05 * S, 0.02 * S, 0.68 * S, 0.36 * S],
        [2, -0.03 * S, 0.38 * S, 0.58 * S, 0.32 * S]
    ];
    for (const [fi, fx, fz, fw, fd] of flagSpecs) {
        const fGeo = makeRoundedBox(fw, 0.068 * S, fd, 0.026 * S, 2, 2.3);
        const fMesh = makeMesh(`garden_flagstone_${fi + 1}`, fGeo, fi === 1 ? matStone : matStoneDark);
        fMesh.position.set(fx, 0.034 * S, fz);
        fMesh.rotation.y = (rand() - 0.5) * 0.10;
        animGroup.add(fMesh);
    }

    // 2. Main Vertical Posts, Forged Collar Rings & Side Trellis Lattice
    const collarGeo = makeLatheProfile([
        [0, -0.036 * S], [L.rPost * 1.15, -0.036 * S], [L.rPost * 1.58, -0.014 * S],
        [L.rPost * 1.65, 0], [L.rPost * 1.58, 0.014 * S], [L.rPost * 1.15, 0.036 * S], [0, 0.036 * S]
    ], lodSeg(10, 8));
    const rosetteGeo = makeLatheProfile([
        [0, -0.018 * S], [0.052 * S, -0.014 * S], [0.062 * S, 0], [0.050 * S, 0.014 * S], [0, 0.022 * S]
    ], lodSeg(10, 8));

    const yLowRail = L.plinthTopY + 0.34 * S;
    const yMidRail = L.plinthTopY + L.pillarH * 0.52;
    const yTopRail = L.springY - 0.10 * S;

    for (const sgn of [-1, 1]) {
        const side = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.halfSpan;
        for (const sz of [-1, 1]) {
            const fb = sz > 0 ? 'f' : 'b';
            const pz = sz * L.halfDepth;
            const postPts = [
                [px, L.plinthTopY - 0.02 * S, pz],
                [px, L.plinthTopY + L.pillarH * 0.5, pz],
                [px, L.springY + 0.02 * S, pz]
            ];
            const postGeo = makeTaperedTube(postPts, [L.rPost * 1.06, L.rPost, L.rPost], lodSeg(8, 6), lodSeg(10, 8));
            const postMesh = markNamedPart(makeMesh(`arch_post_${side}_${fb}`, postGeo, matIron));
            animGroup.add(postMesh);

            for (const [ci, cy] of [[1, L.plinthTopY + 0.10 * S], [2, yMidRail], [3, L.springY - 0.02 * S]]) {
                const collar = makeMesh(`post_collar_${side}_${fb}_${ci}`, collarGeo, ci === 3 ? matBrass : matIron);
                collar.position.set(px, cy, pz);
                animGroup.add(collar);
            }
        }

        // Side horizontal rails
        for (const [ri, ry] of [[1, yLowRail], [2, yMidRail], [3, yTopRail]]) {
            makeStrutBetween(
                `side_rail_${side}_${ri}`,
                [px, ry, -L.halfDepth], [px, ry, L.halfDepth],
                L.rRail, matIron, { parent: animGroup, embed: 0.025 * S, radialSeg: 8 }
            );
        }

        // Side X-lattice bays (lower + upper), offset in X by +/-0.008*S to eliminate coplanar crossing
        const bays = [
            ['lo', yLowRail, yMidRail],
            ['hi', yMidRail, yTopRail]
        ];
        for (const [bayTag, y0, y1] of bays) {
            makeStrutBetween(
                `lattice_${side}_${bayTag}_a`,
                [px - 0.008 * S, y0, -L.halfDepth], [px - 0.008 * S, y1, L.halfDepth],
                L.rScroll, matIron, { parent: animGroup, embed: 0.022 * S, radialSeg: 8 }
            );
            makeStrutBetween(
                `lattice_${side}_${bayTag}_b`,
                [px + 0.008 * S, y0, L.halfDepth], [px + 0.008 * S, y1, -L.halfDepth],
                L.rScroll, matIron, { parent: animGroup, embed: 0.022 * S, radialSeg: 8 }
            );
            const ros = makeMesh(`lattice_rosette_${side}_${bayTag}`, rosetteGeo, matBrass);
            ros.position.set(px, (y0 + y1) * 0.5, 0);
            ros.rotation.z = Math.PI * 0.5;
            animGroup.add(ros);
        }
    }
    collarGeo.dispose();
    rosetteGeo.dispose();

    // 3. Double-Ribbed Semicircular/Ogee Arch Vault & Overhead Cross-Purlins
    const arcSamples = 20;
    const outerPtsF = [], outerPtsB = [], innerPtsF = [], innerPtsB = [];
    for (let i = 0; i <= arcSamples; i++) {
        const theta = Math.PI - (i / arcSamples) * Math.PI;
        const c = Math.cos(theta);
        const s = Math.sin(theta);
        const ogeeBoost = 0.06 * S * Math.pow(s, 3);
        const ox = c * L.halfSpan;
        const oy = L.springY + s * L.archRise + ogeeBoost;
        const ix = c * (L.halfSpan - L.archBand);
        const iy = L.springY + s * (L.archRise - L.archBand) + ogeeBoost * 0.65;
        outerPtsF.push([ox, oy, L.halfDepth]);
        outerPtsB.push([ox, oy, -L.halfDepth]);
        innerPtsF.push([ix, iy, L.halfDepth]);
        innerPtsB.push([ix, iy, -L.halfDepth]);
    }

    const outerRibF = markNamedPart(makeMesh('arch_outer_rib_f', makeTaperedTube(outerPtsF, L.rPost, lodSeg(26, 16), lodSeg(10, 8)), matIron));
    const outerRibB = markNamedPart(makeMesh('arch_outer_rib_b', makeTaperedTube(outerPtsB, L.rPost, lodSeg(26, 16), lodSeg(10, 8)), matIron));
    const innerRibF = markNamedPart(makeMesh('arch_inner_rib_f', makeTaperedTube(innerPtsF, L.rInnerRib, lodSeg(24, 14), lodSeg(8, 6)), matIron));
    const innerRibB = markNamedPart(makeMesh('arch_inner_rib_b', makeTaperedTube(innerPtsB, L.rInnerRib, lodSeg(24, 14), lodSeg(8, 6)), matIron));
    animGroup.add(outerRibF, outerRibB, innerRibF, innerRibB);

    // Bridge inner ribs smoothly into main posts at springline
    for (const sgn of [-1, 1]) {
        const side = sgn < 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const fb = sz > 0 ? 'f' : 'b';
            makeStrutBetween(
                `spring_tie_${side}_${fb}`,
                [sgn * L.halfSpan, L.springY, sz * L.halfDepth],
                [sgn * (L.halfSpan - L.archBand), L.springY, sz * L.halfDepth],
                L.rInnerRib, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
            );
        }
    }

    // Overhead cross-purlins spanning front-to-back across the arch vault (top-down polish)
    const purlinAnglesDeg = [22, 46, 68, 90, 112, 134, 158];
    const purlinTipGeo = makeLatheProfile([
        [0, -0.022 * S], [0.026 * S, -0.012 * S], [0.028 * S, 0], [0.022 * S, 0.016 * S], [0, 0.024 * S]
    ], 8);
    for (let pi = 0; pi < purlinAnglesDeg.length; pi++) {
        const th = (purlinAnglesDeg[pi] * Math.PI) / 180;
        const c = Math.cos(th), s = Math.sin(th);
        const ogee = 0.06 * S * Math.pow(s, 3);
        const px = c * L.halfSpan;
        const py = L.springY + s * L.archRise + ogee;
        makeStrutBetween(
            `vault_purlin_${pi + 1}`,
            [px, py, -L.halfDepth - 0.045 * S], [px, py, L.halfDepth + 0.045 * S],
            L.rRail, matIron, { parent: animGroup, embed: 0.01 * S, radialSeg: 8 }
        );
        for (const sz of [-1, 1]) {
            const tip = makeMesh(`purlin_cap_${pi + 1}_${sz > 0 ? 'f' : 'b'}`, purlinTipGeo, matBrass);
            tip.position.set(px, py, sz * (L.halfDepth + 0.045 * S));
            tip.rotation.x = sz * Math.PI * 0.5;
            animGroup.add(tip);
        }
    }
    purlinTipGeo.dispose();

    // Radial wrought-iron spokes & C-scrolls inside the arch rib band (both front and back)
    const scrollSpokeAngles = [32, 60, 120, 148];
    for (const sz of [-1, 1]) {
        const fb = sz > 0 ? 'f' : 'b';
        const rz = sz * L.halfDepth;
        for (let si = 0; si < scrollSpokeAngles.length; si++) {
            const th = (scrollSpokeAngles[si] * Math.PI) / 180;
            const c = Math.cos(th), s = Math.sin(th);
            const ogee = 0.06 * S * Math.pow(s, 3);
            const ox = c * L.halfSpan, oy = L.springY + s * L.archRise + ogee;
            const ix = c * (L.halfSpan - L.archBand), iy = L.springY + s * (L.archRise - L.archBand) + ogee * 0.65;
            makeStrutBetween(
                `arch_spoke_${fb}_${si + 1}`,
                [ix, iy, rz], [ox, oy, rz],
                L.rScroll, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
            );
        }

        // Ornamental spandrel scrolls flanking the crown
        for (const sgn of [-1, 1]) {
            const side = sgn < 0 ? 'l' : 'r';
            const scrollPts = [];
            for (let k = 0; k <= 8; k++) {
                const u = k / 8;
                const th = Math.PI * 0.5 + sgn * (0.16 + u * 0.52);
                const wave = Math.sin(u * Math.PI * 2) * 0.042 * S;
                const rMid = (L.halfSpan - L.archBand * 0.5) + wave;
                const rRiseMid = (L.archRise - L.archBand * 0.5) + wave;
                const ogee = 0.05 * S * Math.pow(Math.sin(th), 3);
                scrollPts.push([Math.cos(th) * rMid, L.springY + Math.sin(th) * rRiseMid + ogee, rz]);
            }
            const scMesh = makeMesh(`arch_scroll_${fb}_${side}`, makeTaperedTube(scrollPts, L.rScroll, 14, 7), matBrass);
            animGroup.add(scMesh);
        }
    }

    // 4. Crown Keystone Saddle, Spire Finial & Dual-Sided Botanical Crest Medallion
    const crownApexY = L.crownY + 0.06 * S;
    const keystone = markNamedPart(makeMesh(
        'arch_crown_keystone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, L.archDepth + 0.10 * S, 0.03 * S, 2, 2.4)),
        matIron
    ));
    keystone.position.set(0, crownApexY - 0.04 * S, 0);
    animGroup.add(keystone);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0.015 * S], [0.052 * S, 0.055 * S], [0.072 * S, 0.105 * S],
        [0.036 * S, 0.165 * S], [0.048 * S, 0.225 * S], [0.022 * S, 0.305 * S], [0, 0.36 * S]
    ], lodSeg(12, 8));
    const crownFinial = markNamedPart(makeMesh('arch_crown_finial', finialGeo, matBrass));
    crownFinial.position.set(0, crownApexY + 0.06 * S, 0);
    animGroup.add(crownFinial);

    const crestMat = makeCanvasDecal('mat_arch_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.iron, primaryColor: pal.brass, accentColor: pal.blossom
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });

    const plaqueRadius = 0.135 * S;
    const plaqueGeo = makeLatheProfile([
        [0, -0.018 * S], [plaqueRadius, -0.018 * S], [plaqueRadius * 1.04, 0],
        [plaqueRadius * 0.96, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(16, 12));

    for (const sz of [-1, 1]) {
        const fb = sz > 0 ? 'f' : 'b';
        const plaque = makeMesh(`crown_medallion_${fb}`, plaqueGeo, matBrass);
        plaque.position.set(0, crownApexY - 0.04 * S, sz * (L.halfDepth + 0.065 * S));
        plaque.rotation.x = sz * Math.PI * 0.5;
        animGroup.add(plaque);
        mountSurfaceDecal(`crown_crest_decal_${fb}`, plaque, crestMat, [plaqueRadius * 1.72, plaqueRadius * 1.72], {
            face: sz > 0 ? '+z' : '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }
    plaqueGeo.dispose();

    // 5. Optional Hero Structure: Climbing Rose Vines, Cloud-Puff Foliage, Hanging Lantern & Side Planter
    if (L.hasVinesAndLantern) {
        // Primary asymmetric vine climbing left post and draping over crown toward right shoulder
        const vineMainPts = [];
        for (let i = 0; i <= 14; i++) {
            const u = i / 14;
            if (u <= 0.56) {
                const v = u / 0.56;
                const y = L.plinthTopY + 0.04 * S + v * (L.pillarH - 0.04 * S);
                const ang = v * Math.PI * 2.4;
                const vx = -L.halfSpan + Math.cos(ang) * 0.055 * S;
                const vz = Math.sin(ang) * (L.halfDepth * 0.92);
                vineMainPts.push([vx, y, vz]);
            } else {
                const v = (u - 0.56) / 0.44;
                const th = Math.PI - v * (Math.PI * 0.66);
                const ogee = 0.06 * S * Math.pow(Math.sin(th), 3);
                const vx = Math.cos(th) * (L.halfSpan - 0.03 * S);
                const vy = L.springY + Math.sin(th) * (L.archRise - 0.02 * S) + ogee;
                const vz = Math.cos(v * Math.PI * 2.2) * (L.halfDepth * 0.85);
                vineMainPts.push([vx, vy, vz]);
            }
        }
        const vineMain = markNamedPart(makeMesh(
            'climbing_vine_main',
            makeTaperedTube(vineMainPts, [L.rVine * 1.25, L.rVine, L.rVine * 0.62], lodSeg(26, 16), 7),
            matVine
        ));
        animGroup.add(vineMain);

        // Secondary shorter vine climbing lower right column for balanced organic asymmetry
        const vineSidePts = [];
        for (let i = 0; i <= 8; i++) {
            const v = i / 8;
            const y = L.plinthTopY + 0.04 * S + v * (L.pillarH * 0.68);
            const ang = v * Math.PI * 1.8 + 0.6;
            vineSidePts.push([
                L.halfSpan + Math.cos(ang) * 0.052 * S,
                y,
                Math.sin(ang) * (L.halfDepth * 0.88)
            ]);
        }
        const vineSide = makeMesh(
            'climbing_vine_side',
            makeTaperedTube(vineSidePts, [L.rVine * 1.1, L.rVine * 0.85, L.rVine * 0.5], lodSeg(16, 10), 7),
            matVine
        );
        animGroup.add(vineSide);

        // Cloud-puff vinyl foliage clusters seated directly along the vine stems
        const puffSpecs = [
            [-L.halfSpan - 0.03 * S, L.plinthTopY + 0.55 * S, 0.24 * S, 0.22 * S, true],
            [-L.halfSpan + 0.02 * S, L.plinthTopY + 1.25 * S, -0.22 * S, 0.24 * S, false],
            [-L.halfSpan * 0.84, L.springY + L.archRise * 0.42, 0.28 * S, 0.25 * S, true],
            [-L.halfSpan * 0.42, L.springY + L.archRise * 0.88, -0.20 * S, 0.24 * S, false],
            [L.halfSpan * 0.26, L.springY + L.archRise * 0.92, 0.24 * S, 0.21 * S, true],
            [L.halfSpan + 0.02 * S, L.plinthTopY + 0.62 * S, -0.22 * S, 0.20 * S, false],
            [L.halfSpan - 0.02 * S, L.plinthTopY + 1.18 * S, 0.22 * S, 0.19 * S, true]
        ];
        const bloomGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1 });

        for (let fi = 0; fi < puffSpecs.length; fi++) {
            const [fx, fy, fz, fr, isLight] = puffSpecs[fi];
            const puffGeo = makeSmoothBlob(fr, {
                wSeg: 10, hSeg: 8, amp: 0.15,
                scaleX: 1.15, scaleY: 0.86, scaleZ: 1.12, seed: 31 + fi * 7
            });
            const puff = makeMesh(`vine_foliage_puff_${fi + 1}`, puffGeo, isLight ? matFoliageLight : matFoliage);
            puff.position.set(fx, fy, fz);
            puff.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI, (rand() - 0.5) * 0.16);
            animGroup.add(puff);

            const rose = makeMesh(`vine_rose_bloom_${fi + 1}`, bloomGeo, matBlossom);
            const outZ = fz >= 0 ? 1 : -1;
            rose.position.set(fx + (fx < 0 ? -0.05 * S : 0.05 * S), fy + 0.03 * S, fz + outZ * (fr * 0.72));
            rose.rotation.set(outZ * 0.35, rand() * Math.PI, 0);
            animGroup.add(rose);
        }

        // Hanging Wrought-Iron & Brass Garden Lantern suspended from center crown purlin
        const lanTopY = crownApexY - 0.16 * S;
        const lanCenterY = lanTopY - 0.36 * S;
        makeStrutBetween('lantern_chain', [0, crownApexY - 0.06 * S, 0], [0, lanCenterY + 0.16 * S, 0], 0.012 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });

        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.135 * S, 0.015 * S], [0.115 * S, 0.055 * S], [0.055 * S, 0.115 * S], [0.024 * S, 0.145 * S], [0, 0.16 * S]
        ], lodSeg(12, 8));
        const lanCap = markNamedPart(makeMesh('hanging_lantern_cap', lanCapGeo, matBrass));
        lanCap.position.set(0, lanCenterY + 0.08 * S, 0);

        const lanBaseGeo = makeLatheProfile([
            [0, -0.085 * S], [0.024 * S, -0.055 * S], [0.095 * S, -0.02 * S], [0.105 * S, 0.012 * S], [0, 0.015 * S]
        ], lodSeg(10, 8));
        const lanBase = makeMesh('hanging_lantern_base', lanBaseGeo, matBrass);
        lanBase.position.set(0, lanCenterY - 0.10 * S, 0);

        const lanGlow = markNamedPart(makeMesh('hanging_lantern_core', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.03 * S, 2, 2.3), matLanternGlow, false));
        lanGlow.position.set(0, lanCenterY - 0.005 * S, 0);
        animGroup.add(lanCap, lanBase, lanGlow);

        for (const [ci, cx, cz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
            makeStrutBetween(
                `lantern_cage_bar_${ci}`,
                [cx * 0.092 * S, lanCenterY - 0.095 * S, cz * 0.092 * S],
                [cx * 0.105 * S, lanCenterY + 0.095 * S, cz * 0.105 * S],
                0.009 * S, matIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
            );
        }

        // Grounded Asymmetric Terracotta Rose Planter nestled beside the outer right plinth
        const potX = L.halfSpan + L.plinthW * 0.5 + 0.21 * S;
        const potZ = 0.10 * S;
        const potGeo = makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.175 * S, 0.24 * S], [0.205 * S, 0.275 * S],
            [0.205 * S, 0.335 * S], [0.165 * S, 0.34 * S], [0.155 * S, 0.29 * S], [0, 0.285 * S]
        ], lodSeg(14, 10));
        const potMesh = markNamedPart(makeMesh('side_rose_planter', potGeo, matTerracotta));
        potMesh.position.set(potX, 0, potZ);

        const potBushGeo = makeSmoothBlob(0.19 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.1, seed: 89 });
        const potBush = makeMesh('side_planter_shrub', potBushGeo, matFoliage);
        potBush.position.set(potX, 0.42 * S, potZ);
        animGroup.add(potMesh, potBush);

        for (const [bi, bx, by, bz] of [[1, 0.09 * S, 0.52 * S, 0.11 * S], [2, -0.07 * S, 0.56 * S, -0.08 * S]]) {
            const pRose = makeMesh(`side_planter_rose_${bi}`, bloomGeo, matBlossom);
            pRose.position.set(potX + bx, by, potZ + bz);
            animGroup.add(pRose);
        }
        bloomGeo.dispose();
    }

    // 6. Standard Sockets & Walkway-Safe Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0.068 * S, L.halfDepth + 0.28 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, crownApexY + 0.42 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-L.halfSpan - L.rPost - 0.02 * S, L.plinthTopY + 1.12 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small', 'vfx_status'] });

    const pillarColH = L.springY;
    addCollider({
        name: 'col_arch_pillar_l', type: 'box', parentNode: animGroup,
        center: [-L.halfSpan, pillarColH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, pillarColH * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arch_pillar_r', type: 'box', parentNode: animGroup,
        center: [L.halfSpan, pillarColH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, pillarColH * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arch_crown', type: 'box', parentNode: animGroup,
        center: [0, L.springY + L.archRise * 0.65, 0],
        halfExtents: [L.halfSpan + 0.08 * S, L.archRise * 0.45, L.halfDepth + 0.08 * S],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
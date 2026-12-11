// Asset: tribal_hut_frame | Pack: savanna_outback | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi circular savanna tribal hut timber frame on stepped earth plinth,
// arched lashed ribs, crown smoke oculus, doorway sunburst plaque, optional thatch & hearth.

export const meta = {
    id: 'tribal_hut_frame',
    name: 'Tribal Hut Frame',
    pack: 'savanna_outback',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'shelter_frame', 'night_hearth', 'equippable_sockets'],
    sceneTags: ['tribal', 'hut', 'frame', 'savanna', 'shelter', 'timber', 'thatch', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'acacia_ochre', options: ['acacia_ochre', 'bamboo_coast', 'charred_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hutRadius: { type: 'number', group: 'proportion', default: 2.1, min: 1.8, max: 2.5, step: 0.15 },
        ribCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasThatchAndHearth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Acacia Savanna Hut',
            values: { colorway: 'acacia_ochre', accentColor: '', hutRadius: 2.1, ribCount: 8, hasThatchAndHearth: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Camp Frame',
            values: { colorway: 'bamboo_coast', accentColor: '', hutRadius: 1.8, ribCount: 6, hasThatchAndHearth: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Chief Lodge Frame',
            values: { colorway: 'acacia_ochre', accentColor: '', hutRadius: 2.5, ribCount: 10, hasThatchAndHearth: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Ember Lit Hearth',
            values: { colorway: 'charred_cedar', accentColor: '#FF9E2C', hutRadius: 2.25, ribCount: 8, hasThatchAndHearth: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Bamboo Ribcage',
            values: { colorway: 'bamboo_coast', accentColor: '#FF9E2C', hutRadius: 2.25, ribCount: 10, hasThatchAndHearth: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['savanna_acacia_tree', 'tribal_campfire_pit', 'woven_storage_basket', 'tribal_totem_pole'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['acacia_ochre', 'bamboo_coast', 'charred_cedar'], 'acacia_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hutRadius = clamp(options.hutRadius, 1.8, 2.5, 2.1);
    const ribCountRaw = clampInt(options.ribCount, 6, 10, 8);
    const ribCount = ribCountRaw % 2 === 0 ? ribCountRaw : ribCountRaw + 1;
    const hasThatchAndHearth = options.hasThatchAndHearth !== undefined ? Boolean(options.hasThatchAndHearth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hutRadius, ribCount, hasThatchAndHearth, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        acacia_ochre: {
            earth: '#B57B4C', floor: '#C99563', timber: '#7C4F2B', bamboo: '#C9A462',
            rope: '#D8BC88', totem: '#C94B38', stone: '#7B746C', grass: '#7FA343', glow: '#FF9E2C'
        },
        bamboo_coast: {
            earth: '#C9A978', floor: '#DCC194', timber: '#9B7A43', bamboo: '#D8BE74',
            rope: '#E2D0A4', totem: '#2E8B7A', stone: '#7C8488', grass: '#56A846', glow: '#FFB84D'
        },
        charred_cedar: {
            earth: '#8A5C3D', floor: '#A67752', timber: '#4D3222', bamboo: '#B08952',
            rope: '#C9AA7A', totem: '#B83B3B', stone: '#5F636A', grass: '#6B8B3E', glow: '#FF7B24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.acacia_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        ribCount,
        hasThatchAndHearth,
        rPlinth: (hutRadius + 0.68) * S,
        plinthH: 0.22 * S,
        rFloor: (hutRadius + 0.16) * S,
        floorH: 0.09 * S,
        floorTopY: 0.29 * S,
        rWall: hutRadius * S,
        postH: 1.88 * S,
        domeH: 1.72 * S,
        rCrown: 0.36 * S,
        eavesY: 0.29 * S + 1.88 * S,
        crownY: 0.29 * S + 1.88 * S + 1.72 * S,
        totalFrameH: 3.62 * S,
        rPost: 0.088 * S,
        rRib: 0.068 * S,
        rPurlin: 0.044 * S,
        rHearth: 0.56 * S
    });

    const matEarth = makeMat('mat_hut_earth', 'stone_mineral', { color: pal.earth, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matFloor = makeMat('mat_hut_floor', 'stone_mineral', { color: pal.floor, roughness: 0.88, metalness: 0.02 });
    const matTimber = makeMat('mat_hut_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'bark', weathering: 'subtle' });
    const matBamboo = makeMat('mat_hut_bamboo', 'wood_natural', { color: pal.bamboo, roughness: 0.62, metalness: 0.03, microKind: 'woven_basket' });
    const matRope = makeMat('mat_hut_rope', 'cloth_accent', { color: pal.rope, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matTotem = makeMat('mat_hut_totem', 'secondary_trim', { color: pal.totem, roughness: 0.46, metalness: 0.05 });
    const matStone = makeMat('mat_hut_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02 });
    const matGrass = makeMat('mat_hut_grass', 'primary_surface', { color: pal.grass, roughness: 0.82, metalness: 0.02 });
    const matBronze = makeMat('mat_hut_bronze', 'metal_hardware', { color: '#C89B48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86 });
    const matEmber = makeMat('mat_hut_ember', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.acacia_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hut_earth) matByName.mat_hut_earth.color.set(p.earth);
        if (matByName.mat_hut_floor) matByName.mat_hut_floor.color.set(p.floor);
        if (matByName.mat_hut_timber) matByName.mat_hut_timber.color.set(p.timber);
        if (matByName.mat_hut_bamboo) matByName.mat_hut_bamboo.color.set(p.bamboo);
        if (matByName.mat_hut_rope) matByName.mat_hut_rope.color.set(p.rope);
        if (matByName.mat_hut_totem) matByName.mat_hut_totem.color.set(p.totem);
        if (matByName.mat_hut_stone) matByName.mat_hut_stone.color.set(p.stone);
        if (matByName.mat_hut_grass) matByName.mat_hut_grass.color.set(p.grass);
        if (matByName.mat_hut_ember) {
            matByName.mat_hut_ember.color.set(g);
            setDayEmissive(matByName.mat_hut_ember, g, 0.24);
            setNightEmissive(matByName.mat_hut_ember, g, 1.55);
        }
    });

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.98, 0],
        [L.rPlinth, L.plinthH * 0.35],
        [L.rPlinth * 0.95, L.plinthH * 0.85],
        [L.rPlinth * 0.88, L.plinthH],
        [0, L.plinthH]
    ], lodSeg(20, 12));
    const plinth = markNamedPart(makeMesh('hut_earth_plinth', plinthGeo, matEarth));
    animGroup.add(plinth);

    const floorGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rFloor * 1.03, L.plinthH - 0.02 * S],
        [L.rFloor, L.floorTopY - 0.02 * S],
        [L.rFloor * 0.96, L.floorTopY],
        [0, L.floorTopY]
    ], lodSeg(20, 12));
    const floorPad = markNamedPart(makeMesh('hut_packed_floor', floorGeo, matFloor));
    animGroup.add(floorPad);

    const stepGeo = makeRoundedBox(0.76 * S, 0.11 * S, 0.36 * S, 0.04 * S, 2, 2.4);
    for (const [si, sx, sz, ry] of [
        [1, 0.02 * S, L.rFloor + 0.18 * S, 0.04],
        [2, -0.05 * S, L.rFloor + 0.44 * S, -0.07]
    ]) {
        const clampedZ = Math.min(sz, L.rPlinth - 0.24 * S);
        const step = makeMesh(`hut_entry_stone_${si}`, stepGeo, matStone);
        step.position.set(sx, L.plinthH + (si === 1 ? 0.03 * S : 0.005 * S), clampedZ);
        step.rotation.y = ry;
        animGroup.add(step);
    }
    stepGeo.dispose();

    const stepAng = (Math.PI * 2) / L.ribCount;
    const postAngles = [];
    for (let i = 0; i < L.ribCount; i++) {
        postAngles.push(stepAng * (i + 0.5));
    }

    const collarGeo = makeLatheProfile([
        [0, -0.06 * S],
        [L.rPost * 1.28, -0.06 * S],
        [L.rPost * 1.44, 0],
        [L.rPost * 1.28, 0.06 * S],
        [0, 0.06 * S]
    ], lodSeg(10, 8));

    const eavesPts = [];
    const domeEval = (ang, u) => {
        const r = L.rWall * (1 - Math.pow(u, 1.38)) + L.rCrown * Math.pow(u, 1.38);
        const y = L.eavesY + L.domeH * Math.sin(u * Math.PI * 0.5);
        return [Math.sin(ang) * r, y, Math.cos(ang) * r];
    };

    for (let i = 0; i < L.ribCount; i++) {
        const ang = postAngles[i];
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang);
        const leanX = (rand() - 0.5) * 0.05 * S;
        const leanZ = (rand() - 0.5) * 0.05 * S;
        const pBot = [sinA * L.rWall, L.floorTopY - 0.06 * S, cosA * L.rWall];
        const pMid = [sinA * (L.rWall * 0.985) + leanX, L.floorTopY + L.postH * 0.52, cosA * (L.rWall * 0.985) + leanZ];
        const pTop = [sinA * (L.rWall * 0.965), L.eavesY + 0.08 * S, cosA * (L.rWall * 0.965)];
        eavesPts.push([sinA * (L.rWall * 0.965), L.eavesY, cosA * (L.rWall * 0.965)]);

        const postGeo = makeTaperedTube([pBot, pMid, pTop], [L.rPost * 1.22, L.rPost * 0.98, L.rPost * 0.88], lodSeg(8, 6), lodSeg(8, 6), { capEnds: true });
        const postMesh = makeMesh(`hut_wall_post_${i + 1}`, postGeo, matTimber);
        animGroup.add(postMesh);

        const lashEaves = makeMesh(`hut_eaves_lashing_${i + 1}`, collarGeo, matRope);
        lashEaves.position.set(pTop[0], L.eavesY, pTop[2]);
        animGroup.add(lashEaves);

        const ribPts = [
            [sinA * (L.rWall * 1.04), L.eavesY - 0.04 * S, cosA * (L.rWall * 1.04)],
            domeEval(ang, 0.25),
            domeEval(ang, 0.58),
            domeEval(ang, 0.86),
            [sinA * (L.rCrown * 0.78), L.crownY + 0.14 * S, cosA * (L.rCrown * 0.78)]
        ];
        const ribGeo = makeTaperedTube(ribPts, [L.rRib * 1.12, L.rRib * 1.02, L.rRib * 0.92, L.rRib * 0.82, L.rRib * 0.72], lodSeg(12, 8), lodSeg(7, 6), { capEnds: true });
        const ribMesh = makeMesh(`hut_dome_rib_${i + 1}`, ribGeo, matTimber);
        animGroup.add(ribMesh);

        const upperKnot = makeMesh(`hut_crown_lashing_${i + 1}`, collarGeo, matRope);
        upperKnot.position.set(sinA * L.rCrown, L.crownY, cosA * L.rCrown);
        upperKnot.scale.set(0.68, 0.68, 0.68);
        animGroup.add(upperKnot);
    }
    collarGeo.dispose();

    const eavesRingGeo = makeTaperedTube(eavesPts, L.rRib * 0.96, lodSeg(L.ribCount * 3, 16), lodSeg(7, 6), { closed: true });
    const eavesRing = markNamedPart(makeMesh('hut_eaves_ring_beam', eavesRingGeo, matTimber));
    animGroup.add(eavesRing);

    const crownPts = [];
    for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        crownPts.push([Math.sin(a) * L.rCrown, L.crownY, Math.cos(a) * L.rCrown]);
    }
    const crownRingGeo = makeTaperedTube(crownPts, L.rRib * 0.88, lodSeg(18, 12), lodSeg(7, 6), { closed: true });
    const crownRing = markNamedPart(makeMesh('hut_crown_smoke_ring', crownRingGeo, matTimber));
    animGroup.add(crownRing);

    const crownRopeGeo = makeTaperedTube(crownPts.map(([x, y, z]) => [x * 0.96, y + 0.045 * S, z * 0.96]), L.rPurlin * 0.78, lodSeg(16, 12), lodSeg(6, 5), { closed: true });
    animGroup.add(makeMesh('hut_crown_rope_wrap', crownRopeGeo, matRope));

    for (const fi of [0, 1]) {
        const fa = fi * Math.PI * 0.5 + 0.35;
        makeStrutBetween(
            `hut_crown_cross_${fi + 1}`,
            [Math.sin(fa) * L.rCrown * 1.15, L.crownY + 0.04 * S, Math.cos(fa) * L.rCrown * 1.15],
            [-Math.sin(fa) * L.rCrown * 1.15, L.crownY + 0.04 * S, -Math.cos(fa) * L.rCrown * 1.15],
            L.rPurlin * 0.82, matBamboo, { parent: animGroup, embed: 0.02 * S }
        );
    }

    for (const [pi, uVal] of [[1, 0.34], [2, 0.68]]) {
        const pPts = [];
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            const pt = domeEval(a, uVal);
            pPts.push([pt[0] * 1.02, pt[1], pt[2] * 1.02]);
        }
        const purlinGeo = makeTaperedTube(pPts, L.rPurlin, lodSeg(22, 14), lodSeg(6, 5), { closed: true });
        animGroup.add(makeMesh(`hut_roof_purlin_${pi}`, purlinGeo, matBamboo));
    }

    for (const [wi, hFrac] of [[1, 0.34], [2, 0.66]]) {
        const wPts = [];
        const startA = postAngles[0];
        const endA = postAngles[L.ribCount - 1];
        const segs = 14;
        for (let k = 0; k <= segs; k++) {
            const a = startA + (k / segs) * (endA - startA);
            wPts.push([Math.sin(a) * (L.rWall * 1.01), L.floorTopY + L.postH * hFrac, Math.cos(a) * (L.rWall * 1.01)]);
        }
        const wallRailGeo = makeTaperedTube(wPts, L.rPurlin * 0.92, lodSeg(18, 12), lodSeg(6, 5), { capEnds: true });
        animGroup.add(makeMesh(`hut_wall_rail_${wi}`, wallRailGeo, matBamboo));
    }

    const doorHalfX = Math.sin(postAngles[0]) * L.rWall * 0.74;
    const doorZ = Math.cos(postAngles[0]) * L.rWall + 0.08 * S;
    const doorH = L.postH * 0.88;
    for (const sgn of [-1, 1]) {
        const jambPts = [
            [sgn * doorHalfX, L.floorTopY - 0.04 * S, doorZ],
            [sgn * (doorHalfX * 0.96), L.floorTopY + doorH * 0.55, doorZ + 0.02 * S],
            [sgn * (doorHalfX * 0.90), L.floorTopY + doorH, doorZ]
        ];
        const jamb = makeMesh(`hut_door_jamb_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(jambPts, [L.rPost * 0.95, L.rPost * 0.88, L.rPost * 0.82], 6, 7, { capEnds: true }), matTimber);
        animGroup.add(jamb);
        const adjAng = sgn > 0 ? postAngles[0] : postAngles[L.ribCount - 1];
        makeStrutBetween(
            `hut_door_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * doorHalfX, L.floorTopY + doorH * 0.78, doorZ],
            [Math.sin(adjAng) * L.rWall, L.floorTopY + L.postH * 0.42, Math.cos(adjAng) * L.rWall],
            L.rPurlin * 0.85, matBamboo, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const lintelPts = [
        [-doorHalfX * 1.18, L.floorTopY + doorH - 0.04 * S, doorZ + 0.04 * S],
        [-doorHalfX * 0.55, L.floorTopY + doorH + 0.14 * S, doorZ + 0.06 * S],
        [0, L.floorTopY + doorH + 0.20 * S, doorZ + 0.07 * S],
        [doorHalfX * 0.55, L.floorTopY + doorH + 0.14 * S, doorZ + 0.06 * S],
        [doorHalfX * 1.18, L.floorTopY + doorH - 0.04 * S, doorZ + 0.04 * S]
    ];
    const lintelArch = markNamedPart(makeMesh('hut_door_lintel_arch', makeTaperedTube(lintelPts, L.rPost * 0.92, 10, 7, { capEnds: true }), matTimber));
    animGroup.add(lintelArch);

    const doorThreshold = makeMesh('hut_door_threshold', bakeConvexEdgeHighlight(makeRoundedBox(doorHalfX * 2.15, 0.10 * S, 0.24 * S, 0.03 * S, 2, 2.5)), matTimber);
    doorThreshold.position.set(0, L.floorTopY + 0.03 * S, doorZ);
    animGroup.add(doorThreshold);

    const plaque = markNamedPart(makeMesh('hut_lintel_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.09 * S, 0.025 * S, 2, 2.5)), matTotem));
    plaque.position.set(0, L.floorTopY + doorH + 0.18 * S, doorZ + 0.14 * S);
    animGroup.add(plaque);

    const motifMat = makeCanvasDecal('mat_hut_sunburst_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.totem, primaryColor: '#F4D488', accentColor: pal.timber });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('hut_lintel_sunburst', plaque, motifMat, [0.46 * S, 0.26 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    const totemX = -Math.min(L.rWall * 0.86, L.rPlinth - 0.36 * S);
    const totemZ = Math.min(L.rWall * 0.72, L.rPlinth - 0.42 * S);
    const totemPost = markNamedPart(makeMesh('hut_totem_post', makeTaperedTube([[totemX, L.plinthH - 0.05 * S, totemZ], [totemX, L.plinthH + 1.18 * S, totemZ]], [0.11 * S, 0.085 * S], 6, 8, { capEnds: true }), matTimber));
    animGroup.add(totemPost);
    const totemMask = makeMesh('hut_totem_mask', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.36 * S, 0.18 * S, 0.04 * S, 2, 2.4)), matTotem);
    totemMask.position.set(totemX, L.plinthH + 0.94 * S, totemZ + 0.02 * S);
    totemMask.rotation.y = 0.25;
    animGroup.add(totemMask);
    const totemBandGeo = makeRoundedBox(0.26 * S, 0.05 * S, 0.20 * S, 0.015 * S, 1, 2.5);
    for (const [ti, ty] of [[1, 0.74 * S], [2, 1.12 * S]]) {
        const band = makeMesh(`hut_totem_band_${ti}`, totemBandGeo, matBronze);
        band.position.set(totemX, L.plinthH + ty, totemZ + 0.02 * S);
        band.rotation.y = 0.25;
        animGroup.add(band);
    }
    totemBandGeo.dispose();

    for (let sp = 0; sp < 3; sp++) {
        const ang = Math.PI * 0.76 + (sp - 1) * 0.10;
        const pBase = [Math.sin(ang) * (L.rWall + 0.42 * S), L.plinthH - 0.02 * S, Math.cos(ang) * (L.rWall + 0.42 * S)];
        const pLean = [Math.sin(ang - 0.04) * (L.rWall * 0.92), L.eavesY - 0.18 * S, Math.cos(ang - 0.04) * (L.rWall * 0.92)];
        makeStrutBetween(`hut_spare_pole_${sp + 1}`, pBase, pLean, L.rPurlin * 1.05, matBamboo, { parent: animGroup, embed: 0.02 * S });
    }
    const matRollX = Math.sin(Math.PI * 0.68) * (L.rWall + 0.28 * S);
    const matRollZ = Math.cos(Math.PI * 0.68) * (L.rWall + 0.28 * S);
    const reedRoll = makeMesh('hut_rolled_reed_mat', makeTaperedTube([
        [matRollX - 0.26 * S, L.plinthH + 0.14 * S, matRollZ + 0.18 * S],
        [matRollX + 0.26 * S, L.plinthH + 0.14 * S, matRollZ - 0.18 * S]
    ], 0.14 * S, 6, 9, { capEnds: true }), matBamboo);
    animGroup.add(reedRoll);

    const grassGeo = makeSmoothBlob(0.24 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.28, scaleY: 0.76, scaleZ: 1.12 });
    const boulderGeo = makeSmoothBlob(0.22 * S, { wSeg: 9, hSeg: 7, amp: 0.10, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05 });
    for (const [gi, ang, rFac] of [[1, 0.46, 1.06], [2, -1.92, 1.08], [3, 2.68, 1.06]]) {
        const rG = Math.min(L.rWall * rFac, L.rPlinth - 0.30 * S);
        const tuft = makeMesh(`hut_savanna_tuft_${gi}`, grassGeo, matGrass);
        tuft.position.set(Math.sin(ang) * rG, L.plinthH + 0.12 * S, Math.cos(ang) * rG);
        animGroup.add(tuft);
    }
    for (const [bi, ang, rFac] of [[1, -0.58, 1.08], [2, 1.84, 1.09]]) {
        const rB = Math.min(L.rWall * rFac, L.rPlinth - 0.28 * S);
        const rock = makeMesh(`hut_base_boulder_${bi}`, boulderGeo, matStone);
        rock.position.set(Math.sin(ang) * rB, L.plinthH + 0.08 * S, Math.cos(ang) * rB);
        rock.rotation.y = rand() * Math.PI;
        animGroup.add(rock);
    }
    grassGeo.dispose();
    boulderGeo.dispose();

    if (L.hasThatchAndHearth) {
        const thatchBays = [
            { a0: Math.PI * 0.56, a1: Math.PI * 1.12, u0: 0.05, u1: 0.64 },
            { a0: Math.PI * 1.04, a1: Math.PI * 1.56, u0: 0.08, u1: 0.74 },
            { a0: Math.PI * 0.82, a1: Math.PI * 1.38, u0: 0.48, u1: 0.90 }
        ];
        thatchBays.forEach((bay, bi) => {
            const midA = (bay.a0 + bay.a1) * 0.5;
            const midU = (bay.u0 + bay.u1) * 0.5;
            const p0 = domeEval(midA, bay.u0);
            const p1 = domeEval(midA, bay.u1);
            const dx = p1[0] - p0[0], dy = p1[1] - p0[1], dz = p1[2] - p0[2];
            const slantLen = Math.hypot(dx, dy, dz) + 0.12 * S;
            const midPt = domeEval(midA, midU);
            const rMid = Math.hypot(midPt[0], midPt[2]);
            const arcW = Math.max(0.55 * S, (bay.a1 - bay.a0) * rMid * 0.96);
            const thatchMat = makeMesh(`hut_thatch_bundle_${bi + 1}`, makeRoundedBox(arcW, slantLen, 0.13 * S, 0.04 * S, 2, 2.35), matBamboo);
            thatchMat.position.set(midPt[0] * 1.035, midPt[1] + 0.03 * S, midPt[2] * 1.035);
            thatchMat.rotation.y = midA;
            const slopePitch = Math.atan2(Math.hypot(dx, dz), Math.max(0.05, dy));
            thatchMat.rotateX(-slopePitch);
            animGroup.add(thatchMat);

            const tieBar = makeMesh(`hut_thatch_tie_${bi + 1}`, makeRoundedBox(arcW * 0.92, 0.055 * S, 0.16 * S, 0.02 * S, 1, 2.5), matRope);
            tieBar.position.set(midPt[0] * 1.045, midPt[1] + 0.03 * S, midPt[2] * 1.045);
            tieBar.rotation.y = midA;
            tieBar.rotateX(-slopePitch);
            animGroup.add(tieBar);
        });

        const weaveAng = Math.PI * 0.52;
        const weaveW = L.rWall * stepAng * 1.02;
        const wattlePanel = markNamedPart(makeMesh('hut_wattle_weave_panel', makeRoundedBox(weaveW, L.postH * 0.56, 0.10 * S, 0.025 * S, 2, 2.45), matBamboo));
        wattlePanel.position.set(Math.sin(weaveAng) * (L.rWall * 0.99), L.floorTopY + L.postH * 0.34, Math.cos(weaveAng) * (L.rWall * 0.99));
        wattlePanel.rotation.y = weaveAng;
        animGroup.add(wattlePanel);

        const hStoneGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.08 });
        for (let hs = 0; hs < 7; hs++) {
            const a = (hs / 7) * Math.PI * 2 + 0.2;
            const st = makeMesh(`hut_hearth_stone_${hs + 1}`, hStoneGeo, matStone);
            st.position.set(Math.sin(a) * L.rHearth, L.floorTopY + 0.06 * S, Math.cos(a) * L.rHearth);
            st.rotation.y = a;
            animGroup.add(st);
        }
        hStoneGeo.dispose();

        for (let lg = 0; lg < 3; lg++) {
            const a = (lg / 3) * Math.PI * 2 + 0.4;
            makeStrutBetween(
                `hut_firewood_log_${lg + 1}`,
                [Math.sin(a) * (L.rHearth * 0.76), L.floorTopY + 0.04 * S, Math.cos(a) * (L.rHearth * 0.76)],
                [-Math.sin(a) * (L.rHearth * 0.32), L.floorTopY + 0.22 * S, -Math.cos(a) * (L.rHearth * 0.32)],
                0.052 * S, matTimber, { parent: animGroup, embed: 0.015 * S }
            );
        }

        const emberCore = markNamedPart(makeMesh('hut_hearth_embers', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.25, scaleY: 0.52, scaleZ: 1.22 }), matEmber, false));
        emberCore.position.set(0, L.floorTopY + 0.08 * S, 0);
        animGroup.add(emberCore);

        const lx = doorHalfX + 0.04 * S;
        const ly = L.floorTopY + doorH * 0.82;
        const lz = doorZ + 0.04 * S;
        makeStrutBetween('hut_lantern_arm', [lx - 0.04 * S, ly, lz], [lx + 0.26 * S, ly + 0.06 * S, lz + 0.22 * S], 0.022 * S, matBronze, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('hut_lantern_chain', [lx + 0.24 * S, ly + 0.05 * S, lz + 0.20 * S], [lx + 0.24 * S, ly - 0.14 * S, lz + 0.20 * S], 0.012 * S, matBronze, { parent: animGroup, embed: 0.015 * S });
        const gourdGeo = makeLatheProfile([
            [0, -0.15 * S], [0.08 * S, -0.13 * S], [0.12 * S, -0.02 * S],
            [0.09 * S, 0.09 * S], [0.04 * S, 0.14 * S], [0, 0.15 * S]
        ], 10);
        const lantern = markNamedPart(makeMesh('hut_gourd_lantern', gourdGeo, matEmber, false));
        lantern.position.set(lx + 0.24 * S, ly - 0.26 * S, lz + 0.20 * S);
        animGroup.add(lantern);
        const lanternCap = makeMesh('hut_lantern_cap', makeLatheProfile([[0, 0], [0.10 * S, 0], [0.05 * S, 0.06 * S], [0, 0.07 * S]], 10), matBronze);
        lanternCap.position.set(lx + 0.24 * S, ly - 0.14 * S, lz + 0.20 * S);
        animGroup.add(lanternCap);
    }

    addSocket('front_entry', animGroup, [0, L.floorTopY, L.rWall + 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.crownY + 0.22 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.floorTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_hut_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_hut_frame',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.floorTopY + L.totalFrameH * 0.5, 0],
        radius: L.rWall * 1.02,
        height: L.totalFrameH,
        axis: 'y',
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
// Asset: modular_wooden_cabin_roof | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m modular pitched timber cabin roof with cedar shake shingles, exposed rafters, and dormer/chimney variants.
export const meta = {
    id: 'modular_wooden_cabin_roof',
    name: 'Modular Wooden Cabin Roof',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'roof', clearanceRadius: 1.2, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_roof', 'cozy_cabin_architecture'],
    sceneTags: ['cabin', 'roof', 'wood', 'modular', 'timber', 'shingle', 'cozy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_lodge', options: ['cedar_lodge', 'nordic_pine', 'alpine_snow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitch: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.15 },
        roofDepth: { type: 'number', group: 'proportion', default: 2.4, min: 2.2, max: 2.8, step: 0.2 },
        roofFeature: { type: 'select', group: 'structure', default: 'dormer_window', options: ['dormer_window', 'stone_chimney', 'bare_gable'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cedar Dormer Roof', values: { colorway: 'cedar_lodge', accentColor: '', roofPitch: 1.15, roofDepth: 2.4, roofFeature: 'dormer_window', nightMode: false } },
        compact_min: { label: 'Low Bare Cabin Roof', values: { colorway: 'cedar_lodge', accentColor: '', roofPitch: 0.85, roofDepth: 2.2, roofFeature: 'bare_gable', nightMode: false } },
        grand_max: { label: 'Steep Nordic Chimney', values: { colorway: 'nordic_pine', accentColor: '', roofPitch: 1.45, roofDepth: 2.8, roofFeature: 'stone_chimney', nightMode: false } },
        night_or_state: { label: 'Cozy Lantern Dormer', values: { colorway: 'cedar_lodge', accentColor: '#FF9E2C', roofPitch: 1.3, roofDepth: 2.4, roofFeature: 'dormer_window', nightMode: true } },
        alt_silhouette: { label: 'Alpine Snow Chimney', values: { colorway: 'alpine_snow', accentColor: '#FFB347', roofPitch: 1.3, roofDepth: 2.6, roofFeature: 'stone_chimney', nightMode: false } }
    },
    relatedAssets: ['modular_wooden_cabin_wall', 'modular_wooden_cabin_corner', 'modular_wooden_cabin_porch', 'rustic_stone_fireplace'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_lodge', 'nordic_pine', 'alpine_snow'], 'cedar_lodge');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitch = clamp(options.roofPitch, 0.85, 1.45, 1.15);
    const roofDepth = clamp(options.roofDepth, 2.2, 2.8, 2.4);
    const roofFeature = pick(options.roofFeature, ['dormer_window', 'stone_chimney', 'bare_gable'], 'dormer_window');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitch, roofDepth, roofFeature, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_lodge: {
            shingle: '#7E4B2E', timber: '#9C6B3F', darkWood: '#5E3A21',
            ridge: '#53321C', stone: '#7C828B', stoneTrim: '#5B616A',
            iron: '#363C45', glass: '#8FD3F4', glow: '#FF9E2C'
        },
        nordic_pine: {
            shingle: '#4E584F', timber: '#B07D4F', darkWood: '#6A4728',
            ridge: '#39403A', stone: '#6E747C', stoneTrim: '#4E535B',
            iron: '#2E343D', glass: '#9CD8F2', glow: '#FFB142'
        },
        alpine_snow: {
            shingle: '#E6EFF6', timber: '#8E5F38', darkWood: '#583820',
            ridge: '#D5E2EC', stone: '#78808C', stoneTrim: '#5A616C',
            iron: '#323842', glass: '#A2DCF8', glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_lodge;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plateH = 0.14;
    const eaveOverhang = 0.34;
    const halfD = roofDepth * 0.5;
    const wallZ = halfD - eaveOverhang;
    const eaveY = plateH - 0.04;
    const ridgeY = plateH + roofPitch;
    const slopeRise = ridgeY - eaveY;
    const slopeLen = Math.hypot(slopeRise, halfD);
    const slopeAng = Math.atan2(slopeRise, halfD);
    const roofTopY = ridgeY + (roofFeature === 'stone_chimney' ? 0.62 : 0.18);

    const L = strictLayout({
        modW: 2.0,
        insetW: 1.984,
        roofD: roofDepth,
        halfD,
        plateH,
        plateD: 0.24,
        eaveOverhang,
        wallZ,
        eaveY,
        ridgeY,
        slopeRise,
        slopeLen,
        slopeAng,
        deckThick: 0.075,
        shingleThick: 0.036,
        ridgeBeamW: 0.16,
        ridgeBeamH: 0.16,
        rafterW: 0.095,
        rafterH: 0.11,
        roofTopY
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matShingle = makeMat('mat_roof_shingle', 'wood_natural', {
        color: pal.shingle, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'roof_tiles', aoYRange: [0, L.roofTopY]
    });
    const matTimber = makeMat('mat_cabin_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.roofTopY]
    });
    const matDarkWood = makeMat('mat_cabin_darkwood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.68, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.roofTopY]
    });
    const matRidge = makeMat('mat_roof_ridge', 'primary_surface', {
        color: pal.ridge, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.roofTopY]
    });
    const matStone = makeMat('mat_chimney_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.roofTopY]
    });
    const matStoneTrim = makeMat('mat_chimney_trim', 'stone_mineral', {
        color: pal.stoneTrim, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.roofTopY]
    });
    const matIron = makeMat('mat_roof_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matGlass = makeMat('mat_dormer_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.08,
        dayEmissive: pal.glass, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_lodge;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_roof_shingle) matByName.mat_roof_shingle.color.set(p.shingle);
        if (matByName.mat_cabin_timber) matByName.mat_cabin_timber.color.set(p.timber);
        if (matByName.mat_cabin_darkwood) matByName.mat_cabin_darkwood.color.set(p.darkWood);
        if (matByName.mat_roof_ridge) matByName.mat_roof_ridge.color.set(p.ridge);
        if (matByName.mat_chimney_stone) matByName.mat_chimney_stone.color.set(p.stone);
        if (matByName.mat_chimney_trim) matByName.mat_chimney_trim.color.set(p.stoneTrim);
        if (matByName.mat_dormer_glass) {
            matByName.mat_dormer_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_dormer_glass, p.glass, 0.06);
            setNightEmissive(matByName.mat_dormer_glass, g, 1.15);
        }
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    const evalSlopePos = (x, sgn, tFromRidge, normalOff) => {
        const ny = Math.cos(L.slopeAng);
        const nz = sgn * Math.sin(L.slopeAng);
        return [
            x,
            (L.ridgeY - tFromRidge * L.slopeRise) + normalOff * ny,
            (sgn * tFromRidge * L.halfD) + normalOff * nz
        ];
    };

    // 1. Primary 2.000m seamless mating timber structure (flatAxes: ['x'])
    const plateGeo = makeRoundedBox(L.modW, L.plateH, L.plateD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const deckGeo = makeRoundedBox(L.modW, L.deckThick, L.slopeLen + 0.04, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const fasciaGeo = makeRoundedBox(L.modW, 0.115, 0.048, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const purlinGeo = makeRoundedBox(L.modW, 0.095, 0.095, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });

    let frontFasciaMesh = null;
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const plate = markNamedPart(makeMesh(`roof_wall_plate_${tag}`, plateGeo, matTimber));
        plate.position.set(0, L.plateH * 0.5, sgn * L.wallZ);
        animGroup.add(plate);

        const deck = markNamedPart(makeMesh(`roof_deck_${tag}`, deckGeo, matDarkWood));
        const dPos = evalSlopePos(0, sgn, 0.5, -L.deckThick * 0.5);
        deck.position.set(dPos[0], dPos[1], dPos[2]);
        deck.rotation.x = sgn * L.slopeAng;
        animGroup.add(deck);

        const fascia = markNamedPart(makeMesh(`roof_eave_fascia_${tag}`, fasciaGeo, matTimber));
        fascia.position.set(0, L.eaveY - 0.032, sgn * (L.halfD + 0.018));
        animGroup.add(fascia);
        if (sgn > 0) frontFasciaMesh = fascia;

        const purlin = makeMesh(`roof_purlin_${tag}`, purlinGeo, matTimber);
        const pPos = evalSlopePos(0, sgn, 0.44, -(L.deckThick + 0.042));
        purlin.position.set(pPos[0], pPos[1], pPos[2]);
        purlin.rotation.x = sgn * L.slopeAng;
        animGroup.add(purlin);
    }
    plateGeo.dispose();
    deckGeo.dispose();
    fasciaGeo.dispose();
    purlinGeo.dispose();

    const ridgeBeam = markNamedPart(makeMesh(
        'roof_ridge_beam',
        makeRoundedBox(L.modW, L.ridgeBeamH, L.ridgeBeamW, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTimber
    ));
    ridgeBeam.position.set(0, L.ridgeY - 0.045, 0);
    animGroup.add(ridgeBeam);

    const ridgeCap = markNamedPart(makeMesh(
        'roof_ridge_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.modW, 0.085, 0.22, 0.018, { segments: 2, smoothness: smooth, flatAxes: ['x'] })),
        matRidge
    ));
    ridgeCap.position.set(0, L.ridgeY + 0.038, 0);
    animGroup.add(ridgeCap);

    // 2. Secondary exposed timber joinery (tie beams, rafters, eave brackets — inset inside |x| <= 0.96m)
    const tieBeamGeo = makeRoundedBox(0.11, 0.11, L.wallZ * 2 + 0.08, 0.014, 1, smooth);
    const tieXs = [-0.74, 0, 0.74];
    for (let i = 0; i < tieXs.length; i++) {
        const tie = markNamedPart(makeMesh(`roof_tie_beam_${i + 1}`, tieBeamGeo, matTimber));
        tie.position.set(tieXs[i], L.plateH * 0.52, 0);
        animGroup.add(tie);
    }
    tieBeamGeo.dispose();

    const rafterGeo = makeRoundedBox(L.rafterW, L.rafterH, L.slopeLen + 0.08, 0.012, 1, smooth);
    const rafterXs = [-0.82, -0.28, 0.28, 0.82];
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        for (let i = 0; i < rafterXs.length; i++) {
            const raf = makeMesh(`roof_rafter_${tag}_${i + 1}`, rafterGeo, matTimber);
            const rPos = evalSlopePos(rafterXs[i], sgn, 0.51, -(L.deckThick + L.rafterH * 0.42));
            raf.position.set(rPos[0], rPos[1], rPos[2]);
            raf.rotation.x = sgn * L.slopeAng;
            animGroup.add(raf);
        }
        for (const [bi, bx] of [-0.74, 0.74].entries()) {
            const pWall = [bx, 0.04, sgn * (L.wallZ + 0.05)];
            const pEave = evalSlopePos(bx, sgn, 0.94, -(L.deckThick + 0.03));
            makeStrutBetween(`roof_eave_bracket_${tag}_${bi + 1}`, pWall, pEave, [0.034, 0.030], matDarkWood, { embed: 0.02, parent: animGroup });
        }
    }
    rafterGeo.dispose();

    // 3. Tiered cedar shake shingle courses (strictly inset within |x| <= 0.992m)
    const shingleRows = 4;
    const rowLen = (L.slopeLen / shingleRows) * 1.12;
    const shingleGeo = makeRoundedBox(L.insetW, L.shingleThick, rowLen, 0.009, 1, smooth);
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        for (let r = 0; r < shingleRows; r++) {
            const tCenter = (r + 0.5) / shingleRows;
            const stepNormal = L.shingleThick * 0.48 + (shingleRows - 1 - r) * 0.006;
            const sPos = evalSlopePos(0, sgn, tCenter, stepNormal);
            const course = markNamedPart(makeMesh(`roof_shingle_row_${tag}_${r + 1}`, shingleGeo, matShingle));
            course.position.set(sPos[0], sPos[1], sPos[2]);
            course.rotation.x = sgn * (L.slopeAng - 0.032 + (rand() - 0.5) * 0.012);
            animGroup.add(course);
        }
    }
    shingleGeo.dispose();

    // 4. Forged iron ridge tie straps (hardware specular contrast)
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.105, 0.255, 0.010, 1, 2.6));
    const strapXs = [-0.68, 0, 0.68];
    for (let i = 0; i < strapXs.length; i++) {
        const strap = makeMesh(`roof_iron_strap_${i + 1}`, strapGeo, matIron);
        strap.position.set(strapXs[i], L.ridgeY + 0.042, 0);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    // 5. Timber joinery maker's mark decal on front fascia
    const crestDecalMat = makeCanvasDecal('decal_cabin_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#4A2D18';
        ctx.fillRect(8, 12, w - 16, h - 24);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = '#F5DFB0';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LODGE · 02', w * 0.5, h * 0.52, w - 44);
    }, { width: 256, height: 96, roughness: 0.62, metalness: 0.08, transparent: true });
    if (frontFasciaMesh) {
        mountSurfaceDecal('cabin_fascia_crest', frontFasciaMesh, crestDecalMat, [0.34, 0.086], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    // 6. Structural Feature Variants (adds/removes assemblies)
    if (roofFeature === 'dormer_window') {
        const dormW = 0.72;
        const dormH = 0.56;
        const dormZ = L.halfD * 0.54;
        const dormBaseY = evalSlopePos(0, 1, 0.54, 0.0)[1] - 0.06;

        const dormBody = markNamedPart(makeMesh(
            'dormer_housing',
            makeRoundedBox(dormW, dormH, 0.66, 0.014, 1, smooth),
            matTimber
        ));
        dormBody.position.set(0, dormBaseY + dormH * 0.5, dormZ - 0.22);
        animGroup.add(dormBody);

        const dormFace = markNamedPart(makeMesh(
            'dormer_window_frame',
            makeRecessedPanel(dormW - 0.12, dormH - 0.10, 0.12, 0.055, 0.08, 0.010, { upAxis: '+z' }),
            matDarkWood
        ));
        dormFace.position.set(0, dormBaseY + dormH * 0.5, dormZ + 0.11);
        animGroup.add(dormFace);

        const dormGlass = markNamedPart(makeMesh(
            'dormer_window_glass',
            makeRoundedBox(dormW - 0.24, dormH - 0.22, 0.024, 0.004, 1, 2.2),
            matGlass, false
        ));
        dormGlass.position.set(0, dormBaseY + dormH * 0.5, dormZ + 0.115);
        animGroup.add(dormGlass);

        const mullionV = makeMesh('dormer_mullion_v', makeRoundedBox(0.032, dormH - 0.20, 0.028, 0.004, 1, 2.2), matDarkWood);
        mullionV.position.set(0, dormBaseY + dormH * 0.5, dormZ + 0.135);
        const mullionH = makeMesh('dormer_mullion_h', makeRoundedBox(dormW - 0.22, 0.032, 0.028, 0.004, 1, 2.2), matDarkWood);
        mullionH.position.set(0, dormBaseY + dormH * 0.5, dormZ + 0.145);
        const sill = makeMesh('dormer_window_sill', makeRoundedBox(dormW + 0.06, 0.055, 0.16, 0.010, 1, smooth), matDarkWood);
        sill.position.set(0, dormBaseY + 0.02, dormZ + 0.13);
        animGroup.add(mullionV, mullionH, sill);

        const dormPitchAng = 0.58;
        const dormSlopeLen = 0.54;
        const dormRoofGeo = makeRoundedBox(dormSlopeLen, 0.055, 0.84, 0.010, 1, smooth);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const dRoof = markNamedPart(makeMesh(`dormer_roof_${tag}`, dormRoofGeo, matShingle));
            dRoof.position.set(sgn * 0.21, dormBaseY + dormH + 0.09, dormZ - 0.14);
            dRoof.rotation.z = -sgn * dormPitchAng;
            animGroup.add(dRoof);
        }
        dormRoofGeo.dispose();

        const dormRidge = makeMesh('dormer_ridge_cap', makeRoundedBox(0.11, 0.075, 0.86, 0.012, 1, smooth), matRidge);
        dormRidge.position.set(0, dormBaseY + dormH + 0.21, dormZ - 0.14);
        animGroup.add(dormRidge);

        // Asymmetric cozy eave lantern on right side of dormer
        const lanX = dormW * 0.5 + 0.11;
        const lanY = dormBaseY + dormH * 0.66;
        const lanZ = dormZ + 0.11;
        makeStrutBetween('dormer_lantern_arm', [dormW * 0.5 - 0.02, lanY + 0.06, lanZ], [lanX, lanY + 0.06, lanZ], 0.014, matIron, { embed: 0.015, parent: animGroup });
        const lanCap = makeMesh('dormer_lantern_cap', makeRoundedBox(0.11, 0.04, 0.11, 0.008, 1, 2.4), matIron);
        lanCap.position.set(lanX, lanY + 0.02, lanZ);
        const lanCore = markNamedPart(makeMesh('dormer_lantern_core', makeRoundedBox(0.075, 0.11, 0.075, 0.014, 1, 2.2), matGlow, false));
        lanCore.position.set(lanX, lanY - 0.045, lanZ);
        const lanBase = makeMesh('dormer_lantern_base', makeRoundedBox(0.095, 0.032, 0.095, 0.008, 1, 2.4), matIron);
        lanBase.position.set(lanX, lanY - 0.11, lanZ);
        animGroup.add(lanCap, lanCore, lanBase);
    } else if (roofFeature === 'stone_chimney') {
        const chimX = 0.46;
        const chimZ = -0.28;
        const chimBaseY = Math.max(L.plateH + 0.04, evalSlopePos(chimX, -1, 0.30, -0.18)[1]);
        const chimH = (L.ridgeY + 0.48) - chimBaseY;

        const chimShaft = markNamedPart(makeMesh(
            'chimney_stone_shaft',
            makeRoundedBox(0.46, chimH, 0.44, 0.022, { segments: 1, smoothness: smooth, taper: 0.88 }),
            matStone
        ));
        chimShaft.position.set(chimX, chimBaseY + chimH * 0.5, chimZ);
        animGroup.add(chimShaft);

        const chimFlashing = makeMesh('chimney_flashing_collar', makeRoundedBox(0.52, 0.09, 0.50, 0.014, 1, 2.4), matIron);
        chimFlashing.position.set(chimX, evalSlopePos(chimX, -1, 0.25, 0.02)[1], chimZ);
        animGroup.add(chimFlashing);

        const quoinGeo = makeRoundedBox(0.16, 0.11, 0.04, 0.010, 1, 2.4);
        const quoinOffsets = [[-0.14, 0.22, 0.21], [0.14, 0.44, 0.21], [-0.13, 0.34, -0.21]];
        for (let i = 0; i < quoinOffsets.length; i++) {
            const q = makeMesh(`chimney_quoin_${i + 1}`, quoinGeo, matStoneTrim);
            q.position.set(chimX + quoinOffsets[i][0], chimBaseY + quoinOffsets[i][1], chimZ + quoinOffsets[i][2]);
            animGroup.add(q);
        }
        quoinGeo.dispose();

        const crownY = chimBaseY + chimH;
        const chimCrown = markNamedPart(makeMesh('chimney_crown', makeRoundedBox(0.50, 0.09, 0.48, 0.016, 1, smooth), matStoneTrim));
        chimCrown.position.set(chimX, crownY + 0.03, chimZ);
        const emberCore = makeMesh('chimney_ember_core', makeRoundedBox(0.24, 0.06, 0.22, 0.010, 1, 2.2), matGlow, false);
        emberCore.position.set(chimX, crownY + 0.065, chimZ);
        const sparkHood = markNamedPart(makeMesh('chimney_spark_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.52, 0.065, 0.50, 0.014, 1, 2.6)), matIron));
        sparkHood.position.set(chimX, crownY + 0.22, chimZ);
        animGroup.add(chimCrown, emberCore, sparkHood);

        for (const [si, [sx, sz]] of [[-0.17, -0.16], [0.17, -0.16], [-0.17, 0.16], [0.17, 0.16]].entries()) {
            makeStrutBetween(`chimney_hood_post_${si + 1}`, [chimX + sx, crownY + 0.06, chimZ + sz], [chimX + sx, crownY + 0.21, chimZ + sz], 0.016, matIron, { embed: 0.015, parent: animGroup });
        }
    } else {
        // Bare gable twin carved timber ridge vents for top-down silhouette interest
        const ventGeo = makeRoundedBox(0.32, 0.11, 0.26, 0.014, 1, smooth);
        for (const [vi, vx] of [-0.46, 0.46].entries()) {
            const vent = markNamedPart(makeMesh(`roof_ridge_vent_${vi + 1}`, ventGeo, matDarkWood));
            vent.position.set(vx, L.ridgeY + 0.085, 0);
            animGroup.add(vent);
        }
        ventGeo.dispose();
    }

    // 7. Standard 2m modular sockets & OBB pitched-roof colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('roof_mount', animGroup, [0, L.ridgeY + 0.08, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_roof_base', type: 'box', parentNode: animGroup,
        center: [0, L.plateH * 0.5, 0], halfExtents: [L.modW * 0.5, L.plateH * 0.5, L.wallZ + L.plateD * 0.5],
        layer: 'architecture'
    });
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const cPos = evalSlopePos(0, sgn, 0.5, 0.0);
        addCollider({
            name: `col_roof_slope_${tag}`, type: 'box', parentNode: animGroup,
            center: cPos, rot: [sgn * L.slopeAng, 0, 0],
            halfExtents: [L.modW * 0.5, (L.deckThick + L.shingleThick) * 0.55, L.slopeLen * 0.5],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
// Asset: fantasy_elven_gate | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'fantasy_elven_gate',
    name: 'Fantasy Elven Gate',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'articulated_gates', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['gate', 'arch', 'elven', 'fantasy', 'architecture', 'sanctuary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moonstone_emerald', options: ['moonstone_emerald', 'sunleaf_gold', 'starlight_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gateSpan: { type: 'number', group: 'proportion', default: 2.6, min: 2.1, max: 3.1, step: 0.25 },
        hasLanternsAndVines: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.18, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moonstone Sanctuary', values: { colorway: 'moonstone_emerald', accentColor: '', gateSpan: 2.6, hasLanternsAndVines: true, openAmount: 0.18, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forest Trail Arch', values: { colorway: 'moonstone_emerald', accentColor: '', gateSpan: 2.1, hasLanternsAndVines: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sunleaf Citadel Gate', values: { colorway: 'sunleaf_gold', accentColor: '', gateSpan: 3.1, hasLanternsAndVines: true, openAmount: 0.65, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Moon Gate', values: { colorway: 'starlight_amethyst', accentColor: '#00E5FF', gateSpan: 2.85, hasLanternsAndVines: true, openAmount: 0.35, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Marble Portal', values: { colorway: 'sunleaf_gold', accentColor: '#FF9E2C', gateSpan: 2.85, hasLanternsAndVines: false, openAmount: 0.1, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_sanctuary_gazebo', 'elven_moonwell_fountain', 'elven_glow_lantern_post', 'elven_sylvan_guard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonstone_emerald', 'sunleaf_gold', 'starlight_amethyst'], 'moonstone_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gateSpan = clamp(options.gateSpan, 2.1, 3.1, 2.6);
    const hasLanternsAndVines = options.hasLanternsAndVines !== undefined ? Boolean(options.hasLanternsAndVines) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.18);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, gateSpan, hasLanternsAndVines, openAmount, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moonstone_emerald: {
            stone: '#ECE7DC', stoneDark: '#7C858C', roof: '#2E6F5E',
            wood: '#8D6A4E', metal: '#D4A853', foliage: '#499E58',
            blossom: '#F6D6E8', glow: '#4AF2D8'
        },
        sunleaf_gold: {
            stone: '#F3ECE0', stoneDark: '#8A8174', roof: '#3B7A4C',
            wood: '#9A6B3E', metal: '#E2B44F', foliage: '#62A844',
            blossom: '#FFE08A', glow: '#FFBE42'
        },
        starlight_amethyst: {
            stone: '#E6E4F0', stoneDark: '#6A6E82', roof: '#4D3B7A',
            wood: '#7A687E', metal: '#C6D2E0', foliage: '#3B8472',
            blossom: '#D6B8FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moonstone_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanW = gateSpan * S;
    const pierW = 0.86 * S;
    const pierD = 0.96 * S;
    const pierH = 3.15 * S;
    const plinthH = 0.24 * S;
    const pierX = spanW * 0.5 + pierW * 0.5;
    const plinthW = (spanW + pierW * 2 + 1.55 * S);
    const plinthD = 2.65 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const archPeakY = wallBaseY + pierH + 1.05 * S;
    const roofBaseY = wallBaseY + pierH + 0.56 * S;
    const roofW = spanW + pierW * 2 + 0.95 * S;
    const roofD = 1.95 * S;
    const pitchH = 1.28 * S;
    const roofThick = 0.14 * S;
    const roofSag = 0.14 * S;

    const L = strictLayout({
        S, spanW, halfSpan: spanW * 0.5,
        pierW, pierD, pierH, pierX,
        plinthW, plinthH, plinthD,
        wallBaseY, archPeakY, roofBaseY,
        roofW, roofD, pitchH, roofThick, roofSag,
        gateLeafH: 2.38 * S, gateLeafW: spanW * 0.5 - 0.045 * S,
        openRad: openAmount * (Math.PI * 0.52)
    });

    const matStone = makeMat('mat_elven_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone' });
    const matStoneDark = makeMat('mat_elven_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matRoof = makeMat('mat_elven_roof', 'primary_surface', { color: pal.roof, roughness: 0.44, metalness: 0.08, microKind: 'roof_tiles' });
    const matWood = makeMat('mat_elven_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark' });
    const matMetal = makeMat('mat_elven_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matFoliage = makeMat('mat_elven_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.80, metalness: 0.02 });
    const matBlossom = makeMat('mat_elven_blossom', 'cloth_accent', { color: pal.blossom, roughness: 0.48, metalness: 0.02 });
    const matGlass = makeMat('mat_elven_glass', 'glass_clear', {
        color: '#D4F5FF', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_elven_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.45, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonstone_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_elven_stone) matByName.mat_elven_stone.color.set(p.stone);
        if (matByName.mat_elven_stone_dark) matByName.mat_elven_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_elven_roof) matByName.mat_elven_roof.color.set(p.roof);
        if (matByName.mat_elven_wood) matByName.mat_elven_wood.color.set(p.wood);
        if (matByName.mat_elven_metal) matByName.mat_elven_metal.color.set(p.metal);
        if (matByName.mat_elven_foliage) matByName.mat_elven_foliage.color.set(p.foliage);
        if (matByName.mat_elven_blossom) matByName.mat_elven_blossom.color.set(p.blossom);
        if (matByName.mat_elven_glow) {
            matByName.mat_elven_glow.color.set(g);
            setDayEmissive(matByName.mat_elven_glow, g, 0.28);
            setNightEmissive(matByName.mat_elven_glow, g, 1.55);
        }
    });

    // 1. Stepped Plinth & Threshold Flagstones
    const plinth = markNamedPart(makeMesh('elven_gate_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const threshold = makeMesh('gate_threshold_slab', makeRoundedBox(L.spanW + 0.36 * S, 0.07 * S, L.plinthD - 0.16 * S, 0.025 * S, 2, 2.4), matStone);
    threshold.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(threshold);

    const stepStoneGeo = makeRoundedBox(0.58 * S, 0.045 * S, 0.34 * S, 0.02 * S, 1, 2.4);
    for (const [si, sx, sz] of [
        [1, -0.34 * S, L.plinthD * 0.32], [2, 0.36 * S, L.plinthD * 0.24],
        [3, -0.32 * S, -L.plinthD * 0.30], [4, 0.34 * S, -L.plinthD * 0.22]
    ]) {
        const st = makeMesh(`flagstone_step_${si}`, stepStoneGeo, matStoneDark);
        st.position.set(sx, L.plinthH + 0.055 * S, sz);
        st.rotation.y = (si % 2 === 0 ? 0.05 : -0.04);
        animGroup.add(st);
    }
    stepStoneGeo.dispose();

    // 2. Twin Tapered Elven Spire-Piers, Buttresses, Rune Niches & Crystal Finials
    const pierMeshesL = [];
    const pierMeshesR = [];
    const pierGeo = makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.08 * S, 2, 2.45, 0.90);
    const pierBaseGeo = makeRoundedBox(L.pierW + 0.22 * S, 0.34 * S, L.pierD + 0.22 * S, 0.06 * S, 2, 2.45, 0.94);
    const pierMidBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW * 0.96 + 0.12 * S, 0.14 * S, L.pierD * 0.96 + 0.12 * S, 0.03 * S, 2, 2.5));
    const pierCapGeo = makeRoundedBox(L.pierW + 0.18 * S, 0.22 * S, L.pierD + 0.18 * S, 0.05 * S, 2, 2.45, 1.08);
    const nicheGeo = makeRecessedPanel(0.42 * S, 1.48 * S, 0.14 * S, 0.065 * S, 0.09 * S, 0.015 * S);
    const runeStripGeo = makeRoundedBox(0.11 * S, 1.12 * S, 0.035 * S, 0.012 * S, 1, 2.5);
    const buttressPts = [
        [0, 0], [0.56 * S, 0], [0.52 * S, 0.26 * S],
        [0.34 * S, 0.72 * S], [0.16 * S, 1.55 * S], [0, 1.92 * S]
    ];
    const buttressGeo = makeBeveledExtrude(buttressPts, 0.36 * S, 0.035 * S, { axis: 'z', cornerRadius: 0.04 * S });
    const crystalGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.14 * S, 0.18 * S], [0.16 * S, 0.38 * S], [0.09 * S, 0.62 * S], [0, 0.78 * S]
    ], 6));
    const cradleGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0.02 * S], [0.26 * S, 0.12 * S], [0.18 * S, 0.20 * S], [0.14 * S, 0.14 * S], [0, 0.12 * S]
    ], 12);

    const pierSlopeZ = Math.atan2(L.pierD * 0.5 * 0.10, L.pierH);
    const nicheY = L.wallBaseY + L.pierH * 0.48;
    const taperAtNiche = 1.0 - 0.10 * ((nicheY - L.wallBaseY) / L.pierH);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierX;
        const bucket = sgn > 0 ? pierMeshesL : pierMeshesR;

        const pBase = makeMesh(`pier_plinth_${tag}`, pierBaseGeo, matStoneDark);
        pBase.position.set(px, L.wallBaseY + 0.17 * S, 0);
        const pier = markNamedPart(makeMesh(`elven_pier_${tag}`, pierGeo, matStone));
        pier.position.set(px, L.wallBaseY + L.pierH * 0.5, 0);
        const midBand = makeMesh(`pier_brass_collar_${tag}`, pierMidBandGeo, matMetal);
        midBand.position.set(px, L.wallBaseY + L.pierH * 0.68, 0);
        const pCap = makeMesh(`pier_capital_${tag}`, pierCapGeo, matStone);
        pCap.position.set(px, L.wallBaseY + L.pierH + 0.06 * S, 0);
        animGroup.add(pBase, pier, midBand, pCap);
        bucket.push(pBase, pier, pCap);

        // Front (+Z) and Back (-Z) recessed rune niches
        for (const fz of [-1, 1]) {
            const fTag = fz > 0 ? 'front' : 'back';
            const nZ = fz * (L.pierD * 0.5 * taperAtNiche + 0.045 * S);
            const niche = makeMesh(`pier_niche_${tag}_${fTag}`, nicheGeo, matStone);
            niche.position.set(px, nicheY, nZ);
            niche.rotation.y = fz > 0 ? 0 : Math.PI;
            niche.rotateX(-pierSlopeZ);
            const rStrip = makeMesh(`pier_rune_${tag}_${fTag}`, runeStripGeo, matGlow, false);
            rStrip.position.set(px, nicheY, nZ + fz * 0.008 * S);
            rStrip.rotation.y = fz > 0 ? 0 : Math.PI;
            rStrip.rotateX(-pierSlopeZ);
            animGroup.add(niche, rStrip);
        }

        // Outer sculpted scroll buttress clamped strictly inside plinth
        const buttress = makeMesh(`pier_buttress_${tag}`, buttressGeo, matStone);
        buttress.position.set(px + sgn * (L.pierW * 0.44), L.wallBaseY + 0.02 * S, 0);
        if (sgn < 0) buttress.rotation.y = Math.PI;
        animGroup.add(buttress);
        bucket.push(buttress);

        // Spire crown ribs + moonstone crystal finial
        const capTopY = L.wallBaseY + L.pierH + 0.16 * S;
        const spireBase = makeMesh(`spire_cradle_${tag}`, cradleGeo, matMetal);
        spireBase.position.set(px, capTopY - 0.02 * S, 0);
        const crystal = markNamedPart(makeMesh(`spire_crystal_${tag}`, crystalGeo, matGlow, false));
        crystal.position.set(px, capTopY + 0.10 * S, 0);
        animGroup.add(spireBase, crystal);

        for (let ri = 0; ri < 4; ri++) {
            const ang = (ri * Math.PI * 0.5) + Math.PI * 0.25;
            const rOut = 0.30 * S;
            const rMid = 0.38 * S;
            const ribPts = [
                [px + Math.cos(ang) * rOut, capTopY - 0.02 * S, Math.sin(ang) * rOut],
                [px + Math.cos(ang) * rMid, capTopY + 0.42 * S, Math.sin(ang) * rMid],
                [px + Math.cos(ang) * (0.08 * S), capTopY + 0.98 * S, Math.sin(ang) * (0.08 * S)]
            ];
            const rib = makeMesh(`spire_rib_${tag}_${ri + 1}`, makeTaperedTube(ribPts, [0.055 * S, 0.042 * S, 0.026 * S], 10, 6), matMetal);
            animGroup.add(rib);
        }
    }
    pierGeo.dispose(); pierBaseGeo.dispose(); pierMidBandGeo.dispose(); pierCapGeo.dispose();
    nicheGeo.dispose(); runeStripGeo.dispose(); buttressGeo.dispose(); crystalGeo.dispose(); cradleGeo.dispose();

    // 3. Pointed Elven Archway, Sweeping Flared Canopy Roof & 512px Filigree Medallions
    const archStartY = L.wallBaseY + L.pierH * 0.72;
    const archCrownY = L.wallBaseY + L.pierH + 0.54 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const archPts = [
            [sgn * (L.halfSpan + 0.14 * S), archStartY, 0],
            [sgn * (L.halfSpan * 0.82), archStartY + 0.72 * S, 0],
            [sgn * (L.halfSpan * 0.36), archCrownY - 0.16 * S, 0],
            [0, archCrownY + 0.04 * S, 0]
        ];
        const archRib = makeMesh(`elven_arch_rib_${tag}`, makeTaperedTube(archPts, [0.22 * S, 0.19 * S, 0.17 * S, 0.18 * S], 14, 10, { profile: 'rect', squareness: 0.45, normalHint: [0, 0, 1] }), matStone);
        const trimPts = [
            [sgn * (L.halfSpan + 0.04 * S), archStartY + 0.06 * S, 0],
            [sgn * (L.halfSpan * 0.76), archStartY + 0.64 * S, 0],
            [sgn * (L.halfSpan * 0.32), archCrownY - 0.22 * S, 0],
            [0, archCrownY - 0.06 * S, 0]
        ];
        const archTrim = makeMesh(`elven_arch_trim_${tag}`, makeTaperedTube(trimPts, [0.065 * S, 0.055 * S, 0.050 * S, 0.055 * S], 14, 8), matMetal);
        animGroup.add(archRib, archTrim);
    }

    // Lintel frieze beam bridging piers below roof
    const lintelBeam = markNamedPart(makeMesh('elven_arch_lintel', makeRoundedBox(L.spanW + L.pierW * 1.45, 0.32 * S, L.pierD * 0.84, 0.05 * S, 2, 2.45), matStone));
    lintelBeam.position.set(0, L.roofBaseY - 0.02 * S, 0);
    animGroup.add(lintelBeam);

    // Sweeping flared elven roof crowning the portal (ridgeAxis: 'x')
    const archRoof = markNamedPart(makeMesh('elven_portal_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    archRoof.position.set(0, L.roofBaseY, 0);
    animGroup.add(archRoof);

    const ridgeBar = makeMesh('elven_roof_ridge', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.18 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matMetal);
    ridgeBar.position.set(0, L.roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeBar);

    // Gable wall infills matching exact evalFlaredRoofY('x')
    const gHalfD = L.pierD * 0.42;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.pierX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gMesh = makeMesh(`portal_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matStone);
        gMesh.position.set(sgn * (L.pierX - 0.04 * S), L.roofBaseY, 0);
        animGroup.add(gMesh);
    }
    gableGeo.dispose();

    // Central Moon-Crest Keystone Medallion (+Z front & -Z back 512px decals)
    const keystone = markNamedPart(makeMesh('elven_arch_keystone', makeRoundedBox(0.76 * S, 0.76 * S, L.pierD * 0.94, 0.08 * S, 2, 2.5), matStone));
    keystone.position.set(0, L.roofBaseY - 0.06 * S, 0);
    animGroup.add(keystone);

    const crestFinial = makeMesh('roof_crescent_finial', makeLatheProfile([
        [0, 0], [0.16 * S, 0.04 * S], [0.10 * S, 0.16 * S], [0.14 * S, 0.34 * S], [0.05 * S, 0.56 * S], [0, 0.68 * S]
    ], 10), matMetal);
    crestFinial.position.set(0, L.roofBaseY + L.pitchH + 0.10 * S, 0);
    animGroup.add(crestFinial);

    const filigreeDecalMat = makeCanvasDecal('mat_elven_filigree_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.roof, primaryColor: pal.metal, accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('keystone_crest_front', keystone, filigreeDecalMat, [0.56 * S, 0.56 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup });
    mountSurfaceDecal('keystone_crest_back', keystone, filigreeDecalMat, [0.56 * S, 0.56 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup });

    // 4. Articulated Double Elven Gate Leaves (Zeroed Pivots + Offset Preview Sink)
    const gateBaseY = L.plinthH + 0.08 * S;
    const leafW = L.gateLeafW;
    const leafH = L.gateLeafH;
    const stileGeo = makeRoundedBox(0.11 * S, leafH, 0.11 * S, 0.025 * S, 1, 2.5);
    const kickGeo = makeRoundedBox(leafW - 0.08 * S, leafH * 0.34, 0.08 * S, 0.02 * S, 2, 2.45);
    const railGeo = makeRoundedBox(leafW - 0.04 * S, 0.095 * S, 0.10 * S, 0.02 * S, 1, 2.5);
    const hingeGeo = makeRoundedBox(0.16 * S, 0.14 * S, 0.14 * S, 0.03 * S, 1, 2.5);
    const gemGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.065 * S, 0.07 * S], [0.065 * S, 0.14 * S], [0, 0.21 * S]
    ], 6));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const dir = -sgn; // Leaf extends from hinge at sgn*halfSpan toward center (0)
        const gatePivot = mountPivotAtLocal(`gate_${tag}_pivot`, animGroup, [sgn * L.halfSpan, gateBaseY, 0], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: sgn > 0 ? { y: [-100, 15] } : { y: [-15, 100] },
            defaultOpenRatio: openAmount
        });
        const gateOffset = makeOffsetGroup(gatePivot, `gate_${tag}_offset`, { rot: [0, sgn > 0 ? -L.openRad : L.openRad, 0] });

        const outerStile = makeMesh(`gate_stile_outer_${tag}`, stileGeo, matMetal);
        outerStile.position.set(dir * 0.055 * S, leafH * 0.5, 0);
        const innerStile = makeMesh(`gate_stile_inner_${tag}`, stileGeo, matMetal);
        innerStile.position.set(dir * (leafW - 0.055 * S), leafH * 0.5 + 0.16 * S, 0);
        const kickPlate = markNamedPart(makeMesh(`gate_kickplate_${tag}`, kickGeo, matWood));
        kickPlate.position.set(dir * (leafW * 0.5), leafH * 0.20, 0);
        const midRail = makeMesh(`gate_mid_rail_${tag}`, railGeo, matMetal);
        midRail.position.set(dir * (leafW * 0.5), leafH * 0.39, 0);
        const botRail = makeMesh(`gate_bot_rail_${tag}`, railGeo, matMetal);
        botRail.position.set(dir * (leafW * 0.5), 0.06 * S, 0);
        gateOffset.add(outerStile, innerStile, kickPlate, midRail, botRail);

        // Sweeping top arch rail of gate leaf
        const topRailPts = [
            [dir * 0.04 * S, leafH * 0.96, 0],
            [dir * (leafW * 0.48), leafH * 1.04, 0],
            [dir * (leafW - 0.04 * S), leafH * 1.14, 0]
        ];
        const topRail = makeMesh(`gate_top_rail_${tag}`, makeTaperedTube(topRailPts, [0.052 * S, 0.048 * S, 0.052 * S], 10, 8), matMetal);
        gateOffset.add(topRail);

        // S-curved wrought elven vine scrolls inside upper gate bay
        const scrollPtsA = [
            [dir * (leafW * 0.24), leafH * 0.39, 0],
            [dir * (leafW * 0.16), leafH * 0.62, 0],
            [dir * (leafW * 0.52), leafH * 0.78, 0],
            [dir * (leafW * 0.36), leafH * 0.99, 0]
        ];
        const scrollPtsB = [
            [dir * (leafW * 0.74), leafH * 0.39, 0],
            [dir * (leafW * 0.84), leafH * 0.68, 0],
            [dir * (leafW * 0.50), leafH * 0.86, 0],
            [dir * (leafW * 0.78), leafH * 1.06, 0]
        ];
        const scrollA = makeMesh(`gate_scroll_a_${tag}`, makeTaperedTube(scrollPtsA, 0.028 * S, 12, 6), matMetal);
        const scrollB = makeMesh(`gate_scroll_b_${tag}`, makeTaperedTube(scrollPtsB, 0.028 * S, 12, 6), matMetal);
        gateOffset.add(scrollA, scrollB);

        // Twin forged hinge knuckles bridging pier to gate leaf
        for (const [hi, hy] of [[1, leafH * 0.24], [2, leafH * 0.80]]) {
            const hKnuckle = makeMesh(`gate_hinge_${tag}_${hi}`, hingeGeo, matMetal);
            hKnuckle.position.set(sgn * (L.halfSpan + 0.03 * S), gateBaseY + hy, 0);
            animGroup.add(hKnuckle);
        }

        // Glowing moonstone latch gem near meeting edge
        const latchGem = makeMesh(`gate_latch_gem_${tag}`, gemGeo, matGlow, false);
        latchGem.position.set(dir * (leafW - 0.14 * S), leafH * 0.44, 0);
        gateOffset.add(latchGem);
    }
    stileGeo.dispose(); kickGeo.dispose(); railGeo.dispose(); hingeGeo.dispose(); gemGeo.dispose();

    // 5. Hero Asymmetry: Left Elven Silver-Bark Sapling + Right Carved Waystone Marker
    const sapBaseX = L.pierX + L.pierW * 0.52;
    const sapBaseZ = -0.34 * S;
    const trunkPts = [
        [sapBaseX, L.plinthH - 0.02 * S, sapBaseZ],
        [sapBaseX + 0.10 * S, L.plinthH + 0.68 * S, sapBaseZ - 0.04 * S],
        [sapBaseX - 0.06 * S, L.plinthH + 1.48 * S, sapBaseZ + 0.06 * S],
        [sapBaseX + 0.12 * S, L.plinthH + 2.18 * S, sapBaseZ - 0.02 * S]
    ];
    const sapTrunk = markNamedPart(makeMesh('elven_sapling_trunk', makeTaperedTube(trunkPts, [0.15 * S, 0.11 * S, 0.08 * S, 0.045 * S], 12, 8), matWood));
    animGroup.add(sapTrunk);

    const puffGeo = makeSmoothBlob(0.38 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.84, scaleZ: 1.12 });
    const blossomPuffGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.1 });
    for (const [ci, cx, cy, cz, cs] of [
        [1, sapBaseX + 0.08 * S, L.plinthH + 2.28 * S, sapBaseZ, 1.05],
        [2, sapBaseX - 0.24 * S, L.plinthH + 2.04 * S, sapBaseZ + 0.16 * S, 0.88],
        [3, sapBaseX + 0.24 * S, L.plinthH + 1.98 * S, sapBaseZ - 0.14 * S, 0.82]
    ]) {
        const puff = makeMesh(`sapling_canopy_${ci}`, puffGeo, matFoliage);
        puff.position.set(cx, cy, cz);
        puff.scale.setScalar(cs);
        animGroup.add(puff);
    }
    const sapBlossom = makeMesh('sapling_blossom_cluster', blossomPuffGeo, matBlossom);
    sapBlossom.position.set(sapBaseX - 0.10 * S, L.plinthH + 2.48 * S, sapBaseZ + 0.14 * S);
    animGroup.add(sapBlossom);

    // Right-side asymmetric carved waystone stele (strictly inside plinth)
    const wayX = -(L.pierX + L.pierW * 0.56);
    const wayZ = -0.38 * S;
    const waystone = markNamedPart(makeMesh('elven_waystone_stele', makeRoundedBox(0.34 * S, 1.02 * S, 0.22 * S, 0.05 * S, 2, 2.45, 0.78), matStone));
    waystone.position.set(wayX, L.plinthH + 0.48 * S, wayZ);
    waystone.rotation.set(0.03, 0.22, -0.05);
    const wayRune = makeMesh('elven_waystone_rune', makeRoundedBox(0.08 * S, 0.44 * S, 0.04 * S, 0.015 * S, 1, 2.5), matGlow, false);
    wayRune.position.set(wayX + 0.02 * S, L.plinthH + 0.54 * S, wayZ + 0.095 * S);
    wayRune.rotation.set(0.03, 0.22, -0.05);
    animGroup.add(waystone, wayRune);

    // 6. Optional Structure: Hanging Moon-Lanterns, Planter Bowls & Draping Ivy Vines
    if (hasLanternsAndVines) {
        const lanternCapGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.03 * S], [0.10 * S, 0.12 * S], [0, 0.22 * S]
        ], 8);
        const lanternBaseGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0.04 * S], [0.14 * S, 0.08 * S], [0, 0.08 * S]
        ], 8);
        const lanternGlassGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0.02 * S], [0.13 * S, 0.14 * S], [0.10 * S, 0.26 * S], [0, 0.28 * S]
        ], 8);
        const lanternCoreGeo = makeFaceted(makeLatheProfile([
            [0, 0], [0.055 * S, 0.07 * S], [0.055 * S, 0.14 * S], [0, 0.20 * S]
        ], 6));
        const planterGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0.02 * S], [0.28 * S, 0.16 * S], [0.32 * S, 0.28 * S],
            [0.24 * S, 0.28 * S], [0.20 * S, 0.20 * S], [0, 0.18 * S]
        ], 12);

        const maxPlinthX = L.plinthW * 0.5 - 0.36 * S;
        const maxPlinthZ = L.plinthD * 0.5 - 0.36 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * L.pierX;
            const brkY = L.wallBaseY + L.pierH * 0.78;
            const lZ = L.pierD * 0.5 + 0.44 * S;

            const armPts = [
                [lx, brkY - 0.18 * S, L.pierD * 0.44],
                [lx, brkY + 0.06 * S, L.pierD * 0.5 + 0.22 * S],
                [lx, brkY, lZ]
            ];
            const arm = makeMesh(`lantern_bracket_${tag}`, makeTaperedTube(armPts, [0.042 * S, 0.032 * S, 0.026 * S], 10, 6), matMetal);
            animGroup.add(arm);

            makeStrutBetween(`lantern_chain_${tag}`, [lx, brkY, lZ], [lx, brkY - 0.28 * S, lZ], 0.014 * S, matMetal, { parent: animGroup, embed: 0.015 * S });

            const lTopY = brkY - 0.48 * S;
            const lCap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matMetal);
            lCap.position.set(lx, lTopY + 0.24 * S, lZ);
            const lGlass = makeMesh(`lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
            lGlass.position.set(lx, lTopY - 0.02 * S, lZ);
            const lCore = markNamedPart(makeMesh(`lantern_core_${tag}`, lanternCoreGeo, matGlow, false));
            lCore.position.set(lx, lTopY + 0.02 * S, lZ);
            const lBot = makeMesh(`lantern_base_${tag}`, lanternBaseGeo, matMetal);
            lBot.position.set(lx, lTopY - 0.08 * S, lZ);
            animGroup.add(lCap, lGlass, lCore, lBot);

            // Clamped front corner mossy planter bowl
            const plX = sgn * Math.min(L.pierX + 0.34 * S, maxPlinthX);
            const plZ = Math.min(L.pierD * 0.5 + 0.42 * S, maxPlinthZ);
            const planter = makeMesh(`elven_planter_${tag}`, planterGeo, matStone);
            planter.position.set(plX, L.plinthH - 0.01 * S, plZ);
            const bush = makeMesh(`planter_foliage_${tag}`, puffGeo, matFoliage);
            bush.position.set(plX, L.plinthH + 0.34 * S, plZ);
            bush.scale.setScalar(0.68);
            const petal = makeMesh(`planter_blossom_${tag}`, blossomPuffGeo, matBlossom);
            petal.position.set(plX + sgn * 0.08 * S, L.plinthH + 0.52 * S, plZ + 0.06 * S);
            petal.scale.setScalar(0.75);
            animGroup.add(planter, bush, petal);
        }

        // Asymmetric draping ivy vine & blossom clusters along right eave and arch
        const vinePts = [
            [-L.pierX - 0.35 * S, L.roofBaseY + 0.10 * S, L.roofD * 0.42],
            [-L.halfSpan * 0.65, L.roofBaseY + 0.36 * S, L.roofD * 0.36],
            [0.25 * S, L.roofBaseY + 0.54 * S, L.roofD * 0.28],
            [L.halfSpan * 0.72, L.roofBaseY + 0.14 * S, L.roofD * 0.40]
        ];
        const roofVine = makeMesh('elven_eave_vine', makeTaperedTube(vinePts, [0.045 * S, 0.052 * S, 0.042 * S, 0.030 * S], 14, 6), matFoliage);
        animGroup.add(roofVine);

        for (const [vi, vx, vy, vz, vs] of [
            [1, -L.halfSpan * 0.62, L.roofBaseY + 0.38 * S, L.roofD * 0.38, 0.62],
            [2, -L.pierX - 0.28 * S, L.roofBaseY + 0.06 * S, L.roofD * 0.44, 0.56],
            [3, 0.32 * S, L.roofBaseY + 0.56 * S, L.roofD * 0.30, 0.52]
        ]) {
            const vPuff = makeMesh(`eave_ivy_puff_${vi}`, puffGeo, matFoliage);
            vPuff.position.set(vx, vy, vz);
            vPuff.scale.setScalar(vs);
            animGroup.add(vPuff);
        }
        const eaveBlossom = makeMesh('eave_blossom_accent', blossomPuffGeo, matBlossom);
        eaveBlossom.position.set(-L.halfSpan * 0.58, L.roofBaseY + 0.52 * S, L.roofD * 0.42);
        eaveBlossom.scale.setScalar(0.80);
        animGroup.add(eaveBlossom);

        lanternCapGeo.dispose(); lanternBaseGeo.dispose(); lanternGlassGeo.dispose();
        lanternCoreGeo.dispose(); planterGeo.dispose();
    }
    puffGeo.dispose(); blossomPuffGeo.dispose();

    // 7. Standard Sockets & Open-Arch Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.06 * S, L.plinthD * 0.5 - 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.78 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.pierX, L.wallBaseY + L.pierH * 0.55, L.pierD * 0.5 + 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_gate_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshesL, { name: 'col_gate_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshesR, { name: 'col_gate_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([lintelBeam, archRoof, keystone], { name: 'col_gate_arch_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
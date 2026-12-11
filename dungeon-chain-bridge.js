// Asset: dungeon_chain_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m dungeon suspension chain bridge with stone abutments, catenary iron chains,
// weathered oak plank deck, recessed lancet pylons, and optional fire braziers & cog winches.

export const meta = {
    id: 'dungeon_chain_bridge',
    name: 'Dungeon Chain Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_span', 'tiling_surface'],
    sceneTags: ['bridge', 'dungeon', 'chain', 'medieval', 'chasm', 'modular', 'stone', 'brazier'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_dungeon', options: ['obsidian_dungeon', 'mossy_crypt', 'volcanic_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pylonHeight: { type: 'number', group: 'proportion', default: 1.65, min: 1.25, max: 2.15, step: 0.15 },
        plankCount: { type: 'number', group: 'structure', default: 12, min: 9, max: 15, step: 1 },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Keep Span',
            values: { colorway: 'obsidian_dungeon', accentColor: '', pylonHeight: 1.65, plankCount: 12, hasBraziers: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Crypt Crossing',
            values: { colorway: 'mossy_crypt', accentColor: '', pylonHeight: 1.25, plankCount: 9, hasBraziers: false, nightMode: false }
        },
        grand_max: {
            label: 'Forge Citadel Bridge',
            values: { colorway: 'volcanic_forge', accentColor: '', pylonHeight: 2.15, plankCount: 15, hasBraziers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Torchlit Chasm Night',
            values: { colorway: 'obsidian_dungeon', accentColor: '#FF6B1A', pylonHeight: 1.80, plankCount: 12, hasBraziers: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Ruined Finial Span',
            values: { colorway: 'mossy_crypt', accentColor: '#00E5FF', pylonHeight: 1.50, plankCount: 11, hasBraziers: false, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_stone_portcullis', 'dungeon_arch_corridor', 'dungeon_iron_brazier', 'dungeon_spike_pit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, makeCogPoints,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_dungeon', 'mossy_crypt', 'volcanic_forge'], 'obsidian_dungeon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pylonHeight = clamp(options.pylonHeight, 1.25, 2.15, 1.65);
    const plankCount = clampInt(options.plankCount, 9, 15, 12);
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pylonHeight, plankCount, hasBraziers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'road_track_bridge',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_dungeon: {
            stone: '#5B626E',
            stoneTrim: '#78808E',
            wood: '#8A5B36',
            woodDark: '#593920',
            iron: '#39404A',
            brass: '#C99848',
            glow: '#FF9E2C',
            runeBg: '#464C56',
            runeInk: '#A8B2C0'
        },
        mossy_crypt: {
            stone: '#5E6B63',
            stoneTrim: '#7A887E',
            wood: '#7B5A3C',
            woodDark: '#4D3927',
            iron: '#424A4E',
            brass: '#B79A58',
            glow: '#38E8B0',
            runeBg: '#49544D',
            runeInk: '#B6C9B8'
        },
        volcanic_forge: {
            stone: '#423D44',
            stoneTrim: '#605862',
            wood: '#6E412B',
            woodDark: '#462619',
            iron: '#2E323A',
            brass: '#D98E3A',
            glow: '#FF5A1F',
            runeBg: '#322E34',
            runeInk: '#D99B66'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_dungeon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        deckW: 3.40,
        deckY: 0.72,
        abutmentLen: 0.86,
        abutmentW: 4.44,
        spanLen: 4.28,
        plankW: 3.26,
        plankH: 0.11,
        stringerX: 1.24,
        stringerH: 0.24,
        curbX: 1.72,
        curbW: 0.24,
        curbH: 0.18,
        pylonX: 1.94,
        pylonZ: 2.48,
        pylonW: 0.56,
        pylonH: pylonHeight,
        chainX: 1.78,
        chainEndZ: 2.18,
        chainSagY: 1.22,
        rLinkMajor: 0.092,
        rLinkTube: 0.028,
        rShackleMajor: 0.11,
        rShackleTube: 0.032,
        rCogOuter: 0.21,
        rCogInner: 0.15,
        rBrazierBowl: 0.22
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.45,
        weathering: 'subtle', aoMode: 'warm'
    });
    const matStoneTrim = makeMat('mat_bridge_stone_trim', 'secondary_trim', {
        color: pal.stoneTrim, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone', normalScale: 0.35,
        weathering: 'subtle', aoMode: 'warm'
    });
    const matWood = makeMat('mat_bridge_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', normalScale: 0.42,
        weathering: 'subtle', aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_bridge_wood_dark', 'primary_surface', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'wood', normalScale: 0.38,
        weathering: 'subtle', aoMode: 'warm'
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', normalScale: 0.28,
        weathering: 'subtle', aoMode: 'cool'
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        aoMode: 'warm'
    });
    const matEmber = makeMat('mat_bridge_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const runeDecalMat = makeCanvasDecal('mat_bridge_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.runeInk;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.lineWidth = 5;
        ctx.strokeRect(44, 44, w - 88, h - 88);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 58);
        ctx.lineTo(w * 0.64, h * 0.5);
        ctx.lineTo(w * 0.5, h - 58);
        ctx.lineTo(w * 0.36, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.runeInk;
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KEEP', w * 0.20, h * 0.5, w * 0.22);
        ctx.fillText('SPAN', w * 0.80, h * 0.5, w * 0.22);
    }, {
        width: 512, height: 256, roughness: 0.84, metalness: 0.04,
        polygonOffset: true, transparent: true, alphaTest: 0.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_dungeon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_stone_trim) matByName.mat_bridge_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_bridge_wood) matByName.mat_bridge_wood.color.set(p.wood);
        if (matByName.mat_bridge_wood_dark) matByName.mat_bridge_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_ember) {
            matByName.mat_bridge_ember.color.set(g);
            setDayEmissive(matByName.mat_bridge_ember, g, 0.35);
            setNightEmissive(matByName.mat_bridge_ember, g, 1.65);
        }
    });

    const footingH = 0.26;
    const abutmentBodyH = L.deckY - footingH;
    const abutmentGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.abutmentW, abutmentBodyH, L.abutmentLen, 0.03, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const footingGeo = makeRoundedBox(L.abutmentW + 0.22, footingH, L.abutmentLen + 0.06, 0.03, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] });
    const threshStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.08, 0.022, 0.14, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const grateGeo = makeRecessedPanel(0.46, 0.06, 0.34, 0.045, 0.042, 0.008, { upAxis: '+y' });

    const abutmentMeshes = [];
    for (const endSgn of [-1, 1]) {
        const endTag = endSgn > 0 ? 'front' : 'rear';
        const abutZ = endSgn * (L.halfSnap - L.abutmentLen * 0.5);

        const footing = makeMesh(`bridge_abutment_footing_${endTag}`, footingGeo, matStoneTrim);
        footing.position.set(0, footingH * 0.5, abutZ - endSgn * 0.03);
        animGroup.add(footing);

        const abut = markNamedPart(makeMesh(`bridge_abutment_${endTag}`, abutmentGeo, matStone));
        abut.position.set(0, footingH + abutmentBodyH * 0.5, abutZ);
        animGroup.add(abut);
        abutmentMeshes.push(abut);

        const thresh = makeMesh(`bridge_threshold_iron_${endTag}`, threshStripGeo, matIron);
        thresh.position.set(0, L.deckY + 0.011, endSgn * (L.halfSnap - 0.07));
        animGroup.add(thresh);

        for (const sideSgn of [-1, 1]) {
            const grate = makeMesh(`bridge_landing_grate_${endTag}_${sideSgn > 0 ? 'l' : 'r'}`, grateGeo, matIron);
            grate.position.set(sideSgn * 1.18, L.deckY - 0.022, abutZ - endSgn * 0.10);
            animGroup.add(grate);
        }

        mountSurfaceDecal(`bridge_rune_plaque_${endTag}`, abut, runeDecalMat, [1.18, 0.52], {
            face: '+y',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            offsetUV: [0, endSgn * 0.06]
        });
    }
    abutmentGeo.dispose();
    footingGeo.dispose();
    threshStripGeo.dispose();
    grateGeo.dispose();

    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, L.stringerH, L.snap, 0.022, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, L.snap, 0.022, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const corbelPts = [
        [0, 0],
        [0.98, 0],
        [0.98, 0.14],
        [0.64, 0.24],
        [0.34, 0.44],
        [0.14, 0.54],
        [0, 0.54]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.30, 0.022, { axis: 'x', bevelSegments: 2 }));

    const stringerY = L.deckY - L.plankH - L.stringerH * 0.5 + 0.018;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stringer = markNamedPart(makeMesh(`bridge_stringer_${tag}`, stringerGeo, matWoodDark));
        stringer.position.set(sgn * L.stringerX, stringerY, 0);
        animGroup.add(stringer);

        const curb = markNamedPart(makeMesh(`bridge_curb_${tag}`, curbGeo, matWoodDark));
        curb.position.set(sgn * L.curbX, L.deckY + L.curbH * 0.5 - 0.02, 0);
        animGroup.add(curb);

        for (const endSgn of [-1, 1]) {
            const corbel = makeMesh(`bridge_corbel_arch_${tag}_${endSgn > 0 ? 'f' : 'r'}`, corbelGeo, matStoneTrim);
            corbel.position.set(sgn * L.stringerX, 0.06, endSgn * (L.halfSnap - L.abutmentLen + 0.04));
            if (endSgn > 0) corbel.rotation.y = Math.PI;
            animGroup.add(corbel);
        }
    }
    stringerGeo.dispose();
    curbGeo.dispose();
    corbelGeo.dispose();

    for (const bz of [-1.45, 0, 1.45]) {
        makeStrutBetween(
            `bridge_under_crossbeam_${bz}`,
            [-L.stringerX, stringerY - 0.04, bz],
            [L.stringerX, stringerY - 0.04, bz],
            0.055, matIron, { embed: 0.04, radialSeg: 6, parent: animGroup }
        );
    }
    makeStrutBetween('bridge_under_diag_1', [-L.stringerX, stringerY - 0.04, -1.45], [L.stringerX, stringerY - 0.04, 0], 0.042, matIron, { embed: 0.04, radialSeg: 6, parent: animGroup });
    makeStrutBetween('bridge_under_diag_2', [L.stringerX, stringerY - 0.04, -1.45], [-L.stringerX, stringerY - 0.04, 0], 0.042, matIron, { embed: 0.04, radialSeg: 6, parent: animGroup });
    makeStrutBetween('bridge_under_diag_3', [-L.stringerX, stringerY - 0.04, 0], [L.stringerX, stringerY - 0.04, 1.45], 0.042, matIron, { embed: 0.04, radialSeg: 6, parent: animGroup });
    makeStrutBetween('bridge_under_diag_4', [L.stringerX, stringerY - 0.04, 0], [-L.stringerX, stringerY - 0.04, 1.45], 0.042, matIron, { embed: 0.04, radialSeg: 6, parent: animGroup });

    const plankPitch = L.spanLen / plankCount;
    const plankD = Math.max(0.18, plankPitch * 0.84);
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plankW, L.plankH, plankD, 0.018, { segments: 1, smoothness: smoothVal }));
    const boltGeo = new THREE.CylinderGeometry(0.026, 0.032, 0.028, 6);

    for (let i = 0; i < plankCount; i++) {
        const pz = -L.spanLen * 0.5 + (i + 0.5) * plankPitch;
        const jY = (rand() - 0.5) * 0.014;
        const jRotZ = (rand() - 0.5) * 0.026;
        const jRotX = (rand() - 0.5) * 0.022;
        const plank = makeMesh(`bridge_plank_${i + 1}`, plankGeo, i % 3 === 0 ? matWoodDark : matWood);
        plank.position.set(0, L.deckY - L.plankH * 0.5 + jY, pz);
        plank.rotation.set(jRotX, 0, jRotZ);
        animGroup.add(plank);

        for (const sgn of [-1, 1]) {
            const bolt = makeMesh(`plank_bolt_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matIron, false);
            bolt.position.set(sgn * (L.stringerX + 0.14), L.deckY + 0.008 + jY, pz);
            animGroup.add(bolt);
        }
    }
    plankGeo.dispose();
    boltGeo.dispose();

    const pylonPlinthH = 0.24;
    const pylonCapH = 0.16;
    const pylonShaftH = Math.max(0.55, L.pylonH - pylonPlinthH - pylonCapH);
    const pylonPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.14, pylonPlinthH, L.pylonW + 0.14, 0.024, { segments: 1, smoothness: smoothVal }));
    const pylonShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, pylonShaftH, L.pylonW, 0.026, { segments: 1, smoothness: smoothVal, taper: 0.88 }));
    const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.12, pylonCapH, L.pylonW + 0.12, 0.022, { segments: 1, smoothness: smoothVal }));
    const pylonNicheGeoL = makeRecessedPanel(0.08, pylonShaftH * 0.56, L.pylonW * 0.48, 0.05, 0.052, 0.008, { upAxis: '+x' });
    const pylonNicheGeoR = makeRecessedPanel(0.08, pylonShaftH * 0.56, L.pylonW * 0.48, 0.05, 0.052, 0.008, { upAxis: '-x' });
    const shackleGeo = new THREE.TorusGeometry(L.rShackleMajor, L.rShackleTube, 6, lodSeg(10, 8));
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.22, 0], [0.20, 0.07], [0.11, 0.20], [0.04, 0.30], [0, 0.34]
    ], lodSeg(8, 6)));

    const brazierBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.11, 0], [0.13, 0.05], [0.09, 0.09], [L.rBrazierBowl, 0.20],
        [L.rBrazierBowl + 0.03, 0.24], [L.rBrazierBowl - 0.02, 0.24], [L.rBrazierBowl - 0.04, 0.16], [0, 0.14]
    ], lodSeg(10, 8)));
    const emberGeo = makeFaceted(new THREE.IcosahedronGeometry(0.145, 1));
    const runeBeaconGeo = makeRoundedBox(0.08, 0.14, 0.08, 0.012, 1, 2.4);

    const shackleY = L.deckY + pylonPlinthH + pylonShaftH * 0.78;
    const pylonTopY = L.deckY + L.pylonH;

    for (const sgnX of [-1, 1]) {
        for (const sgnZ of [-1, 1]) {
            const pTag = `${sgnX > 0 ? 'l' : 'r'}_${sgnZ > 0 ? 'f' : 'b'}`;
            const px = sgnX * L.pylonX;
            const pz = sgnZ * L.pylonZ;

            const plinth = makeMesh(`pylon_plinth_${pTag}`, pylonPlinthGeo, matStoneTrim);
            plinth.position.set(px, L.deckY + pylonPlinthH * 0.5 - 0.02, pz);
            animGroup.add(plinth);

            const shaft = markNamedPart(makeMesh(`pylon_shaft_${pTag}`, pylonShaftGeo, matStone));
            shaft.position.set(px, L.deckY + pylonPlinthH + pylonShaftH * 0.5 - 0.03, pz);
            animGroup.add(shaft);

            const cap = makeMesh(`pylon_cap_${pTag}`, pylonCapGeo, matStoneTrim);
            cap.position.set(px, L.deckY + pylonPlinthH + pylonShaftH + pylonCapH * 0.5 - 0.04, pz);
            animGroup.add(cap);

            const niche = makeMesh(`pylon_niche_${pTag}`, sgnX > 0 ? pylonNicheGeoL : pylonNicheGeoR, matStoneTrim);
            niche.position.set(px + sgnX * (L.pylonW * 0.45), L.deckY + pylonPlinthH + pylonShaftH * 0.48, pz);
            animGroup.add(niche);

            const beacon = makeMesh(`pylon_rune_beacon_${pTag}`, runeBeaconGeo, matEmber, false);
            beacon.position.set(px - sgnX * (L.pylonW * 0.46), L.deckY + pylonPlinthH + pylonShaftH * 0.46, pz);
            animGroup.add(beacon);

            const shackle = makeMesh(`pylon_chain_shackle_${pTag}`, shackleGeo, matIron);
            shackle.position.set(sgnX * L.chainX, shackleY, pz - sgnZ * (L.pylonW * 0.46));
            shackle.rotation.y = Math.PI * 0.5;
            animGroup.add(shackle);

            if (hasBraziers) {
                const bowl = markNamedPart(makeMesh(`pylon_brazier_${pTag}`, brazierBowlGeo, matIron));
                bowl.position.set(px, pylonTopY - 0.05, pz);
                animGroup.add(bowl);

                const embers = makeMesh(`pylon_embers_${pTag}`, emberGeo, matEmber, false);
                embers.position.set(px, pylonTopY + 0.15, pz);
                embers.scale.set(1.05, 0.58, 1.05);
                animGroup.add(embers);
            } else {
                const finial = markNamedPart(makeMesh(`pylon_finial_${pTag}`, finialGeo, matStoneTrim));
                finial.position.set(px, pylonTopY - 0.05, pz);
                animGroup.add(finial);
            }
        }
    }
    pylonPlinthGeo.dispose();
    pylonShaftGeo.dispose();
    pylonCapGeo.dispose();
    pylonNicheGeoL.dispose();
    pylonNicheGeoR.dispose();
    shackleGeo.dispose();
    finialGeo.dispose();
    brazierBowlGeo.dispose();
    emberGeo.dispose();
    runeBeaconGeo.dispose();

    if (hasBraziers) {
        const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rCogOuter, L.rCogInner, 0.44), 0.06, 0.010, { axis: 'x', bevelSegments: 1 }));
        const drumGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.24, 8);
        drumGeo.rotateZ(Math.PI * 0.5);
        for (const [sgnX, sgnZ, tag] of [[1, 1, 'fl'], [-1, -1, 'rb']]) {
            const wx = sgnX * (L.pylonX + L.pylonW * 0.5 + 0.09);
            const wy = L.deckY + pylonPlinthH + pylonShaftH * 0.65;
            const wz = sgnZ * L.pylonZ;
            const drum = makeMesh(`winch_drum_${tag}`, drumGeo, matIron);
            drum.position.set(wx - sgnX * 0.04, wy, wz);
            animGroup.add(drum);
            const cog = markNamedPart(makeMesh(`winch_cog_${tag}`, cogGeo, matBrass));
            cog.position.set(wx + sgnX * 0.04, wy, wz);
            animGroup.add(cog);
        }
        cogGeo.dispose();
        drumGeo.dispose();
    }

    const linkGeo = new THREE.TorusGeometry(L.rLinkMajor, L.rLinkTube, 6, lodSeg(10, 8));
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.58, 0.11, 0.014, { segments: 1, smoothness: smoothVal }));
    const linkCount = 15;
    const evalCatenaryY = (z) => {
        const t = z / L.chainEndZ;
        return L.chainSagY + (shackleY - L.chainSagY) * (t * t);
    };

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * L.chainX;

        for (let i = 0; i < linkCount; i++) {
            const u = (i + 0.5) / linkCount;
            const z = -L.chainEndZ + u * (L.chainEndZ * 2);
            const y = evalCatenaryY(z);
            const dyDz = 2 * (shackleY - L.chainSagY) * z / (L.chainEndZ * L.chainEndZ);
            const slopeX = Math.atan(dyDz);

            const link = makeMesh(`chain_link_${tag}_${i + 1}`, linkGeo, matIron);
            link.position.set(cx, y, z);
            if (i % 2 === 0) {
                link.rotation.set(-slopeX, Math.PI * 0.5, 0);
            } else {
                link.rotation.set(Math.PI * 0.5 - slopeX, 0, 0);
            }
            animGroup.add(link);
        }

        const lowerPts = [];
        for (let k = 0; k <= 8; k++) {
            const u = k / 8;
            const z = -L.chainEndZ + u * (L.chainEndZ * 2);
            const t = z / L.chainEndZ;
            const y = (L.deckY + 0.34) + (L.deckY + 0.62 - (L.deckY + 0.34)) * (t * t);
            lowerPts.push([cx, y, z]);
        }
        const lowerChain = markNamedPart(makeMesh(`lower_chain_rail_${tag}`, makeTaperedTube(lowerPts, 0.026, lodSeg(12, 8), 6), matIron));
        animGroup.add(lowerChain);

        for (const hz of [-1.25, 0, 1.25]) {
            const topY = evalCatenaryY(hz);
            const botY = L.deckY + L.curbH - 0.04;
            makeStrutBetween(
                `chain_hanger_${tag}_${hz}`,
                [cx, botY, hz],
                [cx, topY, hz],
                0.024, matIron, { embed: 0.03, radialSeg: 6, parent: animGroup }
            );
            const post = makeMesh(`curb_stanchion_${tag}_${hz}`, stanchionGeo, matIron);
            post.position.set(sgn * L.curbX, L.deckY + L.curbH + 0.25, hz);
            animGroup.add(post);
        }
    }
    linkGeo.dispose();
    stanchionGeo.dispose();

    addSocket('entry_port', animGroup, [0, L.deckY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });
    addAutoCollider(animGroup, { name: 'col_bridge_bounds', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}
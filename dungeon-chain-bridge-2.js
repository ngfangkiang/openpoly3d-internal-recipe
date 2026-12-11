// Asset: dungeon_chain_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m dungeon chain suspension bridge with sculpted stone arches, timber plank deck,
// catenary forged-iron chain railings, recessed threshold grates, and optional corner fire braziers.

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
    affordances: ['modular_road_6m', 'bridge_span', 'chain_suspension'],
    sceneTags: ['bridge', 'dungeon', 'chain', 'medieval', 'gothic', 'stone', 'modular', 'span'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_basalt', options: ['iron_basalt', 'mossy_crypt', 'ember_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.52, min: 0.34, max: 0.72, step: 0.04 },
        plankCount: { type: 'number', group: 'structure', default: 12, min: 8, max: 16, step: 2 },
        hasChainRails: { type: 'boolean', group: 'structure', default: true },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Iron Basalt Span',
            values: { colorway: 'iron_basalt', accentColor: '', archHeight: 0.52, plankCount: 12, hasChainRails: true, hasBraziers: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Ruined Causeway',
            values: { colorway: 'mossy_crypt', accentColor: '', archHeight: 0.34, plankCount: 8, hasChainRails: false, hasBraziers: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Citadel Chasm',
            values: { colorway: 'iron_basalt', accentColor: '#FF9E2C', archHeight: 0.72, plankCount: 16, hasChainRails: true, hasBraziers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Ember Abyss Night',
            values: { colorway: 'ember_obsidian', accentColor: '#FF5A2C', archHeight: 0.56, plankCount: 12, hasChainRails: true, hasBraziers: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Unlit Crypt Crossing',
            values: { colorway: 'mossy_crypt', accentColor: '#48E59B', archHeight: 0.44, plankCount: 10, hasChainRails: true, hasBraziers: false, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_portcullis_gate', 'dungeon_stone_torch_sconce', 'dungeon_lava_channel_tile', 'dungeon_iron_winch_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_basalt', 'mossy_crypt', 'ember_obsidian'], 'iron_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.34, 0.72, 0.52);
    const plankCount = clampInt(options.plankCount, 8, 16, 12);
    const hasChainRails = options.hasChainRails !== undefined ? Boolean(options.hasChainRails) : true;
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, plankCount, hasChainRails, hasBraziers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        iron_basalt: {
            stone: '#666E7A', stoneTrim: '#848D9A', wood: '#8A5D38', woodDark: '#634024',
            iron: '#39404A', brass: '#C99846', glow: '#FF9E2C', decalBg: '#4E5560'
        },
        mossy_crypt: {
            stone: '#5E6B63', stoneTrim: '#7A897E', wood: '#79593B', woodDark: '#523C28',
            iron: '#3E4745', brass: '#B59B56', glow: '#48E59B', decalBg: '#46524B'
        },
        ember_obsidian: {
            stone: '#3D3B44', stoneTrim: '#575261', wood: '#6A422B', woodDark: '#482B1B',
            iron: '#2E313A', brass: '#D48A3B', glow: '#FF5A2C', decalBg: '#2F2C36'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_basalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deckYVal = 0.32 + archHeight;
    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        bridgeW: 4.72,
        deckW: 3.60,
        curbW: 0.56,
        deckY: deckYVal,
        plankThick: 0.11,
        deckTopY: deckYVal + 0.11,
        curbH: 0.20,
        abutmentD: 0.76,
        abutmentZ: 3.0 - 0.38,
        spanHalfZ: 2.24,
        archX: 1.98,
        archSpringY: 0.08,
        archPeakY: deckYVal - 0.24,
        pylonX: 2.08,
        pylonZ: 2.56,
        pylonH: 1.06,
        midPostH: 0.88,
        stringerX: 1.24,
        runnerX: 1.18,
        smooth: roleProfile.smoothness || 2.35
    });

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneTrim = makeMat('mat_bridge_stone_trim', 'secondary_trim', {
        color: pal.stoneTrim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matWood = makeMat('mat_bridge_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_bridge_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matEmber = makeMat('mat_bridge_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matThresholdDecal = makeCanvasDecal('mat_bridge_threshold_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.decalBg, primaryColor: pal.stoneTrim, accentColor: pal.brass, transparentBg: true
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KEEP SPAN IV', w * 0.5, h * 0.5, w - 96);
    }, { width: 512, height: 192, roughness: 0.78, metalness: 0.12, transparent: true });

    const matShieldDecal = makeCanvasDecal('mat_bridge_shield_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.iron;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.68, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.78);
        ctx.lineTo(w * 0.32, h * 0.5);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.52, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_basalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_stone_trim) matByName.mat_bridge_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_bridge_wood) matByName.mat_bridge_wood.color.set(p.wood);
        if (matByName.mat_bridge_wood_dark) matByName.mat_bridge_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_ember) {
            matByName.mat_bridge_ember.color.set(g);
            setDayEmissive(matByName.mat_bridge_ember, g, 0.30);
            setNightEmissive(matByName.mat_bridge_ember, g, 1.65);
        }
    });

    const deckCollTargets = [];

    // 1. Stone Abutment Piers & Threshold Slabs (strictly flush at z = ±3.00m)
    const abutGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.deckY, L.abutmentD, 0.028, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.plankThick, L.abutmentD, 0.018, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const grateGeo = makeRecessedPanel(0.46, 0.055, 0.42, 0.045, 0.036, 0.008, { upAxis: '+y' });
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.12, 0.026, 0.09, 0.008, 1, L.smooth));

    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'front' : 'rear';
        const abut = markNamedPart(makeMesh(`bridge_abutment_${zTag}`, abutGeo, matStone));
        abut.position.set(0, L.deckY * 0.5, zSgn * L.abutmentZ);
        animGroup.add(abut);
        deckCollTargets.push(abut);

        const thresh = markNamedPart(makeMesh(`bridge_threshold_${zTag}`, threshGeo, matStoneTrim));
        thresh.position.set(0, L.deckY + L.plankThick * 0.5, zSgn * L.abutmentZ);
        animGroup.add(thresh);
        deckCollTargets.push(thresh);

        mountSurfaceDecal(`bridge_threshold_rune_${zTag}`, thresh, matThresholdDecal, [1.52, 0.44], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', rollDeg: zSgn > 0 ? 0 : 180
        });

        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const grate = makeMesh(`bridge_drain_grate_${zTag}_${xTag}`, grateGeo, matIron);
            grate.position.set(xSgn * 1.32, L.deckTopY - 0.016, zSgn * L.abutmentZ);
            animGroup.add(grate);
        }

        const cleat = makeMesh(`bridge_threshold_cleat_${zTag}`, cleatGeo, matIron);
        cleat.position.set(0, L.deckTopY + 0.013, zSgn * (L.spanHalfZ + 0.03));
        animGroup.add(cleat);
    }
    abutGeo.dispose(); threshGeo.dispose(); grateGeo.dispose(); cleatGeo.dispose();

    // 2. Twin Sculpted Stone Arch Ribs & Under-Deck Forged Iron Stringers
    const archTopY = L.deckY - 0.02;
    const archPts = [[-2.32, archTopY], [2.32, archTopY], [2.32, 0], [1.90, 0]];
    const archSegs = lodSeg(12, 8);
    for (let i = 0; i <= archSegs; i++) {
        const ang = (i / archSegs) * Math.PI;
        archPts.push([Math.cos(ang) * 1.90, L.archSpringY + Math.sin(ang) * (L.archPeakY - L.archSpringY)]);
    }
    archPts.push([-1.90, 0], [-2.32, 0]);
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.38, 0.024, {
        axis: 'x', cornerRadius: 0.025, bevelSegments: 2
    }));

    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.plankThick + L.curbH, L.snap, 0.024, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.22, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.28, 0.34, 0.020, { segments: 1, smoothness: L.smooth, taper: 1.18 }));
    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.022, L.spanHalfZ * 2.0 + 0.04, 0.006, 1, L.smooth));
    const boltGeo = new THREE.CylinderGeometry(0.024, 0.028, 0.026, 6);

    for (const xSgn of [-1, 1]) {
        const xTag = xSgn > 0 ? 'l' : 'r';
        const arch = markNamedPart(makeMesh(`bridge_stone_arch_${xTag}`, archGeo, matStone));
        arch.position.set(xSgn * L.archX, 0, 0);
        animGroup.add(arch);
        deckCollTargets.push(arch);

        const keystone = makeMesh(`bridge_arch_keystone_${xTag}`, keystoneGeo, matStoneTrim);
        keystone.position.set(xSgn * (L.archX + 0.06), L.deckY - 0.14, 0);
        animGroup.add(keystone);

        const curb = markNamedPart(makeMesh(`bridge_side_curb_${xTag}`, curbGeo, matStoneTrim));
        curb.position.set(xSgn * (L.deckW * 0.5 + L.curbW * 0.5), L.deckY + (L.plankThick + L.curbH) * 0.5, 0);
        animGroup.add(curb);
        deckCollTargets.push(curb);

        const stringer = markNamedPart(makeMesh(`bridge_iron_stringer_${xTag}`, stringerGeo, matIron));
        stringer.position.set(xSgn * L.stringerX, L.deckY - 0.10, 0);
        animGroup.add(stringer);

        const runner = makeMesh(`bridge_iron_runner_${xTag}`, runnerGeo, matIron);
        runner.position.set(xSgn * L.runnerX, L.deckTopY + 0.011, 0);
        animGroup.add(runner);

        for (let b = 0; b < 7; b++) {
            const bz = -1.92 + b * 0.64;
            const bolt = makeMesh(`bridge_runner_bolt_${xTag}_${b + 1}`, boltGeo, matBrass, false);
            bolt.position.set(xSgn * L.runnerX, L.deckTopY + 0.026, bz);
            animGroup.add(bolt);
        }
    }
    archGeo.dispose(); curbGeo.dispose(); stringerGeo.dispose(); keystoneGeo.dispose(); runnerGeo.dispose(); boltGeo.dispose();

    // 3. Cross-Bracing Iron Under-Struts & Timber Plank Deck
    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.16, 0.14, 0.16, 0.014, 1, L.smooth));
    for (const cz of [-1.45, 0, 1.45]) {
        const cb = makeMesh(`bridge_cross_beam_${cz === 0 ? 'mid' : cz > 0 ? 'f' : 'r'}`, crossBeamGeo, matIron);
        cb.position.set(0, L.deckY - 0.08, cz);
        animGroup.add(cb);
    }
    crossBeamGeo.dispose();

    const spanLen = L.spanHalfZ * 2.0;
    const plankPitch = spanLen / plankCount;
    const plankD = Math.max(0.16, plankPitch - 0.026);
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.06, L.plankThick, plankD, 0.014, 1, L.smooth));

    for (let i = 0; i < plankCount; i++) {
        const pz = -L.spanHalfZ + (i + 0.5) * plankPitch;
        const pMat = (i % 2 === 0) ? matWood : matWoodDark;
        const plank = makeMesh(`bridge_deck_plank_${i + 1}`, plankGeo, pMat);
        plank.position.set((rand() - 0.5) * 0.02, L.deckY + L.plankThick * 0.5, pz);
        plank.rotation.set((rand() - 0.5) * 0.018, (rand() - 0.5) * 0.012, (rand() - 0.5) * 0.014);
        animGroup.add(plank);
        if (i === 0 || i === plankCount - 1) deckCollTargets.push(plank);
    }
    plankGeo.dispose();

    // 4. Corner Anchor Pylons, Optional Braziers & Suspension Chain Railings
    const curbTopY = L.deckY + L.plankThick + L.curbH;
    const pylonBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50, 0.24, 0.50, 0.022, 1, L.smooth));
    const pylonShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, L.pylonH - 0.26, 0.36, 0.022, { segments: 1, smoothness: L.smooth, taper: 0.86 }));
    const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44, 0.14, 0.44, 0.020, 1, L.smooth));
    const finialGeo = makeFaceted(makeLatheProfile([[0, 0], [0.14, 0], [0.11, 0.08], [0.05, 0.22], [0, 0.32]], 6));
    const ringGeo = new THREE.TorusGeometry(0.11, 0.028, 6, 10);
    const linkGeo = new THREE.TorusGeometry(0.062, 0.020, 6, 10);
    const brazierBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.13, 0], [0.11, 0.08], [0.22, 0.16], [0.26, 0.26],
        [0.21, 0.26], [0.17, 0.16], [0, 0.14]
    ], lodSeg(12, 8)));
    const emberBedGeo = makeFaceted(makeLatheProfile([[0, 0], [0.19, 0.02], [0.16, 0.08], [0.08, 0.13], [0, 0.15]], 8));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([[0, 0], [0.045, 0.02], [0.032, 0.12], [0, 0.18]], 5)));

    const railCollL = [];
    const railCollR = [];

    for (const xSgn of [-1, 1]) {
        const xTag = xSgn > 0 ? 'l' : 'r';
        const px = xSgn * L.pylonX;

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'r';
            const pz = zSgn * L.pylonZ;

            const pBase = makeMesh(`bridge_pylon_base_${xTag}_${zTag}`, pylonBaseGeo, matStone);
            pBase.position.set(px, curbTopY + 0.09, pz);
            animGroup.add(pBase);

            const pShaft = markNamedPart(makeMesh(`bridge_pylon_shaft_${xTag}_${zTag}`, pylonShaftGeo, matStoneTrim));
            pShaft.position.set(px, curbTopY + 0.18 + (L.pylonH - 0.26) * 0.5, pz);
            animGroup.add(pShaft);
            if (xSgn > 0) railCollL.push(pShaft); else railCollR.push(pShaft);

            const pCapY = curbTopY + L.pylonH - 0.04;
            const pCap = makeMesh(`bridge_pylon_cap_${xTag}_${zTag}`, pylonCapGeo, matStone);
            pCap.position.set(px, pCapY, pz);
            animGroup.add(pCap);

            if (hasBraziers) {
                const bowl = markNamedPart(makeMesh(`bridge_brazier_bowl_${xTag}_${zTag}`, brazierBowlGeo, matIron));
                bowl.position.set(px, pCapY + 0.05, pz);
                animGroup.add(bowl);

                const ember = markNamedPart(makeMesh(`bridge_brazier_ember_${xTag}_${zTag}`, emberBedGeo, matEmber, false));
                ember.position.set(px, pCapY + 0.20, pz);
                animGroup.add(ember);

                for (let f = 0; f < 3; f++) {
                    const fAng = f * ((Math.PI * 2) / 3) + 0.4;
                    const flame = makeMesh(`bridge_brazier_flame_${xTag}_${zTag}_${f + 1}`, crystalGeo, matEmber, false);
                    flame.position.set(px + Math.cos(fAng) * 0.055, pCapY + 0.26, pz + Math.sin(fAng) * 0.055);
                    flame.rotation.set((rand() - 0.5) * 0.22, fAng, (rand() - 0.5) * 0.22);
                    animGroup.add(flame);
                }
            } else {
                const finial = makeMesh(`bridge_pylon_finial_${xTag}_${zTag}`, finialGeo, matIron);
                finial.position.set(px, pCapY + 0.05, pz);
                animGroup.add(finial);
            }

            if (hasChainRails) {
                const shackle = makeMesh(`bridge_anchor_ring_${xTag}_${zTag}`, ringGeo, matBrass);
                shackle.position.set(px, curbTopY + L.pylonH * 0.72, pz - zSgn * 0.18);
                shackle.rotation.y = Math.PI * 0.5;
                animGroup.add(shackle);
            }
        }

        if (hasChainRails) {
            // Mid-span iron stanchion post + circular dungeon shield medallion
            const midBase = makeMesh(`bridge_mid_post_base_${xTag}`, makeRoundedBox(0.34, 0.16, 0.34, 0.018, 1, L.smooth), matStone);
            midBase.position.set(px, curbTopY + 0.06, 0);
            animGroup.add(midBase);

            const midPost = markNamedPart(makeMesh(`bridge_mid_stanchion_${xTag}`, makeRoundedBox(0.18, L.midPostH, 0.18, 0.018, { segments: 1, smoothness: L.smooth, taper: 0.85 }), matIron));
            midPost.position.set(px, curbTopY + 0.12 + L.midPostH * 0.5, 0);
            animGroup.add(midPost);
            if (xSgn > 0) railCollL.push(midPost); else railCollR.push(midPost);

            const midCap = makeMesh(`bridge_mid_cap_${xTag}`, finialGeo, matBrass);
            midCap.position.set(px, curbTopY + 0.10 + L.midPostH, 0);
            midCap.scale.set(0.75, 0.72, 0.75);
            animGroup.add(midCap);

            const shieldPlate = makeMesh(`bridge_mid_shield_${xTag}`, new THREE.CylinderGeometry(0.18, 0.18, 0.045, 12), matIron);
            shieldPlate.rotation.z = Math.PI * 0.5;
            shieldPlate.position.set(px - xSgn * 0.10, curbTopY + 0.54, 0);
            animGroup.add(shieldPlate);
            mountSurfaceDecal(`bridge_mid_crest_${xTag}`, shieldPlate, matShieldDecal, [0.30, 0.30], {
                face: xSgn > 0 ? '-x' : '+x', shape: 'circle', surfaceOffset: 0.0045
            });

            // Twin draped catenary iron chains per half-span
            const anchorYTop = curbTopY + L.pylonH * 0.72;
            const midYTop = curbTopY + 0.10 + L.midPostH * 0.86;
            const anchorYLow = curbTopY + 0.34;
            const midYLow = curbTopY + 0.32;

            for (const halfSgn of [-1, 1]) {
                const hTag = halfSgn > 0 ? 'f' : 'r';
                const z0 = halfSgn * (L.pylonZ - 0.18);
                const z1 = halfSgn * 0.08;
                const upperPts = [];
                const lowerPts = [];
                const samples = 8;
                for (let s = 0; s <= samples; s++) {
                    const t = s / samples;
                    const z = z0 + (z1 - z0) * t;
                    const sag = Math.sin(t * Math.PI);
                    upperPts.push([px, anchorYTop + (midYTop - anchorYTop) * t - sag * 0.24, z]);
                    lowerPts.push([px, anchorYLow + (midYLow - anchorYLow) * t - sag * 0.12, z]);
                }

                const upperChain = markNamedPart(makeMesh(`bridge_chain_upper_${xTag}_${hTag}`, makeTaperedTube(upperPts, 0.026, { tubularSeg: 12, radialSeg: 6 }), matIron));
                animGroup.add(upperChain);

                const lowerChain = makeMesh(`bridge_chain_lower_${xTag}_${hTag}`, makeTaperedTube(lowerPts, 0.020, { tubularSeg: 10, radialSeg: 6 }), matIron);
                animGroup.add(lowerChain);

                // Discrete interlocking forged links along the upper catenary
                const linkCount = 7;
                for (let k = 1; k <= linkCount; k++) {
                    const t = k / (linkCount + 1);
                    const z = z0 + (z1 - z0) * t;
                    const y = anchorYTop + (midYTop - anchorYTop) * t - Math.sin(t * Math.PI) * 0.24;
                    const link = makeMesh(`bridge_chain_link_${xTag}_${hTag}_${k}`, linkGeo, (k % 3 === 0) ? matBrass : matIron);
                    link.position.set(px, y, z);
                    link.rotation.y = (k % 2 === 0) ? Math.PI * 0.5 : 0;
                    animGroup.add(link);
                }

                // Diagonal iron tension brace from mid stanchion to abutment foot
                makeStrutBetween(`bridge_tension_brace_${xTag}_${hTag}`,
                    [px, curbTopY + 0.04, halfSgn * 1.24],
                    [px, curbTopY + 0.48, halfSgn * 0.10],
                    [0.028, 0.024], matIron, { embed: 0.03, radialSeg: 6, parent: animGroup }
                );
            }
        }
    }

    pylonBaseGeo.dispose(); pylonShaftGeo.dispose(); pylonCapGeo.dispose();
    finialGeo.dispose(); ringGeo.dispose(); linkGeo.dispose();
    brazierBowlGeo.dispose(); emberBedGeo.dispose(); crystalGeo.dispose();

    // 5. Standard 6.0m Modular Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });
    addAutoCollider(deckCollTargets, { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (hasChainRails && railCollL.length > 0 && railCollR.length > 0) {
        addAutoCollider(railCollL, { name: 'col_bridge_rail_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
        addAutoCollider(railCollR, { name: 'col_bridge_rail_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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
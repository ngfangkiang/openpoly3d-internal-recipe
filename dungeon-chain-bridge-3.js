// Asset: dungeon_chain_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m dungeon suspension chain bridge with stone arch ribs, timber planks, forged catenary chains, and optional brazier pylons.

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
    affordances: ['modular_road_6m', 'tiling_surface'],
    sceneTags: ['bridge', 'dungeon', 'chain', 'medieval', 'stone', 'modular', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_crypt', options: ['iron_crypt', 'molten_obsidian', 'mossy_keep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.56, max: 1.04, step: 0.08 },
        plankCount: { type: 'number', group: 'structure', default: 10, min: 8, max: 12, step: 2 },
        hasBrazierTowers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Iron Crypt Span', values: { colorway: 'iron_crypt', accentColor: '', archHeight: 0.78, plankCount: 10, hasBrazierTowers: true, nightMode: false } },
        compact_min: { label: 'Low Bollard Crossing', values: { colorway: 'iron_crypt', accentColor: '', archHeight: 0.56, plankCount: 8, hasBrazierTowers: false, nightMode: false } },
        grand_max: { label: 'High Mossy Viaduct', values: { colorway: 'mossy_keep', accentColor: '', archHeight: 1.04, plankCount: 12, hasBrazierTowers: true, nightMode: false } },
        night_or_state: { label: 'Obsidian Ember Night', values: { colorway: 'molten_obsidian', accentColor: '#FF6B2B', archHeight: 0.86, plankCount: 10, hasBrazierTowers: true, nightMode: true } },
        alt_silhouette: { label: 'Arcane Mooring Bridge', values: { colorway: 'mossy_keep', accentColor: '#00E5FF', archHeight: 0.70, plankCount: 10, hasBrazierTowers: false, nightMode: false } }
    },
    relatedAssets: ['dungeon_portcullis_gate', 'dungeon_stone_arch_wall', 'dungeon_iron_brazier', 'dungeon_chasm_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_crypt', 'molten_obsidian', 'mossy_keep'], 'iron_crypt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.56, 1.04, 0.78);
    const plankCount = clampInt(options.plankCount, 8, 12, 10);
    const hasBrazierTowers = options.hasBrazierTowers !== undefined ? Boolean(options.hasBrazierTowers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, plankCount, hasBrazierTowers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_crypt: {
            stone: '#6B727E', stoneTrim: '#4F5662', wood: '#7D5333',
            iron: '#3A414A', brass: '#C99848', glow: '#FF9E2C'
        },
        molten_obsidian: {
            stone: '#3D3B44', stoneTrim: '#2A2830', wood: '#5A3A28',
            iron: '#2C3138', brass: '#D48A3B', glow: '#FF5E2B'
        },
        mossy_keep: {
            stone: '#737D74', stoneTrim: '#546155', wood: '#8C623B',
            iron: '#434A52', brass: '#CFA554', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_crypt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        deckW: 3.16,
        curbW: 0.44,
        totalW: 4.04,
        deckThick: 0.16,
        deckY: archHeight + 0.16,
        archH: archHeight,
        curbH: 0.24,
        abutmentD: 0.92,
        abutmentZ: 2.54,
        pylonZ: 2.44,
        pylonW: 0.52,
        pylonH: hasBrazierTowers ? 1.56 : 0.68,
        stanchionH: 1.06,
        plankSpanZ: 4.12,
        rLink: 0.072,
        rWire: 0.024,
        rRivet: 0.028,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matStoneTrim = makeMat('mat_bridge_stone_trim', 'secondary_trim', {
        color: pal.stoneTrim, roughness: 0.82, metalness: 0.05,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matWood = makeMat('mat_bridge_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        microTexture: true, microKind: 'metal'
    });
    const matEmber = makeMat('mat_bridge_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalMat = makeCanvasDecal('mat_bridge_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.stoneTrim, primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
        });
        ctx.strokeStyle = pal.iron;
        ctx.lineWidth = Math.round(w * 0.045);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.font = `bold ${Math.round(w * 0.085)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WARD', w * 0.5, h * 0.80, w * 0.52);
    }, {
        size: 512, roughness: 0.62, metalness: 0.18, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_crypt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_stone_trim) matByName.mat_bridge_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_bridge_wood) matByName.mat_bridge_wood.color.set(p.wood);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_ember) {
            matByName.mat_bridge_ember.color.set(g);
            setDayEmissive(matByName.mat_bridge_ember, g, 0.30);
            setNightEmissive(matByName.mat_bridge_ember, g, 1.55);
        }
        if (matByName.mat_bridge_crest) {
            setDayEmissive(matByName.mat_bridge_crest, g, 0.08);
            setNightEmissive(matByName.mat_bridge_crest, g, 0.55);
        }
    });

    // 1. Primary Massing: Stone Abutments (flush at z = ±3.0m) + Threshold Plates + Recessed Drains
    const abutBaseH = L.archH * 0.42;
    const abutUpperH = L.deckY - abutBaseH;
    const abutBaseGeo = makeRoundedBox(L.totalW + 0.14, abutBaseH, L.abutmentD, 0.025, { segments: 2, smoothness: L.smooth, flatAxes: ['z'] });
    const abutUpperGeo = makeRoundedBox(L.totalW, abutUpperH + 0.015, L.abutmentD, 0.022, { segments: 2, smoothness: L.smooth, flatAxes: ['z'] });
    const thresholdGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.04, 0.018, 0.26, 0.005, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
    const drainGeo = makeRecessedPanel(0.42, 0.06, 0.38, 0.045, 0.042, 0.008, { upAxis: '+y' });

    for (const zSgn of [-1, 1]) {
        const endTag = zSgn > 0 ? 'front' : 'rear';
        const aBase = markNamedPart(makeMesh(`bridge_abutment_base_${endTag}`, abutBaseGeo, matStoneTrim));
        aBase.position.set(0, abutBaseH * 0.5, zSgn * L.abutmentZ);
        animGroup.add(aBase);

        const aUpper = markNamedPart(makeMesh(`bridge_abutment_deck_${endTag}`, abutUpperGeo, matStone));
        aUpper.position.set(0, abutBaseH + abutUpperH * 0.5 - 0.006, zSgn * L.abutmentZ);
        animGroup.add(aUpper);

        const thresh = makeMesh(`bridge_threshold_${endTag}`, thresholdGeo, matIron);
        thresh.position.set(0, L.deckY + 0.009, zSgn * (L.halfSnap - 0.13));
        animGroup.add(thresh);

        const drain = markNamedPart(makeMesh(`bridge_drain_grate_${endTag}`, drainGeo, matIron));
        drain.position.set(0, L.deckY - 0.022, zSgn * 2.46);
        animGroup.add(drain);

        if (zSgn > 0) {
            mountSurfaceDecal('bridge_crest_decal', aUpper, decalMat, [0.46, 0.46], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.18], conformToSurface: 'auto'
            });
        }
    }
    abutBaseGeo.dispose(); abutUpperGeo.dispose(); thresholdGeo.dispose(); drainGeo.dispose();

    // 2. Underside Sculpted Stone Arch Ribs + Longitudinal Iron Stringers + Cross-Bracing
    const archSpanHalf = L.abutmentZ - L.abutmentD * 0.5 + 0.14;
    const archCrownY = L.deckY - L.deckThick - 0.06;
    const archPts = [[-archSpanHalf, 0.08], [archSpanHalf, 0.08]];
    const archSegs = 12;
    for (let i = 0; i <= archSegs; i++) {
        const t = i / archSegs;
        const u = archSpanHalf - t * (archSpanHalf * 2);
        const hCurve = Math.sin(t * Math.PI);
        const v = 0.08 + Math.max(0.18, (archCrownY - 0.24) * Math.pow(hCurve, 0.72));
        archPts.push([u, v]);
    }
    const archRibPts = [
        [-archSpanHalf, archCrownY],
        [archSpanHalf, archCrownY],
        [archSpanHalf, 0.08]
    ];
    for (let i = 0; i <= archSegs; i++) {
        const t = i / archSegs;
        const u = archSpanHalf - t * (archSpanHalf * 2);
        const v = 0.08 + Math.max(0.14, (archCrownY - 0.28) * Math.sin(t * Math.PI));
        archRibPts.push([u, v]);
    }
    archRibPts.push([-archSpanHalf, 0.08]);

    const archRibGeo = makeBeveledExtrude(archRibPts, 0.34, 0.018, { axis: 'x', bevelSegments: 2, smoothBevel: true });
    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.18, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const curbGeo = makeRoundedBox(L.curbW, L.deckThick + L.curbH, L.snap, 0.022, { segments: 2, smoothness: L.smooth, flatAxes: ['z'] });
    const curbBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW + 0.036, 0.055, 0.26, 0.008, 1, 2.5));

    for (const xSgn of [-1, 1]) {
        const sideTag = xSgn > 0 ? 'l' : 'r';
        const archX = xSgn * (L.deckW * 0.5 - 0.12);
        const archRib = markNamedPart(makeMesh(`bridge_arch_rib_${sideTag}`, archRibGeo, matStoneTrim));
        archRib.position.set(archX, 0, 0);
        animGroup.add(archRib);

        const stringer = markNamedPart(makeMesh(`bridge_stringer_${sideTag}`, stringerGeo, matIron));
        stringer.position.set(xSgn * (L.deckW * 0.34), L.deckY - L.deckThick - 0.05, 0);
        animGroup.add(stringer);

        const curbX = xSgn * (L.deckW * 0.5 + L.curbW * 0.5);
        const curb = markNamedPart(makeMesh(`bridge_curb_${sideTag}`, curbGeo, matStone));
        curb.position.set(curbX, L.deckY - L.deckThick + (L.deckThick + L.curbH) * 0.5, 0);
        animGroup.add(curb);

        for (const bz of [-1.45, 0, 1.45]) {
            const band = makeMesh(`bridge_curb_band_${sideTag}_${bz}`, curbBandGeo, matIron);
            band.position.set(curbX, L.deckY + L.curbH - 0.06, bz);
            animGroup.add(band);
        }

        // Exterior flank anchor rings on abutments (adds back_34 / side silhouette detail)
        for (const zSgn of [-1, 1]) {
            const boss = makeMesh(`abutment_ring_boss_${sideTag}_${zSgn > 0 ? 'f' : 'b'}`, makeRoundedBox(0.08, 0.18, 0.18, 0.014, 1, 2.5), matIron);
            boss.position.set(xSgn * (L.totalW * 0.5 + 0.01), L.deckY * 0.56, zSgn * L.abutmentZ);
            animGroup.add(boss);

            const shackle = makeMesh(`abutment_shackle_${sideTag}_${zSgn > 0 ? 'f' : 'b'}`, new THREE.TorusGeometry(0.095, 0.024, 6, 12), matBrass);
            shackle.position.set(xSgn * (L.totalW * 0.5 + 0.05), L.deckY * 0.56 - 0.07, zSgn * L.abutmentZ);
            shackle.rotation.y = Math.PI * 0.5;
            shackle.rotation.x = xSgn * 0.18;
            animGroup.add(shackle);
        }
    }
    archRibGeo.dispose(); stringerGeo.dispose(); curbGeo.dispose(); curbBandGeo.dispose();

    // Cross-bracing iron struts tying the underside arch ribs together
    for (const cz of [-1.35, 0, 1.35]) {
        const yBr = L.deckY - L.deckThick - 0.10;
        const xHalf = L.deckW * 0.5 - 0.14;
        makeStrutBetween(`under_cross_beam_${cz}`, [-xHalf, yBr, cz], [xHalf, yBr, cz], [0.055, 0.055], matIron, { embed: 0.06, radialSeg: 8, parent: animGroup });
    }
    makeStrutBetween('under_diag_brace_a', [-L.deckW * 0.34, L.deckY - L.deckThick - 0.08, -1.35], [L.deckW * 0.34, L.deckY - L.deckThick - 0.08, 0], [0.036, 0.036], matIron, { embed: 0.05, radialSeg: 6, parent: animGroup });
    makeStrutBetween('under_diag_brace_b', [L.deckW * 0.34, L.deckY - L.deckThick - 0.08, 0], [-L.deckW * 0.34, L.deckY - L.deckThick - 0.08, 1.35], [0.036, 0.036], matIron, { embed: 0.05, radialSeg: 6, parent: animGroup });

    // 3. Hand-Laid Timber Deck Planks (driven by plankCount knob) + Iron Rivet Straps
    const plankPitch = L.plankSpanZ / plankCount;
    const plankD = plankPitch * 0.86;
    const plankGeo = makeRoundedBox(L.deckW + 0.04, L.deckThick, plankD, 0.018, 2, L.smooth);
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.026, 8);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.016, L.plankSpanZ + 0.08, 0.004, 1, 2.5));

    for (let i = 0; i < plankCount; i++) {
        const pz = -L.plankSpanZ * 0.5 + (i + 0.5) * plankPitch;
        const hJitter = (rand() - 0.5) * 0.008;
        const plank = makeMesh(`bridge_deck_plank_${i + 1}`, plankGeo, matWood);
        plank.position.set(0, L.deckY - L.deckThick * 0.5 + hJitter, pz);
        plank.rotation.z = (rand() - 0.5) * 0.018;
        plank.rotation.y = (rand() - 0.5) * 0.014;
        animGroup.add(plank);
    }
    for (const xSgn of [-1, 1]) {
        const tag = xSgn > 0 ? 'l' : 'r';
        const sx = xSgn * (L.deckW * 0.5 - 0.16);
        const strap = makeMesh(`deck_iron_strap_${tag}`, strapGeo, matIron);
        strap.position.set(sx, L.deckY + 0.008, 0);
        animGroup.add(strap);
        for (let i = 0; i < plankCount; i += 2) {
            const rz = -L.plankSpanZ * 0.5 + (i + 0.5) * plankPitch;
            const rv = makeMesh(`deck_rivet_${tag}_${i}`, rivetGeo, matBrass);
            rv.position.set(sx, L.deckY + 0.020, rz);
            animGroup.add(rv);
        }
    }
    plankGeo.dispose(); strapGeo.dispose();

    // 4. Corner Pylons (Brazier Towers vs Mooring Bollards) + Mid-Span Iron Stanchions
    const pylonX = L.deckW * 0.5 + L.curbW * 0.5;
    const curbTopY = L.deckY + L.curbH;
    const pylonBaseGeo = makeRoundedBox(L.pylonW + 0.08, 0.24, L.pylonW + 0.08, 0.020, 2, L.smooth);
    const pylonShaftGeo = makeRoundedBox(L.pylonW, L.pylonH, L.pylonW, 0.024, { segments: 2, smoothness: L.smooth, taper: 0.84 });
    const pylonCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.06, 0.12, L.pylonW + 0.06, 0.016, 1, 2.5));
    const bowlGeo = makeLatheProfile([
        [0, 0], [0.14, 0], [0.18, 0.05], [0.24, 0.18], [0.22, 0.22], [0.16, 0.10], [0, 0.08]
    ], 10);
    const emberGeo = makeFaceted(new THREE.DodecahedronGeometry(0.145, 0));
    const bollardCapGeo = makeLatheProfile([
        [0, 0], [0.22, 0], [0.24, 0.08], [0.16, 0.18], [0.06, 0.24], [0, 0.25]
    ], 10);
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, L.stanchionH, 0.18, 0.018, { segments: 2, smoothness: 2.5, taper: 0.82 }));
    const stanchionCapGeo = makeRoundedBox(0.24, 0.10, 0.24, 0.016, 1, 2.5);

    const chainAnchorY = curbTopY + (hasBrazierTowers ? L.pylonH * 0.72 : L.pylonH * 0.62);
    const midAnchorY = curbTopY + L.stanchionH - 0.12;
    const linkGeo = new THREE.TorusGeometry(L.rLink, L.rWire, 6, 10);

    for (const xSgn of [-1, 1]) {
        const sTag = xSgn > 0 ? 'l' : 'r';
        const px = xSgn * pylonX;

        // Mid-span iron stanchion post
        const midPost = markNamedPart(makeMesh(`chain_stanchion_${sTag}`, stanchionGeo, matIron));
        midPost.position.set(px, curbTopY + L.stanchionH * 0.5 - 0.03, 0);
        animGroup.add(midPost);

        const midCap = makeMesh(`chain_stanchion_cap_${sTag}`, stanchionCapGeo, matBrass);
        midCap.position.set(px, curbTopY + L.stanchionH - 0.02, 0);
        animGroup.add(midCap);

        // Corner pylons or bollards
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const pz = zSgn * L.pylonZ;

            const pBase = makeMesh(`pylon_plinth_${sTag}_${zTag}`, pylonBaseGeo, matStoneTrim);
            pBase.position.set(px, curbTopY + 0.09, pz);
            animGroup.add(pBase);

            const pShaft = markNamedPart(makeMesh(`pylon_shaft_${sTag}_${zTag}`, pylonShaftGeo, matStone));
            pShaft.position.set(px, curbTopY + L.pylonH * 0.5 - 0.02, pz);
            animGroup.add(pShaft);

            const pCollar = makeMesh(`pylon_collar_${sTag}_${zTag}`, pylonCollarGeo, matIron);
            pCollar.position.set(px, chainAnchorY, pz);
            animGroup.add(pCollar);

            if (hasBrazierTowers) {
                const topY = curbTopY + L.pylonH - 0.03;
                const bowl = markNamedPart(makeMesh(`brazier_bowl_${sTag}_${zTag}`, bowlGeo, matIron));
                bowl.position.set(px, topY, pz);
                animGroup.add(bowl);

                const ember = markNamedPart(makeMesh(`brazier_ember_${sTag}_${zTag}`, emberGeo, matEmber, false));
                ember.position.set(px, topY + 0.16, pz);
                ember.scale.set(1.0, 0.78, 1.0);
                animGroup.add(ember);

                for (let c = 0; c < 4; c++) {
                    const ang = (c + 0.5) * Math.PI * 0.5;
                    const cx = px + Math.cos(ang) * 0.21;
                    const cz = pz + Math.sin(ang) * 0.21;
                    makeStrutBetween(`brazier_claw_${sTag}_${zTag}_${c}`, [px + Math.cos(ang) * 0.15, topY - 0.04, pz + Math.sin(ang) * 0.15], [cx, topY + 0.23, cz], [0.022, 0.015], matBrass, { embed: 0.02, radialSeg: 6, parent: animGroup });
                }
            } else {
                const bCap = makeMesh(`bollard_cap_${sTag}_${zTag}`, bollardCapGeo, matBrass);
                bCap.position.set(px, curbTopY + L.pylonH - 0.03, pz);
                animGroup.add(bCap);
            }
        }

        // 5. Forged Catenary Suspension Chains (2 bays per side: rear->mid, mid->front) + Suspender Rods
        const bayDefs = [
            { tag: 'rear', z0: -L.pylonZ + 0.24, y0: chainAnchorY, z1: -0.06, y1: midAnchorY },
            { tag: 'front', z0: 0.06, y0: midAnchorY, z1: L.pylonZ - 0.24, y1: chainAnchorY }
        ];
        const sagDepth = hasBrazierTowers ? 0.34 : 0.18;
        const linksPerBay = 7;

        for (const bay of bayDefs) {
            const spinePts = [];
            for (let s = 0; s <= 10; s++) {
                const t = s / 10;
                const z = bay.z0 + (bay.z1 - bay.z0) * t;
                const y = bay.y0 + (bay.y1 - bay.y0) * t - Math.sin(t * Math.PI) * sagDepth;
                spinePts.push([px, y, z]);
            }
            const spineGeo = makeTaperedTube(spinePts, 0.022, { tubularSeg: 14, radialSeg: 6 });
            const spineMesh = makeMesh(`chain_core_${sTag}_${bay.tag}`, spineGeo, matIron);
            animGroup.add(spineMesh);

            for (let k = 0; k < linksPerBay; k++) {
                const t = (k + 0.5) / linksPerBay;
                const z = bay.z0 + (bay.z1 - bay.z0) * t;
                const y = bay.y0 + (bay.y1 - bay.y0) * t - Math.sin(t * Math.PI) * sagDepth;
                const dz = bay.z1 - bay.z0;
                const dy = (bay.y1 - bay.y0) - Math.cos(t * Math.PI) * Math.PI * sagDepth;
                const slopePitch = Math.atan2(dy, dz);

                const link = makeMesh(`chain_link_${sTag}_${bay.tag}_${k}`, linkGeo, matIron);
                link.position.set(px, y, z);
                link.rotation.y = k % 2 === 0 ? Math.PI * 0.5 : 0;
                link.rotation.x = -slopePitch;
                animGroup.add(link);

                if (k === 1 || k === 3 || k === 5) {
                    makeStrutBetween(
                        `chain_suspender_${sTag}_${bay.tag}_${k}`,
                        [px, y - 0.02, z],
                        [px, curbTopY - 0.03, z],
                        [0.022, 0.022], matIron, { embed: 0.02, radialSeg: 6, parent: animGroup }
                    );
                }
            }
        }
    }

    pylonBaseGeo.dispose(); pylonShaftGeo.dispose(); pylonCollarGeo.dispose();
    bowlGeo.dispose(); emberGeo.dispose(); bollardCapGeo.dispose();
    stanchionGeo.dispose(); stanchionCapGeo.dispose(); linkGeo.dispose(); rivetGeo.dispose();

    // 6. Standard Modular Road/Bridge Sockets & Analytical Physics Colliders
    addSocket('entry_port', animGroup, [0, L.deckY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckY * 0.5, 0], halfExtents: [L.totalW * 0.5, L.deckY * 0.5, L.halfSnap], layer: 'terrain'
    });
    const railColH = (hasBrazierTowers ? L.pylonH : L.stanchionH) * 0.5;
    for (const xSgn of [-1, 1]) {
        addCollider({
            name: `col_bridge_rail_${xSgn > 0 ? 'l' : 'r'}`, type: 'box', parentNode: animGroup,
            center: [xSgn * pylonX, curbTopY + railColH, 0],
            halfExtents: [L.curbW * 0.55, railColH, L.halfSnap], layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
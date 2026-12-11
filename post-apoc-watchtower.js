// Asset: post_apoc_watchtower | Pack: post_apocalyptic | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi miniature diorama
// Tapered scrap-steel watchtower with bunker base, cantilevered lookout cabin, flared roof, radar mast & searchlight

export const meta = {
    id: 'post_apoc_watchtower',
    name: 'Post-Apocalyptic Watchtower',
    pack: 'post_apocalyptic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'defensive_fortification'],
    sceneTags: ['building', 'watchtower', 'post_apocalyptic', 'scrap', 'fortification', 'outpost', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_ochre', options: ['rust_ochre', 'toxic_salvage', 'desert_scrap'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 6.2, min: 4.8, max: 7.6, step: 0.7 },
        footprintWidth: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.4 },
        hasRadarAndSearchlight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rust Ochre Outpost',
            values: { colorway: 'rust_ochre', accentColor: '', towerHeight: 6.2, footprintWidth: 3.2, hasRadarAndSearchlight: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Scrap Post',
            values: { colorway: 'desert_scrap', accentColor: '', towerHeight: 4.8, footprintWidth: 2.8, hasRadarAndSearchlight: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Citadel Spire',
            values: { colorway: 'rust_ochre', accentColor: '#FF9E2C', towerHeight: 7.6, footprintWidth: 3.6, hasRadarAndSearchlight: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Beacon Watch',
            values: { colorway: 'toxic_salvage', accentColor: '#00E5FF', towerHeight: 6.9, footprintWidth: 3.2, hasRadarAndSearchlight: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Bare Lookout',
            values: { colorway: 'desert_scrap', accentColor: '#FF9E2C', towerHeight: 5.5, footprintWidth: 3.6, hasRadarAndSearchlight: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['scrap_barricade_gate', 'wasteland_water_collector', 'raider_buggy_truck', 'rust_salvage_shelter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, registerJoint, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_ochre', 'toxic_salvage', 'desert_scrap'], 'rust_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.8, 7.6, 6.2);
    const footprintWidth = clamp(options.footprintWidth, 2.8, 3.6, 3.2);
    const hasRadarAndSearchlight = options.hasRadarAndSearchlight !== undefined ? Boolean(options.hasRadarAndSearchlight) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, footprintWidth, hasRadarAndSearchlight, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        rust_ochre: { corrugated: '#8C4E32', paint: '#C98A3E', concrete: '#7A7E82', wood: '#7D5636', steel: '#3A414A', tarp: '#A84232', sandbag: '#B59E7A', glow: '#FF9E2C' },
        toxic_salvage: { corrugated: '#56645C', paint: '#8D9E4A', concrete: '#6A7175', wood: '#664B34', steel: '#333A42', tarp: '#3D7A68', sandbag: '#9C947C', glow: '#00E5FF' },
        desert_scrap: { corrugated: '#9E6E48', paint: '#D4A24C', concrete: '#9E9382', wood: '#8C623E', steel: '#45484D', tarp: '#B85A3A', sandbag: '#CBB28A', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.rust_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const shaftH = (towerHeight - 2.95) * S;
    const deckY = plinthH + shaftH;
    const cabinH = 1.65 * S;
    const deckW = (footprintWidth + 0.52) * S;
    const deckD = (footprintWidth + 0.42) * S;
    const cabinW = (footprintWidth - 0.56) * S;
    const cabinD = (footprintWidth - 0.62) * S;
    const roofW = deckW + 0.48 * S;
    const roofD = deckD + 0.44 * S;
    const pitchH = 1.02 * S;
    const roofThick = 0.14 * S;
    const roofSag = Math.max(0.08, roleProfile.roofSag || 0.10) * S;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.25) * S,
        plinthH,
        plinthD: (footprintWidth + 1.25) * S,
        baseLegHalfX: footprintWidth * 0.46 * S,
        baseLegHalfZ: footprintWidth * 0.46 * S,
        topLegHalfX: footprintWidth * 0.36 * S,
        topLegHalfZ: footprintWidth * 0.36 * S,
        shaftH,
        midPlatformY: plinthH + shaftH * 0.48,
        deckY,
        deckW,
        deckD,
        deckThick: 0.22 * S,
        parapetH: 0.66 * S,
        cabinW,
        cabinH,
        cabinD,
        roofBaseY: deckY + 0.22 * S + cabinH - 0.06 * S,
        roofW,
        roofD,
        pitchH,
        roofThick,
        roofSag,
        rLeg: 0.115 * S,
        rBrace: 0.048 * S,
        rRail: 0.036 * S,
        rDrum: 0.24 * S,
        rDish: 0.46 * S
    });

    const matConcrete = makeMat('mat_wt_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matWood = makeMat('mat_wt_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matCorrugated = makeMat('mat_wt_corrugated', 'primary_surface', {
        color: pal.corrugated, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.52, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matPaint = makeMat('mat_wt_paint', 'secondary_trim', {
        color: pal.paint, roughness: 0.48, metalness: 0.24, hdrMetalness: 0.42, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_wt_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matTarp = makeMat('mat_wt_tarp', 'cloth_accent', {
        color: pal.tarp, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matSandbag = makeMat('mat_wt_sandbag', 'stone_mineral', {
        color: pal.sandbag, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_wt_glass', 'glass_clear', {
        color: '#9AD4E8', roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.55, depthWrite: false
    });
    const matGlow = makeMat('mat_wt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wt_corrugated) matByName.mat_wt_corrugated.color.set(p.corrugated);
        if (matByName.mat_wt_paint) matByName.mat_wt_paint.color.set(p.paint);
        if (matByName.mat_wt_concrete) matByName.mat_wt_concrete.color.set(p.concrete);
        if (matByName.mat_wt_wood) matByName.mat_wt_wood.color.set(p.wood);
        if (matByName.mat_wt_tarp) matByName.mat_wt_tarp.color.set(p.tarp);
        if (matByName.mat_wt_sandbag) matByName.mat_wt_sandbag.color.set(p.sandbag);
        if (matByName.mat_wt_glow) {
            matByName.mat_wt_glow.color.set(g);
            setDayEmissive(matByName.mat_wt_glow, g, 0.22);
            setNightEmissive(matByName.mat_wt_glow, g, 1.45);
        }
    });

    // ---- 1. Plinth, Concrete Footings & Base Bunker Core ----
    const plinth = markNamedPart(makeMesh('watchtower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.38), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const bunkerPadH = 0.14 * S;
    const bunkerPad = makeMesh('watchtower_bunker_pad', makeRoundedBox(L.baseLegHalfX * 2.18, bunkerPadH, L.baseLegHalfZ * 2.18, 0.05 * S, 2, 2.45), matConcrete);
    bunkerPad.position.set(0, L.plinthH + bunkerPadH * 0.5 - 0.015 * S, 0);
    animGroup.add(bunkerPad);

    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.42 * S, 0.56 * S, 0.05 * S, 2, 2.4, 0.80));
    const pierCorners = [
        [-1, 1, 'fl'], [1, 1, 'fr'], [-1, -1, 'bl'], [1, -1, 'br']
    ];
    for (const [sx, sz, tag] of pierCorners) {
        const ft = makeMesh(`leg_footing_${tag}`, footingGeo, matConcrete);
        ft.position.set(sx * L.baseLegHalfX, L.plinthH + 0.19 * S, sz * L.baseLegHalfZ);
        animGroup.add(ft);
    }
    footingGeo.dispose();

    const coreW = L.baseLegHalfX * 1.18;
    const coreD = L.baseLegHalfZ * 1.18;
    const coreH = Math.min(1.52 * S, L.shaftH * 0.44);
    const bunkerCore = markNamedPart(makeMesh('bunker_storage_core', makeRoundedBox(coreW, coreH, coreD, 0.06 * S, 2, 2.42, 0.94), matConcrete));
    bunkerCore.position.set(0, L.plinthH + bunkerPadH + coreH * 0.5 - 0.03 * S, 0);
    animGroup.add(bunkerCore);

    const bunkerCap = makeMesh('bunker_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(coreW + 0.14 * S, 0.12 * S, coreD + 0.14 * S, 0.03 * S, 2, 2.5)), matSteel);
    bunkerCap.position.set(0, L.plinthH + bunkerPadH + coreH + 0.02 * S, 0);
    animGroup.add(bunkerCap);

    const hatchPanel = markNamedPart(makeMesh('bunker_blast_hatch', makeRecessedPanel(0.86 * S, 1.06 * S, 0.18 * S, 0.09 * S, 0.09 * S, 0.02 * S), matSteel));
    mountOnBounds(hatchPanel, bunkerCore, '+z', 0.02 * S, [0, -0.06 * S, 0], animGroup);

    const hazardDecalMat = makeCanvasDecal('mat_wt_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#363C44';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D99B26';
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 28, 0);
            ctx2d.lineTo(i - h + 28, h);
            ctx2d.lineTo(i - h, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#24292E';
        ctx2d.fillRect(w * 0.12, h * 0.24, w * 0.76, h * 0.52);
        ctx2d.strokeStyle = '#E5B03B';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(w * 0.14, h * 0.26, w * 0.72, h * 0.48);
        ctx2d.fillStyle = '#F2C94C';
        ctx2d.font = 'bold 72px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SEC-07', w * 0.5, h * 0.46, w * 0.64);
        ctx2d.fillStyle = '#E0E4E8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('WATCHTOWER', w * 0.5, h * 0.64, w * 0.64);
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.22 });
    mountSurfaceDecal('bunker_hatch_stencil', hatchPanel, hazardDecalMat, [0.58 * S, 0.70 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup });

    const stepSlab = makeMesh('front_entry_step', makeRoundedBox(1.12 * S, 0.13 * S, 0.48 * S, 0.03 * S, 2, 2.4), matConcrete);
    stepSlab.position.set(0, L.plinthH + 0.055 * S, Math.min(L.plinthD * 0.5 - 0.30 * S, L.baseLegHalfZ * 1.12 + 0.24 * S));
    animGroup.add(stepSlab);

    // Clamped Sandbag Defenses & Salvage Fuel Drum on Plinth
    const bagGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.55, scaleY: 0.62, scaleZ: 0.88, seed: 17 });
    const bagMaxX = L.plinthW * 0.5 - 0.34 * S;
    const bagMaxZ = L.plinthD * 0.5 - 0.28 * S;
    const sandbagCoords = [
        [-0.95 * S, bagMaxZ, 0.10, 0], [-0.52 * S, bagMaxZ - 0.06 * S, -0.08, 0],
        [-0.74 * S, bagMaxZ - 0.03 * S, 0.04, 0.16 * S],
        [0.95 * S, bagMaxZ, -0.14, 0], [1.34 * S, bagMaxZ - 0.10 * S, -0.35, 0],
        [1.14 * S, bagMaxZ - 0.05 * S, -0.22, 0.16 * S],
        [-bagMaxX + 0.12 * S, -0.55 * S, Math.PI * 0.5 + 0.08, 0],
        [-bagMaxX + 0.12 * S, -0.05 * S, Math.PI * 0.5 - 0.06, 0]
    ];
    sandbagCoords.forEach(([bx, bz, bry, byOff], idx) => {
        const cx = clamp(bx, -bagMaxX, bagMaxX, 0);
        const cz = clamp(bz, -bagMaxZ, bagMaxZ, 0);
        const bag = makeMesh(`sandbag_${idx + 1}`, bagGeo, matSandbag);
        bag.position.set(cx, L.plinthH + 0.09 * S + byOff, cz);
        bag.rotation.set((rand() - 0.5) * 0.06, bry, (rand() - 0.5) * 0.06);
        animGroup.add(bag);
    });
    bagGeo.dispose();

    const drumProfile = [
        [0, 0], [L.rDrum * 0.96, 0], [L.rDrum, 0.05 * S], [L.rDrum, 0.22 * S],
        [L.rDrum * 1.07, 0.25 * S], [L.rDrum, 0.28 * S], [L.rDrum, 0.50 * S],
        [L.rDrum * 1.07, 0.53 * S], [L.rDrum, 0.56 * S], [L.rDrum, 0.74 * S],
        [L.rDrum * 0.94, 0.78 * S], [0, 0.78 * S]
    ];
    const drumGeo = makeLatheProfile(drumProfile, 14);
    const drumX = clamp(L.baseLegHalfX + 0.34 * S, -L.plinthW * 0.5 + L.rDrum + 0.08 * S, L.plinthW * 0.5 - L.rDrum - 0.08 * S, 0);
    const drumZ = clamp(-L.baseLegHalfZ * 0.42, -L.plinthD * 0.5 + L.rDrum + 0.08 * S, L.plinthD * 0.5 - L.rDrum - 0.08 * S, 0);
    const drum = makeMesh('salvage_fuel_drum', drumGeo, matPaint);
    drum.position.set(drumX, L.plinthH - 0.015 * S, drumZ);
    animGroup.add(drum);
    drumGeo.dispose();

    // ---- 2. Tapered Steel Scaffolding Frame, X-Bracing & Ladder ----
    const legTopY = L.deckY + 0.06 * S;
    const legBotY = L.plinthH + 0.24 * S;
    const getLegPt = (sx, sz, t) => [
        sx * (L.baseLegHalfX + (L.topLegHalfX - L.baseLegHalfX) * t),
        legBotY + (legTopY - legBotY) * t,
        sz * (L.baseLegHalfZ + (L.topLegHalfZ - L.baseLegHalfZ) * t)
    ];

    for (const [sx, sz, tag] of pierCorners) {
        makeStrutBetween(`tower_leg_${tag}`, getLegPt(sx, sz, 0), getLegPt(sx, sz, 1), [L.rLeg, L.rLeg * 0.88], matSteel, { parent: animGroup, embed: 0.06 * S });
    }

    // Mid-height catwalk landing
    const midT = 0.48;
    const midHalfX = L.baseLegHalfX + (L.topLegHalfX - L.baseLegHalfX) * midT;
    const midHalfZ = L.baseLegHalfZ + (L.topLegHalfZ - L.baseLegHalfZ) * midT;
    const midFrame = markNamedPart(makeMesh('mid_catwalk_frame', bakeConvexEdgeHighlight(makeRoundedBox(midHalfX * 2.18, 0.14 * S, midHalfZ * 2.18, 0.03 * S, 2, 2.5)), matSteel));
    midFrame.position.set(0, L.midPlatformY, 0);
    animGroup.add(midFrame);

    const midPlankGeo = makeRoundedBox(midHalfX * 1.94, 0.05 * S, 0.28 * S, 0.014 * S, 1, 2.5);
    for (let i = -2; i <= 2; i++) {
        const pl = makeMesh(`mid_plank_${i + 3}`, midPlankGeo, matWood);
        pl.position.set(0, L.midPlatformY + 0.095 * S, i * (midHalfZ * 0.38));
        pl.rotation.y = (rand() - 0.5) * 0.03;
        animGroup.add(pl);
    }
    midPlankGeo.dispose();

    // Cross X-bracing on all 4 faces (lower & upper bays, offset to prevent coplanar crossing)
    const facePairs = [
        [[-1, 1], [1, 1], 'front', [0, 0, 1]],
        [[-1, -1], [1, -1], 'back', [0, 0, -1]],
        [[1, -1], [1, 1], 'right', [1, 0, 0]],
        [[-1, -1], [-1, 1], 'left', [-1, 0, 0]]
    ];
    for (const [cA, cB, fTag, nrm] of facePairs) {
        const bays = [[0.06, 0.46, 'lo'], [0.52, 0.94, 'hi']];
        for (const [t0, t1, bTag] of bays) {
            if (fTag === 'front' && bTag === 'lo') continue;
            const pA0 = getLegPt(cA[0], cA[1], t0);
            const pB1 = getLegPt(cB[0], cB[1], t1);
            const pB0 = getLegPt(cB[0], cB[1], t0);
            const pA1 = getLegPt(cA[0], cA[1], t1);
            const off = 0.022 * S;
            makeStrutBetween(`brace_${fTag}_${bTag}_a`, [pA0[0] + nrm[0] * off, pA0[1], pA0[2] + nrm[2] * off], [pB1[0] + nrm[0] * off, pB1[1], pB1[2] + nrm[2] * off], L.rBrace, matSteel, { parent: animGroup, embed: 0.04 * S });
            makeStrutBetween(`brace_${fTag}_${bTag}_b`, [pB0[0] - nrm[0] * off, pB0[1], pB0[2] - nrm[2] * off], [pA1[0] - nrm[0] * off, pA1[1], pA1[2] - nrm[2] * off], L.rBrace, matSteel, { parent: animGroup, embed: 0.04 * S });
        }
    }

    // Climbable Front-Right Salvage Ladder
    const ladX = L.topLegHalfX * 0.56;
    const ladBotZ = L.baseLegHalfZ * 0.96 + 0.16 * S;
    const ladTopZ = L.deckD * 0.5 - 0.04 * S;
    const ladBotY = L.plinthH + 0.02 * S;
    const ladTopY = L.deckY + 0.24 * S;
    for (const sgn of [-1, 1]) {
        const rx = ladX + sgn * 0.22 * S;
        makeStrutBetween(`ladder_rail_${sgn > 0 ? 'r' : 'l'}`, [rx, ladBotY, ladBotZ], [rx, ladTopY, ladTopZ], L.rRail, matSteel, { parent: animGroup, embed: 0.03 * S });
    }
    const rungCount = Math.max(7, Math.round(L.shaftH / (0.42 * S)));
    for (let r = 1; r <= rungCount; r++) {
        const u = r / (rungCount + 1);
        const ry = ladBotY + (ladTopY - ladBotY) * u;
        const rz = ladBotZ + (ladTopZ - ladBotZ) * u;
        makeStrutBetween(`ladder_rung_${r}`, [ladX - 0.22 * S, ry, rz], [ladX + 0.22 * S, ry, rz], 0.024 * S, matWood, { parent: animGroup, embed: 0.02 * S });
    }

    // ---- 3. Cantilevered Lookout Deck, Knee Braces & Parapet ----
    const deckSlab = markNamedPart(makeMesh('watchtower_deck_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckD, 0.045 * S, 2, 2.45)), matWood));
    deckSlab.position.set(0, L.deckY + L.deckThick * 0.5, 0);
    animGroup.add(deckSlab);

    const deckRim = makeMesh('watchtower_deck_rim', makeRoundedBox(L.deckW + 0.08 * S, 0.12 * S, L.deckD + 0.08 * S, 0.03 * S, 2, 2.5), matSteel);
    deckRim.position.set(0, L.deckY + 0.07 * S, 0);
    animGroup.add(deckRim);

    for (const [sx, sz, tag] of pierCorners) {
        const pLeg = getLegPt(sx, sz, 0.80);
        const pOut = [sx * (L.deckW * 0.46), L.deckY + 0.04 * S, sz * (L.deckD * 0.46)];
        makeStrutBetween(`deck_knee_brace_${tag}`, pLeg, pOut, 0.058 * S, matSteel, { parent: animGroup, embed: 0.04 * S });
    }

    // Parapet Corner Posts & Full-Height Roof Support Columns
    const deckTopY = L.deckY + L.deckThick;
    const eaveH = L.roofBaseY - deckTopY + 0.08 * S;
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, eaveH, 0.14 * S, 0.025 * S, 1, 2.5));
    for (const [sx, sz, tag] of pierCorners) {
        const col = makeMesh(`deck_corner_post_${tag}`, colGeo, matSteel);
        col.position.set(sx * (L.deckW * 0.46), deckTopY + eaveH * 0.5 - 0.02 * S, sz * (L.deckD * 0.46));
        animGroup.add(col);
    }
    colGeo.dispose();

    // Scrap-Plate Parapet Shields (leaving ladder gap on front-right)
    const paraY = deckTopY + L.parapetH * 0.5 - 0.02 * S;
    const frontLeftPara = makeMesh('parapet_front_l', makeRoundedBox(L.deckW * 0.54, L.parapetH, 0.09 * S, 0.024 * S, 2, 2.45), matPaint);
    frontLeftPara.position.set(-L.deckW * 0.18, paraY, L.deckD * 0.46);
    frontLeftPara.rotation.z = 0.02;
    const backPara = makeMesh('parapet_back', makeRoundedBox(L.deckW * 0.86, L.parapetH, 0.09 * S, 0.024 * S, 2, 2.45), matCorrugated);
    backPara.position.set(0, paraY, -L.deckD * 0.46);
    const leftPara = makeMesh('parapet_left', makeRoundedBox(0.09 * S, L.parapetH, L.deckD * 0.86, 0.024 * S, 2, 2.45), matCorrugated);
    leftPara.position.set(-L.deckW * 0.46, paraY, 0);
    const rightPara = makeMesh('parapet_right', makeRoundedBox(0.09 * S, L.parapetH, L.deckD * 0.86, 0.024 * S, 2, 2.45), matPaint);
    rightPara.position.set(L.deckW * 0.46, paraY, 0);
    rightPara.rotation.x = -0.02;
    animGroup.add(frontLeftPara, backPara, leftPara, rightPara);

    // Top Parapet Handrails
    makeStrutBetween('parapet_rail_fl', [-L.deckW * 0.46, deckTopY + L.parapetH + 0.04 * S, L.deckD * 0.46], [L.deckW * 0.12, deckTopY + L.parapetH + 0.04 * S, L.deckD * 0.46], 0.032 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('parapet_rail_b', [-L.deckW * 0.46, deckTopY + L.parapetH + 0.04 * S, -L.deckD * 0.46], [L.deckW * 0.46, deckTopY + L.parapetH + 0.04 * S, -L.deckD * 0.46], 0.032 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('parapet_rail_l', [-L.deckW * 0.46, deckTopY + L.parapetH + 0.04 * S, -L.deckD * 0.46], [-L.deckW * 0.46, deckTopY + L.parapetH + 0.04 * S, L.deckD * 0.46], 0.032 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('parapet_rail_r', [L.deckW * 0.46, deckTopY + L.parapetH + 0.04 * S, -L.deckD * 0.46], [L.deckW * 0.46, deckTopY + L.parapetH + 0.04 * S, L.deckD * 0.46], 0.032 * S, matSteel, { parent: animGroup, embed: 0.02 * S });

    // ---- 4. Tapered Lookout Cabin, Recessed Slits & Back Detail ----
    const cabinMesh = markNamedPart(makeMesh('watchtower_cabin', makeRoundedBox(L.cabinW, L.cabinH, L.cabinD, 0.06 * S, 2, 2.42, 0.93), matCorrugated));
    cabinMesh.position.set(0, deckTopY + L.cabinH * 0.5 - 0.02 * S, 0);
    animGroup.add(cabinMesh);

    const winY = deckTopY + L.cabinH * 0.62;
    const cabinTaperAtWin = 1 - 0.07 * ((winY - deckTopY) / L.cabinH);
    const winW = Math.min(1.22 * S, L.cabinW * 0.56);
    const winH = 0.44 * S;
    const slitFrameGeo = makeRecessedPanel(winW, winH, 0.16 * S, 0.06 * S, 0.09 * S, 0.015 * S);
    const slitGlowGeo = makeRoundedBox(winW - 0.14 * S, winH - 0.14 * S, 0.04 * S, 0.008 * S, 1, 2.6);
    const shutterGeo = makeRoundedBox(winW + 0.10 * S, 0.06 * S, 0.30 * S, 0.015 * S, 1, 2.5);

    const winSides = [
        ['f', 0, L.cabinD * 0.5 * cabinTaperAtWin + 0.03 * S, 0],
        ['b', 0, -(L.cabinD * 0.5 * cabinTaperAtWin + 0.03 * S), Math.PI],
        ['l', -(L.cabinW * 0.5 * cabinTaperAtWin + 0.03 * S), 0, -Math.PI * 0.5],
        ['r', L.cabinW * 0.5 * cabinTaperAtWin + 0.03 * S, 0, Math.PI * 0.5]
    ];
    for (const [wTag, wx, wz, ry] of winSides) {
        const wf = makeMesh(`cabin_win_frame_${wTag}`, slitFrameGeo, matSteel);
        wf.position.set(wx, winY, wz);
        wf.rotation.y = ry;
        const wg = makeMesh(`cabin_win_glow_${wTag}`, slitGlowGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.015 * S, winY, wz + Math.cos(ry) * 0.015 * S);
        wg.rotation.y = ry;
        const ws = makeMesh(`cabin_shutter_${wTag}`, shutterGeo, matPaint);
        ws.position.set(wx + Math.sin(ry) * 0.12 * S, winY + winH * 0.56, wz + Math.cos(ry) * 0.12 * S);
        ws.rotation.set(0, ry, 0);
        ws.rotateX(0.32);
        animGroup.add(wf, wg, ws);
    }
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();
    shutterGeo.dispose();

    // Rear (-Z) Exhaust Louver & Pipes for 4-View Back-3/4 Polish
    const rearVent = makeMesh('cabin_rear_vent', makeRecessedPanel(0.76 * S, 0.42 * S, 0.16 * S, 0.06 * S, 0.08 * S, 0.015 * S, { upAxis: '-z' }), matSteel);
    rearVent.position.set(0, deckTopY + 0.40 * S, -(L.cabinD * 0.5 + 0.04 * S));
    animGroup.add(rearVent);

    const exhaustPipeGeo = makeTaperedTube([
        [-L.cabinW * 0.34, deckTopY + 0.45 * S, -(L.cabinD * 0.48)],
        [-L.cabinW * 0.34, deckTopY + 0.45 * S, -(L.cabinD * 0.5 + 0.24 * S)],
        [-L.cabinW * 0.34, L.roofBaseY + 0.65 * S, -(L.cabinD * 0.5 + 0.24 * S)],
        [-L.cabinW * 0.34, L.roofBaseY + 0.85 * S, -(L.cabinD * 0.5 + 0.34 * S)]
    ], [0.065 * S, 0.06 * S, 0.055 * S, 0.07 * S], 16, 10);
    const exhaustPipe = makeMesh('cabin_exhaust_stack', exhaustPipeGeo, matSteel);
    animGroup.add(exhaustPipe);

    // ---- 5. Flared Corrugated Roof, Gables & Top-Down Patch Plates ----
    const roofMesh = markNamedPart(makeMesh('watchtower_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matCorrugated));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('watchtower_ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.16 * S, 0.22 * S, 0.035 * S, 2, 2.5)), matSteel);
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.04 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.cabinD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.cabinW * 0.44, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gb = makeMesh(`watchtower_gable_${sgn > 0 ? 'r' : 'l'}`, gableGeo, matCorrugated);
        gb.position.set(sgn * (L.cabinW * 0.42), L.roofBaseY, 0);
        animGroup.add(gb);
    }
    gableGeo.dispose();

    // Overlapping Corrugated Salvage Patch Plates on Roof Slopes
    const roofSlopeAng = Math.atan2(L.pitchH, L.roofD * 0.5);
    const patch1 = makeMesh('roof_patch_front', makeRoundedBox(1.18 * S, 0.05 * S, 0.86 * S, 0.015 * S, 1, 2.4), matPaint);
    const p1z = L.roofD * 0.22;
    const p1y = L.roofBaseY + evalFlaredRoofY(0.45 * S, p1z, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.06 * S;
    patch1.position.set(0.45 * S, p1y, p1z);
    patch1.rotation.set(roofSlopeAng * 0.88, 0.05, 0);
    const patch2 = makeMesh('roof_patch_back', makeRoundedBox(1.06 * S, 0.05 * S, 0.78 * S, 0.015 * S, 1, 2.4), matSteel);
    const p2z = -L.roofD * 0.24;
    const p2y = L.roofBaseY + evalFlaredRoofY(-0.55 * S, p2z, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.06 * S;
    patch2.position.set(-0.55 * S, p2y, p2z);
    patch2.rotation.set(-roofSlopeAng * 0.88, -0.06, 0);
    animGroup.add(patch1, patch2);

    // Skinned Weathered Signal Flag on Right Roof Eave
    const flagPoleBase = [L.roofW * 0.44, L.roofBaseY + 0.10 * S, L.roofD * 0.28];
    const flagPoleTip = [L.roofW * 0.44 + 0.14 * S, L.roofBaseY + 1.28 * S, L.roofD * 0.28];
    makeStrutBetween('signal_flag_pole', flagPoleBase, flagPoleTip, 0.028 * S, matSteel, { parent: animGroup, embed: 0.05 * S });
    const flagGeo = makeSubdividedSheet(0.82 * S, 0.44 * S, 0.018 * S, { segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.06 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false });
    flagGeo.translate(0.02 * S, -0.22 * S, 0);
    const flagAnchor = mountPivotAtLocal('flag_root_pivot', animGroup, [flagPoleTip[0], flagPoleTip[1] - 0.12 * S, flagPoleTip[2]], {
        role: 'cloth_banner', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-35, 35] }
    });
    const flagSkin = bindAutoSkinByAxis('outpost_flag_cloth', flagGeo, matTarp, {
        boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagAnchor, shadow: true
    });
    if (flagSkin && flagSkin.mesh) flagSkin.mesh.receiveShadow = false;

    // ---- 6. Asymmetric Hero Accents (Radar Mast, Searchlight, Hanging Sign & Generator) ----
    if (hasRadarAndSearchlight) {
        // Roof Radar Dish Mast (Left-Rear Asymmetric Focal Point)
        const mastX = -L.roofW * 0.24;
        const mastZ = -L.roofD * 0.14;
        const mastBotY = L.roofBaseY + evalFlaredRoofY(mastX, mastZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') - 0.10 * S;
        const mastTopY = L.roofBaseY + L.pitchH + 1.55 * S;
        makeStrutBetween('radar_mast_pole', [mastX, mastBotY, mastZ], [mastX, mastTopY, mastZ], [0.068 * S, 0.048 * S], matSteel, { parent: animGroup, embed: 0.06 * S });
        makeStrutBetween('radar_mast_strut_1', [mastX + 0.42 * S, mastBotY + 0.05 * S, mastZ + 0.22 * S], [mastX, mastBotY + 0.95 * S, mastZ], 0.026 * S, matSteel, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('radar_mast_strut_2', [mastX - 0.36 * S, mastBotY + 0.05 * S, mastZ - 0.28 * S], [mastX, mastBotY + 0.95 * S, mastZ], 0.026 * S, matSteel, { parent: animGroup, embed: 0.04 * S });

        const dishProfile = [
            [0, -0.06 * S], [0.14 * S, -0.06 * S], [0.16 * S, 0.0],
            [L.rDish * 0.55, 0.05 * S], [L.rDish, 0.18 * S], [L.rDish * 0.96, 0.21 * S],
            [L.rDish * 0.50, 0.09 * S], [0, 0.04 * S]
        ];
        const dishGeo = makeLatheProfile(dishProfile, 16);
        const dishMesh = markNamedPart(makeMesh('radar_dish_bowl', dishGeo, matPaint));
        dishMesh.position.set(mastX + 0.08 * S, mastTopY - 0.42 * S, mastZ + 0.14 * S);
        dishMesh.rotation.set(0.95, 0.35, -0.22);
        animGroup.add(dishMesh);
        dishGeo.dispose();

        const feedHorn = makeMesh('radar_feed_horn', makeRoundedBox(0.09 * S, 0.09 * S, 0.28 * S, 0.02 * S, 1, 2.5), matSteel);
        feedHorn.position.set(mastX + 0.16 * S, mastTopY - 0.32 * S, mastZ + 0.36 * S);
        feedHorn.rotation.set(-0.55, 0.35, 0);
        animGroup.add(feedHorn);

        const beaconBase = makeMesh('beacon_collar', makeRoundedBox(0.18 * S, 0.10 * S, 0.18 * S, 0.025 * S, 1, 2.5), matSteel);
        beaconBase.position.set(mastX, mastTopY + 0.02 * S, mastZ);
        const beaconCore = markNamedPart(makeMesh('beacon_core', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matGlow, false));
        beaconCore.position.set(mastX, mastTopY + 0.14 * S, mastZ);
        animGroup.add(beaconBase, beaconCore);

        // Front-Left Articulated Searchlight on Parapet Corner
        const slPivot = mountPivotAtLocal('searchlight_pivot', animGroup, [-L.deckW * 0.46, deckTopY + L.parapetH + 0.18 * S, L.deckD * 0.46], {
            role: 'searchlight_aim', kind: 'rigid_pivot', order: 'YXZ', axes: ['y', 'x'],
            limitsDeg: { y: [-75, 75], x: [-30, 35] }
        });
        const slYoke = makeMesh('searchlight_yoke', makeRoundedBox(0.32 * S, 0.22 * S, 0.10 * S, 0.02 * S, 1, 2.5), matSteel);
        slYoke.position.set(0, 0.06 * S, 0);
        const slBodyProfile = [
            [0, -0.22 * S], [0.10 * S, -0.22 * S], [0.16 * S, -0.14 * S],
            [0.21 * S, 0.08 * S], [0.23 * S, 0.16 * S], [0.19 * S, 0.16 * S],
            [0.16 * S, 0.08 * S], [0, 0.06 * S]
        ];
        const slBodyGeo = makeLatheProfile(slBodyProfile, 14);
        slBodyGeo.rotateX(Math.PI * 0.5);
        const slBody = markNamedPart(makeMesh('searchlight_housing', slBodyGeo, matSteel));
        slBody.position.set(0, 0.18 * S, 0.04 * S);
        const slCore = makeMesh('searchlight_bulb', makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleZ: 0.4 }), matGlow, false);
        slCore.position.set(0, 0.18 * S, 0.14 * S);
        const slLens = makeMesh('searchlight_lens', makeRoundedBox(0.34 * S, 0.34 * S, 0.04 * S, 0.08 * S, 2, 2.5), matGlass, false);
        slLens.position.set(0, 0.18 * S, 0.21 * S);
        slPivot.add(slYoke, slBody, slCore, slLens);
        slBodyGeo.dispose();

        // Hanging Outpost Signboard on Front-Right Deck Overhang (Bridged via Twin Iron Chains)
        const signX = L.deckW * 0.46;
        const signArmY = deckTopY + L.parapetH + 0.88 * S;
        const signCenterZ = L.deckD * 0.46 + 0.48 * S;
        makeStrutBetween('outpost_sign_bracket', [signX, signArmY, L.deckD * 0.44], [signX, signArmY, signCenterZ + 0.38 * S], 0.03 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('outpost_sign_brace', [signX, signArmY - 0.38 * S, L.deckD * 0.46], [signX, signArmY, signCenterZ], 0.022 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('outpost_sign_board', makeRoundedBox(0.08 * S, 0.42 * S, 0.68 * S, 0.02 * S, 2, 2.45), matWood));
        signBoard.position.set(signX, signArmY - 0.42 * S, signCenterZ);
        animGroup.add(signBoard);
        for (const dz of [-0.20 * S, 0.20 * S]) {
            makeStrutBetween(`outpost_sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, signArmY, signCenterZ + dz], [signX, signArmY - 0.22 * S, signCenterZ + dz], 0.014 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
        }
        const signDecalMat = makeCanvasDecal('mat_wt_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#4A321F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#F2C94C';
            ctx2d.font = 'bold 84px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('OUTPOST', w * 0.5, h * 0.38, w * 0.78);
            ctx2d.fillStyle = '#E85D3F';
            ctx2d.font = 'bold 96px sans-serif';
            ctx2d.fillText('07', w * 0.5, h * 0.70, w * 0.60);
        }, { width: 512, height: 320, roughness: 0.52, metalness: 0.10 });
        mountSurfaceDecal('outpost_sign_face_r', signBoard, signDecalMat, [0.58 * S, 0.34 * S], { face: '+x', surfaceOffset: 0.006 * S, parent: animGroup });
        mountSurfaceDecal('outpost_sign_face_l', signBoard, signDecalMat, [0.58 * S, 0.34 * S], { face: '-x', surfaceOffset: 0.006 * S, parent: animGroup });

        // Clamped Salvage Generator Box on Left Plinth
        const genW = 0.74 * S;
        const genH = 0.64 * S;
        const genD = 0.92 * S;
        const genX = clamp(-(L.baseLegHalfX + 0.18 * S), -L.plinthW * 0.5 + genW * 0.5 + 0.08 * S, L.plinthW * 0.5 - genW * 0.5 - 0.08 * S, 0);
        const genZ = clamp(0.18 * S, -L.plinthD * 0.5 + genD * 0.5 + 0.08 * S, L.plinthD * 0.5 - genD * 0.5 - 0.08 * S, 0);
        const genBox = markNamedPart(makeMesh('salvage_generator', makeRoundedBox(genW, genH, genD, 0.045 * S, 2, 2.45), matPaint));
        genBox.position.set(genX, L.plinthH + genH * 0.5 - 0.015 * S, genZ);
        animGroup.add(genBox);
        const genConduit = makeMesh('generator_power_conduit', makeTaperedTube([
            [genX + genW * 0.35, L.plinthH + genH - 0.04 * S, genZ],
            [-L.baseLegHalfX * 0.85, L.plinthH + genH + 0.35 * S, genZ],
            [-L.topLegHalfX * 0.85, L.deckY + 0.08 * S, genZ * 0.5]
        ], 0.032 * S, 14, 8), matSteel);
        animGroup.add(genConduit);
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.12 * S, Math.min(L.plinthD * 0.5 - 0.15 * S, L.baseLegHalfZ * 1.12 + 0.36 * S)], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('mount_point_1', animGroup, [L.deckW * 0.28, deckTopY + L.parapetH + 0.08 * S, L.deckD * 0.46], [0, 0, 0], {
        accepts: ['weapon_ranged', 'prop_small']
    });
    addSocket('vfx_emitter', animGroup, [-L.cabinW * 0.34, L.roofBaseY + 0.88 * S, -(L.cabinD * 0.5 + 0.34 * S)], [0, Math.PI, 0], {
        accepts: ['vfx_status', 'vfx_thruster']
    });

    addAutoCollider([plinth, bunkerPad, bunkerCore], { name: 'col_wt_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([midFrame, deckSlab], { name: 'col_wt_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([cabinMesh, frontLeftPara, backPara, leftPara, rightPara], { name: 'col_wt_cabin', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_wt_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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
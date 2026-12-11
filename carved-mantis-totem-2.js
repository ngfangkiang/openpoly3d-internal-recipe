// Asset: carved_mantis_totem | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi praying mantis tribal totem on a stepped volcanic plinth with raptorial scythe arms, feather crown, and offering braziers.

export const meta = {
    id: 'carved_mantis_totem',
    name: 'Carved Mantis Totem',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_prop', 'night_emissive', 'equippable_sockets'],
    sceneTags: ['totem', 'mantis', 'tribal', 'carved', 'tropical', 'jungle', 'shrine', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironwood_jade', options: ['ironwood_jade', 'obsidian_amber', 'sunbleached_coral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        totemHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.1, max: 3.2, step: 0.1 },
        hasScytheArms: { type: 'boolean', group: 'structure', default: true },
        hasCrownAndTorches: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironwood Jade Totem', values: { colorway: 'ironwood_jade', accentColor: '', totemHeight: 2.6, hasScytheArms: true, hasCrownAndTorches: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Trail Idol', values: { colorway: 'ironwood_jade', accentColor: '', totemHeight: 2.1, hasScytheArms: false, hasCrownAndTorches: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Monolith', values: { colorway: 'obsidian_amber', accentColor: '', totemHeight: 3.2, hasScytheArms: true, hasCrownAndTorches: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Shrine Totem', values: { colorway: 'ironwood_jade', accentColor: '#2EE6A6', totemHeight: 2.8, hasScytheArms: true, hasCrownAndTorches: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunbleached Scythe Pillar', values: { colorway: 'sunbleached_coral', accentColor: '#FF9E2C', totemHeight: 2.4, hasScytheArms: true, hasCrownAndTorches: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tropical_tiki_brazier', 'jungle_stone_altar', 'carved_beetle_shrine', 'tribal_bamboo_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironwood_jade', 'obsidian_amber', 'sunbleached_coral'], 'ironwood_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const totemHeight = clamp(options.totemHeight, 2.1, 3.2, 2.6);
    const hasScytheArms = options.hasScytheArms !== undefined ? Boolean(options.hasScytheArms) : true;
    const hasCrownAndTorches = options.hasCrownAndTorches !== undefined ? Boolean(options.hasCrownAndTorches) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, totemHeight, hasScytheArms, hasCrownAndTorches, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ironwood_jade: {
            wood: '#7C4D2B', woodDark: '#4D2D18', stone: '#68717A', moss: '#4C9A42',
            carved: '#EAD7B7', rope: '#B8945F', brass: '#D4A24C', glow: '#2EE6A6', plume: '#2D8A68'
        },
        obsidian_amber: {
            wood: '#4A3C38', woodDark: '#2E2524', stone: '#4E545E', moss: '#5C8A3A',
            carved: '#E6CFA8', rope: '#A67C46', brass: '#DC9F3E', glow: '#FF9E2C', plume: '#C94B3B'
        },
        sunbleached_coral: {
            wood: '#A68360', woodDark: '#6E5138', stone: '#8B8982', moss: '#65A652',
            carved: '#FFF4E0', rope: '#C9A875', brass: '#CFA052', glow: '#FF6B5B', plume: '#2F8A9C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ironwood_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinth1H = 0.22 * S;
    const plinth2H = 0.16 * S;
    const plinth2TopY = plinth1H + plinth2H - 0.02 * S;
    const shaftH = (totemHeight - 0.88) * S;
    const headBaseY = plinth2TopY + shaftH - 0.06 * S;
    const headH = 0.56 * S;
    const headTopY = headBaseY + headH;

    const L = strictLayout({
        S,
        smoothness: Math.min(2.6, Math.max(2.25, roleProfile.smoothness || 2.4)),
        plinth1W: 1.56 * S, plinth1H, plinth1D: 1.44 * S,
        plinth2W: 1.12 * S, plinth2H, plinth2D: 1.04 * S,
        plinth2TopY,
        shaftH,
        rShaftBase: 0.36 * S, rShaftWaist: 0.24 * S, rShaftChest: 0.33 * S, rShaftNeck: 0.21 * S,
        headBaseY, headH, headW: 0.72 * S, headD: 0.38 * S, headTopY,
        rEye: 0.115 * S,
        rBowl: 0.16 * S,
        hasScytheArms, hasCrownAndTorches
    });

    const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matWood = makeMat('mat_totem_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'bark', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_totem_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.68, metalness: 0.04, microKind: 'wood'
    });
    const matMoss = makeMat('mat_totem_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.85, metalness: 0.02
    });
    const matCarved = makeMat('mat_totem_carved_inlay', 'secondary_trim', {
        color: pal.carved, roughness: 0.44, metalness: 0.06, microKind: 'horn_bone'
    });
    const matPlume = makeMat('mat_totem_plume', 'cloth_accent', {
        color: pal.plume, roughness: 0.56, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matRope = makeMat('mat_totem_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_totem_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matGlow = makeMat('mat_totem_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const chestDecalMat = makeCanvasDecal('mat_totem_chest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.woodDark, primaryColor: pal.carved, accentColor: glowHex
        });
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.44);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.22, h * 0.44);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = pal.carved;
        for (let k = 0; k < 3; k++) {
            const cy = h * (0.34 + k * 0.16);
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.34, cy);
            ctx2d.lineTo(w * 0.5, cy - h * 0.05);
            ctx2d.lineTo(w * 0.66, cy);
            ctx2d.lineTo(w * 0.5, cy + h * 0.05);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironwood_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
        if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
        if (matByName.mat_totem_wood_dark) matByName.mat_totem_wood_dark.color.set(p.woodDark);
        if (matByName.mat_totem_moss) matByName.mat_totem_moss.color.set(p.moss);
        if (matByName.mat_totem_carved_inlay) matByName.mat_totem_carved_inlay.color.set(p.carved);
        if (matByName.mat_totem_plume) matByName.mat_totem_plume.color.set(p.plume);
        if (matByName.mat_totem_rope) matByName.mat_totem_rope.color.set(p.rope);
        if (matByName.mat_totem_brass) matByName.mat_totem_brass.color.set(p.brass);
        if (matByName.mat_totem_glow) {
            matByName.mat_totem_glow.color.set(g);
            setDayEmissive(matByName.mat_totem_glow, g, 0.22);
            setNightEmissive(matByName.mat_totem_glow, g, 1.55);
        }
    });

    // ---- 1. Stepped Volcanic Stone Plinth & Asymmetric Jungle Moss ----
    const plinth1 = markNamedPart(makeMesh(
        'totem_plinth_base',
        makeRoundedBox(L.plinth1W, L.plinth1H, L.plinth1D, 0.06 * S, 2, L.smoothness, 0.94),
        matStone
    ));
    plinth1.position.set(0, L.plinth1H * 0.5, 0);
    animGroup.add(plinth1);

    const plinth2 = markNamedPart(makeMesh(
        'totem_plinth_dais',
        makeRoundedBox(L.plinth2W, L.plinth2H, L.plinth2D, 0.05 * S, 2, L.smoothness, 0.92),
        matStone
    ));
    plinth2.position.set(0, L.plinth1H - 0.02 * S + L.plinth2H * 0.5, 0);
    animGroup.add(plinth2);

    const stepSlab = makeMesh(
        'totem_front_step',
        bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.11 * S, 0.28 * S, 0.03 * S, 2, 2.5)),
        matStone
    );
    stepSlab.position.set(0, L.plinth1H + 0.035 * S, L.plinth2D * 0.5 + 0.06 * S);
    animGroup.add(stepSlab);

    const cornerBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.16 * S, 0.20 * S, 0.035 * S, 2, 2.5, 0.90));
    for (const [ci, cx, cz] of [
        [1, L.plinth1W * 0.5 - 0.16 * S, L.plinth1D * 0.5 - 0.16 * S],
        [2, -(L.plinth1W * 0.5 - 0.16 * S), L.plinth1D * 0.5 - 0.16 * S],
        [3, L.plinth1W * 0.5 - 0.16 * S, -(L.plinth1D * 0.5 - 0.16 * S)],
        [4, -(L.plinth1W * 0.5 - 0.16 * S), -(L.plinth1D * 0.5 - 0.16 * S)]
    ]) {
        const blk = makeMesh(`plinth_corner_stone_${ci}`, cornerBlockGeo, matStone);
        blk.position.set(cx, L.plinth1H + 0.04 * S, cz);
        blk.rotation.y = (rand() - 0.5) * 0.08;
        animGroup.add(blk);
    }
    cornerBlockGeo.dispose();

    const mossGeo = makeSmoothBlob(0.15 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.15 });
    for (const [mi, mx, my, mz, ms] of [
        [1, 0.42 * S, L.plinth2TopY + 0.03 * S, 0.34 * S, 1.0],
        [2, 0.56 * S, L.plinth1H + 0.05 * S, 0.22 * S, 0.78],
        [3, -0.44 * S, L.plinth2TopY + 0.03 * S, -0.32 * S, 0.92]
    ]) {
        const moss = makeMesh(`plinth_moss_tuft_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, my, mz);
        moss.scale.setScalar(ms);
        moss.rotation.y = rand() * Math.PI * 2;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // ---- 2. Carved Totem Column (Watertight Lathe + Surface-Conformed Bindings) ----
    const shaftProfile = [
        [0, 0],
        [L.rShaftBase * 1.06, 0],
        [L.rShaftBase, L.shaftH * 0.08],
        [L.rShaftBase * 0.88, L.shaftH * 0.20],
        [L.rShaftWaist * 1.06, L.shaftH * 0.32],
        [L.rShaftWaist, L.shaftH * 0.42],
        [L.rShaftWaist * 1.08, L.shaftH * 0.52],
        [L.rShaftChest * 0.96, L.shaftH * 0.64],
        [L.rShaftChest, L.shaftH * 0.78],
        [L.rShaftChest * 0.88, L.shaftH * 0.88],
        [L.rShaftNeck, L.shaftH * 0.94],
        [L.rShaftNeck * 0.92, L.shaftH],
        [0, L.shaftH]
    ];
    const evalShaftR = (yLocal) => {
        const yClamped = Math.max(0, Math.min(L.shaftH, yLocal));
        for (let i = 1; i < shaftProfile.length - 1; i++) {
            const [r0, y0] = shaftProfile[i];
            const [r1, y1] = shaftProfile[i + 1];
            if (yClamped >= y0 && yClamped <= y1) {
                const t = y1 > y0 ? (yClamped - y0) / (y1 - y0) : 0;
                return r0 + (r1 - r0) * t;
            }
        }
        return L.rShaftWaist;
    };

    const columnBaseY = L.plinth2TopY - 0.03 * S;
    const shaftMesh = markNamedPart(makeMesh(
        'totem_carved_column',
        makeLatheProfile(shaftProfile, 20),
        matWood
    ));
    shaftMesh.position.set(0, columnBaseY, 0);
    animGroup.add(shaftMesh);

    const ringSpecs = [
        ['waist_ring', L.shaftH * 0.42, 0.036 * S],
        ['chest_collar_ring', L.shaftH * 0.88, 0.032 * S]
    ];
    for (const [rName, yLoc, rTube] of ringSpecs) {
        const rHost = evalShaftR(yLoc) + rTube * 0.55;
        const ringProfile = [
            [rHost - rTube * 0.9, -rTube * 0.85],
            [rHost + rTube * 0.6, -rTube * 0.72],
            [rHost + rTube * 0.85, 0],
            [rHost + rTube * 0.6, rTube * 0.72],
            [rHost - rTube * 0.9, rTube * 0.85]
        ];
        const ring = makeMesh(`totem_brass_${rName}`, bakeConvexEdgeHighlight(makeLatheProfile(ringProfile, 18)), matBrass);
        ring.position.set(0, columnBaseY + yLoc, 0);
        animGroup.add(ring);
    }

    const wrapRibbonGeo = wrapRibbonOnSurface(
        (yW) => evalShaftR(yW - columnBaseY),
        columnBaseY + L.shaftH * 0.14,
        columnBaseY + L.shaftH * 0.36,
        { turns: 2.25, samples: 40, thickness: 0.018 * S, width: 0.055 * S, embed: 0.008 * S, startDeg: 25, profile: 'strap' }
    );
    const wrapRibbon = makeMesh('totem_rattan_binding', wrapRibbonGeo, matRope);
    animGroup.add(wrapRibbon);

    // Carved Front Thorax Medallion + 512px Tribal Mantis Glyph Decal
    const chestY = columnBaseY + L.shaftH * 0.67;
    const rChestSurf = evalShaftR(L.shaftH * 0.67);
    const shieldPts = [
        [0, 0.24 * S], [0.19 * S, 0.08 * S], [0.15 * S, -0.14 * S],
        [0, -0.26 * S], [-0.15 * S, -0.14 * S], [-0.19 * S, 0.08 * S]
    ];
    const chestPlaque = markNamedPart(makeMesh(
        'totem_chest_plaque',
        bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.075 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.02 * S })),
        matWoodDark
    ));
    chestPlaque.position.set(0, chestY, rChestSurf + 0.012 * S);
    animGroup.add(chestPlaque);

    mountSurfaceDecal('totem_chest_glyph', chestPlaque, chestDecalMat, [0.24 * S, 0.32 * S], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Lower Front Carved Tiki Abdomen Ribbing (3 layered wooden chevrons)
    const ribPts = [[-0.18 * S, 0.03 * S], [0, -0.05 * S], [0.18 * S, 0.03 * S], [0.14 * S, 0.09 * S], [0, 0.02 * S], [-0.14 * S, 0.09 * S]];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.055 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.014 * S }));
    for (let ri = 0; ri < 3; ri++) {
        const yLoc = L.shaftH * (0.14 + ri * 0.095);
        const rib = makeMesh(`totem_abdomen_rib_${ri + 1}`, ribGeo, ri === 1 ? matCarved : matWoodDark);
        rib.position.set(0, columnBaseY + yLoc, evalShaftR(yLoc) + 0.008 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Back-3/4 Polish: Dorsal Spine Chevrons + Asymmetric Hanging Spirit Tag
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.08 * S, 0], [0, 0.11 * S], [0.08 * S, 0], [0.05 * S, -0.04 * S], [-0.05 * S, -0.04 * S]],
        0.075 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.012 * S }
    ));
    for (let si = 0; si < 4; si++) {
        const yLoc = L.shaftH * (0.24 + si * 0.17);
        const sp = makeMesh(`totem_dorsal_spine_${si + 1}`, spineGeo, si % 2 === 0 ? matWoodDark : matCarved);
        sp.position.set(0, columnBaseY + yLoc, -(evalShaftR(yLoc) + 0.01 * S));
        sp.rotation.x = -0.22;
        animGroup.add(sp);
    }
    spineGeo.dispose();

    const tagAnchorY = columnBaseY + L.shaftH * 0.42;
    const tagR = evalShaftR(L.shaftH * 0.42) + 0.03 * S;
    makeStrutBetween('spirit_tag_cord', [-tagR * 0.78, tagAnchorY, -tagR * 0.65], [-tagR * 0.86, tagAnchorY - 0.16 * S, -tagR * 0.72], 0.011 * S, matRope, { parent: animGroup, embed: 0.015 * S });
    const spiritTag = makeMesh('totem_spirit_tag', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.19 * S, 0.032 * S, 0.012 * S, 2, 2.5)), matCarved);
    spiritTag.position.set(-tagR * 0.86, tagAnchorY - 0.24 * S, -tagR * 0.72);
    spiritTag.rotation.set(0.08, -0.75, 0.12);
    animGroup.add(spiritTag);

    // ---- 3. Hero Focal Point: Sculpted Triangular Praying Mantis Head ----
    const headCenterY = L.headBaseY + L.headH * 0.46;
    const mantisHeadPts = [
        [0, -L.headH * 0.48],
        [L.headW * 0.30, -L.headH * 0.12],
        [L.headW * 0.48, L.headH * 0.30],
        [L.headW * 0.28, L.headH * 0.48],
        [0, L.headH * 0.42],
        [-L.headW * 0.28, L.headH * 0.48],
        [-L.headW * 0.48, L.headH * 0.30],
        [-L.headW * 0.30, -L.headH * 0.12]
    ];
    const headMesh = markNamedPart(makeMesh(
        'totem_mantis_head',
        bakeConvexEdgeHighlight(makeBeveledExtrude(mantisHeadPts, L.headD, 0.042 * S, { axis: 'z', cornerRadius: 0.055 * S, bevelSegments: 3 })),
        matWood
    ));
    headMesh.position.set(0, headCenterY, 0.03 * S);
    headMesh.rotation.x = 0.12;
    animGroup.add(headMesh);

    const browMaskPts = [
        [0, 0.05 * S], [L.headW * 0.34, 0.12 * S], [L.headW * 0.26, -0.02 * S],
        [0, -0.14 * S], [-L.headW * 0.26, -0.02 * S], [-L.headW * 0.34, 0.12 * S]
    ];
    const browMask = makeMesh(
        'totem_mantis_brow_mask',
        bakeConvexEdgeHighlight(makeBeveledExtrude(browMaskPts, 0.065 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.018 * S })),
        matCarved
    );
    browMask.position.set(0, headCenterY + 0.07 * S, 0.03 * S + L.headD * 0.5 + 0.01 * S);
    browMask.rotation.x = 0.12;
    animGroup.add(browMask);

    // Oversized Bulging Compound Eyes + Brass Bezels + 3 Forehead Ocelli
    const socketGeo = makeLatheProfile([
        [0, 0], [L.rEye * 1.18, 0], [L.rEye * 1.24, 0.045 * S], [L.rEye * 1.06, 0.08 * S], [0, 0.08 * S]
    ], 16);
    const eyeOrbGeo = makeSmoothBlob(L.rEye, { wSeg: 14, hSeg: 10, amp: 0.03, scaleX: 1.08, scaleY: 1.16, scaleZ: 0.96 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ex = sgn * L.headW * 0.42;
        const ey = headCenterY + L.headH * 0.24;
        const ez = 0.06 * S + L.headD * 0.26;
        const cup = makeMesh(`mantis_eye_socket_${tag}`, socketGeo, matBrass);
        cup.position.set(ex - sgn * 0.03 * S, ey, ez - 0.03 * S);
        cup.rotation.set(0.32, sgn * 0.55, -sgn * 0.62);
        const orb = markNamedPart(makeMesh(`mantis_compound_eye_${tag}`, eyeOrbGeo, matGlow, false));
        orb.position.set(ex + sgn * 0.025 * S, ey + 0.01 * S, ez + 0.035 * S);
        orb.rotation.set(0.15, sgn * 0.35, -sgn * 0.22);
        animGroup.add(cup, orb);
    }
    socketGeo.dispose();
    eyeOrbGeo.dispose();

    const ocellusGeo = makeFaceted(makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }));
    for (const [oi, ox, oy] of [[1, 0, 0.085 * S], [2, 0.055 * S, 0.035 * S], [3, -0.055 * S, 0.035 * S]]) {
        const oc = makeMesh(`mantis_ocellus_${oi}`, ocellusGeo, matGlow, false);
        oc.position.set(ox, headCenterY + oy, 0.03 * S + L.headD * 0.5 + 0.048 * S);
        animGroup.add(oc);
    }
    ocellusGeo.dispose();

    // Carved Mandibles & Chin Beak
    for (const sgn of [-1, 1]) {
        const mandPts = [
            [sgn * 0.14 * S, headCenterY - L.headH * 0.26, 0.14 * S],
            [sgn * 0.16 * S, headCenterY - L.headH * 0.42, 0.22 * S],
            [sgn * 0.05 * S, headCenterY - L.headH * 0.50, 0.25 * S]
        ];
        const mand = makeMesh(`mantis_mandible_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(mandPts, [0.042 * S, 0.032 * S, 0.016 * S], 10, 8), matWoodDark);
        animGroup.add(mand);
    }
    const chinCrest = makeMesh('mantis_chin_beak', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.12 * S, 0.024 * S, 2, 2.5, 0.72)), matCarved);
    chinCrest.position.set(0, headCenterY - L.headH * 0.38, 0.17 * S);
    animGroup.add(chinCrest);

    // ---- 4. Structure Knob 1: Carved Praying Mantis Raptorial Scythe Arms ----
    if (L.hasScytheArms) {
        const shoulderY = columnBaseY + L.shaftH * 0.76;
        const rShoulder = evalShaftR(L.shaftH * 0.76);
        const bladePts = [
            [0, 0], [0.06 * S, 0.03 * S], [0.15 * S, -0.10 * S],
            [0.24 * S, -0.30 * S], [0.18 * S, -0.46 * S], [0.06 * S, -0.32 * S],
            [0.01 * S, -0.14 * S]
        ];
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.052 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.016 * S }));
        const pauldronGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.22 * S, 0.24 * S, 0.045 * S, 2, 2.45, 0.88));
        const pinGeo = makeLatheProfile([[0, -0.048 * S], [0.038 * S, -0.048 * S], [0.042 * S, 0], [0.038 * S, 0.048 * S], [0, 0.048 * S]], 12);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pauldron = makeMesh(`mantis_shoulder_cap_${tag}`, pauldronGeo, matWoodDark);
            pauldron.position.set(sgn * (rShoulder + 0.04 * S), shoulderY, 0.02 * S);
            pauldron.rotation.z = -sgn * 0.25;
            animGroup.add(pauldron);

            const pSh = [sgn * (rShoulder + 0.06 * S), shoulderY - 0.02 * S, 0.05 * S];
            const pElb = [sgn * (rShoulder + 0.28 * S), shoulderY + 0.06 * S, 0.34 * S];
            const pMid = [sgn * (rShoulder + 0.20 * S), shoulderY - 0.04 * S, 0.20 * S];
            const femur = markNamedPart(makeMesh(
                `mantis_scythe_femur_${tag}`,
                makeTaperedTube([pSh, pMid, pElb], [0.072 * S, 0.064 * S, 0.052 * S], 12, 10),
                matWood
            ));
            animGroup.add(femur);

            const pin = makeMesh(`mantis_elbow_pin_${tag}`, pinGeo, matBrass);
            pin.position.set(pElb[0], pElb[1], pElb[2]);
            pin.rotation.z = Math.PI * 0.5;
            animGroup.add(pin);

            const scythe = markNamedPart(makeMesh(`mantis_scythe_blade_${tag}`, bladeGeo, matCarved));
            scythe.position.set(pElb[0], pElb[1] + 0.01 * S, pElb[2] - 0.02 * S);
            scythe.rotation.set(0.18, -sgn * 0.28, sgn * 0.16);
            animGroup.add(scythe);

            const spineEdge = makeMesh(
                `mantis_scythe_inlay_${tag}`,
                makeTaperedTube([
                    [pElb[0] - sgn * 0.02 * S, pElb[1] - 0.04 * S, pElb[2] + 0.06 * S],
                    [pElb[0] - sgn * 0.08 * S, pElb[1] - 0.24 * S, pElb[2] + 0.16 * S],
                    [pElb[0] - sgn * 0.12 * S, pElb[1] - 0.38 * S, pElb[2] + 0.12 * S]
                ], [0.022 * S, 0.018 * S, 0.008 * S], 10, 8),
                matPlume
            );
            animGroup.add(spineEdge);
        }
        bladeGeo.dispose();
        pauldronGeo.dispose();
        pinGeo.dispose();

        // Hero Asymmetry: Hanging Jade/Bone Talisman Charm from Right Elbow
        const charmTop = [-(rShoulder + 0.28 * S), shoulderY + 0.02 * S, 0.34 * S];
        const charmBot = [-(rShoulder + 0.29 * S), shoulderY - 0.18 * S, 0.35 * S];
        makeStrutBetween('elbow_charm_cord', charmTop, charmBot, 0.009 * S, matRope, { parent: animGroup, embed: 0.015 * S });
        const charmOrb = makeMesh('elbow_jade_charm', makeFaceted(makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.35 })), matGlow, false);
        charmOrb.position.set(charmBot[0], charmBot[1] - 0.04 * S, charmBot[2]);
        animGroup.add(charmOrb);
    }

    // ---- 5. Structure Knob 2: Antenna Crest, Feather Crown & Plinth Offering Braziers ----
    if (L.hasCrownAndTorches) {
        const crownBand = makeMesh(
            'totem_crown_band',
            bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.72, 0.085 * S, L.headD * 0.92, 0.025 * S, 2, 2.5)),
            matBrass
        );
        crownBand.position.set(0, L.headTopY - 0.05 * S, 0.01 * S);
        animGroup.add(crownBand);

        const plumePts = [
            [0, 0], [0.075 * S, 0.12 * S], [0.085 * S, 0.32 * S],
            [0.04 * S, 0.48 * S], [0, 0.56 * S], [-0.04 * S, 0.48 * S],
            [-0.085 * S, 0.32 * S], [-0.075 * S, 0.12 * S]
        ];
        const plumeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plumePts, 0.036 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.015 * S }));
        const fanAngles = [-0.66, -0.34, 0, 0.34, 0.66];
        for (let fi = 0; fi < fanAngles.length; fi++) {
            const ang = fanAngles[fi];
            const plume = markNamedPart(makeMesh(`totem_crown_plume_${fi + 1}`, plumeGeo, fi % 2 === 0 ? matPlume : matCarved));
            plume.position.set(Math.sin(ang) * 0.12 * S, L.headTopY - 0.08 * S, -0.08 * S - Math.abs(ang) * 0.04 * S);
            plume.rotation.set(-0.14, 0, -ang);
            const sc = fi === 2 ? 1.12 : (fi === 1 || fi === 3 ? 0.96 : 0.80);
            plume.scale.set(sc, sc, 1);
            animGroup.add(plume);
        }
        plumeGeo.dispose();

        const tipBeadGeo = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.03 });
        for (const sgn of [-1, 1]) {
            const antPts = [
                [sgn * 0.10 * S, L.headTopY - 0.04 * S, 0.12 * S],
                [sgn * 0.22 * S, L.headTopY + 0.20 * S, 0.18 * S],
                [sgn * 0.40 * S, L.headTopY + 0.36 * S, 0.08 * S],
                [sgn * 0.48 * S, L.headTopY + 0.28 * S, -0.04 * S]
            ];
            const ant = markNamedPart(makeMesh(`mantis_antenna_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(antPts, [0.026 * S, 0.020 * S, 0.014 * S, 0.010 * S], 14, 8), matWoodDark));
            const tip = makeMesh(`mantis_antenna_bead_${sgn > 0 ? 'l' : 'r'}`, tipBeadGeo, matBrass);
            tip.position.set(antPts[3][0], antPts[3][1], antPts[3][2]);
            animGroup.add(ant, tip);
        }
        tipBeadGeo.dispose();

        // Flanking Carved Stone Offering Braziers (Clamped Strictly Inside Lower Plinth)
        const bowlProfile = [
            [0, 0], [L.rBowl * 0.62, 0], [L.rBowl * 0.50, 0.07 * S],
            [L.rBowl * 0.96, 0.16 * S], [L.rBowl, 0.23 * S],
            [L.rBowl * 0.82, 0.23 * S], [L.rBowl * 0.72, 0.16 * S], [0, 0.15 * S]
        ];
        const bowlGeo = makeLatheProfile(bowlProfile, 16);
        const emberGeo = makeFaceted(makeSmoothBlob(0.082 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleY: 0.88 }));
        const bxMax = L.plinth1W * 0.5 - L.rBowl - 0.06 * S;
        const bzPos = L.plinth1D * 0.5 - L.rBowl - 0.12 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bowl = markNamedPart(makeMesh(`totem_brazier_bowl_${tag}`, bowlGeo, matStone));
            bowl.position.set(sgn * bxMax, L.plinth1H - 0.015 * S, bzPos);
            const ember = makeMesh(`totem_brazier_ember_${tag}`, emberGeo, matGlow, false);
            ember.position.set(sgn * bxMax, L.plinth1H + 0.18 * S, bzPos);
            animGroup.add(bowl, ember);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinth1H + 0.09 * S, L.plinth1D * 0.5 + 0.14 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.headTopY + (L.hasCrownAndTorches ? 0.52 * S : 0.04 * S), 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.plinth1H + 0.09 * S, L.plinth2D * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinth1, plinth2], { name: 'col_totem_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaftMesh, headMesh], { name: 'col_totem_pillar', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
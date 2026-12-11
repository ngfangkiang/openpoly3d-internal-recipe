// Asset: full_wall_mirror | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Full-length architectural wall mirror with recessed multi-step bezel, interchangeable crown/studio mullions, rear French-cleat hardware, LED backlight halo, and optional cantilevered valet shelf.

export const meta = {
    id: 'full_wall_mirror',
    name: 'Full Wall Mirror',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['full_length_mirror', 'wall_mounted_fixture', 'valet_shelf', 'ambient_backlight'],
    sceneTags: ['mirror', 'wall_mirror', 'interior', 'furniture', 'dressing_room', 'brass', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'champagne_brass', options: ['champagne_brass', 'walnut_artisan', 'matte_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mirrorWidth: { type: 'number', group: 'proportion', default: 1.10, min: 0.80, max: 1.50, step: 0.10 },
        frameStyle: { type: 'select', group: 'structure', default: 'arched_crown', options: ['arched_crown', 'chamfered_modern', 'paneled_studio'] },
        hasValetShelf: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Champagne Arched Mirror', values: { colorway: 'champagne_brass', accentColor: '', mirrorWidth: 1.10, frameStyle: 'arched_crown', hasValetShelf: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Modern Mirror', values: { colorway: 'matte_obsidian', accentColor: '', mirrorWidth: 0.80, frameStyle: 'chamfered_modern', hasValetShelf: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Studio Wall Mirror', values: { colorway: 'walnut_artisan', accentColor: '', mirrorWidth: 1.50, frameStyle: 'paneled_studio', hasValetShelf: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Vanity Halo Glow', values: { colorway: 'champagne_brass', accentColor: '#FF9E2C', mirrorWidth: 1.20, frameStyle: 'arched_crown', hasValetShelf: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian Atelier Grid', values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', mirrorWidth: 1.30, frameStyle: 'paneled_studio', hasValetShelf: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['vanity_dressing_table', 'upholstered_boucle_bench', 'wardrobe_closet_cabinet', 'brass_floor_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['champagne_brass', 'walnut_artisan', 'matte_obsidian'], 'champagne_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mirrorWidth = clamp(options.mirrorWidth, 0.80, 1.50, 1.10);
    const frameStyle = pick(options.frameStyle, ['arched_crown', 'chamfered_modern', 'paneled_studio'], 'arched_crown');
    const hasValetShelf = options.hasValetShelf !== undefined ? Boolean(options.hasValetShelf) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, mirrorWidth, frameStyle, hasValetShelf, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        champagne_brass: {
            frame: '#C9A86A', plinth: '#5C4430', innerTrim: '#3C322A',
            hardware: '#D8B25C', backWood: '#7A5638', glassTint: '#CFE2F0',
            ceramic: '#F2E9DC', stone: '#9B8F82', rubber: '#2E3238', glow: '#FFBE6B'
        },
        walnut_artisan: {
            frame: '#744A2A', plinth: '#4E311B', innerTrim: '#2D221A',
            hardware: '#D4A24C', backWood: '#634024', glassTint: '#C8DCEB',
            ceramic: '#EDE4D6', stone: '#7C8B7A', rubber: '#2B2F36', glow: '#FF9E2C'
        },
        matte_obsidian: {
            frame: '#323740', plinth: '#23272E', innerTrim: '#1B1E24',
            hardware: '#BCC7D4', backWood: '#4B453F', glassTint: '#C4D9EC',
            ceramic: '#E8ECEF', stone: '#6E7885', rubber: '#1F2227', glow: '#7FE8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.champagne_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const frameW = mirrorWidth * S;
    const frameH = 1.94 * S;
    const frameD = 0.068 * S;
    const borderW = 0.072 * S;
    const recessD = 0.036 * S;
    const plinthH = 0.078 * S;
    const plinthD = 0.118 * S;
    const frameBaseY = plinthH - 0.014 * S;
    const frameCenterY = frameBaseY + frameH * 0.5;
    const frameTopY = frameBaseY + frameH;
    const cavityW = frameW - borderW * 2;
    const cavityH = frameH - borderW * 2;
    const filletW = 0.024 * S;
    const glassW = cavityW - filletW * 2 + 0.008 * S;
    const glassH = cavityH - filletW * 2 + 0.008 * S;
    const recessFloorZ = frameD * 0.5 - recessD;
    const glassZ = recessFloorZ + 0.011 * S;
    const shelfY = 0.72 * S;
    const shelfW = Math.min(frameW * 0.72, 0.88 * S);
    const shelfD = 0.165 * S;
    const shelfThick = 0.028 * S;

    const L = strictLayout({
        S, frameW, frameH, frameD, borderW, recessD,
        plinthH, plinthD, frameBaseY, frameCenterY, frameTopY,
        cavityW, cavityH, filletW, glassW, glassH, recessFloorZ, glassZ,
        shelfY, shelfW, shelfD, shelfThick,
        shelfTopY: shelfY + shelfThick * 0.5,
        pegY: frameBaseY + frameH * 0.72,
        smooth: roleProfile.smoothness || 2.45
    });

    const isWoodFrame = colorway === 'walnut_artisan';
    const matFrame = makeMat('mat_mirror_frame', 'primary_surface', {
        color: pal.frame,
        roughness: isWoodFrame ? 0.68 : 0.42,
        metalness: isWoodFrame ? 0.04 : 0.44,
        hdrMetalness: isWoodFrame ? 0.06 : 0.78,
        microKind: isWoodFrame ? 'wood' : 'metal'
    });
    const matPlinth = makeMat('mat_mirror_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matInnerTrim = makeMat('mat_mirror_inner_trim', 'secondary_trim', {
        color: pal.innerTrim, roughness: 0.58, metalness: 0.14
    });
    const matHardware = makeMat('mat_mirror_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBackWood = makeMat('mat_mirror_back', 'wood_natural', {
        color: pal.backWood, roughness: 0.84, metalness: 0.02, microKind: 'wood'
    });
    const matGlass = makeMat('mat_mirror_glass', 'glass_clear', {
        color: pal.glassTint, roughness: 0.08, metalness: 0.56, hdrMetalness: 0.94,
        clearcoat: 0.92, clearcoatRoughness: 0.05
    });
    const matCeramic = makeMat('mat_valet_ceramic', 'stone_mineral', {
        color: pal.ceramic, roughness: 0.36, metalness: 0.04
    });
    const matStone = makeMat('mat_valet_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matRubber = makeMat('mat_wall_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_mirror_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matMirrorSheen = makeCanvasDecal('mat_mirror_sheen_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0.0, 'rgba(255,255,255,0.28)');
        grad.addColorStop(0.24, 'rgba(255,255,255,0.03)');
        grad.addColorStop(0.42, 'rgba(255,255,255,0.22)');
        grad.addColorStop(0.54, 'rgba(220,238,255,0.02)');
        grad.addColorStop(0.76, 'rgba(255,255,255,0.14)');
        grad.addColorStop(1.0, 'rgba(180,210,235,0.05)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(255,255,255,0.34)';
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 18, w - 36, h - 36);

        ctx.fillStyle = 'rgba(255,255,255,0.48)';
        ctx.font = '600 18px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('ATELIER · OPTIC', w - 34, h - 32, w * 0.45);
    }, { width: 512, height: 512, roughness: 0.08, metalness: 0.20, transparent: true });

    const matRearPlaque = makeCanvasDecal('mat_rear_spec_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B241D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F3DFA8';
        ctx.textAlign = 'center';
        ctx.font = '700 32px sans-serif';
        ctx.fillText('FULL WALL MIRROR', w * 0.5, h * 0.36, w - 56);
        ctx.fillStyle = '#D4C098';
        ctx.font = '500 22px sans-serif';
        ctx.fillText('FRENCH CLEAT MOUNT · 30 KG MAX', w * 0.5, h * 0.62, w - 56);
        ctx.font = '500 18px sans-serif';
        ctx.fillText('TEMPERED SILVERED GLASS · SERIES IV', w * 0.5, h * 0.80, w - 56);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.champagne_brass;
        const g = rHex(applied.accentColor, p.glow);
        const woodMode = applied.colorway === 'walnut_artisan';
        if (matByName.mat_mirror_frame) {
            matByName.mat_mirror_frame.color.set(p.frame);
            setBasePbr(matByName.mat_mirror_frame, {
                roughness: woodMode ? 0.68 : 0.42,
                metalness: woodMode ? 0.04 : 0.44,
                hdrMetalness: woodMode ? 0.06 : 0.78
            });
        }
        if (matByName.mat_mirror_plinth) matByName.mat_mirror_plinth.color.set(p.plinth);
        if (matByName.mat_mirror_inner_trim) matByName.mat_mirror_inner_trim.color.set(p.innerTrim);
        if (matByName.mat_mirror_hardware) matByName.mat_mirror_hardware.color.set(p.hardware);
        if (matByName.mat_mirror_back) matByName.mat_mirror_back.color.set(p.backWood);
        if (matByName.mat_mirror_glass) matByName.mat_mirror_glass.color.set(p.glassTint);
        if (matByName.mat_valet_ceramic) matByName.mat_valet_ceramic.color.set(p.ceramic);
        if (matByName.mat_valet_stone) matByName.mat_valet_stone.color.set(p.stone);
        if (matByName.mat_mirror_led) {
            matByName.mat_mirror_led.color.set(g);
            setDayEmissive(matByName.mat_mirror_led, g, 0.22);
            setNightEmissive(matByName.mat_mirror_led, g, 1.55);
        }
    });

    // 1. Ground-anchored plinth & stabilizer pads
    const plinthMesh = markNamedPart(makeMesh(
        'mirror_floor_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.044 * S, L.plinthH, L.plinthD, 0.012 * S, 2, L.smooth)),
        matPlinth
    ));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0.012 * S);
    animGroup.add(plinthMesh);

    const plinthTrim = makeMesh(
        'mirror_plinth_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.016 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.6)),
        matHardware
    );
    plinthTrim.position.set(0, L.plinthH * 0.52, L.plinthD * 0.5 + 0.015 * S);
    animGroup.add(plinthTrim);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const footPad = makeMesh(
            `mirror_foot_pad_${tag}`,
            makeRoundedBox(0.11 * S, 0.014 * S, L.plinthD + 0.022 * S, 0.005 * S, 1, 2.5),
            matRubber
        );
        footPad.position.set(sgn * (L.frameW * 0.5 - 0.075 * S), 0.007 * S, 0.014 * S);
        animGroup.add(footPad);
    }

    // 2. Main recessed mirror frame, stepped inner fillet & silvered mirror glass
    const mainFrame = markNamedPart(makeMesh(
        'mirror_frame_main',
        makeRecessedPanel(L.frameW, L.frameH, L.frameD, L.borderW, L.recessD, 0.012 * S, { upAxis: '+z' }),
        matFrame
    ));
    mainFrame.position.set(0, L.frameCenterY, 0);
    animGroup.add(mainFrame);

    const innerFillet = markNamedPart(makeMesh(
        'mirror_inner_fillet',
        makeRecessedPanel(L.cavityW + 0.006 * S, L.cavityH + 0.006 * S, 0.018 * S, L.filletW, 0.012 * S, 0.004 * S, { upAxis: '+z' }),
        matInnerTrim
    ));
    innerFillet.position.set(0, L.frameCenterY, L.recessFloorZ + 0.009 * S);
    animGroup.add(innerFillet);

    const glassMesh = markNamedPart(makeMesh(
        'mirror_glass_pane',
        makeRoundedBox(L.glassW, L.glassH, 0.010 * S, 0.003 * S, 1, 2.6),
        matGlass
    ));
    glassMesh.position.set(0, L.frameCenterY, L.glassZ);
    animGroup.add(glassMesh);

    mountSurfaceDecal('mirror_sheen_decal', glassMesh, matMirrorSheen, [L.glassW * 0.94, L.glassH * 0.94], {
        face: '+z', surfaceOffset: 0.0045
    });

    // 3. Structural crown & silhouette style variations
    if (frameStyle === 'arched_crown') {
        const crownW = L.frameW * 0.92;
        const crownH = 0.22 * S;
        const archPts = [];
        archPts.push([-crownW * 0.5, 0]);
        const archSegs = 12;
        for (let i = 0; i <= archSegs; i++) {
            const t = i / archSegs;
            const ang = Math.PI * (1 - t);
            const x = Math.cos(ang) * (crownW * 0.5);
            const y = 0.045 * S + Math.sin(ang) * (crownH - 0.045 * S);
            archPts.push([x, y]);
        }
        archPts.push([crownW * 0.5, 0]);

        const crownGeo = makeBeveledExtrude(archPts, L.frameD * 0.88, 0.010 * S, { axis: 'z', bevelSegments: 2 });
        const crownMesh = markNamedPart(makeMesh('mirror_arched_crown', bakeConvexEdgeHighlight(crownGeo), matFrame));
        crownMesh.position.set(0, L.frameTopY - 0.018 * S, 0.002 * S);
        animGroup.add(crownMesh);

        const keystone = markNamedPart(makeMesh(
            'mirror_crown_keystone',
            bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.115 * S, L.frameD * 0.98, 0.014 * S, 2, 2.4)),
            matHardware
        ));
        keystone.position.set(0, L.frameTopY + crownH * 0.72, 0.006 * S);
        animGroup.add(keystone);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.032 * S, 0.022 * S],
            [0.018 * S, 0.048 * S], [0.026 * S, 0.075 * S], [0.014 * S, 0.105 * S], [0, 0.118 * S]
        ], 12);
        for (const sgn of [-1, 1]) {
            const finial = makeMesh(`mirror_crown_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matHardware);
            finial.position.set(sgn * (L.frameW * 0.5 - 0.038 * S), L.frameTopY - 0.012 * S, 0.004 * S);
            animGroup.add(finial);
        }
        finialGeo.dispose();
    } else if (frameStyle === 'chamfered_modern') {
        const headerBeam = markNamedPart(makeMesh(
            'mirror_modern_header',
            bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.056 * S, 0.058 * S, L.frameD + 0.026 * S, 0.012 * S, 2, 2.5)),
            matFrame
        ));
        headerBeam.position.set(0, L.frameTopY + 0.016 * S, 0.008 * S);
        animGroup.add(headerBeam);

        for (const sgn of [-1, 1]) {
            const inlay = makeMesh(
                `mirror_stile_inlay_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.014 * S, L.frameH * 0.78, 0.010 * S, 0.003 * S, 1, 2.6),
                matHardware
            );
            inlay.position.set(sgn * (L.frameW * 0.5 - L.borderW * 0.5), L.frameCenterY, L.frameD * 0.5 + 0.004 * S);
            animGroup.add(inlay);
        }
    } else {
        const cornice = markNamedPart(makeMesh(
            'mirror_studio_cornice',
            bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.08 * S, 0.082 * S, L.frameD + 0.048 * S, 0.014 * S, 2, 2.45)),
            matFrame
        ));
        cornice.position.set(0, L.frameTopY + 0.024 * S, 0.018 * S);
        animGroup.add(cornice);

        const mullionZ = L.glassZ + 0.012 * S;
        const hBarCount = 3;
        const vBarCount = L.frameW >= 1.25 * S ? 2 : 1;
        for (let i = 1; i <= hBarCount; i++) {
            const hy = L.frameCenterY - L.glassH * 0.5 + (L.glassH * i) / (hBarCount + 1);
            const hBar = makeMesh(
                `mirror_mullion_h_${i}`,
                makeRoundedBox(L.glassW + 0.006 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.6),
                matInnerTrim
            );
            hBar.position.set(0, hy, mullionZ);
            animGroup.add(hBar);
        }
        for (let j = 1; j <= vBarCount; j++) {
            const vx = -L.glassW * 0.5 + (L.glassW * j) / (vBarCount + 1);
            const vBar = makeMesh(
                `mirror_mullion_v_${j}`,
                makeRoundedBox(0.018 * S, L.glassH + 0.006 * S, 0.018 * S, 0.004 * S, 1, 2.6),
                matInnerTrim
            );
            vBar.position.set(vx, L.frameCenterY, mullionZ + 0.002 * S);
            animGroup.add(vBar);
            for (let i = 1; i <= hBarCount; i++) {
                const hy = L.frameCenterY - L.glassH * 0.5 + (L.glassH * i) / (hBarCount + 1);
                const rosette = makeMesh(
                    `mirror_mullion_boss_${j}_${i}`,
                    makeRoundedBox(0.030 * S, 0.030 * S, 0.012 * S, 0.006 * S, 1, 2.4),
                    matHardware
                );
                rosette.position.set(vx, hy, mullionZ + 0.009 * S);
                animGroup.add(rosette);
            }
        }

        const sconceGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.038 * S, 0.045 * S], [0.020 * S, 0.072 * S], [0, 0.072 * S]
        ], 12);
        for (const sgn of [-1, 1]) {
            const sx = sgn * (L.frameW * 0.30);
            const sy = L.frameTopY + 0.022 * S;
            makeStrutBetween(
                `mirror_sconce_arm_${sgn > 0 ? 'l' : 'r'}`,
                [sx, sy, L.frameD * 0.5 + 0.028 * S],
                [sx, sy - 0.018 * S, L.frameD * 0.5 + 0.13 * S],
                0.009 * S, matHardware, { parent: animGroup }
            );
            const hood = makeMesh(`mirror_sconce_hood_${sgn > 0 ? 'l' : 'r'}`, sconceGeo, matHardware);
            hood.position.set(sx, sy - 0.088 * S, L.frameD * 0.5 + 0.13 * S);
            const bulb = makeMesh(`mirror_sconce_bulb_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
            bulb.position.set(sx, sy - 0.086 * S, L.frameD * 0.5 + 0.13 * S);
            animGroup.add(hood, bulb);
        }
        sconceGeo.dispose();
    }

    // 4. Chunky corner brackets & side brass coat/scarf pegs
    const cornerPositions = [
        ['tl', 1, 1], ['tr', -1, 1], ['bl', 1, -1], ['br', -1, -1]
    ];
    for (const [tag, sx, sy] of cornerPositions) {
        const cx = sx * (L.frameW * 0.5 - 0.032 * S);
        const cy = L.frameCenterY + sy * (L.frameH * 0.5 - 0.032 * S);
        const bracket = makeMesh(
            `mirror_corner_bracket_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.082 * S, 0.016 * S, 0.007 * S, 1, 2.5)),
            matHardware
        );
        bracket.position.set(cx, cy, L.frameD * 0.5 + 0.005 * S);
        animGroup.add(bracket);
    }

    const pegGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.020 * S, 0.010 * S],
        [0.011 * S, 0.018 * S], [0.011 * S, 0.054 * S],
        [0.021 * S, 0.064 * S], [0.018 * S, 0.076 * S], [0, 0.080 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const peg = markNamedPart(makeMesh(`mirror_side_peg_${tag}`, pegGeo, matHardware));
        peg.position.set(sgn * (L.frameW * 0.5 - 0.008 * S), L.pegY, 0.004 * S);
        peg.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(peg);
    }
    pegGeo.dispose();

    // 5. Detailed back-3/4 architecture: recessed backing panel, French cleats, bumpers, plaque & LED halo
    const rearPanel = markNamedPart(makeMesh(
        'mirror_rear_panel',
        makeRecessedPanel(L.frameW - 0.08 * S, L.frameH - 0.08 * S, 0.024 * S, 0.055 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' }),
        matBackWood
    ));
    rearPanel.position.set(0, L.frameCenterY, -L.frameD * 0.5 - 0.006 * S);
    animGroup.add(rearPanel);

    const cleatW = L.frameW * 0.62;
    for (const [tag, cy] of [['top', L.frameCenterY + L.frameH * 0.28], ['bot', L.frameCenterY - L.frameH * 0.24]]) {
        const cleat = markNamedPart(makeMesh(
            `mirror_french_cleat_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(cleatW, 0.052 * S, 0.018 * S, 0.005 * S, 1, 2.5)),
            matHardware
        ));
        cleat.position.set(0, cy, -L.frameD * 0.5 - 0.020 * S);
        animGroup.add(cleat);
    }

    const bumperGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.016 * S], [0.016 * S, 0.020 * S], [0, 0.020 * S]
    ], 10);
    for (const [tag, sx, sy] of cornerPositions) {
        const bumper = makeMesh(`mirror_wall_bumper_${tag}`, bumperGeo, matRubber);
        bumper.position.set(
            sx * (L.frameW * 0.5 - 0.085 * S),
            L.frameCenterY + sy * (L.frameH * 0.5 - 0.085 * S),
            -L.frameD * 0.5 - 0.014 * S
        );
        bumper.rotation.x = -Math.PI * 0.5;
        animGroup.add(bumper);
    }
    bumperGeo.dispose();

    const plaqueBase = markNamedPart(makeMesh(
        'mirror_rear_plaque',
        makeRoundedBox(0.24 * S, 0.12 * S, 0.008 * S, 0.003 * S, 1, 2.6),
        matHardware
    ));
    mountOnBounds(plaqueBase, rearPanel, '-z', 0.002 * S, [0, L.frameH * 0.12, 0], animGroup);
    mountSurfaceDecal('mirror_rear_spec_decal', plaqueBase, matRearPlaque, [0.22 * S, 0.105 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    // Localized perimeter LED halo strips tucked into rear shadow-gap (<= 10% accent budget)
    const ledStripL = makeMesh('mirror_led_strip_l', makeRoundedBox(0.014 * S, L.frameH * 0.84, 0.012 * S, 0.004 * S, 1, 2.6), matGlow, false);
    ledStripL.position.set(L.frameW * 0.5 - 0.028 * S, L.frameCenterY, -L.frameD * 0.5 - 0.004 * S);
    const ledStripR = makeMesh('mirror_led_strip_r', makeRoundedBox(0.014 * S, L.frameH * 0.84, 0.012 * S, 0.004 * S, 1, 2.6), matGlow, false);
    ledStripR.position.set(-L.frameW * 0.5 + 0.028 * S, L.frameCenterY, -L.frameD * 0.5 - 0.004 * S);
    const ledStripTop = makeMesh('mirror_led_strip_top', makeRoundedBox(L.frameW * 0.80, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.6), matGlow, false);
    ledStripTop.position.set(0, L.frameTopY - 0.028 * S, -L.frameD * 0.5 - 0.004 * S);
    animGroup.add(ledStripL, ledStripR, ledStripTop);

    // 6. Optional cantilevered front valet shelf + curated styling props
    let valetShelf = null;
    if (hasValetShelf) {
        valetShelf = markNamedPart(makeMesh(
            'mirror_valet_shelf',
            bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfThick, L.shelfD, 0.009 * S, 2, 2.5)),
            matPlinth
        ));
        valetShelf.position.set(0, L.shelfY, L.frameD * 0.5 + L.shelfD * 0.5 - 0.010 * S);
        animGroup.add(valetShelf);

        const shelfLip = makeMesh(
            'mirror_valet_lip',
            makeRoundedBox(L.shelfW - 0.024 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.6),
            matHardware
        );
        shelfLip.position.set(0, L.shelfTopY + 0.004 * S, L.frameD * 0.5 + L.shelfD - 0.018 * S);
        animGroup.add(shelfLip);

        for (const sgn of [-1, 1]) {
            const bx = sgn * (L.shelfW * 0.36);
            makeStrutBetween(
                `mirror_shelf_corbel_${sgn > 0 ? 'l' : 'r'}`,
                [bx, L.shelfY - 0.11 * S, L.frameD * 0.5 - 0.006 * S],
                [bx, L.shelfY - 0.008 * S, L.frameD * 0.5 + L.shelfD * 0.72],
                0.010 * S, matHardware, { parent: animGroup, embed: 0.012 * S }
            );
        }

        const trayGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.072 * S, 0.014 * S], [0.074 * S, 0.026 * S],
            [0.064 * S, 0.026 * S], [0.054 * S, 0.010 * S], [0, 0.010 * S]
        ], 16);
        const tray = markNamedPart(makeMesh('valet_catchall_tray', trayGeo, matCeramic));
        tray.position.set(-L.shelfW * 0.24, L.shelfTopY - 0.002 * S, L.frameD * 0.5 + L.shelfD * 0.46);
        tray.rotation.y = (rand() - 0.5) * 0.08;
        animGroup.add(tray);
        trayGeo.dispose();

        const bottleGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.038 * S, 0.035 * S], [0.034 * S, 0.078 * S],
            [0.016 * S, 0.096 * S], [0.018 * S, 0.114 * S], [0.012 * S, 0.114 * S], [0, 0.106 * S]
        ], 14);
        const bx = L.shelfW * 0.26;
        const bz = L.frameD * 0.5 + L.shelfD * 0.46;
        const bottle = markNamedPart(makeMesh('valet_diffuser_bottle', bottleGeo, matStone));
        bottle.position.set(bx, L.shelfTopY - 0.002 * S, bz);
        animGroup.add(bottle);
        bottleGeo.dispose();

        const reedAngles = [[-0.026, 0.010], [0.024, -0.014], [0.004, 0.022]];
        for (let rIdx = 0; rIdx < reedAngles.length; rIdx++) {
            const [dx, dz] = reedAngles[rIdx];
            makeStrutBetween(
                `valet_diffuser_reed_${rIdx + 1}`,
                [bx, L.shelfTopY + 0.092 * S, bz],
                [bx + dx * S, L.shelfTopY + 0.215 * S, bz + dz * S],
                0.003 * S, matBackWood, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 }
            );
        }
    }

    // 7. Standard sockets & analytical colliders
    addSocket('wall_mount', animGroup, [0, L.frameCenterY, -L.frameD * 0.5 - 0.024 * S], [0, Math.PI, 0], {
        provides: 'wall_mount'
    });
    addSocket('tabletop_center', animGroup, [0, hasValetShelf ? L.shelfTopY : L.plinthH, hasValetShelf ? (L.frameD * 0.5 + L.shelfD * 0.48) : (L.plinthD * 0.35)], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_1', animGroup, [L.frameW * 0.5 + 0.068 * S, L.pegY, 0.004 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_2', animGroup, [-L.frameW * 0.5 - 0.068 * S, L.pegY, 0.004 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([plinthMesh, mainFrame, rearPanel], {
        name: 'col_mirror_body', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    if (valetShelf) {
        addAutoCollider(valetShelf, {
            name: 'col_valet_shelf', type: 'box', parentNode: animGroup, layer: 'prop'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}
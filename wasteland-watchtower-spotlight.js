// Asset: wasteland_watchtower_spotlight | Pack: post_apocalyptic | OpenPoly3D V1.0 Recipe
// Blueprint: Tapered 4-leg scrap watchtower on stepped concrete plinth with armored core, catwalk & 360° rotary spotlight turret.
// Rig: rotary_mechanism (turret_yaw_pivot [Y] -> barrel_pitch_pivot [X]), zeroed rest pose, clear 360° yaw sweep.

export const meta = {
    id: 'wasteland_watchtower_spotlight',
    name: 'Wasteland Watchtower Spotlight',
    pack: 'post_apocalyptic',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_spotlight', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['wasteland', 'watchtower', 'spotlight', 'searchlight', 'post_apocalyptic', 'tower', 'scrap', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_scrap', options: ['rust_scrap', 'desert_olive', 'cobalt_salvage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.2, min: 4.2, max: 6.4, step: 0.4 },
        hasGeneratorAndAntenna: { type: 'boolean', group: 'structure', default: true },
        hasArmorShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rust Scrap Watchtower',
            values: { colorway: 'rust_scrap', accentColor: '', towerHeight: 5.2, hasGeneratorAndAntenna: true, hasArmorShield: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Outpost Tower',
            values: { colorway: 'desert_olive', accentColor: '', towerHeight: 4.2, hasGeneratorAndAntenna: false, hasArmorShield: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Fortified Citadel Spire',
            values: { colorway: 'cobalt_salvage', accentColor: '', towerHeight: 6.4, hasGeneratorAndAntenna: true, hasArmorShield: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Searchlight Sweep',
            values: { colorway: 'rust_scrap', accentColor: '#FF9E2C', towerHeight: 5.6, hasGeneratorAndAntenna: true, hasArmorShield: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Armored Bare Lookout',
            values: { colorway: 'desert_olive', accentColor: '#00E5FF', towerHeight: 4.8, hasGeneratorAndAntenna: false, hasArmorShield: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'wasteland_scrap_barricade',
        'wasteland_fuel_generator',
        'wasteland_comms_bunker',
        'wasteland_water_purifier'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_scrap', 'desert_olive', 'cobalt_salvage'], 'rust_scrap');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.2, 6.4, 5.2);
    const hasGeneratorAndAntenna = options.hasGeneratorAndAntenna !== undefined ? Boolean(options.hasGeneratorAndAntenna) : true;
    const hasArmorShield = options.hasArmorShield !== undefined ? Boolean(options.hasArmorShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasGeneratorAndAntenna, hasArmorShield, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rust_scrap: {
            scrap: '#8E4B32',
            frame: '#3E444D',
            trim: '#D4A24C',
            concrete: '#777C82',
            sandbag: '#B8A07A',
            glow: '#FF9E2C',
            beacon: '#FF4B3E'
        },
        desert_olive: {
            scrap: '#5E6B47',
            frame: '#383F3A',
            trim: '#C9A258',
            concrete: '#8A8478',
            sandbag: '#C7B089',
            glow: '#FFE082',
            beacon: '#FF7043'
        },
        cobalt_salvage: {
            scrap: '#3E5E7A',
            frame: '#323A45',
            trim: '#D89B3C',
            concrete: '#6E7580',
            sandbag: '#B0A084',
            glow: '#00E5FF',
            beacon: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rust_scrap;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.24 * S;
    const padH = 0.14 * S;
    const deckH = 0.20 * S;
    const shaftH = Math.max(2.4, towerHeight - 1.55) * S;
    const deckY = plinthH + padH + shaftH;
    const deckTopY = deckY + deckH;
    const railH = 0.56 * S;
    const yawPivotY = deckTopY + 0.78 * S;
    const trunnionLocalY = 0.44 * S;

    const L = strictLayout({
        S,
        plinthW: 3.10 * S,
        plinthH,
        plinthD: 3.10 * S,
        padW: 2.52 * S,
        padH,
        padD: 2.52 * S,
        plinthTopY: plinthH + padH,
        baseSpanX: 0.96 * S,
        baseSpanZ: 0.96 * S,
        topSpanX: 0.72 * S,
        topSpanZ: 0.72 * S,
        shaftH,
        coreW: 1.06 * S,
        coreD: 1.06 * S,
        coreH: shaftH * 0.78,
        deckW: 2.24 * S,
        deckH,
        deckD: 2.24 * S,
        deckY,
        deckTopY,
        railH,
        yawPivotY,
        trunnionLocalY,
        rPedestal: 0.34 * S,
        yokeHalfW: 0.44 * S,
        rDrum: 0.34 * S,
        drumLen: 0.78 * S,
        drumFrontZ: 0.42 * S,
        rLens: 0.28 * S,
        rWheel: 0.16 * S,
        rBeacon: 0.068 * S,
        rGauge: 0.095 * S,
        hasGeneratorAndAntenna,
        hasArmorShield
    });

    const weatherOpt = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');
    const matConcrete = makeMat('mat_wt_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, weathering: weatherOpt
    });
    const matSandbag = makeMat('mat_wt_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matScrap = makeMat('mat_wt_scrap', 'primary_surface', {
        color: pal.scrap, roughness: 0.62, metalness: 0.34, hdrMetalness: 0.64, microKind: 'panel_lines', weathering: weatherOpt
    });
    const matFrame = makeMat('mat_wt_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matTurntable = makeMat('mat_wt_turntable', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_wt_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_wt_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false
    });
    const matLensCore = makeMat('mat_wt_lens_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 2.10 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 2.10,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_wt_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_scrap;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wt_scrap) matByName.mat_wt_scrap.color.set(p.scrap);
        if (matByName.mat_wt_frame) matByName.mat_wt_frame.color.set(p.frame);
        if (matByName.mat_wt_turntable) matByName.mat_wt_turntable.color.set(p.frame);
        if (matByName.mat_wt_trim) matByName.mat_wt_trim.color.set(p.trim);
        if (matByName.mat_wt_concrete) matByName.mat_wt_concrete.color.set(p.concrete);
        if (matByName.mat_wt_sandbag) matByName.mat_wt_sandbag.color.set(p.sandbag);
        if (matByName.mat_wt_lens_core) {
            matByName.mat_wt_lens_core.color.set(g);
            setDayEmissive(matByName.mat_wt_lens_core, g, 0.45);
            setNightEmissive(matByName.mat_wt_lens_core, g, 2.10);
        }
        if (matByName.mat_wt_beacon) {
            matByName.mat_wt_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_wt_beacon, p.beacon, 0.32);
            setNightEmissive(matByName.mat_wt_beacon, p.beacon, 1.65);
        }
    });

    // ---- 1. Stepped Concrete Plinth & Sandbag Barricade ----
    const plinth = markNamedPart(makeMesh('wt_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthPad = markNamedPart(makeMesh('wt_plinth_pad', makeRoundedBox(L.padW, L.padH, L.padD, 0.05 * S, 2, 2.45), matConcrete));
    plinthPad.position.set(0, L.plinthH + L.padH * 0.5, 0);
    animGroup.add(plinthPad);

    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.32 * S, 0.03 * S, 1, 2.5));
    const boltGeo = makeRoundedBox(0.055 * S, 0.04 * S, 0.055 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`wt_leg_footing_${tag}`, footingGeo, matFrame);
            foot.position.set(sx * L.baseSpanX, L.plinthTopY + 0.05 * S, sz * L.baseSpanZ);
            animGroup.add(foot);
            const bolt = makeMesh(`wt_foot_bolt_${tag}`, boltGeo, matTrim);
            bolt.position.set(sx * (L.baseSpanX + 0.09 * S), L.plinthTopY + 0.125 * S, sz * (L.baseSpanZ + 0.09 * S));
            animGroup.add(bolt);
        }
    }
    footingGeo.dispose();
    boltGeo.dispose();

    const bagGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.55, scaleY: 0.58, scaleZ: 0.92, seed: 17 });
    const bagSlots = [
        [-0.86 * S, L.plinthH + 0.08 * S, 1.24 * S, 0.18],
        [-0.42 * S, L.plinthH + 0.08 * S, 1.32 * S, -0.08],
        [-0.64 * S, L.plinthH + 0.22 * S, 1.28 * S, 0.06]
    ];
    bagSlots.forEach(([bx, by, bz, ry], i) => {
        const bag = makeMesh(`wt_sandbag_${i + 1}`, bagGeo, matSandbag);
        bag.position.set(bx, by, bz);
        bag.rotation.set((rand() - 0.5) * 0.06, ry, (rand() - 0.5) * 0.06);
        animGroup.add(bag);
    });
    bagGeo.dispose();

    // ---- 2. Tapered 4-Leg Steel Truss & Armored Utility Core ----
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            makeStrutBetween(
                `wt_tower_leg_${tag}`,
                [sx * L.baseSpanX, L.plinthTopY + 0.06 * S, sz * L.baseSpanZ],
                [sx * L.topSpanX, L.deckY + 0.04 * S, sz * L.topSpanZ],
                [0.085 * S, 0.072 * S], matFrame, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
            );
        }
    }

    const tierCount = 2;
    for (let t = 0; t < tierCount; t++) {
        const u0 = t / tierCount;
        const u1 = (t + 1) / tierCount;
        const y0 = L.plinthTopY + 0.10 * S + u0 * (L.shaftH - 0.18 * S);
        const y1 = L.plinthTopY + 0.10 * S + u1 * (L.shaftH - 0.18 * S);
        const x0 = L.baseSpanX + (L.topSpanX - L.baseSpanX) * u0;
        const x1 = L.baseSpanX + (L.topSpanX - L.baseSpanX) * u1;
        const z0 = L.baseSpanZ + (L.topSpanZ - L.baseSpanZ) * u0;
        const z1 = L.baseSpanZ + (L.topSpanZ - L.baseSpanZ) * u1;

        // Horizontal girth beams at top of tier
        for (const sz of [-1, 1]) {
            makeStrutBetween(`wt_girth_fb_${t}_${sz > 0 ? 'f' : 'b'}`, [-x1, y1, sz * z1], [x1, y1, sz * z1], 0.042 * S, matFrame, { parent: animGroup, embed: 0.03 * S });
        }
        for (const sx of [-1, 1]) {
            makeStrutBetween(`wt_girth_lr_${t}_${sx > 0 ? 'l' : 'r'}`, [sx * x1, y1, -z1], [sx * x1, y1, z1], 0.042 * S, matFrame, { parent: animGroup, embed: 0.03 * S });
        }
        // X-braces on left, right & front faces (offset 0.024 * S radially so diagonal bars never Z-fight)
        const off = 0.024 * S;
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            makeStrutBetween(`wt_xbrace_${side}_a_${t}`, [sx * (x0 + off), y0, -z0], [sx * (x1 + off), y1, z1], 0.028 * S, matScrap, { parent: animGroup, embed: 0.025 * S });
            makeStrutBetween(`wt_xbrace_${side}_b_${t}`, [sx * (x0 - off), y0, z0], [sx * (x1 - off), y1, -z1], 0.028 * S, matScrap, { parent: animGroup, embed: 0.025 * S });
        }
        makeStrutBetween(`wt_xbrace_f_a_${t}`, [-x0, y0, z0 + off], [x1, y1, z1 + off], 0.028 * S, matScrap, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween(`wt_xbrace_f_b_${t}`, [x0, y0, z0 - off], [-x1, y1, z1 - off], 0.028 * S, matScrap, { parent: animGroup, embed: 0.025 * S });
    }

    const coreMesh = markNamedPart(makeMesh('wt_armored_core', makeRoundedBox(L.coreW, L.coreH, L.coreD, 0.06 * S, 2, 2.45, 0.92), matScrap));
    coreMesh.position.set(0, L.plinthTopY + L.coreH * 0.5 - 0.02 * S, 0);
    animGroup.add(coreMesh);

    const coreCap = makeMesh('wt_core_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.coreW * 0.96, 0.12 * S, L.coreD * 0.96, 0.03 * S, 2, 2.5)), matFrame);
    coreCap.position.set(0, L.plinthTopY + L.coreH + 0.02 * S, 0);
    animGroup.add(coreCap);

    // Recessed access hatch mounted proud of tapered core via mountOnBounds
    const hatchPanel = markNamedPart(makeMesh('wt_access_hatch', makeRecessedPanel(0.62 * S, 0.86 * S, 0.14 * S, 0.07 * S, 0.08 * S, 0.016 * S), matFrame));
    mountOnBounds(hatchPanel, coreMesh, '+z', 0.015 * S, [0, -L.coreH * 0.16, 0], animGroup);

    const matStencil = makeCanvasDecal('mat_wt_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#262A30';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E0A63A';
        for (let i = -4; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 34, 0);
            ctx2d.lineTo(i * 64 - 26, 86);
            ctx2d.lineTo(i * 64 - 60, 86);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#D89B3C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(20, 108, w - 40, h - 128);
        ctx2d.fillStyle = '#F2E7D0';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SECTOR 07', w * 0.5, h * 0.44, w - 72);
        ctx2d.fillStyle = '#E0A63A';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.68, w - 72);
    }, { width: 512, height: 512, roughness: 0.58, metalness: 0.12 });
    mountSurfaceDecal('wt_hatch_stencil', hatchPanel, matStencil, [0.42 * S, 0.58 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.08 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Asymmetric bolted scrap armor patch on +X core flank
    const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.52 * S, 0.64 * S, 0.015 * S, 1, 2.5));
    const corePatch = makeMesh('wt_core_scrap_patch', patchGeo, matTrim);
    mountOnBounds(corePatch, coreMesh, '+x', 0.01 * S, [0, L.coreH * 0.12, 0.05 * S], animGroup);
    corePatch.rotation.x = 0.05;
    patchGeo.dispose();

    // Rear (-Z) steel access ladder for rich back_34 detail
    const ladderBotZ = -(L.baseSpanZ - 0.06 * S);
    const ladderTopZ = -(L.topSpanZ - 0.04 * S);
    const ladderHalfW = 0.22 * S;
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `wt_ladder_rail_${sx > 0 ? 'l' : 'r'}`,
            [sx * ladderHalfW, L.plinthTopY, ladderBotZ - 0.10 * S],
            [sx * ladderHalfW, L.deckTopY + 0.04 * S, ladderTopZ - 0.10 * S],
            0.024 * S, matTrim, { parent: animGroup, embed: 0.03 * S }
        );
    }
    const rungCount = Math.max(7, Math.round(L.shaftH / (0.42 * S)));
    for (let r = 1; r < rungCount; r++) {
        const u = r / rungCount;
        const ry = L.plinthTopY + u * (L.deckY - L.plinthTopY);
        const rz = (ladderBotZ - 0.10 * S) + u * ((ladderTopZ - 0.10 * S) - (ladderBotZ - 0.10 * S));
        makeStrutBetween(`wt_ladder_rung_${r}`, [-ladderHalfW, ry, rz], [ladderHalfW, ry, rz], 0.016 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    }

    // ---- 3. Observation Catwalk Deck, Knee Braces & Railings ----
    const deckBase = markNamedPart(makeMesh('wt_catwalk_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.5)), matFrame));
    deckBase.position.set(0, L.deckY + L.deckH * 0.5, 0);
    animGroup.add(deckBase);

    const deckGrate = makeMesh('wt_deck_grate', makeRoundedBox(L.deckW - 0.22 * S, 0.04 * S, L.deckD - 0.22 * S, 0.012 * S, 1, 2.5), matScrap);
    deckGrate.position.set(0, L.deckTopY + 0.015 * S, 0);
    animGroup.add(deckGrate);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            makeStrutBetween(
                `wt_deck_knee_${tag}`,
                [sx * (L.topSpanX + 0.04 * S), L.deckY - 0.46 * S, sz * (L.topSpanZ + 0.04 * S)],
                [sx * (L.deckW * 0.44), L.deckY + 0.02 * S, sz * (L.deckD * 0.44)],
                0.036 * S, matFrame, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }

    // Perimeter handrail posts & bars (strictly below L.yawPivotY - 0.15 * S)
    const rHalfW = L.deckW * 0.46;
    const rHalfD = L.deckD * 0.46;
    const postPts = [
        [-rHalfW, rHalfD], [0, rHalfD], [rHalfW, rHalfD],
        [rHalfW, 0], [rHalfW, -rHalfD], [0.36 * S, -rHalfD],
        [-0.36 * S, -rHalfD], [-rHalfW, -rHalfD], [-rHalfW, 0]
    ];
    postPts.forEach(([px, pz], idx) => {
        makeStrutBetween(
            `wt_rail_post_${idx + 1}`,
            [px, L.deckTopY, pz],
            [px, L.deckTopY + L.railH, pz],
            0.024 * S, matFrame, { parent: animGroup, embed: 0.03 * S }
        );
    });
    const railSpans = [
        [[-rHalfW, rHalfD], [rHalfW, rHalfD]],
        [[rHalfW, rHalfD], [rHalfW, -rHalfD]],
        [[-rHalfW, rHalfD], [-rHalfW, -rHalfD]],
        [[rHalfW, -rHalfD], [0.36 * S, -rHalfD]],
        [[-0.36 * S, -rHalfD], [-rHalfW, -rHalfD]]
    ];
    railSpans.forEach(([[x0, z0], [x1, z1]], idx) => {
        makeStrutBetween(`wt_handrail_top_${idx + 1}`, [x0, L.deckTopY + L.railH, z0], [x1, L.deckTopY + L.railH, z1], 0.022 * S, matTrim, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`wt_handrail_mid_${idx + 1}`, [x0, L.deckTopY + L.railH * 0.52, z0], [x1, L.deckTopY + L.railH * 0.52, z1], 0.016 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    });

    // Corner warning beacon on front-left rail post (well below yaw sweep)
    const beaconBase = makeMesh('wt_beacon_base', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.05 * S], [0.055 * S, 0.07 * S], [0, 0.07 * S]], 10), matFrame);
    beaconBase.position.set(-rHalfW, L.deckTopY + L.railH, rHalfD);
    const beaconDome = makeMesh('wt_warning_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matBeacon, false);
    beaconDome.position.set(-rHalfW, L.deckTopY + L.railH + 0.095 * S, rHalfD);
    animGroup.add(beaconBase, beaconDome);

    if (hasArmorShield) {
        const shieldW = L.deckW * 0.72;
        const shieldH = L.railH * 0.82;
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(shieldW, shieldH, 0.055 * S, 0.014 * S, 1, 2.5));
        const shieldConfigs = [
            ['front', 0, rHalfD + 0.04 * S, 0, 0.02],
            ['left', rHalfW + 0.04 * S, 0, Math.PI * 0.5, -0.03],
            ['right', -(rHalfW + 0.04 * S), 0, -Math.PI * 0.5, 0.025]
        ];
        shieldConfigs.forEach(([tag, sx, sz, ry, tiltZ]) => {
            const sh = makeMesh(`wt_catwalk_shield_${tag}`, shieldGeo, matScrap);
            sh.position.set(sx, L.deckTopY + shieldH * 0.5 + 0.05 * S, sz);
            sh.rotation.set(0, ry, tiltZ);
            animGroup.add(sh);
        });
        shieldGeo.dispose();
    }

    // ---- 4. Asymmetric Ground Diesel Generator & Power Conduit ----
    if (hasGeneratorAndAntenna) {
        const genX = 1.06 * S;
        const genZ = 0.88 * S;
        const genBody = markNamedPart(makeMesh('wt_fuel_generator', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.52 * S, 0.48 * S, 0.04 * S, 2, 2.5)), matScrap));
        genBody.position.set(genX, L.plinthH + 0.26 * S, genZ);
        animGroup.add(genBody);

        const genCap = makeMesh('wt_gen_tank_cap', makeLatheProfile([[0, 0], [0.06 * S, 0], [0.06 * S, 0.06 * S], [0, 0.06 * S]], 10), matTrim);
        genCap.position.set(genX - 0.14 * S, L.plinthH + 0.51 * S, genZ);
        animGroup.add(genCap);

        const muffler = makeMesh('wt_gen_exhaust', makeLatheProfile([[0, 0], [0.05 * S, 0], [0.065 * S, 0.16 * S], [0.065 * S, 0.34 * S], [0.045 * S, 0.38 * S], [0, 0.38 * S]], 10), matFrame);
        muffler.position.set(genX + 0.20 * S, L.plinthH + 0.50 * S, genZ - 0.08 * S);
        animGroup.add(muffler);

        // Circular pressure gauge dial with clipCircle: true + shape: 'circle'
        const gaugeHousingGeo = makeLatheProfile([[0, 0], [L.rGauge * 1.15, 0], [L.rGauge * 1.15, 0.05 * S], [L.rGauge, 0.065 * S], [0, 0.065 * S]], 14);
        gaugeHousingGeo.rotateX(Math.PI * 0.5);
        const gaugeHousing = makeMesh('wt_gen_gauge_bezel', gaugeHousingGeo, matTrim);
        gaugeHousing.position.set(genX, L.plinthH + 0.32 * S, genZ + 0.24 * S);
        animGroup.add(gaugeHousing);
        gaugeHousingGeo.dispose();

        const matGauge = makeCanvasDecal('mat_wt_gen_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181C22';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.76, h * 0.30);
            ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.10 });
        mountSurfaceDecal('wt_gen_gauge_dial', gaugeHousing, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });

        // Armored power cable snaking from generator up into tower core
        const cableGeo = makeTaperedTube([
            [genX - 0.22 * S, L.plinthH + 0.40 * S, genZ - 0.10 * S],
            [0.72 * S, L.plinthTopY + 0.42 * S, 0.58 * S],
            [0.54 * S, L.plinthTopY + L.coreH * 0.45, 0.28 * S],
            [0.44 * S, L.plinthTopY + L.coreH * 0.85, 0.14 * S],
            [0.24 * S, L.deckY + 0.06 * S, 0.08 * S]
        ], [0.036 * S, 0.034 * S, 0.032 * S, 0.030 * S, 0.028 * S], 18, 8);
        animGroup.add(makeMesh('wt_power_conduit', cableGeo, matFrame));
        cableGeo.dispose();

        // Low-slung side comms box mounted under catwalk (-X, well below yaw sweep)
        const commsBox = makeMesh('wt_side_comms_box', makeRoundedBox(0.36 * S, 0.42 * S, 0.48 * S, 0.03 * S, 1, 2.5), matFrame);
        commsBox.position.set(-(L.deckW * 0.5 + 0.14 * S), L.deckY - 0.12 * S, 0.10 * S);
        animGroup.add(commsBox);
        makeStrutBetween('wt_side_antenna_whip', [-(L.deckW * 0.5 + 0.18 * S), L.deckY + 0.08 * S, 0.10 * S], [-(L.deckW * 0.5 + 0.26 * S), L.deckTopY + L.railH - 0.04 * S, 0.10 * S], [0.020 * S, 0.010 * S], matTrim, { parent: animGroup, embed: 0.02 * S });
    }

    // ---- 5. Static Slew Pedestal & 360° Rotary Spotlight Turret ----
    const pedestalH = L.yawPivotY - L.deckTopY;
    const pedGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestal * 1.24, 0],
        [L.rPedestal * 1.24, 0.10 * S],
        [L.rPedestal * 0.96, 0.16 * S],
        [L.rPedestal * 0.88, pedestalH - 0.08 * S],
        [L.rPedestal * 1.04, pedestalH - 0.05 * S],
        [L.rPedestal * 1.04, pedestalH],
        [0, pedestalH]
    ], 16);
    const pedestal = markNamedPart(makeMesh('wt_turret_pedestal', pedGeo, matFrame));
    pedestal.position.set(0, L.deckTopY, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const turnGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rPedestal * 1.12, -0.02 * S],
        [L.rPedestal * 1.12, 0.12 * S],
        [L.rPedestal * 0.92, 0.16 * S],
        [0, 0.16 * S]
    ], 16);
    turretYawPivot.add(markNamedPart(makeMesh('wt_turntable_collar', turnGeo, matTurntable)));
    turnGeo.dispose();

    const yokeBase = makeMesh('wt_yoke_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.18 * S, 0.14 * S, 0.34 * S, 0.03 * S, 2, 2.5)), matScrap);
    yokeBase.position.set(0, 0.14 * S, 0);
    turretYawPivot.add(yokeBase);

    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.trunnionLocalY + 0.06 * S, 0.22 * S, 0.025 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const arm = makeMesh(`wt_yoke_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matFrame);
        arm.position.set(sx * L.yokeHalfW, L.trunnionLocalY * 0.5 + 0.08 * S, 0);
        turretYawPivot.add(arm);
    }
    armGeo.dispose();

    // Rear battery counterweight & elevation handwheel (rotating with turret_yaw_pivot)
    const batteryBox = makeMesh('wt_turret_battery', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.26 * S, 0.24 * S, 0.03 * S, 2, 2.5)), matScrap);
    batteryBox.position.set(0, 0.24 * S, -0.34 * S);
    turretYawPivot.add(batteryBox);

    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.020 * S, 8, 16);
    wheelRimGeo.rotateY(Math.PI * 0.5);
    const handwheel = makeMesh('wt_elev_handwheel', wheelRimGeo, matTrim);
    handwheel.position.set(L.yokeHalfW + 0.11 * S, L.trunnionLocalY, 0);
    turretYawPivot.add(handwheel);
    wheelRimGeo.dispose();
    makeStrutBetween('wt_handwheel_axle', [L.yokeHalfW, L.trunnionLocalY, 0], [L.yokeHalfW + 0.11 * S, L.trunnionLocalY, 0], 0.028 * S, matFrame, { parent: turretYawPivot, embed: 0.02 * S });

    // Pitch-articulated spotlight drum
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 30] }
    }));

    const drumGeo = makeLatheProfile([
        [0, -L.drumLen * 0.52],
        [L.rDrum * 0.72, -L.drumLen * 0.52],
        [L.rDrum * 0.94, -L.drumLen * 0.36],
        [L.rDrum, -L.drumLen * 0.12],
        [L.rDrum * 1.04, L.drumLen * 0.30],
        [L.rDrum * 1.12, L.drumLen * 0.36],
        [L.rDrum * 1.12, L.drumLen * 0.50],
        [L.rDrum * 0.92, L.drumLen * 0.50],
        [L.rDrum * 0.86, L.drumLen * 0.34],
        [0, L.drumLen * 0.34]
    ], 18);
    drumGeo.rotateX(Math.PI * 0.5);
    const drumMesh = markNamedPart(makeMesh('wt_spotlight_drum', drumGeo, matScrap));
    barrelPitchPivot.add(drumMesh);
    drumGeo.dispose();

    // Emissive searchlight emitter core + clear convex Fresnel dome
    const emitterGeo = makeLatheProfile([
        [0, 0],
        [L.rLens, 0],
        [L.rLens * 0.88, 0.06 * S],
        [0, 0.08 * S]
    ], 16);
    emitterGeo.rotateX(Math.PI * 0.5);
    const emitterMesh = markNamedPart(makeMesh('wt_spotlight_emitter', emitterGeo, matLensCore, false));
    emitterMesh.position.set(0, 0, L.drumLen * 0.33);
    barrelPitchPivot.add(emitterMesh);
    emitterGeo.dispose();

    const glassGeo = new THREE.SphereGeometry(L.rLens * 1.02, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.45);
    glassGeo.rotateX(Math.PI * 0.5);
    const glassMesh = makeMesh('wt_spotlight_glass', glassGeo, matGlass, false);
    glassMesh.position.set(0, 0, L.drumLen * 0.34);
    barrelPitchPivot.add(glassMesh);
    glassGeo.dispose();

    // Protective steel wire cage across front lens
    const cageZ = L.drumLen * 0.48;
    makeStrutBetween('wt_lens_cage_h', [-L.rDrum * 1.02, 0, cageZ], [L.rDrum * 1.02, 0, cageZ], 0.014 * S, matFrame, { parent: barrelPitchPivot, embed: 0.02 * S });
    makeStrutBetween('wt_lens_cage_v', [0, -L.rDrum * 1.02, cageZ + 0.018 * S], [0, L.rDrum * 1.02, cageZ + 0.018 * S], 0.014 * S, matFrame, { parent: barrelPitchPivot, embed: 0.02 * S });

    // Trunnion axle hubs bridging drum to yoke arms
    const trunGeo = makeLatheProfile([[0, -L.yokeHalfW - 0.04 * S], [0.085 * S, -L.yokeHalfW - 0.04 * S], [0.085 * S, L.yokeHalfW + 0.04 * S], [0, L.yokeHalfW + 0.04 * S]], 12);
    trunGeo.rotateZ(Math.PI * 0.5);
    barrelPitchPivot.add(makeMesh('wt_trunnion_axle', trunGeo, matTrim));
    trunGeo.dispose();

    // Rear cooling fins & dual operator aiming handles (back_34 detail)
    const finGeo = makeRoundedBox(0.032 * S, L.rDrum * 1.50, 0.24 * S, 0.008 * S, 1, 2.5);
    for (let f = -1; f <= 1; f++) {
        const fin = makeMesh(`wt_drum_cool_fin_${f + 2}`, finGeo, matFrame);
        fin.position.set(f * 0.14 * S, 0, -L.drumLen * 0.38);
        barrelPitchPivot.add(fin);
    }
    finGeo.dispose();
    for (const sx of [-1, 1]) {
        makeStrutBetween(`wt_aim_handle_${sx > 0 ? 'l' : 'r'}`, [sx * 0.22 * S, -0.06 * S, -L.drumLen * 0.48], [sx * 0.28 * S, -0.14 * S, -L.drumLen * 0.68], 0.022 * S, matTrim, { parent: barrelPitchPivot, embed: 0.025 * S });
    }

    if (hasArmorShield) {
        const visorHood = makeMesh('wt_spotlight_glare_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.rDrum * 2.18, 0.07 * S, 0.34 * S, 0.02 * S, 1, 2.5)), matTrim);
        visorHood.position.set(0, L.rDrum * 1.06, L.drumLen * 0.46);
        visorHood.rotation.x = 0.18;
        barrelPitchPivot.add(visorHood);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.48], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.deckTopY, -L.deckD * 0.36], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', barrelPitchPivot, [0, 0, L.drumFrontZ + 0.08 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([plinth, plinthPad, coreMesh, deckBase], { name: 'col_watchtower_structure', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([turretYawPivot, drumMesh], { name: 'col_spotlight_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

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
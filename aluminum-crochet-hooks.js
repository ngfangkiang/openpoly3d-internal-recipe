// Asset: aluminum_crochet_hooks | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Graduated anodized aluminum crochet hooks on a studio walnut & slate display rack with ergonomic grip and yarn companion options.

export const meta = {
    id: 'aluminum_crochet_hooks',
    name: 'Aluminum Crochet Hooks Set',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'craft_tool_set'],
    sceneTags: ['crochet', 'hooks', 'aluminum', 'craft', 'yarn', 'ecommerce', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'anodized_rainbow', options: ['anodized_rainbow', 'pastel_macaron', 'champagne_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hookCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        hasErgonomicGrips: { type: 'boolean', group: 'structure', default: true },
        hasYarnCompanion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Anodized Rainbow Studio Set',
            values: { colorway: 'anodized_rainbow', accentColor: '', hookCount: 7, hasErgonomicGrips: true, hasYarnCompanion: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Pastel 5-Hook',
            values: { colorway: 'pastel_macaron', accentColor: '', hookCount: 5, hasErgonomicGrips: false, hasYarnCompanion: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Master 9-Hook Champagne Edition',
            values: { colorway: 'champagne_studio', accentColor: '', hookCount: 9, hasErgonomicGrips: true, hasYarnCompanion: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Studio Display',
            values: { colorway: 'anodized_rainbow', accentColor: '#00E5FF', hookCount: 7, hasErgonomicGrips: true, hasYarnCompanion: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Classic Bare Aluminum Set',
            values: { colorway: 'champagne_studio', accentColor: '#FF9E2C', hookCount: 7, hasErgonomicGrips: false, hasYarnCompanion: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['yarn_bowl_organizer', 'stitch_marker_tin', 'bamboo_knitting_needles', 'craft_scissors_shears'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['anodized_rainbow', 'pastel_macaron', 'champagne_studio'], 'anodized_rainbow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rawCount = clampInt(options.hookCount, 5, 9, 7);
    const hookCount = rawCount % 2 === 0 ? rawCount + 1 : rawCount;
    const hasErgonomicGrips = options.hasErgonomicGrips !== undefined ? Boolean(options.hasErgonomicGrips) : true;
    const hasYarnCompanion = options.hasYarnCompanion !== undefined ? Boolean(options.hasYarnCompanion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, hookCount, hasErgonomicGrips, hasYarnCompanion, nightMode, scale: S });

    const PALETTES = {
        anodized_rainbow: {
            hooks: ['#D94350', '#E87A3E', '#D4A24C', '#3B8C5A', '#2F6FD6'],
            grip: '#343A46',
            wood: '#8E5F38',
            plinth: '#262B34',
            brass: '#D4A24C',
            yarn: '#F2E5D3',
            glow: '#00E5FF'
        },
        pastel_macaron: {
            hooks: ['#E88A9E', '#F2B880', '#7EC8A4', '#7EB5E6', '#B39DDB'],
            grip: '#F5EFE6',
            wood: '#B6895B',
            plinth: '#353C47',
            brass: '#DFB668',
            yarn: '#F8D7E0',
            glow: '#FF9E2C'
        },
        champagne_studio: {
            hooks: ['#D4AF6A', '#C99684', '#B8C4D0', '#8C96A4', '#5A6370'],
            grip: '#2B2420',
            wood: '#6E4726',
            plinth: '#21252C',
            brass: '#D4A24C',
            yarn: '#E6D6BE',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.anodized_rainbow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        hookCount,
        footH: 0.028 * S,
        plinthBotY: 0.016 * S,
        plinthW: (0.98 + (hookCount - 5) * 0.045) * S,
        plinthH: 0.13 * S,
        plinthD: 0.56 * S,
        deckH: 0.036 * S,
        rackHalfW: (0.35 + (hookCount - 5) * 0.022) * S,
        rackZ: -0.055 * S,
        rackH: 0.60 * S,
        rackTilt: -0.18
    });

    const plinthTopY = L.plinthBotY + L.plinthH;
    const deckTopY = plinthTopY + L.deckH - 0.006 * S;
    const rackTopY = deckTopY + L.rackH;

    const matPlinth = makeMat('mat_crochet_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matWood = makeMat('mat_crochet_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matBrass = makeMat('mat_crochet_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_crochet_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.58, metalness: 0.02, microKind: 'rubber'
    });
    const matYarn = makeMat('mat_crochet_yarn', 'cloth_accent', {
        color: pal.yarn, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_crochet_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const hookMats = pal.hooks.map((hex, idx) => makeMat(`mat_hook_alu_${idx}`, 'primary_surface', {
        color: hex, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    }));

    const matPlaque = makeCanvasDecal('mat_crochet_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ALUMINUM CROCHET SET', w * 0.5, 58, w - 56);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('ANODIZED 2.5mm - 6.5mm', w * 0.5, 96, w - 56);
        const dotColors = pal.hooks;
        const startX = w * 0.5 - ((dotColors.length - 1) * 42) * 0.5;
        for (let i = 0; i < dotColors.length; i++) {
            ctx2d.fillStyle = dotColors[i];
            ctx2d.beginPath();
            ctx2d.arc(startX + i * 42, 128, 10, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.anodized_rainbow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crochet_plinth) matByName.mat_crochet_plinth.color.set(p.plinth);
        if (matByName.mat_crochet_wood) matByName.mat_crochet_wood.color.set(p.wood);
        if (matByName.mat_crochet_brass) matByName.mat_crochet_brass.color.set(p.brass);
        if (matByName.mat_crochet_grip) matByName.mat_crochet_grip.color.set(p.grip);
        if (matByName.mat_crochet_yarn) matByName.mat_crochet_yarn.color.set(p.yarn);
        for (let i = 0; i < p.hooks.length; i++) {
            const hm = matByName[`mat_hook_alu_${i}`];
            if (hm) hm.color.set(p.hooks[i]);
        }
        if (matByName.mat_crochet_glow) {
            matByName.mat_crochet_glow.color.set(g);
            setDayEmissive(matByName.mat_crochet_glow, g, 0.30);
            setNightEmissive(matByName.mat_crochet_glow, g, 1.45);
        }
        if (matByName.mat_crochet_plaque_decal) {
            setDayEmissive(matByName.mat_crochet_plaque_decal, g, 0.25);
            setNightEmissive(matByName.mat_crochet_plaque_decal, g, 1.20);
        }
    });

    // --- 1. Studio Display Plinth, Corner Feet & Front Spec Plaque ---
    const plinth = markNamedPart(makeMesh(
        'crochet_display_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthBotY + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            foot.position.set(sx * (L.plinthW * 0.41), L.footH * 0.5, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const ledStrip = makeMesh(
        'plinth_led_trim',
        makeRoundedBox(L.plinthW * 0.96, 0.012 * S, L.plinthD * 0.96, 0.004 * S, 2, 2.5),
        matGlow,
        false
    );
    ledStrip.position.set(0, plinthTopY - 0.022 * S, 0);
    animGroup.add(ledStrip);

    const woodDeck = markNamedPart(makeMesh(
        'crochet_walnut_deck',
        makeRoundedBox(L.plinthW * 0.91, L.deckH, L.plinthD * 0.85, 0.014 * S, 2, 2.4),
        matWood
    ));
    woodDeck.position.set(0, plinthTopY + L.deckH * 0.5 - 0.006 * S, 0);
    animGroup.add(woodDeck);

    const plaqueBezel = markNamedPart(makeMesh(
        'crochet_plaque_bezel',
        makeRoundedBox(0.46 * S, 0.105 * S, 0.042 * S, 0.012 * S, 2, 2.6),
        matBrass
    ));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('crochet_plaque_face', plaqueBezel, matPlaque, [0.40 * S, 0.078 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearSerialPanel = makeMesh(
        'plinth_rear_panel',
        makeRecessedPanel(L.plinthW * 0.56, L.plinthH * 0.58, 0.036 * S, 0.022 * S, 0.018 * S, 0.005 * S, { upAxis: '-z' }),
        matBrass
    );
    rearSerialPanel.position.set(0, L.plinthBotY + L.plinthH * 0.5, -L.plinthD * 0.5 + 0.006 * S);
    animGroup.add(rearSerialPanel);

    // --- 2. Inclined Gallery Display Rack & Center Gauge Finial ---
    const uprightPts = [
        [-0.14 * S, -0.015 * S],
        [0.12 * S, -0.015 * S],
        [0.085 * S, 0.09 * S],
        [-0.01 * S, L.rackH - 0.02 * S],
        [-0.10 * S, L.rackH],
        [-0.15 * S, 0.14 * S]
    ];
    const uprightGeo = makeBeveledExtrude(uprightPts, 0.042 * S, 0.008 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    });
    for (const sx of [-1, 1]) {
        const upright = markNamedPart(makeMesh(`rack_upright_${sx > 0 ? 'l' : 'r'}`, uprightGeo, matWood));
        upright.position.set(sx * L.rackHalfW, deckTopY, L.rackZ);
        animGroup.add(upright);

        const capFinial = makeMesh(`rack_cap_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.056 * S, 0.024 * S, 0.105 * S, 0.008 * S, 2, 2.5), matBrass);
        capFinial.position.set(sx * L.rackHalfW, rackTopY + 0.006 * S, L.rackZ - 0.055 * S);
        animGroup.add(capFinial);
    }
    uprightGeo.dispose();

    const rearBrace = makeMesh(
        'rack_rear_brace',
        makeRoundedBox(L.rackHalfW * 2.0 + 0.01 * S, 0.055 * S, 0.032 * S, 0.008 * S, 2, 2.4),
        matBrass
    );
    rearBrace.position.set(0, deckTopY + L.rackH * 0.48, L.rackZ - 0.098 * S);
    animGroup.add(rearBrace);

    const topBridge = makeMesh(
        'rack_top_bridge',
        makeRoundedBox(L.rackHalfW * 2.0 + 0.01 * S, 0.034 * S, 0.050 * S, 0.010 * S, 2, 2.5),
        matWood
    );
    topBridge.position.set(0, rackTopY - 0.028 * S, L.rackZ - 0.068 * S);
    animGroup.add(topBridge);

    // Physically mounted center brass gauge finial on top bridge
    const finialStem = makeMesh(
        'gauge_finial_stem',
        makeLatheProfile([[0, 0], [0.022 * S, 0], [0.016 * S, 0.045 * S], [0.024 * S, 0.075 * S], [0, 0.08 * S]], 12),
        matBrass
    );
    finialStem.position.set(0, rackTopY - 0.018 * S, L.rackZ - 0.068 * S);
    animGroup.add(finialStem);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, rackTopY + 0.085 * S, L.rackZ - 0.068 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gaugeRingGeo = new THREE.TorusGeometry(0.052 * S, 0.012 * S, 8, 20);
    const gaugeRing = makeMesh('gauge_medallion_ring', bakeConvexEdgeHighlight(gaugeRingGeo), matBrass);
    const gaugeGem = makeMesh('gauge_medallion_core', new THREE.OctahedronGeometry(0.024 * S, 0), matGlow, false);
    corePivot.add(gaugeRing, gaugeGem);
    gaugeRingGeo.dispose();

    // --- 3. Tilted Hook Rack Frame & Graduated Anodized Aluminum Crochet Hooks ---
    const hooksFrame = makeGroup('hooks_rack_frame');
    hooksFrame.position.set(0, deckTopY + 0.095 * S, L.rackZ + 0.068 * S);
    hooksFrame.rotation.x = L.rackTilt;
    animGroup.add(hooksFrame);

    const lowerBar = markNamedPart(makeMesh(
        'rack_lower_ledge',
        makeRoundedBox(L.rackHalfW * 2.0 + 0.01 * S, 0.036 * S, 0.086 * S, 0.010 * S, 2, 2.4),
        matWood
    ));
    lowerBar.position.set(0, -0.018 * S, 0);
    hooksFrame.add(lowerBar);

    const upperBar = markNamedPart(makeMesh(
        'rack_upper_cradle',
        makeRoundedBox(L.rackHalfW * 2.0 + 0.01 * S, 0.034 * S, 0.064 * S, 0.010 * S, 2, 2.4),
        matWood
    ));
    upperBar.position.set(0, 0.42 * S, -0.010 * S);
    hooksFrame.add(upperBar);

    const hookSpan = L.rackHalfW * 1.66;
    const pinGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.032 * S], [0.005 * S, 0.038 * S], [0, 0.040 * S]], 8);

    for (let i = 0; i < L.hookCount; i++) {
        const t = L.hookCount > 1 ? i / (L.hookCount - 1) : 0.5;
        const xHook = (t - 0.5) * hookSpan;
        const hookLen = (0.68 + t * 0.18) * S;
        const rShaft = (0.013 + t * 0.010) * S;
        const rNeck = rShaft * 0.62;
        const yThroat = hookLen - 0.105 * S;
        const matHook = hookMats[i % hookMats.length];

        const hookGroup = makeGroup(`crochet_hook_${i + 1}`);
        hookGroup.position.set(xHook, 0, 0.004 * S);
        hooksFrame.add(hookGroup);

        // Main aluminum shaft + tapered throat (watertight closed lathe)
        const shaftPts = [
            [0, -0.004 * S],
            [rShaft * 0.85, -0.002 * S],
            [rShaft * 1.08, 0.012 * S],
            [rShaft, 0.030 * S],
            [rShaft, yThroat - 0.065 * S],
            [rShaft * 0.82, yThroat - 0.025 * S],
            [rNeck, yThroat],
            [0, yThroat + 0.006 * S]
        ];
        const shaftMesh = makeMesh(`hook_${i + 1}_shaft`, makeLatheProfile(shaftPts, 14), matHook);
        hookGroup.add(shaftMesh);

        // Sculpted inline/tapered J-hook head curving forward (+Z)
        const headPts = [
            [0, yThroat - 0.014 * S, 0],
            [0, yThroat + 0.026 * S, -0.003 * S],
            [0, yThroat + 0.068 * S, 0.004 * S],
            [0, yThroat + 0.098 * S, 0.020 * S],
            [0, yThroat + 0.090 * S, 0.039 * S],
            [0, yThroat + 0.064 * S, 0.034 * S]
        ];
        const headRadii = [
            rNeck * 0.98,
            rNeck * 0.90,
            rShaft * 0.96,
            rShaft * 0.86,
            rShaft * 0.56,
            rShaft * 0.34
        ];
        const headMesh = makeMesh(
            `hook_${i + 1}_head`,
            makeTaperedTube(headPts, headRadii, 12, 10, { capEnds: true }),
            matHook
        );
        hookGroup.add(headMesh);

        // Iconic flattened thumb-rest paddle
        const thumbRest = makeMesh(
            `hook_${i + 1}_thumb_rest`,
            makeRoundedBox(rShaft * 2.45, 0.115 * S, rShaft * 1.15, rShaft * 0.34, 2, 2.5),
            matHook
        );
        thumbRest.position.set(0, hookLen * 0.49, 0);
        hookGroup.add(thumbRest);

        // Optional soft-touch ergonomic grip sleeve + brass ferrule
        if (hasErgonomicGrips) {
            const gripTopY = hookLen * 0.36;
            const rGrip = rShaft * 1.72;
            const gripPts = [
                [0, -0.005 * S],
                [rGrip * 0.72, 0.002 * S],
                [rGrip * 1.04, 0.035 * S],
                [rGrip * 0.96, gripTopY * 0.48],
                [rGrip * 0.86, gripTopY * 0.76],
                [rGrip * 0.98, gripTopY - 0.012 * S],
                [rShaft * 1.18, gripTopY],
                [0, gripTopY]
            ];
            const gripMesh = makeMesh(`hook_${i + 1}_ergo_grip`, makeLatheProfile(gripPts, 14), matGrip);
            hookGroup.add(gripMesh);

            const ferrulePts = [
                [0, gripTopY - 0.006 * S],
                [rGrip * 0.94, gripTopY - 0.006 * S],
                [rGrip * 0.92, gripTopY + 0.014 * S],
                [rShaft * 1.16, gripTopY + 0.026 * S],
                [0, gripTopY + 0.026 * S]
            ];
            const ferruleMesh = makeMesh(`hook_${i + 1}_ferrule`, makeLatheProfile(ferrulePts, 12), matBrass);
            hookGroup.add(ferruleMesh);
        }

        // Brass cradle divider pins between adjacent hooks
        if (i < L.hookCount - 1) {
            const nextT = (i + 1) / (L.hookCount - 1);
            const xMid = ((t + nextT) * 0.5 - 0.5) * hookSpan;
            const pinMesh = makeMesh(`rack_divider_pin_${i + 1}`, pinGeo, matBrass);
            pinMesh.rotation.x = Math.PI * 0.5;
            pinMesh.position.set(xMid, 0.42 * S, 0.014 * S);
            hooksFrame.add(pinMesh);
        }
    }
    pinGeo.dispose();

    // --- 4. Optional Yarn Skein & Stitch-Marker Dish Companion ---
    if (hasYarnCompanion) {
        const rYarn = 0.088 * S;
        const yarnX = L.plinthW * 0.34;
        const yarnZ = L.plinthD * 0.25;
        const yarnCenterY = deckTopY + rYarn * 0.86;

        const yarnCore = markNamedPart(makeMesh(
            'companion_yarn_ball',
            makeSmoothBlob(rYarn, { wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.5, scaleX: 1.06, scaleY: 0.92, scaleZ: 1.02, seed: 17 }),
            matYarn
        ));
        yarnCore.position.set(yarnX, yarnCenterY, yarnZ);
        animGroup.add(yarnCore);

        const wrapAngles = [
            [0.25, 0.0, 0.35],
            [-0.45, 0.85, 0.15],
            [0.65, -0.60, -0.30]
        ];
        const wrapGeo = new THREE.TorusGeometry(rYarn * 0.96, 0.013 * S, 6, 20);
        for (let w = 0; w < wrapAngles.length; w++) {
            const band = makeMesh(`companion_yarn_wrap_${w + 1}`, wrapGeo, matYarn);
            band.position.set(yarnX, yarnCenterY, yarnZ);
            band.rotation.set(wrapAngles[w][0], wrapAngles[w][1], wrapAngles[w][2]);
            animGroup.add(band);
        }
        wrapGeo.dispose();

        // Small walnut trinket dish with 3 anodized stitch markers on left front corner
        const dishX = -L.plinthW * 0.35;
        const dishZ = L.plinthD * 0.25;
        const rDish = 0.072 * S;
        const dishPts = [
            [0, -0.004 * S],
            [rDish * 0.72, -0.004 * S],
            [rDish, 0.018 * S],
            [rDish * 1.04, 0.032 * S],
            [rDish * 0.88, 0.032 * S],
            [rDish * 0.65, 0.010 * S],
            [0, 0.010 * S]
        ];
        const dishMesh = markNamedPart(makeMesh('companion_marker_dish', makeLatheProfile(dishPts, 16), matWood));
        dishMesh.position.set(dishX, deckTopY, dishZ);
        animGroup.add(dishMesh);

        const markerGeo = new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 14);
        const markerOffsets = [
            [-0.018 * S, 0.017 * S, -0.010 * S, 1.35, 0.2, 0.1],
            [0.016 * S, 0.019 * S, -0.008 * S, 1.25, -0.3, 0.4],
            [0.002 * S, 0.022 * S, 0.015 * S, 1.10, 0.15, -0.3]
        ];
        for (let m = 0; m < markerOffsets.length; m++) {
            const mo = markerOffsets[m];
            const marker = makeMesh(`stitch_marker_${m + 1}`, markerGeo, hookMats[(m * 2) % hookMats.length]);
            marker.position.set(dishX + mo[0], deckTopY + mo[1], dishZ + mo[2]);
            marker.rotation.set(mo[3], mo[4], mo[5]);
            animGroup.add(marker);
        }
        markerGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, rackTopY + 0.24 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_crochet_set_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}
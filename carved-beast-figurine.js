// Asset: carved_beast_figurine | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: #6 loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi hand-carved guardian totem

export const meta = {
    id: 'carved_beast_figurine',
    name: 'Carved Beast Figurine',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'carved_totem', 'relic_figurine'],
    sceneTags: ['figurine', 'beast', 'carved', 'totem', 'relic', 'loot', 'pickup', 'wood', 'jade', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        materialStyle: {
            type: 'select',
            group: 'style',
            default: 'walnut_wood',
            options: ['walnut_wood', 'imperial_jade', 'obsidian_gilt', 'ivory_bone']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        plinthHeight: { type: 'number', group: 'proportion', default: 0.085, min: 0.05, max: 0.13, step: 0.01 },
        hasRunicInlay: { type: 'boolean', group: 'structure', default: true },
        hasAntlerCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Carved Walnut Guardian',
            values: { materialStyle: 'walnut_wood', accentColor: '', plinthHeight: 0.085, hasRunicInlay: true, hasAntlerCrown: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Ivory Totem',
            values: { materialStyle: 'ivory_bone', accentColor: '', plinthHeight: 0.05, hasRunicInlay: false, hasAntlerCrown: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Imperial Jade Idol',
            values: { materialStyle: 'imperial_jade', accentColor: '', plinthHeight: 0.13, hasRunicInlay: true, hasAntlerCrown: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Awakened Obsidian Spirit',
            values: { materialStyle: 'obsidian_gilt', accentColor: '#00E5FF', plinthHeight: 0.095, hasRunicInlay: true, hasAntlerCrown: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Hornless Timber Sentinel',
            values: { materialStyle: 'walnut_wood', accentColor: '#FF9E2C', plinthHeight: 0.07, hasRunicInlay: true, hasAntlerCrown: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'ancient_stone_pedestal', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCreatureHeadLoft, evalCreatureHeadPoint, makeSculptedPawOrHoof,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const materialStyle = pick(options.materialStyle, ['walnut_wood', 'imperial_jade', 'obsidian_gilt', 'ivory_bone'], 'walnut_wood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plinthHeight = clamp(options.plinthHeight, 0.05, 0.13, 0.085);
    const hasRunicInlay = options.hasRunicInlay !== undefined ? Boolean(options.hasRunicInlay) : true;
    const hasAntlerCrown = options.hasAntlerCrown !== undefined ? Boolean(options.hasAntlerCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ materialStyle, accentColor, plinthHeight, hasRunicInlay, hasAntlerCrown, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: 'epic'
    });

    const PALETTES = {
        walnut_wood: {
            body: '#8D5B34', trim: '#5B371D', plinth: '#3B404A', felt: '#9E2B3B',
            metal: '#D4A24C', claw: '#3B281B', gem: '#FF9E2C', bodyRough: 0.72, micro: 'wood'
        },
        imperial_jade: {
            body: '#3C8F6E', trim: '#255F48', plinth: '#2F343D', felt: '#8F2636',
            metal: '#E2B454', claw: '#D8E8DD', gem: '#00E5FF', bodyRough: 0.42, micro: 'stone'
        },
        obsidian_gilt: {
            body: '#363C47', trim: '#232831', plinth: '#4A4F5A', felt: '#4F2B6B',
            metal: '#E6B84C', claw: '#6F7785', gem: '#00E5FF', bodyRough: 0.46, micro: 'stone'
        },
        ivory_bone: {
            body: '#E5D5BA', trim: '#BFA784', plinth: '#4B3A2C', felt: '#2E5B4C',
            metal: '#C99645', claw: '#8C7456', gem: '#FF3B6B', bodyRough: 0.64, micro: 'horn_bone'
        }
    };
    const pal = PALETTES[materialStyle] || PALETTES.walnut_wood;
    const gemHex = resolveHex(accentColor, pal.gem);

    const plinthH = plinthHeight * S;
    const plinthFootH = plinthH * 0.28;
    const plinthCapH = plinthH * 0.20;
    const plinthCoreH = Math.max(0.022 * S, plinthH - plinthFootH - plinthCapH + 0.012 * S);
    const beastBaseY = plinthH + 0.004 * S;

    const L = strictLayout({
        S,
        plinthH,
        plinthFootH,
        plinthCapH,
        plinthCoreH,
        plinthW: 0.235 * S,
        plinthD: 0.275 * S,
        beastBaseY,
        torsoH: 0.175 * S,
        chestY: beastBaseY + 0.145 * S,
        chestZ: 0.036 * S,
        croupY: beastBaseY + 0.068 * S,
        croupZ: -0.056 * S,
        shoulderX: 0.058 * S,
        haunchX: 0.056 * S,
        headLen: 0.125 * S,
        headW: 0.112 * S,
        headH: 0.104 * S,
        snoutW: 0.072 * S,
        snoutH: 0.062 * S,
        headY: beastBaseY + 0.228 * S,
        headZ: 0.052 * S,
        rEye: 0.0135 * S,
        rCore: 0.022 * S,
        totalCenterY: beastBaseY + 0.145 * S,
        hasRunicInlay,
        hasAntlerCrown
    });

    const matCarvedBody = makeMat('mat_figurine_body', 'wood_natural', {
        color: pal.body, roughness: pal.bodyRough, metalness: 0.03,
        microKind: pal.micro, aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matCarvedTrim = makeMat('mat_figurine_trim', 'secondary_trim', {
        color: pal.trim, roughness: Math.min(0.86, pal.bodyRough + 0.08), metalness: 0.02,
        microKind: pal.micro, aoMode: 'warm'
    });
    const matPlinth = makeMat('mat_figurine_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoMode: 'cool'
    });
    const matFelt = makeMat('mat_figurine_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_figurine_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matClaw = makeMat('mat_figurine_claw', 'organic_skin', {
        color: pal.claw, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone'
    });
    const matGem = makeMat('mat_figurine_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.16,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_figurine_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B221A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = Math.max(4, w * 0.03);
        ctx.strokeRect(w * 0.05, h * 0.08, w * 0.90, h * 0.84);
        ctx.strokeStyle = '#C99645';
        ctx.lineWidth = Math.max(2, w * 0.014);
        ctx.strokeRect(w * 0.10, h * 0.16, w * 0.80, h * 0.68);
        ctx.fillStyle = '#F2CA6B';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.26);
        ctx.lineTo(w * 0.57, h * 0.50);
        ctx.lineTo(w * 0.50, h * 0.74);
        ctx.lineTo(w * 0.43, h * 0.50);
        ctx.closePath();
        ctx.fill();
        for (const sx of [0.24, 0.76]) {
            ctx.beginPath();
            ctx.arc(w * sx, h * 0.50, h * 0.11, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.font = `700 ${Math.round(h * 0.19)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFE39E';
        ctx.fillText('GUARDIAN', w * 0.50, h * 0.52, w * 0.64);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.materialStyle] || PALETTES.walnut_wood;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_figurine_body) {
            matByName.mat_figurine_body.color.set(p.body);
            setBasePbr(matByName.mat_figurine_body, { roughness: p.bodyRough });
        }
        if (matByName.mat_figurine_trim) {
            matByName.mat_figurine_trim.color.set(p.trim);
            setBasePbr(matByName.mat_figurine_trim, { roughness: Math.min(0.86, p.bodyRough + 0.08) });
        }
        if (matByName.mat_figurine_plinth) matByName.mat_figurine_plinth.color.set(p.plinth);
        if (matByName.mat_figurine_felt) matByName.mat_figurine_felt.color.set(p.felt);
        if (matByName.mat_figurine_brass) matByName.mat_figurine_brass.color.set(p.metal);
        if (matByName.mat_figurine_claw) matByName.mat_figurine_claw.color.set(p.claw);
        if (matByName.mat_figurine_gem) {
            matByName.mat_figurine_gem.color.set(g);
            setDayEmissive(matByName.mat_figurine_gem, g, 0.30);
            setNightEmissive(matByName.mat_figurine_gem, g, 1.35);
        }
    });

    // ---- 1. Stepped Carved Plinth ----
    const plinthFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.plinthW * 1.10, L.plinthFootH, L.plinthD * 1.10, 0.012 * S,
        { segments: 2, smoothness: 2.4, taper: 0.94 }
    ));
    const plinthFoot = makeMesh('plinth_foot', plinthFootGeo, matPlinth);
    plinthFoot.position.set(0, L.plinthFootH * 0.5, 0);
    animGroup.add(markNamedPart(plinthFoot));
    plinthFootGeo.dispose();

    const plinthCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.plinthW, L.plinthCoreH, L.plinthD, 0.014 * S,
        { segments: 2, smoothness: 2.35, taper: 0.93 }
    ));
    const plinthCore = makeMesh('plinth_core', plinthCoreGeo, matPlinth);
    plinthCore.position.set(0, L.plinthFootH + L.plinthCoreH * 0.5 - 0.006 * S, 0);
    animGroup.add(markNamedPart(plinthCore));
    plinthCoreGeo.dispose();

    const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.plinthW * 0.92, L.plinthCapH, L.plinthD * 0.92, 0.010 * S,
        { segments: 2, smoothness: 2.45, taper: 0.96 }
    ));
    const plinthCap = makeMesh('plinth_top_cap', plinthCapGeo, matPlinth);
    plinthCap.position.set(0, L.plinthH - L.plinthCapH * 0.5, 0);
    animGroup.add(plinthCap);
    plinthCapGeo.dispose();

    const feltGeo = makeRoundedBox(L.plinthW * 0.78, 0.014 * S, L.plinthD * 0.78, 0.006 * S, { segments: 2, smoothness: 2.5 });
    const feltPad = makeMesh('plinth_velvet_pad', feltGeo, matFelt);
    feltPad.position.set(0, L.plinthH + 0.001 * S, 0);
    animGroup.add(markNamedPart(feltPad));
    feltGeo.dispose();

    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.036 * S, 0.014 * S, 0.004 * S, 2, 2.5));
    const plaqueFrame = makeMesh('plinth_front_plaque', plaqueFrameGeo, matMetal);
    plaqueFrame.position.set(0, L.plinthFootH + L.plinthCoreH * 0.44, L.plinthD * 0.485);
    animGroup.add(markNamedPart(plaqueFrame));
    plaqueFrameGeo.dispose();

    mountSurfaceDecal('plinth_plaque_decal', plaqueFrame, matPlaqueDecal, [0.084 * S, 0.028 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // ---- 2. Carved Seated Guardian Beast Body ----
    const torsoPath = [
        [0, L.croupY - 0.010 * S, L.croupZ - 0.022 * S],
        [0, L.croupY + 0.012 * S, L.croupZ + 0.015 * S],
        [0, L.beastBaseY + 0.112 * S, -0.004 * S],
        [0, L.chestY, L.chestZ],
        [0, L.chestY + 0.056 * S, L.chestZ + 0.014 * S]
    ];
    const torsoStations = [
        { t: 0.00, profile: 'circle', scaleX: 0.036 * S, scaleY: 0.032 * S },
        { t: 0.28, profile: 'circle', scaleX: 0.068 * S, scaleY: 0.058 * S },
        { t: 0.56, profile: 'circle', scaleX: 0.062 * S, scaleY: 0.056 * S },
        { t: 0.82, profile: 'circle', scaleX: 0.074 * S, scaleY: 0.066 * S },
        { t: 1.00, profile: 'circle', scaleX: 0.044 * S, scaleY: 0.042 * S }
    ];
    const torsoGeo = bakeConvexEdgeHighlight(makeLoftSurface(torsoPath, torsoStations, {
        tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    }));
    const beastTorso = makeMesh('beast_torso', torsoGeo, matCarvedBody);
    animGroup.add(markNamedPart(beastTorso));
    torsoGeo.dispose();

    // Sculpted Haunches, Rear Paws & Front Pillar Legs
    const haunchGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.054 * S, {
        wSeg: 12, hSeg: 10, amp: 0.08, freq: 2.2, scaleX: 0.78, scaleY: 1.05, scaleZ: 1.18, seed: 17
    }));
    for (const [idx, sgn] of [1, -1].entries()) {
        const side = sgn > 0 ? 'l' : 'r';
        const haunch = makeMesh(`beast_haunch_${side}`, haunchGeo, matCarvedBody);
        haunch.position.set(sgn * L.haunchX, L.beastBaseY + 0.056 * S, L.croupZ + 0.008 * S);
        haunch.rotation.set(0.18, sgn * 0.14, sgn * -0.08);
        animGroup.add(markNamedPart(haunch));

        const hindShinGeo = makeTaperedTube([
            [sgn * (L.haunchX + 0.008 * S), L.beastBaseY + 0.052 * S, L.croupZ - 0.012 * S],
            [sgn * (L.haunchX + 0.010 * S), L.beastBaseY + 0.026 * S, L.croupZ + 0.018 * S],
            [sgn * (L.haunchX + 0.006 * S), L.beastBaseY + 0.012 * S, L.croupZ + 0.042 * S]
        ], [0.028 * S, 0.022 * S, 0.020 * S], 8, 8);
        animGroup.add(makeMesh(`beast_hind_shin_${side}`, hindShinGeo, matCarvedBody));
        hindShinGeo.dispose();

        const rearPaw = makeSculptedPawOrHoof(`beast_paw_rear_${side}`, 'feline_paw', {
            primary: matCarvedBody, claw: matClaw, pad: matCarvedTrim
        }, { scale: 0.42 * S });
        rearPaw.position.set(sgn * (L.haunchX + 0.008 * S), L.beastBaseY + 0.002 * S, L.croupZ + 0.050 * S);
        rearPaw.rotation.y = sgn * 0.22;
        animGroup.add(rearPaw);

        const forelegGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [sgn * L.shoulderX, L.chestY + 0.006 * S, L.chestZ + 0.006 * S],
            [sgn * (L.shoulderX + 0.004 * S), L.beastBaseY + 0.072 * S, L.chestZ + 0.024 * S],
            [sgn * (L.shoulderX - 0.002 * S), L.beastBaseY + 0.012 * S, L.chestZ + 0.038 * S]
        ], [0.036 * S, 0.027 * S, 0.023 * S], 10, 10));
        animGroup.add(markNamedPart(makeMesh(`beast_foreleg_${side}`, forelegGeo, matCarvedBody)));
        forelegGeo.dispose();

        const frontPaw = makeSculptedPawOrHoof(`beast_paw_front_${side}`, 'feline_paw', {
            primary: matCarvedBody, claw: matClaw, pad: matCarvedTrim
        }, { scale: 0.46 * S });
        frontPaw.position.set(sgn * (L.shoulderX - 0.002 * S), L.beastBaseY + 0.002 * S, L.chestZ + 0.046 * S);
        frontPaw.rotation.y = sgn * 0.12;
        animGroup.add(frontPaw);

        const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [sgn * (L.shoulderX + 0.022 * S), L.chestY + 0.016 * S, L.chestZ + 0.014 * S],
            [sgn * (L.shoulderX + 0.032 * S), L.chestY + 0.002 * S, L.chestZ - 0.012 * S],
            [sgn * (L.shoulderX + 0.024 * S), L.chestY - 0.022 * S, L.chestZ - 0.024 * S]
        ], [0.013 * S, 0.015 * S, 0.008 * S], 8, 6, { profile: 'd_trim' }));
        animGroup.add(makeMesh(`beast_shoulder_scroll_${side}`, scrollGeo, matCarvedTrim));
        scrollGeo.dispose();

        if (idx === 0) {
            // Hero Asymmetric Curled Carved Tail sweeping up right flank & back
            const tailGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                [0, L.croupY - 0.006 * S, L.croupZ - 0.036 * S],
                [-0.048 * S, L.croupY + 0.016 * S, L.croupZ - 0.056 * S],
                [-0.088 * S, L.croupY + 0.068 * S, L.croupZ - 0.038 * S],
                [-0.092 * S, L.croupY + 0.126 * S, L.croupZ + 0.004 * S],
                [-0.068 * S, L.croupY + 0.148 * S, L.croupZ + 0.028 * S]
            ], [0.024 * S, 0.022 * S, 0.019 * S, 0.016 * S, 0.010 * S], 16, 10));
            animGroup.add(markNamedPart(makeMesh('beast_curled_tail', tailGeo, matCarvedBody)));
            tailGeo.dispose();

            const tuftGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.028 * S, {
                wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.8, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.95, seed: 42
            }));
            const tailTuft = makeMesh('beast_tail_tuft', tuftGeo, matCarvedTrim);
            tailTuft.position.set(-0.066 * S, L.croupY + 0.150 * S, L.croupZ + 0.028 * S);
            tailTuft.rotation.set(0.35, 0.25, -0.45);
            animGroup.add(markNamedPart(tailTuft));
            tuftGeo.dispose();
        }
    }
    haunchGeo.dispose();

    // ---- 3. Carved Mane Ruff (360-degree Back & Crown Readability) ----
    const maneAngles = [-145, -105, -65, -25, 25, 65, 105, 145];
    for (let i = 0; i < maneAngles.length; i++) {
        const rad = (maneAngles[i] * Math.PI) / 180;
        const isBack = Math.abs(maneAngles[i]) > 90;
        const rIn = (isBack ? 0.042 : 0.048) * S;
        const rOut = (isBack ? 0.076 : 0.078) * S;
        const lockY = L.chestY + (isBack ? 0.046 : 0.036) * S;
        const sx = Math.sin(rad);
        const cz = Math.cos(rad);
        const lockGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [sx * rIn, lockY + 0.016 * S, L.chestZ + cz * rIn],
            [sx * (rOut * 0.94), lockY - 0.014 * S, L.chestZ + cz * (rOut * 0.94)],
            [sx * rOut, lockY - 0.048 * S, L.chestZ + cz * rOut]
        ], [0.022 * S, 0.018 * S, 0.008 * S], 8, 7));
        animGroup.add(makeMesh(`beast_mane_lock_${i + 1}`, lockGeo, matCarvedTrim));
        lockGeo.dispose();
    }

    // ---- 4. Sculpted Guardian Beast Head & Facial Carvings ----
    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: L.headW,
        craniumH: L.headH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.010 * S,
        browRidge: 0.24,
        orbitIndent: 0.14,
        cheekboneFlare: 0.20
    };
    const headGeo = bakeConvexEdgeHighlight(makeCreatureHeadLoft(headSpec));
    const headMesh = makeMesh('beast_head', headGeo, matCarvedBody);
    headMesh.position.set(0, L.headY, L.headZ);
    animGroup.add(markNamedPart(headMesh));
    headGeo.dispose();

    const toHeadWorld = (pt) => [pt[0], L.headY + pt[1], L.headZ + pt[2]];

    const nosePt = toHeadWorld(evalCreatureHeadPoint(headSpec, 0.94, 14, 0.002 * S));
    const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.019 * S, 0.020 * S, 0.006 * S, 2, 2.3));
    const noseMesh = makeMesh('beast_nose', noseGeo, matCarvedTrim);
    noseMesh.position.set(nosePt[0], nosePt[1], nosePt[2]);
    animGroup.add(noseMesh);
    noseGeo.dispose();

    const jawPt = toHeadWorld(evalCreatureHeadPoint(headSpec, 0.72, 180, -0.004 * S));
    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.snoutW * 0.72, 0.022 * S, 0.056 * S, 0.008 * S, 2, 2.4));
    const jawMesh = makeMesh('beast_lower_jaw', jawGeo, matCarvedBody);
    jawMesh.position.set(jawPt[0], jawPt[1] - 0.004 * S, jawPt[2] + 0.008 * S);
    animGroup.add(jawMesh);
    jawGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(L.rEye, 12, 10);
    const bezelGeo = makeLatheProfile([
        [L.rEye * 0.78, -0.006 * S], [L.rEye * 1.24, -0.004 * S],
        [L.rEye * 1.24, 0.005 * S], [L.rEye * 0.78, 0.006 * S]
    ], 12);
    const fangGeo = makeLatheProfile([
        [0, 0.014 * S], [0.0055 * S, 0.012 * S], [0.0022 * S, 0.002 * S], [0, -0.008 * S]
    ], 8);

    for (const sgn of [1, -1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyePt = toHeadWorld(evalCreatureHeadPoint(headSpec, 0.56, sgn * 48, 0.002 * S));
        const eyeBezel = makeMesh(`beast_eye_bezel_${side}`, bezelGeo, matMetal);
        eyeBezel.position.set(eyePt[0], eyePt[1], eyePt[2]);
        eyeBezel.rotation.set(Math.PI * 0.48, 0, -sgn * 0.42);
        animGroup.add(eyeBezel);

        const eyeMesh = makeMesh(`beast_eye_${side}`, eyeGeo, matGem, false);
        eyeMesh.position.set(eyePt[0] + sgn * 0.002 * S, eyePt[1], eyePt[2] + 0.003 * S);
        animGroup.add(markNamedPart(eyeMesh));

        const browA = toHeadWorld(evalCreatureHeadPoint(headSpec, 0.52, sgn * 18, 0.004 * S));
        const browB = toHeadWorld(evalCreatureHeadPoint(headSpec, 0.46, sgn * 54, 0.008 * S));
        const browC = toHeadWorld(evalCreatureHeadPoint(headSpec, 0.36, sgn * 72, 0.004 * S));
        const browGeo = bakeConvexEdgeHighlight(makeTaperedTube([browA, browB, browC], [0.009 * S, 0.012 * S, 0.007 * S], 8, 6));
        animGroup.add(makeMesh(`beast_brow_${side}`, browGeo, matCarvedTrim));
        browGeo.dispose();

        const earBase = toHeadWorld(evalCreatureHeadPoint(headSpec, 0.24, sgn * 42, -0.010 * S));
        const earGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            earBase,
            [earBase[0] + sgn * 0.022 * S, earBase[1] + 0.026 * S, earBase[2] - 0.014 * S],
            [earBase[0] + sgn * 0.036 * S, earBase[1] + 0.048 * S, earBase[2] - 0.030 * S]
        ], [0.018 * S, 0.014 * S, 0.005 * S], 8, 7, { profile: 'd_trim' }));
        animGroup.add(markNamedPart(makeMesh(`beast_ear_${side}`, earGeo, matCarvedBody)));
        earGeo.dispose();

        const fangMesh = makeMesh(`beast_fang_${side}`, fangGeo, matClaw);
        fangMesh.position.set(sgn * 0.018 * S, jawPt[1] + 0.006 * S, jawPt[2] + 0.024 * S);
        animGroup.add(fangMesh);
    }
    eyeGeo.dispose();
    bezelGeo.dispose();
    fangGeo.dispose();

    // ---- 5. Standard Energy Core Node (`core_pivot`) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.chestY - 0.006 * S, L.chestZ + 0.068 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const coreMesh = makeMesh('beast_spirit_core', coreGeo, matGem, false);
    corePivot.add(markNamedPart(coreMesh));
    coreGeo.dispose();

    // ---- 6. Structure Knob 1: Runic Brass Inlay & Hardware ----
    if (L.hasRunicInlay) {
        const collarPts = [];
        for (let k = 0; k <= 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            collarPts.push([
                Math.sin(ang) * 0.060 * S,
                L.chestY + 0.042 * S - Math.cos(ang) * 0.012 * S,
                L.chestZ + Math.cos(ang) * 0.056 * S
            ]);
        }
        const collarGeo = bakeConvexEdgeHighlight(makeTaperedTube(collarPts, 0.0085 * S, 18, 7, { closed: true }));
        animGroup.add(markNamedPart(makeMesh('beast_brass_collar', collarGeo, matMetal)));
        collarGeo.dispose();

        const chestBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCore * 0.86, -0.010 * S], [L.rCore * 1.48, -0.008 * S],
            [L.rCore * 1.48, 0.006 * S], [L.rCore * 0.86, 0.008 * S]
        ], 12));
        const chestBezel = makeMesh('beast_chest_medallion', chestBezelGeo, matMetal);
        chestBezel.position.set(0, L.chestY - 0.006 * S, L.chestZ + 0.062 * S);
        chestBezel.rotation.x = Math.PI * 0.5;
        animGroup.add(chestBezel);
        chestBezelGeo.dispose();

        const thirdEyePt = toHeadWorld(evalCreatureHeadPoint(headSpec, 0.44, 0, 0.004 * S));
        const thirdEyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
        const thirdEye = makeMesh('beast_forehead_rune', thirdEyeGeo, matGem, false);
        thirdEye.position.set(thirdEyePt[0], thirdEyePt[1], thirdEyePt[2]);
        thirdEye.scale.set(0.75, 1.15, 0.55);
        animGroup.add(thirdEye);
        thirdEyeGeo.dispose();

        const spineStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const t = i / 3;
            const sy = L.chestY + 0.020 * S - t * 0.072 * S;
            const sz = L.chestZ - 0.044 * S - t * 0.062 * S;
            const stud = makeMesh(`beast_spine_stud_${i + 1}`, spineStudGeo, matMetal);
            stud.position.set(0, sy, sz);
            stud.scale.set(0.72, 1.05, 1.25);
            animGroup.add(stud);
        }
        spineStudGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.plinthCoreH * 0.72, 0.026 * S, 0.005 * S, 2, 2.4));
        const cornerPairs = [[1, 1], [-1, 1], [1, -1], [-1, -1]];
        for (let i = 0; i < cornerPairs.length; i++) {
            const [cx, cz] = cornerPairs[i];
            const clasp = makeMesh(`plinth_corner_clasp_${i + 1}`, claspGeo, matMetal);
            clasp.position.set(cx * L.plinthW * 0.46, L.plinthFootH + L.plinthCoreH * 0.44, cz * L.plinthD * 0.46);
            animGroup.add(clasp);
        }
        claspGeo.dispose();

        const backSealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.024 * S, 0.008 * S], [0.016 * S, 0.011 * S], [0, 0.011 * S]
        ], 10));
        const backSeal = makeMesh('plinth_back_seal', backSealGeo, matMetal);
        backSeal.position.set(0, L.plinthFootH + L.plinthCoreH * 0.44, -L.plinthD * 0.485);
        backSeal.rotation.x = -Math.PI * 0.5;
        animGroup.add(backSeal);
        backSealGeo.dispose();
    }

    // ---- 7. Structure Knob 2: Swept Carved Antler Crown ----
    if (L.hasAntlerCrown) {
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.010 * S, -0.006 * S], [0.017 * S, -0.005 * S], [0.017 * S, 0.005 * S], [0.010 * S, 0.006 * S]
        ], 10));
        for (const sgn of [1, -1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const hBase = toHeadWorld(evalCreatureHeadPoint(headSpec, 0.34, sgn * 22, -0.010 * S));
            const hMid = [hBase[0] + sgn * 0.028 * S, hBase[1] + 0.056 * S, hBase[2] - 0.026 * S];
            const hTip = [hBase[0] + sgn * 0.052 * S, hBase[1] + 0.104 * S, hBase[2] - 0.064 * S];

            const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                hBase, hMid, hTip
            ], [0.014 * S, 0.010 * S, 0.004 * S], 12, 8));
            animGroup.add(markNamedPart(makeMesh(`beast_antler_main_${side}`, hornGeo, matClaw)));
            hornGeo.dispose();

            const tineGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                hMid,
                [hMid[0] + sgn * 0.022 * S, hMid[1] + 0.028 * S, hMid[2] + 0.012 * S],
                [hMid[0] + sgn * 0.032 * S, hMid[1] + 0.048 * S, hMid[2] + 0.016 * S]
            ], [0.0085 * S, 0.006 * S, 0.003 * S], 8, 6));
            animGroup.add(makeMesh(`beast_antler_tine_${side}`, tineGeo, matClaw));
            tineGeo.dispose();

            const hornRing = makeMesh(`beast_antler_ring_${side}`, ringGeo, matMetal);
            hornRing.position.set(hBase[0] + sgn * 0.006 * S, hBase[1] + 0.014 * S, hBase[2] - 0.005 * S);
            hornRing.rotation.set(-0.35, 0, -sgn * 0.42);
            animGroup.add(hornRing);
        }
        ringGeo.dispose();
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('pickup_center', animGroup, [0, L.totalCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider([plinthFoot, plinthCore, plinthCap], {
        name: 'col_figurine_plinth', type: 'box', parentNode: animGroup, layer: 'pickup'
    });
    addAutoCollider([beastTorso, headMesh], {
        name: 'col_figurine_beast', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup'
    });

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
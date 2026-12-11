// Asset: arena_boss_archway | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Monumental Arena Boss Archway with vaulted voussoir span, recessed rune alcoves, heraldic frieze,
// optional flanking flame braziers, portcullis spikes, and asymmetric boss war banner + chain trophy.

export const meta = {
    id: 'arena_boss_archway',
    name: 'Arena Boss Archway',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['boss_gate', 'archway_passage', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['arena', 'boss', 'archway', 'gate', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_iron', options: ['obsidian_iron', 'sandstone_gold', 'crimson_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.4, step: 0.2 },
        archHeight: { type: 'number', group: 'proportion', default: 5.4, min: 4.6, max: 6.4, step: 0.2 },
        hasBraziersAndSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Boss Gate', values: { colorway: 'obsidian_iron', accentColor: '', archSpan: 3.6, archHeight: 5.4, hasBraziersAndSpikes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sandstone Trial Arch', values: { colorway: 'sandstone_gold', accentColor: '', archSpan: 3.0, archHeight: 4.6, hasBraziersAndSpikes: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Crimson Colosseum', values: { colorway: 'crimson_citadel', accentColor: '', archSpan: 4.4, archHeight: 6.4, hasBraziersAndSpikes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Lit Boss Gate', values: { colorway: 'obsidian_iron', accentColor: '#FF4E2A', archSpan: 3.6, archHeight: 5.6, hasBraziersAndSpikes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Ruined Triumph Arch', values: { colorway: 'sandstone_gold', accentColor: '#FF9E2C', archSpan: 4.2, archHeight: 5.2, hasBraziersAndSpikes: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arena_flame_brazier', 'boss_arena_pillar', 'arena_iron_portcullis', 'gladiator_trophy_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeFaceted, makeSubdividedSheet,
        makeTaperedTube, makeStrutBetween, placeOnPlinth,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_iron', 'sandstone_gold', 'crimson_citadel'], 'obsidian_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 3.0, 4.4, 3.6);
    const archHeight = clamp(options.archHeight, 4.6, 6.4, 5.4);
    const hasBraziersAndSpikes = options.hasBraziersAndSpikes !== undefined ? Boolean(options.hasBraziersAndSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, archHeight, hasBraziersAndSpikes, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_iron: { stone: '#5B626E', darkStone: '#3B404A', iron: '#2F343D', brass: '#D4A24C', banner: '#9E2A38', glow: '#FF7B29' },
        sandstone_gold: { stone: '#D6BE96', darkStone: '#9B815D', iron: '#48433E', brass: '#E2B44B', banner: '#2E5E8A', glow: '#FF9E2C' },
        crimson_citadel: { stone: '#7C7476', darkStone: '#4D4548', iron: '#343138', brass: '#D8A24A', banner: '#B8283C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rArch = archSpan * 0.5 * S;
    const headerThick = 1.08 * S;
    const pierW = 1.38 * S;
    const pierD = 1.56 * S;
    const pierBaseH = 0.62 * S;
    const pierH = Math.max(1.55 * S, archHeight * S - rArch - headerThick);
    const pierCenterX = rArch + pierW * 0.5;
    const totalArchW = (rArch + pierW) * 2;
    const plinthW = totalArchW + 1.95 * S;
    const plinthD = pierD + 1.45 * S;
    const plinthH = 0.28 * S;
    const spandrelD = pierD * 0.84;

    const L = strictLayout({
        S,
        rArch,
        headerThick,
        pierW,
        pierD,
        pierBaseH,
        pierH,
        pierCenterX,
        totalArchW,
        plinthW,
        plinthD,
        plinthH,
        spandrelD,
        spandrelH: rArch + headerThick,
        entablatureH: 0.42 * S,
        merlonH: 0.58 * S,
        hasBraziersAndSpikes
    });

    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: roleProfile.roughnessLadder.primary || 0.88,
        metalness: 0.02,
        weathering: 'subtle'
    });
    const matDarkStone = makeMat('mat_arch_dark_stone', 'stone_mineral', {
        color: pal.darkStone,
        roughness: 0.90,
        metalness: 0.04,
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_arch_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matBanner = makeMat('mat_arch_banner', 'cloth_accent', {
        color: pal.banner,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'cloth_fold',
        side: THREE.DoubleSide
    });
    const matGlow = makeMat('mat_arch_ember_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_dark_stone) matByName.mat_arch_dark_stone.color.set(p.darkStone);
        if (matByName.mat_arch_iron) matByName.mat_arch_iron.color.set(p.iron);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_arch_banner) matByName.mat_arch_banner.color.set(p.banner);
        if (matByName.mat_arch_ember_glow) {
            matByName.mat_arch_ember_glow.color.set(g);
            setDayEmissive(matByName.mat_arch_ember_glow, g, 0.38);
            setNightEmissive(matByName.mat_arch_ember_glow, g, 1.65);
        }
    });

    // 1. Stepped Plinth & Threshold Paving
    const plinth = markNamedPart(makeMesh(
        'archway_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45),
        matDarkStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const thresholdSlab = markNamedPart(makeMesh(
        'archway_threshold_slab',
        makeRoundedBox(L.rArch * 2 + 0.56 * S, 0.12 * S, L.pierD + 0.36 * S, 0.03 * S, 2, 2.5),
        matStone
    ));
    thresholdSlab.position.set(0, L.plinthH + 0.04 * S, 0);
    animGroup.add(thresholdSlab);

    const paverGeo = makeRoundedBox(0.86 * S, 0.07 * S, 0.42 * S, 0.025 * S, 1, 2.45);
    for (const sz of [-1, 1]) {
        for (let pi = -1; pi <= 1; pi++) {
            const paver = makeMesh(`archway_paver_${sz > 0 ? 'f' : 'b'}_${pi + 2}`, paverGeo, pi === 0 ? matStone : matDarkStone);
            paver.position.set(pi * 0.98 * S, L.plinthH + 0.025 * S, sz * (L.pierD * 0.5 + 0.42 * S));
            paver.rotation.y = (rand() - 0.5) * 0.04;
            animGroup.add(paver);
        }
    }
    paverGeo.dispose();

    // 2. Twin Tapered Monumental Piers + Corner Quoins + Recessed Rune Alcoves (Front & Back)
    const pierBaseY = L.plinthH - 0.02 * S;
    const shaftBaseY = pierBaseY + L.pierBaseH - 0.03 * S;
    const shaftH = L.pierH - L.pierBaseH + 0.03 * S;
    const springY = pierBaseY + L.pierH;

    const pierPedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.24 * S, L.pierBaseH, L.pierD + 0.24 * S, 0.06 * S, 2, 2.5, 0.95));
    const pierShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, shaftH, L.pierD, 0.07 * S, 2, 2.45, 0.92));
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.28 * S, 0.26 * S, L.pierD + 0.28 * S, 0.05 * S, 2, 2.5));
    const quoinGeo = makeRoundedBox(0.32 * S, 0.24 * S, 0.30 * S, 0.03 * S, 1, 2.5);
    const alcoveGeo = makeRecessedPanel(0.54 * S, 1.08 * S, 0.22 * S, 0.08 * S, 0.11 * S, 0.02 * S);
    const runeSlitGeo = makeRoundedBox(0.14 * S, 0.72 * S, 0.05 * S, 0.015 * S, 1, 2.5);
    const buttressGeo = makeRoundedBox(0.38 * S, shaftH * 0.78, 0.34 * S, 0.04 * S, 1, 2.5, 0.72);

    const alcoveY = shaftBaseY + shaftH * 0.52;
    const taperAtAlcove = 1 - 0.08 * 0.52;
    const slopeZ = Math.atan2(L.pierD * 0.5 * 0.08, shaftH);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierCenterX;

        const ped = markNamedPart(makeMesh(`arch_pier_pedestal_${tag}`, pierPedGeo, matDarkStone));
        ped.position.set(px, pierBaseY + L.pierBaseH * 0.5, 0);
        animGroup.add(ped);

        const shaft = markNamedPart(makeMesh(`arch_pier_shaft_${tag}`, pierShaftGeo, matStone));
        shaft.position.set(px, shaftBaseY + shaftH * 0.5, 0);
        animGroup.add(shaft);

        const cap = markNamedPart(makeMesh(`arch_pier_capital_${tag}`, pierCapGeo, matDarkStone));
        cap.position.set(px, springY - 0.08 * S, 0);
        animGroup.add(cap);

        // Stepped outer corner quoins
        for (let qi = 0; qi < 4; qi++) {
            const qFrac = (qi + 0.5) / 4;
            const qTaper = 1 - 0.08 * qFrac;
            const qy = shaftBaseY + shaftH * qFrac;
            for (const sz of [-1, 1]) {
                const quoin = makeMesh(`arch_quoin_${tag}_${qi + 1}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, qi % 2 === 0 ? matDarkStone : matStone);
                quoin.position.set(
                    px + sgn * (L.pierW * 0.5 * qTaper - 0.08 * S),
                    qy,
                    sz * (L.pierD * 0.5 * qTaper - 0.07 * S)
                );
                animGroup.add(quoin);
            }
        }

        // Front & Back recessed rune alcoves
        for (const sz of [-1, 1]) {
            const zFace = sz * (L.pierD * 0.5 * taperAtAlcove + 0.03 * S);
            const ry = sz > 0 ? 0 : Math.PI;
            const alcove = makeMesh(`arch_rune_alcove_${tag}_${sz > 0 ? 'f' : 'b'}`, alcoveGeo, matDarkStone);
            alcove.position.set(px, alcoveY, zFace);
            alcove.rotation.set(0, ry, 0);
            alcove.rotateX(-slopeZ);
            animGroup.add(alcove);

            const slit = makeMesh(`arch_rune_core_${tag}_${sz > 0 ? 'f' : 'b'}`, runeSlitGeo, matGlow, false);
            slit.position.set(px, alcoveY, zFace + sz * 0.015 * S);
            slit.rotation.set(0, ry, 0);
            slit.rotateX(-slopeZ);
            animGroup.add(slit);
        }

        // Back-3/4 outer stepped buttress rib for rear silhouette depth
        const buttress = makeMesh(`arch_rear_buttress_${tag}`, buttressGeo, matDarkStone);
        buttress.position.set(px + sgn * (L.pierW * 0.34), shaftBaseY + shaftH * 0.39, -(L.pierD * 0.5 + 0.08 * S));
        animGroup.add(buttress);
    }
    pierPedGeo.dispose();
    pierShaftGeo.dispose();
    pierCapGeo.dispose();
    quoinGeo.dispose();
    alcoveGeo.dispose();
    runeSlitGeo.dispose();
    buttressGeo.dispose();

    // 3. Vaulted Arch Spandrel + Voussoir Blocks + Keystone + Iron Bands
    const spandrelHalfW = L.rArch + L.pierW * 0.92;
    const spandrelPts = [
        [L.rArch, 0],
        [spandrelHalfW, 0],
        [spandrelHalfW, L.spandrelH],
        [-spandrelHalfW, L.spandrelH],
        [-spandrelHalfW, 0],
        [-L.rArch, 0]
    ];
    const arcSteps = 16;
    for (let ai = 1; ai < arcSteps; ai++) {
        const ang = Math.PI * (1 - ai / arcSteps);
        spandrelPts.push([Math.cos(ang) * L.rArch, Math.sin(ang) * L.rArch]);
    }
    const spandrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spandrelPts, L.spandrelD, 0.05 * S, {
        axis: 'z',
        cornerRadius: 0.03 * S,
        bevelSegments: 2
    }));
    const spandrel = markNamedPart(makeMesh('arch_vault_spandrel', spandrelGeo, matStone));
    spandrel.position.set(0, springY - 0.03 * S, 0);
    animGroup.add(spandrel);

    // Sculpted Radial Voussoir Wedges (Front & Back Proud Ring)
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.36 * S, L.spandrelD + 0.14 * S, 0.035 * S, 1, 2.5, 0.84));
    for (let vi = 1; vi <= 6; vi++) {
        const ang = Math.PI * (vi / 7);
        const rMid = L.rArch + 0.14 * S;
        const vx = Math.cos(ang) * rMid;
        const vy = springY - 0.03 * S + Math.sin(ang) * rMid;
        const vMesh = makeMesh(`arch_voussoir_${vi}`, voussoirGeo, vi % 2 === 0 ? matDarkStone : matStone);
        vMesh.position.set(vx, vy, 0);
        vMesh.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(vMesh);
    }
    voussoirGeo.dispose();

    // Central Crown Keystone
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.72 * S, L.spandrelD + 0.24 * S, 0.045 * S, 2, 2.55, 1.24));
    const keystone = markNamedPart(makeMesh('arch_crown_keystone', keystoneGeo, matDarkStone));
    keystone.position.set(0, springY + L.rArch + 0.16 * S, 0);
    animGroup.add(keystone);

    // Iron Reinforcement Straps + Oversized Chunky Rivets on Spandrel
    const strapGeo = makeRoundedBox(0.24 * S, L.headerThick * 0.88, L.spandrelD + 0.10 * S, 0.025 * S, 1, 2.5);
    const rRivet = 0.045 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const sgn of [-1, 1]) {
        const sx = sgn * (L.rArch * 0.76);
        const sy = springY + L.spandrelH - L.headerThick * 0.46;
        const strap = makeMesh(`arch_iron_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matIron);
        strap.position.set(sx, sy, 0);
        animGroup.add(strap);
        for (const sz of [-1, 1]) {
            for (const dy of [-0.26 * S, 0.26 * S]) {
                const riv = makeMesh(`arch_rivet_${sgn > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${dy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
                riv.position.set(sx, sy + dy, sz * (L.spandrelD * 0.5 + 0.06 * S));
                animGroup.add(riv);
            }
        }
    }
    strapGeo.dispose();
    rivetGeo.dispose();

    // 4. Stepped Entablature, Battlemented Parapet & 512px Heraldic Boss Crest Plaque
    const entabY = springY + L.spandrelH - 0.04 * S;
    const entabW = spandrelHalfW * 2 + 0.44 * S;
    const entabD = L.spandrelD + 0.34 * S;
    const entablature = markNamedPart(makeMesh(
        'arch_entablature_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(entabW, L.entablatureH, entabD, 0.06 * S, 2, 2.5)),
        matDarkStone
    ));
    entablature.position.set(0, entabY + L.entablatureH * 0.5, 0);
    animGroup.add(entablature);

    const parapetTopY = entabY + L.entablatureH - 0.03 * S;
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, L.merlonH, entabD * 0.74, 0.05 * S, 2, 2.5, 0.90));
    const merlonCapGeo = makeRoundedBox(0.84 * S, 0.11 * S, entabD * 0.80, 0.025 * S, 1, 2.5);
    const merlonSpan = entabW - 1.1 * S;
    for (let mi = 0; mi < 5; mi++) {
        const mx = -merlonSpan * 0.5 + (mi / 4) * merlonSpan;
        const mScaleY = mi === 2 ? 1.28 : 1.0;
        const merlon = makeMesh(`arch_battlement_merlon_${mi + 1}`, merlonGeo, matStone);
        merlon.scale.set(1, mScaleY, 1);
        merlon.position.set(mx, parapetTopY + L.merlonH * mScaleY * 0.5, 0);
        animGroup.add(merlon);

        const mCap = makeMesh(`arch_merlon_cap_${mi + 1}`, merlonCapGeo, mi === 2 ? matBrass : matIron);
        mCap.position.set(mx, parapetTopY + L.merlonH * mScaleY + 0.04 * S, 0);
        animGroup.add(mCap);
    }
    merlonGeo.dispose();
    merlonCapGeo.dispose();

    // Central Frieze Crest Plaque + 512px Heraldic Boss Motif Decal
    const crestPlaque = markNamedPart(makeMesh(
        'arch_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.88 * S, 0.20 * S, 0.04 * S, 2, 2.5)),
        matIron
    ));
    crestPlaque.position.set(0, entabY + L.entablatureH * 0.42, entabD * 0.5 + 0.06 * S);
    animGroup.add(crestPlaque);

    const crestDecalMat = makeCanvasDecal('mat_arch_boss_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.iron,
            primaryColor: pal.brass,
            accentColor: pal.banner
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.72, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.28, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();
    }, {
        width: 512,
        height: 512,
        roughness: 0.34,
        metalness: 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });
    mountSurfaceDecal('arch_crest_decal', crestPlaque, crestDecalMat, [0.96 * S, 0.70 * S], {
        face: '+z',
        surfaceOffset: 0.014 * S,
        parent: animGroup
    });

    // Sculpted Bronze Crown Horns flanking central merlon
    for (const sgn of [-1, 1]) {
        const hornPts = [
            [sgn * 0.36 * S, parapetTopY + L.merlonH * 0.72, 0],
            [sgn * 0.74 * S, parapetTopY + L.merlonH * 1.15, 0.08 * S],
            [sgn * 0.92 * S, parapetTopY + L.merlonH * 1.62, 0.14 * S]
        ];
        const horn = makeMesh(
            `arch_crown_horn_${sgn > 0 ? 'l' : 'r'}`,
            makeTaperedTube(hornPts, [0.11 * S, 0.075 * S, 0.025 * S], 10, 8),
            matBrass
        );
        animGroup.add(horn);
    }

    // 5. Structure Toggle: Flanking Flame Braziers, Portcullis Spikes & Hero Asymmetry (Banner + Chain)
    if (L.hasBraziersAndSpikes) {
        // 5A. Twin Flanking Flame Braziers strictly clamped inside plinth
        const rBrazier = 0.34 * S;
        const brazierProfile = [
            [0, 0],
            [rBrazier * 0.85, 0],
            [rBrazier * 0.72, 0.16 * S],
            [rBrazier * 0.42, 0.34 * S],
            [rBrazier * 0.36, 0.74 * S],
            [rBrazier * 0.92, 0.96 * S],
            [rBrazier * 1.04, 1.16 * S],
            [rBrazier * 0.82, 1.18 * S],
            [0, 1.02 * S]
        ];
        const brazierGeo = makeLatheProfile(brazierProfile, 12);
        const emberGeo = makeFaceted(makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.05, scaleY: 1.38, scaleZ: 1.05 }));
        const flameTipGeo = makeFaceted(new THREE.ConeGeometry(0.14 * S, 0.42 * S, 6));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const brazier = markNamedPart(makeMesh(`arch_flame_brazier_${tag}`, brazierGeo, matIron));
            placeOnPlinth(brazier, plinth, {
                xRatio: sgn * 0.88,
                zRatio: 0.62,
                margin: 0.12 * S,
                embed: 0.03 * S
            });
            animGroup.add(brazier);

            const ember = makeMesh(`arch_brazier_ember_${tag}`, emberGeo, matGlow, false);
            ember.position.set(brazier.position.x, brazier.position.y + 1.14 * S, brazier.position.z);
            animGroup.add(ember);

            const flame = makeMesh(`arch_brazier_flame_${tag}`, flameTipGeo, matGlow, false);
            flame.position.set(brazier.position.x, brazier.position.y + 1.44 * S, brazier.position.z);
            animGroup.add(flame);
        }
        brazierGeo.dispose();
        emberGeo.dispose();
        flameTipGeo.dispose();

        // 5B. Upper Iron Portcullis Cross-Bar & Raised Spikes under Arch Soffit
        const portY = springY + L.rArch * 0.72;
        const portSpanW = Math.sqrt(Math.max(0.2, L.rArch * L.rArch - (L.rArch * 0.72) ** 2)) * 2 + 0.16 * S;
        const portBeam = markNamedPart(makeMesh(
            'arch_portcullis_beam',
            makeRoundedBox(portSpanW, 0.16 * S, 0.18 * S, 0.025 * S, 1, 2.5),
            matIron
        ));
        portBeam.position.set(0, portY, 0);
        animGroup.add(portBeam);

        const spikeGeo = makeFaceted(new THREE.ConeGeometry(0.065 * S, 0.54 * S, 6));
        spikeGeo.rotateX(Math.PI);
        for (let si = 0; si < 5; si++) {
            const sx = -portSpanW * 0.36 + (si / 4) * portSpanW * 0.72;
            const spike = makeMesh(`arch_portcullis_spike_${si + 1}`, spikeGeo, matIron);
            spike.position.set(sx, portY - 0.28 * S, 0);
            animGroup.add(spike);
        }
        spikeGeo.dispose();

        // 5C. Hero Asymmetry — Left Pier Hanging Boss War Banner
        const bannerX = L.pierCenterX + L.pierW * 0.5 + 0.42 * S;
        const bannerTopY = springY - 0.14 * S;
        makeStrutBetween(
            'arch_banner_arm_l',
            [L.pierCenterX + L.pierW * 0.38, bannerTopY, 0],
            [bannerX + 0.42 * S, bannerTopY, 0],
            0.042 * S,
            matIron,
            { parent: animGroup, embed: 0.04 * S }
        );
        makeStrutBetween(
            'arch_banner_brace_l',
            [L.pierCenterX + L.pierW * 0.40, bannerTopY - 0.58 * S, 0],
            [bannerX + 0.16 * S, bannerTopY, 0],
            0.032 * S,
            matIron,
            { parent: animGroup, embed: 0.03 * S }
        );

        const bannerLen = Math.min(2.15 * S, shaftH * 0.86);
        const bannerSheet = markNamedPart(makeMesh(
            'arch_war_banner_l',
            makeSubdividedSheet(0.66 * S, bannerLen, 0.03 * S, {
                segX: 8,
                segY: 12,
                topWidthRatio: 1.0,
                bottomWidthRatio: 0.78,
                curveZ: 0.09 * S,
                pleatAmp: 0.035 * S,
                pleatCount: 3,
                centered: false
            }),
            matBanner
        ));
        bannerSheet.position.set(bannerX, bannerTopY - 0.04 * S, 0);
        animGroup.add(bannerSheet);

        const bannerTrim = makeMesh('arch_banner_hem_trim', makeRoundedBox(0.56 * S, 0.09 * S, 0.07 * S, 0.02 * S, 1, 2.5), matBrass);
        bannerTrim.position.set(bannerX, bannerTopY - 0.08 * S, 0);
        animGroup.add(bannerTrim);

        // 5D. Hero Asymmetry — Right Pier Draped Iron Chain & Mooring Bollard
        const bollardX = -(L.pierCenterX + L.pierW * 0.5 + 0.56 * S);
        const bollard = markNamedPart(makeMesh(
            'arch_chain_bollard_r',
            makeRoundedBox(0.32 * S, 0.64 * S, 0.32 * S, 0.05 * S, 1, 2.5, 0.88),
            matIron
        ));
        bollard.position.set(bollardX, L.plinthH + 0.29 * S, -0.18 * S);
        animGroup.add(bollard);

        const rChain = 0.042 * S;
        const chainPts = [
            [-(L.pierCenterX + L.pierW * 0.44), shaftBaseY + shaftH * 0.76, -0.18 * S],
            [-(L.pierCenterX + L.pierW * 0.5 + 0.22 * S), shaftBaseY + shaftH * 0.34, -0.18 * S],
            [bollardX, L.plinthH + 0.52 * S, -0.18 * S]
        ];
        const chainMesh = markNamedPart(makeMesh(
            'arch_iron_chain_r',
            makeTaperedTube(chainPts, rChain, 14, 6),
            matIron
        ));
        animGroup.add(chainMesh);

        const ringBolt = makeMesh('arch_chain_ring_r', new THREE.TorusGeometry(0.11 * S, 0.032 * S, 6, 12), matBrass);
        ringBolt.position.set(-(L.pierCenterX + L.pierW * 0.48), shaftBaseY + shaftH * 0.76, -0.18 * S);
        ringBolt.rotation.y = Math.PI * 0.5;
        animGroup.add(ringBolt);
    }

    // 6. Standard Sockets & Passable 3-Box Analytical Architecture Colliders
    const roofTopY = parapetTopY + L.merlonH * 1.28 + 0.12 * S;
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.08 * S, L.plinthD * 0.5 + 0.25 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, springY + L.rArch * 0.5, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_arch_pier_l',
        type: 'box',
        parentNode: animGroup,
        center: [L.pierCenterX, L.plinthH + L.pierH * 0.5, 0],
        halfExtents: [L.pierW * 0.56, L.pierH * 0.5, L.pierD * 0.56],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arch_pier_r',
        type: 'box',
        parentNode: animGroup,
        center: [-L.pierCenterX, L.plinthH + L.pierH * 0.5, 0],
        halfExtents: [L.pierW * 0.56, L.pierH * 0.5, L.pierD * 0.56],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arch_lintel',
        type: 'box',
        parentNode: animGroup,
        center: [0, springY + L.spandrelH * 0.62, 0],
        halfExtents: [entabW * 0.5, (L.spandrelH * 0.45 + L.entablatureH + L.merlonH) * 0.5, entabD * 0.5],
        layer: 'architecture'
    });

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
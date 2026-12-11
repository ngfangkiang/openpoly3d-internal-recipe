// Asset: pentakill_trophy | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Blueprint: 5-star esports championship chalice on stepped rubber plinth with 5 kill-pip gems,
// swept wing handles, floating pentagram energy core, and orbiting 5-star crown.

export const meta = {
    id: 'pentakill_trophy',
    name: 'Pentakill Championship Trophy',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'esports_award'],
    sceneTags: ['trophy', 'pentakill', 'esports', 'award', 'championship', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'championship_gold', options: ['championship_gold', 'obsidian_crimson', 'hextech_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupHeight: { type: 'number', group: 'proportion', default: 0.66, min: 0.56, max: 0.80, step: 0.06 },
        hasOrbitCrown: { type: 'boolean', group: 'structure', default: true },
        hasWingHandles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Championship Gold',
            values: { colorway: 'championship_gold', accentColor: '', cupHeight: 0.66, hasOrbitCrown: true, hasWingHandles: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Cobalt Cup',
            values: { colorway: 'hextech_cobalt', accentColor: '', cupHeight: 0.56, hasOrbitCrown: false, hasWingHandles: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Finals Relic',
            values: { colorway: 'championship_gold', accentColor: '#FF9E2C', cupHeight: 0.80, hasOrbitCrown: true, hasWingHandles: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Arena Crimson',
            values: { colorway: 'obsidian_crimson', accentColor: '#FF3B6B', cupHeight: 0.68, hasOrbitCrown: true, hasWingHandles: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Winged Obsidian Chalice',
            values: { colorway: 'obsidian_crimson', accentColor: '#00E5FF', cupHeight: 0.62, hasOrbitCrown: false, hasWingHandles: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['esports_mvp_medal', 'gaming_headset_stand', 'ranked_tier_crest', 'championship_banner_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['championship_gold', 'obsidian_crimson', 'hextech_cobalt'], 'championship_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupHeight = clamp(options.cupHeight, 0.56, 0.80, 0.66);
    const hasOrbitCrown = options.hasOrbitCrown !== undefined ? Boolean(options.hasOrbitCrown) : true;
    const hasWingHandles = options.hasWingHandles !== undefined ? Boolean(options.hasWingHandles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cupHeight, hasOrbitCrown, hasWingHandles, nightMode, scale: S });

    const PALETTES = {
        championship_gold: { metal: '#D4A24C', frame: '#EDE4D6', plinth: '#23262F', stone: '#363C47', glow: '#FF9E2C' },
        obsidian_crimson: { metal: '#B8C4D0', frame: '#2E2A36', plinth: '#1E1B24', stone: '#3A3240', glow: '#FF3B6B' },
        hextech_cobalt: { metal: '#D9B15F', frame: '#2F6FD6', plinth: '#1E2634', stone: '#2D3A4E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.championship_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.68 * S,
        plinthBaseH: 0.14 * S,
        plinthD: 0.56 * S,
        plinthTopW: 0.54 * S,
        plinthTopH: 0.095 * S,
        plinthTopD: 0.44 * S,
        stemH: 0.24 * S,
        rStemBase: 0.15 * S,
        rStemWaist: 0.068 * S,
        rStemTop: 0.125 * S,
        cupH: cupHeight * S,
        rCupBase: 0.135 * S,
        rCupBelly: 0.24 * S,
        rCupRim: 0.285 * S,
        rOrbit: 0.40 * S,
        rCoreStar: 0.135 * S
    });

    const plinthTopY = L.plinthBaseH + L.plinthTopH;
    const stemBaseY = plinthTopY - 0.012 * S;
    const cupBaseY = stemBaseY + L.stemH - 0.018 * S;
    const cupRimY = cupBaseY + L.cupH;
    const coreY = cupRimY + 0.11 * S;

    const matMetal = makeMat('mat_trophy_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matFrame = makeMat('mat_trophy_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.36, metalness: 0.12, hdrClearcoat: 0.60
    });
    const matPlinth = makeMat('mat_trophy_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matStone = makeMat('mat_trophy_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.76, metalness: 0.06, microKind: 'stone'
    });
    const matGlass = makeMat('mat_trophy_glass', 'glass_clear', {
        color: '#9AE6FF', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.40, depthWrite: false
    });
    const matGlow = makeMat('mat_trophy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.championship_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_trophy_metal) matByName.mat_trophy_metal.color.set(p.metal);
        if (matByName.mat_trophy_frame) matByName.mat_trophy_frame.color.set(p.frame);
        if (matByName.mat_trophy_plinth) matByName.mat_trophy_plinth.color.set(p.plinth);
        if (matByName.mat_trophy_stone) matByName.mat_trophy_stone.color.set(p.stone);
        if (matByName.mat_trophy_glow) {
            matByName.mat_trophy_glow.color.set(g);
            setDayEmissive(matByName.mat_trophy_glow, g, 0.40);
            setNightEmissive(matByName.mat_trophy_glow, g, 1.55);
        }
    });

    const smooth = roleProfile.smoothness;

    // 1. Stepped Plinth & Corner Feet
    const plinthBase = markNamedPart(makeMesh(
        'trophy_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.028 * S, 3, smooth),
        matPlinth
    ));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);

    const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.009 * S, 2, smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.39), 0.014 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthTrim = makeMesh(
        'plinth_trim_band',
        makeRoundedBox(L.plinthTopW + 0.036 * S, 0.026 * S, L.plinthTopD + 0.036 * S, 0.010 * S, 2, smooth),
        matMetal
    );
    plinthTrim.position.set(0, L.plinthBaseH + 0.006 * S, 0);
    animGroup.add(plinthTrim);

    const plinthUpper = markNamedPart(makeMesh(
        'trophy_plinth_upper',
        makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.024 * S, 3, smooth),
        matFrame
    ));
    plinthUpper.position.set(0, L.plinthBaseH + L.plinthTopH * 0.5, 0);
    animGroup.add(plinthUpper);

    // 2. Front Plaque Console + 5 Pentakill Pip Gems + Rear Spec Plate
    const plaqueBezel = markNamedPart(makeMesh(
        'trophy_plaque_bezel',
        makeRoundedBox(0.35 * S, 0.092 * S, 0.040 * S, 0.011 * S, 2, 2.55),
        matMetal
    ));
    mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_trophy_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PENTAKILL', w * 0.5, h * 0.44, w - 56);
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 5; i++) {
            const cx = w * 0.30 + i * (w * 0.10);
            ctx2d.beginPath();
            ctx2d.arc(cx, h * 0.78, 7, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    mountSurfaceDecal('trophy_plaque_face', plaqueBezel, matPlaque, [0.30 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const pipBar = makeMesh(
        'plinth_kill_pip_bar',
        makeRoundedBox(0.32 * S, 0.036 * S, 0.032 * S, 0.009 * S, 2, smooth),
        matStone
    );
    mountOnBounds(pipBar, plinthUpper, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
    for (let i = 0; i < 5; i++) {
        const pip = makeMesh(`kill_pip_${i + 1}`, pipGeo, matGlow, false);
        pip.position.set((-2 + i) * 0.056 * S, L.plinthBaseH + L.plinthTopH * 0.5, L.plinthTopD * 0.5 + 0.020 * S);
        pip.scale.set(0.85, 1.15, 0.72);
        animGroup.add(pip);
    }
    pipGeo.dispose();

    const rearPlate = makeMesh(
        'plinth_rear_spec_plate',
        makeRoundedBox(0.28 * S, 0.074 * S, 0.032 * S, 0.009 * S, 2, smooth),
        matMetal
    );
    mountOnBounds(rearPlate, plinthBase, '-z', 0.010 * S, [0, 0, 0], animGroup);

    const rearVent = makeMesh(
        'plinth_rear_vent',
        makeRecessedPanel(0.30 * S, 0.060 * S, 0.030 * S, 0.018 * S, 0.016 * S, 0.005 * S, { face: '-z' }),
        matStone
    );
    rearVent.position.set(0, L.plinthBaseH + L.plinthTopH * 0.5, -L.plinthTopD * 0.5 - 0.002 * S);
    animGroup.add(rearVent);

    // 3. Turned Pedestal Stem & Sculpted Chalice Cup
    const stemProfile = [
        [0, 0],
        [L.rStemBase, 0],
        [L.rStemBase * 0.96, L.stemH * 0.14],
        [L.rStemWaist * 1.15, L.stemH * 0.34],
        [L.rStemWaist, L.stemH * 0.50],
        [L.rStemWaist * 1.38, L.stemH * 0.62],
        [L.rStemWaist * 1.05, L.stemH * 0.76],
        [L.rStemTop, L.stemH * 0.94],
        [L.rStemTop * 0.92, L.stemH],
        [0, L.stemH]
    ];
    const stemMesh = markNamedPart(makeMesh('trophy_stem', makeLatheProfile(stemProfile, 24), matMetal));
    stemMesh.position.set(0, stemBaseY, 0);
    animGroup.add(stemMesh);

    const stemCollarBot = makeMesh(
        'stem_collar_bot',
        makeLatheProfile([[0, 0], [L.rStemBase * 1.12, 0], [L.rStemBase * 1.12, 0.030 * S], [L.rStemBase * 0.98, 0.040 * S], [0, 0.040 * S]], 20),
        matStone
    );
    stemCollarBot.position.set(0, stemBaseY, 0);
    animGroup.add(stemCollarBot);

    const stemCollarMid = makeMesh(
        'stem_collar_mid',
        makeLatheProfile([[0, 0], [L.rStemWaist * 1.48, 0.012 * S], [L.rStemWaist * 1.54, 0.024 * S], [L.rStemWaist * 1.48, 0.036 * S], [0, 0.048 * S]], 20),
        matFrame
    );
    stemCollarMid.position.set(0, stemBaseY + L.stemH * 0.50, 0);
    animGroup.add(stemCollarMid);

    const cupProfile = [
        [0, 0],
        [L.rCupBase, 0],
        [L.rCupBase * 1.18, L.cupH * 0.10],
        [L.rCupBelly * 0.92, L.cupH * 0.28],
        [L.rCupBelly, L.cupH * 0.52],
        [L.rCupRim * 0.94, L.cupH * 0.80],
        [L.rCupRim, L.cupH * 0.95],
        [L.rCupRim * 0.95, L.cupH],
        [L.rCupRim * 0.84, L.cupH],
        [L.rCupRim * 0.78, L.cupH * 0.86],
        [L.rCupBelly * 0.70, L.cupH * 0.64],
        [0, L.cupH * 0.62]
    ];
    const cupMesh = markNamedPart(makeMesh('trophy_cup_body', makeLatheProfile(cupProfile, 28), matMetal));
    cupMesh.position.set(0, cupBaseY, 0);
    animGroup.add(cupMesh);

    const innerWell = makeMesh(
        'cup_inner_well',
        makeLatheProfile([[0, 0], [L.rCupBelly * 0.68, 0], [L.rCupBelly * 0.68, 0.028 * S], [0, 0.028 * S]], 20),
        matStone
    );
    innerWell.position.set(0, cupBaseY + L.cupH * 0.625, 0);
    animGroup.add(innerWell);

    const innerGlowRing = makeMesh(
        'cup_inner_glow_ring',
        new THREE.TorusGeometry(L.rCupBelly * 0.46, 0.016 * S, 8, 24),
        matGlow,
        false
    );
    innerGlowRing.rotation.x = Math.PI * 0.5;
    innerGlowRing.position.set(0, cupBaseY + L.cupH * 0.665, 0);
    animGroup.add(innerGlowRing);

    // 4. Five Radial Armor Ribs & Front/Rear Pentagonal Crests
    const ribGeo = makeRoundedBox(0.044 * S, L.cupH * 0.76, 0.056 * S, 0.012 * S, 2, { smoothness: smooth, taper: 1.28 });
    for (let i = 0; i < 5; i++) {
        const ang = (i * Math.PI * 2) / 5 + Math.PI * 0.2;
        const rib = makeMesh(`cup_armor_rib_${i + 1}`, ribGeo, matFrame);
        const rRib = L.rCupBelly * 0.96;
        rib.position.set(Math.sin(ang) * rRib, cupBaseY + L.cupH * 0.50, Math.cos(ang) * rRib);
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const crestPts = [];
    const rCrest = 0.115 * S;
    for (let i = 0; i < 5; i++) {
        const a = Math.PI * 0.5 + (i * Math.PI * 2) / 5;
        crestPts.push([Math.cos(a) * rCrest, Math.sin(a) * rCrest]);
    }
    const crestGeo = makeBeveledExtrude(crestPts, 0.036 * S, 0.010 * S, { bevelSegments: 2, cornerRadius: 0.014 * S });
    const frontCrest = markNamedPart(makeMesh('cup_crest_front', crestGeo, matFrame));
    frontCrest.position.set(0, cupBaseY + L.cupH * 0.56, L.rCupBelly + 0.008 * S);
    animGroup.add(frontCrest);

    const rearCrest = makeMesh('cup_crest_rear', crestGeo, matStone);
    rearCrest.rotation.y = Math.PI;
    rearCrest.position.set(0, cupBaseY + L.cupH * 0.56, -(L.rCupBelly + 0.008 * S));
    animGroup.add(rearCrest);
    crestGeo.dispose();

    const matCrestDecal = makeCanvasDecal('mat_trophy_crest_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151924';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 124px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('V', w * 0.5, h * 0.53, w * 0.65);
    }, {
        size: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('cup_crest_front_emblem', frontCrest, matCrestDecal, [0.145 * S, 0.145 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Dual Swept Wing Handles (Structure Knob)
    if (hasWingHandles) {
        const mountGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.072 * S, 0.012 * S, 2, smooth);
        const finGeo = makeBeveledExtrude([
            [0, -0.075 * S], [0.075 * S, 0.020 * S], [0.030 * S, 0.115 * S], [0, 0.065 * S]
        ], 0.020 * S, 0.005 * S, { bevelSegments: 2 });

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const handlePts = [
                [sx * (L.rCupBase * 0.92), cupBaseY + L.cupH * 0.16, 0],
                [sx * (L.rCupBelly + 0.155 * S), cupBaseY + L.cupH * 0.30, 0],
                [sx * (L.rCupRim + 0.185 * S), cupBaseY + L.cupH * 0.64, 0],
                [sx * (L.rCupRim + 0.105 * S), cupBaseY + L.cupH * 0.94, 0],
                [sx * (L.rCupRim * 0.88), cupBaseY + L.cupH * 0.88, 0]
            ];
            const handleGeo = makeTaperedTube(
                handlePts,
                [0.022 * S, 0.032 * S, 0.036 * S, 0.028 * S, 0.022 * S],
                20, 10,
                { profile: 'strap', aspect: 1.65, widthHint: [0, 0, 1] }
            );
            const handleMesh = markNamedPart(makeMesh(`trophy_wing_handle_${tag}`, handleGeo, matMetal));
            animGroup.add(handleMesh);

            const mBot = makeMesh(`handle_mount_bot_${tag}`, mountGeo, matFrame);
            mBot.position.set(sx * (L.rCupBase * 1.05), cupBaseY + L.cupH * 0.16, 0);
            const mTop = makeMesh(`handle_mount_top_${tag}`, mountGeo, matFrame);
            mTop.position.set(sx * (L.rCupRim * 0.93), cupBaseY + L.cupH * 0.87, 0);
            animGroup.add(mBot, mTop);

            const finMesh = makeMesh(`handle_energy_fin_${tag}`, finGeo, matGlow, false);
            finMesh.position.set(sx * (L.rCupRim + 0.175 * S), cupBaseY + L.cupH * 0.68, 0);
            if (sx < 0) finMesh.rotation.y = Math.PI;
            animGroup.add(finMesh);
        }
        mountGeo.dispose();
        finGeo.dispose();
    }

    // 6. Floating Pentakill Star Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.85 }
    }));

    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? L.rCoreStar : L.rCoreStar * 0.46;
        const a = Math.PI * 0.5 + (i * Math.PI) / 5;
        starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const coreStarGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(starPts, 0.044 * S, 0.012 * S, { bevelSegments: 2, cornerRadius: 0.008 * S })
    );
    const coreStar = makeMesh('pentakill_core_star', coreStarGeo, matGlow, false);
    coreStar.userData.allowFloat = true;
    corePivot.add(coreStar);

    const coreHalo = makeMesh('pentakill_core_halo', new THREE.OctahedronGeometry(L.rCoreStar * 1.18, 1), matGlass, false);
    coreHalo.userData.allowFloat = true;
    corePivot.add(coreHalo);

    const coreGyro = makeMesh('pentakill_core_gyro', new THREE.TorusGeometry(L.rCoreStar * 1.38, 0.014 * S, 8, 24), matMetal, false);
    coreGyro.rotation.set(0.55, 0.2, 0.35);
    coreGyro.userData.allowFloat = true;
    corePivot.add(coreGyro);

    // 7. Orbiting 5-Star Pentakill Crown (Structure Knob)
    if (hasOrbitCrown) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const orbitGroup = new THREE.Group();
        orbitGroup.name = 'orbit_crown_tilted';
        orbitGroup.rotation.set(0.32, 0, -0.18);
        ringPivot.add(orbitGroup);

        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 8, 28);
        const orbitRing = makeMesh('pentakill_orbit_ring', ringGeo, matMetal, false);
        orbitRing.rotation.x = Math.PI * 0.5;
        orbitRing.userData.allowFloat = true;
        orbitGroup.add(orbitRing);
        ringGeo.dispose();

        const orbitNodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
        for (let i = 0; i < 5; i++) {
            const a = (i * Math.PI * 2) / 5;
            const starNode = makeMesh(`orbit_star_${i + 1}`, orbitNodeGeo, matGlow, false);
            starNode.position.set(Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit);
            starNode.scale.set(0.9, 1.35, 0.9);
            starNode.userData.allowFloat = true;
            orbitGroup.add(starNode);
        }
        orbitNodeGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, coreY + L.rCoreStar + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_pentakill_trophy_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
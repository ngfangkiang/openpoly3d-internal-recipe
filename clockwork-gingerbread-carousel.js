// Asset: clockwork_gingerbread_carousel | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Vinyl-Chibi Miniature Diorama

export const meta = {
    id: 'clockwork_gingerbread_carousel',
    name: 'Clockwork Animated Gingerbread Carousel',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'clockwork_carousel', 'night_lights', 'equippable_sockets'],
    sceneTags: ['carousel', 'gingerbread', 'clockwork', 'candy', 'fairytale', 'holiday', 'rotary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'peppermint_brass', options: ['peppermint_brass', 'frost_berry', 'caramel_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        horseCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasClockworkWindup: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Peppermint Brass Carousel', values: { colorway: 'peppermint_brass', accentColor: '', horseCount: 4, hasClockworkWindup: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy 3-Steed Carousel', values: { colorway: 'frost_berry', accentColor: '', horseCount: 3, hasClockworkWindup: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 6-Steed Carnival', values: { colorway: 'caramel_mint', accentColor: '', horseCount: 6, hasClockworkWindup: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Night Spin', values: { colorway: 'peppermint_brass', accentColor: '#FF9E2C', horseCount: 5, hasClockworkWindup: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean 5-Steed Pavilion', values: { colorway: 'frost_berry', accentColor: '#00E5FF', horseCount: 5, hasClockworkWindup: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: [
        'gingerbread_clockwork_cottage',
        'peppermint_music_box_kiosk',
        'sugarplum_lantern_post',
        'marzipan_toy_train_station'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeCogPoints, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['peppermint_brass', 'frost_berry', 'caramel_mint'], 'peppermint_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const horseCount = clampInt(options.horseCount, 3, 6, 4);
    const hasClockworkWindup = options.hasClockworkWindup !== undefined ? Boolean(options.hasClockworkWindup) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, horseCount, hasClockworkWindup, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        peppermint_brass: {
            biscuit: '#A96A3B', crust: '#6E4020', icing: '#FFF6E8',
            candyA: '#C93B4B', candyB: '#3B8C5A', brass: '#D4A24C',
            iron: '#3A414A', glass: '#DFF4FF', glow: '#FF9E2C'
        },
        frost_berry: {
            biscuit: '#9D623C', crust: '#5E3622', icing: '#F4F9FF',
            candyA: '#B8427A', candyB: '#4A89DC', brass: '#D8B268',
            iron: '#38404E', glass: '#E3F6FF', glow: '#FF84C6'
        },
        caramel_mint: {
            biscuit: '#B5743E', crust: '#744420', icing: '#FFF8EB',
            candyA: '#2FA48A', candyB: '#DF7A35', brass: '#CFA049',
            iron: '#3B4248', glass: '#E6FFF8', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.peppermint_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        horseCount,
        hasClockworkWindup: hasClockworkWindup ? 1 : 0,
        rPlinth: 1.96 * S,
        plinthH: 0.22 * S,
        rDrum: 1.46 * S,
        drumH: 0.36 * S,
        deckY: 0.56 * S,
        rDeck: 1.54 * S,
        deckH: 0.12 * S,
        rHorseOrbit: 1.06 * S,
        rCenterCol: 0.34 * S,
        canopyBaseLocalY: 1.88 * S,
        canopyH: 0.96 * S,
        rCanopy: 1.62 * S,
        rLowerGear: 1.50 * S,
        rCrownGear: 0.56 * S
    });

    const matBiscuit = makeMat('mat_gb_biscuit', 'wood_natural', {
        color: pal.biscuit, roughness: 0.84, metalness: 0.02, microKind: 'cork', weathering: 'subtle'
    });
    const matCrust = makeMat('mat_gb_crust', 'wood_natural', {
        color: pal.crust, roughness: 0.88, metalness: 0.02, microKind: 'cork'
    });
    const matIcing = makeMat('mat_gb_icing', 'primary_surface', {
        color: pal.icing, roughness: 0.44, metalness: 0.02
    });
    const matCandyA = makeMat('mat_gb_candy_a', 'cloth_accent', {
        color: pal.candyA, roughness: 0.22, metalness: 0.06, surfaceFinish: 'glossy'
    });
    const matCandyB = makeMat('mat_gb_candy_b', 'secondary_trim', {
        color: pal.candyB, roughness: 0.24, metalness: 0.06, surfaceFinish: 'glossy'
    });
    const matBrass = makeMat('mat_gb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrassSpinY = makeMat('mat_gb_brass_spiny', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matBrassSpinX = makeMat('mat_gb_brass_spinx', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matIron = makeMat('mat_gb_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_gb_sugar_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_gb_fairy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.peppermint_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gb_biscuit) matByName.mat_gb_biscuit.color.set(p.biscuit);
        if (matByName.mat_gb_crust) matByName.mat_gb_crust.color.set(p.crust);
        if (matByName.mat_gb_icing) matByName.mat_gb_icing.color.set(p.icing);
        if (matByName.mat_gb_candy_a) matByName.mat_gb_candy_a.color.set(p.candyA);
        if (matByName.mat_gb_candy_b) matByName.mat_gb_candy_b.color.set(p.candyB);
        if (matByName.mat_gb_brass) matByName.mat_gb_brass.color.set(p.brass);
        if (matByName.mat_gb_brass_spiny) matByName.mat_gb_brass_spiny.color.set(p.brass);
        if (matByName.mat_gb_brass_spinx) matByName.mat_gb_brass_spinx.color.set(p.brass);
        if (matByName.mat_gb_iron) matByName.mat_gb_iron.color.set(p.iron);
        if (matByName.mat_gb_sugar_glass) matByName.mat_gb_sugar_glass.color.set(p.glass);
        if (matByName.mat_gb_fairy_glow) {
            matByName.mat_gb_fairy_glow.color.set(g);
            setDayEmissive(matByName.mat_gb_fairy_glow, g, 0.25);
            setNightEmissive(matByName.mat_gb_fairy_glow, g, 1.55);
        }
    });

    // ---- 1. STATIC GINGERBREAD PLINTH & CLOCKWORK PEDESTAL ----
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth - 0.05 * S, L.plinthH],
        [0, L.plinthH]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('carousel_gingerbread_plinth', plinthGeo, matCrust));
    animGroup.add(plinthMesh);

    const icingSkirtGeo = makeLatheProfile([
        [0, L.plinthH - 0.015 * S],
        [L.rPlinth - 0.09 * S, L.plinthH - 0.015 * S],
        [L.rPlinth - 0.07 * S, L.plinthH + 0.035 * S],
        [L.rPlinth - 0.13 * S, L.plinthH + 0.055 * S],
        [0, L.plinthH + 0.055 * S]
    ], 24);
    animGroup.add(makeMesh('carousel_plinth_icing', icingSkirtGeo, matIcing));

    const drumGeo = makeLatheProfile([
        [0, L.plinthH + 0.04 * S],
        [L.rDrum, L.plinthH + 0.04 * S],
        [L.rDrum - 0.04 * S, L.deckY + 0.02 * S],
        [0, L.deckY + 0.02 * S]
    ], 20);
    const drumMesh = markNamedPart(makeMesh('carousel_clockwork_drum', drumGeo, matIron));
    animGroup.add(drumMesh);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.drumH * 0.88, 0.11 * S, 0.02 * S, 1, 2.5));
    const gumdropGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0 });
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const px = Math.sin(ang) * (L.rDrum - 0.01 * S);
        const pz = Math.cos(ang) * (L.rDrum - 0.01 * S);
        const pil = makeMesh(`drum_pilaster_${i + 1}`, pilasterGeo, matBrass);
        pil.position.set(px, L.plinthH + 0.04 * S + L.drumH * 0.44, pz);
        pil.rotation.y = ang;
        animGroup.add(pil);

        const gd = makeMesh(`plinth_gumdrop_${i + 1}`, gumdropGeo, i % 2 === 0 ? matCandyA : matCandyB);
        gd.position.set(Math.sin(ang) * (L.rPlinth - 0.22 * S), L.plinthH + 0.085 * S, Math.cos(ang) * (L.rPlinth - 0.22 * S));
        animGroup.add(gd);
    }
    pilasterGeo.dispose();
    gumdropGeo.dispose();

    // Front Gingerbread Entry Steps (+Z, clamped strictly inside plinth)
    const step1 = markNamedPart(makeMesh('carousel_entry_step_1', makeRoundedBox(0.92 * S, 0.14 * S, 0.36 * S, 0.025 * S, 2, 2.4), matBiscuit));
    step1.position.set(0, L.plinthH + 0.07 * S, L.rDrum + 0.22 * S);
    const step1Icing = makeMesh('carousel_entry_step_1_icing', makeRoundedBox(0.86 * S, 0.036 * S, 0.30 * S, 0.012 * S, 1, 2.5), matIcing);
    step1Icing.position.set(0, L.plinthH + 0.145 * S, L.rDrum + 0.22 * S);
    const step2 = makeMesh('carousel_entry_step_2', makeRoundedBox(0.78 * S, 0.16 * S, 0.26 * S, 0.025 * S, 2, 2.4), matBiscuit);
    step2.position.set(0, L.plinthH + 0.22 * S, L.rDrum + 0.08 * S);
    const step2Icing = makeMesh('carousel_entry_step_2_icing', makeRoundedBox(0.72 * S, 0.036 * S, 0.20 * S, 0.012 * S, 1, 2.5), matIcing);
    step2Icing.position.set(0, L.plinthH + 0.305 * S, L.rDrum + 0.08 * S);
    animGroup.add(step1, step1Icing, step2, step2Icing);

    const bollardGeo = makeLatheProfile([
        [0, 0], [0.07 * S, 0], [0.07 * S, 0.05 * S], [0.048 * S, 0.07 * S],
        [0.048 * S, 0.36 * S], [0.068 * S, 0.41 * S], [0, 0.46 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const bol = makeMesh(`entry_candy_bollard_${sx > 0 ? 'l' : 'r'}`, bollardGeo, matCandyA);
        bol.position.set(sx * 0.52 * S, L.plinthH + 0.03 * S, L.rDrum + 0.24 * S);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // Front Heraldic Carousel Plaque (512px Canvas Decal)
    const plaqueHost = markNamedPart(makeMesh('carousel_front_plaque', makeRoundedBox(0.54 * S, 0.22 * S, 0.06 * S, 0.018 * S, 2, 2.5), matBrass));
    plaqueHost.position.set(0, L.plinthH + 0.18 * S, L.rPlinth - 0.10 * S);
    plaqueHost.rotation.x = -0.18;
    animGroup.add(plaqueHost);

    const matPlaqueDecal = makeCanvasDecal('mat_gb_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3B2316';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFF6E8';
        ctx2d.font = 'bold 58px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GINGERBREAD', w * 0.5, h * 0.38, w * 0.84);
        ctx2d.fillStyle = '#F0C05A';
        ctx2d.font = 'bold 40px Georgia, serif';
        ctx2d.fillText('CLOCKWORK', w * 0.5, h * 0.72, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.20 });
    mountSurfaceDecal('carousel_plaque_sign', plaqueHost, matPlaqueDecal, [0.46 * S, 0.17 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Lower Counter-Rotating Exposed Clockwork Drive Gear (gear_pivot)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.plinthH + 0.22 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const lowerCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(18, L.rLowerGear, L.rLowerGear * 0.90, 0.48), 0.08 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('carousel_drive_cog', lowerCogGeo, matBrassSpinY)));
    lowerCogGeo.dispose();

    // ---- 2. HERO ASYMMETRIC CLOCKWORK WIND-UP KEY & LANTERN POST ----
    if (hasClockworkWindup) {
        const boxX = -(L.rDrum + 0.12 * S);
        const boxY = L.plinthH + 0.22 * S;
        const windupHousing = markNamedPart(makeMesh('clockwork_windup_box', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, 0.34 * S, 0.03 * S, 2, 2.5)), matIron));
        windupHousing.position.set(boxX, boxY, 0);
        animGroup.add(windupHousing);

        const collarGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0.08 * S, 0.09 * S], [0, 0.09 * S]], 12);
        const collar = makeMesh('windup_shaft_collar', collarGeo, matBrass);
        collar.rotation.z = Math.PI * 0.5;
        collar.position.set(boxX - 0.14 * S, boxY, 0);
        animGroup.add(collar);
        collarGeo.dispose();

        const windupPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [boxX - 0.26 * S, boxY, 0], {
            role: 'clockwork_key', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const keyShaftGeo = makeLatheProfile([[0, -0.06 * S], [0.042 * S, -0.06 * S], [0.042 * S, 0.20 * S], [0, 0.20 * S]], 10);
        keyShaftGeo.rotateZ(Math.PI * 0.5);
        windupPivot.add(makeMesh('windup_key_shaft', keyShaftGeo, matBrassSpinX));
        keyShaftGeo.dispose();

        const keyBowGeo = new THREE.TorusGeometry(0.11 * S, 0.028 * S, 8, 16);
        keyBowGeo.rotateY(Math.PI * 0.5);
        for (const sz of [-1, 1]) {
            const bow = makeMesh(`windup_key_bow_${sz > 0 ? 'f' : 'b'}`, keyBowGeo, matBrassSpinX);
            bow.position.set(-0.22 * S, 0, sz * 0.095 * S);
            windupPivot.add(bow);
        }
        keyBowGeo.dispose();

        // Opposite Back-Left Fairytale Lantern Post (clamped inside plinth & outside canopy sweep)
        const lampAng = Math.PI * 0.76;
        const lampR = L.rPlinth - 0.18 * S;
        const lampX = Math.sin(lampAng) * lampR;
        const lampZ = Math.cos(lampAng) * lampR;
        const lampPostGeo = makeLatheProfile([
            [0, 0], [0.09 * S, 0], [0.08 * S, 0.08 * S], [0.045 * S, 0.14 * S],
            [0.038 * S, 1.38 * S], [0.075 * S, 1.44 * S], [0, 1.48 * S]
        ], 12);
        const lampPost = markNamedPart(makeMesh('carousel_side_lantern_post', lampPostGeo, matIron));
        lampPost.position.set(lampX, L.plinthH + 0.02 * S, lampZ);
        animGroup.add(lampPost);
        lampPostGeo.dispose();

        const lampBulb = makeMesh('side_lantern_core', new THREE.SphereGeometry(0.085 * S, 10, 8), matGlow, false);
        lampBulb.position.set(lampX, L.plinthH + 1.56 * S, lampZ);
        const lampGlass = makeMesh('side_lantern_glass', makeLatheProfile([[0, 0], [0.11 * S, 0.04 * S], [0.12 * S, 0.18 * S], [0.08 * S, 0.24 * S], [0, 0.24 * S]], 10), matGlass, false);
        lampGlass.position.set(lampX, L.plinthH + 1.44 * S, lampZ);
        const lampCap = makeMesh('side_lantern_cap', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.05 * S, 0.11 * S], [0, 0.14 * S]], 10), matCandyA);
        lampCap.position.set(lampX, L.plinthH + 1.67 * S, lampZ);
        animGroup.add(lampBulb, lampGlass, lampCap);
    }

    // ---- 3. PRIMARY ROTATING CAROUSEL ASSEMBLY (rotor_pivot) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.deckY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Rotating Turntable Deck
    const deckGeo = makeLatheProfile([
        [0, 0],
        [L.rDeck, 0],
        [L.rDeck + 0.02 * S, L.deckH * 0.45],
        [L.rDeck - 0.02 * S, L.deckH],
        [0, L.deckH]
    ], 24);
    rotorPivot.add(markNamedPart(makeMesh('carousel_turntable_deck', deckGeo, matBiscuit)));

    const deckRimGeo = new THREE.TorusGeometry(L.rDeck - 0.02 * S, 0.036 * S, 8, 28);
    deckRimGeo.rotateX(Math.PI * 0.5);
    const deckRim = makeMesh('carousel_deck_brass_rim', deckRimGeo, matBrassSpinY);
    deckRim.position.set(0, L.deckH * 0.52, 0);
    rotorPivot.add(deckRim);
    deckRimGeo.dispose();

    const spokeGeo = makeRoundedBox(0.06 * S, 0.024 * S, (L.rDeck - 0.22 * S) * 2, 0.008 * S, 1, 2.5);
    for (let k = 0; k < 4; k++) {
        const spoke = makeMesh(`deck_icing_spoke_${k + 1}`, spokeGeo, matIcing);
        spoke.position.set(0, L.deckH + 0.008 * S, 0);
        spoke.rotation.y = (k / 4) * Math.PI;
        rotorPivot.add(spoke);
    }
    spokeGeo.dispose();

    // Central Gingerbread Clockwork Column
    const colGeo = makeLatheProfile([
        [0, L.deckH - 0.02 * S],
        [L.rCenterCol + 0.10 * S, L.deckH - 0.02 * S],
        [L.rCenterCol + 0.08 * S, L.deckH + 0.18 * S],
        [L.rCenterCol, L.deckH + 0.30 * S],
        [L.rCenterCol * 0.88, L.canopyBaseLocalY - 0.22 * S],
        [L.rCenterCol + 0.12 * S, L.canopyBaseLocalY - 0.08 * S],
        [L.rCenterCol + 0.14 * S, L.canopyBaseLocalY + 0.04 * S],
        [0, L.canopyBaseLocalY + 0.04 * S]
    ], 18);
    const centerCol = markNamedPart(makeMesh('carousel_center_column', colGeo, matBiscuit));
    rotorPivot.add(centerCol);

    const spiralGeo = wrapRibbonOnSurface(
        (y) => {
            const t = clamp((y - (L.deckH + 0.28 * S)) / (L.canopyBaseLocalY - L.deckH - 0.50 * S), 0, 1, 0);
            return L.rCenterCol * (1.0 - 0.12 * t);
        },
        L.deckH + 0.28 * S,
        L.canopyBaseLocalY - 0.24 * S,
        { turns: 2.25, samples: 32, thickness: 0.032 * S, width: 0.075 * S, embed: 0.008 * S, profile: 'strap' }
    );
    rotorPivot.add(makeMesh('column_candy_ribbon', spiralGeo, matCandyA));

    // Circular Clockwork Dial Medallions on Center Column (4 compass sides)
    const matClockDial = makeCanvasDecal('mat_gb_clock_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B88432';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3A2418';
        ctx2d.lineWidth = 8;
        for (let t = 0; t < 12; t++) {
            const a = (t / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.31, h * 0.5 + Math.sin(a) * h * 0.31);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.5, h * 0.24); ctx2d.stroke();
        ctx2d.strokeStyle = '#3A2418';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.56); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.12 });

    const dialHostGeo = makeLatheProfile([[0, -0.025 * S], [0.145 * S, -0.025 * S], [0.145 * S, 0.025 * S], [0, 0.025 * S]], 16);
    dialHostGeo.rotateX(Math.PI * 0.5);
    const dialRimGeo = new THREE.TorusGeometry(0.145 * S, 0.018 * S, 8, 18);
    const dialY = L.deckH + 0.96 * S;
    for (let d = 0; d < 4; d++) {
        const ang = (d / 4) * Math.PI * 2;
        const dh = makeMesh(`column_clock_dial_${d + 1}`, dialHostGeo, matBrass);
        dh.position.set(Math.sin(ang) * (L.rCenterCol + 0.01 * S), dialY, Math.cos(ang) * (L.rCenterCol + 0.01 * S));
        dh.rotation.y = ang;
        rotorPivot.add(dh);
        const dr = makeMesh(`column_clock_rim_${d + 1}`, dialRimGeo, matBrass);
        dr.position.copy(dh.position);
        dr.rotation.y = ang;
        rotorPivot.add(dr);
        mountSurfaceDecal(`column_clock_face_${d + 1}`, dh, matClockDial, [0.24 * S, 0.24 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: rotorPivot
        });
    }
    dialHostGeo.dispose();
    dialRimGeo.dispose();

    // Upper Counter-Rotating Clockwork Crown Gear (ring_inner_pivot)
    const crownGearPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', rotorPivot, [0, L.canopyBaseLocalY - 0.14 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crownCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(14, L.rCrownGear, L.rCrownGear * 0.80, 0.46), 0.065 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }));
    crownGearPivot.add(markNamedPart(makeMesh('carousel_crown_gear', crownCogGeo, matBrassSpinY)));
    crownCogGeo.dispose();

    // ---- 4. GALLOPING GINGERBREAD CAROUSEL STEEDS & CANDY POLES ----
    const poleGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.044 * S, 0.08 * S],
        [0.030 * S, 0.12 * S], [0.030 * S, L.canopyBaseLocalY - L.deckH + 0.08 * S],
        [0.048 * S, L.canopyBaseLocalY - L.deckH + 0.14 * S], [0, L.canopyBaseLocalY - L.deckH + 0.14 * S]
    ], 10);
    const horseBodyGeo = makeSmoothBlob(0.24 * S, { wSeg: 12, hSeg: 10, amp: 0.05, scaleX: 0.62, scaleY: 0.72, scaleZ: 1.28 });
    const horseNeckGeo = makeTaperedTube([[0, 0.06 * S, 0.16 * S], [0, 0.24 * S, 0.27 * S], [0, 0.27 * S, 0.36 * S]], [0.095 * S, 0.075 * S, 0.055 * S], 10, 10);
    const horseSnoutGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.72, scaleY: 0.78, scaleZ: 1.25 });
    const horseEarGeo = makeRoundedBox(0.032 * S, 0.085 * S, 0.042 * S, 0.010 * S, 1, 2.4, 0.65);
    const horseSaddleGeo = makeRoundedBox(0.26 * S, 0.09 * S, 0.26 * S, 0.03 * S, 2, 2.3);
    const horseManeGeo = makeTaperedTube([[0, 0.33 * S, 0.28 * S], [0, 0.24 * S, 0.19 * S], [0, 0.14 * S, 0.10 * S]], [0.045 * S, 0.052 * S, 0.036 * S], 8, 8);
    const horseTailGeo = makeTaperedTube([[0, 0.06 * S, -0.26 * S], [0, -0.02 * S, -0.37 * S], [0, -0.14 * S, -0.40 * S]], [0.044 * S, 0.056 * S, 0.026 * S], 8, 8);
    const horseLegGeo = makeTaperedTube([[0, 0, 0], [0, -0.16 * S, 0.07 * S], [0, -0.28 * S, 0.02 * S]], [0.046 * S, 0.036 * S, 0.032 * S], 8, 8);

    for (let i = 0; i < L.horseCount; i++) {
        const ang = (i / L.horseCount) * Math.PI * 2;
        const hx = Math.sin(ang) * L.rHorseOrbit;
        const hz = Math.cos(ang) * L.rHorseOrbit;
        const tangentYaw = ang + Math.PI * 0.5;
        const gallopY = L.deckH + 0.58 * S + Math.sin(i * 2.1) * 0.13 * S;
        const saddleMat = i % 2 === 0 ? matCandyA : matCandyB;

        const pole = makeMesh(`carousel_pole_${i + 1}`, poleGeo, matBrass);
        pole.position.set(hx, L.deckH - 0.02 * S, hz);
        rotorPivot.add(pole);

        const horseGroup = new THREE.Group();
        horseGroup.name = `gingerbread_steed_${i + 1}`;
        horseGroup.position.set(hx, gallopY, hz);
        horseGroup.rotation.y = tangentYaw;
        horseGroup.rotation.x = Math.cos(i * 2.1) * 0.08;

        horseGroup.add(makeMesh(`steed_body_${i + 1}`, horseBodyGeo, matBiscuit));
        horseGroup.add(makeMesh(`steed_neck_${i + 1}`, horseNeckGeo, matBiscuit));

        const snout = makeMesh(`steed_head_${i + 1}`, horseSnoutGeo, matBiscuit);
        snout.position.set(0, 0.25 * S, 0.36 * S);
        snout.rotation.x = 0.26;
        horseGroup.add(snout);

        for (const sx of [-1, 1]) {
            const ear = makeMesh(`steed_ear_${i + 1}_${sx > 0 ? 'l' : 'r'}`, horseEarGeo, matCrust);
            ear.position.set(sx * 0.052 * S, 0.34 * S, 0.29 * S);
            ear.rotation.z = -sx * 0.18;
            horseGroup.add(ear);

            const fLeg = makeMesh(`steed_fleg_${i + 1}_${sx > 0 ? 'l' : 'r'}`, horseLegGeo, matCrust);
            fLeg.position.set(sx * 0.075 * S, -0.08 * S, 0.15 * S);
            fLeg.rotation.x = -0.35 + (sx > 0 ? 0.15 : -0.15);
            horseGroup.add(fLeg);

            const bLeg = makeMesh(`steed_bleg_${i + 1}_${sx > 0 ? 'l' : 'r'}`, horseLegGeo, matCrust);
            bLeg.position.set(sx * 0.075 * S, -0.08 * S, -0.16 * S);
            bLeg.rotation.x = 0.42 + (sx > 0 ? -0.12 : 0.12);
            horseGroup.add(bLeg);
        }

        const saddle = makeMesh(`steed_saddle_${i + 1}`, horseSaddleGeo, saddleMat);
        saddle.position.set(0, 0.12 * S, -0.01 * S);
        horseGroup.add(saddle);
        horseGroup.add(makeMesh(`steed_mane_${i + 1}`, horseManeGeo, matIcing));
        horseGroup.add(makeMesh(`steed_tail_${i + 1}`, horseTailGeo, matIcing));

        rotorPivot.add(horseGroup);

        addSocket(`seat_point_${i + 1}`, rotorPivot, [hx, gallopY + 0.17 * S, hz], [0, tangentYaw, 0], {
            accepts: ['character_rider']
        });
    }
    poleGeo.dispose();
    horseBodyGeo.dispose();
    horseNeckGeo.dispose();
    horseSnoutGeo.dispose();
    horseEarGeo.dispose();
    horseSaddleGeo.dispose();
    horseManeGeo.dispose();
    horseTailGeo.dispose();
    horseLegGeo.dispose();

    // ---- 5. FROSTED TENT CANOPY, STRIPED RIBS, VALANCE & SUGAR STAR FINIAL ----
    const canopyGeo = makeLatheProfile([
        [0, L.canopyBaseLocalY],
        [L.rCanopy, L.canopyBaseLocalY],
        [L.rCanopy, L.canopyBaseLocalY + 0.09 * S],
        [L.rCanopy * 0.72, L.canopyBaseLocalY + 0.34 * S],
        [L.rCanopy * 0.38, L.canopyBaseLocalY + 0.64 * S],
        [L.rCanopy * 0.14, L.canopyBaseLocalY + L.canopyH - 0.06 * S],
        [0, L.canopyBaseLocalY + L.canopyH]
    ], 24);
    rotorPivot.add(markNamedPart(makeMesh('carousel_frosted_canopy', canopyGeo, matIcing)));

    // 8 Striped Candy Canopy Ribs (high-contrast top-down & 3/4 silhouette)
    const ribPts = [
        [0, L.canopyBaseLocalY + 0.08 * S, L.rCanopy - 0.02 * S],
        [0, L.canopyBaseLocalY + 0.35 * S, L.rCanopy * 0.72],
        [0, L.canopyBaseLocalY + 0.65 * S, L.rCanopy * 0.38],
        [0, L.canopyBaseLocalY + L.canopyH - 0.04 * S, L.rCanopy * 0.12]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.062 * S, 0.056 * S, 0.046 * S, 0.032 * S], 12, 8);
    for (let r = 0; r < 8; r++) {
        const rib = makeMesh(`canopy_candy_rib_${r + 1}`, ribGeo, r % 2 === 0 ? matCandyA : matCandyB);
        rib.rotation.y = (r / 8) * Math.PI * 2;
        rotorPivot.add(rib);
    }
    ribGeo.dispose();

    // Brass Eaves Ring + Scalloped Gingerbread Valance + Warm Fairy Bulbs
    const eavesRingGeo = new THREE.TorusGeometry(L.rCanopy - 0.01 * S, 0.042 * S, 8, 28);
    eavesRingGeo.rotateX(Math.PI * 0.5);
    const eavesRing = makeMesh('canopy_eaves_brass_ring', eavesRingGeo, matBrassSpinY);
    eavesRing.position.set(0, L.canopyBaseLocalY + 0.04 * S, 0);
    rotorPivot.add(eavesRing);
    eavesRingGeo.dispose();

    const scallopGeo = makeRoundedBox(0.38 * S, 0.22 * S, 0.09 * S, 0.04 * S, 2, 2.2);
    const bulbGeo = new THREE.SphereGeometry(0.042 * S, 8, 6);
    for (let s = 0; s < 12; s++) {
        const ang = (s / 12) * Math.PI * 2;
        const sx = Math.sin(ang) * (L.rCanopy - 0.03 * S);
        const sz = Math.cos(ang) * (L.rCanopy - 0.03 * S);
        const sc = makeMesh(`canopy_valance_${s + 1}`, scallopGeo, s % 2 === 0 ? matCandyA : matBiscuit);
        sc.position.set(sx, L.canopyBaseLocalY - 0.08 * S, sz);
        sc.rotation.y = ang;
        rotorPivot.add(sc);

        const bulb = makeMesh(`canopy_fairy_bulb_${s + 1}`, bulbGeo, matGlow, false);
        bulb.position.set(Math.sin(ang) * (L.rCanopy + 0.02 * S), L.canopyBaseLocalY - 0.02 * S, Math.cos(ang) * (L.rCanopy + 0.02 * S));
        rotorPivot.add(bulb);
    }
    scallopGeo.dispose();
    bulbGeo.dispose();

    // Top Brass Crown Pedestal & 5-Pointed Frosted Sugar Star Finial
    const finialBaseY = L.canopyBaseLocalY + L.canopyH - 0.03 * S;
    const finialBaseGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.18 * S, 0.08 * S], [0.10 * S, 0.14 * S],
        [0.06 * S, 0.24 * S], [0, 0.26 * S]
    ], 14);
    const finialBase = makeMesh('canopy_finial_pedestal', finialBaseGeo, matBrass);
    finialBase.position.set(0, finialBaseY, 0);
    rotorPivot.add(finialBase);
    finialBaseGeo.dispose();

    const starPts = [];
    for (let p = 0; p < 10; p++) {
        const rStar = p % 2 === 0 ? 0.24 * S : 0.105 * S;
        const aStar = (p / 10) * Math.PI * 2 + Math.PI * 0.5;
        starPts.push([Math.cos(aStar) * rStar, Math.sin(aStar) * rStar]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.08 * S, 0.018 * S, { axis: 'z', bevelSegments: 2 }));
    const starFinial = markNamedPart(makeMesh('canopy_sugar_star_finial', starGeo, matGlow, false));
    starFinial.position.set(0, finialBaseY + 0.36 * S, 0);
    starFinial.rotation.y = (rand() - 0.5) * 0.12;
    rotorPivot.add(starFinial);
    starGeo.dispose();

    // Structural Braces tying center column to outer canopy ring
    for (let b = 0; b < 4; b++) {
        const ang = (b / 4) * Math.PI * 2 + Math.PI * 0.25;
        makeStrutBetween(
            `canopy_inner_strut_${b + 1}`,
            [Math.sin(ang) * (L.rCenterCol * 0.85), L.canopyBaseLocalY - 0.28 * S, Math.cos(ang) * (L.rCenterCol * 0.85)],
            [Math.sin(ang) * (L.rHorseOrbit * 0.96), L.canopyBaseLocalY + 0.02 * S, Math.cos(ang) * (L.rHorseOrbit * 0.96)],
            0.028 * S, matBrass, { parent: rotorPivot, embed: 0.025 * S }
        );
    }

    // ---- 6. MANDATORY SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.10 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('roof_mount', rotorPivot, [0, finialBaseY + 0.58 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_carousel_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rotorPivot, { name: 'col_carousel_rotor', type: 'capsule', parentNode: rotorPivot, layer: 'mechanism' });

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
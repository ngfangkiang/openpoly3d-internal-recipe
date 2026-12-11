// Asset: electric_eel_organ | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Anatomical Electric Eel (Electrophorus electricus) Bio-Electric Organ Showcase
export const meta = {
    id: 'electric_eel_organ',
    name: 'Electric Eel Bio-Electric Organ Showcase',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'educational_cutaway', 'bio_electric_specimen'],
    sceneTags: ['science', 'biology', 'anatomy', 'electric_eel', 'organ', 'electrocyte', 'showcase', 'clinical_lab'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_cyan', options: ['clinical_cyan', 'abyssal_amber', 'museum_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        stackCount: { type: 'integer', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        hasGlassDome: { type: 'boolean', group: 'structure', default: true },
        hasDischargeArcs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Clinical Bio-Lab Specimen',
            values: { colorway: 'clinical_cyan', accentColor: '', scale: 1.0, stackCount: 6, hasGlassDome: true, hasDischargeArcs: true, nightMode: false }
        },
        compact_min: {
            label: 'Open Desk Dissection',
            values: { colorway: 'clinical_cyan', accentColor: '', scale: 0.85, stackCount: 4, hasGlassDome: false, hasDischargeArcs: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Museum Bio-Battery',
            values: { colorway: 'museum_brass', accentColor: '', scale: 1.18, stackCount: 8, hasGlassDome: true, hasDischargeArcs: true, nightMode: false }
        },
        night_or_state: {
            label: 'High-Voltage Night Discharge',
            values: { colorway: 'abyssal_amber', accentColor: '#00E5FF', scale: 1.0, stackCount: 7, hasGlassDome: true, hasDischargeArcs: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Uncapped Brass Telemetry',
            values: { colorway: 'museum_brass', accentColor: '#FF9E2C', scale: 1.02, stackCount: 5, hasGlassDome: false, hasDischargeArcs: true, nightMode: false }
        }
    },
    relatedAssets: ['bio_heart_cross_section', 'dna_double_helix_stand', 'neural_synapse_model', 'tesla_coil_demo_unit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeFaceted, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_cyan', 'abyssal_amber', 'museum_brass'], 'clinical_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const stackCount = clampInt(options.stackCount, 4, 8, 6);
    const hasGlassDome = options.hasGlassDome !== undefined ? Boolean(options.hasGlassDome) : true;
    const hasDischargeArcs = options.hasDischargeArcs !== undefined ? Boolean(options.hasDischargeArcs) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, scale: S, stackCount, hasGlassDome, hasDischargeArcs, nightMode });

    const PALETTES = {
        clinical_cyan: {
            plinth: '#262C36', deck: '#D8E2EC', steel: '#B8C4D0', brass: '#D4A24C',
            skin: '#2B4248', belly: '#D88248', muscle: '#C96B63', nerve: '#F4EAD5',
            glow: '#00E5FF', glass: '#9CE4FA'
        },
        abyssal_amber: {
            plinth: '#1E232B', deck: '#39424E', steel: '#8B98A8', brass: '#D89E44',
            skin: '#20333B', belly: '#C96D36', muscle: '#B85A56', nerve: '#EFE2C6',
            glow: '#FF9E2C', glass: '#8FD3F4'
        },
        museum_brass: {
            plinth: '#3B281B', deck: '#E8DFD1', steel: '#9AA6B2', brass: '#DDA84F',
            skin: '#314945', belly: '#DE8E4F', muscle: '#C86F66', nerve: '#FAF0DC',
            glow: '#00E5FF', glass: '#B2EBF8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 1.08 * S,
        plinthH: 0.16 * S,
        plinthD: 0.62 * S,
        deckH: 0.032 * S,
        organLen: 0.90 * S,
        organHalfL: 0.45 * S,
        organY: 0.56 * S,
        rOrganY: 0.175 * S,
        rOrganZ: 0.165 * S,
        wallThick: 0.026 * S,
        rDisc: 0.072 * S,
        rCore: 0.068 * S,
        rDomeX: 0.50 * S,
        rDomeY: 0.34 * S,
        rDomeZ: 0.28 * S,
        stanchionX: 0.25 * S
    });

    const matPlinth = makeMat('mat_organ_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matDeck = makeMat('mat_organ_deck', 'primary_surface', {
        color: pal.deck, roughness: 0.36, metalness: 0.10, hdrClearcoat: 0.45
    });
    const matSteel = makeMat('mat_organ_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matBrass = makeMat('mat_organ_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matSkin = makeMat('mat_eel_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.04, microKind: 'scales'
    });
    const matBelly = makeMat('mat_eel_belly', 'cloth_accent', {
        color: pal.belly, roughness: 0.60, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matMuscle = makeMat('mat_eel_muscle', 'organic_skin', {
        color: pal.muscle, roughness: 0.52, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matNerve = makeMat('mat_eel_nerve', 'wood_natural', {
        color: pal.nerve, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone'
    });
    const matGlow = makeMat('mat_electrocyte_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 1.4, pulseAmpRange: [0.82, 1.18] });

    const matGlass = makeMat('mat_specimen_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_organ_plinth) matByName.mat_organ_plinth.color.set(p.plinth);
        if (matByName.mat_organ_deck) matByName.mat_organ_deck.color.set(p.deck);
        if (matByName.mat_organ_steel) matByName.mat_organ_steel.color.set(p.steel);
        if (matByName.mat_organ_brass) matByName.mat_organ_brass.color.set(p.brass);
        if (matByName.mat_eel_skin) matByName.mat_eel_skin.color.set(p.skin);
        if (matByName.mat_eel_belly) matByName.mat_eel_belly.color.set(p.belly);
        if (matByName.mat_eel_muscle) matByName.mat_eel_muscle.color.set(p.muscle);
        if (matByName.mat_eel_nerve) matByName.mat_eel_nerve.color.set(p.nerve);
        if (matByName.mat_specimen_glass) matByName.mat_specimen_glass.color.set(p.glass);
        if (matByName.mat_electrocyte_glow) {
            matByName.mat_electrocyte_glow.color.set(g);
            setDayEmissive(matByName.mat_electrocyte_glow, g, 0.40);
            setNightEmissive(matByName.mat_electrocyte_glow, g, 1.55);
        }
    });

    // 1. Lab Showcase Plinth, Deck, Feet, Front Telemetry Console & Rear Calibration Bay
    const plinth = markNamedPart(makeMesh('organ_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5 + 0.022 * S, 0);
    animGroup.add(plinth);

    const deckY = L.plinthH + 0.022 * S + L.deckH * 0.5 - 0.008 * S;
    const deck = markNamedPart(makeMesh('organ_plinth_deck', makeRoundedBox(L.plinthW - 0.06 * S, L.deckH, L.plinthD - 0.06 * S, 0.014 * S, 2, 2.5), matDeck));
    deck.position.set(0, deckY, 0);
    animGroup.add(deck);

    const footGeo = makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.010 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`organ_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            foot.position.set(sx * (L.plinthW * 0.40), 0.016 * S, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh('organ_telemetry_bezel', makeRoundedBox(0.40 * S, 0.112 * S, 0.044 * S, 0.012 * S, 2, 2.55), matSteel));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.012 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_organ_telemetry_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6F2FF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('ELECTROPHORUS ELECTRICUS', 26, 48, 330);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('600V BIO-STACK · MAIN + SACHS', 26, 86, 330);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        for (let i = 0; i <= 28; i++) {
            const px = 26 + (i / 28) * 310;
            const py = 122 + (i % 4 === 1 ? -16 : i % 4 === 3 ? 14 : 0);
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('860V', 392, 74, 96);
        ctx2d.fillStyle = '#9FB3C8';
        ctx2d.font = '18px sans-serif';
        ctx2d.fillText('PEAK', 402, 106, 80);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('organ_telemetry_screen', plaqueHousing, matPlaque, [0.35 * S, 0.088 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const rearBay = markNamedPart(makeMesh('organ_rear_bay', makeRecessedPanel(0.46 * S, 0.095 * S, 0.036 * S, 0.022 * S, 0.020 * S, 0.006 * S), matSteel));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, plinth.position.y, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(rearBay);

    const postGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.022 * S], [0.012 * S, 0.032 * S], [0, 0.034 * S]], lodSeg(12));
    for (const sx of [-1, 1]) {
        const post = makeMesh(`organ_rear_terminal_${sx > 0 ? 'l' : 'r'}`, postGeo, sx > 0 ? matBrass : matGlow);
        post.rotation.x = -Math.PI * 0.5;
        post.position.set(sx * 0.14 * S, plinth.position.y, -L.plinthD * 0.5 - 0.010 * S);
        animGroup.add(post);
    }
    postGeo.dispose();

    // 2. Twin Brushed-Steel Cradle Stanchions Supporting the Eel Organ
    const deckTopY = deckY + L.deckH * 0.5;
    const cradleTopY = L.organY - L.rOrganY * 0.84;
    const stanchionH = cradleTopY - deckTopY + 0.030 * S;
    const stanchionGeo = makeRoundedBox(0.068 * S, stanchionH, 0.095 * S, 0.016 * S, 2, 2.5);
    const saddleGeo = makeRoundedBox(0.11 * S, 0.045 * S, 0.175 * S, 0.014 * S, 2, 2.4);
    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const st = markNamedPart(makeMesh(`organ_stanchion_${tag}`, stanchionGeo, matSteel));
        st.position.set(sx * L.stanchionX, deckTopY + stanchionH * 0.5 - 0.015 * S, 0);
        const sd = makeMesh(`organ_cradle_saddle_${tag}`, saddleGeo, matBrass);
        sd.position.set(sx * L.stanchionX, cradleTopY, 0);
        animGroup.add(st, sd);
        for (const sz of [-1, 1]) {
            const rv = makeMesh(`organ_stanchion_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            rv.position.set(sx * L.stanchionX, deckTopY + 0.022 * S, sz * 0.050 * S);
            animGroup.add(rv);
        }
    }
    stanchionGeo.dispose();
    saddleGeo.dispose();
    rivetGeo.dispose();

    // 3. Anatomical Electric Eel Cutaway Trunk (C-Section Loft + Muscle Rim + Belly Band + Anal Fin)
    const buildCutawayProfile = (rOutY, rOutZ, thick, cutDeg) => {
        const pts = [];
        const startRad = (cutDeg * Math.PI) / 180;
        const endRad = ((360 - cutDeg) * Math.PI) / 180;
        const steps = 18;
        for (let i = 0; i <= steps; i++) {
            const a = startRad + (i / steps) * (endRad - startRad);
            pts.push([rOutY * Math.sin(a), rOutZ * Math.cos(a)]);
        }
        for (let i = steps; i >= 0; i--) {
            const a = startRad + (i / steps) * (endRad - startRad);
            pts.push([(rOutY - thick) * Math.sin(a), (rOutZ - thick) * Math.cos(a)]);
        }
        return pts;
    };

    const eelPath = [
        [-L.organHalfL, L.organY + 0.012 * S, 0.012 * S],
        [-L.organHalfL * 0.35, L.organY + 0.022 * S, -0.014 * S],
        [L.organHalfL * 0.35, L.organY - 0.008 * S, 0.010 * S],
        [L.organHalfL, L.organY - 0.016 * S, -0.006 * S]
    ];

    const skinOuterPts = buildCutawayProfile(L.rOrganY, L.rOrganZ, L.wallThick, 50);
    const eelShellGeo = makeLoftSurface(eelPath, [
        { t: 0.0, profile: skinOuterPts, scaleX: 0.90, scaleY: 0.90 },
        { t: 0.32, profile: skinOuterPts, scaleX: 1.04, scaleY: 1.04 },
        { t: 0.68, profile: skinOuterPts, scaleX: 0.98, scaleY: 0.98 },
        { t: 1.0, profile: skinOuterPts, scaleX: 0.78, scaleY: 0.80 }
    ], { tubularSeg: lodSeg(22, 12), normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
    const eelShell = markNamedPart(makeMesh('eel_outer_skin_cutaway', eelShellGeo, matSkin));
    animGroup.add(eelShell);

    const musclePts = buildCutawayProfile(L.rOrganY - L.wallThick * 0.88, L.rOrganZ - L.wallThick * 0.88, 0.016 * S, 52);
    const muscleLinerGeo = makeLoftSurface(eelPath, [
        { t: 0.02, profile: musclePts, scaleX: 0.90, scaleY: 0.90 },
        { t: 0.32, profile: musclePts, scaleX: 1.04, scaleY: 1.04 },
        { t: 0.68, profile: musclePts, scaleX: 0.98, scaleY: 0.98 },
        { t: 0.98, profile: musclePts, scaleX: 0.78, scaleY: 0.80 }
    ], { tubularSeg: lodSeg(18, 10), normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
    const muscleLiner = markNamedPart(makeMesh('eel_muscle_liner', muscleLinerGeo, matMuscle));
    animGroup.add(muscleLiner);

    const bellyPath = [
        [-L.organHalfL * 0.94, L.organY - L.rOrganY * 0.84, 0.010 * S],
        [-L.organHalfL * 0.32, L.organY - L.rOrganY * 0.96, -0.012 * S],
        [L.organHalfL * 0.32, L.organY - L.rOrganY * 0.92, 0.008 * S],
        [L.organHalfL * 0.94, L.organY - L.rOrganY * 0.76, -0.004 * S]
    ];
    const bellyBand = makeMesh('eel_ventral_belly_band', makeTaperedTube(bellyPath, [0.036 * S, 0.044 * S, 0.040 * S, 0.028 * S], lodSeg(16), 8, { profile: 'ribbon', aspect: 0.42, normalHint: [0, 1, 0] }), matBelly);
    animGroup.add(bellyBand);

    const finPath = [
        [-L.organHalfL * 0.86, L.organY - L.rOrganY * 1.05, 0.014 * S],
        [-L.organHalfL * 0.30, L.organY - L.rOrganY * 1.18, -0.024 * S],
        [L.organHalfL * 0.30, L.organY - L.rOrganY * 1.14, 0.022 * S],
        [L.organHalfL * 0.88, L.organY - L.rOrganY * 0.96, -0.010 * S]
    ];
    const analFin = markNamedPart(makeMesh('eel_ventral_anal_fin', makeTaperedTube(finPath, [0.026 * S, 0.038 * S, 0.034 * S, 0.020 * S], lodSeg(18), 8, { profile: 'ribbon', aspect: 2.1, normalHint: [0, 1, 0] }), matSkin));
    animGroup.add(analFin);

    // Rear dorsal specimen index pins for back_34 visual richness
    const pinGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0.007 * S, 0.030 * S], [0, 0.034 * S]], 8);
    for (let i = 0; i < 4; i++) {
        const u = -0.66 + (i / 3) * 1.32;
        const pin = makeMesh(`eel_dorsal_index_pin_${i + 1}`, pinGeo, matBrass);
        pin.rotation.x = -Math.PI * 0.35;
        pin.position.set(u * L.organHalfL, L.organY + L.rOrganY * 0.62, -L.rOrganZ * 0.72);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    // 4. End-Cap Brass Electrode Rings & Anode / Cathode Collector Probes
    const endCapGeo = makeLatheProfile([
        [0, 0], [L.rOrganY * 0.76, 0], [L.rOrganY * 0.82, 0.018 * S],
        [L.rOrganY * 0.70, 0.034 * S], [0, 0.034 * S]
    ], lodSeg(18));
    const endCapL = markNamedPart(makeMesh('organ_endcap_anterior', endCapGeo, matBrass));
    endCapL.rotation.z = Math.PI * 0.5;
    endCapL.position.set(-L.organHalfL + 0.012 * S, L.organY + 0.010 * S, 0.010 * S);
    const endCapR = markNamedPart(makeMesh('organ_endcap_posterior', endCapGeo, matBrass));
    endCapR.rotation.z = -Math.PI * 0.5;
    endCapR.scale.set(0.86, 1.0, 0.86);
    endCapR.position.set(L.organHalfL - 0.012 * S, L.organY - 0.014 * S, -0.004 * S);
    animGroup.add(endCapL, endCapR);
    endCapGeo.dispose();

    const probeLPos = [-L.organHalfL - 0.068 * S, L.organY + 0.010 * S, 0.010 * S];
    const probeRPos = [L.organHalfL + 0.068 * S, L.organY - 0.014 * S, -0.004 * S];
    const probeTipGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
    const probeL = markNamedPart(makeMesh('organ_probe_anode', probeTipGeo, matBrass));
    probeL.position.set(...probeLPos);
    const probeR = markNamedPart(makeMesh('organ_probe_cathode', probeTipGeo, matBrass));
    probeR.position.set(...probeRPos);
    animGroup.add(probeL, probeR);
    probeTipGeo.dispose();

    makeStrutBetween('organ_probe_stem_l', [-L.organHalfL + 0.005 * S, L.organY + 0.010 * S, 0.010 * S], probeLPos, 0.016 * S, matSteel, { embed: 0.012 * S, parent: animGroup });
    makeStrutBetween('organ_probe_stem_r', [L.organHalfL - 0.005 * S, L.organY - 0.014 * S, -0.004 * S], probeRPos, 0.016 * S, matSteel, { embed: 0.012 * S, parent: animGroup });

    // 5. Interior Electrocyte Bio-Battery Stacks & Spinal Command Nerve Bus
    const spinePath = [
        [-L.organHalfL * 0.90, L.organY + 0.072 * S, -0.022 * S],
        [-L.organHalfL * 0.30, L.organY + 0.082 * S, -0.036 * S],
        [L.organHalfL * 0.30, L.organY + 0.060 * S, -0.018 * S],
        [L.organHalfL * 0.88, L.organY + 0.044 * S, -0.022 * S]
    ];
    const nerveTrunk = markNamedPart(makeMesh('eel_spinal_nerve_trunk', makeTaperedTube(spinePath, [0.024 * S, 0.026 * S, 0.022 * S, 0.016 * S], lodSeg(16), 8), matNerve));
    animGroup.add(nerveTrunk);

    const carrierPath = [
        [-L.organHalfL * 0.90, L.organY - 0.068 * S, -0.012 * S],
        [0, L.organY - 0.072 * S, -0.022 * S],
        [L.organHalfL * 0.88, L.organY - 0.062 * S, -0.014 * S]
    ];
    const lowerBus = makeMesh('eel_hunters_organ_bus', makeTaperedTube(carrierPath, 0.018 * S, lodSeg(14), 8), matBrass);
    animGroup.add(lowerBus);

    const discGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rDisc * 0.92, -0.018 * S], [L.rDisc, -0.008 * S],
        [L.rDisc, 0.008 * S], [L.rDisc * 0.92, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(14));
    const glowRingGeo = makeLatheProfile([
        [0, -0.007 * S], [L.rDisc * 0.78, -0.007 * S], [L.rDisc * 0.84, 0],
        [L.rDisc * 0.78, 0.007 * S], [0, 0.007 * S]
    ], lodSeg(14));

    const stackSpan = L.organLen * 0.66;
    const stackStartX = -stackSpan * 0.54;
    for (let i = 0; i < stackCount; i++) {
        const frac = stackCount > 1 ? i / (stackCount - 1) : 0.5;
        const xPos = stackStartX + frac * stackSpan;
        const yOff = (0.5 - frac) * 0.016 * S;
        const zOff = Math.sin(frac * Math.PI) * -0.014 * S;
        const scaleDisc = 1.0 - frac * 0.16;

        const electroCell = makeMesh(`electrocyte_stack_${i + 1}`, discGeo, matNerve);
        electroCell.rotation.z = Math.PI * 0.5;
        electroCell.scale.set(scaleDisc, 1.0, scaleDisc);
        electroCell.position.set(xPos, L.organY - 0.008 * S + yOff, 0.024 * S + zOff);

        const glowWafer = makeMesh(`electrocyte_glow_plate_${i + 1}`, glowRingGeo, matGlow, false);
        glowWafer.rotation.z = Math.PI * 0.5;
        glowWafer.scale.set(scaleDisc, 1.0, scaleDisc);
        glowWafer.position.set(xPos + 0.022 * S, L.organY - 0.008 * S + yOff, 0.028 * S + zOff);
        animGroup.add(electroCell, glowWafer);

        makeStrutBetween(
            `nerve_axon_${i + 1}`,
            [xPos, L.organY + 0.068 * S + yOff * 0.5, -0.022 * S + zOff],
            [xPos, L.organY + 0.012 * S + yOff, 0.020 * S + zOff],
            0.007 * S, matBrass, { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
        );
    }
    discGeo.dispose();
    glowRingGeo.dispose();

    // 6. Sachs' Organ Ion Core Pivot (Energy Core with Idle Motion)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.organHalfL * 0.66, L.organY - 0.010 * S, 0.028 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.9 }
    }));
    const coreCrystal = makeMesh('sachs_organ_ion_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))), matGlow, false);
    corePivot.add(coreCrystal);

    // 7. Optional Protective Lab Specimen Glass Dome
    if (hasGlassDome) {
        const domeRing = markNamedPart(makeMesh('specimen_dome_base_ring', new THREE.TorusGeometry(L.rDomeX * 0.96, 0.016 * S, 8, lodSeg(28)), matSteel));
        domeRing.rotation.x = Math.PI * 0.5;
        domeRing.scale.set(1.0, L.rDomeZ / L.rDomeX, 1.0);
        domeRing.position.set(0, deckTopY + 0.012 * S, 0);

        const domeGeo = makeLatheProfile([
            [0, 0.01 * S], [L.rDomeX * 0.96, 0.01 * S], [L.rDomeX * 0.96, 0.36 * S],
            [L.rDomeX * 0.88, 0.54 * S], [L.rDomeX * 0.64, 0.66 * S], [L.rDomeX * 0.30, 0.72 * S], [0, 0.73 * S]
        ], lodSeg(24), [1.0, 1.0, L.rDomeZ / L.rDomeX]);
        const domeMesh = markNamedPart(makeMesh('specimen_glass_dome', domeGeo, matGlass, false));
        domeMesh.position.set(0, deckTopY + 0.006 * S, 0);

        const capGeo = makeLatheProfile([
            [0, 0], [0.064 * S, 0], [0.068 * S, 0.018 * S], [0.044 * S, 0.036 * S], [0.024 * S, 0.048 * S], [0, 0.052 * S]
        ], lodSeg(14));
        const domeCap = makeMesh('specimen_dome_brass_cap', capGeo, matBrass);
        domeCap.position.set(0, deckTopY + 0.725 * S, 0);
        animGroup.add(domeRing, domeMesh, domeCap);
        capGeo.dispose();
    }

    // 8. Optional Bio-Electric Discharge Arcs & Orbiting Field Ring
    if (hasDischargeArcs) {
        const upperArc = makeMesh('organ_discharge_arc_top', makeLightningBoltGeo(probeLPos, probeRPos, {
            segments: 12, jaggedness: 0.052 * S, radius: 0.009 * S, branches: 1, seed: 42
        }), matGlow, false);
        upperArc.position.y += 0.14 * S;
        upperArc.userData.allowFloat = true;

        const frontArc = makeMesh('organ_discharge_arc_front', makeLightningBoltGeo(probeLPos, probeRPos, {
            segments: 10, jaggedness: 0.038 * S, radius: 0.008 * S, branches: 0, seed: 108
        }), matGlow, false);
        frontArc.position.z += 0.11 * S;
        frontArc.userData.allowFloat = true;
        animGroup.add(upperArc, frontArc);

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.organY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const fieldRing = makeMesh('organ_biofield_ring', new THREE.TorusGeometry(L.organHalfL * 1.06, 0.009 * S, 6, lodSeg(28)), matGlow, false);
        fieldRing.rotation.set(0.38, 0, 0.16);
        fieldRing.userData.allowFloat = true;
        ringPivot.add(fieldRing);
    }

    const labelY = hasGlassDome ? deckTopY + 0.84 * S : L.organY + L.rOrganY + 0.22 * S;
    addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(plinth, { name: 'col_organ_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(eelShell, { name: 'col_organ_specimen', type: 'capsule', axis: 'x', parentNode: animGroup, layer: 'prop' });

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
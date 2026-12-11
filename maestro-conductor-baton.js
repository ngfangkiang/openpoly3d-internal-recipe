// Asset: maestro_conductor_baton | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip)

export const meta = {
    id: 'maestro_conductor_baton',
    name: 'Maestro Conductor Baton',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core'],
    sceneTags: ['baton', 'wand', 'conductor', 'music', 'orchestra', 'maestro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'concert_ebony', options: ['concert_ebony', 'rosewood_gala', 'ivory_symphony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.04 },
        collarSpan: { type: 'number', group: 'proportion', default: 0.11, min: 0.07, max: 0.16, step: 0.015 },
        hasWristTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Concert Ebony',
            values: { finish: 'concert_ebony', accentColor: '', shaftLength: 0.48, collarSpan: 0.11, hasWristTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Chamber Baton',
            values: { finish: 'rosewood_gala', accentColor: '', shaftLength: 0.36, collarSpan: 0.07, hasWristTassel: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Symphony',
            values: { finish: 'ivory_symphony', accentColor: '', shaftLength: 0.62, collarSpan: 0.16, hasWristTassel: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Nocturne Encore',
            values: { finish: 'concert_ebony', accentColor: '#00E5FF', shaftLength: 0.52, collarSpan: 0.125, hasWristTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gilded Maestro',
            values: { finish: 'rosewood_gala', accentColor: '#FF9E2C', shaftLength: 0.44, collarSpan: 0.145, hasWristTassel: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orchestra_music_stand', 'concert_grand_piano', 'conductor_podium', 'acoustic_metronome_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['concert_ebony', 'rosewood_gala', 'ivory_symphony'], 'concert_ebony');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.36, 0.62, 0.48);
    const collarSpan = clamp(options.collarSpan, 0.07, 0.16, 0.11);
    const hasWristTassel = options.hasWristTassel !== undefined ? Boolean(options.hasWristTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, collarSpan, hasWristTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        concert_ebony: {
            handle: '#3B2F2F', shaft: '#FFF6E5', brass: '#D4A24C',
            darkMetal: '#2E333B', wrap: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C'
        },
        rosewood_gala: {
            handle: '#6E3B2B', shaft: '#F5E9D3', brass: '#E0B25B',
            darkMetal: '#382C2A', wrap: '#472B1B', tassel: '#2F6FD6', glow: '#FFB84D'
        },
        ivory_symphony: {
            handle: '#E6D8C3', shaft: '#EEF5FB', brass: '#C8A24A',
            darkMetal: '#3A414A', wrap: '#7A5438', tassel: '#7C3AED', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[finish] || PALETTES.concert_ebony;
    const glowHex = resolveHex(accentColor, pal.glow);

    const handleBotY = -0.105 * S;
    const handleTopY = 0.095 * S;
    const collarY = handleTopY + 0.028 * S;
    const shaftBaseY = collarY + 0.052 * S;

    const L = strictLayout({
        S,
        handleBotY,
        handleTopY,
        rGrip: 0.024 * S,
        rGripBelly: 0.032 * S,
        rPommel: 0.021 * S,
        collarY,
        collarW: collarSpan * S,
        collarThickX: 0.044 * S,
        shaftBaseY,
        shaftLen: shaftLength * S,
        rShaftBase: 0.0155 * S,
        rShaftTip: 0.0062 * S,
        rRing: 0.031 * S,
        rGem: 0.021 * S,
        rRivet: 0.0065 * S
    });

    const matHandle = makeMat('mat_baton_handle', 'wood_natural', {
        color: pal.handle, roughness: 0.74, metalness: 0.03, microKind: 'cork', aoMode: 'warm'
    });
    const matShaft = makeMat('mat_baton_shaft', 'primary_surface', {
        color: pal.shaft, roughness: 0.42, metalness: 0.05, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_baton_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_baton_dark', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
    });
    const matWrap = makeMat('mat_baton_wrap', 'secondary_trim', {
        color: pal.wrap, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matTassel = makeMat('mat_baton_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_baton_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.concert_ebony;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_baton_handle) matByName.mat_baton_handle.color.set(p.handle);
        if (matByName.mat_baton_shaft) matByName.mat_baton_shaft.color.set(p.shaft);
        if (matByName.mat_baton_brass) matByName.mat_baton_brass.color.set(p.brass);
        if (matByName.mat_baton_dark) matByName.mat_baton_dark.color.set(p.darkMetal);
        if (matByName.mat_baton_wrap) matByName.mat_baton_wrap.color.set(p.wrap);
        if (matByName.mat_baton_tassel) matByName.mat_baton_tassel.color.set(p.tassel);
        if (matByName.mat_baton_gem) {
            matByName.mat_baton_gem.color.set(g);
            setDayEmissive(matByName.mat_baton_gem, g, 0.35);
            setNightEmissive(matByName.mat_baton_gem, g, 1.55);
        }
    });

    // 1. Sculpted Pear-Bulb Ergonomic Handle (centered on grip [0, 0, 0])
    const handleGeo = makeLatheProfile([
        [0, L.handleBotY],
        [L.rPommel * 0.92, L.handleBotY],
        [L.rGripBelly * 0.96, L.handleBotY + 0.030 * S],
        [L.rGripBelly, -0.042 * S],
        [L.rGrip * 1.12, 0.0],
        [L.rGrip * 0.96, 0.045 * S],
        [L.rGrip * 0.88, L.handleTopY - 0.012 * S],
        [L.rGrip * 0.80, L.handleTopY],
        [0, L.handleTopY]
    ], 20);
    const handleMesh = markNamedPart(makeMesh('baton_handle_body', handleGeo, matHandle));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const evalGripRadius = (y) => {
        const u = clamp((y - L.handleBotY) / (L.handleTopY - L.handleBotY), 0, 1, 0.5);
        return L.rGripBelly * (1 - 0.34 * u) + 0.0025 * S * Math.sin(u * Math.PI);
    };
    const wrapGeo = wrapRibbonOnSurface(evalGripRadius, -0.055 * S, 0.052 * S, {
        turns: 3.5, samples: 44, thickness: 0.0045 * S, width: 0.014 * S, embed: 0.0015 * S, profile: 'strap'
    });
    const wrapMesh = markNamedPart(makeMesh('baton_grip_wrap', wrapGeo, matWrap));
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    // 2. Pommel Counterweight Assembly
    const pommelBottomY = L.handleBotY - 0.048 * S;
    const pommelFerruleGeo = makeLatheProfile([
        [0, L.handleBotY - 0.018 * S],
        [L.rPommel * 1.14, L.handleBotY - 0.018 * S],
        [L.rPommel * 1.24, L.handleBotY - 0.006 * S],
        [L.rPommel * 1.16, L.handleBotY + 0.012 * S],
        [0, L.handleBotY + 0.012 * S]
    ], 18);
    const pommelFerrule = markNamedPart(makeMesh('baton_pommel_ferrule', pommelFerruleGeo, matBrass));
    animGroup.add(pommelFerrule);
    pommelFerruleGeo.dispose();

    const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, pommelBottomY],
        [L.rPommel * 0.62, pommelBottomY + 0.004 * S],
        [L.rPommel * 1.02, pommelBottomY + 0.018 * S],
        [L.rPommel * 0.94, L.handleBotY - 0.014 * S],
        [0, L.handleBotY - 0.014 * S]
    ], 18), 0.12);
    const pommelCap = markNamedPart(makeMesh('baton_pommel_cap', pommelCapGeo, matDarkMetal));
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const pommelTrimGeo = makeLatheProfile([
        [0, pommelBottomY + 0.013 * S],
        [L.rPommel * 1.09, pommelBottomY + 0.015 * S],
        [L.rPommel * 1.09, pommelBottomY + 0.023 * S],
        [0, pommelBottomY + 0.025 * S]
    ], 18);
    animGroup.add(makeMesh('baton_pommel_trim', pommelTrimGeo, matBrass));
    pommelTrimGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const stud = makeMesh(`baton_pommel_rivet_${i}`, rivetGeo, matBrass);
        stud.position.set(Math.cos(ang) * L.rPommel * 1.15, L.handleBotY - 0.005 * S, Math.sin(ang) * L.rPommel * 1.15);
        animGroup.add(stud);
    }

    // 3. Sculpted Throat Ferrule & Lyre-Wing Concert Guard
    const throatGeo = makeLatheProfile([
        [0, L.handleTopY - 0.014 * S],
        [L.rGrip * 1.06, L.handleTopY - 0.010 * S],
        [L.rGrip * 1.18, L.handleTopY + 0.006 * S],
        [L.rGrip * 1.02, L.collarY],
        [0, L.collarY + 0.004 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('baton_throat_ferrule', throatGeo, matBrass)));
    throatGeo.dispose();

    const coreHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.collarThickX * 0.94, 0.068 * S, L.collarW * 0.58, 0.011 * S, 2, 2.5
    ), 0.12);
    const coreHousing = markNamedPart(makeMesh('baton_collar_core', coreHousingGeo, matDarkMetal));
    coreHousing.position.set(0, L.collarY + 0.018 * S, 0);
    animGroup.add(coreHousing);
    coreHousingGeo.dispose();

    const hw = L.collarW * 0.5;
    const lyreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.018 * S], [-hw * 0.72, -0.018 * S], [0, -0.026 * S],
        [hw * 0.72, -0.018 * S], [hw, 0.018 * S], [hw * 0.86, 0.044 * S],
        [hw * 0.36, 0.022 * S], [0, 0.034 * S], [-hw * 0.36, 0.022 * S], [-hw * 0.86, 0.044 * S]
    ], L.collarThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.15);
    const lyreGuard = markNamedPart(makeMesh('baton_lyre_guard', lyreGeo, matBrass));
    lyreGuard.position.set(0, L.collarY + 0.006 * S, 0);
    animGroup.add(lyreGuard);
    lyreGeo.dispose();

    for (const sz of [-1, 1]) {
        const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.collarThickX * 0.68, 0.032 * S, 0.028 * S, 0.009 * S, 2, 2.5
        ), 0.12);
        const finial = makeMesh(`baton_wing_finial_${sz > 0 ? 'f' : 'b'}`, finialGeo, matDarkMetal);
        finial.position.set(0, L.collarY + 0.026 * S, sz * (hw - 0.008 * S));
        animGroup.add(finial);
        finialGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`baton_collar_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matShaft);
            riv.position.set(sx * (L.collarThickX * 0.50), L.collarY + 0.006 * S, sz * (hw * 0.62));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Front (+X) & Back (-X) Sculpted Medallion Plaques + 256px Treble Crest Decal
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.046 * S, 0.046 * S, 0.004 * S, 2, 2.4), 0.10);
    const frontPlaque = markNamedPart(makeMesh('baton_crest_plaque_l', plaqueGeo, matBrass));
    frontPlaque.position.set(L.collarThickX * 0.46, L.collarY + 0.018 * S, 0);
    animGroup.add(frontPlaque);

    const backPlaque = markNamedPart(makeMesh('baton_crest_plaque_r', plaqueGeo, matBrass));
    backPlaque.position.set(-L.collarThickX * 0.46, L.collarY + 0.018 * S, 0);
    animGroup.add(backPlaque);
    plaqueGeo.dispose();

    const ventRibGeo = makeRoundedBox(0.008 * S, 0.028 * S, 0.007 * S, 0.002 * S, 2, 2.2);
    for (const sz of [-1, 1]) {
        const rib = makeMesh(`baton_back_vent_${sz > 0 ? 'f' : 'b'}`, ventRibGeo, matDarkMetal);
        rib.position.set(-L.collarThickX * 0.52, L.collarY + 0.018 * S, sz * 0.012 * S);
        animGroup.add(rib);
    }
    ventRibGeo.dispose();

    const crestMat = makeCanvasDecal('mat_baton_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkMetal;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.shaft;
        ctx2d.lineWidth = 4;
        for (let k = -1; k <= 1; k++) {
            const yy = h * (0.5 + k * 0.14);
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.22, yy);
            ctx2d.lineTo(w * 0.78, yy);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.44, h * 0.62, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.52, h * 0.62);
        ctx2d.lineTo(w * 0.52, h * 0.24);
        ctx2d.quadraticCurveTo(w * 0.74, h * 0.30, w * 0.68, h * 0.44);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.25, clipCircle: true });
    mountSurfaceDecal('baton_crest_decal', frontPlaque, crestMat, [0.036 * S, 0.036 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Acoustic Energy Core & Orbital Harmonic Ring
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.collarY + 0.044 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.14);
    corePivot.add(makeMesh('baton_core_gem', coreGemGeo, matGem, false));
    coreGemGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.shaftBaseY + 0.016 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const harmonicRingGeo = new THREE.TorusGeometry(L.rRing, 0.0042 * S, 8, 24);
    harmonicRingGeo.rotateX(Math.PI * 0.5);
    ringPivot.add(makeMesh('baton_harmonic_ring', harmonicRingGeo, matBrass));
    harmonicRingGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const bead = makeMesh(`baton_ring_bead_${i}`, beadGeo, i % 2 === 0 ? matGem : matBrass, false);
        bead.position.set(Math.cos(ang) * L.rRing, 0, Math.sin(ang) * L.rRing);
        ringPivot.add(bead);
    }
    beadGeo.dispose();

    // 5. Tapered Symphony Shaft, Brass Harmonic Ferrules & Luminous Tip
    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBase * 1.18, 0],
        [L.rShaftBase, 0.025 * S],
        [L.rShaftBase * 0.82, L.shaftLen * 0.30],
        [L.rShaftBase * 0.62, L.shaftLen * 0.66],
        [L.rShaftTip * 1.08, L.shaftLen * 0.94],
        [L.rShaftTip, L.shaftLen],
        [0, L.shaftLen]
    ], 16);
    const shaftMesh = markNamedPart(makeMesh('baton_shaft_main', shaftGeo, matShaft));
    shaftMesh.position.set(0, L.shaftBaseY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const evalShaftRadius = (y) => {
        const u = clamp(y / L.shaftLen, 0, 1, 0);
        return L.rShaftBase * (1 - u) + L.rShaftTip * u;
    };
    const inlayGeo = wrapRibbonOnSurface(evalShaftRadius, 0.028 * S, 0.115 * S, {
        turns: 2.5, samples: 36, thickness: 0.0022 * S, width: 0.0065 * S, embed: 0.0008 * S, profile: 'strap'
    });
    const inlayMesh = makeMesh('baton_shaft_inlay', inlayGeo, matBrass);
    inlayMesh.position.set(0, L.shaftBaseY, 0);
    animGroup.add(inlayMesh);
    inlayGeo.dispose();

    const ferruleFracs = [0.04, 0.28, 0.62];
    for (const [idx, frac] of ferruleFracs.entries()) {
        const yOff = L.shaftLen * frac;
        const rHere = evalShaftRadius(yOff) + 0.0032 * S;
        const fGeo = makeLatheProfile([
            [0, -0.008 * S],
            [rHere * 0.95, -0.008 * S],
            [rHere * 1.08, 0],
            [rHere * 0.95, 0.008 * S],
            [0, 0.008 * S]
        ], 14);
        const fMesh = makeMesh(`baton_shaft_ferrule_${idx}`, fGeo, idx === 0 ? matDarkMetal : matBrass);
        fMesh.position.set(0, L.shaftBaseY + yOff, 0);
        animGroup.add(fMesh);
        fGeo.dispose();
    }

    const tipY = L.shaftBaseY + L.shaftLen;
    const tipCollarGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rShaftTip * 1.42, -0.006 * S],
        [L.rShaftTip * 1.56, 0.004 * S],
        [L.rShaftTip * 1.20, 0.010 * S],
        [0, 0.010 * S]
    ], 14);
    const tipCollar = markNamedPart(makeMesh('baton_tip_collar', tipCollarGeo, matBrass));
    tipCollar.position.set(0, tipY, 0);
    animGroup.add(tipCollar);
    tipCollarGeo.dispose();

    const tipBeaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0125 * S, 0)), 0.14);
    const tipBeacon = markNamedPart(makeMesh('baton_tip_beacon', tipBeaconGeo, matGem, false));
    tipBeacon.position.set(0, tipY + 0.016 * S, 0);
    animGroup.add(tipBeacon);
    tipBeaconGeo.dispose();

    // 6. Optional Skinned Concert Silk Tassel
    if (hasWristTassel && roleProfile.enableTasselOrPlume !== false) {
        const loopGeo = new THREE.TorusGeometry(0.015 * S, 0.0042 * S, 6, 12);
        const pommelLoop = makeMesh('baton_pommel_loop', loopGeo, matBrass);
        pommelLoop.position.set(0, pommelBottomY - 0.008 * S, 0);
        animGroup.add(pommelLoop);
        loopGeo.dispose();

        const knotGeo = makeLatheProfile([
            [0, -0.014 * S],
            [0.011 * S, -0.008 * S],
            [0.013 * S, 0],
            [0.009 * S, 0.008 * S],
            [0, 0.010 * S]
        ], 12);
        const tasselKnot = makeMesh('baton_tassel_knot', knotGeo, matBrass);
        tasselKnot.position.set(0, pommelBottomY - 0.022 * S, 0);
        animGroup.add(tasselKnot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelBottomY - 0.026 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('baton_tassel_ribbon', [
            [0, 0, 0],
            [0.006 * S, -0.058 * S, -0.008 * S],
            [0.012 * S, -0.125 * S, -0.014 * S]
        ], [0.012 * S, 0.018 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY + 0.028 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_baton_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}
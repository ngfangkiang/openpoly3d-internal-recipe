// Asset: oversized_magnifying_glass | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'oversized_magnifying_glass',
    name: 'Oversized Detective Magnifying Glass',
    pack: 'detective_mystery_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'detective_tool', 'optical_lens'],
    sceneTags: ['magnifying_glass', 'detective', 'mystery', 'clue', 'pickup', 'steampunk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brass_walnut', options: ['brass_walnut', 'noir_silver', 'arcane_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lensRadius: { type: 'number', group: 'proportion', default: 0.14, min: 0.11, max: 0.17, step: 0.015 },
        hasSideLoupe: { type: 'boolean', group: 'structure', default: true },
        hasEvidenceTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sherlock Brass Hero', values: { colorway: 'brass_walnut', accentColor: '', lensRadius: 0.14, hasSideLoupe: true, hasEvidenceTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Inspector', values: { colorway: 'noir_silver', accentColor: '', lensRadius: 0.11, hasSideLoupe: false, hasEvidenceTag: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Curator Lens', values: { colorway: 'arcane_gold', accentColor: '', lensRadius: 0.17, hasSideLoupe: true, hasEvidenceTag: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'UV Forensic Night', values: { colorway: 'noir_silver', accentColor: '#00E5FF', lensRadius: 0.145, hasSideLoupe: true, hasEvidenceTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field Sleuth Bare', values: { colorway: 'brass_walnut', accentColor: '#FF9E2C', lensRadius: 0.155, hasSideLoupe: false, hasEvidenceTag: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['detective_evidence_kit', 'brass_pocket_compass', 'vintage_case_dossier', 'forensic_fingerprint_brush'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        inferPropVfxRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brass_walnut', 'noir_silver', 'arcane_gold'], 'brass_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lensRadius = clamp(options.lensRadius, 0.11, 0.17, 0.14);
    const hasSideLoupe = options.hasSideLoupe !== undefined ? Boolean(options.hasSideLoupe) : true;
    const hasEvidenceTag = options.hasEvidenceTag !== undefined ? Boolean(options.hasEvidenceTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, lensRadius, hasSideLoupe, hasEvidenceTag, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        brass_walnut: { brass: '#D4A24C', dark: '#3A414A', wood: '#7C4B2A', leather: '#5A3A22', glass: '#B8ECFF', tag: '#F2E6CC', wax: '#B8333E', glow: '#FF9E2C' },
        noir_silver: { brass: '#B8C4D0', dark: '#2A3038', wood: '#3F3430', leather: '#2E292B', glass: '#C6F2FF', tag: '#EAE4D8', wax: '#2F6FD6', glow: '#00E5FF' },
        arcane_gold: { brass: '#E2B44F', dark: '#342C44', wood: '#66382E', leather: '#4B283A', glass: '#D0F5FF', tag: '#FFF4DC', wax: '#9E3266', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.brass_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const handleLen = 0.22 * S;
    const rLens = lensRadius * S;
    const bezelRimW = 0.026 * S;
    const rLensInner = rLens - bezelRimW;
    const neckH = 0.048 * S;
    const lensCenterY = handleLen + neckH + rLens - 0.016 * S;

    const L = strictLayout({
        S,
        handleLen,
        handleMidY: handleLen * 0.52,
        rPommel: 0.046 * S,
        rHandle: 0.026 * S,
        rFerrule: 0.032 * S,
        neckH,
        rLens,
        rLensInner,
        bezelDepth: 0.038 * S,
        bezelRimW,
        lensCenterY,
        rLoupe: 0.048 * S,
        loupeDepth: 0.022 * S
    });

    const matBrass = makeMat('mat_mag_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_mag_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_mag_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_mag_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_mag_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matTag = makeMat('mat_mag_tag', 'cloth_accent', {
        color: pal.tag, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWax = makeMat('mat_mag_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.42, metalness: 0.04
    });
    const matEmissive = makeMat('mat_mag_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brass_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mag_brass) matByName.mat_mag_brass.color.set(p.brass);
        if (matByName.mat_mag_dark) matByName.mat_mag_dark.color.set(p.dark);
        if (matByName.mat_mag_wood) matByName.mat_mag_wood.color.set(p.wood);
        if (matByName.mat_mag_leather) matByName.mat_mag_leather.color.set(p.leather);
        if (matByName.mat_mag_glass) matByName.mat_mag_glass.color.set(p.glass);
        if (matByName.mat_mag_tag) matByName.mat_mag_tag.color.set(p.tag);
        if (matByName.mat_mag_wax) matByName.mat_mag_wax.color.set(p.wax);
        if (matByName.mat_mag_emissive) {
            matByName.mat_mag_emissive.color.set(g);
            setDayEmissive(matByName.mat_mag_emissive, g, 0.28);
            setNightEmissive(matByName.mat_mag_emissive, g, 1.55);
        }
    });

    const makeCirclePts = (radius, segs) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    // 1. Pommel Foot & Turned Walnut Handle
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPommel, 0],
        [L.rPommel * 1.04, 0.012 * S],
        [L.rPommel * 0.88, 0.024 * S],
        [L.rPommel * 0.94, 0.032 * S],
        [L.rHandle * 1.08, 0.044 * S],
        [0, 0.044 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('mag_pommel_foot', pommelGeo, matBrass)));
    pommelGeo.dispose();

    const pommelRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.038 * S],
        [L.rHandle * 1.24, 0.038 * S],
        [L.rHandle * 1.28, 0.046 * S],
        [L.rHandle * 1.12, 0.052 * S],
        [0, 0.052 * S]
    ], 16));
    animGroup.add(makeMesh('mag_pommel_ring', pommelRingGeo, matDark));
    pommelRingGeo.dispose();

    const evalHandleRadius = (y) => {
        const t = Math.max(0, Math.min(1, (y - 0.042 * S) / (L.handleLen - 0.072 * S)));
        return L.rHandle * (0.94 + 0.24 * Math.sin(t * Math.PI) - 0.06 * Math.cos(t * Math.PI * 2));
    };

    const handleGeo = makeLatheProfile([
        [0, 0.040 * S],
        [L.rHandle * 0.96, 0.044 * S],
        [L.rHandle * 1.12, L.handleLen * 0.36],
        [L.rHandle * 1.20, L.handleLen * 0.56],
        [L.rHandle * 1.08, L.handleLen * 0.74],
        [L.rHandle * 0.96, L.handleLen - 0.022 * S],
        [0, L.handleLen - 0.018 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('mag_handle_wood', handleGeo, matWood)));
    handleGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(evalHandleRadius, 0.062 * S, L.handleLen - 0.052 * S, {
        turns: 3.5, samples: 40, thickness: 0.005 * S, width: 0.016 * S, embed: 0.0015 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('mag_handle_wrap', wrapGeo, matLeather)));
    wrapGeo.dispose();

    // 2. Upper Brass Ferrule, Rivets & Back Serial Plaque
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.handleLen - 0.036 * S],
        [L.rFerrule * 1.06, L.handleLen - 0.034 * S],
        [L.rFerrule * 1.12, L.handleLen - 0.026 * S],
        [L.rFerrule * 1.02, L.handleLen - 0.018 * S],
        [L.rFerrule * 1.06, L.handleLen + 0.006 * S],
        [L.rFerrule * 0.92, L.handleLen + 0.018 * S],
        [0, L.handleLen + 0.018 * S]
    ], 18));
    const ferruleMesh = markNamedPart(makeMesh('mag_handle_ferrule', ferruleGeo, matBrass));
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const riv = makeMesh(`mag_ferrule_rivet_${i + 1}`, rivetGeo, matDark);
        riv.position.set(Math.cos(a) * L.rFerrule * 1.04, L.handleLen - 0.008 * S, Math.sin(a) * L.rFerrule * 1.04);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.024 * S, 0.010 * S, 0.003 * S, 2, 2.5));
    const plaqueMesh = makeMesh('mag_ferrule_plaque', plaqueGeo, matDark);
    plaqueMesh.position.set(0, L.handleLen - 0.008 * S, -(L.rFerrule * 0.98));
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const serialDecalMat = makeCanvasDecal('mat_mag_serial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 54px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('10X OPTIC', w * 0.5, h * 0.38, w - 36);
        ctx2d.font = 'bold 40px monospace';
        ctx2d.fillText('NO. 221B', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 192, roughness: 0.30, metalness: 0.35 });
    mountSurfaceDecal('mag_ferrule_plaque_decal', plaqueMesh, serialDecalMat, [0.028 * S, 0.018 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Sculpted Neck Yoke Bridge
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.026 * S, 0], [0.026 * S, 0],
        [0.038 * S, L.neckH * 0.65], [0.048 * S, L.neckH + 0.018 * S],
        [-0.048 * S, L.neckH + 0.018 * S], [-0.038 * S, L.neckH * 0.65]
    ], L.bezelDepth * 0.86, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }));
    const yokeMesh = markNamedPart(makeMesh('mag_neck_yoke', yokeGeo, matDark));
    yokeMesh.position.set(0, L.handleLen + 0.004 * S, 0);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    // 4. Oversized Beveled Brass Bezel & Stepped Inner Retaining Ring
    const outerRimPts = makeCirclePts(L.rLens, 28);
    const innerRimPts = makeCirclePts(L.rLensInner, 28);
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerRimPts, L.bezelDepth, 0.007 * S, {
        axis: 'z', bevelSegments: 2, holes: [innerRimPts]
    }), 0.14);
    const bezelMesh = markNamedPart(makeMesh('mag_bezel_outer', bezelGeo, matBrass));
    bezelMesh.position.set(0, L.lensCenterY, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const retainOuterPts = makeCirclePts(L.rLensInner + 0.009 * S, 24);
    const retainInnerPts = makeCirclePts(L.rLensInner - 0.007 * S, 24);
    const retainGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(retainOuterPts, L.bezelDepth * 1.14, 0.0035 * S, {
        axis: 'z', bevelSegments: 2, holes: [retainInnerPts]
    }));
    const retainMesh = markNamedPart(makeMesh('mag_bezel_inner_ring', retainGeo, matDark));
    retainMesh.position.set(0, L.lensCenterY, 0);
    animGroup.add(retainMesh);
    retainGeo.dispose();

    // 5. Biconvex Optical Glass Lens
    const lensHalfT = 0.016 * S;
    const lensGeo = makeLatheProfile([
        [0, -lensHalfT],
        [L.rLensInner * 0.45, -lensHalfT * 0.88],
        [L.rLensInner * 0.82, -lensHalfT * 0.52],
        [L.rLensInner + 0.003 * S, 0],
        [L.rLensInner * 0.82, lensHalfT * 0.52],
        [L.rLensInner * 0.45, lensHalfT * 0.88],
        [0, lensHalfT]
    ], 24);
    const lensMesh = markNamedPart(makeMesh('mag_glass_lens', lensGeo, matGlass, false));
    lensMesh.position.set(0, L.lensCenterY, 0);
    lensMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(lensMesh);
    lensGeo.dispose();

    // 6. Optical Forensic Reticle Ring under core_pivot (Localized Night Glow)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lensCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const retOuterPts = makeCirclePts(L.rLensInner - 0.008 * S, 24);
    const retInnerPts = makeCirclePts(L.rLensInner - 0.014 * S, 24);
    const retRingGeo = makeBeveledExtrude(retOuterPts, 0.005 * S, 0.001 * S, {
        axis: 'z', bevelSegments: 1, holes: [retInnerPts]
    });
    corePivot.add(makeMesh('mag_reticle_ring', retRingGeo, matEmissive, false));
    retRingGeo.dispose();

    const pipGeo = makeRoundedBox(0.006 * S, 0.018 * S, 0.006 * S, 0.002 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const pip = makeMesh(`mag_reticle_pip_${i + 1}`, pipGeo, matEmissive, false);
        const rPip = L.rLensInner - 0.020 * S;
        pip.position.set(Math.cos(a) * rPip, Math.sin(a) * rPip, 0);
        pip.rotation.z = a - Math.PI * 0.5;
        corePivot.add(pip);
    }
    pipGeo.dispose();

    // 7. Top Calibration Crown & Side Clamp Lugs (Front, Back & Top-Down Detail)
    const topLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, L.bezelDepth * 1.08, 0.006 * S, 2, 2.5));
    const topLug = markNamedPart(makeMesh('mag_crown_lug_top', topLugGeo, matDark));
    topLug.position.set(0, L.lensCenterY + L.rLens - 0.002 * S, 0);
    animGroup.add(topLug);
    topLugGeo.dispose();

    const crownKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.012 * S, 0],
        [0.014 * S, 0.012 * S],
        [0.020 * S, 0.016 * S],
        [0.020 * S, 0.030 * S],
        [0.014 * S, 0.034 * S],
        [0, 0.036 * S]
    ], 14));
    const crownKnob = markNamedPart(makeMesh('mag_crown_knob', crownKnobGeo, matBrass));
    crownKnob.position.set(0, L.lensCenterY + L.rLens + 0.008 * S, 0);
    animGroup.add(crownKnob);
    crownKnobGeo.dispose();

    const clampLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.038 * S, L.bezelDepth * 1.12, 0.005 * S, 2, 2.5));
    const screwGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const lug = makeMesh(`mag_clamp_lug_${tag}`, clampLugGeo, matDark);
        lug.position.set(sx * (L.rLens - 0.002 * S), L.lensCenterY, 0);
        animGroup.add(lug);
        for (const sz of [-1, 1]) {
            const sc = makeMesh(`mag_clamp_screw_${tag}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matBrass);
            sc.position.set(sx * (L.rLens + 0.001 * S), L.lensCenterY, sz * (L.bezelDepth * 0.56));
            animGroup.add(sc);
        }
    }
    clampLugGeo.dispose();
    screwGeo.dispose();

    // 8. Optional Hinged Side Inspection Loupe (Asymmetric Hero Structure Knob)
    if (hasSideLoupe) {
        const loupePivot = markNamedPart(mountPivotAtLocal('loupe_pivot', animGroup, [L.rLens + 0.008 * S, L.lensCenterY, 0], {
            role: 'hinge_flap', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-95, 18] }
        }));
        const loupeOffset = makeOffsetGroup(loupePivot, 'loupe_offset', { rot: [0, 0, -0.32] });

        const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.018 * S], [0.009 * S, -0.018 * S], [0.009 * S, 0.018 * S], [0, 0.018 * S]
        ], 10));
        const pinMesh = makeMesh('mag_loupe_hinge_pin', pinGeo, matBrass);
        pinMesh.rotation.x = Math.PI * 0.5;
        loupeOffset.add(pinMesh);
        pinGeo.dispose();

        const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.016 * S, 0.004 * S, 2, 2.5));
        const armMesh = makeMesh('mag_loupe_arm', armGeo, matDark);
        armMesh.position.set(0.020 * S, 0, 0);
        loupeOffset.add(armMesh);
        armGeo.dispose();

        const loupeCenterX = 0.032 * S + L.rLoupe;
        const loupeOuterPts = makeCirclePts(L.rLoupe, 20);
        const loupeInnerPts = makeCirclePts(L.rLoupe - 0.011 * S, 20);
        const loupeRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(loupeOuterPts, L.loupeDepth, 0.004 * S, {
            axis: 'z', bevelSegments: 2, holes: [loupeInnerPts]
        }), 0.12);
        const loupeRim = markNamedPart(makeMesh('mag_loupe_bezel', loupeRimGeo, matBrass));
        loupeRim.position.set(loupeCenterX, 0, 0);
        loupeOffset.add(loupeRim);
        loupeRimGeo.dispose();

        const loupeGlassGeo = makeLatheProfile([
            [0, -0.008 * S], [L.rLoupe * 0.65, -0.005 * S], [L.rLoupe - 0.009 * S, 0],
            [L.rLoupe * 0.65, 0.005 * S], [0, 0.008 * S]
        ], 16);
        const loupeGlass = makeMesh('mag_loupe_glass', loupeGlassGeo, matGlass, false);
        loupeGlass.position.set(loupeCenterX, 0, 0);
        loupeGlass.rotation.x = Math.PI * 0.5;
        loupeOffset.add(loupeGlass);
        loupeGlassGeo.dispose();

        const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.5));
        const tabMesh = makeMesh('mag_loupe_thumb_tab', tabGeo, matDark);
        tabMesh.position.set(loupeCenterX + L.rLoupe + 0.005 * S, 0, 0);
        loupeOffset.add(tabMesh);
        tabGeo.dispose();
    }

    // 9. Optional Hanging Evidence Tag (Storytelling & Back-View Detail)
    if (hasEvidenceTag) {
        const tagGroup = makeGroup('mag_evidence_tag_group');
        tagGroup.position.set(-(L.rFerrule + 0.004 * S), L.handleLen - 0.018 * S, 0);
        animGroup.add(markNamedPart(tagGroup));

        const eyeletGeo = new THREE.TorusGeometry(0.010 * S, 0.003 * S, 6, 12);
        const eyelet = makeMesh('mag_tag_eyelet', eyeletGeo, matBrass);
        eyelet.rotation.y = Math.PI * 0.5;
        tagGroup.add(eyelet);
        eyeletGeo.dispose();

        const cordGeo = makeTaperedTube([
            [0, -0.006 * S, 0],
            [-0.016 * S, -0.022 * S, 0.004 * S],
            [-0.024 * S, -0.044 * S, 0.006 * S]
        ], 0.0028 * S, 8, 6);
        tagGroup.add(makeMesh('mag_tag_cord', cordGeo, matLeather));
        cordGeo.dispose();

        const cardHolder = makeGroup('mag_tag_card_holder');
        cardHolder.position.set(-0.028 * S, -0.080 * S, 0.006 * S);
        cardHolder.rotation.set(0.06, 0.18, -0.14);
        tagGroup.add(cardHolder);

        const cardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.076 * S, 0.008 * S, 0.003 * S, 2, 2.5));
        const cardMesh = makeMesh('mag_tag_card', cardGeo, matTag);
        cardHolder.add(cardMesh);
        cardGeo.dispose();

        const tagDecalMat = makeCanvasDecal('mat_mag_tag_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.tag;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.wax;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = pal.wax;
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('EVIDENCE', w * 0.5, h * 0.28, w - 36);
            ctx2d.fillStyle = '#2B2520';
            ctx2d.font = 'bold 54px monospace';
            ctx2d.fillText('#07', w * 0.5, h * 0.54, w - 36);
            ctx2d.strokeStyle = '#6E5A48';
            ctx2d.lineWidth = 4;
            ctx2d.beginPath();
            ctx2d.moveTo(42, h * 0.72);
            ctx2d.lineTo(w - 42, h * 0.72);
            ctx2d.moveTo(56, h * 0.82);
            ctx2d.lineTo(w - 56, h * 0.82);
            ctx2d.stroke();
        }, { width: 256, height: 320, roughness: 0.82, metalness: 0.0 });
        mountSurfaceDecal('mag_tag_front_decal', cardMesh, tagDecalMat, [0.048 * S, 0.066 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: cardHolder
        });

        const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.015 * S, 0], [0.016 * S, 0.004 * S], [0.012 * S, 0.006 * S], [0, 0.005 * S]
        ], 12));
        const sealMesh = makeMesh('mag_tag_wax_seal', sealGeo, matWax);
        sealMesh.position.set(0, -0.012 * S, -0.0045 * S);
        sealMesh.rotation.x = -Math.PI * 0.5;
        cardHolder.add(sealMesh);
        sealGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.lensCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [0, L.handleMidY, 0], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_magnifier_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}
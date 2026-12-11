// Asset: cilia_hair_fringe | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Microscopic ciliated epithelium showcase with metachronal wave fringe, basal bodies & 9+2 axoneme core.

export const meta = {
    id: 'cilia_hair_fringe',
    name: 'Cilia Hair Fringe',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'educational_diagram', 'orbital_icon'],
    sceneTags: ['science', 'biology', 'microscopy', 'cilia', 'cell', 'showcase', 'clinical_lab'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bio_teal', options: ['bio_teal', 'fluorescent_lab', 'clinical_coral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ciliaHeight: { type: 'number', group: 'proportion', default: 0.48, min: 0.34, max: 0.66, step: 0.08 },
        ciliaRows: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFlowRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bio Teal Epithelium', values: { colorway: 'bio_teal', accentColor: '', ciliaHeight: 0.48, ciliaRows: 3, hasFlowRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Coral Slide', values: { colorway: 'clinical_coral', accentColor: '', ciliaHeight: 0.34, ciliaRows: 2, hasFlowRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dense Fluorescent Fringe', values: { colorway: 'fluorescent_lab', accentColor: '', ciliaHeight: 0.66, ciliaRows: 4, hasFlowRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Fluorescence View', values: { colorway: 'fluorescent_lab', accentColor: '#00E5FF', ciliaHeight: 0.50, ciliaRows: 3, hasFlowRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Coral Brush Border', values: { colorway: 'clinical_coral', accentColor: '#FF9E2C', ciliaHeight: 0.58, ciliaRows: 4, hasFlowRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['eukaryotic_cell_cutaway', 'dna_double_helix_stand', 'mitochondrion_cross_section', 'paramecium_microbe_model'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bio_teal', 'fluorescent_lab', 'clinical_coral'], 'bio_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ciliaHeight = clamp(options.ciliaHeight, 0.34, 0.66, 0.48);
    const ciliaRows = clampInt(options.ciliaRows, 2, 4, 3);
    const hasFlowRing = options.hasFlowRing !== undefined ? Boolean(options.hasFlowRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ciliaHeight, ciliaRows, hasFlowRing, nightMode, scale: S });

    const PALETTES = {
        bio_teal: {
            cilia: '#43C6B8',
            membrane: '#D99B8C',
            deepTissue: '#B56F65',
            plinth: '#262C36',
            steel: '#B8C4D0',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        fluorescent_lab: {
            cilia: '#6AE07A',
            membrane: '#5A78C8',
            deepTissue: '#3B4E8A',
            plinth: '#1E242E',
            steel: '#C4D0DC',
            glass: '#7CE8FF',
            glow: '#00E5FF'
        },
        clinical_coral: {
            cilia: '#F28A72',
            membrane: '#F0C7A8',
            deepTissue: '#C98A68',
            plinth: '#2C282A',
            steel: '#D4A24C',
            glass: '#FFE0B5',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bio_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.92 * S,
        plinthH: 0.14 * S,
        plinthD: 0.66 * S,
        laminaW: 0.78 * S,
        laminaH: 0.065 * S,
        laminaD: 0.50 * S,
        cellBlockW: 0.74 * S,
        cellBlockH: 0.28 * S,
        cellBlockD: 0.46 * S,
        apicalH: 0.045 * S,
        ciliaH: ciliaHeight * S,
        ciliaCols: 6,
        ciliaRows,
        rCiliumBase: 0.022 * S,
        rCiliumTip: 0.0085 * S,
        rBasalBody: 0.032 * S,
        rAxonemeRing: 0.095 * S,
        rFlowOrbit: 0.48 * S
    });

    const matPlinth = makeMat('mat_cilia_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_cilia_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDeepTissue = makeMat('mat_cilia_lamina', 'organic_skin', {
        color: pal.deepTissue, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matMembrane = makeMat('mat_cilia_membrane', 'organic_skin', {
        color: pal.membrane, roughness: 0.50, metalness: 0.03, microKind: 'hide_wrinkle'
    });
    const matCilia = makeMat('mat_cilia_strand', 'primary_surface', {
        color: pal.cilia, roughness: 0.36, metalness: 0.05, hdrClearcoat: 0.55
    });
    const matGlass = makeMat('mat_cilia_mucus', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.08, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_cilia_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bio_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cilia_strand) matByName.mat_cilia_strand.color.set(p.cilia);
        if (matByName.mat_cilia_membrane) matByName.mat_cilia_membrane.color.set(p.membrane);
        if (matByName.mat_cilia_lamina) matByName.mat_cilia_lamina.color.set(p.deepTissue);
        if (matByName.mat_cilia_plinth) matByName.mat_cilia_plinth.color.set(p.plinth);
        if (matByName.mat_cilia_steel) matByName.mat_cilia_steel.color.set(p.steel);
        if (matByName.mat_cilia_mucus) matByName.mat_cilia_mucus.color.set(p.glass);
        if (matByName.mat_cilia_glow) {
            matByName.mat_cilia_glow.color.set(g);
            setDayEmissive(matByName.mat_cilia_glow, g, 0.32);
            setNightEmissive(matByName.mat_cilia_glow, g, 1.45);
        }
    });

    // --- 1. Laboratory Specimen Plinth & Hardware ---
    const plinthY = 0.022 * S + L.plinthH * 0.5;
    const plinth = markNamedPart(makeMesh(
        'specimen_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, plinthY, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.12 * S, 0.030 * S, 0.12 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
            foot.position.set(sx * (L.plinthW * 0.40), 0.015 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthTopY = plinthY + L.plinthH * 0.5;
    const stageRim = markNamedPart(makeMesh(
        'specimen_stage_rim',
        makeRoundedBox(L.plinthW * 0.92, 0.028 * S, L.plinthD * 0.88, 0.014 * S, 2, 2.5),
        matSteel
    ));
    stageRim.position.set(0, plinthTopY + 0.008 * S, 0);
    animGroup.add(stageRim);

    // Front Telemetry Plaque (mounted via mountOnBounds + mountSurfaceDecal)
    const plaqueHousing = markNamedPart(makeMesh(
        'specimen_plaque_bezel',
        makeRoundedBox(0.38 * S, 0.092 * S, 0.044 * S, 0.012 * S, 2, 2.6),
        matSteel
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_cilia_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F4F8FC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('CILIA HAIR FRINGE', 34, 68, w - 68);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('9+2 AXONEME · METACHRONAL WAVE', 34, 114, w - 68);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('specimen_plaque_face', plaqueHousing, matPlaque, [0.33 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear calibration vent for BACK 3/4 detail
    const rearVent = makeMesh(
        'specimen_rear_vent',
        makeRecessedPanel(L.plinthW * 0.46, L.plinthH * 0.56, 0.036 * S, 0.022 * S, 0.020 * S, 0.006 * S),
        matSteel
    );
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, plinthY, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(rearVent);

    // --- 2. Epithelial Tissue Block, Cutaway Organelles & Side Clamps ---
    const laminaY = plinthTopY + 0.018 * S + L.laminaH * 0.5;
    const lamina = markNamedPart(makeMesh(
        'basement_membrane_lamina',
        makeRoundedBox(L.laminaW, L.laminaH, L.laminaD, 0.020 * S, 2, 2.3),
        matDeepTissue
    ));
    lamina.position.set(0, laminaY, 0);
    animGroup.add(lamina);

    // Side steel microscope slide clamps
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const clampPost = makeMesh(
            `stage_clamp_post_${sideTag}`,
            makeRoundedBox(0.042 * S, 0.11 * S, 0.068 * S, 0.010 * S, 2, 2.5),
            matSteel
        );
        clampPost.position.set(sx * (L.laminaW * 0.5 + 0.020 * S), plinthTopY + 0.055 * S, 0);
        const clampArm = makeMesh(
            `stage_clamp_arm_${sideTag}`,
            makeRoundedBox(0.088 * S, 0.024 * S, 0.056 * S, 0.008 * S, 2, 2.5),
            matSteel
        );
        clampArm.position.set(sx * (L.laminaW * 0.5 - 0.012 * S), laminaY + L.laminaH * 0.5 + 0.006 * S, 0);
        const clampKnob = makeMesh(
            `stage_clamp_bolt_${sideTag}`,
            makeLatheProfile([
                [0, 0], [0.022 * S, 0], [0.024 * S, 0.018 * S], [0.018 * S, 0.026 * S], [0, 0.026 * S]
            ], lodSeg(12, 8)),
            matPlinth
        );
        clampKnob.position.set(sx * (L.laminaW * 0.5 + 0.020 * S), plinthTopY + 0.105 * S, 0);
        animGroup.add(clampPost, clampArm, clampKnob);
    }

    // Three columnar epithelial cells side-by-side
    const cellBaseY = laminaY + L.laminaH * 0.5 - 0.010 * S;
    const cellCenterY = cellBaseY + L.cellBlockH * 0.5;
    const colW = (L.cellBlockW - 0.024 * S) / 3;
    const cellGeo = makeRoundedBox(colW, L.cellBlockH, L.cellBlockD, 0.032 * S, 3, 2.35);
    const nucleusGeo = makeSmoothBlob(0.056 * S, { wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 6), amp: 0.08, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.72, seed: 19 });
    for (let ci = 0; ci < 3; ci++) {
        const cx = (ci - 1) * (colW + 0.008 * S);
        const cellMesh = markNamedPart(makeMesh(`epithelial_cell_${ci + 1}`, cellGeo, matMembrane));
        cellMesh.position.set(cx, cellCenterY, 0);
        animGroup.add(cellMesh);

        // Front cutaway organelle recess & glowing nucleus
        const recess = makeMesh(
            `cell_cutaway_bay_${ci + 1}`,
            makeRecessedPanel(colW * 0.72, L.cellBlockH * 0.62, 0.038 * S, 0.018 * S, 0.024 * S, 0.006 * S),
            matDeepTissue
        );
        recess.position.set(cx, cellCenterY - 0.01 * S, L.cellBlockD * 0.5 - 0.010 * S);
        const nucleus = makeMesh(`cell_nucleus_${ci + 1}`, nucleusGeo, matGlow, false);
        nucleus.position.set(cx, cellCenterY - 0.015 * S, L.cellBlockD * 0.5 + 0.002 * S);
        animGroup.add(recess, nucleus);

        // Rear lateral junction rib for BACK 3/4 richness
        const rearRib = makeMesh(
            `cell_rear_junction_${ci + 1}`,
            makeRoundedBox(colW * 0.78, L.cellBlockH * 0.56, 0.026 * S, 0.010 * S, 2, 2.3),
            matDeepTissue
        );
        rearRib.position.set(cx, cellCenterY, -L.cellBlockD * 0.5 - 0.004 * S);
        animGroup.add(rearRib);
    }
    cellGeo.dispose();
    nucleusGeo.dispose();

    // Apical plasma membrane deck (cilia anchor surface)
    const apicalY = cellBaseY + L.cellBlockH + L.apicalH * 0.5 - 0.012 * S;
    const apicalDeck = markNamedPart(makeMesh(
        'apical_membrane_deck',
        makeRoundedBox(L.cellBlockW * 1.02, L.apicalH, L.cellBlockD * 1.02, 0.018 * S, 3, 2.4),
        matMembrane
    ));
    apicalDeck.position.set(0, apicalY, 0);
    animGroup.add(apicalDeck);

    // Translucent periciliary fluid film over apical deck
    const fluidFilm = makeMesh(
        'periciliary_fluid_film',
        makeRoundedBox(L.cellBlockW * 0.96, 0.026 * S, L.cellBlockD * 0.94, 0.010 * S, 2, 2.5),
        matGlass,
        false
    );
    fluidFilm.position.set(0, apicalY + L.apicalH * 0.5 + 0.008 * S, 0);
    animGroup.add(fluidFilm);

    // --- 3. Hero Cilia Hair Fringe (Metachronal Wave) & Basal Bodies ---
    const apicalTopY = apicalY + L.apicalH * 0.5;
    const basalGeo = makeLatheProfile([
        [0, -0.014 * S],
        [L.rBasalBody, -0.014 * S],
        [L.rBasalBody * 1.06, 0.006 * S],
        [L.rBasalBody * 0.84, 0.024 * S],
        [0, 0.024 * S]
    ], lodSeg(10, 6));

    const spanX = L.cellBlockW * 0.78;
    const spanZ = L.cellBlockD * 0.68;
    const tSeg = lodSeg(10, 6);
    const rSeg = lodSeg(7, 5);

    for (let r = 0; r < L.ciliaRows; r++) {
        const vFrac = L.ciliaRows > 1 ? r / (L.ciliaRows - 1) : 0.5;
        const rowZ = (vFrac - 0.5) * spanZ;
        const staggerX = (r % 2 === 1) ? (spanX / (L.ciliaCols * 2.2)) : 0;

        for (let c = 0; c < L.ciliaCols; c++) {
            const uFrac = L.ciliaCols > 1 ? c / (L.ciliaCols - 1) : 0.5;
            const bx = (uFrac - 0.5) * spanX + staggerX * 0.45 + (rand() - 0.5) * 0.014 * S;
            const bz = rowZ + (rand() - 0.5) * 0.014 * S;

            // Basal body (kinetosome) embedded into apical membrane
            const basal = makeMesh(`basal_body_r${r + 1}_c${c + 1}`, basalGeo, matDeepTissue);
            basal.position.set(bx, apicalTopY, bz);
            animGroup.add(basal);

            // Metachronal wave phase: rhythmic sweep from -X to +X with slight +Z whip
            const phase = uFrac * Math.PI * 1.35 + vFrac * 0.55;
            const waveLeanX = (0.11 + 0.075 * Math.sin(phase)) * S;
            const waveWhipZ = (0.045 + 0.032 * Math.cos(phase)) * S;
            const hVar = L.ciliaH * (0.90 + 0.16 * Math.sin(phase * 0.8 + 0.4) + (rand() - 0.5) * 0.05);

            const pts = [
                [bx, apicalTopY - 0.010 * S, bz],
                [bx + waveLeanX * 0.16, apicalTopY + hVar * 0.26, bz + waveWhipZ * 0.14],
                [bx + waveLeanX * 0.48, apicalTopY + hVar * 0.56, bz + waveWhipZ * 0.44],
                [bx + waveLeanX * 0.88, apicalTopY + hVar * 0.82, bz + waveWhipZ * 0.78],
                [bx + waveLeanX * 1.24, apicalTopY + hVar, bz + waveWhipZ * 1.05]
            ];
            const rads = [
                L.rCiliumBase * 1.05,
                L.rCiliumBase * 0.90,
                L.rCiliumBase * 0.72,
                L.rCiliumBase * 0.52,
                L.rCiliumTip
            ];

            const ciliumGeo = makeTaperedTube(pts, rads, tSeg, rSeg, { profile: 'round', capEnds: true });
            const ciliumMesh = makeMesh(`cilium_hair_r${r + 1}_c${c + 1}`, ciliumGeo, matCilia);
            if (r === 0 && c === 2) markNamedPart(ciliumMesh);
            animGroup.add(ciliumMesh);
        }
    }
    basalGeo.dispose();

    // --- 4. Core Pivot: Magnified 9+2 Axoneme Microtubule Emblem ---
    const coreY = apicalTopY + L.ciliaH + 0.13 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.75 }
    }));

    // Outer axoneme plasma sheath ring
    const sheathRing = makeMesh(
        'axoneme_outer_sheath',
        new THREE.TorusGeometry(L.rAxonemeRing, 0.014 * S, 8, lodSeg(24, 16)),
        matSteel
    );
    sheathRing.rotation.x = Math.PI * 0.5;
    sheathRing.userData.allowFloat = true;
    corePivot.add(sheathRing);

    // 9 outer microtubule doublets + 2 central singlets (canonical 9+2 cilia structure)
    const doubletGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    for (let i = 0; i < 9; i++) {
        const ang = (i / 9) * Math.PI * 2;
        const doublet = makeMesh(`axoneme_doublet_${i + 1}`, doubletGeo, matGlow, false);
        doublet.position.set(Math.cos(ang) * L.rAxonemeRing * 0.72, 0, Math.sin(ang) * L.rAxonemeRing * 0.72);
        doublet.userData.allowFloat = true;
        corePivot.add(doublet);
    }
    for (const sx of [-1, 1]) {
        const central = makeMesh(`axoneme_central_${sx > 0 ? 'l' : 'r'}`, doubletGeo, matCilia, false);
        central.position.set(sx * 0.018 * S, 0, 0);
        central.userData.allowFloat = true;
        corePivot.add(central);
    }
    doubletGeo.dispose();

    // --- 5. Optional Orbital Mucociliary Flow Ring (`hasFlowRing`) ---
    if (hasFlowRing) {
        const flowY = apicalTopY + L.ciliaH * 0.62;
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, flowY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 15, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.65 }
        }));

        const trackGeo = new THREE.TorusGeometry(L.rFlowOrbit, 0.011 * S, 8, lodSeg(28, 18));
        const trackMesh = makeMesh('mucociliary_flow_ring', trackGeo, matSteel, false);
        trackMesh.rotation.set(Math.PI * 0.5 + 0.14, 0, 0.10);
        trackMesh.userData.allowFloat = true;
        ringPivot.add(trackMesh);
        trackGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        for (let b = 0; b < 4; b++) {
            const ang = (b / 4) * Math.PI * 2;
            const bead = makeMesh(`flow_particle_${b + 1}`, beadGeo, matGlow, false);
            bead.position.set(
                Math.cos(ang) * L.rFlowOrbit,
                Math.sin(ang) * L.rFlowOrbit * 0.14,
                Math.sin(ang) * L.rFlowOrbit
            );
            bead.userData.allowFloat = true;
            ringPivot.add(bead);
        }
        beadGeo.dispose();
    }

    // --- 6. Standard Sockets & Colliders ---
    addSocket('label_anchor', animGroup, [0, coreY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_cilia_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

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
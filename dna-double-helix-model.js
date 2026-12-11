// Asset: dna_double_helix_model | Pack: science_edu | OpenPoly3D V1.0 Recipe
// DNA Double Helix scientific showcase model on a clinical lab telemetry pedestal with color-coded A-T/C-G base pairs.
export const meta = {
    id: 'dna_double_helix_model',
    name: 'DNA Double Helix Model',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'scientific_model'],
    sceneTags: ['science', 'dna', 'helix', 'biology', 'lab', 'education', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_lab', options: ['clinical_lab', 'bioluminescent', 'royal_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        helixRadius: { type: 'number', group: 'proportion', default: 0.20, min: 0.16, max: 0.24, step: 0.02 },
        rungCount: { type: 'integer', group: 'structure', default: 10, min: 6, max: 12, step: 2 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Lab B-DNA', values: { colorway: 'clinical_lab', accentColor: '', helixRadius: 0.20, rungCount: 10, hasOrbitRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Benchtop Strand', values: { colorway: 'clinical_lab', accentColor: '', helixRadius: 0.16, rungCount: 6, hasOrbitRings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Museum Specimen', values: { colorway: 'royal_brass', accentColor: '', helixRadius: 0.24, rungCount: 12, hasOrbitRings: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Night Scan', values: { colorway: 'bioluminescent', accentColor: '#00E5FF', helixRadius: 0.22, rungCount: 10, hasOrbitRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Brass Sculpture', values: { colorway: 'royal_brass', accentColor: '#FF9E2C', helixRadius: 0.18, rungCount: 8, hasOrbitRings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['atomic_orbital_model', 'lab_microscope_showcase', 'planetarium_orrery_model', 'human_brain_hologram'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_lab', 'bioluminescent', 'royal_brass'], 'clinical_lab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const helixRadius = clamp(options.helixRadius, 0.16, 0.24, 0.20);
    const rungCount = clampInt(options.rungCount, 6, 12, 10);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, helixRadius, rungCount, hasOrbitRings, nightMode, scale: S });

    const PALETTES = {
        clinical_lab: {
            plinth: '#262D38', enamel: '#E6EDF5', metal: '#B8C4D0',
            strandA: '#2F6FD6', strandB: '#D94854',
            baseA: '#E8A838', baseT: '#3B9E6E', baseC: '#3898E0', baseG: '#D64D72',
            glass: '#8FD3F4', glow: '#00E5FF'
        },
        bioluminescent: {
            plinth: '#181E2B', enamel: '#253147', metal: '#6E85A3',
            strandA: '#1E88E5', strandB: '#9C4DCC',
            baseA: '#FFB300', baseT: '#26C6DA', baseC: '#42A5F5', baseG: '#EC407A',
            glass: '#64D8FF', glow: '#00E5FF'
        },
        royal_brass: {
            plinth: '#26201C', enamel: '#F2E9DC', metal: '#D4A24C',
            strandA: '#2E5B88', strandB: '#A63A46',
            baseA: '#D99B38', baseT: '#3B7A57', baseC: '#3D6FA3', baseG: '#B84A5E',
            glass: '#C9E7F2', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_lab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        footH: 0.026 * S,
        plinthW: 0.66 * S,
        plinthH: 0.145 * S,
        plinthD: 0.56 * S,
        deckW: 0.58 * S,
        deckH: 0.042 * S,
        deckD: 0.48 * S,
        bearingH: 0.075 * S,
        helixBaseY: (0.026 + 0.145 + 0.042 + 0.055) * S,
        helixH: 0.96 * S,
        rHelix: helixRadius * S,
        rStrand: 0.023 * S,
        rNode: 0.032 * S,
        rRung: 0.015 * S,
        rSpindle: 0.014 * S,
        rHBond: 0.021 * S,
        rOrbit1: (helixRadius + 0.16) * S,
        rOrbit2: (helixRadius + 0.105) * S,
        turns: 1.25,
        rungCount,
        hasOrbitRings
    });

    const matPlinth = makeMat('mat_helix_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matEnamel = makeMat('mat_helix_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.62
    });
    const matMetal = makeMat('mat_helix_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStrandA = makeMat('mat_helix_strand_a', 'primary_surface', {
        color: pal.strandA, roughness: 0.32, metalness: 0.14, hdrClearcoat: 0.58
    });
    const matStrandB = makeMat('mat_helix_strand_b', 'secondary_trim', {
        color: pal.strandB, roughness: 0.32, metalness: 0.14, hdrClearcoat: 0.58
    });
    const matBaseA = makeMat('mat_base_adenine', 'organic_skin', { color: pal.baseA, roughness: 0.42, metalness: 0.06 });
    const matBaseT = makeMat('mat_base_thymine', 'cloth_accent', { color: pal.baseT, roughness: 0.42, metalness: 0.06 });
    const matBaseC = makeMat('mat_base_cytosine', 'primary_surface', { color: pal.baseC, roughness: 0.42, metalness: 0.06 });
    const matBaseG = makeMat('mat_base_guanine', 'secondary_trim', { color: pal.baseG, roughness: 0.42, metalness: 0.06 });
    const matGlass = makeMat('mat_helix_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_helix_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_lab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_helix_plinth) matByName.mat_helix_plinth.color.set(p.plinth);
        if (matByName.mat_helix_enamel) matByName.mat_helix_enamel.color.set(p.enamel);
        if (matByName.mat_helix_metal) matByName.mat_helix_metal.color.set(p.metal);
        if (matByName.mat_helix_strand_a) matByName.mat_helix_strand_a.color.set(p.strandA);
        if (matByName.mat_helix_strand_b) matByName.mat_helix_strand_b.color.set(p.strandB);
        if (matByName.mat_base_adenine) matByName.mat_base_adenine.color.set(p.baseA);
        if (matByName.mat_base_thymine) matByName.mat_base_thymine.color.set(p.baseT);
        if (matByName.mat_base_cytosine) matByName.mat_base_cytosine.color.set(p.baseC);
        if (matByName.mat_base_guanine) matByName.mat_base_guanine.color.set(p.baseG);
        if (matByName.mat_helix_glass) matByName.mat_helix_glass.color.set(p.glass);
        if (matByName.mat_helix_glow) {
            matByName.mat_helix_glow.color.set(g);
            setDayEmissive(matByName.mat_helix_glow, g, 0.35);
            setNightEmissive(matByName.mat_helix_glow, g, 1.55);
        }
    });

    const smooth = roleProfile.smoothness;
    const plinthCenterY = L.footH + L.plinthH * 0.5;
    const plinthBase = markNamedPart(makeMesh(
        'helix_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
        matPlinth
    ));
    plinthBase.position.set(0, plinthCenterY, 0);
    animGroup.add(plinthBase);

    const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.012 * S, 0.11 * S, 0.010 * S, 2, smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`helix_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.38), (L.footH + 0.012 * S) * 0.5, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const deckTopY = L.footH + L.plinthH + L.deckH;
    const plinthDeck = markNamedPart(makeMesh(
        'helix_plinth_deck',
        makeRoundedBox(L.deckW, L.deckH + 0.016 * S, L.deckD, 0.022 * S, 3, 2.55),
        matEnamel
    ));
    plinthDeck.position.set(0, L.footH + L.plinthH + L.deckH * 0.5 - 0.008 * S, 0);
    animGroup.add(plinthDeck);

    const emitterWell = makeMesh(
        'helix_emitter_well',
        makeRecessedPanel(0.32 * S, 0.038 * S, 0.32 * S, 0.028 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }),
        matPlinth
    );
    emitterWell.position.set(0, deckTopY - 0.008 * S, 0);
    animGroup.add(emitterWell);

    const lowerBearing = markNamedPart(makeMesh(
        'helix_lower_bearing',
        makeLatheProfile([
            [0, 0],
            [0.115 * S, 0],
            [0.115 * S, 0.018 * S],
            [0.092 * S, 0.032 * S],
            [0.072 * S, 0.058 * S],
            [0.056 * S, L.bearingH],
            [0, L.bearingH]
        ], lodSeg(20, 14)),
        matMetal
    ));
    lowerBearing.position.set(0, deckTopY - 0.012 * S, 0);
    animGroup.add(lowerBearing);

    const emitterGlowRingGeo = new THREE.TorusGeometry(0.112 * S, 0.011 * S, 8, lodSeg(24, 16));
    const emitterGlowRing = makeMesh('helix_emitter_glow_ring', emitterGlowRingGeo, matGlow, false);
    emitterGlowRing.rotation.x = Math.PI * 0.5;
    emitterGlowRing.position.set(0, deckTopY + 0.012 * S, 0);
    animGroup.add(emitterGlowRing);
    emitterGlowRingGeo.dispose();

    const emitterGlassGeo = new THREE.TorusGeometry(0.128 * S, 0.009 * S, 8, lodSeg(24, 16));
    const emitterGlass = makeMesh('helix_emitter_glass_ring', emitterGlassGeo, matGlass, false);
    emitterGlass.rotation.x = Math.PI * 0.5;
    emitterGlass.position.set(0, deckTopY + 0.015 * S, 0);
    animGroup.add(emitterGlass);
    emitterGlassGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `helix_cradle_arm_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.21 * S, deckTopY - 0.008 * S, 0],
            [sx * 0.078 * S, deckTopY + 0.048 * S, 0],
            [0.018 * S, 0.014 * S],
            matMetal,
            { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rivet = makeMesh(`helix_deck_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
            rivet.position.set(sx * (L.deckW * 0.42), deckTopY + 0.003 * S, sz * (L.deckD * 0.40));
            animGroup.add(rivet);
        }
    }
    rivetGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
        'helix_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.102 * S, 0.042 * S, 0.012 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matFrontPlaque = makeCanvasDecal('mat_helix_front_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F0F6FC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('DNA DOUBLE HELIX · B-FORM', 28, 64, w - 56);
        const legend = [
            { label: 'A', col: pal.baseA },
            { label: 'T', col: pal.baseT },
            { label: 'C', col: pal.baseC },
            { label: 'G', col: pal.baseG }
        ];
        legend.forEach((item, idx) => {
            const bx = 28 + idx * 116;
            ctx2d.fillStyle = item.col;
            ctx2d.fillRect(bx, 92, 42, 34);
            ctx2d.fillStyle = '#DCE8F5';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText(item.label, bx + 52, 118, 48);
        });
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('helix_plaque_face', plaqueBezel, matFrontPlaque, [0.315 * S, 0.078 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearBezel = makeMesh(
        'helix_rear_panel_bezel',
        makeRoundedBox(0.30 * S, 0.095 * S, 0.036 * S, 0.010 * S, 2, 2.55),
        matMetal
    );
    mountOnBounds(rearBezel, plinthBase, '-z', 0.010 * S, [0, 0, 0], animGroup);

    const matRearPlaque = makeCanvasDecal('mat_helix_rear_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6E8299';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#C9D6E5';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('SCI-EDU // 3.4 NM PITCH', 28, 66, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('BASE PAIRS: A-T / C-G', 28, 116, w - 56);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.90,
        nightUseAccent: true
    });
    mountSurfaceDecal('helix_rear_plaque_face', rearBezel, matRearPlaque, [0.255 * S, 0.072 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    for (const sx of [-1, 1]) {
        const post = makeMesh(
            `helix_rear_post_${sx > 0 ? 'l' : 'r'}`,
            makeLatheProfile([
                [0, 0], [0.022 * S, 0], [0.022 * S, 0.026 * S], [0.016 * S, 0.034 * S], [0, 0.034 * S]
            ], 10),
            matMetal
        );
        post.rotation.x = -Math.PI * 0.5;
        post.position.set(sx * 0.22 * S, plinthCenterY, -L.plinthD * 0.5 + 0.006 * S);
        animGroup.add(post);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.helixBaseY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spindleMesh = markNamedPart(makeMesh(
        'helix_spindle_rod',
        makeLatheProfile([
            [0, -0.025 * S],
            [L.rSpindle * 1.6, -0.025 * S],
            [L.rSpindle * 1.6, 0.018 * S],
            [L.rSpindle, 0.032 * S],
            [L.rSpindle, L.helixH - 0.024 * S],
            [L.rSpindle * 1.8, L.helixH - 0.010 * S],
            [L.rSpindle * 1.8, L.helixH + 0.028 * S],
            [0, L.helixH + 0.028 * S]
        ], lodSeg(16, 12)),
        matMetal
    ));
    corePivot.add(spindleMesh);

    const capBot = makeMesh(
        'helix_cap_bottom',
        makeLatheProfile([
            [0, -0.018 * S],
            [0.068 * S, -0.018 * S],
            [0.072 * S, 0.006 * S],
            [0.050 * S, 0.026 * S],
            [0, 0.026 * S]
        ], lodSeg(18, 12)),
        matEnamel
    );
    corePivot.add(capBot);

    const capTop = makeMesh(
        'helix_cap_top',
        makeLatheProfile([
            [0, L.helixH - 0.016 * S],
            [0.056 * S, L.helixH - 0.016 * S],
            [0.074 * S, L.helixH + 0.008 * S],
            [0.064 * S, L.helixH + 0.030 * S],
            [0.036 * S, L.helixH + 0.044 * S],
            [0, L.helixH + 0.044 * S]
        ], lodSeg(18, 12)),
        matEnamel
    );
    corePivot.add(capTop);

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
    const finialMesh = markNamedPart(makeMesh('helix_top_finial', finialGeo, matGlow, false));
    finialMesh.position.set(0, L.helixH + 0.082 * S, 0);
    corePivot.add(finialMesh);

    const sampleSteps = lodSeg(34, 22);
    const ptsA = [];
    const ptsB = [];
    const totalAngle = L.turns * Math.PI * 2;
    for (let i = 0; i <= sampleSteps; i++) {
        const t = i / sampleSteps;
        const y = t * L.helixH;
        const ang = t * totalAngle;
        ptsA.push([Math.cos(ang) * L.rHelix, y, Math.sin(ang) * L.rHelix]);
        ptsB.push([Math.cos(ang + Math.PI) * L.rHelix, y, Math.sin(ang + Math.PI) * L.rHelix]);
    }

    const strandAMesh = markNamedPart(makeMesh(
        'helix_strand_a',
        makeTaperedTube(ptsA, L.rStrand, lodSeg(36, 22), lodSeg(10, 8), { profile: 'ribbon', aspect: 1.42, capEnds: true }),
        matStrandA
    ));
    const strandBMesh = markNamedPart(makeMesh(
        'helix_strand_b',
        makeTaperedTube(ptsB, L.rStrand, lodSeg(36, 22), lodSeg(10, 8), { profile: 'ribbon', aspect: 1.42, capEnds: true }),
        matStrandB
    ));
    corePivot.add(strandAMesh, strandBMesh);

    makeStrutBetween('helix_anchor_bot_a', [0, 0.004 * S, 0], ptsA[0], [0.015 * S, 0.013 * S], matMetal, { embed: 0.014 * S, radialSeg: 8, parent: corePivot });
    makeStrutBetween('helix_anchor_bot_b', [0, 0.004 * S, 0], ptsB[0], [0.015 * S, 0.013 * S], matMetal, { embed: 0.014 * S, radialSeg: 8, parent: corePivot });
    makeStrutBetween('helix_anchor_top_a', [0, L.helixH + 0.004 * S, 0], ptsA[ptsA.length - 1], [0.015 * S, 0.013 * S], matMetal, { embed: 0.014 * S, radialSeg: 8, parent: corePivot });
    makeStrutBetween('helix_anchor_top_b', [0, L.helixH + 0.004 * S, 0], ptsB[ptsB.length - 1], [0.015 * S, 0.013 * S], matMetal, { embed: 0.014 * S, radialSeg: 8, parent: corePivot });

    const nodeGeo = new THREE.SphereGeometry(L.rNode, 10, 8);
    const hBondGeo = new THREE.SphereGeometry(L.rHBond, 8, 6);
    const pairMats = [
        [matBaseA, matBaseT],
        [matBaseC, matBaseG],
        [matBaseT, matBaseA],
        [matBaseG, matBaseC]
    ];

    for (let i = 0; i < L.rungCount; i++) {
        const t = (i + 0.5) / L.rungCount;
        const y = t * L.helixH;
        const ang = t * totalAngle;
        const pA = [Math.cos(ang) * L.rHelix, y, Math.sin(ang) * L.rHelix];
        const pB = [Math.cos(ang + Math.PI) * L.rHelix, y, Math.sin(ang + Math.PI) * L.rHelix];
        const pMid = [0, y, 0];
        const [mLeft, mRight] = pairMats[i % pairMats.length];

        makeStrutBetween(`helix_rung_a_${i + 1}`, pA, pMid, [L.rRung, L.rRung * 0.92], mLeft, {
            embed: 0.014 * S, radialSeg: 8, parent: corePivot
        });
        makeStrutBetween(`helix_rung_b_${i + 1}`, pMid, pB, [L.rRung * 0.92, L.rRung], mRight, {
            embed: 0.014 * S, radialSeg: 8, parent: corePivot
        });

        const nodeA = makeMesh(`helix_phosphate_a_${i + 1}`, nodeGeo, matEnamel);
        nodeA.position.set(pA[0], pA[1], pA[2]);
        const nodeB = makeMesh(`helix_phosphate_b_${i + 1}`, nodeGeo, matEnamel);
        nodeB.position.set(pB[0], pB[1], pB[2]);
        const hBond = makeMesh(`helix_hbond_${i + 1}`, hBondGeo, matGlow, false);
        hBond.position.set(0, y, 0);
        corePivot.add(nodeA, nodeB, hBond);
    }
    nodeGeo.dispose();
    hBondGeo.dispose();

    const helixMidY = L.helixBaseY + L.helixH * 0.5;
    if (L.hasOrbitRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, helixMidY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 15, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
        }));
        const ring1Geo = new THREE.TorusGeometry(L.rOrbit1, 0.014 * S, 8, lodSeg(28, 18));
        const ring1Mesh = makeMesh('helix_orbit_ring_outer', ring1Geo, matMetal);
        ring1Mesh.rotation.set(0.58, 0, 0.28);
        ring1Mesh.userData.allowFloat = true;
        ring1Pivot.add(ring1Mesh);
        ring1Geo.dispose();

        const caliperGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.036 * S, 0.008 * S, 2, smooth);
        for (const sgn of [-1, 1]) {
            const cal = makeMesh(`helix_scanner_caliper_${sgn > 0 ? 'l' : 'r'}`, caliperGeo, matEnamel);
            const pt = new THREE.Vector3(sgn * L.rOrbit1, 0, 0).applyEuler(new THREE.Euler(0.58, 0, 0.28));
            cal.position.copy(pt);
            cal.userData.allowFloat = true;
            ring1Pivot.add(cal);
        }
        caliperGeo.dispose();

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, helixMidY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: -11, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.55 }
        }));
        const ring2Geo = new THREE.TorusGeometry(L.rOrbit2, 0.011 * S, 8, lodSeg(24, 16));
        const ring2Mesh = makeMesh('helix_orbit_ring_inner', ring2Geo, matGlass, false);
        ring2Mesh.rotation.set(-0.52, 0, -0.34);
        ring2Mesh.userData.allowFloat = true;
        ring2Pivot.add(ring2Mesh);
        ring2Geo.dispose();

        const orbNodeGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
        for (const sgn of [-1, 1]) {
            const orb = makeMesh(`helix_orbit_node_${sgn > 0 ? 'l' : 'r'}`, orbNodeGeo, matGlow, false);
            const pt = new THREE.Vector3(0, 0, sgn * L.rOrbit2).applyEuler(new THREE.Euler(-0.52, 0, -0.34));
            orb.position.copy(pt);
            orb.userData.allowFloat = true;
            ring2Pivot.add(orb);
        }
        orbNodeGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.helixBaseY + L.helixH + 0.22 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_helix_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(plinthBase, { name: 'col_helix_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });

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
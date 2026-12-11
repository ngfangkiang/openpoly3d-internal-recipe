// Asset: dna_twisted_ladder | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Sculpted double-helix DNA twisted ladder showcase on a clinical lab telemetry plinth with complementary base-pair rungs and optional orbital scanner ring.

export const meta = {
    id: 'dna_twisted_ladder',
    name: 'DNA Twisted Ladder Model',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'educational_model'],
    sceneTags: ['science', 'biology', 'dna', 'helix', 'lab', 'education', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_bio', options: ['clinical_bio', 'royal_brass', 'neon_genomics'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        helixTurns: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.5, step: 0.25 },
        rungCount: { type: 'number', group: 'structure', default: 9, min: 6, max: 12, step: 1 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical Bio Helix',
            values: { colorway: 'clinical_bio', accentColor: '', helixTurns: 1.0, rungCount: 9, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Classroom Helix',
            values: { colorway: 'clinical_bio', accentColor: '', helixTurns: 0.75, rungCount: 6, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Museum Brass Helix',
            values: { colorway: 'royal_brass', accentColor: '', helixTurns: 1.5, rungCount: 12, hasOrbitRing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Genomics Scanner',
            values: { colorway: 'neon_genomics', accentColor: '#00E5FF', helixTurns: 1.25, rungCount: 10, hasOrbitRing: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean Brass Study Model',
            values: { colorway: 'royal_brass', accentColor: '#FF9E2C', helixTurns: 1.0, rungCount: 8, hasOrbitRing: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['microscope_lab_showcase', 'atom_orbital_model', 'solar_system_orrery', 'cell_anatomy_cutaway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_bio', 'royal_brass', 'neon_genomics'], 'clinical_bio');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const helixTurns = clamp(options.helixTurns, 0.75, 1.5, 1.0);
    const rungCount = clampInt(options.rungCount, 6, 12, 9);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, helixTurns, rungCount, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        clinical_bio: {
            strandA: '#E8F0F8',
            strandB: '#C8D8E8',
            metal: '#B8C4D0',
            plinth: '#262C36',
            baseA: '#FF6B6B',
            baseT: '#00C2D1',
            baseC: '#2F6FD6',
            baseG: '#3B8C5A',
            glow: '#00E5FF'
        },
        royal_brass: {
            strandA: '#F4EAE0',
            strandB: '#DFC9B2',
            metal: '#D4A24C',
            plinth: '#2B2420',
            baseA: '#C93B4B',
            baseT: '#E09F3E',
            baseC: '#2F6FD6',
            baseG: '#2E6F40',
            glow: '#FF9E2C'
        },
        neon_genomics: {
            strandA: '#D2DCE8',
            strandB: '#9AA8BC',
            metal: '#4B5563',
            plinth: '#181C24',
            baseA: '#FF3B6B',
            baseT: '#00E5FF',
            baseC: '#7C5CFF',
            baseG: '#2CEAA3',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_bio;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        helixTurns,
        rungCount,
        hasOrbitRing: hasOrbitRing ? 1 : 0,
        plinthW: 0.62 * S,
        plinthH: 0.14 * S,
        plinthD: 0.52 * S,
        footH: 0.024 * S,
        deckH: 0.052 * S,
        rDeck: 0.22 * S,
        spindleH: 0.10 * S,
        rSpindle: 0.052 * S,
        helixBaseY: 0.255 * S,
        helixH: (0.76 + (rungCount - 6) * 0.032) * S,
        rHelix: 0.195 * S,
        rStrand: 0.025 * S,
        rNode: 0.034 * S,
        rRung: 0.0155 * S,
        rOrbit: 0.345 * S,
        topY: (0.255 + 0.76 + (rungCount - 6) * 0.032 + 0.15) * S
    });

    const matStrandA = makeMat('mat_dna_strand_a', 'primary_surface', {
        color: pal.strandA, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.60
    });
    const matStrandB = makeMat('mat_dna_strand_b', 'primary_surface', {
        color: pal.strandB, roughness: 0.38, metalness: 0.10, hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_dna_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_dna_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matBaseA = makeMat('mat_dna_base_a', 'cloth_accent', {
        color: pal.baseA, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.35
    });
    const matBaseT = makeMat('mat_dna_base_t', 'cloth_accent', {
        color: pal.baseT, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.35
    });
    const matBaseC = makeMat('mat_dna_base_c', 'cloth_accent', {
        color: pal.baseC, roughness: 0.44, metalness: 0.06, hdrClearcoat: 0.35
    });
    const matBaseG = makeMat('mat_dna_base_g', 'cloth_accent', {
        color: pal.baseG, roughness: 0.44, metalness: 0.06, hdrClearcoat: 0.35
    });
    const matGlass = makeMat('mat_dna_glass', 'glass_clear', {
        color: '#9EE4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_dna_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_bio;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dna_strand_a) matByName.mat_dna_strand_a.color.set(p.strandA);
        if (matByName.mat_dna_strand_b) matByName.mat_dna_strand_b.color.set(p.strandB);
        if (matByName.mat_dna_metal) matByName.mat_dna_metal.color.set(p.metal);
        if (matByName.mat_dna_plinth) matByName.mat_dna_plinth.color.set(p.plinth);
        if (matByName.mat_dna_base_a) matByName.mat_dna_base_a.color.set(p.baseA);
        if (matByName.mat_dna_base_t) matByName.mat_dna_base_t.color.set(p.baseT);
        if (matByName.mat_dna_base_c) matByName.mat_dna_base_c.color.set(p.baseC);
        if (matByName.mat_dna_base_g) matByName.mat_dna_base_g.color.set(p.baseG);
        if (matByName.mat_dna_glow) {
            matByName.mat_dna_glow.color.set(g);
            setDayEmissive(matByName.mat_dna_glow, g, 0.32);
            setNightEmissive(matByName.mat_dna_glow, g, 1.45);
        }
    });

    // ---- 1. Scientific Plinth, Feet, Telemetry Console & Rear Service Bay ----
    const plinthBase = markNamedPart(makeMesh(
        'dna_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinthBase.position.set(0, L.footH + L.plinthH * 0.5 - 0.008 * S, 0);
    animGroup.add(plinthBase);

    const footGeo = makeRoundedBox(0.105 * S, L.footH, 0.105 * S, 0.009 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`dna_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.38), L.footH * 0.5, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthTopY = L.footH + L.plinthH - 0.008 * S;
    const deckGeo = makeLatheProfile([
        [0, 0],
        [L.rDeck, 0],
        [L.rDeck, L.deckH * 0.55],
        [L.rDeck * 0.88, L.deckH],
        [0, L.deckH]
    ], lodSeg(24, 16));
    const deckMesh = markNamedPart(makeMesh('dna_turntable_deck', deckGeo, matMetal));
    deckMesh.position.set(0, plinthTopY - 0.010 * S, 0);
    animGroup.add(deckMesh);

    const calRingGeo = new THREE.TorusGeometry(L.rDeck * 0.78, 0.008 * S, 8, lodSeg(28, 16));
    const calRing = makeMesh('dna_calibration_ring', calRingGeo, matGlow, false);
    calRing.rotation.x = Math.PI * 0.5;
    calRing.position.set(0, plinthTopY + L.deckH - 0.009 * S, 0);
    animGroup.add(calRing);
    calRingGeo.dispose();

    const spindleGeo = makeLatheProfile([
        [0, 0],
        [L.rSpindle * 1.35, 0],
        [L.rSpindle * 1.20, L.spindleH * 0.35],
        [L.rSpindle * 0.88, L.spindleH * 0.85],
        [L.rSpindle * 1.05, L.spindleH],
        [0, L.spindleH]
    ], lodSeg(18, 12));
    const spindleMesh = markNamedPart(makeMesh('dna_spindle_collet', spindleGeo, matPlinth));
    spindleMesh.position.set(0, plinthTopY + L.deckH - 0.018 * S, 0);
    animGroup.add(spindleMesh);

    // Front Telemetry Plaque (mountOnBounds + mountSurfaceDecal)
    const plaqueBezel = markNamedPart(makeMesh(
        'dna_plaque_bezel',
        makeRoundedBox(0.35 * S, 0.095 * S, 0.042 * S, 0.011 * S, 2, 2.55),
        matMetal
    ));
    mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_dna_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8F2FF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('DNA HELIX // B-FORM', 28, 60, w - 56);
        const pills = [
            { lbl: 'A', col: pal.baseA },
            { lbl: 'T', col: pal.baseT },
            { lbl: 'C', col: pal.baseC },
            { lbl: 'G', col: pal.baseG }
        ];
        for (let i = 0; i < pills.length; i++) {
            const px = 28 + i * 74;
            ctx2d.fillStyle = pills[i].col;
            ctx2d.fillRect(px, 84, 58, 36);
            ctx2d.fillStyle = '#0F1520';
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText(pills[i].lbl, px + 20, 111, 44);
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        for (let x = 0; x <= 140; x += 6) {
            const y = 102 + Math.sin(x * 0.09) * 18;
            if (x === 0) ctx2d.moveTo(342 + x, y);
            else ctx2d.lineTo(342 + x, y);
        }
        ctx2d.stroke();
    }, {
        width: 512, height: 150, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('dna_plaque_screen', plaqueBezel, matPlaque, [0.30 * S, 0.072 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear Service Vent & Diagnostic Ports (back_34 detail)
    const rearVent = markNamedPart(makeMesh(
        'dna_rear_vent',
        makeRecessedPanel(0.32 * S, 0.078 * S, 0.036 * S, 0.022 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' }),
        matMetal
    ));
    mountOnBounds(rearVent, plinthBase, '-z', 0.010 * S, [0, 0, 0], animGroup);

    const portGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.022 * S, 8);
    portGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`dna_rear_port_${sx > 0 ? 'l' : 'r'}`, portGeo, matMetal);
        port.position.set(sx * 0.22 * S, plinthBase.position.y, -L.plinthD * 0.5 - 0.004 * S);
        animGroup.add(port);
    }
    portGeo.dispose();

    // ---- 2. Spinning DNA Double Helix (`core_pivot`) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.helixBaseY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const chuckBotGeo = makeLatheProfile([
        [0, -0.020 * S],
        [L.rSpindle * 0.96, -0.020 * S],
        [L.rSpindle * 1.18, 0.010 * S],
        [L.rSpindle * 0.85, 0.038 * S],
        [0, 0.038 * S]
    ], lodSeg(18, 12));
    const chuckBot = markNamedPart(makeMesh('dna_chuck_bot', chuckBotGeo, matMetal));
    corePivot.add(chuckBot);

    const chuckTopGeo = makeLatheProfile([
        [0, 0],
        [L.rSpindle * 0.92, 0],
        [L.rSpindle * 1.15, 0.026 * S],
        [L.rSpindle * 0.72, 0.052 * S],
        [0, 0.052 * S]
    ], lodSeg(18, 12));
    const chuckTop = markNamedPart(makeMesh('dna_chuck_top', chuckTopGeo, matMetal));
    chuckTop.position.set(0, L.helixH - 0.012 * S, 0);
    corePivot.add(chuckTop);

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
    const finial = markNamedPart(makeMesh('dna_crown_finial', finialGeo, matGlow, false));
    finial.scale.set(0.85, 1.35, 0.85);
    finial.position.set(0, L.helixH + 0.088 * S, 0);
    corePivot.add(finial);

    // Build Twin Helical Sugar-Phosphate Backbones
    const totalAngle = L.helixTurns * Math.PI * 2;
    const strandSamples = lodSeg(26, 16);
    const ptsA = [];
    const ptsB = [];
    for (let i = 0; i <= strandSamples; i++) {
        const t = i / strandSamples;
        const y = t * L.helixH;
        const ang = t * totalAngle;
        const xA = Math.cos(ang) * L.rHelix;
        const zA = Math.sin(ang) * L.rHelix;
        ptsA.push([xA, y, zA]);
        ptsB.push([-xA, y, -zA]);
    }

    const strandTubeSeg = lodSeg(34, 18);
    const strandRadSeg = lodSeg(10, 6);
    const strandAGeo = makeTaperedTube(ptsA, L.rStrand, strandTubeSeg, strandRadSeg, { profile: 'round', capEnds: true });
    const strandBGeo = makeTaperedTube(ptsB, L.rStrand, strandTubeSeg, strandRadSeg, { profile: 'round', capEnds: true });
    const strandA = markNamedPart(makeMesh('dna_strand_a', strandAGeo, matStrandA));
    const strandB = markNamedPart(makeMesh('dna_strand_b', strandBGeo, matStrandB));
    corePivot.add(strandA, strandB);

    // Structural End Brackets anchoring both strands into bottom & top rotary chucks
    const endStartA = ptsA[0];
    const endStartB = ptsB[0];
    const endTopA = ptsA[ptsA.length - 1];
    const endTopB = ptsB[ptsB.length - 1];
    makeStrutBetween('dna_bracket_bot_a', [0, 0.012 * S, 0], endStartA, [0.015 * S, 0.013 * S], matMetal, { embed: 0.014 * S, radialSeg: 8, parent: corePivot });
    makeStrutBetween('dna_bracket_bot_b', [0, 0.012 * S, 0], endStartB, [0.015 * S, 0.013 * S], matMetal, { embed: 0.014 * S, radialSeg: 8, parent: corePivot });
    makeStrutBetween('dna_bracket_top_a', [0, L.helixH + 0.012 * S, 0], endTopA, [0.015 * S, 0.013 * S], matMetal, { embed: 0.014 * S, radialSeg: 8, parent: corePivot });
    makeStrutBetween('dna_bracket_top_b', [0, L.helixH + 0.012 * S, 0], endTopB, [0.015 * S, 0.013 * S], matMetal, { embed: 0.014 * S, radialSeg: 8, parent: corePivot });

    // Complementary Base-Pair Rungs (A-T & C-G), Phosphate Nodes & Hydrogen-Bond Couplers
    const nodeGeo = new THREE.SphereGeometry(L.rNode, lodSeg(10, 8), lodSeg(8, 6));
    const couplerGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.038 * S, 0.009 * S, 2, 2.4);
    const bondBandGeo = makeRoundedBox(0.016 * S, 0.042 * S, 0.044 * S, 0.004 * S, 1, 2.2);

    for (let i = 0; i < rungCount; i++) {
        const t = (i + 0.65) / (rungCount + 0.30);
        const y = t * L.helixH;
        const ang = t * totalAngle;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const pA = [cosA * L.rHelix, y, sinA * L.rHelix];
        const pB = [-cosA * L.rHelix, y, -sinA * L.rHelix];
        const midA = [cosA * 0.022 * S, y, sinA * 0.022 * S];
        const midB = [-cosA * 0.022 * S, y, -sinA * 0.022 * S];

        const isAT = (i % 2 === 0);
        const swapOrder = (i % 4 >= 2);
        const matLeft = isAT ? (swapOrder ? matBaseT : matBaseA) : (swapOrder ? matBaseG : matBaseC);
        const matRight = isAT ? (swapOrder ? matBaseA : matBaseT) : (swapOrder ? matBaseC : matBaseG);

        const nodeA = makeMesh(`dna_phosphate_a_${i + 1}`, nodeGeo, matMetal);
        nodeA.position.set(pA[0], pA[1], pA[2]);
        const nodeB = makeMesh(`dna_phosphate_b_${i + 1}`, nodeGeo, matMetal);
        nodeB.position.set(pB[0], pB[1], pB[2]);
        corePivot.add(nodeA, nodeB);

        makeStrutBetween(`dna_rung_a_${i + 1}`, pA, midA, [L.rRung, L.rRung * 0.92], matLeft, { embed: 0.012 * S, radialSeg: 8, parent: corePivot });
        makeStrutBetween(`dna_rung_b_${i + 1}`, pB, midB, [L.rRung, L.rRung * 0.92], matRight, { embed: 0.012 * S, radialSeg: 8, parent: corePivot });

        const coupler = makeMesh(`dna_coupler_${i + 1}`, couplerGeo, matPlinth);
        coupler.position.set(0, y, 0);
        coupler.rotation.y = -ang;
        corePivot.add(coupler);

        const bondGlow = makeMesh(`dna_hbond_${i + 1}`, bondBandGeo, matGlow, false);
        bondGlow.position.set(0, y, 0);
        bondGlow.rotation.y = -ang;
        corePivot.add(bondGlow);
    }
    nodeGeo.dispose();
    couplerGeo.dispose();
    bondBandGeo.dispose();

    // ---- 3. Optional Orbital Telemetry Ring (`ring_1_pivot`) ----
    if (hasOrbitRing) {
        const ringY = L.helixBaseY + L.helixH * 0.50;
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, ringY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
        }));

        const mainRingGeo = new THREE.TorusGeometry(L.rOrbit, 0.015 * S, 8, lodSeg(28, 18));
        const mainRing = markNamedPart(makeMesh('dna_orbit_ring_main', mainRingGeo, matMetal));
        mainRing.rotation.set(0.42, 0, 0.28);
        mainRing.userData.allowFloat = true;
        ringPivot.add(mainRing);
        mainRingGeo.dispose();

        const glassRingGeo = new THREE.TorusGeometry(L.rOrbit * 0.92, 0.010 * S, 8, lodSeg(24, 16));
        const glassRing = makeMesh('dna_orbit_ring_glass', glassRingGeo, matGlass, false);
        glassRing.rotation.set(-0.38, 0.40, -0.22);
        glassRing.userData.allowFloat = true;
        ringPivot.add(glassRing);
        glassRingGeo.dispose();

        const podGeo = makeRoundedBox(0.058 * S, 0.044 * S, 0.044 * S, 0.010 * S, 2, 2.4);
        const lensGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        for (const sgn of [-1, 1]) {
            const pod = makeMesh(`dna_scanner_pod_${sgn > 0 ? 'l' : 'r'}`, podGeo, matPlinth);
            const px = sgn * L.rOrbit;
            pod.position.set(px, 0, 0);
            pod.userData.allowFloat = true;
            mainRing.add(pod);

            const lens = makeMesh(`dna_scanner_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matGlow, false);
            lens.position.set(-sgn * 0.026 * S, 0, 0);
            lens.userData.allowFloat = true;
            pod.add(lens);
        }
        podGeo.dispose();
        lensGeo.dispose();
    }

    // ---- 4. Sockets, Colliders & Finalization ----
    addSocket('label_anchor', animGroup, [0, L.topY + 0.10 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(plinthBase, { name: 'col_dna_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(corePivot, { name: 'col_dna_helix', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });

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
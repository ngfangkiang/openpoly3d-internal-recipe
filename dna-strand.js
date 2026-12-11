// Asset: dna_strand | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Sculpted clinical-lab DNA double helix showcase with A-T/G-C base pairs, glowing H-bond couplers, C-arm gantry & telemetry plaque.

export const meta = {
    id: 'dna_strand',
    name: 'DNA Double Helix Showcase',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'scientific_model'],
    sceneTags: ['science', 'edu', 'dna', 'helix', 'biology', 'lab', 'clinical', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_cyan', options: ['clinical_cyan', 'bioluminescent_indigo', 'museum_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        helixTurns: { type: 'number', group: 'proportion', default: 1.25, min: 0.85, max: 1.65, step: 0.2 },
        basePairCount: { type: 'number', group: 'structure', default: 10, min: 6, max: 14, step: 2 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Lab Double Helix', values: { colorway: 'clinical_cyan', accentColor: '', helixTurns: 1.25, basePairCount: 10, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tabletop Segment', values: { colorway: 'museum_brass', accentColor: '', helixTurns: 0.85, basePairCount: 6, hasPedestal: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Extended Genome Tower', values: { colorway: 'bioluminescent_indigo', accentColor: '', helixTurns: 1.65, basePairCount: 14, hasPedestal: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Fluorescent Assay Mode', values: { colorway: 'clinical_cyan', accentColor: '#00E5FF', helixTurns: 1.25, basePairCount: 12, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Floating Holographic Strand', values: { colorway: 'bioluminescent_indigo', accentColor: '#FF3B6B', helixTurns: 1.25, basePairCount: 10, hasPedestal: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['microscope_lab_showcase', 'atom_orbital_model', 'cell_cross_section_showcase', 'periodic_prism_display'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_cyan', 'bioluminescent_indigo', 'museum_brass'], 'clinical_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const helixTurns = clamp(options.helixTurns, 0.85, 1.65, 1.25);
    const basePairCount = clampInt(options.basePairCount, 6, 14, 10);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, helixTurns, basePairCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        clinical_cyan: {
            strandA: '#2F6FD6', strandB: '#DCE6F2', metal: '#B8C4D0', plinth: '#EDF2F7', rubber: '#282E38',
            baseA: '#FF7A59', baseT: '#39C5E8', baseG: '#3B9E6E', baseC: '#F0B43A', glow: '#00E5FF'
        },
        bioluminescent_indigo: {
            strandA: '#5C4CE6', strandB: '#33B5E5', metal: '#7D8A9E', plinth: '#232836', rubber: '#181C24',
            baseA: '#FF4F7B', baseT: '#00D8FF', baseG: '#3AD29F', baseC: '#FFB84D', glow: '#FF3B6B'
        },
        museum_brass: {
            strandA: '#C93B4B', strandB: '#2E6F40', metal: '#D4A24C', plinth: '#4A3628', rubber: '#261E18',
            baseA: '#E8834A', baseT: '#4CA8C9', baseG: '#5AA469', baseC: '#E2C265', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.145 * S : 0;
    const helixH = (0.64 + (helixTurns - 0.85) * 0.42) * S;
    const helixBotY = hasPedestal ? (plinthH + 0.11 * S) : (-helixH * 0.5);
    const helixTopY = helixBotY + helixH;
    const helixCenterY = (helixBotY + helixTopY) * 0.5;
    const rHelix = 0.155 * S;

    const L = strictLayout({
        S,
        plinthH,
        rPlinthOuter: 0.295 * S,
        rPlinthBody: 0.270 * S,
        rPlinthTop: 0.215 * S,
        helixH,
        helixBotY,
        helixTopY,
        helixCenterY,
        rHelix,
        rBackbone: 0.019 * S,
        rNode: 0.027 * S,
        rRung: 0.0115 * S,
        rCoupler: 0.019 * S,
        rRing: rHelix + 0.072 * S,
        rGantryClearX: rHelix + 0.165 * S,
        topAnchorY: hasPedestal ? (helixTopY + 0.115 * S) : (helixTopY + 0.05 * S),
        helixTurns,
        basePairCount
    });

    const matStrandA = makeMat('mat_dna_strand_a', 'primary_surface', { color: pal.strandA, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.62 });
    const matStrandB = makeMat('mat_dna_strand_b', 'cloth_accent', { color: pal.strandB, roughness: 0.38, metalness: 0.08, hdrClearcoat: 0.52 });
    const matMetal = makeMat('mat_dna_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matPlinth = makeMat('mat_dna_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.46, metalness: 0.04, hdrClearcoat: 0.30 });
    const matRubber = makeMat('mat_dna_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matBaseA = makeMat('mat_dna_base_a', 'organic_skin', { color: pal.baseA, roughness: 0.42, metalness: 0.04 });
    const matBaseT = makeMat('mat_dna_base_t', 'glass_clear', { color: pal.baseT, roughness: 0.14, metalness: 0.12, hdrClearcoat: 0.82 });
    const matBaseG = makeMat('mat_dna_base_g', 'secondary_trim', { color: pal.baseG, roughness: 0.44, metalness: 0.05 });
    const matBaseC = makeMat('mat_dna_base_c', 'primary_surface', { color: pal.baseC, roughness: 0.36, metalness: 0.08 });
    const matGlow = makeMat('mat_dna_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dna_strand_a) matByName.mat_dna_strand_a.color.set(p.strandA);
        if (matByName.mat_dna_strand_b) matByName.mat_dna_strand_b.color.set(p.strandB);
        if (matByName.mat_dna_metal) matByName.mat_dna_metal.color.set(p.metal);
        if (matByName.mat_dna_plinth) matByName.mat_dna_plinth.color.set(p.plinth);
        if (matByName.mat_dna_rubber) matByName.mat_dna_rubber.color.set(p.rubber);
        if (matByName.mat_dna_base_a) matByName.mat_dna_base_a.color.set(p.baseA);
        if (matByName.mat_dna_base_t) matByName.mat_dna_base_t.color.set(p.baseT);
        if (matByName.mat_dna_base_g) matByName.mat_dna_base_g.color.set(p.baseG);
        if (matByName.mat_dna_base_c) matByName.mat_dna_base_c.color.set(p.baseC);
        if (matByName.mat_dna_glow) {
            matByName.mat_dna_glow.color.set(g);
            setDayEmissive(matByName.mat_dna_glow, g, 0.38);
            setNightEmissive(matByName.mat_dna_glow, g, 1.55);
        }
    });

    let plinthMesh = null;
    if (hasPedestal) {
        const plinthPadGeo = makeLatheProfile([
            [0, 0], [L.rPlinthOuter, 0], [L.rPlinthOuter, 0.024 * S],
            [L.rPlinthOuter - 0.012 * S, 0.036 * S], [0, 0.036 * S]
        ], lodSeg(24, 16));
        const plinthPad = makeMesh('dna_plinth_rubber_pad', plinthPadGeo, matRubber);
        animGroup.add(plinthPad);

        const plinthBodyGeo = makeLatheProfile([
            [0, 0.026 * S], [L.rPlinthBody, 0.026 * S], [L.rPlinthBody + 0.008 * S, 0.048 * S],
            [L.rPlinthBody - 0.010 * S, L.plinthH - 0.022 * S], [L.rPlinthTop, L.plinthH], [0, L.plinthH]
        ], lodSeg(24, 16));
        plinthMesh = markNamedPart(makeMesh('dna_lab_plinth', bakeConvexEdgeHighlight(plinthBodyGeo, 0.07), matPlinth));
        animGroup.add(plinthMesh);

        const footGeo = makeRoundedBox(0.068 * S, 0.022 * S, 0.068 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (let fi = 0; fi < 4; fi++) {
            const ang = (fi * Math.PI * 0.5) + Math.PI * 0.25;
            const foot = makeMesh(`dna_plinth_foot_${fi + 1}`, footGeo, matMetal);
            foot.position.set(Math.cos(ang) * (L.rPlinthOuter - 0.038 * S), 0.011 * S, Math.sin(ang) * (L.rPlinthOuter - 0.038 * S));
            foot.rotation.y = -ang;
            animGroup.add(foot);
        }
        footGeo.dispose();

        const stageCollarGeo = makeLatheProfile([
            [0, L.plinthH - 0.012 * S], [L.rPlinthTop * 0.72, L.plinthH - 0.012 * S],
            [L.rPlinthTop * 0.68, L.plinthH + 0.020 * S], [L.rPlinthTop * 0.54, L.plinthH + 0.024 * S],
            [0, L.plinthH + 0.024 * S]
        ], lodSeg(20, 14));
        animGroup.add(makeMesh('dna_stage_collar', stageCollarGeo, matMetal));

        const stageGlowGeo = new THREE.TorusGeometry(L.rPlinthTop * 0.62, 0.0085 * S, 8, lodSeg(24, 16));
        const stageGlow = makeMesh('dna_stage_glow_ring', stageGlowGeo, matGlow, false);
        stageGlow.rotation.x = Math.PI * 0.5;
        stageGlow.position.set(0, L.plinthH + 0.018 * S, 0);
        animGroup.add(stageGlow);

        const botBearingGeo = makeLatheProfile([
            [0, L.plinthH + 0.010 * S], [0.056 * S, L.plinthH + 0.010 * S],
            [0.048 * S, L.plinthH + 0.052 * S], [0.036 * S, L.plinthH + 0.062 * S],
            [0, L.plinthH + 0.062 * S]
        ], lodSeg(16, 12));
        animGroup.add(markNamedPart(makeMesh('dna_bearing_lower', botBearingGeo, matMetal)));

        const plaqueHousing = markNamedPart(makeMesh('dna_telemetry_bezel', makeRoundedBox(0.24 * S, 0.082 * S, 0.040 * S, 0.010 * S, 2, roleProfile.smoothness), matMetal));
        mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, -0.008 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_dna_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F1520';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#EAF6FF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('B-DNA HELIX', 28, 66, w - 140);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText(`BP:${basePairCount}  A-T / G-C`, 28, 114, w - 140);
            for (let b = 0; b < 5; b++) {
                ctx2d.fillStyle = b % 2 === 0 ? pal.baseA : glowHex;
                const bh = 22 + ((b * 17) % 48);
                ctx2d.fillRect(w - 102 + b * 16, h - 24 - bh, 10, bh);
            }
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('dna_plaque_face', plaqueHousing, matPlaque, [0.205 * S, 0.062 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const rearBay = markNamedPart(makeMesh('dna_rear_diagnostic_bay', makeRecessedPanel(0.18 * S, 0.070 * S, 0.036 * S, 0.016 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }), matRubber));
        mountOnBounds(rearBay, plinthMesh, '-z', 0.010 * S, [0, -0.008 * S, 0], animGroup);
        const rearLed = makeMesh('dna_rear_status_led', new THREE.SphereGeometry(0.011 * S, 8, 6), matGlow, false);
        rearLed.position.set(0.048 * S, rearBay.position.y, rearBay.position.z - 0.016 * S);
        animGroup.add(rearLed);

        const gantryPts = [
            [-L.rPlinthBody * 0.72, L.plinthH * 0.58, -0.085 * S],
            [-L.rGantryClearX * 0.96, L.plinthH + 0.08 * S, -0.095 * S],
            [-L.rGantryClearX, L.helixCenterY, -0.085 * S],
            [-L.rGantryClearX * 0.88, L.helixTopY + 0.045 * S, -0.055 * S],
            [-0.085 * S, L.helixTopY + 0.092 * S, -0.012 * S],
            [0, L.helixTopY + 0.088 * S, 0]
        ];
        const gantryGeo = makeTaperedTube(gantryPts, [0.028 * S, 0.024 * S, 0.021 * S, 0.020 * S, 0.019 * S, 0.022 * S], lodSeg(24, 16), lodSeg(10, 8), {
            profile: 'd_trim', normalHint: [0, 0, 1], capEnds: true
        });
        animGroup.add(markNamedPart(makeMesh('dna_c_arm_gantry', gantryGeo, matMetal)));

        const gantryMountBoss = makeMesh('dna_gantry_base_boss', makeRoundedBox(0.072 * S, 0.068 * S, 0.072 * S, 0.012 * S, 2, roleProfile.smoothness), matMetal);
        gantryMountBoss.position.set(-L.rPlinthBody * 0.72, L.plinthH * 0.62, -0.085 * S);
        animGroup.add(gantryMountBoss);

        const topBearingGeo = makeLatheProfile([
            [0, L.helixTopY + 0.048 * S], [0.036 * S, L.helixTopY + 0.048 * S],
            [0.046 * S, L.helixTopY + 0.068 * S], [0.042 * S, L.helixTopY + 0.102 * S],
            [0.024 * S, L.helixTopY + 0.112 * S], [0, L.helixTopY + 0.112 * S]
        ], lodSeg(16, 12));
        animGroup.add(markNamedPart(makeMesh('dna_bearing_upper', topBearingGeo, matMetal)));

        const topBeacon = makeMesh('dna_gantry_top_led', new THREE.SphereGeometry(0.015 * S, 10, 8), matGlow, false);
        topBeacon.position.set(0, L.helixTopY + 0.112 * S, 0);
        animGroup.add(topBeacon);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.helixCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: hasPedestal ? 0 : 0.018 * S, bobHz: hasPedestal ? 0 : 0.75 }
    }));

    const curveSteps = lodSeg(34, 22);
    const totalAngle = L.helixTurns * Math.PI * 2;
    const strandAPts = [];
    const strandBPts = [];
    for (let i = 0; i <= curveSteps; i++) {
        const t = i / curveSteps;
        const y = (t - 0.5) * L.helixH;
        const ang = t * totalAngle;
        strandAPts.push([Math.cos(ang) * L.rHelix, y, Math.sin(ang) * L.rHelix]);
        strandBPts.push([Math.cos(ang + Math.PI) * L.rHelix, y, Math.sin(ang + Math.PI) * L.rHelix]);
    }

    const strandAGeo = makeTaperedTube(strandAPts, L.rBackbone, lodSeg(36, 22), lodSeg(8, 6), { profile: 'round', capEnds: true });
    const strandBGeo = makeTaperedTube(strandBPts, L.rBackbone, lodSeg(36, 22), lodSeg(8, 6), { profile: 'round', capEnds: true });
    const strandAMesh = markNamedPart(makeMesh('dna_backbone_strand_a', strandAGeo, matStrandA));
    const strandBMesh = markNamedPart(makeMesh('dna_backbone_strand_b', strandBGeo, matStrandB));
    corePivot.add(strandAMesh, strandBMesh);

    if (hasPedestal) {
        const localBotHub = [0, -L.helixH * 0.5 - 0.056 * S, 0];
        const localTopHub = [0, L.helixH * 0.5 + 0.056 * S, 0];
        const botSpindle = makeMesh('dna_spindle_cap_bot', new THREE.CylinderGeometry(0.022 * S, 0.026 * S, 0.044 * S, 12), matMetal);
        botSpindle.position.set(0, localBotHub[1], 0);
        const topSpindle = makeMesh('dna_spindle_cap_top', new THREE.CylinderGeometry(0.026 * S, 0.022 * S, 0.044 * S, 12), matMetal);
        topSpindle.position.set(0, localTopHub[1], 0);
        corePivot.add(botSpindle, topSpindle);

        makeStrutBetween('dna_anchor_bot_a', localBotHub, strandAPts[0], [0.011 * S, 0.010 * S], matMetal, { embed: 0.014 * S, radialSeg: 8, parent: corePivot });
        makeStrutBetween('dna_anchor_bot_b', localBotHub, strandBPts[0], [0.011 * S, 0.010 * S], matMetal, { embed: 0.014 * S, radialSeg: 8, parent: corePivot });
        makeStrutBetween('dna_anchor_top_a', localTopHub, strandAPts[strandAPts.length - 1], [0.011 * S, 0.010 * S], matMetal, { embed: 0.014 * S, radialSeg: 8, parent: corePivot });
        makeStrutBetween('dna_anchor_top_b', localTopHub, strandBPts[strandBPts.length - 1], [0.011 * S, 0.010 * S], matMetal, { embed: 0.014 * S, radialSeg: 8, parent: corePivot });
    }

    const nodeGeo = new THREE.SphereGeometry(L.rNode, lodSeg(10, 8), lodSeg(8, 6));
    const couplerGeo = new THREE.CylinderGeometry(L.rCoupler, L.rCoupler, 0.028 * S, lodSeg(10, 8));
    couplerGeo.rotateZ(Math.PI * 0.5);

    for (let i = 0; i < L.basePairCount; i++) {
        const t = (i + 0.5) / L.basePairCount;
        const y = (t - 0.5) * L.helixH;
        const ang = t * totalAngle;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);

        const pA = [ca * L.rHelix, y, sa * L.rHelix];
        const pB = [-ca * L.rHelix, y, -sa * L.rHelix];

        const nodeA = makeMesh(`dna_phosphate_a_${i + 1}`, nodeGeo, matMetal);
        nodeA.position.set(pA[0], pA[1], pA[2]);
        const nodeB = makeMesh(`dna_phosphate_b_${i + 1}`, nodeGeo, matMetal);
        nodeB.position.set(pB[0], pB[1], pB[2]);
        corePivot.add(nodeA, nodeB);

        const isAT = (i % 2 === 0);
        const flip = (i % 4 >= 2);
        const matLeft = isAT ? (flip ? matBaseT : matBaseA) : (flip ? matBaseC : matBaseG);
        const matRight = isAT ? (flip ? matBaseA : matBaseT) : (flip ? matBaseG : matBaseC);
        const splitOffset = (flip ? -0.016 : 0.016) * S;
        const pMid = [ca * splitOffset, y, sa * splitOffset];

        makeStrutBetween(`dna_base_a_${i + 1}`, pA, pMid, [L.rRung, L.rRung * 0.92], matLeft, { embed: 0.012 * S, radialSeg: 8, parent: corePivot });
        makeStrutBetween(`dna_base_b_${i + 1}`, pB, pMid, [L.rRung, L.rRung * 0.92], matRight, { embed: 0.012 * S, radialSeg: 8, parent: corePivot });

        const coupler = makeMesh(`dna_hbond_coupler_${i + 1}`, couplerGeo, matGlow, false);
        coupler.position.set(pMid[0], pMid[1], pMid[2]);
        coupler.rotation.y = -ang;
        corePivot.add(coupler);
    }
    nodeGeo.dispose();
    couplerGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.helixCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.34, 0, -0.22], pos: [0, 0, 0] });
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.010 * S, 8, lodSeg(28, 18));
    const orbitRing = makeMesh('dna_scanner_orbit_ring', ringGeo, matMetal, false);
    orbitRing.rotation.x = Math.PI * 0.5;
    orbitRing.userData.allowFloat = true;
    ringOffset.add(orbitRing);
    ringGeo.dispose();

    const podGeo = makeRoundedBox(0.030 * S, 0.022 * S, 0.044 * S, 0.007 * S, 2, roleProfile.smoothness);
    for (const sgn of [-1, 1]) {
        const pod = makeMesh(`dna_orbit_sensor_${sgn > 0 ? 'l' : 'r'}`, podGeo, matGlow, false);
        pod.position.set(sgn * L.rRing, 0, 0);
        pod.userData.allowFloat = true;
        ringOffset.add(pod);
    }
    podGeo.dispose();

    addSocket('label_anchor', animGroup, [0, L.topAnchorY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    if (plinthMesh) {
        addAutoCollider(plinthMesh, { name: 'col_dna_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }
    addAutoCollider(corePivot, { name: 'col_dna_helix', type: 'capsule', parentNode: corePivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}
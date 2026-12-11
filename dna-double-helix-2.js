// Asset: dna_double_helix | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Clinical lab B-DNA double helix showcase on G2 enamel plinth with rear C-arm optical gantry and telemetry console.

export const meta = {
    id: 'dna_double_helix',
    name: 'DNA Double Helix Showcase',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'scientific_model', 'orbital_scanner'],
    sceneTags: ['science', 'dna', 'helix', 'biology', 'lab', 'education', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_cyan', options: ['clinical_cyan', 'biolum_violet', 'ivory_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basePairCount: { type: 'number', group: 'structure', default: 10, min: 6, max: 14, step: 2 },
        helixRadius: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.24, step: 0.02 },
        hasScannerRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical Cyan B-DNA',
            values: { colorway: 'clinical_cyan', accentColor: '', basePairCount: 10, helixRadius: 0.18, hasScannerRings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Classroom Model',
            values: { colorway: 'clinical_cyan', accentColor: '', basePairCount: 6, helixRadius: 0.14, hasScannerRings: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Museum Helix',
            values: { colorway: 'ivory_brass', accentColor: '', basePairCount: 14, helixRadius: 0.22, hasScannerRings: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Bioluminescent Night Scan',
            values: { colorway: 'biolum_violet', accentColor: '#00E5FF', basePairCount: 10, helixRadius: 0.20, hasScannerRings: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Brass Lab Specimen',
            values: { colorway: 'ivory_brass', accentColor: '#FF9E2C', basePairCount: 8, helixRadius: 0.24, hasScannerRings: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['microscope_lab_showcase', 'atom_orbital_model', 'solar_system_orrery', 'molecular_beaker_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_cyan', 'biolum_violet', 'ivory_brass'], 'clinical_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basePairCount = clampInt(options.basePairCount, 6, 14, 10);
    const helixRadiusRaw = clamp(options.helixRadius, 0.14, 0.24, 0.18);
    const hasScannerRings = options.hasScannerRings !== undefined ? Boolean(options.hasScannerRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, basePairCount, helixRadius: helixRadiusRaw, hasScannerRings, nightMode, scale: S });

    const PALETTES = {
        clinical_cyan: {
            enamel: '#E4ECF2', rubber: '#262D37', metal: '#B4C2CF',
            strandA: '#2F6FD6', strandB: '#28A99E',
            baseA: '#3B8C5A', baseT: '#E89B3C', baseG: '#C93B4B', baseC: '#5A7CE2',
            glow: '#00E5FF', glass: '#8FD3F4'
        },
        biolum_violet: {
            enamel: '#2A2F3D', rubber: '#1A1E28', metal: '#9AA8BC',
            strandA: '#6E56CF', strandB: '#1FA8B8',
            baseA: '#2CC990', baseT: '#FF9E2C', baseG: '#FF3B6B', baseC: '#38BDF8',
            glow: '#00E5FF', glass: '#7CE8FF'
        },
        ivory_brass: {
            enamel: '#F2EBE0', rubber: '#332C26', metal: '#D4A24C',
            strandA: '#8C4A32', strandB: '#2E6F64',
            baseA: '#3B8C5A', baseT: '#D98A2B', baseG: '#B83A4B', baseC: '#3267A8',
            glow: '#FF9E2C', glass: '#CBE9F6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const rHelix = helixRadiusRaw * S;
    const plinthW = Math.max(0.64 * S, rHelix * 3.1);
    const plinthD = Math.max(0.56 * S, rHelix * 2.8);
    const plinthBaseH = 0.044 * S;
    const plinthH = 0.132 * S;
    const plinthTopOfBase = 0.014 * S + plinthBaseH;
    const plinthTopY = plinthTopOfBase + plinthH - 0.008 * S;
    const helixBotY = plinthTopY + 0.056 * S;
    const helixH = 0.86 * S;
    const helixTopY = helixBotY + helixH;
    const helixCenterY = (helixBotY + helixTopY) * 0.5;
    const crownTopY = helixTopY + 0.075 * S;

    const L = strictLayout({
        S,
        basePairCount,
        rHelix,
        rStrand: 0.021 * S,
        rPhosphate: 0.027 * S,
        rRung: 0.012 * S,
        rRing: rHelix + 0.088 * S,
        gantryBackZ: -(rHelix + 0.185 * S),
        plinthW,
        plinthD,
        plinthBaseH,
        plinthH,
        plinthTopOfBase,
        plinthTopY,
        helixBotY,
        helixH,
        helixTopY,
        helixCenterY,
        crownTopY,
        turns: 1.35,
        phaseOffset: Math.PI * 0.84
    });

    const matEnamel = makeMat('mat_dna_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.40, metalness: 0.06, hdrClearcoat: 0.50
    });
    const matRubber = makeMat('mat_dna_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_dna_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStrandA = makeMat('mat_dna_strand_a', 'primary_surface', {
        color: pal.strandA, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.55
    });
    const matStrandB = makeMat('mat_dna_strand_b', 'secondary_trim', {
        color: pal.strandB, roughness: 0.38, metalness: 0.12, hdrClearcoat: 0.50
    });
    const matBaseA = makeMat('mat_dna_base_a', 'cloth_accent', { color: pal.baseA, roughness: 0.32, metalness: 0.06 });
    const matBaseT = makeMat('mat_dna_base_t', 'cloth_accent', { color: pal.baseT, roughness: 0.32, metalness: 0.06 });
    const matBaseG = makeMat('mat_dna_base_g', 'organic_skin', { color: pal.baseG, roughness: 0.30, metalness: 0.06 });
    const matBaseC = makeMat('mat_dna_base_c', 'organic_skin', { color: pal.baseC, roughness: 0.30, metalness: 0.06 });
    const matGlass = makeMat('mat_dna_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_dna_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dna_enamel) matByName.mat_dna_enamel.color.set(p.enamel);
        if (matByName.mat_dna_rubber) matByName.mat_dna_rubber.color.set(p.rubber);
        if (matByName.mat_dna_metal) matByName.mat_dna_metal.color.set(p.metal);
        if (matByName.mat_dna_strand_a) matByName.mat_dna_strand_a.color.set(p.strandA);
        if (matByName.mat_dna_strand_b) matByName.mat_dna_strand_b.color.set(p.strandB);
        if (matByName.mat_dna_base_a) matByName.mat_dna_base_a.color.set(p.baseA);
        if (matByName.mat_dna_base_t) matByName.mat_dna_base_t.color.set(p.baseT);
        if (matByName.mat_dna_base_g) matByName.mat_dna_base_g.color.set(p.baseG);
        if (matByName.mat_dna_base_c) matByName.mat_dna_base_c.color.set(p.baseC);
        if (matByName.mat_dna_glass) matByName.mat_dna_glass.color.set(p.glass);
        if (matByName.mat_dna_glow) {
            matByName.mat_dna_glow.color.set(g);
            setDayEmissive(matByName.mat_dna_glow, g, 0.35);
            setNightEmissive(matByName.mat_dna_glow, g, 1.45);
        }
    });

    const smooth = roleProfile.smoothness || 2.55;

    // 1. Stepped Clinical Lab Plinth & Leveling Feet
    const footGeo = makeRoundedBox(0.095 * S, 0.022 * S, 0.095 * S, 0.008 * S, 2, smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`dna_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.41), 0.011 * S, sz * (L.plinthD * 0.39));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthBase = markNamedPart(makeMesh(
        'dna_plinth_base',
        makeRoundedBox(L.plinthW * 1.04, L.plinthBaseH, L.plinthD * 1.04, 0.016 * S, 2, smooth),
        matRubber
    ));
    plinthBase.position.set(0, 0.014 * S + L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthBody = markNamedPart(makeMesh(
        'dna_plinth_body',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, smooth),
        matEnamel
    ));
    plinthBody.position.set(0, L.plinthTopOfBase + L.plinthH * 0.5 - 0.008 * S, 0);
    animGroup.add(plinthBody);

    // Side metallic trim rails on plinth for crisp 3/4 contrast
    const sideRailGeo = makeRoundedBox(0.018 * S, 0.036 * S, L.plinthD * 0.62, 0.006 * S, 2, smooth);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`dna_plinth_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matMetal);
        rail.position.set(sx * (L.plinthW * 0.5 + 0.002 * S), plinthBody.position.y, 0);
        animGroup.add(rail);
    }
    sideRailGeo.dispose();

    // Front telemetry plaque mounted cleanly via mountOnBounds + mountSurfaceDecal
    const plaqueHousing = markNamedPart(makeMesh(
        'dna_telemetry_bezel',
        makeRoundedBox(0.36 * S, 0.098 * S, 0.040 * S, 0.012 * S, 2, smooth),
        matRubber
    ));
    mountOnBounds(plaqueHousing, plinthBody, '+z', 0.012 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_dna_telemetry_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6F1FF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('B-DNA // SEQ-01', 28, 56, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText(`${basePairCount} BP   3.4 NM PITCH`, 28, 96, w - 56);
        const swatchColors = [pal.baseA, pal.baseT, pal.baseG, pal.baseC];
        const labels = ['A', 'T', 'G', 'C'];
        for (let i = 0; i < 4; i++) {
            const x0 = 28 + i * 116;
            ctx2d.fillStyle = swatchColors[i];
            ctx2d.fillRect(x0, 118, 28, 26);
            ctx2d.fillStyle = '#DCE8F5';
            ctx2d.font = 'bold 22px monospace';
            ctx2d.fillText(labels[i], x0 + 38, 139, 60);
        }
    }, {
        width: 512, height: 168, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('dna_telemetry_screen', plaqueHousing, matPlaque, [0.315 * S, 0.074 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear service vent & dual lab power ports (Back 3/4 detail)
    const rearVent = markNamedPart(makeMesh(
        'dna_rear_service_vent',
        makeRecessedPanel(L.plinthW * 0.46, L.plinthH * 0.56, 0.036 * S, 0.020 * S, 0.020 * S, 0.005 * S),
        matRubber
    ));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, plinthBody.position.y, -L.plinthD * 0.5 + 0.008 * S);
    animGroup.add(rearVent);

    const portGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.018 * S], [0.015 * S, 0.022 * S], [0, 0.022 * S]
    ], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
        const port = makeMesh(`dna_rear_port_${sx > 0 ? 'l' : 'r'}`, portGeo, matMetal);
        port.rotation.x = -Math.PI * 0.5;
        port.position.set(sx * (L.plinthW * 0.34), plinthBody.position.y, -L.plinthD * 0.5 + 0.004 * S);
        animGroup.add(port);
    }
    portGeo.dispose();

    // 2. Top Optical Projector Chuck & Lens
    const chuckGeo = makeLatheProfile([
        [0, 0], [0.165 * S, 0], [0.155 * S, 0.018 * S], [0.132 * S, 0.036 * S],
        [0.118 * S, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(24, 14));
    const chuckMesh = markNamedPart(makeMesh('dna_lower_chuck', chuckGeo, matMetal));
    chuckMesh.position.set(0, L.plinthTopY - 0.008 * S, 0);
    animGroup.add(chuckMesh);

    const emitterCoreGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.072 * S, 0.014 * S], [0.056 * S, 0.020 * S], [0, 0.020 * S]
    ], lodSeg(16, 10));
    const emitterCore = makeMesh('dna_projector_core', emitterCoreGeo, matGlow, false);
    emitterCore.position.set(0, L.plinthTopY + 0.030 * S, 0);
    animGroup.add(emitterCore);

    const lensGeo = makeLatheProfile([
        [0, 0], [0.108 * S, 0], [0.108 * S, 0.009 * S], [0.088 * S, 0.016 * S], [0, 0.018 * S]
    ], lodSeg(20, 12));
    const lensMesh = makeMesh('dna_optical_lens', lensGeo, matGlass, false);
    lensMesh.position.set(0, L.plinthTopY + 0.035 * S, 0);
    animGroup.add(lensMesh);

    // 3. Rear Sculpted C-Arm Optical Gantry (Grounds top bearing cap cleanly)
    const gantryPts = [
        [0, L.plinthTopY - 0.025 * S, -L.plinthD * 0.34],
        [0, L.plinthTopY + 0.06 * S, L.gantryBackZ],
        [0, L.helixCenterY, L.gantryBackZ - 0.015 * S],
        [0, L.helixTopY + 0.02 * S, L.gantryBackZ + 0.02 * S],
        [0, L.crownTopY - 0.022 * S, -0.09 * S],
        [0, L.crownTopY - 0.028 * S, 0]
    ];
    const gantryGeo = makeTaperedTube(
        gantryPts,
        [0.034 * S, 0.028 * S, 0.026 * S, 0.025 * S, 0.022 * S, 0.020 * S],
        lodSeg(28, 16),
        lodSeg(10, 6),
        { profile: 'strap', aspect: 1.45, widthHint: [1, 0, 0], capEnds: true }
    );
    const gantryMesh = markNamedPart(makeMesh('dna_c_arm_gantry', gantryGeo, matMetal));
    animGroup.add(gantryMesh);

    const gantryRibGeo = makeRoundedBox(0.086 * S, 0.028 * S, 0.056 * S, 0.008 * S, 2, smooth);
    for (let k = 0; k < 3; k++) {
        const ry = L.helixBotY + (0.20 + k * 0.30) * L.helixH;
        const rib = makeMesh(`dna_gantry_rib_${k + 1}`, gantryRibGeo, matRubber);
        rib.position.set(0, ry, L.gantryBackZ - 0.012 * S);
        animGroup.add(rib);
    }
    gantryRibGeo.dispose();

    const crownCapGeo = makeLatheProfile([
        [0, 0], [0.064 * S, 0], [0.082 * S, 0.016 * S], [0.078 * S, 0.038 * S],
        [0.052 * S, 0.052 * S], [0, 0.054 * S]
    ], lodSeg(20, 12));
    const crownCap = markNamedPart(makeMesh('dna_upper_bearing_cap', crownCapGeo, matEnamel));
    crownCap.position.set(0, L.helixTopY + 0.012 * S, 0);
    animGroup.add(crownCap);

    const crownLedGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.024 * S, 0.014 * S], [0, 0.016 * S]
    ], lodSeg(14, 8));
    const crownLed = makeMesh('dna_crown_status_led', crownLedGeo, matGlow, false);
    crownLed.position.set(0, L.helixTopY + 0.060 * S, 0);
    animGroup.add(crownLed);

    // 4. Rotary Double Helix Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.helixCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.022 * S], [0.044 * S, -0.022 * S], [0.052 * S, -0.008 * S],
        [0.052 * S, 0.012 * S], [0.036 * S, 0.022 * S], [0, 0.022 * S]
    ], lodSeg(16, 10));
    const lowerHub = makeMesh('dna_helix_hub_bot', hubGeo, matMetal);
    lowerHub.position.set(0, -L.helixH * 0.5 - 0.006 * S, 0);
    const upperHub = makeMesh('dna_helix_hub_top', hubGeo, matMetal);
    upperHub.position.set(0, L.helixH * 0.5 + 0.006 * S, 0);
    corePivot.add(lowerHub, upperHub);
    hubGeo.dispose();

    const strandSamples = lodSeg(34, 20);
    const ptsA = [];
    const ptsB = [];
    for (let i = 0; i <= strandSamples; i++) {
        const t = i / strandSamples;
        const y = -L.helixH * 0.44 + t * (L.helixH * 0.88);
        const ang = t * Math.PI * 2 * L.turns;
        ptsA.push([Math.cos(ang) * L.rHelix, y, Math.sin(ang) * L.rHelix]);
        ptsB.push([Math.cos(ang + L.phaseOffset) * L.rHelix, y, Math.sin(ang + L.phaseOffset) * L.rHelix]);
    }

    const strandGeoA = makeTaperedTube(ptsA, L.rStrand, lodSeg(36, 20), lodSeg(10, 6), { profile: 'round', capEnds: true });
    const strandGeoB = makeTaperedTube(ptsB, L.rStrand, lodSeg(36, 20), lodSeg(10, 6), { profile: 'round', capEnds: true });
    corePivot.add(
        markNamedPart(makeMesh('dna_backbone_strand_a', strandGeoA, matStrandA)),
        markNamedPart(makeMesh('dna_backbone_strand_b', strandGeoB, matStrandB))
    );

    // Anchor struts physically coupling both helix strands to the upper & lower rotary hubs
    const botHubPos = [0, -L.helixH * 0.5, 0];
    const topHubPos = [0, L.helixH * 0.5, 0];
    makeStrutBetween('dna_anchor_bot_a', botHubPos, ptsA[0], [0.011 * S, 0.011 * S], matMetal, { embed: 0.012 * S, radialSeg: 8, parent: corePivot });
    makeStrutBetween('dna_anchor_bot_b', botHubPos, ptsB[0], [0.011 * S, 0.011 * S], matMetal, { embed: 0.012 * S, radialSeg: 8, parent: corePivot });
    makeStrutBetween('dna_anchor_top_a', topHubPos, ptsA[ptsA.length - 1], [0.011 * S, 0.011 * S], matMetal, { embed: 0.012 * S, radialSeg: 8, parent: corePivot });
    makeStrutBetween('dna_anchor_top_b', topHubPos, ptsB[ptsB.length - 1], [0.011 * S, 0.011 * S], matMetal, { embed: 0.012 * S, radialSeg: 8, parent: corePivot });

    // Base-pair rungs, phosphate nodes, and central hydrogen-bond couplers
    const beadGeo = new THREE.SphereGeometry(L.rPhosphate, lodSeg(10, 6), lodSeg(8, 6));
    const couplerGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));

    for (let i = 0; i < L.basePairCount; i++) {
        const t = (i + 0.5) / L.basePairCount;
        const y = -L.helixH * 0.42 + t * (L.helixH * 0.84);
        const ang = t * Math.PI * 2 * L.turns;
        const pA = [Math.cos(ang) * L.rHelix, y, Math.sin(ang) * L.rHelix];
        const pB = [Math.cos(ang + L.phaseOffset) * L.rHelix, y, Math.sin(ang + L.phaseOffset) * L.rHelix];
        const pMid = [(pA[0] + pB[0]) * 0.5, y, (pA[2] + pB[2]) * 0.5];

        const isAT = (i % 2 === 0);
        const matLeft = isAT ? matBaseA : matBaseG;
        const matRight = isAT ? matBaseT : matBaseC;

        makeStrutBetween(`dna_rung_${i + 1}_a`, pA, pMid, [L.rRung, L.rRung * 0.92], matLeft, {
            embed: 0.010 * S, radialSeg: 8, parent: corePivot
        });
        makeStrutBetween(`dna_rung_${i + 1}_b`, pB, pMid, [L.rRung, L.rRung * 0.92], matRight, {
            embed: 0.010 * S, radialSeg: 8, parent: corePivot
        });

        const beadA = makeMesh(`dna_phosphate_${i + 1}_a`, beadGeo, matEnamel);
        beadA.position.set(pA[0], pA[1], pA[2]);
        const beadB = makeMesh(`dna_phosphate_${i + 1}_b`, beadGeo, matEnamel);
        beadB.position.set(pB[0], pB[1], pB[2]);
        const coupler = makeMesh(`dna_hbond_node_${i + 1}`, couplerGeo, matGlow, false);
        coupler.position.set(pMid[0], pMid[1], pMid[2]);
        corePivot.add(beadA, beadB, coupler);
    }
    beadGeo.dispose();
    couplerGeo.dispose();

    // 5. Optional Orbiting Telemetry Scanner Ring (ring_1_pivot)
    if (hasScannerRings) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.helixCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.65 }
        }));

        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.012 * S, lodSeg(8, 6), lodSeg(28, 16));
        const ringMesh = markNamedPart(makeMesh('dna_scanner_orbit_ring', ringGeo, matMetal));
        ringMesh.rotation.set(0.32, 0, -0.22);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const podGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.048 * S, 0.008 * S, 2, smooth);
        const podTipGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const pod = makeMesh(`dna_scanner_pod_${sx > 0 ? 'l' : 'r'}`, podGeo, matEnamel);
            pod.position.set(sx * L.rRing, 0, 0);
            pod.userData.allowFloat = true;
            ringMesh.add(pod);

            const podLed = makeMesh(`dna_scanner_pod_led_${sx > 0 ? 'l' : 'r'}`, podTipGeo, matGlow, false);
            podLed.position.set(sx * (L.rRing - 0.018 * S), 0, 0);
            podLed.userData.allowFloat = true;
            ringMesh.add(podLed);
        }
        podGeo.dispose();
        podTipGeo.dispose();
    }

    // 6. Standard Socket & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.crownTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([plinthBase, plinthBody, plaqueHousing], {
        name: 'col_dna_plinth', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    addAutoCollider([corePivot, gantryMesh, crownCap], {
        name: 'col_dna_helix_column', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'prop'
    });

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
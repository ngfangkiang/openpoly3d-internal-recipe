// Asset: compound_eyes | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Dual insect compound eyes anatomy showcase with sculpted hexagonal ommatidia, cutaway cones/rhabdoms, and lab plinth.
// Rig: handheld_showcase | Pivot: bottom-center | Align: auto-bottom

export const meta = {
    id: 'compound_eyes',
    name: 'Insect Compound Eyes Showcase',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'educational_model', 'anatomical_cutaway'],
    sceneTags: ['science', 'biology', 'entomology', 'compound_eyes', 'ommatidia', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dragonfly_emerald', options: ['dragonfly_emerald', 'mantis_amber', 'morpho_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        eyeSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasCutaway: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Dragonfly Emerald Cutaway', values: { colorway: 'dragonfly_emerald', accentColor: '', eyeSpan: 1.0, hasCutaway: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Morpho Specimen', values: { colorway: 'morpho_cobalt', accentColor: '', eyeSpan: 0.85, hasCutaway: false, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Mantis Amber Model', values: { colorway: 'mantis_amber', accentColor: '', eyeSpan: 1.2, hasCutaway: true, hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Night Scan', values: { colorway: 'dragonfly_emerald', accentColor: '#00E5FF', eyeSpan: 1.05, hasCutaway: true, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Intact Dual Ommatidia', values: { colorway: 'morpho_cobalt', accentColor: '#FF9E2C', eyeSpan: 1.1, hasCutaway: false, hasOrbitRing: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['insect_wing_venation', 'optical_microscope_lab', 'honeycomb_cell_model', 'dna_double_helix_showcase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['dragonfly_emerald', 'mantis_amber', 'morpho_cobalt'], 'dragonfly_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const eyeSpan = clamp(options.eyeSpan, 0.85, 1.2, 1.0);
    const hasCutaway = options.hasCutaway !== undefined ? Boolean(options.hasCutaway) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, eyeSpan, hasCutaway, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        dragonfly_emerald: {
            lensA: '#1FA88A', lensB: '#157A8C', eyeCore: '#0E3B3E',
            chitin: '#2C423F', stage: '#E6ECEF', plinth: '#222831',
            metal: '#C8A252', nerve: '#E29E56', glow: '#00E5FF'
        },
        mantis_amber: {
            lensA: '#D98E2B', lensB: '#A65E1E', eyeCore: '#3D2410',
            chitin: '#4E5C38', stage: '#EFECE4', plinth: '#27231E',
            metal: '#D4A24C', nerve: '#E6B87A', glow: '#FF9E2C'
        },
        morpho_cobalt: {
            lensA: '#2E6FE6', lensB: '#5B42C7', eyeCore: '#141B3D',
            chitin: '#2B324A', stage: '#E4EAF4', plinth: '#1E222D',
            metal: '#B8C4D0', nerve: '#8FAEE8', glow: '#5CE1FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.dragonfly_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        eyeSpan,
        plinthW: 0.88 * S,
        plinthH: 0.14 * S,
        plinthD: 0.56 * S,
        stageW: 0.76 * S,
        stageH: 0.045 * S,
        stageD: 0.44 * S,
        stemH: 0.24 * S,
        eyeCenterY: 0.64 * S,
        eyeOffsetX: 0.255 * eyeSpan * S,
        rEyeX: 0.205 * S,
        rEyeY: 0.235 * S,
        rEyeZ: 0.195 * S,
        bridgeW: 0.24 * eyeSpan * S,
        bridgeH: 0.21 * S,
        bridgeD: 0.22 * S,
        rHex: 0.036 * S,
        hexH: 0.032 * S,
        rOcellus: 0.022 * S,
        rRing: 0.56 * eyeSpan * S,
        rLoupe: 0.115 * S
    });

    const matPlinth = makeMat('mat_eye_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matStage = makeMat('mat_eye_stage', 'primary_surface', {
        color: pal.stage, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.35
    });
    const matMetal = makeMat('mat_eye_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChitin = makeMat('mat_eye_chitin', 'organic_skin', {
        color: pal.chitin, roughness: 0.36, metalness: 0.14, hdrClearcoat: 0.55, microKind: 'scales'
    });
    const matEyeCore = makeMat('mat_eye_core', 'secondary_trim', {
        color: pal.eyeCore, roughness: 0.78, metalness: 0.08
    });
    const matLensA = makeMat('mat_ommatidia_a', 'primary_surface', {
        color: pal.lensA, roughness: 0.12, metalness: 0.38, hdrClearcoat: 0.92, hdrClearcoatRoughness: 0.08
    });
    const matLensB = makeMat('mat_ommatidia_b', 'cloth_accent', {
        color: pal.lensB, roughness: 0.16, metalness: 0.44, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
    });
    const matNerve = makeMat('mat_optic_nerve', 'organic_skin', {
        color: pal.nerve, roughness: 0.62, metalness: 0.04
    });
    const matGlass = makeMat('mat_optical_glass', 'glass_clear', {
        color: '#C8F0FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_rhabdom_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dragonfly_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_eye_plinth) matByName.mat_eye_plinth.color.set(p.plinth);
        if (matByName.mat_eye_stage) matByName.mat_eye_stage.color.set(p.stage);
        if (matByName.mat_eye_metal) matByName.mat_eye_metal.color.set(p.metal);
        if (matByName.mat_eye_chitin) matByName.mat_eye_chitin.color.set(p.chitin);
        if (matByName.mat_eye_core) matByName.mat_eye_core.color.set(p.eyeCore);
        if (matByName.mat_ommatidia_a) matByName.mat_ommatidia_a.color.set(p.lensA);
        if (matByName.mat_ommatidia_b) matByName.mat_ommatidia_b.color.set(p.lensB);
        if (matByName.mat_optic_nerve) matByName.mat_optic_nerve.color.set(p.nerve);
        if (matByName.mat_rhabdom_glow) {
            matByName.mat_rhabdom_glow.color.set(g);
            setDayEmissive(matByName.mat_rhabdom_glow, g, 0.35);
            setNightEmissive(matByName.mat_rhabdom_glow, g, 1.55);
        }
    });

    // 1. Clinical-Lab Showcase Plinth + Stepped Stage + Front Plaque + Rear Calibration Bay
    const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5 + 0.022 * S, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, 0.030 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.015 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const stageDeck = markNamedPart(makeMesh('showcase_stage_deck', makeRoundedBox(L.stageW, L.stageH, L.stageD, 0.018 * S, 3, roleProfile.smoothness), matStage));
    stageDeck.position.set(0, L.plinthH + 0.022 * S + L.stageH * 0.5 - 0.008 * S, 0);
    animGroup.add(stageDeck);

    const stageTopY = L.plinthH + 0.022 * S + L.stageH - 0.008 * S;

    const plaqueHousing = markNamedPart(makeMesh('specimen_plaque_bezel', makeRoundedBox(0.38 * S, 0.092 * S, 0.044 * S, 0.012 * S, 2, 2.6), matMetal));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_compound_eye_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        // Hex icon badge on left
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        const cx = 68;
        const cy = h * 0.5;
        const r = 30;
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI / 6;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 9, 0, Math.PI * 2);
        ctx2d.fill();
        // Title & subtitle with maxWidth
        ctx2d.fillStyle = '#F2F7FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('COMPOUND EYES', 120, h * 0.38, w - 144);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 21px monospace';
        ctx2d.fillText('OMMATIDIA · BIO-OPTICS 10X', 120, h * 0.70, w - 144);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('specimen_plaque_face', plaqueHousing, matPlaque, [0.33 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const rearPanel = makeMesh('plinth_rear_bay', makeRecessedPanel(0.42 * S, 0.088 * S, 0.040 * S, 0.022 * S, 0.024 * S, 0.006 * S), matMetal);
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.plinthH * 0.5 + 0.022 * S, -L.plinthD * 0.5 + 0.004 * S);
    animGroup.add(rearPanel);

    const terminalGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.026 * S, 8);
    for (const sx of [-1, 1]) {
        const term = makeMesh(`rear_terminal_${sx > 0 ? 'l' : 'r'}`, terminalGeo, matGlow);
        term.rotation.x = Math.PI * 0.5;
        term.position.set(sx * 0.12 * S, L.plinthH * 0.5 + 0.022 * S, -L.plinthD * 0.5 - 0.004 * S);
        animGroup.add(term);
    }
    terminalGeo.dispose();

    // 2. Sculpted Pedestal Stem & Y-Cradle Support Struts
    const stemGeo = makeLatheProfile([
        [0, 0],
        [0.105 * S, 0],
        [0.100 * S, 0.032 * S],
        [0.062 * S, 0.065 * S],
        [0.048 * S, L.stemH * 0.58],
        [0.068 * S, L.stemH * 0.85],
        [0.082 * S, L.stemH],
        [0, L.stemH]
    ], 16);
    const stemMesh = markNamedPart(makeMesh('specimen_pedestal_stem', stemGeo, matMetal));
    stemMesh.position.set(0, stageTopY - 0.012 * S, 0);
    animGroup.add(stemMesh);

    const stemTopY = stageTopY - 0.012 * S + L.stemH;

    // 3. Cephalic Bridge (Chitinous Vertex Connecting Both Compound Eyes) + 3 Dorsal Ocelli + Antennae
    const cephalicBridge = markNamedPart(makeMesh('cephalic_bridge', makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.055 * S, 3, 2.4), matChitin));
    cephalicBridge.position.set(0, L.eyeCenterY - 0.015 * S, -0.010 * S);
    animGroup.add(cephalicBridge);

    // Lower labrum / clypeus shield on front of cranial bridge
    const clypeus = makeMesh('cephalic_clypeus', makeRoundedBox(L.bridgeW * 0.72, 0.095 * S, 0.085 * S, 0.024 * S, 2, 2.4), matChitin);
    clypeus.position.set(0, L.eyeCenterY - 0.095 * S, L.bridgeD * 0.42);
    animGroup.add(clypeus);

    // Rear occipital collar & optic chiasm window (back_34 polish)
    const occiputCollar = makeMesh('occiput_rear_collar', makeRoundedBox(L.bridgeW * 0.78, 0.125 * S, 0.065 * S, 0.020 * S, 2, 2.5), matMetal);
    occiputCollar.position.set(0, L.eyeCenterY - 0.015 * S, -L.bridgeD * 0.5 - 0.010 * S);
    animGroup.add(occiputCollar);

    const chiasmPort = makeMesh('optic_chiasm_window', makeRoundedBox(L.bridgeW * 0.46, 0.072 * S, 0.032 * S, 0.010 * S, 2, 2.5), matGlow);
    chiasmPort.position.set(0, L.eyeCenterY - 0.015 * S, -L.bridgeD * 0.5 - 0.032 * S);
    animGroup.add(chiasmPort);

    // Y-cradle struts connecting stem top into both eyes and rear collar
    makeStrutBetween('cradle_strut_l', [0, stemTopY - 0.02 * S, 0], [L.eyeOffsetX * 0.72, L.eyeCenterY - L.rEyeY * 0.55, 0], [0.022 * S, 0.018 * S], matMetal, { embed: 0.018 * S, parent: animGroup });
    makeStrutBetween('cradle_strut_r', [0, stemTopY - 0.02 * S, 0], [-L.eyeOffsetX * 0.72, L.eyeCenterY - L.rEyeY * 0.55, 0], [0.022 * S, 0.018 * S], matMetal, { embed: 0.018 * S, parent: animGroup });
    makeStrutBetween('cradle_center_post', [0, stemTopY - 0.02 * S, 0], [0, L.eyeCenterY - 0.06 * S, -0.01 * S], [0.036 * S, 0.030 * S], matMetal, { embed: 0.020 * S, parent: animGroup });

    // 3 Dorsal Ocelli (triangle of glossy simple eyes on top of the vertex)
    const ocelliPos = [
        [0, L.eyeCenterY + L.bridgeH * 0.5 - 0.014 * S, 0.042 * S],
        [0.042 * S, L.eyeCenterY + L.bridgeH * 0.5 - 0.012 * S, -0.018 * S],
        [-0.042 * S, L.eyeCenterY + L.bridgeH * 0.5 - 0.012 * S, -0.018 * S]
    ];
    const ocellusGeo = new THREE.SphereGeometry(L.rOcellus, 12, 10);
    const ocellusRimGeo = new THREE.TorusGeometry(L.rOcellus * 1.05, 0.006 * S, 6, 14);
    for (let i = 0; i < ocelliPos.length; i++) {
        const [ox, oy, oz] = ocelliPos[i];
        const oc = makeMesh(`dorsal_ocellus_${i + 1}`, ocellusGeo, matLensA);
        oc.position.set(ox, oy, oz);
        const rim = makeMesh(`dorsal_ocellus_rim_${i + 1}`, ocellusRimGeo, matMetal);
        rim.rotation.x = Math.PI * 0.5;
        rim.position.set(ox, oy - 0.006 * S, oz);
        animGroup.add(oc, rim);
    }
    ocellusGeo.dispose();
    ocellusRimGeo.dispose();

    // Pair of Stylized Segmented Antennae with subtle asymmetric sweep
    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = sx > 0 ? 'l' : 'r';
        const asymLift = idx === 1 ? 0.025 * S : -0.015 * S;
        const antPts = [
            [sx * 0.055 * S, L.eyeCenterY + 0.042 * S, L.bridgeD * 0.42],
            [sx * 0.095 * S, L.eyeCenterY + 0.135 * S + asymLift, L.bridgeD * 0.58],
            [sx * 0.155 * S, L.eyeCenterY + 0.215 * S + asymLift, L.bridgeD * 0.40],
            [sx * 0.210 * S, L.eyeCenterY + 0.245 * S + asymLift * 0.5, L.bridgeD * 0.12]
        ];
        const antMesh = makeMesh(`antenna_${tag}`, makeTaperedTube(antPts, [0.014 * S, 0.011 * S, 0.008 * S, 0.004 * S], 12, 8, { capEnds: true }), matChitin);
        animGroup.add(antMesh);
        const scapeRing = makeMesh(`antenna_scape_${tag}`, new THREE.SphereGeometry(0.018 * S, 8, 6), matMetal);
        scapeRing.position.set(antPts[0][0], antPts[0][1], antPts[0][2]);
        animGroup.add(scapeRing);
    }

    // 4. Dual Compound Eye Domes + Sculpted Hexagonal Ommatidia Lattice
    const upVec = new THREE.Vector3(0, 1, 0);
    const nVec = new THREE.Vector3();
    const qAlign = new THREE.Quaternion();
    const hexFacetGeo = new THREE.CylinderGeometry(L.rHex * 0.88, L.rHex * 1.04, L.hexH, 6, 1);

    // Deterministic geodesic-style rings for rich hexagonal facet coverage across each ovoid dome
    const ringBands = [
        { elevDeg: -50, count: 6 },
        { elevDeg: -22, count: 9 },
        { elevDeg: 8, count: 10 },
        { elevDeg: 38, count: 8 },
        { elevDeg: 66, count: 4 }
    ];

    for (const sx of [-1, 1]) {
        const isLeft = sx > 0;
        const tag = isLeft ? 'l' : 'r';
        const eyeCx = sx * L.eyeOffsetX;
        const eyeCy = L.eyeCenterY;
        const eyeCz = 0.018 * S;
        const showCutawayHere = isLeft && hasCutaway;

        // Chitinous orbital rim collar seating eye onto cephalic bridge
        const collarGeo = new THREE.TorusGeometry(L.rEyeY * 0.78, 0.024 * S, 10, 24);
        const collar = makeMesh(`orbital_collar_${tag}`, collarGeo, matChitin);
        collar.rotation.y = Math.PI * 0.5;
        collar.position.set(eyeCx - sx * (L.rEyeX * 0.52), eyeCy, eyeCz);
        animGroup.add(collar);
        collarGeo.dispose();

        // Inner ovoid eye core
        const coreGeo = new THREE.SphereGeometry(1.0, 20, 16);
        coreGeo.scale(L.rEyeX * 0.96, L.rEyeY * 0.96, L.rEyeZ * 0.96);
        const eyeCoreMesh = markNamedPart(makeMesh(`compound_eye_core_${tag}`, coreGeo, matEyeCore));
        eyeCoreMesh.position.set(eyeCx, eyeCy, eyeCz);
        animGroup.add(eyeCoreMesh);

        // Sculpted 3D Hexagonal Ommatidia Facet Tiles oriented along ellipsoid normals
        let facetIdx = 0;
        for (let b = 0; b < ringBands.length; b++) {
            const band = ringBands[b];
            const el = (band.elevDeg * Math.PI) / 180;
            const cosEl = Math.cos(el);
            const sinEl = Math.sin(el);
            const phaseOffset = (b % 2) * (Math.PI / band.count);

            for (let k = 0; k < band.count; k++) {
                const az = (k / band.count) * Math.PI * 2 + phaseOffset;
                const ux = Math.sin(az) * cosEl;
                const uy = sinEl;
                const uz = Math.cos(az) * cosEl;

                // Skip facets deeply buried inside the cephalic bridge on the inner medial side
                if (sx * ux < -0.58) continue;

                // When cutaway is enabled on the +X (hero-facing) eye, open a clean front-outer anatomical window
                if (showCutawayHere && ux > 0.15 && uz > 0.18 && uy > -0.45 && uy < 0.58) {
                    continue;
                }

                const px = eyeCx + ux * L.rEyeX * 0.94;
                const py = eyeCy + uy * L.rEyeY * 0.94;
                const pz = eyeCz + uz * L.rEyeZ * 0.94;

                nVec.set(ux / L.rEyeX, uy / L.rEyeY, uz / L.rEyeZ).normalize();
                qAlign.setFromUnitVectors(upVec, nVec);

                const useAlt = (b + k) % 2 === 0;
                const facet = makeMesh(`ommatidium_${tag}_${facetIdx++}`, hexFacetGeo, useAlt ? matLensA : matLensB);
                facet.position.set(px, py, pz);
                facet.quaternion.copy(qAlign);
                animGroup.add(facet);
            }
        }

        // Polar crown facet cap
        const crownFacet = makeMesh(`ommatidium_${tag}_crown`, hexFacetGeo, matLensA);
        crownFacet.position.set(eyeCx, eyeCy + L.rEyeY * 0.94, eyeCz);
        animGroup.add(crownFacet);

        // 5. Anatomical Cutaway Interior (Crystalline Cones, Glowing Rhabdoms, Basement Membrane & Magnifying Loupe)
        if (showCutawayHere) {
            // Sculpted brass cutaway frame arc outlining the cross-section window
            const rimPts = [
                [eyeCx + L.rEyeX * 0.24, eyeCy + L.rEyeY * 0.62, eyeCz + L.rEyeZ * 0.68],
                [eyeCx + L.rEyeX * 0.78, eyeCy + L.rEyeY * 0.42, eyeCz + L.rEyeZ * 0.52],
                [eyeCx + L.rEyeX * 0.92, eyeCy - L.rEyeY * 0.05, eyeCz + L.rEyeZ * 0.44],
                [eyeCx + L.rEyeX * 0.68, eyeCy - L.rEyeY * 0.52, eyeCz + L.rEyeZ * 0.58],
                [eyeCx + L.rEyeX * 0.22, eyeCy - L.rEyeY * 0.48, eyeCz + L.rEyeZ * 0.80]
            ];
            const cutawayRim = markNamedPart(makeMesh('cutaway_section_rim', makeTaperedTube(rimPts, 0.011 * S, 16, 8, { capEnds: true }), matMetal));
            animGroup.add(cutawayRim);

            // Curved internal basement membrane arc
            const memPts = [
                [eyeCx + L.rEyeX * 0.16, eyeCy + L.rEyeY * 0.34, eyeCz + L.rEyeZ * 0.34],
                [eyeCx + L.rEyeX * 0.42, eyeCy + L.rEyeY * 0.06, eyeCz + L.rEyeZ * 0.26],
                [eyeCx + L.rEyeX * 0.28, eyeCy - L.rEyeY * 0.28, eyeCz + L.rEyeZ * 0.36]
            ];
            const membraneMesh = makeMesh('basement_membrane_arc', makeTaperedTube(memPts, 0.014 * S, 10, 8, { capEnds: true }), matNerve);
            animGroup.add(membraneMesh);

            // 6 Radial Ommatidium Columns (Corneal Glass Cap -> Crystalline Cone -> Glowing Rhabdom Rod)
            const coneGeo = new THREE.CylinderGeometry(0.022 * S, 0.012 * S, 0.048 * S, 6);
            const rhabdomGeo = new THREE.CylinderGeometry(0.009 * S, 0.007 * S, 0.068 * S, 6);
            const capGeo = new THREE.CylinderGeometry(0.026 * S, 0.024 * S, 0.014 * S, 6);
            const cutDirs = [
                [0.42, 0.34, 0.84],
                [0.68, 0.26, 0.68],
                [0.52, 0.04, 0.85],
                [0.78, -0.02, 0.62],
                [0.46, -0.26, 0.84],
                [0.68, -0.28, 0.67]
            ];
            for (let c = 0; c < cutDirs.length; c++) {
                const [dx, dy, dz] = cutDirs[c];
                nVec.set(dx, dy, dz).normalize();
                qAlign.setFromUnitVectors(upVec, nVec);

                const rBase = 0.088 * S;
                const rMid = 0.145 * S;
                const rTop = 0.184 * S;

                const rhab = makeMesh(`cutaway_rhabdom_${c + 1}`, rhabdomGeo, matGlow);
                rhab.position.set(eyeCx + nVec.x * rBase, eyeCy + nVec.y * rBase, eyeCz + nVec.z * rBase);
                rhab.quaternion.copy(qAlign);

                const cone = makeMesh(`cutaway_crystal_cone_${c + 1}`, coneGeo, matLensA);
                cone.position.set(eyeCx + nVec.x * rMid, eyeCy + nVec.y * rMid, eyeCz + nVec.z * rMid);
                cone.quaternion.copy(qAlign);

                const cap = makeMesh(`cutaway_corneal_cap_${c + 1}`, capGeo, matGlass);
                cap.position.set(eyeCx + nVec.x * rTop, eyeCy + nVec.y * rTop, eyeCz + nVec.z * rTop);
                cap.quaternion.copy(qAlign);

                animGroup.add(rhab, cone, cap);
            }
            coneGeo.dispose();
            rhabdomGeo.dispose();
            capGeo.dispose();

            // Braided Optic Nerve Fibers routing from cutaway eye into rear chiasm
            for (let n = 0; n < 2; n++) {
                const yOff = (n === 0 ? 0.032 : -0.032) * S;
                const nervePts = [
                    [eyeCx + 0.04 * S, eyeCy + yOff, eyeCz + 0.04 * S],
                    [eyeCx * 0.48, eyeCy + yOff * 0.6, -L.bridgeD * 0.42],
                    [0.02 * S, eyeCy - 0.015 * S, -L.bridgeD * 0.52]
                ];
                const nerveTube = makeMesh(`optic_nerve_fiber_${n + 1}`, makeTaperedTube(nervePts, [0.014 * S, 0.011 * S, 0.012 * S], 10, 6, { capEnds: true }), matNerve);
                animGroup.add(nerveTube);
            }

            // Laboratory Brass Magnifying Inspection Loupe framing the cutaway
            const loupePos = [eyeCx + L.rEyeX * 0.85, eyeCy - 0.02 * S, eyeCz + L.rEyeZ * 1.18];
            const loupeRingGeo = new THREE.TorusGeometry(L.rLoupe, 0.014 * S, 8, 22);
            const loupeRing = markNamedPart(makeMesh('inspection_loupe_ring', loupeRingGeo, matMetal));
            loupeRing.position.set(loupePos[0], loupePos[1], loupePos[2]);
            loupeRing.rotation.y = 0.52;
            animGroup.add(loupeRing);
            loupeRingGeo.dispose();

            const loupeGlassGeo = new THREE.CylinderGeometry(L.rLoupe * 0.94, L.rLoupe * 0.94, 0.010 * S, 18);
            const loupeGlass = makeMesh('inspection_loupe_lens', loupeGlassGeo, matGlass);
            loupeGlass.position.set(loupePos[0], loupePos[1], loupePos[2]);
            loupeGlass.rotation.set(Math.PI * 0.5, 0, -0.52);
            animGroup.add(loupeGlass);
            loupeGlassGeo.dispose();

            const loupeAnchorStage = [L.stageW * 0.36, stageTopY, L.stageD * 0.32];
            const loupeElbow = [loupePos[0] + 0.03 * S, stageTopY + 0.16 * S, loupePos[2] - 0.02 * S];
            makeStrutBetween('loupe_arm_lower', loupeAnchorStage, loupeElbow, [0.013 * S, 0.011 * S], matMetal, { embed: 0.014 * S, parent: animGroup });
            makeStrutBetween('loupe_arm_upper', loupeElbow, [loupePos[0], loupePos[1] - L.rLoupe, loupePos[2]], [0.011 * S, 0.010 * S], matMetal, { embed: 0.014 * S, parent: animGroup });
            const loupeJoint = makeMesh('loupe_arm_knuckle', new THREE.SphereGeometry(0.018 * S, 8, 6), matMetal);
            loupeJoint.position.set(loupeElbow[0], loupeElbow[1], loupeElbow[2]);
            animGroup.add(loupeJoint);
        }
    }
    hexFacetGeo.dispose();

    // 6. Central Optical Signal Core (`core_pivot`) Mounted Above Dorsal Ocelli Bridge
    const coreSpireTopY = L.eyeCenterY + L.bridgeH * 0.5 + 0.11 * S;
    makeStrutBetween('core_spire_pin', [0, L.eyeCenterY + L.bridgeH * 0.42, 0], [0, coreSpireTopY - 0.02 * S, 0], [0.010 * S, 0.007 * S], matMetal, { embed: 0.012 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreSpireTopY + 0.045 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.8 }
    }));
    const coreGem = makeMesh('optical_signal_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0))), matGlow, false);
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    // 7. Optional Orbiting Telemetry Calibration Ring (`ring_1_pivot`)
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.eyeCenterY, 0.015 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.012 * S, 8, 32);
        const orbitRing = makeMesh('calibration_orbit_ring', ringGeo, matMetal, false);
        orbitRing.rotation.set(Math.PI * 0.5 + 0.24, 0, 0.14);
        orbitRing.userData.allowFloat = true;
        ringPivot.add(orbitRing);
        ringGeo.dispose();

        const nodeGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const orb = makeMesh(`calibration_orbit_node_${i + 1}`, nodeGeo, i % 2 === 0 ? matGlow : matMetal, false);
            const pt = new THREE.Vector3(Math.cos(ang) * L.rRing, Math.sin(ang) * L.rRing, 0);
            pt.applyEuler(orbitRing.rotation);
            orb.position.copy(pt);
            orb.userData.allowFloat = true;
            ringPivot.add(orb);
        }
        nodeGeo.dispose();
    }

    // 8. Standard Showcase Socket & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.eyeCenterY + L.rEyeY + 0.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_compound_eyes_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
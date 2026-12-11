// Asset: compound_insect_eye | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Anatomical hexagonal ommatidia showcase with cutaway optical rods, optic nerve ganglion & lab plinth.

export const meta = {
    id: 'compound_insect_eye',
    name: 'Compound Insect Eye Anatomical Model',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'educational_cutaway', 'orbital_icon'],
    sceneTags: ['science', 'biology', 'entomology', 'insect', 'eye', 'anatomy', 'lab', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dragonfly_emerald', options: ['dragonfly_emerald', 'mantis_amber', 'morpho_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeCurvature: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        ommatidiaRings: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasCutaway: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Dragonfly Cutaway Lab', values: { colorway: 'dragonfly_emerald', accentColor: '', domeCurvature: 1.0, ommatidiaRings: 3, hasCutaway: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Intact Mantis', values: { colorway: 'mantis_amber', accentColor: '', domeCurvature: 0.85, ommatidiaRings: 2, hasCutaway: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Morpho High-Res', values: { colorway: 'morpho_cobalt', accentColor: '', domeCurvature: 1.15, ommatidiaRings: 4, hasCutaway: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Fluorescence Microscopy', values: { colorway: 'morpho_cobalt', accentColor: '#00E5FF', domeCurvature: 1.05, ommatidiaRings: 3, hasCutaway: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Intact Amber Specimen', values: { colorway: 'mantis_amber', accentColor: '#FF9E2C', domeCurvature: 1.1, ommatidiaRings: 4, hasCutaway: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dna_double_helix_stand', 'microscope_optical_lab', 'honeybee_anatomy_cutaway', 'neuron_synapse_model'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['dragonfly_emerald', 'mantis_amber', 'morpho_cobalt'], 'dragonfly_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeCurvature = clamp(options.domeCurvature, 0.85, 1.18, 1.0);
    const ommatidiaRings = clampInt(options.ommatidiaRings, 2, 4, 3);
    const hasCutaway = options.hasCutaway !== undefined ? Boolean(options.hasCutaway) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, domeCurvature, ommatidiaRings, hasCutaway, nightMode, scale: S });

    const PALETTES = {
        dragonfly_emerald: { chitin: '#1E5B4C', facet: '#2E9E76', pigment: '#183C34', nerve: '#D9A87E', metal: '#B8C4D0', brass: '#D4A24C', plinth: '#252B34', glow: '#00E5FF' },
        mantis_amber: { chitin: '#6E4B24', facet: '#D68B2C', pigment: '#4A2E14', nerve: '#E5B88E', metal: '#C2C8CE', brass: '#D9A54A', plinth: '#282522', glow: '#FF9E2C' },
        morpho_cobalt: { chitin: '#1D3566', facet: '#2F6FD6', pigment: '#142244', nerve: '#D4A28A', metal: '#B8C4D0', brass: '#D4A24C', plinth: '#202633', glow: '#38D6FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.dragonfly_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: 0.14 * S,
        plinthD: 0.62 * S,
        deckW: 0.66 * S,
        deckH: 0.028 * S,
        deckD: 0.50 * S,
        standH: 0.25 * S,
        rPillar: 0.052 * S,
        rCup: 0.34 * S,
        rDome: 0.315 * S,
        domeDepthZ: 0.26 * domeCurvature * S,
        cupBackZ: 0.18 * S,
        eyeCenterY: (0.14 + 0.028 + 0.25 + 0.34) * S,
        eyeCenterZ: 0.03 * S,
        rRing: 0.455 * S,
        rHex: (0.195 / (ommatidiaRings + 0.55)) * S,
        ommatidiaRings,
        hasCutaway
    });

    const matPlinth = makeMat('mat_eye_plinth', 'secondary_trim', { color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber' });
    const matMetal = makeMat('mat_eye_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_eye_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matChitin = makeMat('mat_eye_chitin', 'primary_surface', { color: pal.chitin, roughness: 0.42, metalness: 0.16, hdrClearcoat: 0.60, microKind: 'scales' });
    const matFacet = makeMat('mat_eye_facet', 'primary_surface', { color: pal.facet, roughness: 0.14, metalness: 0.22, hdrClearcoat: 0.90 });
    const matPigment = makeMat('mat_eye_pigment', 'secondary_trim', { color: pal.pigment, roughness: 0.70, metalness: 0.05, microKind: 'hide_wrinkle' });
    const matNerve = makeMat('mat_eye_nerve', 'organic_skin', { color: pal.nerve, roughness: 0.58, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matGlass = makeMat('mat_eye_crystal_cone', 'glass_clear', {
        color: '#BCEEFF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_eye_rhabdom_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36, nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dragonfly_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_eye_chitin) matByName.mat_eye_chitin.color.set(p.chitin);
        if (matByName.mat_eye_facet) matByName.mat_eye_facet.color.set(p.facet);
        if (matByName.mat_eye_pigment) matByName.mat_eye_pigment.color.set(p.pigment);
        if (matByName.mat_eye_nerve) matByName.mat_eye_nerve.color.set(p.nerve);
        if (matByName.mat_eye_plinth) matByName.mat_eye_plinth.color.set(p.plinth);
        if (matByName.mat_eye_rhabdom_glow) {
            matByName.mat_eye_rhabdom_glow.color.set(g);
            setDayEmissive(matByName.mat_eye_rhabdom_glow, g, 0.36);
            setNightEmissive(matByName.mat_eye_rhabdom_glow, g, 1.48);
        }
    });

    const plinth = markNamedPart(makeMesh('eye_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthDeck = markNamedPart(makeMesh('eye_plinth_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.014 * S, 2, roleProfile.smoothness), matMetal));
    plinthDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.006 * S, 0);
    animGroup.add(plinthDeck);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`eye_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            foot.position.set(sx * (L.plinthW * 0.41), 0.013 * S, sz * (L.plinthD * 0.39));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const rearBay = makeMesh('eye_plinth_rear_bay', makeRecessedPanel(0.32 * S, 0.078 * S, 0.034 * S, 0.018 * S, 0.018 * S, 0.005 * S, { upAxis: '-z' }), matMetal);
    mountOnBounds(rearBay, plinth, '-z', 0.010 * S, [0, 0, 0], animGroup);

    const plaqueBezel = markNamedPart(makeMesh('eye_plaque_bezel', makeRoundedBox(0.38 * S, 0.098 * S, 0.042 * S, 0.012 * S, 2, roleProfile.smoothness), matMetal));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_eye_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);

        const cx = 68;
        const cy = h * 0.5;
        const r = 34;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI / 6;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = '#F2F7FB';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('COMPOUND EYE', 124, 68, w - 148);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText(`OMMATIDIA · ${ommatidiaRings * 6 + 1}x HEX`, 124, 114, w - 148);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('eye_plaque_face', plaqueBezel, matPlaque, [0.33 * S, 0.072 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const standBaseY = L.plinthH + L.deckH - 0.012 * S;
    const pillarGeo = makeLatheProfile([
        [0, 0],
        [L.rPillar * 2.15, 0],
        [L.rPillar * 2.10, 0.032 * S],
        [L.rPillar * 1.35, 0.055 * S],
        [L.rPillar * 0.92, L.standH * 0.45],
        [L.rPillar * 1.05, L.standH * 0.86],
        [L.rPillar * 1.48, L.standH],
        [0, L.standH]
    ], 18);
    const standPillar = markNamedPart(makeMesh('eye_stand_pillar', pillarGeo, matMetal));
    standPillar.position.set(0, standBaseY, 0);
    animGroup.add(standPillar);

    const cradleY = standBaseY + L.standH - 0.012 * S;
    const yokePts = [];
    for (let i = 0; i <= 12; i++) {
        const u = i / 12;
        const ang = -Math.PI * 0.56 + u * Math.PI * 1.12;
        yokePts.push([
            Math.sin(ang) * (L.rCup + 0.042 * S),
            L.eyeCenterY - Math.cos(ang) * (L.rCup + 0.038 * S),
            L.eyeCenterZ - 0.04 * S
        ]);
    }
    const yokeGeo = makeTaperedTube(yokePts, 0.024 * S, 24, 10, { profile: 'strap', aspect: 1.65, widthHint: [0, 0, 1] });
    const cradleYoke = markNamedPart(makeMesh('eye_cradle_yoke', yokeGeo, matMetal));
    animGroup.add(cradleYoke);

    const yokeBridge = makeStrutBetween('eye_yoke_bridge', [0, cradleY - 0.01 * S, 0], [0, L.eyeCenterY - L.rCup - 0.03 * S, L.eyeCenterZ - 0.04 * S], 0.036 * S, matBrass, { embed: 0.018 * S, parent: animGroup });
    void yokeBridge;

    const clampGeo = makeLatheProfile([
        [0, -0.042 * S], [0.022 * S, -0.042 * S], [0.022 * S, 0.018 * S],
        [0.040 * S, 0.022 * S], [0.040 * S, 0.048 * S], [0.032 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const clamp = markNamedPart(makeMesh(`eye_clamp_knob_${sx > 0 ? 'l' : 'r'}`, clampGeo, matBrass));
        clamp.position.set(sx * (L.rCup + 0.036 * S), L.eyeCenterY, L.eyeCenterZ - 0.04 * S);
        clamp.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(clamp);
    }
    clampGeo.dispose();

    const eyeGroup = markNamedPart(mountPivotAtLocal('eye_specimen_pivot', animGroup, [0, L.eyeCenterY, L.eyeCenterZ], {
        role: 'specimen_tilt', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-35, 35] }
    }));

    const cupProfile = [
        [0, -L.cupBackZ],
        [L.rCup * 0.42, -L.cupBackZ * 0.96],
        [L.rCup * 0.78, -L.cupBackZ * 0.72],
        [L.rCup * 0.98, -L.cupBackZ * 0.25],
        [L.rCup * 1.04, 0.015 * S],
        [L.rCup * 0.96, 0.048 * S],
        [L.rCup * 0.86, 0.025 * S],
        [0, 0.01 * S]
    ];
    const cupGeo = makeLatheProfile(cupProfile, 24);
    const chitinCup = markNamedPart(makeMesh('eye_chitin_cup', cupGeo, matChitin));
    chitinCup.rotation.x = Math.PI * 0.5;
    eyeGroup.add(chitinCup);

    const rimGeo = new THREE.TorusGeometry(L.rCup * 0.985, 0.024 * S, 10, 28);
    const scleraRim = markNamedPart(makeMesh('eye_sclera_rim', rimGeo, matBrass));
    scleraRim.position.set(0, 0, 0.022 * S);
    eyeGroup.add(scleraRim);
    rimGeo.dispose();

    const domePairs = [[0, -0.02 * S], [L.rDome * 0.96, -0.02 * S]];
    for (let i = 0; i <= 10; i++) {
        const u = i / 10;
        const phi = u * Math.PI * 0.5;
        const rad = Math.cos(phi) * L.rDome;
        const zFwd = Math.sin(phi) * L.domeDepthZ;
        domePairs.push([rad, zFwd]);
    }
    domePairs.push([0, L.domeDepthZ]);
    const corneaGeo = makeLatheProfile(domePairs, 24);
    const corneaDome = markNamedPart(makeMesh('eye_cornea_substrate', corneaGeo, matPigment));
    corneaDome.rotation.x = Math.PI * 0.5;
    eyeGroup.add(corneaDome);

    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        hexPts.push([Math.cos(a) * L.rHex, Math.sin(a) * L.rHex]);
    }
    const hexFacetGeo = makeBeveledExtrude(hexPts, 0.036 * S, 0.008 * S, { axis: 'z', bevelSegments: 2, cornerRadius: L.rHex * 0.12 });

    const facetNodes = [];
    const maxAngle = 1.24;
    for (let ring = 0; ring <= ommatidiaRings; ring++) {
        const count = ring === 0 ? 1 : ring * 6;
        const polar = (ring / (ommatidiaRings + 0.35)) * maxAngle;
        for (let i = 0; i < count; i++) {
            const az = ring === 0 ? 0 : (i / count) * Math.PI * 2 + (ring % 2 === 0 ? 0 : Math.PI / count);
            const nx = Math.sin(polar) * Math.cos(az);
            const ny = Math.sin(polar) * Math.sin(az);
            const nz = Math.cos(polar);

            if (hasCutaway && nx > 0.08 && ny > 0.04) continue;

            const px = nx * L.rDome * 0.965;
            const py = ny * L.rDome * 0.965;
            const pz = nz * L.domeDepthZ * 0.965;
            const facet = makeMesh(`eye_ommatidium_${ring}_${i}`, hexFacetGeo, matFacet);
            facet.position.set(px, py, pz);
            facet.lookAt(px + nx, py + ny, pz + nz * (L.rDome / Math.max(0.05, L.domeDepthZ)));
            eyeGroup.add(facet);
            facetNodes.push(facet);
        }
    }
    hexFacetGeo.dispose();

    const setaGeo = new THREE.ConeGeometry(0.005 * S, 0.048 * S, 5);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + 0.35;
        const sx = Math.cos(a);
        const sy = Math.sin(a);
        if (hasCutaway && sx > 0.1 && sy > 0.05) continue;
        const seta = makeMesh(`eye_seta_bristle_${i}`, setaGeo, matChitin);
        seta.position.set(sx * L.rDome * 0.96, sy * L.rDome * 0.96, 0.055 * S);
        seta.rotation.set(0.35 * sy, -0.35 * sx, a - Math.PI * 0.5);
        eyeGroup.add(seta);
    }
    setaGeo.dispose();

    if (hasCutaway) {
        const wallH = markNamedPart(makeMesh('eye_cutaway_shelf_h', makeRoundedBox(L.rDome * 0.86, 0.018 * S, L.domeDepthZ * 0.84, 0.005 * S, 2, 2.4), matBrass));
        wallH.position.set(L.rDome * 0.44, 0.018 * S, L.domeDepthZ * 0.42);
        const wallV = markNamedPart(makeMesh('eye_cutaway_shelf_v', makeRoundedBox(0.018 * S, L.rDome * 0.86, L.domeDepthZ * 0.84, 0.005 * S, 2, 2.4), matBrass));
        wallV.position.set(0.018 * S, L.rDome * 0.44, L.domeDepthZ * 0.42);
        eyeGroup.add(wallH, wallV);

        const coneGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0.004 * S], [0.012 * S, 0.058 * S], [0, 0.064 * S]
        ], 8);
        const rodGeo = new THREE.CylinderGeometry(0.009 * S, 0.007 * S, 0.125 * S, 8);
        const sleeveGeo = new THREE.CylinderGeometry(0.016 * S, 0.013 * S, 0.036 * S, 8);

        const unitSpecs = [
            [0.34, 0.36], [0.62, 0.32], [0.32, 0.64], [0.58, 0.58], [0.76, 0.46]
        ];
        for (const [idx, [ux, uy]] of unitSpecs.entries()) {
            const rLen = Math.hypot(ux, uy);
            const uz = Math.sqrt(Math.max(0.08, 1.0 - Math.min(0.88, rLen * rLen)));
            const dir = new THREE.Vector3(ux, uy, uz).normalize();
            const unitGrp = new THREE.Group();
            unitGrp.name = `eye_cutaway_unit_${idx}`;
            const basePos = new THREE.Vector3(dir.x * L.rDome * 0.32, dir.y * L.rDome * 0.32, dir.z * L.domeDepthZ * 0.32);
            unitGrp.position.copy(basePos);
            unitGrp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

            const rod = makeMesh(`eye_rhabdom_rod_${idx}`, rodGeo, matGlow, false);
            rod.position.set(0, 0.068 * S, 0);
            const sleeve = makeMesh(`eye_pigment_collar_${idx}`, sleeveGeo, matPigment);
            sleeve.position.set(0, 0.112 * S, 0);
            const cone = makeMesh(`eye_crystal_cone_${idx}`, coneGeo, matGlass, false);
            cone.position.set(0, 0.126 * S, 0);
            unitGrp.add(rod, sleeve, cone);
            eyeGroup.add(unitGrp);
        }
        coneGeo.dispose();
        rodGeo.dispose();
        sleeveGeo.dispose();
    }

    const ganglionGeo = makeLatheProfile([
        [0, -0.075 * S], [0.068 * S, -0.060 * S], [0.095 * S, -0.015 * S], [0.082 * S, 0.040 * S], [0, 0.055 * S]
    ], 16);
    const opticGanglion = markNamedPart(makeMesh('eye_optic_ganglion', ganglionGeo, matNerve));
    opticGanglion.rotation.x = Math.PI * 0.5;
    opticGanglion.position.set(0, -0.01 * S, -L.cupBackZ - 0.015 * S);
    eyeGroup.add(opticGanglion);

    const nervePts = [
        [0, -0.01 * S, -L.cupBackZ - 0.02 * S],
        [0, -0.05 * S, -L.cupBackZ - 0.11 * S],
        [0, -0.17 * S, -L.cupBackZ - 0.15 * S],
        [0, -0.32 * S, -L.cupBackZ - 0.09 * S],
        [0, -L.rCup - 0.16 * S, -0.03 * S]
    ];
    const nerveBundle = markNamedPart(makeMesh('eye_optic_nerve_bundle', makeTaperedTube(nervePts, [0.048 * S, 0.038 * S, 0.032 * S, 0.028 * S, 0.026 * S], 18, 10), matNerve));
    eyeGroup.add(nerveBundle);

    for (const [idx, [bx, by]] of [[-0.14, 0.08], [0.14, 0.08], [0, -0.15]].entries()) {
        makeStrutBetween(
            `eye_nerve_branch_${idx}`,
            [bx * S, by * S, -L.cupBackZ * 0.62],
            [bx * 0.25 * S, by * 0.25 * S, -L.cupBackZ - 0.03 * S],
            [0.016 * S, 0.012 * S], matNerve, { embed: 0.016 * S, parent: eyeGroup }
        );
    }

    const corePos = hasCutaway
        ? [L.rDome * 0.28, L.eyeCenterY + L.rDome * 0.28, L.eyeCenterZ + L.domeDepthZ * 0.88]
        : [0, L.eyeCenterY, L.eyeCenterZ + L.domeDepthZ + 0.075 * S];
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, corePos, {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.9 }
    }));
    const coreGem = makeMesh('eye_focal_photoreceptor_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0))), matGlow, false);
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.eyeCenterY, L.eyeCenterZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 11, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringTilt = makeOffsetGroup(ringPivot, 'ring_1_tilt_offset', { rot: [0.32, 0, -0.22] });
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.012 * S, 8, 32);
    const fovRing = markNamedPart(makeMesh('eye_fov_calibration_ring', ringGeo, matBrass));
    fovRing.userData.allowFloat = true;
    ringTilt.add(fovRing);
    ringGeo.dispose();

    const tickGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.044 * S, 0.005 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const tick = makeMesh(`eye_fov_tick_${i}`, tickGeo, matGlow, false);
        tick.position.set(Math.cos(a) * L.rRing, Math.sin(a) * L.rRing, 0);
        tick.rotation.z = a;
        tick.userData.allowFloat = true;
        ringTilt.add(tick);
    }
    tickGeo.dispose();

    addSocket('label_anchor', animGroup, [0, L.eyeCenterY + L.rCup + 0.16 * S, L.eyeCenterZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_compound_eye_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
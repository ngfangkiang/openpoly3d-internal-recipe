// Asset: amoeba_cell | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Amoeba Proteus educational biology showcase with translucent ectoplasm, pseudopodia, organelles, and lab specimen plinth.

export const meta = {
    id: 'amoeba_cell',
    name: 'Amoeba Proteus Cell Model',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'science_specimen', 'orbital_icon'],
    sceneTags: ['science', 'biology', 'amoeba', 'cell', 'microbiology', 'lab', 'education', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bio_teal', options: ['bio_teal', 'stain_violet', 'amber_slide'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pseudopodSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        organelleCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bio Teal Specimen', values: { colorway: 'bio_teal', accentColor: '', pseudopodSpread: 1.0, organelleCount: 6, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Slide Prep', values: { colorway: 'amber_slide', accentColor: '', pseudopodSpread: 0.8, organelleCount: 4, hasPedestal: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Violet Culture', values: { colorway: 'stain_violet', accentColor: '', pseudopodSpread: 1.25, organelleCount: 8, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Fluorescence Darkfield', values: { colorway: 'bio_teal', accentColor: '#00E5FF', pseudopodSpread: 1.05, organelleCount: 6, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Free-Floating Cell', values: { colorway: 'stain_violet', accentColor: '#FF3B6B', pseudopodSpread: 1.15, organelleCount: 6, hasPedestal: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['paramecium_cell', 'plant_cell_cutaway', 'animal_cell_model', 'bacteriophage_virus'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeImplicitBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bio_teal', 'stain_violet', 'amber_slide'], 'bio_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pseudopodSpread = clamp(options.pseudopodSpread, 0.8, 1.25, 1.0);
    const organelleCount = clampInt(options.organelleCount, 4, 8, 6);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pseudopodSpread, organelleCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        bio_teal: {
            membrane: '#8FE8E0', endoplasm: '#3BA89C', nucleus: '#5E43A8',
            organelle: '#E87A4A', food: '#D9A441', plinth: '#232A34',
            enamel: '#E6EEF2', metal: '#B8C4D0', glow: '#00E5FF'
        },
        stain_violet: {
            membrane: '#C9B2F2', endoplasm: '#7A54B8', nucleus: '#35206E',
            organelle: '#E55B88', food: '#49B89C', plinth: '#262230',
            enamel: '#EFEBF5', metal: '#C2C8D6', glow: '#FF3B6B'
        },
        amber_slide: {
            membrane: '#F2D9A0', endoplasm: '#B88446', nucleus: '#7A3E24',
            organelle: '#468F68', food: '#D45A4A', plinth: '#2A2520',
            enamel: '#F4EFE4', metal: '#D4A24C', glow: '#FF9E2C'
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
        spread: pseudopodSpread,
        plinthW: 0.84 * S,
        plinthH: 0.13 * S,
        plinthD: 0.62 * S,
        deckH: 0.032 * S,
        stemH: 0.24 * S,
        cellCenterY: hasPedestal ? 0.56 * S : 0.0,
        rBody: 0.27 * S,
        rNucleus: 0.115 * S,
        rVacuole: 0.064 * S,
        rOrbit: 0.58 * S,
        rStemBase: 0.105 * S,
        rStemTop: 0.078 * S,
        pairCount: Math.max(2, Math.floor(organelleCount / 2))
    });

    const matPlinth = makeMat('mat_amoeba_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matEnamel = makeMat('mat_amoeba_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.38, metalness: 0.05, hdrClearcoat: 0.45
    });
    const matMetal = makeMat('mat_amoeba_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matEndoplasm = makeMat('mat_amoeba_endoplasm', 'organic_skin', {
        color: pal.endoplasm, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matNucleus = makeMat('mat_amoeba_nucleus', 'primary_surface', {
        color: pal.nucleus, roughness: 0.32, metalness: 0.06, hdrClearcoat: 0.55
    });
    const matOrganelle = makeMat('mat_amoeba_organelle', 'cloth_accent', {
        color: pal.organelle, roughness: 0.42, metalness: 0.04
    });
    const matFood = makeMat('mat_amoeba_food', 'secondary_trim', {
        color: pal.food, roughness: 0.46, metalness: 0.03
    });
    const matMembrane = makeMat('mat_amoeba_membrane', 'glass_clear', {
        color: pal.membrane, roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false,
        renderOrder: 20, transparentLayer: 'outer'
    });
    const matGlow = makeMat('mat_amoeba_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bio_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_amoeba_plinth) matByName.mat_amoeba_plinth.color.set(p.plinth);
        if (matByName.mat_amoeba_enamel) matByName.mat_amoeba_enamel.color.set(p.enamel);
        if (matByName.mat_amoeba_metal) matByName.mat_amoeba_metal.color.set(p.metal);
        if (matByName.mat_amoeba_endoplasm) matByName.mat_amoeba_endoplasm.color.set(p.endoplasm);
        if (matByName.mat_amoeba_nucleus) matByName.mat_amoeba_nucleus.color.set(p.nucleus);
        if (matByName.mat_amoeba_organelle) matByName.mat_amoeba_organelle.color.set(p.organelle);
        if (matByName.mat_amoeba_food) matByName.mat_amoeba_food.color.set(p.food);
        if (matByName.mat_amoeba_membrane) matByName.mat_amoeba_membrane.color.set(p.membrane);
        if (matByName.mat_amoeba_glow) {
            matByName.mat_amoeba_glow.color.set(g);
            setDayEmissive(matByName.mat_amoeba_glow, g, 0.32);
            setNightEmissive(matByName.mat_amoeba_glow, g, 1.55);
        }
        if (matByName.mat_amoeba_plaque_decal) {
            setDayEmissive(matByName.mat_amoeba_plaque_decal, g, 0.25);
            setNightEmissive(matByName.mat_amoeba_plaque_decal, g, 1.25);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'amoeba_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5 + 0.016 * S, 0);
        animGroup.add(plinth);

        const deck = markNamedPart(makeMesh(
            'amoeba_plinth_deck',
            makeRoundedBox(L.plinthW - 0.055 * S, L.deckH, L.plinthD - 0.055 * S, 0.014 * S, 2, roleProfile.smoothness),
            matEnamel
        ));
        deck.position.set(0, L.plinthH + 0.016 * S + L.deckH * 0.5 - 0.004 * S, 0);
        animGroup.add(deck);

        const footGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`amoeba_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const rearVent = makeMesh(
            'amoeba_plinth_rear_vent',
            makeRecessedPanel(0.42 * S, 0.072 * S, 0.028 * S, 0.016 * S, 0.016 * S, 0.005 * S),
            matMetal
        );
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.plinthH * 0.5 + 0.016 * S, -L.plinthD * 0.5 - 0.004 * S);
        animGroup.add(rearVent);

        const plaqueHousing = markNamedPart(makeMesh(
            'amoeba_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.092 * S, 0.038 * S, 0.011 * S, 2, roleProfile.smoothness),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_amoeba_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F1620';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 38px sans-serif';
            ctx2d.fillText('AMOEBA PROTEUS', 34, 68, w - 68);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText('300 um  |  PROTOZOA LAB', 34, 114, w - 68);
            ctx2d.fillRect(34, 130, 140, 8);
            ctx2d.fillStyle = '#6E859E';
            ctx2d.fillRect(190, 130, 260, 8);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('amoeba_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stemY0 = L.plinthH + L.deckH + 0.004 * S;
        const stemTopY = L.cellCenterY - 0.04 * S;
        const stemLen = Math.max(0.18 * S, stemTopY - stemY0);
        const stemGeo = makeLatheProfile([
            [0, 0],
            [L.rStemBase, 0],
            [L.rStemBase * 0.96, stemLen * 0.12],
            [L.rStemBase * 0.56, stemLen * 0.28],
            [L.rStemTop * 0.62, stemLen * 0.72],
            [L.rStemTop * 1.12, stemLen * 0.90],
            [L.rStemTop * 1.15, stemLen],
            [0, stemLen]
        ], lodSeg(20, 12));
        const stemMesh = markNamedPart(makeMesh('amoeba_pedestal_stem', stemGeo, matMetal));
        stemMesh.position.set(0, stemY0, 0);
        animGroup.add(stemMesh);

        const collarGeo = makeRoundedBox(0.24 * S, 0.026 * S, 0.24 * S, 0.010 * S, 2, roleProfile.smoothness);
        const stemCollar = makeMesh('amoeba_pedestal_collar', collarGeo, matEnamel);
        stemCollar.position.set(0, stemY0 + 0.012 * S, 0);
        animGroup.add(stemCollar);

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.cellCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.014 * S, 8, lodSeg(32, 18));
        const ringMesh = makeMesh('amoeba_orbit_ring', ringGeo, matMetal);
        ringMesh.rotation.set(Math.PI * 0.44, 0, 0.16);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const tickGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.4);
        const pipGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) / 2;
            const tx = Math.cos(ang) * L.rOrbit;
            const tz = Math.sin(ang) * L.rOrbit;
            const tick = makeMesh(`amoeba_orbit_tick_${i + 1}`, tickGeo, matMetal);
            tick.position.set(tx, 0, tz);
            tick.rotation.y = -ang;
            tick.userData.allowFloat = true;
            ringMesh.add(tick);
            const pip = makeMesh(`amoeba_orbit_pip_${i + 1}`, pipGeo, matGlow, false);
            pip.position.set(tx * 0.96, 0.014 * S, tz * 0.96);
            pip.userData.allowFloat = true;
            ringMesh.add(pip);
        }
        tickGeo.dispose();
        pipGeo.dispose();
    }

    const pseudopodTips = [
        [0.36 * L.spread * S, 0.04 * S, 0.18 * L.spread * S],
        [-0.38 * L.spread * S, -0.02 * S, 0.22 * L.spread * S],
        [0.24 * L.spread * S, -0.04 * S, -0.34 * L.spread * S],
        [-0.28 * L.spread * S, 0.06 * S, -0.28 * L.spread * S],
        [0.04 * L.spread * S, 0.10 * S, 0.36 * L.spread * S]
    ];

    const endoPrimitives = [
        { pos: [0, -0.035 * S, 0], rx: 0.22 * S, ry: 0.125 * S, rz: 0.21 * S },
        { pos: [0.16 * L.spread * S, -0.02 * S, 0.09 * L.spread * S], rx: 0.11 * S, ry: 0.08 * S, rz: 0.10 * S },
        { pos: [-0.17 * L.spread * S, -0.03 * S, 0.10 * L.spread * S], rx: 0.11 * S, ry: 0.075 * S, rz: 0.10 * S },
        { pos: [0.10 * L.spread * S, -0.03 * S, -0.16 * L.spread * S], rx: 0.10 * S, ry: 0.075 * S, rz: 0.11 * S },
        { pos: [-0.12 * L.spread * S, -0.01 * S, -0.14 * L.spread * S], rx: 0.10 * S, ry: 0.08 * S, rz: 0.10 * S },
        { pos: [0.02 * S, 0.01 * S, 0.16 * L.spread * S], rx: 0.095 * S, ry: 0.075 * S, rz: 0.11 * S }
    ];
    const endoGeo = makeImplicitBlob(endoPrimitives, {
        resolution: lodSeg(18, 12), blend: 0.075 * S, noiseAmp: 0.008 * S, noiseFreq: 6.5, seed: 101
    });
    const endoMesh = markNamedPart(makeMesh('amoeba_endoplasm_matrix', endoGeo, matEndoplasm));
    endoMesh.position.set(0, L.cellCenterY, 0);
    animGroup.add(endoMesh);

    const ectoPrimitives = [
        { pos: [0, 0.0, 0], rx: L.rBody * 1.06, ry: 0.20 * S, rz: L.rBody * 1.02 },
        { pos: pseudopodTips[0], rx: 0.125 * S, ry: 0.095 * S, rz: 0.115 * S },
        { pos: [pseudopodTips[0][0] * 0.55, 0.02 * S, pseudopodTips[0][2] * 0.55], rx: 0.14 * S, ry: 0.12 * S, rz: 0.13 * S },
        { pos: pseudopodTips[1], rx: 0.12 * S, ry: 0.09 * S, rz: 0.12 * S },
        { pos: [pseudopodTips[1][0] * 0.55, -0.01 * S, pseudopodTips[1][2] * 0.55], rx: 0.135 * S, ry: 0.115 * S, rz: 0.13 * S },
        { pos: pseudopodTips[2], rx: 0.125 * S, ry: 0.095 * S, rz: 0.12 * S },
        { pos: [pseudopodTips[2][0] * 0.55, -0.02 * S, pseudopodTips[2][2] * 0.55], rx: 0.135 * S, ry: 0.115 * S, rz: 0.135 * S },
        { pos: pseudopodTips[3], rx: 0.115 * S, ry: 0.095 * S, rz: 0.115 * S },
        { pos: pseudopodTips[4], rx: 0.115 * S, ry: 0.095 * S, rz: 0.125 * S }
    ];
    const ectoGeo = makeImplicitBlob(ectoPrimitives, {
        resolution: lodSeg(24, 16), blend: 0.105 * S, noiseAmp: 0.010 * S, noiseFreq: 5.0, seed: 202
    });
    const ectoMesh = markNamedPart(makeMesh('amoeba_ectoplasm_membrane', ectoGeo, matMembrane, false));
    ectoMesh.position.set(0, L.cellCenterY, 0);
    animGroup.add(ectoMesh);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.02 * S, L.cellCenterY + 0.055 * S, 0.01 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.65 }
    }));

    const nucleusGeo = makeSmoothBlob(L.rNucleus, {
        wSeg: lodSeg(18, 12), hSeg: lodSeg(14, 10), amp: 0.05, freq: 3.2,
        scaleX: 1.08, scaleY: 0.88, scaleZ: 1.0, seed: 303
    });
    const nucleusMesh = markNamedPart(makeMesh('amoeba_nucleus_envelope', nucleusGeo, matNucleus));
    corePivot.add(nucleusMesh);

    const nucleolusMesh = markNamedPart(makeMesh(
        'amoeba_nucleolus_core',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rNucleus * 0.44, 1))),
        matGlow,
        false
    ));
    nucleolusMesh.position.set(0.022 * S, 0.048 * S, 0.052 * S);
    corePivot.add(nucleolusMesh);

    const poreGeo = new THREE.TorusGeometry(0.015 * S, 0.005 * S, 6, 10);
    const poreCoords = [
        [0.095 * S, 0.045 * S, 0.035 * S],
        [-0.088 * S, 0.050 * S, 0.045 * S],
        [0.040 * S, 0.078 * S, -0.052 * S],
        [-0.065 * S, 0.042 * S, -0.075 * S],
        [0.085 * S, -0.020 * S, -0.068 * S],
        [-0.095 * S, -0.015 * S, 0.015 * S]
    ];
    for (let i = 0; i < poreCoords.length; i++) {
        const pore = makeMesh(`amoeba_nuclear_pore_${i + 1}`, poreGeo, matEnamel);
        pore.position.set(poreCoords[i][0], poreCoords[i][1], poreCoords[i][2]);
        pore.lookAt(poreCoords[i][0] * 2, poreCoords[i][1] * 2, poreCoords[i][2] * 2);
        corePivot.add(pore);
    }
    poreGeo.dispose();

    const cvPos = [-0.155 * S, L.cellCenterY + 0.042 * S, -0.065 * S];
    const cvMesh = markNamedPart(makeMesh(
        'amoeba_contractile_vacuole',
        makeSmoothBlob(L.rVacuole, { wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.06, freq: 4.0, seed: 404 }),
        matGlow,
        false
    ));
    cvMesh.position.set(cvPos[0], cvPos[1], cvPos[2]);
    animGroup.add(cvMesh);

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.3;
        const elev = (i % 2 === 0 ? 0.018 : -0.024) * S;
        const tipPt = [
            cvPos[0] + Math.cos(ang) * 0.115 * S,
            cvPos[1] + elev,
            cvPos[2] + Math.sin(ang) * 0.115 * S
        ];
        makeStrutBetween(`amoeba_cv_canal_${i + 1}`, cvPos, tipPt, [0.018 * S, 0.006 * S], matEnamel, {
            embed: 0.012 * S, radialSeg: 7, parent: animGroup
        });
    }

    const erPoints1 = [
        [-0.07 * S, L.cellCenterY + 0.025 * S, -0.115 * S],
        [0.01 * S, L.cellCenterY + 0.055 * S, -0.155 * S],
        [0.10 * S, L.cellCenterY + 0.032 * S, -0.130 * S],
        [0.15 * S, L.cellCenterY + 0.012 * S, -0.055 * S]
    ];
    const erMesh1 = markNamedPart(makeMesh(
        'amoeba_er_ribbon_1',
        makeTaperedTube(erPoints1, [0.014 * S, 0.020 * S, 0.018 * S, 0.013 * S], lodSeg(16, 10), 8, {
            profile: 'ribbon', aspect: 1.9, capEnds: true
        }),
        matOrganelle
    ));
    const erPoints2 = [
        [-0.05 * S, L.cellCenterY + 0.010 * S, -0.145 * S],
        [0.03 * S, L.cellCenterY + 0.038 * S, -0.190 * S],
        [0.13 * S, L.cellCenterY + 0.018 * S, -0.160 * S]
    ];
    const erMesh2 = makeMesh(
        'amoeba_er_ribbon_2',
        makeTaperedTube(erPoints2, [0.012 * S, 0.017 * S, 0.012 * S], lodSeg(14, 10), 8, {
            profile: 'ribbon', aspect: 1.8, capEnds: true
        }),
        matOrganelle
    );
    animGroup.add(erMesh1, erMesh2);

    for (let g = 0; g < 3; g++) {
        const gOff = g * 0.026 * S;
        const golgiPts = [
            [0.135 * S + gOff * 0.4, L.cellCenterY + 0.018 * S + g * 0.008 * S, 0.055 * S + gOff],
            [0.175 * S + gOff * 0.5, L.cellCenterY + 0.036 * S + g * 0.006 * S, 0.015 * S + gOff * 0.6],
            [0.145 * S + gOff * 0.4, L.cellCenterY + 0.014 * S + g * 0.004 * S, -0.045 * S + gOff * 0.3]
        ];
        const golgiMesh = makeMesh(
            `amoeba_golgi_cisterna_${g + 1}`,
            makeTaperedTube(golgiPts, [0.009 * S, 0.014 * S, 0.009 * S], lodSeg(12, 8), 7, {
                profile: 'ribbon', aspect: 1.65, capEnds: true
            }),
            matFood
        );
        animGroup.add(golgiMesh);
    }

    const foodSlots = [
        [0.21 * L.spread * S, L.cellCenterY + 0.020 * S, 0.11 * L.spread * S],
        [-0.22 * L.spread * S, L.cellCenterY + 0.010 * S, 0.13 * L.spread * S],
        [0.14 * L.spread * S, L.cellCenterY - 0.008 * S, -0.22 * L.spread * S],
        [-0.04 * L.spread * S, L.cellCenterY + 0.048 * S, 0.21 * L.spread * S]
    ];
    const algaeGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (let i = 0; i < L.pairCount; i++) {
        const fp = foodSlots[i];
        const fvMesh = makeMesh(
            `amoeba_food_vacuole_${i + 1}`,
            makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.5, seed: 500 + i }),
            matFood
        );
        fvMesh.position.set(fp[0], fp[1], fp[2]);
        animGroup.add(fvMesh);

        const algae = makeMesh(`amoeba_food_granule_${i + 1}`, algaeGeo, matNucleus);
        algae.position.set(fp[0] + 0.014 * S, fp[1] + 0.022 * S, fp[2] + 0.014 * S);
        animGroup.add(algae);

        makeStrutBetween(`amoeba_food_tether_${i + 1}`, [0, L.cellCenterY - 0.02 * S, 0], fp, [0.009 * S, 0.007 * S], matEndoplasm, {
            embed: 0.015 * S, radialSeg: 6, parent: animGroup
        });
    }
    algaeGeo.dispose();

    const mitoSlots = [
        { pos: [-0.09 * S, L.cellCenterY + 0.030 * S, 0.14 * S], rotY: 0.65 },
        { pos: [0.16 * S, L.cellCenterY + 0.024 * S, -0.10 * S], rotY: -0.92 },
        { pos: [-0.19 * S, L.cellCenterY + 0.026 * S, -0.15 * S], rotY: 1.45 },
        { pos: [0.08 * S, L.cellCenterY + 0.042 * S, 0.17 * S], rotY: -0.35 }
    ];
    for (let i = 0; i < L.pairCount; i++) {
        const ms = mitoSlots[i];
        const mitoPts = [
            [-0.042 * S, 0, -0.008 * S],
            [0, 0.010 * S, 0.008 * S],
            [0.042 * S, 0, -0.008 * S]
        ];
        const mitoMesh = makeMesh(
            `amoeba_mitochondria_${i + 1}`,
            makeTaperedTube(mitoPts, [0.016 * S, 0.022 * S, 0.016 * S], 10, 8, { capEnds: true }),
            matOrganelle
        );
        mitoMesh.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
        mitoMesh.rotation.set(0.18, ms.rotY, 0.12);
        animGroup.add(mitoMesh);
    }

    for (let i = 0; i < pseudopodTips.length; i++) {
        const tip = pseudopodTips[i];
        const endPt = [tip[0] * 0.82, L.cellCenterY + tip[1] * 0.80, tip[2] * 0.82];
        makeStrutBetween(`amoeba_actin_filament_${i + 1}`, [0, L.cellCenterY - 0.02 * S, 0], endPt, [0.011 * S, 0.006 * S], matEnamel, {
            embed: 0.015 * S, radialSeg: 6, parent: animGroup
        });
    }

    addSocket('label_anchor', animGroup, [0, L.cellCenterY + 0.34 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_amoeba_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
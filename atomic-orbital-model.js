// Asset: atomic_orbital_model | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase
// Scientific magnetic-levitation atomic orbital showcase with clustered nucleons, tilted orbital tracks, and 512px telemetry plaque.

export const meta = {
    id: 'atomic_orbital_model',
    name: 'Atomic Orbital Model',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_model', 'science_edu'],
    sceneTags: ['science', 'atom', 'orbital', 'physics', 'education', 'lab', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lab_cobalt', options: ['lab_cobalt', 'brass_orrery', 'quantum_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        orbitCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nucleusRadius: { type: 'number', group: 'proportion', default: 0.15, min: 0.12, max: 0.20, step: 0.02 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Carbon-6 Lab Model',
            values: { colorway: 'lab_cobalt', accentColor: '', orbitCount: 3, hasPedestal: true, nucleusRadius: 0.15, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Helium-2 Compact',
            values: { colorway: 'lab_cobalt', accentColor: '#3FB950', orbitCount: 2, hasPedestal: true, nucleusRadius: 0.12, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Brass Orrery',
            values: { colorway: 'brass_orrery', accentColor: '', orbitCount: 4, hasPedestal: true, nucleusRadius: 0.19, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Quantum Night Lab',
            values: { colorway: 'quantum_violet', accentColor: '#00E5FF', orbitCount: 3, hasPedestal: true, nucleusRadius: 0.16, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Floating Quantum Atom',
            values: { colorway: 'quantum_violet', accentColor: '#FF3B6B', orbitCount: 4, hasPedestal: false, nucleusRadius: 0.14, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['dna_double_helix_model', 'lab_optical_microscope', 'solar_system_orrery', 'molecular_lattice_cube'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lab_cobalt', 'brass_orrery', 'quantum_violet'], 'lab_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const orbitCount = clampInt(options.orbitCount, 2, 4, 3);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nucleusRadius = clamp(options.nucleusRadius, 0.12, 0.20, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, orbitCount, hasPedestal, nucleusRadius, nightMode, scale: S });

    const PALETTES = {
        lab_cobalt: {
            deck: '#E4ECF2',
            plinth: '#262C36',
            metal: '#B8C4D0',
            proton: '#D64550',
            neutron: '#3B6FA8',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        brass_orrery: {
            deck: '#EFE5D6',
            plinth: '#3A2C22',
            metal: '#D4A24C',
            proton: '#C93B4B',
            neutron: '#5A7A8C',
            glass: '#C9E6F2',
            glow: '#FF9E2C'
        },
        quantum_violet: {
            deck: '#DCE2EC',
            plinth: '#222232',
            metal: '#8F9CB5',
            proton: '#E04878',
            neutron: '#4B5BB0',
            glass: '#A4D8F8',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.lab_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const rNuc = nucleusRadius * S;
    const rOrbitBase = Math.max(0.36 * S, rNuc + 0.21 * S);
    const rOrbitStep = 0.048 * S;
    const maxOrbitR = rOrbitBase + (orbitCount - 1) * rOrbitStep;
    const footH = 0.028 * S;
    const plinthH = 0.125 * S;
    const deckH = 0.042 * S;
    const dishH = 0.055 * S;
    const dishTopY = footH - 0.008 * S + plinthH + deckH - 0.008 * S + dishH - 0.010 * S;
    const atomCenterY = hasPedestal ? dishTopY + maxOrbitR + 0.11 * S : 0;

    const L = strictLayout({
        S,
        orbitCount,
        hasPedestal,
        footH,
        plinthW: 0.76 * S,
        plinthH,
        plinthD: 0.58 * S,
        deckW: 0.62 * S,
        deckH,
        deckD: 0.46 * S,
        rDish: 0.19 * S,
        dishH,
        dishTopY,
        rNuc,
        rNucleon: rNuc * 0.44,
        rOrbitBase,
        rOrbitStep,
        maxOrbitR,
        rOrbitTube: 0.014 * S,
        rElectron: 0.042 * S,
        atomCenterY
    });

    const matPlinth = makeMat('mat_atom_plinth', 'secondary_trim', {
        color: pal.plinth,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matDeck = makeMat('mat_atom_deck', 'primary_surface', {
        color: pal.deck,
        roughness: 0.36,
        metalness: 0.10,
        hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_atom_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matProton = makeMat('mat_atom_proton', 'cloth_accent', {
        color: pal.proton,
        roughness: 0.26,
        metalness: 0.06,
        hdrClearcoat: 0.68
    });
    const matNeutron = makeMat('mat_atom_neutron', 'stone_mineral', {
        color: pal.neutron,
        roughness: 0.52,
        metalness: 0.06
    });
    const matGlass = makeMat('mat_atom_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_atom_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lab_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_atom_plinth) matByName.mat_atom_plinth.color.set(p.plinth);
        if (matByName.mat_atom_deck) matByName.mat_atom_deck.color.set(p.deck);
        if (matByName.mat_atom_metal) matByName.mat_atom_metal.color.set(p.metal);
        if (matByName.mat_atom_proton) matByName.mat_atom_proton.color.set(p.proton);
        if (matByName.mat_atom_neutron) matByName.mat_atom_neutron.color.set(p.neutron);
        if (matByName.mat_atom_glass) matByName.mat_atom_glass.color.set(p.glass);
        if (matByName.mat_atom_glow) {
            matByName.mat_atom_glow.color.set(g);
            setDayEmissive(matByName.mat_atom_glow, g, 0.40);
            setNightEmissive(matByName.mat_atom_glow, g, 1.55);
        }
    });

    let plinthMesh = null;

    if (L.hasPedestal) {
        const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`atom_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), L.footH * 0.5, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthY = L.footH - 0.008 * S + L.plinthH * 0.5;
        plinthMesh = markNamedPart(makeMesh(
            'atom_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.55),
            matPlinth
        ));
        plinthMesh.position.set(0, plinthY, 0);
        animGroup.add(plinthMesh);

        const deckY = plinthY + L.plinthH * 0.5 - 0.008 * S + L.deckH * 0.5;
        const deckMesh = markNamedPart(makeMesh(
            'atom_plinth_deck',
            makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.016 * S, 2, 2.55),
            matDeck
        ));
        deckMesh.position.set(0, deckY, 0);
        animGroup.add(deckMesh);

        const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const rivet = makeMesh(`atom_deck_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
                rivet.position.set(sx * (L.deckW * 0.43), deckY + L.deckH * 0.5 + 0.003 * S, sz * (L.deckD * 0.40));
                animGroup.add(rivet);
            }
            const sideFin = makeMesh(
                `atom_plinth_fin_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.038 * S, L.plinthH * 0.62, L.plinthD * 0.58, 0.010 * S, 2, roleProfile.smoothness),
                matMetal
            );
            sideFin.position.set(sx * (L.plinthW * 0.5 + 0.010 * S), plinthY, 0);
            animGroup.add(sideFin);
        }
        rivetGeo.dispose();

        const dishBaseY = deckY + L.deckH * 0.5 - 0.010 * S;
        const dishProfile = [
            [0, 0],
            [L.rDish * 0.88, 0],
            [L.rDish, L.dishH * 0.35],
            [L.rDish * 0.96, L.dishH],
            [L.rDish * 0.78, L.dishH],
            [L.rDish * 0.66, L.dishH * 0.48],
            [0, L.dishH * 0.42]
        ];
        const emitterDish = markNamedPart(makeMesh('atom_emitter_dish', makeLatheProfile(dishProfile, 28, null, 32), matMetal));
        emitterDish.position.set(0, dishBaseY, 0);
        animGroup.add(emitterDish);

        const coilGeo = new THREE.TorusGeometry(L.rDish * 0.70, 0.013 * S, 10, 28);
        const emitterCoil = markNamedPart(makeMesh('atom_emitter_coil', coilGeo, matGlow, false));
        emitterCoil.rotation.x = Math.PI * 0.5;
        emitterCoil.position.set(0, dishBaseY + L.dishH * 0.66, 0);
        animGroup.add(emitterCoil);
        coilGeo.dispose();

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `atom_emitter_strut_${sx > 0 ? 'l' : 'r'}`,
                [sx * (L.deckW * 0.36), deckY + L.deckH * 0.32, 0],
                [sx * (L.rDish * 0.88), dishBaseY + L.dishH * 0.62, 0],
                [0.015 * S, 0.012 * S],
                matMetal,
                { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
            );
        }

        const plaqueBezel = markNamedPart(makeMesh(
            'atom_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.092 * S, 0.044 * S, 0.011 * S, 2, 2.55),
            matMetal
        ));
        mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const elementLabel = L.orbitCount === 2 ? 'He-2  1s2' : L.orbitCount === 4 ? 'Ne-10  2p6' : 'C-6  1s2 2s2 2p2';
        const matPlaque = makeCanvasDecal('mat_atom_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F1520';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(28, 30, 12, h - 60);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('ATOMIC ORBITAL', 56, 70, w - 88);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText(elementLabel, 56, 118, w - 88);
        }, {
            width: 512,
            height: 160,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.25,
            nightUseAccent: true
        });
        mountSurfaceDecal('atom_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.068 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        const rearBay = markNamedPart(makeMesh(
            'atom_rear_calibration_bay',
            makeRecessedPanel(0.36 * S, 0.082 * S, 0.042 * S, 0.018 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }),
            matMetal
        ));
        mountOnBounds(rearBay, plinthMesh, '-z', 0.010 * S, [0, 0, 0], animGroup);

        const knobGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.022 * S, 10);
        for (const sx of [-1, 1]) {
            const portKnob = makeMesh(`atom_rear_port_${sx > 0 ? 'l' : 'r'}`, knobGeo, matDeck);
            portKnob.rotation.x = Math.PI * 0.5;
            portKnob.position.set(sx * 0.11 * S, plinthY, -(L.plinthD * 0.5 + 0.026 * S));
            animGroup.add(portKnob);
        }
        knobGeo.dispose();

        const matRearSpec = makeCanvasDecal('mat_atom_rear_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#18202C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#9BA8B8';
            ctx2d.lineWidth = 5;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText('MAG-LEV COIL', 24, 52, w - 48);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '20px monospace';
            ctx2d.fillText('CAL: 12.0V LAB', 24, 92, w - 48);
        }, { width: 256, height: 128 });
        mountSurfaceDecal('atom_rear_plate', rearBay, matRearSpec, [0.16 * S, 0.052 * S], {
            face: '-z',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.atomCenterY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.75 }
    }));

    const coreBinderGeo = new THREE.SphereGeometry(L.rNuc * 0.62, 14, 10);
    const coreBinder = makeMesh('atom_nucleus_binder', coreBinderGeo, matGlow, false);
    coreBinder.userData.allowFloat = true;
    corePivot.add(coreBinder);
    coreBinderGeo.dispose();

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const nucleonCount = 12;
    const nucleonGeo = new THREE.SphereGeometry(L.rNucleon, 12, 10);
    const clusterDist = L.rNuc * 0.58;
    for (let i = 0; i < nucleonCount; i++) {
        const yUnit = 1 - (i / (nucleonCount - 1)) * 2;
        const ringRad = Math.sqrt(Math.max(0, 1 - yUnit * yUnit));
        const theta = goldenAngle * i;
        const isProton = i % 2 === 0;
        const nucleon = makeMesh(
            `atom_${isProton ? 'proton' : 'neutron'}_${i + 1}`,
            nucleonGeo,
            isProton ? matProton : matNeutron
        );
        nucleon.position.set(
            Math.cos(theta) * ringRad * clusterDist,
            yUnit * clusterDist,
            Math.sin(theta) * ringRad * clusterDist
        );
        nucleon.userData.allowFloat = true;
        corePivot.add(nucleon);
    }
    nucleonGeo.dispose();

    const shellGeo = new THREE.SphereGeometry(L.rNuc * 1.18, 18, 14);
    const nucleusShell = markNamedPart(makeMesh('atom_nucleus_shell', shellGeo, matGlass, false));
    nucleusShell.userData.allowFloat = true;
    corePivot.add(nucleusShell);
    shellGeo.dispose();

    const orbitConfigs = [
        { rot: [0.58, 0.0, 0.34], spinRpm: 18, phase: 0.35 },
        { rot: [-0.62, 0.42, -0.44], spinRpm: -14, phase: 1.50 },
        { rot: [0.22, -0.55, 1.18], spinRpm: 11, phase: 2.65 },
        { rot: [-0.95, 0.85, 0.62], spinRpm: -9, phase: 0.95 }
    ];

    const electronGeo = new THREE.SphereGeometry(L.rElectron, 12, 10);
    const collarGeo = new THREE.TorusGeometry(L.rElectron * 1.38, L.rOrbitTube * 0.58, 8, 18);
    const nodeGeo = new THREE.SphereGeometry(L.rOrbitTube * 1.55, 8, 6);

    for (let i = 0; i < L.orbitCount; i++) {
        const cfg = orbitConfigs[i];
        const idx = i + 1;
        const rOrbit = L.rOrbitBase + i * L.rOrbitStep;
        const ringPivot = markNamedPart(mountPivotAtLocal(`ring_${idx}_pivot`, animGroup, [0, L.atomCenterY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: cfg.spinRpm, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringOffset = makeOffsetGroup(ringPivot, `ring_${idx}_offset`, { rot: cfg.rot });

        const trackGeo = new THREE.TorusGeometry(rOrbit, L.rOrbitTube, 10, 36);
        const trackMesh = makeMesh(`atom_orbit_track_${idx}`, trackGeo, matMetal);
        trackMesh.rotation.x = Math.PI * 0.5;
        trackMesh.userData.allowFloat = true;
        ringOffset.add(trackMesh);
        trackGeo.dispose();

        for (let e = 0; e < 2; e++) {
            const ang = cfg.phase + e * Math.PI;
            const ex = Math.cos(ang) * rOrbit;
            const ez = Math.sin(ang) * rOrbit;

            const electron = makeMesh(`atom_electron_${idx}_${e + 1}`, electronGeo, matGlow, false);
            electron.position.set(ex, 0, ez);
            electron.userData.allowFloat = true;
            ringOffset.add(electron);

            const collar = makeMesh(`atom_electron_collar_${idx}_${e + 1}`, collarGeo, matMetal);
            collar.position.set(ex, 0, ez);
            collar.rotation.set(Math.PI * 0.35, ang, 0);
            collar.userData.allowFloat = true;
            ringOffset.add(collar);

            const nodeAng = ang + Math.PI * 0.5;
            const nodeBead = makeMesh(`atom_orbit_node_${idx}_${e + 1}`, nodeGeo, matDeck);
            nodeBead.position.set(Math.cos(nodeAng) * rOrbit, 0, Math.sin(nodeAng) * rOrbit);
            nodeBead.userData.allowFloat = true;
            ringOffset.add(nodeBead);
        }
    }

    electronGeo.dispose();
    collarGeo.dispose();
    nodeGeo.dispose();

    addSocket('label_anchor', animGroup, [0, L.atomCenterY + L.maxOrbitR + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    if (plinthMesh) {
        addAutoCollider(plinthMesh, { name: 'col_atom_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }
    addAutoCollider(animGroup, { name: 'col_atom_envelope', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: L.hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: L.hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}
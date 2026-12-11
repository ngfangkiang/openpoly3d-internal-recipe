// Asset: atom_model | Pack: science_edu | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'atom_model',
    name: 'Atomic Orbital Lab Model',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['science', 'education', 'atom', 'physics', 'chemistry', 'lab', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_cyan', options: ['clinical_cyan', 'brass_observatory', 'isotope_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        orbitCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        orbitRadius: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.50, step: 0.04 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Carbon Model', values: { colorway: 'clinical_cyan', accentColor: '', orbitCount: 3, hasPedestal: true, orbitRadius: 0.42, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Helium Rig', values: { colorway: 'clinical_cyan', accentColor: '', orbitCount: 2, hasPedestal: true, orbitRadius: 0.34, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Brass Orrery', values: { colorway: 'brass_observatory', accentColor: '', orbitCount: 4, hasPedestal: true, orbitRadius: 0.50, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Isotope Night Glow', values: { colorway: 'isotope_magenta', accentColor: '#FF3B6B', orbitCount: 3, hasPedestal: true, orbitRadius: 0.46, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Floating Orbital Core', values: { colorway: 'brass_observatory', accentColor: '#00E5FF', orbitCount: 3, hasPedestal: false, orbitRadius: 0.42, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dna_double_helix', 'lab_microscope_showcase', 'planetary_orrery_stand', 'molecular_lattice_cube'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_cyan', 'brass_observatory', 'isotope_magenta'], 'clinical_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const orbitCount = clampInt(options.orbitCount, 2, 4, 3);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const orbitRadius = clamp(options.orbitRadius, 0.34, 0.50, 0.42);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, orbitCount, hasPedestal, orbitRadius, nightMode, scale: S });

    const PALETTES = {
        clinical_cyan: { body: '#E6EDF3', metal: '#B8C4D0', plinth: '#262C36', proton: '#D94B58', neutron: '#5B7692', glow: '#00E5FF', glass: '#8FD3F4' },
        brass_observatory: { body: '#F0E6D6', metal: '#D4A24C', plinth: '#2E2620', proton: '#C94A38', neutron: '#4A5D6E', glow: '#FF9E2C', glass: '#B5E2F5' },
        isotope_magenta: { body: '#DCE2EC', metal: '#7D8B9E', plinth: '#1E222D', proton: '#E04878', neutron: '#4C5675', glow: '#FF3B6B', glass: '#A2C8F0' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const rOrbitScaled = orbitRadius * S;
    const L = strictLayout({
        S,
        orbitCount,
        hasPedestal,
        plinthW: 0.76 * S,
        plinthH: 0.14 * S,
        plinthD: 0.60 * S,
        footH: 0.024 * S,
        deckH: 0.052 * S,
        rDish: 0.21 * S,
        rLens: 0.135 * S,
        rOrbit: rOrbitScaled,
        rTrack: 0.015 * S,
        rNucleon: 0.062 * S,
        rCore: 0.072 * S,
        rElectron: 0.036 * S,
        centerY: hasPedestal ? (0.024 + 0.14 + 0.052 + 0.16) * S + rOrbitScaled * 0.94 : 0
    });

    const matBody = makeMat('mat_atom_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_atom_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_atom_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matProton = makeMat('mat_atom_proton', 'cloth_accent', {
        color: pal.proton, roughness: 0.28, metalness: 0.12, hdrClearcoat: 0.65
    });
    const matNeutron = makeMat('mat_atom_neutron', 'secondary_trim', {
        color: pal.neutron, roughness: 0.46, metalness: 0.06
    });
    const matGlass = makeMat('mat_atom_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_atom_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_atom_body) matByName.mat_atom_body.color.set(p.body);
        if (matByName.mat_atom_metal) matByName.mat_atom_metal.color.set(p.metal);
        if (matByName.mat_atom_plinth) matByName.mat_atom_plinth.color.set(p.plinth);
        if (matByName.mat_atom_proton) matByName.mat_atom_proton.color.set(p.proton);
        if (matByName.mat_atom_neutron) matByName.mat_atom_neutron.color.set(p.neutron);
        if (matByName.mat_atom_glass) matByName.mat_atom_glass.color.set(p.glass);
        if (matByName.mat_atom_glow) {
            matByName.mat_atom_glow.color.set(g);
            setDayEmissive(matByName.mat_atom_glow, g, 0.40);
            setNightEmissive(matByName.mat_atom_glow, g, 1.55);
        }
    });

    if (L.hasPedestal) {
        const plinthY = L.footH + L.plinthH * 0.5;
        const plinth = markNamedPart(makeMesh(
            'atom_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, plinthY, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.012 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`atom_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), (L.footH + 0.012 * S) * 0.5, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const deckTopY = L.footH + L.plinthH + L.deckH;
        const deck = markNamedPart(makeMesh(
            'atom_upper_deck',
            makeRoundedBox(L.plinthW * 0.86, L.deckH + 0.016 * S, L.plinthD * 0.84, 0.022 * S, 3, roleProfile.smoothness),
            matBody
        ));
        deck.position.set(0, L.footH + L.plinthH + L.deckH * 0.5 - 0.008 * S, 0);
        animGroup.add(deck);

        const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.016 * S, 6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bolt = makeMesh(`atom_deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
                bolt.position.set(sx * (L.plinthW * 0.36), deckTopY + 0.004 * S, sz * (L.plinthD * 0.34));
                animGroup.add(bolt);
            }
        }
        boltGeo.dispose();

        const dishGeo = makeLatheProfile([
            [0, 0],
            [L.rDish, 0],
            [L.rDish * 0.96, 0.022 * S],
            [L.rDish * 0.82, 0.056 * S],
            [L.rLens * 1.06, 0.064 * S],
            [L.rLens * 0.88, 0.036 * S],
            [0, 0.032 * S]
        ], 24);
        const emitterDish = markNamedPart(makeMesh('atom_emitter_dish', dishGeo, matMetal));
        emitterDish.position.set(0, deckTopY - 0.010 * S, 0);
        animGroup.add(emitterDish);

        const emitterRingGeo = new THREE.TorusGeometry(L.rLens * 0.78, 0.012 * S, 8, 24);
        const emitterRing = makeMesh('atom_emitter_glow_ring', emitterRingGeo, matGlow, false);
        emitterRing.rotation.x = Math.PI * 0.5;
        emitterRing.position.set(0, deckTopY + 0.034 * S, 0);
        animGroup.add(emitterRing);
        emitterRingGeo.dispose();

        const lensGeo = new THREE.SphereGeometry(L.rLens, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5);
        const emitterLens = markNamedPart(makeMesh('atom_emitter_lens', lensGeo, matGlass, false));
        emitterLens.scale.set(1, 0.45, 1);
        emitterLens.position.set(0, deckTopY + 0.030 * S, 0);
        animGroup.add(emitterLens);
        lensGeo.dispose();

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const basePt = [sx * (L.rDish * 1.18), deckTopY - 0.008 * S, 0];
            const tipPt = [sx * (L.rOrbit * 0.76), deckTopY + 0.145 * S, 0];
            makeStrutBetween(`atom_pylon_arm_${tag}`, basePt, tipPt, [0.024 * S, 0.016 * S], matMetal, { embed: 0.014 * S, radialSeg: 10, parent: animGroup });

            const cuff = makeMesh(`atom_pylon_cuff_${tag}`, makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.010 * S, 2, roleProfile.smoothness), matBody);
            cuff.position.set(basePt[0], deckTopY + 0.014 * S, 0);
            animGroup.add(cuff);

            const tipNode = makeMesh(`atom_pylon_tip_${tag}`, new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false);
            tipNode.position.set(tipPt[0], tipPt[1], tipPt[2]);
            animGroup.add(tipNode);
        }

        const plaqueHousing = markNamedPart(makeMesh(
            'atom_telemetry_bezel',
            makeRoundedBox(0.36 * S, 0.105 * S, 0.044 * S, 0.012 * S, 2, roleProfile.smoothness),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const elementInfo = L.orbitCount === 2
            ? { num: '2', sym: 'He', label: 'HELIUM · 4.003 u' }
            : L.orbitCount === 4
                ? { num: '8', sym: 'O', label: 'OXYGEN · 15.999 u' }
                : { num: '6', sym: 'C', label: 'CARBON · 12.011 u' };

        const matPlaque = makeCanvasDecal('mat_atom_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0E141E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(26, 26, 98, h - 52);
            ctx2d.fillStyle = '#0E141E';
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText(elementInfo.num, 38, 54, 74);
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.fillText(elementInfo.sym, 38, 114, 74);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.fillText(elementInfo.label, 144, 68, w - 166);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 20px monospace';
            ctx2d.fillText(`ORBITALS: ${L.orbitCount}  |  FIELD: LOCKED`, 144, 112, w - 166);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('atom_telemetry_screen', plaqueHousing, matPlaque, [0.31 * S, 0.078 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearBay = markNamedPart(makeMesh(
            'atom_rear_service_bay',
            makeRecessedPanel(L.plinthW * 0.56, L.plinthH * 0.68, 0.036 * S, 0.022 * S, 0.018 * S, 0.005 * S),
            matMetal
        ));
        rearBay.rotation.y = Math.PI;
        rearBay.position.set(0, plinthY, -L.plinthD * 0.5 - 0.002 * S);
        animGroup.add(rearBay);

        const postGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.032 * S, 8);
        for (const sx of [-1, 1]) {
            const post = makeMesh(`atom_rear_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matProton);
            post.rotation.x = Math.PI * 0.5;
            post.position.set(sx * 0.13 * S, plinthY, -L.plinthD * 0.5 - 0.012 * S);
            animGroup.add(post);
        }
        postGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.centerY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.75 }
    }));

    const coreGem = makeMesh('atom_nucleus_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))), matGlow, false);
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    const nucleonGeo = new THREE.SphereGeometry(L.rNucleon, 12, 10);
    const nucleonOffsets = [
        [0.056, 0.038, 0.034], [-0.056, 0.038, 0.034],
        [0.034, -0.052, 0.044], [-0.034, -0.052, 0.044],
        [0.048, 0.024, -0.050], [-0.048, 0.024, -0.050],
        [0.000, 0.068, -0.024], [0.000, -0.032, -0.064],
        [0.066, -0.014, -0.008], [-0.066, -0.014, -0.008],
        [0.000, 0.018, 0.068], [0.000, -0.068, 0.006]
    ];
    for (let idx = 0; idx < nucleonOffsets.length; idx++) {
        const isProton = idx % 2 === 0;
        const [nx, ny, nz] = nucleonOffsets[idx];
        const nucleon = makeMesh(
            `atom_${isProton ? 'proton' : 'neutron'}_${Math.floor(idx / 2) + 1}`,
            nucleonGeo,
            isProton ? matProton : matNeutron
        );
        nucleon.position.set(nx * S, ny * S, nz * S);
        nucleon.userData.allowFloat = true;
        corePivot.add(nucleon);
    }
    nucleonGeo.dispose();

    const bindRingGeo = new THREE.TorusGeometry(L.rNucleon * 1.72, 0.008 * S, 6, 20);
    const bindRingA = makeMesh('atom_nucleus_cage_a', bindRingGeo, matMetal);
    bindRingA.rotation.set(0.65, 0.35, 0);
    bindRingA.userData.allowFloat = true;
    const bindRingB = makeMesh('atom_nucleus_cage_b', bindRingGeo, matMetal);
    bindRingB.rotation.set(-0.65, -0.35, Math.PI * 0.5);
    bindRingB.userData.allowFloat = true;
    corePivot.add(bindRingA, bindRingB);
    bindRingGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rOrbit, L.rTrack, 10, 36);
    const nodeGeo = new THREE.SphereGeometry(L.rTrack * 1.65, 8, 6);
    const electronGeo = new THREE.SphereGeometry(L.rElectron, 12, 10);
    const eRingGeo = new THREE.TorusGeometry(L.rElectron * 1.38, L.rElectron * 0.16, 6, 16);

    const ORBIT_TILTS = [
        [0.42, 0.0, 0.28],
        [-0.48, 0.62, -0.34],
        [0.88, -0.55, 0.45],
        [-0.82, 1.10, 0.52]
    ];

    for (let i = 0; i < L.orbitCount; i++) {
        const idx = i + 1;
        const ringPivot = markNamedPart(mountPivotAtLocal(`ring_${idx}_pivot`, animGroup, [0, L.centerY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 16 + i * 5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const tilt = ORBIT_TILTS[i % ORBIT_TILTS.length];
        const ringOffset = makeOffsetGroup(ringPivot, `ring_${idx}_offset`, { rot: tilt });

        const track = makeMesh(`atom_orbit_ring_${idx}`, ringGeo, matMetal);
        track.userData.allowFloat = true;
        ringOffset.add(track);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'a' : 'b';
            const node = makeMesh(`atom_orbit_node_${idx}_${sideTag}`, nodeGeo, matBody);
            node.position.set(sgn * L.rOrbit, 0, 0);
            node.userData.allowFloat = true;
            ringOffset.add(node);

            const phi = (i * 0.95) + (sgn > 0 ? 0.55 : 0.55 + Math.PI);
            const ex = Math.cos(phi) * L.rOrbit;
            const ey = Math.sin(phi) * L.rOrbit;

            const electron = makeMesh(`atom_electron_${idx}_${sideTag}`, electronGeo, matGlow, false);
            electron.position.set(ex, ey, 0);
            electron.userData.allowFloat = true;
            ringOffset.add(electron);

            const eGimbal = makeMesh(`atom_electron_gimbal_${idx}_${sideTag}`, eRingGeo, matMetal);
            eGimbal.position.set(ex, ey, 0);
            eGimbal.rotation.set(Math.PI * 0.35, phi, 0);
            eGimbal.userData.allowFloat = true;
            ringOffset.add(eGimbal);
        }
    }
    ringGeo.dispose();
    nodeGeo.dispose();
    electronGeo.dispose();
    eRingGeo.dispose();

    addSocket('label_anchor', animGroup, [0, L.centerY + L.rOrbit + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_atom_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
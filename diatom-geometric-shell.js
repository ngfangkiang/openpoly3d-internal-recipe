// Asset: diatom_geometric_shell | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Sculpted centric diatom silica frustule (epitheca/hypotheca valves, radial costae, areolae pearls, chloroplast core) on an optional laboratory specimen plinth.

export const meta = {
    id: 'diatom_geometric_shell',
    name: 'Diatom Geometric Shell',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'scientific_specimen', 'orbital_icon'],
    sceneTags: ['science', 'edu', 'diatom', 'microscopic', 'silica', 'geometric', 'marine', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'opal_silica', options: ['opal_silica', 'abyssal_teal', 'amber_fossil'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.34, step: 0.04 },
        ribCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 12, step: 2 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Opal Silica Specimen',
            values: { colorway: 'opal_silica', accentColor: '', extrudeDepth: 0.24, ribCount: 8, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Floating Hex Frustule',
            values: { colorway: 'abyssal_teal', accentColor: '', extrudeDepth: 0.18, ribCount: 6, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Dodecagonal Diatom',
            values: { colorway: 'amber_fossil', accentColor: '', extrudeDepth: 0.34, ribCount: 12, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Bioluminescent Darkfield',
            values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', extrudeDepth: 0.26, ribCount: 10, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Amber Fossil Hex Stand',
            values: { colorway: 'amber_fossil', accentColor: '#FF9E2C', extrudeDepth: 0.28, ribCount: 6, hasPedestal: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['radiolarian_lattice_orb', 'dna_double_helix_stand', 'compound_lab_microscope', 'marine_plankton_capsule'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['opal_silica', 'abyssal_teal', 'amber_fossil'], 'opal_silica');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.18, 0.34, 0.24);
    const ribCount = Math.round(clampInt(options.ribCount, 6, 12, 8) / 2) * 2;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, ribCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        opal_silica: { shell: '#E9F2F7', glass: '#8FD3F4', metal: '#B8C4D0', plinth: '#252B36', glow: '#00E5FF' },
        abyssal_teal: { shell: '#CFECE9', glass: '#58C4C6', metal: '#4B7F8C', plinth: '#1E2A32', glow: '#38F2D6' },
        amber_fossil: { shell: '#F4E5C8', glass: '#E8C57B', metal: '#D4A24C', plinth: '#2D2520', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.opal_silica;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        ribCount,
        plinthW: 0.74 * S,
        plinthH: 0.15 * S,
        plinthD: 0.56 * S,
        stemH: 0.21 * S,
        rShell: 0.42 * S,
        rInner: 0.28 * S,
        rHub: 0.135 * S,
        rCore: 0.092 * S,
        rOrbit: 0.54 * S,
        shellD: extrudeDepth * S,
        valveThick: 0.048 * S,
        shellCenterY: hasPedestal ? (0.15 + 0.21 + 0.42) * S : 0
    });

    const matShell = makeMat('mat_diatom_silica', 'primary_surface', {
        color: pal.shell, roughness: 0.26, metalness: 0.08, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14
    });
    const matGlass = makeMat('mat_diatom_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matMetal = makeMat('mat_diatom_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_diatom_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matCore = makeMat('mat_diatom_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.opal_silica;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_diatom_silica) matByName.mat_diatom_silica.color.set(p.shell);
        if (matByName.mat_diatom_glass) matByName.mat_diatom_glass.color.set(p.glass);
        if (matByName.mat_diatom_metal) matByName.mat_diatom_metal.color.set(p.metal);
        if (matByName.mat_diatom_plinth) matByName.mat_diatom_plinth.color.set(p.plinth);
        if (matByName.mat_diatom_core) {
            matByName.mat_diatom_core.color.set(g);
            setDayEmissive(matByName.mat_diatom_core, g, 0.35);
            setNightEmissive(matByName.mat_diatom_core, g, 1.55);
        }
    });

    const buildPolygonPoints = (n, radius, scallopAmp = 0) => {
        const pts = [];
        const total = scallopAmp > 0 ? n * 2 : n;
        for (let i = 0; i < total; i++) {
            const ang = (i / total) * Math.PI * 2;
            const r = scallopAmp > 0 && i % 2 === 1 ? radius * (1 - scallopAmp) : radius;
            pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        return pts;
    };

    let plinthMesh = null;
    if (hasPedestal) {
        plinthMesh = markNamedPart(makeMesh(
            'diatom_lab_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinthMesh.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinthMesh);

        const collar = makeMesh(
            'diatom_plinth_collar',
            makeRoundedBox(L.plinthW * 0.86, 0.030 * S, L.plinthD * 0.84, 0.012 * S, 2, roleProfile.smoothness),
            matMetal
        );
        collar.position.set(0, L.plinthH + 0.011 * S, 0);
        animGroup.add(collar);

        const footGeo = makeRoundedBox(0.10 * S, 0.026 * S, 0.10 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`diatom_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh(
            'diatom_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.095 * S, 0.040 * S, 0.011 * S, 2, 2.55),
            matMetal
        ));
        mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_diatom_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0E1520';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F7FB';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('DIATOM FRUSTULE · SiO2', 32, 68, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText(`SYM: C${L.ribCount}   SCALE: 50 um`, 32, 118, w - 160);
            ctx2d.fillRect(w - 132, 102, 96, 12);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('diatom_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearBay = makeMesh(
            'diatom_plinth_rear_vent',
            makeRecessedPanel(L.plinthW * 0.56, L.plinthH * 0.58, 0.036 * S, 0.022 * S, 0.020 * S, 0.005 * S),
            matMetal
        );
        rearBay.rotation.y = Math.PI;
        rearBay.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.010 * S);
        animGroup.add(rearBay);

        const stemPts = [
            [0, 0], [0.115 * S, 0], [0.105 * S, 0.035 * S],
            [0.056 * S, 0.065 * S], [0.044 * S, L.stemH * 0.65],
            [0.072 * S, L.stemH * 0.90], [0.095 * S, L.stemH + 0.020 * S],
            [0, L.stemH + 0.020 * S]
        ];
        const stem = markNamedPart(makeMesh('diatom_specimen_stem', makeLatheProfile(stemPts, lodSeg(20, 12)), matMetal));
        stem.position.set(0, L.plinthH + 0.012 * S, 0);
        animGroup.add(stem);

        for (const sx of [-1, 1]) {
            const prong = makeMesh(
                `diatom_cradle_prong_${sx > 0 ? 'l' : 'r'}`,
                makeTaperedTube([
                    [sx * 0.052 * S, L.plinthH + L.stemH * 0.78, 0],
                    [sx * 0.125 * S, L.plinthH + L.stemH + 0.035 * S, 0],
                    [sx * 0.165 * S, L.plinthH + L.stemH + 0.088 * S, 0]
                ], [0.018 * S, 0.014 * S, 0.010 * S], 10, 8, { capEnds: true }),
                matMetal
            );
            animGroup.add(prong);
        }
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.shellCenterY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: hasPedestal ? 0 : 0.022 * S, bobHz: 0.65 }
    }));

    const girdleHalfD = L.shellD * 0.5;
    const girdlePts = [
        [0, -girdleHalfD * 0.82],
        [L.rShell * 0.88, -girdleHalfD * 0.82],
        [L.rShell * 0.96, -girdleHalfD * 0.52],
        [L.rShell * 0.91, -girdleHalfD * 0.16],
        [L.rShell * 0.98, 0],
        [L.rShell * 0.91, girdleHalfD * 0.16],
        [L.rShell * 0.96, girdleHalfD * 0.52],
        [L.rShell * 0.88, girdleHalfD * 0.82],
        [0, girdleHalfD * 0.82]
    ];
    const girdleMesh = markNamedPart(makeMesh('diatom_girdle_cingulum', makeLatheProfile(girdlePts, lodSeg(24, 16)), matMetal));
    girdleMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(girdleMesh);

    const outerRimPts = buildPolygonPoints(L.ribCount, L.rShell, 0.045);
    const innerHolePts = buildPolygonPoints(L.ribCount, L.rInner, 0).reverse();
    const valveGeo = makeBeveledExtrude(outerRimPts, L.valveThick, 0.012 * S, {
        bevelSegments: 2, cornerRadius: 0.018 * S, holes: [innerHolePts]
    });
    const epitheca = markNamedPart(makeMesh('diatom_valve_epitheca', valveGeo, matShell));
    epitheca.position.set(0, 0, girdleHalfD * 0.62);
    const hypotheca = markNamedPart(makeMesh('diatom_valve_hypotheca', valveGeo, matShell));
    hypotheca.position.set(0, 0, -girdleHalfD * 0.62);
    corePivot.add(epitheca, hypotheca);

    const hubPts = buildPolygonPoints(L.ribCount, L.rHub, 0);
    const hubHolePts = buildPolygonPoints(L.ribCount, L.rCore * 0.86, 0).reverse();
    const hubGeo = makeBeveledExtrude(hubPts, 0.032 * S, 0.008 * S, {
        bevelSegments: 2, cornerRadius: 0.008 * S, holes: [hubHolePts]
    });
    const hubFront = makeMesh('diatom_hub_rosette_front', hubGeo, matShell);
    hubFront.position.set(0, 0, girdleHalfD * 0.78);
    const hubBack = makeMesh('diatom_hub_rosette_back', hubGeo, matShell);
    hubBack.position.set(0, 0, -girdleHalfD * 0.78);
    corePivot.add(hubFront, hubBack);

    const domePts = [
        [0, 0],
        [L.rInner * 0.96, 0],
        [L.rInner * 0.94, 0.018 * S],
        [L.rInner * 0.72, 0.042 * S],
        [L.rInner * 0.38, 0.056 * S],
        [0, 0.062 * S]
    ];
    const domeGeo = makeLatheProfile(domePts, lodSeg(18, 12));
    const lensFront = makeMesh('diatom_lens_front', domeGeo, matGlass, false);
    lensFront.rotation.x = Math.PI * 0.5;
    lensFront.position.set(0, 0, girdleHalfD * 0.54);
    const lensBack = makeMesh('diatom_lens_back', domeGeo, matGlass, false);
    lensBack.rotation.x = -Math.PI * 0.5;
    lensBack.position.set(0, 0, -girdleHalfD * 0.54);
    corePivot.add(lensFront, lensBack);

    const coreNucleus = markNamedPart(makeMesh(
        'diatom_chloroplast_core',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 0))),
        matCore,
        false
    ));
    corePivot.add(coreNucleus);

    const ribLen = (L.rInner - L.rHub) + 0.055 * S;
    const ribMidR = (L.rHub + L.rInner) * 0.5;
    const ribGeo = makeRoundedBox(ribLen, 0.026 * S, 0.028 * S, 0.006 * S, 2, 2.4);
    const beadGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
    const spineGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));

    for (let i = 0; i < L.ribCount; i++) {
        const ang = (i / L.ribCount) * Math.PI * 2;
        const midAng = ((i + 0.5) / L.ribCount) * Math.PI * 2;
        const cA = Math.cos(ang);
        const sA = Math.sin(ang);
        const cM = Math.cos(midAng);
        const sM = Math.sin(midAng);

        for (const sz of [1, -1]) {
            const sideTag = sz > 0 ? 'f' : 'b';
            const rib = makeMesh(`diatom_costa_${sideTag}_${i + 1}`, ribGeo, matShell);
            rib.position.set(cA * ribMidR, sA * ribMidR, sz * (girdleHalfD * 0.76));
            rib.rotation.z = ang;
            corePivot.add(rib);

            const bead = makeMesh(`diatom_areola_${sideTag}_${i + 1}`, beadGeo, matCore, false);
            bead.position.set(cM * (L.rShell * 0.82), sM * (L.rShell * 0.82), sz * (girdleHalfD * 0.72 + L.valveThick * 0.36));
            corePivot.add(bead);
        }

        const spine = makeMesh(`diatom_marginal_spine_${i + 1}`, spineGeo, matShell);
        spine.position.set(cA * (L.rShell + 0.012 * S), sA * (L.rShell + 0.012 * S), 0);
        spine.rotation.z = ang;
        spine.scale.set(1.45, 0.78, 0.85);
        corePivot.add(spine);
    }
    ribGeo.dispose();
    beadGeo.dispose();
    spineGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.shellCenterY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.015 * S, 8, lodSeg(28, 18));
    const orbitRing = makeMesh('diatom_reticle_ring', ringGeo, matMetal);
    orbitRing.rotation.set(Math.PI * 0.5 + 0.24, 0, 0.16);
    ringPivot.add(orbitRing);
    ringGeo.dispose();

    const tickGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.4);
    for (let t = 0; t < 4; t++) {
        const a = (t / 4) * Math.PI * 2;
        const tick = makeMesh(`diatom_reticle_tick_${t + 1}`, tickGeo, t % 2 === 0 ? matCore : matMetal, false);
        tick.position.set(Math.cos(a) * L.rOrbit, Math.sin(a) * L.rOrbit, 0);
        tick.rotation.z = a;
        orbitRing.add(tick);
    }
    tickGeo.dispose();

    addSocket('label_anchor', animGroup, [0, L.shellCenterY + L.rShell + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    if (plinthMesh) {
        addAutoCollider(plinthMesh, { name: 'col_diatom_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }
    addAutoCollider(corePivot, { name: 'col_diatom_shell', type: 'box', parentNode: corePivot, layer: 'prop' });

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
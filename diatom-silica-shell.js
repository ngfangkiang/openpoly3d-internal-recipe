// Asset: diatom_silica_shell | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Centric marine diatom silica frustule (epitheca + hypotheca) on a laboratory showcase plinth
// with radial costae ribs, internal chloroplast/nucleus core, and optical calibration ring.

export const meta = {
    id: 'diatom_silica_shell',
    name: 'Diatom Silica Shell Specimen',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'scientific_specimen', 'orbital_icon'],
    sceneTags: ['science', 'biology', 'diatom', 'silica', 'microscopic', 'marine', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'opal_marine', options: ['opal_marine', 'amber_fossil', 'cyan_fluorescence'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shellThickness: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.02 },
        radialRibCount: { type: 'integer', group: 'structure', default: 12, min: 8, max: 16, step: 4 },
        hasMicroscopeRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Opal Marine Frustule', values: { colorway: 'opal_marine', accentColor: '', shellThickness: 0.24, radialRibCount: 12, hasMicroscopeRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Amber Fossil', values: { colorway: 'amber_fossil', accentColor: '', shellThickness: 0.16, radialRibCount: 8, hasMicroscopeRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 16-Rib Specimen', values: { colorway: 'opal_marine', accentColor: '', shellThickness: 0.34, radialRibCount: 16, hasMicroscopeRing: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Epifluorescence Scan', values: { colorway: 'cyan_fluorescence', accentColor: '#00E5FF', shellThickness: 0.28, radialRibCount: 16, hasMicroscopeRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Thick 8-Rib Diatomite', values: { colorway: 'amber_fossil', accentColor: '#FF9E2C', shellThickness: 0.30, radialRibCount: 8, hasMicroscopeRing: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['radiolarian_glass_skeleton', 'bacteriophage_t4_model', 'dna_double_helix_stand', 'compound_lab_microscope'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['opal_marine', 'amber_fossil', 'cyan_fluorescence'], 'opal_marine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shellThickness = clamp(options.shellThickness, 0.16, 0.34, 0.24);
    const radialRibCount = clampInt(options.radialRibCount, 8, 16, 12);
    const hasMicroscopeRing = options.hasMicroscopeRing !== undefined ? Boolean(options.hasMicroscopeRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, shellThickness, radialRibCount, hasMicroscopeRing, nightMode, scale: S });

    const PALETTES = {
        opal_marine: { silica: '#E6F2F5', glass: '#8FD3F4', metal: '#B8C4D0', brass: '#D4A24C', plinth: '#252B34', plastid: '#C8A348', glow: '#00E5FF' },
        amber_fossil: { silica: '#F2E5CF', glass: '#E8B872', metal: '#A69A88', brass: '#D4A24C', plinth: '#2B241F', plastid: '#B86A2E', glow: '#FF9E2C' },
        cyan_fluorescence: { silica: '#D9EDF7', glass: '#6AD8F5', metal: '#9EB3C8', brass: '#5EC2D6', plinth: '#1C222D', plastid: '#3B9E78', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.opal_marine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: 0.15 * S,
        plinthD: 0.56 * S,
        stageH: 0.08 * S,
        rShell: 0.37 * S,
        rHypo: 0.348 * S,
        rMidRing: 0.22 * S,
        rHub: 0.095 * S,
        shellD: shellThickness * S,
        shellY: (0.15 + 0.08 + 0.16 + 0.37) * S,
        rHalo: 0.51 * S,
        radialRibCount,
        hasMicroscopeRing
    });

    const matSilica = makeMat('mat_diatom_silica', 'primary_surface', {
        color: pal.silica, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.65
    });
    const matGlass = makeMat('mat_diatom_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.48,
        side: THREE.FrontSide, depthWrite: false, clearcoat: 0.90, clearcoatRoughness: 0.08
    });
    const matMetal = makeMat('mat_diatom_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_diatom_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matPlinth = makeMat('mat_diatom_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matPlastid = makeMat('mat_diatom_plastid', 'organic_skin', {
        color: pal.plastid, roughness: 0.46, metalness: 0.04, aoMode: 'warm'
    });
    const matGlow = makeMat('mat_diatom_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.opal_marine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_diatom_silica) matByName.mat_diatom_silica.color.set(p.silica);
        if (matByName.mat_diatom_glass) matByName.mat_diatom_glass.color.set(p.glass);
        if (matByName.mat_diatom_metal) matByName.mat_diatom_metal.color.set(p.metal);
        if (matByName.mat_diatom_brass) matByName.mat_diatom_brass.color.set(p.brass);
        if (matByName.mat_diatom_plinth) matByName.mat_diatom_plinth.color.set(p.plinth);
        if (matByName.mat_diatom_plastid) matByName.mat_diatom_plastid.color.set(p.plastid);
        if (matByName.mat_diatom_glow) {
            matByName.mat_diatom_glow.color.set(g);
            setDayEmissive(matByName.mat_diatom_glow, g, 0.35);
            setNightEmissive(matByName.mat_diatom_glow, g, 1.45);
        }
    });

    // 1. Laboratory Specimen Plinth & Rear Calibration Vent
    const plinth = markNamedPart(makeMesh(
        'diatom_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, 0.030 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`diatom_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.015 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const rearVent = makeMesh(
        'diatom_plinth_rear_vent',
        makeRecessedPanel(L.plinthW * 0.56, L.plinthH * 0.56, 0.036 * S, 0.022 * S, 0.020 * S, 0.005 * S),
        matMetal
    );
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, plinth.position.y, -L.plinthD * 0.5 + 0.010 * S);
    animGroup.add(rearVent);

    // 2. Front Specimen Identification Plaque (Mounted via mountOnBounds + mountSurfaceDecal)
    const plaqueHousing = markNamedPart(makeMesh(
        'diatom_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.098 * S, 0.040 * S, 0.010 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_diatom_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 30, 14, h - 60);
        ctx2d.fillStyle = '#F0F6FC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('BACILLARIOPHYTA · SiO2', 60, 68, w - 90);
        ctx2d.fillStyle = '#9EB3C8';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('FRUSTULE Ø 85 µm  |  1200x', 60, 114, w - 160);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w - 115, 96, 78, 12);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('diatom_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.074 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Microscope Stage Collar & Curved Specimen Cradle Arms
    const stageTopY = plinth.position.y + L.plinthH * 0.5;
    const stageGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.23 * S, 0.028 * S],
        [0.18 * S, 0.042 * S],
        [0.16 * S, L.stageH],
        [0, L.stageH]
    ], lodSeg(24, 14));
    const stageCollar = markNamedPart(makeMesh('diatom_stage_collar', stageGeo, matMetal));
    stageCollar.position.set(0, stageTopY - 0.012 * S, 0);
    animGroup.add(stageCollar);
    stageGeo.dispose();

    const brassBoltGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.026 * S, 8);
    for (const sx of [-1, 1]) {
        const armPts = [
            [sx * 0.11 * S, stageTopY + L.stageH - 0.025 * S, 0],
            [sx * 0.25 * S, stageTopY + L.stageH + 0.06 * S, 0],
            [sx * (L.rShell + 0.012 * S), L.shellY - 0.18 * S, 0],
            [sx * (L.rShell - 0.014 * S), L.shellY - 0.03 * S, 0]
        ];
        const armGeo = makeTaperedTube(armPts, [0.026 * S, 0.022 * S, 0.019 * S, 0.018 * S], 14, 8, {
            profile: 'strap', aspect: 1.65, widthHint: [0, 0, 1]
        });
        const armMesh = makeMesh(`diatom_cradle_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matMetal);
        animGroup.add(armMesh);
        armGeo.dispose();

        const clampMesh = makeMesh(
            `diatom_cradle_clamp_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.046 * S, 0.088 * S, L.shellD * 0.72, 0.010 * S, 2, roleProfile.smoothness),
            matBrass
        );
        clampMesh.position.set(sx * (L.rShell + 0.008 * S), L.shellY - 0.03 * S, 0);
        animGroup.add(clampMesh);

        const stageBolt = makeMesh(`diatom_stage_bolt_${sx > 0 ? 'l' : 'r'}`, brassBoltGeo, matBrass);
        stageBolt.position.set(sx * 0.19 * S, stageTopY + 0.022 * S, 0);
        animGroup.add(stageBolt);
    }
    brassBoltGeo.dispose();

    // 4. Hero Diatom Silica Frustule (Nested Epitheca +Z & Hypotheca -Z Cingulum)
    const halfD = L.shellD * 0.5;
    const frustuleSegs = lodSeg(32, 18);

    // Girdle band (cingulum): outer epitheca overlap on +Z, stepped inner hypotheca on -Z
    const girdleGeo = makeLatheProfile([
        [0, -halfD * 0.72],
        [L.rHypo * 0.88, -halfD * 0.72],
        [L.rHypo, -halfD * 0.66],
        [L.rHypo, -0.012 * S],
        [L.rShell, -0.004 * S],
        [L.rShell, halfD * 0.72],
        [L.rShell * 0.88, halfD * 0.78],
        [0, halfD * 0.78]
    ], frustuleSegs);
    const girdleRing = markNamedPart(makeMesh('diatom_girdle_cingulum', girdleGeo, matGlass, false));
    girdleRing.rotation.x = Math.PI * 0.5;
    girdleRing.position.set(0, L.shellY, 0);
    animGroup.add(girdleRing);
    girdleGeo.dispose();

    // Sculpted solid silica equatorial girdle flange (intercalary band)
    const eqBandGeo = new THREE.TorusGeometry(L.rShell + 0.004 * S, 0.016 * S, 8, frustuleSegs);
    const eqBand = markNamedPart(makeMesh('diatom_equatorial_band', eqBandGeo, matSilica));
    eqBand.position.set(0, L.shellY, 0.006 * S);
    animGroup.add(eqBand);
    eqBandGeo.dispose();

    // Front Epitheca (+Z) & Rear Hypotheca (-Z) Opaline Silica Glass Domes + Radial Costae Skeletons
    const ribGeo = makeRoundedBox(0.022 * S, L.rShell - L.rHub + 0.015 * S, 0.022 * S, 0.006 * S, 2, roleProfile.smoothness);
    const beadGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);

    for (const [sideTag, sz, rValve, zSign] of [['epitheca', 1, L.rShell, 1], ['hypotheca', -1, L.rHypo, -1]]) {
        const domeBaseZ = zSign * (halfD * 0.68);
        const domePeakH = 0.068 * S;
        const domeGeo = makeLatheProfile([
            [0, 0],
            [rValve * 0.96, 0],
            [rValve * 0.98, domePeakH * 0.25],
            [rValve * 0.82, domePeakH * 0.72],
            [rValve * 0.45, domePeakH * 0.94],
            [0, domePeakH]
        ], frustuleSegs);
        const domeMesh = markNamedPart(makeMesh(`diatom_${sideTag}_dome`, domeGeo, matGlass, false));
        domeMesh.rotation.x = zSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        domeMesh.position.set(0, L.shellY, domeBaseZ);
        animGroup.add(domeMesh);
        domeGeo.dispose();

        // Outer valve mantle silica rim
        const outerRimGeo = new THREE.TorusGeometry(rValve * 0.95, 0.019 * S, 8, frustuleSegs);
        const outerRim = makeMesh(`diatom_${sideTag}_outer_rim`, outerRimGeo, matSilica);
        outerRim.position.set(0, L.shellY, domeBaseZ + zSign * 0.012 * S);
        animGroup.add(outerRim);
        outerRimGeo.dispose();

        // Mid concentric areolae silica ring
        const midRimGeo = new THREE.TorusGeometry(L.rMidRing * (rValve / L.rShell), 0.015 * S, 8, lodSeg(26, 16));
        const midRim = makeMesh(`diatom_${sideTag}_mid_ring`, midRimGeo, matSilica);
        midRim.position.set(0, L.shellY, domeBaseZ + zSign * (domePeakH * 0.68));
        animGroup.add(midRim);
        midRimGeo.dispose();

        // Central rosette hyaline hub + brass/silica medallion
        const hubGeo = makeLatheProfile([
            [0, 0],
            [L.rHub, 0],
            [L.rHub * 0.92, 0.024 * S],
            [L.rHub * 0.55, 0.032 * S],
            [0, 0.026 * S]
        ], lodSeg(20, 12));
        const hubMesh = makeMesh(`diatom_${sideTag}_rosette_hub`, hubGeo, matSilica);
        hubMesh.rotation.x = zSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        hubMesh.position.set(0, L.shellY, domeBaseZ + zSign * (domePeakH * 0.80));
        animGroup.add(hubMesh);
        hubGeo.dispose();

        const centerBossGeo = new THREE.TorusGeometry(L.rHub * 0.56, 0.012 * S, 8, 16);
        const centerBoss = makeMesh(`diatom_${sideTag}_center_ring`, centerBossGeo, matBrass);
        centerBoss.position.set(0, L.shellY, domeBaseZ + zSign * (domePeakH * 0.98));
        animGroup.add(centerBoss);
        centerBossGeo.dispose();

        // Radial costae ribs radiating from rosette to mantle rim
        const ribMidR = (L.rHub + rValve * 0.95) * 0.5;
        for (let i = 0; i < L.radialRibCount; i++) {
            const ang = (i / L.radialRibCount) * Math.PI * 2;
            const rib = makeMesh(`diatom_${sideTag}_rib_${i}`, ribGeo, matSilica);
            rib.position.set(
                Math.cos(ang) * ribMidR,
                L.shellY + Math.sin(ang) * ribMidR,
                domeBaseZ + zSign * (domePeakH * 0.56)
            );
            rib.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(rib);

            if (sz > 0 && i % 2 === 0) {
                const bead = makeMesh(`diatom_areola_bead_${i}`, beadGeo, matBrass);
                bead.position.set(
                    Math.cos(ang) * L.rMidRing,
                    L.shellY + Math.sin(ang) * L.rMidRing,
                    domeBaseZ + zSign * (domePeakH * 0.78)
                );
                animGroup.add(bead);
            }
        }
    }
    ribGeo.dispose();
    beadGeo.dispose();

    // Marginal Fultoportulae Silica Spines around Equatorial Rim (scales with radialRibCount)
    const spineGeo = makeLatheProfile([
        [0, 0],
        [0.020 * S, 0],
        [0.014 * S, 0.032 * S],
        [0.007 * S, 0.068 * S],
        [0, 0.076 * S]
    ], 8);
    for (let i = 0; i < L.radialRibCount; i++) {
        const ang = ((i + 0.5) / L.radialRibCount) * Math.PI * 2;
        const spine = makeMesh(`diatom_marginal_spine_${i}`, spineGeo, matSilica);
        const rBase = L.rShell - 0.012 * S;
        spine.position.set(Math.cos(ang) * rBase, L.shellY + Math.sin(ang) * rBase, 0.008 * S);
        spine.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(spine);
    }
    spineGeo.dispose();

    // 5. Internal Chloroplast & Bioluminescent Nucleus Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.shellY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const nucleusGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.088 * S, 0)));
    corePivot.add(makeMesh('diatom_nucleus_core', nucleusGeo, matGlow, false));
    nucleusGeo.dispose();

    const plastidGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.65, seed: 17 });
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const lobe = makeMesh(`diatom_chloroplast_${i}`, plastidGeo, matPlastid, false);
        lobe.position.set(Math.cos(ang) * 0.16 * S, Math.sin(ang) * 0.16 * S, 0);
        lobe.rotation.z = ang;
        corePivot.add(lobe);
    }
    plastidGeo.dispose();

    // 6. Optional Phase-Contrast Optical Measurement Ring (ring_1_pivot)
    if (L.hasMicroscopeRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.shellY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringOffset = makeOffsetGroup(ringPivot, 'microscope_ring_offset', { rot: [0.30, 0, -0.22] });

        const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.015 * S, 8, lodSeg(32, 20));
        ringOffset.add(makeMesh('diatom_optical_halo', haloGeo, matMetal));
        haloGeo.dispose();

        const vernierGeo = makeRoundedBox(0.044 * S, 0.028 * S, 0.032 * S, 0.006 * S, 2, roleProfile.smoothness);
        const diodeGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2;
            const node = makeMesh(`diatom_vernier_node_${i}`, vernierGeo, matBrass);
            node.position.set(Math.cos(ang) * L.rHalo, Math.sin(ang) * L.rHalo, 0);
            node.rotation.z = ang;
            ringOffset.add(node);

            if (i % 2 === 0) {
                const diode = makeMesh(`diatom_laser_diode_${i}`, diodeGeo, matGlow, false);
                diode.position.set(Math.cos(ang) * (L.rHalo - 0.022 * S), Math.sin(ang) * (L.rHalo - 0.022 * S), 0);
                ringOffset.add(diode);
            }
        }
        vernierGeo.dispose();
        diodeGeo.dispose();
    }

    // 7. Standard Showcase Socket & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.shellY + L.rShell + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_diatom_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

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
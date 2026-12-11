// Asset: mitochondria | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Educational 3D cutaway mitochondrion organelle with folded cristae, ATP synthase complexes,
// animated mtDNA plasmid core, exterior porin channels, ATP orbit ring, and clinical display plinth.

export const meta = {
    id: 'mitochondria',
    name: 'Mitochondria Cutaway Organelle Model',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'science_cutaway', 'orbital_icon'],
    sceneTags: ['science', 'biology', 'cell', 'organelle', 'mitochondria', 'education', 'lab', 'cutaway'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bio_coral', options: ['bio_coral', 'clinical_teal', 'amber_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cristaeCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasAtpOrbit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bio Coral Lab Cutaway', values: { colorway: 'bio_coral', accentColor: '', cristaeCount: 5, hasPedestal: true, hasAtpOrbit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Floating Minimal Organelle', values: { colorway: 'clinical_teal', accentColor: '', cristaeCount: 3, hasPedestal: false, hasAtpOrbit: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Amber Atlas Model', values: { colorway: 'amber_gold', accentColor: '', cristaeCount: 7, hasPedestal: true, hasAtpOrbit: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Bioluminescent ATP', values: { colorway: 'clinical_teal', accentColor: '#00E5FF', cristaeCount: 6, hasPedestal: true, hasAtpOrbit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Floating Coral Orbital', values: { colorway: 'bio_coral', accentColor: '#FF9E2C', cristaeCount: 5, hasPedestal: false, hasAtpOrbit: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dna_double_helix', 'plant_cell_chloroplast', 'animal_cell_nucleus', 'lab_optical_microscope'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bio_coral', 'clinical_teal', 'amber_gold'], 'bio_coral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cristaeCount = clampInt(options.cristaeCount, 3, 7, 5);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasAtpOrbit = options.hasAtpOrbit !== undefined ? Boolean(options.hasAtpOrbit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cristaeCount, hasPedestal, hasAtpOrbit, nightMode, scale: S });

    const PALETTES = {
        bio_coral: {
            outer: '#D95D48',
            cristae: '#F2B86B',
            matrix: '#6E2F3A',
            protein: '#4E8FA8',
            metal: '#B8C4D0',
            plinth: '#262C36',
            granule: '#8FD3F4',
            glow: '#00E5FF'
        },
        clinical_teal: {
            outer: '#2E7D8C',
            cristae: '#7ED4C2',
            matrix: '#1E3F4D',
            protein: '#D98C5F',
            metal: '#C4D0DC',
            plinth: '#232A34',
            granule: '#A8E6CF',
            glow: '#00E5FF'
        },
        amber_gold: {
            outer: '#C87A32',
            cristae: '#F5D28C',
            matrix: '#592E24',
            protein: '#6B7EA8',
            metal: '#D4A24C',
            plinth: '#2B2520',
            granule: '#FFE0A3',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bio_coral;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        cristaeCount,
        hasPedestal,
        hasAtpOrbit,
        plinthW: 0.78 * S,
        plinthH: 0.14 * S,
        plinthD: 0.56 * S,
        stemH: 0.24 * S,
        bodyHalfW: 0.56 * S,
        bodyRy: 0.29 * S,
        bodyRz: 0.29 * S,
        organelleY: hasPedestal ? (0.14 + 0.24 + 0.31) * S : 0,
        rOrbit: 0.72 * S
    });

    const matOuter = makeMat('mat_outer_membrane', 'organic_skin', {
        color: pal.outer, roughness: 0.42, metalness: 0.04,
        hdrClearcoat: 0.48, hdrClearcoatRoughness: 0.26, aoMode: 'warm'
    });
    const matCristae = makeMat('mat_inner_cristae', 'primary_surface', {
        color: pal.cristae, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matMatrix = makeMat('mat_matrix_gel', 'cloth_accent', {
        color: pal.matrix, roughness: 0.66, metalness: 0.02, aoMode: 'warm'
    });
    const matProtein = makeMat('mat_porin_protein', 'secondary_trim', {
        color: pal.protein, roughness: 0.34, metalness: 0.08, aoMode: 'cool'
    });
    const matMetal = makeMat('mat_lab_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_plinth_base', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGranule = makeMat('mat_granule_glass', 'glass_clear', {
        color: pal.granule, roughness: 0.10, metalness: 0.14, hdrClearcoat: 0.80
    });
    const matGlow = makeMat('mat_atp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bio_coral;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_outer_membrane) matByName.mat_outer_membrane.color.set(p.outer);
        if (matByName.mat_inner_cristae) matByName.mat_inner_cristae.color.set(p.cristae);
        if (matByName.mat_matrix_gel) matByName.mat_matrix_gel.color.set(p.matrix);
        if (matByName.mat_porin_protein) matByName.mat_porin_protein.color.set(p.protein);
        if (matByName.mat_lab_metal) matByName.mat_lab_metal.color.set(p.metal);
        if (matByName.mat_plinth_base) matByName.mat_plinth_base.color.set(p.plinth);
        if (matByName.mat_granule_glass) matByName.mat_granule_glass.color.set(p.granule);
        if (matByName.mat_atp_glow) {
            matByName.mat_atp_glow.color.set(g);
            setDayEmissive(matByName.mat_atp_glow, g, 0.38);
            setNightEmissive(matByName.mat_atp_glow, g, 1.55);
        }
    });

    const evalSpine = (u) => {
        const x = (u * 2 - 1) * L.bodyHalfW;
        const arch = Math.cos((u * 2 - 1) * Math.PI * 0.5);
        const y = 0.055 * S * arch;
        const z = -0.055 * S * arch;
        return [x, y, z];
    };

    const organelleGroup = makeGroup('mitochondria_body_group');
    organelleGroup.position.set(0, L.organelleY, 0);
    organelleGroup.rotation.set(0.20, 0, -0.04);
    animGroup.add(organelleGroup);

    // 1. Primary: Outer Membrane Cutaway Shell (C-profile loft along kidney spine + plump polar caps)
    const cutProfile = [];
    const aStart = (114 * Math.PI) / 180;
    const aEnd = (346 * Math.PI) / 180;
    const arcSteps = 12;
    const rOuterUnit = 1.0;
    const rInnerUnit = 0.78;
    for (let i = 0; i <= arcSteps; i++) {
        const a = aStart + (aEnd - aStart) * (i / arcSteps);
        cutProfile.push([Math.cos(a) * rOuterUnit, Math.sin(a) * rOuterUnit]);
    }
    const rMid = (rOuterUnit + rInnerUnit) * 0.5;
    cutProfile.push([Math.cos(aEnd + 0.05) * rMid, Math.sin(aEnd + 0.05) * rMid]);
    for (let i = arcSteps; i >= 0; i--) {
        const a = aStart + (aEnd - aStart) * (i / arcSteps);
        cutProfile.push([Math.cos(a) * rInnerUnit, Math.sin(a) * rInnerUnit]);
    }
    cutProfile.push([Math.cos(aStart - 0.05) * rMid, Math.sin(aStart - 0.05) * rMid]);

    const spinePts = [];
    const stationScales = [0.26, 0.64, 0.88, 0.98, 1.0, 0.98, 0.88, 0.64, 0.26];
    const stations = [];
    for (let i = 0; i < stationScales.length; i++) {
        const u = i / (stationScales.length - 1);
        spinePts.push(evalSpine(u));
        const sc = stationScales[i];
        stations.push({ t: u, profile: cutProfile, scaleX: L.bodyRy * sc, scaleY: L.bodyRz * sc });
    }
    const outerShellGeo = makeLoftSurface(spinePts, stations, {
        tubularSeg: 28, radialSeg: cutProfile.length,
        normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothStep: true, smoothCapNormals: true
    });
    const outerShell = markNamedPart(makeMesh('mitochondria_outer_membrane', outerShellGeo, matOuter));
    organelleGroup.add(outerShell);

    const poleGeo = makeSmoothBlob(L.bodyRy * 0.68, { wSeg: 14, hSeg: 10, amp: 0.025, freq: 2.2, scaleX: 1.05, scaleY: 0.96, scaleZ: 0.96, seed: 17 });
    for (const [idx, sgn] of [-1, 1].entries()) {
        const endPt = evalSpine(idx === 0 ? 0.07 : 0.93);
        const pole = markNamedPart(makeMesh(`mitochondria_pole_${sgn < 0 ? 'r' : 'l'}`, poleGeo, matOuter));
        pole.position.set(endPt[0], endPt[1] - 0.015 * S, endPt[2] - 0.015 * S);
        organelleGroup.add(pole);
    }
    poleGeo.dispose();

    // 2. Secondary: Inner Membrane Perimeter Rim & Gelatinous Matrix Core Bed
    const rimPts = [];
    const rimSamples = 14;
    for (let i = 0; i <= rimSamples; i++) {
        const u = 0.14 + 0.72 * (i / rimSamples);
        const p = evalSpine(u);
        const env = Math.sin(Math.PI * u);
        rimPts.push([p[0], p[1] + L.bodyRy * 0.72 * env * Math.cos(aEnd), p[2] + L.bodyRz * 0.72 * env * Math.sin(aEnd)]);
    }
    const innerTopRim = markNamedPart(makeMesh('mitochondria_inner_rim_top', makeTaperedTube(rimPts, 0.022 * S, 18, 8, { profile: 'round' }), matCristae));
    organelleGroup.add(innerTopRim);

    const lowerRimPts = [];
    for (let i = 0; i <= rimSamples; i++) {
        const u = 0.14 + 0.72 * (i / rimSamples);
        const p = evalSpine(u);
        const env = Math.sin(Math.PI * u);
        lowerRimPts.push([p[0], p[1] + L.bodyRy * 0.74 * env * Math.cos(aStart), p[2] + L.bodyRz * 0.74 * env * Math.sin(aStart)]);
    }
    const innerBotRim = markNamedPart(makeMesh('mitochondria_inner_rim_bot', makeTaperedTube(lowerRimPts, 0.022 * S, 18, 8, { profile: 'round' }), matCristae));
    organelleGroup.add(innerBotRim);

    const matrixBed = markNamedPart(makeMesh(
        'mitochondria_matrix_bed',
        makeRoundedBox(L.bodyHalfW * 1.48, L.bodyRy * 0.56, L.bodyRz * 0.86, 0.055 * S, 3, 2.4),
        matMatrix
    ));
    matrixBed.position.set(0, -L.bodyRy * 0.22, -L.bodyRz * 0.14);
    organelleGroup.add(matrixBed);

    // 3. Secondary: Folded Serpentine Cristae Baffles (Structure Knob Driven) & ATP Synthase Complexes
    const cristaSpanX = L.bodyHalfW * 1.24;
    const stalkGeo = new THREE.CylinderGeometry(0.008 * S, 0.011 * S, 0.044 * S, 6);
    const headGeo = new THREE.SphereGeometry(0.019 * S, 8, 6);
    for (let i = 0; i < L.cristaeCount; i++) {
        const frac = L.cristaeCount > 1 ? i / (L.cristaeCount - 1) : 0.5;
        const cx = (frac * 2 - 1) * (cristaSpanX * 0.5);
        const env = Math.sqrt(Math.max(0.28, 1 - Math.pow((frac * 2 - 1) * 0.82, 2)));
        const fromBack = i % 2 === 0;
        const bW = (0.046 - L.cristaeCount * 0.002) * S;
        const bD = L.bodyRz * (0.58 + 0.16 * env);
        const bH = L.bodyRy * (0.38 + 0.14 * env);

        const foldPts = [
            [-bW, -bD * 0.5],
            [bW, -bD * 0.5],
            [bW * 0.85, bD * 0.32],
            [0, bD * 0.5],
            [-bW * 0.85, bD * 0.32]
        ];
        const cristaGeo = makeBeveledExtrude(foldPts, bH, 0.010 * S, {
            axis: 'y', cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 2
        });
        const cristaMesh = markNamedPart(makeMesh(`mitochondria_crista_${i + 1}`, cristaGeo, matCristae));
        const zCenter = fromBack ? (-L.bodyRz * 0.24) : (-L.bodyRz * 0.04);
        cristaMesh.position.set(cx, -L.bodyRy * 0.06, zCenter);
        if (!fromBack) cristaMesh.rotation.y = Math.PI;
        organelleGroup.add(cristaMesh);

        // ATP Synthase F0F1 Complexes perched along each crista ridge
        for (let k = 0; k < 2; k++) {
            const zOff = (k === 0 ? -0.22 : 0.20) * bD;
            const stalk = makeMesh(`mitochondria_atp_stalk_${i + 1}_${k + 1}`, stalkGeo, matMetal);
            stalk.position.set(cx, -L.bodyRy * 0.06 + bH * 0.5 + 0.012 * S, zCenter + zOff);
            stalk.rotation.z = (rand() - 0.5) * 0.22;
            const head = makeMesh(`mitochondria_atp_head_${i + 1}_${k + 1}`, headGeo, matGlow, false);
            head.position.set(cx, -L.bodyRy * 0.06 + bH * 0.5 + 0.036 * S, zCenter + zOff);
            organelleGroup.add(stalk, head);
        }
    }
    stalkGeo.dispose();
    headGeo.dispose();

    // 4. Tertiary: 70S Mitochondrial Ribosomes & Glossy Calcium Phosphate Granules
    const riboGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    const riboCount = Math.min(6, L.cristaeCount + 1);
    for (let i = 0; i < riboCount; i++) {
        const u = (i + 0.5) / riboCount;
        const rx = (u * 2 - 1) * (L.bodyHalfW * 0.58);
        const rz = (i % 2 === 0 ? 0.08 : -0.26) * L.bodyRz;
        const ribo = makeMesh(`mitochondria_ribosome_${i + 1}`, riboGeo, matProtein);
        ribo.scale.set(1.2, 0.85, 1.0);
        ribo.position.set(rx, 0.042 * S, rz);
        organelleGroup.add(ribo);
    }
    riboGeo.dispose();

    const granGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
    const granSpots = [[-0.28, 0.05, 0.06], [0.24, 0.04, -0.08], [-0.08, 0.05, -0.18], [0.36, 0.04, 0.04]];
    for (let i = 0; i < granSpots.length; i++) {
        const gs = granSpots[i];
        const gran = makeMesh(`mitochondria_granule_${i + 1}`, granGeo, matGranule);
        gran.position.set(gs[0] * S, gs[1] * S, gs[2] * S);
        organelleGroup.add(gran);
    }
    granGeo.dispose();

    // 5. Back 3/4 & Exterior Detail: VDAC Porin Channels + Asymmetric TOM Import Complex
    const porinGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.036 * S, 0.028 * S],
        [0.048 * S, 0.038 * S], [0.044 * S, 0.054 * S],
        [0.024 * S, 0.054 * S], [0, 0.042 * S]
    ], 12);
    const porinAngles = [
        { u: 0.28, a: 235 }, { u: 0.50, a: 270 }, { u: 0.72, a: 245 },
        { u: 0.38, a: 310 }, { u: 0.64, a: 305 }
    ];
    for (let i = 0; i < porinAngles.length; i++) {
        const pa = porinAngles[i];
        const p = evalSpine(pa.u);
        const rad = (pa.a * Math.PI) / 180;
        const env = Math.sin(Math.PI * pa.u);
        const ny = Math.cos(rad);
        const nz = Math.sin(rad);
        const porin = makeMesh(`mitochondria_porin_${i + 1}`, porinGeo, matProtein);
        porin.position.set(
            p[0],
            p[1] + ny * (L.bodyRy * 0.90 * env),
            p[2] + nz * (L.bodyRz * 0.90 * env)
        );
        porin.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, ny, nz).normalize());
        organelleGroup.add(porin);
    }
    porinGeo.dispose();

    // Asymmetric Hero Accent: TOM/TIM Translocase Complex on Left-Back Shoulder
    const tomBase = evalSpine(0.76);
    const tomRingGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.064 * S, 0.035 * S],
        [0.054 * S, 0.068 * S], [0.030 * S, 0.068 * S], [0, 0.052 * S]
    ], 14);
    const tomComplex = markNamedPart(makeMesh('mitochondria_tom_complex', tomRingGeo, matMetal));
    tomComplex.position.set(tomBase[0], tomBase[1] + L.bodyRy * 0.72, tomBase[2] - L.bodyRz * 0.52);
    tomComplex.rotation.set(-0.62, 0.15, -0.18);
    organelleGroup.add(tomComplex);
    tomRingGeo.dispose();

    const tomCap = makeMesh('mitochondria_tom_core', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false);
    tomCap.position.set(tomBase[0], tomBase[1] + L.bodyRy * 0.84, tomBase[2] - L.bodyRz * 0.62);
    organelleGroup.add(tomCap);

    // 6. Animated Core Pivot: Circular Mitochondrial DNA (mtDNA Plasmid Ring)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.organelleY + L.bodyRy * 0.34, L.bodyRz * 0.12], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
    }));
    const dnaRingA = makeMesh('mitochondria_mtdna_ring_a', new THREE.TorusGeometry(0.115 * S, 0.014 * S, 8, 24), matGlow, false);
    dnaRingA.rotation.set(Math.PI * 0.42, 0, 0.18);
    dnaRingA.userData.allowFloat = true;
    const dnaRingB = makeMesh('mitochondria_mtdna_ring_b', new THREE.TorusGeometry(0.115 * S, 0.010 * S, 6, 20), matCristae, false);
    dnaRingB.rotation.set(Math.PI * 0.58, 0.25, -0.18);
    dnaRingB.userData.allowFloat = true;
    const dnaHub = makeMesh('mitochondria_mtdna_hub', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matGlow, false);
    dnaHub.userData.allowFloat = true;
    corePivot.add(dnaRingA, dnaRingB, dnaHub);

    // 7. Optional ATP Energy Orbit Ring (Structure Knob Driven)
    if (L.hasAtpOrbit) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.organelleY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const orbitTilt = makeGroup('atp_orbit_tilt');
        orbitTilt.rotation.set(0.32, 0, 0.18);
        ringPivot.add(orbitTilt);

        const orbitTrack = makeMesh('mitochondria_atp_orbit_ring', new THREE.TorusGeometry(L.rOrbit, 0.013 * S, 8, 32), matMetal, false);
        orbitTrack.rotation.x = Math.PI * 0.5;
        orbitTrack.userData.allowFloat = true;
        orbitTilt.add(orbitTrack);

        const atpCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)));
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3;
            const crystal = makeMesh(`mitochondria_atp_crystal_${i + 1}`, atpCrystalGeo, matGlow, false);
            crystal.position.set(Math.cos(ang) * L.rOrbit, 0, Math.sin(ang) * L.rOrbit);
            crystal.userData.allowFloat = true;
            orbitTilt.add(crystal);
        }
        atpCrystalGeo.dispose();
    }

    // 8. Optional Clinical Lab Display Pedestal, Twin Support Cradle & Spec Plaque
    if (L.hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'mitochondria_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`mitochondria_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * L.plinthW * 0.40, 0.013 * S, sz * L.plinthD * 0.37);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const stemCollar = makeMesh('mitochondria_stem_collar', makeRoundedBox(0.24 * S, 0.036 * S, 0.20 * S, 0.014 * S, 2, roleProfile.smoothness), matMetal);
        stemCollar.position.set(0, L.plinthH + 0.014 * S, 0);
        const stemPost = markNamedPart(makeMesh('mitochondria_stem_post', makeRoundedBox(0.10 * S, L.stemH * 0.68, 0.10 * S, 0.020 * S, 2, 2.5), matMetal));
        stemPost.position.set(0, L.plinthH + L.stemH * 0.36, 0);
        const yokeHub = makeMesh('mitochondria_cradle_hub', makeRoundedBox(0.18 * S, 0.055 * S, 0.14 * S, 0.018 * S, 2, 2.5), matPlinth);
        yokeHub.position.set(0, L.plinthH + L.stemH * 0.72, 0);
        animGroup.add(stemCollar, stemPost, yokeHub);

        const hubTopY = L.plinthH + L.stemH * 0.72;
        const bodyAttachY = L.organelleY - L.bodyRy * 0.72;
        makeStrutBetween('mitochondria_cradle_arm_l', [0.05 * S, hubTopY, 0], [0.24 * S, bodyAttachY, -0.02 * S], [0.022 * S, 0.018 * S], matMetal, { embed: 0.028 * S, parent: animGroup });
        makeStrutBetween('mitochondria_cradle_arm_r', [-0.05 * S, hubTopY, 0], [-0.24 * S, bodyAttachY, -0.02 * S], [0.022 * S, 0.018 * S], matMetal, { embed: 0.028 * S, parent: animGroup });

        const plaqueHousing = markNamedPart(makeMesh(
            'mitochondria_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.095 * S, 0.040 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_mitochondria_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#101620';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('MITOCHONDRION', 36, 72, w - 72);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('ATP SYNTHESIS · CRISTAE', 36, 118, w - 72);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('mitochondria_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.072 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    addSocket('label_anchor', animGroup, [0, L.organelleY + L.bodyRy + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(organelleGroup, { name: 'col_mitochondria_organelle', type: 'capsule', axis: 'x', parentNode: animGroup, layer: 'prop' });
    if (L.hasPedestal) {
        addAutoCollider(animGroup, { name: 'col_mitochondria_full', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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
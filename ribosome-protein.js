// Asset: ribosome_protein | Pack: science_edu | OpenPoly3D V1.0 Recipe
// 80S Ribosome Protein Translation Complex (60S/40S Subunits, mRNA, tRNA, Nascent Polypeptide)
export const meta = {
    id: 'ribosome_protein',
    name: 'Ribosome Protein Complex',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'scientific_model', 'orbital_icon'],
    sceneTags: ['biology', 'ribosome', 'protein', 'mrna', 'science', 'lab', 'clinical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bio_coral', options: ['bio_coral', 'lab_cobalt', 'emerald_rna'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chainLength: { type: 'number', group: 'proportion', default: 6, min: 4, max: 9, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Bio Coral 80S Showcase',
            values: { colorway: 'bio_coral', accentColor: '', chainLength: 6, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Floating Emerald Molecule',
            values: { colorway: 'emerald_rna', accentColor: '', chainLength: 4, hasPedestal: false, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Cobalt Translation Rig',
            values: { colorway: 'lab_cobalt', accentColor: '', chainLength: 9, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Bioluminescent Night Scan',
            values: { colorway: 'lab_cobalt', accentColor: '#00E5FF', chainLength: 7, hasPedestal: true, hasOrbitRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Plinth Active Synthesis',
            values: { colorway: 'bio_coral', accentColor: '#FF9E2C', chainLength: 8, hasPedestal: true, hasOrbitRing: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['dna_double_helix', 'mitochondria_organelle', 'enzyme_substrate_model', 'cell_membrane_channel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeImplicitBlob, makeSmoothBlob,
        makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bio_coral', 'lab_cobalt', 'emerald_rna'], 'bio_coral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chainLength = clampInt(options.chainLength, 4, 9, 6);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, chainLength, hasPedestal, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        bio_coral: {
            largeSub: '#D95B66',
            smallSub: '#4A8FE7',
            mrna: '#F2B84B',
            trna: '#50B88E',
            aminoA: '#FF8A65',
            aminoB: '#7E57C2',
            steel: '#B8C4D0',
            plinth: '#262C36',
            glow: '#00E5FF'
        },
        lab_cobalt: {
            largeSub: '#356AC3',
            smallSub: '#6EC4DB',
            mrna: '#F4A261',
            trna: '#E76F51',
            aminoA: '#4DD0E1',
            aminoB: '#FFD54F',
            steel: '#C4D0DC',
            plinth: '#222832',
            glow: '#00E5FF'
        },
        emerald_rna: {
            largeSub: '#3B8C5A',
            smallSub: '#78C2AD',
            mrna: '#F2C14E',
            trna: '#D95D7A',
            aminoA: '#81C784',
            aminoB: '#FFB74D',
            steel: '#B5C2CC',
            plinth: '#242D2A',
            glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bio_coral;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const baseY = hasPedestal ? 0.34 * S : 0.38 * S;
    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH: 0.14 * S,
        plinthD: 0.58 * S,
        stemH: 0.20 * S,
        baseY,
        smallY: baseY + 0.13 * S,
        smallZ: 0.055 * S,
        largeY: baseY + 0.41 * S,
        largeZ: -0.02 * S,
        cleftY: baseY + 0.255 * S,
        cleftZ: 0.095 * S,
        tunnelY: baseY + 0.61 * S,
        tunnelZ: -0.03 * S,
        rCodon: 0.024 * S,
        rAmino: 0.032 * S,
        rOrbit: 0.52 * S,
        chainStepH: 0.036 * S
    });

    const matLarge = makeMat('mat_ribo_large', 'primary_surface', {
        color: pal.largeSub, roughness: 0.44, metalness: 0.04, hdrClearcoat: 0.35
    });
    const matSmall = makeMat('mat_ribo_small', 'organic_skin', {
        color: pal.smallSub, roughness: 0.48, metalness: 0.04, hdrClearcoat: 0.28
    });
    const matMrna = makeMat('mat_ribo_mrna', 'cloth_accent', {
        color: pal.mrna, roughness: 0.56, metalness: 0.04
    });
    const matTrna = makeMat('mat_ribo_trna', 'secondary_trim', {
        color: pal.trna, roughness: 0.42, metalness: 0.06
    });
    const matAminoA = makeMat('mat_ribo_amino_a', 'organic_skin', {
        color: pal.aminoA, roughness: 0.14, metalness: 0.12, hdrClearcoat: 0.85
    });
    const matAminoB = makeMat('mat_ribo_amino_b', 'cloth_accent', {
        color: pal.aminoB, roughness: 0.14, metalness: 0.12, hdrClearcoat: 0.85
    });
    const matSteel = makeMat('mat_ribo_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_ribo_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_ribo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bio_coral;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ribo_large) matByName.mat_ribo_large.color.set(p.largeSub);
        if (matByName.mat_ribo_small) matByName.mat_ribo_small.color.set(p.smallSub);
        if (matByName.mat_ribo_mrna) matByName.mat_ribo_mrna.color.set(p.mrna);
        if (matByName.mat_ribo_trna) matByName.mat_ribo_trna.color.set(p.trna);
        if (matByName.mat_ribo_amino_a) matByName.mat_ribo_amino_a.color.set(p.aminoA);
        if (matByName.mat_ribo_amino_b) matByName.mat_ribo_amino_b.color.set(p.aminoB);
        if (matByName.mat_ribo_steel) matByName.mat_ribo_steel.color.set(p.steel);
        if (matByName.mat_ribo_plinth) matByName.mat_ribo_plinth.color.set(p.plinth);
        if (matByName.mat_ribo_glow) {
            matByName.mat_ribo_glow.color.set(g);
            setDayEmissive(matByName.mat_ribo_glow, g, 0.35);
            setNightEmissive(matByName.mat_ribo_glow, g, 1.45);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'ribo_lab_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(
                    `ribo_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    makeRoundedBox(0.10 * S, 0.026 * S, 0.10 * S, 0.009 * S, 2, roleProfile.smoothness),
                    matSteel
                );
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }

        const plaqueHousing = markNamedPart(makeMesh(
            'ribo_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.094 * S, 0.042 * S, 0.011 * S, 2, roleProfile.smoothness),
            matSteel
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_ribo_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F1520';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('80S RIBOSOME', 32, 66, w - 150);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 24px monospace';
            ctx2d.fillText('mRNA -> PROTEIN', 32, 114, w - 150);
            const barColors = [pal.largeSub, pal.smallSub, pal.mrna, pal.trna];
            for (let i = 0; i < 4; i++) {
                ctx2d.fillStyle = barColors[i];
                const bh = 28 + i * 14;
                ctx2d.fillRect(w - 110 + i * 22, h - 28 - bh, 14, bh);
            }
        }, {
            width: 512, height: 152,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('ribo_plaque_screen', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearVent = makeMesh(
            'ribo_plinth_rear_vent',
            makeRecessedPanel(0.34 * S, 0.072 * S, 0.032 * S, 0.018 * S, 0.018 * S, 0.005 * S),
            matSteel
        );
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.008 * S);
        animGroup.add(rearVent);

        const stem = markNamedPart(makeMesh(
            'ribo_lab_stem',
            makeLatheProfile([
                [0, 0], [0.065 * S, 0], [0.052 * S, 0.03 * S],
                [0.034 * S, 0.08 * S], [0.034 * S, L.stemH - 0.03 * S],
                [0.056 * S, L.stemH], [0, L.stemH]
            ], 16),
            matSteel
        ));
        stem.position.set(0, L.plinthH - 0.01 * S, 0.02 * S);
        animGroup.add(stem);

        const collarBot = makeMesh(
            'ribo_stem_collar_bot',
            makeRoundedBox(0.18 * S, 0.028 * S, 0.18 * S, 0.010 * S, 2, roleProfile.smoothness),
            matSteel
        );
        collarBot.position.set(0, L.plinthH + 0.012 * S, 0.02 * S);
        animGroup.add(collarBot);

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `ribo_cradle_strut_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.03 * S, L.plinthH + L.stemH - 0.03 * S, 0.02 * S],
                [sx * 0.14 * S, L.smallY - 0.02 * S, L.smallZ],
                [0.018 * S, 0.014 * S],
                matSteel,
                { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }

    const smallSubGeo = makeImplicitBlob([
        { pos: [0, 0, 0], r: [0.16 * S, 0.105 * S, 0.135 * S] },
        { pos: [-0.15 * S, 0.015 * S, 0.015 * S], r: [0.115 * S, 0.095 * S, 0.11 * S] },
        { pos: [0.15 * S, 0.01 * S, 0.01 * S], r: [0.11 * S, 0.092 * S, 0.105 * S] },
        { pos: [0, 0.045 * S, -0.05 * S], r: [0.13 * S, 0.08 * S, 0.09 * S] }
    ], { resolution: 20, blend: 0.075 * S, noiseAmp: 0.008 * S, noiseFreq: 5.5, creaseAO: 0.22, seed: 40 });
    const smallSub = markNamedPart(makeMesh('ribo_subunit_40s', smallSubGeo, matSmall));
    smallSub.position.set(0, L.smallY, L.smallZ);
    animGroup.add(smallSub);

    const smallNodules = [
        [-0.22 * S, L.smallY - 0.02 * S, L.smallZ + 0.05 * S, 0.046 * S],
        [0.21 * S, L.smallY + 0.02 * S, L.smallZ + 0.04 * S, 0.044 * S],
        [0.04 * S, L.smallY - 0.04 * S, L.smallZ - 0.09 * S, 0.050 * S]
    ];
    for (const [idx, [nx, ny, nz, nr]] of smallNodules.entries()) {
        const nod = makeMesh(
            `ribo_40s_rprotein_${idx + 1}`,
            makeSmoothBlob(nr, { wSeg: 12, hSeg: 10, amp: 0.10, freq: 3.2, seed: 100 + idx }),
            idx % 2 === 0 ? matAminoA : matSmall
        );
        nod.position.set(nx, ny, nz);
        nod.rotation.set((rand() - 0.5) * 0.2, (rand() - 0.5) * 0.3, (rand() - 0.5) * 0.2);
        animGroup.add(nod);
    }

    const largeSubGeo = makeImplicitBlob([
        { pos: [0, 0.02 * S, 0], r: [0.23 * S, 0.185 * S, 0.195 * S] },
        { pos: [-0.18 * S, -0.01 * S, -0.02 * S], r: [0.15 * S, 0.145 * S, 0.15 * S] },
        { pos: [0.19 * S, 0.01 * S, -0.03 * S], r: [0.145 * S, 0.14 * S, 0.145 * S] },
        { pos: [0, 0.14 * S, -0.03 * S], r: [0.135 * S, 0.115 * S, 0.125 * S] },
        { pos: [-0.26 * S, 0.08 * S, 0.02 * S], r: [0.095 * S, 0.11 * S, 0.09 * S] },
        { pos: [0.0, -0.06 * S, 0.15 * S], op: 'sub', r: [0.115 * S, 0.085 * S, 0.095 * S] }
    ], { resolution: 22, blend: 0.085 * S, noiseAmp: 0.010 * S, noiseFreq: 4.8, creaseAO: 0.26, seed: 60 });
    const largeSub = markNamedPart(makeMesh('ribo_subunit_60s', largeSubGeo, matLarge));
    largeSub.position.set(0, L.largeY, L.largeZ);
    animGroup.add(largeSub);

    const largeNodules = [
        [-0.27 * S, L.largeY + 0.09 * S, L.largeZ + 0.05 * S, 0.054 * S],
        [0.26 * S, L.largeY + 0.04 * S, L.largeZ + 0.04 * S, 0.052 * S],
        [-0.14 * S, L.largeY + 0.13 * S, L.largeZ - 0.12 * S, 0.058 * S],
        [0.16 * S, L.largeY + 0.10 * S, L.largeZ - 0.13 * S, 0.055 * S],
        [0.0 * S, L.largeY - 0.02 * S, L.largeZ - 0.19 * S, 0.062 * S]
    ];
    for (const [idx, [nx, ny, nz, nr]] of largeNodules.entries()) {
        const nod = makeMesh(
            `ribo_60s_rprotein_${idx + 1}`,
            makeSmoothBlob(nr, { wSeg: 12, hSeg: 10, amp: 0.12, freq: 3.0, seed: 200 + idx }),
            idx % 2 === 0 ? matAminoB : matLarge
        );
        nod.position.set(nx, ny, nz);
        nod.rotation.set((rand() - 0.5) * 0.25, (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.2);
        animGroup.add(nod);
    }

    const bridges = [
        [[-0.17 * S, L.smallY + 0.04 * S, L.smallZ - 0.03 * S], [-0.19 * S, L.largeY - 0.06 * S, L.largeZ - 0.01 * S]],
        [[0.17 * S, L.smallY + 0.04 * S, L.smallZ - 0.03 * S], [0.19 * S, L.largeY - 0.06 * S, L.largeZ - 0.01 * S]],
        [[0.0, L.smallY + 0.05 * S, L.smallZ - 0.08 * S], [0.0, L.largeY - 0.06 * S, L.largeZ - 0.11 * S]]
    ];
    for (const [idx, [pA, pB]] of bridges.entries()) {
        makeStrutBetween(
            `ribo_subunit_bridge_${idx + 1}`,
            pA, pB,
            [0.034 * S, 0.030 * S],
            matSmall,
            { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const mrnaPts = [
        [-0.44 * S, L.cleftY - 0.04 * S, L.cleftZ + 0.06 * S],
        [-0.28 * S, L.cleftY - 0.01 * S, L.cleftZ + 0.04 * S],
        [-0.12 * S, L.cleftY + 0.01 * S, L.cleftZ + 0.02 * S],
        [0.04 * S, L.cleftY + 0.005 * S, L.cleftZ + 0.03 * S],
        [0.20 * S, L.cleftY - 0.01 * S, L.cleftZ + 0.05 * S],
        [0.36 * S, L.cleftY - 0.03 * S, L.cleftZ + 0.02 * S],
        [0.45 * S, L.cleftY - 0.06 * S, L.cleftZ - 0.03 * S]
    ];
    const mrnaMesh = markNamedPart(makeMesh(
        'ribo_mrna_strand',
        makeTaperedTube(mrnaPts, [0.016 * S, 0.020 * S, 0.022 * S, 0.022 * S, 0.020 * S, 0.018 * S, 0.015 * S], 26, 8, {
            profile: 'ribbon', aspect: 1.45, normalHint: [0, 1, 0]
        }),
        matMrna
    ));
    animGroup.add(mrnaMesh);

    const codonCurve = new THREE.CatmullRomCurve3(mrnaPts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
    for (let i = 0; i < 6; i++) {
        const t = 0.14 + (i / 5) * 0.72;
        const pt = codonCurve.getPoint(t);
        const bead = makeMesh(
            `ribo_mrna_codon_${i + 1}`,
            new THREE.SphereGeometry(L.rCodon, 10, 8),
            i % 2 === 0 ? matAminoA : matAminoB
        );
        bead.position.set(pt.x, pt.y + 0.022 * S, pt.z + 0.010 * S);
        animGroup.add(bead);
    }

    const trnaConfigs = [
        { tag: 'p_site', x: -0.075 * S, zOff: 0.025 * S, tiltX: -0.04 * S, matTip: matAminoA },
        { tag: 'a_site', x: 0.085 * S, zOff: 0.035 * S, tiltX: 0.04 * S, matTip: matAminoB }
    ];
    for (const cfg of trnaConfigs) {
        const pts = [
            [cfg.x, L.cleftY + 0.015 * S, L.cleftZ + cfg.zOff],
            [cfg.x + cfg.tiltX * 0.4, L.cleftY + 0.085 * S, L.cleftZ + cfg.zOff + 0.03 * S],
            [cfg.x + cfg.tiltX * 1.1, L.cleftY + 0.15 * S, L.cleftZ + cfg.zOff - 0.015 * S],
            [cfg.x + cfg.tiltX * 0.4, L.cleftY + 0.195 * S, L.cleftZ - 0.04 * S]
        ];
        const trnaMesh = markNamedPart(makeMesh(
            `ribo_trna_${cfg.tag}`,
            makeTaperedTube(pts, [0.022 * S, 0.026 * S, 0.024 * S, 0.018 * S], 18, 8, {
                profile: 'ribbon', aspect: 1.35, normalHint: [0, 0, 1]
            }),
            matTrna
        ));
        animGroup.add(trnaMesh);

        const antiCollar = makeMesh(
            `ribo_trna_anticodon_${cfg.tag}`,
            new THREE.SphereGeometry(0.028 * S, 10, 8),
            matTrna
        );
        antiCollar.position.set(pts[0][0], pts[0][1] + 0.008 * S, pts[0][2]);
        animGroup.add(antiCollar);

        const tipBead = makeMesh(
            `ribo_trna_amino_${cfg.tag}`,
            new THREE.SphereGeometry(L.rAmino * 0.92, 10, 8),
            cfg.matTip
        );
        tipBead.position.set(pts[3][0], pts[3][1], pts[3][2]);
        animGroup.add(tipBead);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cleftY + 0.085 * S, L.cleftZ + 0.02 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh(
        'ribo_catalytic_core',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0))),
        matGlow,
        false
    );
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    const tunnelCollar = markNamedPart(makeMesh(
        'ribo_exit_tunnel_collar',
        makeLatheProfile([
            [0, -0.025 * S], [0.072 * S, -0.025 * S], [0.078 * S, 0.005 * S],
            [0.068 * S, 0.032 * S], [0.044 * S, 0.036 * S], [0, 0.024 * S]
        ], 16),
        matSteel
    ));
    tunnelCollar.position.set(0, L.tunnelY, L.tunnelZ);
    animGroup.add(tunnelCollar);

    const chainPivot = markNamedPart(mountPivotAtLocal('chain_pivot', animGroup, [0, L.tunnelY + 0.012 * S, L.tunnelZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.65 }
    }));

    const chainPts = [];
    for (let i = 0; i <= chainLength; i++) {
        const ang = i * 1.05;
        const rHelix = i === 0 ? 0.0 : (0.048 + (i / chainLength) * 0.028) * S;
        chainPts.push([Math.cos(ang) * rHelix, i * L.chainStepH, Math.sin(ang) * rHelix]);
    }
    const chainTube = markNamedPart(makeMesh(
        'ribo_polypeptide_backbone',
        makeTaperedTube(chainPts, 0.014 * S, 18 + chainLength * 2, 8),
        matSteel
    ));
    chainPivot.add(chainTube);

    for (let i = 1; i <= chainLength; i++) {
        const pt = chainPts[i];
        const isTip = i === chainLength;
        const resMat = isTip ? matGlow : (i % 2 === 0 ? matAminoA : matAminoB);
        const resMesh = makeMesh(
            `ribo_amino_residue_${i}`,
            new THREE.SphereGeometry(isTip ? L.rAmino * 1.08 : L.rAmino, 10, 8),
            resMat
        );
        resMesh.position.set(pt[0], pt[1], pt[2]);
        chainPivot.add(resMesh);
    }

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.largeY - 0.04 * S, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringMesh = makeMesh(
            'ribo_scanner_ring',
            new THREE.TorusGeometry(L.rOrbit, 0.014 * S, 8, 28),
            matSteel
        );
        ringMesh.rotation.set(0.42, 0, 0.24);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);

        for (const [idx, sgn] of [-1, 1].entries()) {
            const pod = makeMesh(
                `ribo_scanner_pod_${idx + 1}`,
                makeRoundedBox(0.056 * S, 0.036 * S, 0.036 * S, 0.008 * S, 2, roleProfile.smoothness),
                matPlinth
            );
            const rAng = sgn > 0 ? 0.35 : Math.PI + 0.35;
            const px = Math.cos(rAng) * L.rOrbit;
            const py = Math.sin(rAng) * L.rOrbit;
            const v = new THREE.Vector3(px, py, 0).applyEuler(ringMesh.rotation);
            pod.position.set(v.x, v.y, v.z);
            pod.userData.allowFloat = true;
            ringPivot.add(pod);

            const led = makeMesh(
                `ribo_scanner_led_${idx + 1}`,
                new THREE.SphereGeometry(0.014 * S, 8, 6),
                matGlow,
                false
            );
            led.position.set(v.x * 0.94, v.y * 0.94, v.z * 0.94);
            led.userData.allowFloat = true;
            ringPivot.add(led);
        }
    }

    const topLabelY = L.tunnelY + chainLength * L.chainStepH + 0.14 * S;
    addSocket('label_anchor', animGroup, [0, topLabelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('binding_site_a', animGroup, [0.095 * S, L.cleftY + 0.08 * S, L.cleftZ + 0.06 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_ribosome_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    const alignMode = hasPedestal ? 'auto-bottom' : 'locked';
    const pivotMode = hasPedestal ? 'bottom-center' : 'center';
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: pivotMode,
        shading: meta.shading,
        alignMode,
        rigMetrics: {}
    });
}
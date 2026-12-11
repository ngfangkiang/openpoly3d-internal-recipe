// Asset: neuron_cell | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Multipolar motor neuron anatomy showcase with soma cutaway, nucleus core, dendrites, myelinated axon & synaptic terminals.
export const meta = {
    id: 'neuron_cell',
    name: 'Stylized Neuron Cell',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'science_anatomy', 'orbital_icon'],
    sceneTags: ['science', 'biology', 'neuron', 'cell', 'anatomy', 'education', 'lab', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neural_cyan', options: ['neural_cyan', 'clinical_amber', 'bio_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dendriteCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 1 },
        myelinCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neural Cyan Specimen', values: { colorway: 'neural_cyan', accentColor: '', dendriteCount: 7, myelinCount: 4, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Lab Model', values: { colorway: 'clinical_amber', accentColor: '', dendriteCount: 5, myelinCount: 3, hasPedestal: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Synaptic Array', values: { colorway: 'bio_magenta', accentColor: '', dendriteCount: 9, myelinCount: 5, hasPedestal: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Action Potential Glow', values: { colorway: 'neural_cyan', accentColor: '#00E5FF', dendriteCount: 8, myelinCount: 4, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Floating Bio Specimen', values: { colorway: 'bio_magenta', accentColor: '#FF9E2C', dendriteCount: 7, myelinCount: 4, hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dna_double_helix', 'plant_cell_cross_section', 'human_heart_anatomy', 'bohr_atom_model'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeRecessedPanel,
        makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neural_cyan', 'clinical_amber', 'bio_magenta'], 'neural_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dendriteCount = clampInt(options.dendriteCount, 5, 9, 7);
    const myelinCount = clampInt(options.myelinCount, 3, 5, 4);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, dendriteCount, myelinCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        neural_cyan: {
            soma: '#2F6FD6',
            myelin: '#E8F2F8',
            schwann: '#8FD3F4',
            nucleus: '#C93B4B',
            metal: '#B8C4D0',
            plinth: '#262D38',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        clinical_amber: {
            soma: '#3B8C5A',
            myelin: '#FFF6E5',
            schwann: '#E2C285',
            nucleus: '#D4A24C',
            metal: '#C4CCD4',
            plinth: '#2C2A28',
            glass: '#BCE4F5',
            glow: '#FF9E2C'
        },
        bio_magenta: {
            soma: '#6B48B8',
            myelin: '#F4E6F0',
            schwann: '#F4C6A8',
            nucleus: '#E04878',
            metal: '#B8C4D0',
            plinth: '#252432',
            glass: '#A4D8F8',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.neural_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const axonSpan = (0.44 + myelinCount * 0.125) * S;
    const L = strictLayout({
        S,
        dendriteCount,
        myelinCount,
        plinthW: 1.02 * S,
        plinthH: 0.14 * S,
        plinthD: 0.48 * S,
        neuronY: hasPedestal ? 0.56 * S : 0.0,
        somaX: -0.34 * S,
        axonSpan,
        axonStartX: -0.22 * S,
        axonEndX: -0.22 * S + axonSpan,
        rSoma: 0.175 * S,
        rNucleus: 0.072 * S,
        rNucleolus: 0.028 * S,
        rAxon: 0.024 * S,
        rMyelin: 0.056 * S,
        myelinLen: (axonSpan * 0.72) / myelinCount,
        rOrbitRing: 0.255 * S
    });

    const matSoma = makeMat('mat_neuron_soma', 'organic_skin', {
        color: pal.soma, roughness: 0.36, metalness: 0.06, clearcoat: 0.42, clearcoatRoughness: 0.24
    });
    const matMyelin = makeMat('mat_neuron_myelin', 'primary_surface', {
        color: pal.myelin, roughness: 0.48, metalness: 0.04, clearcoat: 0.22, clearcoatRoughness: 0.32
    });
    const matSchwann = makeMat('mat_neuron_schwann', 'secondary_trim', {
        color: pal.schwann, roughness: 0.44, metalness: 0.05
    });
    const matNucleus = makeMat('mat_neuron_nucleus', 'cloth_accent', {
        color: pal.nucleus, roughness: 0.34, metalness: 0.08, clearcoat: 0.45, clearcoatRoughness: 0.20
    });
    const matMetal = makeMat('mat_neuron_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_neuron_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_neuron_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.08, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matImpulse = makeMat('mat_neuron_impulse', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neural_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_neuron_soma) matByName.mat_neuron_soma.color.set(p.soma);
        if (matByName.mat_neuron_myelin) matByName.mat_neuron_myelin.color.set(p.myelin);
        if (matByName.mat_neuron_schwann) matByName.mat_neuron_schwann.color.set(p.schwann);
        if (matByName.mat_neuron_nucleus) matByName.mat_neuron_nucleus.color.set(p.nucleus);
        if (matByName.mat_neuron_glass) matByName.mat_neuron_glass.color.set(p.glass);
        if (matByName.mat_neuron_impulse) {
            matByName.mat_neuron_impulse.color.set(g);
            setDayEmissive(matByName.mat_neuron_impulse, g, 0.32);
            setNightEmissive(matByName.mat_neuron_impulse, g, 1.55);
        }
    });

    // Helper curve evaluator for organic S-curved axon path in animGroup space
    const evalAxonPt = (u) => {
        const x = L.axonStartX + u * L.axonSpan;
        const y = L.neuronY + Math.sin(u * Math.PI * 1.15) * 0.048 * S - u * 0.022 * S;
        const z = Math.sin(u * Math.PI * 1.65) * 0.042 * S;
        return [x, y, z];
    };

    // 1. Optional Educational Lab Pedestal + Spec Plaque + Stanchions
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'neuron_lab_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0.08 * S, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const deckTrim = makeMesh(
            'neuron_plinth_deck_trim',
            makeRoundedBox(L.plinthW - 0.06 * S, 0.022 * S, L.plinthD - 0.06 * S, 0.012 * S, 2, roleProfile.smoothness),
            matMetal
        );
        deckTrim.position.set(0.08 * S, L.plinthH + 0.006 * S, 0);
        animGroup.add(deckTrim);

        const footGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`neuron_plinth_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(0.08 * S + sx * (L.plinthW * 0.41), 0.012 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Front educational spec plaque mounted flush on +Z face via mountOnBounds + mountSurfaceDecal
        const plaqueBezel = markNamedPart(makeMesh(
            'neuron_spec_plaque_bezel',
            makeRoundedBox(0.42 * S, 0.095 * S, 0.036 * S, 0.010 * S, 2, 2.55),
            matMetal
        ));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_neuron_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121822';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('MOTOR NEURON', 28, 66, w - 140);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 20px sans-serif';
            ctx2d.fillText('SOMA · MYELIN · SYNAPSE', 28, 108, w - 140);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w - 115, 84);
            ctx2d.lineTo(w - 92, 84);
            ctx2d.lineTo(w - 82, 42);
            ctx2d.lineTo(w - 68, 108);
            ctx2d.lineTo(w - 56, 84);
            ctx2d.lineTo(w - 28, 84);
            ctx2d.stroke();
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('neuron_spec_plaque_face', plaqueBezel, matPlaque, [0.37 * S, 0.072 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Rear technical recess for back_34 visual richness
        const rearPanel = makeMesh(
            'neuron_plinth_rear_bay',
            makeRecessedPanel(0.46 * S, 0.078 * S, 0.032 * S, 0.018 * S, 0.016 * S, 0.006 * S),
            matMetal
        );
        rearPanel.rotation.y = Math.PI;
        rearPanel.position.set(0.08 * S, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.006 * S);
        animGroup.add(rearPanel);

        // Twin brushed-steel lab stanchions supporting Soma and distal Axon
        const collarProfile = [
            [0, 0], [0.052 * S, 0], [0.052 * S, 0.014 * S],
            [0.032 * S, 0.022 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]
        ];
        const collarGeo = makeLatheProfile(collarProfile, lodSeg(14, 10));

        const somaBasePos = [L.somaX, L.plinthH + 0.012 * S, 0];
        const somaTopPos = [L.somaX, L.neuronY - L.rSoma * 0.72, 0];
        makeStrutBetween('neuron_stanchion_soma', somaBasePos, somaTopPos, [0.018 * S, 0.014 * S], matMetal, {
            embedA: 0.020 * S, embedB: 0.024 * S, radialSeg: lodSeg(10, 8), parent: animGroup
        });
        const somaCollar = makeMesh('neuron_stanchion_soma_collar', collarGeo, matMetal);
        somaCollar.position.set(L.somaX, L.plinthH + 0.010 * S, 0);
        animGroup.add(somaCollar);

        const axonSupportPt = evalAxonPt(0.76);
        const axonBasePos = [axonSupportPt[0], L.plinthH + 0.012 * S, axonSupportPt[2]];
        const axonTopPos = [axonSupportPt[0], axonSupportPt[1] - L.rAxon * 0.6, axonSupportPt[2]];
        makeStrutBetween('neuron_stanchion_axon', axonBasePos, axonTopPos, [0.016 * S, 0.012 * S], matMetal, {
            embedA: 0.020 * S, embedB: 0.018 * S, radialSeg: lodSeg(10, 8), parent: animGroup
        });
        const axonCollar = makeMesh('neuron_stanchion_axon_collar', collarGeo, matMetal);
        axonCollar.position.set(axonSupportPt[0], L.plinthH + 0.010 * S, axonSupportPt[2]);
        animGroup.add(axonCollar);

        const cradleGeo = new THREE.TorusGeometry(L.rAxon * 1.45, 0.009 * S, 8, 16, Math.PI * 1.15);
        const axonCradle = makeMesh('neuron_axon_cradle', cradleGeo, matMetal);
        axonCradle.position.set(axonSupportPt[0], axonSupportPt[1] - 0.004 * S, axonSupportPt[2]);
        axonCradle.rotation.set(0, Math.PI * 0.5, Math.PI * 0.92);
        animGroup.add(axonCradle);

        collarGeo.dispose();
        cradleGeo.dispose();
    }

    // 2. Soma (Cell Body), Cutaway Cytoplasm Window & Nucleus Core Pivot
    const somaPos = [L.somaX, L.neuronY, 0];
    const somaMesh = markNamedPart(makeMesh(
        'neuron_soma_body',
        makeSmoothBlob(L.rSoma, {
            wSeg: lodSeg(18, 12), hSeg: lodSeg(14, 10),
            amp: 0.075, freq: 2.3, scaleX: 1.08, scaleY: 0.98, scaleZ: 0.90, seed: 42
        }),
        matSoma
    ));
    somaMesh.position.set(somaPos[0], somaPos[1], somaPos[2]);
    animGroup.add(somaMesh);

    // Sculpted anatomical cutaway bezel + translucent dome on front +Z face
    const rimGeo = new THREE.TorusGeometry(L.rSoma * 0.58, 0.016 * S, 10, lodSeg(22, 14));
    const cutawayRim = makeMesh('neuron_soma_cutaway_rim', rimGeo, matSchwann);
    cutawayRim.position.set(somaPos[0], somaPos[1], somaPos[2] + L.rSoma * 0.72);
    animGroup.add(cutawayRim);
    rimGeo.dispose();

    const domeGeo = new THREE.SphereGeometry(L.rSoma * 0.56, lodSeg(16, 10), lodSeg(10, 8), 0, Math.PI * 2, 0, Math.PI * 0.48);
    const cutawayGlass = makeMesh('neuron_cytoplasm_window', domeGeo, matGlass, false);
    cutawayGlass.rotation.x = Math.PI * 0.5;
    cutawayGlass.position.set(somaPos[0], somaPos[1], somaPos[2] + L.rSoma * 0.68);
    animGroup.add(cutawayGlass);
    domeGeo.dispose();

    // Nucleus & Nucleolus inside core_pivot (visible through front cutaway + subtle idle spin)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [somaPos[0], somaPos[1], somaPos[2] + L.rSoma * 0.48], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.7 }
    }));
    const nucleusMesh = makeMesh(
        'neuron_nucleus',
        makeSmoothBlob(L.rNucleus, { wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.05, freq: 2.8, seed: 11 }),
        matNucleus
    );
    const nucleolusMesh = makeMesh(
        'neuron_nucleolus_core',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rNucleolus, 0))),
        matImpulse,
        false
    );
    nucleolusMesh.position.set(0, 0, L.rNucleus * 0.85);
    corePivot.add(nucleusMesh, nucleolusMesh);

    // Organelles / Nissl bodies embedded around soma (including rear for back_34 detail)
    const organelleGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.45, scaleY: 0.82, scaleZ: 0.82, seed: 7 });
    const organelleCoords = [
        [0.08 * S, 0.07 * S, -0.12 * S, 0.3, 0.5, 0.2],
        [-0.09 * S, -0.06 * S, -0.11 * S, -0.2, 0.8, -0.4],
        [-0.06 * S, 0.11 * S, 0.08 * S, 0.4, -0.3, 0.5],
        [0.07 * S, -0.10 * S, 0.09 * S, -0.5, 0.2, 0.3]
    ];
    for (let i = 0; i < organelleCoords.length; i++) {
        const oc = organelleCoords[i];
        const org = makeMesh(`neuron_organelle_${i + 1}`, organelleGeo, i % 2 === 0 ? matSchwann : matNucleus);
        org.position.set(somaPos[0] + oc[0], somaPos[1] + oc[1], somaPos[2] + oc[2]);
        org.rotation.set(oc[3], oc[4], oc[5]);
        animGroup.add(org);
    }
    organelleGeo.dispose();

    // 3. Branching 3D Dendritic Tree radiating from Soma
    const budGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
    for (let i = 0; i < dendriteCount; i++) {
        const frac = dendriteCount > 1 ? i / (dendriteCount - 1) : 0.5;
        // Fan dendrites across -X hemisphere & top/bottom/rear-front arc, leaving +X clear for Axon Hillock
        const theta = Math.PI * 0.34 + frac * Math.PI * 1.32;
        const zTilt = Math.sin(i * 2.15 + 0.6) * 0.55;
        const dirX = Math.cos(theta);
        const dirY = Math.sin(theta) * Math.cos(zTilt);
        const dirZ = Math.sin(zTilt) * 0.72;
        const lenNorm = Math.hypot(dirX, dirY, dirZ) || 1;
        const ux = dirX / lenNorm;
        const uy = dirY / lenNorm;
        const uz = dirZ / lenNorm;

        const dLen = (0.24 + (i % 3) * 0.045 + (rand() - 0.5) * 0.025) * S;
        const p0 = [somaPos[0] + ux * (L.rSoma * 0.72), somaPos[1] + uy * (L.rSoma * 0.72), somaPos[2] + uz * (L.rSoma * 0.72)];
        const p1 = [
            somaPos[0] + ux * (L.rSoma + dLen * 0.48) + (rand() - 0.5) * 0.028 * S,
            somaPos[1] + uy * (L.rSoma + dLen * 0.48) + (rand() - 0.5) * 0.028 * S,
            somaPos[2] + uz * (L.rSoma + dLen * 0.48) + (rand() - 0.5) * 0.025 * S
        ];
        const p2 = [
            somaPos[0] + ux * (L.rSoma + dLen),
            somaPos[1] + uy * (L.rSoma + dLen),
            somaPos[2] + uz * (L.rSoma + dLen)
        ];

        const dendGeo = makeTaperedTube([p0, p1, p2], [0.044 * S, 0.022 * S, 0.011 * S], lodSeg(9, 6), lodSeg(7, 6), { capEnds: true });
        animGroup.add(makeMesh(`neuron_dendrite_${i + 1}`, dendGeo, matSoma));

        // Secondary forked twigs for organic branching silhouette
        for (const sgn of [-1, 1]) {
            const perpX = -uy * sgn * 0.55 + ux * 0.78;
            const perpY = ux * sgn * 0.55 + uy * 0.78;
            const perpZ = uz * 0.65 + sgn * 0.38;
            const pLen = Math.hypot(perpX, perpY, perpZ) || 1;
            const twigLen = (0.11 + (i % 2) * 0.025) * S;
            const tEnd = [
                p2[0] + (perpX / pLen) * twigLen,
                p2[1] + (perpY / pLen) * twigLen,
                p2[2] + (perpZ / pLen) * twigLen
            ];
            const tMid = [
                (p2[0] + tEnd[0]) * 0.5,
                (p2[1] + tEnd[1]) * 0.5 + 0.012 * S * sgn,
                (p2[2] + tEnd[2]) * 0.5
            ];
            const twigGeo = makeTaperedTube([p1, p2, tMid, tEnd], [0.018 * S, 0.012 * S, 0.009 * S, 0.005 * S], lodSeg(7, 5), 6, { capEnds: true });
            animGroup.add(makeMesh(`neuron_dendrite_${i + 1}_twig_${sgn > 0 ? 'a' : 'b'}`, twigGeo, matSoma));

            if (sgn > 0) {
                const bud = makeMesh(`neuron_receptor_bud_${i + 1}`, budGeo, matImpulse, false);
                bud.position.set(tEnd[0], tEnd[1], tEnd[2]);
                animGroup.add(bud);
            }
        }
    }
    budGeo.dispose();

    // 4. Axon Hillock & Continuous Core Axon Shaft
    const axonPts = [];
    const axonRadii = [];
    const axonSamples = 14;
    for (let i = 0; i <= axonSamples; i++) {
        const u = i / axonSamples;
        axonPts.push(evalAxonPt(u));
        const hillockBoost = u < 0.18 ? (1 - u / 0.18) * 0.048 * S : 0;
        axonRadii.push(L.rAxon + hillockBoost);
    }
    const axonCore = markNamedPart(makeMesh(
        'neuron_axon_core',
        makeTaperedTube(axonPts, axonRadii, lodSeg(22, 14), lodSeg(8, 6), { capEnds: true }),
        matSoma
    ));
    animGroup.add(axonCore);

    // 5. Myelin Sheath Segments (Schwann Cells) + Nodes of Ranvier
    const halfM = L.myelinLen * 0.5;
    const myelinProfile = [
        [0, -halfM],
        [L.rMyelin * 0.58, -halfM],
        [L.rMyelin * 0.94, -halfM * 0.78],
        [L.rMyelin, -halfM * 0.35],
        [L.rMyelin, halfM * 0.35],
        [L.rMyelin * 0.94, halfM * 0.78],
        [L.rMyelin * 0.58, halfM],
        [0, halfM]
    ];
    const myelinGeo = makeLatheProfile(myelinProfile, lodSeg(14, 10));
    const schwannGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.4, scaleY: 0.75, scaleZ: 0.95, seed: 19 });
    const nodeRingGeo = new THREE.TorusGeometry(L.rAxon * 1.18, 0.008 * S, 8, 16);

    const upVec = new THREE.Vector3(0, 1, 0);
    const tangentVec = new THREE.Vector3();
    const quatTmp = new THREE.Quaternion();

    for (let m = 0; m < myelinCount; m++) {
        const uCenter = 0.14 + ((m + 0.5) / myelinCount) * 0.78;
        const pC = evalAxonPt(uCenter);
        const pPrev = evalAxonPt(Math.max(0, uCenter - 0.02));
        const pNext = evalAxonPt(Math.min(1, uCenter + 0.02));
        tangentVec.set(pNext[0] - pPrev[0], pNext[1] - pPrev[1], pNext[2] - pPrev[2]).normalize();
        quatTmp.setFromUnitVectors(upVec, tangentVec);

        const sheath = markNamedPart(makeMesh(`neuron_myelin_sheath_${m + 1}`, myelinGeo, matMyelin));
        sheath.position.set(pC[0], pC[1], pC[2]);
        sheath.quaternion.copy(quatTmp);
        animGroup.add(sheath);

        // Alternating Schwann cell nucleus bump on outer sheath surface
        const bumpAng = m * 1.65 + 0.4;
        const schwann = makeMesh(`neuron_schwann_nucleus_${m + 1}`, schwannGeo, matSchwann);
        schwann.position.set(
            pC[0],
            pC[1] + Math.cos(bumpAng) * (L.rMyelin * 0.84),
            pC[2] + Math.sin(bumpAng) * (L.rMyelin * 0.84)
        );
        schwann.quaternion.copy(quatTmp);
        animGroup.add(schwann);

        // Node of Ranvier glowing action-potential collar between adjacent myelin segments
        if (m < myelinCount - 1) {
            const uGap = 0.14 + ((m + 1.0) / myelinCount) * 0.78;
            const pG = evalAxonPt(uGap);
            const nodeRing = makeMesh(`neuron_ranvier_node_${m + 1}`, nodeRingGeo, matImpulse, false);
            nodeRing.position.set(pG[0], pG[1], pG[2]);
            nodeRing.rotation.y = Math.PI * 0.5;
            animGroup.add(nodeRing);
        }
    }
    myelinGeo.dispose();
    schwannGeo.dispose();
    nodeRingGeo.dispose();

    // 6. Axon Terminals & Synaptic Boutons (3D distal bouquet on +X)
    const termOrigin = evalAxonPt(0.97);
    const boutonGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.25, scaleY: 0.95, scaleZ: 0.95, seed: 31 });
    const vesicleGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const termAngles = [
        [0.0, 0.0],
        [0.52, 0.35],
        [-0.50, 0.38],
        [0.32, -0.52],
        [-0.34, -0.48]
    ];
    for (let t = 0; t < termAngles.length; t++) {
        const pitch = termAngles[t][0];
        const yaw = termAngles[t][1];
        const tLen = (0.165 + (t % 2) * 0.025) * S;
        const dx = Math.cos(pitch) * Math.cos(yaw);
        const dy = Math.sin(pitch);
        const dz = Math.cos(pitch) * Math.sin(yaw);
        const pMid = [termOrigin[0] + dx * tLen * 0.55, termOrigin[1] + dy * tLen * 0.45, termOrigin[2] + dz * tLen * 0.45];
        const pEnd = [termOrigin[0] + dx * tLen, termOrigin[1] + dy * tLen, termOrigin[2] + dz * tLen];

        const termGeo = makeTaperedTube([termOrigin, pMid, pEnd], [0.020 * S, 0.013 * S, 0.010 * S], lodSeg(7, 5), 6, { capEnds: true });
        animGroup.add(makeMesh(`neuron_axon_terminal_${t + 1}`, termGeo, matSoma));

        const bouton = makeMesh(`neuron_synaptic_bouton_${t + 1}`, boutonGeo, matNucleus);
        bouton.position.set(pEnd[0], pEnd[1], pEnd[2]);
        animGroup.add(bouton);

        const vesicle = makeMesh(`neuron_synapse_impulse_${t + 1}`, vesicleGeo, matImpulse, false);
        vesicle.position.set(pEnd[0] + dx * 0.032 * S, pEnd[1] + dy * 0.032 * S, pEnd[2] + dz * 0.032 * S);
        animGroup.add(vesicle);
    }
    boutonGeo.dispose();
    vesicleGeo.dispose();

    // 7. Orbiting Bio-Telemetry Action-Potential Ring around Soma (ring_1_pivot)
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, somaPos, {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.65 }
    }));
    const orbitGeo = new THREE.TorusGeometry(L.rOrbitRing, 0.008 * S, 8, lodSeg(28, 18));
    const orbitRing = makeMesh('neuron_impulse_orbit_ring', orbitGeo, matMetal, false);
    orbitRing.rotation.set(0.42, 0.18, 0.28);
    orbitRing.userData.allowFloat = true;
    ringPivot.add(orbitRing);

    const ionGeo = new THREE.SphereGeometry(0.019 * S, 8, 6);
    for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2;
        const ion = makeMesh(`neuron_orbit_ion_${k + 1}`, ionGeo, matImpulse, false);
        ion.position.set(Math.cos(ang) * L.rOrbitRing, Math.sin(ang) * L.rOrbitRing, 0);
        ion.userData.allowFloat = true;
        orbitRing.add(ion);
    }
    orbitGeo.dispose();
    ionGeo.dispose();

    addSocket('label_anchor', animGroup, [somaPos[0], somaPos[1] + L.rSoma + 0.16 * S, somaPos[2]], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_neuron_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
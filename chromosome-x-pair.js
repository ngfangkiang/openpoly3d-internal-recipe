// Asset: chromosome_x_pair | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Homologous 46,XX Chromosome X Pair with submetacentric p/q chromatids, G-banding, kinetochore collars, and clinical display plinth.
// Rig: handheld_showcase | Core nexus + orbital gene-locus ring + telemetry plaque.

export const meta = {
    id: 'chromosome_x_pair',
    name: 'Chromosome X Pair',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'educational_model', 'orbital_icon'],
    sceneTags: ['science', 'biology', 'genetics', 'chromosome', 'education', 'lab', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_cyan', options: ['clinical_cyan', 'fluorescent_fish', 'royal_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armThickness: { type: 'number', group: 'proportion', default: 0.066, min: 0.052, max: 0.084, step: 0.008 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Lab XX Pair', values: { colorway: 'clinical_cyan', accentColor: '', armThickness: 0.066, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bench Model', values: { colorway: 'royal_ivory', accentColor: '', armThickness: 0.054, hasPedestal: true, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Karyotype Display', values: { colorway: 'fluorescent_fish', accentColor: '', armThickness: 0.082, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'FISH Fluorescence Night', values: { colorway: 'fluorescent_fish', accentColor: '#00E5FF', armThickness: 0.070, hasPedestal: true, hasOrbitRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Floating Specimen Pair', values: { colorway: 'clinical_cyan', accentColor: '#FF3B6B', armThickness: 0.066, hasPedestal: false, hasOrbitRing: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dna_double_helix', 'plant_cell_cross_section', 'microscope_lab_showcase', 'atom_bohr_orbital'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds, makeGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_cyan', 'fluorescent_fish', 'royal_ivory'], 'clinical_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armThickness = clamp(options.armThickness, 0.052, 0.084, 0.066);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armThickness, hasPedestal, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        clinical_cyan: {
            chromoA: '#2F6FD6',
            chromoB: '#4FA8C8',
            band: '#233247',
            enamel: '#EBF1F6',
            plinth: '#262C36',
            metal: '#B8C4D0',
            glow: '#00E5FF'
        },
        fluorescent_fish: {
            chromoA: '#6E4BC4',
            chromoB: '#C93B6B',
            band: '#1E1A2E',
            enamel: '#DCE3EC',
            plinth: '#1D212B',
            metal: '#A6B4C4',
            glow: '#FF3B6B'
        },
        royal_ivory: {
            chromoA: '#3B8C5A',
            chromoB: '#5B9A8B',
            band: '#2D3A34',
            enamel: '#F5EFE4',
            plinth: '#2E2722',
            metal: '#D4A24C',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        rArm: armThickness * S,
        pLen: 0.30 * S,
        qLen: 0.48 * S,
        cenSep: armThickness * 0.62 * S,
        pSpread: 0.145 * S,
        qSpread: 0.185 * S,
        pairHalfX: 0.255 * S,
        plinthW: 0.86 * S,
        plinthBaseH: 0.085 * S,
        plinthDeckH: 0.065 * S,
        plinthD: 0.50 * S,
        cenY: hasPedestal ? 0.77 * S : 0.08 * S,
        rOrbit: 0.56 * S,
        rCore: 0.072 * S
    });

    const matChromoA = makeMat('mat_chromo_maternal', 'primary_surface', {
        color: pal.chromoA, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.55, aoMode: 'warm'
    });
    const matChromoB = makeMat('mat_chromo_paternal', 'primary_surface', {
        color: pal.chromoB, roughness: 0.40, metalness: 0.06, hdrClearcoat: 0.50, aoMode: 'warm'
    });
    const matBand = makeMat('mat_chromo_gband', 'secondary_trim', {
        color: pal.band, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matEnamel = makeMat('mat_lab_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.45
    });
    const matPlinth = makeMat('mat_lab_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_lab_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTelomere = makeMat('mat_chromo_telomere', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matGlow = makeMat('mat_locus_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chromo_maternal) matByName.mat_chromo_maternal.color.set(p.chromoA);
        if (matByName.mat_chromo_paternal) matByName.mat_chromo_paternal.color.set(p.chromoB);
        if (matByName.mat_chromo_gband) matByName.mat_chromo_gband.color.set(p.band);
        if (matByName.mat_lab_enamel) matByName.mat_lab_enamel.color.set(p.enamel);
        if (matByName.mat_lab_plinth) matByName.mat_lab_plinth.color.set(p.plinth);
        if (matByName.mat_lab_metal) matByName.mat_lab_metal.color.set(p.metal);
        if (matByName.mat_chromo_telomere) {
            matByName.mat_chromo_telomere.color.set(g);
            setDayEmissive(matByName.mat_chromo_telomere, g, 0.20);
            setNightEmissive(matByName.mat_chromo_telomere, g, 1.15);
        }
        if (matByName.mat_locus_glow) {
            matByName.mat_locus_glow.color.set(g);
            setDayEmissive(matByName.mat_locus_glow, g, 0.35);
            setNightEmissive(matByName.mat_locus_glow, g, 1.50);
        }
    });

    const evalChromatid = (side, u, zTwist) => {
        const totalH = L.pLen + L.qLen;
        const y = -L.qLen + u * totalH;
        let x = 0;
        let z = 0;
        if (y >= 0) {
            const t = y / L.pLen;
            x = side * (L.cenSep + L.pSpread * Math.pow(t, 1.18));
            z = zTwist * Math.sin(t * Math.PI * 0.85) * 0.028 * S;
        } else {
            const t = -y / L.qLen;
            x = side * (L.cenSep + L.qSpread * Math.pow(t, 1.12));
            z = -zTwist * Math.sin(t * Math.PI * 0.85) * 0.036 * S;
        }
        return [x, y, z];
    };

    const upZ = new THREE.Vector3(0, 0, 1);
    const bandUList = [0.16, 0.36, 0.82];
    const bandGeo = new THREE.TorusGeometry(L.rArm * 0.96, L.rArm * 0.23, 8, 16);
    const teloGeo = new THREE.SphereGeometry(L.rArm * 1.05, 12, 8);
    const cenCollarGeo = new THREE.TorusGeometry(L.cenSep + L.rArm * 0.72, L.rArm * 0.34, 10, 20);
    const kinPlateGeo = makeRoundedBox(L.cenSep * 2.1 + L.rArm * 0.95, L.rArm * 1.15, L.rArm * 0.45, L.rArm * 0.16, 2, roleProfile.smoothness);
    const kinDotGeo = new THREE.SphereGeometry(L.rArm * 0.26, 8, 6);

    const buildSingleChromosome = (tag, centerPos, rotXYZ, matBody, zTwist) => {
        const grp = markNamedPart(makeGroup(`chromosome_x_${tag}`));
        grp.position.set(centerPos[0], centerPos[1], centerPos[2]);
        grp.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);

        for (const side of [-1, 1]) {
            const sTag = side < 0 ? 'l' : 'r';
            const pts = [];
            const radii = [];
            const steps = 14;
            for (let i = 0; i <= steps; i++) {
                const u = i / steps;
                pts.push(evalChromatid(side, u, zTwist));
                const yFrac = Math.abs((-L.qLen + u * (L.pLen + L.qLen)) / L.qLen);
                const pinch = 0.84 + 0.20 * Math.min(1.0, yFrac * 3.2);
                const tipSoft = (u < 0.06 || u > 0.94) ? 0.92 : 1.0;
                radii.push(L.rArm * pinch * tipSoft);
            }
            const chromatidGeo = makeTaperedTube(pts, radii, 18, 12, { capEnds: true });
            const chromatidMesh = makeMesh(`chromo_${tag}_chromatid_${sTag}`, chromatidGeo, matBody);
            grp.add(chromatidMesh);

            for (let b = 0; b < bandUList.length; b++) {
                const u = bandUList[b];
                const pA = evalChromatid(side, Math.max(0, u - 0.02), zTwist);
                const pC = evalChromatid(side, u, zTwist);
                const pB = evalChromatid(side, Math.min(1, u + 0.02), zTwist);
                const tangent = new THREE.Vector3(pB[0] - pA[0], pB[1] - pA[1], pB[2] - pA[2]).normalize();
                const bandMesh = makeMesh(`chromo_${tag}_band_${sTag}_${b + 1}`, bandGeo, matBand);
                bandMesh.position.set(pC[0], pC[1], pC[2]);
                bandMesh.quaternion.setFromUnitVectors(upZ, tangent);
                grp.add(bandMesh);
            }

            for (const [tipName, tipU] of [['q_tip', 0.0], ['p_tip', 1.0]]) {
                const tp = evalChromatid(side, tipU, zTwist);
                const cap = makeMesh(`chromo_${tag}_telomere_${sTag}_${tipName}`, teloGeo, matTelomere);
                cap.position.set(tp[0], tp[1], tp[2]);
                grp.add(cap);
            }
        }

        const cenCollar = makeMesh(`chromo_${tag}_centromere_ring`, cenCollarGeo, matMetal);
        cenCollar.rotation.x = Math.PI * 0.5;
        cenCollar.scale.set(1.18, 0.78, 1.0);
        grp.add(cenCollar);

        for (const [fTag, zSign] of [['front', 1], ['back', -1]]) {
            const plate = makeMesh(`chromo_${tag}_kinetochore_${fTag}`, kinPlateGeo, matMetal);
            plate.position.set(0, 0, zSign * (L.rArm * 0.74));
            grp.add(plate);
            const dot = makeMesh(`chromo_${tag}_locus_dot_${fTag}`, kinDotGeo, matGlow, false);
            dot.position.set(0, 0, zSign * (L.rArm * 0.96));
            grp.add(dot);
        }

        animGroup.add(grp);
        return grp;
    };

    const leftCenter = [-L.pairHalfX, L.cenY + 0.018 * S, 0.015 * S];
    const rightCenter = [L.pairHalfX, L.cenY - 0.012 * S, -0.015 * S];
    buildSingleChromosome('maternal', leftCenter, [0.04, 0.16, 0.06], matChromoA, 1);
    buildSingleChromosome('paternal', rightCenter, [-0.03, -0.18, -0.07], matChromoB, -1);

    bandGeo.dispose();
    teloGeo.dispose();
    cenCollarGeo.dispose();
    kinPlateGeo.dispose();
    kinDotGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cenY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.75 }
    }));
    const coreGem = makeMesh('synapsis_core_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))), matGlow, false);
    coreGem.userData.allowFloat = true;
    const coreFrameGeo = new THREE.TorusGeometry(L.rCore * 1.48, 0.011 * S, 8, 20);
    const coreFrame = makeMesh('synapsis_core_gimbal', coreFrameGeo, matMetal);
    coreFrame.rotation.set(0.55, 0.25, 0);
    coreFrame.userData.allowFloat = true;
    corePivot.add(coreGem, coreFrame);
    coreFrameGeo.dispose();

    if (hasPedestal) {
        const plinthBase = markNamedPart(makeMesh(
            'lab_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinthBase.position.set(0, L.plinthBaseH * 0.5 + 0.012 * S, 0);
        animGroup.add(plinthBase);

        const plinthDeck = markNamedPart(makeMesh(
            'lab_plinth_deck',
            makeRoundedBox(L.plinthW * 0.92, L.plinthDeckH, L.plinthD * 0.88, 0.022 * S, 3, roleProfile.smoothness),
            matEnamel
        ));
        plinthDeck.position.set(0, L.plinthBaseH + 0.012 * S + L.plinthDeckH * 0.5 - 0.006 * S, 0);
        animGroup.add(plinthDeck);

        const deckTopY = L.plinthBaseH + 0.012 * S + L.plinthDeckH - 0.006 * S;

        const trayRecess = makeMesh(
            'lab_plinth_sample_tray',
            makeRecessedPanel(L.plinthW * 0.72, 0.024 * S, L.plinthD * 0.58, 0.028 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' }),
            matPlinth
        );
        trayRecess.position.set(0, deckTopY + 0.006 * S, 0);
        animGroup.add(trayRecess);

        const rearVent = makeMesh(
            'lab_plinth_rear_vent',
            makeRecessedPanel(L.plinthW * 0.46, L.plinthBaseH * 0.62, 0.028 * S, 0.018 * S, 0.014 * S, 0.005 * S),
            matMetal
        );
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.plinthBaseH * 0.52 + 0.012 * S, -(L.plinthD * 0.5 + 0.004 * S));
        animGroup.add(rearVent);

        const footGeo = makeRoundedBox(0.10 * S, 0.024 * S, 0.10 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`lab_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * L.plinthW * 0.40, 0.012 * S, sz * L.plinthD * 0.36);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const collarGeo = makeRoundedBox(0.088 * S, 0.028 * S, 0.088 * S, 0.012 * S, 2, roleProfile.smoothness);
        for (const [mTag, cPos] of [['maternal', leftCenter], ['paternal', rightCenter]]) {
            const baseAnchor = [cPos[0], deckTopY, cPos[2]];
            const topAnchor = [cPos[0], cPos[1] - L.rArm * 0.45, cPos[2]];
            makeStrutBetween(`lab_mount_rod_${mTag}`, baseAnchor, topAnchor, [0.018 * S, 0.014 * S], matMetal, {
                embedA: 0.022 * S, embedB: 0.032 * S, radialSeg: 10, parent: animGroup
            });
            const botCollar = makeMesh(`lab_mount_collar_bot_${mTag}`, collarGeo, matMetal);
            botCollar.position.set(cPos[0], deckTopY + 0.014 * S, cPos[2]);
            animGroup.add(botCollar);
        }
        collarGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'lab_spec_plaque_bezel',
            makeRoundedBox(0.38 * S, 0.082 * S, 0.038 * S, 0.010 * S, 2, roleProfile.smoothness),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinthBase, '+z', 0.010 * S, [0, 0.016 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_chromo_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#101620';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('46,XX · CHROMOSOME X PAIR', 28, 56, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 22px monospace';
            ctx2d.fillText('p22.3  |  CEN  |  q28  ·  156 Mbp', 28, 100, w - 56);
            for (let i = 0; i < 8; i++) {
                ctx2d.fillStyle = i % 2 === 0 ? glowHex : '#6B7E96';
                ctx2d.fillRect(28 + i * 56, 120, 42, 16);
            }
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('lab_spec_plaque_face', plaqueHousing, matPlaque, [0.34 * S, 0.062 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    } else {
        makeStrutBetween('synapsis_tether_bridge', leftCenter, rightCenter, [0.014 * S, 0.014 * S], matMetal, {
            embed: 0.032 * S, radialSeg: 10, parent: animGroup
        });
    }

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.cenY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const rOuterGeo = new THREE.TorusGeometry(L.rOrbit, 0.014 * S, 8, 28);
        const outerRing = makeMesh('locus_orbit_ring_outer', rOuterGeo, matMetal);
        outerRing.rotation.set(1.22, 0.18, 0.24);
        outerRing.userData.allowFloat = true;
        ringPivot.add(outerRing);
        rOuterGeo.dispose();

        const rInnerGeo = new THREE.TorusGeometry(L.rOrbit * 0.84, 0.009 * S, 8, 24);
        const innerRing = makeMesh('locus_orbit_ring_inner', rInnerGeo, matTelomere, false);
        innerRing.rotation.set(1.88, -0.22, -0.32);
        innerRing.userData.allowFloat = true;
        ringPivot.add(innerRing);
        rInnerGeo.dispose();

        const orbGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
        const orbAngles = [0.4, 2.0, 3.6, 5.2];
        for (let i = 0; i < orbAngles.length; i++) {
            const ang = orbAngles[i];
            const orb = makeMesh(`locus_marker_orb_${i + 1}`, orbGeo, matGlow, false);
            orb.position.set(
                Math.cos(ang) * L.rOrbit,
                Math.sin(ang) * L.rOrbit * 0.34,
                Math.sin(ang) * L.rOrbit * 0.92
            );
            orb.userData.allowFloat = true;
            ringPivot.add(orb);
        }
        orbGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.cenY + L.pLen + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_chromosome_x_pair', type: 'box', parentNode: animGroup, layer: 'prop' });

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
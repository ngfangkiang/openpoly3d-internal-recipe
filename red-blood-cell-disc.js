// Asset: red_blood_cell_disc | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: #9 web3d_showcase | Rig: handheld_showcase | Biconcave Erythrocyte Specimen
export const meta = {
    id: 'red_blood_cell_disc',
    name: 'Red Blood Cell Disc',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'science_specimen'],
    sceneTags: ['biology', 'medical', 'science', 'erythrocyte', 'blood_cell', 'lab', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arterial_crimson', options: ['arterial_crimson', 'venous_burgundy', 'lab_fluorescent'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.32, min: 0.22, max: 0.44, step: 0.02 },
        orbitCount: { type: 'integer', group: 'structure', default: 3, min: 0, max: 4, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arterial Oxygenated RBC',
            values: { colorway: 'arterial_crimson', accentColor: '', extrudeDepth: 0.32, orbitCount: 3, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Floating Minimal Cell',
            values: { colorway: 'arterial_crimson', accentColor: '', extrudeDepth: 0.24, orbitCount: 1, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Lab Display',
            values: { colorway: 'arterial_crimson', accentColor: '', extrudeDepth: 0.42, orbitCount: 4, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Fluorescent Lab Scan',
            values: { colorway: 'lab_fluorescent', accentColor: '#00E5FF', extrudeDepth: 0.34, orbitCount: 3, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Deoxygenated Venous Specimen',
            values: { colorway: 'venous_burgundy', accentColor: '#FF9E2C', extrudeDepth: 0.36, orbitCount: 0, hasPedestal: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['white_blood_cell_sphere', 'dna_double_helix_stand', 'bacteriophage_virus_model', 'mitochondria_cutaway_model'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arterial_crimson', 'venous_burgundy', 'lab_fluorescent'], 'arterial_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.22, 0.44, 0.32);
    const orbitCount = clampInt(options.orbitCount, 0, 4, 3);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, orbitCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        arterial_crimson: { cell: '#C92A38', pallor: '#E86A72', enamel: '#EBF0F5', metal: '#B8C4D0', plinth: '#262B34', o2: '#8FD3F4', glow: '#00E5FF' },
        venous_burgundy: { cell: '#7D1E32', pallor: '#B34D5E', enamel: '#E5E8EE', metal: '#9AA7B8', plinth: '#222630', o2: '#A8B8D0', glow: '#FF9E2C' },
        lab_fluorescent: { cell: '#D93860', pallor: '#FF7A98', enamel: '#DCE4EC', metal: '#586678', plinth: '#1D222B', o2: '#7CF0D8', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.arterial_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        hasPedestal,
        orbitCount,
        plinthW: 0.74 * S,
        plinthH: 0.14 * S,
        plinthD: 0.58 * S,
        deckH: 0.036 * S,
        stemH: 0.22 * S,
        rStem: 0.038 * S,
        rCell: 0.42 * S,
        discT: extrudeDepth * S,
        rOrbit: 0.56 * S,
        rAtom: 0.044 * S,
        rReceptor: 0.026 * S,
        rCore: 0.015 * S,
        cellCenterY: hasPedestal ? (0.14 + 0.036 + 0.22 + 0.42 * 0.92) * S : 0
    });

    const matMembrane = makeMat('mat_rbc_membrane', 'organic_skin', {
        color: pal.cell, roughness: 0.38, metalness: 0.04,
        hdrClearcoat: 0.58, hdrClearcoatRoughness: 0.18,
        microKind: 'leather', normalScale: 0.22, aoMode: 'warm', aoAxis: 'radial'
    });
    const matPallor = makeMat('mat_rbc_pallor', 'primary_surface', {
        color: pal.pallor, roughness: 0.46, metalness: 0.02, aoMode: 'warm'
    });
    const matEnamel = makeMat('mat_lab_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.50
    });
    const matMetal = makeMat('mat_lab_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_lab_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matO2 = makeMat('mat_o2_glass', 'glass_clear', {
        color: pal.o2, roughness: 0.12, metalness: 0.12, hdrClearcoat: 0.85
    });
    const matGlow = makeMat('mat_heme_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arterial_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rbc_membrane) matByName.mat_rbc_membrane.color.set(p.cell);
        if (matByName.mat_rbc_pallor) matByName.mat_rbc_pallor.color.set(p.pallor);
        if (matByName.mat_lab_enamel) matByName.mat_lab_enamel.color.set(p.enamel);
        if (matByName.mat_lab_metal) matByName.mat_lab_metal.color.set(p.metal);
        if (matByName.mat_lab_plinth) matByName.mat_lab_plinth.color.set(p.plinth);
        if (matByName.mat_o2_glass) matByName.mat_o2_glass.color.set(p.o2);
        if (matByName.mat_heme_glow) {
            matByName.mat_heme_glow.color.set(g);
            setDayEmissive(matByName.mat_heme_glow, g, 0.32);
            setNightEmissive(matByName.mat_heme_glow, g, 1.45);
        }
    });

    const evalHalfThick = (u) => {
        const u2 = u * u;
        const radTerm = Math.sqrt(Math.max(0, 1 - u2));
        return L.discT * 0.5 * radTerm * (0.26 + 1.82 * u2 - 1.08 * u2 * u2);
    };

    const rbcPairs = [];
    const halfSteps = 12;
    for (let i = 0; i <= halfSteps; i++) {
        const t = i / halfSteps;
        const u = Math.sin(t * Math.PI * 0.5);
        rbcPairs.push([u * L.rCell, -evalHalfThick(u)]);
    }
    for (let i = halfSteps - 1; i >= 0; i--) {
        const t = i / halfSteps;
        const u = Math.sin(t * Math.PI * 0.5);
        rbcPairs.push([u * L.rCell, evalHalfThick(u)]);
    }
    rbcPairs[0] = [0, -evalHalfThick(0)];
    rbcPairs[rbcPairs.length - 1] = [0, evalHalfThick(0)];

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cellCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: {
            spinRpm: 12, spinAxis: 'y',
            bobAmpMeters: L.hasPedestal ? 0 : 0.016 * S,
            bobHz: L.hasPedestal ? 0 : 0.75
        }
    }));

    const cellTilt = makeOffsetGroup(corePivot, 'cell_tilt_offset', { rot: [0.92, 0, -0.14] });
    const rbcBody = markNamedPart(makeMesh('rbc_biconcave_body', makeLatheProfile(rbcPairs, lodSeg(36, 20)), matMembrane));
    cellTilt.add(rbcBody);

    const pallorPairsFront = [[0, evalHalfThick(0) + 0.005 * S]];
    const pallorPairsBack = [[0, -evalHalfThick(0) - 0.005 * S]];
    for (let i = 1; i <= 5; i++) {
        const u = (i / 5) * 0.38;
        const h = evalHalfThick(u);
        pallorPairsFront.push([u * L.rCell, h + 0.005 * S]);
        pallorPairsBack.push([u * L.rCell, -h - 0.005 * S]);
    }
    pallorPairsFront.push([0.38 * L.rCell, evalHalfThick(0.38) - 0.006 * S], [0, evalHalfThick(0) - 0.006 * S]);
    pallorPairsBack.push([0.38 * L.rCell, -evalHalfThick(0.38) + 0.006 * S], [0, -evalHalfThick(0) + 0.006 * S]);
    pallorPairsBack.reverse();

    cellTilt.add(
        makeMesh('rbc_dimple_pallor_front', makeLatheProfile(pallorPairsFront, lodSeg(24, 14)), matPallor),
        makeMesh('rbc_dimple_pallor_back', makeLatheProfile(pallorPairsBack, lodSeg(24, 14)), matPallor)
    );

    const eqBandGeo = new THREE.TorusGeometry(L.rCell - 0.006 * S, 0.014 * S, 8, lodSeg(32, 18));
    const eqBand = makeMesh('rbc_equator_membrane_band', eqBandGeo, matPallor);
    eqBand.rotation.x = Math.PI * 0.5;
    cellTilt.add(eqBand);
    eqBandGeo.dispose();

    const receptorGeo = new THREE.SphereGeometry(L.rReceptor, 10, 8);
    const hemeCoreGeo = new THREE.SphereGeometry(L.rCore, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const receptor = makeMesh(`rbc_heme_receptor_${i}`, receptorGeo, matPallor);
        receptor.position.set(cx * (L.rCell - 0.012 * S), 0, cz * (L.rCell - 0.012 * S));
        receptor.scale.set(1.0, 0.72, 1.0);
        const corePip = makeMesh(`rbc_heme_core_${i}`, hemeCoreGeo, matGlow, false);
        corePip.position.set(cx * (L.rCell + 0.008 * S), 0, cz * (L.rCell + 0.008 * S));
        cellTilt.add(receptor, corePip);
    }
    receptorGeo.dispose();
    hemeCoreGeo.dispose();

    let plinthMesh = null;
    if (L.hasPedestal) {
        plinthMesh = markNamedPart(makeMesh(
            'lab_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinthMesh.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinthMesh);

        const deckMesh = markNamedPart(makeMesh(
            'lab_plinth_deck',
            makeRoundedBox(L.plinthW - 0.048 * S, L.deckH, L.plinthD - 0.048 * S, 0.016 * S, 2, roleProfile.smoothness),
            matEnamel
        ));
        deckMesh.position.set(0, L.plinthH + L.deckH * 0.5 - 0.004 * S, 0);
        animGroup.add(deckMesh);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`lab_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const rearVent = makeMesh('lab_plinth_rear_vent', makeRecessedPanel(0.36 * S, 0.072 * S, 0.032 * S, 0.016 * S, 0.018 * S, 0.005 * S), matMetal);
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.008 * S);
        animGroup.add(rearVent);

        const ledStrip = makeMesh('lab_plinth_led_strip', makeRoundedBox(0.34 * S, 0.014 * S, 0.024 * S, 0.005 * S, 2, 2.4), matGlow, false);
        ledStrip.position.set(0, L.plinthH + L.deckH - 0.003 * S, L.plinthD * 0.5 - 0.068 * S);
        animGroup.add(ledStrip);

        const plaqueHousing = markNamedPart(makeMesh('lab_plaque_bezel', makeRoundedBox(0.36 * S, 0.096 * S, 0.042 * S, 0.012 * S, 2, 2.55), matMetal));
        mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_lab_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F1520';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('ERYTHROCYTE · RBC', 28, 60, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 22px monospace';
            ctx2d.fillText('Ø 7.5 µm | BICONCAVE O2 DISC', 28, 102, w - 56);
            ctx2d.fillStyle = '#E86A72';
            ctx2d.fillRect(28, 122, w * 0.42, 12);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(28 + w * 0.45, 122, w * 0.24, 12);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
            nightUseAccent: true
        });
        mountSurfaceDecal('lab_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.072 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const deckTopY = L.plinthH + L.deckH - 0.004 * S;
        const stemTopY = L.cellCenterY - 0.015 * S;
        const stemPairs = [
            [0, deckTopY - 0.014 * S],
            [L.rStem * 1.65, deckTopY - 0.014 * S],
            [L.rStem * 1.45, deckTopY + 0.032 * S],
            [L.rStem * 0.92, deckTopY + 0.08 * S],
            [L.rStem * 0.78, stemTopY - 0.05 * S],
            [L.rStem * 1.05, stemTopY],
            [0, stemTopY]
        ];
        const stemMesh = markNamedPart(makeMesh('lab_stem_column', makeLatheProfile(stemPairs, lodSeg(20, 12)), matMetal));
        animGroup.add(stemMesh);

        const collarGeo = makeRoundedBox(0.18 * S, 0.030 * S, 0.18 * S, 0.012 * S, 2, roleProfile.smoothness);
        const collarBot = makeMesh('lab_stem_collar_bot', collarGeo, matEnamel);
        collarBot.position.set(0, deckTopY + 0.014 * S, 0);
        const collarMid = makeMesh('lab_stem_collar_mid', makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.009 * S, 2, roleProfile.smoothness), matPlinth);
        collarMid.position.set(0, deckTopY + L.stemH * 0.56, 0);
        animGroup.add(collarBot, collarMid);
        collarGeo.dispose();

        const cradleGeo = new THREE.TorusGeometry(L.rStem * 1.45, 0.014 * S, 8, 20);
        const cradleRing = makeMesh('lab_cradle_ring', cradleGeo, matEnamel);
        cradleRing.rotation.x = Math.PI * 0.5;
        cradleRing.position.set(0, deckTopY + L.stemH * 0.85, 0);
        animGroup.add(cradleRing);
        cradleGeo.dispose();

        for (const sx of [-1, 1]) {
            const fin = makeMesh(`lab_side_fin_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.092 * S, 0.24 * S, 0.009 * S, 2, roleProfile.smoothness), matMetal);
            fin.position.set(sx * (L.plinthW * 0.5 + 0.006 * S), L.plinthH * 0.52, 0);
            animGroup.add(fin);
        }
    }

    if (L.orbitCount > 0) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.cellCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const ringTilt = makeOffsetGroup(ringPivot, 'o2_orbit_tilt_offset', { rot: [0.36, 0, 0.22] });
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.015 * S, 10, lodSeg(32, 20));
        const ringMesh = markNamedPart(makeMesh('o2_orbit_ring', ringGeo, matMetal));
        ringMesh.rotation.x = Math.PI * 0.5;
        if (!L.hasPedestal) ringMesh.userData.allowFloat = true;
        ringTilt.add(ringMesh);
        ringGeo.dispose();

        if (L.hasPedestal) {
            const armBottomY = -(L.rCell * 0.92 + L.stemH * 0.44);
            makeStrutBetween('o2_orbit_support_arm', [0, armBottomY, 0], [0, -Math.sin(0.36) * L.rOrbit, Math.cos(0.36) * L.rOrbit], [0.014 * S, 0.012 * S], matMetal, {
                embed: 0.016 * S, radialSeg: 8, parent: ringPivot
            });
        }

        const atomGeo = new THREE.SphereGeometry(L.rAtom, 12, 10);
        const bondGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, L.rAtom * 1.5, 8);
        const pinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.032 * S, 8);
        for (let i = 0; i < L.orbitCount; i++) {
            const ang = (i / L.orbitCount) * Math.PI * 2 + 0.4;
            const cx = Math.cos(ang) * L.rOrbit;
            const cz = Math.sin(ang) * L.rOrbit;
            const tx = -Math.sin(ang);
            const tz = Math.cos(ang);
            const halfSep = L.rAtom * 0.72;

            const atomA = makeMesh(`o2_atom_a_${i}`, atomGeo, matO2);
            atomA.position.set(cx + tx * halfSep, 0.022 * S, cz + tz * halfSep);
            const atomB = makeMesh(`o2_atom_b_${i}`, atomGeo, matGlow, false);
            atomB.position.set(cx - tx * halfSep, 0.022 * S, cz - tz * halfSep);

            const bond = makeMesh(`o2_bond_${i}`, bondGeo, matMetal);
            bond.position.set(cx, 0.022 * S, cz);
            bond.rotation.set(0, -ang, Math.PI * 0.5);

            const pin = makeMesh(`o2_collar_pin_${i}`, pinGeo, matMetal);
            pin.position.set(cx, 0.010 * S, cz);

            if (!L.hasPedestal) {
                atomA.userData.allowFloat = true;
                atomB.userData.allowFloat = true;
                bond.userData.allowFloat = true;
                pin.userData.allowFloat = true;
            }
            ringTilt.add(atomA, atomB, bond, pin);
        }
        atomGeo.dispose();
        bondGeo.dispose();
        pinGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.cellCenterY + L.rCell + 0.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_rbc_showcase_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
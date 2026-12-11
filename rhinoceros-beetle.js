// Asset: rhinoceros_beetle | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi armored rhinoceros beetle with 6 articulated chitinous legs,
// bifurcated cephalic horn, thoracic horn, hinged elytra, and deployable hindwings.

export const meta = {
    id: 'rhinoceros_beetle',
    name: 'Rhinoceros Beetle',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.42,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['multiped_insect', 'articulated_elytra', 'horned_beetle'],
    sceneTags: ['insect', 'beetle', 'rhinoceros_beetle', 'kabutomushi', 'arthropod', 'chitin', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'obsidian_mahogany',
            options: ['obsidian_mahogany', 'emerald_scarab', 'gilded_hercules']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.40, max: 0.56, step: 0.04 },
        hornLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.70, max: 1.35, step: 0.05 },
        elytraSpread: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Kabuto Classic',
            values: { colorway: 'obsidian_mahogany', accentColor: '', bodyLength: 0.48, hornLength: 1.0, elytraSpread: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Beetle',
            values: { colorway: 'obsidian_mahogany', accentColor: '', bodyLength: 0.40, hornLength: 0.70, elytraSpread: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Hercules Flight',
            values: { colorway: 'gilded_hercules', accentColor: '', bodyLength: 0.56, hornLength: 1.35, elytraSpread: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Biolum Scarab',
            values: { colorway: 'emerald_scarab', accentColor: '#00E5FF', bodyLength: 0.48, hornLength: 1.10, elytraSpread: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Emerald Takeoff',
            values: { colorway: 'emerald_scarab', accentColor: '#FF9E2C', bodyLength: 0.44, hornLength: 1.25, elytraSpread: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['stag_beetle_warrior', 'mossy_oak_stump', 'amber_sap_droplet', 'forest_fern_clump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        makeCurvedPatch, makeBeveledExtrude, makeTaperedTube, makeLoftSurface,
        makeSmoothBlob, makeRoundedBox, buildMechanicalLeg,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_mahogany', 'emerald_scarab', 'gilded_hercules'], 'obsidian_mahogany');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.40, 0.56, 0.48);
    const hornLength = clamp(options.hornLength, 0.70, 1.35, 1.0);
    const elytraSpread = Boolean(options.elytraSpread);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornLength, elytraSpread, nightMode, scale: S });

    const PALETTES = {
        obsidian_mahogany: {
            chitin: '#4A2018',
            pronotum: '#2D1411',
            horn: '#241210',
            underbelly: '#5E3828',
            setae: '#C88D48',
            wing: '#D9A962',
            sap: '#F2A922',
            eye: '#181416',
            glow: '#FF9E2C'
        },
        emerald_scarab: {
            chitin: '#1E6B52',
            pronotum: '#14493A',
            horn: '#1B3A32',
            underbelly: '#2F4D42',
            setae: '#C2A85A',
            wing: '#8FD6B8',
            sap: '#FF9E2C',
            eye: '#101C1A',
            glow: '#00E5FF'
        },
        gilded_hercules: {
            chitin: '#A68938',
            pronotum: '#262320',
            horn: '#211E1C',
            underbelly: '#4A3B28',
            setae: '#D6AE5E',
            wing: '#E8C574',
            sap: '#E04F33',
            eye: '#171513',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_mahogany;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.128 * S,
        chestRy: 0.088 * S,
        hipY: 0.148 * S,
        pronotumZ: bodyLength * 0.30 * S,
        pronotumRx: 0.122 * S,
        pronotumRy: 0.084 * S,
        pronotumLz: 0.125 * S,
        elytraHingeZ: bodyLength * 0.14 * S,
        elytraHingeY: 0.064 * S,
        elytraLen: bodyLength * 0.66 * S,
        headLen: 0.115 * S,
        craniumW: 0.105 * S,
        craniumH: 0.082 * S,
        headZ: bodyLength * 0.50 * S,
        headY: -0.008 * S,
        hornScale: hornLength * S,
        legZ1: bodyLength * 0.28 * S,
        legZ2: bodyLength * 0.02 * S,
        legZ3: -bodyLength * 0.25 * S,
        seatY: 0.102 * S
    });

    const matChitin = makeMat('mat_beetle_chitin', 'primary_surface', {
        color: pal.chitin,
        roughness: 0.28,
        metalness: 0.22,
        hdrMetalness: 0.45,
        clearcoat: 0.55,
        clearcoatRoughness: 0.18,
        aoShadowTint: 'plum_vinyl',
        airbrushGradient: 0.08,
        microKind: 'scales',
        normalScale: 0.35
    });
    const matPronotum = makeMat('mat_beetle_pronotum', 'secondary_trim', {
        color: pal.pronotum,
        roughness: 0.32,
        metalness: 0.26,
        hdrMetalness: 0.48,
        clearcoat: 0.42,
        clearcoatRoughness: 0.22,
        aoShadowTint: 'plum_vinyl',
        airbrushGradient: 0.06,
        microKind: 'horn_bone',
        normalScale: 0.40
    });
    const matHorn = makeMat('mat_beetle_horn', 'metal_hardware', {
        color: pal.horn,
        roughness: 0.24,
        metalness: 0.36,
        hdrMetalness: 0.55,
        clearcoat: 0.50,
        clearcoatRoughness: 0.16,
        microKind: 'horn_bone',
        normalScale: 0.35
    });
    const matUnderbelly = makeMat('mat_beetle_underbelly', 'organic_skin', {
        color: pal.underbelly,
        roughness: 0.72,
        metalness: 0.04,
        aoShadowTint: 'warm_peach',
        airbrushGradient: 0.06,
        microKind: 'hide_wrinkle',
        normalScale: 0.40
    });
    const matSetae = makeMat('mat_beetle_setae', 'cloth_accent', {
        color: pal.setae,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cloth_fold',
        normalScale: 0.45
    });
    const matSap = makeMat('mat_beetle_sap', 'glass_clear', {
        color: pal.sap,
        roughness: 0.10,
        metalness: 0.12
    });
    const matWing = makeMat('mat_beetle_wing', 'glass_clear', {
        color: pal.wing,
        roughness: 0.14,
        metalness: 0.08,
        transparent: true,
        opacity: 0.58,
        side: THREE.DoubleSide,
        depthWrite: false
    });
    const matGlow = makeMat('mat_beetle_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.20,
        metalness: 0.28,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_mahogany;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beetle_chitin) matByName.mat_beetle_chitin.color.set(p.chitin);
        if (matByName.mat_beetle_pronotum) matByName.mat_beetle_pronotum.color.set(p.pronotum);
        if (matByName.mat_beetle_horn) matByName.mat_beetle_horn.color.set(p.horn);
        if (matByName.mat_beetle_underbelly) matByName.mat_beetle_underbelly.color.set(p.underbelly);
        if (matByName.mat_beetle_setae) matByName.mat_beetle_setae.color.set(p.setae);
        if (matByName.mat_beetle_sap) matByName.mat_beetle_sap.color.set(p.sap);
        if (matByName.mat_beetle_wing) matByName.mat_beetle_wing.color.set(p.wing);
        if (matByName.mat_beetle_glow) {
            matByName.mat_beetle_glow.color.set(g);
            setDayEmissive(matByName.mat_beetle_glow, g, 0.18);
            setNightEmissive(matByName.mat_beetle_glow, g, 1.45);
        }
    });

    // ---- 1. Primary Body Root & Abdomen ----
    const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-30, 30], z: [-12, 12] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 0.86, 0.012 * S, {
        dorsalRidge: 0.03,
        sternalKeel: 0.06,
        bellyFlat: 0.14
    });
    const abdomenGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 16, radialSeg: 14 });
    abdomenGeo.scale(0.92, 0.88, 0.94);
    bodyPivot.add(markNamedPart(makeMesh('beetle_abdomen', abdomenGeo, matUnderbelly)));
    abdomenGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.torsoLen * 0.68, 0.008 * S, 1 / (sMid.rx * 1.08), 0, { segX: 6, segY: 4, oval: 0.86 });
    const bellyMesh = makeMesh('beetle_sternite_plate', bellyGeo, matPronotum);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY * 0.88 + 0.004 * S, -0.01 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    // Sculpted dorsal tergite rings + bioluminescent spiracles (visible under spread elytra & rear seam)
    const tergiteZs = [0.02 * S, -0.055 * S, -0.125 * S, -0.185 * S];
    for (let i = 0; i < tergiteZs.length; i++) {
        const tz = tergiteZs[i];
        const sl = torsoSpec.evalAtZ(tz);
        const tGeo = makeCurvedPatch(sl.rx * 1.48, 0.044 * S, 0.007 * S, 1 / (sl.rx * 1.05), 0, { segX: 6, segY: 2, oval: 0.65 });
        const terg = makeMesh(`abdomen_tergite_${i + 1}`, tGeo, i % 2 === 0 ? matUnderbelly : matPronotum);
        terg.rotation.x = -Math.PI * 0.5;
        terg.position.set(0, sl.topY * 0.86 + 0.004 * S, tz);
        bodyPivot.add(terg);
        tGeo.dispose();

        if (i < 3) {
            const spGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const sp = makeMesh(`abdomen_spiracle_${side}_${i + 1}`, spGeo, matGlow, false);
                sp.position.set(sgn * sl.rx * 0.84, sl.cy + sl.ry * 0.14, tz);
                bodyPivot.add(sp);
            }
            spGeo.dispose();
        }
    }

    // Ventral golden setae fringe along lower flank seams
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fringePts = [];
        for (let k = 0; k <= 5; k++) {
            const u = -0.78 + (k / 5) * 1.56;
            const zf = u * L.halfL;
            const sf = torsoSpec.evalAtZ(zf);
            fringePts.push([sgn * sf.rx * 0.86, sf.cy - sf.ry * 0.42, zf]);
        }
        const fringeGeo = makeTaperedTube(fringePts, [0.007 * S, 0.012 * S, 0.012 * S, 0.008 * S], 10, 6, { profile: 'ribbon', aspect: 0.7 });
        bodyPivot.add(makeMesh(`ventral_setae_${side}`, fringeGeo, matSetae));
        fringeGeo.dispose();
    }

    // Rear pygidium tail-cap for crisp back-3/4 finish
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);
    const pygGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.35, scaleY: 0.86, scaleZ: 0.92, seed: 17 });
    const pygMesh = makeMesh('beetle_pygidium', pygGeo, matPronotum);
    pygMesh.position.set(0, sRear.cy - 0.004 * S, -L.halfL * 0.86);
    bodyPivot.add(pygMesh);
    pygGeo.dispose();

    // ---- 2. Pronotum Shield, Thoracic Horn, Scutellum & Hero Asymmetry ----
    const pronotumGeo = makeSmoothBlob(0.112 * S, {
        wSeg: 14, hSeg: 12, amp: 0.018,
        scaleX: 1.18, scaleY: 0.84, scaleZ: 1.12, seed: 31
    });
    const pronotumMesh = markNamedPart(makeMesh('beetle_pronotum', pronotumGeo, matPronotum));
    pronotumMesh.position.set(0, 0.024 * S, L.pronotumZ);
    bodyPivot.add(pronotumMesh);
    pronotumGeo.dispose();

    // Raised pronotum rim collar
    const rimPts = [];
    for (let i = 0; i <= 10; i++) {
        const a = -Math.PI * 0.68 + (i / 10) * Math.PI * 1.36;
        rimPts.push([
            Math.sin(a) * L.pronotumRx * 1.04,
            0.002 * S + Math.cos(a) * 0.012 * S,
            L.pronotumZ - Math.cos(a) * L.pronotumLz * 0.86
        ]);
    }
    const rimGeo = makeTaperedTube(rimPts, 0.011 * S, 12, 6, { profile: 'd_trim' });
    bodyPivot.add(makeMesh('pronotum_rim_collar', rimGeo, matHorn));
    rimGeo.dispose();

    // Thoracic dorsal horn curving forward from upper pronotum dome
    const tHornLen = 0.115 * L.hornScale;
    const tHornPts = [
        [0, 0.072 * S, L.pronotumZ - 0.015 * S],
        [0, 0.098 * S + tHornLen * 0.25, L.pronotumZ + 0.032 * S + tHornLen * 0.22],
        [0, 0.106 * S + tHornLen * 0.36, L.pronotumZ + 0.055 * S + tHornLen * 0.58],
        [0, 0.092 * S + tHornLen * 0.30, L.pronotumZ + 0.072 * S + tHornLen * 0.88]
    ];
    const tHornGeo = makeTaperedTube(tHornPts, [0.028 * S, 0.020 * S, 0.013 * S, 0.005 * S], 10, 8, { profile: 'd_trim' });
    bodyPivot.add(markNamedPart(makeMesh('thoracic_horn', tHornGeo, matHorn)));
    tHornGeo.dispose();

    // Lateral pronotum shoulder tubercles
    const tubGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.15 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tub = makeMesh(`pronotum_shoulder_${side}`, tubGeo, matPronotum);
        tub.position.set(sgn * L.pronotumRx * 0.88, 0.018 * S, L.pronotumZ + 0.018 * S);
        bodyPivot.add(tub);
    }
    tubGeo.dispose();

    // Hero Asymmetry 1: Glowing amber forest-sap droplet clung to left pronotum flank
    const sapGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.82, scaleY: 1.15, scaleZ: 1.05, seed: 73 });
    const sapMesh = makeMesh('asym_amber_sap_l', sapGeo, matSap, false);
    sapMesh.position.set(L.pronotumRx * 0.94, 0.044 * S, L.pronotumZ - 0.018 * S);
    sapMesh.rotation.z = -0.35;
    bodyPivot.add(sapMesh);
    sapGeo.dispose();

    // Hero Asymmetry 2: Battle-chipped ridge scar on right pronotum crest
    const scarPts = [
        [-0.048 * S, 0.088 * S, L.pronotumZ + 0.024 * S],
        [-0.072 * S, 0.074 * S, L.pronotumZ - 0.008 * S],
        [-0.086 * S, 0.052 * S, L.pronotumZ - 0.042 * S]
    ];
    const scarGeo = makeTaperedTube(scarPts, [0.004 * S, 0.007 * S, 0.004 * S], 8, 6);
    bodyPivot.add(makeMesh('asym_battle_scar_r', scarGeo, matSetae));
    scarGeo.dispose();

    // Scutellum triangular plate seated cleanly at pronotum-elytra junction
    const scutGeo = makeBeveledExtrude(
        [[-0.036 * S, 0.028 * S], [0.036 * S, 0.028 * S], [0, -0.036 * S]],
        0.016 * S, 0.004 * S,
        { axis: 'y', cornerRadius: 0.006 * S }
    );
    const scutMesh = markNamedPart(makeMesh('beetle_scutellum', scutGeo, matHorn));
    scutMesh.position.set(0, 0.078 * S, L.elytraHingeZ + 0.005 * S);
    bodyPivot.add(scutMesh);
    scutGeo.dispose();

    // ---- 3. Articulated Hinged Elytra (Wing Covers) & Deployable Hindwings ----
    const buildElytronShellGeo = (sgn) => {
        const stations = [
            { t: 0.0, scaleX: 0.064 * S, scaleY: 0.024 * S },
            { t: 0.25, scaleX: 0.076 * S, scaleY: 0.034 * S },
            { t: 0.62, scaleX: 0.074 * S, scaleY: 0.032 * S },
            { t: 0.88, scaleX: 0.052 * S, scaleY: 0.022 * S },
            { t: 1.0, scaleX: 0.018 * S, scaleY: 0.010 * S }
        ];
        const pathPts = [
            [sgn * 0.052 * S, 0.006 * S, 0.0],
            [sgn * 0.064 * S, 0.012 * S, -L.elytraLen * 0.28],
            [sgn * 0.062 * S, -0.002 * S, -L.elytraLen * 0.64],
            [sgn * 0.044 * S, -0.034 * S, -L.elytraLen * 0.90],
            [sgn * 0.018 * S, -0.062 * S, -L.elytraLen * 1.02]
        ];
        return makeLoftSurface(pathPts, stations.map(st => ({
            t: st.t,
            profile: 'd_trim',
            scaleX: st.scaleY,
            scaleY: st.scaleX
        })), {
            tubularSeg: 14,
            radialSeg: 10,
            normalHint: [0, 1, 0],
            binormalHint: [1, 0, 0],
            smoothCapNormals: true
        });
    };

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const elytraPivot = markNamedPart(mountPivotAtLocal(
            `elytra_${side}_pivot`,
            bodyPivot,
            [sgn * 0.012 * S, L.elytraHingeY, L.elytraHingeZ],
            {
                role: 'wing_cover',
                kind: 'rigid_pivot',
                order: 'YXZ',
                axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-48, 0], y: [-35, 35], z: [-45, 45] }
            }
        ));
        const openRot = elytraSpread ? [-0.48, sgn * 0.30, sgn * 0.36] : [0, 0, 0];
        const elytraOff = makeOffsetGroup(elytraPivot, `elytra_${side}_offset`, { rot: openRot, pos: [0, 0, 0] });

        const shellGeo = buildElytronShellGeo(sgn);
        elytraOff.add(makeMesh(`elytron_shell_${side}`, shellGeo, matChitin));
        shellGeo.dispose();

        // Outer epipleuron trim beading along lateral rim
        const rimCurve = [
            [sgn * 0.112 * S, -0.004 * S, -0.01 * S],
            [sgn * 0.132 * S, -0.006 * S, -L.elytraLen * 0.34],
            [sgn * 0.124 * S, -0.022 * S, -L.elytraLen * 0.68],
            [sgn * 0.082 * S, -0.052 * S, -L.elytraLen * 0.94]
        ];
        const edgeGeo = makeTaperedTube(rimCurve, [0.007 * S, 0.009 * S, 0.008 * S, 0.005 * S], 10, 6);
        elytraOff.add(makeMesh(`elytron_rim_${side}`, edgeGeo, matHorn));
        edgeGeo.dispose();

        // Twin subtle longitudinal chitin striae ribs on upper dome
        for (let rIdx = 0; rIdx < 2; rIdx++) {
            const xFrac = rIdx === 0 ? 0.42 : 0.74;
            const ribPts = [
                [sgn * (0.048 + 0.052 * xFrac) * S, 0.024 * S - rIdx * 0.004 * S, -0.025 * S],
                [sgn * (0.056 + 0.058 * xFrac) * S, 0.032 * S - rIdx * 0.005 * S, -L.elytraLen * 0.36],
                [sgn * (0.046 + 0.048 * xFrac) * S, 0.012 * S - rIdx * 0.004 * S, -L.elytraLen * 0.72],
                [sgn * (0.024 + 0.020 * xFrac) * S, -0.032 * S, -L.elytraLen * 0.94]
            ];
            const ribGeo = makeTaperedTube(ribPts, [0.0035 * S, 0.0045 * S, 0.004 * S, 0.0025 * S], 8, 5);
            elytraOff.add(makeMesh(`elytron_rib_${side}_${rIdx + 1}`, ribGeo, matPronotum));
            ribGeo.dispose();
        }

        if (elytraSpread) {
            const wingPivot = mountPivotAtLocal(
                `hindwing_${side}_pivot`,
                bodyPivot,
                [sgn * 0.038 * S, L.elytraHingeY - 0.010 * S, L.elytraHingeZ - 0.025 * S],
                {
                    role: 'wing_flap',
                    kind: 'rigid_pivot',
                    order: 'XYZ',
                    axes: ['x', 'z'],
                    limitsDeg: { x: [-20, 20], z: [-45, 45] }
                }
            );
            const wingOff = makeOffsetGroup(wingPivot, `hindwing_${side}_offset`, {
                rot: [-0.12, -sgn * 0.22, sgn * 0.14],
                pos: [0, 0, 0]
            });
            const wingSpan = 0.34 * S;
            const wingChord = 0.14 * S;
            const wingPts2D = [
                [0, 0.01 * S],
                [sgn * wingSpan * 0.35, 0.035 * S],
                [sgn * wingSpan * 0.82, 0.028 * S],
                [sgn * wingSpan, -0.018 * S],
                [sgn * wingSpan * 0.76, -wingChord * 0.72],
                [sgn * wingSpan * 0.34, -wingChord * 0.88],
                [sgn * 0.02 * S, -wingChord * 0.45]
            ];
            const wingGeo = makeBeveledExtrude(wingPts2D, 0.003 * S, 0.001 * S, { axis: 'y', cornerRadius: 0.016 * S });
            const wingMesh = makeMesh(`hindwing_membrane_${side}`, wingGeo, matWing, false);
            wingMesh.receiveShadow = false;
            wingOff.add(wingMesh);
            wingGeo.dispose();

            const veinPts = [
                [0, 0.003 * S, 0.008 * S],
                [sgn * wingSpan * 0.42, 0.004 * S, 0.026 * S],
                [sgn * wingSpan * 0.90, 0.002 * S, 0.008 * S]
            ];
            const veinGeo = makeTaperedTube(veinPts, [0.006 * S, 0.0045 * S, 0.0025 * S], 8, 6);
            wingOff.add(makeMesh(`hindwing_vein_${side}`, veinGeo, matHorn));
            veinGeo.dispose();
        }
    }

    // ---- 4. Articulated Head, Compound Eyes, Mandibles, Antennae & Hero Cephalic Horn ----
    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', bodyPivot, [0, L.headY, L.headZ], {
        role: 'head_look',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 20], y: [-30, 30], z: [-15, 15] }
    }));

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.craniumW * 0.68,
        snoutH: L.craniumH * 0.64
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('beetle_head', headGeo, matPronotum));
    headPivot.add(headMesh);
    headGeo.dispose();

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matPronotum,
        primary: matPronotum,
        trim: matHorn,
        horn: matHorn,
        nostril: matUnderbelly,
        trimDark: matUnderbelly
    }, {
        archetypeRole: 'arthropod_insect',
        irisColor: pal.eye,
        hasArticulatedJaw: false
    });

    // Hero Y-forked Cephalic Rhinoceros Horn
    const hL = 0.22 * L.hornScale;
    const hH = 0.19 * L.hornScale;
    const hornMainPts = [
        [0, -0.006 * S, L.headLen * 0.36],
        [0, 0.012 * S + hH * 0.14, L.headLen * 0.62 + hL * 0.34],
        [0, 0.036 * S + hH * 0.52, L.headLen * 0.68 + hL * 0.74],
        [0, 0.056 * S + hH * 0.86, L.headLen * 0.62 + hL * 0.94]
    ];
    const hornMainGeo = makeTaperedTube(hornMainPts, [0.026 * S, 0.020 * S, 0.016 * S, 0.013 * S], 12, 8, { profile: 'd_trim' });
    headPivot.add(markNamedPart(makeMesh('cephalic_horn_shaft', hornMainGeo, matHorn)));
    hornMainGeo.dispose();

    // Bifurcated fork tines at cephalic horn apex
    const forkBase = hornMainPts[3];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tinePts = [
            [forkBase[0], forkBase[1] - 0.006 * S, forkBase[2]],
            [sgn * 0.028 * L.hornScale, forkBase[1] + 0.028 * L.hornScale, forkBase[2] + 0.018 * L.hornScale],
            [sgn * 0.044 * L.hornScale, forkBase[1] + 0.052 * L.hornScale, forkBase[2] + 0.008 * L.hornScale]
        ];
        const tineGeo = makeTaperedTube(tinePts, [0.012 * S, 0.009 * S, 0.004 * S], 8, 6);
        headPivot.add(makeMesh(`cephalic_horn_tine_${side}`, tineGeo, matHorn));
        tineGeo.dispose();
    }

    // Horn base armored flange + localized bioluminescent crest core
    const flangeGeo = makeRoundedBox(0.056 * S, 0.026 * S, 0.042 * S, 0.008 * S, 2, 2.3);
    const flangeMesh = makeMesh('cephalic_horn_base', flangeGeo, matHorn);
    flangeMesh.position.set(0, 0.008 * S, L.headLen * 0.44);
    headPivot.add(flangeMesh);
    flangeGeo.dispose();

    const hornCoreGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const hornCore = makeMesh('horn_glow_core', hornCoreGeo, matGlow, false);
    hornCore.position.set(0, forkBase[1] - 0.014 * S, forkBase[2] - 0.008 * S);
    headPivot.add(hornCore);
    hornCoreGeo.dispose();

    // Articulated Lamellate Scarab Antennae (left & right)
    const lamellaGeo = makeRoundedBox(0.024 * S, 0.006 * S, 0.012 * S, 0.002 * S, 2, 2.2);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antPivot = mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, [sgn * L.craniumW * 0.44, -0.004 * S, L.headLen * 0.42], {
            role: 'antenna_twitch',
            kind: 'rigid_pivot',
            order: 'YXZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-20, 20] }
        });
        const scapePts = [
            [0, 0, 0],
            [sgn * 0.032 * S, 0.012 * S, 0.026 * S],
            [sgn * 0.054 * S, 0.020 * S, 0.044 * S]
        ];
        const scapeGeo = makeTaperedTube(scapePts, [0.0055 * S, 0.0045 * S, 0.004 * S], 8, 6);
        antPivot.add(makeMesh(`antenna_scape_${side}`, scapeGeo, matHorn));
        scapeGeo.dispose();

        for (let f = 0; f < 3; f++) {
            const lam = makeMesh(`antenna_lamella_${side}_${f + 1}`, lamellaGeo, matSetae);
            lam.position.set(sgn * (0.062 + f * 0.004) * S, (0.016 + f * 0.006) * S, (0.046 + f * 0.006) * S);
            lam.rotation.set(0.15, -sgn * (0.28 + f * 0.16), sgn * 0.18);
            antPivot.add(lam);
        }
    }
    lamellaGeo.dispose();

    // ---- 5. Six Articulated Chitinous Legs (leg_l1..3 / leg_r1..3) ----
    const legConfigs = [
        {
            idx: 1, z: L.legZ1, yawBase: 36,
            coxaX: 0.082 * S, coxaY: -0.022 * S,
            kneeX: 0.175 * S, kneeY: 0.018 * S, kneeZOff: 0.062 * S,
            footX: 0.228 * S, footZOff: 0.118 * S,
            rFemur: 0.018 * S, rTibia: 0.013 * S
        },
        {
            idx: 2, z: L.legZ2, yawBase: 4,
            coxaX: 0.098 * S, coxaY: -0.028 * S,
            kneeX: 0.205 * S, kneeY: 0.012 * S, kneeZOff: 0.008 * S,
            footX: 0.258 * S, footZOff: -0.012 * S,
            rFemur: 0.020 * S, rTibia: 0.014 * S
        },
        {
            idx: 3, z: L.legZ3, yawBase: -34,
            coxaX: 0.088 * S, coxaY: -0.024 * S,
            kneeX: 0.188 * S, kneeY: 0.016 * S, kneeZOff: -0.058 * S,
            footX: 0.242 * S, footZOff: -0.116 * S,
            rFemur: 0.021 * S, rTibia: 0.014 * S
        }
    ];

    const footFloorY = -L.hipY + 0.008 * S;
    const coxaGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.15, scaleY: 0.9, scaleZ: 1.05 });
    const spurGeo = makeBeveledExtrude(
        [[0, -0.005 * S], [0.020 * S, 0.002 * S], [0, 0.006 * S]],
        0.007 * S, 0.002 * S,
        { axis: 'z', cornerRadius: 0.002 * S }
    );
    const tarsusPadGeo = makeRoundedBox(0.024 * S, 0.012 * S, 0.030 * S, 0.004 * S, 2, 2.2);

    const legLengths = { 1: 0, 2: 0, 3: 0 };
    for (const cfg of legConfigs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const prefix = `leg_${side}${cfg.idx}`;
            const leg = buildMechanicalLeg(prefix, bodyPivot, {
                coxaPos: [sgn * cfg.coxaX, cfg.coxaY, cfg.z],
                kneePos: [sgn * cfg.kneeX, cfg.kneeY, cfg.z + cfg.kneeZOff],
                footPos: [sgn * cfg.footX, footFloorY, cfg.z + cfg.footZOff],
                yawDeg: sgn * cfg.yawBase,
                includeFemurPivot: true,
                includeAnklePivot: false,
                coxaLimitsDeg: { y: [-24, 24] },
                femurLimitsDeg: { z: [-32, 32] },
                kneeLimitsDeg: { z: [-45, 35] }
            });
            legLengths[cfg.idx] = leg.legLength;

            // Coxa socket housing embedded into ventral thorax
            const coxaMesh = makeMesh(`${prefix}_coxa`, coxaGeo, matPronotum);
            leg.coxaPivot.add(coxaMesh);

            // Muscular chitinous femur
            const fEnd = leg.femurEndLocal;
            const fMid = [fEnd[0] * 0.5, fEnd[1] * 0.5 + 0.012 * S, fEnd[2] * 0.5];
            const femurGeo = makeTaperedTube([[0, 0, 0], fMid, fEnd], [cfg.rFemur * 0.82, cfg.rFemur * 1.12, cfg.rFemur * 0.78], 8, 7, { profile: 'd_trim' });
            leg.femurHost.add(makeMesh(`${prefix}_femur`, femurGeo, matPronotum));
            femurGeo.dispose();

            // Knee joint knuckle sphere
            const knGeo = new THREE.SphereGeometry(cfg.rFemur * 0.72, 8, 6);
            leg.kneePivot.add(makeMesh(`${prefix}_knee_cap`, knGeo, matHorn));
            knGeo.dispose();

            // Curved serrated tibia
            const tEnd = leg.footEndLocal;
            const tMid = [tEnd[0] * 0.52 + sgn * 0.008 * S, tEnd[1] * 0.48, tEnd[2] * 0.5];
            const tibiaGeo = makeTaperedTube([[0, 0, 0], tMid, tEnd], [cfg.rTibia * 1.05, cfg.rTibia * 0.92, cfg.rTibia * 0.65], 8, 7);
            leg.kneePivot.add(makeMesh(`${prefix}_tibia`, tibiaGeo, matHorn));
            tibiaGeo.dispose();

            // Two armored tibial spurs along outer tibia edge
            for (const [spIdx, frac] of [[1, 0.36], [2, 0.68]]) {
                const spur = makeMesh(`${prefix}_spur_${spIdx}`, spurGeo, matHorn);
                spur.position.set(tEnd[0] * frac, tEnd[1] * frac, tEnd[2] * frac);
                spur.rotation.set(0, sgn > 0 ? 0 : Math.PI, sgn * -0.45);
                leg.kneePivot.add(spur);
            }

            // Grounded tarsus pad + twin hooked tarsal claws
            const tarsusPad = makeMesh(`${prefix}_tarsus`, tarsusPadGeo, matHorn);
            tarsusPad.position.set(tEnd[0], tEnd[1], tEnd[2]);
            leg.kneePivot.add(tarsusPad);
        }
    }
    coxaGeo.dispose();
    spurGeo.dispose();
    tarsusPadGeo.dispose();

    // ---- 6. Sockets, Colliders & Finalize ----
    addSocket('head_top', headPivot, [0, L.craniumH * 0.54, L.headLen * 0.14], [0, 0, 0], {
        accepts: ['hat', 'vfx_status']
    });
    addSocket('mouth_fx', headPivot, [0, -L.craniumH * 0.12, L.headLen * 0.74], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('rider_seat', bodyPivot, [0, L.seatY, L.pronotumZ - 0.04 * S], [0, 0, 0], {
        accepts: ['character_rider']
    });

    addAutoCollider(animGroup, { name: 'col_beetle_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addCollider({
        name: 'col_beetle_horn',
        type: 'box',
        parentNode: headPivot,
        center: [0, 0.032 * S + 0.08 * L.hornScale, L.headLen * 0.58 + 0.10 * L.hornScale],
        halfExtents: [0.045 * S, 0.065 * L.hornScale, 0.095 * L.hornScale],
        layer: 'creature'
    });

    const avgLegLen = (legLengths[1] + legLengths[2] + legLengths[3]) / 3;
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLegLen.toFixed(4)),
            frontLegLength: Number(legLengths[1].toFixed(4)),
            rearLegLength: Number(legLengths[3].toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.legZ1 - L.legZ3).toFixed(4)),
            stridePhaseCount: 6
        }
    });
}
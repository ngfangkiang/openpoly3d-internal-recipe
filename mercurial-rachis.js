// Asset: mercurial_rachis | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted quicksilver dorsal rachis hub with 3-stage Z-fold articulated feathered pinions and alchemical mercury core.

export const meta = {
    id: 'mercurial_rachis',
    name: 'Mercurial Rachis',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.9,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_back', 'foldable_wings'],
    sceneTags: ['wings', 'wearable', 'alchemy', 'quicksilver', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'quicksilver_aether',
            options: ['quicksilver_aether', 'alchemical_gilt', 'eclipse_amalgam']
        },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasMercuryVial: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Quicksilver Glide',
            values: {
                colorway: 'quicksilver_aether',
                pauldronsTier: 2,
                spanRatio: 1.0,
                foldAmount: 0.0,
                hasMercuryVial: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Folded Courier',
            values: {
                colorway: 'quicksilver_aether',
                pauldronsTier: 1,
                spanRatio: 0.8,
                foldAmount: 0.8,
                hasMercuryVial: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Sovereign Gilt',
            values: {
                colorway: 'alchemical_gilt',
                pauldronsTier: 3,
                spanRatio: 1.3,
                foldAmount: 0.0,
                hasMercuryVial: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Eclipse Surge',
            values: {
                colorway: 'eclipse_amalgam',
                pauldronsTier: 2,
                spanRatio: 1.1,
                foldAmount: 0.2,
                hasMercuryVial: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Stripped Pinions',
            values: {
                colorway: 'eclipse_amalgam',
                pauldronsTier: 1,
                spanRatio: 1.2,
                foldAmount: 0.4,
                hasMercuryVial: false,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: ['caduceus_messenger_helm', 'quicksilver_sash_cape', 'alchemist_satchel_pack', 'hermetic_wing_greaves'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeBackMountWingChain, buildAvianWingPlumage,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['quicksilver_aether', 'alchemical_gilt', 'eclipse_amalgam'], 'quicksilver_aether');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const spanRatio = clamp(options.spanRatio, 0.8, 1.3, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasMercuryVial = options.hasMercuryVial !== undefined ? Boolean(options.hasMercuryVial) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spanRatio, foldAmount, hasMercuryVial, nightMode, scale: S });

    const PALETTES = {
        quicksilver_aether: {
            rachis: '#C6D4E1',
            spineDark: '#3A414A',
            vane: '#EBF3FA',
            pad: '#4C3629',
            core: '#00E5FF',
            glass: '#B8ECFF'
        },
        alchemical_gilt: {
            rachis: '#D4A24C',
            spineDark: '#4B392B',
            vane: '#FFF6E5',
            pad: '#5A3A22',
            core: '#FF9E2C',
            glass: '#FFE8B8'
        },
        eclipse_amalgam: {
            rachis: '#6E7A8C',
            spineDark: '#262B34',
            vane: '#9A8AB4',
            pad: '#312A36',
            core: '#FF3B6B',
            glass: '#D8B8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.quicksilver_aether;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('wings', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        hubZ: Math.max(0.062 * S, clr.hubClearZ * S),
        hubY: clr.pauldronClearY * S,
        scapulaHalfW: clr.scapulaHalfW * S,
        humerusLen: 0.34 * S * spanRatio,
        radiusLen: 0.42 * S * spanRatio,
        manusLen: 0.44 * S * spanRatio,
        hubW: 0.22 * S,
        hubH: 0.30 * S,
        hubD: 0.068 * S,
        rVial: 0.048 * S,
        rMedallion: 0.036 * S,
        rRivet: 0.009 * S
    });

    const matRachis = makeMat('mat_rachis_metal', 'metal_hardware', {
        color: pal.rachis,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        microKind: 'panel_lines'
    });
    const matSpineDark = makeMat('mat_spine_dark', 'secondary_trim', {
        color: pal.spineDark,
        roughness: 0.46,
        metalness: 0.48,
        hdrMetalness: 0.78
    });
    const matVane = makeMat('mat_vane_plume', 'cloth_accent', {
        color: pal.vane,
        roughness: 0.64,
        metalness: 0.08,
        microKind: 'cloth_fold'
    });
    const matPad = makeMat('mat_harness_pad', 'primary_surface', {
        color: pal.pad,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matCore = makeMat('mat_mercury_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.12,
        metalness: 0.32,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matHubDecal = makeCanvasDecal('mat_rachis_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.spineDark;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.rachis;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.16, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy - w * 0.22, w * 0.13, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx, cy + w * 0.16);
        ctx.lineTo(cx, cy + w * 0.34);
        ctx.moveTo(cx - w * 0.10, cy + w * 0.26);
        ctx.lineTo(cx + w * 0.10, cy + w * 0.26);
        ctx.stroke();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.35,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.15,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.quicksilver_aether;
        if (matByName.mat_rachis_metal) matByName.mat_rachis_metal.color.set(p.rachis);
        if (matByName.mat_spine_dark) matByName.mat_spine_dark.color.set(p.spineDark);
        if (matByName.mat_vane_plume) matByName.mat_vane_plume.color.set(p.vane);
        if (matByName.mat_harness_pad) matByName.mat_harness_pad.color.set(p.pad);
        if (matByName.mat_vial_glass) matByName.mat_vial_glass.color.set(p.glass);
        if (matByName.mat_mercury_core) {
            matByName.mat_mercury_core.color.set(p.core);
            setDayEmissive(matByName.mat_mercury_core, p.core, 0.28);
            setNightEmissive(matByName.mat_mercury_core, p.core, 1.45);
        }
        if (matByName.mat_rachis_sigil) {
            setDayEmissive(matByName.mat_rachis_sigil, p.core, 0.15);
            setNightEmissive(matByName.mat_rachis_sigil, p.core, 0.85);
        }
    });

    const hubBone = markNamedPart(makeBonePivot('harness_hub_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'wing_hub',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-10, 10] }
    }));

    const backPad = makeMesh('harness_back_pad', makeRoundedBox(0.18 * S, 0.23 * S, 0.032 * S, 0.012 * S, 2, 2.5), matPad);
    backPad.position.set(0, 0, -L.hubZ + 0.016 * S);

    const bridgeNeck = makeMesh('harness_bridge_neck', makeRoundedBox(0.125 * S, 0.17 * S, L.hubZ + 0.012 * S, 0.012 * S, 2, 2.4), matSpineDark);
    bridgeNeck.position.set(0, 0, -L.hubZ * 0.5);

    const hubPlate = markNamedPart(makeMesh('harness_hub_plate', makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.020 * S, 2, 2.5, 1.12), matRachis));

    const hubInnerChassis = makeMesh('harness_inner_chassis', makeRoundedBox(L.hubW * 0.82, L.hubH * 0.88, L.hubD * 0.52, 0.014 * S, 2, 2.4), matSpineDark);
    hubInnerChassis.position.set(0, 0, L.hubD * 0.34);

    hubBone.add(backPad, bridgeNeck, hubPlate, hubInnerChassis);

    const crestPts = [
        [0, 0.085 * S],
        [0.052 * S, 0.022 * S],
        [0.036 * S, -0.028 * S],
        [-0.036 * S, -0.028 * S],
        [-0.052 * S, 0.022 * S]
    ];
    const hubCrestTop = makeMesh('harness_crest_top', makeBeveledExtrude(crestPts, 0.032 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 }), matRachis);
    hubCrestTop.position.set(0, L.hubH * 0.52, 0.008 * S);

    const tailQuill = makeMesh('harness_tail_quill', makeTaperedTube([
        [0, -L.hubH * 0.44, 0.006 * S],
        [0, -L.hubH * 0.72, 0.036 * S],
        [0, -L.hubH * 0.98, 0.018 * S]
    ], [0.024 * S, 0.014 * S, 0.004 * S], 10, 8), matRachis);

    hubBone.add(hubCrestTop, tailQuill);

    for (const [idx, vY] of [0.105 * S, -0.108 * S].entries()) {
        const vert = makeMesh(`harness_vertebra_${idx + 1}`, makeRoundedBox(0.082 * S, 0.034 * S, 0.028 * S, 0.008 * S, 2, 2.4), matRachis);
        vert.position.set(0, vY, L.hubD * 0.54);
        hubBone.add(vert);
    }

    const medallionGeo = makeLatheProfile([
        [0, 0],
        [L.rMedallion, 0],
        [L.rMedallion, 0.010 * S],
        [L.rMedallion * 0.92, 0.016 * S],
        [0, 0.016 * S]
    ], 20);
    const medallion = makeMesh('harness_sigil_medallion', medallionGeo, matSpineDark);
    medallion.rotation.x = Math.PI * 0.5;
    medallion.position.set(0, L.hubH * 0.36, L.hubD * 0.52);
    hubBone.add(medallion);

    mountSurfaceDecal('harness_sigil_decal', medallion, matHubDecal, [L.rMedallion * 1.65, L.rMedallion * 1.65], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: hubBone
    });

    for (const [idx, sgn] of [-1, 1].entries()) {
        const sideTag = idx === 0 ? 'l' : 'r';
        const clasp = makeMesh(`harness_clasp_${sideTag}`, makeRoundedBox(0.044 * S, 0.095 * S, 0.044 * S, 0.010 * S, 2, 2.4), matSpineDark);
        clasp.position.set(sgn * (L.hubW * 0.44), 0.01 * S, -0.008 * S);
        hubBone.add(clasp);

        for (const [rIdx, ry] of [0.072 * S, -0.072 * S].entries()) {
            const rivet = makeMesh(`harness_rivet_${sideTag}_${rIdx + 1}`, new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.014 * S, 8), matRachis);
            rivet.rotation.x = Math.PI * 0.5;
            rivet.position.set(sgn * (L.hubW * 0.34), ry, L.hubD * 0.52);
            hubBone.add(rivet);
        }
    }

    const siphonTube = makeMesh('harness_siphon_tube', makeTaperedTube([
        [L.hubW * 0.36, 0.085 * S, 0.016 * S],
        [L.hubW * 0.44, 0.045 * S, 0.044 * S],
        [L.hubW * 0.24, 0.010 * S, 0.052 * S]
    ], [0.008 * S, 0.007 * S, 0.006 * S], 10, 8), matRachis);
    const pressureBoss = makeMesh('harness_pressure_boss', makeLatheProfile([
        [0, 0],
        [0.018 * S, 0],
        [0.018 * S, 0.016 * S],
        [0.012 * S, 0.022 * S],
        [0, 0.022 * S]
    ], 12), matSpineDark);
    pressureBoss.rotation.x = Math.PI * 0.5;
    pressureBoss.position.set(-L.hubW * 0.34, -0.024 * S, L.hubD * 0.50);
    hubBone.add(siphonTube, pressureBoss);

    if (hasMercuryVial) {
        const bezelGeo = makeLatheProfile([
            [0, 0],
            [L.rVial * 1.18, 0],
            [L.rVial * 1.18, 0.018 * S],
            [L.rVial * 0.96, 0.024 * S],
            [0, 0.024 * S]
        ], 20);
        const vialBezel = makeMesh('harness_vial_bezel', bezelGeo, matSpineDark);
        vialBezel.rotation.x = Math.PI * 0.5;
        vialBezel.position.set(0, -0.005 * S, L.hubD * 0.50);

        const domeGeo = makeLatheProfile([
            [0, 0],
            [L.rVial * 0.96, 0],
            [L.rVial * 0.92, L.rVial * 0.38],
            [L.rVial * 0.72, L.rVial * 0.74],
            [L.rVial * 0.36, L.rVial * 0.94],
            [0, L.rVial * 1.02]
        ], 20);
        const vialGlass = makeMesh('harness_vial_glass', domeGeo, matGlass, false);
        vialGlass.rotation.x = Math.PI * 0.5;
        vialGlass.position.set(0, -0.005 * S, L.hubD * 0.50 + 0.012 * S);
        hubBone.add(vialBezel, vialGlass);

        const corePivot = markNamedPart(makeBonePivot('core_pivot', hubBone, [0, -0.005 * S, L.hubD * 0.50 + 0.032 * S], {
            role: 'energy_core',
            kind: 'skinned_bone',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const coreGem = makeMesh('harness_mercury_core', makeFaceted(new THREE.OctahedronGeometry(L.rVial * 0.56, 0)), matCore, false);
        const gyroRingA = makeMesh('harness_gyro_ring_a', new THREE.TorusGeometry(L.rVial * 0.72, 0.0045 * S, 8, 20), matRachis);
        gyroRingA.rotation.x = 0.45;
        const gyroRingB = makeMesh('harness_gyro_ring_b', new THREE.TorusGeometry(L.rVial * 0.64, 0.0040 * S, 8, 20), matRachis);
        gyroRingB.rotation.y = 0.55;
        corePivot.add(coreGem, gyroRingA, gyroRingB);
    } else {
        const sealedCap = makeMesh('harness_sealed_plate', makeRecessedPanel(0.105 * S, 0.115 * S, 0.022 * S, 0.015 * S, 0.009 * S, 0.004 * S), matSpineDark);
        sealedCap.position.set(0, -0.005 * S, L.hubD * 0.50 + 0.006 * S);
        hubBone.add(sealedCap);
    }

    const plumageStyle = colorway === 'alchemical_gilt' ? 'plume_phoenix' : 'seraphim_mecha';

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, hubBone, {
            space: 'back_mount',
            wingType: 'avian',
            scale: S,
            scapulaHalfW: L.scapulaHalfW,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount
        });
        const sgn = chain.sgn;

        const shCap = makeMesh(`wing_shoulder_cap_${side}`, makeRoundedBox(0.088 * S, 0.082 * S, 0.072 * S, 0.018 * S, 2, 2.5), matRachis);
        shCap.position.set(sgn * 0.028 * S, 0.018 * S, 0.004 * S);
        const shTrim = makeMesh(`wing_shoulder_trim_${side}`, makeRoundedBox(0.064 * S, 0.056 * S, 0.078 * S, 0.012 * S, 2, 2.4), matSpineDark);
        shTrim.position.set(sgn * 0.024 * S, 0.014 * S, 0.004 * S);
        const humerusSpar = makeMesh(`wing_rachis_humerus_${side}`, makeTaperedTube([[0, 0, 0], chain.humerusEndLocal], [0.026 * S, 0.020 * S], 10, 8), matRachis);
        chain.shoulderHost.add(shCap, shTrim, humerusSpar);

        if (hasMercuryVial) {
            const vernierPts = [
                [0, 0.028 * S],
                [sgn * 0.11 * S, 0.056 * S],
                [sgn * 0.14 * S, 0.012 * S],
                [sgn * 0.03 * S, -0.018 * S]
            ];
            const vernierFin = makeMesh(`wing_vernier_fin_${side}`, makeBeveledExtrude(vernierPts, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), matRachis);
            vernierFin.position.set(sgn * 0.02 * S, -0.038 * S, 0.026 * S);
            chain.shoulderHost.add(vernierFin);
        }

        addSocket(`thruster_fx_${side}`, chain.shoulderHost, [sgn * 0.05 * S, -0.045 * S, 0.042 * S], [0.25, sgn * 0.25, 0], {
            accepts: ['vfx_thruster']
        });

        const elKnuckle = makeMesh(`wing_elbow_knuckle_${side}`, makeRoundedBox(0.068 * S, 0.066 * S, 0.058 * S, 0.016 * S, 2, 2.5), matRachis);
        const elPin = makeMesh(`wing_elbow_pin_${side}`, new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.066 * S, 8), matSpineDark);
        elPin.rotation.x = Math.PI * 0.5;
        const elNode = makeMesh(`wing_elbow_node_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), matCore, false);
        elNode.position.set(0, 0.004 * S, 0.030 * S);
        const radiusSpar = makeMesh(`wing_rachis_radius_${side}`, makeTaperedTube([[0, 0, 0], chain.radiusEndLocal], [0.021 * S, 0.014 * S], 10, 8), matRachis);
        chain.elbowHost.add(elKnuckle, elPin, elNode, radiusSpar);

        const wrKnuckle = makeMesh(`wing_wrist_knuckle_${side}`, makeRoundedBox(0.056 * S, 0.054 * S, 0.048 * S, 0.014 * S, 2, 2.5), matRachis);
        const wrNode = makeMesh(`wing_wrist_node_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)), matCore, false);
        wrNode.position.set(0, 0.004 * S, 0.026 * S);
        const alulaSpur = makeMesh(`wing_alula_spur_${side}`, makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.045 * S, 0.092 * S, 0.036 * S],
            [sgn * 0.024 * S, 0.142 * S, 0.016 * S]
        ], [0.014 * S, 0.009 * S, 0.003 * S], 8, 6), matRachis);
        const manusSpar = makeMesh(`wing_rachis_manus_${side}`, makeTaperedTube([[0, 0, 0], chain.manusEndLocal], [0.015 * S, 0.006 * S], 10, 8), matRachis);
        chain.wristHost.add(wrKnuckle, wrNode, alulaSpur, manusSpar);

        buildAvianWingPlumage(chain, {
            primary: matVane,
            covert: matRachis,
            tip: matRachis,
            frame: matSpineDark
        }, {
            scale: S,
            style: plumageStyle,
            scapularCount: 3,
            secondaryCount: 6,
            primaryCount: 6,
            chordScale: 1.04,
            featherThickness: 0.012 * S
        });

        addCollider({
            name: `col_wing_${side}`,
            type: 'box',
            parentNode: chain.elbowPivot,
            rot: [0, 0, -sgn * 0.16],
            center: [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5 - 0.14 * S, chain.radiusEndLocal[2] * 0.5],
            halfExtents: [L.radiusLen * 0.65, 0.28 * S, 0.08 * S],
            layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'wings' });
    addCollider({
        name: 'col_wing_hub',
        type: 'box',
        parentNode: hubBone,
        center: [0, 0, 0],
        halfExtents: [0.13 * S, 0.16 * S, 0.06 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(((L.scapulaHalfW + L.humerusLen + L.radiusLen + L.manusLen) * 2).toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((0.46 * S).toFixed(4))
        }
    });
}
// Asset: chitin_insect_legs | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Articulated back-mount chitinous insectoid legs with segmented thoracic carapace & optional venom sac.

export const meta = {
    id: 'chitin_insect_legs',
    name: 'Chitin Insect Legs',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.88, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'foldable_wings'],
    sceneTags: ['wings', 'wearable', 'insect', 'chitin', 'back_mount', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_beetle', options: ['obsidian_beetle', 'emerald_mantis', 'amber_hornet', 'void_arachnid'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        legPairs: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasVenomSac: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Beetle Hex-Rig',
            values: { colorway: 'obsidian_beetle', pauldronsTier: 2, legPairs: 3, foldAmount: 0.0, hasVenomSac: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tucked Mantis Quad',
            values: { colorway: 'emerald_mantis', pauldronsTier: 1, legPairs: 2, foldAmount: 0.8, hasVenomSac: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Hornet Overlord',
            values: { colorway: 'amber_hornet', pauldronsTier: 3, legPairs: 3, foldAmount: 0.0, hasVenomSac: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Void Arachnid',
            values: { colorway: 'void_arachnid', pauldronsTier: 2, legPairs: 3, foldAmount: 0.2, hasVenomSac: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stalker Mantis Quad',
            values: { colorway: 'emerald_mantis', pauldronsTier: 2, legPairs: 2, foldAmount: 0.4, hasVenomSac: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['chitin_mandible_helm', 'arachnid_silk_cape', 'venom_fang_daggers', 'scarab_tower_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, lodSeg, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeLatheProfile, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_beetle', 'emerald_mantis', 'amber_hornet', 'void_arachnid'], 'obsidian_beetle');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const legPairs = clampInt(options.legPairs, 2, 3, 3);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasVenomSac = options.hasVenomSac !== undefined ? Boolean(options.hasVenomSac) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, legPairs, foldAmount, hasVenomSac, nightMode, scale: S });

    const PALETTES = {
        obsidian_beetle: { shell: '#2B3446', trim: '#4A2B52', membrane: '#5A4A42', metal: '#D4A24C', core: '#00E5FF' },
        emerald_mantis: { shell: '#2E7D4A', trim: '#1D4430', membrane: '#6A5B44', metal: '#D4A24C', core: '#9CFF2E' },
        amber_hornet: { shell: '#C97B24', trim: '#2E2A28', membrane: '#5C4332', metal: '#B8C4D0', core: '#FF9E2C' },
        void_arachnid: { shell: '#3B2552', trim: '#211B2B', membrane: '#504056', metal: '#B8C4D0', core: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_beetle;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('wings', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        hubZ: Math.max(0.058 * S, clr.hubClearZ * S),
        hubY: clr.pauldronClearY * S,
        scapulaHalfW: Math.max(0.115 * S, clr.scapulaHalfW * S),
        hubW: 0.25 * S,
        hubH: 0.30 * S,
        hubD: 0.088 * S,
        femurLen: 0.34 * S,
        tibiaLen: 0.42 * S,
        tarsusLen: 0.30 * S,
        rCoxa: 0.036 * S,
        rFemur: 0.030 * S,
        rTibia: 0.022 * S,
        rTarsus: 0.015 * S,
        rSac: 0.054 * S
    });

    const matShell = makeMat('mat_chitin_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.34, metalness: 0.16, hdrMetalness: 0.32,
        clearcoat: 0.45, clearcoatRoughness: 0.18, microKind: 'scales'
    });
    const matTrim = makeMat('mat_chitin_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.12, microKind: 'horn_bone'
    });
    const matMembrane = makeMat('mat_joint_membrane', 'organic_skin', {
        color: pal.membrane, roughness: 0.82, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matMetal = makeMat('mat_harness_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_venom_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matSigil = makeCanvasDecal('mat_carapace_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.42;
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.72);
        ctx.lineTo(cx + rad * 0.46, cy);
        ctx.lineTo(cx, cy + rad * 0.72);
        ctx.lineTo(cx - rad * 0.46, cy);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.35,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_beetle;
        if (matByName.mat_chitin_shell) matByName.mat_chitin_shell.color.set(p.shell);
        if (matByName.mat_chitin_trim) matByName.mat_chitin_trim.color.set(p.trim);
        if (matByName.mat_joint_membrane) matByName.mat_joint_membrane.color.set(p.membrane);
        if (matByName.mat_harness_metal) matByName.mat_harness_metal.color.set(p.metal);
        if (matByName.mat_venom_core) {
            matByName.mat_venom_core.color.set(p.core);
            setDayEmissive(matByName.mat_venom_core, p.core, 0.30);
            setNightEmissive(matByName.mat_venom_core, p.core, 1.45);
        }
        if (matByName.mat_carapace_sigil) {
            setDayEmissive(matByName.mat_carapace_sigil, p.core, 0.15);
            setNightEmissive(matByName.mat_carapace_sigil, p.core, 0.75);
        }
    });

    const hubPivot = markNamedPart(mountPivotAtLocal('harness_hub_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'wing_hub', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-8, 12] }
    }));

    const mountPad = makeMesh('harness_mount_pad', makeRoundedBox(0.18 * S, 0.22 * S, 0.032 * S, 0.010 * S, 2, 2.4), matMetal);
    mountPad.position.set(0, 0, -0.040 * S);
    hubPivot.add(mountPad);

    for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
        const cushion = makeMesh(`harness_cushion_${sideTag}`, makeRoundedBox(0.056 * S, 0.19 * S, 0.026 * S, 0.012 * S, 2, 2.5), matMembrane);
        cushion.position.set(sgn * 0.068 * S, 0, -0.030 * S);
        hubPivot.add(cushion);
    }

    const thoraxMain = markNamedPart(makeMesh(
        'thorax_carapace_main',
        makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.028 * S, { segments: 2, smoothness: 2.5, taper: 1.12, taperAnchor: 'bottom' }),
        matShell
    ));
    thoraxMain.position.set(0, 0, 0.008 * S);
    hubPivot.add(thoraxMain);

    const tergiteTop = makeMesh('thorax_tergite_top', makeCurvedPatch(0.22 * S, 0.105 * S, 0.022 * S, 0.85, 0.45, { segX: 8, segY: 5, oval: 0.75 }), matTrim);
    tergiteTop.position.set(0, 0.095 * S, 0.052 * S);
    tergiteTop.rotation.x = -0.14;
    const tergiteMid = makeMesh('thorax_tergite_mid', makeCurvedPatch(0.24 * S, 0.095 * S, 0.020 * S, 0.90, 0.35, { segX: 8, segY: 5, oval: 0.70 }), matShell);
    tergiteMid.position.set(0, 0.012 * S, 0.056 * S);
    const tergiteBot = makeMesh('thorax_tergite_bot', makeCurvedPatch(0.18 * S, 0.088 * S, 0.018 * S, 0.80, 0.50, { segX: 8, segY: 5, oval: 0.85 }), matTrim);
    tergiteBot.position.set(0, -0.092 * S, 0.048 * S);
    tergiteBot.rotation.x = 0.18;
    hubPivot.add(tergiteTop, tergiteMid, tergiteBot);

    const claspTop = makeMesh('harness_clasp_top', makeRoundedBox(0.11 * S, 0.046 * S, 0.044 * S, 0.012 * S, 2, 2.4), matMetal);
    claspTop.position.set(0, 0.158 * S, 0.006 * S);
    const claspBot = makeMesh('harness_clasp_bot', makeRoundedBox(0.088 * S, 0.042 * S, 0.040 * S, 0.011 * S, 2, 2.4), matMetal);
    claspBot.position.set(0, -0.154 * S, 0.004 * S);
    hubPivot.add(claspTop, claspBot);

    for (const [ri, rx] of [-0.072 * S, 0.072 * S].entries()) {
        for (const [rj, ry] of [0.115 * S, -0.115 * S].entries()) {
            const bolt = makeMesh(`thorax_rivet_${ri}_${rj}`, new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.018 * S, 6), matMetal);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(rx, ry, 0.052 * S);
            hubPivot.add(bolt);
        }
    }

    const asymTagLoop = makeMesh('thorax_asym_clasp_l', makeRoundedBox(0.036 * S, 0.052 * S, 0.026 * S, 0.008 * S, 2, 2.4), matMetal);
    asymTagLoop.position.set(-0.118 * S, 0.118 * S, 0.026 * S);
    asymTagLoop.rotation.z = 0.24;
    const asymMandibleTag = makeMesh(
        'thorax_asym_crest_r',
        makeTaperedTube([[0, 0, 0], [0.032 * S, 0.068 * S, 0.028 * S], [0.018 * S, 0.115 * S, 0.012 * S]], [0.015 * S, 0.010 * S, 0.003 * S], lodSeg(8, 6), lodSeg(6, 5), { profile: 'blade_lock' }),
        matTrim
    );
    asymMandibleTag.position.set(0.078 * S, 0.118 * S, 0.032 * S);
    hubPivot.add(asymTagLoop, asymMandibleTag);

    mountSurfaceDecal('thorax_sigil_decal', tergiteTop, matSigil, [0.082 * S, 0.082 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: hubPivot
    });

    if (hasVenomSac) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', hubPivot, [0, -0.018 * S, 0.070 * S], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0.006 * S, bobHz: 1.2 }
        }));
        const sacProfile = [
            [0, -0.072 * S],
            [0.034 * S, -0.054 * S],
            [L.rSac, -0.014 * S],
            [0.048 * S, 0.036 * S],
            [0.026 * S, 0.064 * S],
            [0, 0.074 * S]
        ];
        const venomSac = makeMesh('venom_sac_core', makeLatheProfile(sacProfile, lodSeg(14, 10), [1.0, 1.0, 0.78]), matCore);
        const sacCollar = makeMesh('venom_sac_collar', new THREE.TorusGeometry(0.042 * S, 0.010 * S, 6, lodSeg(14, 10)), matMetal);
        sacCollar.position.set(0, 0, -0.014 * S);
        corePivot.add(venomSac, sacCollar);

        for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
            const rib = makeMesh(
                `venom_cage_rib_${sideTag}`,
                makeTaperedTube(
                    [[sgn * 0.042 * S, 0.062 * S, -0.012 * S], [sgn * 0.062 * S, 0.0, 0.032 * S], [sgn * 0.036 * S, -0.064 * S, -0.012 * S]],
                    [0.010 * S, 0.012 * S, 0.009 * S], lodSeg(10, 6), lodSeg(6, 5)
                ),
                matTrim
            );
            corePivot.add(rib);

            const dorsalSpine = makeMesh(
                `thorax_dorsal_spine_${sideTag}`,
                makeTaperedTube(
                    [[sgn * 0.048 * S, 0.125 * S, 0.026 * S], [sgn * 0.082 * S, 0.195 * S, 0.068 * S], [sgn * 0.064 * S, 0.245 * S, 0.045 * S]],
                    [0.018 * S, 0.011 * S, 0.003 * S], lodSeg(8, 6), lodSeg(6, 5), { profile: 'blade_lock' }
                ),
                matShell
            );
            hubPivot.add(dorsalSpine);
        }
    }

    const PAIR_CONFIGS = [
        {
            idx: 1,
            mountXMul: 0.90,
            mountY: 0.095 * S,
            mountZ: 0.026 * S,
            femurVec: [0.24 * S, 0.25 * S, 0.08 * S],
            tibiaVec: [0.28 * S, -0.20 * S, 0.16 * S],
            tarsusVec: [-0.04 * S, -0.26 * S, 0.12 * S],
            scaleMul: 1.04,
            coxaFoldY: 0.58,
            coxaFoldZ: -0.45,
            kneeFoldZ: 0.92,
            tarsusFoldZ: 0.55
        },
        {
            idx: 2,
            mountXMul: 1.00,
            mountY: 0.004 * S,
            mountZ: 0.030 * S,
            femurVec: [0.30 * S, 0.11 * S, 0.10 * S],
            tibiaVec: [0.26 * S, -0.26 * S, 0.14 * S],
            tarsusVec: [-0.05 * S, -0.24 * S, 0.10 * S],
            scaleMul: 1.00,
            coxaFoldY: 0.65,
            coxaFoldZ: -0.30,
            kneeFoldZ: 0.98,
            tarsusFoldZ: 0.62
        },
        {
            idx: 3,
            mountXMul: 0.86,
            mountY: -0.084 * S,
            mountZ: 0.024 * S,
            femurVec: [0.24 * S, -0.06 * S, 0.09 * S],
            tibiaVec: [0.22 * S, -0.28 * S, 0.12 * S],
            tarsusVec: [-0.06 * S, -0.21 * S, 0.09 * S],
            scaleMul: 0.88,
            coxaFoldY: 0.72,
            coxaFoldZ: -0.18,
            kneeFoldZ: 1.04,
            tarsusFoldZ: 0.68
        }
    ];

    const activePairs = PAIR_CONFIGS.slice(0, legPairs);
    const kneeRefs = { l: null, r: null };

    for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
        for (const cfg of activePairs) {
            const pfx = `leg_${sideTag}${cfg.idx}`;
            const sm = cfg.scaleMul;
            const jitter = (rand() - 0.5) * 0.035;

            const coxaPos = [sgn * L.scapulaHalfW * cfg.mountXMul, cfg.mountY, cfg.mountZ];
            const coxaPivot = markNamedPart(mountPivotAtLocal(`${pfx}_pivot`, hubPivot, coxaPos, {
                role: 'leg_coxa',
                kind: 'rigid_pivot',
                order: 'ZXY',
                axes: ['x', 'y', 'z'],
                limitsDeg: {
                    x: [-35, 35],
                    y: sgn < 0 ? [-45, 70] : [-70, 45],
                    z: sgn < 0 ? [-40, 55] : [-55, 40]
                }
            }));

            const socketRing = makeMesh(`${pfx}_socket_ring`, new THREE.TorusGeometry(L.rCoxa * sm, 0.011 * S * sm, 6, lodSeg(12, 8)), matMetal);
            socketRing.rotation.y = Math.PI * 0.5;
            socketRing.position.set(-sgn * 0.010 * S, 0, 0);
            const coxaBall = makeMesh(`${pfx}_coxa_joint`, new THREE.SphereGeometry(L.rCoxa * 0.88 * sm, lodSeg(10, 8), lodSeg(8, 6)), matMembrane);
            coxaPivot.add(socketRing, coxaBall);

            const coxaOffset = makeOffsetGroup(coxaPivot, `${pfx}_coxa_offset`, {
                rot: [jitter, -sgn * cfg.coxaFoldY * foldAmount, sgn * cfg.coxaFoldZ * foldAmount]
            });

            const femurEnd = [sgn * cfg.femurVec[0], cfg.femurVec[1], cfg.femurVec[2]];
            const femurMid = [femurEnd[0] * 0.52, femurEnd[1] * 0.58 + 0.022 * S, femurEnd[2] * 0.50 + 0.016 * S];

            const coxaCap = makeMesh(`${pfx}_coxa_cap`, makeRoundedBox(0.068 * S * sm, 0.056 * S * sm, 0.058 * S * sm, 0.016 * S * sm, 2, 2.5), matTrim);
            coxaCap.position.set(sgn * 0.024 * S * sm, 0.012 * S * sm, 0.006 * S);

            const femurMesh = makeMesh(
                `${pfx}_femur`,
                makeTaperedTube(
                    [[-sgn * 0.016 * S, 0, 0], femurMid, femurEnd],
                    [L.rFemur * 1.05 * sm, L.rFemur * 1.24 * sm, L.rFemur * 0.82 * sm],
                    lodSeg(10, 7), lodSeg(8, 6), { profile: 'd_trim', aspect: 1.18, normalHint: [0, 1, 0] }
                ),
                matShell
            );

            const femurRidge = makeMesh(
                `${pfx}_femur_plate`,
                makeTaperedTube(
                    [[sgn * 0.020 * S, 0.022 * S, 0.012 * S], [femurMid[0], femurMid[1] + 0.026 * S * sm, femurMid[2] + 0.010 * S], [femurEnd[0] * 0.88, femurEnd[1] + 0.018 * S * sm, femurEnd[2] + 0.008 * S]],
                    [0.014 * S * sm, 0.019 * S * sm, 0.010 * S * sm],
                    lodSeg(8, 6), lodSeg(6, 5), { profile: 'blade_lock' }
                ),
                matTrim
            );
            coxaOffset.add(coxaCap, femurMesh, femurRidge);

            const kneePivot = markNamedPart(mountPivotAtLocal(`${pfx}_knee_pivot`, coxaOffset, femurEnd, {
                role: 'leg_knee',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['z', 'y'],
                limitsDeg: {
                    z: sgn < 0 ? [-20, 115] : [-115, 20],
                    y: [-25, 25]
                }
            }));
            if (cfg.idx === 2) kneeRefs[sideTag] = kneePivot;

            const kneeBall = makeMesh(`${pfx}_knee_joint`, new THREE.SphereGeometry(L.rFemur * 0.82 * sm, lodSeg(10, 8), lodSeg(8, 6)), matMembrane);
            kneePivot.add(kneeBall);

            const kneeOffset = makeOffsetGroup(kneePivot, `${pfx}_knee_offset`, {
                rot: [0, 0, -sgn * cfg.kneeFoldZ * foldAmount]
            });

            const patellaGuard = makeMesh(`${pfx}_patella_guard`, makeRoundedBox(0.054 * S * sm, 0.062 * S * sm, 0.056 * S * sm, 0.016 * S * sm, 2, 2.5), matTrim);
            patellaGuard.position.set(sgn * 0.012 * S * sm, 0.020 * S * sm, 0.006 * S);

            const kneeSpur = makeMesh(
                `${pfx}_knee_spur`,
                makeTaperedTube(
                    [[0, 0.016 * S, 0], [sgn * 0.048 * S * sm, 0.088 * S * sm, 0.018 * S * sm]],
                    [0.014 * S * sm, 0.003 * S * sm], lodSeg(7, 5), lodSeg(6, 5), { profile: 'blade_lock' }
                ),
                matShell
            );

            const tibiaEnd = [sgn * cfg.tibiaVec[0], cfg.tibiaVec[1], cfg.tibiaVec[2]];
            const tibiaMid = [tibiaEnd[0] * 0.56, tibiaEnd[1] * 0.46 + 0.018 * S, tibiaEnd[2] * 0.52 + 0.014 * S];

            const tibiaMesh = makeMesh(
                `${pfx}_tibia`,
                makeTaperedTube(
                    [[0, 0, 0], tibiaMid, tibiaEnd],
                    [L.rTibia * 1.12 * sm, L.rTibia * 0.96 * sm, L.rTibia * 0.72 * sm],
                    lodSeg(10, 7), lodSeg(7, 6), { profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1] }
                ),
                matShell
            );
            kneeOffset.add(patellaGuard, kneeSpur, tibiaMesh);

            if (hasVenomSac) {
                const kneeGland = makeMesh(`${pfx}_knee_gland`, new THREE.SphereGeometry(0.013 * S * sm, 8, 6), matCore, false);
                kneeGland.position.set(sgn * 0.010 * S * sm, 0.012 * S * sm, 0.030 * S * sm);
                kneeOffset.add(kneeGland);

                for (const [bi, frac] of [0.38, 0.68].entries()) {
                    const bx = tibiaEnd[0] * frac;
                    const by = tibiaEnd[1] * frac;
                    const bz = tibiaEnd[2] * frac;
                    const barb = makeMesh(
                        `${pfx}_tibia_barb_${bi}`,
                        makeTaperedTube(
                            [[bx, by, bz], [bx - sgn * 0.046 * S * sm, by - 0.036 * S * sm, bz + 0.014 * S * sm]],
                            [0.009 * S * sm, 0.0022 * S * sm], lodSeg(6, 5), 5, { profile: 'blade_lock' }
                        ),
                        matTrim
                    );
                    kneeOffset.add(barb);
                }
            }

            const tarsusPivot = markNamedPart(mountPivotAtLocal(`${pfx}_tarsus_pivot`, kneeOffset, tibiaEnd, {
                role: 'leg_tarsus',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['z', 'x'],
                limitsDeg: {
                    z: sgn < 0 ? [-35, 95] : [-95, 35],
                    x: [-30, 35]
                }
            }));

            const ankleBall = makeMesh(`${pfx}_ankle_joint`, new THREE.SphereGeometry(L.rTarsus * 0.95 * sm, lodSeg(8, 6), 6), matMembrane);
            tarsusPivot.add(ankleBall);

            const tarsusOffset = makeOffsetGroup(tarsusPivot, `${pfx}_tarsus_offset`, {
                rot: [0, 0, -sgn * cfg.tarsusFoldZ * foldAmount]
            });

            const ankleCuff = makeMesh(`${pfx}_ankle_cuff`, makeRoundedBox(0.036 * S * sm, 0.042 * S * sm, 0.038 * S * sm, 0.010 * S * sm, 2, 2.4), matMetal);
            ankleCuff.position.set(0, -0.008 * S * sm, 0);

            const tarsusEnd = [sgn * cfg.tarsusVec[0], cfg.tarsusVec[1], cfg.tarsusVec[2]];
            const tarsusMid1 = [tarsusEnd[0] * 0.35 + sgn * 0.032 * S, tarsusEnd[1] * 0.36, tarsusEnd[2] * 0.35 + 0.020 * S];
            const tarsusMid2 = [tarsusEnd[0] * 0.72 + sgn * 0.014 * S, tarsusEnd[1] * 0.74, tarsusEnd[2] * 0.72 + 0.014 * S];

            const tarsusClaw = makeMesh(
                `${pfx}_tarsus_claw`,
                makeTaperedTube(
                    [[0, 0.006 * S, 0], tarsusMid1, tarsusMid2, tarsusEnd],
                    [L.rTarsus * 1.15 * sm, L.rTarsus * 0.92 * sm, L.rTarsus * 0.56 * sm, 0.0024 * S * sm],
                    lodSeg(12, 8), lodSeg(7, 5), { profile: 'blade_lock' }
                ),
                matTrim
            );

            const dewclaw = makeMesh(
                `${pfx}_dewclaw`,
                makeTaperedTube(
                    [[0, -0.014 * S * sm, 0], [-sgn * 0.036 * S * sm, -0.056 * S * sm, 0.018 * S * sm]],
                    [0.008 * S * sm, 0.002 * S * sm], lodSeg(6, 5), 5, { profile: 'blade_lock' }
                ),
                matShell
            );

            tarsusOffset.add(ankleCuff, tarsusClaw, dewclaw);
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'wings' });

    addCollider({
        name: 'col_chitin_hub',
        type: 'box',
        parentNode: hubPivot,
        center: [0, 0, 0.015 * S],
        halfExtents: [0.15 * S, 0.17 * S, 0.075 * S],
        layer: 'equipment'
    });

    for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
        const kneeHost = kneeRefs[sideTag] || hubPivot;
        addCollider({
            name: `col_chitin_legs_${sideTag}`,
            type: 'box',
            parentNode: kneeHost,
            center: [sgn * 0.14 * S, -0.14 * S, 0.08 * S],
            rot: [0, -sgn * 0.22, sgn * 0.18],
            halfExtents: [0.24 * S, 0.32 * S, 0.12 * S],
            layer: 'equipment'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(((L.scapulaHalfW + L.femurLen + L.tibiaLen) * 2).toFixed(4)),
            humerusLength: Number(L.femurLen.toFixed(4)),
            radiusLength: Number(L.tibiaLen.toFixed(4)),
            manusLength: Number(L.tarsusLen.toFixed(4)),
            foldedWidth: Number((0.48 * S).toFixed(4))
        }
    });
}
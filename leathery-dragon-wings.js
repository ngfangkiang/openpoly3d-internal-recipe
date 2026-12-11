// Asset: leathery_dragon_wings | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (wings) | Rig: aquatic_flyer (3-Stage Z-Fold + Thumb Claw)
// Style: vinyl_chibi | Micro-PBR: scales + leather + horn_bone + brushed brass

export const meta = {
    id: 'leathery_dragon_wings',
    name: 'Leathery Dragon Wings',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.90,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_back', 'foldable_wings', 'articulated_claws'],
    sceneTags: ['wings', 'dragon', 'leather', 'wearable', 'fantasy', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'crimson_drake',
            options: ['crimson_drake', 'obsidian_wyvern', 'emerald_basilisk']
        },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasSpineRidges: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Drake Spread',
            values: { colorway: 'crimson_drake', pauldronsTier: 2, spanRatio: 1.0, foldAmount: 0.0, hasSpineRidges: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Folded Scout Wings',
            values: { colorway: 'crimson_drake', pauldronsTier: 1, spanRatio: 0.8, foldAmount: 0.8, hasSpineRidges: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Obsidian Elder Wyvern',
            values: { colorway: 'obsidian_wyvern', pauldronsTier: 3, spanRatio: 1.3, foldAmount: 0.0, hasSpineRidges: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Ember Night Wyvern',
            values: { colorway: 'obsidian_wyvern', pauldronsTier: 2, spanRatio: 1.1, foldAmount: 0.2, hasSpineRidges: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sleek Emerald Glider',
            values: { colorway: 'emerald_basilisk', pauldronsTier: 1, spanRatio: 1.2, foldAmount: 0.4, hasSpineRidges: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['dragonscale_pauldron_cape', 'drake_horned_helm', 'dragon_breath_vfx', 'wyvern_fang_greatsword'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeRoundedBox, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeBackMountWingChain, makeSkinnedWingMembrane,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_drake', 'obsidian_wyvern', 'emerald_basilisk'], 'crimson_drake');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const spanRatio = clamp(options.spanRatio, 0.8, 1.3, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasSpineRidges = options.hasSpineRidges !== undefined ? Boolean(options.hasSpineRidges) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spanRatio, foldAmount, hasSpineRidges, nightMode, scale: S });

    const PALETTES = {
        crimson_drake: {
            scale: '#7A242D',
            membrane: '#A6463B',
            horn: '#E4D5B7',
            leather: '#4B2E1E',
            brass: '#D4A24C',
            ember: '#FF9E2C'
        },
        obsidian_wyvern: {
            scale: '#323842',
            membrane: '#5E2B3E',
            horn: '#C9BFA9',
            leather: '#2B2528',
            brass: '#A8B2BE',
            ember: '#FF3B6B'
        },
        emerald_basilisk: {
            scale: '#2B5E44',
            membrane: '#58824B',
            horn: '#E6DBC0',
            leather: '#493524',
            brass: '#C99B49',
            ember: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_drake;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('wings', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        hubZ: Math.max(0.058 * S, clr.hubClearZ * S),
        hubY: clr.pauldronClearY * S,
        scapulaHalfW: clr.scapulaHalfW * S,
        hubW: 0.23 * S,
        hubH: 0.26 * S,
        hubD: 0.064 * S,
        humerusLen: 0.36 * S * spanRatio,
        radiusLen: 0.44 * S * spanRatio,
        manusLen: 0.46 * S * spanRatio,
        rHumerusBase: 0.032 * S,
        rHumerusTip: 0.025 * S,
        rRadiusTip: 0.019 * S,
        rManusTip: 0.008 * S,
        rFingerBase: 0.014 * S,
        rFingerTip: 0.005 * S
    });

    const matScale = makeMat('mat_dragon_scale', 'primary_surface', {
        color: pal.scale,
        roughness: 0.52,
        metalness: 0.05,
        microTexture: true,
        microKind: 'scales',
        normalScale: 0.55,
        aoMode: 'warm'
    });
    const matMembrane = makeMat('mat_wing_leather', 'organic_skin', {
        color: pal.membrane,
        roughness: 0.72,
        metalness: 0.02,
        microTexture: true,
        microKind: 'leather',
        normalScale: 0.50,
        side: THREE.DoubleSide,
        aoMode: 'warm'
    });
    const matHorn = makeMat('mat_horn_bone', 'secondary_trim', {
        color: pal.horn,
        roughness: 0.44,
        metalness: 0.04,
        microTexture: true,
        microKind: 'horn_bone',
        normalScale: 0.45,
        aoMode: 'warm'
    });
    const matLeather = makeMat('mat_harness_leather', 'cloth_accent', {
        color: pal.leather,
        roughness: 0.78,
        metalness: 0.02,
        microTexture: true,
        microKind: 'leather',
        normalScale: 0.45,
        aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matEmber = makeMat('mat_ember_core', 'emissive_core', {
        color: pal.ember,
        roughness: 0.12,
        metalness: 0.10,
        emissive: pal.ember,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.ember,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.ember,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_drake_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#241816';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.ember;
        ctx.lineWidth = w * 0.022;
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const x1 = cx + Math.cos(ang) * rOuter * 0.44;
            const y1 = cy + Math.sin(ang) * rOuter * 0.44;
            const x2 = cx + Math.cos(ang) * rOuter * 0.78;
            const y2 = cy + Math.sin(ang) * rOuter * 0.78;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        }
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.25,
        dayEmissive: pal.ember,
        dayEmissiveIntensity: 0.06,
        nightEmissive: pal.ember,
        nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_drake;
        if (matByName.mat_dragon_scale) matByName.mat_dragon_scale.color.set(p.scale);
        if (matByName.mat_wing_leather) matByName.mat_wing_leather.color.set(p.membrane);
        if (matByName.mat_horn_bone) matByName.mat_horn_bone.color.set(p.horn);
        if (matByName.mat_harness_leather) matByName.mat_harness_leather.color.set(p.leather);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_ember_core) {
            matByName.mat_ember_core.color.set(p.ember);
            setDayEmissive(matByName.mat_ember_core, p.ember, 0.22);
            setNightEmissive(matByName.mat_ember_core, p.ember, 1.45);
        }
        if (matByName.mat_drake_crest_decal) {
            setDayEmissive(matByName.mat_drake_crest_decal, p.ember, 0.06);
            setNightEmissive(matByName.mat_drake_crest_decal, p.ember, 0.45);
        }
    });

    const hubBone = markNamedPart(makeBonePivot('harness_hub_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'wing_hub',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-10, 10] }
    }));

    const hubPlate = markNamedPart(makeMesh(
        'harness_hub_plate',
        makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.020 * S, 2, 2.45, 0.88),
        matScale
    ));
    hubBone.add(hubPlate);

    const hubMountPad = makeMesh(
        'harness_mount_pad',
        makeRoundedBox(0.18 * S, 0.20 * S, 0.036 * S, 0.012 * S, 2, 2.35),
        matLeather
    );
    hubMountPad.position.set(0, 0, -0.038 * S);

    const hubCrestTop = makeMesh(
        'harness_crest_top',
        makeRoundedBox(0.12 * S, 0.068 * S, 0.048 * S, 0.014 * S, 2, 2.4, 0.82),
        matScale
    );
    hubCrestTop.position.set(0, 0.138 * S, 0.010 * S);

    const hubCrestBot = makeMesh(
        'harness_crest_bot',
        makeRoundedBox(0.10 * S, 0.066 * S, 0.044 * S, 0.012 * S, 2, 2.4, 1.18),
        matScale
    );
    hubCrestBot.position.set(0, -0.140 * S, 0.008 * S);

    const coreBezel = makeMesh(
        'harness_core_bezel',
        makeRoundedBox(0.105 * S, 0.115 * S, 0.030 * S, 0.020 * S, 2, 2.5),
        matBrass
    );
    coreBezel.position.set(0, 0.006 * S, 0.028 * S);

    hubBone.add(hubMountPad, hubCrestTop, hubCrestBot, coreBezel);

    mountSurfaceDecal('harness_crest_decal', hubPlate, matCrestDecal, [0.145 * S, 0.145 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const corePivot = markNamedPart(makeBonePivot('core_pivot', hubBone, [0, 0.006 * S, 0.052 * S], {
        role: 'energy_core',
        kind: 'skinned_bone',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh('harness_core_gem', makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)), matEmber, false);
    coreGem.scale.set(0.86, 1.18, 0.68);
    corePivot.add(coreGem);

    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const strap = makeMesh(
            `harness_strap_${side}`,
            makeTaperedTube(
                [
                    [sgn * 0.072 * S, 0.095 * S, -0.018 * S],
                    [sgn * 0.105 * S, 0.015 * S, -0.042 * S],
                    [sgn * 0.068 * S, -0.098 * S, -0.020 * S]
                ],
                [0.016 * S, 0.018 * S, 0.015 * S],
                8,
                6,
                { profile: 'strap', aspect: 0.45 }
            ),
            matLeather
        );
        const buckle = makeMesh(
            `harness_buckle_${side}`,
            makeRoundedBox(0.036 * S, 0.044 * S, 0.026 * S, 0.008 * S, 2, 2.3),
            matBrass
        );
        buckle.position.set(sgn * 0.098 * S, 0.055 * S, 0.016 * S);
        const rivetBot = makeMesh(
            `harness_rivet_${side}`,
            makeRoundedBox(0.026 * S, 0.026 * S, 0.022 * S, 0.008 * S, 2, 2.5),
            matBrass
        );
        rivetBot.position.set(sgn * 0.072 * S, -0.095 * S, 0.024 * S);
        hubBone.add(strap, buckle, rivetBot);
    }

    if (hasSpineRidges) {
        const spikeSpecs = [
            { id: 'top', y: 0.145 * S, z: 0.018 * S, lenY: 0.095 * S, lenZ: 0.078 * S, rBase: 0.020 * S },
            { id: 'mid', y: 0.088 * S, z: 0.024 * S, lenY: 0.055 * S, lenZ: 0.068 * S, rBase: 0.016 * S },
            { id: 'bot', y: -0.145 * S, z: 0.016 * S, lenY: -0.075 * S, lenZ: 0.064 * S, rBase: 0.017 * S }
        ];
        for (const sp of spikeSpecs) {
            const spike = makeMesh(
                `harness_spine_spike_${sp.id}`,
                makeTaperedTube(
                    [
                        [0, sp.y, sp.z - 0.012 * S],
                        [0, sp.y + sp.lenY * 0.48, sp.z + sp.lenZ * 0.58],
                        [0, sp.y + sp.lenY, sp.z + sp.lenZ]
                    ],
                    [sp.rBase, sp.rBase * 0.58, 0.003 * S],
                    8,
                    7
                ),
                matHorn
            );
            hubBone.add(spike);
        }
    }

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, hubBone, {
            space: 'back_mount',
            wingType: 'bat_dragon',
            scale: S,
            scapulaHalfW: L.scapulaHalfW,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount
        });
        const sgn = chain.sgn;

        const shCollar = makeMesh(
            `wing_shoulder_collar_${side}`,
            makeRoundedBox(0.088 * S, 0.086 * S, 0.076 * S, 0.022 * S, 2, 2.45),
            matScale
        );
        shCollar.position.set(sgn * 0.024 * S, 0.014 * S, 0);

        const shRing = makeMesh(
            `wing_shoulder_ring_${side}`,
            makeRoundedBox(0.044 * S, 0.092 * S, 0.084 * S, 0.012 * S, 2, 2.4),
            matBrass
        );
        shRing.position.set(sgn * 0.056 * S, 0.016 * S, 0);

        const hEnd = chain.humerusEndLocal;
        const hMid = [hEnd[0] * 0.52, hEnd[1] * 0.52 + 0.024 * S, hEnd[2] * 0.52 + 0.014 * S];
        const humerusMesh = markNamedPart(makeMesh(
            `wing_humerus_${side}`,
            makeTaperedTube([[0, 0, 0], hMid, hEnd], [L.rHumerusBase, L.rHumerusBase * 0.94, L.rHumerusTip], 10, 8),
            matScale
        ));
        chain.shoulderHost.add(shCollar, shRing, humerusMesh);

        if (hasSpineRidges) {
            const humRidge = makeMesh(
                `wing_humerus_ridge_${side}`,
                makeTaperedTube(
                    [
                        [hMid[0] * 0.65, hMid[1] * 0.65 + 0.015 * S, hMid[2] * 0.65],
                        [hMid[0], hMid[1] + 0.056 * S, hMid[2] + 0.028 * S],
                        [hEnd[0] * 0.88, hEnd[1] * 0.88 + 0.036 * S, hEnd[2] * 0.88 + 0.016 * S]
                    ],
                    [0.012 * S, 0.014 * S, 0.005 * S],
                    8,
                    6
                ),
                matHorn
            );
            chain.shoulderHost.add(humRidge);
        }

        const elKnuckle = makeMesh(
            `wing_elbow_knuckle_${side}`,
            makeRoundedBox(0.068 * S, 0.068 * S, 0.062 * S, 0.018 * S, 2, 2.45),
            matScale
        );
        const rEnd = chain.radiusEndLocal;
        const rMid = [rEnd[0] * 0.50, rEnd[1] * 0.50 + 0.028 * S, rEnd[2] * 0.50 + 0.010 * S];
        const radiusMesh = markNamedPart(makeMesh(
            `wing_radius_${side}`,
            makeTaperedTube([[0, 0, 0], rMid, rEnd], [L.rHumerusTip, L.rHumerusTip * 0.86, L.rRadiusTip], 10, 8),
            matScale
        ));
        chain.elbowHost.add(elKnuckle, radiusMesh);

        if (hasSpineRidges) {
            const elSpur = makeMesh(
                `wing_elbow_spur_${side}`,
                makeTaperedTube(
                    [
                        [0, -0.010 * S, 0],
                        [-sgn * 0.032 * S, -0.048 * S, 0.022 * S],
                        [-sgn * 0.058 * S, -0.095 * S, 0.038 * S]
                    ],
                    [0.015 * S, 0.010 * S, 0.003 * S],
                    8,
                    6
                ),
                matHorn
            );
            chain.elbowHost.add(elSpur);
        }

        const wrKnuckle = makeMesh(
            `wing_wrist_knuckle_${side}`,
            makeRoundedBox(0.058 * S, 0.058 * S, 0.052 * S, 0.016 * S, 2, 2.45),
            matScale
        );
        const wrCuff = makeMesh(
            `wing_wrist_cuff_${side}`,
            makeRoundedBox(0.042 * S, 0.064 * S, 0.058 * S, 0.010 * S, 2, 2.4),
            matBrass
        );
        wrCuff.position.set(-sgn * 0.016 * S, -0.006 * S, 0);

        const mEnd = chain.manusEndLocal;
        const mMid = [mEnd[0] * 0.52, mEnd[1] * 0.52 + 0.020 * S, mEnd[2] * 0.52];
        const manusMesh = markNamedPart(makeMesh(
            `wing_manus_${side}`,
            makeTaperedTube([[0, 0, 0], mMid, mEnd], [L.rRadiusTip, L.rRadiusTip * 0.68, L.rManusTip], 10, 8),
            matScale
        ));
        const tipClaw = makeMesh(
            `wing_tip_claw_${side}`,
            makeTaperedTube(
                [
                    [mEnd[0] * 0.96, mEnd[1] * 0.96, mEnd[2] * 0.96],
                    [mEnd[0] + sgn * 0.045 * S, mEnd[1] + 0.024 * S, mEnd[2] + 0.018 * S],
                    [mEnd[0] + sgn * 0.088 * S, mEnd[1] + 0.010 * S, mEnd[2] + 0.044 * S]
                ],
                [L.rManusTip * 1.15, L.rManusTip * 0.72, 0.0025 * S],
                8,
                6
            ),
            matHorn
        );
        chain.wristHost.add(wrKnuckle, wrCuff, manusMesh, tipClaw);

        const clawPivot = markNamedPart(makeBonePivot(
            `wing_claw_${side}_pivot`,
            chain.wristHost,
            [sgn * 0.012 * S, 0.022 * S, 0.014 * S],
            {
                role: 'wing_claw',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'y'],
                limitsDeg: { x: [-30, 45], y: [-20, 20] }
            }
        ));
        const thumbBase = makeMesh(
            `wing_thumb_base_${side}`,
            makeRoundedBox(0.032 * S, 0.036 * S, 0.032 * S, 0.010 * S, 2, 2.4),
            matScale
        );
        const thumbClaw = makeMesh(
            `wing_thumb_claw_${side}`,
            makeTaperedTube(
                [
                    [0, 0, 0],
                    [sgn * 0.022 * S, 0.068 * S, 0.036 * S],
                    [sgn * 0.036 * S, 0.118 * S, 0.082 * S]
                ],
                [0.016 * S, 0.011 * S, 0.003 * S],
                9,
                7
            ),
            matHorn
        );
        clawPivot.add(thumbBase, thumbClaw);

        let fIdx = 0;
        for (const spar of chain.fingerSparsInWrist) {
            if (spar.isLeadingEdge) continue;
            fIdx++;
            const fStart = spar.start;
            const fEnd = spar.end;
            const fMid = [
                (fStart[0] + fEnd[0]) * 0.5,
                (fStart[1] + fEnd[1]) * 0.5,
                (fStart[2] + fEnd[2]) * 0.5 + 0.012 * S
            ];
            const fMesh = makeMesh(
                `wing_finger_rib_${fIdx}_${side}`,
                makeTaperedTube([fStart, fMid, fEnd], [L.rFingerBase, L.rFingerBase * 0.68, L.rFingerTip], 9, 6),
                matScale
            );
            const fDirX = fEnd[0] - fStart[0];
            const fDirY = fEnd[1] - fStart[1];
            const fDirZ = fEnd[2] - fStart[2];
            const fLen = Math.hypot(fDirX, fDirY, fDirZ) || 1;
            const tipLen = 0.042 * S;
            const fTip = makeMesh(
                `wing_finger_tip_${fIdx}_${side}`,
                makeTaperedTube(
                    [
                        [fEnd[0] - (fDirX / fLen) * 0.010 * S, fEnd[1] - (fDirY / fLen) * 0.010 * S, fEnd[2] - (fDirZ / fLen) * 0.010 * S],
                        [fEnd[0] + (fDirX / fLen) * tipLen, fEnd[1] + (fDirY / fLen) * tipLen, fEnd[2] + (fDirZ / fLen) * tipLen + 0.014 * S]
                    ],
                    [L.rFingerTip * 1.25, 0.002 * S],
                    6,
                    6
                ),
                matHorn
            );
            chain.wristHost.add(fMesh, fTip);
        }

        makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            scallopDepth: 0.22,
            camber: 0.038,
            billow: 0.026,
            curvesInRootBoneSpace: true,
            receiveShadow: false
        });

        addCollider({
            name: `col_wing_${side}`,
            type: 'box',
            parentNode: chain.elbowPivot,
            center: [rEnd[0] * 0.5, rEnd[1] * 0.5 - 0.14 * S, rEnd[2] * 0.5],
            rot: [0, 0, sgn * 0.18],
            halfExtents: [L.radiusLen * 0.68, 0.30 * S, 0.08 * S],
            layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'wings' });
    addCollider({
        name: 'col_wing_hub',
        type: 'box',
        parentNode: hubBone,
        center: [0, 0, 0],
        halfExtents: [0.14 * S, 0.15 * S, 0.06 * S],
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
            foldedWidth: Number((0.48 * S).toFixed(4))
        }
    });
}
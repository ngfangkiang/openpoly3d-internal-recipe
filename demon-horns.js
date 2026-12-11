// Asset: demon_horns | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Host-envelope-aware forged diadem with curved ridged demon horns,
// asymmetric battle band + skinned charm tassel, and floating infernal soul core.

export const meta = {
    id: 'demon_horns',
    name: 'Demon Horns',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.38,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'emissive_core'],
    sceneTags: ['demon', 'horns', 'wearable', 'hat', 'fantasy', 'orc_monster'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_fiend', options: ['crimson_fiend', 'obsidian_abyss', 'ivory_oni'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.25, step: 0.05 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasInfernalCore: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Fiend',
            values: { colorway: 'crimson_fiend', fitClearance: 1.0, spanRatio: 1.0, openAmount: 0.0, hasInfernalCore: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Ivory Oni Compact',
            values: { colorway: 'ivory_oni', fitClearance: 0.95, spanRatio: 0.8, openAmount: 0.0, hasInfernalCore: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Abyssal Overlord',
            values: { colorway: 'obsidian_abyss', fitClearance: 1.15, spanRatio: 1.3, openAmount: 0.5, hasInfernalCore: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Awakened Ember',
            values: { colorway: 'crimson_fiend', fitClearance: 1.0, spanRatio: 1.1, openAmount: 1.0, hasInfernalCore: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Obsidian Crownless',
            values: { colorway: 'obsidian_abyss', fitClearance: 1.05, spanRatio: 1.2, openAmount: 0.25, hasInfernalCore: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['obsidian_demon_wings', 'abyssal_crown_helm', 'hellfire_halo_vfx', 'oni_war_mask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeSkinnedTube, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_fiend', 'obsidian_abyss', 'ivory_oni'], 'crimson_fiend');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.25, 1.0);
    const spanRatio = clamp(options.spanRatio, 0.8, 1.3, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasInfernalCore = options.hasInfernalCore !== undefined ? Boolean(options.hasInfernalCore) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, spanRatio, openAmount, hasInfernalCore, nightMode, scale: S });

    const PALETTES = {
        crimson_fiend: {
            horn: '#8C232C',
            hornTrim: '#42151B',
            metal: '#3A414A',
            accentMetal: '#D4A24C',
            leather: '#4E2E1E',
            cloth: '#B82E3D',
            core: '#FF5A2C'
        },
        obsidian_abyss: {
            horn: '#2C2A35',
            hornTrim: '#1B1922',
            metal: '#48505C',
            accentMetal: '#C9975B',
            leather: '#352B28',
            cloth: '#5B2C6F',
            core: '#FF3B6B'
        },
        ivory_oni: {
            horn: '#E5D7BE',
            hornTrim: '#9E8566',
            metal: '#3E444D',
            accentMetal: '#D4A24C',
            leather: '#6A3F26',
            cloth: '#C93B4B',
            core: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_fiend;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const baseInnerRx = Math.max(0.215, clr.innerRx || 0.22);
    const baseInnerRz = Math.max(0.215, clr.innerRz || 0.22);
    const bandThick = 0.024 * S;

    const L = strictLayout({
        S,
        innerRx: baseInnerRx * S,
        innerRz: baseInnerRz * S,
        rBandX: baseInnerRx * S + bandThick * 0.68,
        rBandZ: baseInnerRz * S + bandThick * 0.68,
        bandThick,
        bandH: 0.038 * S,
        hornBaseX: (baseInnerRx * S + bandThick * 0.62) * 0.72,
        hornBaseY: 0.026 * S,
        hornBaseZ: (baseInnerRz * S + bandThick * 0.62) * 0.64,
        hornLen: 0.34 * S * spanRatio,
        rHornBase: 0.056 * S,
        rHornMid: 0.036 * S,
        rHornTip: 0.008 * S,
        crestY: 0.024 * S,
        crestZ: baseInnerRz * S + bandThick * 1.15,
        coreY: 0.145 * S,
        coreZ: (baseInnerRz * S + bandThick * 0.62) * 0.56
    });

    const matHorn = makeMat('mat_horn_primary', 'primary_surface', {
        color: pal.horn,
        roughness: 0.62,
        metalness: 0.04,
        microKind: 'horn_bone',
        aoMode: 'warm'
    });
    const matHornTrim = makeMat('mat_horn_trim', 'secondary_trim', {
        color: pal.hornTrim,
        roughness: 0.48,
        metalness: 0.10,
        microKind: 'horn_bone',
        aoMode: 'warm'
    });
    const matMetal = makeMat('mat_circlet_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matAccent = makeMat('mat_accent_metal', 'metal_hardware', {
        color: pal.accentMetal,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_leather_liner', 'cloth_accent', {
        color: pal.leather,
        roughness: 0.78,
        metalness: 0.03,
        microKind: 'leather'
    });
    const matCloth = makeMat('mat_tassel_cloth', 'cloth_accent', {
        color: pal.cloth,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_infernal_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.12,
        metalness: 0.14,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_diadem_sigil', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#24181C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.accentMetal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.62);
        ctx.lineTo(cx + rad * 0.42, cy + rad * 0.12);
        ctx.lineTo(cx, cy + rad * 0.62);
        ctx.lineTo(cx - rad * 0.42, cy + rad * 0.12);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = pal.core;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.28,
        metalness: 0.22,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.18,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_fiend;
        if (matByName.mat_horn_primary) matByName.mat_horn_primary.color.set(p.horn);
        if (matByName.mat_horn_trim) matByName.mat_horn_trim.color.set(p.hornTrim);
        if (matByName.mat_circlet_metal) matByName.mat_circlet_metal.color.set(p.metal);
        if (matByName.mat_accent_metal) matByName.mat_accent_metal.color.set(p.accentMetal);
        if (matByName.mat_leather_liner) matByName.mat_leather_liner.color.set(p.leather);
        if (matByName.mat_tassel_cloth) matByName.mat_tassel_cloth.color.set(p.cloth);
        if (matByName.mat_infernal_core) {
            matByName.mat_infernal_core.color.set(p.core);
            setDayEmissive(matByName.mat_infernal_core, p.core, 0.28);
            setNightEmissive(matByName.mat_infernal_core, p.core, 1.45);
        }
        if (matByName.mat_diadem_sigil) {
            setDayEmissive(matByName.mat_diadem_sigil, p.core, 0.18);
            setNightEmissive(matByName.mat_diadem_sigil, p.core, 1.15);
        }
    });

    const evalBandPoint = (angRad, rExpand = 0, yShift = 0) => {
        const frontBias = Math.cos(angRad);
        const yArch = 0.016 * S * Math.max(0, frontBias) - 0.008 * S * Math.max(0, -frontBias);
        return [
            (L.rBandX + rExpand) * Math.sin(angRad),
            yArch + yShift,
            (L.rBandZ + rExpand) * Math.cos(angRad)
        ];
    };

    const bandPts = [];
    const linerPts = [];
    const bandSteps = lodSeg(36, 20);
    for (let i = 0; i < bandSteps; i++) {
        const a = (i / bandSteps) * Math.PI * 2;
        bandPts.push(evalBandPoint(a, 0, 0));
        linerPts.push(evalBandPoint(a, -0.005 * S, 0.005 * S));
    }

    const circletBand = markNamedPart(makeMesh(
        'circlet_band',
        makeTaperedTube(bandPts, L.bandThick * 0.56, lodSeg(40, 24), 10, {
            profile: 'd_trim',
            aspect: 1.55,
            closed: true,
            normalHint: [0, 1, 0]
        }),
        matMetal
    ));
    animGroup.add(circletBand);

    const circletLiner = makeMesh(
        'circlet_inner_liner',
        makeTaperedTube(linerPts, L.bandThick * 0.34, lodSeg(32, 20), 8, {
            profile: 'round',
            closed: true,
            normalHint: [0, 1, 0]
        }),
        matLeather
    );
    animGroup.add(circletLiner);

    const backClasp = markNamedPart(makeMesh(
        'circlet_back_clasp',
        makeRoundedBox(0.068 * S, 0.044 * S, 0.026 * S, 0.008 * S, 2, 2.4),
        matAccent
    ));
    backClasp.position.set(0, -0.008 * S, -(L.rBandZ + 0.006 * S));
    animGroup.add(backClasp);

    const backLatch = makeMesh(
        'circlet_back_latch',
        makeRoundedBox(0.032 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.4),
        matMetal
    );
    backLatch.position.set(0, -0.008 * S, -(L.rBandZ + 0.017 * S));
    animGroup.add(backLatch);

    const rivetAngles = [-2.55, -1.57, -0.68, 0.68, 1.57, 2.55];
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const [idx, ang] of rivetAngles.entries()) {
        const pt = evalBandPoint(ang, L.bandThick * 0.52, 0.002 * S);
        const rivet = makeMesh(`circlet_rivet_${idx + 1}`, rivetGeo, matAccent);
        rivet.position.set(pt[0], pt[1], pt[2]);
        animGroup.add(rivet);
    }

    const finProfile = [
        [0, -0.014 * S],
        [0.055 * S, -0.004 * S],
        [0.082 * S, 0.032 * S],
        [0.042 * S, 0.042 * S],
        [0, 0.018 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const finGeo = makeBeveledExtrude(finProfile, 0.012 * S, 0.0035 * S, { axis: 'x', bevelSegments: 2 });
        const fin = makeMesh(`circlet_temple_fin_${side}`, finGeo, matMetal);
        fin.position.set(sgn * (L.rBandX + 0.006 * S), 0.004 * S, -0.015 * S);
        fin.rotation.set(0, Math.PI + sgn * 0.14, sgn * 0.12);
        animGroup.add(fin);
    }

    const crestPivot = markNamedPart(mountPivotAtLocal('crest_pivot', animGroup, [0, L.crestY, L.crestZ], {
        role: 'diadem_crest',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-28, 8] }
    }));
    const crestOffset = makeOffsetGroup(crestPivot, 'crest_offset', { rot: [-openAmount * 0.28, 0, 0] });

    const crestShape = [
        [0, -0.022 * S],
        [0.036 * S, 0.004 * S],
        [0.028 * S, 0.048 * S],
        [0, 0.072 * S],
        [-0.028 * S, 0.048 * S],
        [-0.036 * S, 0.004 * S]
    ];
    const diademShield = markNamedPart(makeMesh(
        'diadem_crest_shield',
        makeBeveledExtrude(crestShape, 0.018 * S, 0.0045 * S, { axis: 'z', bevelSegments: 2 }),
        matMetal
    ));
    diademShield.position.set(0, 0.006 * S, -0.002 * S);
    crestOffset.add(diademShield);

    const diademBezel = makeMesh(
        'diadem_crest_bezel',
        makeLatheProfile([
            [0, -0.004 * S],
            [0.023 * S, -0.004 * S],
            [0.025 * S, 0.003 * S],
            [0.019 * S, 0.007 * S],
            [0, 0.007 * S]
        ], lodSeg(16, 10)),
        matAccent
    );
    diademBezel.rotation.x = Math.PI * 0.5;
    diademBezel.position.set(0, 0.024 * S, 0.009 * S);
    crestOffset.add(diademBezel);

    mountSurfaceDecal('diadem_sigil_decal', diademBezel, matSigilDecal, [0.034 * S, 0.034 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0035 * S,
        conformToSurface: 'auto',
        parent: diademBezel
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const prongPts = [
            [sgn * 0.024 * S, 0.002 * S, -0.004 * S],
            [sgn * 0.056 * S, 0.022 * S, -0.008 * S],
            [sgn * 0.074 * S, 0.052 * S, -0.018 * S]
        ];
        crestOffset.add(makeMesh(
            `diadem_prong_${side}`,
            makeTaperedTube(prongPts, [0.009 * S, 0.0065 * S, 0.003 * S], 10, 8),
            matAccent
        ));
    }

    const collarProfile = [
        [0, -0.020 * S],
        [L.rHornBase * 1.32, -0.018 * S],
        [L.rHornBase * 1.38, -0.004 * S],
        [L.rHornBase * 1.18, 0.018 * S],
        [L.rHornBase * 1.24, 0.032 * S],
        [L.rHornBase * 1.06, 0.044 * S],
        [0, 0.044 * S]
    ];
    const collarGeo = makeLatheProfile(collarProfile, lodSeg(18, 12));

    let leftHornBandAnchor = [L.hornBaseX + 0.095 * S, L.hornBaseY + 0.165 * S, L.hornBaseZ - 0.045 * S];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hLen = L.hornLen;
        const basePos = [sgn * L.hornBaseX, L.hornBaseY, L.hornBaseZ];

        const hornPts = [
            [basePos[0] - sgn * 0.008 * S, basePos[1] - 0.018 * S, basePos[2] - 0.006 * S],
            [basePos[0] + sgn * 0.032 * S, basePos[1] + hLen * 0.22, basePos[2] - hLen * 0.04],
            [basePos[0] + sgn * 0.096 * S, basePos[1] + hLen * 0.50, basePos[2] - hLen * 0.14],
            [basePos[0] + sgn * 0.132 * S, basePos[1] + hLen * 0.78, basePos[2] - hLen * 0.12],
            [basePos[0] + sgn * 0.104 * S, basePos[1] + hLen * 1.02, basePos[2] + hLen * 0.04],
            [basePos[0] + sgn * 0.072 * S, basePos[1] + hLen * 1.14, basePos[2] + hLen * 0.12]
        ];
        const hornRadii = [
            L.rHornBase * 1.04,
            L.rHornBase * 0.86,
            L.rHornMid * 1.06,
            L.rHornMid * 0.72,
            L.rHornTip * 2.1,
            L.rHornTip
        ];

        const hornMesh = markNamedPart(makeMesh(
            `demon_horn_${side}`,
            makeTaperedTube(hornPts, hornRadii, lodSeg(26, 16), lodSeg(12, 8), {
                profile: 'round',
                capEnds: true
            }),
            matHorn
        ));
        animGroup.add(hornMesh);

        const collar = markNamedPart(makeMesh(`horn_socket_collar_${side}`, collarGeo, matMetal));
        collar.position.set(basePos[0], basePos[1] - 0.008 * S, basePos[2]);
        collar.rotation.set(-0.18, 0, -sgn * 0.36);
        animGroup.add(collar);

        const curve = new THREE.CatmullRomCurve3(hornPts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
        const ridgeFracs = [0.16, 0.28, 0.40, 0.52, 0.64];
        const upAxis = new THREE.Vector3(0, 1, 0);
        for (const [rIdx, t] of ridgeFracs.entries()) {
            const p = curve.getPoint(t);
            const tan = curve.getTangent(t).normalize();
            const rLocal = L.rHornBase * (1.0 - t * 0.72) + L.rHornTip * 0.5;
            const ringGeo = new THREE.TorusGeometry(rLocal * 0.96, rLocal * 0.17, 6, lodSeg(14, 10));
            const ring = makeMesh(`horn_ridge_${side}_${rIdx + 1}`, ringGeo, matHornTrim);
            ring.position.copy(p);
            ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan);
            animGroup.add(ring);
        }

        if (side === 'l') {
            const pBand = curve.getPoint(0.46);
            const tBand = curve.getTangent(0.46).normalize();
            const rBandLocal = L.rHornBase * (1.0 - 0.46 * 0.72) + L.rHornTip * 0.5;
            const bandCuffGeo = makeLatheProfile([
                [0, -0.016 * S],
                [rBandLocal * 1.18, -0.016 * S],
                [rBandLocal * 1.24, -0.006 * S],
                [rBandLocal * 1.24, 0.006 * S],
                [rBandLocal * 1.18, 0.016 * S],
                [0, 0.016 * S]
            ], lodSeg(14, 10));
            const bandCuff = markNamedPart(makeMesh('horn_battle_band_l', bandCuffGeo, matAccent));
            bandCuff.position.copy(pBand);
            bandCuff.quaternion.setFromUnitVectors(upAxis, tBand);
            animGroup.add(bandCuff);

            const pierceRing = makeMesh('horn_pierce_ring_l', new THREE.TorusGeometry(0.022 * S, 0.005 * S, 6, 12), matAccent);
            pierceRing.position.set(pBand.x + rBandLocal * 1.15, pBand.y - 0.014 * S, pBand.z + 0.006 * S);
            pierceRing.rotation.set(0.2, 0.45, 0);
            animGroup.add(pierceRing);

            leftHornBandAnchor = [
                pBand.x + rBandLocal * 1.18,
                pBand.y - 0.032 * S,
                pBand.z + 0.006 * S
            ];

            const spurPts = [
                [basePos[0] + 0.018 * S, basePos[1] + 0.038 * S, basePos[2] - 0.012 * S],
                [basePos[0] + 0.072 * S, basePos[1] + 0.064 * S, basePos[2] - 0.048 * S],
                [basePos[0] + 0.098 * S, basePos[1] + 0.094 * S, basePos[2] - 0.056 * S]
            ];
            animGroup.add(makeMesh(
                'horn_brow_spur_l',
                makeTaperedTube(spurPts, [0.022 * S, 0.014 * S, 0.005 * S], 10, 8, { capEnds: true }),
                matHornTrim
            ));
        } else {
            const pCuff = curve.getPoint(0.68);
            const tCuff = curve.getTangent(0.68).normalize();
            const rCuffLocal = L.rHornBase * (1.0 - 0.68 * 0.72) + L.rHornTip * 0.5;
            const cuffGeo = new THREE.TorusGeometry(rCuffLocal * 1.04, 0.007 * S, 6, 12);
            const cuffMesh = makeMesh('horn_tip_ring_r', cuffGeo, matAccent);
            cuffMesh.position.copy(pCuff);
            cuffMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tCuff);
            animGroup.add(cuffMesh);
        }

        addCollider({
            name: `col_horn_${side}`,
            type: 'box',
            parentNode: animGroup,
            center: [basePos[0] + sgn * 0.075 * S, basePos[1] + hLen * 0.56, basePos[2] - hLen * 0.02],
            rot: [0.16, 0, -sgn * 0.28],
            halfExtents: [0.068 * S, hLen * 0.54, 0.072 * S],
            layer: 'equipment'
        });
    }

    if (hasInfernalCore) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.014, bobHz: 0.85 }
        }));
        const coreOffset = makeOffsetGroup(corePivot, 'core_offset', { pos: [0, openAmount * 0.042 * S, 0] });

        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), 0.14, 0.35);
        gemGeo.scale(0.85, 1.48, 0.85);
        const coreGem = markNamedPart(makeMesh('infernal_core_gem', gemGeo, matCore, false));
        coreGem.userData.allowFloat = true;
        coreOffset.add(coreGem);

        const haloRing = makeMesh(
            'infernal_halo_ring',
            new THREE.TorusGeometry(0.062 * S, 0.0055 * S, 8, lodSeg(24, 14)),
            matAccent,
            false
        );
        haloRing.rotation.set(Math.PI * 0.38, 0, 0.24);
        haloRing.userData.allowFloat = true;
        coreOffset.add(haloRing);

        const studGeo = new THREE.OctahedronGeometry(0.009 * S, 0);
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2;
            const stud = makeMesh(`infernal_halo_stud_${i + 1}`, studGeo, matCore, false);
            stud.position.set(Math.cos(a) * 0.062 * S, Math.sin(a) * 0.062 * S, 0);
            stud.userData.allowFloat = true;
            haloRing.add(stud);
        }

        const tasselPivot = markNamedPart(mountPivotAtLocal('tassel_pivot', animGroup, leftHornBandAnchor, {
            role: 'charm_tassel',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-35, 35], z: [-35, 35] }
        }));
        const tasselPts = [
            [0, 0.006 * S, 0],
            [0.012 * S, -0.042 * S, 0.004 * S],
            [0.020 * S, -0.095 * S, 0.008 * S],
            [0.014 * S, -0.145 * S, 0.004 * S]
        ];
        const tasselRig = makeSkinnedTube('horn_charm_tassel', tasselPts, [0.008 * S, 0.012 * S, 0.015 * S, 0.005 * S], matCloth, {
            boneCount: 3,
            bonePrefix: 'tassel',
            parent: tasselPivot,
            pinRoot: true,
            profile: 'ribbon',
            aspect: 0.45,
            normalHint: [0, 0, 1]
        });
        const tasselBead = makeMesh('tassel_tip_bead', new THREE.SphereGeometry(0.011 * S, 8, 6), matAccent);
        tasselBead.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1], tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(tasselBead);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'hat', hairOcclusion: 'none' });
    addSocket('crown_fx', animGroup, [0, L.coreY + 0.05 * S, L.coreZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_circlet_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.01 * S, 0],
        halfExtents: [L.rBandX + 0.02 * S, 0.045 * S, L.rBandZ + 0.02 * S],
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
        rigMetrics: {}
    });
}
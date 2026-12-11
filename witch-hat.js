// Asset: witch_hat | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (hat) | Rig: handheld_showcase + 3-bone swaying tip
// Direction: vinyl_chibi arcane wide-brim hat with host-envelope clearance & asymmetric charm cluster

export const meta = {
    id: 'witch_hat',
    name: 'Arcane Witch Hat',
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
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'swaying_tip', 'glowing_charm'],
    sceneTags: ['hat', 'witch', 'mage', 'wearable', 'fantasy', 'arcane'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_amethyst', options: ['midnight_amethyst', 'crimson_coven', 'forest_herbalist'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.15, step: 0.05 },
        brimWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        foldAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        hasArcaneCharm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Midnight Amethyst',
            values: { colorway: 'midnight_amethyst', fitClearance: 1.0, brimWidth: 1.0, foldAmount: 0.25, hasArcaneCharm: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Compact',
            values: { colorway: 'forest_herbalist', fitClearance: 0.95, brimWidth: 0.8, foldAmount: 0.0, hasArcaneCharm: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Coven Wide',
            values: { colorway: 'crimson_coven', fitClearance: 1.1, brimWidth: 1.25, foldAmount: 0.5, hasArcaneCharm: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Astral Night Glow',
            values: { colorway: 'midnight_amethyst', fitClearance: 1.05, brimWidth: 1.1, foldAmount: 0.25, hasArcaneCharm: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Slouched Herbalist',
            values: { colorway: 'forest_herbalist', fitClearance: 1.0, brimWidth: 1.15, foldAmount: 0.75, hasArcaneCharm: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['arcane_mage_staff', 'alchemist_satchel_pack', 'starlight_mage_cape', 'spellbook_grimoire'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, lodSeg, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeFeatherGeo,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_amethyst', 'crimson_coven', 'forest_herbalist'], 'midnight_amethyst');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.15, 1.0);
    const brimWidth = clamp(options.brimWidth, 0.8, 1.25, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.25);
    const hasArcaneCharm = options.hasArcaneCharm !== undefined ? Boolean(options.hasArcaneCharm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, brimWidth, foldAmount, hasArcaneCharm, nightMode, scale: S });

    const PALETTES = {
        midnight_amethyst: {
            fabric: '#32244A',
            liner: '#1A1328',
            band: '#6E2852',
            patch: '#4A3668',
            brass: '#D4A24C',
            feather: '#2B2E3B',
            crystal: '#A86BFF',
            cork: '#8C6239'
        },
        crimson_coven: {
            fabric: '#6B1D2E',
            liner: '#261117',
            band: '#2B252E',
            patch: '#8A2D41',
            brass: '#E2B354',
            feather: '#3D232A',
            crystal: '#FF9E2C',
            cork: '#8C6239'
        },
        forest_herbalist: {
            fabric: '#264B3A',
            liner: '#15281F',
            band: '#6E4726',
            patch: '#3A6B52',
            brass: '#C9974C',
            feather: '#4B3A2C',
            crystal: '#00E5FF',
            cork: '#9C6B3F'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.midnight_amethyst;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const rInnerXVal = Math.max(0.155, clr.innerRx || 0.155) * S;
    const rInnerZVal = Math.max(0.165, clr.innerRz || 0.165) * S;
    const crownClearYVal = Math.max(0.058, clr.crownClearY || 0.058) * S;
    const rBrimOuterVal = rInnerXVal + 0.175 * S * brimWidth;
    const crownBaseHVal = 0.24 * S;

    const L = strictLayout({
        S,
        rInnerX: rInnerXVal,
        rInnerZ: rInnerZVal,
        ovalZ: rInnerZVal / rInnerXVal,
        crownClearY: crownClearYVal,
        rBrimOuter: rBrimOuterVal,
        brimThick: 0.022 * S,
        crownBaseH: crownBaseHVal,
        rCrownBase: rInnerXVal + 0.012 * S,
        rCrownTop: rInnerXVal * 0.46,
        rBandOuter: rInnerXVal + 0.024 * S,
        bandBotY: 0.014 * S,
        bandTopY: 0.078 * S,
        tipPivotY: crownBaseHVal - 0.032 * S,
        tipLen: 0.34 * S,
        foldPitchRad: -0.10 - foldAmount * 0.34,
        foldRollRad: -0.06 - foldAmount * 0.22,
        hasArcaneCharm
    });

    const matFabric = makeMat('mat_hat_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.85, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matLiner = makeMat('mat_hat_liner', 'secondary_trim', {
        color: pal.liner, roughness: 0.91, metalness: 0.0,
        microKind: 'cloth', aoMode: 'cool', aoBottom: 0.65, aoTop: 0.95
    });
    const matBand = makeMat('mat_hat_band', 'cloth_accent', {
        color: pal.band, roughness: 0.56, metalness: 0.04,
        microKind: 'leather', aoMode: 'warm'
    });
    const matPatch = makeMat('mat_hat_patch', 'secondary_trim', {
        color: pal.patch, roughness: 0.82, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_hat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFeather = makeMat('mat_hat_feather', 'organic_skin', {
        color: pal.feather, roughness: 0.44, metalness: 0.08
    });
    const matCork = makeMat('mat_hat_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.78, metalness: 0.02, microKind: 'cork'
    });
    const matGlass = makeMat('mat_hat_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matCrystal = makeMat('mat_hat_crystal', 'emissive_core', {
        color: pal.crystal, roughness: 0.12, metalness: 0.10,
        emissive: pal.crystal, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: pal.crystal, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.crystal, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matBrimDecal = makeCanvasDecal('mat_brim_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = pal.brass;
        ctx.fillStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, Math.PI * 0.12, Math.PI * 0.88);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.04, w * 0.13, 0.45, Math.PI * 1.55);
        ctx.arc(cx + w * 0.045, cy - h * 0.04, w * 0.105, Math.PI * 1.48, 0.52, true);
        ctx.closePath();
        ctx.fill();

        const stars = [
            [cx - w * 0.24, cy + h * 0.05, 16],
            [cx + w * 0.24, cy + h * 0.05, 16],
            [cx - w * 0.12, cy + h * 0.18, 11],
            [cx + w * 0.12, cy + h * 0.18, 11]
        ];
        for (const [sx, sy, sr] of stars) {
            ctx.beginPath();
            for (let i = 0; i < 8; i++) {
                const ang = (i * Math.PI) / 4;
                const rad = i % 2 === 0 ? sr : sr * 0.36;
                const px = sx + Math.cos(ang) * rad;
                const py = sy + Math.sin(ang) * rad;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
        }
    }, {
        size: 512,
        roughness: 0.35,
        metalness: 0.45,
        transparent: true,
        alphaTest: 0.25,
        dayEmissive: pal.crystal,
        dayEmissiveIntensity: 0.08,
        nightEmissive: pal.crystal,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_amethyst;
        if (matByName.mat_hat_fabric) matByName.mat_hat_fabric.color.set(p.fabric);
        if (matByName.mat_hat_liner) matByName.mat_hat_liner.color.set(p.liner);
        if (matByName.mat_hat_band) matByName.mat_hat_band.color.set(p.band);
        if (matByName.mat_hat_patch) matByName.mat_hat_patch.color.set(p.patch);
        if (matByName.mat_hat_brass) matByName.mat_hat_brass.color.set(p.brass);
        if (matByName.mat_hat_feather) matByName.mat_hat_feather.color.set(p.feather);
        if (matByName.mat_hat_cork) matByName.mat_hat_cork.color.set(p.cork);
        if (matByName.mat_hat_crystal) {
            matByName.mat_hat_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_hat_crystal, p.crystal, 0.32);
            setNightEmissive(matByName.mat_hat_crystal, p.crystal, 1.55);
        }
        if (matByName.mat_brim_decal) {
            setDayEmissive(matByName.mat_brim_decal, p.crystal, 0.08);
            setNightEmissive(matByName.mat_brim_decal, p.crystal, 0.95);
        }
    });

    // ---- Primary: Sculpted S-Curved Brim, Piping & Recessed Inner Liner ----
    const brimSegs = lodSeg(28, 18);
    const rBrimMid1 = L.rInnerX + (L.rBrimOuter - L.rInnerX) * 0.36;
    const rBrimMid2 = L.rInnerX + (L.rBrimOuter - L.rInnerX) * 0.72;
    const brimPts = [
        [L.rInnerX, -0.012 * S],
        [L.rInnerX + 0.004 * S, 0.016 * S],
        [rBrimMid1, 0.008 * S],
        [rBrimMid2, -0.016 * S],
        [L.rBrimOuter - 0.014 * S, -0.006 * S],
        [L.rBrimOuter, 0.010 * S],
        [L.rBrimOuter - 0.006 * S, -0.008 * S],
        [rBrimMid2, -0.032 * S],
        [rBrimMid1, -0.012 * S],
        [L.rInnerX, -0.012 * S]
    ];
    const hatBrim = markNamedPart(makeMesh(
        'hat_brim_main',
        makeLatheProfile(brimPts, brimSegs, [1.0, 1.0, L.ovalZ], 42),
        matFabric
    ));
    animGroup.add(hatBrim);

    // Contrasting rolled rim piping around the outer brim edge
    const pipeSegs = lodSeg(32, 20);
    const pipeRingPts = [];
    for (let i = 0; i < pipeSegs; i++) {
        const ang = (i / pipeSegs) * Math.PI * 2;
        pipeRingPts.push([
            Math.cos(ang) * (L.rBrimOuter + 0.003 * S),
            0.009 * S + Math.cos(ang * 2) * 0.003 * S,
            Math.sin(ang) * (L.rBrimOuter * L.ovalZ + 0.003 * S)
        ]);
    }
    const hatBrimPiping = markNamedPart(makeMesh(
        'hat_brim_piping',
        makeTaperedTube(pipeRingPts, 0.0085 * S, pipeSegs, 7, { closed: true, profile: 'round' }),
        matBand
    ));
    animGroup.add(hatBrimPiping);

    // Recessed dark velvet inner crown liner (guarantees skull crown clearance >= clr.crownClearY)
    const linerPts = [
        [0, L.crownClearY + 0.012 * S],
        [L.rInnerX * 0.55, L.crownClearY + 0.006 * S],
        [L.rInnerX * 0.94, L.crownClearY * 0.42],
        [L.rInnerX + 0.004 * S, -0.010 * S],
        [L.rInnerX - 0.004 * S, -0.010 * S],
        [L.rInnerX * 0.90, L.crownClearY * 0.36],
        [L.rInnerX * 0.50, L.crownClearY],
        [0, L.crownClearY]
    ];
    const hatInnerLiner = markNamedPart(makeMesh(
        'hat_inner_liner',
        makeLatheProfile(linerPts, lodSeg(20, 14), [1.0, 1.0, L.ovalZ], 45),
        matLiner
    ));
    animGroup.add(hatInnerLiner);

    // Sculpted lower conical crown with subtle organic crinkle pleats
    const crownPts = [
        [0, L.crownClearY + 0.010 * S],
        [L.rCrownBase, 0.004 * S],
        [L.rCrownBase * 0.96, 0.055 * S],
        [L.rCrownBase * 0.87, 0.095 * S],
        [L.rCrownBase * 0.90, 0.120 * S],
        [L.rCrownBase * 0.74, 0.165 * S],
        [L.rCrownBase * 0.62, 0.205 * S],
        [L.rCrownTop, L.crownBaseH],
        [0, L.crownBaseH + 0.008 * S]
    ];
    const hatCrownBase = markNamedPart(makeMesh(
        'hat_crown_base',
        makeLatheProfile(crownPts, lodSeg(24, 16), [1.0, 1.0, L.ovalZ], 48),
        matFabric
    ));
    animGroup.add(hatCrownBase);

    // ---- Articulated 3-Bone Swaying Witch Hat Tip (Zeroed Rest Pose + Offset Sink) ----
    const crestPlumePivot = markNamedPart(mountPivotAtLocal('crest_plume_pivot', animGroup, [0, L.tipPivotY, 0], {
        role: 'hat_tip',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-25, 30], z: [-28, 28] }
    }));
    const plumeOffset = makeOffsetGroup(crestPlumePivot, 'plume_bend_offset', {
        rot: [L.foldPitchRad, 0, L.foldRollRad]
    });

    const tipPoints = [
        [0, 0, 0],
        [-0.015 * S, L.tipLen * 0.34, -0.022 * S],
        [-0.052 * S, L.tipLen * 0.68, -0.078 * S],
        [-0.105 * S, L.tipLen * 0.88, -0.145 * S],
        [-0.142 * S, L.tipLen * 0.80, -0.195 * S]
    ];
    const tipRadii = [
        L.rCrownTop * 1.06,
        L.rCrownTop * 0.74,
        L.rCrownTop * 0.45,
        L.rCrownTop * 0.22,
        0.012 * S
    ];
    const tipRig = makeSkinnedTube('hat_pointed_tip', tipPoints, tipRadii, matFabric, {
        boneCount: 3,
        bonePrefix: 'plume',
        parent: plumeOffset,
        pinRoot: true,
        tubularSeg: lodSeg(18, 12),
        radialSeg: lodSeg(14, 10)
    });
    markNamedPart(tipRig.mesh);

    const tipFinialGeo = makeLatheProfile([
        [0, -0.008 * S],
        [0.016 * S, -0.004 * S],
        [0.014 * S, 0.012 * S],
        [0.006 * S, 0.024 * S],
        [0, 0.028 * S]
    ], 10);
    const hatTipFinial = markNamedPart(makeMesh('hat_tip_finial', tipFinialGeo, matBrass));
    hatTipFinial.position.set(tipRig.tipLocalPos[0], tipRig.tipLocalPos[1], tipRig.tipLocalPos[2]);
    tipRig.tipBone.add(hatTipFinial);

    // ---- Secondary: Hatband, Brass Piping, Stylized Buckle & Rear Satin Bow ----
    const bandPts = [
        [L.rBandOuter - 0.010 * S, L.bandBotY],
        [L.rBandOuter, L.bandBotY + 0.006 * S],
        [L.rBandOuter * 0.99, (L.bandBotY + L.bandTopY) * 0.5],
        [L.rBandOuter * 0.96, L.bandTopY - 0.006 * S],
        [L.rBandOuter - 0.012 * S, L.bandTopY],
        [L.rBandOuter - 0.010 * S, L.bandBotY]
    ];
    const hatBand = markNamedPart(makeMesh(
        'hat_band_wrap',
        makeLatheProfile(bandPts, lodSeg(24, 16), [1.0, 1.0, L.ovalZ], 35),
        matBand
    ));
    animGroup.add(hatBand);

    for (const [tag, yPos, rMul] of [['bot', L.bandBotY + 0.003 * S, 1.015], ['top', L.bandTopY - 0.003 * S, 0.975]]) {
        const trimPts = [];
        const segs = lodSeg(24, 16);
        for (let i = 0; i < segs; i++) {
            const ang = (i / segs) * Math.PI * 2;
            trimPts.push([
                Math.cos(ang) * L.rBandOuter * rMul,
                yPos,
                Math.sin(ang) * L.rBandOuter * L.ovalZ * rMul
            ]);
        }
        animGroup.add(makeMesh(
            `hat_band_trim_${tag}`,
            makeTaperedTube(trimPts, 0.005 * S, segs, 6, { closed: true, profile: 'round' }),
            matBrass
        ));
    }

    // Chunky front-left brass buckle (with cutout hole)
    const buckleGroup = makeGroup('hat_buckle_group');
    const bAz = 0.24;
    const bX = Math.sin(bAz) * (L.rBandOuter + 0.006 * S);
    const bZ = Math.cos(bAz) * (L.rBandOuter * L.ovalZ + 0.006 * S);
    const bY = (L.bandBotY + L.bandTopY) * 0.5;
    buckleGroup.position.set(bX, bY, bZ);
    buckleGroup.rotation.set(-0.08, bAz, 0);

    const bOuterW = 0.042 * S;
    const bOuterH = 0.036 * S;
    const bInnerW = 0.026 * S;
    const bInnerH = 0.020 * S;
    const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-bOuterW, -bOuterH], [bOuterW, -bOuterH], [bOuterW, bOuterH], [-bOuterW, bOuterH]],
        0.012 * S,
        0.0035 * S,
        {
            axis: 'z',
            cornerRadius: 0.009 * S,
            holes: [[[-bInnerW, -bInnerH], [-bInnerW, bInnerH], [bInnerW, bInnerH], [bInnerW, -bInnerH]]]
        }
    ), 0.14);
    const buckleFrame = markNamedPart(makeMesh('hat_buckle_frame', buckleGeo, matBrass));
    const bucklePin = makeMesh('hat_buckle_pin', makeRoundedBox(0.044 * S, 0.009 * S, 0.011 * S, 0.003 * S, 2, 2.3), matBrass);
    bucklePin.position.set(0.004 * S, 0, 0.006 * S);
    const buckleKeeper = makeMesh('hat_buckle_keeper', makeRoundedBox(0.016 * S, 0.068 * S, 0.018 * S, 0.005 * S, 2, 2.4), matBand);
    buckleKeeper.position.set(-bOuterW - 0.014 * S, 0, -0.004 * S);
    buckleGroup.add(buckleFrame, bucklePin, buckleKeeper);
    animGroup.add(buckleGroup);

    // Back-3/4 Polish: Sculpted satin knot + twin trailing ribbon tails on rear (-Z)
    const knotZ = -(L.rBandOuter * L.ovalZ + 0.008 * S);
    const ribbonKnot = markNamedPart(makeMesh(
        'hat_back_ribbon_knot',
        makeRoundedBox(0.056 * S, 0.044 * S, 0.028 * S, 0.012 * S, 2, 2.5),
        matBand
    ));
    ribbonKnot.position.set(0, bY, knotZ);
    animGroup.add(ribbonKnot);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const ribPts = [
            [sgn * 0.012 * S, bY - 0.004 * S, knotZ - 0.006 * S],
            [sgn * 0.042 * S, bY - 0.028 * S, knotZ - 0.055 * S],
            [sgn * 0.064 * S, 0.004 * S, knotZ - 0.125 * S],
            [sgn * 0.078 * S, -0.012 * S, knotZ - 0.185 * S]
        ];
        const ribMesh = makeMesh(
            `hat_back_ribbon_${side}`,
            makeTaperedTube(ribPts, [0.016 * S, 0.022 * S, 0.025 * S, 0.018 * S], 12, 6, {
                profile: 'ribbon',
                aspect: 0.28,
                normalHint: [0, 1, 0]
            }),
            matBand
        );
        animGroup.add(ribMesh);
    }

    // ---- Tertiary: Brass Hatband Studs, Cozy Brim Patch & Top-Down Rune Decal ----
    const studAngles = [-0.55, -1.55, 1.35, 2.25];
    for (let i = 0; i < studAngles.length; i++) {
        const ang = studAngles[i];
        const stud = makeMesh(
            `hat_stud_${i + 1}`,
            makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)),
            matBrass
        );
        stud.position.set(
            Math.sin(ang) * (L.rBandOuter + 0.003 * S),
            bY,
            Math.cos(ang) * (L.rBandOuter * L.ovalZ + 0.003 * S)
        );
        stud.scale.set(1.0, 1.0, 0.55);
        stud.rotation.y = ang;
        animGroup.add(stud);
    }

    // Cozy stitched patch on rear-left brim
    const patchMesh = makeMesh(
        'hat_brim_patch',
        makeRoundedBox(0.058 * S, 0.008 * S, 0.046 * S, 0.003 * S, 2, 2.3),
        matPatch
    );
    const pRad = L.rInnerX + (L.rBrimOuter - L.rInnerX) * 0.52;
    patchMesh.position.set(Math.sin(2.35) * pRad, -0.001 * S, Math.cos(2.35) * pRad * L.ovalZ);
    patchMesh.rotation.set(0.14, 0.55, -0.10);
    animGroup.add(patchMesh);

    for (const [idx, dx] of [[-0.018, -0.018], [0.018, 0.018]].entries()) {
        const stitch = makeMesh(
            `hat_patch_stitch_${idx + 1}`,
            makeRoundedBox(0.012 * S, 0.005 * S, 0.004 * S, 0.0015 * S, 1, 2.2),
            matBrass
        );
        stitch.position.set(dx[0] * S, 0.005 * S, 0.016 * S);
        patchMesh.add(stitch);
    }

    // Top-down & Front-3/4 Arcane Constellation Brim Decal
    mountSurfaceDecal('hat_brim_decal', hatBrim, matBrimDecal, [0.16 * S * brimWidth, 0.11 * S * brimWidth], {
        face: '+y',
        surfaceOffset: 0.0045,
        offsetUV: [0, -(L.rInnerZ + (L.rBrimOuter * L.ovalZ - L.rInnerZ) * 0.48)],
        conformToSurface: 'auto',
        parent: animGroup
    });

    // ---- Optional Structure Knob: Asymmetric Arcane Moon Charm, Crystal Core, Feathers & Mini Potion Vial ----
    if (L.hasArcaneCharm) {
        // Right-front (-X, +Z) Crescent Moon & Glowing Arcane Crystal under core_pivot
        const charmAz = -0.82;
        const cX = Math.sin(charmAz) * (L.rBandOuter + 0.012 * S);
        const cZ = Math.cos(charmAz) * (L.rBandOuter * L.ovalZ + 0.012 * S);

        const claspRing = makeMesh(
            'charm_clasp_ring',
            makeTaperedTube(
                [[-0.012 * S, 0, 0], [0, 0.012 * S, 0], [0.012 * S, 0, 0], [0, -0.012 * S, 0]],
                0.0038 * S, 12, 6, { closed: true }
            ),
            matBrass
        );
        claspRing.position.set(cX, bY + 0.014 * S, cZ);
        claspRing.rotation.y = charmAz;
        animGroup.add(claspRing);

        // Crescent moon medallion tucked above the hatband
        const moonPts = [];
        const outerSegs = 10;
        for (let i = 0; i <= outerSegs; i++) {
            const a = -Math.PI * 0.68 + (i / outerSegs) * Math.PI * 1.36;
            moonPts.push([Math.cos(a) * 0.036 * S, Math.sin(a) * 0.036 * S]);
        }
        for (let i = outerSegs; i >= 0; i--) {
            const a = -Math.PI * 0.56 + (i / outerSegs) * Math.PI * 1.12;
            moonPts.push([Math.cos(a) * 0.024 * S + 0.012 * S, Math.sin(a) * 0.024 * S]);
        }
        const crescentMoon = markNamedPart(makeMesh(
            'charm_crescent_moon',
            bakeConvexEdgeHighlight(makeBeveledExtrude(moonPts, 0.009 * S, 0.0025 * S, { axis: 'z' }), 0.16),
            matBrass
        ));
        crescentMoon.position.set(cX * 1.02, bY + 0.056 * S, cZ * 1.02);
        crescentMoon.rotation.set(-0.18, charmAz, 0.25);
        animGroup.add(crescentMoon);

        // Standard core_pivot hosting the glowing arcane crystal pendant
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [cX * 1.06, bY - 0.016 * S, cZ * 1.06], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const crystalCore = makeMesh('charm_crystal_core', makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), matCrystal, false);
        crystalCore.scale.set(0.75, 1.35, 0.75);
        const capTop = makeMesh('charm_crystal_cap_top', makeRoundedBox(0.018 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.2), matBrass);
        capTop.position.set(0, 0.026 * S, 0);
        const capBot = makeMesh('charm_crystal_cap_bot', makeRoundedBox(0.014 * S, 0.008 * S, 0.014 * S, 0.0025 * S, 1, 2.2), matBrass);
        capBot.position.set(0, -0.026 * S, 0);
        corePivot.add(crystalCore, capTop, capBot);

        // Twin stylized crow feathers tucked into the hatband behind the front buckle
        for (const [idx, cfg] of [
            [1, { len: 0.155 * S, w: 0.036 * S, rot: [-0.82, 0.42, -0.35], pos: [bX + 0.035 * S, bY + 0.012 * S, bZ - 0.015 * S] }],
            [2, { len: 0.125 * S, w: 0.030 * S, rot: [-0.62, 0.65, -0.52], pos: [bX + 0.048 * S, bY + 0.008 * S, bZ - 0.024 * S] }]
        ]) {
            const feather = makeMesh(
                `charm_feather_${idx}`,
                makeFeatherGeo(cfg.len, cfg.w, 0.007 * S, { droop: 0.022 * S, side: 'l', style: 'avian_organic' }),
                matFeather
            );
            feather.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
            feather.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
            animGroup.add(feather);
        }

        // Cozy mini glowing potion vial tucked into a left-side leather loop (+X)
        const vialGroup = makeGroup('charm_mini_vial_group');
        const vAz = 1.48;
        vialGroup.position.set(
            Math.sin(vAz) * (L.rBandOuter + 0.018 * S),
            bY + 0.012 * S,
            Math.cos(vAz) * (L.rBandOuter * L.ovalZ + 0.018 * S)
        );
        vialGroup.rotation.set(0.12, vAz, -0.22);

        const rVial = 0.016 * S;
        const vialGlass = makeMesh('charm_mini_vial_body', makeLatheProfile([
            [0, -0.022 * S],
            [rVial * 0.9, -0.020 * S],
            [rVial, -0.004 * S],
            [rVial * 0.55, 0.014 * S],
            [rVial * 0.62, 0.022 * S],
            [0, 0.022 * S]
        ], 12), matGlass, false);
        const vialLiquid = makeMesh('charm_mini_vial_liquid', makeLatheProfile([
            [0, -0.018 * S],
            [rVial * 0.78, -0.016 * S],
            [rVial * 0.82, 0.002 * S],
            [0, 0.002 * S]
        ], 10), matCrystal, false);
        const vialCork = makeMesh('charm_mini_vial_cork', makeLatheProfile([
            [0, 0.018 * S],
            [rVial * 0.48, 0.018 * S],
            [rVial * 0.56, 0.032 * S],
            [0, 0.032 * S]
        ], 10), matCork);
        const vialLoop = makeMesh('charm_vial_loop', makeRoundedBox(0.038 * S, 0.014 * S, 0.038 * S, 0.005 * S, 2, 2.4), matBand);
        vialLoop.position.set(0, -0.002 * S, -0.006 * S);
        vialGroup.add(vialGlass, vialLiquid, vialCork, vialLoop);
        animGroup.add(vialGroup);

        // Dangling 5-pointed star charm at the swaying hat tip
        const starPts = [];
        for (let i = 0; i < 10; i++) {
            const a = (i * Math.PI) / 5 - Math.PI * 0.5;
            const rStar = i % 2 === 0 ? 0.024 * S : 0.010 * S;
            starPts.push([Math.cos(a) * rStar, Math.sin(a) * rStar]);
        }
        const tipStarRing = makeMesh('hat_tip_star_ring', makeRoundedBox(0.008 * S, 0.018 * S, 0.008 * S, 0.0025 * S, 1, 2.2), matBrass);
        tipStarRing.position.set(tipRig.tipLocalPos[0], tipRig.tipLocalPos[1] - 0.014 * S, tipRig.tipLocalPos[2]);
        const tipStarCharm = markNamedPart(makeMesh(
            'hat_tip_star_charm',
            bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.008 * S, 0.002 * S, { axis: 'z' }), 0.16),
            matBrass
        ));
        tipStarCharm.position.set(tipRig.tipLocalPos[0], tipRig.tipLocalPos[1] - 0.038 * S, tipRig.tipLocalPos[2]);
        tipRig.tipBone.add(tipStarRing, tipStarCharm);
    }

    // ---- Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'flatten_crown'
    });
    addSocket('tip_fx', tipRig.tipBone, tipRig.tipLocalPos, [0, 0, 0], {
        accepts: ['vfx_trail', 'vfx_status']
    });

    addCollider({
        name: 'col_hat_brim',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.0, 0],
        halfExtents: [L.rBrimOuter, 0.032 * S, L.rBrimOuter * L.ovalZ],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_hat_crown',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.crownBaseH * 0.55, 0],
        radius: L.rCrownBase * 0.82,
        height: L.crownBaseH,
        axis: 'y',
        layer: 'equipment'
    });
    addCollider({
        name: 'col_hat_tip',
        type: 'capsule',
        parentNode: crestPlumePivot,
        center: [-0.06 * S, L.tipLen * 0.45, -0.08 * S],
        radius: L.rCrownTop * 0.72,
        height: L.tipLen * 0.85,
        axis: 'y',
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
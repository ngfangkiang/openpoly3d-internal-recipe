// Asset: fedora_hat | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi noir fedora with teardrop pinched crown, S-curved snap brim, grosgrain bow, skinned feather plume, and tucked press card.

export const meta = {
    id: 'fedora_hat',
    name: 'Noir Detective Fedora',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.34,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'noir_style'],
    sceneTags: ['hat', 'fedora', 'wearable', 'detective', 'vintage', 'headgear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'charcoal_noir', options: ['charcoal_noir', 'camel_safari', 'burgundy_jazz'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.04, min: 1.0, max: 1.16, step: 0.04 },
        brimRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        bandAccessory: { type: 'select', group: 'structure', default: 'feather_and_card', options: ['feather_and_card', 'feather_only', 'clean_band'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Charcoal Noir Detective',
            values: { colorway: 'charcoal_noir', fitClearance: 1.04, brimRatio: 1.0, bandAccessory: 'feather_and_card', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stingy-Brim Trilby',
            values: { colorway: 'charcoal_noir', fitClearance: 1.0, brimRatio: 0.75, bandAccessory: 'clean_band', openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Camel Adventurer',
            values: { colorway: 'camel_safari', fitClearance: 1.12, brimRatio: 1.25, bandAccessory: 'feather_and_card', openAmount: 0.25, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Stakeout',
            values: { colorway: 'charcoal_noir', fitClearance: 1.04, brimRatio: 1.05, bandAccessory: 'feather_and_card', openAmount: 0.5, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Burgundy Jazz Club',
            values: { colorway: 'burgundy_jazz', fitClearance: 1.08, brimRatio: 0.9, bandAccessory: 'feather_only', openAmount: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['detective_magnifying_glass', 'noir_trench_cape', 'brass_pocket_watch', 'vintage_horn_glasses'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['charcoal_noir', 'camel_safari', 'burgundy_jazz'], 'charcoal_noir');
    const fitClearance = clamp(options.fitClearance, 1.0, 1.16, 1.04);
    const brimRatio = clamp(options.brimRatio, 0.75, 1.25, 1.0);
    const bandAccessory = pick(options.bandAccessory, ['feather_and_card', 'feather_only', 'clean_band'], 'feather_and_card');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, brimRatio, bandAccessory, openAmount, nightMode, scale: S });

    const PALETTES = {
        charcoal_noir: {
            felt: '#3E434D',
            ribbon: '#22262E',
            liner: '#2A232B',
            leather: '#5A3A22',
            metal: '#D4A24C',
            feather: '#C93B4B',
            featherTip: '#FFF6E5',
            gem: '#FF9E2C'
        },
        camel_safari: {
            felt: '#B5895A',
            ribbon: '#4F3420',
            liner: '#3B2A1E',
            leather: '#6E4726',
            metal: '#D4A24C',
            feather: '#3B8C5A',
            featherTip: '#E2C285',
            gem: '#00E5FF'
        },
        burgundy_jazz: {
            felt: '#6E2B38',
            ribbon: '#251D24',
            liner: '#2C1B24',
            leather: '#4B2E1E',
            metal: '#C8B07A',
            feather: '#E2C285',
            featherTip: '#FFF6E5',
            gem: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.charcoal_noir;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const innerRxBase = Math.max(0.185, clr.innerRx || 0.19) * S;
    const innerRzBase = Math.max(0.195, clr.innerRz || 0.20) * S;
    const wallThick = 0.018 * S;
    const L = strictLayout({
        S,
        innerRx: innerRxBase,
        innerRz: innerRzBase,
        outerRx: innerRxBase + wallThick,
        outerRz: innerRzBase + wallThick,
        crownH: 0.172 * S,
        brimW: 0.088 * S * brimRatio,
        bandY: 0.032 * S,
        bandH: 0.044 * S,
        rWelt: 0.0082 * S,
        rPinGem: 0.011 * S,
        rEyelet: 0.0085 * S,
        hasFeather: bandAccessory !== 'clean_band',
        hasPressCard: bandAccessory === 'feather_and_card'
    });

    const matFelt = makeMat('mat_felt_primary', 'primary_surface', {
        color: pal.felt,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matRibbon = makeMat('mat_ribbon_trim', 'cloth_accent', {
        color: pal.ribbon,
        roughness: 0.56,
        metalness: 0.04,
        microTexture: true,
        microKind: 'cloth',
        aoMode: 'warm'
    });
    const matLiner = makeMat('mat_inner_liner', 'cloth_accent', {
        color: pal.liner,
        roughness: 0.64,
        metalness: 0.04,
        microTexture: true,
        microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_sweatband_leather', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.72,
        metalness: 0.03,
        microTexture: true,
        microKind: 'leather'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matFeather = makeMat('mat_feather_plume', 'cloth_accent', {
        color: pal.feather,
        roughness: 0.62,
        metalness: 0.04,
        microTexture: true,
        microKind: 'cloth_fold'
    });
    const matFeatherTip = makeMat('mat_feather_tip', 'cloth_accent', {
        color: pal.featherTip,
        roughness: 0.60,
        metalness: 0.04
    });
    const matCard = makeMat('mat_card_stock', 'secondary_trim', {
        color: '#FFF6E5',
        roughness: 0.82,
        metalness: 0.0
    });
    const matGem = makeMat('mat_pin_gem', 'emissive_core', {
        color: pal.gem,
        roughness: 0.12,
        metalness: 0.14,
        emissive: pal.gem,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.gem,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.gem,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPressDecal = makeCanvasDecal('mat_press_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF4DC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B2624';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(22, 24, w - 44, 54);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 40px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRESS', w * 0.5, 52, w - 56);
        ctx.fillStyle = '#262320';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('CITY BUREAU', w * 0.5, 118, w - 52);
        ctx.fillStyle = '#6E4726';
        ctx.fillRect(36, 146, w - 72, 6);
        ctx.fillStyle = '#262320';
        ctx.font = 'bold 32px monospace';
        ctx.fillText('NO. 042', w * 0.5, 192, w - 52);
    }, {
        width: 256,
        height: 256,
        roughness: 0.72,
        metalness: 0.0,
        transparent: false,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0.0,
        nightEmissive: '#FFCC80',
        nightEmissiveIntensity: nightMode ? 0.35 : 0.0
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.charcoal_noir;
        if (matByName.mat_felt_primary) matByName.mat_felt_primary.color.set(p.felt);
        if (matByName.mat_ribbon_trim) matByName.mat_ribbon_trim.color.set(p.ribbon);
        if (matByName.mat_inner_liner) matByName.mat_inner_liner.color.set(p.liner);
        if (matByName.mat_sweatband_leather) matByName.mat_sweatband_leather.color.set(p.leather);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.metal);
        if (matByName.mat_feather_plume) matByName.mat_feather_plume.color.set(p.feather);
        if (matByName.mat_feather_tip) matByName.mat_feather_tip.color.set(p.featherTip);
        if (matByName.mat_pin_gem) {
            matByName.mat_pin_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_pin_gem, p.gem, 0.22);
            setNightEmissive(matByName.mat_pin_gem, p.gem, 1.45);
        }
    });

    const makeCrownRing = (rx, rz, pinchAmt) => {
        const pts = [];
        const segs = lodSeg(24, 16);
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            const frontMask = sa > 0.15 ? Math.pow((sa - 0.15) / 0.85, 1.2) : 0;
            const cheekPinch = 1 - pinchAmt * frontMask * Math.abs(ca) * (1 - 0.35 * Math.abs(ca));
            pts.push([rx * ca * cheekPinch, rz * sa]);
        }
        return pts;
    };

    const evalBrimY = (ang) => {
        const frontFrac = Math.sin(ang);
        return (-0.020 * frontFrac + 0.009 * frontFrac * frontFrac) * S * brimRatio;
    };

    const crownStations = [
        { t: 0.0, profile: makeCrownRing(L.outerRx * 1.01, L.outerRz * 1.01, 0.0), scaleX: 1, scaleY: 1 },
        { t: 0.24, profile: makeCrownRing(L.outerRx * 0.985, L.outerRz * 0.99, 0.03), scaleX: 1, scaleY: 1 },
        { t: 0.56, profile: makeCrownRing(L.outerRx * 0.93, L.outerRz * 0.95, 0.12), scaleX: 1, scaleY: 1 },
        { t: 0.84, profile: makeCrownRing(L.outerRx * 0.85, L.outerRz * 0.89, 0.18), scaleX: 1, scaleY: 1 },
        { t: 1.0, profile: makeCrownRing(L.outerRx * 0.78, L.outerRz * 0.83, 0.15), scaleX: 1, scaleY: 1 }
    ];
    const crownPath = [
        [0, -0.008 * S, 0],
        [0, L.crownH * 0.34, 0],
        [0, L.crownH * 0.70, 0],
        [0, L.crownH * 0.96, 0]
    ];
    const crownGeo = makeLoftSurface(crownPath, crownStations, {
        tubularSeg: lodSeg(14, 10),
        radialSeg: lodSeg(24, 16),
        normalHint: [1, 0, 0],
        binormalHint: [0, 0, 1],
        smoothCapNormals: true
    });
    const crownMesh = markNamedPart(makeMesh('fedora_crown_shell', crownGeo, matFelt));
    animGroup.add(crownMesh);

    const crownTopCapGeo = makeLatheProfile([
        [0, L.crownH * 0.83],
        [0.055 * S, L.crownH * 0.84],
        [0.115 * S, L.crownH * 0.92],
        [0.155 * S, L.crownH * 0.97],
        [0.140 * S, L.crownH * 0.90],
        [0, L.crownH * 0.80]
    ], lodSeg(24, 16), [(L.outerRx * 0.81) / (0.155 * S), 1, (L.outerRz * 0.85) / (0.155 * S)]);
    const crownTopCap = markNamedPart(makeMesh('fedora_crown_top_cap', crownTopCapGeo, matFelt));
    animGroup.add(crownTopCap);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const ridgePts = [
            [sgn * L.outerRx * 0.28, L.crownH * 0.90, L.outerRz * 0.70],
            [sgn * L.outerRx * 0.48, L.crownH * 0.995, L.outerRz * 0.30],
            [sgn * L.outerRx * 0.54, L.crownH * 1.005, -L.outerRz * 0.15],
            [sgn * L.outerRx * 0.42, L.crownH * 0.965, -L.outerRz * 0.62],
            [sgn * L.outerRx * 0.14, L.crownH * 0.935, -L.outerRz * 0.76]
        ];
        const ridgeGeo = makeTaperedTube(ridgePts, [0.016 * S, 0.024 * S, 0.026 * S, 0.022 * S, 0.015 * S], lodSeg(14, 10), 8, {
            profile: 'round',
            normalHint: [0, 1, 0]
        });
        animGroup.add(markNamedPart(makeMesh(`fedora_crease_ridge_${tag}`, ridgeGeo, matFelt)));
    }

    const rearSeamPts = [
        [0, 0.012 * S, -L.outerRz * 0.99],
        [0, L.crownH * 0.42, -L.outerRz * 0.95],
        [0, L.crownH * 0.86, -L.outerRz * 0.84]
    ];
    animGroup.add(makeMesh('fedora_rear_seam', makeTaperedTube(rearSeamPts, [0.0055 * S, 0.0055 * S, 0.0045 * S], 10, 6), matFelt));

    const rLinerBase = 0.18 * S;
    const innerLinerGeo = makeLatheProfile([
        [0, L.crownH * 0.76],
        [rLinerBase * 0.65, L.crownH * 0.72],
        [rLinerBase * 0.94, L.crownH * 0.42],
        [rLinerBase * 0.98, 0.004 * S],
        [rLinerBase * 1.04, 0.004 * S],
        [rLinerBase * 1.00, L.crownH * 0.48],
        [rLinerBase * 0.72, L.crownH * 0.78],
        [0, L.crownH * 0.80]
    ], lodSeg(20, 14), [L.innerRx / rLinerBase, 1, L.innerRz / rLinerBase]);
    animGroup.add(markNamedPart(makeMesh('fedora_inner_liner', innerLinerGeo, matLiner)));

    const sweatPts = [];
    const sweatSegs = lodSeg(28, 18);
    for (let i = 0; i < sweatSegs; i++) {
        const a = (i / sweatSegs) * Math.PI * 2;
        sweatPts.push([L.innerRx * 0.985 * Math.cos(a), 0.008 * S, L.innerRz * 0.985 * Math.sin(a)]);
    }
    animGroup.add(markNamedPart(makeMesh('fedora_sweatband', makeTaperedTube(sweatPts, 0.0075 * S, sweatSegs, 6, {
        closed: true,
        profile: 'strap',
        aspect: 3.1,
        normalHint: [0, 1, 0]
    }), matLeather)));

    const sweatBow = makeMesh('fedora_sweatband_bow', makeRoundedBox(0.028 * S, 0.011 * S, 0.008 * S, 0.003 * S, 2, 2.4), matRibbon);
    sweatBow.position.set(0, 0.009 * S, -L.innerRz * 0.95);
    animGroup.add(sweatBow);

    const brimSegs = lodSeg(36, 24);
    const brimMidPts = [];
    const brimEdgePts = [];
    for (let i = 0; i < brimSegs; i++) {
        const a = (i / brimSegs) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const yB = evalBrimY(a);
        brimMidPts.push([(L.outerRx + L.brimW * 0.42) * ca, yB, (L.outerRz + L.brimW * 0.46) * sa]);
        brimEdgePts.push([(L.outerRx + L.brimW * 0.97) * ca, yB + 0.001 * S, (L.outerRz + L.brimW * 1.02) * sa]);
    }
    const rBrimTube = L.brimW * 0.58;
    const brimGeo = makeTaperedTube(brimMidPts, rBrimTube, brimSegs, 10, {
        closed: true,
        profile: 'strap',
        aspect: 0.22,
        normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('fedora_brim_main', brimGeo, matFelt)));

    const brimBindingGeo = makeTaperedTube(brimEdgePts, L.rWelt, brimSegs, 8, {
        closed: true,
        profile: 'round',
        normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('fedora_brim_binding', brimBindingGeo, matRibbon)));

    const bandSegs = lodSeg(32, 20);
    const bandPts = [];
    const pipeTopPts = [];
    const pipeBotPts = [];
    for (let i = 0; i < bandSegs; i++) {
        const a = (i / bandSegs) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const bandRx = L.outerRx * 1.008;
        const bandRz = L.outerRz * 1.008;
        bandPts.push([bandRx * ca, L.bandY, bandRz * sa]);
        pipeTopPts.push([bandRx * 1.004 * ca, L.bandY + L.bandH * 0.48, bandRz * 1.004 * sa]);
        pipeBotPts.push([bandRx * 1.012 * ca, L.bandY - L.bandH * 0.44, bandRz * 1.012 * sa]);
    }
    animGroup.add(markNamedPart(makeMesh('fedora_hatband', makeTaperedTube(bandPts, 0.0085 * S, bandSegs, 8, {
        closed: true,
        profile: 'strap',
        aspect: 2.6,
        normalHint: [0, 1, 0]
    }), matRibbon)));
    animGroup.add(makeMesh('fedora_hatband_piping_top', makeTaperedTube(pipeTopPts, 0.0038 * S, bandSegs, 6, { closed: true }), matRibbon));
    animGroup.add(makeMesh('fedora_hatband_piping_bot', makeTaperedTube(pipeBotPts, 0.0042 * S, bandSegs, 6, { closed: true }), matRibbon));

    const bowGroup = markNamedPart(mountPivotAtLocal('bow_anchor_pivot', animGroup, [L.outerRx * 1.015, L.bandY + 0.002 * S, -0.008 * S], null));
    const bowKnot = markNamedPart(makeMesh('fedora_bow_knot', makeRoundedBox(0.018 * S, L.bandH * 1.06, 0.022 * S, 0.005 * S, 2, 2.5), matRibbon));
    const bowLoopF = makeMesh('fedora_bow_loop_front', makeRoundedBox(0.014 * S, L.bandH * 0.92, 0.036 * S, 0.005 * S, 2, 2.4), matRibbon);
    bowLoopF.position.set(0.002 * S, 0.001 * S, 0.024 * S);
    bowLoopF.rotation.y = -0.14;
    const bowLoopR = makeMesh('fedora_bow_loop_rear', makeRoundedBox(0.014 * S, L.bandH * 0.92, 0.036 * S, 0.005 * S, 2, 2.4), matRibbon);
    bowLoopR.position.set(0.002 * S, 0.001 * S, -0.024 * S);
    bowLoopR.rotation.y = 0.14;
    const bowTailF = makeMesh('fedora_bow_tail_front', makeRoundedBox(0.010 * S, 0.016 * S, 0.034 * S, 0.003 * S, 2, 2.3), matRibbon);
    bowTailF.position.set(0.004 * S, -0.014 * S, 0.032 * S);
    bowTailF.rotation.set(0.24, -0.18, 0);
    const bowTailR = makeMesh('fedora_bow_tail_rear', makeRoundedBox(0.010 * S, 0.016 * S, 0.034 * S, 0.003 * S, 2, 2.3), matRibbon);
    bowTailR.position.set(0.004 * S, -0.014 * S, -0.032 * S);
    bowTailR.rotation.set(-0.24, 0.18, 0);
    bowGroup.add(bowKnot, bowLoopF, bowLoopR, bowTailF, bowTailR);

    const pinBar = markNamedPart(makeMesh('fedora_hatpin_bar', makeRoundedBox(0.012 * S, 0.010 * S, 0.056 * S, 0.003 * S, 2, 2.4), matBrass));
    pinBar.position.set(0.009 * S, 0.002 * S, 0);
    const pinGem = markNamedPart(makeMesh('fedora_hatpin_gem', makeFaceted(new THREE.OctahedronGeometry(L.rPinGem, 0)), matGem, false));
    pinGem.position.set(0.015 * S, 0.002 * S, 0);
    pinGem.scale.set(0.65, 1.0, 1.0);
    bowGroup.add(pinBar, pinGem);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const eyeletGeo = makeLatheProfile([
            [0, -0.006 * S],
            [L.rEyelet, -0.006 * S],
            [L.rEyelet * 1.15, 0.002 * S],
            [L.rEyelet * 0.65, 0.005 * S],
            [0, 0.005 * S]
        ], 10);
        const eyelet = makeMesh(`fedora_eyelet_${tag}`, eyeletGeo, matBrass);
        eyelet.position.set(sgn * L.outerRx * 0.905, L.crownH * 0.58, -0.015 * S);
        eyelet.rotation.z = sgn * -Math.PI * 0.5;
        animGroup.add(eyelet);
    }

    if (L.hasFeather) {
        const plumePivot = markNamedPart(mountPivotAtLocal('crest_plume_pivot', animGroup, [L.outerRx * 1.01, L.bandY + 0.016 * S, -0.012 * S], {
            role: 'hat_plume',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-24, 24], z: [-18, 32] }
        }));
        const plumeOffset = makeOffsetGroup(plumePivot, 'crest_plume_offset', {
            rot: [openAmount * 0.14, 0, -openAmount * 0.26],
            pos: [0, 0, 0]
        });

        const plumePts = [
            [-0.008 * S, -0.010 * S, 0],
            [0.008 * S, 0.036 * S, -0.022 * S],
            [0.020 * S, 0.088 * S, -0.056 * S],
            [0.024 * S, 0.132 * S, -0.094 * S]
        ];
        const plumeRig = makeSkinnedTube('fedora_feather_plume', plumePts, [0.005 * S, 0.013 * S, 0.015 * S, 0.004 * S], matFeather, {
            boneCount: 3,
            bonePrefix: 'plume',
            parent: plumeOffset,
            pinRoot: true,
            tubularSeg: 14,
            radialSeg: 8,
            profile: 'ribbon',
            aspect: 2.3,
            normalHint: [0, 0, 1]
        });
        markNamedPart(plumeRig.mesh);

        const quillMesh = makeMesh('fedora_feather_quill', makeTaperedTube(plumePts, [0.0038 * S, 0.0032 * S, 0.0024 * S, 0.0014 * S], 12, 6), matFeatherTip);
        quillMesh.position.set(0.002 * S, 0, 0);
        plumeOffset.add(quillMesh);

        const tipPts = [
            [0.018 * S, 0.078 * S, -0.048 * S],
            [0.023 * S, 0.116 * S, -0.080 * S],
            [0.025 * S, 0.138 * S, -0.100 * S]
        ];
        const tipBand = makeMesh('fedora_feather_tip_accent', makeTaperedTube(tipPts, [0.010 * S, 0.012 * S, 0.0035 * S], 8, 6, {
            profile: 'ribbon',
            aspect: 2.1,
            normalHint: [0, 0, 1]
        }), matFeatherTip);
        tipBand.position.set(0.0025 * S, 0.002 * S, 0);
        plumeOffset.add(tipBand);
    }

    if (L.hasPressCard) {
        const cardPivot = mountPivotAtLocal('press_card_pivot', animGroup, [-L.outerRx * 0.96, L.bandY + 0.028 * S, L.outerRz * 0.42], null);
        const cardOffset = makeOffsetGroup(cardPivot, 'press_card_offset', {
            rot: [-0.08, -1.16, 0.14 + openAmount * 0.12],
            pos: [0, 0, 0]
        });
        const cardMesh = markNamedPart(makeMesh('fedora_press_card', makeRoundedBox(0.072 * S, 0.088 * S, 0.007 * S, 0.0022 * S, 2, 2.2), matCard));
        cardOffset.add(cardMesh);
        mountSurfaceDecal('fedora_press_card_decal', cardMesh, matPressDecal, [0.064 * S, 0.080 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            conformToSurface: 'auto',
            parent: cardOffset
        });

        const cardClip = makeMesh('fedora_card_clip', makeRoundedBox(0.014 * S, 0.022 * S, 0.012 * S, 0.003 * S, 2, 2.3), matBrass);
        cardClip.position.set(-0.020 * S, -0.026 * S, 0.003 * S);
        cardOffset.add(cardClip);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'flatten_crown'
    });

    addCollider({
        name: 'col_fedora_crown',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.crownH * 0.5, 0],
        halfExtents: [L.outerRx, L.crownH * 0.52, L.outerRz],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_fedora_brim',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.004 * S, 0],
        halfExtents: [L.outerRx + L.brimW, 0.026 * S, L.outerRz + L.brimW],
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
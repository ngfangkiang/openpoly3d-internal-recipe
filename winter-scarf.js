// Asset: winter_scarf | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Cozy knitted winter scarf with double-wrapped cowl, skinned dual tails, fringe tassels, and brass snowflake brooch.

export const meta = {
    id: 'winter_scarf',
    name: 'Winter Scarf',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'cloth_sway', 'winter_wear'],
    sceneTags: ['scarf', 'winter', 'knit', 'wearable', 'cozy', 'cape_gear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_tartan', options: ['crimson_tartan', 'nordic_frost', 'emerald_hearth', 'saffron_wool'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        tailLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        windSweep: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        hasBroochPin: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Tartan', values: { colorway: 'crimson_tartan', pauldronsTier: 1, tailLength: 1.0, windSweep: 0.2, hasBroochPin: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Snug Short Wrap', values: { colorway: 'emerald_hearth', pauldronsTier: 1, tailLength: 0.75, windSweep: 0.0, hasBroochPin: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Alpine Drape', values: { colorway: 'nordic_frost', pauldronsTier: 3, tailLength: 1.35, windSweep: 0.4, hasBroochPin: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Frostglow Gust', values: { colorway: 'nordic_frost', pauldronsTier: 2, tailLength: 1.1, windSweep: 0.8, hasBroochPin: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Saffron Trail Scarf', values: { colorway: 'saffron_wool', pauldronsTier: 2, tailLength: 1.25, windSweep: 0.6, hasBroochPin: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['knitted_beanie_hat', 'winter_earmuffs', 'wool_mittens_pair', 'alpine_explorer_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, registerJoint,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeSmoothBlob, makeSubdividedSheet, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_tartan', 'nordic_frost', 'emerald_hearth', 'saffron_wool'], 'crimson_tartan');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const tailLength = clamp(options.tailLength, 0.75, 1.35, 1.0);
    const windSweep = clamp(options.windSweep, 0.0, 1.0, 0.2);
    const hasBroochPin = options.hasBroochPin !== undefined ? Boolean(options.hasBroochPin) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, tailLength, windSweep, hasBroochPin, nightMode, scale: S });

    const PALETTES = {
        crimson_tartan: { main: '#C93B4B', secondary: '#7D1E2B', trim: '#FFF6E5', leather: '#5A3A22', metal: '#D4A24C', core: '#FF9E2C' },
        nordic_frost: { main: '#2F6FD6', secondary: '#1D417A', trim: '#EEF5FB', leather: '#4B362A', metal: '#B8C4D0', core: '#00E5FF' },
        emerald_hearth: { main: '#2E6F40', secondary: '#1C4829', trim: '#F5E7CE', leather: '#6E4726', metal: '#D4A24C', core: '#FF9E2C' },
        saffron_wool: { main: '#D48A2A', secondary: '#8E4E1B', trim: '#FFF6E5', leather: '#5A3A22', metal: '#C99A49', core: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_tartan;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const collarHalfW = (clr.collarHalfW || 0.21) * S;
    const archLiftY = (clr.shoulderArchLiftY || 0.045) * S;
    const backClearZ = Math.max(0.065 * S, (clr.backClearZ || 0.065) * S);
    const rNeckX = Math.max(0.145 * S, collarHalfW * 0.72);
    const rNeckZ = Math.max(0.135 * S, collarHalfW * 0.66);

    const L = strictLayout({
        S,
        collarY: 0.14 * S + archLiftY,
        archLiftY,
        collarHalfW,
        backClearZ,
        rNeckX,
        rNeckZ,
        neckCenterZ: backClearZ - rNeckZ - 0.025 * S,
        rCowlLower: 0.048 * S,
        rCowlUpper: 0.040 * S,
        tailW: 0.175 * S,
        tailLen: 0.56 * S * tailLength,
        tailThick: 0.024 * S,
        sideTailLen: 0.36 * S * tailLength,
        sideTailW: 0.056 * S,
        rBezel: 0.036 * S,
        rPom: 0.026 * S
    });

    const matMain = makeMat('mat_scarf_main', 'cloth_accent', { color: pal.main, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matSecondary = makeMat('mat_scarf_secondary', 'primary_surface', { color: pal.secondary, roughness: 0.84, metalness: 0.02, microKind: 'cloth' });
    const matTrim = makeMat('mat_scarf_trim', 'secondary_trim', { color: pal.trim, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_scarf_leather', 'wood_natural', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_scarf_brass', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matCore = makeMat('mat_scarf_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.14,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalTagMat = makeCanvasDecal('decal_scarf_tag', (ctx, w, h) => {
        ctx.fillStyle = '#5A3A22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 10;
        ctx.setLineDash([14, 10]);
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.setLineDash([]);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NORDIC', w * 0.5, h * 0.40, w - 64);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('KNIT CO.', w * 0.5, h * 0.70, w - 64);
    }, { width: 256, height: 192, roughness: 0.74, metalness: 0.02 });

    const decalBroochMat = makeCanvasDecal('decal_brooch_snowflake', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#1D3354';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            const dx = Math.cos(ang);
            const dy = Math.sin(ang);
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + dx * rad * 0.78, cy + dy * rad * 0.78);
            ctx.stroke();
            const bx = cx + dx * rad * 0.48;
            const by = cy + dy * rad * 0.48;
            const px = -dy * rad * 0.16;
            const py = dx * rad * 0.16;
            ctx.beginPath();
            ctx.moveTo(bx, by);
            ctx.lineTo(bx + dx * rad * 0.16 + px, by + dy * rad * 0.16 + py);
            ctx.moveTo(bx, by);
            ctx.lineTo(bx + dx * rad * 0.16 - px, by + dy * rad * 0.16 - py);
            ctx.stroke();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_tartan;
        if (matByName.mat_scarf_main) matByName.mat_scarf_main.color.set(p.main);
        if (matByName.mat_scarf_secondary) matByName.mat_scarf_secondary.color.set(p.secondary);
        if (matByName.mat_scarf_trim) matByName.mat_scarf_trim.color.set(p.trim);
        if (matByName.mat_scarf_leather) matByName.mat_scarf_leather.color.set(p.leather);
        if (matByName.mat_scarf_brass) matByName.mat_scarf_brass.color.set(p.metal);
        if (matByName.mat_scarf_core) {
            matByName.mat_scarf_core.color.set(p.core);
            setDayEmissive(matByName.mat_scarf_core, p.core, 0.20);
            setNightEmissive(matByName.mat_scarf_core, p.core, 1.45);
        }
    });

    const collarClaspPivot = markNamedPart(makeBonePivot('collar_clasp_pivot', animGroup, [0, L.collarY, 0], {
        role: 'collar_clasp', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));

    const buildCowlLoopPts = (rx, rz, yBase, waveAmp, phaseOffset, steps = 20) => {
        const pts = [];
        for (let i = 0; i < steps; i++) {
            const a = (i / steps) * Math.PI * 2;
            const x = Math.cos(a) * rx;
            const z = L.neckCenterZ + Math.sin(a) * rz;
            const shoulderArch = Math.abs(Math.cos(a)) * (0.018 * S);
            const y = yBase + shoulderArch + Math.sin(a * 2 + phaseOffset) * waveAmp;
            pts.push([x, y, z]);
        }
        return pts;
    };

    const lowerLoopPts = buildCowlLoopPts(L.rNeckX + 0.018 * S, L.rNeckZ + 0.016 * S, 0.0, 0.010 * S, 0.4, 22);
    const upperLoopPts = buildCowlLoopPts(L.rNeckX + 0.004 * S, L.rNeckZ + 0.005 * S, 0.056 * S, 0.012 * S, 1.9, 22);

    collarClaspPivot.add(markNamedPart(makeMesh(
        'scarf_cowl_lower',
        makeTaperedTube(lowerLoopPts, L.rCowlLower, 28, 12, { closed: true, aspect: 1.18, normalHint: [0, 1, 0] }),
        matMain
    )));
    collarClaspPivot.add(markNamedPart(makeMesh(
        'scarf_cowl_upper',
        makeTaperedTube(upperLoopPts, L.rCowlUpper, 28, 12, { closed: true, aspect: 1.12, normalHint: [0, 1, 0] }),
        matMain
    )));

    const stripeLoopA = buildCowlLoopPts(L.rNeckX + 0.022 * S, L.rNeckZ + 0.020 * S, -0.022 * S, 0.008 * S, 0.4, 20);
    const stripeLoopB = buildCowlLoopPts(L.rNeckX + 0.009 * S, L.rNeckZ + 0.010 * S, 0.084 * S, 0.009 * S, 1.9, 20);
    collarClaspPivot.add(makeMesh(
        'scarf_cowl_stripe_bot',
        makeTaperedTube(stripeLoopA, 0.014 * S, 24, 8, { closed: true }),
        matTrim
    ));
    collarClaspPivot.add(makeMesh(
        'scarf_cowl_stripe_top',
        makeTaperedTube(stripeLoopB, 0.013 * S, 24, 8, { closed: true }),
        matSecondary
    ));

    for (let i = 0; i < 6; i++) {
        const a0 = (i / 6) * Math.PI * 2 + 0.25;
        const a1 = a0 + 0.42;
        const rx = L.rNeckX + 0.044 * S;
        const rz = L.rNeckZ + 0.040 * S;
        const ribPts = [
            [Math.cos(a0) * rx, -0.024 * S, L.neckCenterZ + Math.sin(a0) * rz],
            [Math.cos((a0 + a1) * 0.5) * (rx + 0.006 * S), 0.028 * S, L.neckCenterZ + Math.sin((a0 + a1) * 0.5) * (rz + 0.006 * S)],
            [Math.cos(a1) * (rx - 0.008 * S), 0.080 * S, L.neckCenterZ + Math.sin(a1) * (rz - 0.008 * S)]
        ];
        collarClaspPivot.add(makeMesh(
            `scarf_cowl_cable_${i + 1}`,
            makeTaperedTube(ribPts, [0.011 * S, 0.015 * S, 0.011 * S], 10, 6),
            i % 2 === 0 ? matSecondary : matTrim
        ));
    }

    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const drapePts = [
            [sgn * (L.rNeckX + 0.01 * S), 0.005 * S, L.neckCenterZ + 0.02 * S],
            [sgn * (L.collarHalfW * 0.94), -0.025 * S, L.neckCenterZ + 0.06 * S],
            [sgn * (L.collarHalfW * 0.86), -0.042 * S, L.backClearZ - 0.01 * S]
        ];
        collarClaspPivot.add(makeMesh(
            `scarf_shoulder_bolster_${side}`,
            makeTaperedTube(drapePts, [0.036 * S, 0.032 * S, 0.024 * S], 10, 8, { profile: 'ribbon', aspect: 0.65, normalHint: [0, 1, 0] }),
            matMain
        ));
    }

    const knotPos = [-0.045 * S, -0.008 * S, L.backClearZ + 0.006 * S];
    const knotMesh = markNamedPart(makeMesh(
        'scarf_back_knot',
        makeSmoothBlob(0.058 * S, { wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.6, scaleX: 1.25, scaleY: 0.88, scaleZ: 0.78, seed: 17 }),
        matMain
    ));
    knotMesh.position.set(knotPos[0], knotPos[1], knotPos[2]);
    collarClaspPivot.add(knotMesh);

    const knotBandPts = [
        [knotPos[0] - 0.056 * S, knotPos[1] + 0.038 * S, knotPos[2] - 0.010 * S],
        [knotPos[0], knotPos[1] + 0.004 * S, knotPos[2] + 0.044 * S],
        [knotPos[0] + 0.054 * S, knotPos[1] - 0.034 * S, knotPos[2] - 0.008 * S]
    ];
    collarClaspPivot.add(makeMesh(
        'scarf_knot_cinch',
        makeTaperedTube(knotBandPts, [0.016 * S, 0.020 * S, 0.016 * S], 12, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1] }),
        matSecondary
    ));

    if (hasBroochPin) {
        const broochHost = makeBoneOffset(collarClaspPivot, 'brooch_mount_offset', [0.08, -0.18, 0.06], [knotPos[0] - 0.018 * S, knotPos[1] + 0.014 * S, knotPos[2] + 0.042 * S]);
        const bezelGeo = makeLatheProfile([
            [0, -0.010 * S],
            [L.rBezel * 0.92, -0.010 * S],
            [L.rBezel * 1.05, 0.000],
            [L.rBezel * 0.96, 0.012 * S],
            [L.rBezel * 0.78, 0.010 * S],
            [0, 0.009 * S]
        ], 18);
        bezelGeo.rotateX(Math.PI * 0.5);
        const bezelMesh = markNamedPart(makeMesh('brooch_base_bezel', bezelGeo, matBrass));
        broochHost.add(bezelMesh);

        const rimPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            rimPts.push([Math.cos(a) * L.rBezel * 0.98, Math.sin(a) * L.rBezel * 0.98, 0.010 * S]);
        }
        broochHost.add(makeMesh('brooch_rim_ring', makeTaperedTube(rimPts, 0.0055 * S, 18, 6, { closed: true }), matBrass));

        const pinBarPts = [[-L.rBezel * 1.45, -0.008 * S, -0.002 * S], [L.rBezel * 1.45, 0.008 * S, -0.002 * S]];
        broochHost.add(makeMesh('brooch_pin_bar', makeTaperedTube(pinBarPts, [0.005 * S, 0.005 * S], 8, 6), matBrass));

        const finialL = makeMesh('brooch_finial_l', makeSmoothBlob(0.009 * S, { wSeg: 8, hSeg: 6, amp: 0.03 }), matBrass);
        finialL.position.set(-L.rBezel * 1.45, -0.008 * S, -0.002 * S);
        const finialR = makeMesh('brooch_finial_r', makeSmoothBlob(0.009 * S, { wSeg: 8, hSeg: 6, amp: 0.03 }), matBrass);
        finialR.position.set(L.rBezel * 1.45, 0.008 * S, -0.002 * S);
        broochHost.add(finialL, finialR);

        const decalDia = L.rBezel * 1.56;
        mountSurfaceDecal('brooch_emblem_decal', bezelMesh, decalBroochMat, [decalDia, decalDia], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0035 * S, parent: broochHost
        });

        const corePivot = markNamedPart(makeBonePivot('core_pivot', broochHost, [0, 0, 0.018 * S], {
            role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const frostGem = makeMesh('brooch_frost_gem', makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), matCore, false);
        frostGem.scale.set(1.0, 1.0, 0.65);
        corePivot.add(frostGem);

        const charmChainPts = [[0, -L.rBezel * 0.95, 0.002 * S], [0.004 * S, -L.rBezel * 1.55, 0.008 * S]];
        broochHost.add(makeMesh('brooch_charm_chain', makeTaperedTube(charmChainPts, [0.0035 * S, 0.0035 * S], 6, 6), matBrass));
        const charmDrop = makeMesh('brooch_charm_drop', makeLatheProfile([
            [0, -0.022 * S], [0.009 * S, -0.008 * S], [0.010 * S, 0.004 * S], [0, 0.012 * S]
        ], 10), matBrass);
        charmDrop.position.set(0.004 * S, -L.rBezel * 1.85, 0.008 * S);
        broochHost.add(charmDrop);
    }

    const capePivot = markNamedPart(makeBonePivot('cape_pivot', collarClaspPivot, [0.025 * S, -0.010 * S, L.backClearZ], {
        role: 'cloth_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
    }));
    const capeWindOffset = makeBoneOffset(capePivot, 'cape_wind_offset', [windSweep * 0.44, 0, windSweep * 0.08], [0, 0, 0], { isPreview: true });

    const mainTailGeo = makeSubdividedSheet(L.tailW, L.tailLen, L.tailThick, {
        segX: 10, segY: 16,
        topWidthRatio: 0.72, bottomWidthRatio: 1.08,
        curveZ: 0.075 * S, slopeZ: 0.055 * S, wrapCurvX: 0.75,
        pleatAmp: 0.011 * S, pleatCount: 3, centered: false
    });
    const mainTailRig = bindAutoSkinByAxis('scarf_tail_main', mainTailGeo, matMain, {
        boneCount: 3, bonePrefix: 'cape', axis: 'y', invert: true, pinRoot: true, parent: capeWindOffset
    });
    mainTailRig.mesh.receiveShadow = false;

    for (let i = 0; i < mainTailRig.bones.length; i++) {
        registerJoint(mainTailRig.bones[i], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 75], z: [-20, 20] }
        });
    }

    const b1 = mainTailRig.bones[0];
    const b2 = mainTailRig.bones[1] || b1;
    const b3 = mainTailRig.bones[2] || b2;

    const stripeMid = makeMesh('scarf_tail_stripe_mid', makeRoundedBox(L.tailW * 0.96, 0.032 * S, L.tailThick * 1.45, 0.008 * S, 2, 2.4), matSecondary);
    stripeMid.position.set(0, -0.02 * S, 0.022 * S);
    b2.add(stripeMid);

    const stripeBotA = makeMesh('scarf_tail_stripe_bot_a', makeRoundedBox(L.tailW * 1.05, 0.036 * S, L.tailThick * 1.48, 0.009 * S, 2, 2.4), matTrim);
    stripeBotA.position.set(0, -L.tailLen * 0.20, 0.028 * S);
    const stripeBotB = makeMesh('scarf_tail_stripe_bot_b', makeRoundedBox(L.tailW * 1.08, 0.024 * S, L.tailThick * 1.50, 0.007 * S, 2, 2.4), matSecondary);
    stripeBotB.position.set(0, -L.tailLen * 0.26, 0.030 * S);
    b3.add(stripeBotA, stripeBotB);

    const hemTag = markNamedPart(makeMesh('scarf_hem_tag', makeRoundedBox(0.056 * S, 0.042 * S, 0.010 * S, 0.004 * S, 2, 2.3), matLeather));
    hemTag.position.set(L.tailW * 0.24, -L.tailLen * 0.14, L.tailThick * 0.85 + 0.024 * S);
    hemTag.rotation.z = -0.06;
    b3.add(hemTag);
    mountSurfaceDecal('scarf_hem_tag_decal', hemTag, decalTagMat, [0.048 * S, 0.034 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.003 * S, parent: b3
    });

    const hemEndY = mainTailRig.tipLocalPos[1];
    const hemEndZ = mainTailRig.tipLocalPos[2];
    for (let i = 0; i < 5; i++) {
        const u = (i / 4) - 0.5;
        const fx = u * L.tailW * 0.92;
        const tiltX = (rand() - 0.5) * 0.018 * S;
        const tiltZ = 0.012 * S + (rand() - 0.5) * 0.012 * S;
        const fLen = (0.072 + (i % 2) * 0.014) * S;
        const fPts = [
            [fx, hemEndY + 0.014 * S, hemEndZ],
            [fx + tiltX * 0.5, hemEndY - fLen * 0.5, hemEndZ + tiltZ * 0.5],
            [fx + tiltX, hemEndY - fLen, hemEndZ + tiltZ]
        ];
        b3.add(makeMesh(`scarf_main_fringe_${i + 1}`, makeTaperedTube(fPts, [0.011 * S, 0.009 * S, 0.006 * S], 8, 6), i % 2 === 0 ? matTrim : matSecondary));
    }

    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const pom = makeMesh(`scarf_main_pom_${side}`, makeSmoothBlob(L.rPom, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 4.0, seed: side === 'l' ? 31 : 47 }), matTrim);
        pom.position.set(sgn * L.tailW * 0.50, hemEndY - 0.016 * S, hemEndZ + 0.008 * S);
        b3.add(pom);
    }

    const ribbonLPivot = markNamedPart(makeBonePivot('ribbon_l_pivot', collarClaspPivot, [-0.075 * S, -0.014 * S, L.backClearZ + 0.010 * S], {
        role: 'cloth_ribbon', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 70], z: [-25, 25] }
    }));
    const ribbonWindOffset = makeBoneOffset(ribbonLPivot, 'ribbon_wind_offset', [windSweep * 0.52, 0, -windSweep * 0.18], [0, 0, 0], { isPreview: true });

    const sidePts = [
        [0, 0.016 * S, -0.008 * S],
        [-0.036 * S, -L.sideTailLen * 0.34, 0.036 * S],
        [-0.068 * S, -L.sideTailLen * 0.70, 0.072 * S],
        [-0.088 * S, -L.sideTailLen, 0.104 * S]
    ];
    const sideTailRig = makeSkinnedTube('scarf_tail_side', sidePts, [L.sideTailW * 0.84, L.sideTailW, L.sideTailW * 1.06, L.sideTailW * 1.12], matSecondary, {
        boneCount: 3, bonePrefix: 'ribbon_l', profile: 'ribbon', aspect: 0.30, normalHint: [0, 0, 1], pinRoot: true, parent: ribbonWindOffset, tubularSeg: 16, radialSeg: 10
    });
    sideTailRig.mesh.receiveShadow = false;

    for (let i = 0; i < sideTailRig.bones.length; i++) {
        registerJoint(sideTailRig.bones[i], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 70], z: [-25, 25] }
        });
    }

    const sbTip = sideTailRig.tipBone;
    const sTipPos = sideTailRig.tipLocalPos;
    const sideCuff = makeMesh('scarf_side_cuff', makeRoundedBox(L.sideTailW * 1.95, 0.028 * S, 0.030 * S, 0.008 * S, 2, 2.4), matTrim);
    sideCuff.position.set(sTipPos[0], sTipPos[1] + 0.022 * S, sTipPos[2]);
    sideCuff.rotation.z = -0.18;
    sbTip.add(sideCuff);

    for (let i = 0; i < 3; i++) {
        const u = (i - 1) * 0.030 * S;
        const sfPts = [
            [sTipPos[0] + u, sTipPos[1] + 0.010 * S, sTipPos[2]],
            [sTipPos[0] + u - 0.008 * S, sTipPos[1] - 0.058 * S, sTipPos[2] + 0.016 * S]
        ];
        sbTip.add(makeMesh(`scarf_side_fringe_${i + 1}`, makeTaperedTube(sfPts, [0.009 * S, 0.005 * S], 6, 6), i === 1 ? matMain : matTrim));
    }

    const sidePom = makeMesh('scarf_side_pom', makeSmoothBlob(L.rPom * 0.92, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 4.2, seed: 63 }), matTrim);
    sidePom.position.set(sTipPos[0] - 0.045 * S, sTipPos[1] - 0.018 * S, sTipPos[2] + 0.008 * S);
    sbTip.add(sidePom);

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });

    addCollider({
        name: 'col_scarf_collar', type: 'box', parentNode: collarClaspPivot,
        center: [0, 0.03 * S, L.neckCenterZ], halfExtents: [L.rNeckX + 0.06 * S, 0.08 * S, L.rNeckZ + 0.06 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_scarf_tail_main', type: 'box', parentNode: b2,
        center: [0, -L.tailLen * 0.16, 0.025 * S], halfExtents: [L.tailW * 0.56, L.tailLen * 0.42, 0.045 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_scarf_tail_side', type: 'box', parentNode: sideTailRig.bones[1] || sbTip,
        center: [-0.03 * S, -L.sideTailLen * 0.14, 0.03 * S], halfExtents: [L.sideTailW * 0.85, L.sideTailLen * 0.36, 0.040 * S], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}
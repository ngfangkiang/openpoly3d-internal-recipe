// Asset: classic_silk_necktie | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (#5) | Rig: handheld_showcase (hybrid skinned blade) | Pivot: attach-point
export const meta = {
    id: 'classic_silk_necktie',
    name: 'Classic Silk Necktie',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_neck', 'swaying_cloth'],
    sceneTags: ['necktie', 'wearable', 'formal', 'fashion', 'accessory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_regimental', options: ['crimson_regimental', 'navy_executive', 'emerald_prestige', 'cyber_onyx'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        bladeWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        hasTieClip: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Regimental', values: { colorway: 'crimson_regimental', fitClearance: 1.0, bladeWidth: 1.0, hasTieClip: true, foldAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Skinny Minimalist', values: { colorway: 'navy_executive', fitClearance: 0.9, bladeWidth: 0.75, hasTieClip: false, foldAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Windsor Executive', values: { colorway: 'emerald_prestige', fitClearance: 1.15, bladeWidth: 1.25, hasTieClip: true, foldAmount: 0.2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Cyber Breeze', values: { colorway: 'cyber_onyx', fitClearance: 1.0, bladeWidth: 0.9, hasTieClip: true, foldAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Relaxed Breeze', values: { colorway: 'navy_executive', fitClearance: 1.05, bladeWidth: 0.85, hasTieClip: false, foldAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tailored_fedora_hat', 'brass_monocle_eyewear', 'vintage_leather_briefcase', 'executive_lapel_brooch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, registerJoint,
        makeRoundedBox, makeTaperedTube, makeLoftSurface, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_regimental', 'navy_executive', 'emerald_prestige', 'cyber_onyx'], 'crimson_regimental');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const bladeWidth = clamp(options.bladeWidth, 0.75, 1.25, 1.0);
    const hasTieClip = options.hasTieClip !== undefined ? Boolean(options.hasTieClip) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, bladeWidth, hasTieClip, foldAmount, nightMode, scale: S });

    const PALETTES = {
        crimson_regimental: { silk: '#A62639', trim: '#D4A24C', lining: '#4E1620', metal: '#D4A24C', gem: '#FF9E2C' },
        navy_executive: { silk: '#1F3A68', trim: '#B8C4D0', lining: '#14223B', metal: '#B8C4D0', gem: '#00E5FF' },
        emerald_prestige: { silk: '#1E5B43', trim: '#E2C285', lining: '#123829', metal: '#D4A24C', gem: '#FF9E2C' },
        cyber_onyx: { silk: '#2C323B', trim: '#2F6FD6', lining: '#1B1F26', metal: '#B8C4D0', gem: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_regimental;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', { fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: 1 });
    const collarBase = Math.max(0.068, Math.min(0.088, (clr.collarHalfW || 0.14) * 0.50));

    const L = strictLayout({
        S,
        neckRx: collarBase * S * fitClearance,
        neckRz: (collarBase + 0.006) * S * fitClearance,
        bandH: 0.025 * S,
        rCollarTube: 0.0125 * S,
        knotY: -0.018 * S,
        knotZ: (collarBase + 0.006) * S * fitClearance + 0.012 * S,
        knotH: 0.056 * S,
        knotTopW: 0.048 * S * (0.85 + 0.15 * bladeWidth),
        knotBotW: 0.030 * S * (0.85 + 0.15 * bladeWidth),
        knotD: 0.030 * S,
        bladeTopY: -0.039 * S,
        bladeTopZ: (collarBase + 0.006) * S * fitClearance + 0.014 * S,
        bladeLen: 0.42 * S,
        bladeTopW: 0.028 * S * bladeWidth,
        bladeMaxW: 0.078 * S * bladeWidth,
        bladeThick: 0.012 * S,
        tailLen: 0.29 * S,
        tailW: 0.032 * S * bladeWidth,
        rPinBar: 0.0032 * S,
        rPinBall: 0.0062 * S,
        rPipe: 0.0028 * S
    });

    const matSilk = makeMat('mat_tie_silk', 'cloth_accent', {
        color: pal.silk, roughness: 0.54, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_tie_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.64, metalness: 0.06, microKind: 'cloth_fold'
    });
    const matLining = makeMat('mat_tie_lining', 'primary_surface', {
        color: pal.lining, roughness: 0.80, metalness: 0.02, microKind: 'cloth'
    });
    const matMetal = makeMat('mat_tie_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGem = makeMat('mat_tie_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.12, metalness: 0.14,
        emissive: pal.gem, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.gem, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matTailorDecal = makeCanvasDecal('mat_tie_tailor_label', (ctx, w, h) => {
        ctx.fillStyle = pal.lining;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(w * 0.06, h * 0.10, w * 0.88, h * 0.80);
        ctx.fillStyle = pal.trim;
        ctx.font = `bold ${Math.round(h * 0.34)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SILK 100%', w * 0.5, h * 0.52, w * 0.78);
    }, { width: 256, height: 128, roughness: 0.74, metalness: 0.02, transparent: false });

    const matClipDecal = makeCanvasDecal('mat_tie_clip_emblem', (ctx, w, h) => {
        ctx.fillStyle = pal.silk;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.08;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.72, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.78);
        ctx.lineTo(w * 0.28, h * 0.5);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_regimental;
        if (matByName.mat_tie_silk) matByName.mat_tie_silk.color.set(p.silk);
        if (matByName.mat_tie_trim) matByName.mat_tie_trim.color.set(p.trim);
        if (matByName.mat_tie_lining) matByName.mat_tie_lining.color.set(p.lining);
        if (matByName.mat_tie_metal) matByName.mat_tie_metal.color.set(p.metal);
        if (matByName.mat_tie_gem) {
            matByName.mat_tie_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_tie_gem, p.gem, 0.18);
            setNightEmissive(matByName.mat_tie_gem, p.gem, 1.35);
        }
    });

    const makePillProfile = (pts = 12) => {
        const out = [];
        for (let i = 0; i < pts; i++) {
            const a = (i / pts) * Math.PI * 2;
            const c = Math.cos(a);
            const s = Math.sin(a);
            const u = Math.sign(c) * Math.pow(Math.abs(c), 0.72) * 0.5;
            const v = Math.sign(s) * Math.pow(Math.abs(s), 0.85) * 0.5;
            out.push([u, v]);
        }
        return out;
    };
    const sBladeProfile = makePillProfile(12);
    const sKnotProfile = makePillProfile(12);

    // 1. Collar Neckband Assembly (wraps neck around Y=0, rear -Z, front +Z into knot)
    const buildCollarArc = (rScale, yShift) => {
        const pts = [];
        const steps = 18;
        const startDeg = 10;
        const endDeg = 350;
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const deg = startDeg + (endDeg - startDeg) * u;
            const rad = (deg * Math.PI) / 180;
            const frontDip = Math.cos(rad);
            const x = Math.sin(rad) * L.neckRx * rScale;
            const z = Math.cos(rad) * L.neckRz * rScale;
            const y = (0.012 - frontDip * 0.022) * S + yShift;
            pts.push([x, y, z]);
        }
        return pts;
    };

    const collarPts = buildCollarArc(1.0, 0);
    const collarInnerPts = buildCollarArc(0.91, 0);
    const collarTopPts = buildCollarArc(1.03, L.bandH * 0.44);
    const collarBotPts = buildCollarArc(1.03, -L.bandH * 0.44);

    animGroup.add(markNamedPart(makeMesh('neckband_main', makeTaperedTube(collarPts, L.rCollarTube, 22, 8, {
        profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0]
    }), matSilk)));
    animGroup.add(makeMesh('neckband_lining', makeTaperedTube(collarInnerPts, L.rCollarTube * 0.86, 20, 8, {
        profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0]
    }), matLining));
    animGroup.add(makeMesh('neckband_pipe_top', makeTaperedTube(collarTopPts, L.rPipe, 20, 6), matTrim));
    animGroup.add(makeMesh('neckband_pipe_bot', makeTaperedTube(collarBotPts, L.rPipe, 20, 6), matTrim));

    // Rear Adjustable Clasp & Keeper (back_34 / top_down detail)
    const rearZ = -L.neckRz;
    const rearY = 0.034 * S;
    const rearBuckle = markNamedPart(makeMesh('rear_buckle_frame', makeRoundedBox(0.026 * S, 0.032 * S, 0.012 * S, 0.003 * S, 2, 2.4), matMetal));
    rearBuckle.position.set(0, rearY, rearZ - 0.004 * S);
    const rearBar = makeMesh('rear_buckle_bar', makeRoundedBox(0.006 * S, 0.030 * S, 0.014 * S, 0.002 * S, 2, 2.4), matMetal);
    rearBar.position.set(0, rearY, rearZ - 0.006 * S);
    const rearKeeper = makeMesh('rear_keeper_loop', makeRoundedBox(0.012 * S, 0.031 * S, 0.014 * S, 0.003 * S, 2, 2.4), matTrim);
    rearKeeper.position.set(0.024 * S, rearY - 0.001 * S, rearZ + 0.002 * S);
    rearKeeper.rotation.y = -0.32;
    const rearTailTab = makeMesh('rear_tail_tab', makeRoundedBox(0.020 * S, 0.022 * S, 0.008 * S, 0.003 * S, 2, 2.4), matLining);
    rearTailTab.position.set(0.038 * S, rearY - 0.003 * S, rearZ + 0.007 * S);
    rearTailTab.rotation.y = -0.48;
    animGroup.add(rearBuckle, rearBar, rearKeeper, rearTailTab);

    // 2. Windsor Knot & Collar Pin Assembly
    const knotPath = [
        [0, L.knotY + L.knotH * 0.50, L.knotZ - 0.003 * S],
        [0, L.knotY + L.knotH * 0.14, L.knotZ + 0.005 * S],
        [0, L.knotY - L.knotH * 0.24, L.knotZ + 0.004 * S],
        [0, L.knotY - L.knotH * 0.50, L.knotZ - 0.001 * S]
    ];
    const knotStations = [
        { t: 0.00, profile: sKnotProfile, scaleX: L.knotTopW * 0.92, scaleY: L.knotD * 0.84 },
        { t: 0.28, profile: sKnotProfile, scaleX: L.knotTopW, scaleY: L.knotD },
        { t: 0.72, profile: sKnotProfile, scaleX: L.knotBotW * 1.15, scaleY: L.knotD * 0.92 },
        { t: 1.00, profile: sKnotProfile, scaleX: L.knotBotW, scaleY: L.knotD * 0.78 }
    ];
    animGroup.add(markNamedPart(makeMesh('knot_core', makeLoftSurface(knotPath, knotStations, {
        tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }), matSilk)));

    const wrapPts = [
        [-L.knotTopW * 0.44, L.knotY + L.knotH * 0.24, L.knotZ + L.knotD * 0.34],
        [0, L.knotY + L.knotH * 0.04, L.knotZ + L.knotD * 0.54],
        [L.knotBotW * 0.46, L.knotY - L.knotH * 0.26, L.knotZ + L.knotD * 0.36]
    ];
    animGroup.add(makeMesh('knot_wrap_ridge', makeTaperedTube(wrapPts, [0.005 * S, 0.006 * S, 0.005 * S], 10, 6, {
        profile: 'd_trim', aspect: 0.65, normalHint: [0, 0, 1]
    }), matTrim));

    const knotBackCinch = makeMesh('knot_back_cinch', makeRoundedBox(L.knotBotW * 1.08, L.knotH * 0.62, 0.012 * S, 0.004 * S, 2, 2.4), matLining);
    knotBackCinch.position.set(0, L.knotY - 0.004 * S, L.knotZ - L.knotD * 0.44);
    animGroup.add(knotBackCinch);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const tuckPts = [
            [sgn * L.neckRx * 0.42, -0.005 * S, L.neckRz * 0.88],
            [sgn * L.knotTopW * 0.38, L.knotY + L.knotH * 0.22, L.knotZ - 0.002 * S]
        ];
        animGroup.add(makeMesh(`collar_tuck_${tag}`, makeTaperedTube(tuckPts, [0.011 * S, 0.009 * S], 8, 6, {
            profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0]
        }), matSilk));

        const dimplePts = [
            [sgn * L.knotBotW * 0.22, L.knotY - L.knotH * 0.34, L.knotZ + 0.006 * S],
            [sgn * L.bladeTopW * 0.36, L.knotY - L.knotH * 0.86, L.knotZ + 0.009 * S]
        ];
        animGroup.add(makeMesh(`knot_dimple_${tag}`, makeTaperedTube(dimplePts, [0.0065 * S, 0.005 * S], 8, 6), matSilk));
    }

    // Brass Collar Pin passing horizontally behind the Windsor knot
    const pinHalfW = L.knotTopW * 0.82;
    const pinY = L.knotY + 0.002 * S;
    const pinZ = L.knotZ - 0.004 * S;
    animGroup.add(markNamedPart(makeMesh('collar_pin_bar', makeTaperedTube(
        [[-pinHalfW, pinY, pinZ], [pinHalfW, pinY, pinZ]], L.rPinBar, 8, 8
    ), matMetal)));
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const ball = makeMesh(`collar_pin_cap_${tag}`, new THREE.SphereGeometry(L.rPinBall, 10, 8), matMetal);
        ball.position.set(sgn * (pinHalfW + L.rPinBall * 0.4), pinY, pinZ);
        animGroup.add(ball);
    }

    // 3. Articulated Hybrid-Skinned Front Blade Chain (Zeroed Rest Pose + foldAmount preview sink)
    const tiePivot = markNamedPart(makeBonePivot('tie_pivot', animGroup, [0, L.bladeTopY, L.bladeTopZ], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 48], z: [-22, 22] }
    }));
    const swayPitch = -foldAmount * 0.32;
    const swayRoll = foldAmount * 0.16;
    const tieOffset = makeBoneOffset(tiePivot, 'tie_sway_offset', [swayPitch, 0, swayRoll], [0, 0, 0], { isPreview: true });

    const bladePath = [];
    const bladeSamples = 7;
    for (let i = 0; i <= bladeSamples; i++) {
        const t = i / bladeSamples;
        const y = -t * L.bladeLen;
        const z = Math.sin(t * Math.PI * 0.72) * 0.018 * S;
        bladePath.push([0, y, z]);
    }
    const bladeStations = [
        { t: 0.00, profile: sBladeProfile, scaleX: L.bladeTopW, scaleY: L.bladeThick * 0.95 },
        { t: 0.14, profile: sBladeProfile, scaleX: L.bladeTopW * 1.24, scaleY: L.bladeThick },
        { t: 0.50, profile: sBladeProfile, scaleX: L.bladeTopW * 0.45 + L.bladeMaxW * 0.55, scaleY: L.bladeThick },
        { t: 0.84, profile: sBladeProfile, scaleX: L.bladeMaxW, scaleY: L.bladeThick * 0.96 },
        { t: 0.95, profile: sBladeProfile, scaleX: L.bladeMaxW * 0.32, scaleY: L.bladeThick * 0.80 },
        { t: 1.00, profile: sBladeProfile, scaleX: 0.004 * S, scaleY: 0.004 * S }
    ];
    const bladeGeo = makeLoftSurface(bladePath, bladeStations, {
        tubularSeg: 18, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const tieRig = bindAutoSkinByAxis('tie_front_blade', bladeGeo, matSilk, {
        boneCount: 3, bonePrefix: 'tie', axis: 'y', invert: true, pinRoot: true, parent: tieOffset
    });
    markNamedPart(tieRig.mesh);

    for (let i = 0; i < tieRig.bones.length; i++) {
        registerJoint(tieRig.bones[i], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-10, 26], z: [-16, 16] }
        });
    }

    // Diagonal Regimental Silk Accent Bands (mounted cleanly per bone segment with >= 0.006*S proud relief)
    const midBone = tieRig.bones[1] || tieOffset;
    const lowBone = tieRig.bones[2] || midBone;
    const bladeZMid = Math.sin(0.42 * Math.PI * 0.72) * 0.018 * S;
    const bladeZLow = Math.sin(0.72 * Math.PI * 0.72) * 0.018 * S;

    const stripeMidW = (L.bladeTopW * 0.55 + L.bladeMaxW * 0.45) * 0.46;
    const stripeMidPts = [
        [-stripeMidW, 0.022 * S, bladeZMid + L.bladeThick * 0.46],
        [stripeMidW, -0.018 * S, bladeZMid + L.bladeThick * 0.46]
    ];
    midBone.add(makeMesh('tie_stripe_mid', makeTaperedTube(stripeMidPts, 0.0045 * S, 8, 6, {
        profile: 'd_trim', aspect: 0.55, normalHint: [0, 0, 1]
    }), matTrim));

    const stripeLowW = (L.bladeTopW * 0.20 + L.bladeMaxW * 0.80) * 0.46;
    const stripeLowPts = [
        [-stripeLowW, 0.028 * S, bladeZLow + L.bladeThick * 0.46],
        [stripeLowW, -0.022 * S, bladeZLow + L.bladeThick * 0.46]
    ];
    lowBone.add(makeMesh('tie_stripe_low', makeTaperedTube(stripeLowPts, 0.0048 * S, 8, 6, {
        profile: 'd_trim', aspect: 0.55, normalHint: [0, 0, 1]
    }), matTrim));

    // Rear Narrow Tail, Keeper Loop & Woven Tailor Label (back_34 craftsmanship)
    const tailPath = [
        [0, 0, -L.bladeThick * 0.85],
        [0.004 * S, -L.tailLen * 0.50, -L.bladeThick * 0.55 + 0.006 * S],
        [0.007 * S, -L.tailLen * 0.86, -L.bladeThick * 0.45 + 0.008 * S],
        [0.008 * S, -L.tailLen, -L.bladeThick * 0.45 + 0.008 * S]
    ];
    const tailStations = [
        { t: 0.00, profile: sBladeProfile, scaleX: L.tailW * 0.72, scaleY: L.bladeThick * 0.65 },
        { t: 0.84, profile: sBladeProfile, scaleX: L.tailW, scaleY: L.bladeThick * 0.65 },
        { t: 1.00, profile: sBladeProfile, scaleX: 0.003 * S, scaleY: 0.003 * S }
    ];
    tieRig.bones[0].add(markNamedPart(makeMesh('tie_rear_tail', makeLoftSurface(tailPath, tailStations, {
        tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }), matLining)));

    const keeperW = (L.bladeTopW * 0.50 + L.bladeMaxW * 0.50) * 0.86;
    const keeperBand = markNamedPart(makeMesh('tie_keeper_band', makeRoundedBox(keeperW, 0.020 * S, 0.007 * S, 0.002 * S, 2, 2.4), matSilk));
    keeperBand.position.set(0, -0.025 * S, bladeZMid - L.bladeThick * 0.92);
    midBone.add(keeperBand);

    const tailorTag = makeMesh('tie_tailor_tag', makeRoundedBox(0.036 * S, 0.016 * S, 0.004 * S, 0.0015 * S, 2, 2.4), matLining);
    tailorTag.position.set(0, -0.025 * S, bladeZMid - L.bladeThick * 0.92 - 0.0045 * S);
    midBone.add(tailorTag);
    mountSurfaceDecal('tie_tailor_decal', tailorTag, matTailorDecal, [0.032 * S, 0.013 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: midBone
    });

    // Pointed Tip Chevron Piping on tipBone
    const tipHost = tieRig.tipBone || lowBone;
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const tipPts = [
            [0, 0.004 * S, 0.003 * S],
            [sgn * L.bladeMaxW * 0.42, 0.056 * S, 0.004 * S]
        ];
        tipHost.add(makeMesh(`tie_tip_piping_${tag}`, makeTaperedTube(tipPts, L.rPipe * 0.9, 8, 6), matTrim));
    }

    // 4. Optional Sculpted Tie Bar / Tie Clip Assembly (Structure Knob: hasTieClip)
    if (hasTieClip) {
        const clipY = -0.048 * S;
        const clipBladeW = L.bladeTopW * 0.48 + L.bladeMaxW * 0.52;
        const clipLen = clipBladeW * 0.94;
        const clipFrontZ = bladeZMid + L.bladeThick * 0.55 + 0.005 * S;
        const clipRearZ = bladeZMid - L.bladeThick * 0.55 - 0.004 * S;

        const clipBar = markNamedPart(makeMesh('tie_clip_bar', makeRoundedBox(clipLen, 0.012 * S, 0.006 * S, 0.0022 * S, 2, 2.5), matMetal));
        clipBar.position.set(clipBladeW * 0.06, clipY, clipFrontZ);
        const clipInlay = makeMesh('tie_clip_inlay_strip', makeRoundedBox(clipLen * 0.68, 0.005 * S, 0.004 * S, 0.0012 * S, 2, 2.4), matTrim);
        clipInlay.position.set(clipBladeW * 0.03, clipY, clipFrontZ + 0.0032 * S);
        const clipEndCap = makeMesh('tie_clip_end_cap', makeRoundedBox(0.010 * S, 0.014 * S, 0.008 * S, 0.0025 * S, 2, 2.5), matMetal);
        clipEndCap.position.set(clipBladeW * 0.06 - clipLen * 0.48, clipY, clipFrontZ + 0.001 * S);
        const clipHinge = makeMesh('tie_clip_hinge_block', makeRoundedBox(0.010 * S, 0.014 * S, (clipFrontZ - clipRearZ) + 0.008 * S, 0.003 * S, 2, 2.4), matMetal);
        clipHinge.position.set(clipBladeW * 0.06 + clipLen * 0.48, clipY, (clipFrontZ + clipRearZ) * 0.5);
        const clipRearJaw = makeMesh('tie_clip_rear_jaw', makeRoundedBox(clipLen * 0.86, 0.010 * S, 0.005 * S, 0.002 * S, 2, 2.4), matMetal);
        clipRearJaw.position.set(clipBladeW * 0.09, clipY, clipRearZ);

        const medallionGeo = makeLatheProfile([
            [0, -0.003 * S], [0.0095 * S, -0.003 * S], [0.0105 * S, 0], [0.0095 * S, 0.003 * S], [0, 0.003 * S]
        ], 14);
        const clipMedallion = makeMesh('tie_clip_medallion', medallionGeo, matMetal);
        clipMedallion.rotation.x = Math.PI * 0.5;
        clipMedallion.position.set(clipBladeW * 0.06 + clipLen * 0.24, clipY, clipFrontZ + 0.004 * S);

        const clipGem = markNamedPart(makeMesh('tie_clip_gem', makeFaceted(new THREE.OctahedronGeometry(0.0052 * S, 0)), matGem, false));
        clipGem.position.set(clipBladeW * 0.06 - clipLen * 0.48, clipY, clipFrontZ + 0.0065 * S);

        midBone.add(clipBar, clipInlay, clipEndCap, clipHinge, clipRearJaw, clipMedallion, clipGem);
        mountSurfaceDecal('tie_clip_decal', clipMedallion, matClipDecal, [0.016 * S, 0.016 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: midBone
        });
    }

    // 5. Hardware Interface: Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addCollider({
        name: 'col_neck_collar', type: 'box', parentNode: animGroup,
        center: [0, 0.002 * S, 0.008 * S],
        halfExtents: [L.neckRx * 1.08, 0.045 * S, L.neckRz * 1.18],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_tie_blade', type: 'box', parentNode: midBone,
        center: [0, -0.04 * S, bladeZMid],
        halfExtents: [L.bladeMaxW * 0.55, L.bladeLen * 0.48, 0.025 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}
// Asset: red_white_striped_cane | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Festive red-and-white spiral striped peppermint cane with brass ferrules, ergonomic leather grip, optional satin bow & skinned ribbons, and glowing crystal bezel.

export const meta = {
    id: 'red_white_striped_cane',
    name: 'Red White Striped Cane',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['cane', 'candy_cane', 'holiday', 'striped', 'festive', 'staff', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_peppermint', options: ['classic_peppermint', 'winter_mint', 'royal_berry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        caneLength: { type: 'number', group: 'proportion', default: 1.15, min: 0.90, max: 1.40, step: 0.10 },
        crookRadius: { type: 'number', group: 'proportion', default: 0.15, min: 0.11, max: 0.19, step: 0.02 },
        hasRibbonBow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Peppermint Cane', values: { colorway: 'classic_peppermint', accentColor: '', caneLength: 1.15, crookRadius: 0.15, hasRibbonBow: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Candy Cane', values: { colorway: 'classic_peppermint', accentColor: '', caneLength: 0.90, crookRadius: 0.11, hasRibbonBow: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Festive Staff', values: { colorway: 'royal_berry', accentColor: '', caneLength: 1.40, crookRadius: 0.19, hasRibbonBow: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Frostlight Night Cane', values: { colorway: 'winter_mint', accentColor: '#00E5FF', caneLength: 1.20, crookRadius: 0.15, hasRibbonBow: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide-Hook Walking Cane', values: { colorway: 'royal_berry', accentColor: '#FF9E2C', caneLength: 1.05, crookRadius: 0.19, hasRibbonBow: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['holiday_gift_box', 'gingerbread_shield', 'festive_lantern_staff', 'winter_elf_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeTaperedTube, makeLatheProfile,
        makeBeveledExtrude, makeRoundedBox, makeSmoothBlob, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_peppermint', 'winter_mint', 'royal_berry'], 'classic_peppermint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const caneLength = clamp(options.caneLength, 0.90, 1.40, 1.15);
    const crookRadius = clamp(options.crookRadius, 0.11, 0.19, 0.15);
    const hasRibbonBow = options.hasRibbonBow !== undefined ? Boolean(options.hasRibbonBow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, caneLength, crookRadius, hasRibbonBow, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        classic_peppermint: {
            white: '#FFF8F0', red: '#D62839', pin: '#A81C2B', brass: '#D4A24C',
            grip: '#5A3A22', rubber: '#2E333B', bow: '#C93B4B', holly: '#2E8B57', glow: '#FF9E2C'
        },
        winter_mint: {
            white: '#EEF5FB', red: '#C93B4B', pin: '#3B8C5A', brass: '#B8C4D0',
            grip: '#3A414A', rubber: '#262B33', bow: '#2F6FD6', holly: '#2E6F40', glow: '#00E5FF'
        },
        royal_berry: {
            white: '#FFF6E5', red: '#B81D3A', pin: '#D4A24C', brass: '#E0B45A',
            grip: '#4A2B36', rubber: '#2A252E', bow: '#8E1D3B', holly: '#356E4B', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_peppermint;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalLen = caneLength * S;
    const rCrook = crookRadius * S;
    const yBot = -totalLen * 0.36;
    const yCurveStart = totalLen * 0.64 - rCrook;

    const L = strictLayout({
        S,
        totalLen,
        rCrook,
        yBot,
        yCurveStart,
        collarY: yCurveStart - 0.062 * S,
        rShaft: 0.028 * S,
        rShaftTip: 0.022 * S,
        rStripe: 0.0112 * S,
        rPin: 0.0052 * S,
        gripLen: 0.22 * S,
        rGrip: 0.032 * S,
        rCollar: 0.044 * S,
        rMedallion: 0.034 * S,
        rRivet: 0.0065 * S,
        rGem: 0.024 * S,
        rBerry: 0.011 * S,
        crookEndAngle: -0.10 * Math.PI,
        hasRibbonBow: hasRibbonBow ? 1 : 0
    });

    const matWhite = makeMat('mat_cane_white', 'primary_surface', {
        color: pal.white, roughness: 0.16, metalness: 0.04,
        clearcoat: 0.72, clearcoatRoughness: 0.12, aoMode: 'warm'
    });
    const matRed = makeMat('mat_cane_red', 'primary_surface', {
        color: pal.red, roughness: 0.15, metalness: 0.04,
        clearcoat: 0.76, clearcoatRoughness: 0.10, aoMode: 'warm'
    });
    const matPin = makeMat('mat_cane_pinstripe', 'secondary_trim', {
        color: pal.pin, roughness: 0.18, metalness: 0.05,
        clearcoat: 0.68, clearcoatRoughness: 0.14, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_cane_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_cane_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matRubber = makeMat('mat_cane_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBow = makeMat('mat_cane_bow', 'cloth_accent', {
        color: pal.bow, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHolly = makeMat('mat_cane_holly', 'organic_skin', {
        color: pal.holly, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matGem = makeMat('mat_cane_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_peppermint;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cane_white) matByName.mat_cane_white.color.set(p.white);
        if (matByName.mat_cane_red) matByName.mat_cane_red.color.set(p.red);
        if (matByName.mat_cane_pinstripe) matByName.mat_cane_pinstripe.color.set(p.pin);
        if (matByName.mat_cane_brass) matByName.mat_cane_brass.color.set(p.brass);
        if (matByName.mat_cane_grip) matByName.mat_cane_grip.color.set(p.grip);
        if (matByName.mat_cane_bow) matByName.mat_cane_bow.color.set(p.bow);
        if (matByName.mat_cane_holly) matByName.mat_cane_holly.color.set(p.holly);
        if (matByName.mat_cane_gem) {
            matByName.mat_cane_gem.color.set(g);
            setDayEmissive(matByName.mat_cane_gem, g, 0.30);
            setNightEmissive(matByName.mat_cane_gem, g, 1.45);
        }
    });

    const straightLen = L.yCurveStart - L.yBot;
    const arcSpan = Math.PI - L.crookEndAngle;
    const arcLen = arcSpan * L.rCrook;
    const curveTotalLen = straightLen + arcLen;

    const evalCaneFrame = (u) => {
        const s = u * curveTotalLen;
        let y = 0;
        let z = 0;
        let ty = 1;
        let tz = 0;
        if (s <= straightLen) {
            y = L.yBot + s;
            z = 0;
            ty = 1;
            tz = 0;
        } else {
            const ang = Math.PI - (s - straightLen) / L.rCrook;
            y = L.yCurveStart + L.rCrook * Math.sin(ang);
            z = L.rCrook + L.rCrook * Math.cos(ang);
            ty = -Math.cos(ang);
            tz = Math.sin(ang);
        }
        const tipTaper = u < 0.14 ? (0.82 + 0.18 * (u / 0.14)) : (u > 0.88 ? (1.0 + 0.08 * ((u - 0.88) / 0.12)) : 1.0);
        const radius = L.rShaft * tipTaper;
        return {
            pos: [0, y, z],
            normal: [0, -tz, ty],
            binormal: [1, 0, 0],
            radius
        };
    };

    const bodyPts = [];
    const bodyRadii = [];
    const bodySamples = 44;
    for (let i = 0; i <= bodySamples; i++) {
        const f = evalCaneFrame(i / bodySamples);
        bodyPts.push(f.pos);
        bodyRadii.push(f.radius);
    }
    const caneBodyGeo = makeTaperedTube(bodyPts, bodyRadii, 44, 14, { profile: 'round', capEnds: true });
    const caneBody = markNamedPart(makeMesh('cane_white_body', caneBodyGeo, matWhite));
    animGroup.add(caneBody);
    caneBodyGeo.dispose();

    const endFrame = evalCaneFrame(1.0);
    const tipDomeGeo = makeSmoothBlob(endFrame.radius * 1.05, { wSeg: 12, hSeg: 10, amp: 0.02, freq: 2.0, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.0, seed: 17 });
    const tipDome = markNamedPart(makeMesh('cane_crook_tip_cap', tipDomeGeo, matWhite));
    tipDome.position.set(endFrame.pos[0], endFrame.pos[1], endFrame.pos[2]);
    animGroup.add(tipDome);
    tipDomeGeo.dispose();

    const spiralTurns = Math.max(4.5, curveTotalLen / (0.24 * S));
    const stripeConfigs = [
        { name: 'cane_stripe_red_a', phase: 0, rTube: L.rStripe, mat: matRed },
        { name: 'cane_stripe_red_b', phase: Math.PI, rTube: L.rStripe, mat: matRed },
        { name: 'cane_pinstripe_a', phase: Math.PI * 0.5, rTube: L.rPin, mat: matPin },
        { name: 'cane_pinstripe_b', phase: Math.PI * 1.5, rTube: L.rPin, mat: matPin }
    ];
    const stripeSamples = 56;
    for (const cfg of stripeConfigs) {
        const pts = [];
        const rads = [];
        for (let i = 0; i <= stripeSamples; i++) {
            const u = 0.05 + 0.93 * (i / stripeSamples);
            const f = evalCaneFrame(u);
            const theta = u * spiralTurns * Math.PI * 2 + cfg.phase;
            const c = Math.cos(theta);
            const sn = Math.sin(theta);
            const rOff = f.radius - cfg.rTube * 0.38;
            pts.push([
                f.pos[0] + (c * f.binormal[0] + sn * f.normal[0]) * rOff,
                f.pos[1] + (c * f.binormal[1] + sn * f.normal[1]) * rOff,
                f.pos[2] + (c * f.binormal[2] + sn * f.normal[2]) * rOff
            ]);
            const endFade = (i === 0 || i === stripeSamples) ? 0.55 : 1.0;
            rads.push(cfg.rTube * endFade);
        }
        const sGeo = makeTaperedTube(pts, rads, 44, 8, { profile: 'round', capEnds: true });
        animGroup.add(markNamedPart(makeMesh(cfg.name, sGeo, cfg.mat)));
        sGeo.dispose();
    }

    const footFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaftTip * 1.15, 0], [L.rShaftTip * 1.24, 0.018 * S],
        [L.rShaftTip * 1.18, 0.055 * S], [L.rShaft * 1.16, 0.082 * S],
        [L.rShaft * 1.04, 0.095 * S], [0, 0.095 * S]
    ], 16));
    const footFerrule = markNamedPart(makeMesh('cane_bottom_ferrule', footFerruleGeo, matBrass));
    footFerrule.position.set(0, L.yBot - 0.016 * S, 0);
    animGroup.add(footFerrule);
    footFerruleGeo.dispose();

    const footPadGeo = makeLatheProfile([
        [0, 0], [L.rShaftTip * 1.18, 0], [L.rShaftTip * 1.26, 0.010 * S],
        [L.rShaftTip * 1.12, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const footPad = markNamedPart(makeMesh('cane_rubber_tip', footPadGeo, matRubber));
    footPad.position.set(0, L.yBot - 0.040 * S, 0);
    animGroup.add(footPad);
    footPadGeo.dispose();

    const gripHalf = L.gripLen * 0.5;
    const gripGeo = makeLatheProfile([
        [0, -gripHalf], [L.rGrip * 0.94, -gripHalf], [L.rGrip * 1.02, -gripHalf * 0.55],
        [L.rGrip * 1.06, 0], [L.rGrip * 1.02, gripHalf * 0.55],
        [L.rGrip * 0.94, gripHalf], [0, gripHalf]
    ], 16);
    const gripMesh = markNamedPart(makeMesh('cane_grip_sleeve', gripGeo, matGrip));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(
        (y) => L.rGrip * (1.05 - 0.09 * Math.pow(y / gripHalf, 2)),
        -gripHalf * 0.86,
        gripHalf * 0.86,
        { turns: 4.5, samples: 40, thickness: 0.0045 * S, width: 0.022 * S, embed: 0.0015 * S, profile: 'strap' }
    );
    animGroup.add(markNamedPart(makeMesh('cane_grip_wrap', gripWrapGeo, matGrip)));
    gripWrapGeo.dispose();

    const gripRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rGrip * 1.12, -0.016 * S], [L.rGrip * 1.24, -0.006 * S],
        [L.rGrip * 1.24, 0.006 * S], [L.rGrip * 1.12, 0.016 * S], [0, 0.016 * S]
    ], 16));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const [idx, sy] of [-1, 1].entries()) {
        const ringY = sy * (gripHalf + 0.012 * S);
        const gRing = markNamedPart(makeMesh(`cane_grip_ring_${idx === 0 ? 'bot' : 'top'}`, gripRingGeo, matBrass));
        gRing.position.set(0, ringY, 0);
        animGroup.add(gRing);
        for (let k = 0; k < 4; k++) {
            const a = k * Math.PI * 0.5 + Math.PI * 0.25;
            const riv = makeMesh(`grip_rivet_${idx}_${k}`, rivetGeo, matBrass);
            riv.position.set(Math.cos(a) * L.rGrip * 1.22, ringY, Math.sin(a) * L.rGrip * 1.22);
            animGroup.add(riv);
        }
    }
    gripRingGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.036 * S], [L.rShaft * 1.16, -0.036 * S], [L.rCollar * 1.04, -0.020 * S],
        [L.rCollar * 1.12, 0], [L.rCollar * 1.04, 0.020 * S],
        [L.rShaft * 1.16, 0.036 * S], [0, 0.036 * S]
    ], 18));
    const upperCollar = markNamedPart(makeMesh('cane_festive_collar', collarGeo, matBrass));
    upperCollar.position.set(0, L.collarY, 0);
    animGroup.add(upperCollar);
    collarGeo.dispose();

    const medBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [L.rMedallion * 0.94, -0.014 * S], [L.rMedallion, -0.004 * S],
        [L.rMedallion, 0.010 * S], [L.rMedallion * 0.88, 0.014 * S], [0, 0.014 * S]
    ], 18));
    const swirlMat = makeCanvasDecal('mat_peppermint_crest', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.48;
        ctx2d.fillStyle = pal.white;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.red;
        for (let i = 0; i < 6; i++) {
            const a0 = (i * Math.PI) / 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.quadraticCurveTo(
                cx + Math.cos(a0 + 0.35) * r * 0.65,
                cy + Math.sin(a0 + 0.35) * r * 0.65,
                cx + Math.cos(a0 + 0.18) * r,
                cy + Math.sin(a0 + 0.18) * r
            );
            ctx2d.arc(cx, cy, r, a0 + 0.18, a0 + 0.54);
            ctx2d.quadraticCurveTo(
                cx + Math.cos(a0 + 0.65) * r * 0.55,
                cy + Math.sin(a0 + 0.65) * r * 0.55,
                cx, cy
            );
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.20, metalness: 0.08, clipCircle: true });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const boss = markNamedPart(makeMesh(`collar_medallion_${tag}`, medBossGeo, matBrass));
        boss.position.set(sx * (L.rCollar * 0.94), L.collarY, 0);
        boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(boss);
        mountSurfaceDecal(`peppermint_decal_${tag}`, boss, swirlMat, [L.rMedallion * 1.62, L.rMedallion * 1.62], {
            face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    medBossGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.032 * S, 0.012 * S, 2, 2.5));
    const coreBezel = markNamedPart(makeMesh('collar_core_bezel', bezelGeo, matBrass));
    coreBezel.position.set(0, L.collarY, L.rCollar * 0.92);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const backStudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.022 * S, 0.010 * S, 2, 2.4));
    const backStud = markNamedPart(makeMesh('collar_back_crest', backStudGeo, matBrass));
    backStud.position.set(0, L.collarY, -L.rCollar * 0.96);
    animGroup.add(backStud);
    backStudGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.collarY, L.rCollar * 1.18], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('cane_sugar_crystal', gemGeo, matGem, false));
    gemGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rGem * 1.18, 0.0045 * S, 6, 14);
    const coreRing = makeMesh('cane_core_ring', coreRingGeo, matBrass);
    coreRing.position.set(0, L.collarY, L.rCollar * 1.12);
    animGroup.add(coreRing);
    coreRingGeo.dispose();

    if (hasRibbonBow) {
        const bowY = L.collarY - 0.044 * S;
        const bowZ = L.rShaft * 1.18;

        const knotGeo = makeRoundedBox(0.038 * S, 0.034 * S, 0.030 * S, 0.012 * S, 2, 2.35);
        const bowKnot = markNamedPart(makeMesh('bow_center_knot', knotGeo, matBow));
        bowKnot.position.set(0, bowY, bowZ);
        animGroup.add(bowKnot);
        knotGeo.dispose();

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const loopPts = [
                [sx * 0.008 * S, bowY, bowZ],
                [sx * 0.056 * S, bowY + 0.034 * S, bowZ + 0.018 * S],
                [sx * 0.095 * S, bowY + 0.008 * S, bowZ + 0.012 * S],
                [sx * 0.060 * S, bowY - 0.026 * S, bowZ + 0.016 * S],
                [sx * 0.008 * S, bowY - 0.004 * S, bowZ]
            ];
            const loopGeo = makeTaperedTube(loopPts, [0.012 * S, 0.020 * S, 0.024 * S, 0.018 * S, 0.012 * S], 18, 8, {
                profile: 'ribbon', aspect: 0.34, normalHint: [0, 0, 1], capEnds: true
            });
            animGroup.add(markNamedPart(makeMesh(`bow_loop_${tag}`, loopGeo, matBow)));
            loopGeo.dispose();
        }

        const leafGeo = makeBeveledExtrude([
            [0, 0], [0.024 * S, 0.016 * S], [0.018 * S, 0.032 * S],
            [0.032 * S, 0.052 * S], [0, 0.082 * S],
            [-0.032 * S, 0.052 * S], [-0.018 * S, 0.032 * S], [-0.024 * S, 0.016 * S]
        ], 0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 });
        const leafConfigs = [
            { name: 'holly_leaf_upper', rot: [0.18, 0.24, -0.58], off: [0.024 * S, 0.014 * S, 0.006 * S] },
            { name: 'holly_leaf_side', rot: [0.22, 0.36, -1.18], off: [0.026 * S, -0.006 * S, 0.004 * S] }
        ];
        for (const lc of leafConfigs) {
            const leaf = markNamedPart(makeMesh(lc.name, leafGeo, matHolly));
            leaf.position.set(lc.off[0], bowY + lc.off[1], bowZ + lc.off[2]);
            leaf.rotation.set(lc.rot[0] + (rand() - 0.5) * 0.06, lc.rot[1], lc.rot[2] + (rand() - 0.5) * 0.06);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        const berryGeo = makeSmoothBlob(L.rBerry, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, seed: 31 });
        const berryOffsets = [
            [0.018 * S, 0.012 * S, 0.016 * S],
            [0.032 * S, 0.002 * S, 0.014 * S],
            [0.022 * S, -0.008 * S, 0.018 * S]
        ];
        for (const [bi, bo] of berryOffsets.entries()) {
            const berry = makeMesh(`holly_berry_${bi + 1}`, berryGeo, matRed);
            berry.position.set(bo[0], bowY + bo[1], bowZ + bo[2]);
            animGroup.add(berry);
        }
        berryGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, bowY - 0.008 * S, bowZ + 0.004 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
        }));
        const tassel = makeSkinnedTube('bow_ribbon_tail', [
            [0, 0, 0],
            [-0.022 * S, -0.068 * S, 0.018 * S],
            [-0.042 * S, -0.145 * S, 0.028 * S]
        ], [0.014 * S, 0.024 * S, 0.012 * S], matBow, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24, normalHint: [0, 0, 1]
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const shortTailGeo = makeTaperedTube([
            [0.006 * S, bowY - 0.008 * S, bowZ + 0.004 * S],
            [0.034 * S, bowY - 0.056 * S, bowZ + 0.020 * S],
            [0.056 * S, bowY - 0.112 * S, bowZ + 0.024 * S]
        ], [0.013 * S, 0.021 * S, 0.010 * S], 14, 8, {
            profile: 'ribbon', aspect: 0.24, normalHint: [0, 0, 1], capEnds: true
        });
        animGroup.add(markNamedPart(makeMesh('bow_ribbon_tail_r', shortTailGeo, matBow)));
        shortTailGeo.dispose();
    }

    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.16 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.yCurveStart + L.rCrook + L.rShaft, L.rCrook], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_cane_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}
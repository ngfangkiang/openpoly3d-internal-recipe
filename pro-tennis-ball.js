// Asset: pro_tennis_ball | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized commercial championship tennis ball with 3D saddle-curve rubber seam, felt nap lips, court decals, optional trophy display stand, and kinetic spin-arc indicator.
// Rig: handheld_showcase (core_pivot + optional ring_1_pivot) | Alignment: bottom-center / auto-bottom.

export const meta = {
    id: 'pro_tennis_ball',
    name: 'Pro Championship Tennis Ball',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'sports_equipment'],
    sceneTags: ['tennis', 'ball', 'sports', 'product', 'showcase', 'ecommerce', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'optic_yellow', options: ['optic_yellow', 'clay_orange', 'classic_white', 'night_neon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ballRadius: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.02 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasSpinRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Championship Optic Yellow',
            values: { colorway: 'optic_yellow', accentColor: '', ballRadius: 0.36, hasDisplayStand: true, hasSpinRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Court Ready Ball Only',
            values: { colorway: 'classic_white', accentColor: '', ballRadius: 0.28, hasDisplayStand: false, hasSpinRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Slam Trophy Edition',
            values: { colorway: 'clay_orange', accentColor: '#FF9E2C', ballRadius: 0.44, hasDisplayStand: true, hasSpinRing: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Court Glow Edition',
            values: { colorway: 'night_neon', accentColor: '#00E5FF', ballRadius: 0.38, hasDisplayStand: true, hasSpinRing: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Minimal Pedestal Display',
            values: { colorway: 'optic_yellow', accentColor: '#3FB950', ballRadius: 0.34, hasDisplayStand: true, hasSpinRing: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['pro_tennis_racket', 'pressurized_ball_canister', 'court_umpire_chair', 'tennis_net_post_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeRecessedPanel,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['optic_yellow', 'clay_orange', 'classic_white', 'night_neon'], 'optic_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ballRadius = clamp(options.ballRadius, 0.28, 0.44, 0.36);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasSpinRing = options.hasSpinRing !== undefined ? Boolean(options.hasSpinRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ballRadius, hasDisplayStand, hasSpinRing, nightMode, scale: S });

    const PALETTES = {
        optic_yellow: { felt: '#D6EC38', seam: '#F7F8F2', groove: '#9AA836', plinth: '#232B35', metal: '#C4CED8', glow: '#3FB950', ink: '#1A242D' },
        clay_orange: { felt: '#E68A3E', seam: '#FFF6E5', groove: '#A65D24', plinth: '#2B231E', metal: '#D4A24C', glow: '#FF9E2C', ink: '#2B1B12' },
        classic_white: { felt: '#EEF2EC', seam: '#DCE2D8', groove: '#A4AEA0', plinth: '#263038', metal: '#B8C4D0', glow: '#2F6FD6', ink: '#1D2B3A' },
        night_neon: { felt: '#C8FF2E', seam: '#F4FAFF', groove: '#7DA61D', plinth: '#1A202C', metal: '#8DA0B8', glow: '#00E5FF', ink: '#101824' }
    };
    const pal = PALETTES[colorway] || PALETTES.optic_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const rBallVal = ballRadius * S;
    const plinthHVal = hasDisplayStand ? 0.14 * S : 0;
    const deckHVal = hasDisplayStand ? 0.036 * S : 0;
    const stemHVal = hasDisplayStand ? 0.16 * S : 0;
    const ringHVal = 0.072 * S;
    const ringBaseYVal = hasDisplayStand ? (plinthHVal + deckHVal + stemHVal - 0.022 * S) : 0;

    const L = strictLayout({
        S,
        rBall: rBallVal,
        plinthW: 0.72 * S,
        plinthH: plinthHVal,
        plinthD: 0.58 * S,
        deckH: deckHVal,
        stemH: stemHVal,
        rRing: Math.max(0.22 * S, rBallVal * 0.68),
        ringH: ringHVal,
        ringBaseY: ringBaseYVal,
        ballCenterY: ringBaseYVal + ringHVal * 0.44 + rBallVal,
        rSpinArc: rBallVal + 0.095 * S,
        hasDisplayStand: hasDisplayStand ? 1 : 0,
        hasSpinRing: hasSpinRing ? 1 : 0
    });

    const matFelt = makeMat('mat_tennis_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
    });
    const matSeam = makeMat('mat_tennis_seam', 'secondary_trim', {
        color: pal.seam, roughness: 0.54, metalness: 0.02, microKind: 'rubber', aoAxis: 'uniform'
    });
    const matGroove = makeMat('mat_seam_groove', 'secondary_trim', {
        color: pal.groove, roughness: 0.78, metalness: 0.02, microKind: 'rubber', aoAxis: 'uniform'
    });
    const matPlinth = makeMat('mat_plinth_matte', 'primary_surface', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_brushed_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPad = makeMat('mat_cradle_pad', 'cloth_accent', {
        color: '#2B3642', roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_glow_accent', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.optic_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tennis_felt) matByName.mat_tennis_felt.color.set(p.felt);
        if (matByName.mat_tennis_seam) matByName.mat_tennis_seam.color.set(p.seam);
        if (matByName.mat_seam_groove) matByName.mat_seam_groove.color.set(p.groove);
        if (matByName.mat_plinth_matte) matByName.mat_plinth_matte.color.set(p.plinth);
        if (matByName.mat_brushed_metal) matByName.mat_brushed_metal.color.set(p.metal);
        if (matByName.mat_glow_accent) {
            matByName.mat_glow_accent.color.set(g);
            setDayEmissive(matByName.mat_glow_accent, g, 0.28);
            setNightEmissive(matByName.mat_glow_accent, g, 1.45);
        }
    });

    const evalSeamPt = (t, r, latShift = 0) => {
        const lat = 0.72 * Math.cos(2 * t) + latShift;
        const cl = Math.cos(lat);
        return [r * cl * Math.cos(t), r * Math.sin(lat), r * cl * Math.sin(t)];
    };

    const sampleSeamLoop = (r, latShift = 0, count = 48) => {
        const pts = [];
        for (let i = 0; i < count; i++) {
            pts.push(evalSeamPt((i / count) * Math.PI * 2, r, latShift));
        }
        return pts;
    };

    // --- 1. Low-Profile Court Cradle Ring (Always Present for Stable Rest & Mesh Richness) ---
    const ringGeo = makeLatheProfile([
        [0, 0],
        [L.rRing * 0.90, 0],
        [L.rRing, 0.014 * S],
        [L.rRing, L.ringH - 0.012 * S],
        [L.rRing * 0.86, L.ringH],
        [L.rRing * 0.62, L.ringH * 0.52],
        [0, L.ringH * 0.46]
    ], 28);
    const courtRing = markNamedPart(makeMesh('court_cradle_ring', ringGeo, matPlinth));
    courtRing.position.set(0, L.ringBaseY, 0);
    animGroup.add(courtRing);

    const inlayGeo = makeLatheProfile([
        [0, 0],
        [L.rRing * 0.96, 0],
        [L.rRing * 1.015, 0.006 * S],
        [L.rRing * 1.015, 0.018 * S],
        [L.rRing * 0.94, 0.022 * S],
        [0, 0.022 * S]
    ], 28);
    const courtInlay = makeMesh('court_cradle_inlay', inlayGeo, matMetal);
    courtInlay.position.set(0, L.ringBaseY + L.ringH * 0.34, 0);
    animGroup.add(courtInlay);

    const padGeo = makeLatheProfile([
        [0, 0],
        [L.rRing * 0.56, 0],
        [L.rRing * 0.58, 0.016 * S],
        [0, 0.012 * S]
    ], 20);
    const courtPad = makeMesh('court_cradle_pad', padGeo, matPad);
    courtPad.position.set(0, L.ringBaseY + L.ringH * 0.42, 0);
    animGroup.add(courtPad);

    const gripFootGeo = makeRoundedBox(0.064 * S, 0.022 * S, 0.064 * S, 0.008 * S, 2, roleProfile.smoothness);
    const rimStudGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const gx = Math.cos(ang) * L.rRing * 0.80;
        const gz = Math.sin(ang) * L.rRing * 0.80;
        const gFoot = makeMesh(`court_grip_foot_${i}`, gripFootGeo, matPlinth);
        gFoot.position.set(gx, L.ringBaseY + 0.011 * S, gz);
        gFoot.rotation.y = -ang;
        animGroup.add(gFoot);

        const sx = Math.cos(ang) * L.rRing * 0.97;
        const sz = Math.sin(ang) * L.rRing * 0.97;
        const stud = makeMesh(`court_rim_stud_${i}`, rimStudGeo, matMetal);
        stud.position.set(sx, L.ringBaseY + L.ringH * 0.64, sz);
        animGroup.add(stud);
    }
    gripFootGeo.dispose();
    rimStudGeo.dispose();

    const tabGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.082 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sgn of [-1, 1]) {
        const tab = makeMesh(`court_side_tab_${sgn > 0 ? 'l' : 'r'}`, tabGeo, matMetal);
        tab.position.set(sgn * (L.rRing + 0.006 * S), L.ringBaseY + L.ringH * 0.52, 0);
        animGroup.add(tab);
    }
    tabGeo.dispose();

    // --- 2. Optional Championship Trophy Display Stand ---
    if (hasDisplayStand) {
        const plinthBase = markNamedPart(makeMesh('showcase_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6), matPlinth));
        plinthBase.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinthBase);

        const plinthDeck = markNamedPart(makeMesh('showcase_plinth_deck', makeRoundedBox(L.plinthW - 0.056 * S, L.deckH + 0.012 * S, L.plinthD - 0.056 * S, 0.016 * S, 2, 2.55), matMetal));
        plinthDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.006 * S, 0);
        animGroup.add(plinthDeck);

        const glowBand = makeMesh('showcase_plinth_glow_band', makeRoundedBox(L.plinthW - 0.11 * S, 0.014 * S, L.plinthD - 0.11 * S, 0.005 * S, 2, 2.5), matGlow, false);
        glowBand.position.set(0, L.plinthH + L.deckH + 0.004 * S, 0);
        animGroup.add(glowBand);

        const footGeo = makeRoundedBox(0.105 * S, 0.026 * S, 0.105 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.34 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_tennis_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#111821';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('CHAMPIONSHIP PRO', w * 0.5, h * 0.38, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('PRESSURIZED · TYPE 2 · ITF', w * 0.5, h * 0.72, w - 56);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearPlate = makeMesh('showcase_rear_plate', makeRecessedPanel(0.32 * S, 0.076 * S, 0.032 * S, 0.022 * S, 0.018 * S, 0.006 * S), matPlinth);
        rearPlate.rotation.y = Math.PI;
        rearPlate.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.008 * S);
        animGroup.add(rearPlate);

        const stemGeo = makeLatheProfile([
            [0, 0],
            [0.135 * S, 0],
            [0.125 * S, 0.026 * S],
            [0.082 * S, 0.056 * S],
            [0.068 * S, L.stemH * 0.62],
            [0.108 * S, L.stemH - 0.022 * S],
            [0.124 * S, L.stemH],
            [0, L.stemH]
        ], 24);
        const stemMesh = markNamedPart(makeMesh('showcase_stem_column', stemGeo, matMetal));
        stemMesh.position.set(0, L.plinthH + L.deckH - 0.012 * S, 0);
        animGroup.add(stemMesh);

        const padTipGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.001 * S, scaleY: 0.75 });
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);
            const rProng0 = L.rRing * 0.72;
            const rProng1 = L.rBall + 0.022 * S;
            const rProng2 = L.rBall + 0.010 * S;
            const y0 = L.ringBaseY + L.ringH * 0.50;
            const y1 = L.ballCenterY - L.rBall * 0.64;
            const y2 = L.ballCenterY - L.rBall * 0.28;
            const prongPts = [
                [ca * rProng0, y0, sa * rProng0],
                [ca * (rProng1 * 0.94), y1, sa * (rProng1 * 0.94)],
                [ca * rProng2, y2, sa * rProng2]
            ];
            const prongGeo = makeTaperedTube(prongPts, [0.020 * S, 0.016 * S, 0.013 * S], 16, 8, {
                profile: 'strap', aspect: 1.35, capEnds: true
            });
            animGroup.add(makeMesh(`showcase_cradle_prong_${i}`, prongGeo, matMetal));

            const tipPad = makeMesh(`showcase_cradle_pad_${i}`, padTipGeo, matPad);
            tipPad.position.set(ca * (L.rBall + 0.003 * S), y2, sa * (L.rBall + 0.003 * S));
            animGroup.add(tipPad);
        }
        padTipGeo.dispose();
    }

    // --- 3. Hero Tennis Ball Assembly (`core_pivot`) ---
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ballCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const feltGeo = makeSmoothBlob(L.rBall, { wSeg: 28, hSeg: 20, amp: 0.0022 * S, freq: 6.5, seed: 42 });
    const feltBall = markNamedPart(makeMesh('tennis_felt_sphere', feltGeo, matFelt));
    corePivot.add(feltBall);

    const groovePts = sampleSeamLoop(L.rBall + 0.001 * S, 0, 52);
    const grooveGeo = makeTaperedTube(groovePts, 0.016 * S, 64, 8, { closed: true, profile: 'strap', aspect: 0.42 });
    corePivot.add(makeMesh('tennis_seam_groove', grooveGeo, matGroove));

    const seamPts = sampleSeamLoop(L.rBall + 0.0045 * S, 0, 52);
    const seamGeo = makeTaperedTube(seamPts, 0.0105 * S, 64, 8, { closed: true, profile: 'round' });
    corePivot.add(markNamedPart(makeMesh('tennis_seam_white', seamGeo, matSeam)));

    const upperLipPts = sampleSeamLoop(L.rBall + 0.002 * S, 0.052, 48);
    const upperLipGeo = makeTaperedTube(upperLipPts, 0.0075 * S, 56, 6, { closed: true, profile: 'round' });
    corePivot.add(makeMesh('tennis_seam_lip_upper', upperLipGeo, matFelt));

    const lowerLipPts = sampleSeamLoop(L.rBall + 0.002 * S, -0.052, 48);
    const lowerLipGeo = makeTaperedTube(lowerLipPts, 0.0075 * S, 56, 6, { closed: true, profile: 'round' });
    corePivot.add(makeMesh('tennis_seam_lip_lower', lowerLipGeo, matFelt));

    // Crisp Brand, Number & Certification Stamps Conformed to Felt Sphere
    const matFrontStamp = makeCanvasDecal('mat_tennis_front_stamp', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.ink;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.ink;
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OPENPOLY', w * 0.5, h * 0.36, w * 0.70);
        ctx2d.font = 'bold 96px sans-serif';
        ctx2d.fillText('1', w * 0.5, h * 0.66, w * 0.45);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.86, metalness: 0.0 });
    mountSurfaceDecal('tennis_front_logo_decal', feltBall, matFrontStamp, [L.rBall * 0.66, L.rBall * 0.66], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.05 * S], conformToSurface: 'auto', parent: corePivot
    });

    const matBackStamp = makeCanvasDecal('mat_tennis_back_stamp', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.ink;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('EXTRA DUTY', w * 0.5, h * 0.36, w * 0.72);
        ctx2d.fillRect(w * 0.24, h * 0.50, w * 0.52, 8);
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('ALL COURT', w * 0.5, h * 0.66, w * 0.72);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.86, metalness: 0.0 });
    mountSurfaceDecal('tennis_back_cert_decal', feltBall, matBackStamp, [L.rBall * 0.58, L.rBall * 0.58], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.05 * S], conformToSurface: 'auto', parent: corePivot
    });

    const matTopStamp = makeCanvasDecal('mat_tennis_top_stamp', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.ink;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.ink;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PRO', w * 0.5, h * 0.5, w * 0.52);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.86, metalness: 0.0 });
    mountSurfaceDecal('tennis_top_crown_decal', feltBall, matTopStamp, [L.rBall * 0.42, L.rBall * 0.42], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: corePivot
    });

    // --- 4. Optional Kinetic Topspin Trajectory Ring (`ring_1_pivot`) ---
    if (hasSpinRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ballCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const buildArcPts = (startAng, endAng, tiltRad, segs = 24) => {
            const pts = [];
            for (let i = 0; i <= segs; i++) {
                const a = startAng + (endAng - startAng) * (i / segs);
                const x = Math.cos(a) * L.rSpinArc;
                const z = Math.sin(a) * L.rSpinArc;
                const y = Math.sin(a) * Math.sin(tiltRad) * L.rSpinArc * 0.48;
                pts.push([x, y, z]);
            }
            return pts;
        };

        const arcMainGeo = makeTaperedTube(buildArcPts(0.15, Math.PI * 0.92, 0.42, 24), [0.006 * S, 0.015 * S, 0.009 * S], 28, 8, {
            profile: 'ribbon', aspect: 0.45, capEnds: true
        });
        const arcMain = makeMesh('tennis_spin_arc_main', arcMainGeo, matMetal);
        arcMain.userData.allowFloat = true;
        ringPivot.add(arcMain);

        const arcCounterGeo = makeTaperedTube(buildArcPts(Math.PI + 0.15, Math.PI * 1.92, 0.42, 24), [0.006 * S, 0.015 * S, 0.009 * S], 28, 8, {
            profile: 'ribbon', aspect: 0.45, capEnds: true
        });
        const arcCounter = makeMesh('tennis_spin_arc_counter', arcCounterGeo, matMetal);
        arcCounter.userData.allowFloat = true;
        ringPivot.add(arcCounter);

        const chevGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.032 * S, -0.022 * S],
            [0.038 * S, 0],
            [-0.032 * S, 0.022 * S],
            [-0.014 * S, 0]
        ], 0.016 * S, 0.004 * S, { axis: 'y', bevelSegments: 2 }));
        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));

        for (let i = 0; i < 2; i++) {
            const aHead = i === 0 ? Math.PI * 0.96 : Math.PI * 1.96;
            const cx = Math.cos(aHead) * L.rSpinArc;
            const cz = Math.sin(aHead) * L.rSpinArc;
            const cy = Math.sin(aHead) * Math.sin(0.42) * L.rSpinArc * 0.48;
            const chev = makeMesh(`tennis_spin_chevron_${i}`, chevGeo, matGlow, false);
            chev.position.set(cx, cy, cz);
            chev.rotation.y = -aHead - Math.PI * 0.5;
            chev.userData.allowFloat = true;
            ringPivot.add(chev);

            const aMid = i === 0 ? Math.PI * 0.52 : Math.PI * 1.52;
            const nx = Math.cos(aMid) * L.rSpinArc;
            const nz = Math.sin(aMid) * L.rSpinArc;
            const ny = Math.sin(aMid) * Math.sin(0.42) * L.rSpinArc * 0.48;
            const node = makeMesh(`tennis_spin_node_${i}`, nodeGeo, matGlow, false);
            node.position.set(nx, ny, nz);
            node.userData.allowFloat = true;
            ringPivot.add(node);
        }
        chevGeo.dispose();
        nodeGeo.dispose();
    }

    // --- 5. Standard Sockets & Colliders ---
    addSocket('label_anchor', animGroup, [0, L.ballCenterY + L.rBall + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pickup_center', corePivot, [0, 0, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_tennis_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });
    addCollider({ name: 'col_tennis_ball_sphere', type: 'sphere', parentNode: corePivot, center: [0, 0, 0], radius: L.rBall, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}
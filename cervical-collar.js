// Asset: cervical_collar | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Two-piece clinical orthopedic cervical collar (anterior/posterior shells, chin cradle,
// tracheal aperture, breathable foam liners, bilateral Velcro straps & display plinth).

export const meta = {
    id: 'cervical_collar',
    name: 'Orthopedic Cervical Collar',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'medical_product', 'orbital_icon'],
    sceneTags: ['medical', 'orthopedic', 'cervical_collar', 'clinical', 'product', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'trauma_teal', 'carbon_ortho'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        collarHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        hasSensorPod: { type: 'boolean', group: 'structure', default: true },
        hasAlignmentRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical White Hero', values: { colorway: 'clinical_white', accentColor: '', collarHeight: 0.36, hasSensorPod: true, hasAlignmentRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low-Profile Pediatric', values: { colorway: 'clinical_white', accentColor: '', collarHeight: 0.28, hasSensorPod: false, hasAlignmentRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tall Trauma Stabilizer', values: { colorway: 'trauma_teal', accentColor: '', collarHeight: 0.44, hasSensorPod: true, hasAlignmentRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Telemetry Ortho', values: { colorway: 'carbon_ortho', accentColor: '#00E5FF', collarHeight: 0.36, hasSensorPod: true, hasAlignmentRing: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'EMT Field Brace', values: { colorway: 'trauma_teal', accentColor: '#FF9E2C', collarHeight: 0.40, hasSensorPod: false, hasAlignmentRing: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['medical_first_aid_kit', 'smart_posture_monitor', 'hospital_iv_stand', 'ergonomic_neck_pillow'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'trauma_teal', 'carbon_ortho'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const collarHeight = clamp(options.collarHeight, 0.28, 0.44, 0.36);
    const hasSensorPod = options.hasSensorPod !== undefined ? Boolean(options.hasSensorPod) : true;
    const hasAlignmentRing = options.hasAlignmentRing !== undefined ? Boolean(options.hasAlignmentRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, collarHeight, hasSensorPod, hasAlignmentRing, nightMode, scale: S });

    const PALETTES = {
        clinical_white: { shell: '#EEF3F7', foam: '#3B9AB2', strap: '#DCE4EC', metal: '#B8C4D0', plinth: '#252B35', glow: '#00E5FF' },
        trauma_teal: { shell: '#D8EBE8', foam: '#287A78', strap: '#2E3B46', metal: '#C4CDD6', plinth: '#212A30', glow: '#3FB950' },
        carbon_ortho: { shell: '#3E4550', foam: '#2F6FD6', strap: '#2A3038', metal: '#B8C4D0', plinth: '#1E232B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const plinthH = 0.14 * S;
    const stemH = 0.32 * S;
    const stemTopY = plinthH + stemH - 0.015 * S;
    const collarBaseY = stemTopY + 0.025 * S;
    const collarH = collarHeight * S;
    const L = strictLayout({
        S,
        plinthW: 0.68 * S,
        plinthH,
        plinthD: 0.54 * S,
        stemH,
        stemTopY,
        collarBaseY,
        collarH,
        collarMidY: collarBaseY + collarH * 0.5,
        rx: 0.25 * S,
        rz: 0.22 * S,
        rDial: 0.036 * S,
        rRivet: 0.012 * S,
        rRing: 0.37 * S
    });

    const matShell = makeMat('mat_collar_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.55, weathering: 'none'
    });
    const matFoam = makeMat('mat_collar_foam', 'cloth_accent', {
        color: pal.foam, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStrap = makeMat('mat_collar_strap', 'secondary_trim', {
        color: pal.strap, roughness: 0.78, metalness: 0.03, microKind: 'cloth'
    });
    const matMetal = makeMat('mat_collar_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDial = makeMat('mat_collar_dial', 'metal_hardware', {
        color: '#46505C', roughness: 0.34, metalness: 0.48, hdrMetalness: 0.78, microKind: 'knurled_grip'
    });
    const matPlinth = makeMat('mat_collar_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_collar_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.48, depthWrite: false
    });
    const matGlow = makeMat('mat_collar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_collar_shell) matByName.mat_collar_shell.color.set(p.shell);
        if (matByName.mat_collar_foam) matByName.mat_collar_foam.color.set(p.foam);
        if (matByName.mat_collar_strap) matByName.mat_collar_strap.color.set(p.strap);
        if (matByName.mat_collar_metal) matByName.mat_collar_metal.color.set(p.metal);
        if (matByName.mat_collar_plinth) matByName.mat_collar_plinth.color.set(p.plinth);
        if (matByName.mat_collar_glow) {
            matByName.mat_collar_glow.color.set(g);
            setDayEmissive(matByName.mat_collar_glow, g, 0.25);
            setNightEmissive(matByName.mat_collar_glow, g, 1.45);
        }
    });

    const arcPt = (deg, yVal, rScale = 1.0, zBias = 0) => {
        const rad = (deg * Math.PI) / 180;
        return [Math.sin(rad) * L.rx * rScale, yVal, Math.cos(rad) * L.rz * rScale + zBias];
    };

    const sampleArc = (degStart, degEnd, steps, yFn, rScale = 1.0, zBiasFn = null) => {
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const deg = degStart + (degEnd - degStart) * t;
            const rad = (deg * Math.PI) / 180;
            const yVal = typeof yFn === 'function' ? yFn(rad, t) : yFn;
            const zBias = zBiasFn ? zBiasFn(rad, t) : 0;
            pts.push(arcPt(deg, yVal, rScale, zBias));
        }
        return pts;
    };

    // 1. Clinical Display Plinth & Spec Plaque
    const plinth = markNamedPart(makeMesh('collar_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.10 * S, 0.026 * S, 0.10 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`collar_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * L.plinthW * 0.38, 0.013 * S, sz * L.plinthD * 0.36);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh('collar_plaque_bezel', makeRoundedBox(0.34 * S, 0.092 * S, 0.040 * S, 0.012 * S, 2, 2.6), matMetal));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    const matPlaque = makeCanvasDecal('mat_collar_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121821';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 34, 14, h - 68);
        ctx2d.fillStyle = '#EEF3F7';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('CERVICAL ORTHOSIS', 60, 74, w - 90);
        ctx2d.fillStyle = '#9FB3C8';
        ctx2d.font = '600 22px sans-serif';
        ctx2d.fillText('C1-C7 RIGID STABILIZER · DUAL SHELL', 60, 118, w - 90);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('collar_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Display Stand Column & Cradle Arms
    const stem = markNamedPart(makeMesh('collar_stand_stem', makeRoundedBox(0.11 * S, L.stemH, 0.11 * S, 0.028 * S, 2, 2.55), matMetal));
    stem.position.set(0, L.plinthH + L.stemH * 0.5 - 0.015 * S, 0);
    const stemCollarBot = makeMesh('collar_stem_collar_bot', makeRoundedBox(0.19 * S, 0.032 * S, 0.19 * S, 0.012 * S, 2, 2.55), matShell);
    stemCollarBot.position.set(0, L.plinthH + 0.014 * S, 0);
    const stemCollarTop = makeMesh('collar_stem_collar_top', makeRoundedBox(0.17 * S, 0.036 * S, 0.17 * S, 0.012 * S, 2, 2.55), matShell);
    stemCollarTop.position.set(0, L.stemTopY - 0.012 * S, 0);
    const cradleHub = makeMesh('collar_stand_hub', makeRoundedBox(0.15 * S, 0.055 * S, 0.15 * S, 0.016 * S, 2, 2.55), matMetal);
    cradleHub.position.set(0, L.stemTopY + 0.016 * S, 0);
    animGroup.add(stem, stemCollarBot, stemCollarTop, cradleHub);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const armPts = [
            [sx * 0.05 * S, L.stemTopY + 0.012 * S, 0],
            [sx * L.rx * 0.58, L.stemTopY + 0.018 * S, 0],
            [sx * L.rx * 1.03, L.collarBaseY + 0.048 * S, 0]
        ];
        animGroup.add(makeMesh(`collar_cradle_arm_${tag}`, makeTaperedTube(armPts, [0.022 * S, 0.016 * S], 10, 8), matMetal));
    }

    // 3. Anterior (Front) Rigid Shell + Tracheal Window + Chin Cradle
    const antBotY = (rad) => L.collarBaseY + 0.046 * S - 0.024 * S * Math.cos(rad);
    const antTopY = (rad) => L.collarBaseY + L.collarH - 0.048 * S + 0.026 * S * Math.cos(rad);

    const antLowerPts = sampleArc(-84, 84, 18, antBotY, 1.07);
    const antLowerBand = markNamedPart(makeMesh('collar_anterior_lower_shell', makeTaperedTube(
        antLowerPts, 0.046 * S, 20, 8, { profile: 'strap', aspect: 0.34, widthHint: [0, 1, 0] }
    ), matShell));

    const antUpperPts = sampleArc(-84, 84, 18, antTopY, 0.96);
    const antUpperBand = markNamedPart(makeMesh('collar_anterior_upper_shell', makeTaperedTube(
        antUpperPts, 0.044 * S, 20, 8, { profile: 'strap', aspect: 0.34, widthHint: [0, 1, 0] }
    ), matShell));
    animGroup.add(antLowerBand, antUpperBand);

    for (const [idx, deg] of [-76, -34, 34, 76].entries()) {
        const rad = (deg * Math.PI) / 180;
        const pBot = arcPt(deg, antBotY(rad), 1.06);
        const pTop = arcPt(deg, antTopY(rad), 0.97);
        makeStrutBetween(`collar_anterior_pillar_${idx + 1}`, pBot, pTop, [0.024 * S, 0.020 * S], matShell, {
            embed: 0.016 * S, radialSeg: 8, parent: animGroup
        });
    }

    const trachBezelGeo = new THREE.TorusGeometry(0.078 * S, 0.015 * S, 10, 24);
    const trachBezel = markNamedPart(makeMesh('collar_tracheal_bezel', trachBezelGeo, matShell));
    trachBezel.scale.set(1.22, 0.86, 0.95);
    trachBezel.position.set(0, L.collarMidY - 0.008 * S, L.rz * 1.015);
    animGroup.add(trachBezel);
    trachBezelGeo.dispose();

    const chinShelfPts = sampleArc(-44, 44, 14, (rad) => antTopY(rad) + 0.028 * S, 1.04, (rad) => 0.036 * S * Math.cos(rad));
    const chinShelf = markNamedPart(makeMesh('collar_chin_cradle_shell', makeTaperedTube(
        chinShelfPts, 0.034 * S, 16, 8, { profile: 'strap', aspect: 0.36, widthHint: [0, 0, 1] }
    ), matShell));
    const chinPadPts = sampleArc(-42, 42, 14, (rad) => antTopY(rad) + 0.044 * S, 0.96, (rad) => 0.022 * S * Math.cos(rad));
    const chinPad = markNamedPart(makeMesh('collar_chin_foam_pad', makeTaperedTube(
        chinPadPts, 0.028 * S, 16, 8, { profile: 'strap', aspect: 0.50, widthHint: [0, 0, 1] }
    ), matFoam));
    animGroup.add(chinShelf, chinPad);

    const antFoamBotPts = sampleArc(-80, 80, 16, (rad) => antBotY(rad) - 0.022 * S, 1.02);
    const antFoamBot = makeMesh('collar_anterior_lower_foam', makeTaperedTube(
        antFoamBotPts, 0.026 * S, 18, 8, { profile: 'strap', aspect: 0.48, widthHint: [0, 1, 0] }
    ), matFoam);
    const antFoamTopPts = sampleArc(-80, 80, 16, (rad) => antTopY(rad) + 0.022 * S, 0.90);
    const antFoamTop = makeMesh('collar_anterior_upper_foam', makeTaperedTube(
        antFoamTopPts, 0.024 * S, 18, 8, { profile: 'strap', aspect: 0.48, widthHint: [0, 1, 0] }
    ), matFoam);
    animGroup.add(antFoamBot, antFoamTop);

    // 4. Posterior (Rear) Rigid Shell + Occipital Support + Rear Vents
    const postBotY = () => L.collarBaseY + 0.048 * S;
    const postTopY = (rad) => L.collarBaseY + L.collarH - 0.034 * S + 0.042 * S * (-Math.cos(rad));

    const postLowerPts = sampleArc(96, 264, 18, postBotY, 1.05);
    const postLowerBand = markNamedPart(makeMesh('collar_posterior_lower_shell', makeTaperedTube(
        postLowerPts, 0.046 * S, 20, 8, { profile: 'strap', aspect: 0.34, widthHint: [0, 1, 0] }
    ), matShell));

    const postUpperPts = sampleArc(96, 264, 18, postTopY, 0.97);
    const postUpperBand = markNamedPart(makeMesh('collar_posterior_upper_shell', makeTaperedTube(
        postUpperPts, 0.048 * S, 20, 8, { profile: 'strap', aspect: 0.34, widthHint: [0, 1, 0] }
    ), matShell));
    animGroup.add(postLowerBand, postUpperBand);

    for (const [idx, deg] of [104, 140, 220, 256].entries()) {
        const rad = (deg * Math.PI) / 180;
        const pBot = arcPt(deg, postBotY(), 1.04);
        const pTop = arcPt(deg, postTopY(rad), 0.97);
        makeStrutBetween(`collar_posterior_pillar_${idx + 1}`, pBot, pTop, [0.024 * S, 0.020 * S], matShell, {
            embed: 0.016 * S, radialSeg: 8, parent: animGroup
        });
    }

    const rearSpineH = L.collarH * 0.78;
    const rearSpine = markNamedPart(makeMesh('collar_occipital_spine_plate', makeRoundedBox(
        0.18 * S, rearSpineH, 0.048 * S, 0.016 * S, 2, 2.55
    ), matShell));
    rearSpine.position.set(0, L.collarMidY + 0.012 * S, -L.rz * 1.01);
    const rearVent = makeMesh('collar_occipital_vent_bay', makeRecessedPanel(
        0.13 * S, rearSpineH * 0.62, 0.032 * S, 0.016 * S, 0.018 * S, 0.005 * S, { face: '-z' }
    ), matPlinth);
    rearVent.position.set(0, L.collarMidY + 0.012 * S, -L.rz * 1.01 - 0.018 * S);
    animGroup.add(rearSpine, rearVent);

    const postFoamTopPts = sampleArc(104, 256, 16, (rad) => postTopY(rad) + 0.026 * S, 0.90);
    const postFoamTop = markNamedPart(makeMesh('collar_occipital_foam_pad', makeTaperedTube(
        postFoamTopPts, 0.028 * S, 18, 8, { profile: 'strap', aspect: 0.50, widthHint: [0, 1, 0] }
    ), matFoam));
    const postFoamBotPts = sampleArc(104, 256, 16, () => postBotY() - 0.020 * S, 0.99);
    const postFoamBot = makeMesh('collar_posterior_lower_foam', makeTaperedTube(
        postFoamBotPts, 0.026 * S, 18, 8, { profile: 'strap', aspect: 0.48, widthHint: [0, 1, 0] }
    ), matFoam);
    animGroup.add(postFoamTop, postFoamBot);

    // 5. Bilateral Velcro Cinch Straps, Buckles, Pull-Tabs, Rivets & Adjustment Dials
    const dialGeo = makeLatheProfile([
        [0, 0], [L.rDial * 0.72, 0], [L.rDial, 0.008 * S],
        [L.rDial, 0.026 * S], [L.rDial * 0.82, 0.034 * S], [0, 0.034 * S]
    ], 16);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const dStart = sx > 0 ? 64 : -118;
        const dEnd = sx > 0 ? 118 : -64;

        for (const [sIdx, yFrac] of [0.27, 0.73].entries()) {
            const yStrap = L.collarBaseY + L.collarH * yFrac;
            const strapPts = sampleArc(dStart, dEnd, 10, yStrap, 1.11);
            const strapMesh = makeMesh(`collar_velcro_strap_${tag}_${sIdx + 1}`, makeTaperedTube(
                strapPts, 0.026 * S, 12, 8, { profile: 'strap', aspect: 0.28, widthHint: [0, 1, 0] }
            ), matStrap);
            animGroup.add(strapMesh);

            const bucklePt = arcPt(sx * 70, yStrap, 1.12);
            const buckle = makeMesh(`collar_strap_buckle_${tag}_${sIdx + 1}`, makeRoundedBox(0.024 * S, 0.064 * S, 0.032 * S, 0.006 * S, 2, 2.5), matMetal);
            buckle.position.set(bucklePt[0], bucklePt[1], bucklePt[2]);
            buckle.rotation.y = sx * 0.35;
            animGroup.add(buckle);

            const tabPt = arcPt(sx * 116, yStrap, 1.125);
            const pullTab = makeMesh(`collar_strap_tab_${tag}_${sIdx + 1}`, makeRoundedBox(0.018 * S, 0.056 * S, 0.036 * S, 0.006 * S, 2, 2.5), matFoam);
            pullTab.position.set(tabPt[0], tabPt[1], tabPt[2]);
            pullTab.rotation.y = -sx * 0.42;
            animGroup.add(pullTab);

            for (const rDeg of [sx * 76, sx * 106]) {
                const rp = arcPt(rDeg, yStrap, 1.07);
                const rivet = makeMesh(`collar_rivet_${tag}_${sIdx + 1}_${Math.abs(rDeg)}`, rivetGeo, matMetal);
                rivet.position.set(rp[0], rp[1], rp[2]);
                animGroup.add(rivet);
            }
        }

        const dial = markNamedPart(makeMesh(`collar_height_dial_${tag}`, dialGeo, matDial));
        dial.position.set(sx * (L.rx * 1.04), L.collarMidY, 0);
        dial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(dial);

        const dialPip = makeMesh(`collar_dial_pip_${tag}`, makeRoundedBox(0.010 * S, 0.018 * S, 0.018 * S, 0.003 * S, 2, 2.5), matGlow, false);
        dialPip.position.set(sx * (L.rx * 1.04 + 0.034 * S), L.collarMidY, 0);
        animGroup.add(dialPip);
    }
    dialGeo.dispose();
    rivetGeo.dispose();

    // 6. Optional Asymmetric Clinical Posture Telemetry Pod (Structure Knob 1)
    if (hasSensorPod) {
        const podPt = arcPt(-52, L.collarMidY, 1.10);
        const pod = markNamedPart(makeMesh('collar_telemetry_pod', makeRoundedBox(0.052 * S, 0.115 * S, 0.076 * S, 0.012 * S, 2, 2.55), matPlinth));
        pod.position.set(podPt[0], podPt[1], podPt[2]);
        pod.rotation.y = -0.68;
        const podLens = makeMesh('collar_telemetry_lens', makeRoundedBox(0.018 * S, 0.068 * S, 0.044 * S, 0.006 * S, 2, 2.5), matGlass, false);
        podLens.position.set(-0.022 * S, 0.008 * S, 0);
        const podLed = makeMesh('collar_telemetry_led', makeRoundedBox(0.012 * S, 0.016 * S, 0.040 * S, 0.004 * S, 2, 2.5), matGlow, false);
        podLed.position.set(-0.024 * S, -0.036 * S, 0);
        pod.add(podLens, podLed);
        animGroup.add(pod);

        const rearClasp = makeMesh('collar_occipital_stabilizer_clip', makeRoundedBox(0.072 * S, 0.088 * S, 0.034 * S, 0.010 * S, 2, 2.55), matMetal);
        rearClasp.position.set(0, L.collarBaseY + L.collarH + 0.014 * S, -L.rz * 0.99);
        animGroup.add(rearClasp);
    }

    // 7. Optional Diagnostic C1-C7 Alignment Halo Ring (Structure Knob 2)
    if (hasAlignmentRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.collarMidY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.011 * S, 8, 32);
        const ringMesh = makeMesh('collar_alignment_ring', ringGeo, matMetal);
        ringMesh.rotation.set(0.24, 0, -0.16);
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.028 * S, 0.008 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            const tick = makeMesh(`collar_alignment_node_${sx > 0 ? 'l' : 'r'}`, nodeGeo, matGlow, false);
            tick.position.set(sx * L.rRing, 0, 0);
            ringMesh.add(tick);
        }
        nodeGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.collarBaseY + L.collarH + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_cervical_collar_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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
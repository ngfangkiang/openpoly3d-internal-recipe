// Asset: mvp_star_trophy | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Sculpted 5-pointed MVP star crest on fluted trophy calyx, stepped walnut plinth & orbital halo.
// Rig: handheld_showcase (core_pivot + ring_1_pivot) | Pivot: bottom-center (auto-bottom).

export const meta = {
    id: 'mvp_star_trophy',
    name: 'MVP Star Trophy',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'trophy_award'],
    sceneTags: ['ui', 'icon', 'trophy', 'mvp', 'star', 'award', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'platinum_ice', 'championship_rose'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        starThickness: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.26, step: 0.04 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        hasLaurelWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Gold MVP', values: { colorway: 'royal_gold', accentColor: '', starThickness: 0.18, hasOrbitRing: true, hasLaurelWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Platinum', values: { colorway: 'platinum_ice', accentColor: '', starThickness: 0.14, hasOrbitRing: false, hasLaurelWings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Champion', values: { colorway: 'royal_gold', accentColor: '#FF9E2C', starThickness: 0.26, hasOrbitRing: true, hasLaurelWings: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Neon Ice Night', values: { colorway: 'platinum_ice', accentColor: '#00E5FF', starThickness: 0.22, hasOrbitRing: true, hasLaurelWings: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Rose Laurel Crest', values: { colorway: 'championship_rose', accentColor: '#FF3B6B', starThickness: 0.22, hasOrbitRing: false, hasLaurelWings: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['championship_medal_ribbon', 'leaderboard_podium_3d', 'achievement_crown_badge', 'golden_laurel_crest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_gold', 'platinum_ice', 'championship_rose'], 'royal_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const starThickness = clamp(options.starThickness, 0.14, 0.26, 0.18);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const hasLaurelWings = options.hasLaurelWings !== undefined ? Boolean(options.hasLaurelWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, starThickness, hasOrbitRing, hasLaurelWings, nightMode, scale: S });

    const PALETTES = {
        royal_gold: { gold: '#D4A24C', trim: '#F4DFB0', plinth: '#3B281E', velvet: '#8C2332', glow: '#FF9E2C' },
        platinum_ice: { gold: '#C8D4E0', trim: '#EEF4FA', plinth: '#222834', velvet: '#244A8A', glow: '#00E5FF' },
        championship_rose: { gold: '#D98E7C', trim: '#F7D7CE', plinth: '#2F2329', velvet: '#6B2442', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        footH: 0.026 * S,
        plinthLowW: 0.56 * S,
        plinthLowH: 0.12 * S,
        plinthLowD: 0.44 * S,
        plinthBandW: 0.48 * S,
        plinthBandH: 0.026 * S,
        plinthBandD: 0.37 * S,
        plinthUpW: 0.42 * S,
        plinthUpH: 0.075 * S,
        plinthUpD: 0.32 * S,
        stemH: 0.39 * S,
        rStarOuter: 0.34 * S,
        rStarInner: 0.156 * S,
        starD: starThickness * S,
        rOrbitRing: 0.455 * S,
        rGem: 0.088 * S,
        rMedallion: 0.105 * S
    });

    const matGold = makeMat('mat_trophy_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_trophy_trim', 'primary_surface', {
        color: pal.trim, roughness: 0.30, metalness: 0.44, hdrMetalness: 0.80, hdrClearcoat: 0.55
    });
    const matPlinth = makeMat('mat_trophy_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.78, metalness: 0.04, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_trophy_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_trophy_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_trophy_gold) matByName.mat_trophy_gold.color.set(p.gold);
        if (matByName.mat_trophy_trim) matByName.mat_trophy_trim.color.set(p.trim);
        if (matByName.mat_trophy_plinth) matByName.mat_trophy_plinth.color.set(p.plinth);
        if (matByName.mat_trophy_velvet) matByName.mat_trophy_velvet.color.set(p.velvet);
        if (matByName.mat_trophy_gem) {
            matByName.mat_trophy_gem.color.set(g);
            setDayEmissive(matByName.mat_trophy_gem, g, 0.35);
            setNightEmissive(matByName.mat_trophy_gem, g, 1.45);
        }
    });

    const smooth = roleProfile.smoothness || 2.55;

    // 1. Stepped Royal Plinth & Bun Feet
    const footGeo = makeRoundedBox(0.085 * S, L.footH, 0.085 * S, 0.012 * S, 2, smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`trophy_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGold);
            foot.position.set(sx * (L.plinthLowW * 0.40), L.footH * 0.5, sz * (L.plinthLowD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthLowY = L.footH * 0.72 + L.plinthLowH * 0.5;
    const plinthLower = markNamedPart(makeMesh(
        'trophy_plinth_lower',
        makeRoundedBox(L.plinthLowW, L.plinthLowH, L.plinthLowD, 0.028 * S, 3, smooth),
        matPlinth
    ));
    plinthLower.position.set(0, plinthLowY, 0);
    animGroup.add(plinthLower);

    const plinthBandY = plinthLowY + L.plinthLowH * 0.5 + L.plinthBandH * 0.5 - 0.004 * S;
    const plinthBand = markNamedPart(makeMesh(
        'trophy_plinth_band',
        makeRoundedBox(L.plinthBandW, L.plinthBandH, L.plinthBandD, 0.012 * S, 2, smooth),
        matGold
    ));
    plinthBand.position.set(0, plinthBandY, 0);
    animGroup.add(plinthBand);

    const plinthUpY = plinthBandY + L.plinthBandH * 0.5 + L.plinthUpH * 0.5 - 0.004 * S;
    const plinthUpper = markNamedPart(makeMesh(
        'trophy_plinth_upper',
        makeRoundedBox(L.plinthUpW, L.plinthUpH, L.plinthUpD, 0.020 * S, 3, smooth),
        matPlinth
    ));
    plinthUpper.position.set(0, plinthUpY, 0);
    animGroup.add(plinthUpper);

    const plinthTopY = plinthUpY + L.plinthUpH * 0.5;
    const velvetPad = makeMesh(
        'trophy_velvet_pad',
        makeRecessedPanel(L.plinthUpW * 0.84, 0.022 * S, L.plinthUpD * 0.82, 0.018 * S, 0.008 * S, 0.005 * S, { upAxis: '+y' }),
        matVelvet
    );
    velvetPad.position.set(0, plinthTopY + 0.004 * S, 0);
    animGroup.add(velvetPad);

    // 2. Front Engraved MVP Nameplate & Rear Hallmark Plate
    const plaqueHousing = markNamedPart(makeMesh(
        'trophy_plaque_bezel',
        makeRoundedBox(0.32 * S, 0.084 * S, 0.032 * S, 0.010 * S, 2, smooth),
        matGold
    ));
    mountOnBounds(plaqueHousing, plinthLower, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_trophy_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18141A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 62px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('★  MVP  ★', w * 0.5, h * 0.42, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('CHAMPION', w * 0.5, h * 0.76, w - 96);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('trophy_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.062 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPlate = makeMesh(
        'trophy_rear_plate',
        makeRoundedBox(0.20 * S, 0.064 * S, 0.026 * S, 0.008 * S, 2, smooth),
        matTrim
    );
    mountOnBounds(rearPlate, plinthLower, '-z', 0.010 * S, [0, 0, 0], animGroup);

    // 3. Sculpted Fluted Chalice Stem & Twin S-Curve Handles
    const stemBaseY = plinthTopY - 0.008 * S;
    const stemProfile = [
        [0, 0],
        [0.135 * S, 0],
        [0.140 * S, 0.022 * S],
        [0.105 * S, 0.055 * S],
        [0.064 * S, 0.115 * S],
        [0.052 * S, 0.175 * S],
        [0.088 * S, 0.215 * S],
        [0.056 * S, 0.255 * S],
        [0.068 * S, 0.315 * S],
        [0.125 * S, 0.365 * S],
        [0.145 * S, L.stemH],
        [0, L.stemH]
    ];
    const stemMesh = markNamedPart(makeMesh(
        'trophy_chalice_stem',
        makeLatheProfile(stemProfile, 24),
        matGold
    ));
    stemMesh.position.set(0, stemBaseY, 0);
    animGroup.add(stemMesh);

    const collarNode = makeMesh(
        'trophy_stem_collar_ring',
        new THREE.TorusGeometry(0.086 * S, 0.014 * S, 8, 24),
        matTrim
    );
    collarNode.rotation.x = Math.PI * 0.5;
    collarNode.position.set(0, stemBaseY + 0.215 * S, 0);
    animGroup.add(collarNode);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const handlePts = [
            [sx * 0.085 * S, stemBaseY + 0.048 * S, 0],
            [sx * 0.185 * S, stemBaseY + 0.075 * S, 0],
            [sx * 0.215 * S, stemBaseY + 0.155 * S, 0],
            [sx * 0.165 * S, stemBaseY + 0.235 * S, 0],
            [sx * 0.075 * S, stemBaseY + 0.275 * S, 0]
        ];
        const handleGeo = makeTaperedTube(
            handlePts,
            [0.018 * S, 0.022 * S, 0.020 * S, 0.018 * S, 0.016 * S],
            16, 8,
            { profile: 'strap', aspect: 0.55, widthHint: [0, 0, 1] }
        );
        const handleMesh = markNamedPart(makeMesh(`trophy_handle_${tag}`, handleGeo, matTrim));
        animGroup.add(handleMesh);
    }

    // 4. Hero 5-Pointed Beveled Star Crest + Medallions + Ridge Accents
    const starCenterY = stemBaseY + L.stemH + L.rStarInner - 0.032 * S;
    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const ang = Math.PI * 0.5 + (i * Math.PI) / 5;
        const r = i % 2 === 0 ? L.rStarOuter : L.rStarInner;
        starPts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, L.starD, 0.022 * S, {
        axis: 'z', cornerRadius: 0.018 * S, cornerSegments: 2,
        bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.15
    }), 0.10, 0.28);
    const starCrest = markNamedPart(makeMesh('trophy_star_crest', starGeo, matGold));
    starCrest.position.set(0, starCenterY, 0);
    animGroup.add(starCrest);

    const ridgeGeo = makeRoundedBox(0.024 * S, 0.115 * S, 0.020 * S, 0.006 * S, 2, smooth);
    const tipStudGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    for (let i = 0; i < 5; i++) {
        const ang = Math.PI * 0.5 + (i * Math.PI * 2) / 5;
        const dx = Math.cos(ang);
        const dy = Math.sin(ang);
        const ridgeF = makeMesh(`trophy_star_ridge_f_${i}`, ridgeGeo, matTrim);
        ridgeF.position.set(dx * (L.rStarOuter * 0.56), starCenterY + dy * (L.rStarOuter * 0.56), L.starD * 0.5 + 0.008 * S);
        ridgeF.rotation.z = ang - Math.PI * 0.5;
        const ridgeB = makeMesh(`trophy_star_ridge_b_${i}`, ridgeGeo, matTrim);
        ridgeB.position.set(dx * (L.rStarOuter * 0.56), starCenterY + dy * (L.rStarOuter * 0.56), -L.starD * 0.5 - 0.008 * S);
        ridgeB.rotation.z = ang - Math.PI * 0.5;
        const stud = makeMesh(`trophy_star_tip_stud_${i}`, tipStudGeo, matTrim);
        stud.position.set(dx * (L.rStarOuter - 0.012 * S), starCenterY + dy * (L.rStarOuter - 0.012 * S), 0);
        animGroup.add(ridgeF, ridgeB, stud);
    }
    ridgeGeo.dispose();
    tipStudGeo.dispose();

    const bezelProfile = [
        [0, 0],
        [L.rMedallion, 0],
        [L.rMedallion * 1.04, 0.014 * S],
        [L.rMedallion * 0.90, 0.026 * S],
        [0, 0.026 * S]
    ];
    const bezelGeo = makeLatheProfile(bezelProfile, 24);
    const frontBezel = markNamedPart(makeMesh('trophy_front_bezel', bezelGeo, matTrim));
    frontBezel.rotation.x = Math.PI * 0.5;
    frontBezel.position.set(0, starCenterY, L.starD * 0.5 - 0.006 * S);

    const rearBezel = markNamedPart(makeMesh('trophy_rear_bezel', bezelGeo, matTrim));
    rearBezel.rotation.x = -Math.PI * 0.5;
    rearBezel.position.set(0, starCenterY, -L.starD * 0.5 + 0.006 * S);
    animGroup.add(frontBezel, rearBezel);
    bezelGeo.dispose();

    const matRearSeal = makeCanvasDecal('mat_trophy_rear_seal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1A161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 88px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MVP', w * 0.5, h * 0.46, w * 0.68);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('NO. 1', w * 0.5, h * 0.72, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true });
    mountSurfaceDecal('trophy_rear_seal_face', rearBezel, matRearSeal, [L.rMedallion * 1.62, L.rMedallion * 1.62], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Spinning Faceted Energy Core Gem (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, starCenterY, L.starD * 0.5 + 0.048 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
    }));
    const gemMesh = makeMesh(
        'trophy_core_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.14, 0.25),
        matGem,
        false
    );
    gemMesh.scale.set(0.86, 1.08, 0.62);
    corePivot.add(gemMesh);

    // 6. Optional Sculpted Laurel Wings (hasLaurelWings structure knob)
    if (hasLaurelWings) {
        const leafGeo = makeRoundedBox(0.055 * S, 0.11 * S, 0.022 * S, 0.014 * S, 2, smooth, 0.65);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const stemPts = [
                [sx * 0.105 * S, stemBaseY + L.stemH - 0.028 * S, 0],
                [sx * 0.265 * S, starCenterY - 0.205 * S, 0],
                [sx * 0.355 * S, starCenterY - 0.045 * S, 0],
                [sx * 0.365 * S, starCenterY + 0.145 * S, 0]
            ];
            const branchMesh = markNamedPart(makeMesh(
                `trophy_laurel_branch_${tag}`,
                makeTaperedTube(stemPts, [0.016 * S, 0.014 * S, 0.012 * S, 0.008 * S], 14, 8),
                matTrim
            ));
            animGroup.add(branchMesh);

            const leafAnchors = [
                { p: [sx * 0.295 * S, starCenterY - 0.145 * S, 0], rz: -sx * 0.85 },
                { p: [sx * 0.365 * S, starCenterY - 0.015 * S, 0], rz: -sx * 0.42 },
                { p: [sx * 0.375 * S, starCenterY + 0.115 * S, 0], rz: -sx * 0.15 }
            ];
            leafAnchors.forEach((lf, idx) => {
                const leaf = makeMesh(`trophy_laurel_leaf_${tag}_${idx}`, leafGeo, matGold);
                leaf.position.set(lf.p[0], lf.p[1], lf.p[2]);
                leaf.rotation.set(0, 0, lf.rz);
                animGroup.add(leaf);
            });
        }
        leafGeo.dispose();
    }

    // 7. Optional Orbiting Halo Ring & Micro-Star Gems (hasOrbitRing structure knob)
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, starCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbitRing, 0.016 * S, 8, 32);
        const ringMesh = markNamedPart(makeMesh('trophy_orbit_ring', ringGeo, matTrim));
        ringMesh.rotation.set(0.52, 0, 0.24);
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), 0.12, 0.25);
        for (let i = 0; i < 3; i++) {
            const a = (i * Math.PI * 2) / 3;
            const orb = makeMesh(`orb_star_${i}`, orbGeo, matGem, false);
            orb.position.set(Math.cos(a) * L.rOrbitRing, Math.sin(a) * L.rOrbitRing, 0);
            ringMesh.add(orb);
        }
        orbGeo.dispose();
    }

    // 8. Standard Showcase Socket & Analytical Collider
    addSocket('label_anchor', animGroup, [0, starCenterY + L.rStarOuter + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, {
        name: 'col_mvp_star_trophy',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });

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